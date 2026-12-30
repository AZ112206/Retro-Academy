// prompts.js — compact, strict JSON prompts for scienceAssessmentAgent (qwen3.5:4b).
// Science only. Receives real text excerpts from ONLY the selected subject/track/section
// slice so qwen3.5:4b stays grounded and fast. Pure + dependency-free.

import { windowText, SECTION_LABELS } from './validator.js';

const TIER_GUIDE = {
  standard: 'Literal recall, definitions, basic facts, single-step calculations.',
  honors: 'Application, multi-step reasoning, interpretation of data and diagrams.',
  advanced: 'AP-style analysis, experimental design, error analysis, multi-layered reasoning.'
};

const SYSTEM_RULES = [
  'You are a high-school science teacher writing assessment items from a provided textbook section.',
  'Use ONLY facts, vocab, formulas, figures, and data from the provided excerpt. Never invent content.',
  'For MCQ, every distractor must be a plausible but incorrect detail grounded in the text; never use generic placeholders.',
  'Every item MUST include a non-empty student prompt AND a complete Teacher Answer Key (answer plus rationale / keyPoints / rubric where applicable).',
  'Match the requested tier: standard = recall/single-step; honors = application/multi-step; advanced = analysis/experimental design.',
  'If a figureId is requested, it must be one of the provided figureIds.',
  'Respond with strict JSON only: {"items": [...]} — no markdown, no commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

function tierLine(tier) {
  return `Tier: ${tier} — ${TIER_GUIDE[tier] || TIER_GUIDE.standard}`;
}

// ---- row-specific settings injector ------------------------------------------------

function settingsLine({ variant, partCount, helperToggle, figureIds } = {}) {
  const parts = [];
  if (variant) parts.push(`variant: ${variant}`);
  if (partCount != null) parts.push(`parts: ${partCount}`);
  if (helperToggle !== undefined) parts.push(`helper: ${helperToggle ? 'ON' : 'OFF'}`);
  if (figureIds && figureIds.length) parts.push(`valid figureIds: ${figureIds.join(', ')}`);
  return parts.length ? `Row settings: ${parts.join('; ')}.` : '';
}

// ---- per-type JSON schemas ---------------------------------------------------------

function schemaFor(type, { mcqChoices = 4, figureIds = [], partCount = 1 } = {}) {
  const base = `Each item: {"prompt": string (non-empty student question), "answer": string (Teacher Key answer)}`;
  const figureLine = figureIds.length
    ? ` "figureId": string (must be one of: ${figureIds.join(', ')}),`
    : '';
  switch (type) {
    case 'mcq': {
      const letters = Array.from({ length: mcqChoices }, (_, i) => String.fromCharCode(65 + i));
      return `Each item: {"prompt": string, "options": [{"text": string, "correct": boolean} x ${mcqChoices}, exactly one correct], "answer": "${letters.join('" | "')}", "rationale": string (Teacher Key rationale)}. Example: {"prompt":"Which organelle is the powerhouse of the cell?","options":[{"text":"Mitochondrion","correct":true},{"text":"Nucleus","correct":false},{"text":"Ribosome","correct":false},{"text":"Cell membrane","correct":false}],"answer":"A","rationale":"Mitochondria produce ATP."}`;
    }
    case 'true_false':
      return `Each item: {"prompt": string (a statement), "answer": "TRUE" or "FALSE", "justification": string (Teacher Key justification)}. Example: {"prompt":"Mitochondria produce ATP.","answer":"TRUE","justification":"The text states mitochondria are the site of cellular respiration."}`;
    case 'matching':
      return `Each item is ONE term/definition pair: {"prompt": string (a single term from the text), "term": string (same as prompt), "definition": string (one-sentence definition grounded in the text), "answer": "A"}.`;
    case 'fill_in_blank':
      return `Each item: {"prompt": string (sentence with a blank), "answer": string (missing word/phrase), "term": string}.`;
    case 'calculation':
      return `Each item: {"prompt": string, "answer": string (numeric with units), "rationale": string (show work)}.`;
    case 'diagram_id':
      return `Each item: {"prompt": string, "figureId": string (one of: ${figureIds.join(', ') || 'none provided'}), "answer": string (label/interpretation Teacher Key)}.`;
    case 'short_answer':
      return `Each item: {"prompt": string, "answer": string (sample response), "keyPoints": [string] (Teacher Key key points)}.`;
    case 'frq':
      return `Each item: {"prompt": string, "parts": number (1-5), "answer": string (Teacher Key sample response), "keyPoints": [string]}.`;
    case 'lab_analysis':
      return `Each item: {"prompt": string, "answer": string (Teacher Key), "focus": [string] (e.g. variables, procedure, error, data)}.`;
    // ---- Biology ----
    case 'bio_punnett':
      return `Each item: {"prompt": string, "answer": string (genotype/phenotype ratios), "variant": string, "cross": string, "gametes1": [string], "gametes2": [string], "gridSize": number}.`;
    case 'bio_pedigree':
      return `Each item: {"prompt": string, "answer": string (inheritance pattern), "variant": string, "generations": number}.`;
    case 'bio_dna_pipeline':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "codons": number, "dna": string, "mrna": string, "aminoAcids": string}.`;
    case 'bio_process_order':
      return `Each item: {"prompt": string, "answer": string (ordered steps), "process": string, "processLabel": string, "steps": number, "ordered": [string], "wordBank": [string]}.`;
    case 'bio_cladogram':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "taxa": [string], "taxaCount": number, "traits": [string], "showMatrix": boolean}.`;
    case 'bio_food_web':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "nodes": [string], "nodeCount": number}.`;
    case 'bio_graph_error':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "groups": number, "data": [{name, mean, sem}], "overlap": boolean}.`;
    case 'bio_cer':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "lines": number}.`;
    // ---- Chemistry ----
    case 'chem_bohr_orbital':
      return `Each item: {"prompt": string, "answer": string, "element": string, "atomicNumber": number}.`;
    case 'chem_lewis_vsepr':
      return `Each item: {"prompt": string, "answer": string, "molecule": string, "shape": string}.`;
    case 'chem_nomenclature':
      return `Each item: {"prompt": string, "answer": string, "name": string, "formula": string}.`;
    case 'chem_equation_balance':
      return `Each item: {"prompt": string, "answer": string, "equation": string, "balanced": string}.`;
    case 'chem_stoich_bridge':
      return `Each item: {"prompt": string, "answer": string, "steps": [string]}.`;
    case 'chem_particulate':
      return `Each item: {"prompt": string, "answer": string, "scenario": string}.`;
    case 'chem_curve_graph':
      return `Each item: {"prompt": string, "answer": string, "curveType": string}.`;
    case 'chem_ice_table':
      return `Each item: {"prompt": string, "answer": string, "iceTable": string}.`;
    case 'chem_redox_cell':
      return `Each item: {"prompt": string, "answer": string, "cellParts": [string]}.`;
    case 'chem_nuclear_decay':
      return `Each item: {"prompt": string, "answer": string, "decayEquation": string}.`;
    case 'chem_cer':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "lines": number}.`;
    // ---- Physics ----
    case 'phys_motion_graph':
      return `Each item: {"prompt": string, "answer": string, "segments": number}.`;
    case 'phys_vector_canvas':
      return `Each item: {"prompt": string, "answer": string, "vectors": number}.`;
    case 'phys_fbd':
      return `Each item: {"prompt": string, "answer": string, "forces": number}.`;
    case 'phys_energy_bar':
      return `Each item: {"prompt": string, "answer": string, "snapshots": number}.`;
    case 'phys_momentum_vec':
      return `Each item: {"prompt": string, "answer": string, "objects": number}.`;
    case 'phys_torque_rigid':
      return `Each item: {"prompt": string, "answer": string, "forces": number}.`;
    case 'phys_wave_sketch':
      return `Each item: {"prompt": string, "answer": string, "harmonics": number}.`;
    case 'phys_pv_diagram':
      return `Each item: {"prompt": string, "answer": string, "processes": number}.`;
    case 'phys_field_diagram':
      return `Each item: {"prompt": string, "answer": string, "charges": number}.`;
    case 'phys_circuit':
      return `Each item: {"prompt": string, "answer": string, "resistors": number}.`;
    case 'phys_ray_diagram':
      return `Each item: {"prompt": string, "answer": string, "rays": number}.`;
    case 'phys_modern_energy':
      return `Each item: {"prompt": string, "answer": string, "energyLevels": number}.`;
    case 'phys_cer':
      return `Each item: {"prompt": string, "answer": string, "variant": string, "lines": number}.`;
    default:
      return `${base}.`;
  }
}

