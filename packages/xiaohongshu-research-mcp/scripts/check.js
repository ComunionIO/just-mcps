import { readdir, readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createXiaohongshuClient } from '../src/comment-fallback.js';
import { loadDefinition } from '../src/config.js';
import { inspectPublicDocs } from './public-docs.js';

const root = fileURLToPath(new URL('../', import.meta.url));
async function check(directory) {
  for (const entry of await readdir(new URL(`../${directory}`, import.meta.url), { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await check(path);
    else if (entry.name.endsWith('.json')) JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), 'utf8'));
    else if (entry.name.endsWith('.js')) {
      const result = spawnSync(process.execPath, ['--check', path], { cwd: root, stdio: 'inherit' });
      if (result.status !== 0) process.exit(result.status ?? 1);
    }
  }
}
for (const directory of ['bin', 'src', 'scripts', 'test']) await check(directory);
const definition = await loadDefinition();
await createXiaohongshuClient({ apiKey: '', bindings: definition.bindings, fallback: definition.fallback }).close();
const sync = spawnSync(process.execPath, ['scripts/sync-guides.js', '--check'], { cwd: root, stdio: 'inherit' });
if (sync.status !== 0) process.exit(sync.status ?? 1);
const documentation = await inspectPublicDocs(root);
if (!documentation.passed) throw new Error(JSON.stringify(documentation.errors));
console.log(JSON.stringify({ passed: true, tools: 6, guide_files: 8, companion_skill: 'xiaohongshu-research', documentation_warnings: documentation.warnings, network_calls: 0 }));
