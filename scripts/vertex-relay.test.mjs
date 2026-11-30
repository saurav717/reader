// Google Cloud's Vertex AI through the proxy (server/vertexRelay.js): which
// models VERTEX_MODELS offers, where each is asked, what the request becomes
// for Anthropic's endpoint and for the OpenAI-compatible one, and that an
// answer streams on as it came.
//
//   node --test scripts/vertex-relay.test.mjs

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const { checkVertex, DEFAULT_VERTEX_MODELS, relayVertex, vertexCatalogue, vertexHealth, vertexLocation, vertexUrl, VertexRefused } = await import('../server/vertexRelay.js');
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
    assert.equal(health.location, 'us-central1');
    assert.deepEqual(health.models[1], { id: 'deepseek-ai/deepseek-v4.1-flash-maas', label: 'Deepseek V4.1 Flash', family: 'openai' });
    assert.equal(vertexHealth(ENV, { configured: false, project: 'p' }).ready, false);
    assert.equal(vertexHealth({ VERTEX_MODELS: 'nothing' }, { configured: true, project: 'p' }).ready, false);
  });
});

describe('where each model is asked', () => {
  const [claude, deepseek] = vertexCatalogue(ENV);
  it('is the region’s host for the open models and the global one for Claude, unless set otherwise', () => {
    assert.deepEqual(vertexLocation({}), { location: 'us-central1', host: 'us-central1-aiplatform.googleapis.com' });
    assert.deepEqual(vertexLocation({}, 'anthropic'), { location: 'global', host: 'aiplatform.googleapis.com' });
    assert.deepEqual(vertexLocation({ VERTEX_LOCATION: 'global' }), { location: 'global', host: 'aiplatform.googleapis.com' });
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
