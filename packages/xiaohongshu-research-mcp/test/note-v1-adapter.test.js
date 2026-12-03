import{test}from'node:test';import assert from'node:assert/strict';import{createRoutes}from'../src/fallback-routes.js';
const id='a'.repeat(24),adapter=createRoutes({get_note:{adapter:'xhs_note'}}).get_note;
const payload=note_list=>({http_status:200,request_id:'fixture-v1-request',data:{code:0,data:[{note_list,comment_list:[],user:{}}]}});
test('V1 nested note_list maps the requested note and leaves the source response intact',()=>{
 const source=payload([{id,title:'Fixture title',desc:'Fixture body',images_list:[{url:'https://example.com/image.jpg'}],liked_count:3}]),before=structuredClone(source);
 const result=adapter.output(source,{note_id:id});assert.equal(result.data.output.found,true);assert.equal(result.data.output.data.noteId,id);assert.equal(result.data.output.data.description,'Fixture body');assert.equal(result.data.output.data.image,'https://example.com/image.jpg');assert.deepEqual(source,before);
});
test('V1 empty nested and outer arrays remain empty without invented note fields',()=>{
 for(const source of [payload([]),{http_status:200,data:{code:0,data:[]}}]){const result=adapter.output(source,{note_id:id});assert.equal(result.data.output.found,false);assert.equal(result.data.output.data,null);}
});
test('V1 rejects mismatched IDs, missing note_list and malformed entries',()=>{
 for(const source of [payload([{id:'b'.repeat(24)}]),{http_status:200,data:{code:0,data:[{id}]}},payload([null])])assert.throws(()=>adapter.output(source,{note_id:id}));
});
