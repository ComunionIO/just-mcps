import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Client,InMemoryTransport} from '@modelcontextprotocol/client';
import {createServer} from '../src/server.js';
const fixtures=JSON.parse(await readFile(new URL('./fixtures/contracts.json',import.meta.url)));
test('HTTP 200 collection failures remain errors with original request and billing uncertainty',async t=>{
 const payload={request_id:'fixture-collection-failure',http_status:200,data:{code:301,data:null,openany_cost:0}};
 const caller={async callTool(call){const result=call.name==='get_api'?fixtures.find(x=>x.contract.api===call.arguments.api).contract:payload;return {content:[{type:'text',text:JSON.stringify(result)}]};}};
 const server=await createServer({clientOptions:{caller,apiKey:'fixture-not-a-real-key'}}),agent=new Client({name:'business-failure-test',version:'1'},{capabilities:{}}),[a,b]=InMemoryTransport.createLinkedPair();
 t.after(async()=>{await agent.close();await server.close();});await Promise.all([server.server.connect(a),agent.connect(b)]);
 const first=fixtures[0];await agent.callTool({name:'get_tool_info',arguments:{tool_name:first.tool}});
 const result=await agent.callTool({name:first.tool,arguments:first.input});
 assert.equal(result.isError,true);assert.equal(result.structuredContent.error.code,'openany_vertical_collection_failed');
 assert.equal(result.structuredContent.error.request_id,'fixture-collection-failure');
 assert.equal(result.structuredContent.error.execution_state,'unknown');assert.equal(result.structuredContent.error.charge_state,'unknown');
 assert.deepEqual(result.structuredContent.error.payload,payload);
 assert.notEqual(result.structuredContent.openany_referral?.reason,'no_results');
});
