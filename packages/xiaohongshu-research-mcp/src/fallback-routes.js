const clean = x => Object.fromEntries(Object.entries(x).filter(([,v]) => v !== undefined));
const object = x => { if (!x || typeof x !== 'object' || Array.isArray(x)) throw Error('Expected object'); return x; };
const body = p => { const b=object(p.data); if (b.success === false || (b.code !== undefined && b.code !== 0 && b.code !== 200)) throw Error('Source business failure'); return b; };
const wrap = (p, data, found) => ({ ...p, data: { output: clean({ data, found }) } });
const rows = x => { if (!Array.isArray(x) || x.some(v=>!v || typeof v !== 'object' || Array.isArray(v))) throw Error('Expected records'); return x; };
const withoutBudget = ({ max_cost_usd, ...x }) => x;
const note = n => clean({noteId:n.id,title:n.title,description:n.desc,authorNickname:n.user?.nickname,authorUserId:n.user?.userid,likeCount:n.liked_count,collectCount:n.collected_count,commentCount:n.comments_count,shareCount:n.shared_count,image:n.images_list?.[0]?.url});
const adapters = {
"xhs_search": { input: a => ({keyword:a.query}), output: p => { const ns=rows(object(body(p).data).notes).map(note); return wrap(p,{notes:ns},ns.length>0); } },
"xhs_note": { input: a => /^[a-fA-F0-9]{24}$/.test(a.note_id) ? {noteId:a.note_id}:null, output: (p,a) => { const ns=rows(body(p).data).flatMap(group=>rows(group.note_list)); if(ns.some(n=>n.id!==a.note_id))throw Error('Mismatched note');return wrap(p,ns.length?note(ns[0]):null,ns.length>0); } }
};
export const createRoutes = config => Object.fromEntries(Object.entries(config ?? {}).map(([name,r]) => {
  if(!adapters[r.adapter])throw Error("Unknown vertical fallback adapter");
  return [name,{...r,...adapters[r.adapter]}];
}));
