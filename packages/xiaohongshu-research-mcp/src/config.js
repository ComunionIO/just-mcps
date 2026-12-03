import { readFile } from 'node:fs/promises';

const IDS = ['topic_research', 'comment_insights', 'content_creation'];
const TOOLS = ['search_notes', 'get_note', 'get_comments'];
const LANGUAGES = ['zh', 'en'];
const invalid = () => new Error('Invalid bundled configuration.');

/** Only trusted, packaged assets are loaded. No tool argument becomes a path. */
export async function loadDefinition(rootUrl = new URL('../', import.meta.url)) {
  const read = async file => {
    let text;
    try { text = await readFile(new URL(file, rootUrl), 'utf8'); }
    catch (cause) { throw new Error(`Cannot load bundled file: ${file}`, { cause }); }
    if (!text.trim()) throw new Error(`Empty bundled file: ${file}`);
    return text;
  };
  const json = async file => {
    try { return JSON.parse(await read(file)); }
    catch (cause) { throw new Error(`Cannot parse bundled configuration: ${file}`, { cause }); }
  };
  const [config, manifest] = await Promise.all([json('vertical.config.json'), json('package.json')]);
  if (manifest.name !== '@openanysi/xiaohongshu-research-mcp' || typeof manifest.version !== 'string' || !manifest.version ||
      typeof config.instructions !== 'string' || !config.instructions.trim() ||
      !Array.isArray(config.bindings) || config.bindings.length !== TOOLS.length ||
      TOOLS.some(name => config.bindings.filter(value => value?.name === name).length !== 1) ||
      !Array.isArray(config.workflows) || config.workflows.length !== IDS.length) throw invalid();
  if (config.fallback?.binding?.name !== 'get_comments_backup' || config.fallback.binding.api !== 'anyapi_post_v1_run_rednote_note_comments' ||
      config.fallback.binding.readOnly !== true || !Array.isArray(config.fallback.allowedErrors) || !config.fallback.allowedErrors.length ||
      config.fallback.allowedErrors.some(code => !['openany_upstream_service_error', 'openany_mcp_gateway_http_error', 'openany_route_unavailable', 'openany_mcp_api_unavailable'].includes(code))) throw invalid();

  const commonRules = {};
  for (const language of LANGUAGES) {
    const file = `workflows/common.${language}.md`;
    if (config.commonRules?.[language] !== file) throw invalid();
    commonRules[language] = await read(file);
  }
  const workflows = [];
  for (const id of IDS) {
    const matches = config.workflows.filter(value => value?.id === id);
    if (matches.length !== 1 || typeof matches[0].version !== 'string' || !matches[0].version) throw invalid();
    const workflow = matches[0], instructions = {};
    for (const language of LANGUAGES) {
      const file = `workflows/${id.replaceAll('_', '-')}.${language}.md`;
      if (workflow.files?.[language] !== file) throw invalid();
      instructions[language] = await read(file);
    }
    workflows.push({ id, version: workflow.version, instructions });
  }
  return {
    bindings: config.bindings, fallbacks: config.fallbacks, fallback: config.fallback, workflows, commonRules, instructions: config.instructions,
    serverInfo: { name: manifest.name, version: manifest.version }
  };
}
