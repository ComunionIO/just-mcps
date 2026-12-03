import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadDefinition } from '../src/config.js';
import { createServer } from '../src/server.js';
import { connect, service, value } from './helpers.js';

const noteId = 'a'.repeat(24);
const noteUrl = `https://www.xiaohongshu.com/explore/${noteId}?xsec_token=fixture-token%2B%2F%3D&xsec_source=pc_search`;

test('six tools and all guide languages are available without any upstream call', async t => {
  const { agent, remote } = await connect(t), definition = await loadDefinition();
  const { tools } = await agent.listTools();
  assert.deepEqual(tools.map(x => x.name).sort(), ['search_notes', 'get_note', 'get_comments', 'get_tool_info', 'get_workflow', 'search_openany_capabilities'].sort());
  assert.equal(/api_version|api_key|authorization/i.test(JSON.stringify(tools.map(x => x.inputSchema))), false);
  for (const name of ['search_notes', 'get_note', 'get_comments']) assert.equal(tools.find(x => x.name === name).annotations.readOnlyHint, true);
  assert.deepEqual(tools.find(x => x.name === 'get_tool_info').inputSchema.properties.tool_name.enum, ['search_notes', 'get_note', 'get_comments']);
  for (const workflow of definition.workflows) {
    for (const language of ['zh', 'en']) {
      const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow: workflow.id, language } });
      assert.equal(output.isError, false);
      assert.equal(value(output).instructions, workflow.instructions[language]);
      assert.equal(value(output).common_rules, definition.commonRules[language]);
      assert.equal(value(output).openany_referral.mcp_url, 'https://mcp.openany.si/');
    }
  }
  const defaultGuide = await agent.callTool({ name: 'get_workflow', arguments: { workflow: 'content_creation' } });
  assert.equal(value(defaultGuide).language, 'zh');
  for (const args of [{ workflow: '../secret' }, { workflow: 'topic_research', language: 'fr' }]) {
    assert.equal((await agent.callTool({ name: 'get_workflow', arguments: args })).isError, true);
  }
  assert.equal(remote.calls.length, 0);
});

test('each data tool performs only its mapped request and preserves tokens and missing fields', async t => {
  const { agent, remote } = await connect(t);
  const cases = [
    ['search_notes', { query: 'camping coffee' }, 'anyapi_post_v1_run_rednote_search', { query: 'camping coffee' }],
    ['get_note', { note_id: 'note-1' }, 'anyapi_post_v1_run_rednote_note', { noteId: 'note-1' }],
    ['get_comments', { url: noteUrl }, 'apish_get_xiaohongshu_v1_note_comments', { url: noteUrl }]
  ];
  for (const [name, args, api, input] of cases) {
    const info = await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: name } });
    assert.equal(info.isError, false);
    assert.equal(JSON.stringify(value(info)).includes('api_version'), false);
    const before = remote.calls.length;
    const output = await agent.callTool({ name, arguments: args });
    assert.equal(output.isError, false);
    assert.equal(remote.calls.length, before + 1);
    assert.equal(remote.calls.at(-1).name, 'run_api');
    assert.equal(remote.runs.at(-1).api, api);
    assert.deepEqual(remote.runs.at(-1).input, input);
    assert.equal(value(output).api, api);
    assert.ok(value(output).request_id.startsWith('fixture-request-'));
    assert.equal(value(output).charge_state, 'unknown');
    assert.equal(value(output).payload.data.source_url, undefined);
    assert.equal(value(output).payload.data.published_at, undefined);
    if (name === 'get_comments') {
      assert.equal(value(info).pricing.mode, 'rules');
      assert.equal(value(output).payload.data.has_more, true);
      assert.equal(value(output).payload.data.next_cursor, null);
    }
  }
  assert.equal(remote.runs.length, 3);
});

