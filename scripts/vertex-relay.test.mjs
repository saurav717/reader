// Google Cloud's Vertex AI through the proxy (server/vertexRelay.js): which
// models VERTEX_MODELS offers, where each is asked, what the request becomes
// for Anthropic's endpoint and for the OpenAI-compatible one, and that an
// answer streams on as it came.
//
//   node --test scripts/vertex-relay.test.mjs

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const { checkVertex, DEFAULT_VERTEX_MODELS, relayVertex, responsesToChat, vertexCatalogue, vertexHealth, vertexLocation, vertexUrl, VertexRefused } = await import('../server/vertexRelay.js');
const { usageIn } = await import('../server/aiRelay.js');

const ENV = { VERTEX_MODELS: 'anthropic/claude-opus-5-5=Claude Opus 5.5, deepseek-ai/deepseek-v4.1-flash-maas\nnot a model, anthropic/claude-opus-5-5' };

describe('the catalogue', () => {
  it('reads publisher/model[=Label] entries, in order, once each, and drops what is not one', () => {
    const models = vertexCatalogue(ENV);
    assert.deepEqual(models.map((m) => m.id), ['anthropic/claude-opus-5-5', 'deepseek-ai/deepseek-v4.1-flash-maas']);
    assert.equal(models[0].label, 'Claude Opus 5.5');
    assert.equal(models[0].family, 'anthropic');
    assert.equal(models[1].family, 'openai');
    assert.equal(models[1].label, 'Deepseek V4.1 Flash');
  });
  it('offers the current Claude Opus and Sonnet when nothing is set', () => {
    assert.deepEqual(vertexCatalogue({}).map((m) => m.model), ['claude-opus-5-5', 'claude-sonnet-5-5']);
    assert.ok(DEFAULT_VERTEX_MODELS.includes('anthropic/'));
  });
  it('tells /health whether it can ask, where, and which models', () => {
    const health = vertexHealth(ENV, { configured: true, project: 'p' });
    assert.equal(health.ready, true);
    assert.equal(health.location, 'global');
    assert.deepEqual(health.models[1], { id: 'deepseek-ai/deepseek-v4.1-flash-maas', label: 'Deepseek V4.1 Flash', family: 'openai' });
    assert.equal(vertexHealth(ENV, { configured: false, project: 'p' }).ready, false);
    assert.equal(vertexHealth({ VERTEX_MODELS: 'nothing' }, { configured: true, project: 'p' }).ready, false);
  });
});

describe('where each model is asked', () => {
  const [claude, deepseek] = vertexCatalogue(ENV);
  it('is the global endpoint for every family, or the region a setting names', () => {
    assert.deepEqual(vertexLocation({}), { location: 'global', host: 'aiplatform.googleapis.com' });
    assert.deepEqual(vertexLocation({ VERTEX_LOCATION: 'us-central1' }), { location: 'us-central1', host: 'us-central1-aiplatform.googleapis.com' });
    assert.deepEqual(vertexLocation({}, 'anthropic'), { location: 'global', host: 'aiplatform.googleapis.com' });
    assert.deepEqual(vertexLocation({ VERTEX_ANTHROPIC_LOCATION: 'us-east5' }, 'anthropic'), { location: 'us-east5', host: 'us-east5-aiplatform.googleapis.com' });
  });
  it('is Anthropic’s streamRawPredict for Claude and the OpenAI-compatible endpoint for the rest', () => {
    assert.equal(vertexUrl({}, 'my-project', claude), 'https://aiplatform.googleapis.com/v1/projects/my-project/locations/global/publishers/anthropic/models/claude-opus-5-5:streamRawPredict');
    assert.equal(vertexUrl({ VERTEX_ANTHROPIC_LOCATION: 'us-east5' }, 'my-project', claude), 'https://us-east5-aiplatform.googleapis.com/v1/projects/my-project/locations/us-east5/publishers/anthropic/models/claude-opus-5-5:streamRawPredict');
    assert.equal(vertexUrl({ VERTEX_LOCATION: 'europe-west1' }, 'my-project', deepseek), 'https://europe-west1-aiplatform.googleapis.com/v1/projects/my-project/locations/europe-west1/endpoints/openapi/chat/completions');
  });
});

