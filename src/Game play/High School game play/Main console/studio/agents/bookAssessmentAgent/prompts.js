// prompts.js — compact, strict JSON prompts for bookAssessmentAgent. Each prompt
// receives real text excerpts from ONLY the selected book & checked chapters/acts
// so qwen3.5:4b stays grounded and fast. Pure + dependency-free.

import { windowText, SECTION_LABELS } from './validator.js';

const TIER_GUIDE = {
  standard: 'Literal plot events, who-did-what, basic setting/character ID, straightforward comprehension.',
  honors: 'Character motivation, cause-and-effect, irony, conflict, theme, and key quotes.',
  advanced: 'AP Lit-style close reading, tone/diction/syntax shifts, symbolism, nuanced textual evidence, multi-layered analysis.'
};

const SYSTEM_RULES = [
  'You are a high-school English teacher writing assessment items from a provided text excerpt.',
  'Use ONLY facts, events, characters, and quotes from the provided text. Never invent content.',
  'For MCQ, every distractor must be a plausible but incorrect detail grounded in the text; never use generic placeholders.',
  'Each item must include a non-empty student prompt AND a complete Teacher Answer Key entry.',
  'Match the requested tier: standard = literal comprehension; honors = motivation/irony/theme/quotes; advanced = AP-style close reading/symbolism/analysis.',
  'Respond with strict JSON only, no markdown or commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

function tierLine(tier) {
  return `Tier: ${tier} — ${TIER_GUIDE[tier] || TIER_GUIDE.standard}`;
}

export function buildTypePrompt({ type = 'mcq', tier = 'standard', unitLabel = 'the text', text = '', count = 1, mcqChoices = 4, avoid = null } = {}) {
  const excerpt = windowText(text, 1600);
  const n = Math.max(1, Math.round(Number(count) || 1));
  const base = [
    `Text: ${unitLabel}`,
    `Excerpt: "${excerpt}"`,
    tierLine(tier),
    `Generate exactly ${n} ${SECTION_LABELS[type] || type} item(s).`
  ];

  let schema;
  switch (type) {
    case 'mcq':
      schema = `Each item: {"prompt": string, "options": [{"text": string, "correct": boolean} x ${mcqChoices}], "answer": "A".."${String.fromCharCode(64 + mcqChoices)}", "rationale": string (Teacher Key rationale)}.`;
      break;
    case 'short_answer':
      schema = `Each item: {"prompt": string, "answer": string (sample Teacher Key response), "keyPoints": [string]}.`;
      break;
    case 'true_false':
      schema = `Each item: {"prompt": string (statement), "answer": "TRUE" or "FALSE", "justification": string (Teacher Key justification)}.`;
      break;
    case 'matching':
      schema = `Each item: {"prompt": string (term), "definition": string, "term": string, "answer": string (matched letter)}.`;
      break;
    case 'fill_in_blank':
      schema = `Each item: {"prompt": string (sentence with blank), "answer": string (missing word/phrase), "term": string}.`;
      break;
    case 'passage_quote_id':
      schema = `Each item: {"quote": string (verbatim excerpt), "prompt": string, "answer": string (speaker/context/significance)}.`;
      break;
    case 'essay_prompt':
      schema = `Each item: {"prompt": string, "answer": string (Teacher Key rubric/thesis/evidence checklist)}.`;
      break;
    default:
      schema = `Each item: {"prompt": string, "answer": string}.`;
  }

  base.push(schema);
  if (avoid && (Array.isArray(avoid) ? avoid.length : String(avoid).trim())) {
    const list = Array.isArray(avoid) ? avoid : [avoid];
    base.push(`Avoid similar questions to: ${list.map((x) => String(x).trim()).filter(Boolean).join(' | ')}.`);
  }
  base.push('Return strict JSON only: {"items": [ ... ]}.');
  return base.join('\n');
}

export function buildRegeneratePrompt({ type, tier, unitLabel, text, mcqChoices, avoid = null }) {
  return buildTypePrompt({ type, tier, unitLabel, text, count: 1, mcqChoices, avoid });
}
