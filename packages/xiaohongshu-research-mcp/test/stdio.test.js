import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport, getDefaultEnvironment } from '@modelcontextprotocol/client/stdio';

const entry = fileURLToPath(new URL('../bin/server.js', import.meta.url));
const env = { ...getDefaultEnvironment(), OPENANY_API_KEY: '' };

test('real CLI starts outside the repository and serves guides without credentials', async t => {
  const agent = new Client({ name: 'xhs-stdio-test', version: '1' }, { capabilities: {} });
  const transport = new StdioClientTransport({ command: process.execPath, args: [entry], cwd: tmpdir(), env, stderr: 'pipe' });
  let stderr = '';
  transport.stderr.on('data', chunk => { stderr += chunk; });
  t.after(() => agent.close());
  await agent.connect(transport, { timeout: 5000 });
  assert.equal((await agent.listTools()).tools.length, 6);
  for (const language of ['zh', 'en']) {
    const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow: 'content_creation', language } });
    assert.equal(output.isError, false);
    assert.equal(output.structuredContent.language, language);
  }
  const blocked = await agent.callTool({ name: 'get_note', arguments: { note_id: 'fixture-note' } });
  assert.equal(blocked.structuredContent.error.code, 'openany_core_contract_required');
  await agent.close();
  assert.equal(stderr, '');
});

function child(t) {
  const childProcess = spawn(process.execPath, [entry], { cwd: tmpdir(), env, stdio: ['pipe', 'pipe', 'pipe'] });
  t.after(() => { if (childProcess.exitCode === null && childProcess.signalCode === null) childProcess.kill('SIGKILL'); });
  return childProcess;
}

test('CLI exits naturally after its peer closes stdin', async t => {
  const childProcess = child(t), exit = once(childProcess, 'exit', { signal: AbortSignal.timeout(5000) });
  childProcess.stdin.end();
  const [code, signal] = await exit;
  assert.equal(code, 0);
  assert.equal(signal, null);
});

test('CLI handles SIGTERM after initialization and exits cleanly', { skip: process.platform === 'win32' ? 'Windows does not deliver catchable POSIX SIGTERM.' : false }, async t => {
  const childProcess = child(t), exit = once(childProcess, 'exit', { signal: AbortSignal.timeout(5000) });
  const lines = createInterface({ input: childProcess.stdout });
  t.after(() => lines.close());
  const initialized = once(lines, 'line', { signal: AbortSignal.timeout(5000) });
  childProcess.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {
    protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'lifecycle-test', version: '1' }
  } }) + '\n');
  const [line] = await initialized;
  assert.equal(JSON.parse(line).result.serverInfo.name, '@openanysi/xiaohongshu-research-mcp');
  childProcess.kill('SIGTERM');
  const [code, signal] = await exit;
  assert.equal(code, 0);
  assert.equal(signal, null);
});
