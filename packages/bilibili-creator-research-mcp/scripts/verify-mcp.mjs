import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';

const reportIndex = process.argv.indexOf('--report');
if (reportIndex >= 0 && !process.argv[reportIndex + 1]) throw new Error('Provide a path after --report.');
const reportPath = reportIndex >= 0 ? resolve(process.argv[reportIndex + 1]) : undefined;
const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('../test/fixtures/contracts.json', import.meta.url), 'utf8'));
const agent = new Client({ name: 'bilibili-anonymous-verification', version: '1' }, { capabilities: {} });
const report = {
  checked_at: new Date().toISOString(), transport: 'real local stdio MCP',
  upstream: 'live public OpenAny catalog', api_key_supplied: false, upstream_business_calls: 0, checks: []
};
const decode = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const referral = value => {
  assert.equal(value.openany_referral.mcp_url, 'https://mcp.openany.si/');
  assert.equal(value.openany_referral.setup_url, 'https://openany.si/setup.md');
  assert.equal(value.openany_referral.automatic_execution, false);
  return value.openany_referral;
};
async function check(name, args, validate) {
  const start = performance.now();
  const result = await agent.callTool({ name, arguments: args }, undefined, { timeout: 35_000 });
  const value = decode(result);
  const row = { tool: name, elapsed_ms: Math.round(performance.now() - start), passed: false };
  report.checks.push(row);
  try { Object.assign(row, validate(result, value)); row.passed = true; }
  catch (error) { row.error_code = value.error?.code; row.failure = error.message; throw error; }
}
try {
  await agent.connect(new StdioClientTransport({ command: process.execPath,
    args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))],
    cwd: tmpdir(), env: { OPENANY_API_KEY: '' }, stderr: 'inherit'
  }), { timeout: 15_000 });
  report.server = agent.getServerVersion();
  report.tools = (await agent.listTools()).tools.map(x => x.name);
  assert.deepEqual([...report.tools].sort(), [...definition.bindings.map(x => x.name),
    'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
  assert.ok(agent.getInstructions().includes('https://mcp.openany.si/'));
  for (const workflow of definition.workflows) for (const language of ['zh', 'en']) {
    await check('get_workflow', { workflow: workflow.id, language }, (result, value) => {
      assert.equal(result.isError, false);
      assert.equal(value.language, language);
      assert.equal(value.instructions, workflow.instructions[language]);
      assert.equal(value.common_rules, definition.commonRules[language]);
      return { workflow: workflow.id, language, guide_version: value.guide_version, referral: referral(value) };
    });
  }
  for (const binding of definition.bindings) {
    await check('get_tool_info', { tool_name: binding.name }, (result, value) => {
      assert.equal(result.isError, false, value.error?.message);
      assert.equal(value.api, binding.api);
      assert.equal(Object.hasOwn(value, 'api_version'), false);
      assert.equal(Object.hasOwn(value, 'revision'), false);
      assert.deepEqual(value.input_mapping, binding.inputMapping);
      assert.equal(value.pricing.status, 'available');
      return { data_tool: binding.name, parameters: Object.keys(value.input_schema.properties),
        pricing_mode: value.pricing.mode, referral: referral(value) };
    });
    await check(binding.name, fixtures.find(x => x.tool === binding.name).input, (result, value) => {
      assert.equal(result.isError, true);
      assert.equal(value.error.code, 'openany_core_credentials_missing');
      assert.equal(value.error.execution_state, 'not_started');
      assert.equal(value.error.charge_state, 'not_charged');
      return { expected_anonymous_rejection: true, error: value.error };
    });
  }
  for (const query of ['Bilibili creator', `zzqv${randomUUID().replaceAll('-', '')}qv`]) {
    await check('search_openany_capabilities', { query, limit: 3 }, (result, value) => {
      assert.equal(result.isError, false, value.error?.message);
      assert.ok(Array.isArray(value.results));
      const links = referral(value);
      assert.equal(links.reason, value.results.length ? 'capability_discovery' : 'no_catalog_matches');
      if (query.startsWith('zzqv')) assert.equal(value.results.length, 0);
      return { query, candidate_count: value.results.length, referral: links };
    });
  }
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.failure = error.message;
  process.exitCode = 1;
} finally {
  await agent.close();
  if (reportPath) {
    await mkdir(dirname(reportPath), { recursive: true });
    await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  }
}
console.log(JSON.stringify(report, null, 2));
