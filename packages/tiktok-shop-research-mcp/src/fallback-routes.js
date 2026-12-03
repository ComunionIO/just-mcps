const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const adapters = {
"shop_search": { input:a=>clean({query:a.query,region:a.country??'US'}),output:(p,a)=>{const b=body(p);let ps=rows(b.products);if((a.country??'US')==='US' && a.limit!==undefined)ps=ps.slice(0,a.limit);return wrap(p,{items:ps.map(v=>clean({...v,productId:v.product_id,url:v.seo_url?.canonical_url}))},ps.length>0);} },
"shop_product": { input:a=>(a.region??'US').toUpperCase()==='US'?{url:a.url,region:'US'}:null,output:(p,a)=>{const b=body(p),product=object(b.product_info),id=/\/(\d+)(?:[/?#]|$)/.exec(a.url)?.[1];if(b.sale_region!==undefined&&String(b.sale_region).toUpperCase()!==(a.region??'US').toUpperCase())throw Error('Mismatched sale region');if(id&&product.product_id!==undefined&&String(product.product_id)!==id)throw Error('Mismatched product');return wrap(p,b);} },
"shop_reviews": { input:a=>(a.region??'US').toUpperCase()==='US'?clean({url:a.url,region:'US',page:a.page}):null,output:(p,a)=>{const b=body(p),rs=rows(b.product_reviews),id=/\/(\d+)(?:[/?#]|$)/.exec(a.url)?.[1];if(id&&rs.some(r=>r.product_id!==undefined&&String(r.product_id)!==id))throw Error('Mismatched product');return wrap(p,{reviews:rs.map(r=>clean({...r,reviewId:r.review_id,text:r.review_text,rating:r.review_rating,createdUtc:r.review_time}))},rs.length>0);} },
"profile": { input:a=>/^[A-Za-z0-9_.]{1,24}$/.test(a.handle)?{uniqueId:a.handle}:null,output:(p,a)=>{const b=object(object(body(p).data).userInfo);if(typeof b.user?.uniqueId!=='string'||b.user.uniqueId.toLowerCase()!==a.handle.toLowerCase())throw Error('Mismatched handle');return p;} },
"showcase": { input:(a,budget)=>a.cursor!==undefined||(a.region??'US').toUpperCase()!=='US'?null:{handle:a.handle,region:'US',max_cost_usd:budget},output:(p,a)=>{const b=body(p),out=object(object(b.output).data);if(typeof out.handle==='string'&&out.handle.toLowerCase()!==a.handle.toLowerCase())throw Error('Mismatched showcase handle');const cs=rows(out.products);return {...p,data:{products:cs}};} }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
