import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
if (process.argv.slice(2).some(arg => arg !== '--check')) throw new Error('Usage: node scripts/sync-guides.mjs [--check]');
const config = JSON.parse(await readFile(join(root, 'vertical.config.json'), 'utf8'));
const skill = join(root, 'skills/tiktok-shop-research');
const routing = {
  en: '## Optional companion Skill\n\nFor a multi-step task, use the installed `tiktok-shop-research` Skill if your host exposes it. If it is already active, do not load it again. This package bundles the Skill at `skills/tiktok-shop-research/SKILL.md`; host installation/discovery is separate. Do not automatically install it or stop because it is unavailable. These common rules and the selected guide contain the steps and output structure needed to continue.\n\n',
  zh: '## 可选配套 Skill\n\n多步骤任务可使用宿主中已安装且可用的 `tiktok-shop-research` Skill；已在使用时不要重复加载。包内位置为 `skills/tiktok-shop-research/SKILL.md`，宿主安装／发现是独立步骤。不要自动安装，也不要因不可用而停止：当前公共规则和所选指南已包含继续执行所需的步骤与交付结构。\n\n'
};
const files = [];
for (const name of ['common', ...config.workflows.map(x => x.id.replaceAll('_', '-'))]) {
  if (!/^[a-z][a-z0-9-]{0,63}$/.test(name)) throw new Error('Invalid guide name.');
  for (const language of ['en', 'zh']) {
    const source = join(skill, 'references', `${name}.${language}.md`);
    const target = join(root, 'workflows', `${name}.${language}.md`);
    const content = await readFile(source, 'utf8');
    if (!content.trim()) throw new Error(`Empty canonical playbook: ${source}`);
    const normalized = content.trimEnd();
    const headingEnd = normalized.indexOf('\n');
    if (name === 'common' && (headingEnd < 0 || !normalized.startsWith('# '))) throw new Error('Common rules require a title followed by content.');
    const expected = name === 'common'
      ? `${normalized.slice(0, headingEnd)}\n\n${routing[language]}${normalized.slice(headingEnd).trimStart()}\n`
      : `${normalized}\n`;
    let current;
    try { current = await readFile(target, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (current !== expected) {
      if (check) throw new Error(`Bundled guide differs from its companion Skill source: ${target}. Run npm run sync:guides.`);
      await writeFile(target, expected);
    }
    files.push(`${name}.${language}.md`);
  }
}
console.log(JSON.stringify({ passed: true, mode: check ? 'check' : 'sync', companion_skill: 'tiktok-shop-research', guide_files: files.length }));
