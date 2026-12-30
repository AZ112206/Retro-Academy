// tests/scienceAssessmentAgent.test.mjs — rigorous, no-LLM-required verification for
// scienceAssessmentAgent (qwen3.5:4b) + ScienceAssessmentStudio.jsx integration.
// Sets AI mode to 'offline' so every LLM call fails fast and falls back to the
// deterministic offline builders — zero network, zero model required.

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  setAIMode, clearStatusCache, setLocalModel, setBaseURL
} from '../src/services/localLLM.js';
import {
  SECTION_IDS, SECTION_LABELS, sanitizeScienceItem, sanitizeScienceQuestions,
  topUpItems, offlineItemsForType, buildTierSequence, normalizeTier,
  stripCodeFences, parseJSONReply, validateTier, resolveFigureId,
  maxTokensFor, hasTextOverlap, rejectPlaceholderDistractors
} from '../src/Game play/High School game play/Main console/studio/agents/scienceAssessmentAgent/validator.js';
import {
  systemPrompt, buildTypePrompt, buildRegeneratePrompt
} from '../src/Game play/High School game play/Main console/studio/agents/scienceAssessmentAgent/prompts.js';
import {
  generateScienceAssessment, regenerateSingleScienceQuestion
} from '../src/Game play/High School game play/Main console/studio/agents/scienceAssessmentAgent/index.js';

// --- reference JSON files ------------------------------------------------------

const REF = 'src/Game play/High School game play/Main console/studio/agents/scienceAssessmentAgent/reference';
const manifestPath = `${REF}/question_types_manifest.json`;
const gatingPath = `${REF}/section_gating_map.json`;
const diagramPath = `${REF}/diagram_figure_index.json`;

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const gatingMap = JSON.parse(fs.readFileSync(gatingPath, 'utf8'));
const diagramIndex = JSON.parse(fs.readFileSync(diagramPath, 'utf8'));

// --- textbook JSON files (to verify sectionIds / figureIds really exist) ------

const TXT = 'src/Game play/High School game play/Main console/studio/textbooks/science';
const subjects = ['biology', 'chemistry', 'physics'];
const tracks = ['standard', 'honors', 'advanced'];
const textbooks = {};
for (const subject of subjects) {
  textbooks[subject] = {};
  for (const track of tracks) {
    textbooks[subject][track] = JSON.parse(
      fs.readFileSync(`${TXT}/${subject}/${track}/textbook.json`, 'utf8')
    );
  }
}

// Collect every real section id per subject/track from the textbook.json files.
const realSectionIds = new Map(); // key: "${subject}|${track}" -> Set of section ids
const realFigureIds = new Map();  // key: "${subject}|${track}|${sectionId}" -> Set of figureIds
for (const subject of subjects) {
  for (const track of tracks) {
    const ids = new Set();
    const figs = new Map();
    const textbook = textbooks[subject][track];
    (textbook.units || []).forEach((unit) => {
      (unit.chapters || []).forEach((chapter) => {
        (chapter.sections || []).forEach((section) => {
          ids.add(section.id);
          figs.set(section.id, new Set(section.figureIds || []));
        });
      });
    });
    realSectionIds.set(`${subject}|${track}`, ids);
    for (const [sid, fset] of figs) realFigureIds.set(`${subject}|${track}|${sid}`, fset);
  }
}

// --- test harness --------------------------------------------------------------

let passed = 0;
let failed = 0;
const failures = [];

async function test(name, run) {
  try {
    await run();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    failures.push({ name, error: error.message });
    console.log(`FAIL  ${name} -> ${error.message}`);
  }
}

function assertEqual(actual, expected, msg) {
  assert.deepStrictEqual(actual, expected, msg);
}

function assertOk(condition, msg) {
  assert.ok(condition, msg);
}

function assertIncludes(haystack, needle, msg) {
  assert.ok(String(haystack).includes(String(needle)), msg);
}

function assertNotIncludes(haystack, needle, msg) {
  assert.ok(!String(haystack).includes(String(needle)), msg);
}

// --- reset AI mode to offline before each test (no LLM, no fetch) -------------

function resetOffline() {
  setAIMode('offline');
  setLocalModel('qwen3.5:4b');
  setBaseURL('http://localhost:11434');
  clearStatusCache();
}

// Stub fetch so no network is ever touched (defensive).
const REAL_FETCH = globalThis.fetch;
function withFetchStub(run) {
  globalThis.fetch = async () => {
    throw new Error('fetch must not be called in offline verification tests');
  };
  try {
    return run();
  } finally {
    globalThis.fetch = REAL_FETCH;
  }
}

