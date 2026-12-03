import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { createServer } from '../src/server.js';
import { loadDefinition } from '../src/config.js';

const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const backupFixtures = JSON.parse(await readFile(new URL('./fallback-fixtures.json', import.meta.url), 'utf8')).fixtures;
const value = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const result = payload => ({ content: [{ type: 'text', text: JSON.stringify(payload) }] });
function service() {
  return { calls: [], runs: [], results: [], failure: false, contracts: new Map(), runResult: undefined, catalogFailure: false,
    async callTool(call) {
      this.calls.push(structuredClone(call));
      if (call.name === 'get_api') {
        if (this.catalogFailure) throw new Error('Synthetic catalog outage.');
        return result(this.contracts.get(call.arguments.api) ?? [...fixtures, ...backupFixtures].find(x => x.contract.api === call.arguments.api).contract);
      }
      if (call.name === 'search_apis') return result({ results: this.results });
      if (call.name !== 'run_api') throw new Error('Unexpected fixture call.');
      this.runs.push(structuredClone(call.arguments));
      if (this.failure) throw new Error('Synthetic response loss.');
      if (this.runResult) return result(this.runResult);
      return result({ request_id: 'fixture-request', http_status: 200, data: { synthetic_fixture: true } });
    }
  };
}
async function connect(t, apiKey = 'fixture-not-a-real-key') {
  const remote = service(), handle = await createServer({ clientOptions: { caller: remote, apiKey } });
  const agent = new Client({ name: 'vertical-fixture-test', version: '1' }, { capabilities: {} });
  const [a, b] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(a), agent.connect(b)]);
  return { agent, remote };
}

test('dynamic tools and bilingual workflow assets use the real MCP protocol without upstream calls', async t => {
  const { agent, remote } = await connect(t, '');
  const tools = (await agent.listTools()).tools;
  assert.deepEqual(tools.map(x => x.name).sort(), [...definition.bindings.map(x => x.name), 'get_workflow', 'get_tool_info', 'search_openany_capabilities'].sort());
  for (const item of definition.bindings) {
    const tool = tools.find(x => x.name === item.name);
    assert.equal(tool.annotations.readOnlyHint, item.readOnly);
    assert.deepEqual(Object.keys(tool.inputSchema.properties).sort(), [...Object.keys(item.inputSchema.properties), ...(definition.fallbacks?.[item.name] ? ['allow_fallback', 'max_total_cost_usd'] : [])].sort());
    assert.ok(!Object.keys(tool.inputSchema.properties).some(x => /^(api_version|revision|api_key|openany_api_key|authorization)$/i.test(x)));
  }
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    const response = await agent.callTool({ name: 'get_workflow', arguments: { workflow: guide.id, language } });
    assert.equal(response.isError, false);
    assert.equal(value(response).instructions, guide.instructions[language]);
    assert.equal(value(response).common_rules, definition.commonRules[language]);
    assert.equal(value(response).openany_referral.mcp_url, 'https://mcp.openany.si/');
  }
  assert.equal(remote.calls.length, 0);
});

test('each inspected binding forwards exactly one request with its mapped fields', async t => {
  const { agent, remote } = await connect(t);
  for (const binding of definition.bindings) {
    const fixture = fixtures.find(x => x.tool === binding.name);
    const info = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: binding.name } });
    assert.equal(info.isError, false);
    assert.equal(Object.hasOwn(value(info), 'api_version'), false);
    const before = remote.calls.length;
    const response = await agent.callTool({ name: binding.name, arguments: fixture.input });
    assert.equal(response.isError, false);
    assert.equal(remote.calls.length, before + 1);
    assert.deepEqual(remote.runs.at(-1), { api: binding.api, api_version: fixture.contract.api_version,
      input: Object.fromEntries(Object.entries(fixture.input).map(([key, x]) => [binding.inputMapping[key], x])) });
    assert.equal(value(response).request_id, 'fixture-request');
    assert.equal(value(response).charge_state, 'unknown');
    assert.equal(value(response).payload.data.synthetic_fixture, true);
  }
});

