import { createClient, OpenAnyError } from '@openanysi/openany-core';

const BACKUP = 'get_comments_backup';
const fail = (code, message) => new OpenAnyError(code, message);
const money = value => {
  if (typeof value !== 'string' || value.length > 24 || !/^(?:0|[1-9]\d*)(?:\.\d{1,6})?$/.test(value)) throw fail('openany_xhs_invalid_budget', 'Use a positive decimal USD string with at most six decimal places.');
  const [whole, decimal = ''] = value.split('.');
  const amount = BigInt(whole) * 1_000_000n + BigInt(decimal.padEnd(6, '0'));
  if (amount <= 0n) throw fail('openany_xhs_invalid_budget', 'The request budget must be positive.');
  return amount;
};
const ceiling = info => {
  const pricing = info?.pricing;
  if (!pricing || (pricing.status && pricing.status !== 'available')) return null;
  const value = pricing.mode === 'fixed' ? pricing.price_micro_usd : pricing.mode === 'rules' ? pricing.policy?.sale?.max_cost_micro_usd : undefined;
  return typeof value === 'string' && /^\d+$/.test(value) ? BigInt(value) : null;
};
const usd = amount => {
  const whole = amount / 1_000_000n, fraction = String(amount % 1_000_000n).padStart(6, '0').replace(/0+$/, '');
  return `${whole}${fraction ? `.${fraction}` : ''}`;
};
const defaultBudget = snapshot => {
  const primary = ceiling(snapshot?.primary), backup = ceiling(snapshot?.backup);
  return primary === null ? null : backup !== null && backup > primary ? backup : primary;
};
const sufficient = (info, budget) => {
  const maximum = ceiling(info);
  return maximum !== null && (budget === undefined || maximum <= budget);
};
const attempt = (api, result, error, started, info) => ({
  api, request_id: result?.request_id ?? error?.request_id,
  execution_state: result?.execution_state ?? error?.execution_state,
  charge_state: result?.charge_state ?? error?.charge_state,
  error_code: error?.code, elapsed_ms: Date.now() - started,
  quoted_max_cost_micro_usd: ceiling(info)?.toString(),
  reported_cost: result?.payload?.openany_cost ?? error?.payload?.openany_cost ?? null
});
const safeFailure = (error, policy) => {
  if (!policy.allowedErrors.includes(error.code) || !['not_started', 'failed'].includes(error.execution_state) || error.charge_state !== 'not_charged') return false;
  if (error.recovery?.charge_state && error.recovery.charge_state !== 'not_charged') return false;
  if (error.recovery?.execution_state && !['not_started', 'failed'].includes(error.recovery.execution_state)) return false;
  if (error.recovery?.replay_safety && error.recovery.replay_safety !== 'safe') return false;
  if (['check_original_request', 'correct_input'].includes(error.recovery?.primary_action)) return false;
  if (error.execution_state === 'failed' && (typeof error.request_id !== 'string' || !error.request_id.trim())) return false;
  for (const cost of [error.payload?.openany_cost, error.details?.openany_cost]) if (cost != null && ![0, '0'].includes(cost)) return false;
  return error.execution_state === 'not_started' || error.recovery?.replay_safety === 'safe';
};
const withFailure = (error, attempts, reason, budget) => {
  if (error instanceof OpenAnyError) error.details = { ...error.details, fallback: { used: attempts.length > 1, stop_reason: reason, attempts, max_total_cost_usd: budget === undefined ? undefined : usd(budget) } };
  return error;
};
const cancelled = signal => {
  if (signal?.aborted) throw fail('openany_core_cancelled', 'Request cancelled before dispatch.');
};
const primaryView = (result, attempts, budget) => ({ ...result,
  sample: { type: 'top_comments', complete: false },
  fallback: { used: false, attempts, max_total_cost_usd: budget === undefined ? undefined : usd(budget) }
});
const timestamp = value => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  const date = new Date(value * 1000);
  return Number.isFinite(date.getTime()) ? date.toISOString() : undefined;
};
function backupView(result, noteId, attempts, budget) {
  const source = result.payload?.data?.output;
  const data = source?.data;
  const rows = Array.isArray(data?.comments) ? data.comments : [];
  if (((!data || !Array.isArray(data.comments)) && source?.found !== false) ||
      rows.some(row => !row || typeof row !== 'object' || Array.isArray(row) || (row.noteId !== undefined && row.noteId !== noteId)) ||
      (data?.noteId !== undefined && data.noteId !== noteId)) throw new OpenAnyError('openany_xhs_backup_response_invalid', 'Backup response has invalid comments or a mismatched note ID. Inspect the original request; do not replay.', {
    stage: 'response', execution_state: result.execution_state, charge_state: result.charge_state,
    request_id: result.request_id, payload: result.payload, details: { fallback: { used: true, attempts, max_total_cost_usd: usd(budget) } }
  });
  const comments = rows.map(comment => Object.fromEntries(Object.entries({
    id: comment.commentId, note_id: comment.noteId, content: comment.text,
    likes: comment.likeCount, created_at: timestamp(comment.createdUtc), reply_count: comment.replyCount,
    user: Object.fromEntries(Object.entries({ id: comment.userId, nickname: comment.nickname }).filter(([, value]) => value !== undefined))
  }).filter(([, value]) => value !== undefined)));
  return { ...result, tool_name: 'get_comments', source_payload: result.payload,
    payload: { ...result.payload, data: { note_id: noteId, comments, count: comments.length, total: data?.total } },
    sample: { type: 'first_page_comments', complete: false, source_has_more: data?.hasMore, pagination_supported: false },
    fallback: { used: true, attempts, max_total_cost_usd: usd(budget) }
  };
}

