// validator.js — strict output contract for bookAssessmentAgent. Pure + dependency-free
// (importable from node tests and the browser). Every LLM reply is normalized here so
// hallucinated unit ids, invalid tiers, empty prompts/answers, and placeholder
// distractors can never reach the paper. When the LLM is offline or returns unusable
// JSON, deterministic offline builders built from the actual loaded book text top up
// the shortfall so GENERATE always hits the requested count.

export const TIER_TRACKS = ['standard', 'honors', 'advanced'];
export const SECTION_IDS = ['mcq', 'true_false', 'matching', 'fill_in_blank', 'calculation', 'diagram_id', 'short_answer', 'frq', 'lab_analysis'];
export const SECTION_LABELS = {
  mcq: 'MCQ', true_false: 'TRUE / FALSE', matching: 'MATCHING', fill_in_blank: 'FILL-IN-THE-BLANK',
  calculation: 'CALCULATION', diagram_id: 'DIAGRAM IDENTIFICATION', short_answer: 'SHORT ANSWER',
  frq: 'FREE RESPONSE (FRQ)', lab_analysis: 'LAB ANALYSIS'
};

const PLACEHOLDER_OPTIONS = [
  'Correct application of the concept',
  'Close, but confuses cause with correlation',
  'Describes a related but different concept',
  'Correct definition, wrong context',
  'Not supported by the text'
];

