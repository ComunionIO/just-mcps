import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {loadDefinition} from '../src/config.js';
const definition=await loadDefinition(),agent=new Client({name:'anonymous-fallback-check',version:'1'},{capabilities:{}});
const value=r=>r.structuredContent??JSON.parse(r.content[0].text);
const report={checked_at:new Date().toISOString(),authentication:'explicitly anonymous',business_dispatches:0,checks:[]};
try{
 await agent.connect(new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL('../bin/server.js',import.meta.url))],env:{OPENANY_API_KEY:''},cwd:tmpdir(),stderr:'inherit'}),{timeout:10000});
 const {tools}=await agent.listTools();assert.equal(tools.length,definition.bindings.length+3);assert.ok(!tools.some(t=>t.name.endsWith('_backup')));report.tool_count=tools.length;
 const guide=await agent.callTool({name:'get_workflow',arguments:{workflow:definition.workflows[0].id,language:'en'}});assert.equal(guide.isError,false);assert.equal(value(guide).openany_referral.mcp_url,'https://mcp.openany.si/');
 for(const tool of tools.filter(t=>t.inputSchema.properties?.allow_fallback)){
  const info=await agent.callTool({name:'get_tool_info',arguments:{tool_name:tool.name}});assert.equal(info.isError,false,JSON.stringify(value(info)));const f=value(info).fallback;
  assert.equal(f.enabled_by_default,true);assert.equal(f.backup.available,true,JSON.stringify(f));assert.match(f.primary.max_cost_micro_usd,/^\d+$/);assert.match(f.backup.max_cost_micro_usd,/^\d+$/);
  report.checks.push({tool:tool.name,passed:true,fallback:f});
 }
 report.passed=true;
}catch(e){report.passed=false;report.error=e.message;process.exitCode=1;}finally{await agent.close();}
console.log(JSON.stringify(report,null,2));
