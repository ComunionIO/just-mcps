const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const adapters = {
"company": { input:a=>a.domain.length<=1024&&/^(?!www\.)(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/i.test(a.domain)?{domain:a.domain}:null,output:(p,a)=>{const b=body(p);if(typeof b.domain!=='string'||b.domain.toLowerCase()!==a.domain.toLowerCase())throw Error('Mismatched company domain');return {...p,data:{data:b}};} },
"identity": { input:withoutBudget,output:(p,a)=>{const b=body(p),d=object(b.data);if(typeof d.domain==='string'&&a?.domain&&d.domain.toLowerCase()!==a.domain.toLowerCase())throw Error('Mismatched email domain');return p;} }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
