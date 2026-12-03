import { test } from 'node:test';
import assert from 'node:assert/strict';
import { connect, service, value } from './helpers.js';

const primary = 'apish_get_xiaohongshu_v1_note_comments';
const backup = 'anyapi_post_v1_run_rednote_note_comments';
const noteId = 'a'.repeat(24);
const url = `https://www.xiaohongshu.com/explore/${noteId}?xsec_token=fixture-token&xsec_source=pc_search`;
const args = { url, allow_fallback: true, max_total_cost_usd: '0.012' };
const failed = (changes = {}) => ({ request_id: 'fixture-primary-failed', openany_cost: '0', error: {
  code: 'openany_upstream_service_error', message: 'Synthetic unavailable source', execution_state: 'failed', charge_state: 'not_charged',
  recovery: { replay_safety: 'safe', primary_action: 'inspect_alternatives' }, ...changes
} });
const backupResult = () => ({ request_id: 'fixture-backup-success', http_status: 200, execution_state: 'completed', charge_state: 'charged', openany_cost: '12000', data: {
  output: { found: true, data: { comments: [{ commentId: 'fixture-c1', noteId, text: 'Synthetic buyer question', likeCount: 3, replyCount: 2, createdUtc: 1700000000, userId: 'fixture-u1', nickname: 'Fixture user' }], total: 10, hasMore: true, nextCursor: 'must-not-follow' } }
} });
function remoteWith(primaryOutput = failed(), backupOutput = backupResult(), hooks = {}) {
  const remote = service(), original = remote.callTool.bind(remote);
  remote.callTool = async params => {
    if (params.name === 'get_api' && params.arguments.api === backup && hooks.catalogFailure) throw new Error('Synthetic backup catalog unavailable');
    const result = await original(params);
    if (params.name !== 'run_api') return result;
    if (hooks.run) await hooks.run(params.arguments);
    if (params.arguments.api === primary && hooks.transportFailure) throw new Error('Synthetic transport timeout');
    const payload = params.arguments.api === primary ? primaryOutput : params.arguments.api === backup ? backupOutput : undefined;
    return payload ? { content: [{ type: 'text', text: JSON.stringify(payload) }], isError: Boolean(payload.error) } : result;
  };
  return remote;
}
const inspect = agent => agent.callTool({ name: 'get_tool_info', arguments: { tool_name: 'get_comments' } });

test('fallback defaults on, can be disabled, hidden routes do not add tools, and inspection discloses both prices', async t => {
  const { agent, remote } = await connect(t, remoteWith());
  assert.equal((await agent.listTools()).tools.length, 6);
  const info = value(await inspect(agent));
  assert.equal(info.fallback.enabled_by_default, true);
  assert.equal(info.fallback.max_attempts, 2);
  assert.equal(info.fallback.primary.max_cost_micro_usd, '2000');
  assert.equal(info.fallback.backup.max_cost_micro_usd, '12000');
  const output = value(await agent.callTool({ name: 'get_comments', arguments: { url, allow_fallback: false } }));
  assert.equal(output.error.code, 'openany_upstream_service_error');
  assert.equal(output.error.details.fallback.stop_reason, 'disabled');
  assert.equal(remote.runs.length, 1);
});

test('a confirmed safe uncharged failure executes one adapted backup within the total ceiling', async t => {
  const raw = backupResult(), { agent, remote } = await connect(t, remoteWith(failed(), raw));
  await inspect(agent);
  const result = await agent.callTool({ name: 'get_comments', arguments: args });
  assert.equal(result.isError, false);
  const output = value(result);
  assert.equal(output.tool_name, 'get_comments');
  assert.equal(output.api, backup);
  assert.equal(output.sample.type, 'first_page_comments');
  assert.equal(output.sample.pagination_supported, false);
  assert.equal(output.sample.source_has_more, true);
  assert.equal(output.fallback.used, true);
  assert.equal(output.fallback.attempts.length, 2);
  assert.equal(output.fallback.attempts[0].request_id, 'fixture-primary-failed');
  assert.equal(output.fallback.attempts[1].request_id, 'fixture-backup-success');
  assert.deepEqual(remote.runs.map(run => run.api), [primary, backup]);
  assert.deepEqual(remote.runs[0].input, { url });
  assert.deepEqual(remote.runs[1].input, { noteId, max_cost_usd: '0.012' });
  assert.equal(output.payload.data.comments[0].content, 'Synthetic buyer question');
  assert.equal(output.payload.data.comments[0].likes, 3);
  assert.equal(output.payload.data.comments[0].created_at, new Date(1700000000 * 1000).toISOString());
  assert.equal(output.payload.data.comments[0].replies, undefined);
  assert.deepEqual(output.source_payload, raw);
  assert.ok(!JSON.stringify(output.fallback).includes('fixture-token'));
});

