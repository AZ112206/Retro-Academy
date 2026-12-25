// run-render-smoke-tests.mjs — renders the real React screens through Vite's SSR
// loader so render-time crashes (the kind that leave a blank screen in the
// browser but still pass `vite build`) fail the test run.

import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
const React = require('react');
const { renderToString } = require('react-dom/server');

let passed = 0;
let failed = 0;
const failures = [];

async function test(name, run) {
  try {
    await run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    console.log(`FAIL  ${name} -> ${String(error.message).split('\n')[0]}`);
  }
}

const store = new Map();
globalThis.window = globalThis;
globalThis.localStorage = {
  getItem: (key) => (store.has(key) ? store.get(key) : null),
  setItem: (key, value) => store.set(key, String(value)),
  removeItem: (key) => store.delete(key)
};
globalThis.location = { search: '' };

const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({
  root,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true },
  ssr: { external: ['react', 'react-dom'] }
});

const studio = '/src/Game play/High School game play/Main console/studio';
const bookCloset = `${studio}/book_closet`;
const schedule = [
  { period: 1, teaching: true, label: 'English 9 — Standard' },
  { period: 2, teaching: true, label: 'Physics — Honors' }
];
const noop = () => {};

const render = async (file, props = {}) => {
  const { default: Component } = await server.ssrLoadModule(file);
  const html = renderToString(React.createElement(Component, props));
  assert.ok(html.length > 0, 'rendered markup is empty');
  return html;
};

try {
  await test('render: App main menu', () => render('/src/App.jsx'));
  await test('render: Main Console', () => render('/src/Game play/High School game play/Main console/Main console.jsx', { onExit: noop }));
  await test('render: Studio hub', () => render(`${studio}/StudioTab.jsx`, { schedule, activePeriod: 1 }));
  await test('render: Book Closet shelf', () => render(`${bookCloset}/BookClosetStudio.jsx`, { schedule, activePeriod: 1, onBackToHub: noop }));
  await test('render: Vocab Lists', () => render(`${studio}/VocabListsStudio.jsx`, { schedule, activePeriod: 1, onBackToHub: noop }));
  await test('render: Textbook reader', () => render(`${studio}/textbooks/TextbookView.jsx`, { schedule, activePeriod: 2, onBackToHub: noop }));

  const index = (await server.ssrLoadModule(`${bookCloset}/index.json`)).default;
  for (const bookId of ['romeo_and_juliet', 'the_odyssey', 'hamlet', 'the_great_gatsby']) {
    await test(`render: MAKE QUIZ / TEST / HW builder for ${bookId}`, async () => {
      const book = (await server.ssrLoadModule(`${bookCloset}/books/${bookId}.json`)).default;
      const units = book.units || [];
      const meta = (index.books || []).find((entry) => entry.id === bookId) || {};
      const html = await render(`${bookCloset}/BookAssessmentStudio.jsx`, {
        bookId,
        bookTitle: meta.title || book.title || bookId,
        selectedUnitId: units[0]?.unitId ?? null,
        units,
        schedule,
        activePeriod: 1,
        onClose: noop,
        onSaveToLibrary: noop,
        onToast: noop
      });
      assert.ok(html.includes('PAGE 1 OF'), 'paper preview renders');
    });
  }
} finally {
  await server.close();
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  failures.forEach(({ name, error }) => console.error(`- ${name}: ${error.message}`));
  process.exit(1);
}
