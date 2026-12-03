import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, rm, unlink, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { loadDefinition } from '../src/config.js';

async function fixture(t) {
  const folder = await mkdtemp(join(tmpdir(), 'xhs-config-'));
  t.after(() => rm(folder, { recursive: true, force: true }));
  for (const file of ['package.json', 'vertical.config.json', 'workflows']) await cp(new URL(`../${file}`, import.meta.url), join(folder, file), { recursive: true });
  return pathToFileURL(`${folder}/`);
}

test('loads all assets outside the repository working directory', () => {
  const moduleUrl = new URL('../src/config.js', import.meta.url).href;
  const output = execFileSync(process.execPath, ['--input-type=module', '-e', `import {loadDefinition} from ${JSON.stringify(moduleUrl)}; const d=await loadDefinition(); console.log(JSON.stringify(d));`], { cwd: tmpdir(), encoding: 'utf8' });
  const value = JSON.parse(output);
  assert.equal(value.serverInfo.name, '@openanysi/xiaohongshu-research-mcp');
  assert.deepEqual(value.workflows.map(x => x.id), ['topic_research', 'comment_insights', 'content_creation']);
  assert.equal(value.bindings.length, 3);
  for (const language of ['zh', 'en']) {
    assert.ok(value.commonRules[language].length > 100);
    for (const guide of value.workflows) {
      assert.equal(guide.version, '0.5.0');
      assert.ok(guide.instructions[language].length > 100);
    }
  }
});

test('rejects a missing language asset before startup instead of falling back', async t => {
  const root = await fixture(t);
  await unlink(new URL('workflows/comment-insights.en.md', root));
  await assert.rejects(loadDefinition(root), /comment-insights.en.md/);
});

test('does not resolve arbitrary guide paths from the bundled manifest', async t => {
  const root = await fixture(t), file = new URL('vertical.config.json', root);
  const config = JSON.parse(await readFile(file, 'utf8'));
  config.workflows[0].files.zh = '../outside.md';
  await writeFile(file, JSON.stringify(config));
  await assert.rejects(loadDefinition(root), /Invalid bundled/);
});
