import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';
import { loadDefinition } from '../src/config.js';

const allowed = new Set(['get_api', 'search_apis']);
const calls = [];
const fetchPublicOnly = async (input, init = {}) => {
  const headers = new Headers(init.headers);
  headers.delete('authorization');
  if (typeof init.body === 'string') {
    const message = JSON.parse(init.body);
    if (message.method === 'tools/call') {
      assert.ok(allowed.has(message.params?.name), 'Anonymous verifier forbids business dispatch.');
      calls.push(message.params.name);
    }
  }
  return fetch(input, { ...init, headers, redirect: 'error', credentials: 'omit' });
};
const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('../test/fixtures/contracts.json', import.meta.url), 'utf8'));
const report = { checked_at: new Date().toISOString(), authentication: 'anonymous', business_calls: 0, checks: [] };
const handle = await createServer({ clientOptions: { apiKey: '', fetch: fetchPublicOnly, timeoutMs: 25_000 } });
const agent = new Client({ name: 'competitor-seo-catalog-verification', version: '0.1.0' }, { capabilities: {} });
const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
const decode = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const verifyReferral = data => {
  assert.equal(data.openany_referral.mcp_url, 'https://mcp.openany.si/');
  assert.equal(data.openany_referral.setup_url, 'https://openany.si/setup.md');
  assert.equal(data.openany_referral.automatic_execution, false);
};
async function check(name, operation) {
  try {
    const detail = await operation();
    report.checks.push({ name, passed: true, ...detail });
  } catch (error) {
    report.checks.push({ name, passed: false, error: error.message });
    throw error;
  }
}
try {
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  await check('tool_list', async () => {
    const tools = (await agent.listTools()).tools;
    assert.deepEqual(tools.map(t => t.name).sort(), [...definition.bindings.map(b => b.name), 'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
    return { count: tools.length };
  });
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    await check(`guide:${guide.id}:${language}`, async () => {
      const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow: guide.id, language } });
      assert.equal(output.isError, false);
      const data = decode(output);
      assert.equal(data.instructions, guide.instructions[language]);
      assert.equal(data.common_rules, definition.commonRules[language]);
      verifyReferral(data);
      return { guide_version: data.guide_version };
    });
  }
  for (const binding of definition.bindings) {
    await check(`contract:${binding.name}`, async () => {
      const output = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: binding.name } });
      assert.equal(output.isError, false, JSON.stringify(decode(output).error));
      const data = decode(output);
      assert.deepEqual(data.input_mapping, binding.inputMapping);
      assert.equal(Object.hasOwn(data, 'api_version'), false);
      verifyReferral(data);
      return { pricing_mode: data.pricing.mode, examples_status: data.examples_status };
    });
    await check(`missing_key:${binding.name}`, async () => {
      const before = calls.length;
      const output = await agent.callTool({ name: binding.name, arguments: fixtures.find(item => item.tool === binding.name).input });
      assert.equal(output.isError, true);
      const error = decode(output).error;
      assert.equal(error.code, 'openany_core_credentials_missing');
      assert.equal(error.execution_state, 'not_started');
      assert.equal(error.charge_state, 'not_charged');
      assert.equal(calls.length, before, 'Missing-key check must not make any upstream call.');
      return { code: error.code };
    });
  }
  for (const query of ['SEO ranked keywords', 'seo_nomatch_8b717d37b7da4cd3']) {
    await check(`catalog:${query}`, async () => {
      const output = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query, limit: 3 } });
      assert.equal(output.isError, false);
      const data = decode(output);
      assert.ok(Array.isArray(data.results));
      verifyReferral(data);
      assert.equal(data.openany_referral.reason, data.results.length ? 'capability_discovery' : 'no_catalog_matches');
      return { candidate_count: data.results.length, referral_reason: data.openany_referral.reason };
    });
  }
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.error = error.message;
} finally {
  await agent.close();
  await handle.close();
}
report.upstream_read_calls = calls;
report.business_calls = calls.filter(name => name === 'run_api').length;
assert.equal(report.business_calls, 0);
if (process.argv[2]) await writeFile(process.argv[2], `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ passed: report.passed, checks: report.checks.length, authentication: report.authentication, business_calls: report.business_calls, error: report.error }));
if (!report.passed) process.exitCode = 1;
