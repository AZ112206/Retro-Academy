// prompts.js — compact, strict JSON prompts for the textbookAgent. Injects the
// teacher's natural search query and a lightweight index of the active course's
// real sections (id, sectionNumber, title, vocab terms, formula names) so
// qwen2.5:3b returns only real section ids with a crisp one-sentence reason.
// Pure + dependency-free.

import { buildSectionIndex } from './validator.js';

const SYSTEM_RULES = [
  'You are a textbook search router for a retro high-school teacher simulator.',
  'Match the teacher query to real sections from the provided section index ONLY.',
  'Never invent section ids, chapters, or prose. Use exact section ids from the index.',
  'The reason is one crisp sentence, 24 words max.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

function compactList(list, max) {
  return (Array.isArray(list) ? list : []).slice(0, max).map((item) => String(item).slice(0, 48)).join(', ');
}

export function formatSectionLine(section) {
  const vocab = compactList(section.vocab, 6);
  const formulas = compactList(section.formulas, 5);
  const parts = [`- [id: ${section.id}] Sec. ${section.sectionNumber} — ${section.title}`];
  if (vocab) parts.push(`vocab: ${vocab}`);
  if (formulas) parts.push(`formulas: ${formulas}`);
  return parts.join(' | ');
}

export function buildSearchPrompt({ query = '', textbook = null, sections = null } = {}) {
  const index = Array.isArray(sections)
    ? sections
    : (textbook ? buildSectionIndex(textbook) : []);
  return [
    `Teacher search query: "${String(query ?? '').trim().replace(/\s+/g, ' ').slice(0, 240)}"`,
    'Pick the single best matching section id, then up to 2 runner-up section ids in order.',
    'Only use exact ids from this real section index:',
    ...index.map(formatSectionLine),
    'Respond with strict JSON only:',
    '{"sectionId":"exact section id","matchedSectionIds":["exact best id","runner up id"],"reason":"one crisp sentence why it matched"}'
  ].join('\n');
}

// ---------------------------------------------------------------------------
// ASK THE BOOK: focused answer + question prompts. Each one receives ONLY ONE
// real section so the small local model stays grounded and fast.
// ---------------------------------------------------------------------------

const PERSONA_RULES = [
  'You are a concise High-School Teacher Prep Assistant talking to a fellow teacher, never a tutor talking to a student.',
  'Never quiz the teacher or ask them to solve something first.',
  'Never use study-buddy or cheerleader filler. Never say "Great job!", "Let\'s learn together!", "You\'ve got this!", or "What do you think?".',
  'Keep the tone professional, direct, and ready for classroom use.'
];

const ANSWER_RULES = [
  'You are a concise High-School Teacher Prep Assistant talking to a fellow teacher, never a tutor talking to a student. Use ONLY the provided textbook section. Never invent facts, formulas, or definitions.',
  'Start the answer with "Sec. <number> — <title>." Then 1 short sentence using a key fact or vocab from the section.',
  'Do not talk about teaching methods. Never quiz the teacher or use study-buddy filler.',
  'Respond with strict JSON only, no markdown or commentary.'
];

const QUESTION_RULES = [
  'You are a concise High-School Teacher Prep Assistant talking to a fellow teacher, never a tutor talking to a student.',
  'You write accurate, ready-to-assign high-school quiz questions from ONE provided textbook section.',
  'Use ONLY the facts, formulas, and vocab in the section. Never invent content.',
  'Match the rigor, wording, and question style of the provided track practice problems for the given subject and track. Standard is plain, one-step conceptual work; Honors adds calculations and multi-step reasoning; Advanced uses AP-style multi-step analysis and FRQs.',
  'Keep questions and choices short. For multiple_choice give 4 choices and set "answer" to the correct lettered choice.',
  'Never quiz the teacher or address a student. Never use study-buddy filler such as praise or encouragement.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function askSystemPrompt() {
  return ANSWER_RULES.join(' ');
}

export function questionsSystemPrompt() {
  return QUESTION_RULES.join(' ');
}

function cleanInline(value, max) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function sectionDetail(section) {
  if (!section) return 'Section: (none)';
  const facts = (section.keyFacts || []).map((fact) => cleanInline(fact, 180)).filter(Boolean);
  const vocab = (section.vocab || [])
    .map((entry) => `${cleanInline(entry?.term, 60)}: ${cleanInline(entry?.definition, 120)}`)
    .filter((line) => !line.startsWith(':'));
  const formulas = (section.formulas || [])
    .map((formula) => `${cleanInline(formula?.name, 60)} (${cleanInline(formula?.equation, 60)})`)
    .filter((line) => !line.startsWith(' ('));
  const lines = [
    `Section id: ${section.id}`,
    `Section: Sec. ${section.sectionNumber} — ${section.title}`
  ];
  if (facts.length) lines.push(`Key facts: ${facts.join(' | ')}`);
  if (vocab.length) lines.push(`Vocab: ${vocab.join(' | ')}`);
  if (formulas.length) lines.push(`Formulas: ${formulas.join(' | ')}`);
  return lines.join('\n');
}

/** Focused lookup-answer prompt built from ONE real section. */
export function buildAnswerPrompt({ query = '', section = null } = {}) {
  const question = cleanInline(query, 240);
  const header = section ? `Sec. ${section.sectionNumber} — ${section.title}.` : '';
  const sampleFact = section
    ? (cleanInline((section.keyFacts || [])[0], 160) || `Uses the key facts from ${section.title}.`)
    : 'Uses the section key facts.';
  const exampleAnswer = `${header} ${sampleFact}`.replace(/\s+/g, ' ').trim().replace(/"/g, "'");
  return [
    'Answer the teacher question with facts from the section below.',
    `Teacher question: "${question}"`,
    'Rules: Start with "Sec. <number> — <title>." Then 1 sentence using a Key fact or Vocab from the section. Do not talk about teaching methods.',
    sectionDetail(section),
    'Respond with strict JSON only:',
    `{"answer":"${exampleAnswer}"}`
  ].join('\n');
}

/** Up to 3 real practice problems from the section as track style/rigor examples. */
function practiceExamples(section, max = 3) {
  return (section?.practiceProblems || [])
    .filter((problem) => problem && cleanInline(problem.prompt, 240))
    .slice(0, max)
    .map((problem) => `- [${cleanInline(problem.type, 20)} / ${cleanInline(problem.difficulty, 12)}] ${cleanInline(problem.prompt, 240)}${problem.choices?.length ? ` | choices: ${problem.choices.map((c) => cleanInline(c, 60)).join(' ; ')}` : ''} | answer: ${cleanInline(problem.answer, 120)}`);
}

/** Focused quiz-question prompt built from ONE real section. */
export function buildQuestionsPrompt({ query = '', section = null, count = 3, subject = 'phys', prefix = null, textbook = null } = {}) {
  const limit = Math.min(10, Math.max(1, Number(count) || 3));
  const sectionId = section?.id || '';
  const cleanPrefix = String(prefix || textbook?.subject || subject || 'phys').toLowerCase().replace(/[^a-z0-9]/g, '');
  const shortPrefix = cleanPrefix.startsWith('bio') ? 'bio' : (cleanPrefix.slice(0, 4) || 'phys');
  const idBase = `q-${shortPrefix}-${String(sectionId).replace(/[^a-z0-9-]/gi, '')}-`;
  const request = cleanInline(query, 240);
  const track = cleanInline(textbook?.track || (String(textbook?.gradeBand || '').toLowerCase().includes('advanced') ? 'advanced' : String(textbook?.gradeBand || '').toLowerCase().includes('standard') ? 'standard' : 'honors'), 20);
  const subjectLabel = cleanInline(textbook?.subject || subject || 'physics', 20);
  const examples = practiceExamples(section, 3);
  const rigor = subjectLabel === 'biology'
    ? 'Standard is plain-English conceptual work; Honors adds cellular processes, genetics calculations, and lab controls; Advanced uses AP Biology data analysis, chi-square, Hardy-Weinberg, water potential, and FRQs.'
    : subjectLabel === 'chemistry'
      ? 'Standard is plain-English conceptual chemistry with simple ratios; Honors adds stoichiometry, gas laws, molarity, pH calculations, and equilibrium; Advanced uses AP Chemistry quantitative analysis, experimental design, particle representations, Ksp, buffers, thermodynamics, and electrochemistry.'
      : 'Standard is plain 1-step algebra; Honors adds vectors and trig; Advanced uses AP-style multi-step reasoning and FRQs.';
  return [
    `Write ${limit} concise quiz question${limit === 1 ? '' : 's'} using ONLY the section below.`,
    `You MUST return EXACTLY ${limit} questions in the "questions" array. Do not return fewer than ${limit}.`,
    `Subject: ${subjectLabel}. Track: ${track}. Match the rigor, style, and difficulty of the practice problems below. ${rigor}`,
    `Teacher request: "${request}"`,
    sectionDetail(section),
    ...(examples.length ? ['Real practice problems from this section (style/rigor reference only):', ...examples] : []),
    `Give each question a unique id starting with "${idBase}" and set "sectionId":"${sectionId}".`,
    'Use a mix of multiple_choice and short_answer when it fits. Keep prompts under 20 words and choices under 10 words.',
    'Respond with strict JSON only:',
    `{"questions":[{"id":"${idBase}1","type":"multiple_choice","prompt":"...","choices":["A) ...","B) ...","C) ...","D) ..."],"answer":"A) ...","sectionId":"${sectionId}"},{"id":"${idBase}2","type":"short_answer","prompt":"...","answer":"...","sectionId":"${sectionId}"}]}`
  ].join('\n');
}
// ---------------------------------------------------------------------------
// CHAT / PLAN: conversational chat + structured lesson plan prompts
// ---------------------------------------------------------------------------

const CHAT_RULES = [
  ...PERSONA_RULES,
  'You are the teacher prep assistant inside a retro high-school teacher simulator. Talk to a fellow teacher: natural, warm, clear, and concise.',
  'Keep replies to 1-3 short sentences. Use a simple teaching analogy when it helps.',
  'When a section is provided, use ONLY its facts, formulas, and vocab. Never invent section ids.',
  'When the teacher asks about class or the textbook, stay grounded in the provided section if one is given.',
  'When the teacher asks something not about class, answer naturally like a helpful general assistant — chat, small talk, or general knowledge. Do not force a textbook section and do not invent section ids.',
  'Never quiz the teacher, never ask "what do you think?" or "try solving this first", and never use praise filler such as "Great job!", "Let\'s learn together!", or "You\'ve got this!".',
  'If you are not sure about a fact, say so.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function chatSystemPrompt() {
  return CHAT_RULES.join(' ');
}

export function buildChatPrompt({ query = '', section = null, history = [] } = {}) {
  const turns = (Array.isArray(history) ? history : [])
    .filter((message) => message && typeof message.content === 'string' && message.content.trim())
    .slice(-6)
    .map((message) => `${message.role === 'assistant' ? 'Book' : 'Teacher'}: ${cleanInline(message.content, 400)}`);
  const lines = [];
  if (turns.length) lines.push('Conversation so far:', ...turns);
  lines.push(`Teacher: ${cleanInline(query, 240)}`);
  if (section) {
    lines.push('Use ONLY this textbook section for facts:', sectionDetail(section));
  } else {
    lines.push('No textbook section was matched. Reply naturally as a helpful, friendly assistant. If the question is not about class, answer it directly and warmly. Do not mention section ids or force a textbook answer.');
  }
  lines.push('Respond with strict JSON only:', '{"reply":"1-3 warm, clear sentences"}');
  return lines.join('\n');
}

const PLAN_RULES = [
  ...PERSONA_RULES,
  'You write short, crisp, classroom-ready lesson plans for a fellow high-school teacher.',
  'Use ONLY the provided textbook section. Never invent section ids, facts, or formulas.',
  'Return exactly 4 timed steps named Warm-Up, Concept & Formulas, Practice, Exit Ticket.',
  'Step minutes must add up to the lesson duration.',
  'Never address a student, never quiz the teacher, and never use study-buddy filler.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function planSystemPrompt() {
  return PLAN_RULES.join(' ');
}

export function buildPlanPrompt({ query = '', section = null, duration = 45 } = {}) {
  const total = Math.min(120, Math.max(10, Math.round(Number(duration) || 45)));
  const warm = Math.max(1, Math.round(total * 0.15));
  const concept = Math.max(1, Math.round(total * 0.35));
  const practice = Math.max(1, Math.round(total * 0.35));
  const exit = Math.max(1, total - warm - concept - practice);
  const title = section ? `Sec. ${section.sectionNumber} — ${section.title}`.replace(/"/g, "'") : 'Lesson Plan';
  return [
    `Make a ${total}-minute lesson plan using ONLY the section below.`,
    `Teacher request: "${cleanInline(query, 240)}"`,
    sectionDetail(section),
    `Each step detail must use the section content. Minutes must total ${total}.`,
    'Respond with strict JSON only:',
    `{"title":"${title}","duration":${total},"sectionId":"${section?.id || ''}","steps":[{"name":"Warm-Up","minutes":${warm},"detail":"..."},{"name":"Concept & Formulas","minutes":${concept},"detail":"..."},{"name":"Practice","minutes":${practice},"detail":"..."},{"name":"Exit Ticket","minutes":${exit},"detail":"..."}]}`
  ].join('\n');
}
