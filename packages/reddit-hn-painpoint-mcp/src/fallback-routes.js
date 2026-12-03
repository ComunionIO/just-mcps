const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const adapters = {
"reddit_search": { input:a=>a.cursor!==undefined || a.sort==='hot' || a.timeframe==='hour'?null:clean({query:a.query,filter:'posts',sort:a.sort==='comments'?'comment_count':a.sort??'relevance',timeframe:a.timeframe??'all'}),output:p=>{const ps=rows(body(p).posts).map(v=>clean({...v,postId:v.id,text:v.selftext,authorNickname:v.author,commentCount:v.num_comments,createdUtc:v.created_utc}));return wrap(p,{posts:ps},ps.length>0);} },
"reddit_comments": { input:a=>{if(a.cursor!==undefined)return null;const u=new URL(a.url);const m=/^\/(?:r\/[^/]+\/)?comments\/([a-z0-9]+)(?:\/[^/]+)?\/?$/i.exec(u.pathname);return !u.username&&!u.password&&!u.search&&!u.hash&&m?{postId:m[1]}:null;},output:(p,a)=>{const b=body(p), info=object(object(b.data).postInfoById), expected=/\/comments\/([a-z0-9]+)/i.exec(a?.url??'')?.[1]; if(expected&&info.id!==undefined&&String(info.id).replace(/^t3_/i,'').toLowerCase()!==expected.toLowerCase())throw Error('Mismatched Reddit post ID'); const forest=object(info.commentForest), cs=rows(forest.trees).map(t=>{const n=object(t.node);return clean({id:n.id,body:n.content?.markdown,author:n.authorInfo?.name,score:n.score,created_at_iso:n.createdAt,permalink:n.permalink,parent_id:t.parentId,depth:t.depth});});return {...p,data:{comments:cs}};} }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
