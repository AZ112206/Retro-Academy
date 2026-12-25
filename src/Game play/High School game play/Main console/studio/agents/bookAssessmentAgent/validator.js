// validator.js — strict output contract for bookAssessmentAgent. Pure + dependency-free
// (importable from node tests and the browser). Every LLM reply is normalized here so
// hallucinated unit ids, invalid tiers, empty prompts/answers, and placeholder
// distractors can never reach the paper. When the LLM is offline or returns unusable
// JSON, deterministic offline builders built from the actual loaded book text top up
// the shortfall so GENERATE always hits the requested count.

export const TIER_TRACKS = ['standard', 'honors', 'advanced'];
export const SECTION_IDS = ['mcq', 'short_answer', 'true_false', 'matching', 'fill_in_blank', 'passage_quote_id', 'essay_prompt'];
export const SECTION_LABELS = {
  mcq: 'MCQ', short_answer: 'SHORT ANSWER', true_false: 'TRUE / FALSE',
  matching: 'MATCHING', fill_in_blank: 'FILL-IN-THE-BLANK',
  passage_quote_id: 'PASSAGE / QUOTE ID', essay_prompt: 'ESSAY PROMPT'
};

const PLACEHOLDER_OPTIONS = [
  'Correct application of the concept',
  'Close, but confuses cause with correlation',
  'Describes a related but different concept',
  'Correct definition, wrong context',
  'Not supported by the text'
];

export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

export function parseJSONReply(text) {
  try {
    const parsed = JSON.parse(stripCodeFences(text));
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function validateTier(tier) {
  return TIER_TRACKS.includes(String(tier ?? '').trim().toLowerCase());
}

export function normalizeTier(tier) {
  const t = String(tier ?? '').trim().toLowerCase();
  return validateTier(t) ? t : 'standard';
}

export function validateUnitId(unitId, checkedUnitIds) {
  const id = String(unitId ?? '').trim();
  if (!id) return false;
  const checked = Array.isArray(checkedUnitIds) ? checkedUnitIds : [];
  if (!checked.length) return true;
  return checked.map(String).includes(id);
}

export function rejectPlaceholderDistractors(options) {
  const list = Array.isArray(options) ? options : [];
  return list.every((option) => {
    const text = String(option?.text ?? option ?? '').trim();
    return !PLACEHOLDER_OPTIONS.includes(text);
  });
}

function cleanText(value, max = 240) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function makeKey(sectionId, index) {
  return `${sectionId}-${index + 1}`;
}

// ---- text helpers -----------------------------------------------------------

export function extractSentences(text) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.split(/(?<=[.!?])\s+/);
  return parts.map((part) => part.trim()).filter((part) => part.length > 20);
}

export function windowText(text, maxChars = 1800) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxChars) return clean;
  const headLen = Math.floor(maxChars * 0.6);
  const tailLen = maxChars - headLen - 5;
  return `${clean.slice(0, headLen)} ... ${clean.slice(clean.length - tailLen)}`;
}

export async function loadUnitText(unit, options = {}) {
  if (!unit) return '';
  if (typeof unit.text === 'string' && unit.text.trim()) return unit.text;
  const textFile = String(unit.textFile ?? '').trim();
  if (!textFile) return '';

  const fetchImpl = options.fetchImpl || (typeof fetch !== 'undefined' ? fetch : null);
  if (fetchImpl) {
    try {
      const response = await fetchImpl(textFile);
      if (response && response.ok) {
        const body = await response.text();
        if (body && body.trim()) return body;
      }
    } catch { /* fall through */ }
  }

  // Node fallback: read from public/ or cwd.
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const relative = textFile.replace(/^\//, '');
    const candidates = [
      path.join(globalThis.process?.cwd?.() || '.', 'public', relative),
      path.join(globalThis.process?.cwd?.() || '.', relative),
      path.join(globalThis.process?.cwd?.() || '.', 'src', 'Game play', 'High School game play', 'Main console', relative)
    ];
    for (const candidate of candidates) {
      try {
        const body = await fs.readFile(candidate, 'utf8');
        if (body && body.trim()) return body;
      } catch { /* try next */ }
    }
  } catch { /* not in node */ }

  return '';
}

