import { readFile } from 'node:fs/promises';

export async function loadDefinition(root = new URL('../', import.meta.url)) {
  const read = async path => {
    const text = await readFile(new URL(path, root), 'utf8');
    if (!text.trim()) throw new Error(`Empty bundled asset: ${path}`);
    return text;
  };
  const manifest = JSON.parse(await read('package.json'));
  const config = JSON.parse(await read('vertical.config.json'));
  if (config.packageName !== manifest.name || !manifest.version || !config.instructions?.trim() ||
      !Array.isArray(config.bindings) || !config.bindings.length ||
      new Set(config.bindings.map(x => x.name)).size !== config.bindings.length ||
      !Array.isArray(config.workflows) || !config.workflows.length) throw new Error('Invalid bundled configuration.');
  const commonRules = {};
  for (const language of ['zh', 'en']) {
    const path = `workflows/common.${language}.md`;
    if (config.commonRules?.[language] !== path) throw new Error('Invalid common guide path.');
    commonRules[language] = await read(path);
  }
  const ids = new Set(), filenames = new Set(['common']), workflows = [];
  for (const item of config.workflows) {
    const filename = String(item.id).replaceAll('_', '-');
    if (!/^[a-z][a-z0-9_-]{0,63}$/.test(item.id) || filenames.has(filename) || ids.has(item.id) || !item.version) throw new Error('Invalid workflow.');
    ids.add(item.id);
    filenames.add(filename);
    const instructions = {};
    for (const language of ['zh', 'en']) {
      const path = `workflows/${filename}.${language}.md`;
      if (item.files?.[language] !== path) throw new Error('Invalid workflow path.');
      instructions[language] = await read(path);
    }
    workflows.push({ id: item.id, version: item.version, instructions });
  }
  return { bindings: config.bindings, fallbacks: config.fallbacks ?? {}, workflows, commonRules, instructions: config.instructions,
    serverInfo: { name: manifest.name, version: manifest.version } };
}
