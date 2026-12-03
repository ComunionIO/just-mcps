import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const decode = response => response.structuredContent ?? JSON.parse(response.content[0].text);
const envelope = payload => ({ content: [{ type: 'text', text: JSON.stringify(payload) }] });
const company = '示例供应商（上海）有限公司';

async function connect(t) {
  const upstream = {
    runs: [], payload: { content: [{ type: 'text', text: 'Synthetic business text; no real company findings.' }], resultType: 'content' },
    async callTool(call) {
      if (call.name === 'get_api') return envelope(fixtures.find(x => x.contract.api === call.arguments.api).contract);
      assert.equal(call.name, 'run_api');
      this.runs.push(structuredClone(call.arguments));
      return envelope({ request_id: 'synthetic-company-request', http_status: 200, data: this.payload });
    }
  };
  const handle = await createServer({ clientOptions: { caller: upstream, apiKey: 'fixture-not-a-real-key' } });
  const agent = new Client({ name: 'company-risk-contract-test', version: '1' }, { capabilities: {} });
  const [a, b] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(a), agent.connect(b)]);
  for (const fixture of fixtures) {
    const info = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: fixture.tool } });
    assert.equal(info.isError, false);
  }
  return { agent, upstream };
}

test('registered names and credit codes retain their exact nested identity', async t => {
  const { agent, upstream } = await connect(t);
  for (const searchKey of [company, '91310000MA1K00000X']) {
    const response = await agent.callTool({ name: 'scan_company_risk', arguments: { request: { searchKey } } });
    assert.equal(response.isError, false);
    assert.deepEqual(upstream.runs.at(-1).input, { body: { searchKey } });
  }
  assert.equal(upstream.runs.length, 2);
});

test('penalty date bounds are forwarded only when supplied', async t => {
  const { agent, upstream } = await connect(t);
  for (const request of [{ searchKey: company }, { searchKey: company, date_from: '2023-12-01' }]) {
    const response = await agent.callTool({ name: 'get_administrative_penalties', arguments: { request } });
    assert.equal(response.isError, false);
    assert.deepEqual(upstream.runs.at(-1).input, { body: request });
  }
  assert.equal(upstream.runs.length, 2);
});

test('filing roles, empty role selection and omitted year are never rewritten or expanded', async t => {
  const { agent, upstream } = await connect(t);
  for (const request of [
    { searchKey: company },
    { searchKey: company, role: [] },
    { searchKey: company, year: 2024, role: ['原告', '被告', '申请执行人'] }
  ]) {
    const before = upstream.runs.length;
    const response = await agent.callTool({ name: 'get_case_filings', arguments: { request } });
    assert.equal(response.isError, false);
    assert.equal(upstream.runs.length, before + 1);
    assert.deepEqual(upstream.runs.at(-1).input, { body: request });
  }
});

test('invalid company identities and unsupported nested filters never reach the upstream', async t => {
  const { agent, upstream } = await connect(t);
  const invalid = [
    ['scan_company_risk', {}],
    ['scan_company_risk', { searchKey: company }],
    ['scan_company_risk', { request: {} }],
    ['scan_company_risk', { request: { searchKey: '' } }],
    ['scan_company_risk', { request: { searchKey: '  ' } }],
    ['scan_company_risk', { request: { searchKey: 9131 } }],
    ['scan_company_risk', { request: { searchKey: company, year: 2024 } }],
    ['get_business_exceptions', { request: { searchKey: company, page: 1 } }],
    ['get_business_exceptions', { request: { searchKey: company, date_from: '2023-12-01' } }],
    ['get_administrative_penalties', { request: { searchKey: company, date_from: '2023/12/01' } }],
    ['get_administrative_penalties', { request: { searchKey: company, date_to: '2024-12-01' } }],
    ['get_case_filings', { request: { searchKey: company, role: ['plaintiff'] } }],
    ['get_case_filings', { request: { searchKey: company, role: '原告' } }],
    ['get_case_filings', { request: { searchKey: company, year: '2024' } }],
    ['get_case_filings', { request: { searchKey: company, year: 1899 } }],
    ['get_case_filings', { request: { searchKey: company, year: 3000 } }],
    ['get_case_filings', { request: { searchKey: company, year: 2024.5 } }],
    ['get_case_filings', { request: { searchKey: company, limit: 10 } }]
  ];
  for (const [name, args] of invalid) {
    const response = await agent.callTool({ name, arguments: args });
    assert.equal(response.isError, true, `${name} must reject ${JSON.stringify(args)}`);
  }
  assert.equal(upstream.runs.length, 0);
});

test('text, empty wrappers and nested interaction requests remain original evidence', async t => {
  const { agent, upstream } = await connect(t);
  for (const payload of [
    { content: [{ type: 'text', text: 'Synthetic historical record; party role: plaintiff.' }], resultType: 'content' },
    {},
    { content: [], resultType: 'content' },
    { resultType: 'input_required', inputRequests: [{ id: 'synthetic-interaction' }] }
  ]) {
    upstream.payload = payload;
    const response = await agent.callTool({ name: 'get_business_exceptions', arguments: { request: { searchKey: company } } });
    const output = decode(response);
    assert.deepEqual(output.payload.data, payload);
    assert.equal(output.charge_state, 'unknown');
    assert.equal(output.openany_referral, undefined, 'No unverified response path may label business content as empty.');
  }
  assert.equal(upstream.runs.length, 4);
});
