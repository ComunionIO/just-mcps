import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(await readFile(join(root,'package.json'),'utf8'));
const config=JSON.parse(await readFile(join(root,'vertical.config.json'),'utf8'));
const slug=manifest.name.split('/')[1].replace(/-mcp$/,'');
const target=join(root,'skills',slug,'references');
const files=[...Object.values(config.commonRules),...config.workflows.flatMap(w=>Object.values(w.files))];
const check=process.argv.includes('--check');
if(!check)await mkdir(target,{recursive:true});
for(const path of files){
 const source=resolve(root,path);assert.ok(source.startsWith(join(root,'workflows')+'/'));
 const name=path.split('/').at(-1),content=await readFile(source,'utf8');
 if(check)assert.equal(await readFile(join(target,name),'utf8'),content,'Companion guide differs from workflow: '+name);
 else await writeFile(join(target,name),content);
}
assert.ok((await readFile(join(root,'skills',slug,'SKILL.md'),'utf8')).includes('get_workflow'));
console.log(JSON.stringify({passed:true,skill:slug,guide_files:files.length,check_only:check}));
