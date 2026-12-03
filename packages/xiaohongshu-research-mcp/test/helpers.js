import { readFile } from 'node:fs/promises';
import { Client, InMemoryTransport } from '@modelcontextprotocol/client';
import { createServer } from '../src/server.js';

const apis = ['anyapi_post_v1_run_rednote_search', 'anyapi_post_v1_run_rednote_note', 'apish_get_xiaohongshu_v1_note_comments', 'anyapi_post_v1_run_rednote_note_comments'];
const catalog = new Map(await Promise.all(apis.map(async api => {
  if (api === 'apish_get_xiaohongshu_v1_note_comments') return [api, JSON.parse(await readFile(new URL('fixtures/comment-api-contract.json', import.meta.url), 'utf8'))];
  const snapshot = JSON.parse(await readFile(new URL(`../docs/verification/2026-12-01-catalog/${api}.json`, import.meta.url), 'utf8'));
  return [api, snapshot.result];
})));
for (const f of JSON.parse(await readFile(new URL('./fallback-fixtures.json', import.meta.url), 'utf8')).fixtures) catalog.set(f.contract.api, f.contract);
const result = (payload, isError = false) => ({ content: [{ type: 'text', text: JSON.stringify(payload) }], isError });

/** Controlled upstream, never a real billable call. Business records are synthetic. */
export function service() {
  return {
    calls: [], runs: [], changed: false, failure: undefined, payload: undefined, closed: 0,
    async callTool(params) {
      const { name, arguments: args } = params;
      this.calls.push(structuredClone(params));
      if (name === 'get_api') {
        const value = structuredClone(catalog.get(args.api));
        if (!value) throw new Error('Unexpected fixture API');
        if (this.changed) value.api_version = 'b'.repeat(64);
        return result(value);
      }
      if (name === 'search_apis') return result({ results: [{ api: 'fixture_related_api', title: 'Synthetic candidate' }], total: 1 });
      if (name !== 'run_api') throw new Error('Unexpected fixture operation');
      this.runs.push(structuredClone(args));
      const currentVersion = this.changed ? 'b'.repeat(64) : catalog.get(args.api)?.api_version;
      if (args.api_version !== currentVersion) return result({ request_id: 'fixture-contract-check', error: {
        code: 'openany_mcp_api_changed', message: 'Fixture contract changed.', execution_state: 'not_started', charge_state: 'not_charged'
      } }, true);
      if (this.failure) throw this.failure;
      if (this.payload) return result(this.payload, Boolean(this.payload.error));
      if (args.api === 'apish_get_xiaohongshu_v1_note_comments') return result({ http_status: 200, request_id: `fixture-request-${this.runs.length}`, data: {
        synthetic_fixture: true, note_id: 'a'.repeat(24), comments: [{ id: 'fixture-comment', content: 'Synthetic audience question', likes: 2, replies: [] }],
        count: 1, has_more: true, next_cursor: null
      } });
      return result({ http_status: 200, request_id: `fixture-request-${this.runs.length}`, data: {
        synthetic_fixture: true, note_id: 'fixture-note', cursor: 'fixture/next=='
      } });
    },
    close() { this.closed++; }
  };
}

export async function connect(t, remote = service(), clientOptions = {}) {
  const handle = await createServer({ clientOptions: { caller: remote, apiKey: 'fixture-key-never-use', ...clientOptions } });
  const agent = new Client({ name: 'xhs-test-agent', version: '1' }, { capabilities: {} });
  const [a, b] = InMemoryTransport.createLinkedPair();
  t.after(async () => { await agent.close(); await handle.close(); });
  await Promise.all([handle.server.connect(a), agent.connect(b)]);
  return { agent, remote, handle };
}
export const value = result => result.structuredContent ?? JSON.parse(result.content[0].text);
