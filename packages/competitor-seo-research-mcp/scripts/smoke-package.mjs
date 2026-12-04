import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';
import { capturePackageState, assertPackageStateUnchanged } from './package-state.mjs';
import { exampleIdentities, lintPublicReadme } from './public-docs.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifestBytes = await readFile(join(root, 'package.json'));
const installationState = await capturePackageState(root);
const manifest = JSON.parse(manifestBytes), definition = await loadDefinition();
assert.ok(Array.isArray(manifest.keywords) && manifest.keywords.length && manifest.keywords.every(x => typeof x === 'string' && x.trim()), 'Provide researched npm keywords before packaging.');
const packedManifest = archive => {
  const bytes = gunzipSync(archive, { maxOutputLength: 128 * 1024 * 1024 });
  for (let offset = 0; offset + 512 <= bytes.length;) {
    const header = bytes.subarray(offset, offset + 512);
    const name = header.subarray(0, 100).toString().replace(/\0.*$/s, '');
    if (!name) break;
    const prefix = header.subarray(345, 500).toString().replace(/\0.*$/s, '');
    const path = prefix ? `${prefix}/${name}` : name;
    const size = Number.parseInt(header.subarray(124, 136).toString().replace(/\0.*$/s, '').trim() || '0', 8);
    if (!Number.isSafeInteger(size) || size < 0 || offset + 512 + size > bytes.length) throw new Error('Invalid tarball structure.');
    if (path === 'package/package.json') return JSON.parse(bytes.subarray(offset + 512, offset + 512 + size).toString('utf8'));
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  throw new Error('Missing package.json in tarball.');
};
const temporary = await mkdtemp(join(tmpdir(), 'vertical-package-'));
const cacheArgs = process.env.npm_config_cache ? ['--cache', process.env.npm_config_cache] : [];
if (!process.env.npm_execpath) throw new Error('Run through npm run smoke:package.');
const npmCli = process.env.npm_execpath;
let agent;
try {
  const packed = JSON.parse(execFileSync(process.execPath, [npmCli, 'pack', '--ignore-scripts', '--json', '--pack-destination', temporary, ...cacheArgs],
    { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }))[0];
  const files = new Set(packed.files.map(x => x.path));
  const archived = packedManifest(await readFile(join(temporary, packed.filename)));
  assert.deepEqual(archived.keywords, manifest.keywords, 'Tarball keywords differ from package.json.');
  const guideFiles = ['common', ...definition.workflows.map(x => x.id.replaceAll('_', '-'))].flatMap(id => ['zh', 'en'].map(language => `workflows/${id}.${language}.md`));
  for (const file of ['bin/server.js', 'src/config.js', 'src/server.js', 'vertical.config.json', 'README.md', 'CONTRIBUTING.md', 'LICENSE', ...guideFiles]) assert.ok(files.has(file), `Missing packed asset: ${file}`);
  const fixtures = JSON.parse(await readFile(join(root, 'test/fixtures/contracts.json'), 'utf8'));
  const documentation = lintPublicReadme({readmeZh:await readFile(join(root,'docs/README.zh-CN.md'),'utf8'),readme:await readFile(join(root,'README.md'),'utf8'),manifest,bindings:definition.bindings,
    workflows:definition.workflows,qaValues:exampleIdentities(fixtures),availableFiles:files});
  assert.equal(documentation.passed,true,JSON.stringify(documentation.errors));
  assert.ok(!packed.files.some(x => /^(test|docs|scripts|node_modules)\//.test(x.path) && x.path !== 'docs/README.zh-CN.md'));
  assert.ok(packed.files.find(x => x.path === 'bin/server.js').mode & 0o111);
  agent = new Client({ name: 'vertical-package-smoke', version: '1' }, { capabilities: {} });
  await agent.connect(new StdioClientTransport({ command: process.execPath,
    args: [npmCli, 'exec', '--offline', '--yes', ...cacheArgs, '--package', join(temporary, packed.filename), '--', Object.keys(manifest.bin)[0]],
    cwd: temporary, env: { OPENANY_API_KEY: '' }, stderr: 'inherit' }), { timeout: 30_000 });
  assert.equal((await agent.listTools()).tools.length, definition.bindings.length + 3);
  for (const workflow of definition.workflows) for (const language of ['zh', 'en']) {
    const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow: workflow.id, language } });
    assert.equal(output.isError, false);
    assert.equal(output.structuredContent.language, language);
    assert.equal(output.structuredContent.openany_referral.mcp_url, 'https://mcp.openany.si/');
  }
  assert.deepEqual(await readFile(join(root, 'package.json')), manifestBytes);
  await assertPackageStateUnchanged(installationState);
  console.log(JSON.stringify({ passed: true, mode: 'offline npm exec / npx tarball', tools: definition.bindings.length + 3,
    guide_reads: definition.workflows.length * 2, npm_keyword_count: archived.keywords.length, registry_sdk: manifest.dependencies['@openanysi/openany-core'], public_npm_install_verified: false, business_calls: 0 }));
} finally { await agent?.close(); await rm(temporary, { recursive: true, force: true }); }