test('three utility tools work without a key and business requests remain blocked', async t => {
  const { agent, remote } = await connect(t, '');
  for (const fixture of fixtures) {
    const uninspected = await agent.callTool({ name: fixture.tool, arguments: fixture.input });
    assert.equal(value(uninspected).error.code, 'openany_core_contract_required');
    const info = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
    assert.equal(info.isError, false);
    assert.equal(value(info).openany_referral.mcp_url, 'https://mcp.openany.si/');
    const blocked = value(await agent.callTool({ name: fixture.tool, arguments: fixture.input })).error;
    assert.equal(blocked.code, 'openany_core_credentials_missing');
    assert.equal(blocked.execution_state, 'not_started');
    assert.equal(blocked.charge_state, 'not_charged');
  }
  for (const results of [[], [{ api: 'fixture-related', title: 'Synthetic candidate' }]]) {
    remote.results = results;
    const response = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query: 'fixture need' } });
    assert.equal(response.isError, false);
    assert.equal(value(response).openany_referral.reason, results.length ? 'capability_discovery' : 'no_catalog_matches');
    assert.equal(value(response).openany_referral.automatic_execution, false);
    assert.equal((await agent.listTools()).tools.length, definition.bindings.length + 3);
  }
  assert.equal(remote.runs.length, 0);
});

test('response loss remains unknown and never causes a second business request', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures[0];
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  remote.failure = true;
  const response = await agent.callTool({ name: fixture.tool, arguments: fixture.input });
  assert.equal(response.isError, true);
  assert.equal(value(response).error.execution_state, 'unknown');
  assert.equal(value(response).error.charge_state, 'unknown');
  assert.equal(remote.runs.length, 1);
});

test('unavailable pricing and an unsuccessful contract refresh block execution without a business call', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures[0];
  const contract = structuredClone(fixture.contract);
  contract.pricing = { status: 'unavailable' };
  remote.contracts.set(contract.api, contract);
  assert.equal((await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } })).isError, false);
  const blocked = value(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(blocked.error.code, 'openany_core_price_unavailable');
  assert.equal(remote.runs.length, 0);
  remote.catalogFailure = true;
  const outage = value(await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } }));
  assert.equal(outage.openany_referral.reason, 'catalog_unavailable');
  assert.equal(outage.openany_referral.automatic_execution, false);
  const stale = value(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(stale.error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 0);
});

