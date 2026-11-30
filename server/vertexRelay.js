/**
 * Google Cloud's Vertex AI Model Garden, asked by the proxy as the owner's
 * service account, for Ask AI and Explain: the models Google serves beside
 * Gemini — Anthropic's Claude, and the open models Google hosts as a service
 * (DeepSeek, Llama, Qwen, GLM, …) behind its OpenAI-compatible endpoint.
 *
 * Nothing of the reader's leaves Google's cloud: the Worker signs a token
 * with GCP_SERVICE_ACCOUNT_KEY (worker/gcloud.js) and asks Vertex in the
 * owner's project. So DeepSeek can be offered here under Google Cloud's
 * terms, which rule out training, where DeepSeek's own API cannot be
 * (worker/deepseekSwitch.js).
 *
 * Which models, as VERTEX_MODELS — a comma- or newline-separated list of
 * `publisher/model[=Label]` as the Model Garden names them:
 *
 *     anthropic/claude-opus-5-5=Claude Opus 5.5, anthropic/claude-sonnet-5-5,
 *     deepseek-ai/deepseek-v4.1-flash-maas=DeepSeek V4.1 Flash
 *
 * A publisher of `google` — Gemini's other models, beyond the three the
 * Gemini API key serves — is asked through Vertex's own generateContent, the
 * request the app already builds for Gemini; a publisher of `anthropic`
 * through Vertex's Anthropic endpoint (streamRawPredict, the Messages API
 * with anthropic_version in the body); every other publisher through the
 * OpenAI-compatible chat completions endpoint, with the full
 * `publisher/model` id as the model — or, for a model marked `|responses`
 * (Meta's Muse family), through Vertex's OpenAI Responses API with the bare
 * model id, its stream turned into chat-completions chunks on the way back
 * so the app reads it as it reads the others. The region is
 * VERTEX_ANTHROPIC_LOCATION for Claude and VERTEX_LOCATION for the rest, each
 * `global` unless set. Written against web APIs only, so
 * the Worker imports it.
 */

export class VertexRefused extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Anthropic's models on Vertex, when VERTEX_MODELS says nothing: the current Opus and Sonnet, by their Vertex ids. */
export const DEFAULT_VERTEX_MODELS = 'anthropic/claude-opus-5-5=Claude Opus 5.5, anthropic/claude-sonnet-5-5=Claude Sonnet 5.5';
export const ANTHROPIC_VERTEX_VERSION = 'vertex-2023-10-16';
const MODEL_ID = /^[a-z0-9][a-z0-9_.-]{0,63}\/[a-z0-9][a-z0-9_.:@-]{0,95}$/i;
const RESPONSES_EFFORTS = new Set(['minimal', 'low', 'medium', 'high', 'xhigh', 'max']);
const MAX_TOOLS = 8;
const EFFORTS = new Set(['low', 'medium', 'high']);
const GEMINI_LEVELS = new Set(['minimal', 'low', 'medium', 'high']);
const GEMINI_MAX_OUTPUT = 64000;
const IMAGE_TYPE = /^image\/(jpeg|png|gif|webp)$/;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const list = (value) => (Array.isArray(value) ? value : []);
const outputCap = (asked, fallback, max = 64000) => Math.max(1, Math.min(max, Math.floor(Number(asked) || fallback)));