test('ID/token inputs also adapt to a bare backup ID without exposing access tokens', async t => {
  const { agent, remote } = await connect(t, remoteWith());
  await inspect(agent);
  assert.equal((await agent.callTool({ name: 'get_comments', arguments: { note_id: noteId, xsec_token: 'opaque/+token==', allow_fallback: true, max_total_cost_usd: '0.012' } })).isError, false);
  assert.deepEqual(remote.runs[0].input, { note_id: noteId, xsec_token: 'opaque/+token==' });
  assert.deepEqual(remote.runs[1].input, { noteId, max_cost_usd: '0.012' });
});

test('default budgets are disclosed, overrides are parsed exactly, and checked before each attempt', async t => {
  const { agent, remote } = await connect(t, remoteWith());
  await inspect(agent);
  for (const [input, code] of [
    [{ ...args, max_total_cost_usd: '0' }, 'openany_xhs_invalid_budget'],
    [{ ...args, max_total_cost_usd: '0.001999' }, 'openany_xhs_budget_exceeded']
  ]) assert.equal(value(await agent.callTool({ name: 'get_comments', arguments: input })).error.code, code);
  assert.equal(remote.runs.length, 0);
  const stopped = value(await agent.callTool({ name: 'get_comments', arguments: { ...args, max_total_cost_usd: '0.002' } }));
  assert.equal(stopped.error.request_id, 'fixture-primary-failed');
  assert.equal(stopped.error.details.fallback.stop_reason, 'backup_exceeds_budget_or_has_no_ceiling');
  assert.equal(remote.runs.length, 1);
});

test('unknown, pending, charged, unsafe and business-input failures never trigger a backup', async t => {
  for (const changes of [
    { execution_state: 'unknown' }, { execution_state: 'reported_failure' },
    { charge_state: 'pending' }, { charge_state: 'charged' },
    { recovery: { replay_safety: 'unsafe' } }, { recovery: { primary_action: 'check_original_request', replay_safety: 'safe' } },
    { code: 'openany_insufficient_balance' }, { code: 'openany_core_invalid_input' }, { code: 'openany_mcp_api_changed' }
  ]) {
    const { agent, remote } = await connect(t, remoteWith(failed(changes)));
    await inspect(agent);
    const result = await agent.callTool({ name: 'get_comments', arguments: args });
    assert.equal(result.isError, true);
    assert.equal(remote.runs.length, 1, JSON.stringify(changes));
    assert.equal(value(result).error.details.fallback.used, false);
  }
});

test('nonzero reported costs contradict not_charged and prevent fallback', async t => {
  const payload = failed(); payload.openany_cost = '2000';
  const { agent, remote } = await connect(t, remoteWith(payload)); await inspect(agent);
  assert.equal((await agent.callTool({ name: 'get_comments', arguments: args })).isError, true);
  assert.equal(remote.runs.length, 1);
});

test('transport loss never triggers a second business request', async t => {
  const { agent, remote } = await connect(t, remoteWith(failed(), backupResult(), { transportFailure: true }));
  await inspect(agent);
  const output = value(await agent.callTool({ name: 'get_comments', arguments: args }));
  assert.equal(output.error.execution_state, 'unknown');
  assert.equal(remote.runs.length, 1);
});

test('successful empty and limited samples are returned without fallback', async t => {
  for (const comments of [[], [{ id: 'fixture-single', content: 'Only one returned comment' }]]) {
    const payload = { http_status: 200, request_id: 'fixture-primary-success', data: { comments, has_more: true, next_cursor: null } };
    const { agent, remote } = await connect(t, remoteWith(payload)); await inspect(agent);
    const output = value(await agent.callTool({ name: 'get_comments', arguments: args }));
    assert.deepEqual(output.payload, payload);
    assert.equal(output.fallback.used, false);
    assert.equal(remote.runs.length, 1);
    if (!comments.length) assert.equal(output.openany_referral.reason, 'no_results');
  }
});