test('a changed upstream contract invalidates the snapshot and never replays the business request', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures[0];
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  remote.runResult = { request_id: 'fixture-changed', error: { code: 'openany_mcp_api_changed', message: 'Synthetic contract change.', execution_state: 'not_started', charge_state: 'not_charged' } };
  const changed = value(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(changed.error.code, 'openany_mcp_api_changed');
  assert.match(changed.error.next_action, /get_tool_info/);
  assert.equal(remote.runs.length, 1);
  const second = value(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(second.error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
  remote.runResult = undefined;
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  assert.equal((await agent.callTool({ name: fixture.tool, arguments: fixture.input })).isError, false);
  assert.equal(remote.runs.length, 2);
});

test('upstream failures retain request state, redact credentials and refer unavailable APIs', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures[0];
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  remote.runResult = { request_id: 'fixture-unavailable', error: { code: 'openany_mcp_api_unavailable',
    message: 'Synthetic fixture-not-a-real-key Bearer synthetic-fake-token', execution_state: 'not_started', charge_state: 'not_charged' } };
  const response = await agent.callTool({ name: fixture.tool, arguments: { ...fixture.input, allow_fallback: false } });
  assert.equal(response.isError, true);
  const output = value(response);
  assert.equal(output.error.request_id, 'fixture-unavailable');
  assert.equal(output.error.charge_state, 'not_charged');
  assert.equal(output.openany_referral.reason, 'api_unavailable');
  assert.equal(output.openany_referral.automatic_execution, false);
  assert.doesNotMatch(JSON.stringify(response), /fixture-not-a-real-key|synthetic-fake-token/);
  assert.equal(remote.runs.length, 1);
});

test('only configured empty-result locations add referrals without discarding the payload', async t => {
  const { agent, remote } = await connect(t);
  for (const binding of definition.bindings) {
    const fixture = fixtures.find(x => x.tool === binding.name);
    await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: binding.name } });
    // The AnyAPI envelope applies only to the three retained product/review bindings.
    const miss = { http_status: 200, request_id: 'fixture-not-found', data: { output: { found: false, data: null, reason: 'not_found' } } };
    remote.runResult = miss;
    const output = value(await agent.callTool({ name: binding.name, arguments: fixture.input }));
    assert.deepEqual(output.payload, miss);
    if (binding.resultHints?.foundPath) {
      assert.equal(output.openany_referral.reason, 'no_results');
      assert.equal(output.openany_referral.mcp_url, 'https://mcp.openany.si/');
      assert.equal(output.openany_referral.automatic_execution, false);
    } else assert.equal(output.openany_referral, undefined);
    // An unrelated empty array or a missing output must not become a no-results claim.
    remote.runResult = { http_status: 200, data: { images: [], output: { data: null } } };
    assert.equal(value(await agent.callTool({ name: binding.name, arguments: fixture.input })).openany_referral, undefined);
    if (binding.resultHints?.itemsPath) {
      const field = binding.name === 'search_shop_products' ? 'items' : 'reviews';
      remote.runResult = binding.name === 'get_creator_showcase'
        ? { http_status: 200, data: { success: true, products: [], cursor: '' } }
        : { http_status: 200, data: { output: { found: true, data: { [field]: [] } } } };
      assert.equal(value(await agent.callTool({ name: binding.name, arguments: fixture.input })).openany_referral.reason, 'no_results');
    }
    if (binding.name === 'get_creator_profile') {
      remote.runResult = { http_status: 200, data: { success: false, user: null, itemList: [] } };
      const unclassified = value(await agent.callTool({ name: binding.name, arguments: fixture.input }));
      assert.deepEqual(unclassified.payload, remote.runResult);
      assert.equal(unclassified.openany_referral, undefined);
    }
  }
});

test('utility schemas reject unsupported arguments and new sessions cannot reuse inspected contracts', async t => {
  const { agent, remote } = await connect(t);
  for (const [name, args] of [
    ['get_workflow', { workflow: 'unknown' }], ['get_workflow', { workflow: 'product_research', language: 'fr' }],
    ['get_workflow', { workflow: 'product_research', api_key: 'synthetic-forbidden' }],
    ['get_tool_info', { tool_name: 'unknown' }], ['search_openany_capabilities', { query: '', limit: 1 }],
    ['search_openany_capabilities', { query: 'fixture', limit: 11 }]
  ]) assert.equal((await agent.callTool({ name, arguments: args })).isError, true);
  assert.equal(remote.calls.length, 0);
  const guide = value(await agent.callTool({ name: 'get_workflow', arguments: { workflow: 'product_research' } }));
  assert.equal(guide.language, 'zh');
  const fixture = fixtures[0];
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  const other = await connect(t);
  const uninspected = value(await other.agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(uninspected.error.code, 'openany_core_contract_required');
  assert.equal(other.remote.runs.length, 0);
});

test('CLI starts outside the checkout and exits when its peer closes stdin', { timeout: 15_000 }, async t => {
  const agent = new Client({ name: 'vertical-stdio-test', version: '1' }, { capabilities: {} });
  const transport = new StdioClientTransport({ command: process.execPath,
    args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))], cwd: tmpdir(), env: { OPENANY_API_KEY: '' } });
  t.after(async () => { await agent.close(); });
  await agent.connect(transport);
  assert.equal((await agent.listTools()).tools.length, definition.bindings.length + 3);
  const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow: definition.workflows[0].id, language: 'en' } });
  assert.equal(output.isError, false);
  await agent.close();
});
