
const object = value => value && typeof value === 'object' && !Array.isArray(value);
const only = (value, names) => object(value) && Object.keys(value).every(k => names.includes(k));
const base = (value, names) => only(value, [...names, 'max_cost_usd', 'max_items']) && value.max_items !== 0;
const first = value => value === undefined || value === '' || value === 0 || value === 1;
const clean = value => Object.fromEntries(Object.entries(value).filter(([,v]) => v !== undefined));
const channel = value => {
 if(typeof value !== 'string')return null;let s=value.trim().replace(/^@/,'');
 if(/^https?:/i.test(s)){try{const u=new URL(s);if(!['t.me','telegram.me','www.t.me'].includes(u.hostname))return null;s=u.pathname.replace(/^\/s\//,'/').split('/').filter(Boolean)[0]??'';}catch{return null;}}
 return /^[A-Za-z0-9_]{1,64}$/.test(s)?s:null;
};
const post = value => {try{const u=new URL(value);if(u.protocol!=='https:'||!['t.me','telegram.me','www.t.me'].includes(u.hostname))return null;const parts=u.pathname.replace(/^\/s\//,'/').split('/').filter(Boolean);if(parts.length!==2||!channel(parts[0])||!/^\d+$/.test(parts[1]))return null;const id=Number(parts[1]);return Number.isSafeInteger(id)&&id>0?{channel:parts[0],post_id:id}:null;}catch{return null;}};
const show = a => {let linked;if(a.url){try{const u=new URL(a.url);if(u.protocol!=='https:'||u.hostname!=='open.spotify.com')return null;linked=u.pathname.match(/^\/(?:intl-[a-z]+\/)?show\/([A-Za-z0-9]{22})\/?$/)?.[1];if(!linked)return null;}catch{return null;}}const id=a.id??linked;return typeof id==='string'&&/^[A-Za-z0-9]{22}$/.test(id)&&(!linked||id===linked)?id:null;};
const share = value => {if(typeof value!=='string')return null;try{const id=(/^https?:/.test(value)?new URL(value).searchParams:new URLSearchParams(value)).get('photoId');return id&&/^[A-Za-z0-9_-]{6,64}$/.test(id)?id:null;}catch{return null;}};
const at = (value, path) => {for(const part of path.split('/').filter(Boolean)){const k=part.replaceAll('~1','/').replaceAll('~0','~');if(value==null||typeof value!=='object'||!Object.hasOwn(value,k))return undefined;value=value[k];}return value;};
const same = (a,b) => typeof a==='string'&&typeof b==='string'&&a.toLowerCase()===b.toLowerCase();
const exact = value => typeof value==='string'?value:typeof value==='number'&&Number.isSafeInteger(value)?String(value):null;
const invalid = () => {throw Error('Unsupported backup business response or mismatched object identity.');};

const inputs={
"airbnb_search":a => {
 const allowed=['q','adults','children','infants','pets','check_in_date','check_out_date','currency','bedrooms','beds','bathrooms','page','airbnb_domain'];
 if(!base(a,['request'])||!only(a.request,allowed)||!a.request.q||a.request.page!==undefined&&a.request.page!==1||a.request.airbnb_domain!==undefined&&!['airbnb.com','www.airbnb.com'].includes(a.request.airbnb_domain))return null;
 const r=a.request,mapping={adults:'adults',children:'children',infants:'infants',pets:'pets',check_in_date:'checkIn',check_out_date:'checkOut',currency:'currency',bedrooms:'minBedrooms',beds:'minBeds',bathrooms:'minBathrooms'},out={location:r.q};
 for(const [key,target]of Object.entries(mapping))if(r[key]!==undefined){if(r[key]===null)return null;out[target]=r[key];}return out;
}
};
const identities={

};

const present = x => x !== undefined && x !== null && x !== '';
function validate(payload, args, config) {
 if(!object(payload)||!object(payload.data))invalid();const body=payload.data;
 if(body.success===false||body.isError===true||config.codes&&!config.codes.includes(body.code))invalid();
 if(config.adapter.startsWith('kuai_')&&at(payload,'/data/data/result')!==undefined&&at(payload,'/data/data/result')!==1)invalid();
 const value=at(payload,config.rows),rows=Array.isArray(value)?value:object(value)?[value]:null;if(!rows)invalid();
 if(rows.length&&!rows.some(row=>object(row)&&config.fields.every(path=>present(at(row,'/'+path)))))invalid();
 if(config.identity&&!identities[config.identity](payload,args))invalid();
 return payload;
}
function sampled(payload,args,config){
 if(config.adapter==='airport_board'){
  const board=args.mode??'arrivals';validate(payload,args,{...config,rows:'/data/'+board});const copy=structuredClone(payload);for(const key of ['arrivals','departures','enroute','scheduled']){if(key!==board)delete copy.data[key];}if(Number.isSafeInteger(args.limit))copy.data[board]=copy.data[board].slice(0,args.limit);return copy;
 }
 validate(payload,args,config);const cap=Math.min(...[args.limit,args.max_items].filter(Number.isSafeInteger));
 if(!Number.isFinite(cap)||cap<1||!['pin_search','yelp_search'].includes(config.adapter))return payload;
 const copy=structuredClone(payload),path=config.rows.split('/').filter(Boolean);let parent=copy;for(const k of path.slice(0,-1))parent=parent[k];parent[path.at(-1)]=parent[path.at(-1)].slice(0,cap);return copy;
}
export function createRoutes(definitions={}) {
 return Object.fromEntries(Object.entries(definitions).map(([name,config])=>{
  if(!inputs[config.adapter]||config.identity&&!identities[config.identity])throw Error('Unknown vertical adapter');
  return [name,{...config,input:(args,budget)=>{const mapped=inputs[config.adapter](args);return mapped&&config.binding.inputSchema.properties.max_cost_usd?{...mapped,max_cost_usd:budget}:mapped;},output:(payload,args)=>sampled(payload,args,config)}];
 }));
}
