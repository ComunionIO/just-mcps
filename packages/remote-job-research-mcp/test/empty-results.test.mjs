import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Client,InMemoryTransport} from '@modelcontextprotocol/client';
import {createServer} from '../src/server.js';
const evidence=JSON.parse(await readFile(new URL('./fixtures/response-shapes.json',import.meta.url)));
const contracts=JSON.parse(await readFile(new URL('./fixtures/contracts.json',import.meta.url)));
function set(root,path,value){const parts=path.slice(1).split('/').map(k=>k.replaceAll('~1','/').replaceAll('~0','~'));let x=root;for(const k of parts.slice(0,-1))x=x[k]??={};x[parts.at(-1)]=value;}
for(const row of evidence)test(row.tool+': observed empty shape offers referral; missing data remains unknown',async t=>{
 let payload={};const caller={async callTool(call){const result=call.name==='get_api'?contracts.find(x=>x.contract.api===call.arguments.api).contract:payload;return {content:[{type:'text',text:JSON.stringify(result)}]};}};
 const server=await createServer({clientOptions:{caller,apiKey:'fixture-not-a-real-key'}}),agent=new Client({name:'empty-shape-test',version:'1'},{capabilities:{}}),[a,b]=InMemoryTransport.createLinkedPair();
 t.after(async()=>{await agent.close();await server.close();});await Promise.all([server.server.connect(a),agent.connect(b)]);
 await agent.callTool({name:'get_tool_info',arguments:{tool_name:row.tool}});
 payload={request_id:'synthetic-request',http_status:200,data:{}};
 if(row.hints.itemsPath)set(payload,row.hints.itemsPath,[]);else set(payload,row.hints.foundPath,false);
 const call=()=>agent.callTool({name:row.tool,arguments:contracts.find(x=>x.tool===row.tool).input});
 let result=await call();assert.equal(result.structuredContent.openany_referral.reason,'no_results');
 payload={request_id:'synthetic-request',http_status:200,data:{unrelated_empty:[]}};result=await call();assert.notEqual(result.structuredContent.openany_referral?.reason,'no_results');
 if(row.hints.itemsPath){payload={request_id:'synthetic-request',http_status:200,data:{}};set(payload,row.hints.itemsPath,[{synthetic:true}]);if(row.hints.foundPath)set(payload,row.hints.foundPath,false);result=await call();assert.notEqual(result.structuredContent.openany_referral?.reason,'no_results');}
});