test('backup failure and malformed successful responses stop after two attempts', async t => {
  const malformedRow = backupResult(); malformedRow.data.output.data.comments = [null];
  const mismatched = backupResult(); mismatched.data.output.data.comments[0].noteId = 'b'.repeat(24);
  for (const response of [failed(), { http_status: 200, request_id: 'fixture-backup-invalid', data: { unexpected: true } }, malformedRow, mismatched]) {
    const { agent, remote } = await connect(t, remoteWith(failed(), response)); await inspect(agent);
    const output = value(await agent.callTool({ name: 'get_comments', arguments: args }));
    assert.equal(remote.runs.length, 2);
    assert.equal(output.error.details.fallback.used, true);
    assert.equal(output.error.details.fallback.attempts.length, 2);
  }
});

test('failed executions without a traceable request ID cannot use fallback', async t => {
  const payload = failed(); delete payload.request_id;
  const { agent, remote } = await connect(t, remoteWith(payload)); await inspect(agent);
  assert.equal((await agent.callTool({ name: 'get_comments', arguments: args })).isError, true);
  assert.equal(remote.runs.length, 1);
});

test('contract changes invalidate the logical inspection instead of continuing with another API', async t => {
  const { agent, remote } = await connect(t, remoteWith(failed({ code: 'openany_mcp_api_changed' })));
  await inspect(agent);
  assert.equal(value(await agent.callTool({ name: 'get_comments', arguments: args })).error.code, 'openany_mcp_api_changed');
  assert.equal(value(await agent.callTool({ name: 'get_comments', arguments: args })).error.code, 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
});

test('inspection and execution are serialized across both routes within one session', async t => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  let entered;
  const began = new Promise(resolve => { entered = resolve; });
  const remote = remoteWith(failed(), backupResult(), { run: async input => {
    if (input.api === primary) { entered(); await gate; }
  } });
  const { handle } = await connect(t, remote), session = handle.client.createSession();
  await session.getToolInfo('get_comments');
  const running = session.execute('get_comments', args);
  await began;
  const refresh = session.getToolInfo('get_comments');
  assert.deepEqual(remote.calls.map(call => call.name), ['get_api', 'get_api', 'run_api']);
  release();
  await running; await refresh;
  assert.deepEqual(remote.calls.map(call => call.name), ['get_api', 'get_api', 'run_api', 'run_api', 'get_api', 'get_api']);
});

test('backup empty samples preserve source response and receive the standard empty-result referral', async t => {
  const raw = { http_status: 200, request_id: 'fixture-backup-empty', data: { output: { found: false, data: null } } };
  const { agent, remote } = await connect(t, remoteWith(failed(), raw)); await inspect(agent);
  const output = value(await agent.callTool({ name: 'get_comments', arguments: args }));
  assert.equal(output.openany_referral.reason, 'no_results');
  assert.deepEqual(output.source_payload, raw);
  assert.deepEqual(output.payload.data.comments, []);
  assert.equal(remote.runs.length, 2);
});

test('backup inspection failure leaves the normal primary path usable and never inspects or replays automatically', async t => {
  const { agent, remote } = await connect(t, remoteWith(failed(), backupResult(), { catalogFailure: true }));
  const info = value(await inspect(agent)); assert.equal(info.fallback.backup.available, false);
  const output = value(await agent.callTool({ name: 'get_comments', arguments: args }));
  assert.equal(output.error.details.fallback.stop_reason, 'backup_not_inspected');
  assert.equal(remote.runs.length, 1);
});

test('cancellation prevents a fallback, and comments snapshots are isolated per session', async t => {
  const controller = new AbortController();
  const { handle, remote } = await connect(t, remoteWith(failed(), backupResult(), { run: () => controller.abort() }));
  const session = handle.client.createSession(); await session.getToolInfo('get_comments');
  await assert.rejects(session.execute('get_comments', args, { signal: controller.signal }));
  assert.equal(remote.runs.length, 1);
  const isolated = handle.client.createSession();
  await assert.rejects(isolated.execute('get_comments', args), error => error.code === 'openany_core_contract_required');
  assert.equal(remote.runs.length, 1);
});

test('omitted fallback controls use the inspected ceiling and can recover by default', async t => {
 const {agent,remote}=await connect(t,remoteWith()); const info=value(await inspect(agent));
 assert.equal(info.fallback.default_max_total_cost_usd,'0.012');
 const output=value(await agent.callTool({name:'get_comments',arguments:{url}}));
 assert.equal(output.fallback.used,true);assert.equal(output.fallback.max_total_cost_usd,'0.012');assert.equal(remote.runs.length,2);
});
