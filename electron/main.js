import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.join(__dirname, '..');
const MODEL_PATH = process.env.LOCAL_MODEL_PATH
  ? path.resolve(process.env.LOCAL_MODEL_PATH)
  : path.join(app.isPackaged ? process.resourcesPath : PROJECT_ROOT, 'models', 'qwen3.5-4b-q4_k_m.gguf');

let llamaInstance = null;
let modelInstance = null;

async function getLlama() {
  if (llamaInstance) return llamaInstance;
  const { getLlama } = await import('node-llama-cpp');
  const gpuEnv = String(process.env.LOCAL_MODEL_GPU || '').toLowerCase();
  const gpu = (gpuEnv === 'auto' || gpuEnv === 'cuda' || gpuEnv === 'vulkan' || gpuEnv === 'metal')
    ? gpuEnv
    : false;
  llamaInstance = await getLlama({ gpu });
  return llamaInstance;
}

async function getModel() {
  if (modelInstance) return modelInstance;
  if (!fs.existsSync(MODEL_PATH)) {
    throw new Error(`Model file not found at ${MODEL_PATH}`);
  }
  const llama = await getLlama();
  modelInstance = await llama.loadModel({ modelPath: MODEL_PATH });
  return modelInstance;
}

function normalizeReason(error) {
  const message = String(error?.message || error || '');
  const lower = message.toLowerCase();
  if (lower.includes('not found')) return 'model_not_found';
  if (lower.includes('timeout') || lower.includes('aborted')) return 'timeout';
  if (lower.includes('empty')) return 'empty';
  return 'unreachable';
}

ipcMain.handle('local-ai:generate-raw', async (_event, opts = {}) => {
  const {
    system = '',
    prompt = '',
    temperature = 0.7,
    json = false,
    maxTokens = null,
    timeoutMs = null
  } = opts || {};

  if (!fs.existsSync(MODEL_PATH)) {
    return { ok: false, reason: 'model_not_found', error: `Model file not found at ${MODEL_PATH}` };
  }

  let context = null;
  try {
    const model = await getModel();
    const llama = await getLlama();
    context = await model.createContext({ contextSize: 8192 });
    const { LlamaChatSession, readGgufFileInfo, JinjaTemplateChatWrapper } = await import('node-llama-cpp');
    // Disable Qwen3.5 chain-of-thought so generations are fast and fit in maxTokens.
    const ggufInfo = await readGgufFileInfo(MODEL_PATH);
    const template = String(ggufInfo?.metadata?.tokenizer?.chat_template || '');
    const chatWrapper = template
      ? new JinjaTemplateChatWrapper({ template, reasoning: false })
      : undefined;
    const session = new LlamaChatSession({
      contextSequence: context.getSequence(),
      systemPrompt: system || undefined,
      forceAddSystemPrompt: false,
      ...(chatWrapper ? { chatWrapper } : {})
    });

    const controller = new AbortController();
    const effectiveTimeout = Math.max(Number(timeoutMs) || 0, 180000);
    let timer = null;
    if (effectiveTimeout > 0) {
      timer = setTimeout(() => controller.abort(), effectiveTimeout);
    }

    // JSON grammar enforcement is intentionally disabled: with this Qwen3.5 build
    // it produces empty output. Agents parse the returned text themselves.
    const grammar = undefined;

    let text = '';
    try {
      text = await session.prompt(String(prompt || ''), {
        temperature: Number(temperature) || 0.7,
        maxTokens: maxTokens ? Number(maxTokens) : 4096,
        grammar,
        signal: controller.signal
      });
    } finally {
      if (timer) clearTimeout(timer);
    }

    const trimmed = String(text || '').trim();
    if (!trimmed) {
      return { ok: false, reason: 'empty', error: 'Empty model output' };
    }
    return { ok: true, text: trimmed };
  } catch (error) {
    console.error('[local-ai] error:', error);
    const reason = normalizeReason(error);
    return { ok: false, reason, error: String(error?.message || error) };
  } finally {
    try { if (context) await context.dispose(); } catch { /* ignore */ }
  }
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';
  if (!app.isPackaged) {
    win.loadURL(devUrl).catch(() => {
      win.loadFile(path.join(PROJECT_ROOT, 'dist', 'index.html'));
    });
  } else {
    win.loadFile(path.join(PROJECT_ROOT, 'dist', 'index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});