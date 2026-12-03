import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const payload = output => output.structuredContent ?? JSON.parse(output.content[0].text);

async function connect(t) {
  const calls = [];
  const caller = { async callTool(request) {
    calls.push(structuredClone(request));
    if (request.name === 'get_api') return { structuredContent: fixtures.find(item => item.contract.api === request.arguments.api).contract };
    assert.equal(request.name, 'run_api');
    // Deliberately incomplete synthetic data: missing content is not an empty ad list.
    return { structuredContent: { request_id: 'synthetic-ad-request', http_status: 200, data: {} } };
  } };
  const handle = await createServer({ clientOptions: { apiKey: 'fixture-not-a-real-key', caller } });
  const agent = new Client({ name: 'ad-contract-regression', version: '1' }, { capabilities: {} });
  const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  return { agent, calls };
}

async function inspect(agent, tool_name) {
  assert.equal((await agent.callTool({ name: 'get_tool_info', arguments: { tool_name } })).isError, false);
}

test('Meta filters and opaque cursor are renamed and forwarded in one request', async t => {
  const { agent, calls } = await connect(t);
  await inspect(agent, 'search_meta_ads');
  const response = await agent.callTool({ name: 'search_meta_ads', arguments: {
    query: 'trail shoes', country: 'US', cursor: 'opaque/+cursor==', status: 'ACTIVE', media_type: 'VIDEO',
    search_type: 'keyword_exact_phrase', sort_by: 'recent', start_date: '2026-11-01', end_date: '2026-11-30',
    ad_type: 'all', max_cost_usd: '0.01'
  } });
  assert.equal(response.isError, false);
  const runs = calls.filter(item => item.name === 'run_api');
  assert.equal(runs.length, 1);
  assert.deepEqual(runs[0].arguments.input, {
    query: 'trail shoes', country: 'US', cursor: 'opaque/+cursor==', status: 'ACTIVE', mediaType: 'VIDEO',
    searchType: 'keyword_exact_phrase', sortBy: 'recent', startDate: '2026-11-01', endDate: '2026-11-30',
    adType: 'all', max_cost_usd: '0.01'
  });
});

test('transcripts require an identifier and forward a direct URL without parsing', async t => {
  const { agent, calls } = await connect(t);
  await inspect(agent, 'get_meta_ad_transcript');
  const missing = await agent.callTool({ name: 'get_meta_ad_transcript', arguments: {} });
  assert.equal(missing.isError, true);
  assert.equal(calls.filter(item => item.name === 'run_api').length, 0);
  const url = 'https://www.facebook.com/ads/library/?id=123456789';
  assert.equal((await agent.callTool({ name: 'get_meta_ad_transcript', arguments: { ad_url: url } })).isError, false);
  assert.equal((await agent.callTool({ name: 'get_meta_ad_transcript', arguments: { ad_id: '123456789' } })).isError, false);
  assert.deepEqual(calls.filter(item => item.name === 'run_api').map(item => item.arguments.input), [{ url }, { id: '123456789' }]);
});

test('Google advertiser alternatives and political region constraints survive the MCP schema bridge', async t => {
  const { agent, calls } = await connect(t);
  await inspect(agent, 'list_google_ads');
  for (const input of [{}, { domain: 'example.com', topic: 'political' }]) {
    assert.equal((await agent.callTool({ name: 'list_google_ads', arguments: input })).isError, true);
  }
  assert.equal(calls.filter(item => item.name === 'run_api').length, 0);
  assert.equal((await agent.callTool({ name: 'list_google_ads', arguments: { domain: 'example.com', topic: 'political', region: 'US' } })).isError, false);
  const response = await agent.callTool({ name: 'list_google_ads', arguments: {
    advertiser_id: 'AR_SYNTHETIC', region: 'US', format: 'video', platform: 'youtube', cursor: 'google-cursor',
    start_date: '2026-11-01', end_date: '2026-11-30', max_cost_usd: '0.01'
  } });
  assert.equal(response.isError, false);
  assert.deepEqual(calls.filter(item => item.name === 'run_api').at(-1).arguments.input, {
    advertiserId: 'AR_SYNTHETIC', region: 'US', format: 'video', platform: 'youtube', cursor: 'google-cursor',
    startDate: '2026-11-01', endDate: '2026-11-30', max_cost_usd: '0.01'
  });
});

test('unsupported filters, invalid formats and credential fields cannot dispatch business requests', async t => {
  const { agent, calls } = await connect(t);
  for (const tool of ['search_meta_ads', 'get_meta_ad', 'list_google_ads']) await inspect(agent, tool);
  for (const [name, args] of [
    ['search_meta_ads', { query: 'shoes', limit: 10 }],
    ['search_meta_ads', { query: 'shoes', country: 'USA' }],
    ['search_meta_ads', { query: 'shoes', media_type: 'video' }],
    ['search_meta_ads', { query: 'shoes', start_date: '2026/11/01' }],
    ['search_meta_ads', { query: 'shoes', max_cost_usd: '-1' }],
    ['get_meta_ad', { ad_id: 'https://www.facebook.com/ads/library/?id=123' }],
    ['get_meta_ad', { ad_id: '123', api_key: 'synthetic-forbidden-input' }],
    ['list_google_ads', { domain: 'example.com', platform: 'instagram' }]
  ]) assert.equal((await agent.callTool({ name, arguments: args })).isError, true, name);
  assert.equal(calls.filter(item => item.name === 'run_api').length, 0);
});

test('missing business fields remain raw data with unknown settlement rather than no-results', async t => {
  const { agent } = await connect(t);
  await inspect(agent, 'get_meta_ad');
  const response = await agent.callTool({ name: 'get_meta_ad', arguments: { ad_id: '123456789' } });
  assert.equal(response.isError, false);
  const result = payload(response);
  assert.deepEqual(result.payload, { request_id: 'synthetic-ad-request', http_status: 200, data: {} });
  assert.equal(result.charge_state, 'unknown');
  assert.equal(result.request_id, 'synthetic-ad-request');
  assert.equal(Object.hasOwn(result, 'openany_referral'), false);
});
