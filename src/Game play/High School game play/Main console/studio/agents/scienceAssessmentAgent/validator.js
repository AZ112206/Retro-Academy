// validator.js — strict output contract for scienceAssessmentAgent (qwen3.5:4b).
// Pure + dependency-free (importable from node tests and the browser). Every LLM reply
// is normalized here so hallucinated figure ids, invalid tiers, empty prompts/answers,
// and placeholder distractors can never reach the paper. When the LLM is offline or
// returns unusable JSON, deterministic offline builders built from the actual loaded
// section text top up the shortfall so GENERATE always hits the requested count.

import diagramFigureIndex from './reference/diagram_figure_index.json' with { type: 'json' };

export const TIER_TRACKS = ['standard', 'honors', 'advanced'];

// All 41 science question types: 9 base + 8 bio_* + 11 chem_* + 13 phys_*.
export const SECTION_IDS = [
  'mcq', 'true_false', 'matching', 'fill_in_blank', 'calculation', 'diagram_id',
  'short_answer', 'frq', 'lab_analysis',
  'bio_punnett', 'bio_pedigree', 'bio_dna_pipeline', 'bio_process_order',
  'bio_cladogram', 'bio_food_web', 'bio_graph_error', 'bio_cer',
  'chem_bohr_orbital', 'chem_lewis_vsepr', 'chem_nomenclature', 'chem_equation_balance',
  'chem_stoich_bridge', 'chem_particulate', 'chem_curve_graph', 'chem_ice_table',
  'chem_redox_cell', 'chem_nuclear_decay', 'chem_cer',
  'phys_motion_graph', 'phys_vector_canvas', 'phys_fbd', 'phys_energy_bar',
  'phys_momentum_vec', 'phys_torque_rigid', 'phys_wave_sketch', 'phys_pv_diagram',
  'phys_field_diagram', 'phys_circuit', 'phys_ray_diagram', 'phys_modern_energy',
  'phys_cer'
];

export const SECTION_LABELS = {
  mcq: 'MCQ', true_false: 'TRUE / FALSE', matching: 'MATCHING', fill_in_blank: 'FILL-IN-THE-BLANK',
  calculation: 'CALCULATION', diagram_id: 'DIAGRAM IDENTIFICATION', short_answer: 'SHORT ANSWER',
  frq: 'FREE RESPONSE (FRQ)', lab_analysis: 'LAB ANALYSIS',
  bio_punnett: 'PUNNETT GRID', bio_pedigree: 'PEDIGREE ANALYZER', bio_dna_pipeline: 'DNA → mRNA → PROTEIN',
  bio_process_order: 'PROCESS ORDERING', bio_cladogram: 'CLADOGRAM BUILDER', bio_food_web: 'FOOD WEB / ARROWS',
  bio_graph_error: 'GRAPH & ERROR BARS', bio_cer: 'CER RESPONSE',
  chem_bohr_orbital: 'BOHR / ORBITAL DIAGRAM', chem_lewis_vsepr: 'LEWIS DOT & VSEPR',
  chem_nomenclature: 'NOMENCLATURE (NAME ↔ FORMULA)', chem_equation_balance: 'EQUATION BALANCER',
  chem_stoich_bridge: 'STOICHIOMETRY / UNIT BRIDGE', chem_particulate: 'PARTICULATE BEAKER DRAWING',
  chem_curve_graph: 'CURVES & GRAPHS', chem_ice_table: 'ICE TABLE / EQUILIBRIUM',
  chem_redox_cell: 'REDOX / GALVANIC CELL', chem_nuclear_decay: 'NUCLEAR DECAY & HALF-LIFE', chem_cer: 'CER & ERROR ANALYSIS',
  phys_motion_graph: 'MOTION GRAPH SKETCHING', phys_vector_canvas: 'VECTOR / COMPONENT CANVAS',
  phys_fbd: 'FREE-BODY DIAGRAM (FBD)', phys_energy_bar: 'ENERGY BAR CHART (LOL)',
  phys_momentum_vec: 'MOMENTUM / COLLISION DIAGRAM', phys_torque_rigid: 'EXTENDED FBD / TORQUE & ROTATION',
  phys_wave_sketch: 'WAVE / STANDING WAVE SKETCH', phys_pv_diagram: 'PV DIAGRAM / THERMO CURVES',
  phys_field_diagram: 'ELECTRIC / MAGNETIC FIELDS', phys_circuit: 'CIRCUIT DIAGRAM BUILDER',
  phys_ray_diagram: 'OPTICS RAY DIAGRAM', phys_modern_energy: 'ATOMIC ENERGY-LEVEL TRANSITIONS',
  phys_cer: 'CER & ERROR ANALYSIS'
};

const PLACEHOLDER_OPTIONS = [
  'Correct application of the concept',
  'Close, but confuses cause with correlation',
  'Describes a related but different concept',
  'Correct definition, wrong context',
  'Not supported by the evidence'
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
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;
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

// Remove English reading-comprehension phrasing that qwen3.5:4b might copy.
// Keeps the scientific question content and capitalizes the new first letter.
const ENGLISH_LEADING_RE = /^(?:(?:according to|as (?:stated|mentioned|shown|noted|described) in|based on|in)\s+(?:the\s+)?(?:text|passage|excerpt|reading|article|source)|(?:the|this)\s+(?:text|passage|excerpt|reading|article)\s+(?:states|says|mentions|notes|explains|shows|indicates|describes)(?:\s+that)?|mentioned in\s+(?:the\s+)?(?:text|passage|excerpt|reading|article)|from\s+(?:the\s+)?(?:text|passage|excerpt|reading|article))\b[\s,:;\-—–]*/i;
const ENGLISH_INLINE_RE = /\s*(?:,\s*)?(?:according to|as (?:stated|mentioned|shown|noted|described) in|based on)\s+(?:the\s+)?(?:text|passage|excerpt|reading|article|source)\b/gi;
const ENGLISH_REPORTING_RE = /\b(?:the|this)\s+(?:text|passage|excerpt|reading|article)\s+(?:states|says|mentions|notes|explains|shows|indicates|describes)(?:\s+that)?\s*/gi;

export function stripEnglishPhrasing(value) {
  let s = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  let changed = false;
  // Special case: turn "What does the text say about X?" into a real science question.
  const special = s.replace(/^what does\s+(?:the\s+)?(?:text|passage|excerpt|reading|article)\s+(?:say|state|mention|describe)\s+about\s+(.+?)\??$/i, (m, topic) => `Which statement best describes ${topic}?`);
  if (special !== s) { s = special; changed = true; }
  for (let i = 0; i < 3; i += 1) {
    const next = s.replace(ENGLISH_LEADING_RE, '').trim();
    if (next === s) break;
    s = next;
    changed = true;
  }
  let next = s.replace(ENGLISH_INLINE_RE, ' ').replace(ENGLISH_REPORTING_RE, ' ');
  if (next !== s) { s = next; changed = true; }
  next = s.replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/^[,;:\-—–\s]+/, '').trim();
  if (next !== s) { s = next; changed = true; }
  if (changed) s = s.replace(/^([^A-Za-z0-9]*)([a-z])/, (m, prefix, ch) => `${prefix}${ch.toUpperCase()}`);
  return s;
}

