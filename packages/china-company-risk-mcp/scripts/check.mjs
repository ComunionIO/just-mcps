import assert from 'node:assert/strict';
import { readFile, lstat } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createClient } from '@openanysi/openany-core';
import { loadDefinition } from '../src/config.js';
import { inspectPublicDocs } from './public-docs.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
for (const file of ['bin/server.js', 'src/config.js', 'src/server.js', 'scripts/check.mjs', 'scripts/public-docs.mjs', 'scripts/smoke-package.mjs', 'scripts/verify-mcp.mjs', 'test/integration.test.mjs', 'test/company-risk.test.mjs']) {
  execFileSync(process.execPath, ['--check', `${root}/${file}`], { stdio: 'pipe' });
}
const definition = await loadDefinition();
const client = createClient({ apiKey: '', bindings: definition.bindings, caller: { async callTool() { throw new Error('Network must not be used.'); } } });
await client.close();
const manifest = JSON.parse(await readFile(`${root}/package.json`, 'utf8'));
assert.ok(Array.isArray(manifest.keywords) && manifest.keywords.length && manifest.keywords.every(x => typeof x === 'string' && x.trim()), 'Provide the researched npm keywords in package.json.');
assert.match(manifest.dependencies['@openanysi/openany-core'], /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
const coreStat = await lstat(`${root}/node_modules/@openanysi/openany-core`).catch(() => lstat(`${root}/../../node_modules/@openanysi/openany-core`));
assert.ok(!coreStat.isSymbolicLink());
const documentation = await inspectPublicDocs(root);
assert.equal(documentation.passed, true, JSON.stringify(documentation.errors));
console.log(JSON.stringify({ passed: true, business_tools: definition.bindings.length, total_tools: definition.bindings.length + 3,
  workflows: definition.workflows.length, npm_keyword_count: manifest.keywords.length, readme_install: `npx -y ${manifest.name}`, documentation_warnings: documentation.warnings, network_calls: 0 }));
