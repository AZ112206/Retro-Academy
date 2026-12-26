import express from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const IGNORED = new Set(['node_modules', '.git', 'dist', 'models']);

function safePath(rel) {
  if (typeof rel !== 'string' || rel.trim() === '') throw new Error('path must be a non-empty string');
  if (path.isAbsolute(rel)) throw new Error('absolute paths are not allowed');
  const parts = rel.split(/[/\\]/);
  if (parts.includes('..')) throw new Error('path traversal is not allowed');
  const abs = path.resolve(ROOT, rel);
  if (abs !== ROOT && !abs.startsWith(ROOT + path.sep)) throw new Error('path is outside the repo root');
  return abs;
}

async function collectFiles(dirRel, out) {
  const abs = safePath(dirRel || '.');
  const entries = await fs.readdir(abs, { withFileTypes: true });
  for (const entry of entries) {
    const rel = path.join(dirRel || '.', entry.name);
    const parts = rel.split(/[/\\]/);
    if (parts.some((p) => IGNORED.has(p))) continue;
    if (entry.isDirectory()) {
      await collectFiles(rel, out);
    } else if (entry.isFile()) {
      out.push(rel.replace(/\\/g, '/'));
    }
  }
}

function registerTools(server) {
  server.registerTool('list_files', {
    description: 'List relative file paths under dirPath (default "."). Ignores node_modules, .git, dist, models.',
    inputSchema: { dirPath: z.string().optional().describe('Directory path relative to repo root') }
  }, async ({ dirPath }) => {
    const files = [];
    await collectFiles(dirPath || '.', files);
    files.sort();
    return { content: [{ type: 'text', text: JSON.stringify(files, null, 2) }] };
  });

  server.registerTool('read_file', {
    description: 'Read UTF-8 file contents for filePath relative to repo root.',
    inputSchema: { filePath: z.string().describe('File path relative to repo root') }
  }, async ({ filePath }) => {
    const abs = safePath(filePath);
    const content = await fs.readFile(abs, 'utf8');
    return { content: [{ type: 'text', text: content }] };
  });

  server.registerTool('write_file', {
    description: 'Write UTF-8 content to filePath relative to repo root, creating parent dirs if needed.',
    inputSchema: {
      filePath: z.string().describe('File path relative to repo root'),
      content: z.string().describe('UTF-8 content to write')
    }
  }, async ({ filePath, content }) => {
    const abs = safePath(filePath);
    await fs.mkdir(path.dirname(abs), { recursive: true });
    await fs.writeFile(abs, content, 'utf8');
    return { content: [{ type: 'text', text: `wrote ${filePath}` }] };
  });
}

const app = express();
app.use(express.json({ limit: '25mb' }));

// Required for browser/cloud MCP validators like Gemini Apps Developer Mode
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id, Last-Event-ID, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/mcp', async (req, res) => {
  console.log(`[MCP] ${req.method} ${req.path} ->`, req.body?.method || 'unknown');
  try {
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    const server = new McpServer({ name: 'retro-academy', version: '0.0.0' });
    registerTools(server);
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    console.error('MCP request error:', err);
    if (!res.headersSent) res.status(500).json({ ok: false, error: String(err?.message || err) });
  }
});

// Stateless Streamable HTTP servers should return 405 for GET/DELETE probes
app.get('/mcp', (_req, res) => {
  res.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed.' }, id: null });
});
app.delete('/mcp', (_req, res) => {
  res.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed.' }, id: null });
});

const PORT = Number(process.env.MCP_PORT) || 3100;
app.listen(PORT, () => {
  console.log(`MCP Streamable HTTP server listening on http://localhost:${PORT}/mcp`);
});