function cleanPrompt(value, max = 240) {
  return stripEnglishPhrasing(value).slice(0, max).trim();
}

function cleanScienceText(value, max = 280) {
  return stripEnglishPhrasing(value).slice(0, max).trim();
}

function makeKey(sectionId, index) {
  return `${sectionId}-${index + 1}`;
}

// ---- figure validation for diagram_id ------------------------------------------

/** Look up a section entry in the bundled diagram_figure_index.json. */
export function getDiagramFigureIndexEntry(subject, track, sectionId, index = diagramFigureIndex) {
  const subjectKey = String(subject ?? '').trim().toLowerCase();
  const trackKey = String(track ?? 'standard').trim().toLowerCase() || 'standard';
  const entry = index?.[subjectKey]?.[trackKey]?.[String(sectionId ?? '').trim()];
  return entry && typeof entry === 'object' ? entry : null;
}

/** Collect the valid figureIds for the checked sections from diagram_figure_index.json. */
export function getScopeFigureIds(subject, track, sectionIds = [], index = diagramFigureIndex) {
  const out = [];
  const seen = new Set();
  const ids = Array.isArray(sectionIds) ? sectionIds : [];
  ids.forEach((sectionId) => {
    const id = String(sectionId ?? '').trim();
    if (!id) return;
    const entry = getDiagramFigureIndexEntry(subject, track, id, index);
    (entry?.figureIds || []).forEach((fid) => {
      if (fid && !seen.has(fid)) {
        seen.add(fid);
        out.push(fid);
      }
    });
  });
  return out;
}

/** Resolve a diagram figure id against the valid scope figureIds. Falls back to the
 *  first valid figureId in scope if the LLM hallucinated one; '' if scope is empty. */
export function resolveFigureId(rawFigureId, validFigureIds = []) {
  const valid = Array.isArray(validFigureIds) ? validFigureIds.filter(Boolean) : [];
  const candidate = String(rawFigureId ?? '').trim();
  if (candidate && valid.includes(candidate)) return candidate;
  return valid.length ? valid[0] : '';
}

/** Validate a diagram_id item's figureId against the checked scope. */
export function sanitizeFigureId(raw, validFigureIds = []) {
  const resolved = resolveFigureId(raw?.figureId, validFigureIds);
  return { figureId: resolved };
}

export const DIAGRAM_MODES = ['label', 'identify', 'interpret'];

export function normalizeDiagramMode(mode) {
  const value = String(mode ?? '').trim().toLowerCase();
  if (value === 'identify' || value === 'structure' || value === 'process') return 'identify';
  if (value === 'interpret' || value === 'graph' || value === 'data') return 'interpret';
  return 'label';
}

function clampDiagramParts(value, fallback = 4) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(8, n));
}

function cleanNameList(list, max = 8) {
  if (!Array.isArray(list)) return [];
  return list
    .map((entry) => cleanText(typeof entry === 'string' ? entry : (entry?.name ?? entry?.label ?? entry?.part ?? ''), 80))
    .filter(Boolean)
    .slice(0, max);
}

function diagramLetter(index) {
  return String.fromCharCode(65 + index);
}

export function diagramAnswerKey(parts = []) {
  return (Array.isArray(parts) ? parts : [])
    .map((part, i) => `${diagramLetter(i)} = ${cleanText(part, 80)}`)
    .filter((line) => !line.endsWith('= '))
    .join('; ');
}

