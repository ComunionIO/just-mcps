const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const only=(x,keys)=>object(x)&&Object.keys(x).every(k=>keys.includes(k));
const base=(x,keys)=>only(x,[...keys,'max_cost_usd'])&&x.max_items===undefined;
const clean=x=>Object.fromEntries(Object.entries(x).filter(([,v])=>v!==undefined));
const validURL=(value,host,path)=>{try{const u=new URL(value);return u.protocol==='https:'&&host.includes(u.hostname)&&!u.username&&!u.password&&path.test(u.pathname);}catch{return false;}};
const handle=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9._-]{0,252}$/.test(x);
const inputs={
 threads_search:a=>base(a,['query','start_date','end_date','trim'])&&a.trim!==true?clean({query:a.query,startDate:a.start_date,endDate:a.end_date}):null,
 threads_post:a=>base(a,['url','trim'])&&a.trim!==true&&validURL(a.url,['www.threads.com','www.threads.net','threads.com','threads.net'],/^\/@[^/]+\/post\/[^/]+\/?$/)?{url:a.url}:null,
 threads_profile:a=>base(a,['handle'])&&handle(a.handle)?{username:a.handle}:null,
 bluesky_get_profile:a=>base(a,['handle'])&&handle(a.handle)?{handle:a.handle}:null,
 bluesky_list_user_posts:a=>base(a,['handle'])&&handle(a.handle)?{handle:a.handle}:null,
 bluesky_get_post:a=>base(a,['url'])&&validURL(a.url,['bsky.app'],/^\/profile\/[^/]+\/post\/[^/]+\/?$/)?{url:a.url}:null,
 github_get_repository:a=>base(a,['url'])&&validURL(a.url,['github.com','www.github.com'],/^\/[^/]+\/[^/]+\/?$/)?{url:a.url}:null,
 github_list_trending_repositories:a=>base(a,['language','since'])?clean({language:a.language,since:a.since}):null,
 github_list_user_repositories:a=>base(a,['handle','cursor','direction','sort','type'])&&a.cursor===undefined&&handle(a.handle)?clean({handle:a.handle,direction:a.direction,sort:a.sort,type:a.type}):null,
 shopping:a=>base(a,['query','gl','hl','num','page'])&&(a.page===undefined||a.page===1)?{body:clean({q:a.query,gl:a.gl,hl:a.hl,num:a.num??40,start:0})}:null
};
const at=(x,path)=>{for(const k of path.split('/').filter(Boolean)){if(x==null||typeof x!=='object'||!Object.hasOwn(x,k))return undefined;x=x[k];}return x;};
const present=x=>x!==undefined&&x!==null&&x!=='';
const same=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.toLowerCase()===b.toLowerCase();
function identity(p,a,c){
 const rows=at(p,c.rows),first=Array.isArray(rows)?rows[0]:rows;
 if(!first)return true;
 switch(c.identity){
 case 'threads_post':return first.id===a.url.split('/post/')[1].split('?')[0].replace(/\/$/,'')||first.code===a.url.split('/post/')[1].split('?')[0].replace(/\/$/,'');
 case 'threads_profile':return same(first.username??first.handle,a.handle);
 case 'bluesky_profile':return same(first.handle,a.handle);
 case 'bluesky_post':return (first.uri?.endsWith('/'+new URL(a.url).pathname.split('/').at(-1))||first.id===new URL(a.url).pathname.split('/').at(-1))&&same(first.author?.handle,new URL(a.url).pathname.split('/')[2]);
 case 'github_repo':return same(first.fullName??first.full_name,new URL(a.url).pathname.replace(/^\/|\/$/g,''));
 case 'github_owner':return rows.every(r=>same(typeof r.owner==='object'?r.owner.login:r.owner,a.handle));
 default:return true;
 }
}
function validate(p,a,c){
 if(!object(p)||!object(p.data)||p.data.success===false||p.data.isError===true)throw Error('Unsupported backup response');
 const node=at(p,c.rows),rows=Array.isArray(node)?node:object(node)?[node]:null;
 if(!rows||rows.length&&!rows.some(r=>object(r)&&c.fields.every(k=>present(at(r,'/'+k))))||!identity(p,a,c))throw Error('Missing backup business fields or mismatched identity');
 return p;
}
export function createRoutes(config={}){return Object.fromEntries(Object.entries(config).map(([name,c])=>{
 if(!inputs[c.adapter])throw Error('Unknown adapter');
 return[name,{...c,input:(a,budget)=>{const mapped=inputs[c.adapter](a);return mapped&&Object.hasOwn(c.binding.inputSchema.properties,'max_cost_usd')?{...mapped,max_cost_usd:budget}:mapped;},output:(p,a)=>validate(p,a,c)}];
}));}
