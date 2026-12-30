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
  'For DIAGRAM IDENTIFICATION, ground the item strictly to the exact figureId, figureTitle, and figureCaption provided; cover exactly the requested number of callouts A, B, C...; return parts and shuffled wordBank arrays plus the complete A = part Teacher Answer Key.',
  'Write authentic high-school science questions framed directly around the scientific concept, system, equation, graph, experiment, or data (e.g., "During mitosis, which structure...", "If the net force on an object doubles...", "Which change shifts the equilibrium to the right...").',
  'NEVER use reading-comprehension phrasing such as "According to the text", "The text states", "In the passage", "Based on the excerpt", "What does the text say", or "Mentioned in the reading" in any prompt, option, or answer.',
  'The rationale or justification MUST explain the scientific reason why the answer is correct, NOT cite the text or passage.',
  'Respond with strict JSON only: {"items": [...]} — no markdown, no commentary.'
];

export function systemPrompt() {
  return SYSTEM_RULES.join(' ');
}

function tierLine(tier) {
  return `Tier: ${tier} — ${TIER_GUIDE[tier] || TIER_GUIDE.standard}`;
}

// ---- row-specific settings injector ------------------------------------------------

function settingsLine({ variant, partCount, helperToggle, figureIds, mode, wordBank } = {}) {
  const parts = [];
  if (variant) parts.push(`variant: ${variant}`);
  if (partCount != null) parts.push(`parts: ${partCount}`);
  if (helperToggle !== undefined) parts.push(`helper: ${helperToggle ? 'ON' : 'OFF'}`);
  if (figureIds && figureIds.length) parts.push(`valid figureIds: ${figureIds.join(', ')}`);
  if (mode) parts.push(`mode: ${mode}`);
  if (wordBank !== undefined && wordBank !== null) parts.push(`word bank: ${wordBank ? 'ON' : 'OFF'}`);
  return parts.length ? `Row settings: ${parts.join('; ')}.` : '';
}

const DIAGRAM_MODE_TEXT = {
  label: 'LABEL PARTS (A, B, C...)',
  identify: 'IDENTIFY STRUCTURE / PROCESS',
  interpret: 'INTERPRET GRAPH / DATA'
};

function normalizeDiagramModeName(mode) {
  const m = String(mode ?? '').trim().toLowerCase();
  if (m === 'identify' || m === 'structure' || m === 'process') return 'identify';
  if (m === 'interpret' || m === 'graph' || m === 'data') return 'interpret';
  return 'label';
}

function clampPartsCount(value) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return 4;
  return Math.max(1, Math.min(8, n));
}

// ---- per-type JSON schemas ---------------------------------------------------------

const SCIENCE_STYLE_RULE = 'Write authentic high-school science questions about the scientific concept, system, equation, graph, experiment, or data. NEVER use reading-comprehension phrasing: "According to the text", "The text states", "In the passage", "Based on the excerpt", "What does the text say", or "Mentioned in the reading". Explain the scientific reason in the rationale/justification.';

