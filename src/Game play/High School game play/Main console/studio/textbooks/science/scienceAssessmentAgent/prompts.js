// prompts.js — compact, strict JSON prompts for bookAssessmentAgent. Each prompt
// receives real text excerpts from ONLY the selected book & checked chapters/acts
// so qwen3.5:4b stays grounded and fast. Pure + dependency-free.

import { windowText, SECTION_LABELS } from './validator.js';

const TIER_GUIDE = {
  standard: 'Literal definitions, basic recall, single-step calculations, straightforward comprehension.',
  honors: 'Application, multi-step reasoning, cause-and-effect, interpretation of data and diagrams.',
  advanced: 'AP-style analysis, experimental design, error analysis, multi-layered reasoning, nuanced evidence.'
};

const SYSTEM_RULES = [
  'You are a high-school science teacher writing assessment items from provided textbook sections.',
  'Use ONLY facts, vocab, formulas, figures, and data from the provided text. Never invent content.',
  'For MCQ, every distractor must be a plausible but incorrect detail grounded in the text; never use generic placeholders.',
  'Each item must include a non-empty student prompt AND a complete Teacher Answer Key entry.',
  'Match the requested tier: standard = literal recall/single-step; honors = application/multi-step; advanced = analysis/experimental design.',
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
      schema = `Each item: {"prompt": string, "options": [{"text": string, "correct": boolean} x ${mcqChoices}], "answer": "A".."${String.fromCharCode(64 + mcqChoices)}", "rationale": string (Teacher Key rationale)}. Example: {"prompt":"Who enters with Sampson?","options":[{"text":"Montague","correct":true},{"text":"Capulet","correct":false},{"text":"Benvolio","correct":false},{"text":"Tybalt","correct":false}],"answer":"A","rationale":"The text states Enter Montague and his Lady."}`;
      break;
    case 'short_answer':
      schema = `Each item: {"prompt": string, "answer": string (sample Teacher Key response), "keyPoints": [string] (Teacher Key key points)}. Example: {"prompt":"Summarize the quarrel in Act I Scene 1.","answer":"A strong response names the servant brawl and Prince Escalus's warning, citing text.","keyPoints":["Names the brawl","Cites the Prince's warning","Explains significance"]}`;
      break;
    case 'true_false':
      schema = `Each item: {"prompt": string (statement), "answer": "TRUE" or "FALSE", "justification": string (Teacher Key justification)}. Example: {"prompt":"Sampson says a dog of the house of Montague moves him.","answer":"TRUE","justification":"The statement restates Sampson's line directly from the text."}`;
      break;
    case 'matching':
      schema = `Each item is ONE term/definition pair: {"prompt": string (a single concrete term from the text), "definition": string (one-sentence definition grounded in the text), "term": string (same as prompt), "answer": "A"}. Example: {"prompt":"Montague","definition":"Head of the Montague house who enters with his wife.","term":"Montague","answer":"A"}`;
      break;
    case 'fill_in_blank':
      schema = `Each item: {"prompt": string (sentence with blank), "answer": string (missing word/phrase Teacher Key), "term": string}. Example: {"prompt":"Fill in the blank: A dog of the house of ____________ moves me.","answer":"Montague","term":"Montague"}`;
      break;
    case 'calculation':
      schema = `Each item: {"prompt": string, "answer": string (numeric with units Teacher Key), "rationale": string}. Example: {"prompt":"Calculate the speed if distance=10m and time=2s.","answer":"5 m/s","rationale":"v=d/t=10/2=5."}`;
      break;
    case 'diagram_id':
      schema = `Each item: {"prompt": string, "figureId": string (must be one of provided figureIds), "answer": string (label/interpretation Teacher Key)}. Example: {"prompt":"Label part A of the diagram.","figureId":"fig-1","answer":"Nucleus"}`;
      break;
    case 'frq':
      schema = `Each item: {"prompt": string, "parts": number (1-5), "answer": string (Teacher Key sample response), "keyPoints": [string]}. Example: {"prompt":"Explain photosynthesis.","parts":3,"answer":"A complete response covers inputs, process, outputs.","keyPoints":["names inputs","describes process","states outputs"]}`;
      break;
    case 'lab_analysis':
      schema = `Each item: {"prompt": string, "answer": string (Teacher Key), "focus": [string]}. Example: {"prompt":"Identify IV, DV, and control.","answer":"IV=..., DV=..., control=...","focus":["variables"]}`;
      break;
    case 'passage_quote_id':
      schema = `Each item: {"quote": string (verbatim excerpt from the text, 1-3 sentences), "prompt": string, "answer": string (speaker/context/significance Teacher Key)}. Example: {"quote":"A dog of the house of Montague moves me.","prompt":"Identify the speaker and explain the significance.","answer":"Sampson; it shows the servant-level feud between the houses."}`;
      break;
    case 'essay_prompt':
      schema = `Each item: {"prompt": string, "answer": string (Teacher Key rubric/thesis/evidence checklist)}. Example: {"prompt":"Analyze how Act I Scene 1 establishes the feud between the Montagues and Capulets.","answer":"Teacher Key: clear thesis about the feud; at least two pieces of textual evidence; analysis of how servants embody the conflict; organized paragraphs; correct conventions."}`;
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