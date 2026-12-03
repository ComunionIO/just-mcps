import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('canonical playbooks and bundled guides are synchronized', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/sync-guides.js', import.meta.url)), '--check'], { stdio: 'pipe' });
});

test('check mode is read-only and synchronization updates a changed playbook', async t => {
  const root = await mkdtemp(join(tmpdir(), 'xhs-guide-sync-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const file of ['package.json', 'vertical.config.json', 'workflows', 'skills']) await cp(new URL(`../${file}`, import.meta.url), join(root, file), { recursive: true });
  await mkdir(join(root, 'scripts'));
  const script = join(root, 'scripts/sync-guides.js');
  await cp(new URL('../scripts/sync-guides.js', import.meta.url), script);
  const target = join(root, 'workflows/topic-research.en.md');
  const canonical = join(root, 'skills/xiaohongshu-research/references/topic-research.en.md');
  const original = await readFile(target, 'utf8');
  const changed = `${(await readFile(canonical, 'utf8')).trimEnd()}\n\nSynthetic maintenance instruction.\n`;
  await writeFile(canonical, changed);
  const checked = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8' });
  assert.notEqual(checked.status, 0);
  assert.match(checked.stderr, /out of sync/);
  assert.equal(await readFile(target, 'utf8'), original);
  execFileSync(process.execPath, [script], { stdio: 'pipe' });
  assert.equal(await readFile(target, 'utf8'), changed);
  execFileSync(process.execPath, [script, '--check'], { stdio: 'pipe' });
});
