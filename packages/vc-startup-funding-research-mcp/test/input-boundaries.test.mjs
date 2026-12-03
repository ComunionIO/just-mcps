import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Client,InMemoryTransport} from '@modelcontextprotocol/client';
import {createServer} from '../src/server.js';
const fixtures=JSON.parse(await readFile(new URL('./fixtures/contracts.json',import.meta.url)));
const cases=[["get_company_funding", {}], ["search_funding_rounds", {"request": {"page_size": 1}}]];
for(const [tool,input]of cases)test(tool+': reject missing or empty lookup conditions before business dispatch '+JSON.stringify(input),async t=>{
 let runs=0;const caller={async callTool(call){if(call.name==='get_api')return {structuredContent:fixtures.find(f=>f.contract.api===call.arguments.api).contract,content:[]};runs++;throw Error('Unexpected business dispatch');}};
 const server=await createServer({clientOptions:{caller,apiKey:'synthetic-key'}}),agent=new Client({name:'domain-input-boundaries',version:'1'},{capabilities:{}}),[a,b]=InMemoryTransport.createLinkedPair();
 t.after(async()=>{await agent.close();await server.close();});await Promise.all([server.server.connect(a),agent.connect(b)]);
 await agent.callTool({name:'get_tool_info',arguments:{tool_name:tool}});
 const response=await agent.callTool({name:tool,arguments:input});assert.equal(response.isError,true);assert.equal(runs,0);
});
