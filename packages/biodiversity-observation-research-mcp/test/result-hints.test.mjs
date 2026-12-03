import{test}from'node:test';import assert from'node:assert/strict';import{readFile}from'node:fs/promises';
import{createClient}from'@openanysi/openany-core';import{createMcpServer}from'@openanysi/openany-core/mcp';
import{Client,InMemoryTransport}from'@modelcontextprotocol/client';
import{loadDefinition}from'../src/config.js';
const d=await loadDefinition(),fixtures=JSON.parse(await readFile(new URL('./fixtures/contracts.json',import.meta.url)));
const put=(path,value)=>{let root={},node=root;const parts=path.slice(1).split('/');for(const k of parts.slice(0,-1))node=node[k]={};node[parts.at(-1)]=value;return root;};
for(const binding of d.bindings.filter(b=>b.resultHints?.itemsPath))for(const empty of[true,false])test(binding.name+': '+(empty?'known empty array offers broader discovery':'missing result path remains unknown'),async t=>{
 const f=fixtures.find(x=>x.tool===binding.name),payload=empty?{http_status:200,request_id:'synthetic-empty',...put(binding.resultHints.itemsPath,[])}:{http_status:200,request_id:'synthetic-unknown',data:{unrelated:[]}};let runs=0;
 const caller={async callTool(call){if(call.name==='get_api')return{content:[],structuredContent:f.contract};assert.equal(call.name,'run_api');runs++;return{content:[],structuredContent:payload};}};
 const sdk=createClient({bindings:[binding],caller,apiKey:'synthetic-no-real-key'}),server=createMcpServer(sdk,{name:'empty-result-test',version:'1'}),agent=new Client({name:'empty-result-test',version:'1'},{capabilities:{}}),[a,b]=InMemoryTransport.createLinkedPair();
 t.after(async()=>{await agent.close();await server.close();await sdk.close();});await Promise.all([server.connect(a),agent.connect(b)]);
 await agent.callTool({name:'get_tool_info',arguments:{tool_name:binding.name}});const r=await agent.callTool({name:binding.name,arguments:f.input});const v=r.structuredContent??JSON.parse(r.content[0].text);
 assert.equal(r.isError,false,JSON.stringify(v));assert.deepEqual(v.payload,payload);assert.equal(runs,1);assert.equal(v.openany_referral?.reason,empty?'no_results':undefined);
});
