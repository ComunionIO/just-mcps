import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createClient} from '@openanysi/openany-core';
import {loadDefinition} from '../src/config.js';

const {bindings}=await loadDefinition();
const fixtures=JSON.parse(await readFile(new URL('./fixtures/contracts.json',import.meta.url)));
const fixture=tool=>fixtures.find(x=>x.tool===tool);
function harness(t){
  const runs=[];
  let failure;
  const caller={async callTool({name,arguments:args}){
    if(name==='get_api')return {structuredContent:fixtures.find(x=>x.contract.api===args.api).contract};
    assert.equal(name,'run_api');runs.push(structuredClone(args));
    if(failure)return {isError:true,structuredContent:{error:failure}};
    return {structuredContent:{http_status:200,data:{synthetic_fixture:true},request_id:'synthetic-boundary'}};
  }};
  const client=createClient({apiKey:'synthetic-test-key',bindings,caller});
  t.after(()=>client.close());
  return {session:client.createSession(),runs,setFailure:value=>{failure=value;}};
}
async function rejectBeforeDispatch(h,tool,input){
  const before=h.runs.length;
  await assert.rejects(h.session.execute(tool,input),error=>error.code==='openany_core_invalid_input');
  assert.equal(h.runs.length,before,'Invalid input must not dispatch a business request.');
}

test('product URLs reject host spoofing, search pages and short links',async t=>{
  const h=harness(t);await h.session.getToolInfo('get_product');
  for(const url of ['https://www.amazon.com/dp/B00NTCH52W','https://amazon.co.uk/gp/product/B00NTCH52W?ref=sample','https://www.amazon.co.jp/product-reviews/B00NTCH52W','https://www.amazon.com/Product-Title/dp/B00NTCH52W/ref=sample']){
    await h.session.execute('get_product',{url});
    assert.deepEqual(h.runs.at(-1).input,{url});
  }
  for(const url of ['https://www.amazon.com.evil.example/dp/B00NTCH52W','https://amazon.com@evil.example/dp/B00NTCH52W','https://evil.example/amazon.com/dp/B00NTCH52W','https://www.amazon.com/s?k=reviews','https://amzn.to/example','http://www.amazon.com/dp/B00NTCH52W','B00NTCH52W','https://www.amazon.com/dp/too-short','https://www.amazon.com:443/dp/B00NTCH52W'])await rejectBeforeDispatch(h,'get_product',{url});
});

test('ordinary review URLs match the explicit storefront; ASINs use a domain instead of a country code',async t=>{
  const h=harness(t);await h.session.getToolInfo('get_reviews');
  const domains=bindings.find(x=>x.name==='get_reviews').inputSchema.properties.region.enum;
  for(const region of domains){
    const input={product:'https://www.'+region+'/dp/B07PXGQC1Q',region,limit:3};
    await h.session.execute('get_reviews',input);
    assert.deepEqual(h.runs.at(-1).input,input);
    await rejectBeforeDispatch(h,'get_reviews',{...input,region:region==='amazon.com'?'amazon.co.uk':'amazon.com'});
  }
  await h.session.execute('get_reviews',{product:'B07PXGQC1Q',region:'amazon.co.uk'});
  assert.deepEqual(h.runs.at(-1).input,{product:'B07PXGQC1Q',region:'amazon.co.uk'},'Omitted filters and routing values stay absent.');
  for(const input of [{product:'B07PXGQC1Q'},{product:'B07PXGQC1Q',region:'GB'},{product:'https://www.amazon.com.evil.example/dp/B07PXGQC1Q',region:'amazon.com'}])await rejectBeforeDispatch(h,'get_reviews',input);
});

test('review filters map once; unsupported pagination and invalid filter values never dispatch',async t=>{
  const h=harness(t);await h.session.getToolInfo('get_reviews');
  await h.session.execute('get_reviews',fixture('get_reviews').input);
  assert.equal(h.runs.length,1);
  assert.deepEqual(h.runs[0].input,{product:'B07PXGQC1Q',region:'amazon.com',sort:'recent',ratings:['1','2'],limit:3,keyword:'battery',startDate:'2026-01-01',endDate:'2026-11-30',verifiedOnly:true,max_cost_usd:'0.002'});
  const base={product:'B07PXGQC1Q',region:'amazon.com'};
  for(const extra of [{limit:0},{limit:51},{limit:1.5},{ratings:[1]},{ratings:['0']},{ratings:['6']},{ratings:[]},{ratings:['1','1']},{sort:'negative'},{start_date:'2026-13-01'},{end_date:'2026-01-32'},{verified_only:'true'},{max_cost_usd:'-1'},{page:2},{cursor:'next'},{offset:10},{api_version:'hidden'},{revision:4},{api_key:'forbidden'},{source:['unexpected']}])await rejectBeforeDispatch(h,'get_reviews',{...base,...extra});
});

test('top reviews require an ASIN and country and reject ordinary-review controls',async t=>{
  const h=harness(t);await h.session.getToolInfo('get_top_reviews');
  await h.session.execute('get_top_reviews',{asin:'B07PXGQC1Q',country:'GB'});
  assert.deepEqual(h.runs[0].input,{asin:'B07PXGQC1Q',country:'GB'});
  for(const input of [{asin:'B07PXGQC1Q'},{asin:'B07PXGQC1Q',country:'UK'},{asin:'B07PXGQC1Q',country:'amazon.co.uk'},{asin:'https://www.amazon.com/dp/B07PXGQC1Q',country:'US'},{asin:'B07PXGQC1Q',country:'US',limit:3},{asin:'B07PXGQC1Q',country:'US',ratings:['1']},{asin:'B07PXGQC1Q',country:'US',start_date:'2026-01-01'},{asin:'B07PXGQC1Q',country:'US',max_cost_usd:'1'}])await rejectBeforeDispatch(h,'get_top_reviews',input);
});

test('a changed contract invalidates inspection without replay or switching tools',async t=>{
  const h=harness(t);await h.session.getToolInfo('get_reviews');
  h.setFailure({code:'openany_mcp_api_changed',message:'Synthetic contract change.',execution_state:'not_started',charge_state:'not_charged'});
  await assert.rejects(h.session.execute('get_reviews',fixture('get_reviews').input),error=>error.code==='openany_mcp_api_changed');
  assert.equal(h.runs.length,1);
  await assert.rejects(h.session.execute('get_reviews',fixture('get_reviews').input),error=>error.code==='openany_core_contract_required');
  assert.equal(h.runs.length,1);
  assert.equal(h.runs[0].api,fixture('get_reviews').contract.api);
});