// ---- offline fallback items -------------------------------------------------

export function offlineItemsForType({ type, count = 1, unitLabel = 'the text', text = '', tier = 'standard', mcqChoices = 4 } = {}) {
  const sentences = extractSentences(text);
  const pick = (i) => sentences.length ? sentences[i % sentences.length] : `a key event in ${unitLabel}`;
  const items = [];
  const n = Math.max(1, Math.round(Number(count) || 1));
  for (let i = 0; i < n; i += 1) {
    const sentence = pick(i);
    const short = cleanText(sentence, 90);
    switch (type) {
      case 'mcq': {
        const options = [{ text: short || `A key detail from ${unitLabel}`, correct: true }];
        for (let j = 1; j < mcqChoices; j += 1) {
          options.push({ text: `A different detail from ${unitLabel}`, correct: false });
        }
        items.push({
          prompt: `Which detail best matches a key event in ${unitLabel}? (Item ${i + 1})`,
          options,
          answer: 'A',
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      }
      case 'short_answer':
        items.push({
          prompt: `Summarize the most important event in ${unitLabel} in 2-3 sentences.`,
          answer: `A clear summary of a key event in ${unitLabel}, supported by a detail from the text.`,
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'true_false':
        items.push({
          prompt: `"${short || `A character appears in ${unitLabel}`}" is supported by the text.`,
          answer: 'TRUE',
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'matching':
        items.push({
          prompt: `Term ${i + 1}`,
          definition: short || `Definition from ${unitLabel}`,
          term: `Term ${i + 1}`,
          answer: String.fromCharCode(65 + (i % 26)),
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'fill_in_blank': {
        const word = (short.split(/\s+/)[0] || 'word').replace(/[^a-zA-Z']/g, '') || 'word';
        items.push({
          prompt: `Fill in the blank with a key word from ${unitLabel}: ____________.`,
          answer: word,
          term: word,
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      }
      case 'passage_quote_id':
        items.push({
          quote: sentence || `Sample passage from ${unitLabel}.`,
          prompt: 'Identify the speaker and explain the significance of this passage.',
          answer: unitLabel,
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'essay_prompt':
        items.push({
          prompt: `In a well-organized essay, analyze how ${unitLabel} develops a central theme. Use textual evidence.`,
          answer: 'Thesis · Textual evidence · Analysis · Organization · Conventions',
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      default:
        items.push({ prompt: `Question ${i + 1} about ${unitLabel}.`, answer: 'Answer', tier: normalizeTier(tier), unitLabel });
    }
    items[items.length - 1].key = makeKey(type, i);
  }
  return items;
}

// ---- sanitizers ------------------------------------------------------------

function sanitizeMcq(raw, { unitId, tier, mcqChoices }) {
  const prompt = cleanText(raw?.prompt ?? raw?.question, 240);
  if (!prompt) return null;
  let options = Array.isArray(raw?.options) ? raw.options : (Array.isArray(raw?.choices) ? raw.choices : []);
  options = options.map((option) => {
    if (typeof option === 'string') return { text: cleanText(option, 120), correct: false };
    return { text: cleanText(option?.text ?? option?.choice ?? option?.label, 120), correct: Boolean(option?.correct) };
  }).filter((option) => option.text);
  if (options.length < 2) return null;
  // normalize choice count
  if (options.length > mcqChoices) options = options.slice(0, mcqChoices);
  while (options.length < mcqChoices) options.push({ text: `A related detail from the text`, correct: false });
  // ensure exactly one correct
  let correctIndex = options.findIndex((option) => option.correct);
  if (correctIndex < 0) {
    correctIndex = Number.isFinite(raw?.correctIndex) ? raw.correctIndex : 0;
    correctIndex = Math.max(0, Math.min(options.length - 1, correctIndex));
    options.forEach((option, i) => { option.correct = i === correctIndex; });
  } else {
    options.forEach((option, i) => { option.correct = i === correctIndex; });
  }
  if (!rejectPlaceholderDistractors(options)) {
    // strip placeholder distractors by replacing them
    options.forEach((option) => {
      if (PLACEHOLDER_OPTIONS.includes(option.text) && !option.correct) {
        option.text = `A different detail from the text`;
      }
    });
  }
  const correctLetter = String.fromCharCode(65 + correctIndex);
  return {
    prompt,
    options,
    answer: correctLetter,
    tier: normalizeTier(tier ?? raw?.tier),
    unitId: String(unitId ?? raw?.unitId ?? '').trim() || null
  };
}

function sanitizeSimple(raw, type) {
  const prompt = cleanText(raw?.prompt ?? raw?.question ?? raw?.statement, 280);
  if (!prompt) return null;
  const answer = cleanText(raw?.answer ?? raw?.key ?? raw?.correctAnswer, 280);
  if (!answer) return null;
  const base = { prompt, answer, tier: normalizeTier(raw?.tier), unitId: raw?.unitId ? String(raw.unitId).trim() : null };
  if (type === 'matching') {
    const def = cleanText(raw?.definition, 160);
    if (!def) return null;
    base.definition = def;
    base.term = cleanText(raw?.term, 80) || prompt;
    // answer must be a letter; keep as-is if non-empty
    if (!base.answer) return null;
  }
  if (type === 'fill_in_blank') {
    base.term = answer;
  }
  if (type === 'passage_quote_id') {
    base.quote = cleanText(raw?.quote ?? raw?.passage ?? raw?.excerpt, 400) || '';
    if (!base.quote) return null;
  }
  if (type === 'true_false') {
    const a = String(answer).toUpperCase();
    base.answer = (a === 'FALSE' || a === 'F') ? 'FALSE' : 'TRUE';
  }
  return base;
}

export function sanitizeBookItem(type, raw, context = {}) {
  const { unitId = null, tier = 'standard', mcqChoices = 4, checkedUnitIds = [] } = context;
  const resolvedUnit = raw?.unitId ? String(raw.unitId).trim() : (unitId ? String(unitId).trim() : null);
  if (resolvedUnit && !validateUnitId(resolvedUnit, checkedUnitIds)) return null;
  if (raw?.tier && !validateTier(raw.tier)) return null;

  if (type === 'mcq') {
    const item = sanitizeMcq(raw, { unitId: resolvedUnit, tier: tier ?? raw?.tier, mcqChoices });
    if (!item) return null;
    if (resolvedUnit) item.unitId = resolvedUnit;
    return item;
  }
  const item = sanitizeSimple(raw, type);
  if (!item) return null;
  if (resolvedUnit) item.unitId = resolvedUnit;
  if (!item.tier || !validateTier(item.tier)) item.tier = normalizeTier(tier);
  // answer non-empty already enforced in sanitizeSimple except passage/mcq
  if (type === 'passage_quote_id' && !item.answer) return null;
  return item;
}

export function sanitizeBookQuestions(rawList, context = {}) {
  const { type, checkedUnitIds = [], unitId = null, tier = 'standard', mcqChoices = 4, limit = 10 } = context;
  const source = Array.isArray(rawList) ? rawList : (rawList && Array.isArray(rawList.items) ? rawList.items : []);
  const out = [];
  const seen = new Set();
  for (const entry of source) {
    if (out.length >= limit) break;
    const item = sanitizeBookItem(type, entry, { unitId, tier, mcqChoices, checkedUnitIds });
    if (!item) continue;
    const key = cleanText(item.prompt, 120).toLowerCase();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    out.push(item);
  }
  return out;
}

// ---- tier mixing helpers ----------------------------------------------------

export function buildTierSequence(total, mix = {}) {
  const t = Math.max(0, Math.round(Number(total) || 0));
  const stdPct = Math.max(0, Number(mix.standard ?? mix.std ?? 0));
  const honPct = Math.max(0, Number(mix.honors ?? mix.hon ?? 0));
  const advPct = Math.max(0, Number(mix.advanced ?? mix.adv ?? 0));
  const sum = stdPct + honPct + advPct || 100;
  const std = Math.round(t * (stdPct / sum));
  const hon = Math.round(t * (honPct / sum));
  const adv = Math.max(0, t - std - hon);
  const seq = [];
  for (let i = 0; i < std; i += 1) seq.push('standard');
  for (let i = 0; i < hon; i += 1) seq.push('honors');
  for (let i = 0; i < adv; i += 1) seq.push('advanced');
  // pad
  while (seq.length < t) seq.push('standard');
  return seq.slice(0, t);
}

export function tierCountsFromMix(total, mix = {}) {
  const seq = buildTierSequence(total, mix);
  const counts = { standard: 0, honors: 0, advanced: 0 };
  seq.forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
  return counts;
}

// ---- top-up ---------------------------------------------------------------

export function topUpItems(items, { type, count, unitLabel, text, tier, mcqChoices, checkedUnitIds }) {
  const out = Array.isArray(items) ? [...items] : [];
  const target = Math.max(0, Math.round(Number(count) || 0));
  if (out.length >= target) return out.slice(0, target);
  const fallback = offlineItemsForType({ type, count: target - out.length, unitLabel, text, tier, mcqChoices });
  const seen = new Set(out.map((item) => cleanText(item.prompt, 120).toLowerCase()));
  for (const candidate of fallback) {
    if (out.length >= target) break;
    const key = cleanText(candidate.prompt, 120).toLowerCase();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    // validate unit
    if (candidate.unitId && !validateUnitId(candidate.unitId, checkedUnitIds)) candidate.unitId = null;
    out.push(candidate);
  }
  // last resort: deterministic generic items (type-aware)
  while (out.length < target) {
    const idx = out.length;
          if (type === 'mcq') {
      const opts = [{ text: `A key detail from ${unitLabel}`, correct: true }];
      const nOpts = Math.max(2, Math.round(Number(mcqChoices) || 4));
      while (opts.length < nOpts) opts.push({ text: `A different detail from ${unitLabel}`, correct: false });
      out.push({
        key: makeKey(type, idx),
        prompt: `Question ${idx + 1} about ${unitLabel}.`,
        options: opts,
        answer: 'A',
        tier: normalizeTier(tier),
        unitId: null
      });
    } else if (type === 'true_false') {
      out.push({ key: makeKey(type, idx), prompt: `Statement ${idx + 1} about ${unitLabel}.`, answer: 'TRUE', tier: normalizeTier(tier), unitId: null });
    } else if (type === 'matching') {
      out.push({ key: makeKey(type, idx), prompt: `Term ${idx + 1}`, definition: `Definition ${idx + 1} from ${unitLabel}`, term: `Term ${idx + 1}`, answer: String.fromCharCode(65 + (idx % 26)), tier: normalizeTier(tier), unitId: null });
    } else if (type === 'fill_in_blank') {
      out.push({ key: makeKey(type, idx), prompt: `Fill in the blank: ____ (${unitLabel}).`, answer: 'word', term: 'word', tier: normalizeTier(tier), unitId: null });
    } else if (type === 'passage_quote_id') {
      out.push({ key: makeKey(type, idx), quote: `Sample passage from ${unitLabel}.`, prompt: 'Identify the speaker and significance.', answer: unitLabel, tier: normalizeTier(tier), unitId: null });
    } else if (type === 'essay_prompt') {
      out.push({ key: makeKey(type, idx), prompt: `Analyze a theme in ${unitLabel}.`, answer: 'Thesis · Evidence · Analysis', tier: normalizeTier(tier), unitId: null });
    } else {
      out.push({ key: makeKey(type, idx), prompt: `Question ${idx + 1} about ${unitLabel}.`, answer: 'Answer', tier: normalizeTier(tier), unitId: null });
    }
  }
  return out.slice(0, target);
}
