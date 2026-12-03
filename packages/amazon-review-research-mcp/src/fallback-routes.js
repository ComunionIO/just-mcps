const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const adapters = {
"amazon": { input: a => {const u=new URL(a.url), host=u.hostname.replace(/^www\./,'');const m=/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/i.exec(u.pathname);return u.protocol==='https:' && !u.username && !u.password && !u.search && !u.hash && /^amazon\.(?:com|co\.uk|de|fr|it|es|ca|com\.au|co\.jp|in|com\.mx|com\.br|nl|sg|ae|sa|com\.tr|pl|se|com\.be|eg|co\.za|ie)$/.test(host) && m ? {asin:m[1].toUpperCase(),country:({'com':'US','co.uk':'GB','de':'DE','fr':'FR','it':'IT','es':'ES','ca':'CA','com.au':'AU','co.jp':'JP','in':'IN','com.mx':'MX','com.br':'BR','nl':'NL','sg':'SG','ae':'AE','sa':'SA','com.tr':'TR','pl':'PL','se':'SE','com.be':'BE','eg':'EG','co.za':'ZA','ie':'IE'})[host.slice(7)]}:null;}, output:(p,a)=>{const b=object(body(p).data),id=/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i.exec(a.url)?.[1].toUpperCase();if(b.asin!==id)throw Error('Mismatched ASIN');return wrap(p,b);} }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