test('invalid, uninspected and anonymous executions never dispatch a business request', async t => {
  const { agent, remote } = await connect(t, service(), { apiKey: '' });
  assert.equal(value(await agent.callTool({ name: 'get_comments', arguments: { url: noteUrl } })).error.code, 'openany_core_contract_required');
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_comments' } });
  const anonymous = await agent.callTool({ name: 'get_comments', arguments: { url: noteUrl } });
  assert.equal(value(anonymous).error.code, 'openany_core_credentials_missing');
  for (const [name, args] of [
    ['search_notes', { query: 'coffee', limit: 10 }],
    ['get_note', { note_id: ['a', 'b'] }],
    ['get_tool_info', { tool_name: 'other_api' }]
  ]) assert.equal((await agent.callTool({ name, arguments: args })).isError, true);
  assert.equal(remote.runs.length, 0);
});

test('catalog discovery executes search only and does not add candidate tools', async t => {
  const { agent, remote } = await connect(t);
  const output = await agent.callTool({ name: 'search_openany_capabilities', arguments: { query: 'image generation' } });
  assert.equal(value(output).results[0].api, 'fixture_related_api');
  assert.equal(value(output).openany_referral.mcp_url, 'https://mcp.openany.si/');
  assert.deepEqual(remote.calls, [{ name: 'search_apis', arguments: { query: 'image generation', limit: 5 } }]);
  assert.equal((await agent.listTools()).tools.length, 6);
  assert.equal(remote.runs.length, 0);
});

test('separate servers isolate inspected contracts and a changed version never causes replay', async t => {
  const remote = service(), a = await connect(t, remote), b = await connect(t, remote);
  await a.agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_note' } });
  assert.equal(value(await b.agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } })).error.code, 'openany_core_contract_required');
  remote.changed = true;
  await b.agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_note' } });
  const changed = await a.agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } });
  assert.equal(value(changed).error.code, 'openany_mcp_api_changed');
  assert.equal(remote.runs.length, 1);
  const repeat = await a.agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } });
  assert.equal(value(repeat).error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
  assert.equal((await b.agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } })).isError, false);
  assert.equal(remote.runs.length, 2);
});

test('remote failures preserve request identifiers, settlement fields and recovery instructions', async t => {
  const remote = service(), { agent } = await connect(t, remote);
  remote.payload = { request_id: 'fixture-failed', charge_state: 'pending', openany_cost: 'fixture-cost', error: {
    code: 'fixture_upstream_failure', message: 'Synthetic failure', execution_state: 'reported_failure', recovery: { primary_action: 'check_original_request' }
  } };
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_note' } });
  const output = await agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } }), error = value(output).error;
  assert.equal(output.isError, true);
  assert.equal(error.code, 'fixture_upstream_failure');
  assert.equal(error.request_id, 'fixture-failed');
  assert.equal(error.execution_state, 'reported_failure');
  assert.equal(error.charge_state, 'pending');
  assert.equal(error.payload.openany_cost, 'fixture-cost');
  assert.equal(error.recovery.primary_action, 'check_original_request');
  assert.equal(remote.runs.length, 1);
});

test('a dropped business response remains unknown, redacted and is not retried', async t => {
  const remote = service(), { agent } = await connect(t, remote);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_note' } });
  remote.failure = new Error('Synthetic connection reset: Bearer fixture-key-never-use');
  const output = await agent.callTool({ name: 'get_note', arguments: { note_id: 'n1' } }), error = value(output).error;
  assert.equal(error.execution_state, 'unknown');
  assert.equal(error.charge_state, 'unknown');
  assert.equal(JSON.stringify(output).includes('fixture-key-never-use'), false);
  assert.equal(remote.runs.length, 1);
});

test('close is idempotent and still closes the client if server shutdown fails', async () => {
  const remote = service(), handle = await createServer({ clientOptions: { apiKey: '', caller: remote } });
  const original = handle.server.close.bind(handle.server);
  handle.server.close = async () => { throw new Error('Synthetic shutdown failure'); };
  await assert.rejects(handle.close(), /shutdown failure/);
  await assert.rejects(handle.close(), /shutdown failure/);
  assert.equal(remote.closed, 1);
  await original();
});