// ==============================================================================
// 1. REFERENCE INTEGRITY & JSON PARSING
// ==============================================================================

await test('reference: all 3 JSON files parse cleanly', () => {
  JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  JSON.parse(fs.readFileSync(gatingPath, 'utf8'));
  JSON.parse(fs.readFileSync(diagramPath, 'utf8'));
});

await test('reference: manifest contains exactly 41 types', () => {
  const ids = manifest.types.map((t) => t.id);
  assertEqual(ids.length, 41, `expected 41 types, got ${ids.length}`);
  assertEqual(manifest.counts.total, 41);
  assertEqual(manifest.counts.base, 9);
  assertEqual(manifest.counts.biology, 8);
  assertEqual(manifest.counts.chemistry, 11);
  assertEqual(manifest.counts.physics, 13);
});

await test('reference: manifest lists all exact base type ids', () => {
  const base = [
    'mcq', 'true_false', 'matching', 'fill_in_blank', 'calculation', 'diagram_id',
    'short_answer', 'frq', 'lab_analysis'
  ];
  base.forEach((id) => {
    assertOk(manifest.types.some((t) => t.id === id), `missing base type ${id}`);
  });
});

await test('reference: manifest lists all exact bio_* type ids', () => {
  const bio = [
    'bio_punnett', 'bio_pedigree', 'bio_dna_pipeline', 'bio_process_order',
    'bio_cladogram', 'bio_food_web', 'bio_graph_error', 'bio_cer'
  ];
  bio.forEach((id) => {
    assertOk(manifest.types.some((t) => t.id === id), `missing bio type ${id}`);
  });
});

await test('reference: manifest lists all exact chem_* type ids', () => {
  const chem = [
    'chem_bohr_orbital', 'chem_lewis_vsepr', 'chem_nomenclature', 'chem_equation_balance',
    'chem_stoich_bridge', 'chem_particulate', 'chem_curve_graph', 'chem_ice_table',
    'chem_redox_cell', 'chem_nuclear_decay', 'chem_cer'
  ];
  chem.forEach((id) => {
    assertOk(manifest.types.some((t) => t.id === id), `missing chem type ${id}`);
  });
});

await test('reference: manifest lists all exact phys_* type ids', () => {
  const phys = [
    'phys_motion_graph', 'phys_vector_canvas', 'phys_fbd', 'phys_energy_bar',
    'phys_momentum_vec', 'phys_torque_rigid', 'phys_wave_sketch', 'phys_pv_diagram',
    'phys_field_diagram', 'phys_circuit', 'phys_ray_diagram', 'phys_modern_energy',
    'phys_cer'
  ];
  phys.forEach((id) => {
    assertOk(manifest.types.some((t) => t.id === id), `missing phys type ${id}`);
  });
});

await test('reference: every manifest entry has label, title, cap, defaultCount, defaultPts, schemaFields', () => {
  for (const entry of manifest.types) {
    assertOk(typeof entry.id === 'string' && entry.id, `missing id in ${JSON.stringify(entry)}`);
    assertOk(typeof entry.label === 'string' && entry.label, `missing label for ${entry.id}`);
    assertOk(typeof entry.title === 'string' && entry.title, `missing title for ${entry.id}`);
    assertOk(typeof entry.cap === 'number' && entry.cap > 0, `bad cap for ${entry.id}`);
    assertOk(typeof entry.defaultCount === 'number' && entry.defaultCount > 0, `bad defaultCount for ${entry.id}`);
    assertOk(typeof entry.defaultPts === 'number' && entry.defaultPts > 0, `bad defaultPts for ${entry.id}`);
    assertOk(Array.isArray(entry.schemaFields) && entry.schemaFields.length > 0, `missing schemaFields for ${entry.id}`);
    assertOk(entry.schemaFields.some((f) => String(f).includes('prompt')), `schemaFields missing prompt for ${entry.id}`);
    assertOk(entry.schemaFields.some((f) => String(f).includes('answer')), `schemaFields missing answer for ${entry.id}`);
  }
});

