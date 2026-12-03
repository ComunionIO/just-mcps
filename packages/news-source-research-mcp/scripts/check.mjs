import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createClient } from '@openanysi/openany-core';
import { loadDefinition } from '../src/config.js';
import { inspectPublicDocs } from './public-docs.mjs';
import { capturePackageState, assertPackageStateUnchanged, assertRegistrySdk } from './package-state.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const installationState = await capturePackageState(root);
for (const file of ['bin/server.js', 'src/config.js', 'src/server.js', 'src/fallback-client.js', 'src/fallback-routes.js', 'scripts/check.mjs', 'scripts/package-state.mjs', 'scripts/public-docs.mjs', 'scripts/smoke-package.mjs', 'test/integration.test.mjs']) {
  execFileSync(process.execPath, ['--check', `${root}/${file}`], { stdio: 'pipe' });
}
const definition = await loadDefinition();
const client = createClient({ apiKey: '', bindings: [...definition.bindings, ...Object.values(definition.fallbacks).map(x => x.binding)], caller: { async callTool() { throw new Error('Network must not be used.'); } } });
await client.close();
const manifest = JSON.parse(await readFile(`${root}/package.json`, 'utf8'));
assert.ok(Array.isArray(manifest.keywords) && manifest.keywords.length && manifest.keywords.every(x => typeof x === 'string' && x.trim()), 'Provide the researched npm keywords in package.json.');
assert.match(manifest.dependencies['@openanysi/openany-core'], /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/);
const sdk = await assertRegistrySdk(installationState, manifest.dependencies['@openanysi/openany-core'], import.meta.resolve('@openanysi/openany-core'));
const documentation = await inspectPublicDocs(root);
assert.equal(documentation.passed, true, JSON.stringify(documentation.errors));
await assertPackageStateUnchanged(installationState);
console.log(JSON.stringify({ passed: true, business_tools: definition.bindings.length, total_tools: definition.bindings.length + 3,
  workflows: definition.workflows.length, npm_keyword_count: manifest.keywords.length, registry_sdk: sdk.version,
  workspace: Boolean(installationState.workspaceRoot), readme_install: `npx -y ${manifest.name}`, documentation_warnings: documentation.warnings, network_calls: 0 }));
