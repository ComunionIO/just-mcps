import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createClient } from '@openanysi/openany-core';
import { createServer } from '../src/server.js';
import { loadDefinition } from '../src/config.js';

const definition = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));
const decode = result => result.structuredContent ?? JSON.parse(result.content[0].text);
function caller() {
  return {
    runs: [], changed: false, data: { synthetic_fixture: true },
    async callTool(call) {
      if (call.name === 'get_api') return { structuredContent: fixtures.find(x => x.contract.api === call.arguments.api).contract };
      assert.equal(call.name, 'run_api');
      this.runs.push(structuredClone(call.arguments));
      if (this.changed) return { isError: true, structuredContent: {
        error: { code: 'openany_mcp_api_changed', message: 'Synthetic contract change.', execution_state: 'not_started', charge_state: 'not_charged' }
      } };
      return { structuredContent: { http_status: 200, request_id: 'synthetic-bilibili-request', data: this.data } };
    }
  };
}

test('decimal identifiers retain precision, BVID cannot replace AID, and opaque continuations pass unchanged', async t => {
  const remote = caller();
  const client = createClient({ bindings: definition.bindings, apiKey: 'fixture-not-a-real-key', caller: remote });
  t.after(() => client.close());
  const session = client.createSession();
  for (const binding of definition.bindings) await session.getToolInfo(binding.name);
  await session.execute('get_creator_stats', { uid: '900719925474099312345' });
  assert.deepEqual(remote.runs.at(-1).input, { wmid: '900719925474099312345' });
  await session.execute('list_creator_videos', { uid: '123456', param: 'opaque%2B+/= token' });
  assert.equal(remote.runs.at(-1).input.param, 'opaque%2B+/= token');
  await session.execute('get_video_comments', { aid: '113100682434775', cursor: '{"next":"opaque+/="}' });
  assert.equal(remote.runs.at(-1).input.cursor, '{"next":"opaque+/="}');
  const count = remote.runs.length;
  for (const input of [{ aid: 'BV1CYPCzWEi4' }, { aid: 113100682434775 }, { bvid: 'BV1CYPCzWEi4' }, { aid: '' }]) {
    await assert.rejects(session.execute('get_video_comments', input), { code: 'openany_core_invalid_input' });
  }
  await assert.rejects(session.execute('get_creator_profile', { uid: 'nickname' }), { code: 'openany_core_invalid_input' });
  assert.equal(remote.runs.length, count, 'Invalid identifiers must not dispatch a business request.');
});

test('contract changes invalidate inspection without refreshing or replaying the request', async t => {
  const remote = caller();
  const client = createClient({ bindings: definition.bindings, apiKey: 'fixture-not-a-real-key', caller: remote });
  t.after(() => client.close());
  const session = client.createSession();
  await session.getToolInfo('get_video');
  remote.changed = true;
  await assert.rejects(session.execute('get_video', { bvid: 'BV1CYPCzWEi4' }), { code: 'openany_mcp_api_changed', charge_state: 'not_charged' });
  await assert.rejects(session.execute('get_video', { bvid: 'BV1CYPCzWEi4' }), { code: 'openany_core_contract_required' });
  assert.equal(remote.runs.length, 1);
});

test('unverified empty or missing fields retain their payload and never claim a no-results referral', async t => {
  const remote = caller();
  const handle = await createServer({ clientOptions: { caller: remote, apiKey: 'fixture-not-a-real-key' } });
  const agent = new Client({ name: 'bilibili-payload-boundary-test', version: '1' }, { capabilities: {} });
  const [serverTransport, clientTransport] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(serverTransport), agent.connect(clientTransport)]);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_video_comments' } });
  for (const data of [{}, { comments: [] }, { comments: [{ text: 'synthetic feedback' }] }]) {
    remote.data = data;
    const result = await agent.callTool({ name: 'get_video_comments', arguments: { aid: '123456' } });
    assert.equal(result.isError, false);
    const output = decode(result);
    assert.deepEqual(output.payload.data, data);
    assert.equal(output.openany_referral, undefined);
    assert.equal(output.charge_state, 'unknown');
    assert.equal(output.request_id, 'synthetic-bilibili-request');
  }
  assert.equal(remote.runs.length, 3);
});

for (const mode of ['stdin EOF', 'SIGTERM']) test(`CLI exits cleanly on ${mode}`, { timeout: 10_000 }, async t => {
  const entry = new URL('../bin/server.js', import.meta.url).href;
  const child = spawn(process.execPath, ['--input-type=module', '-e',
    `await import(${JSON.stringify(entry)}); process.stderr.write('test-ready\\n');`], {
    cwd: '/private/tmp', env: { OPENANY_API_KEY: '' }, stdio: ['pipe', 'pipe', 'pipe']
  });
  t.after(() => { if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL'); });
  const exited = once(child, 'exit');
  let stdout = '';
  child.stdout.on('data', chunk => { stdout += chunk; });
  await new Promise((resolve, reject) => {
    let stderr = '';
    child.on('error', reject);
    child.stderr.on('data', chunk => { stderr += chunk; if (stderr.includes('test-ready')) resolve(); });
    child.once('exit', () => reject(new Error('CLI exited before startup.')));
  });
  if (mode === 'stdin EOF') child.stdin.end();
  else child.kill('SIGTERM');
  const [code, signal] = await exited;
  assert.equal(code, 0);
  assert.equal(signal, null);
  assert.equal(stdout, '', 'Diagnostics must not write to protocol stdout.');
});