describe('the request', () => {
  const catalogue = vertexCatalogue(ENV);
  it('becomes a Vertex Messages request: the model out of the body, anthropic_version in, thinking and effort kept', () => {
    const { entry, body } = checkVertex('anthropic', { model: 'claude-opus-5-5', max_tokens: 2000, system: 'Be brief', messages: [{ role: 'user', content: 'Hi' }], thinking: { type: 'adaptive', display: 'summarized' }, output_config: { effort: 'low' }, temperature: 0.2 }, catalogue);
    assert.equal(entry.id, 'anthropic/claude-opus-5-5');
    assert.equal(body.model, undefined);
    assert.equal(body.anthropic_version, 'vertex-2023-10-16');
    assert.equal(body.stream, true);
    assert.deepEqual(body.thinking, { type: 'adaptive', display: 'summarized' });
    assert.deepEqual(body.output_config, { effort: 'low' });
    assert.equal(body.temperature, undefined);
    assert.deepEqual(body.messages, [{ role: 'user', content: 'Hi' }]);
  });
  it('becomes a chat-completions request for an open model, by its full id, without DeepSeek’s own fields', () => {
    const { entry, body } = checkVertex('openai', { model: 'deepseek-ai/deepseek-v4.1-flash-maas', messages: [{ role: 'system', content: 'Be brief' }, { role: 'user', content: 'Hi' }], thinking: { type: 'enabled' }, reasoning_effort: 'high' }, catalogue);
    assert.equal(entry.family, 'openai');
    assert.equal(body.model, 'deepseek-ai/deepseek-v4.1-flash-maas');
    assert.equal(body.thinking, undefined);
    assert.equal(body.reasoning_effort, undefined);
    assert.deepEqual(body.stream_options, { include_usage: true });
    assert.equal(body.messages.length, 2);
  });
  it('refuses a model the catalogue has not got, or of the other family', () => {
    assert.throws(() => checkVertex('anthropic', { model: 'claude-haiku-4-5', messages: [{ role: 'user', content: 'Hi' }] }, catalogue), VertexRefused);
    assert.throws(() => checkVertex('openai', { model: 'claude-opus-5-5', messages: [{ role: 'user', content: 'Hi' }] }, catalogue), VertexRefused);
    assert.throws(() => checkVertex('anthropic', { model: 'claude-opus-5-5', messages: [] }, catalogue), /no question/);
  });
});

describe('Gemini’s other models', () => {
  const catalogue = vertexCatalogue({ VERTEX_MODELS: 'google/gemini-4-flash=Gemini 4 Flash, anthropic/claude-sonnet-5-5' });
  it('are a family of their own, asked at the global endpoint through generateContent', () => {
    assert.equal(catalogue[0].family, 'gemini');
    assert.equal(vertexUrl({}, 'p', catalogue[0]), 'https://aiplatform.googleapis.com/v1/projects/p/locations/global/publishers/google/models/gemini-4-flash:streamGenerateContent?alt=sse');
    assert.equal(vertexUrl({ VERTEX_GEMINI_LOCATION: 'asia-northeast1' }, 'p', catalogue[0]), 'https://asia-northeast1-aiplatform.googleapis.com/v1/projects/p/locations/asia-northeast1/publishers/google/models/gemini-4-flash:streamGenerateContent?alt=sse');
  });
  it('take the request the app builds for Gemini, kept to what Ask AI and Explain use', () => {
    const { body } = checkVertex('gemini', { model: 'gemini-4-flash', request: { contents: [{ role: 'user', parts: [{ text: 'Hi' }] }], generationConfig: { maxOutputTokens: 100, thinkingConfig: { thinkingLevel: 'low' }, temperature: 1 }, tools: [{ googleSearch: {} }] } }, catalogue);
    assert.deepEqual(body.contents, [{ role: 'user', parts: [{ text: 'Hi' }] }]);
    assert.deepEqual(body.generationConfig, { maxOutputTokens: 100, thinkingConfig: { thinkingLevel: 'low', includeThoughts: true } });
    assert.equal(body.tools, undefined);
    assert.throws(() => checkVertex('gemini', { model: 'claude-sonnet-5-5', request: { contents: [] } }, catalogue), VertexRefused);
  });
});

