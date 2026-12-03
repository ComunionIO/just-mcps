const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const adapters = {
"bili_stats": { input:a=>({uid:a.uid}),output:(p,a)=>{const d=object(body(p).data);if(d.success===false||(d.code!==undefined&&d.code!==0&&d.code!==200))throw Error('Nested business failure');if(!['follower','following','mid','uid','black','whisper','fans'].some(k=>d[k]!==undefined))throw Error('Missing creator stats');if((d.mid!==undefined&&String(d.mid)!==String(a.uid))||(d.uid!==undefined&&String(d.uid)!==String(a.uid)))throw Error('Mismatched creator UID');return p;} },
"bili_videos": { input:a=>a.param===undefined?{user_id:a.uid}:null,output:(p,a)=>{const d=object(body(p).data);if(d.success===false||(d.code!==undefined&&d.code!==0&&d.code!==200))throw Error('Nested business failure');if((d.mid!==undefined&&String(d.mid)!==String(a.uid))||(d.uid!==undefined&&String(d.uid)!==String(a.uid)))throw Error('Mismatched creator UID');const vs=Array.isArray(d.list)?d.list:Array.isArray(d.vlist)?d.vlist:Array.isArray(d.item)?d.item:null;if(!vs)throw Error('Missing video list');if(vs.some(v=>{const oid=v?.owner?.mid??v?.mid??v?.uid;return oid!==undefined&&String(oid)!==String(a.uid);}))throw Error('Mismatched video owner');return p;} }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
