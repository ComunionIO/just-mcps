import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
async function connect(t) {
  const runs = [];
  const response = value => ({ content: [{ type: 'text', text: JSON.stringify(value) }] });
  const caller = { async callTool({ name, arguments: args }) {
    if (name === 'get_api') return response(fixtures.find(x => x.contract.api === args.api).contract);
    if (name !== 'run_api') throw new Error('Only fixture contract reads and synthetic business calls are expected.');
    runs.push(structuredClone(args));
    return response({ http_status: 200, request_id: 'fixture-domain-request', data: { synthetic_fixture: true } });
  } };
  const handle = await createServer({ clientOptions: { caller, apiKey: 'fixture-not-a-real-key' } });
  const agent = new Client({ name: 'tiktok-shop-domain-test', version: '1' }, { capabilities: {} });
  const [a, b] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(a), agent.connect(b)]);
  return { agent, runs };
}

test('US search limit bounds and market codes prevent unsupported business requests', async t => {
  const { agent, runs } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'search_shop_products' } });
  for (const limit of [1, 30]) {
    const response = await agent.callTool({ name: 'search_shop_products', arguments: { query: 'fixture topic', country: 'US', limit } });
    assert.equal(response.isError, false);
    assert.deepEqual(runs.at(-1).input, { query: 'fixture topic', country: 'US', limit });
  }
  const before = runs.length;
  for (const args of [
    { query: 'fixture', country: 'US', limit: 0 }, { query: 'fixture', country: 'US', limit: 31 },
    { query: 'fixture', country: 'US', limit: '3' }, { query: 'fixture', country: 'ZZ' },
    { query: 'fixture', page: 2 }, { query: 'fixture', category_id: 'not-supported' },
    { query: 'fixture', date_range: 'last_7_days' }, { query: 'fixture', api_version: 'not-public' }
  ]) assert.equal((await agent.callTool({ name: 'search_shop_products', arguments: args })).isError, true);
  assert.equal(runs.length, before);
});

test('review page is one-based and passed unchanged without cursor or automatic continuation', async t => {
  const { agent, runs } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_shop_product_reviews' } });
  const url = fixtures.find(x => x.tool === 'get_shop_product_reviews').input.url;
  const response = await agent.callTool({ name: 'get_shop_product_reviews', arguments: { url, region: 'US', page: 2 } });
  assert.equal(response.isError, false);
  assert.equal(runs.length, 1);
  assert.deepEqual(runs[0].input, { url, region: 'US', page: 2 });
  for (const args of [{ url, page: 0 }, { url, page: 1.5 }, { url, cursor: 'not-supported' }, { url, limit: 10 }]) {
    assert.equal((await agent.callTool({ name: 'get_shop_product_reviews', arguments: args })).isError, true);
  }
  assert.equal(runs.length, 1);
});

test('profile reads accept only a known handle and forward one atomic request', async t => {
  const { agent, runs } = await connect(t);
  assert.equal((await agent.listTools()).tools.some(x => x.name === 'get_shop_creator'), false);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_creator_profile' } });
  for (const args of [{ handle: '@simplymandys' }, { handle: 'https://www.tiktok.com/@simplymandys' },
    { handle: 'simply mandys' }, { handle: 'simplymandys', region: 'US' }, { category: 'beauty' },
    { handle: 'simplymandys', user_id: 'synthetic-id' }]) {
    assert.equal((await agent.callTool({ name: 'get_creator_profile', arguments: args })).isError, true);
  }
  assert.equal(runs.length, 0);
  const response = await agent.callTool({ name: 'get_creator_profile', arguments: { handle: 'simplymandys' } });
  assert.equal(response.isError, false);
  assert.equal(runs.length, 1);
  assert.deepEqual(runs[0].input, { handle: 'simplymandys' });
});

test('showcase cursor is opaque and never triggers implicit pagination or profile calls', async t => {
  const { agent, runs } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_creator_showcase' } });
  const cursor = 'opaque+/=:%2F-fixture';
  const args = { handle: 'simplymandys', region: 'US', cursor };
  const response = await agent.callTool({ name: 'get_creator_showcase', arguments: args });
  assert.equal(response.isError, false);
  assert.equal(runs.length, 1);
  assert.deepEqual(runs[0].input, args);
  for (const input of [{ handle: 'simplymandys', page: 2 }, { handle: 'simplymandys', cursor: '' },
    { handle: 'simplymandys', cursor: 21 }, { handle: 'simplymandys', region: 'USA' },
    { handle: 'simplymandys', limit: 5 }, { handle: '@simplymandys' }]) {
    assert.equal((await agent.callTool({ name: 'get_creator_showcase', arguments: input })).isError, true);
  }
  assert.equal(runs.length, 1);
});
