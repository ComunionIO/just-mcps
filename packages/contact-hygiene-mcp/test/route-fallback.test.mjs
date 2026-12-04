import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Client,InMemoryTransport} from '@modelcontextprotocol/client';
import {createServer} from '../src/server.js';
import {loadDefinition} from '../src/config.js';
const fixtures=JSON.parse(await readFile(new URL('./fallback-fixtures.json',import.meta.url),'utf8')).fixtures;
const definition=await loadDefinition();
const value=r=>r.structuredContent??JSON.parse(r.content[0].text);
const failure=(state='failed',charge='not_charged')=>({request_id:'fixture-primary',openany_cost:'0',error:{code:'openany_upstream_service_error',message:'Synthetic failure',execution_state:state,charge_state:charge,recovery:{replay_safety:'safe',primary_action:'inspect_alternatives'}}});
async function connect(t,f,mode='safe'){
 const calls=[];const contracts=new Map(fixtures.flatMap(x=>[[x.contract.api,x.contract],[x.primary_contract.api,x.primary_contract]]));
 const caller={async callTool(c){calls.push(structuredClone(c));let p;if(c.name==='get_api')p=contracts.get(c.arguments.api);else if(c.name==='run_api')p=c.arguments.api===f.contract.api?(mode==='backup_failure'?failure():mode==='wrong_email'?{...f.response,data:{output:{found:true,data:{email:'other@example.org',status:'FOUND'}}}}:mode==='malformed'?{http_status:200,request_id:'fixture-malformed',data:{success:false}}:f.response):mode==='empty'?{http_status:200,request_id:'fixture-empty',data:{output:{found:false,data:null}}}:mode==='success'?{http_status:200,request_id:'fixture-primary-ok',data:{fixture:true}}:({...failure(mode==='unknown'?'unknown':'failed',mode==='charged'?'charged':'not_charged'), ...(mode==='nested_cost'?{data:{openany_cost:1}}:{})});else throw Error('Unexpected request');return {content:[{type:'text',text:JSON.stringify(p)}],isError:Boolean(p?.error)};}};
 const h=await createServer({clientOptions:{caller,apiKey:'fixture-never-use'}});const agent=new Client({name:'fallback-verification',version:'1'},{capabilities:{}}),[a,b]=InMemoryTransport.createLinkedPair();t.after(async()=>{await agent.close();await h.close();});await Promise.all([h.server.connect(a),agent.connect(b)]);return {agent,calls,h};
}
for(const f of fixtures){
 test(`${f.tool}: default fallback uses inspected contracts, preserves source and maps inputs`,async t=>{
  const {agent,calls}=await connect(t,f);const tools=(await agent.listTools()).tools;
  assert.equal(tools.length,definition.bindings.length+3);assert.ok(!tools.some(x=>x.name.endsWith('_backup')));
  assert.equal(tools.find(x=>x.name===f.tool).inputSchema.properties.allow_fallback.default,true);
  const info=value(await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}}));
  assert.equal(info.fallback.enabled_by_default,true);assert.equal(info.fallback.backup.available,true);
  const r=await agent.callTool({name:f.tool,arguments:f.input});const output=value(r);assert.equal(r.isError,false,JSON.stringify(output));
  assert.equal(output.fallback.used,true);assert.equal(output.fallback.attempts.length,2);assert.deepEqual(output.source_payload,f.response);
  const runs=calls.filter(x=>x.name==='run_api');assert.deepEqual(runs.map(x=>x.arguments.api),[f.primary_contract.api,f.contract.api]);
  const mapped={...f.expected_backup_input};if(f.adapter==='email')mapped.max_cost_usd=info.fallback.default_max_total_cost_usd;
  assert.deepEqual(runs[1].arguments.input,mapped);assert.equal(runs[1].arguments.api_version,f.contract.api_version);
  assert.equal(Object.hasOwn(runs[0].arguments.input,'allow_fallback'),false);
  if(f.adapter==='shop_search')assert.equal(output.payload.data.output.data.items.length,1);
 });
}
test('explicit disable and successful primary execution both use only one physical request',async t=>{
 for(const [mode,args] of [['safe',{allow_fallback:false}],['success',{}],['empty',{}]]){const f=fixtures[0],{agent,calls}=await connect(t,f,mode);await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}});const r=await agent.callTool({name:f.tool,arguments:{...f.input,...args}});assert.equal(r.isError,mode==='safe');assert.equal(calls.filter(x=>x.name==='run_api').length,1);}
});
test('unknown and charged failures never make backup requests',async t=>{
 for(const mode of ['unknown','charged','nested_cost']){const f=fixtures[0],{agent,calls}=await connect(t,f,mode);await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}});assert.equal((await agent.callTool({name:f.tool,arguments:f.input})).isError,true);assert.equal(calls.filter(x=>x.name==='run_api').length,1);}
});
test('explicit zero or insufficient budget rejects before business dispatch',async t=>{
 const f=fixtures[0],{agent,calls}=await connect(t,f);await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}});
 assert.equal((await agent.callTool({name:f.tool,arguments:{...f.input,max_total_cost_usd:'0'}})).isError,true);
 assert.equal((await agent.callTool({name:f.tool,arguments:{...f.input,max_total_cost_usd:'0.000001'}})).isError,true);
 assert.equal(calls.filter(x=>x.name==='run_api').length,0);
});
test('backup failure or malformed business payload stops without a third attempt',async t=>{
 for(const mode of ['backup_failure','malformed','wrong_email']){const f=fixtures[0],{agent,calls}=await connect(t,f,mode);await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}});const r=await agent.callTool({name:f.tool,arguments:f.input});assert.equal(r.isError,true);assert.equal(value(r).error.details.fallback.attempts.length,2);assert.equal(calls.filter(x=>x.name==='run_api').length,2);}
});
test('session snapshots stay isolated and refresh waits for an entire fallback sequence',async t=>{
 const f=fixtures[0],{h}=await connect(t,f);const a=h.client.createSession(),b=h.client.createSession();await a.getToolInfo(f.tool);await assert.rejects(b.execute(f.tool,f.input),e=>e.code==='openany_core_contract_required');
 const result=await a.execute(f.tool,f.input);assert.equal(result.fallback.used,true);
});

for(const f of fixtures.filter(f=>f.incompatible_input)) test(`${f.tool}: incompatible filters or source cursors cannot switch routes`, async t=>{
 const {agent,calls}=await connect(t,f);await agent.callTool({name:'get_tool_info',arguments:{tool_name:f.tool}});
 const r=await agent.callTool({name:f.tool,arguments:f.incompatible_input});assert.equal(r.isError,true);assert.equal(value(r).error.details.fallback.stop_reason,'incompatible_input_scope');assert.equal(calls.filter(x=>x.name==='run_api').length,1);
});

test('caller cancellation prevents all business dispatch', async t=>{const f=fixtures[0],{h,calls}=await connect(t,f);const s=h.client.createSession();await s.getToolInfo(f.tool);const c=new AbortController();c.abort();await assert.rejects(s.execute(f.tool,f.input,{signal:c.signal}),e=>e.code==='openany_core_cancelled');assert.equal(calls.filter(x=>x.name==='run_api').length,0);});
