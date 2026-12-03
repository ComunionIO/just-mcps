import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';

// Explicit anonymous verification: utilities plus local credential rejection only.
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--report')) {
  throw new Error('Usage: npm run verify:catalog -- [--report /path/to/report.json]');
}
const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('../test/fixtures/contracts.json', import.meta.url), 'utf8'));
const report = { checked_at: new Date().toISOString(), authentication: 'anonymous', business_calls: 0,
  mode: 'real package stdio MCP / anonymous live catalog', checks: [] };
const agent = new Client({ name: 'b2b-prospect-catalog-verification', version: '0.1.0' }, { capabilities: {} });
const value = response => response.structuredContent ?? JSON.parse(response.content[0].text);
async function check(name, operation) {
  try { report.checks.push({ name, passed: true, ...await operation() }); }
  catch (error) { report.checks.push({ name, passed: false, message: error.message }); }
}
try {
  await agent.connect(new StdioClientTransport({ command: process.execPath,
    args: [fileURLToPath(new URL('../bin/server.js', import.meta.url))],
    env: { OPENANY_API_KEY: '' }, stderr: 'inherit' }));
  await check('tool_list', async () => {
    const tools = (await agent.listTools()).tools;
    assert.deepEqual(tools.map(x => x.name).sort(), [...definition.bindings.map(x => x.name),
      'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
    return { count: tools.length };
  });
  for (const guide of definition.workflows) for (const language of ['zh', 'en']) {
    await check(`guide:${guide.id}:${language}`, async () => {
      const response = await agent.callTool({ name: 'get_workflow', arguments: { workflow: guide.id, language } });
      assert.equal(response.isError, false);
      const output = value(response);
      assert.equal(output.instructions, guide.instructions[language]);
      assert.equal(output.language, language);
      assert.equal(output.openany_referral.automatic_execution, false);
      return { language, guide_version: output.guide_version };
    });
  }
  for (const fixture of fixtures) {
    await check(`contract_and_no_key:${fixture.tool}`, async () => {
      const response = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
      assert.equal(response.isError, false, JSON.stringify(value(response)));
      const info = value(response);
      assert.equal(info.openany_referral.mcp_url, 'https://mcp.openany.si/');
      const blocked = await agent.callTool({ name: fixture.tool, arguments: fixture.input });
      assert.equal(blocked.isError, true);
      const failure = value(blocked).error;
      assert.equal(failure.code, 'openany_core_credentials_missing');
      assert.equal(failure.execution_state, 'not_started');
      assert.equal(failure.charge_state, 'not_charged');
      return { pricing: info.pricing, rejection: failure.code, execution_state: failure.execution_state,
        charge_state: failure.charge_state };
    });
  }
  for (const [query, expectedEmpty] of [['company business email', false], ['zzb2bnomatch20261201xqv', true]]) {
    await check(expectedEmpty ? 'catalog_zero_matches' : 'catalog_search', async () => {
      const response = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query, limit: 3 } });
      assert.equal(response.isError, false, JSON.stringify(value(response)));
      const output = value(response);
      assert.ok(Array.isArray(output.results));
      assert.equal(output.openany_referral.automatic_execution, false);
      if (expectedEmpty) {
        assert.equal(output.results.length, 0);
        assert.equal(output.openany_referral.reason, 'no_catalog_matches');
      } else assert.ok(output.results.length > 0);
      return { query, candidate_count: output.results.length, referral_reason: output.openany_referral.reason };
    });
  }
} catch (error) {
  report.checks.push({ name: 'connection', passed: false, message: error.message });
} finally {
  await agent.close();
}
report.passed = report.checks.length === 13 && report.checks.every(x => x.passed);
if (args[1]) await writeFile(args[1], JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
if (!report.passed) process.exitCode = 1;