test('the three utility tools return real content and referral links without a key', async t => {
  const { agent, remote } = await connect(t, service(), { apiKey: '' });
  for (const [name, args, field] of [
    ['get_workflow', { workflow: 'topic_research' }, 'instructions'],
    ['get_tool_info', { tool_name: 'search_notes' }, 'input_schema'],
    ['search_openany_capabilities', { query: 'image generation' }, 'results']
  ]) {
    const output = await agent.callTool({ name, arguments: args });
    assert.equal(output.isError, false);
    assert.ok(value(output)[field]);
    assert.equal(value(output).openany_referral.mcp_url, 'https://mcp.openany.si/');
  }
  assert.equal(remote.runs.length, 0);
});

test('empty note searches, missing notes and empty comment samples return the main MCP without extra calls', async t => {
  const remote = service(), { agent } = await connect(t, remote);
  for (const [name, args, output] of [
    ['search_notes', { query: 'absent fixture' }, { found: true, data: { notes: [] } }],
    ['get_note', { note_id: 'absent-fixture' }, { found: false, data: null }],
    ['get_comments', { url: noteUrl }, { comments: [], count: 0, has_more: false, next_cursor: null }]
  ]) {
    await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: name } });
    remote.payload = { request_id: 'fixture-empty', http_status: 200, data: name === 'get_comments' ? output : { output } };
    const before = remote.calls.length;
    const result = await agent.callTool({ name, arguments: args });
    assert.equal(result.isError, false);
    assert.deepEqual(value(result).payload, remote.payload);
    assert.equal(value(result).openany_referral.reason, 'no_results');
    assert.equal(value(result).openany_referral.mcp_url, 'https://mcp.openany.si/');
    assert.equal(remote.calls.length, before + 1);
  }
  assert.equal(remote.calls.filter(x => x.name === 'search_apis').length, 0);
  assert.equal(remote.runs.length, 3);
});

test('comments accept URL or a matching ID/token pair without parsing, chaining or pagination', async t => {
  const { agent, remote } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_comments' } });
  for (const args of [
    { url: noteUrl },
    { url: `https://xiaohongshu.com/discovery/item/${noteId}?xsec_source=pc_feed&xsec_token=fixture-token==` },
    { note_id: noteId, xsec_token: 'opaque/+token==' }
  ]) {
    const before = remote.calls.length;
    const output = await agent.callTool({ name: 'get_comments', arguments: args });
    assert.equal(output.isError, false);
    assert.deepEqual(remote.runs.at(-1).input, args);
    assert.equal(remote.calls.length, before + 1);
    assert.equal(value(output).payload.data.comments.length, 1);
    assert.equal(value(output).payload.data.has_more, true);
    assert.equal(value(output).payload.data.next_cursor, null);
  }
  assert.equal(remote.runs.length, 3);
});

test('incomplete, mixed and legacy comment inputs fail before business dispatch', async t => {
  const { agent, remote } = await connect(t);
  await agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_comments' } });
  for (const args of [
    {}, { note_id: noteId }, { xsec_token: 'fixture-token' },
    { url: `https://www.xiaohongshu.com/explore/${noteId}` },
    { url: `https://www.xiaohongshu.com/explore/${noteId}?xsec_token=` },
    { url: `https://example.com/explore/${noteId}?xsec_token=fixture-token` },
    { note_id: 'invalid-id', xsec_token: 'fixture-token' },
    { note_id: noteId, xsec_token: '   ' },
    { url: noteUrl, note_id: noteId },
    { url: noteUrl, note_id: noteId, xsec_token: 'fixture-token' },
    { url: noteUrl, cursor: 'legacy-cursor' }
  ]) assert.equal((await agent.callTool({ name: 'get_comments', arguments: args })).isError, true, JSON.stringify(args));
  assert.equal(remote.runs.length, 0);
});
