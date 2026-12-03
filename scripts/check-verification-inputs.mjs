import { readFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { assertValidToolInput, deriveFollowupInput } from './verification-inputs.mjs';

// Offline preflight only: no credentials, MCP connection or business request.
const [projectArg, casesArg, responsesArg] = process.argv.slice(2);
if (!projectArg || !casesArg) throw new Error('Usage: node scripts/check-verification-inputs.mjs <project> <cases.json> [responses.json]');
const project = resolve(projectArg);
const manifest = JSON.parse(await readFile(join(project, 'package.json'), 'utf8'));
const config = JSON.parse(await readFile(join(project, 'vertical.config.json'), 'utf8'));
const cases = JSON.parse(await readFile(resolve(casesArg), 'utf8'));
const responses = responsesArg ? JSON.parse(await readFile(resolve(responsesArg), 'utf8')) : {};
if (!Array.isArray(cases) || !cases.length) throw new Error('Provide a nonempty array of {tool, input, derive?}.');
const results = [];
for (const item of cases) {
  try {
    const binding = config.bindings.find(x => x.name === item.tool);
    if (!binding) throw new Error('Unknown data tool.');
    const derived = item.derive ? deriveFollowupInput(manifest.name.split('/').at(-1), item.tool, item.input, responses) : { input: item.input };
    if (item.derive && !derived.handled) throw new Error('No supported derivation for this tool; use an explicit sourced case.');
    if (derived.input === null) throw new Error('No verified identifier; fixture fallback is prohibited.');
    assertValidToolInput(binding.inputSchema, derived.input);
    results.push({ tool: item.tool, valid: true, derived_from: derived.source });
  } catch (error) { results.push({ tool: item.tool, valid: false, code: error.code ?? 'verification_invalid_case' }); }
}
const passed = results.every(x => x.valid);
console.log(JSON.stringify({ passed, network_calls: 0, results }));
if (!passed) process.exitCode = 1;
