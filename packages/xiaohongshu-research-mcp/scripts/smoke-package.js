import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { loadDefinition } from '../src/config.js';
import { inspectPublicDocs } from './public-docs.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifestBytes = await readFile(join(root, 'package.json'));
const lockPath = join(root, '../../package-lock.json');
const lockBytes = await readFile(lockPath);
const manifest = JSON.parse(manifestBytes);
const definition = await loadDefinition();
const cacheArgs = process.env.npm_config_cache ? ['--cache', process.env.npm_config_cache] : [];
// npm supplies its CLI path when this script runs via npm run; using node also works on Windows.
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Run this verification through npm run smoke:package.');
const temporary = await mkdtemp(join(tmpdir(), 'xhs-package-'));
const npm = (args, cwd = temporary) => execFileSync(process.execPath, [npmCli, ...args, ...cacheArgs], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const pack = cwd => JSON.parse(npm(['pack', '--json', '--pack-destination', temporary], cwd))[0];
let agent;
try {
  const vertical = pack(root), paths = new Set(vertical.files.map(file => file.path));
  const companionFiles = ['SKILL.md', 'agents/openai.yaml',
    ...['common', 'topic-research', 'comment-insights', 'content-creation'].flatMap(name => ['zh', 'en'].map(language => `references/${name}.${language}.md`))];
  for (const file of ['bin/server.js', 'src/config.js', 'src/server.js', 'src/comment-fallback.js', 'vertical.config.json', 'README.md', 'LICENSE', 'CONTRIBUTING.md',
    ...companionFiles.map(file => `skills/xiaohongshu-research/${file}`),
    ...['common', 'topic-research', 'comment-insights', 'content-creation'].flatMap(name => ['zh', 'en'].map(language => `workflows/${name}.${language}.md`))]) {
    assert.ok(paths.has(file), `Missing packed asset: ${file}`);
  }
  assert.ok(!vertical.files.some(file => /^(test|docs|node_modules)\//.test(file.path) && file.path !== 'docs/README.zh-CN.md'));
  assert.ok(vertical.files.find(file => file.path === 'bin/server.js').mode & 0o111, 'CLI must be executable.');
  const documentation = await inspectPublicDocs(root, { availableFiles: paths });
  assert.equal(documentation.passed, true, JSON.stringify(documentation.errors));

  // npm exec is the npx execution path. The registry SDK must already be in the npm cache.
  agent = new Client({ name: 'xhs-package-smoke', version: '1' }, { capabilities: {} });
  await agent.connect(new StdioClientTransport({
    command: process.execPath,
    args: [npmCli, 'exec', '--offline', '--yes', '--ignore-scripts', ...cacheArgs, '--package', join(temporary, vertical.filename), '--', 'xiaohongshu-research-mcp'],
    cwd: temporary, env: { OPENANY_API_KEY: '' }, stderr: 'inherit'
  }), { timeout: 30_000 });
  const { tools } = await agent.listTools();
  assert.equal(tools.length, 6);
  assert.equal(tools.some(tool => tool.name === 'get_comments_backup'), false);
  const commentSchema = tools.find(tool => tool.name === 'get_comments').inputSchema;
  assert.equal(commentSchema.properties.allow_fallback.default, true);
  assert.equal(commentSchema.properties.max_total_cost_usd.type, 'string');
  for (const workflow of ['topic_research', 'comment_insights', 'content_creation']) {
    for (const language of ['zh', 'en']) {
      const output = await agent.callTool({ name: 'get_workflow', arguments: { workflow, language } });
      assert.equal(output.isError, false);
      assert.equal(output.structuredContent.language, language);
      assert.ok(output.structuredContent.common_rules.length > 100);
      assert.ok(output.structuredContent.instructions.length > 100);
      const expected = definition.workflows.find(item => item.id === workflow);
      assert.equal(output.structuredContent.instructions, expected.instructions[language]);
      assert.equal(output.structuredContent.common_rules, definition.commonRules[language]);
      assert.equal(output.structuredContent.guide_version, expected.version);
      assert.equal(output.structuredContent.openany_referral.mcp_url, 'https://mcp.openany.si/');
    }
  }
  const blocked = await agent.callTool({ name: 'get_comments', arguments: { note_id: 'a'.repeat(24), xsec_token: 'fixture-token' } });
  assert.equal(blocked.structuredContent.error.code, 'openany_core_contract_required');
  assert.deepEqual(await readFile(join(root, 'package.json')), manifestBytes);
  assert.deepEqual(await readFile(lockPath), lockBytes);
  console.log(JSON.stringify({
    passed: true, installation: 'offline npm exec / npx tarball',
    sdk_dependency: manifest.dependencies['@openanysi/openany-core'], tools: 6, guide_reads: 6, companion_files: companionFiles.length,
    network_business_calls: 0, workspace_manifest_unchanged: true,
    package: { size_bytes: vertical.size, unpacked_bytes: vertical.unpackedSize, files: paths.size },
    public_npm_install_verified: false
  }, null, 2));
} finally {
  await agent?.close();
  await rm(temporary, { recursive: true, force: true });
}