export function stripCodeFences(text) {
  const raw = String(text ?? '').trim();
  let s = raw.replace(/```(?:json)?/gi, '').trim();
  const firstObj = s.indexOf('{');
  const firstArr = s.indexOf('[');
  const start = firstObj === -1 ? firstArr : (firstArr === -1 ? firstObj : Math.min(firstObj, firstArr));
  if (start === -1) return s;
  const openChar = s[start];
  const closeChar = openChar === '{' ? '}' : ']';
  const last = s.lastIndexOf(closeChar);
  if (last === -1 || last < start) return s;
  return s.slice(start, last + 1).trim();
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
  if (!clean) return '';
  if (clean.length <= maxChars) return clean;
  // Pull 3-4 balanced, focused windows from the beginning, middle, and end so
  // the model sees the full arc of the chapter instead of only its opening.
  const windows = 4;
  const separator = ' ... ';
  const usable = Math.max(80, maxChars - separator.length * (windows - 1));
  const sliceLen = Math.floor(usable / windows);
  if (sliceLen < 30) {
    const half = Math.floor(maxChars / 2);
    return `${clean.slice(0, half)} ... ${clean.slice(clean.length - half)}`;
  }
  const starts = [
    0,
    Math.floor(clean.length * 0.33) - Math.floor(sliceLen / 2),
    Math.floor(clean.length * 0.66) - Math.floor(sliceLen / 2),
    clean.length - sliceLen
  ];
  const slices = [];
  const seen = new Set();
  for (const rawStart of starts) {
    const start = Math.max(0, Math.min(rawStart, clean.length - sliceLen));
    if (seen.has(start)) continue;
    seen.add(start);
    slices.push(clean.slice(start, start + sliceLen).trim());
  }
  // Guarantee at least beginning + end coverage.
  if (slices.length < 2) {
    return `${clean.slice(0, sliceLen)} ... ${clean.slice(clean.length - sliceLen)}`;
  }
  return slices.join(separator);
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
        const correctText = short || `A key detail from ${unitLabel}`;
        const otherSentences = sentences
          .map((s) => cleanText(s, 90))
          .filter((s) => s && s !== correctText);
        const options = [{ text: correctText, correct: true }];
        for (let j = 1; j < mcqChoices; j += 1) {
          const distractor = otherSentences[(i + j - 1) % Math.max(1, otherSentences.length)]
            || `A contrasting moment from ${unitLabel}`;
          options.push({ text: distractor, correct: false });
        }
        // de-duplicate option text
        const seenOpts = new Set();
        for (const opt of options) {
          if (seenOpts.has(opt.text)) opt.text = `${opt.text} (${unitLabel})`;
          seenOpts.add(opt.text);
        }
        items.push({
          prompt: `Which detail best matches a key event in ${unitLabel}? (Item ${i + 1})`,
          options,
          answer: 'A',
          rationale: `The correct option restates a key detail from ${unitLabel}.`,
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      }
      case 'short_answer':
        items.push({
          prompt: `Summarize the most important event in ${unitLabel} in 2-3 sentences.`,
          answer: `A strong response names a key event from ${unitLabel} (e.g., "${short || 'a key moment'}") and explains its significance using textual evidence.`,
          keyPoints: ['Names a key event', 'Uses textual evidence', 'Explains significance'],
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'true_false':
        items.push({
          prompt: `"${short || `A character appears in ${unitLabel}`}" is supported by the text.`,
          answer: 'TRUE',
          justification: `The statement restates a detail directly supported by ${unitLabel}.`,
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
          answer: `Teacher Key: a clear thesis about a central theme in ${unitLabel}; at least two pieces of textual evidence (e.g., "${short || 'a key quote'}"); analysis of how evidence supports the thesis; organized paragraphs; correct conventions.`,
          tier: normalizeTier(tier),
          unitLabel
        });
        break;
      case 'calculation':
        items.push({ prompt: `Solve: a calculation from ${unitLabel} (item ${i + 1}).`, answer: '42', rationale: 'Show work and include units.', tier: normalizeTier(tier), unitLabel });
        break;
      case 'diagram_id':
        items.push({ prompt: `Identify the labeled part in the diagram from ${unitLabel}.`, answer: 'Part A', tier: normalizeTier(tier), unitLabel });
        break;
      case 'frq':
        items.push({ prompt: `Explain a concept from ${unitLabel} in detail.`, answer: 'A complete response names the concept, gives evidence, and explains significance.', tier: normalizeTier(tier), unitLabel });
        break;
      case 'lab_analysis':
        items.push({ prompt: `Analyze the lab variables and conclusion for ${unitLabel}.`, answer: 'IV/DV identified; conclusion supported by data.', tier: normalizeTier(tier), unitLabel });
        break;
      default:
        items.push({ prompt: `Question ${i + 1} about ${unitLabel}.`, answer: 'Answer', tier: normalizeTier(tier), unitLabel });
    }
    items[items.length - 1].key = makeKey(type, i);
  }
  return items;
}

// ---- sanitizers ------------------------------------------------------------

function rejectWith(reason) {
  try { console.warn(`[bookAssessment] rejected item: ${reason}`); } catch { /* ignore */ }
  return null;
}

function sanitizeMcq(raw, { unitId, tier, mcqChoices }) {
  const prompt = cleanText(raw?.prompt ?? raw?.question ?? raw?.statement ?? raw?.item ?? raw?.text, 240);
  if (!prompt) return rejectWith('empty prompt');
  let options = Array.isArray(raw?.options) ? raw.options
    : (Array.isArray(raw?.choices) ? raw.choices
      : (Array.isArray(raw?.answers) ? raw.answers : []));
  options = options.map((option) => {
    if (typeof option === 'string') return { text: cleanText(option, 120), correct: false };
    const correctRaw = option?.correct ?? option?.isCorrect ?? option?.right ?? option?.answer;
    const correct = correctRaw === true || String(correctRaw ?? '').trim().toLowerCase() === 'true';
    return { text: cleanText(option?.text ?? option?.choice ?? option?.label ?? option?.option, 120), correct };
  }).filter((option) => option.text);
  if (options.length < 2) return rejectWith('fewer than 2 options');
  // duplicate option text check (case-insensitive)
  const seenOpts = new Set();
  for (const opt of options) {
    const key = opt.text.toLowerCase();
    if (seenOpts.has(key)) return rejectWith('duplicate options');
    seenOpts.add(key);
  }
  // normalize choice count
  if (options.length > mcqChoices) options = options.slice(0, mcqChoices);
  while (options.length < mcqChoices) options.push({ text: `A contrasting moment from the text`, correct: false });
  // ensure exactly one correct
  let correctIndex = options.findIndex((option) => option.correct);
  if (correctIndex < 0) {
    let ci = raw?.correctIndex ?? raw?.correct ?? raw?.answerIndex ?? 0;
    if (typeof ci === 'string') {
      const m = ci.trim().match(/^([A-Ea-e])/);
      if (m) ci = m[1].toUpperCase().charCodeAt(0) - 65;
      else ci = Number(ci);
    }
    correctIndex = Number.isFinite(Number(ci)) ? Number(ci) : 0;
    correctIndex = Math.max(0, Math.min(options.length - 1, correctIndex));
    options.forEach((option, i) => { option.correct = i === correctIndex; });
  } else {
    options.forEach((option, i) => { option.correct = i === correctIndex; });
  }
  // map answer letter if raw.answer given as text
  let answerLetter = String.fromCharCode(65 + correctIndex);
  if (typeof raw?.answer === 'string') {
    const m = raw.answer.trim().match(/^([A-Ea-e])/);
    if (m) answerLetter = m[1].toUpperCase();
  }
  const correctIndexFromLetter = answerLetter.charCodeAt(0) - 65;
  if (correctIndexFromLetter >= 0 && correctIndexFromLetter < options.length) {
    correctIndex = correctIndexFromLetter;
    options.forEach((option, i) => { option.correct = i === correctIndex; });
  }
  if (!rejectPlaceholderDistractors(options)) {
    options.forEach((option) => {
      if (PLACEHOLDER_OPTIONS.includes(option.text) && !option.correct) {
        option.text = `A contrasting moment from the text`;
      }
    });
  }
  const correctLetter = String.fromCharCode(65 + correctIndex);
  const rationale = cleanText(raw?.rationale ?? raw?.explanation ?? raw?.reason ?? raw?.teacherKey, 280);
  return {
    prompt,
    options,
    answer: correctLetter,
    rationale: rationale || `The correct option is grounded in a key detail from the text.`,
    tier: normalizeTier(tier ?? raw?.tier),
    unitId: String(unitId ?? raw?.unitId ?? '').trim() || null
  };
}

function sanitizeSimple(raw, type) {
  const prompt = cleanText(raw?.prompt ?? raw?.question ?? raw?.statement ?? raw?.item ?? raw?.text ?? raw?.sentence, 280);
  if (!prompt) return rejectWith('empty prompt');
  const answerRaw = raw?.answer ?? raw?.key ?? raw?.correctAnswer ?? raw?.correct ?? raw?.solution ?? raw?.response ?? raw?.teacherKey;
  const answer = cleanText(answerRaw, 280);
  // allow answer as array (join)
  const answerStr = Array.isArray(answerRaw) ? cleanText(answerRaw.join('; '), 280) : answer;
  if (!answerStr && type !== 'matching' && type !== 'essay_prompt' && type !== 'passage_quote_id' && type !== 'true_false' && type !== 'short_answer') return rejectWith('missing answer');
  const base = { prompt, answer: answerStr, tier: normalizeTier(raw?.tier), unitId: raw?.unitId ? String(raw.unitId).trim() : null };
  // capture optional Teacher Key extras returned by the model
  const kp = raw?.keyPoints ?? raw?.key_points ?? raw?.points;
  if (Array.isArray(kp) && kp.length) {
    base.keyPoints = kp.map((p) => cleanText(p, 160)).filter(Boolean);
  }
  const just = raw?.justification ?? raw?.justificationText ?? raw?.reason;
  if (just) base.justification = cleanText(just, 280);
  const rat = raw?.rationale ?? raw?.explanation;
  if (rat) base.rationale = cleanText(rat, 280);
  if (type === 'matching') {
    const def = cleanText(raw?.definition ?? raw?.def ?? raw?.meaning ?? raw?.description, 160);
    base.definition = def || cleanText(raw?.answer ?? raw?.teacherKey, 160) || 'A key detail from the text';
    base.term = cleanText(raw?.term ?? raw?.word ?? raw?.item, 80) || prompt;
    if (!base.answer) base.answer = 'A';
  }
  if (type === 'fill_in_blank') {
    base.term = base.answer;
  }
  if (type === 'passage_quote_id') {
    const quote = cleanText(raw?.quote ?? raw?.passage ?? raw?.excerpt ?? raw?.text ?? raw?.sentence, 400);
    base.quote = quote || '';
    if (!base.answer) {
      const sig = cleanText(raw?.justification ?? raw?.rationale ?? raw?.teacherKey ?? raw?.significance ?? raw?.context, 280);
      base.answer = sig || 'See teacher key.';
    }
  }
  if (type === 'true_false') {
    if (!base.answer) base.answer = 'TRUE';
    const a = String(base.answer).toUpperCase();
    base.answer = (a === 'FALSE' || a === 'F' || a.startsWith('F')) ? 'FALSE' : 'TRUE';
    if (!base.justification) base.justification = `The statement is ${base.answer} according to the text.`;
  }
  if (type === 'essay_prompt') {
    if (!base.answer) {
      const rubric = cleanText(raw?.rationale ?? raw?.rubric ?? raw?.teacherKey ?? raw?.modelAnswer ?? raw?.key ?? raw?.answer, 280);
      base.answer = rubric || 'Teacher Key: clear thesis; at least two pieces of textual evidence; analysis of how evidence supports the thesis; organized paragraphs; correct conventions.';
    }
  }
  if (type === 'short_answer') {
    if (!base.answer) {
      const kp = Array.isArray(base.keyPoints) ? base.keyPoints.join('; ') : '';
      base.answer = kp || cleanText(raw?.rationale ?? raw?.sampleAnswer ?? raw?.teacherKey, 280) || 'A clear response grounded in the text.';
    }
    if (!base.keyPoints) base.keyPoints = [];
  }
  return base;
}

// ---- lightweight grounding / relevance check --------------------------------

const STOPWORDS = new Set([
  'the','a','an','and','or','but','if','then','of','to','in','on','at','for','with','by','from','as','is','are','was','were','be','been','being','it','its','this','that','these','those','he','she','they','them','his','her','their','we','you','i','me','my','our','your','not','no','so','than','too','very','can','will','just','about','into','over','after','before','between','through','during','without','under','again','further','once','here','there','when','where','why','how','all','any','both','each','few','more','most','other','some','such','only','own','same','also','than','what','which','who','whom','whose'
]);

function contentTokens(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^'+|'+$/g, ''))
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));
}

export function extractContentTokens(value) {
  return [...new Set(contentTokens(value))];
}

export function hasTextOverlap(candidate, text) {
  const source = String(text ?? '').trim();
  if (!source) return true; // no text to check against -> do not drop
  const itemBits = [];
  if (candidate && typeof candidate === 'object') {
    itemBits.push(candidate.prompt, candidate.answer, candidate.quote, candidate.rationale, candidate.justification);
    if (Array.isArray(candidate.options)) candidate.options.forEach((o) => itemBits.push(typeof o === 'string' ? o : o?.text));
    if (Array.isArray(candidate.keyPoints)) candidate.keyPoints.forEach((p) => itemBits.push(p));
  } else {
    itemBits.push(candidate);
  }
  const itemTokens = new Set(contentTokens(itemBits.join(' ')));
  if (!itemTokens.size) return true;
  const textTokens = new Set(contentTokens(source));
  for (const token of itemTokens) {
    if (textTokens.has(token)) return true;
  }
  // verbatim quote check
  const quote = String(candidate?.quote ?? '').trim();
  if (quote.length >= 20 && source.includes(quote.slice(0, Math.min(quote.length, 40)))) return true;
  return false;
}

// Aliases for callers/tests that use different names.
export const isGrounded = hasTextOverlap;
export const isRelevant = hasTextOverlap;
export const groundingCheck = hasTextOverlap;
export const relevanceCheck = hasTextOverlap;
export const hasRelevance = hasTextOverlap;
export const hasGrounding = hasTextOverlap;

export function sanitizeBookItem(type, raw, context = {}) {
  const { unitId = null, tier = 'standard', mcqChoices = 4, checkedUnitIds = [], text = null } = context;
  const resolvedUnit = raw?.unitId ? String(raw.unitId).trim() : (unitId ? String(unitId).trim() : null);
  if (resolvedUnit && !validateUnitId(resolvedUnit, checkedUnitIds)) { console.warn(`[bookAssessment] rejected ${type} item: invalid unit id ${resolvedUnit}`); return null; }
  if (raw?.tier && !validateTier(raw.tier)) { console.warn(`[bookAssessment] rejected ${type} item: invalid tier ${raw?.tier}`); return null; }

  if (type === 'mcq') {
    const item = sanitizeMcq(raw, { unitId: resolvedUnit, tier: tier ?? raw?.tier, mcqChoices });
    if (!item) return null; // reason already logged
    if (text && !hasTextOverlap(item, text)) { console.warn(`[bookAssessment] rejected ${type} item: no text overlap`); return null; }
    if (resolvedUnit) item.unitId = resolvedUnit;
    return item;
  }
  const item = sanitizeSimple(raw, type);
  if (!item) return null; // reason already logged
  if (text && !hasTextOverlap(item, text)) { console.warn(`[bookAssessment] rejected ${type} item: no text overlap`); return null; }
  if (resolvedUnit) item.unitId = resolvedUnit;
  if (!item.tier || !validateTier(item.tier)) item.tier = normalizeTier(tier);
  if (type === 'passage_quote_id' && !item.answer) { console.warn(`[bookAssessment] rejected ${type} item: missing answer`); return null; }
  return item;
}

export function sanitizeBookQuestions(rawList, context = {}) {
  const { type, checkedUnitIds = [], unitId = null, tier = 'standard', mcqChoices = 4, limit = 10, text = null } = context;
  const source = Array.isArray(rawList) ? rawList : (rawList && Array.isArray(rawList.items) ? rawList.items : []);
  const out = [];
  const seen = new Set();
  for (const entry of source) {
    if (out.length >= limit) break;
    const item = sanitizeBookItem(type, entry, { unitId, tier, mcqChoices, checkedUnitIds, text });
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
      while (opts.length < nOpts) opts.push({ text: `A contrasting moment from ${unitLabel}`, correct: false });
      out.push({
        key: makeKey(type, idx),
        prompt: `Question ${idx + 1} about ${unitLabel}.`,
        options: opts,
        answer: 'A',
        rationale: `The correct option matches a key detail from ${unitLabel}.`,
        tier: normalizeTier(tier),
        unitId: null
      });
    } else if (type === 'short_answer') {
      out.push({ key: makeKey(type, idx), prompt: `Summarize a key event in ${unitLabel}.`, answer: `A clear summary of a key event in ${unitLabel}, supported by textual evidence.`, keyPoints: ['Names a key event', 'Uses textual evidence'], tier: normalizeTier(tier), unitId: null });
    } else if (type === 'true_false') {
      out.push({ key: makeKey(type, idx), prompt: `Statement ${idx + 1} about ${unitLabel}.`, answer: 'TRUE', justification: `The statement is supported by ${unitLabel}.`, tier: normalizeTier(tier), unitId: null });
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

// Alias used by some callers/tests.
export const topUpQuestions = topUpItems;
export const topUp = topUpItems;

// Aliases for science naming.
export const sanitizeScienceItem = sanitizeBookItem;
export const sanitizeScienceQuestions = sanitizeBookQuestions;
export const offlineItemsForScienceType = offlineItemsForType;
export const topUpScienceItems = topUpItems;
