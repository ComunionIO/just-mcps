import { createClient, OpenAnyError } from '@openanysi/openany-core';

const allowed = new Set(['openany_upstream_service_error', 'openany_upstream_invalid_response', 'openany_mcp_gateway_http_error', 'openany_route_unavailable', 'openany_mcp_api_unavailable']);
const error = (code, message) => new OpenAnyError(code, message);
const money = (value, strict = true) => {
  if (typeof value !== 'string' || value.length > 24 || !(strict ? /^(?:0|[1-9]\d*)(?:\.\d{1,6})?$/ : /^(?:0|[1-9]\d*)(?:\.\d+)?$/).test(value)) throw error('openany_vertical_invalid_budget', 'Use a decimal USD string with at most six decimal places.');
  const [whole, fraction = ''] = value.split('.');
  return BigInt(whole) * 1_000_000n + BigInt(fraction.padEnd(6, '0').slice(0, 6));
};
const usd = n => `${n / 1_000_000n}${n % 1_000_000n ? '.' + String(n % 1_000_000n).padStart(6, '0').replace(/0+$/, '') : ''}`;
const ceiling = info => {
  const p = info?.pricing;
  if (p?.status !== 'available') return null;
  const sale=p.policy?.sale;
  const values=p.mode==='fixed'?[p.price_micro_usd]:p.mode==='rules'&&typeof sale?.max_cost_micro_usd==='string'?[sale.max_cost_micro_usd,sale.base_price_micro_usd,...(sale.variants??[]).map(x=>x.price_micro_usd)]:[];
  if(!values.length||values.some(v=>typeof v!=='string'||!/^\d+$/.test(v)))return null;
  return values.map(BigInt).reduce((a,b)=>a>b?a:b);
};
const budgetFor = ({ primary, backup }) => {
  const a = ceiling(primary), b = ceiling(backup);
  return a === null ? null : b !== null && b > a ? b : a;
};
const costs = value => [value?.openany_cost,value?.data?.openany_cost,value?.error?.openany_cost,value?.error?.data?.openany_cost,value?.billing?.cost_micro_usd].filter(x=>x!==undefined&&x!==null);
const contradictions = e => [e.payload?.error,e.payload?.recovery,e.details?.recovery].some(v=>v&&((v.execution_state&&!['failed','not_started'].includes(v.execution_state))||(v.charge_state&&v.charge_state!=='not_charged')||(v.replay_safety&&v.replay_safety!=='safe')));
const safe = e => !contradictions(e) && allowed.has(e.code) && ['failed', 'not_started'].includes(e.execution_state) && e.charge_state === 'not_charged' &&
  (!e.recovery?.execution_state || ['failed', 'not_started'].includes(e.recovery.execution_state)) &&
  (!e.recovery?.charge_state || e.recovery.charge_state === 'not_charged') &&
  (!e.recovery?.replay_safety || e.recovery.replay_safety === 'safe') &&
  !['check_original_request', 'correct_input'].includes(e.recovery?.primary_action) &&
  (e.execution_state === 'not_started' || (e.recovery?.replay_safety === 'safe' && typeof e.request_id === 'string' && Boolean(e.request_id.trim()))) &&
  [...costs(e.payload),...costs(e.details)].every(n => n === 0 || n === '0');
const record = (api, start, quote, result, e) => ({ api, request_id: result?.request_id ?? e?.request_id,
  execution_state: result?.execution_state ?? e?.execution_state, charge_state: result?.charge_state ?? e?.charge_state,
  error_code: e?.code, elapsed_ms: Date.now() - start, quoted_max_cost_micro_usd: ceiling(quote)?.toString(), reported_cost: costs(result?.payload??e?.payload)[0]??null });
const stop = (e, attempts, reason, budget) => {
  if (e instanceof OpenAnyError) e.details = { ...e.details, fallback: { used: attempts.length > 1, attempts, stop_reason: reason, max_total_cost_usd: budget === undefined ? undefined : usd(budget) } };
  return e;
};