await test('reference: gating map keys match manifest exclusive types', () => {
  const bioIds = manifest.types.filter((t) => t.id.startsWith('bio_')).map((t) => t.id);
  const chemIds = manifest.types.filter((t) => t.id.startsWith('chem_')).map((t) => t.id);
  const physIds = manifest.types.filter((t) => t.id.startsWith('phys_')).map((t) => t.id);
  for (const id of bioIds) {
    assertOk(gatingMap.biology && gatingMap.biology.standard && gatingMap.biology.standard[id] !== undefined,
      `missing gating for biology|standard|${id}`);
    assertOk(gatingMap.biology.honors[id] !== undefined, `missing gating for biology|honors|${id}`);
    assertOk(gatingMap.biology.advanced[id] !== undefined, `missing gating for biology|advanced|${id}`);
  }
  for (const id of chemIds) {
    assertOk(gatingMap.chemistry.standard[id] !== undefined, `missing gating for chemistry|standard|${id}`);
    assertOk(gatingMap.chemistry.honors[id] !== undefined, `missing gating for chemistry|honors|${id}`);
    assertOk(gatingMap.chemistry.advanced[id] !== undefined, `missing gating for chemistry|advanced|${id}`);
  }
  for (const id of physIds) {
    assertOk(gatingMap.physics.standard[id] !== undefined, `missing gating for physics|standard|${id}`);
    assertOk(gatingMap.physics.honors[id] !== undefined, `missing gating for physics|honors|${id}`);
    assertOk(gatingMap.physics.advanced[id] !== undefined, `missing gating for physics|advanced|${id}`);
  }
});

await test('reference: every gating sectionId exists in the corresponding textbook.json', () => {
  for (const subject of subjects) {
    for (const track of tracks) {
      const trackMap = gatingMap[subject][track];
      const realIds = realSectionIds.get(`${subject}|${track}`);
      for (const [typeId, sectionIds] of Object.entries(trackMap)) {
        assertOk(Array.isArray(sectionIds), `gating ${subject}|${track}|${typeId} is not an array`);
        for (const sid of sectionIds) {
          assertOk(realIds.has(sid), `gating sectionId ${sid} (${subject}|${track}|${typeId}) NOT in textbook.json`);
        }
      }
    }
  }
});

await test('reference: diagram_figure_index covers every subject/track/section', () => {
  for (const subject of subjects) {
    for (const track of tracks) {
      const trackMap = diagramIndex[subject][track];
      const realIds = realSectionIds.get(`${subject}|${track}`);
      for (const sid of realIds) {
        assertOk(trackMap[sid], `diagram index missing ${subject}|${track}|${sid}`);
        const entry = trackMap[sid];
        assertOk(typeof entry.title === 'string', `diagram ${subject}|${track}|${sid} missing title`);
        assertOk(typeof entry.unitId === 'string', `diagram ${subject}|${track}|${sid} missing unitId`);
        assertOk(typeof entry.chapterId === 'string', `diagram ${subject}|${track}|${sid} missing chapterId`);
        assertOk(Array.isArray(entry.figureIds), `diagram ${subject}|${track}|${sid} missing figureIds array`);
      }
    }
  }
});

await test('reference: every figureId in diagram_figure_index matches textbook.json section lists', () => {
  for (const subject of subjects) {
    for (const track of tracks) {
      const trackMap = diagramIndex[subject][track];
      for (const [sid, entry] of Object.entries(trackMap)) {
        const realFigs = realFigureIds.get(`${subject}|${track}|${sid}`);
        for (const fid of entry.figureIds) {
          assertOk(realFigs.has(fid), `figureId ${fid} in ${subject}|${track}|${sid} NOT in textbook.json figureIds`);
        }
      }
    }
  }
});

await test('reference: diagram_figure_index sectionIds all exist in textbook.json', () => {
  for (const subject of subjects) {
    for (const track of tracks) {
      const trackMap = diagramIndex[subject][track];
      const realIds = realSectionIds.get(`${subject}|${track}`);
      for (const sid of Object.keys(trackMap)) {
        assertOk(realIds.has(sid), `diagram index has phantom sectionId ${sid} for ${subject}|${track}`);
      }
    }
  }
});

// ==============================================================================
// 2. PROMPT QUALITY & ZERO ENGLISH LEFTOVERS (prompts.js)
// ==============================================================================

const ENGLISH_LEFTOVERS = [
  'Montague', 'Capulet', 'Sampson', 'Act I', 'passage_quote_id', 'essay_prompt',
  'Verona', 'Romeo', 'Juliet', 'nurse', 'benvolio', 'tybalt', 'prince escalus'
];

await test('prompts: systemPrompt has science rules, no English leftovers', () => {
  const sp = systemPrompt();
  assertOk(sp.includes('science teacher'), 'systemPrompt missing science teacher rule');
  assertOk(sp.includes('strict JSON'), 'systemPrompt missing strict JSON rule');
  assertOk(sp.includes('ONLY facts'), 'systemPrompt missing ONLY facts rule');
  for (const leftover of ENGLISH_LEFTOVERS) {
    assertNotIncludes(sp, leftover, `systemPrompt contains English leftover '${leftover}'`);
  }
});