function schemaFor(type, { mcqChoices = 4, figureIds = [], partCount = 1, figureId = null, figureTitle = '', figureCaption = '', mode = null, partsCount = null, wordBank = null } = {}) {
  const base = `Each item: {"prompt": string (non-empty student question), "answer": string (Teacher Key answer)}`;
  const figureLine = figureIds.length
    ? ` "figureId": string (must be one of: ${figureIds.join(', ')}),`
    : '';
  switch (type) {
    case 'mcq': {
      const letters = Array.from({ length: mcqChoices }, (_, i) => String.fromCharCode(65 + i));
      return `Each item: {"prompt": string, "options": [{"text": string, "correct": boolean} x ${mcqChoices}, exactly one correct], "answer": "${letters.join('" | "')}", "rationale": string (Teacher Key rationale explaining the scientific reason)}. Example: {"prompt":"Which organelle is the powerhouse of the cell?","options":[{"text":"Mitochondrion","correct":true},{"text":"Nucleus","correct":false},{"text":"Ribosome","correct":false},{"text":"Cell membrane","correct":false}],"answer":"A","rationale":"Mitochondria carry out cellular respiration, which produces most of the cell's ATP."} ${SCIENCE_STYLE_RULE}`;
    }
    case 'true_false':
      return `Each item: {"prompt": string (a scientific statement), "answer": "TRUE" or "FALSE", "justification": string (Teacher Key justification explaining the scientific reason)}. Example: {"prompt":"Mitochondria produce ATP for the cell.","answer":"TRUE","justification":"Mitochondria carry out cellular respiration, which produces ATP."} ${SCIENCE_STYLE_RULE}`;
    case 'matching':
      return `Each item is ONE term/definition pair: {"prompt": string (a scientific term), "term": string (same as prompt), "definition": string (one-sentence scientific definition), "answer": "A"}.`;
    case 'fill_in_blank':
      return `Each item: {"prompt": string (sentence with a blank), "answer": string (missing word/phrase), "term": string}.`;
    case 'calculation':
      return `Each item: {"prompt": string, "answer": string (numeric with units), "rationale": string (show work)}.`;
    case 'diagram_id': {
      const n = clampPartsCount(partsCount ?? partCount);
      const lastLetter = String.fromCharCode(65 + Math.max(0, n - 1));
      const chosenFigure = String(figureId || '').trim() || (figureIds[0] || 'none provided');
      const titleText = String(figureTitle || '').trim() || chosenFigure;
      const captionText = String(figureCaption || '').trim();
      const diagramMode = normalizeDiagramModeName(mode);
      const modeText = DIAGRAM_MODE_TEXT[diagramMode];
      const bankState = wordBank === false ? 'OFF' : 'ON';
      return `Each item: {"prompt": string (grounded strictly to this diagram: ${titleText}), "figureId": "${chosenFigure}" (use exactly this figureId from: ${figureIds.join(', ') || chosenFigure}), "parts": [string x ${n}] (part names for labels A–${lastLetter} in order), "wordBank": [string x ${n}] (same part names shuffled), "answer": string (complete Teacher Key mapping: "A = ...; B = ...; ..."), "keyPoints": [string] (Teacher Key notes)}. Diagram mode: ${modeText}. Label exactly ${n} callouts (A–${lastLetter}). Word bank for student copy: ${bankState}.${captionText ? ` Diagram caption: "${captionText}".` : ''}`;
    }
    case 'short_answer':
      return `Each item: {"prompt": string, "answer": string (sample response explaining the science), "keyPoints": [string] (Teacher Key key points)}. ${SCIENCE_STYLE_RULE}`;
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
  figureId = null,
  figureTitle = '',
  figureCaption = '',
  unitId = null,
  chapterId = null,
  sectionId = null,
  mode = null,
  partsCount = null,
  wordBank = null,
  avoid = null
} = {}) {
  const excerpt = windowText(text, 1600);
  const n = Math.max(1, Math.round(Number(count) || 1));
  const base = [
    `Text section: ${unitLabel}`,
    `Excerpt: "${excerpt}"`,
    tierLine(tier),
    `Generate exactly ${n} ${SECTION_LABELS[type] || type} item(s).`,
    settingsLine({ variant, partCount, helperToggle, figureIds, mode, wordBank }),
  ];
  if (type === 'diagram_id') {
    const diagramBits = [];
    if (figureId) diagramBits.push(`figureId: ${figureId}`);
    if (figureTitle) diagramBits.push(`figureTitle: ${figureTitle}`);
    if (unitId || chapterId || sectionId) {
      diagramBits.push(`curriculum: ${[unitId, chapterId, sectionId].filter(Boolean).join(' / ')}`);
    }
    if (diagramBits.length) base.push(`Diagram context: ${diagramBits.join('; ')}.`);
  }
  base.push(schemaFor(type, { mcqChoices, figureIds, partCount, figureId, figureTitle, figureCaption, mode, partsCount, wordBank }));
  if (avoid && (Array.isArray(avoid) ? avoid.length : String(avoid).trim())) {
    const list = Array.isArray(avoid) ? avoid : [avoid];
    base.push(`Avoid repeating questions similar to: ${list.map((x) => String(x).trim()).filter(Boolean).join(' | ')}.`);
  }
  base.push('Return strict JSON only: {"items": [ ... ]}.');
  return base.join('\n');
}

export function buildRegeneratePrompt({
  type, tier, unitLabel, text, mcqChoices, variant, partCount, helperToggle, figureIds,
  figureId, figureTitle, figureCaption, unitId, chapterId, sectionId, mode, partsCount, wordBank,
  avoid = null
} = {}) {
  return buildTypePrompt({
    type, tier, unitLabel, text, count: 1, mcqChoices, variant, partCount, helperToggle, figureIds,
    figureId, figureTitle, figureCaption, unitId, chapterId, sectionId, mode, partsCount, wordBank, avoid
  });
}
