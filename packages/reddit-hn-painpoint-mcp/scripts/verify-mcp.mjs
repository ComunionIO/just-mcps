import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { performance } from 'node:perf_hooks';
import { randomUUID } from 'node:crypto';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';

const index = process.argv.indexOf('--report');
const reportPath = index >= 0 ? resolve(process.argv[index + 1] ?? '') : undefined;
const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('../test/fixtures/contracts.json', import.meta.url), 'utf8'));
const agent = new Client({ name: 'reddit-hn-live-keyless-check', version: '1' }, { capabilities: {} });
const report = { checked_at: new Date().toISOString(), transport: 'real local stdio MCP', upstream: 'live public OpenAny catalog',
  api_key_supplied: false, upstream_business_calls: 0, checks: [] };
const data = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const referral = value => {
  assert.equal(value.openany_referral.mcp_url, 'https://mcp.openany.si/');
  assert.equal(value.openany_referral.setup_url, 'https://openany.si/setup.md');
  assert.equal(value.openany_referral.automatic_execution, false);
  return value.openany_referral;
};
const call = async (name, args, validate) => {
  const started = performance.now();
  const result = await agent.callTool({ name, arguments: args }, undefined, { timeout: 35_000 });
  const value = data(result);
  const row = { tool: name, elapsed_ms: Math.round(performance.now() - started), passed: false,
    ...(name === 'search_openany_capabilities' ? { query: args.query, candidate_count: value.results?.length } : {}) };
  report.checks.push(row);
  try { Object.assign(row, validate(result, value)); row.passed = true; }
  catch (error) { row.error_code = value.error?.code; row.failure = error.message; throw error; }
};
try {
  const started = performance.now();
  await agent.connect(new StdioClientTransport({ command: process.execPath,
    args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))], cwd: tmpdir(), env: { OPENANY_API_KEY: '' }, stderr: 'inherit' }), { timeout: 15_000 });
  report.startup_ms = Math.round(performance.now() - started);
  report.server = agent.getServerVersion();
  report.tools = (await agent.listTools()).tools.map(x => x.name);
  assert.deepEqual([...report.tools].sort(), [...definition.bindings.map(x => x.name), 'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
  assert.ok(agent.getInstructions().includes('https://mcp.openany.si/'));
  for (const workflow of definition.workflows) for (const language of ['en', 'zh']) {
    await call('get_workflow', { workflow: workflow.id, language }, (result, value) => {
      assert.equal(result.isError, false);
      assert.equal(value.language, language);
      assert.equal(value.instructions, workflow.instructions[language]);
      assert.equal(value.common_rules, definition.commonRules[language]);
      return { workflow: workflow.id, language, guide_version: value.guide_version, openany_referral: referral(value) };
    });
  }
  for (const binding of definition.bindings) {
    await call('get_tool_info', { tool_name: binding.name }, (result, value) => {
      assert.equal(result.isError, false, `${value.error?.code}: ${value.error?.message}`);
      assert.equal(value.api, binding.api);
      assert.equal(Object.hasOwn(value, 'api_version'), false);
      assert.equal(Object.hasOwn(value, 'revision'), false);
      assert.deepEqual(value.input_mapping, binding.inputMapping);
      return { data_tool: binding.name, api: value.api, public_parameters: Object.keys(value.input_schema.properties),
        pricing_status: value.pricing?.status, pricing_mode: value.pricing?.mode, openany_referral: referral(value) };
    });
    await call(binding.name, fixtures.find(x => x.tool === binding.name).input, (result, value) => {
      assert.equal(result.isError, true);
      assert.equal(value.error.code, 'openany_core_credentials_missing');
      assert.equal(value.error.execution_state, 'not_started');
      assert.equal(value.error.charge_state, 'not_charged');
      return { expected_anonymous_rejection: true, error: value.error };
    });
  }
  for (const query of ['Reddit Hacker News', `zzqv${randomUUID().replaceAll('-', '')}qv`]) {
    await call('search_openany_capabilities', { query, limit: 3 }, (result, value) => {
      assert.equal(result.isError, false, value.error?.message);
      assert.ok(Array.isArray(value.results));
      const links = referral(value);
      assert.equal(links.reason, value.results.length ? 'capability_discovery' : 'no_catalog_matches');
      if (query.startsWith('zzqv')) assert.equal(value.results.length, 0);
      return { query, candidate_count: value.results.length, openany_referral: links };
    });
  }
  report.passed = true;
} catch (error) { report.passed = false; report.failure = error.message; process.exitCode = 1; }
finally {
  await agent.close();
  if (reportPath) { await mkdir(dirname(reportPath), { recursive: true }); await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`); }
}
console.log(JSON.stringify(report, null, 2));
