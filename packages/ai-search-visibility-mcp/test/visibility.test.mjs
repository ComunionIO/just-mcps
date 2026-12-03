import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createClient } from '@openanysi/openany-core';
import { loadDefinition } from '../src/config.js';

const { bindings } = await loadDefinition();
const fixtures = JSON.parse(await readFile(new URL('./fixtures/contracts.json', import.meta.url), 'utf8'));

function offlineClient() {
  const runs = [];
  const client = createClient({
    apiKey: 'synthetic-local-credential', bindings,
    caller: { async callTool({ name, arguments: args }) {
      if (name === 'get_api') return { structuredContent: fixtures.find(x => x.contract.api === args.api).contract };
      if (name !== 'run_api') throw new Error('Unexpected local fixture call.');
      runs.push(args);
      // Deliberately incomplete synthetic response, not a provider sample.
      return { structuredContent: { http_status: 200, data: {}, request_id: 'synthetic-incomplete-answer' } };
    } }
  });
  return { client, runs };
}

test('domain and brand tools reject mixed targets and unsafe or malformed domain input before dispatch', async t => {
  const { client, runs } = offlineClient();
  t.after(() => client.close());
  const session = client.createSession();
  await session.getToolInfo('find_domain_mentions');
  await session.getToolInfo('find_brand_mentions');
  const domains = ['https://example.com', 'www.example.com', 'WWW.example.com', 'example.com/path',
    'example.com:443', 'example.com.', 'user@example.com', 'example.com?x=y', 'example..com',
    '-example.com', 'example-.com', `${'a'.repeat(64)}.com`, '127.0.0.1', '例子.中国', '   '];
  for (const domain of domains) await assert.rejects(
    session.execute('find_domain_mentions', { domain, limit: 5 }),
    { code: 'openany_core_invalid_input' }, domain);
  await assert.rejects(session.execute('find_domain_mentions', { domain: 'example.com', keyword: 'Example' }), { code: 'openany_core_invalid_input' });
  await assert.rejects(session.execute('find_brand_mentions', { keyword: 'Example', domain: 'example.com' }), { code: 'openany_core_invalid_input' });
  assert.equal(runs.length, 0);
  for (const domain of ['example.com', 'docs.example.com', 'xn--fsqu00a.xn--fiqs8s']) {
    await session.execute('find_domain_mentions', { domain, limit: 5 });
    assert.equal(runs.at(-1).input.domain, domain);
  }
});

test('mention filters, limits and per-request budgets preserve their contract types without injecting defaults', async t => {
  const { client, runs } = offlineClient();
  t.after(() => client.close());
  const session = client.createSession();
  await session.getToolInfo('find_brand_mentions');
  const target = { keyword: 'Example Brand' };
  for (const input of [
    { ...target, platform: 'ai_mode' }, { ...target, platform: 'perplexity' },
    { ...target, location: 'US' }, { ...target, location: '2840' }, { ...target, location: 2840.5 },
    { ...target, limit: 0 }, { ...target, limit: 1001 }, { ...target, limit: 1.5 },
    { ...target, keyword: ' ' }, { ...target, language: ' ' },
    { ...target, max_cost_usd: '-1' }, { ...target, max_cost_usd: 0.2 },
    { ...target, max_cost_usd: '1e-3' }, { ...target, max_cost_usd: '0.0000001' },
    { ...target, cursor: 'unsupported' }, { ...target, date_from: '2026-12-01' }
  ]) await assert.rejects(session.execute('find_brand_mentions', input), { code: 'openany_core_invalid_input' });
  assert.equal(runs.length, 0);
  await session.execute('find_brand_mentions', target);
  assert.deepEqual(runs.at(-1).input, target, 'No implicit limits, locales or source settings.');
  for (const platform of ['google', 'chat_gpt']) {
    const input = { ...target, platform, language: 'en', location: 2840, limit: 5, max_cost_usd: '0.20' };
    await session.execute('find_brand_mentions', input);
    assert.deepEqual(runs.at(-1).input, input);
  }
});

test('answer tools preserve the exact question and expose no locale controls or internal versions', async t => {
  const { client, runs } = offlineClient();
  t.after(() => client.close());
  const session = client.createSession();
  for (const name of ['get_ai_overview', 'get_ai_mode']) {
    await session.getToolInfo(name);
    const before = runs.length;
    for (const extra of [{ language: 'en' }, { location: 2840 }, { gl: 'us' }, { api_version: 'internal' }, { revision: 1 }]) {
      await assert.rejects(session.execute(name, { query: 'One buyer question?', ...extra }), { code: 'openany_core_invalid_input' });
    }
    await assert.rejects(session.execute(name, { query: '   ' }), { code: 'openany_core_invalid_input' });
    assert.equal(runs.length, before);
    await session.execute(name, { query: '  Exact buyer question?  ', max_cost_usd: '0.01' });
    assert.deepEqual(runs.at(-1).input, { prompt: '  Exact buyer question?  ', max_cost_usd: '0.01' });
  }
});

test('incomplete responses remain raw and unknown without invented empty-result hints', async t => {
  const { client, runs } = offlineClient();
  t.after(() => client.close());
  const session = client.createSession();
  for (const binding of bindings) {
    assert.equal(Object.hasOwn(binding, 'resultHints'), false, 'No business response evidence is available.');
    await session.getToolInfo(binding.name);
    const input = fixtures.find(x => x.tool === binding.name).input;
    const before = runs.length;
    const output = await session.execute(binding.name, input);
    assert.deepEqual(output.payload.data, {});
    assert.equal(output.charge_state, 'unknown');
    assert.equal(output.execution_state, 'unknown');
    assert.equal(runs.length, before + 1);
  }
});

