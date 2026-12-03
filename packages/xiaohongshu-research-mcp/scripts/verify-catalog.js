import { createXiaohongshuClient } from '../src/comment-fallback.js';
import { loadDefinition } from '../src/config.js';

// Explicit opt-in, free reads only. No execute method or caller-provided credential is used.
const { bindings, fallback } = await loadDefinition();
const client = createXiaohongshuClient({ apiKey: '', bindings, fallback, timeoutMs: 25_000 });
const report = { checked_at: new Date().toISOString(), business_calls: 0, contracts: [] };
try {
  const session = client.createSession();
  for (const binding of bindings) {
    try {
      const info = await session.getToolInfo(binding.name);
      const fallbackReady = !info.fallback || (info.fallback.backup.available && /^\d+$/.test(info.fallback.primary.max_cost_micro_usd ?? '') && /^\d+$/.test(info.fallback.backup.max_cost_micro_usd ?? ''));
      report.contracts.push({ tool: binding.name, api: info.api, compatible: true, fallback_ready: fallbackReady, pricing: info.pricing, fallback: info.fallback, examples_status: info.examples_status });
      if (!fallbackReady) process.exitCode = 1;
    } catch (error) {
      report.contracts.push({ tool: binding.name, compatible: false, code: error.code, message: error.message });
      process.exitCode = 1;
    }
  }
  try {
    const search = await client.search('Xiaohongshu comments', 3);
    if (!Array.isArray(search.results)) throw new Error('Unsupported catalog search envelope.');
    report.search = { passed: true, candidate_count: search.results.length };
  } catch (error) {
    report.search = { passed: false, code: error.code, message: error.message };
    process.exitCode = 1;
  }
} finally {
  await client.close();
}
console.log(JSON.stringify(report, null, 2));
