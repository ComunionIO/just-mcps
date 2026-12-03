import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const unpack = response => response.structuredContent ?? JSON.parse(response.content[0].text);

async function connect(t) {
  const remote = {
    runs: [], changed: false, empty: false,
    async callTool({ name, arguments: args }) {
      if (name === 'get_api') return { structuredContent: fixtures.find(x => x.contract.api === args.api).contract };
      assert.equal(name, 'run_api');
      this.runs.push(structuredClone(args));
      if (this.changed) return { isError: true, structuredContent: { error: {
        code: 'openany_mcp_api_changed', message: 'Synthetic contract change.',
        execution_state: 'not_started', charge_state: 'not_charged'
      } } };
      return { structuredContent: { request_id: 'synthetic-b2b-request', http_status: 200,
        data: this.empty ? { synthetic_fixture: true, items: [] } : { synthetic_fixture: true } } };
    }
  };
  const handle = await createServer({ clientOptions: { apiKey: 'fixture-not-a-real-key', caller: remote } });
  const agent = new Client({ name: 'b2b-boundary-test', version: '1' }, { capabilities: {} });
  const [a, b] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(a), agent.connect(b)]);
  return { agent, remote };
}

test('role filters, inferred provenance and a false boolean are preserved in one domain request', async t => {
  const { agent, remote } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'find_domain_emails' } });
  const input = { domain: 'example.com', limit: 10, offset: 10, type: 'personal', department: 'engineering',
    seniority: 'senior', job_titles: 'CTO,VP', decision_maker: false,
    verification_status: 'accept_all,unknown', provenance: 'inferred' };
  const response = await agent.callTool({ name: 'find_domain_emails', arguments: input });
  assert.equal(response.isError, false);
  assert.equal(remote.runs.length, 1);
  assert.deepEqual(remote.runs[0].input, input);
  assert.equal(unpack(response).charge_state, 'unknown');
});

test('invalid company/contact identities, pagination and filter values never reach execution', async t => {
  const { agent, remote } = await connect(t);
  for (const fixture of fixtures) {
    await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  }
  const invalid = [
    ['discover_companies', { query: '   ', limit: 10 }],
    ['discover_companies', { query: 'Software companies', limit: 101 }],
    ['discover_companies', { query: 'Software companies', offset: 10001 }],
    ['discover_companies', { query: 'Software companies', country: 'US' }],
    ['get_company', { domain: '' }],
    ['get_company', { domain: 'example.com', domains: ['example.com'] }],
    ['find_domain_emails', { domain: 'example.com', offset: -1 }],
    ['find_domain_emails', { domain: 'example.com', limit: 1.5 }],
    ['find_domain_emails', { domain: 'example.com', decision_maker: 'false' }],
    ['find_domain_emails', { domain: 'example.com', provenance: 'generated' }],
    ['find_domain_emails', { domain: 'example.com', type: 'all' }],
    ['find_person_email', { domain: 'example.com' }],
    ['find_person_email', { full_name: 'Example Person' }],
    ['find_person_email', { domain: 'example.com', full_name: ' \t ' }],
    ['find_person_email', { domain: 'example.com', full_name: 'Example Person', linkedin_handle: 'example' }]
  ];
  for (const [name, args] of invalid) {
    let rejected = false;
    try { rejected = (await agent.callTool({ name, arguments: args })).isError === true; }
    catch (error) { rejected = error.code === -32602; }
    assert.equal(rejected, true, `${name}: ${JSON.stringify(args)}`);
  }
  assert.equal(remote.runs.length, 0);
});

test('a changed contact contract invalidates inspection without replay or automatic refresh', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures.find(x => x.tool === 'find_person_email');
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  remote.changed = true;
  const first = unpack(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(first.error.code, 'openany_mcp_api_changed');
  assert.match(first.error.next_action, /get_tool_info/);
  const second = unpack(await agent.callTool({ name: fixture.tool, arguments: fixture.input }));
  assert.equal(second.error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
});

test('an unverified empty shape stays raw and does not invent a no-results referral', async t => {
  const { agent, remote } = await connect(t);
  const fixture = fixtures.find(x => x.tool === 'find_domain_emails');
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
  remote.empty = true;
  const response = await agent.callTool({ name: fixture.tool, arguments: fixture.input });
  assert.equal(response.isError, false);
  const output = unpack(response);
  assert.deepEqual(output.payload.data, { synthetic_fixture: true, items: [] });
  assert.equal(Object.hasOwn(output, 'openany_referral'), false);
  assert.equal(output.execution_state, 'unknown');
  assert.equal(output.charge_state, 'unknown');
  assert.equal(remote.runs.length, 1);
});