// ---- text helpers ----------------------------------------------------------------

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

  try {
    const fs = await import('node:fs/promises');
    const pathMod = await import('node:path');
    const relative = textFile.replace(/^\//, '');
    const candidates = [
      pathMod.join(globalThis.process?.cwd?.() || '.', 'public', relative),
      pathMod.join(globalThis.process?.cwd?.() || '.', relative),
      pathMod.join(globalThis.process?.cwd?.() || '.', 'src', 'Game play', 'High School game play', 'Main console', relative)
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

// ---- offline fallback items for all 41 types -------------------------------------

const BIO_PROCESS_OPTIONS = [
  { value: 'mitosis', label: 'Mitosis (PMAT)' },
  { value: 'meiosis', label: 'Meiosis I & II' },
  { value: 'cellular_respiration', label: 'Cellular Respiration' },
  { value: 'protein_secretion', label: 'Protein Secretion' },
  { value: 'signal_transduction', label: 'Signal Transduction' },
  { value: 'nitrogen_cycle', label: 'Nitrogen Cycle' }
];

const PROCESS_BANK = {
  mitosis: ['G1 — cell grows and prepares for DNA replication', 'S — DNA replicates', 'G2 — cell prepares for division', 'Prophase — chromosomes condense, spindle forms', 'Metaphase — chromosomes align at the equator', 'Anaphase — sister chromatids separate', 'Telophase — nuclear envelopes reform', 'Cytokinesis — cytoplasm divides'],
  meiosis: ['Prophase I — homologous chromosomes pair and cross over', 'Metaphase I — homologous pairs align at the equator', 'Anaphase I — homologous chromosomes separate', 'Telophase I — two haploid cells form', 'Prophase II — spindle forms in each cell', 'Metaphase II — chromosomes align in each cell', 'Anaphase II — sister chromatids separate', 'Telophase II — four haploid nuclei form'],
  cellular_respiration: ['Glycolysis splits glucose into 2 pyruvate', 'Pyruvate oxidation forms acetyl-CoA', 'Citric acid cycle produces NADH and FADH2', 'Electron transport chain pumps H+ ions', 'Chemiosmosis drives ATP synthase', 'Oxygen accepts electrons to form water', 'NAD+ and FAD are regenerated', 'Net yield is about 30–32 ATP in eukaryotes'],
  protein_secretion: ['DNA is transcribed to mRNA in the nucleus', 'mRNA exits through a nuclear pore', 'Ribosome translates protein on rough ER', 'Protein folds in the ER lumen', 'Vesicle buds from the ER', 'Vesicle fuses with the Golgi apparatus', 'Golgi modifies and sorts the protein', 'Secretory vesicle fuses with the membrane'],
  signal_transduction: ['Ligand binds to a receptor', 'Receptor changes shape', 'G protein is activated', 'Enzyme produces a second messenger', 'Protein kinase cascade amplifies the signal', 'Target protein is activated', 'Cellular response occurs', 'Phosphatase deactivates the signal'],
  nitrogen_cycle: ['Atmospheric nitrogen gas (N2) is present', 'Nitrogen-fixing bacteria convert N2 to ammonia/ammonium', 'Nitrifying bacteria convert ammonium to nitrite', 'Nitrifying bacteria convert nitrite to nitrate', 'Plants absorb nitrate and ammonium from soil', 'Animals eat plants and incorporate nitrogen', 'Decomposers return nitrogen to ammonia', 'Denitrifying bacteria return N2 to the atmosphere']
};

const CODON_PAIRS = [
  { dna: 'TAC', mrna: 'AUG', aa: 'Met' }, { dna: 'AAA', mrna: 'UUU', aa: 'Phe' },
  { dna: 'TTT', mrna: 'AAA', aa: 'Lys' }, { dna: 'AAC', mrna: 'UUG', aa: 'Leu' },
  { dna: 'ACC', mrna: 'UGG', aa: 'Trp' }, { dna: 'CGA', mrna: 'GCU', aa: 'Ala' },
  { dna: 'GGA', mrna: 'CCU', aa: 'Pro' }, { dna: 'CTG', mrna: 'GAC', aa: 'Asp' },
  { dna: 'CCG', mrna: 'GGC', aa: 'Gly' }, { dna: 'GAA', mrna: 'CUU', aa: 'Leu' },
  { dna: 'TTG', mrna: 'AAC', aa: 'Asn' }, { dna: 'CAC', mrna: 'GUG', aa: 'Val' }
];
const MINI_CODON_CHART_NOTE = 'AUG = Met · UUU = Phe · AAA = Lys · UUG = Leu · UGG = Trp · GCU = Ala · CCU = Pro · GAC = Asp · GGC = Gly · CUU = Leu · AAC = Asn · GUG = Val';

const CLADOGRAM_BANK = {
  4: { taxa: ['Amoeba', 'Moss', 'Fern', 'Pine'], traits: ['Multicellular', 'Vascular tissue', 'Seeds', 'Flowers'], answer: 'Outgroup: Amoeba. Moss diverges first; Fern and Pine are sister taxa in the vascular/seed clade.' },
  5: { taxa: ['Amoeba', 'Sponge', 'Jellyfish', 'Earthworm', 'Beetle'], traits: ['Tissues', 'Radial symmetry', 'Bilateral symmetry', 'Segmented body'], answer: 'Outgroup: Amoeba. Sponge diverges first; Jellyfish is sister to the Earthworm + Beetle clade.' },
  6: { taxa: ['Amoeba', 'Moss', 'Fern', 'Pine', 'Beetle', 'Frog'], traits: ['Multicellular', 'Vascular tissue', 'Seeds', 'Legs', 'Vertebrae'], answer: 'Outgroup: Amoeba. Moss is the first plant branch; Fern and Pine form a clade; Beetle and Frog share the most recent animal clade.' }
};

const FOOD_WEB_BANKS = {
  arrows: [
    { nodes: ['Sun', 'Grass', 'Grasshopper', 'Frog', 'Snake', 'Hawk', 'Bacteria', 'Fungi'], chain: 'Sun → Grass → Grasshopper → Frog → Snake → Hawk' },
    { nodes: ['Algae', 'Zooplankton', 'Small Fish', 'Large Fish', 'Osprey', 'Decomposers', 'Bacteria', 'Fungi'], chain: 'Algae → Zooplankton → Small Fish → Large Fish → Osprey' }
  ],
  pyramid: [
    { nodes: ['Producers', 'Primary consumers', 'Secondary consumers', 'Tertiary consumers', 'Apex predators', 'Decomposers'], chain: 'Producers 100% → primary consumers 10% → secondary consumers 1% → tertiary consumers 0.1%' }
  ],
  feedback: [
    { nodes: ['Grass', 'Rabbit', 'Fox', 'Disease', 'Hunting', 'Food supply'], chain: 'Grass → Rabbit → Fox; more grass increases rabbits, and more foxes reduce rabbits' }
  ]
};

const CER_BANK = {
  cer: [
    { prompt: 'A student claims that enzyme activity stops when pH changes. Explain why using evidence from the graph.', answer: 'CLAIM: Changing pH reduces enzyme activity. EVIDENCE: Activity peaks at the optimum pH and falls on both sides. REASONING: pH changes the enzyme shape, so fewer substrate molecules fit the active site.' },
    { prompt: 'A plant is placed in a high-salt solution. State whether it will gain or lose water and explain why.', answer: 'CLAIM: The plant cell will lose water. EVIDENCE: The external solution has higher solute concentration. REASONING: Water moves by osmosis from higher water potential to lower water potential.' }
  ],
  iv_dv: [
    { prompt: 'Identify the independent variable, dependent variable, and two controls in an experiment testing light intensity on photosynthesis.', answer: 'IV: light intensity. DV: oxygen bubbles produced. Controls: same water temperature, same plant species, same CO2 supply.' }
  ],
  null_error: [
    { prompt: 'Write a null hypothesis and one source of experimental error for a trial measuring pulse rate before and after exercise.', answer: 'NULL HYPOTHESIS: Exercise has no effect on pulse rate. ERROR: The pulse may be counted late or the subject may be excited before the baseline reading.' }
  ]
};

const PUNNETT_BANK = {
  monohybrid: [
    { cross: 'Aa × Aa', gametes1: ['A', 'a'], gametes2: ['A', 'a'], answer: 'Genotypes 1 AA : 2 Aa : 1 aa; phenotypes 3 dominant : 1 recessive.' },
    { cross: 'AA × aa', gametes1: ['A', 'A'], gametes2: ['a', 'a'], answer: 'All offspring Aa — 100% heterozygous dominant phenotype.' },
    { cross: 'Aa × aa', gametes1: ['A', 'a'], gametes2: ['a', 'a'], answer: 'Genotypes 1 Aa : 1 aa; phenotypes 1 dominant : 1 recessive.' }
  ],
  dihybrid: [
    { cross: 'AaBb × AaBb', gametes1: ['AB', 'Ab', 'aB', 'ab'], gametes2: ['AB', 'Ab', 'aB', 'ab'], answer: 'Phenotypes 9 A_B_ : 3 A_bb : 3 aaB_ : 1 aabb.' },
    { cross: 'AaBb × aabb', gametes1: ['AB', 'Ab', 'aB', 'ab'], gametes2: ['ab', 'ab', 'ab', 'ab'], answer: 'Genotypes 1 AaBb : 1 Aabb : 1 aaBb : 1 aabb; phenotypes 1 : 1 : 1 : 1.' }
  ],
  sex_linked: [
    { cross: 'X^A X^a × X^A Y', gametes1: ['X^A', 'X^a'], gametes2: ['X^A', 'Y'], answer: 'Females 1 X^A X^A : 1 X^A X^a; males 1 X^A Y : 1 X^a Y.' },
    { cross: 'X^A X^A × X^a Y', gametes1: ['X^A', 'X^A'], gametes2: ['X^a', 'Y'], answer: 'Females all X^A X^a carriers; males all X^A Y unaffected.' }
  ],
  incomplete: [
    { cross: 'C^R C^R × C^W C^W', gametes1: ['C^R', 'C^R'], gametes2: ['C^W', 'C^W'], answer: 'All offspring C^R C^W — intermediate or codominant phenotype.' },
    { cross: 'C^R C^W × C^R C^W', gametes1: ['C^R', 'C^W'], gametes2: ['C^R', 'C^W'], answer: '1 C^R C^R : 2 C^R C^W : 1 C^W C^W — 1 : 2 : 1 phenotype ratio.' }
  ]
};

const PEDIGREE_BANK = {
  random: [
    { prompt: 'The trait skips generations, and affected children can have unaffected parents.', answer: 'Most likely autosomal recessive: carriers are unaffected, and affected offspring can appear in any generation.' },
    { prompt: 'Every affected child has at least one affected parent, and males and females are affected equally.', answer: 'Most likely autosomal dominant: the trait appears in every generation and does not skip generations.' },
    { prompt: 'Mothers who are carriers pass the trait mostly to sons.', answer: 'Most likely X-linked recessive: no father-to-son transmission, and affected males are more common.' }
  ],
  autosomal_recessive: [{ prompt: 'Unaffected parents have an affected child, and the trait appears in both sexes.', answer: 'Autosomal recessive: both parents are carriers (Aa), and affected children are aa.' }],
  autosomal_dominant: [{ prompt: 'The trait appears in every generation, with affected males and females having affected parents.', answer: 'Autosomal dominant: affected individuals have at least one dominant allele (A_).' }],
  x_linked_recessive: [{ prompt: 'The trait appears mostly in males and is passed from carrier mothers to sons.', answer: 'X-linked recessive: carrier mothers are X^A X^a and affected males are X^a Y.' }]
};

function seededRng(seedText) {
  let state = 2166136261;
  const text = String(seedText || '');
  for (let i = 0; i < text.length; i += 1) {
    state ^= text.charCodeAt(i);
    state = Math.imul(state, 16777619);
  }
  state >>>= 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
const pick = (list, rng) => list[Math.floor(rng() * list.length) % list.length];

function shuffleDeterministic(list, seedText) {
  const out = Array.isArray(list) ? [...list] : [];
  const rng = seededRng(seedText);
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function offlineItemsForType({
  type = 'mcq',
  count = 1,
  unitLabel = 'the text',
  text = '',
  tier = 'standard',
  mcqChoices = 4,
  variant = null,
  partCount = 1,
  helperToggle = false,
  figureIds = [],
  figureId = null,
  figureTitle = '',
  figureCaption = '',
  mode = null,
  partsCount = null,
  wordBankOn = null,
  unitId = null,
  chapterId = null,
  sectionId = null
} = {}) {
  const sentences = extractSentences(text);
  const pickSentence = (i) => sentences.length ? sentences[i % sentences.length] : `a key concept in ${unitLabel}`;
  const short = (i) => cleanText(pickSentence(i), 90);
  const items = [];
  const n = Math.max(1, Math.round(Number(count) || 1));
  const t = normalizeTier(tier);
  const validFigures = Array.isArray(figureIds) ? figureIds.filter(Boolean) : [];
  const resolvedFigureId = resolveFigureId(figureId, validFigures);
  const rng = seededRng(`${unitLabel}|${type}|${count}`);

  for (let i = 0; i < n; i += 1) {
    const sentence = short(i);
    const key = makeKey(type, i);
    let item = null;
    switch (type) {
      case 'mcq': {
        const correctText = sentence || `A key detail from ${unitLabel}`;
        const others = sentences.map((s) => cleanText(s, 90)).filter((s) => s && s !== correctText);
        const options = [{ text: correctText, correct: true }];
        for (let j = 1; j < mcqChoices; j += 1) {
          options.push({ text: others[(i + j - 1) % Math.max(1, others.length)] || `A different scientific process in ${unitLabel}`, correct: false });
        }
        const seenOpts = new Set();
        for (const opt of options) {
          if (seenOpts.has(opt.text)) opt.text = `${opt.text} (${unitLabel})`;
          seenOpts.add(opt.text);
        }
        item = { key, prompt: `Which statement correctly describes ${unitLabel}? (Item ${i + 1})`, options, answer: 'A', rationale: `The correct option matches the scientific principle in ${unitLabel}.`, tier, unitLabel };
        break;
      }
      case 'short_answer':
        item = { key, prompt: `Explain the most important scientific idea in ${unitLabel} in 2-3 sentences.`, answer: `A strong response names a key idea from ${unitLabel} (e.g., "${sentence || 'a key point'}") and explains its significance.`, keyPoints: ['Names a key idea', 'Uses scientific evidence', 'Explains significance'], tier, unitLabel };
        break;
      case 'true_false':
        item = { key, prompt: `"${sentence || `A key concept applies in ${unitLabel}`}" is a true scientific statement about ${unitLabel}.`, answer: 'TRUE', justification: `This statement follows the scientific evidence in ${unitLabel}.`, tier, unitLabel };
        break;
      case 'matching':
        item = { key, prompt: `Term ${i + 1}`, term: `Term ${i + 1}`, definition: sentence || `A key term from ${unitLabel}`, answer: String.fromCharCode(65 + (i % 26)), tier, unitLabel };
        break;
      case 'fill_in_blank': {
        const word = (sentence.split(/\s+/)[0] || 'word').replace(/[^a-zA-Z']/g, '') || 'word';
        item = { key, prompt: `Fill in the blank with a key word from ${unitLabel}: ____________.`, answer: word, term: word, tier, unitLabel };
        break;
      }
      case 'calculation':
        item = { key, prompt: `Solve a calculation based on ${unitLabel} (item ${i + 1}).`, answer: '42', rationale: 'Show work and include units.', tier, unitLabel };
        break;
      case 'diagram_id': {
        const diagramMode = normalizeDiagramMode(mode);
        const countParts = clampDiagramParts(partsCount ?? partCount, 4);
        const title = cleanText(figureTitle || resolvedFigureId || 'the diagram', 140);
        const baseNames = ['Primary structure', 'Secondary structure', 'Key part', 'Supporting part', 'Outer layer', 'Inner region', 'Process step', 'Label target'];
        const parts = baseNames.slice(0, countParts);
        const wordBank = shuffleDeterministic(parts, `${unitLabel}|${resolvedFigureId}|${i}`);
        const lastLetter = diagramLetter(parts.length - 1);
        const prompt = diagramMode === 'identify'
          ? `Identify the structure or process shown in ${title} from ${unitLabel}.`
          : diagramMode === 'interpret'
            ? `Interpret the graph or data shown in ${title} from ${unitLabel}.`
            : `Label parts A–${lastLetter} on the diagram: ${title} from ${unitLabel}.`;
        item = {
          key,
          prompt,
          figureId: resolvedFigureId,
          figureTitle: title,
          figureCaption: cleanText(figureCaption || sentence, 320),
          parts,
          partsCount: parts.length,
          wordBank,
          wordBankOn: wordBankOn === null || wordBankOn === undefined ? true : Boolean(wordBankOn),
          mode: diagramMode,
          unitId: unitId ? String(unitId).trim() : null,
          chapterId: chapterId ? String(chapterId).trim() : null,
          sectionId: sectionId ? String(sectionId).trim() : null,
          answer: diagramAnswerKey(parts),
          answerKey: diagramAnswerKey(parts),
          keyPoints: [`Ground each label to the diagram caption for ${title}.`],
          tier,
          unitLabel
        };
        break;
      }
      case 'frq':
        item = { key, prompt: `Explain a concept from ${unitLabel} in detail.`, parts: Math.max(1, Math.min(3, partCount || 3)), answer: `A complete response names the concept, gives evidence, and explains significance for ${unitLabel}.`, keyPoints: ['Names the concept', 'Cites evidence', 'Explains significance'], tier, unitLabel };
        break;
      case 'lab_analysis':
        item = { key, prompt: `Analyze the lab variables and conclusion for ${unitLabel}.`, answer: 'IV/DV identified; conclusion supported by data.', focus: ['variables', 'procedure', 'error', 'data'], tier, unitLabel };
        break;
      // ---- Biology ----
      case 'bio_punnett': {
        const v = variant || 'monohybrid';
        const bank = PUNNETT_BANK[v] || PUNNETT_BANK.monohybrid;
        const entry = pick(bank, rng);
        item = { key, prompt: `Complete the Punnett square for ${entry.cross} (${v}).`, answer: entry.answer, variant: v, cross: entry.cross, gametes1: entry.gametes1, gametes2: entry.gametes2, gridSize: v === 'dihybrid' ? 4 : 2, tier, unitLabel };
        break;
      }
      case 'bio_pedigree': {
        const v = variant || 'random';
        const bank = PEDIGREE_BANK[v] || PEDIGREE_BANK.random;
        const entry = pick(bank, rng);
        const generations = Math.max(3, Math.min(4, partCount || 3));
        item = { key, prompt: `Analyze the ${generations}-generation pedigree. ${entry.prompt}`, answer: entry.answer, variant: v, generations, tier, unitLabel };
        break;
      }
      case 'bio_dna_pipeline': {
        const v = variant || 'central_dogma';
        const codons = Math.max(3, Math.min(6, partCount || 4));
        const selected = Array.from({ length: codons }, (_, idx) => (v === 'central_dogma' && idx === 0 ? CODON_PAIRS[0] : pick(CODON_PAIRS, rng)));
        const dna = selected.map((e) => e.dna).join(' ');
        const mrna = selected.map((e) => e.mrna).join(' ');
        const aminoAcids = selected.map((e) => e.aa).join(' - ');
        let answer = `mRNA (5'→3'): ${mrna}. Amino acids: ${aminoAcids}.`;
        if (v === 'replication') {
          const complement = dna.replace(/[ATCG]/g, (b) => ({ A: 'T', T: 'A', C: 'G', G: 'C' }[b]));
          answer = `Complementary DNA (5'→3'): ${complement}`;
        } else if (v === 'transcription') {
          answer = `mRNA (5'→3'): ${mrna}`;
        } else if (v === 'mutation') {
          answer = `Point mutation: mRNA would be ${mrna}; amino acids: ${aminoAcids}.`;
        }
        item = { key, prompt: `Complete the ${v} pipeline for ${codons} codons.`, answer, variant: v, codons, dna, mrna, aminoAcids, codonChart: MINI_CODON_CHART_NOTE, tier, unitLabel };
        break;
      }
      case 'bio_process_order': {
        const process = variant || 'mitosis';
        const label = (BIO_PROCESS_OPTIONS.find((o) => o.value === process) || BIO_PROCESS_OPTIONS[0]).label;
        const steps = Math.max(4, Math.min(8, partCount || 5));
        const ordered = (PROCESS_BANK[process] || PROCESS_BANK.mitosis).slice(0, steps);
        item = { key, prompt: `Number the steps of ${label} in the correct order.`, answer: ordered.map((s, idx) => `${idx + 1}. ${s}`).join(' · '), process, processLabel: label, steps: ordered.length, ordered, wordBank: [...ordered], tier, unitLabel };
        break;
      }
      case 'bio_cladogram': {
        const v = variant || 'trait_table';
        const taxaCount = Math.max(4, Math.min(6, partCount || 4));
        const bank = CLADOGRAM_BANK[taxaCount] || CLADOGRAM_BANK[4];
        item = { key, prompt: `${v}. Use ${taxaCount} taxa: ${bank.taxa.join(', ')}.`, answer: bank.answer, variant: v, taxa: bank.taxa, taxaCount, traits: bank.traits, showMatrix: helperToggle, tier, unitLabel };
        break;
      }
      case 'bio_food_web': {
        const v = variant || 'arrows';
        const bank = pick(FOOD_WEB_BANKS[v] || FOOD_WEB_BANKS.arrows, rng);
        const nodeCount = Math.max(4, Math.min(8, partCount || 5));
        const nodes = bank.nodes.slice(0, nodeCount);
        item = { key, prompt: `${v}. Draw arrows among ${nodeCount} nodes: ${nodes.join(', ')}.`, answer: `${bank.chain}. Arrows point from the organism eaten to the consumer; about 10% of energy passes to the next level.`, variant: v, nodes, nodeCount, tier, unitLabel };
        break;
      }
      case 'bio_graph_error': {
        const v = variant || 'bar_sem';
        const groupCount = Math.max(3, Math.min(6, partCount || 4));
        const names = ['Control', 'Low Dose', 'Medium Dose', 'High Dose', 'Treatment A', 'Treatment B'].slice(0, groupCount);
        const data = names.map((name, idx) => ({ name, mean: Math.round((12 + idx * 4 + rng() * 8) * 10) / 10, sem: Math.round((2 + rng() * 4) * 10) / 10 }));
        const overlap = Math.abs((data[0]?.mean || 0) - (data[1]?.mean || 0)) <= ((data[0]?.sem || 0) + (data[1]?.sem || 0));
        item = { key, prompt: `${v}. Plot these means ± SEM: ${data.map((e) => `${e.name}: ${e.mean} ± ${e.sem}`).join('; ')}.`, answer: `${overlap ? 'YES' : 'NO'} — the error bars ${overlap ? 'overlap' : 'do not overlap'}.`, variant: v, groups: groupCount, data, overlap, tier, unitLabel };
        break;
      }
      case 'bio_cer': {
        const v = variant || 'cer';
        const bank = CER_BANK[v] || CER_BANK.cer;
        const entry = pick(bank, rng);
        const lines = Math.max(2, Math.min(5, partCount || 3));
        item = { key, prompt: entry.prompt, answer: entry.answer, variant: v, lines, tier, unitLabel };
        break;
      }
      // ---- Chemistry ----
      case 'chem_bohr_orbital':
        item = { key, prompt: `Draw the Bohr/orbital model for an element from ${unitLabel}.`, answer: 'Nucleus with protons/neutrons; electrons in shells/orbitals.', variant: variant || 'bohr_model', tier, unitLabel };
        break;
      case 'chem_lewis_vsepr':
        item = { key, prompt: `Draw the Lewis dot structure and VSEPR shape for a molecule from ${unitLabel}.`, answer: 'Lewis dot structure with correct VSEPR geometry.', variant: variant || 'lewis_basic', tier, unitLabel };
        break;
      case 'chem_nomenclature':
        item = { key, prompt: `Convert between name and formula for a compound from ${unitLabel}.`, answer: 'Correct name ↔ formula pairing.', variant: variant || 'ionic', tier, unitLabel };
        break;
      case 'chem_equation_balance':
        item = { key, prompt: `Balance the chemical equation from ${unitLabel}.`, answer: 'Balanced equation with correct coefficients.', variant: variant || 'balance', tier, unitLabel };
        break;
      case 'chem_stoich_bridge':
        item = { key, prompt: `Perform a stoichiometry unit bridge for ${unitLabel}.`, answer: 'Correct mole/gram conversion with units.', variant: variant || 'mol_gram', tier, unitLabel };
        break;
      case 'chem_particulate':
        item = { key, prompt: `Draw the particulate beaker scenario for ${unitLabel}.`, answer: 'Correct particle arrangement and labels.', variant: variant || 'dissolution', tier, unitLabel };
        break;
      case 'chem_curve_graph':
        item = { key, prompt: `Interpret the curve/graph for ${unitLabel}.`, answer: 'Correct reading of the curve features.', variant: variant || 'heating_curve', tier, unitLabel };
        break;
      case 'chem_ice_table':
        item = { key, prompt: `Complete the ICE table for equilibrium from ${unitLabel}.`, answer: 'Completed ICE table with equilibrium concentrations.', variant: variant || 'kc_kp', tier, unitLabel };
        break;
      case 'chem_redox_cell':
        item = { key, prompt: `Analyze the redox/galvanic cell for ${unitLabel}.`, answer: 'Correct cell labeling and electron flow.', variant: variant || 'galvanic_cell', tier, unitLabel };
        break;
      case 'chem_nuclear_decay':
        item = { key, prompt: `Balance the nuclear decay equation for ${unitLabel}.`, answer: 'Balanced nuclear equation.', variant: variant || 'balance_nuclear', tier, unitLabel };
        break;
      case 'chem_cer': {
        const v = variant || 'cer';
        const bank = CER_BANK[v] || CER_BANK.cer;
        const entry = pick(bank, rng);
        const lines = Math.max(2, Math.min(5, partCount || 3));
        item = { key, prompt: entry.prompt, answer: entry.answer, variant: v, lines, tier, unitLabel };
        break;
      }
      // ---- Physics ----
      case 'phys_motion_graph':
        item = { key, prompt: `Sketch the motion graph for ${unitLabel}.`, answer: 'Correctly labeled motion graph.', variant: variant || 'xt_to_vt', tier, unitLabel };
        break;
      case 'phys_vector_canvas':
        item = { key, prompt: `Draw the vectors on the canvas for ${unitLabel}.`, answer: 'Correctly drawn and labeled vectors.', variant: variant || 'tip_to_tail', tier, unitLabel };
        break;
      case 'phys_fbd':
        item = { key, prompt: `Draw the free-body diagram for ${unitLabel}.`, answer: 'All forces correctly drawn and labeled.', variant: variant || 'horizontal', tier, unitLabel };
        break;
      case 'phys_energy_bar':
        item = { key, prompt: `Complete the energy bar chart for ${unitLabel}.`, answer: 'Correct energy bar chart with labeled snapshots.', variant: variant || 'lol', tier, unitLabel };
        break;
      case 'phys_momentum_vec':
        item = { key, prompt: `Draw the momentum vectors for ${unitLabel}.`, answer: 'Correct before/after momentum vectors.', variant: variant || 'collision', tier, unitLabel };
        break;
      case 'phys_torque_rigid':
        item = { key, prompt: `Draw the torque/rigid-body free-body diagram for ${unitLabel}.`, answer: 'Correct extended FBD with pivot marked.', variant: variant || 'extended', tier, unitLabel };
        break;
      case 'phys_wave_sketch':
        item = { key, prompt: `Sketch the wave for ${unitLabel}.`, answer: 'Correctly labeled wave with features.', variant: variant || 'label', tier, unitLabel };
        break;
      case 'phys_pv_diagram':
        item = { key, prompt: `Sketch the PV diagram process for ${unitLabel}.`, answer: 'Correctly labeled PV process.', variant: variant || 'label_process', tier, unitLabel };
        break;
      case 'phys_field_diagram':
        item = { key, prompt: `Draw the electric/magnetic field diagram for ${unitLabel}.`, answer: 'Correct field lines and directions.', variant: variant || 'point_charge', tier, unitLabel };
        break;
      case 'phys_circuit':
        item = { key, prompt: `Build the circuit schematic for ${unitLabel}.`, answer: 'Correct circuit schematic with labeled components.', variant: variant || 'series_parallel', tier, unitLabel };
        break;
      case 'phys_ray_diagram':
        item = { key, prompt: `Draw the optics ray diagram for ${unitLabel}.`, answer: 'Correct principal rays and image location.', variant: variant || 'mirror', tier, unitLabel };
        break;
      case 'phys_modern_energy':
        item = { key, prompt: `Draw the atomic energy-level transitions for ${unitLabel}.`, answer: 'Correct energy-level transition arrows.', variant: variant || 'transitions', tier, unitLabel };
        break;
      case 'phys_cer': {
        const v = variant || 'cer';
        const bank = CER_BANK[v] || CER_BANK.cer;
        const entry = pick(bank, rng);
        const lines = Math.max(2, Math.min(5, partCount || 3));
        item = { key, prompt: entry.prompt, answer: entry.answer, variant: v, lines, tier, unitLabel };
        break;
      }
      default:
        item = { key, prompt: `Question ${i + 1} about ${unitLabel}.`, answer: 'Answer', tier, unitLabel };
    }
    items.push(item);
  }
  // Ensure every prompt is unique so topUpItems deduplication doesn't drop
  // offline fallback items (which would otherwise be replaced by generic
  // fallbacks missing schema extras like process/variant/parts/etc.).
  items.forEach((item, idx) => {
    if (item.prompt && !/\(item\s+\d+\)/i.test(item.prompt)) {
      item.prompt = `${item.prompt} (Item ${idx + 1})`;
    }
  });
  return items;
}

// ---- sanitizers ------------------------------------------------------------------

function rejectWith(reason) {
  try { console.warn(`[scienceAssessment] rejected item: ${reason}`); } catch { /* ignore */ }
  return null;
}

export function sanitizeMcq(raw, { unitId, tier, mcqChoices }) {
  const prompt = cleanPrompt(raw?.prompt ?? raw?.question ?? raw?.statement ?? raw?.item ?? raw?.text, 240);
  if (!prompt) return rejectWith('empty prompt');
  let options = Array.isArray(raw?.options) ? raw.options
    : (Array.isArray(raw?.choices) ? raw.choices
      : (Array.isArray(raw?.answers) ? raw.answers : []));
  options = options.map((option) => {
    if (typeof option === 'string') return { text: cleanScienceText(option, 120), correct: false };
    const correctRaw = option?.correct ?? option?.isCorrect ?? option?.right ?? option?.answer;
    const correct = correctRaw === true || String(correctRaw ?? '').trim().toLowerCase() === 'true';
    return { text: cleanScienceText(option?.text ?? option?.choice ?? option?.label ?? option?.option, 120), correct };
  }).filter((option) => option.text);
  if (options.length < 2) return rejectWith('fewer than 2 options');
  const seenOpts = new Set();
  for (const opt of options) {
    const key = opt.text.toLowerCase();
    if (seenOpts.has(key)) return rejectWith('duplicate options');
    seenOpts.add(key);
  }
  if (options.length > mcqChoices) options = options.slice(0, mcqChoices);
  while (options.length < mcqChoices) options.push({ text: `A different scientific process or structure`, correct: false });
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
        option.text = `A different scientific process or structure`;
      }
    });
  }
  const correctLetter = String.fromCharCode(65 + correctIndex);
  const rationale = cleanScienceText(raw?.rationale ?? raw?.explanation ?? raw?.reason ?? raw?.teacherKey, 280);
  return {
    prompt,
    options,
    answer: correctLetter,
    rationale: rationale || `The answer follows from the scientific principle tested by this question.`,
    tier: normalizeTier(tier ?? raw?.tier),
    unitId: String(unitId ?? raw?.unitId ?? '').trim() || null
  };
}

export function sanitizeSimple(raw, type) {
  const prompt = cleanPrompt(raw?.prompt ?? raw?.question ?? raw?.statement ?? raw?.item ?? raw?.text ?? raw?.sentence, 280);
  if (!prompt) return rejectWith('empty prompt');
  const answerRaw = raw?.answer ?? raw?.key ?? raw?.correctAnswer ?? raw?.correct ?? raw?.solution ?? raw?.response ?? raw?.teacherKey;
  const answer = cleanScienceText(answerRaw, 280);
  const answerStr = Array.isArray(answerRaw) ? cleanScienceText(answerRaw.join('; '), 280) : answer;
  const base = { prompt, answer: answerStr, tier: normalizeTier(raw?.tier), unitId: raw?.unitId ? String(raw.unitId).trim() : null };

  // Preserve Teacher Key extras and schema extras across all 41 types.
  const kp = raw?.keyPoints ?? raw?.key_points ?? raw?.points;
  if (Array.isArray(kp) && kp.length) {
    base.keyPoints = kp.map((p) => cleanScienceText(p, 160)).filter(Boolean);
  }
  const just = raw?.justification ?? raw?.justificationText ?? raw?.reason;
  if (just) base.justification = cleanScienceText(just, 280);
  const rat = raw?.rationale ?? raw?.explanation;
  if (rat) base.rationale = cleanScienceText(rat, 280);
  const rubric = raw?.rubric ?? raw?.teacherRubric;
  if (rubric) base.rubric = cleanText(rubric, 280);
  if (raw?.variant !== undefined) base.variant = String(raw.variant).trim();
  if (raw?.parts !== undefined) {
    base.parts = Array.isArray(raw.parts)
      ? raw.parts.map((p) => cleanText(typeof p === 'string' ? p : (p?.name ?? p?.label ?? ''), 80)).filter(Boolean)
      : Math.max(1, Math.min(5, Number(raw.parts) || 1));
  }
  if (raw?.steps !== undefined) base.steps = Math.max(1, Math.min(8, Number(raw.steps) || 1));
  if (Array.isArray(raw?.matrix)) base.matrix = raw.matrix.map((row) => (Array.isArray(row) ? row : [String(row)]));
  if (raw?.figureId !== undefined) base.figureId = String(raw.figureId).trim();

  // Generic pass-through: preserve any additional schema extras the model may
  // return (cross, gametes1/gametes2, gridSize, iceTable, forces, generations,
  // codons, dna/mrna/aminoAcids, process, taxa, nodes, data, element, etc.)
  // that aren't already handled above.
  const CORE_FIELDS = new Set([
    'prompt', 'answer', 'tier', 'unitId', 'keyPoints', 'justification', 'rationale',
    'rubric', 'variant', 'parts', 'steps', 'matrix', 'figureId', 'definition', 'term',
    'focus', 'lines', 'quote', 'options', 'correct', 'correctIndex', 'answerIndex',
    'sectionId', 'key', 'number'
  ]);
  for (const [k, v] of Object.entries(raw ?? {})) {
    if (CORE_FIELDS.has(k)) continue;
    if (base[k] !== undefined) continue;
    if (v === undefined || v === null) continue;
    base[k] = v;
  }

  if (type === 'matching') {
    const def = cleanScienceText(raw?.definition ?? raw?.def ?? raw?.meaning ?? raw?.description, 160);
    base.definition = def || cleanScienceText(raw?.answer ?? raw?.teacherKey, 160) || 'A key scientific term or process';
    base.term = cleanText(raw?.term ?? raw?.word ?? raw?.item, 80) || prompt;
    if (!base.answer) base.answer = 'A';
  }
  if (type === 'fill_in_blank') {
    base.term = base.answer;
  }
  if (type === 'diagram_id') {
    base.figureId = base.figureId || '';
  }
  if (type === 'true_false') {
    if (!base.answer) base.answer = 'TRUE';
    const a = String(base.answer).toUpperCase();
    base.answer = (a === 'FALSE' || a === 'F' || a.startsWith('F')) ? 'FALSE' : 'TRUE';
    if (!base.justification) base.justification = `This statement matches the scientific evidence for this concept.`;
  }
  if (type === 'short_answer') {
    if (!base.answer) {
      const kpStr = Array.isArray(base.keyPoints) ? base.keyPoints.join('; ') : '';
      base.answer = kpStr || cleanScienceText(raw?.rationale ?? raw?.sampleAnswer ?? raw?.teacherKey, 280) || 'A clear scientific explanation supported by evidence.';
    }
    if (!base.keyPoints) base.keyPoints = [];
  }
  if (type === 'frq') {
    if (!base.parts) base.parts = 1;
    if (!base.keyPoints) base.keyPoints = [];
  }
  if (type === 'lab_analysis') {
    if (!base.focus) base.focus = ['variables', 'procedure', 'error', 'data'];
  }
  if (type === 'bio_cer' || type === 'chem_cer' || type === 'phys_cer') {
    if (!base.lines) base.lines = 3;
  }
  return base;
}

// ---- grounding / relevance -------------------------------------------------------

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
  if (!source) return true;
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
  const quote = String(candidate?.quote ?? '').trim();
  if (quote.length >= 20 && source.includes(quote.slice(0, Math.min(quote.length, 40)))) return true;
  return false;
}

export const isGrounded = hasTextOverlap;
export const isRelevant = hasTextOverlap;
export const groundingCheck = hasTextOverlap;
export const relevanceCheck = hasTextOverlap;
export const hasRelevance = hasTextOverlap;
export const hasGrounding = hasTextOverlap;

// ---- item validation -------------------------------------------------------------

export function sanitizeScienceItem(type, raw, context = {}) {
  const {
    unitId = null, tier = 'standard', mcqChoices = 4, checkedUnitIds = [], text = null, figureIds = [],
    figureTitle = '', figureCaption = '', mode = null, partsCount = null, wordBankOn = null,
    chapterId = null, sectionId = null
  } = context;
  const resolvedUnit = raw?.unitId ? String(raw.unitId).trim() : (unitId ? String(unitId).trim() : null);
  if (resolvedUnit && checkedUnitIds.length && !checkedUnitIds.map(String).includes(resolvedUnit)) {
    console.warn(`[scienceAssessment] rejected ${type} item: invalid unit id ${resolvedUnit}`);
    return null;
  }
  if (raw?.tier && !validateTier(raw.tier)) {
    console.warn(`[scienceAssessment] rejected ${type} item: invalid tier ${raw?.tier}`);
    return null;
  }

  let item;
  if (type === 'mcq') {
    item = sanitizeMcq(raw, { unitId: resolvedUnit, tier: tier ?? raw?.tier, mcqChoices });
    if (!item) return null;
    if (text && !hasTextOverlap(item, text)) { console.warn(`[scienceAssessment] rejected ${type} item: no text overlap`); return null; }
    if (resolvedUnit) item.unitId = resolvedUnit;
    return item;
  }
  if (type === 'diagram_id') {
    item = sanitizeSimple(raw, type);
    if (!item) return null;
    item = { ...item, ...sanitizeFigureId(raw, figureIds) };
    const overlapSource = [text, figureCaption, figureTitle].filter(Boolean).join(' ');
    if (overlapSource && !hasTextOverlap(item, overlapSource)) { console.warn(`[scienceAssessment] rejected ${type} item: no text overlap`); return null; }

    const rawParts = cleanNameList(raw?.parts, 8);
    const requestedParts = clampDiagramParts(
      partsCount ?? raw?.partsCount ?? (rawParts.length || (typeof raw?.parts === 'number' ? raw.parts : null)),
      4
    );
    let parts = rawParts.slice(0, requestedParts);
    for (let i = parts.length; i < requestedParts; i += 1) {
      parts.push(`Labeled part ${diagramLetter(i)}`);
    }
    if (!parts.length) {
      parts = ['Primary structure', 'Secondary structure', 'Key part', 'Supporting part'].slice(0, requestedParts);
    }
    const rawBank = cleanNameList(raw?.wordBank, 8);
    const wordBank = rawBank.length ? rawBank : [...parts].reverse();
    const answerMapping = diagramAnswerKey(parts);
    item.parts = parts;
    item.partsCount = parts.length;
    item.wordBank = wordBank;
    item.wordBankOn = wordBankOn === null || wordBankOn === undefined
      ? (raw?.wordBankOn === undefined ? (typeof raw?.wordBank === 'boolean' ? raw.wordBank : true) : Boolean(raw.wordBankOn))
      : Boolean(wordBankOn);
    item.mode = normalizeDiagramMode(mode ?? raw?.mode);
    item.answer = item.answer || answerMapping;
    item.answerKey = answerMapping;
    if (context.figureTitle || raw?.figureTitle) item.figureTitle = cleanText(context.figureTitle || raw.figureTitle, 140);
    if (context.figureCaption || raw?.figureCaption) item.figureCaption = cleanText(context.figureCaption || raw.figureCaption, 320);
    item.unitId = (context.unitId !== undefined && context.unitId !== null && String(context.unitId).trim()) || resolvedUnit || null;
    item.chapterId = (context.chapterId !== undefined && context.chapterId !== null && String(context.chapterId).trim()) || raw?.chapterId || null;
    item.sectionId = (context.sectionId !== undefined && context.sectionId !== null && String(context.sectionId).trim()) || raw?.sectionId || null;
    if (!item.tier || !validateTier(item.tier)) item.tier = normalizeTier(tier);
    return item;
  }
  item = sanitizeSimple(raw, type);
  if (!item) return null;
  if (text && !hasTextOverlap(item, text)) { console.warn(`[scienceAssessment] rejected ${type} item: no text overlap`); return null; }
  if (resolvedUnit) item.unitId = resolvedUnit;
  if (!item.tier || !validateTier(item.tier)) item.tier = normalizeTier(tier);
  return item;
}

export function sanitizeScienceQuestions(rawList, context = {}) {
  const {
    type, checkedUnitIds = [], unitId = null, tier = 'standard', mcqChoices = 4, limit = 10, text = null,
    figureIds = [], figureTitle = '', figureCaption = '', mode = null, partsCount = null, wordBankOn = null,
    chapterId = null, sectionId = null
  } = context;
  const source = Array.isArray(rawList) ? rawList : (rawList && Array.isArray(rawList.items) ? rawList.items : []);
  const out = [];
  const seen = new Set();
  for (const entry of source) {
    if (out.length >= limit) break;
    const item = sanitizeScienceItem(type, entry, {
      unitId, tier, mcqChoices, checkedUnitIds, text, figureIds,
      figureTitle, figureCaption, mode, partsCount, wordBankOn, chapterId, sectionId
    });
    if (!item) continue;
    const key = cleanText(item.prompt, 120).toLowerCase();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    out.push(item);
  }
  return out;
}

// ---- tier mixing helpers ---------------------------------------------------------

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
  while (seq.length < t) seq.push('standard');
  return seq.slice(0, t);
}

export function tierCountsFromMix(total, mix = {}) {
  const seq = buildTierSequence(total, mix);
  const counts = { standard: 0, honors: 0, advanced: 0 };
  seq.forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
  return counts;
}

// ---- top-up ----------------------------------------------------------------------

export function topUpItems(items, {
  type, count = 1, unitLabel = 'the text', text = '', tier = 'standard', mcqChoices = 4,
  checkedUnitIds, variant, partCount, helperToggle, figureIds,
  figureId, figureTitle, figureCaption, mode, partsCount, wordBankOn, unitId, chapterId, sectionId
} = {}) {
  const out = Array.isArray(items) ? [...items] : [];
  const target = Math.max(0, Math.round(Number(count) || 0));
  if (out.length >= target) return out.slice(0, target);
  const fallback = offlineItemsForType({
    type, count: target - out.length, unitLabel, text, tier, mcqChoices, variant, partCount, helperToggle, figureIds,
    figureId, figureTitle, figureCaption, mode, partsCount, wordBankOn, unitId, chapterId, sectionId
  });
  const seen = new Set(out.map((item) => cleanText(item.prompt, 120).toLowerCase()));
  for (const candidate of fallback) {
    if (out.length >= target) break;
    const key = cleanText(candidate.prompt, 120).toLowerCase();
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    out.push(candidate);
  }
  while (out.length < target) {
    out.push({ key: makeKey(type, out.length), prompt: `Question ${out.length + 1} about ${unitLabel}.`, answer: 'Answer', tier: normalizeTier(tier), unitId: null });
  }
  return out.slice(0, target);
}

export const topUpScienceItems = topUpItems;
export const topUpQuestions = topUpItems;
export const topUp = topUpItems;

// ---- aliases ---------------------------------------------------------------------

export const sanitizeBookItem = sanitizeScienceItem;
export const sanitizeBookQuestions = sanitizeScienceQuestions;
export const offlineItemsForScienceType = offlineItemsForType;

// ---- maxTokens -------------------------------------------------------------------

const PER_ITEM_TOKENS = {
  mcq: 320,
  true_false: 240,
  fill_in_blank: 240,
  matching: 300,
  calculation: 420,
  diagram_id: 420,
  short_answer: 520,
  frq: 620,
  lab_analysis: 620,
  bio_punnett: 620,
  bio_pedigree: 620,
  bio_dna_pipeline: 620,
  bio_process_order: 620,
  bio_cladogram: 620,
  bio_food_web: 620,
  bio_graph_error: 620,
  bio_cer: 620,
  chem_bohr_orbital: 620,
  chem_lewis_vsepr: 620,
  chem_nomenclature: 620,
  chem_equation_balance: 620,
  chem_stoich_bridge: 620,
  chem_particulate: 620,
  chem_curve_graph: 620,
  chem_ice_table: 620,
  chem_redox_cell: 620,
  chem_nuclear_decay: 620,
  chem_cer: 620,
  phys_motion_graph: 620,
  phys_vector_canvas: 620,
  phys_fbd: 620,
  phys_energy_bar: 620,
  phys_momentum_vec: 620,
  phys_torque_rigid: 620,
  phys_wave_sketch: 620,
  phys_pv_diagram: 620,
  phys_field_diagram: 620,
  phys_circuit: 620,
  phys_ray_diagram: 620,
  phys_modern_energy: 620,
  phys_cer: 620
};

/** Generous per-item token budget so JSON never truncates mid-item, capped at 4096. */
export function maxTokensFor(type, count = 1) {
  const perItem = PER_ITEM_TOKENS[type] ?? 420;
  const n = Math.max(1, Math.round(Number(count) || 1));
  return Math.min(4096, Math.max(512, perItem * n + 256));
}