/** Domain routing only. SDK clients still own each contract, request and error. */
export function createXiaohongshuClient({ bindings, fallback, ...options }) {
  const comments = bindings.find(binding => binding.name === 'get_comments');
  const publicBindings = structuredClone(bindings);
  const exposed = publicBindings.find(binding => binding.name === 'get_comments');
  exposed.title = 'Read Xiaohongshu / RedNote comment samples';
  exposed.description = 'Read a comment sample using a token-bearing URL or matching ID/token pair. Default: one top-comment request. Fallback is enabled by default and can use a different first-page sample after a confirmed safe, uncharged failure. Set allow_fallback=false to opt out; max_total_cost_usd overrides the inspected route ceiling. No pagination.';
  exposed.inputSchema.properties.allow_fallback = { type: 'boolean', default: true, description: 'Allow at most one backup request after a confirmed safe uncharged failure; accept that the backup sample is a first page, not a ranked top sample.' };
  exposed.inputSchema.properties.max_total_cost_usd = { type: 'string', maxLength: 24, pattern: '^(?:0|[1-9]\\d*)(?:\\.\\d{1,6})?$', description: 'Positive total USD ceiling for this tool call, including all attempts. Optional override; by default the largest inspected route ceiling is used. Inspect get_tool_info for both route ceilings.' };
  const client = createClient({ ...options, bindings: [...bindings, fallback.binding] });
  return {
    get bindings() { return structuredClone(publicBindings); },
    search: (...args) => client.search(...args),
    close: () => client.close(),
    createSession() {
      const sdk = client.createSession();
      let snapshot, pending = Promise.resolve();
      const serialize = operation => {
        const next = pending.then(operation);
        pending = next.catch(() => {});
        return next;
      };
      return {
        getToolInfo: (name, requestOptions) => serialize(async () => {
          if (name !== 'get_comments') return sdk.getToolInfo(name, requestOptions);
          snapshot = undefined;
          const primary = await sdk.getToolInfo(name, requestOptions);
          let backup, backupError;
          try { backup = await sdk.getToolInfo(BACKUP, requestOptions); }
          catch (error) { backupError = { code: error.code ?? 'inspection_failed' }; }
          snapshot = { primary, backup };
          return { ...primary, input_schema: structuredClone(exposed.inputSchema), fallback: {
            enabled_by_default: true, max_attempts: 2, requires_explicit_budget: false,
            default_max_total_cost_usd: defaultBudget(snapshot) === null ? null : usd(defaultBudget(snapshot)),
            local_controls: ['allow_fallback', 'max_total_cost_usd'],
            primary: { api: primary.api, pricing: primary.pricing, max_cost_micro_usd: ceiling(primary)?.toString(), sample_type: 'top_comments' },
            backup: backup ? { available: true, api: backup.api, pricing: backup.pricing, max_cost_micro_usd: ceiling(backup)?.toString(), sample_type: 'first_page_comments' } : { available: false, error: backupError },
            no_switch_on: ['unknown_execution_or_charge', 'charged_failure', 'empty_or_partial_success', 'authentication_or_balance_error', 'invalid_input', 'changed_contract', 'cancellation']
          } };
        }),
        execute: (name, input, requestOptions = {}) => serialize(async () => {
          if (name !== 'get_comments') return sdk.execute(name, input, requestOptions);
          cancelled(requestOptions.signal);
          if (!snapshot) throw fail('openany_core_contract_required', 'Read get_tool_info for this tool before executing.');
          const { allow_fallback = true, max_total_cost_usd, ...businessInput } = input ?? {};
          if (typeof allow_fallback !== 'boolean') throw fail('openany_core_invalid_input', 'allow_fallback must be boolean.');
          const budget = max_total_cost_usd === undefined ? (allow_fallback ? defaultBudget(snapshot) : undefined) : money(max_total_cost_usd);
          if (budget === null) throw fail('openany_xhs_budget_unavailable', 'No verified primary price ceiling; inspect current prices or disable fallback.');
          if (!sufficient(snapshot.primary, budget) && budget !== undefined) throw fail('openany_xhs_budget_exceeded', 'The primary route has no verified ceiling within the supplied budget.');
          const attempts = [];
          let started = Date.now();
          let primaryError;
          try {
            const result = await sdk.execute('get_comments', businessInput, requestOptions);
            attempts.push(attempt(comments.api, result, undefined, started, snapshot.primary));
            return primaryView(result, attempts, budget);
          } catch (error) {
            primaryError = error;
            attempts.push(attempt(comments.api, undefined, error, started, snapshot.primary));
            if (error.code === 'openany_mcp_api_changed') snapshot = undefined;
          }
          if (!allow_fallback) throw withFailure(primaryError, attempts, 'disabled', budget);
          if (!safeFailure(primaryError, fallback)) throw withFailure(primaryError, attempts, 'original_request_requires_inspection', budget);
          if (requestOptions.signal?.aborted) throw withFailure(primaryError, attempts, 'cancelled', budget);
          if (!snapshot?.backup) throw withFailure(primaryError, attempts, 'backup_not_inspected', budget);
          if (!sufficient(snapshot.backup, budget)) throw withFailure(primaryError, attempts, 'backup_exceeds_budget_or_has_no_ceiling', budget);
          const noteId = businessInput.note_id ?? new URL(businessInput.url).pathname.split('/').at(-1);
          started = Date.now();
          let result;
          try {
            result = await sdk.execute(BACKUP, { note_id: noteId, max_cost_usd: usd(budget) }, requestOptions);
          } catch (error) {
            attempts.push(attempt(fallback.binding.api, undefined, error, started, snapshot.backup));
            if (error.code === 'openany_mcp_api_changed') snapshot = undefined;
            throw withFailure(error, attempts, 'backup_failed_no_further_attempts', budget);
          }
          attempts.push(attempt(fallback.binding.api, result, undefined, started, snapshot.backup));
          return backupView(result, noteId, attempts, budget);
        })
      };
    }
  };
}