/** A readable name from an id: `deepseek-ai/deepseek-v4.1-flash-maas` → "Deepseek V4.1 Flash". */
function labelOf(id) {
  const name = id.split('/')[1].replace(/-maas$/, '').replace(/@.*$/, '');
  return name
    .split('-')
    .map((word) => (/^v?\d/.test(word) ? word.toUpperCase().replace(/^V/, 'V') : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');
}

/**
 * The models the Worker offers from Vertex: `{ id, publisher, model, label, family }`,
 * family `gemini`, `anthropic` or `openai`, in the order given. Entries that are not an id are dropped.
 */
export function vertexCatalogue(env) {
  const raw = String(env.VERTEX_MODELS ?? '').trim() || DEFAULT_VERTEX_MODELS;
  const seen = new Set();
  const models = [];
  for (const entry of raw.split(/[,\n]/)) {
    // `publisher/model[=Label][|responses]`: the flag marks a model behind the Responses API rather than chat completions.
    const [spec, ...flags] = entry.split('|');
    const [idPart, ...labelParts] = spec.split('=');
    const id = String(idPart || '').trim();
    if (!MODEL_ID.test(id) || seen.has(id)) continue;
    seen.add(id);
    const [publisher, model] = id.split('/');
    const label = labelParts.join('=').trim() || labelOf(id);
    const responses = flags.some((flag) => flag.trim().toLowerCase() === 'responses');
    models.push({ id, publisher, model, label, family: publisher === 'anthropic' ? 'anthropic' : publisher === 'google' ? 'gemini' : responses ? 'responses' : 'openai' });
  }
  return models;
}

/**
 * Where Vertex is asked, and the host that goes with it: the global endpoint,
 * unless a family's setting names a region.
 */
export function vertexLocation(env, family = 'openai') {
  // Every family is served from the global endpoint unless its setting names a region: Google's models and the
  // open ones as a service are global-only in most projects, and Anthropic's are global or a few regions.
  const set = family === 'anthropic' ? env.VERTEX_ANTHROPIC_LOCATION : family === 'gemini' ? env.VERTEX_GEMINI_LOCATION : env.VERTEX_LOCATION;
  const location = String(set || '').trim() || 'global';
  // The Responses API models are served from the global endpoint alone.
  if (family === 'responses') return { location: 'global', host: 'aiplatform.googleapis.com' };
  return { location, host: location === 'global' ? 'aiplatform.googleapis.com' : `${location}-aiplatform.googleapis.com` };
}

/** The URL a request for this model goes to, in this project. */
export function vertexUrl(env, project, entry) {
  const { location, host } = vertexLocation(env, entry.family);
  const base = `https://${host}/v1/projects/${encodeURIComponent(project)}/locations/${location}`;
  if (entry.family === 'gemini') return `${base}/publishers/google/models/${entry.model}:streamGenerateContent?alt=sse`;
  if (entry.family === 'responses') return `${base}/endpoints/openapi/responses`;
  return entry.family === 'anthropic' ? `${base}/publishers/anthropic/models/${entry.model}:streamRawPredict` : `${base}/endpoints/openapi/chat/completions`;
}

// --------------------------------------------------------------- gemini ----

/** One part of a Gemini turn: text, or a picture as inline base64. Anything else is dropped. */
function geminiPart(value) {
  if (!isObject(value)) return null;
  if (typeof value.text === 'string') return value.thought ? { text: value.text, thought: true } : { text: value.text };
  const inline = value.inlineData;
  if (isObject(inline) && typeof inline.mimeType === 'string' && /^image\/[\w.+-]+$/.test(inline.mimeType) && typeof inline.data === 'string') {
    return { inlineData: { mimeType: inline.mimeType, data: inline.data } };
  }
  return null;
}

/** The generateContent request as the app sent it (`{ model, request }`), kept to what Ask AI and Explain use — as server/geminiRelay.js keeps it. */
function checkGeminiBody(input) {
  const request = isObject(input.request) ? input.request : {};
  const contents = list(request.contents)
    .filter(isObject)
    .map((turn) => ({ role: turn.role === 'model' ? 'model' : 'user', parts: list(turn.parts).map(geminiPart).filter(Boolean) }))
    .filter((turn) => turn.parts.length);
  if (!contents.length) throw new VertexRefused(400, 'there is no question in that request');
  const system = list(request.systemInstruction?.parts).map(geminiPart).filter((p) => p && p.text !== undefined);
  const config = isObject(request.generationConfig) ? request.generationConfig : {};
  const thinking = isObject(config.thinkingConfig) ? config.thinkingConfig : {};
  return {
    ...(system.length ? { systemInstruction: { parts: system } } : {}),
    contents,
    generationConfig: {
      maxOutputTokens: Math.max(1, Math.min(GEMINI_MAX_OUTPUT, Math.floor(Number(config.maxOutputTokens) || 8192))),
      thinkingConfig: {
        ...(GEMINI_LEVELS.has(thinking.thinkingLevel) ? { thinkingLevel: thinking.thinkingLevel } : {}),
        includeThoughts: thinking.includeThoughts !== false,
      },
    },
  };
}

// ------------------------------------------------------------ anthropic ----

const ephemeral = (block) => (isObject(block.cache_control) && block.cache_control.type === 'ephemeral' ? { cache_control: { type: 'ephemeral' } } : {});

function claudeBlock(block, { images = true } = {}) {
  if (typeof block === 'string') return { type: 'text', text: block };
  if (!isObject(block)) return null;
  if (block.type === 'text' && typeof block.text === 'string') return { type: 'text', text: block.text, ...ephemeral(block) };
  const source = block.source;
  if (images && block.type === 'image' && isObject(source) && source.type === 'base64' && IMAGE_TYPE.test(source.media_type) && typeof source.data === 'string') {
    return { type: 'image', source: { type: 'base64', media_type: source.media_type, data: source.data }, ...ephemeral(block) };
  }
  return null;
}

/** A Messages API request as the app's SDK sent it, as Vertex takes it: the model in the URL, anthropic_version in the body. */
function checkAnthropicBody(input) {
  const messages = list(input.messages)
    .filter(isObject)
    .map((turn) => {
      const role = turn.role === 'assistant' ? 'assistant' : 'user';
      if (typeof turn.content === 'string') return { role, content: turn.content };
      return { role, content: list(turn.content).map((block) => claudeBlock(block)).filter(Boolean) };
    })
    .filter((turn) => turn.content.length);
  if (!messages.length) throw new VertexRefused(400, 'there is no question in that request');
  const system = typeof input.system === 'string' ? input.system : list(input.system).map((block) => claudeBlock(block, { images: false })).filter(Boolean);
  const thinking = isObject(input.thinking) && input.thinking.type === 'adaptive' ? { type: 'adaptive', ...(input.thinking.display === 'summarized' ? { display: 'summarized' } : {}) } : null;
  const effort = isObject(input.output_config) && EFFORTS.has(input.output_config.effort) ? input.output_config.effort : null;
  const search = list(input.tools).find((tool) => isObject(tool) && tool.type === 'web_search_20250305');
  return {
    anthropic_version: ANTHROPIC_VERTEX_VERSION,
    max_tokens: outputCap(input.max_tokens, 16000),
    stream: true,
    ...(system.length ? { system } : {}),
    messages,
    ...(thinking ? { thinking } : {}),
    ...(effort ? { output_config: { effort } } : {}),
    ...(search ? { tools: [{ type: 'web_search_20250305', name: 'web_search', max_uses: Math.max(1, Math.min(MAX_TOOLS, Math.floor(Number(search.max_uses) || MAX_TOOLS))) }] } : {}),
  };
}

// --------------------------------------------------------------- openai ----

function openAiPart(part) {
  if (!isObject(part)) return null;
  if (part.type === 'text' && typeof part.text === 'string') return { type: 'text', text: part.text };
  const url = part.image_url?.url;
  if (part.type === 'image_url' && typeof url === 'string' && /^data:image\/(jpeg|png|gif|webp);base64,/.test(url)) return { type: 'image_url', image_url: { url } };
  return null;
}

function openAiTurn(turn) {
  if (!isObject(turn)) return null;
  if (turn.role === 'tool') return typeof turn.tool_call_id === 'string' ? { role: 'tool', tool_call_id: turn.tool_call_id, content: String(turn.content ?? '') } : null;
  const role = ['system', 'user', 'assistant'].includes(turn.role) ? turn.role : 'user';
  if (role === 'assistant' && Array.isArray(turn.tool_calls)) {
    const calls = turn.tool_calls
      .filter((call) => isObject(call) && isObject(call.function) && typeof call.id === 'string')
      .map((call) => ({ id: call.id, type: 'function', function: { name: String(call.function.name || ''), arguments: String(call.function.arguments ?? '') } }));
    return { role, content: typeof turn.content === 'string' ? turn.content : '', tool_calls: calls };
  }
  if (typeof turn.content === 'string') return turn.content ? { role, content: turn.content } : null;
  const parts = list(turn.content).map(openAiPart).filter(Boolean);
  return parts.length ? { role, content: parts } : null;
}

/**
 * A chat-completions request as the app sent it, kept to what Vertex's
 * OpenAI-compatible endpoint takes: DeepSeek's own `thinking` and
 * `reasoning_effort` are left out, as they are DeepSeek's API's, not this one's.
 */
function checkOpenAiBody(input, entry) {
  const messages = list(input.messages).map(openAiTurn).filter(Boolean);
  if (!messages.some((turn) => turn.role === 'user')) throw new VertexRefused(400, 'there is no question in that request');
  const tools = list(input.tools)
    .filter((tool) => isObject(tool) && tool.type === 'function' && isObject(tool.function) && typeof tool.function.name === 'string')
    .slice(0, MAX_TOOLS)
    .map((tool) => ({ type: 'function', function: { name: tool.function.name, description: String(tool.function.description || ''), parameters: isObject(tool.function.parameters) ? tool.function.parameters : { type: 'object' } } }));
  return {
    model: entry.id,
    max_tokens: outputCap(input.max_tokens, 16000),
    stream: true,
    stream_options: { include_usage: true },
    ...(tools.length ? { tools, ...(input.tool_choice === 'none' ? { tool_choice: 'none' } : {}) } : {}),
    messages,
  };
}

// ------------------------------------------------------------ responses ----

/** A chat-completions turn as a Responses API input item: text and pictures as input parts, an assistant's words as output text. */
function responsesItem(turn) {
  if (!isObject(turn) || turn.role === 'tool' || Array.isArray(turn.tool_calls)) return null;
  const role = turn.role === 'assistant' ? 'assistant' : 'user';
  const parts = typeof turn.content === 'string' ? [{ type: 'text', text: turn.content }] : list(turn.content).map(openAiPart).filter(Boolean);
  const content = parts
    .map((part) => (part.type === 'text' ? { type: role === 'assistant' ? 'output_text' : 'input_text', text: part.text } : role === 'user' ? { type: 'input_image', image_url: part.image_url.url } : null))
    .filter(Boolean);
  return content.length ? { role, content } : null;
}

/**
 * A chat-completions request as the app sent it, as the Responses API takes
 * it: the system turn as `instructions`, the rest as `input`, the model by its
 * full `publisher/model` id, and the effort the app asked for where it named one. The app's tools
 * are left out: the Responses API declares them another way, and Ask AI's
 * Web button is not offered on these models.
 */
function checkResponsesBody(input, entry) {
  const turns = list(input.messages).filter(isObject);
  const instructions = turns
    .filter((turn) => turn.role === 'system' && typeof turn.content === 'string')
    .map((turn) => turn.content)
    .join('\n\n');
  const items = turns.filter((turn) => turn.role !== 'system').map(responsesItem).filter(Boolean);
  if (!items.some((item) => item.role === 'user')) throw new VertexRefused(400, 'there is no question in that request');
  const effort = RESPONSES_EFFORTS.has(input.reasoning_effort) ? input.reasoning_effort : input.thinking?.type === 'disabled' ? 'minimal' : 'medium';
  return {
    // The card says the bare id; the endpoint answers "expected <publisher>/<model>" to that, so the full id goes.
    model: entry.id,
    stream: true,
    store: false,
    ...(instructions ? { instructions } : {}),
    input: items,
    max_output_tokens: outputCap(input.max_tokens, 16000, 524288),
    reasoning: { effort, summary: 'auto' },
  };
}

/**
 * The Responses API's stream of events, rewritten as chat-completions chunks
 * as it passes, so the app reads it as it reads DeepSeek's: text deltas as
 * `delta.content`, reasoning summaries as `delta.reasoning_content`, and the
 * final event as a last chunk with the usage, then `[DONE]`. `usage` settles
 * with what the answer took once the stream is through.
 */
export function responsesToChat(stream) {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  let settle;
  const usage = new Promise((resolve) => {
    settle = resolve;
  });
  let used = null;
  const chunk = (delta, extra = {}) => encoder.encode(`data: ${JSON.stringify({ object: 'chat.completion.chunk', choices: [{ index: 0, delta, finish_reason: null }], ...extra })}\n\n`);
  const handle = (raw, controller) => {
    const text = raw.trim();
    if (!text.startsWith('data:')) return;
    let event;
    try {
      event = JSON.parse(text.slice(5).trim());
    } catch {
      return;
    }
    const type = String(event?.type || '');
    if (type === 'response.output_text.delta' && typeof event.delta === 'string') controller.enqueue(chunk({ content: event.delta }));
    else if ((type === 'response.reasoning_summary_text.delta' || type === 'response.reasoning_text.delta') && typeof event.delta === 'string') controller.enqueue(chunk({ reasoning_content: event.delta }));
    else if (type === 'response.completed' || type === 'response.incomplete') {
      const u = event.response?.usage;
      if (u) {
        used = {
          prompt_tokens: Number(u.input_tokens) || 0,
          completion_tokens: Number(u.output_tokens) || 0,
          prompt_cache_hit_tokens: Number(u.input_tokens_details?.cached_tokens) || 0,
        };
      }
      const reason = type === 'response.incomplete' && event.response?.incomplete_details?.reason === 'max_output_tokens' ? 'length' : 'stop';
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ object: 'chat.completion.chunk', choices: [{ index: 0, delta: {}, finish_reason: reason }], ...(used ? { usage: used } : {}) })}\n\n`));
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
    } else if (type === 'response.failed' || type === 'error') {
      const message = event.response?.error?.message || event.error?.message || event.message || 'the model failed';
      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: { message } })}\n\n`));
    }
  };
  const transform = new TransformStream({
    transform(bytes, controller) {
      buffer += decoder.decode(bytes, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      lines.forEach((line) => handle(line, controller));
    },
    flush(controller) {
      buffer += decoder.decode();
      if (buffer) handle(buffer, controller);
      settle(used);
    },
  });
  return { readable: stream.pipeThrough(transform), usage };
}

