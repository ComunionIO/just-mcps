import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';

const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--report')) throw new Error('Usage: npm run verify:mcp -- [--report /path/report.json]');
const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('../test/fixtures/contracts.json', import.meta.url), 'utf8'));
const report = {
  checked_at: new Date().toISOString(), package: definition.serverInfo,
  authentication: 'anonymous; child OPENANY_API_KEY explicitly empty',
  business_calls: 0, tools: [], guides: [], contracts: [], searches: [], blocked_business_tools: [], passed: false
};
const agent = new Client({ name: 'china-company-risk-anonymous-verification', version: '1' }, { capabilities: {} });
const decode = response => response.structuredContent ?? JSON.parse(response.content[0].text);
const call = (name, input) => agent.callTool({ name, arguments: input }, undefined, { timeout: 25_000 });
try {
  await agent.connect(new StdioClientTransport({
    command: process.execPath, args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))],
    cwd: tmpdir(), env: { OPENANY_API_KEY: '' }, stderr: 'inherit'
  }), { timeout: 20_000 });
  report.tools = (await agent.listTools()).tools.map(x => x.name);
  assert.deepEqual([...report.tools].sort(), [...definition.bindings.map(x => x.name), 'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    const response = await call('get_workflow', { workflow: guide.id, language });
    const output = decode(response);
    assert.equal(response.isError, false);
    assert.equal(output.instructions, guide.instructions[language]);
    assert.equal(output.language, language);
    assert.equal(output.openany_referral.automatic_execution, false);
    report.guides.push({ workflow: guide.id, language, passed: true });
  }
  for (const binding of definition.bindings) {
    const response = await call('get_tool_info', { tool_name: binding.name });
    const output = decode(response);
    assert.equal(response.isError, false, JSON.stringify(output));
    assert.equal(output.tool_name, binding.name);
    assert.equal(output.openany_referral.mcp_url, 'https://mcp.openany.si/');
    assert.equal(Object.hasOwn(output, 'api_version'), false);
    report.contracts.push({ tool: binding.name, pricing: output.pricing, schema_compatible: true });
    const blocked = await call(binding.name, fixtures.find(x => x.tool === binding.name).input);
    const error = decode(blocked).error;
    assert.equal(blocked.isError, true);
    assert.equal(error.code, 'openany_core_credentials_missing');
    assert.equal(error.execution_state, 'not_started');
    assert.equal(error.charge_state, 'not_charged');
    report.blocked_business_tools.push({ tool: binding.name, code: error.code, execution_state: error.execution_state });
  }
  for (const [query, empty] of [['中国企业风险', false], ['zzqvtrp8x9n4b2c7w0d5f6h1j3k9s8u2', true]]) {
    const response = await call('search_openany_capabilities', { query, limit: 5 });
    const output = decode(response);
    assert.equal(response.isError, false, JSON.stringify(output));
    assert.ok(Array.isArray(output.results));
    assert.equal(output.results.length === 0, empty);
    assert.equal(output.openany_referral.reason, empty ? 'no_catalog_matches' : 'capability_discovery');
    assert.equal(output.openany_referral.automatic_execution, false);
    report.searches.push({ query, result_count: output.results.length, referral_reason: output.openany_referral.reason });
  }
  report.passed = true;
} catch (error) {
  report.failure = { name: error.name, message: error.message };
  process.exitCode = 1;
} finally {
  await agent.close();
  if (args[1]) await writeFile(args[1], `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
}
