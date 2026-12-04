import { test } from 'node:test';
import assert from 'node:assert/strict';
import { upstreamNames } from '../scripts/public-docs.mjs';

test('the native platform exception is scoped to its research package', () => {
  const target = '@openanysi/hyperliquid-perps-research-mcp';
  const bindings = [{ api: 'hyperliquid_post_info_meta' }];
  assert.deepEqual(upstreamNames(bindings, target), []);
  assert.deepEqual(upstreamNames(bindings, '@openanysi/other-research-mcp'), ['hyperliquid']);
  assert.deepEqual(upstreamNames(bindings), ['hyperliquid']);
  assert.deepEqual(upstreamNames([{ api: 'mockvendor_get_records' }], target), ['mockvendor']);
});
