import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
if (process.argv.slice(2).some(x => x !== '--check')) throw new Error('Usage: node scripts/sync-guides.mjs [--check]');
const config = JSON.parse(await readFile(join(root, 'vertical.config.json'), 'utf8'));
const skill = 'reddit-hn-painpoint-research';
const routing = {
  en: `Use the optional ${skill} Skill if the host already exposes it. Do not reload it when active or automatically install it. These common rules and the selected guide are complete without a native Skill.`,
  zh: `宿主已提供 ${skill} Skill 时可按需使用；已经在用时不要重复加载，不自动安装。当前公共规则和所选指南完整，不依赖原生 Skill。`
};
let count = 0;
for (const id of ['common', ...config.workflows.map(x => x.id.replaceAll('_', '-'))]) {
  if (!/^[a-z][a-z0-9-]{0,63}$/.test(id)) throw new Error('Invalid guide name.');
  for (const language of ['en', 'zh']) {
    const name = `${id}.${language}.md`;
    const text = (await readFile(join(root, 'skills', skill, 'references', name), 'utf8')).trimEnd();
    if (!text.startsWith('# ') || !text.includes('\n')) throw new Error(`Invalid canonical guide: ${name}`);
    const split = text.indexOf('\n');
    const expected = id === 'common' ? `${text.slice(0, split)}\n\n${routing[language]}\n\n${text.slice(split).trimStart()}\n` : `${text}\n`;
    const target = join(root, 'workflows', name);
    const current = await readFile(target, 'utf8').catch(e => { if (e.code !== 'ENOENT') throw e; return ''; });
    if (current !== expected) {
      if (check) throw new Error(`Guide out of sync: ${name}. Run npm run sync:guides.`);
      await writeFile(target, expected);
    }
    count++;
  }
}
console.log(JSON.stringify({ passed: true, mode: check ? 'check' : 'sync', guide_files: count, companion_skill: skill }));
