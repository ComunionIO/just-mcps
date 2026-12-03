import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

const escaped = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const upstreamNames = bindings => [...new Set(bindings.flatMap(x => {
  const match = /^([a-z][a-z0-9]*)_(?:get|post|put|patch|delete|head|options)_/i.exec(x.api ?? '');
  return match && match[1].toLowerCase() !== 'openany' ? [match[1]] : [];
}))];
export const exampleIdentities = fixtures => [...new Set(fixtures.flatMap(x => Object.entries(x.input ?? {})
  .filter(([key, value]) => /^(?:handle|url|.*_id|.*Id)$/.test(key) && typeof value === 'string' && value.length >= 6 &&
    !/^(?:example|your|fixture|sample|test)[_:/-]/i.test(value))
  .map(([,value]) => value)))];

/** Offline guardrails, not proof that marketing claims, hosts or APIs are verified. */
export function lintPublicReadme({ readme, manifest, bindings = [], workflows = [],
  supplierNames = [], qaValues = [], availableFiles }) {
  const errors = [], warnings = [], relativeLinks = [];
  const error = (code, message) => errors.push({ code, message });
  const warn = (code, message) => warnings.push({ code, message });
  const englishBody = readme.replace(/^English \| \[简体中文\]\(docs\/README\.zh-CN\.md\)\r?$/m, '');
  if (/[\u3400-\u9fff]/u.test(englishBody)) error('language', 'Public README must be English except for the Chinese language-switch link.');
  const quick = readme.split(/^## Quick Start\s*$/m)[1]?.split(/^## /m)[0];
  if (!quick) error('quick_start', 'Provide a Quick Start section.');
  else {
    if (!/Node(?:\.js)?[^\n]{0,30}\b22\b/i.test(quick)) error('prerequisites', 'State Node.js 22+ in Quick Start prerequisites.');
    if (!/https:\/\/openany\.si\/(?:setup\.md|dashboard\/\?page=api-keys)/i.test(quick)) error('key_setup', 'Link to the official setup guide or API Keys page in Quick Start.');
    const keyed = /\bwith (?:an? )?(?:API )?key\b|key configured/i.test(quick);
    const anonymous = /\bwithout (?:an? )?(?:API )?key\b|\b(?:keyless|anonymous) (?:example|prompt|try)/i.test(quick);
    if (!keyed || !anonymous) error('trial_modes', 'Label the with-key and without-key trial prompts separately.');
    let entries = [];
    try {
      entries = [...quick.matchAll(/```json\s*\n([\s\S]*?)\n```/g)].flatMap(match => Object.values(JSON.parse(match[1]).mcpServers ?? {}));
    } catch { error('config_json', 'Quick Start JSON must parse.'); }
    const entry = entries.find(x => x.command === 'npx');
    if (!entry || JSON.stringify(entry.args) !== JSON.stringify(['-y', manifest.name])) error('npx', 'Use the actual scoped package with unversioned npx -y.');
    if (entry?.env?.OPENANY_API_KEY !== 'YOUR_OPENANY_API_KEY') error('key_placeholder', 'Use only YOUR_OPENANY_API_KEY in the example configuration.');
    for (const line of quick.split('\n').filter(x => /\bwithout (?:an? )?(?:API )?key\b|\b(?:keyless|anonymous) (?:example|prompt|try)/i.test(x))) {
      for (const binding of bindings) if (new RegExp(`\\b(?:call|run|execute)\\s+(?:the\\s+)?[\x60"']?${escaped(binding.name)}\\b`, 'i').test(line)) {
        error('anonymous_business_call', 'A keyless trial directly calls a business tool. Use a utility-only trial.');
      }
    }
  }
  if (!/get_tool_info/.test(readme) || !/pric(?:e|es|ing)|rates|costs/i.test(readme)) error('pricing', 'Explain where current tool pricing is read.');
  if (workflows.length && !/language[\x60"'\s]*:[\x60"'\s]*en\b/i.test(readme)) error('english_guide', 'Show language: "en" for English workflow examples.');
  for (const name of new Set([...upstreamNames(bindings), ...supplierNames])) {
    if (name && new RegExp(`\\b${escaped(name)}\\b`, 'i').test(readme)) error('supplier_name', `Keep upstream supplier names out of the README: ${name}.`);
  }
  for (const binding of bindings) {
    if (readme.includes(binding.api)) error('internal_api_id', 'Keep upstream API IDs in implementation/maintainer materials.');
    for (const pointer of Object.values(binding.resultHints ?? {})) {
      const parts = pointer.split('/').slice(1).map(x => x.replaceAll('~1', '/').replaceAll('~0', '~'));
      if (parts.length > 1 && (readme.includes(pointer) || readme.includes(parts.join('.')))) error('result_path', 'Keep internal result-detection paths out of the README.');
    }
  }
  if (/\b(?:api_version|openany_referral|resultHints|execution_state|charge_state)\b/.test(readme)) error('runtime_protocol', 'Move internal runtime field names to contributor/runtime documentation.');
  if (/docs\/verification\/|creator-tool-replacement|account-before\.json|account-after\.json/.test(readme)) error('qa_links', 'Do not link internal verification/history records from the public README.');
  if (/\bunpublished\b|before npm publication|not (?:yet )?(?:a )?published (?:product|package)|public npm installation (?:has not|not|unverified)|public_npm_install_verified/i.test(readme)) error('release_copy', 'Keep temporary publication/acceptance status in release records, not product README copy.');
  for (const value of qaValues) if (value && readme.includes(value)) error('qa_identity', 'A known QA account or record appears in the public README. Use a placeholder or task-level example.');
  if (/\{\{[A-Z][A-Z0-9_]*\}\}/.test(readme)) error('template_token', 'Replace all README template placeholders.');
  const fileSet = availableFiles && new Set(availableFiles);
  for (const match of readme.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    let target = match[1].trim().replace(/^<|>$/g, '').split(/\s+["']/)[0];
    if (/^(?:https?:|mailto:|#|data:)/i.test(target)) continue;
    try { target = decodeURIComponent(target.split(/[?#]/)[0]).replace(/^\.\//, ''); }
    catch { error('link_encoding', 'A README link has invalid URL encoding.'); continue; }
    if (!target || target.startsWith('/') || target.split('/').includes('..')) { error('relative_link', 'Use an existing bundled relative target or an absolute public URL.'); continue; }
    relativeLinks.push(target);
    if (fileSet && !fileSet.has(target)) error('missing_packaged_link', `README relative link is not in the package: ${target}.`);
  }
  const lines = readme.trimEnd().split('\n').length;
  if (lines > 280) warn('length', `README has ${lines} lines; keep the README focused and under ~280 lines.`);
  if (/sync:guides|smoke:package|npm_config_cache|verify:mcp|@openanysi\/openany-core@\d/.test(readme)) warn('maintainer_details', 'Move advanced build, cache, verification and pinned SDK details to CONTRIBUTING.md.');
  const foreground = readme.split(/(?=^## )/m).filter(section => !/^## [^\n]*(?:Limitations|Billing|Privacy)/i.test(section)).join('\n');
  if (/gateway settlement|does not itself authorize|does not establish|is not proof of/i.test(foreground)) warn('audit_tone', 'Prefer concise user-facing wording and one Limitations & Billing section.');
  if (!/dashboard\/\?page=api-keys/.test(quick ?? '')) warn('direct_key_link', 'A direct API Keys link reduces setup friction in addition to the general setup guide.');
  return { passed: errors.length === 0, errors, warnings, lines, relative_links: [...new Set(relativeLinks)],
    manual_review: ['anonymous prompt intent beyond explicit tool calls', 'truth of capabilities and prices', 'client-specific compatibility', 'readability and claims'] };
}

export async function inspectPublicDocs(project, options = {}) {
  const root = resolve(project), read = file => readFile(join(root, file), 'utf8');
  const manifest = JSON.parse(await read('package.json'));
  const config = JSON.parse(await read('vertical.config.json'));
  let fixtures = [];
  try { fixtures = JSON.parse(await read('test/fixtures/contracts.json')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const available = new Set(['README.md', 'package.json']);
  const walk = async path => {
    let info;
    try { info = await stat(path); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
    if (info.isFile()) { available.add(relative(root,path).replaceAll('\\','/')); return; }
    if (info.isDirectory()) for (const item of await readdir(path)) await walk(join(path,item));
  };
  for (const file of [...(manifest.files ?? []), 'LICENSE', 'LICENSE.md']) {
    if (/[*?!{}]/.test(file)) continue;
    const path = resolve(root,file);
    if (path.startsWith(root+'/')) await walk(path);
  }
  return lintPublicReadme({readme:await read('README.md'),manifest,bindings:config.bindings,workflows:config.workflows,
    qaValues:exampleIdentities(fixtures),availableFiles:available,...options});
}
