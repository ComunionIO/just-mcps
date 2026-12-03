import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {Client} from '@modelcontextprotocol/client';
import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';

const cli=fileURLToPath(new URL('../bin/server.js',import.meta.url));

test('stdin EOF exits naturally without a client termination fallback', {timeout:10_000},async t=>{
  const child=spawn(process.execPath,[cli],{cwd:tmpdir(),env:{PATH:process.env.PATH,OPENANY_API_KEY:''},stdio:['pipe','pipe','pipe']});
  t.after(()=>{if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');});
  let stdout='',stderr='';
  child.stdout.on('data',chunk=>{stdout+=chunk;});child.stderr.on('data',chunk=>{stderr+=chunk;});
  const exited=new Promise((resolve,reject)=>{child.once('error',reject);child.once('exit',(code,signal)=>resolve({code,signal}));});
  child.stdin.end();
  assert.deepEqual(await exited,{code:0,signal:null},stderr);
  assert.equal(stdout,'','No diagnostic output belongs on protocol stdout.');
});

test('an initialized CLI exits on SIGTERM before the client closes it', {timeout:10_000},async t=>{
  const client=new Client({name:'amazon-lifecycle-test',version:'1'},{capabilities:{}});
  const transport=new StdioClientTransport({command:process.execPath,args:[cli],cwd:tmpdir(),env:{OPENANY_API_KEY:''}});
  t.after(()=>client.close());
  await client.connect(transport);
  assert.equal((await client.listTools()).tools.length,6);
  let timer;
  try{
    const oldClose=transport.onclose;
    const closed=new Promise((resolve,reject)=>{
      transport.onclose=()=>{oldClose?.();resolve();};
      timer=setTimeout(()=>reject(new Error('CLI did not exit after SIGTERM.')),5_000);
    });
    assert.ok(transport.pid);
    process.kill(transport.pid,'SIGTERM');
    await closed;
    assert.equal(transport.pid,null);
  }finally{clearTimeout(timer);}
});