describe('a model behind the Responses API (Meta’s Muse)', () => {
  const catalogue = vertexCatalogue({ VERTEX_MODELS: 'meta/muse-ember-1.0=Muse Ember|responses, deepseek-ai/deepseek-v4.1-flash-maas' });
  it('is marked in the catalogue, asked at the global Responses endpoint, and an open model as far as the app knows', () => {
    assert.equal(catalogue[0].family, 'responses');
    assert.equal(vertexUrl({ VERTEX_LOCATION: 'us-central1' }, 'p', catalogue[0]), 'https://aiplatform.googleapis.com/v1/projects/p/locations/global/endpoints/openapi/responses');
    assert.equal(vertexHealth({ VERTEX_MODELS: 'meta/muse-ember-1.0=Muse Ember|responses' }, { configured: true, project: 'p' }).models[0].family, 'openai');
  });
  it('takes the chat-completions request the app sends to /ai/vertex/openai, as the Responses API wants it', () => {
    const { entry, body } = checkVertex('openai', { model: 'meta/muse-ember-1.0', max_tokens: 2000, reasoning_effort: 'high', messages: [{ role: 'system', content: 'Be brief' }, { role: 'user', content: [{ type: 'text', text: 'Hi' }, { type: 'image_url', image_url: { url: 'data:image/png;base64,AAAA' } }] }, { role: 'assistant', content: 'Hello' }, { role: 'user', content: 'More' }] }, catalogue);
    assert.equal(entry.family, 'responses');
    assert.equal(body.model, 'meta/muse-ember-1.0');
    assert.equal(body.instructions, 'Be brief');
    assert.equal(body.store, false);
    assert.equal(body.max_output_tokens, 2000);
    assert.deepEqual(body.reasoning, { effort: 'high', summary: 'auto' });
    assert.deepEqual(body.input[0], { role: 'user', content: [{ type: 'input_text', text: 'Hi' }, { type: 'input_image', image_url: 'data:image/png;base64,AAAA' }] });
    assert.deepEqual(body.input[1], { role: 'assistant', content: [{ type: 'output_text', text: 'Hello' }] });
    assert.equal(body.messages, undefined);
  });
  it('turns the Responses stream into chat-completions chunks, with the usage last', async () => {
    const events = [
      { type: 'response.created', response: { id: 'r1' } },
      { type: 'response.reasoning_summary_text.delta', delta: 'thinking…' },
      { type: 'response.output_text.delta', delta: 'Hi' },
      { type: 'response.output_text.delta', delta: ' there' },
      { type: 'response.completed', response: { usage: { input_tokens: 20, output_tokens: 5, input_tokens_details: { cached_tokens: 8 } } } },
    ];
    const sse = events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join('');
    const source = new Response(sse).body;
    const { readable, usage } = responsesToChat(source);
    const out = await new Response(readable).text();
    const chunks = out.split('\n\n').filter(Boolean).map((line) => line.replace(/^data: /, ''));
    assert.equal(chunks.at(-1), '[DONE]');
    const parsed = chunks.slice(0, -1).map((text) => JSON.parse(text));
    assert.equal(parsed[0].choices[0].delta.reasoning_content, 'thinking…');
    assert.equal(parsed[1].choices[0].delta.content, 'Hi');
    assert.equal(parsed[2].choices[0].delta.content, ' there');
    assert.equal(parsed[3].choices[0].finish_reason, 'stop');
    assert.deepEqual(parsed[3].usage, { prompt_tokens: 20, completion_tokens: 5, prompt_cache_hit_tokens: 8 });
    assert.deepEqual(await usage, { prompt_tokens: 20, completion_tokens: 5, prompt_cache_hit_tokens: 8 });
  });
});

describe('the relay', () => {
  const catalogue = vertexCatalogue(ENV);
  it('asks as the service account and streams the answer on, counting its tokens', async () => {
    const sse = `data: ${JSON.stringify({ type: 'message_start', message: { usage: { input_tokens: 12, output_tokens: 1 } } })}\n\ndata: ${JSON.stringify({ type: 'message_delta', usage: { output_tokens: 7 } })}\n\n`;
    let asked;
    const fetchImpl = async (url, init) => {
      asked = { url, init };
      return new Response(sse, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    };
    const checked = checkVertex('anthropic', { model: 'claude-opus-5-5', messages: [{ role: 'user', content: 'Hi' }] }, catalogue);
    const { response, usage } = await relayVertex(checked, { token: 'tok', project: 'p', env: {} }, { fetchImpl, usageIn });
    assert.equal(asked.init.headers.Authorization, 'Bearer tok');
    assert.equal(asked.url, 'https://aiplatform.googleapis.com/v1/projects/p/locations/global/publishers/anthropic/models/claude-opus-5-5:streamRawPredict');
    assert.equal(JSON.parse(asked.init.body).anthropic_version, 'vertex-2023-10-16');
    assert.equal(await response.text(), sse);
    assert.deepEqual(await usage, { input_tokens: 12, output_tokens: 7 });
  });
  it('passes Google’s refusal on with its reason', async () => {
    const fetchImpl = async () => new Response(JSON.stringify({ error: { code: 403, message: 'Permission denied on resource project p' } }), { status: 403 });
    const checked = checkVertex('anthropic', { model: 'claude-opus-5-5', messages: [{ role: 'user', content: 'Hi' }] }, catalogue);
    const { response, usage } = await relayVertex(checked, { token: 'tok', project: 'p', env: {} }, { fetchImpl });
    assert.equal(response.status, 403);
    assert.match((await response.json()).error.message, /Permission denied/);
    assert.equal(await usage, null);
  });
});
