// prose.mjs — shared loader for expanded textbook prose (`paragraphs`) used by the
// Grade 9 / 10 / 11 history builders.
//
// Layout: <book-scripts-dir>/prose/<track>/<anything>.json
//   each file = { "<sectionNumber>": ["paragraph", ...], ... }
//
// Paragraph markup (rendered by TextbookView):
//   "## Heading"      -> short subheading
//   "> text"          -> "Competing Viewpoints" callout
//   **bold**  *italic*-> inline formatting
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function loadProse(bookDir, track) {
  const dir = join(bookDir, 'prose', track);
  const out = {};
  if (!existsSync(dir)) return out;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    let data;
    try {
      data = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    } catch (err) {
      throw new Error(`prose/${track}/${file}: invalid JSON (${err.message})`);
    }
    for (const [sectionNumber, paragraphs] of Object.entries(data)) {
      if (out[sectionNumber]) throw new Error(`prose/${track}: duplicate section ${sectionNumber} (${file})`);
      if (!Array.isArray(paragraphs) || !paragraphs.length || paragraphs.some((p) => typeof p !== 'string' || !p.trim())) {
        throw new Error(`prose/${track}/${file}: section ${sectionNumber} must be a non-empty array of non-empty strings`);
      }
      out[sectionNumber] = paragraphs;
    }
  }
  return out;
}

export function paragraphsField(prose, sectionNumber) {
  return prose[sectionNumber] ? { paragraphs: prose[sectionNumber] } : null;
}
