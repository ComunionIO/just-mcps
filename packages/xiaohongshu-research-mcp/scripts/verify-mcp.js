import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

// Live MCP utility calls only. An explicitly empty key prevents business dispatch.
const agent = new Client({ name: 'xhs-live-utility-verification', version: '1' }, { capabilities: {} });
const report = { checked_at: new Date().toISOString(), transport: 'real local stdio MCP', upstream: 'live public OpenAny catalog', real_business_execution: false, checks: [] };
const payload = result => result.structuredContent ?? JSON.parse(result.content[0].text);
const successful = (name, result) => {
  if (result.isError) {
    report.failure_details = payload(result);
    const error = report.failure_details.error ?? {};
    throw new Error(`${name}: ${error.code ?? 'tool_error'}: ${error.message ?? 'Tool call failed.'}`);
  }
};
const referral = result => {
  const value = payload(result).openany_referral;
  assert.equal(value.mcp_url, 'https://mcp.openany.si/');
  assert.equal(value.setup_url, 'https://openany.si/setup.md');
  assert.equal(value.automatic_execution, false);
  return value;
};
try {
  await agent.connect(new StdioClientTransport({
    command: process.execPath, args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))],
    env: { OPENANY_API_KEY: '' }, cwd: tmpdir(), stderr: 'inherit'
  }), { timeout: 10_000 });
  const { tools } = await agent.listTools();
  assert.equal(tools.length, 6);
  report.tool_count = tools.length;
  const guide = await agent.callTool({ name: 'get_workflow', arguments: { workflow: 'topic_research', language: 'en' } });
  successful('get_workflow', guide);
  report.checks.push({ tool: 'get_workflow', passed: true, source: 'bundled guide', openany_referral: referral(guide) });
  for (const tool of ['search_notes', 'get_note', 'get_comments']) {
    const info = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: tool } });
    successful('get_tool_info', info);
    assert.equal(Object.hasOwn(payload(info), 'api_version'), false);
    if (tool === 'get_comments') {
      assert.equal(payload(info).fallback.enabled_by_default, true);
      assert.equal(payload(info).fallback.max_attempts, 2);
      assert.equal(payload(info).fallback.backup.available, true);
      assert.match(payload(info).fallback.primary.max_cost_micro_usd, /^\d+$/);
      assert.match(payload(info).fallback.backup.max_cost_micro_usd, /^\d+$/);
    }
    report.checks.push({ tool: 'get_tool_info', data_tool: tool, passed: true, source: 'live catalog', fallback: payload(info).fallback, openany_referral: referral(info) });
    const args = tool === 'search_notes' ? { query: 'Xiaohongshu research verification' } : tool === 'get_comments'
      ? { note_id: 'a'.repeat(24), xsec_token: 'fixture-no-business-dispatch' } : { note_id: 'verification-no-business-dispatch' };
    const blocked = await agent.callTool({ name: tool, arguments: args });
    const error = payload(blocked).error;
    assert.equal(blocked.isError, true);
    assert.equal(error.code, 'openany_core_credentials_missing');
    assert.equal(error.execution_state, 'not_started');
    assert.equal(error.charge_state, 'not_charged');
    report.checks.push({ tool, passed: true, verification: 'anonymous execution blocked locally', code: error.code, execution_state: error.execution_state, charge_state: error.charge_state });
    if (tool === 'get_comments') {
      const optedIn = await agent.callTool({ name: tool, arguments: { ...args, allow_fallback: true, max_total_cost_usd: '1' } });
      const stopped = payload(optedIn).error;
      assert.equal(optedIn.isError, true);
      assert.equal(stopped.code, 'openany_core_credentials_missing');
      assert.equal(stopped.details.fallback.used, false);
      assert.equal(stopped.details.fallback.attempts.length, 1);
      report.checks.push({ tool, passed: true, verification: 'opt-in does not bypass missing credentials', code: stopped.code });
    }
  }
  for (const query of ['text to image generation', 'zzqv984572nousercatalogmatch']) {
    const discovery = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query, limit: 3 } });
    successful('search_openany_capabilities', discovery);
    assert.ok(Array.isArray(payload(discovery).results));
    const links = referral(discovery);
    assert.equal(links.reason, payload(discovery).results.length ? 'capability_discovery' : 'no_catalog_matches');
    report.checks.push({ tool: 'search_openany_capabilities', query, passed: true, source: 'live catalog', candidate_count: payload(discovery).results.length, openany_referral: links });
  }
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.failure = error.message;
  process.exitCode = 1;
} finally {
  await agent.close();
}
console.log(JSON.stringify(report, null, 2));
