// electron-dev.mjs — start the Vite dev server, wait for it, then launch Electron.
// Keeps `npm run dev` untouched; this is only for `npm run electron:dev`.
import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.VITE_PORT || 5173);
const URL = `http://localhost:${PORT}`;

function waitForPort(port, timeoutMs = 30000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tryConnect = () => {
      const socket = net.connect({ port, host: '127.0.0.1' });
      socket.once('connect', () => { socket.destroy(); resolve(); });
      socket.once('error', () => {
        socket.destroy();
        if (Date.now() - started > timeoutMs) reject(new Error(`Vite did not start on port ${port}`));
        else setTimeout(tryConnect, 300);
      });
    };
    tryConnect();
  });
}

const vite = spawn(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['vite', '--port', String(PORT)], {
  cwd: ROOT,
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

let electron = null;
let shuttingDown = false;

function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  try { if (electron) electron.kill(); } catch { /* ignore */ }
  try { vite.kill(); } catch { /* ignore */ }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

try {
  await waitForPort(PORT);
  const electronBin = path.join(ROOT, 'node_modules', '.bin', process.platform === 'win32' ? 'electron.cmd' : 'electron');
  electron = spawn(electronBin, ['.'], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: { ...process.env, VITE_DEV_SERVER_URL: URL }
  });
  electron.on('exit', (code) => shutdown(code ?? 0));
} catch (error) {
  console.error(String(error?.message || error));
  shutdown(1);
}