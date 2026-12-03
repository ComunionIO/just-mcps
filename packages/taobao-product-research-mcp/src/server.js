import { createClient } from '@openanysi/openany-core';
import { createMcpServer, startStdioServer } from '@openanysi/openany-core/mcp';
import { loadDefinition } from './config.js';
import { withCollectionStatus } from './business-status.js';

export async function createServer({ clientOptions = {}, stdio = false } = {}) {
  const { bindings, serverInfo, instructions, workflows, commonRules } = await loadDefinition();
  const client = withCollectionStatus(createClient({ ...clientOptions, bindings }));
  let server;
  try {
    const options = { ...serverInfo, instructions, workflows, commonRules };
    server = stdio ? await startStdioServer(client, options) : createMcpServer(client, options);
  } catch (error) { await client.close(); throw error; }
  let closing;
  const close = () => closing ??= Promise.resolve().then(async () => {
    try { await server.close(); } finally { await client.close(); }
  });
  return { client, server, close };
}
