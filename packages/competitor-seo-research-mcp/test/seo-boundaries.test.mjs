import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const decode = result => result.structuredContent ?? JSON.parse(result.content[0].text);

async function connect(t) {
  const remote = {
    runs: [], changed: false,
    payload: { request_id: 'synthetic-seo-request', http_status: 200, data: { synthetic_fixture: true } },
    async callTool(call) {
      if (call.name === 'get_api') {
        const contract = fixtures.find(item => item.contract.api === call.arguments.api).contract;
        return { structuredContent: contract };
      }
      assert.equal(call.name, 'run_api');
      this.runs.push(structuredClone(call.arguments));
      return this.changed
        ? { isError: true, structuredContent: { error: { code: 'openany_mcp_api_changed', message: 'Synthetic contract change.', execution_state: 'not_started', charge_state: 'not_charged' } } }
        : { structuredContent: this.payload };
    }
  };
  const handle = await createServer({ clientOptions: { apiKey: 'synthetic-local-key', caller: remote } });
  const agent = new Client({ name: 'seo-boundary-tests', version: '1' }, { capabilities: {} });
  const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  const inspect = tool_name => agent.callTool({ name: 'get_tool_info', arguments: { tool_name } });
  return { agent, remote, inspect };
}

test('ranked-keyword boundaries reject invalid samples before dispatch and preserve explicit pagination', async t => {
  const { agent, remote, inspect } = await connect(t);
  await inspect('get_ranked_keywords');
  const domain = 'example.com';
  for (const input of [
    { domain, limit: 0 }, { domain, limit: 1001 }, { domain, offset: -1 },
    { domain, location: '2840' }, { domain, order_by: 'unsupported' },
    { domain, max_cost_usd: '-0.1' }
  ]) {
    const output = await agent.callTool({ name: 'get_ranked_keywords', arguments: input });
    assert.equal(output.isError, true);
  }
  assert.equal(remote.runs.length, 0);
  const output = await agent.callTool({ name: 'get_ranked_keywords', arguments: {
    domain, limit: 1000, offset: 20, order_by: 'position_asc', language: 'en', location: 2840, max_cost_usd: '0.25'
  } });
  assert.equal(output.isError, false);
  assert.equal(remote.runs.length, 1);
  assert.deepEqual(remote.runs[0].input, {
    target: domain, limit: 1000, offset: 20, orderBy: 'position_asc', language: 'en', location: 2840, max_cost_usd: '0.25'
  });
});

test('backlink false and zero budget remain explicit while omitted options remain absent', async t => {
  const { agent, remote, inspect } = await connect(t);
  await inspect('get_backlink_summary');
  const first = await agent.callTool({ name: 'get_backlink_summary', arguments: {
    domain: 'example.org', include_subdomains: false, max_cost_usd: '0'
  } });
  assert.equal(first.isError, false);
  assert.deepEqual(remote.runs[0].input, { target: 'example.org', includeSubdomains: false, max_cost_usd: '0' });
  const second = await agent.callTool({ name: 'get_backlink_summary', arguments: { domain: 'example.org' } });
  assert.equal(second.isError, false);
  assert.deepEqual(remote.runs[1].input, { target: 'example.org' });
  assert.equal(remote.runs.length, 2);
});

test('keyword lists reject empty inputs and preserve original terms without automatic batching', async t => {
  const { agent, remote, inspect } = await connect(t);
  await inspect('get_keyword_metrics');
  for (const keywords of [[], [''], ['seo', 42]]) {
    const output = await agent.callTool({ name: 'get_keyword_metrics', arguments: { keywords } });
    assert.equal(output.isError, true);
  }
  assert.equal(remote.runs.length, 0);
  const keywords = ['SEO research', 'seo research', 'competitor SEO'];
  const output = await agent.callTool({ name: 'get_keyword_metrics', arguments: { keywords, language: 'en', location: 2840 } });
  assert.equal(output.isError, false);
  assert.equal(remote.runs.length, 1);
  assert.deepEqual(remote.runs[0].input, { keywords, language: 'en', location: 2840 });
});

test('a changed contract invalidates inspection and cannot trigger automatic replay', async t => {
  const { agent, remote, inspect } = await connect(t);
  await inspect('get_ranked_keywords');
  remote.changed = true;
  const request = { name: 'get_ranked_keywords', arguments: { domain: 'example.com', limit: 10 } };
  const changed = decode(await agent.callTool(request));
  assert.equal(changed.error.code, 'openany_mcp_api_changed');
  assert.equal(remote.runs.length, 1);
  const next = decode(await agent.callTool(request));
  assert.equal(next.error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
});

test('an unrecognized or empty business payload stays raw and is not classified as no results', async t => {
  const { agent, remote, inspect } = await connect(t);
  await inspect('get_keyword_metrics');
  for (const data of [{}, { synthetic_fixture: true, keywords: [] }, { synthetic_fixture: true, missing_metrics: null }]) {
    remote.payload = { request_id: 'synthetic-payload-request', http_status: 200, data };
    const output = decode(await agent.callTool({ name: 'get_keyword_metrics', arguments: { keywords: ['sample term'] } }));
    assert.deepEqual(output.payload, remote.payload);
    assert.equal(output.execution_state, 'unknown');
    assert.equal(output.charge_state, 'unknown');
    assert.equal(Object.hasOwn(output, 'openany_referral'), false);
  }
  assert.equal(remote.runs.length, 3);
});
