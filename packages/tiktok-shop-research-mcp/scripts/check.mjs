import assert from 'node:assert/strict';
import { readFile, lstat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createClient } from '@openanysi/openany-core';
import { loadDefinition } from '../src/config.js';
import { inspectPublicDocs } from './public-docs.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
for (const file of ['bin/server.js', 'src/config.js', 'src/server.js', 'scripts/check.mjs', 'scripts/smoke-package.mjs', 'scripts/verify-mcp.mjs', 'scripts/sync-guides.mjs', 'test/integration.test.mjs', 'test/domain.test.mjs']) {
  execFileSync(process.execPath, ['--check', `${root}/${file}`], { stdio: 'pipe' });
}
execFileSync(process.execPath, [`${root}/scripts/sync-guides.mjs`, '--check'], { cwd: root, stdio: 'pipe' });
const definition = await loadDefinition();
const client = createClient({ apiKey: '', bindings: definition.bindings, caller: { async callTool() { throw new Error('Network must not be used.'); } } });
await client.close();
const manifest = JSON.parse(await readFile(`${root}/package.json`, 'utf8'));
assert.match(manifest.dependencies['@openanysi/openany-core'], /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
const coreStat = await lstat(`${root}/node_modules/@openanysi/openany-core`).catch(() => lstat(`${root}/../../node_modules/@openanysi/openany-core`));
assert.ok(!coreStat.isSymbolicLink());
const readme = await readFile(`${root}/README.md`, 'utf8');
const documentation = await inspectPublicDocs(root);
assert.equal(documentation.passed, true, JSON.stringify(documentation.errors));
const quick = readme.split(/^## Quick Start\s*$/m)[1]?.split(/^## /m)[0];
assert.ok(quick, 'README requires Quick Start.');
const examples = [...quick.matchAll(/```json\s*\n([\s\S]*?)\n```/g)].map(match => JSON.parse(match[1]));
const entry = examples.flatMap(x => Object.values(x.mcpServers ?? {})).find(x => x.command === 'npx');
assert.deepEqual(entry?.args, ['-y', manifest.name]);
assert.equal(entry.env?.OPENANY_API_KEY, 'YOUR_OPENANY_API_KEY');
console.log(JSON.stringify({ passed: true, business_tools: definition.bindings.length, total_tools: definition.bindings.length + 3,
  workflows: definition.workflows.length, companion_skill: 'tiktok-shop-research', readme_install: `npx -y ${manifest.name}`, network_calls: 0 }));