/** Packaged vertical policy only; each physical request still goes through the SDK. */
export function createFallbackClient({ bindings, routes, clientFactory = createClient, ...options }) {
  const names = new Set(bindings.map(b => b.name));
  for (const [name, route] of Object.entries(routes)) if (!names.has(name) || !route.binding.readOnly || !bindings.find(b => b.name === name).readOnly) throw error('openany_vertical_invalid_config', 'Fallback requires known read-only bindings.');
  const client = clientFactory({ ...options, bindings: [...bindings, ...Object.values(routes).map(r => r.binding)] });
  const publicBindings = client.bindings.filter(b => names.has(b.name));
  for (const b of publicBindings) if (routes[b.name]) {
    b.description += ' A compatible backup is enabled by default after a confirmed safe uncharged failure; inspect both quotes first. Set allow_fallback=false to opt out. See get_tool_info for fallback scope.';
    b.inputSchema.properties.allow_fallback = { type: 'boolean', default: true, description: 'Allow at most one compatible backup after a safe uncharged failure; false disables it.' };
    b.inputSchema.properties.max_total_cost_usd = { type: 'string', pattern: '^(?:0|[1-9]\\d*)(?:\\.\\d{1,6})?$', maxLength: 24, description: 'Optional positive USD ceiling for all attempts in this call. Default: largest inspected route ceiling. Existing max_cost_usd also caps the backup.' };
  }
  return { get bindings() { return structuredClone(publicBindings); }, search: (...args) => client.search(...args), close: () => client.close(),
    createSession() {
      const sdk = client.createSession(), snapshots = new Map(); let pending = Promise.resolve();
      const serial = operation => { const next = pending.then(operation); pending = next.catch(() => {}); return next; };
      return {
        getToolInfo: (name, options) => serial(async () => {
          const route = routes[name]; if (!route) return sdk.getToolInfo(name, options);
          snapshots.delete(name);
          const primary = await sdk.getToolInfo(name, options); let backup, inspectionError;
          try { backup = await sdk.getToolInfo(route.binding.name, options); } catch (e) { inspectionError = e.code ?? 'inspection_failed'; }
          const snapshot = { primary, backup }; snapshots.set(name, snapshot);
          return { ...primary, input_schema: structuredClone(publicBindings.find(b => b.name === name).inputSchema), fallback: {
            enabled_by_default: true, max_attempts: 2, requires_explicit_budget: false, scope: route.scope, local_controls: ['allow_fallback', 'max_total_cost_usd'],
            default_max_total_cost_usd: budgetFor(snapshot) === null ? null : usd(budgetFor(snapshot)),
            primary: { api: primary.api, pricing: primary.pricing, max_cost_micro_usd: ceiling(primary)?.toString() },
            backup: backup ? { available: true, api: backup.api, pricing: backup.pricing, max_cost_micro_usd: ceiling(backup)?.toString() } : { available: false, error: inspectionError }
          } };
        }),
        execute: (name, input, options = {}) => serial(async () => {
          const route = routes[name]; if (!route) return sdk.execute(name, input, options);
          if (options.signal?.aborted) throw error('openany_core_cancelled', 'Request cancelled before dispatch.');
          const snapshot = snapshots.get(name); if (!snapshot) throw error('openany_core_contract_required', 'Read get_tool_info before executing.');
          const { allow_fallback = true, max_total_cost_usd, ...args } = input ?? {};
          if (typeof allow_fallback !== 'boolean') throw error('openany_core_invalid_input', 'allow_fallback must be boolean.');
          let budget = max_total_cost_usd === undefined ? (allow_fallback ? budgetFor(snapshot) : undefined) : money(max_total_cost_usd);
          if (max_total_cost_usd !== undefined && budget === 0n) throw error('openany_vertical_invalid_budget', 'max_total_cost_usd must be positive.');
          if (budget === null) throw error(snapshot.primary.pricing?.status !== 'available' || !['fixed', 'rules'].includes(snapshot.primary.pricing?.mode) ? 'openany_core_price_unavailable' : 'openany_vertical_budget_unavailable', 'No verified primary price ceiling; inspect again or disable fallback.');
          if (args.max_cost_usd !== undefined && allow_fallback) { const cap = money(args.max_cost_usd, false); budget = budget === undefined || cap < budget ? cap : budget; }
          if (budget !== undefined && (ceiling(snapshot.primary) === null || ceiling(snapshot.primary) > budget)) throw error('openany_vertical_budget_exceeded', 'Primary quote exceeds the request budget or has no verified ceiling.');
          const attempts = []; let first, start = Date.now();
          try {
            const r = await sdk.execute(name, args, options); attempts.push(record(snapshot.primary.api, start, snapshot.primary, r));
            return { ...r, fallback: { used: false, attempts, max_total_cost_usd: budget === undefined ? undefined : usd(budget) } };
          } catch (e) { first = e; attempts.push(record(snapshot.primary.api, start, snapshot.primary, undefined, e)); if (e.code === 'openany_mcp_api_changed') snapshots.delete(name); }
          if (!allow_fallback) throw stop(first, attempts, 'disabled', budget);
          if (!safe(first)) throw stop(first, attempts, 'original_request_requires_inspection', budget);
          if (options.signal?.aborted) throw stop(first, attempts, 'cancelled', budget);
          if (!snapshot.backup) throw stop(first, attempts, 'backup_not_inspected', budget);
          if (ceiling(snapshot.backup) === null || ceiling(snapshot.backup) > budget) throw stop(first, attempts, 'backup_exceeds_budget_or_has_no_ceiling', budget);
          let mapped;
          try { mapped = route.input(args, usd(budget)); } catch { mapped = null; }
          if (!mapped) throw stop(first, attempts, 'incompatible_input_scope', budget);
          let r; start = Date.now();
          try { r = await sdk.execute(route.binding.name, mapped, options); }
          catch (e) { attempts.push(record(snapshot.backup.api, start, snapshot.backup, undefined, e)); if (e.code === 'openany_mcp_api_changed') snapshots.delete(name); throw stop(e, attempts, 'backup_failed_no_further_attempts', budget); }
          attempts.push(record(snapshot.backup.api, start, snapshot.backup, r));
          let payload;
          try { payload = route.output(r.payload, args); } catch {
            throw stop(new OpenAnyError('openany_vertical_backup_response_invalid', 'Backup response is unsupported; inspect the original request before another call.', { stage: 'response', request_id: r.request_id, execution_state: r.execution_state, charge_state: r.charge_state, payload: r.payload }), attempts, 'invalid_backup_response', budget);
          }
          return { ...r, tool_name: name, payload, source_payload: r.payload,
            sample: { type: 'compatible_backup', complete: false, continuation: 'do_not_cross_route_cursors' },
            fallback: { used: true, attempts, scope: route.scope, max_total_cost_usd: usd(budget) } };
        })
      };
    }
  };
}