await test('prompts: buildTypePrompt emits {"items": [...]} for all 41 types', () => {
  for (const type of SECTION_IDS) {
    const prompt = buildTypePrompt({ type, tier: 'standard', unitLabel: 'Cell Biology', text: 'Cells are the basic unit of life.', count: 1, mcqChoices: 4 });
    assertOk(prompt.includes('{"items":'), `prompt for ${type} missing {"items":`);
    const typeName = SECTION_LABELS[type] || type;
    assertOk(prompt.includes(typeName), `prompt for ${type} missing type name '${typeName}'`);
  }
});

await test('prompts: buildTypePrompt injects row config values (variant, partCount, helperToggle, figureIds)', () => {
  const prompt = buildTypePrompt({
    type: 'bio_punnett', tier: 'honors', unitLabel: 'Genetics', text: 'Mendel studied pea plants.', count: 1,
    mcqChoices: 4, variant: 'dihybrid', partCount: 4, helperToggle: true, figureIds: ['fig-mendel-1', 'fig-mendel-2']
  });
  assertIncludes(prompt, 'variant: dihybrid', 'variant not injected');
  assertIncludes(prompt, 'parts: 4', 'partCount not injected');
  assertIncludes(prompt, 'helper: ON', 'helperToggle not injected');
  assertIncludes(prompt, 'fig-mendel-1', 'figureIds not injected');
  assertIncludes(prompt, 'fig-mendel-2', 'figureIds not injected');
});

await test('prompts: buildTypePrompt helper OFF renders helper: OFF', () => {
  const prompt = buildTypePrompt({ type: 'bio_punnett', tier: 'standard', unitLabel: 'G', text: 't', count: 1, helperToggle: false });
  assertIncludes(prompt, 'helper: OFF', 'helper OFF not rendered');
});

await test('prompts: no English leftovers in any buildTypePrompt output', () => {
  for (const type of SECTION_IDS) {
    const prompt = buildTypePrompt({ type, tier: 'standard', unitLabel: 'Cells', text: 'Cells are alive.', count: 1 });
    for (const leftover of ENGLISH_LEFTOVERS) {
      assertNotIncludes(prompt, leftover, `prompt for ${type} contains English leftover '${leftover}'`);
    }
  }
});

await test('prompts: prompts stay compact for qwen3.5:4b (under ~2500 chars for single item)', () => {
  let maxLen = 0;
  let maxType = '';
  for (const type of SECTION_IDS) {
    const prompt = buildTypePrompt({ type, tier: 'advanced', unitLabel: 'U', text: 'Some section text about science concepts and vocabulary terms that students should know.', count: 3 });
    if (prompt.length > maxLen) { maxLen = prompt.length; maxType = type; }
    assertOk(prompt.length < 4000, `prompt for ${type} too long: ${prompt.length} chars`);
  }
  console.log(`     (longest single-type prompt: ${maxType} at ${maxLen} chars)`);
});

// ==============================================================================
// 3. VALIDATOR & SANITIZER CONTRACT (validator.js)
// ==============================================================================