export function buildTypePrompt({
  type = 'mcq',
  tier = 'standard',
  unitLabel = 'the text',
  text = '',
  count = 1,
  mcqChoices = 4,
  variant = null,
  partCount = 1,
  helperToggle = false,
  figureIds = [],
  avoid = null
} = {}) {
  const excerpt = windowText(text, 1600);
  const n = Math.max(1, Math.round(Number(count) || 1));
  const base = [
    `Text section: ${unitLabel}`,
    `Excerpt: "${excerpt}"`,
    tierLine(tier),
    `Generate exactly ${n} ${SECTION_LABELS[type] || type} item(s).`,
    settingsLine({ variant, partCount, helperToggle, figureIds }),
    schemaFor(type, { mcqChoices, figureIds, partCount })
  ];
  if (avoid && (Array.isArray(avoid) ? avoid.length : String(avoid).trim())) {
    const list = Array.isArray(avoid) ? avoid : [avoid];
    base.push(`Avoid repeating questions similar to: ${list.map((x) => String(x).trim()).filter(Boolean).join(' | ')}.`);
  }
  base.push('Return strict JSON only: {"items": [ ... ]}.');
  return base.join('\n');
}

export function buildRegeneratePrompt({ type, tier, unitLabel, text, mcqChoices, variant, partCount, helperToggle, figureIds, avoid = null } = {}) {
  return buildTypePrompt({ type, tier, unitLabel, text, count: 1, mcqChoices, variant, partCount, helperToggle, figureIds, avoid });
}
