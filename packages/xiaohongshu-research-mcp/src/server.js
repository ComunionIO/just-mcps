import { createFallbackClient } from './fallback-client.js';
import { createRoutes } from './fallback-routes.js';
import { createMcpServer, startStdioServer } from '@openanysi/openany-core/mcp';
import { loadDefinition } from './config.js';
import { createXiaohongshuClient } from './comment-fallback.js';

export async function createServer({ clientOptions = {}, stdio = false } = {}) {
  const { bindings, fallbacks, fallback, serverInfo, instructions, workflows, commonRules } = await loadDefinition();
  const client = createFallbackClient({ ...clientOptions, bindings, routes: createRoutes(fallbacks), clientFactory: options => createXiaohongshuClient({ ...options, fallback }) });
  let server;
  try {
    const options = { ...serverInfo, instructions, workflows, commonRules };
    server = stdio ? await startStdioServer(client, options) : createMcpServer(client, options);
  } catch (error) {
    await client.close();
    throw error;
  }
  let closing;
  const close = () => closing ??= Promise.resolve().then(async () => {
    try { await server.close(); }
    finally { await client.close(); }
  });
  return { client, server, close };
}