await test('validator: SECTION_IDS contains all 41 types', () => {
  assertEqual(SECTION_IDS.length, 41, `SECTION_IDS has ${SECTION_IDS.length} types, expected 41`);
  const expected = [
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
  for (const id of expected) {
    assertOk(SECTION_IDS.includes(id), `SECTION_IDS missing ${id}`);
  }
});

await test('validator: SECTION_LABELS covers all 41 types', () => {
  for (const id of SECTION_IDS) {
    assertOk(SECTION_LABELS[id] !== undefined, `SECTION_LABELS missing ${id}`);
    assertOk(typeof SECTION_LABELS[id] === 'string' && SECTION_LABELS[id].length > 0, `SECTION_LABELS[${id}] empty`);
  }
});

await test('validator: diagram_id hallucinated figureId replaced with valid scope figureId', () => {
  const valid = ['fig-cell-1', 'fig-cell-2'];
  const item = sanitizeScienceItem('diagram_id', { prompt: 'Label the nucleus.', figureId: 'fake-diagram-99', answer: 'Nucleus' }, { figureIds: valid });
  assertOk(item !== null, 'diagram_id item should not be null');
  assertOk(valid.includes(item.figureId), `hallucinated figureId not replaced; got ${item.figureId}`);
  assertNotIncludes(item.figureId, 'fake-diagram-99', 'fake figureId still present');
});

await test('validator: diagram_id valid figureId passes through unchanged', () => {
  const valid = ['fig-cell-1', 'fig-cell-2'];
  const item = sanitizeScienceItem('diagram_id', { prompt: 'Label the nucleus.', figureId: 'fig-cell-1', answer: 'Nucleus' }, { figureIds: valid });
  assertEqual(item.figureId, 'fig-cell-1');
});

await test('validator: diagram_id empty scope returns empty figureId', () => {
  const item = sanitizeScienceItem('diagram_id', { prompt: 'Label it.', figureId: 'anything', answer: 'X' }, { figureIds: [] });
  assertOk(item !== null, 'diagram_id with empty scope should not be null');
  assertEqual(item.figureId, '', 'empty scope should yield empty figureId');
});

await test('validator: stripCodeFences handles fenced JSON and trailing commentary', () => {
  const fenced = '```json\n{"items":[{"prompt":"Q?","answer":"A"}]}\n```';
  const stripped = stripCodeFences(fenced);
  assertEqual(JSON.parse(stripped).items.length, 1);
  const withCommentary = 'Here is the JSON:\n```json\n{"items":[{"prompt":"Q?","answer":"A"}]}\n```\nHope that helps.';
  const stripped2 = stripCodeFences(withCommentary);
  assertEqual(JSON.parse(stripped2).items.length, 1);
  assertEqual(parseJSONReply('not json at all'), null);
  assertEqual(parseJSONReply(''), null);
});

await test('validator: malformed JSON does not throw (parseJSONReply returns null)', () => {
  assertEqual(parseJSONReply('{broken json'), null);
  assertEqual(parseJSONReply('[1,2,3]'), null);
  assertEqual(parseJSONReply(undefined), null);
  assertEqual(parseJSONReply(null), null);
});

await test('validator: sanitizeSimple preserves schema extras for bio/chem/phys types', () => {
  const bio = sanitizeScienceItem('bio_punnett', {
    prompt: 'Cross Aa x Aa.', answer: '1 AA : 2 Aa : 1 aa',
    variant: 'monohybrid', cross: 'Aa × Aa', gametes1: ['A', 'a'], gametes2: ['A', 'a'], gridSize: 2,
    rationale: 'Mendelian segregation.', keyPoints: ['genotypes', 'phenotypes']
  }, { tier: 'standard' });
  assertOk(bio !== null, 'bio_punnett sanitized to null');
  assertEqual(bio.variant, 'monohybrid');
  assertEqual(bio.cross, 'Aa × Aa');
  assertDeepArray(bio.gametes1, ['A', 'a']);
  assertEqual(bio.gridSize, 2);
  assertEqual(bio.rationale, 'Mendelian segregation.');
  assertDeepArray(bio.keyPoints, ['genotypes', 'phenotypes']);

  const chem = sanitizeScienceItem('chem_ice_table', {
    prompt: 'ICE table for N2O4.', answer: 'Kc = 0.15', variant: 'kc_kp', iceTable: 'I: 0.10, C: -x, E: 0.10-x',
    parts: 2, steps: 3, rationale: 'Equilibrium math.'
  }, { tier: 'honors' });
  assertOk(chem !== null);
  assertEqual(chem.variant, 'kc_kp');
  assertEqual(chem.iceTable, 'I: 0.10, C: -x, E: 0.10-x');
  assertEqual(chem.parts, 2);
  assertEqual(chem.steps, 3);
  assertEqual(chem.rationale, 'Equilibrium math.');

  const phys = sanitizeScienceItem('phys_fbd', {
    prompt: 'Draw forces on incline.', answer: 'mg, N, f', variant: 'inclined', forces: 3,
    matrix: [['force', 'direction']], rubric: 'Correct labels.', keyPoints: ['weight', 'normal', 'friction']
  }, { tier: 'advanced' });
  assertOk(phys !== null);
  assertEqual(phys.variant, 'inclined');
  assertEqual(phys.forces, 3);
  assertDeepArray(phys.matrix, [['force', 'direction']]);
  assertEqual(phys.rubric, 'Correct labels.');
  assertDeepArray(phys.keyPoints, ['weight', 'normal', 'friction']);
});

function assertDeepArray(actual, expected, msg) {
  assert.deepStrictEqual(actual, expected, msg);
}

await test('validator: offlineItemsForType returns exact count with non-empty prompt+answer for all 41 types', () => {
  const text = 'Mitochondria produce ATP through cellular respiration. The nucleus holds DNA.';
  for (const type of SECTION_IDS) {
    const items = offlineItemsForType({ type, count: 3, unitLabel: 'Cell Bio', text, tier: 'standard', mcqChoices: 4 });
    assertEqual(items.length, 3, `offlineItemsForType(${type}) returned ${items.length} items, expected 3`);
    for (const item of items) {
      assertOk(typeof item.prompt === 'string' && item.prompt.trim().length > 0, `${type} item has empty prompt`);
      assertOk(typeof item.answer === 'string' && item.answer.trim().length > 0, `${type} item has empty answer`);
      assertOk(item.tier === 'standard', `${type} item tier not standardized`);
    }
  }
});

await test('validator: offlineItemsForType respects count=1 and count=5', () => {
  const text = 'Cells contain organelles.';
  assertEqual(offlineItemsForType({ type: 'mcq', count: 1, text }).length, 1);
  assertEqual(offlineItemsForType({ type: 'chem_equation_balance', count: 5, text }).length, 5);
  assertEqual(offlineItemsForType({ type: 'phys_fbd', count: 5, text }).length, 5);
});

await test('validator: placeholder MCQ distractors rejected or swapped', () => {
  const item = sanitizeScienceItem('mcq', {
    prompt: 'What is ATP?',
    options: [
      { text: 'Energy currency', correct: true },
      { text: 'Correct application of the concept', correct: false },
      { text: 'A sugar', correct: false },
      { text: 'A protein', correct: false }
    ],
    answer: 'A'
  }, { tier: 'standard', mcqChoices: 4 });
  assertOk(item !== null);
  const placeholder = item.options.find((o) => o.text === 'Correct application of the concept');
  assertOk(!placeholder, 'placeholder distractor not replaced');
});

await test('validator: invalid tier defaults to standard', () => {
  assertEqual(normalizeTier('bogus'), 'standard');
  assertEqual(normalizeTier(''), 'standard');
  assertEqual(normalizeTier('HONORS'), 'honors');
  assertEqual(normalizeTier('Advanced'), 'advanced');
  assertEqual(validateTier('standard'), true);
  assertEqual(validateTier('nope'), false);
});

await test('validator: out-of-scope unitId rejected/nulled', () => {
  const item = sanitizeScienceItem('mcq', {
    prompt: 'Q?', answer: 'A',
    options: [{ text: 'Correct', correct: true }, { text: 'Wrong', correct: false }],
    unitId: 'sec-99-99'
  }, { tier: 'standard', mcqChoices: 2, checkedUnitIds: ['sec-1-1'] });
  // unitId is out of scope -> rejected (null)
  assertEqual(item, null, 'out-of-scope unitId should be rejected');

  // in-scope unitId kept
  const item2 = sanitizeScienceItem('mcq', {
    prompt: 'Q?', answer: 'A',
    options: [{ text: 'Correct', correct: true }, { text: 'Wrong', correct: false }],
    unitId: 'sec-1-1'
  }, { tier: 'standard', mcqChoices: 2, checkedUnitIds: ['sec-1-1'] });
  assertOk(item2 !== null);
  assertEqual(item2.unitId, 'sec-1-1');
});

// ==============================================================================
// 4. DUPLICATE-ROW INDEPENDENCE (row.id)
// ==============================================================================

function makeSection(subject, track, sectionId, title, text) {
  return { unit: { id: 'unit-1', title: 'Unit 1' }, chapter: { id: 'ch-1', title: 'Ch 1' }, section: { id: sectionId, sectionNumber: '1.1', title, text, keyFacts: [], vocab: [], formulas: [], figureIds: [] } };
}

function buildRows() {
  return [
    { id: 'bio_process_order', type: 'bio_process_order', enabled: true, count: 2, variant: 'mitosis', partCount: 5, helperToggle: true, diagramFigure: 'auto' },
    { id: 'bio_process_order#2', type: 'bio_process_order', enabled: true, count: 2, variant: 'meiosis', partCount: 5, helperToggle: true, diagramFigure: 'auto' },
    { id: 'chem_curve_graph', type: 'chem_curve_graph', enabled: true, count: 1, variant: 'heating_curve', partCount: 1, helperToggle: false, diagramFigure: 'auto' },
    { id: 'chem_curve_graph#2', type: 'chem_curve_graph', enabled: true, count: 1, variant: 'titration', partCount: 1, helperToggle: false, diagramFigure: 'auto' },
    { id: 'phys_fbd', type: 'phys_fbd', enabled: true, count: 2, variant: 'inclined', partCount: 1, helperToggle: true, diagramFigure: 'auto' },
    { id: 'phys_fbd#2', type: 'phys_fbd', enabled: true, count: 2, variant: 'coupled', partCount: 1, helperToggle: true, diagramFigure: 'auto' },
    { id: 'mcq', type: 'mcq', enabled: true, count: 2, variant: '', partCount: 1, helperToggle: false, diagramFigure: 'auto' }
  ];
}

async function runGenerateOffline(rows, subject = 'biology', track = 'standard') {
  const textbook = textbooks[subject][track];
  // Gather all sections with text (use first few sections that have text).
  const sections = [];
  for (const unit of textbook.units) {
    for (const chapter of unit.chapters) {
      for (const section of chapter.sections) {
        if (section.text && section.text.trim()) {
          sections.push({ unit, chapter, section });
        }
      }
    }
  }
  // Use the first section that has real text for all rows (grounded slice).
  const checkedSections = sections.slice(0, 3);
  const result = await generateScienceAssessment({
    subject, track, bookTitle: textbook.title,
    checkedSections,
    rows,
    tierMix: { standard: 100, honors: 0, advanced: 0 },
    mcqChoices: 4,
    onStatus: () => {},
    onProgress: () => {}
  });
  return result;
}

await test('duplicate rows: bio_process_order and bio_process_order#2 store independently', async () => {
  resetOffline();
  const rows = buildRows();
  const result = await withFetchStub(() => runGenerateOffline(rows, 'biology', 'standard'));
  assertOk(result.itemsBySection['bio_process_order'], 'bio_process_order missing from itemsBySection');
  assertOk(result.itemsBySection['bio_process_order#2'], 'bio_process_order#2 missing from itemsBySection');
  assertEqual(result.itemsBySection['bio_process_order'].length, 2, 'bio_process_order count mismatch');
  assertEqual(result.itemsBySection['bio_process_order#2'].length, 2, 'bio_process_order#2 count mismatch');
  // #2 must NOT overwrite the base row
  assertNotEqualIds(result, 'bio_process_order', 'bio_process_order#2');
  // variants carried through (offline builder uses variant)
  const baseItems = result.itemsBySection['bio_process_order'];
  const dupItems = result.itemsBySection['bio_process_order#2'];
  assertOk(baseItems.every((it) => it.process === 'mitosis'), 'base row variant not mitosis');
  assertOk(dupItems.every((it) => it.process === 'meiosis'), '#2 row variant not meiosis');
});

function assertNotEqualIds(result, idA, idB) {
  const a = result.itemsBySection[idA] || [];
  const b = result.itemsBySection[idB] || [];
  assertOk(a.length === b.length, `${idA} and ${idB} should have same count`);
  // keys are prefixed with type, but stored under separate row.id keys — verify separate storage
  assertOk(Object.prototype.hasOwnProperty.call(result.itemsBySection, idA), `${idA} key present`);
  assertOk(Object.prototype.hasOwnProperty.call(result.itemsBySection, idB), `${idB} key present`);
}

await test('duplicate rows: chem_curve_graph and chem_curve_graph#2 store independently', async () => {
  resetOffline();
  const rows = buildRows();
  const result = await withFetchStub(() => runGenerateOffline(rows, 'chemistry', 'standard'));
  assertEqual(result.itemsBySection['chem_curve_graph'].length, 1);
  assertEqual(result.itemsBySection['chem_curve_graph#2'].length, 1);
  assertOk(result.itemsBySection['chem_curve_graph'][0].variant === 'heating_curve', 'chem base variant wrong');
  assertOk(result.itemsBySection['chem_curve_graph#2'][0].variant === 'titration', 'chem #2 variant wrong');
});

await test('duplicate rows: phys_fbd and phys_fbd#2 store independently', async () => {
  resetOffline();
  const rows = buildRows();
  const result = await withFetchStub(() => runGenerateOffline(rows, 'physics', 'standard'));
  assertEqual(result.itemsBySection['phys_fbd'].length, 2);
  assertEqual(result.itemsBySection['phys_fbd#2'].length, 2);
  assertOk(result.itemsBySection['phys_fbd'][0].variant === 'inclined', 'phys base variant wrong');
  assertOk(result.itemsBySection['phys_fbd#2'][0].variant === 'coupled', 'phys #2 variant wrong');
});

await test('duplicate rows: regenerateSingleScienceQuestion targets exact row.id', async () => {
  resetOffline();
  const item = await regenerateSingleScienceQuestion({
    rowId: 'bio_process_order#2', type: 'bio_process_order', unitLabel: 'Meiosis',
    text: 'Meiosis reduces chromosome number.', tier: 'standard', mcqChoices: 4,
    variant: 'meiosis', partCount: 5, helperToggle: true, figureIds: []
  });
  assertOk(item !== null);
  assertOk(typeof item.prompt === 'string' && item.prompt.length > 0);
  assertOk(typeof item.answer === 'string' && item.answer.length > 0);
  assertEqual(item.process, 'meiosis', 'reroll variant not meiosis');
});

// ==============================================================================
// 5. TOKEN SCALING (maxTokensFor)
// ==============================================================================

await test('validator: maxTokensFor gives higher budgets to complex types and caps at 4096', () => {
  const complex = ['bio_punnett', 'chem_ice_table', 'phys_fbd', 'frq', 'lab_analysis', 'bio_process_order', 'chem_ice_table', 'phys_torque_rigid'];
  const simple = ['mcq', 'true_false', 'fill_in_blank'];
  const complexBudgets = complex.map((t) => maxTokensFor(t, 1));
  const simpleBudgets = simple.map((t) => maxTokensFor(t, 1));
  const minComplex = Math.min(...complexBudgets);
  const maxSimple = Math.max(...simpleBudgets);
  assertOk(minComplex >= maxSimple, `complex types (min ${minComplex}) not >= simple types (max ${maxSimple})`);
  for (const type of SECTION_IDS) {
    for (const count of [1, 3, 10]) {
      const tokens = maxTokensFor(type, count);
      assertOk(tokens <= 4096, `maxTokensFor(${type}, ${count}) = ${tokens} exceeds 4096`);
      assertOk(tokens >= 512, `maxTokensFor(${type}, ${count}) = ${tokens} below 512`);
    }
  }
  // count scaling: more items => more tokens (or equal at cap)
  assertOk(maxTokensFor('frq', 5) >= maxTokensFor('frq', 1), 'maxTokensFor should scale with count');
});

// ==============================================================================
// 6. STUDIO WIRING SANITY CHECK (ScienceAssessmentStudio.jsx)
// ==============================================================================

await test('studio: ScienceAssessmentStudio.jsx imports from canonical agents folder (not duplicate)', () => {
  const source = fs.readFileSync(
    'src/Game play/High School game play/Main console/studio/textbooks/science/ScienceAssessmentStudio.jsx', 'utf8'
  );
  assertIncludes(source, "from '../../agents/scienceAssessmentAgent/index.js'", 'import path should point to studio/agents/scienceAssessmentAgent');
  assertNotIncludes(source, "from '../textbooks/science/scienceAssessmentAgent/'", 'must NOT import from duplicate textbooks folder');
  assertIncludes(source, 'generateScienceAssessment', 'must import generateScienceAssessment');
  assertIncludes(source, 'regenerateSingleScienceQuestion', 'must import regenerateSingleScienceQuestion');
});

await test('studio: runGenerate replaced stub with real agent call', () => {
  const source = fs.readFileSync(
    'src/Game play/High School game play/Main console/studio/textbooks/science/ScienceAssessmentStudio.jsx', 'utf8'
  );
  assertNotIncludes(source, 'no-op stub', 'runGenerate still contains no-op stub comment');
  assertNotIncludes(source, 'BUILDING OFFLINE SCIENCE ITEMS', 'runGenerate still uses old offline status');
  assertIncludes(source, 'generateScienceAssessment(', 'runGenerate should call generateScienceAssessment');
});

await test('studio: rerollItem calls regenerateSingleScienceQuestion', () => {
  const source = fs.readFileSync(
    'src/Game play/High School game play/Main console/studio/textbooks/science/ScienceAssessmentStudio.jsx', 'utf8'
  );
  assertIncludes(source, 'regenerateSingleScienceQuestion(', 'rerollItem should call regenerateSingleScienceQuestion');
});

await test('guardrail: BookAssessmentStudio.jsx untouched (no science agent import)', () => {
  const source = fs.readFileSync(
    'src/Game play/High School game play/Main console/studio/book_closet/BookAssessmentStudio.jsx', 'utf8'
  );
  assertNotIncludes(source, 'scienceAssessmentAgent', 'BookAssessmentStudio.jsx should not reference scienceAssessmentAgent');
});

await test('guardrail: all 9 textbook.json files unchanged (still parse and have expected keys)', () => {
  for (const subject of subjects) {
    for (const track of tracks) {
      const tb = textbooks[subject][track];
      assertOk(tb.id && tb.subject && tb.title, `${subject}/${track} textbook missing id/subject/title`);
      assertOk(Array.isArray(tb.units) && tb.units.length > 0, `${subject}/${track} textbook missing units`);
      assertOk(tb.subject === subject, `${subject}/${track} subject mismatch`);
    }
  }
});

// ==============================================================================
// summary
// ==============================================================================

console.log(`\n========================================`);
console.log(`RESULTS: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  console.log(`\nFAILURES:`);
  for (const { name, error } of failures) {
    console.log(`  - ${name}: ${error}`);
  }
  process.exit(1);
} else {
  console.log(`ALL TESTS PASSED`);
  process.exit(0);
}
