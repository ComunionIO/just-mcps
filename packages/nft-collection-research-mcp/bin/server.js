#!/usr/bin/env node
import { createServer } from '../src/server.js';

try {
  const handle = await createServer({ stdio: true });
  const shutdown = () => {
    void handle.close().catch(() => {
      process.stderr.write('MCP shutdown failed.\n');
      process.exitCode = 1;
    });
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
  handle.server.server.onclose = shutdown;
} catch {
  process.stderr.write('MCP startup failed; check the package assets and supported Node.js version.\n');
  process.exitCode = 1;
}
