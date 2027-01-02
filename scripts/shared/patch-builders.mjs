// One-off: wires the shared prose loader into the three history builders.
import { readFileSync, writeFileSync } from 'node:fs';
for (const b of ['us-history-books', 'world-history-books', 'modern-world-history-books']) {
  const p = `scripts/${b}/build.mjs`;
  let t = readFileSync(p, 'utf8');
  if (t.includes('loadProse')) { console.log('already patched', b); continue; }
  const nl = t.includes('\r\n') ? '\r\n' : '\n';
  t = t.replace(/(import advanced from '\.\/advanced-data\.mjs';)/, `$1${nl}import { loadProse, paragraphsField } from '../shared/prose.mjs';`);
  t = t.replace(/(  let page = 4;)/, `$1${nl}  const prose = loadProse(here, track);`);
  t = t.replace(/(          keyFacts: facts,)/, `$1${nl}          ...paragraphsField(prose, sectionNumber),`);
  if (!/paragraphsField\(prose/.test(t) || !/const prose = loadProse/.test(t)) throw new Error('patch failed ' + b);
  writeFileSync(p, t);
  console.log('patched', b);
}

