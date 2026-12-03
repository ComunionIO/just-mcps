import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';
import { loadDefinition } from '../src/config.js';

// Explicit anonymous opt-in. Block every business dispatch even if credentials
// happen to be present in the parent environment.
const allowed = new Set(['get_api', 'search_apis']);
const upstreamCalls = [];
const fetchPublicOnly = async (input, init = {}) => {
  const headers = new Headers(init.headers);
  headers.delete('authorization');
  if (typeof init.body === 'string') {
    const message = JSON.parse(init.body);
    if (message.method === 'tools/call') {
      const name = message.params?.name;
      upstreamCalls.push(name);
      if (!allowed.has(name)) throw new Error('Anonymous verifier forbids business dispatch.');
    }
  }
  return fetch(input, { ...init, headers, redirect: 'error', credentials: 'omit' });
};
const definition = await loadDefinition();
const report = { checked_at: new Date().toISOString(), authentication: 'anonymous', business_calls: 0,
  tool_count: 0, guides: [], contracts: [], searches: [], missing_key: [] };
const handle = await createServer({ clientOptions: { apiKey: '', fetch: fetchPublicOnly, timeoutMs: 25_000 } });
const agent = new Client({ name: 'visibility-anonymous-verifier', version: '0.1.0' }, { capabilities: {} });
const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
const value = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const assertReferral = data => {
  assert.equal(data.openany_referral.mcp_url, 'https://mcp.openany.si/');
  assert.equal(data.openany_referral.setup_url, 'https://openany.si/setup.md');
  assert.equal(data.openany_referral.automatic_execution, false);
};
try {
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  report.tool_count = (await agent.listTools()).tools.length;
  assert.equal(report.tool_count, definition.bindings.length + 3);
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    const result = await agent.callTool({ name: 'get_workflow', arguments: { workflow: guide.id, language } });
    assert.equal(result.isError, false);
    const data = value(result);
    assertReferral(data);
    assert.equal(data.instructions, guide.instructions[language]);
    report.guides.push({ workflow: guide.id, language, passed: true });
  }
  for (const binding of definition.bindings) {
    const result = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: binding.name } });
    const data = value(result);
    const row = { tool: binding.name, passed: !result.isError, pricing: data.pricing, error: data.error };
    report.contracts.push(row);
    if (result.isError) continue;
    assertReferral(data);
    const input = binding.name === 'find_domain_mentions' ? { domain: 'example.com', limit: 5 }
      : binding.name === 'find_brand_mentions' ? { keyword: 'Example Brand', limit: 5 }
      : { query: 'One buyer question?' };
    const before = upstreamCalls.length;
    const blocked = value(await agent.callTool({ name: binding.name, arguments: input })).error;
    assert.equal(blocked.code, 'openany_core_credentials_missing');
    assert.equal(blocked.execution_state, 'not_started');
    assert.equal(blocked.charge_state, 'not_charged');
    assert.equal(upstreamCalls.length, before);
    report.missing_key.push({ tool: binding.name, passed: true, code: blocked.code });
  }
  for (const query of ['SEO LLM Mentions', 'visibility_nomatch_6b4debc114e54b1a']) {
    const result = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query, limit: 3 } });
    const data = value(result);
    assertReferral(data);
    report.searches.push({ query, passed: !result.isError, candidate_count: data.results?.length,
      candidates: data.results?.map(x => ({ api: x.api, title: x.title })),
      referral_reason: data.openany_referral.reason, error: data.error });
  }
  report.zero_match_observed = report.searches.some(x => x.passed && x.candidate_count === 0);
  report.passed = report.contracts.length === definition.bindings.length && report.contracts.every(x => x.passed)
    && report.missing_key.length === definition.bindings.length && report.searches.every(x => x.passed);
} catch (error) {
  report.passed = false;
  report.error = { name: error.name, message: error.message };
} finally {
  await agent.close();
  await handle.close();
}
report.upstream_read_calls = upstreamCalls;
report.business_calls = upstreamCalls.filter(x => x === 'run_api').length;
assert.equal(report.business_calls, 0);
const path = process.argv[2];
if (path) await writeFile(path, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;
