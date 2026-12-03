import {test}from'node:test';import assert from'node:assert/strict';import{upstreamNames}from'../scripts/public-docs.mjs';
test('the native research platform remains visible while hidden suppliers remain flagged',()=>{assert.deepEqual(upstreamNames([{api:'hyperliquid_post_info_meta'}]),[]);assert.deepEqual(upstreamNames([{api:'mockvendor_get_records'}]),['mockvendor']);});
