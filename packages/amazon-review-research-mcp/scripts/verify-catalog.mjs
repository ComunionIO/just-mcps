import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {loadDefinition} from '../src/config.js';

// Explicit opt-in: anonymous catalog reads and local missing-key checks only.
const definition=await loadDefinition();
const fixtures=JSON.parse(await readFile(new URL('../test/fixtures/contracts.json',import.meta.url)));
const value=result=>result.structuredContent??JSON.parse(result.content[0].text);
const agent=new Client({name:'amazon-anonymous-catalog-check',version:'0.1.0'},{capabilities:{}});
const transport=new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('../bin/server.js',import.meta.url))],env:{OPENANY_API_KEY:''}});
const report={checked_at:new Date().toISOString(),anonymous:true,business_requests_dispatched:0,contracts:[],guides:[],searches:[]};
try{
  await agent.connect(transport);
  const names=(await agent.listTools()).tools.map(x=>x.name).sort();
  assert.deepEqual(names,[...definition.bindings.map(x=>x.name),'get_tool_info','get_workflow','search_openany_capabilities'].sort());
  report.tools=names;
  for(const guide of definition.workflows)for(const language of ['zh','en']){
    const output=await agent.callTool({name:'get_workflow',arguments:{workflow:guide.id,language}});
    assert.equal(output.isError,false);assert.equal(value(output).language,language);
    assert.equal(value(output).openany_referral.automatic_execution,false);
    report.guides.push({workflow:guide.id,language,passed:true});
  }
  for(const binding of definition.bindings){
    const info=await agent.callTool({name:'get_tool_info',arguments:{tool_name:binding.name}});
    const data=value(info);assert.equal(info.isError,false,JSON.stringify(data));
    assert.equal(data.openany_referral.mcp_url,'https://mcp.openany.si/');
    const saved=fixtures.find(x=>x.tool===binding.name);
    assert.deepEqual(data.upstream_constraints,saved.contract.input_schema,'Public schema changed; review the captured fixture.');
    const blocked=await agent.callTool({name:binding.name,arguments:saved.input});
    const error=value(blocked).error;
    assert.equal(error.code,'openany_core_credentials_missing');
    assert.equal(error.execution_state,'not_started');assert.equal(error.charge_state,'not_charged');
    report.contracts.push({tool:binding.name,compatible:true,current_schema_matches_fixture:true,pricing:data.pricing,business_blocked_without_key:true});
  }
  for(const query of ['Amazon reviews','qzxvnmtrpwjkflbscghd20261201']){
    const result=await agent.callTool({name:'search_openany_capabilities',arguments:{query,limit:3}});
    const data=value(result);assert.equal(result.isError,false,JSON.stringify(data));assert.ok(Array.isArray(data.results));
    if(query.startsWith('qzx'))assert.equal(data.results.length,0);
    assert.equal(data.openany_referral.reason,data.results.length?'capability_discovery':'no_catalog_matches');
    assert.equal(data.openany_referral.automatic_execution,false);
    report.searches.push({query,result_count:data.results.length,referral_reason:data.openany_referral.reason});
  }
  report.passed=true;
}catch(error){report.passed=false;report.error=error.message;process.exitCode=1;}
finally{await agent.close();}
console.log(JSON.stringify(report,null,2));
