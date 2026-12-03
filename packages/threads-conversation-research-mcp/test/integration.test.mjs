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
const backupFixtures = JSON.parse(await readFile(new URL('./fixtures/fallbacks.json', import.meta.url), 'utf8'));
const value = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const result = payload => ({ content: [{ type: 'text', text: JSON.stringify(payload) }] });
function service() {
  return { calls: [], runs: [], results: [], failure: false,
    async callTool(call) {
      this.calls.push(structuredClone(call));
      if (call.name === 'get_api') return result(fixtures.find(x => x.contract.api === call.arguments.api)?.contract ?? backupFixtures.find(x => x.contract.api === call.arguments.api)?.contract);
      if (call.name === 'search_apis') return result({ results: this.results });
      if (call.name !== 'run_api') throw new Error('Unexpected fixture call.');
      this.runs.push(structuredClone(call.arguments));
      if (this.failure) throw new Error('Synthetic response loss.');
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
    assert.deepEqual(Object.keys(tool.inputSchema.properties).sort(), [...Object.keys(item.inputSchema.properties), ...(definition.fallbacks[item.name] ? ['allow_fallback', 'max_total_cost_usd'] : [])].sort());
    assert.ok(!Object.keys(tool.inputSchema.properties).some(x => /^(api_version|revision|api_key|openany_api_key|authorization)$/i.test(x)));
  }
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    const response = await agent.callTool({ name: 'get_workflow', arguments: { workflow: guide.id, language } });
    assert.equal(response.isError, false);
    assert.equal(value(response).instructions, guide.instructions[language]);
    assert.equal(value(response).common_rules, definition.commonRules[language]);
    assert.equal(value(response).openany_referral.mcp_url, 'https://mcp.openany.si/');
  }
  const defaultGuide = value(await agent.callTool({ name: 'get_workflow', arguments: { workflow: definition.workflows[0].id } }));
  assert.equal(defaultGuide.language, 'zh', 'Review README language defaults when upgrading the shared SDK.');
  assert.equal(defaultGuide.common_rules, definition.commonRules.zh);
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