/**
 * The request as the app sent it to `/ai/vertex/<family>`, with the model it
 * named — `{ entry, body }` for one of the catalogue's models of that family,
 * or a refusal.
 */
export function checkVertex(family, input, catalogue) {
  if (!isObject(input)) throw new VertexRefused(400, 'send the request as JSON');
  const model = String(input.model || '');
  // The app asks /ai/vertex/openai for every open model; which API the model is behind is the catalogue's to know.
  const fits = (item) => (family === 'openai' ? item.family === 'openai' || item.family === 'responses' : item.family === family);
  const entry = catalogue.find((item) => fits(item) && (item.id === model || item.model === model));
  if (!entry) throw new VertexRefused(400, `not a model this proxy relays from Vertex AI: ${model || '(none)'}`);
  const body = entry.family === 'gemini' ? checkGeminiBody(input) : entry.family === 'anthropic' ? checkAnthropicBody(input) : entry.family === 'responses' ? checkResponsesBody(input, entry) : checkOpenAiBody(input, entry);
  return { entry, body };
}

/**
 * Ask Vertex as the service account, and hand back its answer to stream on as
 * it is — the same server-sent events the provider itself would send, so the
 * app reads a Claude answer with Anthropic's SDK and an open model's with its
 * OpenAI-compatible reader — and `usage`, settled once the stream is through.
 */
