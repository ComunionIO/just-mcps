import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assertValidToolInput, deriveFollowupInput, classifyBusinessResult } from './verification-inputs.mjs';

const response = data => ({ payload: { http_status: 200, data } });
const derive = (slug, tool, input, responses) => deriveFollowupInput(slug, tool, input, new Map(Object.entries(responses)));

test('App Store follows the observed id and its market instead of the fixture or nested genre ID', () => {
  const source = response({ organic_results: [{ id: 202001, link: 'https://apps.apple.com/us/app/synthetic/id202001', genres: [{ id: 99 }] }] });
  const result = derive('app-review-research-mcp', 'get_app_store_reviews', { app_id: '999999', country: 'us', limit: 1 }, { search_apps: source });
  assert.equal(result.input.app_id, '202001');
  assert.equal(result.input.country, 'us');
  assert.equal(derive('app-review-research-mcp', 'get_app_store_reviews', { app_id: '999999', country: 'gb' }, { search_apps: source }).input, null);
  assert.equal(derive('app-review-research-mcp', 'get_app_store_reviews', { app_id: '999999' }, {}).input, null);
});

test('WeChat reads the exact article-detail username, including supported custom names', () => {
  for (const username of ['gh_synthetic', 'syntheticbrand']) {
    const result = derive('wechat-article-research-mcp', 'list_account_articles', { username: 'fixture-account' }, {
      get_article: response({ data: { content: { user_name: username }, bizuin: 'not-a-username' } })
    });
    assert.equal(result.input.username, username);
    assert.match(result.source, /^get_article/);
  }
  assert.equal(derive('wechat-article-research-mcp', 'list_account_articles', { username: 'fixture-account' }, {}).input, null);
});

test('Google lookup preserves an exact CID and the required one-task array', () => {
  const template = { request: [{ keyword: 'unrelated fixture name', location_name: 'Seattle,Washington,United States', language_code: 'en' }] };
  const result = derive('google-maps-business-research-mcp', 'get_business_info', template, {
    search_businesses: response({ output: { data: { items: [{ name: 'Synthetic business', cid: '9007199254740993123' }] } } })
  });
  assert.equal(result.input.request[0].keyword, 'cid:9007199254740993123');
  assert.equal(result.input.request[0].language_code, 'en');
  assert.equal(template.request[0].keyword, 'unrelated fixture name');
  assert.throws(() => derive('google-maps-business-research-mcp', 'get_business_info', { request: {} }, {}), { code: 'verification_invalid_input' });
});

test('unsafe numeric IDs are never reconstructed, and a missing entity cannot retain a fixture', () => {
  const result = derive('taobao-product-research-mcp', 'get_product', { item_id: 'fixture-product' }, {
    search_products: response({ code: 0, data: { itemsArray: [{ item_id: Number.MAX_SAFE_INTEGER + 1 }] } })
  });
  assert.equal(result.input, null);
  const exact = derive('taobao-product-research-mcp', 'get_product_reviews', { item_id: 'fixture-product', page: 1 }, {
    search_products: response({ code: 0, data: { itemsArray: [{ item_id: '9007199254740993123' }] } })
  });
  assert.equal(exact.input.item_id, '9007199254740993123');
  const failed = derive('taobao-product-research-mcp', 'get_product', { item_id: 'fixture-product' }, {
    search_products: response({ code: 301, data: { itemsArray: [{ item_id: '202001' }] } })
  });
  assert.equal(failed.input, null);
});

test('Instagram comments use the shortcode rather than an unsafe numeric media ID', () => {
  const result = derive('instagram-content-research-mcp', 'get_post_comments', { url: 'fixture' }, {
    list_reels: response({ items: [{ media: { pk: Number.MAX_SAFE_INTEGER + 1, code: 'Synthetic_code' } }] })
  });
  assert.equal(result.input.url, 'https://www.instagram.com/reel/Synthetic_code/');
  assert.equal(Object.hasOwn(result.input, 'media_id'), false);
});

test('preflight rejects invalid actual tool shapes before any dispatch or reservation', async () => {
  const config = JSON.parse(await readFile(new URL('../packages/google-maps-business-research-mcp/vertical.config.json', import.meta.url)));
  const schema = config.bindings.find(x => x.name === 'get_business_info').inputSchema;
  assert.throws(() => assertValidToolInput(schema, { request: { keyword: 'fixture' } }), error =>
    error.code === 'verification_invalid_input' && error.execution_state === 'not_started' && error.charge_state === 'not_charged');
  assert.doesNotThrow(() => assertValidToolInput(schema, { request: [{ keyword: 'cid:12345', language_code: 'en', location_name: 'Seattle,Washington,United States' }] }));
});

test('HTTP receipt, unsupported items, not-found and unknown payloads remain distinct', () => {
  assert.equal(classifyBusinessResult(response({ code: 301, data: null }), { api: 'justoneapi_fixture' }), 'business_error');
  assert.equal(classifyBusinessResult(response({ code: 202, data: null }), { api: 'justoneapi_fixture' }), 'business_error');
  assert.equal(classifyBusinessResult(response({ code: 0, data: { found: false } }), { api: 'justoneapi_fixture' }), 'empty');
  assert.equal(classifyBusinessResult(response({})), 'response_received');
  assert.equal(classifyBusinessResult({ error: { execution_state: 'unknown' } }), 'failed');
  assert.equal(classifyBusinessResult(response({ data: { itemsArray: [] } }), { resultHints: { itemsPath: '/data/data/itemsArray' } }), 'empty');
  assert.equal(classifyBusinessResult(response({ data: { itemsArray: [{ synthetic: true }] } }), { resultHints: { itemsPath: '/data/data/itemsArray' } }), 'nonempty_sample');
});

test('Google task-level no-results is empty while task errors remain business errors', () => {
  const options = { api: 'dataforseo_post_v3_business_data_google_my_business_info_live' };
  assert.equal(classifyBusinessResult(response({ status_code: 20000, tasks: [{ status_code: 40102, result: [{ items: null, items_count: 0 }] }] }), options), 'empty');
  assert.equal(classifyBusinessResult(response({ status_code: 20000, tasks: [{ status_code: 50000 }] }), options), 'business_error');
  assert.equal(classifyBusinessResult(response({ status_code: 20000, tasks: [{ status_code: 20000, result: [{ items: [{ synthetic: true }] }] }] }), options), 'response_received');
});
