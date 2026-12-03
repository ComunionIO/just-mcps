import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';
import { loadDefinition } from '../src/config.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const definition = await loadDefinition();
const data = response => response.structuredContent;
async function session(t) {
  const remote = { calls: [], runs: [], payload: { http_status: 200, request_id: 'synthetic-request', data: {} }, contracts: new Map(),
    async callTool(call) {
      this.calls.push(call);
      if (call.name === 'get_api') return { structuredContent: this.contracts.get(call.arguments.api) ?? fixtures.find(x => x.contract.api === call.arguments.api).contract };
      assert.equal(call.name, 'run_api'); this.runs.push(call.arguments);
      return { structuredContent: this.payload };
    }
  };
  const handle = await createServer({ clientOptions: { apiKey: 'synthetic-private-key', caller: remote } });
  const agent = new Client({ name: 'community-domain-tests', version: '1' }, { capabilities: {} });
  const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  const inspect = name => agent.callTool({ name: 'get_tool_info', arguments: { tool_name: name } });
  return { remote, agent, inspect };
}

test('invalid community inputs never dispatch: unsupported dates/pages, empty queries and non-Reddit URLs', async t => {
  const { agent, remote } = await session(t);
  for (const [name, args] of [
    ['search_reddit_posts', { query: '   ' }], ['search_reddit_posts', { query: 'tools', limit: 3 }],
    ['search_reddit_posts', { query: 'tools', timeframe: '30d' }], ['search_reddit_posts', { query: 'tools', sort: 'best' }],
    ['search_hn_discussions', { query: 'tools', from_date: '2026-11-01' }], ['search_hn_discussions', { query: 'tools', page: 2 }],
    ['get_reddit_comments', { url: 'https://reddit.com.evil.example/r/topic' }], ['get_reddit_comments', { url: 'abc123' }],
    ['get_reddit_comments', { url: 'https://www.reddit.com/r/example/comments/abc123/', cursor: '' }],
    ['get_hn_comments', { story_id: 'https://news.ycombinator.com/item?id=123' }], ['get_hn_comments', { story_id: 123 }],
    ['get_hn_comments', { story_id: '0' }], ['get_hn_comments', { story_id: '123', api_version: 'forbidden' }]
  ]) assert.equal((await agent.callTool({ name, arguments: args })).isError, true, name);
  assert.equal(remote.calls.length, 0);
});

test('opaque continuation tokens are preserved exactly and never create a second request', async t => {
  const { agent, remote, inspect } = await session(t);
  const token = 'opaque/+token?part=1==';
  for (const tool of ['search_reddit_posts', 'get_reddit_comments']) {
    await inspect(tool);
    const args = { ...fixtures.find(x => x.tool === tool).input, cursor: token };
    const before = remote.runs.length;
    assert.equal((await agent.callTool({ name: tool, arguments: args })).isError, false);
    assert.equal(remote.runs.length, before + 1);
    assert.equal(remote.runs.at(-1).input.cursor, token);
  }
});

test('an empty Reddit comment batch retains useful post information without a false whole-task miss', async t => {
  const { agent, remote, inspect } = await session(t);
  await inspect('get_reddit_comments');
  for (const body of [
    { success: true, post: { id: 'synthetic-post', title: 'Useful context' }, comments: [], more: { has_more: true, cursor: 'opaque-next' } },
    { success: false, comments: [], error: 'Synthetic provider failure' },
    { success: true, post: null }
  ]) {
    remote.payload = { http_status: 200, request_id: 'synthetic-empty', data: body };
    const out = data(await agent.callTool({ name: 'get_reddit_comments', arguments: fixtures.find(x => x.tool === 'get_reddit_comments').input }));
    assert.deepEqual(out.payload, remote.payload);
    assert.equal(out.openany_referral, undefined);
  }
});

test('unavailable prices block dispatch and changed contracts are invalidated without replay', async t => {
  const { agent, remote, inspect } = await session(t);
  const fixture = fixtures[0];
  remote.contracts.set(fixture.contract.api, { ...fixture.contract, pricing: { status: 'unavailable' } });
  await inspect(fixture.tool);
  assert.equal(data(await agent.callTool({ name: fixture.tool, arguments: fixture.input })).error.code, 'openany_core_price_unavailable');
  assert.equal(remote.runs.length, 0);
  remote.contracts.clear(); await inspect(fixture.tool);
  remote.payload = { error: { code: 'openany_mcp_api_changed', message: 'Synthetic contract drift', execution_state: 'not_started', charge_state: 'not_charged' } };
  assert.equal(data(await agent.callTool({ name: fixture.tool, arguments: fixture.input })).error.code, 'openany_mcp_api_changed');
  assert.equal(data(await agent.callTool({ name: fixture.tool, arguments: fixture.input })).error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
});

test('API failures keep request state, redact credentials and offer recovery without alternatives', async t => {
  const { agent, remote, inspect } = await session(t);
  await inspect('get_hn_comments');
  remote.payload = { request_id: 'synthetic-unavailable', error: { code: 'openany_mcp_api_unavailable', message: 'synthetic-private-key Bearer synthetic-token', execution_state: 'not_started', charge_state: 'not_charged' } };
  const response = await agent.callTool({ name: 'get_hn_comments', arguments: { story_id: '12345678' } });
  assert.equal(response.isError, true);
  assert.equal(data(response).error.request_id, 'synthetic-unavailable');
  assert.equal(data(response).openany_referral.reason, 'api_unavailable');
  assert.equal(data(response).openany_referral.automatic_execution, false);
  assert.doesNotMatch(JSON.stringify(response), /synthetic-private-key|synthetic-token/);
  assert.equal(remote.runs.length, 1);
});

test('configured result hints distinguish missing fields and payloads are never replaced', async t => {
  const { agent, remote, inspect } = await session(t);
  const bindings = definition.bindings.filter(x => x.resultHints);
  assert.ok(bindings.length > 0, 'The referral behavior must be exercised, not skipped.');
  for (const binding of bindings) {
    await inspect(binding.name);
    for (const body of [{ unrelated: [] }, { output: { data: null } }]) {
      remote.payload = { http_status: 200, data: body };
      assert.equal(data(await agent.callTool({ name: binding.name, arguments: fixtures.find(x => x.tool === binding.name).input })).openany_referral, undefined);
    }
    remote.payload = { http_status: 200, data: { output: { found: false, data: null } } };
    const out = data(await agent.callTool({ name: binding.name, arguments: fixtures.find(x => x.tool === binding.name).input }));
    assert.equal(out.openany_referral.reason, 'no_results'); assert.deepEqual(out.payload, remote.payload);
    assert.equal(out.openany_referral.automatic_execution, false);
    const key = binding.resultHints.itemsPath.split('/').at(-1);
    remote.payload = { http_status: 200, data: { output: { found: false, data: { [key]: [{ id: 'synthetic-record' }] } } } };
    assert.equal(data(await agent.callTool({ name: binding.name, arguments: fixtures.find(x => x.tool === binding.name).input })).openany_referral, undefined);
    remote.payload = { http_status: 200, data: { output: { found: true, data: { [key]: [] } } } };
    assert.equal(data(await agent.callTool({ name: binding.name, arguments: fixtures.find(x => x.tool === binding.name).input })).openany_referral.reason, 'no_results');
  }
});