export async function relayVertex({ entry, body }, { token, project, env }, { fetchImpl = (...args) => fetch(...args), signal, usageIn, geminiUsageIn } = {}) {
  const upstream = await fetchImpl(vertexUrl(env, project, entry), {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  if (!upstream.ok || !upstream.body) {
    const text = await upstream.text().catch(() => '');
    let message = `Vertex AI answered ${upstream.status}`;
    try {
      const parsed = JSON.parse(text);
      message = parsed?.error?.message || parsed?.[0]?.error?.message || message;
    } catch {
      // not JSON
    }
    return {
      response: new Response(JSON.stringify({ error: { type: 'vertex_error', message } }), { status: upstream.status || 502, headers: { 'Content-Type': 'application/json' } }),
      usage: Promise.resolve(null),
    };
  }
  if (entry.family === 'responses') {
    const { readable, usage } = responsesToChat(upstream.body);
    return { response: new Response(readable, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } }), usage };
  }
  const [toApp, toTally] = upstream.body.tee();
  return {
    response: new Response(toApp, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } }),
    usage:
      entry.family === 'gemini'
        ? geminiUsageIn
          ? geminiUsageIn(toTally).catch(() => null)
          : Promise.resolve(null)
        : usageIn
          ? usageIn(toTally, entry.family === 'anthropic' ? 'anthropic' : 'deepseek').catch(() => null)
          : Promise.resolve(null),
  };
}

/** What /health says: whether Vertex can be asked (a service account and a project), where, and which models. */
export function vertexHealth(env, { configured, project }) {
  // The app tells Gemini, Claude and the open models apart; a Responses API model is an open model to it.
  const models = vertexCatalogue(env).map(({ id, label, family }) => ({ id, label, family: family === 'responses' ? 'openai' : family }));
  return { ready: Boolean(configured && project && models.length), location: vertexLocation(env).location, anthropicLocation: vertexLocation(env, 'anthropic').location, geminiLocation: vertexLocation(env, 'gemini').location, models };
}
