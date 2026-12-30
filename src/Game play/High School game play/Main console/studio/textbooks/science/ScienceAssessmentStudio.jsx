// BookAssessmentStudio.jsx — integrated Book Quiz / Test / Reading Sheet (CW/HW)
// Assignment Builder for the English department in Retro-Academy. Same menu
// shape as VOCAB LISTS: course link, rigor track, drag-to-reorder sections,
// live paginated paper preview with click-to-edit text, PAPER & WASTE meter,
// and SAVE TO LIBRARY.
//
// PARITY NOTES vs VocabListsStudio.jsx
// 1. One unified ordered section list holds question types AND formats (`fmt:`
//    prefix on format ids keeps `matching` from colliding). Parts number
//    I, II, III… strictly in that list order everywhere.
// 2. Card `4 · QUESTIONS` merges question types + question formats into one
//    panel, with TOTAL ITEMS / PTS next to GENERATE / SHUFFLE / FORM A / B
//    inline, plus Vocab's exact PRINT OPTIONS chip bar at the bottom.
// 3. Full inline question editing in the paper preview: editable prompt,
//    editable MCQ choices (A–E) with clickable correct-answer selector,
//    editable Short Answer / Essay / Fill-in prompts, per-item ↻ re-roll,
//    delete and add buttons. Teacher key updates immediately.
// 4. Pagination keeps individual question items intact (break-inside avoid)
//    and attaches each section header to its first question (break-after
//    avoid). Questions flow continuously across pages; long sections continue
//    onto as many pages as needed instead of dropping items.

import { useEffect, useMemo, useRef, useState } from 'react';
import PreviewModal from '../../../PreviewModal.jsx';
import PaperSheetHeader from '../../paperSheet.jsx';
import { paperSheetStyles } from '../../paperSheetStyles.js';
import { estimateVocabPrint, WASTE_LEVELS } from '../../costMeter.js';
import { Chip, Stat, EditableText, WordBankBox, studioStyles as baseStyles } from '../../studioShared.jsx';
import { subjectKeyFromCourse } from '../../courseModel.js';
import MathFormula from '../../MathFormula.jsx';
import { listTextbookCourses, flattenSections, textbookCourseKey } from '../index.js';
import {
  generateScienceAssessment,
  regenerateSingleScienceQuestion
} from '../../agents/scienceAssessmentAgent/index.js';
import {
  TRACK_ORDER,
  TRACK_LABELS,
  trackFromCourseLabel,
  rigorBadge,
  partLabel,
  clampExtraBlankPages,
  MAX_EXTRA_BLANK_PAGES,
  shuffleWithSeed,
} from '../english/vocab/index.js';
import { DETAILED_FIGURES as BIO_DETAILED_FIGURES } from './biology/detailedFigures.js';
import { getFigure as getBiologyFigure } from './biology/figures.js';
import { getFigure as getChemistryFigure } from './chemistry/figures.js';
import { getFigure as getPhysicsFigure } from './physics/figures.js';
import diagramFigureIndex from '../../agents/scienceAssessmentAgent/reference/diagram_figure_index.json' with { type: 'json' };

// Unified real-diagram lookup. Biology detailed figures (bio-adv-* and bio-std-*)
// come FIRST so placeholder boxes from biology/figures.js never render.
export function getScienceFigure(subject, figureId) {
  const id = String(figureId ?? '').trim();
  if (!id) return null;
  const key = String(subject ?? '').trim().toLowerCase();
  if (key === 'biology') {
    const detailed = BIO_DETAILED_FIGURES[id];
    if (detailed) return { id, title: detailed.title, caption: detailed.caption, render: detailed.render };
    // bio-adv-* MUST come from detailedFigures.js; never render a placeholder card.
    if (id.startsWith('bio-adv-')) return null;
    return getBiologyFigure(id);
  }
  if (key === 'chemistry') return getChemistryFigure(id);
  if (key === 'physics') return getPhysicsFigure(id);
  return BIO_DETAILED_FIGURES[id]
    ? { id, title: BIO_DETAILED_FIGURES[id].title, caption: BIO_DETAILED_FIGURES[id].caption, render: BIO_DETAILED_FIGURES[id].render }
    : (getBiologyFigure(id) || getChemistryFigure(id) || getPhysicsFigure(id));
}

const DIAGRAM_MODE_OPTIONS = [
  { value: 'label', label: 'LABEL PARTS (A, B, C...)' },
  { value: 'identify', label: 'IDENTIFY STRUCTURE / PROCESS' },
  { value: 'interpret', label: 'INTERPRET GRAPH / DATA' }
];

// Science-paper readability overrides (used ONLY by this studio, not BookAssessmentStudio).
const sciencePaperStyleOverrides = {
  quizItem: { marginTop: '16px' },
  quizPromptRow: { display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', lineHeight: '1.6', color: '#141414' },
  quizPrompt: { flex: '1 1 auto', minWidth: 0, color: '#141414', fontWeight: '500' },
  mcList: { margin: '8px 0 0 26px', display: 'flex', flexDirection: 'column', gap: '6px' },
  mcOption: { display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12.5px', lineHeight: '1.55', padding: '3px 8px', borderRadius: '4px', color: '#141414' },
  mcLetter: { fontWeight: 'bold', flex: '0 0 22px', color: '#141414' },
  mcText: { flex: '1 1 auto', minWidth: 0, color: '#141414' },
  keyHighlight: { backgroundColor: '#d8ffd0', outline: '2px solid #1f6f1f' },
  keyCheck: { color: '#1f5f1f', fontWeight: 'bold', marginLeft: 'auto' },
  keyAnswer: { margin: '8px 0 0 26px', padding: '7px 10px', fontSize: '12px', lineHeight: '1.55', backgroundColor: '#e6f7e1', borderLeft: '4px solid #1f5f1f', color: '#123412', borderRadius: '3px' },
  keyTag: { display: 'inline-block', fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px', color: '#ffffff', backgroundColor: '#1f5f1f', borderRadius: '3px', padding: '2px 6px', marginRight: '6px', verticalAlign: 'baseline' },
  keyAnswerText: { marginLeft: '0', fontStyle: 'normal', fontWeight: '500', color: '#123412' },
  answerLine: { borderBottom: '1.5px solid #333', height: '26px', marginTop: '6px' },
  matchingGrid: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)', gap: '18px', marginTop: '10px' },
  matchRow: { display: 'flex', alignItems: 'baseline', gap: '8px', fontSize: '12.5px', lineHeight: '1.6', minHeight: '26px', color: '#141414' },
  matchTerm: { flex: '1 1 auto', minWidth: 0 },
  matchDef: { flex: '1 1 auto', minWidth: 0 },
  matchBlank: { flex: '0 0 auto', fontWeight: 'bold', letterSpacing: '1px', padding: '0 4px' },
  matchLetter: { fontWeight: 'bold', flex: '0 0 22px' },
  blankRow: { display: 'flex', alignItems: 'flex-end', gap: '8px', marginTop: '6px', fontSize: '12px' },
  blankLine: { flex: '1 1 auto', borderBottom: '1.5px solid #333', height: '22px', minWidth: '80px' },
  wordField: { fontWeight: 'bold', fontSize: '11px', letterSpacing: '0.8px', flex: '0 0 auto', paddingTop: '2px', color: '#141414' },
  paperSectionHead: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', borderBottom: '2.5px solid #141414', paddingBottom: '4px', marginTop: '16px', color: '#141414' },
  paperSectionTitle: { fontWeight: 'bold', fontSize: '14px', letterSpacing: '1.2px', color: '#141414' },
  paperSectionPoints: { fontSize: '11px', letterSpacing: '0.8px', fontWeight: 'bold', color: '#141414' },
  paperSectionInstructions: { fontSize: '11.5px', fontStyle: 'italic', marginTop: '4px', lineHeight: '1.5', color: '#1c1c1c' }
};
const styles = { ...baseStyles, ...sciencePaperStyleOverrides };

const SCIENCE_BOX_META = {
  calculation: { label: 'SHOW YOUR WORK', kind: 'lines' },
  frq: { label: 'FREE RESPONSE', kind: 'lines' },
  lab_analysis: { label: 'LAB ANALYSIS', kind: 'lines' },
  chem_bohr_orbital: { label: 'BOHR / ORBITAL DIAGRAM', kind: 'grid' },
  chem_lewis_vsepr: { label: 'LEWIS DOT & VSEPR', kind: 'grid' },
  chem_nomenclature: { label: 'NAME ↔ FORMULA WORKSPACE', kind: 'lines' },
  chem_equation_balance: { label: 'EQUATION BALANCING WORKSPACE', kind: 'lines' },
  chem_stoich_bridge: { label: 'STOICHIOMETRY UNIT BRIDGE', kind: 'grid' },
  chem_particulate: { label: 'PARTICULATE BEAKER DRAWING', kind: 'grid' },
  chem_curve_graph: { label: 'CURVE / GRAPH', kind: 'grid' },
  chem_ice_table: { label: 'ICE TABLE', kind: 'ice' },
  chem_redox_cell: { label: 'REDOX / GALVANIC CELL', kind: 'grid' },
  chem_nuclear_decay: { label: 'NUCLEAR DECAY DIAGRAM', kind: 'grid' },
  chem_cer: { label: 'CER & ERROR ANALYSIS', kind: 'cer' },
  phys_motion_graph: { label: 'MOTION GRAPH', kind: 'grid' },
  phys_vector_canvas: { label: 'VECTOR / COMPONENT CANVAS', kind: 'grid' },
  phys_fbd: { label: 'FREE-BODY DIAGRAM', kind: 'grid' },
  phys_energy_bar: { label: 'ENERGY BAR CHART (LOL)', kind: 'grid' },
  phys_momentum_vec: { label: 'MOMENTUM / COLLISION DIAGRAM', kind: 'grid' },
  phys_torque_rigid: { label: 'EXTENDED FBD / TORQUE DIAGRAM', kind: 'grid' },
  phys_wave_sketch: { label: 'WAVE / STANDING WAVE SKETCH', kind: 'grid' },
  phys_pv_diagram: { label: 'PV DIAGRAM', kind: 'grid' },
  phys_field_diagram: { label: 'ELECTRIC / MAGNETIC FIELD DIAGRAM', kind: 'grid' },
  phys_circuit: { label: 'CIRCUIT DIAGRAM', kind: 'grid' },
  phys_ray_diagram: { label: 'OPTICS RAY DIAGRAM', kind: 'grid' },
  phys_modern_energy: { label: 'ATOMIC ENERGY-LEVEL DIAGRAM', kind: 'grid' },
  phys_cer: { label: 'CER & ERROR ANALYSIS', kind: 'cer' }
};

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SECTION_IDS = [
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

const SECTION_META = {
  mcq: { label: 'MCQ (MULTIPLE CHOICE)', title: 'MULTIPLE CHOICE', cap: 50 },
  true_false: { label: 'TRUE / FALSE', title: 'TRUE / FALSE', cap: 20 },
  matching: { label: 'MATCHING', title: 'MATCHING', cap: 20 },
  fill_in_blank: { label: 'FILL-IN-THE-BLANK', title: 'FILL-IN-THE-BLANK', cap: 20 },
  calculation: { label: 'CALCULATION', title: 'CALCULATION', cap: 20 },
  diagram_id: { label: 'DIAGRAM IDENTIFICATION', title: 'DIAGRAM IDENTIFICATION', cap: 20 },
  short_answer: { label: 'SHORT ANSWER', title: 'SHORT ANSWER', cap: 20 },
  frq: { label: 'FREE RESPONSE (FRQ)', title: 'FREE RESPONSE', cap: 10 },
  lab_analysis: { label: 'LAB ANALYSIS', title: 'LAB ANALYSIS', cap: 10 },
  bio_punnett: { label: 'PUNNETT GRID', title: 'PUNNETT GRID', cap: 10 },
  bio_pedigree: { label: 'PEDIGREE ANALYZER', title: 'PEDIGREE ANALYZER', cap: 6 },
  bio_dna_pipeline: { label: 'DNA → mRNA → PROTEIN', title: 'DNA → mRNA → PROTEIN', cap: 10 },
  bio_process_order: { label: 'PROCESS ORDERING', title: 'PROCESS ORDERING', cap: 10 },
  bio_cladogram: { label: 'CLADOGRAM BUILDER', title: 'CLADOGRAM BUILDER', cap: 6 },
  bio_food_web: { label: 'FOOD WEB / ARROWS', title: 'FOOD WEB / ARROWS', cap: 6 },
  bio_graph_error: { label: 'GRAPH & ERROR BARS', title: 'GRAPH & ERROR BARS', cap: 6 },
  bio_cer: { label: 'CER RESPONSE', title: 'CER RESPONSE', cap: 6 },
  chem_bohr_orbital: { label: 'BOHR / ORBITAL DIAGRAM', title: 'BOHR / ORBITAL DIAGRAM', cap: 10 },
  chem_lewis_vsepr: { label: 'LEWIS DOT & VSEPR', title: 'LEWIS DOT & VSEPR', cap: 10 },
  chem_nomenclature: { label: 'NOMENCLATURE (NAME ↔ FORMULA)', title: 'NOMENCLATURE (NAME ↔ FORMULA)', cap: 12 },
  chem_equation_balance: { label: 'EQUATION BALANCER', title: 'EQUATION BALANCER', cap: 12 },
  chem_stoich_bridge: { label: 'STOICHIOMETRY / UNIT BRIDGE', title: 'STOICHIOMETRY / UNIT BRIDGE', cap: 8 },
  chem_particulate: { label: 'PARTICULATE BEAKER DRAWING', title: 'PARTICULATE BEAKER DRAWING', cap: 6 },
  chem_curve_graph: { label: 'CURVES & GRAPHS', title: 'CURVES & GRAPHS', cap: 8 },
  chem_ice_table: { label: 'ICE TABLE / EQUILIBRIUM', title: 'ICE TABLE / EQUILIBRIUM', cap: 6 },
  chem_redox_cell: { label: 'REDOX / GALVANIC CELL', title: 'REDOX / GALVANIC CELL', cap: 6 },
  chem_nuclear_decay: { label: 'NUCLEAR DECAY & HALF-LIFE', title: 'NUCLEAR DECAY & HALF-LIFE', cap: 8 },
  chem_cer: { label: 'CER & ERROR ANALYSIS', title: 'CER & ERROR ANALYSIS', cap: 6 },
  phys_motion_graph: { label: 'MOTION GRAPH SKETCHING', title: 'MOTION GRAPH SKETCHING', cap: 8 },
  phys_vector_canvas: { label: 'VECTOR / COMPONENT CANVAS', title: 'VECTOR / COMPONENT CANVAS', cap: 8 },
  phys_fbd: { label: 'FREE-BODY DIAGRAM (FBD)', title: 'FREE-BODY DIAGRAM (FBD)', cap: 10 },
  phys_energy_bar: { label: 'ENERGY BAR CHART (LOL)', title: 'ENERGY BAR CHART (LOL)', cap: 8 },
  phys_momentum_vec: { label: 'MOMENTUM / COLLISION DIAGRAM', title: 'MOMENTUM / COLLISION DIAGRAM', cap: 8 },
  phys_torque_rigid: { label: 'EXTENDED FBD / TORQUE & ROTATION', title: 'EXTENDED FBD / TORQUE & ROTATION', cap: 6 },
  phys_wave_sketch: { label: 'WAVE / STANDING WAVE SKETCH', title: 'WAVE / STANDING WAVE SKETCH', cap: 8 },
  phys_pv_diagram: { label: 'PV DIAGRAM / THERMO CURVES', title: 'PV DIAGRAM / THERMO CURVES', cap: 6 },
  phys_field_diagram: { label: 'ELECTRIC / MAGNETIC FIELDS', title: 'ELECTRIC / MAGNETIC FIELDS', cap: 6 },
  phys_circuit: { label: 'CIRCUIT DIAGRAM BUILDER', title: 'CIRCUIT DIAGRAM BUILDER', cap: 8 },
  phys_ray_diagram: { label: 'OPTICS RAY DIAGRAM', title: 'OPTICS RAY DIAGRAM', cap: 8 },
  phys_modern_energy: { label: 'ATOMIC ENERGY-LEVEL TRANSITIONS', title: 'ATOMIC ENERGY-LEVEL TRANSITIONS', cap: 6 },
  phys_cer: { label: 'CER & ERROR ANALYSIS', title: 'CER & ERROR ANALYSIS', cap: 6 }
};

const BIO_EXCLUSIVE_IDS = [
  'bio_punnett', 'bio_pedigree', 'bio_dna_pipeline', 'bio_process_order',
  'bio_cladogram', 'bio_food_web', 'bio_graph_error', 'bio_cer'
];

const BIO_EXCLUSIVE_SECTIONS = {
  standard: {
    bio_punnett: ['sec-9-1', 'sec-9-2'],
    bio_pedigree: ['sec-9-2'],
    bio_dna_pipeline: ['sec-10-1', 'sec-10-2'],
    bio_process_order: ['sec-6-1', 'sec-6-2', 'sec-7-1', 'sec-7-2', 'sec-8-1', 'sec-10-2'],
    bio_cladogram: ['sec-12-2'],
    bio_food_web: ['sec-13-1', 'sec-13-2'],
    bio_graph_error: [],
    bio_cer: ['sec-1-1']
  },
  honors: {
    bio_punnett: ['sec-9-1', 'sec-9-2'],
    bio_pedigree: ['sec-9-2'],
    bio_dna_pipeline: ['sec-10-1', 'sec-10-2', 'sec-11-1', 'sec-11-2'],
    bio_process_order: ['sec-3-1', 'sec-4-1', 'sec-6-1', 'sec-6-2', 'sec-7-1', 'sec-8-1', 'sec-11-1', 'sec-11-2'],
    bio_cladogram: ['sec-15-1', 'sec-15-2'],
    bio_food_web: ['sec-17-1', 'sec-17-2'],
    bio_graph_error: ['sec-1-1', 'sec-18-1'],
    bio_cer: ['sec-1-1']
  },
  advanced: {
    bio_punnett: ['sec-11-1', 'sec-11-2'],
    bio_pedigree: ['sec-12-1'],
    bio_dna_pipeline: ['sec-13-1', 'sec-13-2'],
    bio_process_order: ['sec-3-1', 'sec-5-1', 'sec-5-2', 'sec-8-1', 'sec-8-2', 'sec-9-1', 'sec-10-1', 'sec-13-2'],
    bio_cladogram: ['sec-17-1', 'sec-17-2'],
    bio_food_web: ['sec-23-2'],
    bio_graph_error: ['sec-1-1', 'sec-23-1'],
    bio_cer: ['sec-1-1']
  }
};

const BIO_VARIANT_OPTIONS = {
  bio_punnett: [
    { value: 'monohybrid', label: 'Monohybrid (2×2)' },
    { value: 'dihybrid', label: 'Dihybrid (4×4)' },
    { value: 'sex_linked', label: 'Sex-Linked (X-linked)' },
    { value: 'incomplete', label: 'Incomplete / Codominance' }
  ],
  bio_pedigree: [
    { value: 'random', label: 'Random Mix' },
    { value: 'autosomal_recessive', label: 'Autosomal Recessive' },
    { value: 'autosomal_dominant', label: 'Autosomal Dominant' },
    { value: 'x_linked_recessive', label: 'X-Linked Recessive' }
  ],
  bio_dna_pipeline: [
    { value: 'central_dogma', label: 'DNA → mRNA → Protein' },
    { value: 'transcription', label: 'DNA → mRNA' },
    { value: 'replication', label: 'DNA → DNA (Replication)' },
    { value: 'mutation', label: 'Point / Frameshift Mutation' }
  ],
  bio_cladogram: [
    { value: 'trait_table', label: 'Build from Trait Table' },
    { value: 'label_nodes', label: 'Label Nodes & Outgroup' },
    { value: 'parsimony', label: 'Sister Taxa / Parsimony' }
  ],
  bio_food_web: [
    { value: 'arrows', label: 'Food Web Arrows' },
    { value: 'pyramid', label: 'Energy Pyramid (10% Rule)' },
    { value: 'feedback', label: 'Feedback Loop' }
  ],
  bio_graph_error: [
    { value: 'bar_sem', label: 'Bar + ±SEM Error Bars' },
    { value: 'line_scatter', label: 'Line / Scatter Plot' },
    { value: 'box_whisker', label: 'Box-and-Whisker Overlap' }
  ],
  bio_cer: [
    { value: 'cer', label: 'Claim–Evidence–Reasoning' },
    { value: 'iv_dv', label: 'IV / DV / Controls' },
    { value: 'null_error', label: 'Null Hypothesis + Error' }
  ]
};

const CHEM_EXCLUSIVE_IDS = [
  'chem_bohr_orbital', 'chem_lewis_vsepr', 'chem_nomenclature', 'chem_equation_balance',
  'chem_stoich_bridge', 'chem_particulate', 'chem_curve_graph', 'chem_ice_table',
  'chem_redox_cell', 'chem_nuclear_decay', 'chem_cer'
];

const CHEM_EXCLUSIVE_SECTIONS = {
  standard: {
    chem_bohr_orbital: ['sec-3-2', 'sec-4-1'],
    chem_lewis_vsepr: ['sec-5-2'],
    chem_nomenclature: ['sec-6-1', 'sec-6-2'],
    chem_equation_balance: ['sec-7-1', 'sec-7-2', 'sec-8-1', 'sec-8-2'],
    chem_stoich_bridge: ['sec-9-1', 'sec-9-2', 'sec-10-1', 'sec-10-2'],
    chem_particulate: ['sec-2-1', 'sec-11-1', 'sec-13-1'],
    chem_curve_graph: ['sec-11-2', 'sec-13-2', 'sec-16-1'],
    chem_ice_table: [],
    chem_redox_cell: [],
    chem_nuclear_decay: [],
    chem_cer: ['sec-1-1', 'sec-1-2']
  },
  honors: {
    chem_bohr_orbital: ['sec-3-1', 'sec-4-2'],
    chem_lewis_vsepr: ['sec-7-1', 'sec-7-2', 'sec-8-1'],
    chem_nomenclature: ['sec-6-2'],
    chem_equation_balance: ['sec-9-1', 'sec-9-2', 'sec-20-2'],
    chem_stoich_bridge: ['sec-10-1', 'sec-10-2', 'sec-13-2'],
    chem_particulate: ['sec-2-1', 'sec-9-2', 'sec-12-1'],
    chem_curve_graph: ['sec-14-2', 'sec-15-2', 'sec-17-1', 'sec-19-2'],
    chem_ice_table: ['sec-18-1', 'sec-18-2'],
    chem_redox_cell: ['sec-20-1', 'sec-20-2'],
    chem_nuclear_decay: [],
    chem_cer: ['sec-1-1', 'sec-1-3']
  },
  advanced: {
    chem_bohr_orbital: ['sec-3-2', 'sec-4-1'],
    chem_lewis_vsepr: ['sec-6-1', 'sec-6-2'],
    chem_nomenclature: ['sec-5-2'],
    chem_equation_balance: ['sec-9-1', 'sec-9-2'],
    chem_stoich_bridge: ['sec-10-1', 'sec-10-2'],
    chem_particulate: ['sec-9-1', 'sec-12-1', 'sec-13-1', 'sec-13-2'],
    chem_curve_graph: ['sec-7-2', 'sec-8-1', 'sec-13-2', 'sec-17-2', 'sec-22-2'],
    chem_ice_table: ['sec-19-1', 'sec-19-2', 'sec-20-1', 'sec-20-2', 'sec-21-1', 'sec-22-1'],
    chem_redox_cell: ['sec-9-2', 'sec-23-1', 'sec-23-2'],
    chem_nuclear_decay: ['sec-24-1', 'sec-24-2'],
    chem_cer: ['sec-1-1']
  }
};

const CHEM_VARIANT_OPTIONS = {
  chem_bohr_orbital: [
    { value: 'bohr_model', label: 'Bohr Model (Draw Atom/Ion)' },
    { value: 'particle_table', label: 'Subatomic Particle Table' },
    { value: 'orbital_box', label: 'Orbital Box Diagram (↑↓)' },
    { value: 'electron_config', label: 'Electron Config + Noble Gas' },
    { value: 'pes_spectrum', label: 'PES Spectrum Read [Adv]' }
  ],
  chem_lewis_vsepr: [
    { value: 'lewis_basic', label: 'Basic Lewis Dot (Octet)' },
    { value: 'resonance', label: 'Resonance & Formal Charge' },
    { value: 'vsepr_shape', label: 'VSEPR Shape & Bond Angle' },
    { value: 'hybridization', label: 'Hybridization + σ/π Bonds' }
  ],
  chem_nomenclature: [
    { value: 'ionic', label: 'Ionic Naming ↔ Formula' },
    { value: 'covalent', label: 'Covalent Prefixes ↔ Formula' },
    { value: 'acids_polyatomic', label: 'Acids & Polyatomic Ions' },
    { value: 'mixed', label: 'Mixed Nomenclature Table' }
  ],
  chem_equation_balance: [
    { value: 'balance', label: 'Balance Coefficients' },
    { value: 'classify', label: 'Classify 5 Reaction Types' },
    { value: 'ionic', label: 'Complete & Net Ionic' },
    { value: 'redox_half', label: 'Redox Half-Reactions' }
  ],
  chem_stoich_bridge: [
    { value: 'mol_gram', label: 'Mol ↔ Gram Bridge' },
    { value: 'mass_mass', label: 'Full Mass-to-Mass Track' },
    { value: 'limiting_yield', label: 'Limiting Reactant & % Yield' },
    { value: 'empirical', label: 'Empirical / Combustion' }
  ],
  chem_particulate: [
    { value: 'dissolution', label: 'Dissolution / Electrolytes' },
    { value: 'limiting_beakers', label: 'Limiting Reactant Beakers' },
    { value: 'gas_box', label: 'Gas Pressure / Temp Box' },
    { value: 'precipitation', label: 'Precipitation / Net Ionic' },
    { value: 'dilution', label: 'Dilution / Concentration Beaker' }
  ],
  chem_curve_graph: [
    { value: 'heating_curve', label: 'Heating / Cooling Curve' },
    { value: 'phase_diagram', label: 'Phase Diagram (Triple Pt)' },
    { value: 'solubility', label: 'Solubility Curve' },
    { value: 'potential_energy', label: 'Potential Energy Profile' },
    { value: 'titration', label: 'Titration Curve (Half-Eq / Eq Pt)' },
    { value: 'kinetics', label: 'Kinetics Plot (0th/1st/2nd + 2nd Trial)' },
    { value: 'beers_law', label: 'Beer\'s Law Calibration Curve' }
  ],
  chem_ice_table: [
    { value: 'kc_kp', label: 'Kc / Kp ICE Table' },
    { value: 'ksp_common', label: 'Ksp / Common Ion' },
    { value: 'weak_acid_base', label: 'Weak Acid / Base (Ka / Kb)' },
    { value: 'buffer', label: 'Buffer (Henderson-Hasselbalch)' }
  ],
  chem_redox_cell: [
    { value: 'oxidation_numbers', label: 'Assign Oxidation Numbers' },
    { value: 'galvanic_cell', label: 'Label Galvanic Cell + e⁻ Flow' },
    { value: 'electrolytic', label: 'Electrolytic / Faraday Cell' }
  ],
  chem_nuclear_decay: [
    { value: 'balance_nuclear', label: 'Balance Nuclear Equations' },
    { value: 'half_life', label: 'Half-Life Decay Table' }
  ],
  chem_cer: [
    { value: 'cer', label: 'Claim–Evidence–Reasoning' },
    { value: 'sig_figs_error', label: 'Sig Figs & % Error' },
    { value: 'systematic_error', label: 'Systematic Error Analysis' }
  ]
};

const PHYS_EXCLUSIVE_IDS = [
  'phys_motion_graph', 'phys_vector_canvas', 'phys_fbd', 'phys_energy_bar',
  'phys_momentum_vec', 'phys_torque_rigid', 'phys_wave_sketch', 'phys_pv_diagram',
  'phys_field_diagram', 'phys_circuit', 'phys_ray_diagram', 'phys_modern_energy',
  'phys_cer'
];

const PHYS_EXCLUSIVE_SECTIONS = {
  standard: {
    phys_motion_graph: ['sec-2-2', 'sec-3-1', 'sec-3-2'],
    phys_vector_canvas: ['sec-2-1', 'sec-4-1'],
    phys_fbd: ['sec-4-1', 'sec-4-2', 'sec-5-1'],
    phys_energy_bar: ['sec-6-1', 'sec-6-2'],
    phys_momentum_vec: ['sec-7-1', 'sec-7-2'],
    phys_torque_rigid: [],
    phys_wave_sketch: ['sec-9-1', 'sec-9-2', 'sec-10-2'],
    phys_pv_diagram: [],
    phys_field_diagram: ['sec-12-2', 'sec-14-1'],
    phys_circuit: ['sec-13-1', 'sec-13-2'],
    phys_ray_diagram: ['sec-11-1'],
    phys_modern_energy: ['sec-14-2'],
    phys_cer: ['sec-1-1', 'sec-1-2']
  },
  honors: {
    phys_motion_graph: ['sec-2-2', 'sec-3-1', 'sec-3-2'],
    phys_vector_canvas: ['sec-1-2', 'sec-4-1', 'sec-4-2'],
    phys_fbd: ['sec-5-1', 'sec-5-2', 'sec-6-1', 'sec-6-2', 'sec-7-1'],
    phys_energy_bar: ['sec-9-1', 'sec-9-2'],
    phys_momentum_vec: ['sec-11-1', 'sec-11-2'],
    phys_torque_rigid: ['sec-7-2'],
    phys_wave_sketch: ['sec-14-1', 'sec-14-2', 'sec-15-2'],
    phys_pv_diagram: ['sec-13-2'],
    phys_field_diagram: ['sec-17-1', 'sec-17-2', 'sec-19-1', 'sec-19-2'],
    phys_circuit: ['sec-18-1', 'sec-18-2'],
    phys_ray_diagram: ['sec-16-1', 'sec-16-2'],
    phys_modern_energy: ['sec-20-1', 'sec-20-2'],
    phys_cer: ['sec-1-1']
  },
  advanced: {
    phys_motion_graph: ['sec-1-2', 'sec-2-1', 'sec-2-2', 'sec-10-2'],
    phys_vector_canvas: ['sec-3-1', 'sec-3-2'],
    phys_fbd: ['sec-4-1', 'sec-4-2', 'sec-5-1', 'sec-6-1', 'sec-9-2'],
    phys_energy_bar: ['sec-7-2', 'sec-7-3', 'sec-9-5', 'sec-10-2'],
    phys_momentum_vec: ['sec-8-1', 'sec-8-2', 'sec-9-6'],
    phys_torque_rigid: ['sec-9-1', 'sec-9-2', 'sec-9-3', 'sec-9-4', 'sec-9-5'],
    phys_wave_sketch: ['sec-10-1', 'sec-11-1', 'sec-11-2', 'sec-19-1'],
    phys_pv_diagram: ['sec-14-2'],
    phys_field_diagram: ['sec-15-1', 'sec-15-2', 'sec-17-1'],
    phys_circuit: ['sec-16-1', 'sec-16-2'],
    phys_ray_diagram: ['sec-18-1'],
    phys_modern_energy: ['sec-20-1'],
    phys_cer: ['sec-1-1', 'sec-1-2']
  }
};

const PHYS_VARIANT_OPTIONS = {
  phys_motion_graph: [
    { value: 'xt_to_vt', label: 'x–t → v–t Sketch' },
    { value: 'vt_to_at', label: 'v–t → a–t Sketch' },
    { value: 'area_curve', label: 'Area Under Curve (Displacement)' },
    { value: 'shm_trace', label: 'SHM Position / Velocity Trace' },
    { value: 'com_position', label: 'Multi-Object / COM Position–Time' }
  ],
  phys_vector_canvas: [
    { value: 'tip_to_tail', label: 'Tip-to-Tail Vector Sum' },
    { value: 'components', label: 'Break Into x/y Components' },
    { value: 'projectile', label: 'Projectile Trajectory + Velocity Vectors' }
  ],
  phys_fbd: [
    { value: 'horizontal', label: 'Horizontal Surface' },
    { value: 'inclined', label: 'Inclined Plane (μ_s / μ_k)' },
    { value: 'hanging', label: 'Hanging / Tension' },
    { value: 'circular', label: 'Circular / Banked Curve' },
    { value: 'coupled', label: 'Coupled / Atwood System' }
  ],
  phys_energy_bar: [
    { value: 'lol', label: 'LOL Chart (KE/PE_g/PE_s/E_th)' },
    { value: 'boundary', label: 'System Boundary + Flow' },
    { value: 'work_graph', label: 'Force-vs-Position Work Graph' }
  ],
  phys_momentum_vec: [
    { value: 'collision', label: 'Before / After Collision Sketch' },
    { value: 'scaled', label: 'Scaled Momentum Vectors' },
    { value: 'impulse_bar', label: 'Impulse–Momentum Bar Chart' },
    { value: 'components_2d', label: '2D Momentum Components [Adv]' }
  ],
  phys_torque_rigid: [
    { value: 'extended', label: 'Extended Body FBD (Lever Arm)' },
    { value: 'statics', label: 'Beam / Ladder Statics' },
    { value: 'rolling', label: 'Rolling Object Forces' }
  ],
  phys_wave_sketch: [
    { value: 'label', label: 'Label Wavelength / Amplitude' },
    { value: 'harmonics', label: 'Standing Wave Harmonics (Nodes/Antinodes)' },
    { value: 'pipes', label: 'Open vs. Closed Pipe' },
    { value: 'double_slit', label: 'Double-Slit Interference [Adv]' }
  ],
  phys_pv_diagram: [
    { value: 'label_process', label: 'Label Isobaric/Isochoric/Isothermal/Adiabatic' },
    { value: 'work_area', label: 'Work = Enclosed Area' },
    { value: 'cycle', label: 'Draw Cycle Step' },
    { value: 'maxwell', label: 'Maxwell–Boltzmann Speed Curve Shift' }
  ],
  phys_field_diagram: [
    { value: 'point_charge', label: 'Point Charge Field Lines' },
    { value: 'parallel_plate', label: 'Parallel Plate Uniform Field' },
    { value: 'magnetic', label: 'Magnetic Field + Right-Hand Rule' },
    { value: 'lenz', label: "Induced Current (Lenz's Law)" }
  ],
  phys_circuit: [
    { value: 'series_parallel', label: 'Series / Parallel Schematic' },
    { value: 'compound', label: 'Compound Circuit + Ammeter/Voltmeter' },
    { value: 'kirchhoff', label: 'Kirchhoff Loop Labeling [Adv]' },
    { value: 'rc', label: 'RC Circuit Diagram [Adv]' }
  ],
  phys_ray_diagram: [
    { value: 'mirror', label: 'Plane / Concave / Convex Mirror' },
    { value: 'lens', label: 'Converging / Diverging Lens' },
    { value: 'snell', label: "Snell's Law Refraction Interface" }
  ],
  phys_modern_energy: [
    { value: 'transitions', label: 'Atomic Energy-Level Transition Arrows' },
    { value: 'photon', label: 'Photon Emission (E vs. λ) Sketch' },
    { value: 'photoelectric', label: 'Photoelectric Stopping Potential Graph' }
  ],
  phys_cer: [
    { value: 'cer', label: 'Claim–Evidence–Reasoning' },
    { value: 'linearization', label: 'Linearization & Slope Analysis' },
    { value: 'uncertainty', label: 'Uncertainty & % Error' }
  ]
};

const PHYS_EXCLUSIVE_META = {
  phys_motion_graph: {
    selectLabel: 'MOTION GRAPH TASK',
    countLabel: 'SEGMENTS', count: { min: 2, max: 5, default: 3 },
    helper: 'SHOW GRID NUMBERS', helperDefault: true
  },
  phys_vector_canvas: {
    selectLabel: 'VECTOR TASK',
    countLabel: 'VECTORS', count: { min: 2, max: 4, default: 3 },
    helper: 'INCLUDE AXES', helperDefault: true
  },
  phys_fbd: {
    selectLabel: 'FBD SCENARIO',
    countLabel: 'FORCES TO LABEL', count: { min: 2, max: 6, default: 4 },
    helper: 'FORCE SYMBOL BANK', helperDefault: true
  },
  phys_energy_bar: {
    selectLabel: 'ENERGY CHART TASK',
    countLabel: 'SNAPSHOTS', count: { min: 2, max: 3, default: 2 },
    helper: 'INCLUDE FRICTION (E_th)', helperDefault: true
  },
  phys_momentum_vec: {
    selectLabel: 'MOMENTUM TASK',
    countLabel: 'OBJECTS', count: { min: 2, max: 3, default: 2 },
    helper: 'SHOW MASSES', helperDefault: true
  },
  phys_torque_rigid: {
    selectLabel: 'TORQUE TASK',
    countLabel: 'FORCES', count: { min: 2, max: 5, default: 3 },
    helper: 'MARK PIVOT POINT', helperDefault: true
  },
  phys_wave_sketch: {
    selectLabel: 'WAVE TASK',
    countLabel: 'HARMONIC #', count: { min: 1, max: 5, default: 3 },
    helper: 'LABEL BANK', helperDefault: true
  },
  phys_pv_diagram: {
    selectLabel: 'THERMO GRAPH TASK',
    countLabel: 'PROCESSES', count: { min: 2, max: 4, default: 3 },
    helper: 'SHOW ARROW DIRECTION', helperDefault: true
  },
  phys_field_diagram: {
    selectLabel: 'FIELD TASK',
    countLabel: 'CHARGES / ELEMENTS', count: { min: 1, max: 3, default: 2 },
    helper: 'INCLUDE COMPASS / TEST CHARGE', helperDefault: true
  },
  phys_circuit: {
    selectLabel: 'CIRCUIT TASK',
    countLabel: 'RESISTORS / BRANCHES', count: { min: 2, max: 5, default: 3 },
    helper: 'COMPONENT SYMBOL BANK', helperDefault: true
  },
  phys_ray_diagram: {
    selectLabel: 'OPTICS TASK',
    countLabel: 'RAYS TO DRAW', count: { min: 2, max: 3, default: 2 },
    helper: 'MARK F & 2F', helperDefault: true
  },
  phys_modern_energy: {
    selectLabel: 'MODERN PHYSICS TASK',
    countLabel: 'ENERGY LEVELS', count: { min: 3, max: 5, default: 3 },
    helper: 'SHOW eV VALUES', helperDefault: true
  },
  phys_cer: {
    selectLabel: 'CER TASK',
    countLabel: 'LINES PER BOX', count: { min: 2, max: 5, default: 3 },
    helper: 'INCLUDE DATA TABLE', helperDefault: true
  }
};

const BIO_PROCESS_OPTIONS = [
  { value: 'mitosis', label: 'Mitosis (PMAT)', pattern: /mitosis|pmat|interphase|cell cycle/i },
  { value: 'meiosis', label: 'Meiosis I & II', pattern: /meiosis|crossing[- ]over/i },
  { value: 'cellular_respiration', label: 'Cellular Respiration', pattern: /cellular respiration|glycolysis|krebs|citric acid|oxidative phosphorylation|electron transport|fermentation/i },
  { value: 'protein_secretion', label: 'Protein Secretion', pattern: /protein secretion|endomembrane|golgi|exocytosis|secretory|trafficking|transcription|translation/i },
  { value: 'signal_transduction', label: 'Signal Transduction', pattern: /signal|receptor|transduction|signaling/i },
  { value: 'nitrogen_cycle', label: 'Nitrogen Cycle', pattern: /nitrogen/i }
];

const BIO_EXCLUSIVE_META = {
  bio_punnett: { selectLabel: 'PUNNETT MODE', helper: 'SHOW PARENT GAMETES', helperDefault: true },
  bio_pedigree: { selectLabel: 'INHERITANCE PATTERN', countLabel: 'GENERATIONS', count: { min: 3, max: 4, default: 3 } },
  bio_dna_pipeline: { selectLabel: 'PIPELINE MODE', countLabel: 'CODONS', count: { min: 3, max: 6, default: 4 }, helper: 'MINI CODON CHART', helperDefault: true },
  bio_process_order: { selectLabel: 'PROCESS', countLabel: 'STEPS', count: { min: 4, max: 8, default: 5 }, helper: 'WORD BANK', helperDefault: true },
  bio_cladogram: { selectLabel: 'CLADOGRAM TASK', countLabel: 'TAXA', count: { min: 4, max: 6, default: 4 }, helper: 'INCLUDE TRAIT MATRIX', helperDefault: true },
  bio_food_web: { selectLabel: 'FOOD WEB MODE', countLabel: 'NODES / ORGANISMS', count: { min: 4, max: 8, default: 5 } },
  bio_graph_error: { selectLabel: 'GRAPH TYPE', countLabel: 'GROUPS', count: { min: 3, max: 6, default: 4 }, helper: 'ASK OVERLAP', helperDefault: true },
  bio_cer: { selectLabel: 'CER TASK', countLabel: 'LINES PER BOX', count: { min: 2, max: 5, default: 3 } }
};

const CHEM_EXCLUSIVE_META = {
  chem_bohr_orbital: {
    selectLabel: 'ATOM / MODEL MODE',
    countLabel: 'ELEMENTS / ITEMS', count: { min: 1, max: 5, default: 3 },
    helper: 'SHOW ATOMIC #', helperDefault: true
  },
  chem_lewis_vsepr: {
    selectLabel: 'MOLECULE TASK',
    countLabel: 'MOLECULES', count: { min: 1, max: 6, default: 3 },
    helper: 'VSEPR REFERENCE TABLE', helperDefault: true
  },
  chem_nomenclature: {
    selectLabel: 'NAMING MODE',
    countLabel: 'COMPOUNDS', count: { min: 4, max: 12, default: 6 },
    helper: 'POLYATOMIC ION BANK', helperDefault: true
  },
  chem_equation_balance: {
    selectLabel: 'EQUATION TASK',
    countLabel: 'EQUATIONS', count: { min: 2, max: 8, default: 4 },
    helper: 'INCLUDE STATE SYMBOLS', helperDefault: true
  },
  chem_stoich_bridge: {
    selectLabel: 'STOICHIOMETRY MODE',
    countLabel: 'CONVERSION STEPS', count: { min: 2, max: 4, default: 3 },
    helper: 'RAIL-FENCE BOXES', helperDefault: true
  },
  chem_particulate: {
    selectLabel: 'BEAKER SCENARIO',
    countLabel: 'BEAKERS / BOXES', count: { min: 1, max: 3, default: 2 },
    helper: 'SHOW PARTICLE KEY', helperDefault: true
  },
  chem_curve_graph: {
    selectLabel: 'GRAPH / CURVE TYPE',
    countLabel: 'POINTS TO LABEL', count: { min: 3, max: 8, default: 5 },
    helper: 'LABEL BANK', helperDefault: true,
    helper2: 'MARK REGION / POINT (X)', helper2Default: true
  },
  chem_ice_table: {
    selectLabel: 'EQUILIBRIUM MODE',
    countLabel: 'PROBLEMS', count: { min: 1, max: 4, default: 2 },
    helper: '5% RULE CHECK', helperDefault: true
  },
  chem_redox_cell: {
    selectLabel: 'REDOX TASK',
    countLabel: 'PARTS TO LABEL', count: { min: 3, max: 7, default: 5 },
    helper: 'REDUCTION POTENTIAL TABLE', helperDefault: true
  },
  chem_nuclear_decay: {
    selectLabel: 'NUCLEAR TASK',
    countLabel: 'ITEMS', count: { min: 2, max: 6, default: 3 },
    helper: 'DECAY SYMBOL KEY', helperDefault: true
  },
  chem_cer: {
    selectLabel: 'CER TASK',
    countLabel: 'LINES PER BOX', count: { min: 2, max: 5, default: 3 },
    helper: 'INCLUDE DATA TABLE', helperDefault: true
  }
};

function isLabOrDataSection(section) {
  const text = `${section?.title || ''} ${(section?.keyFacts || []).join(' ')}`.toLowerCase();
  return /\blab\b|laboratory|\bdata\b|experiment|statistic|standard error|biostat|life table|survivorship|inquiry|scientific method|error analysis/.test(text);
}

function bioProcessOptionsFor(selectedSections) {
  const texts = (selectedSections || []).map((ref) => {
    const section = ref.section || {};
    const vocab = (section.vocab || []).map((entry) => (typeof entry === 'string' ? entry : (entry?.term || entry?.word || '')));
    return `${section.title || ''} ${(section.keyFacts || []).join(' ')} ${vocab.join(' ')}`.toLowerCase();
  });
  const matches = BIO_PROCESS_OPTIONS.filter((option) => texts.some((text) => option.pattern.test(text)));
  return (matches.length ? matches : BIO_PROCESS_OPTIONS).map(({ value, label }) => ({ value, label }));
}

function cladogramLayout(taxa) {
  const labels = taxa && taxa.length ? taxa : ['Taxon 1', 'Taxon 2', 'Taxon 3', 'Taxon 4'];
  const n = labels.length;
  const width = 320;
  const height = Math.max(98, n * 24 + 24);
  const tipYs = labels.map((_, i) => 22 + (n > 1 ? i * ((height - 44) / (n - 1)) : (height - 44) / 2));
  const maxDepth = Math.max(1, Math.ceil(Math.log2(n)));
  const xAt = (depth) => 46 + (depth / maxDepth) * (width - 118);
  const edges = [];
  const tips = [];
  const layout = (lo, hi, depth) => {
    const x = xAt(depth);
    const y = (tipYs[lo] + tipYs[hi]) / 2;
    if (lo === hi) {
      const tip = { x, y, taxon: labels[lo] };
      tips.push(tip);
      return tip;
    }
    const mid = Math.floor((lo + hi) / 2);
    const left = layout(lo, mid, depth + 1);
    const right = layout(mid + 1, hi, depth + 1);
    edges.push({ x1: x, y1: y, x2: left.x, y2: left.y });
    edges.push({ x1: x, y1: y, x2: right.x, y2: right.y });
    return { x, y };
  };
  const root = layout(0, n - 1, 0);
  edges.push({ x1: 14, y1: root.y, x2: root.x, y2: root.y });
  return { width, height, edges, tips };
}

const MAX_ITEMS = 60;
const MAX_POINTS = 200;
const MAX_POINTS_EACH = 10;
const EMPTY_FORMAT_ROWS = [];

const DEFAULT_TYPES = {
  mcq: true, true_false: false, matching: false, fill_in_blank: false,
  calculation: false, diagram_id: false, short_answer: false, frq: false, lab_analysis: false,
  bio_punnett: false, bio_pedigree: false, bio_dna_pipeline: false, bio_process_order: false,
  bio_cladogram: false, bio_food_web: false, bio_graph_error: false, bio_cer: false,
  chem_bohr_orbital: false, chem_lewis_vsepr: false, chem_nomenclature: false,
  chem_equation_balance: false, chem_stoich_bridge: false, chem_particulate: false,
  chem_curve_graph: false, chem_ice_table: false, chem_redox_cell: false,
  chem_nuclear_decay: false, chem_cer: false,
  phys_motion_graph: false, phys_vector_canvas: false, phys_fbd: false,
  phys_energy_bar: false, phys_momentum_vec: false, phys_torque_rigid: false,
  phys_wave_sketch: false, phys_pv_diagram: false, phys_field_diagram: false,
  phys_circuit: false, phys_ray_diagram: false, phys_modern_energy: false,
  phys_cer: false
};
const DEFAULT_COUNTS = {
  mcq: 5, true_false: 5, matching: 5, fill_in_blank: 5,
  calculation: 3, diagram_id: 3, short_answer: 3, frq: 1, lab_analysis: 1,
  bio_punnett: 1, bio_pedigree: 1, bio_dna_pipeline: 1, bio_process_order: 1,
  bio_cladogram: 1, bio_food_web: 1, bio_graph_error: 1, bio_cer: 1,
  chem_bohr_orbital: 1, chem_lewis_vsepr: 1, chem_nomenclature: 1,
  chem_equation_balance: 1, chem_stoich_bridge: 1, chem_particulate: 1,
  chem_curve_graph: 1, chem_ice_table: 1, chem_redox_cell: 1,
  chem_nuclear_decay: 1, chem_cer: 1,
  phys_motion_graph: 1, phys_vector_canvas: 1, phys_fbd: 1,
  phys_energy_bar: 1, phys_momentum_vec: 1, phys_torque_rigid: 1,
  phys_wave_sketch: 1, phys_pv_diagram: 1, phys_field_diagram: 1,
  phys_circuit: 1, phys_ray_diagram: 1, phys_modern_energy: 1,
  phys_cer: 1
};
const DEFAULT_POINTS = {
  mcq: 2, true_false: 1, matching: 2, fill_in_blank: 2,
  calculation: 3, diagram_id: 3, short_answer: 5, frq: 10, lab_analysis: 10,
  bio_punnett: 4, bio_pedigree: 4, bio_dna_pipeline: 4, bio_process_order: 4,
  bio_cladogram: 4, bio_food_web: 4, bio_graph_error: 4, bio_cer: 4,
  chem_bohr_orbital: 4, chem_lewis_vsepr: 4, chem_nomenclature: 4,
  chem_equation_balance: 4, chem_stoich_bridge: 4, chem_particulate: 4,
  chem_curve_graph: 4, chem_ice_table: 4, chem_redox_cell: 4,
  chem_nuclear_decay: 4, chem_cer: 4,
  phys_motion_graph: 4, phys_vector_canvas: 4, phys_fbd: 4,
  phys_energy_bar: 4, phys_momentum_vec: 4, phys_torque_rigid: 4,
  phys_wave_sketch: 4, phys_pv_diagram: 4, phys_field_diagram: 4,
  phys_circuit: 4, phys_ray_diagram: 4, phys_modern_energy: 4,
  phys_cer: 4
};

const SHORT_ANSWER_LINES = { compact: 2, standard: 3, extended: 5 };
const romanNumeral = (n) => {
  const map = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  return map[n - 1] || String(n);
};
const ESSAY_LINES = 8;

// Textbook sections may repeat a formula that was already taught in an earlier
// section. Keep all of those in the textbook, but show each formula only once
// on the formula sheet.
function normalizeFormulaPart(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\\left|\\right/g, '')
    .replace(/\\dfrac|\\tfrac/g, '\\frac')
    .replace(/\\[,;!: ]/g, '')
    .replace(/\\text/g, '')
    .replace(/\s+/g, '')
    .replace(/[–—−]/g, '-')
    .replace(/[×·⋅*]/g, '')
    .replace(/÷/g, '/')
    .replace(/₀/g, '0')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/[{}]/g, '')
    .replace(/\\/g, '')
    .trim();
}

function formulaKeyList(formula) {
  if (!formula) return [];
  const keys = [];
  const equation = normalizeFormulaPart(formula.equation);
  const latex = normalizeFormulaPart(formula.latex);
  if (equation) keys.push(`eq:${equation}`);
  if (latex) keys.push(`lx:${latex}`);
  if (!keys.length) {
    const fallback = formula.id || formula.name || '';
    if (fallback) keys.push(`id:${String(fallback).toLowerCase()}`);
  }
  return keys;
}

function createFormulaSheetDeduper() {
  const seenParts = new Set();
  const canonicalByPart = new Map();
  const aliases = new Map();
  return {
    accept(formula) {
      const parts = formulaKeyList(formula);
      if (!parts.length) return { key: '', duplicate: true };
      const canonical = parts.map((part) => canonicalByPart.get(part)).find(Boolean) || parts[0];
      parts.forEach((part) => {
        if (!canonicalByPart.has(part)) canonicalByPart.set(part, canonical);
      });
      [formula?.id, formula?.name, formula?.equation, formula?.latex].forEach((alias) => {
        if (alias && !aliases.has(alias)) aliases.set(alias, canonical);
      });
      if (parts.some((part) => seenParts.has(part))) return { key: canonical, duplicate: true };
      parts.forEach((part) => seenParts.add(part));
      return { key: canonical, duplicate: false };
    },
    aliases
  };
}

function remapSavedFormulaIds(savedIds, course) {
  const deduper = createFormulaSheetDeduper();
  (course?.textbook?.units || []).forEach((unit) => {
    (unit.chapters || []).forEach((chapter) => {
      (chapter.sections || []).forEach((section) => {
        (section.formulas || []).forEach((formula) => deduper.accept(formula));
      });
    });
  });
  return savedIds.map((id) => deduper.aliases.get(id) || id);
}


const TIER_KEYS = ['standard', 'honors', 'advanced'];
const TIER_PRESETS = [
  { label: '100% STD', mix: { standard: 100, honors: 0, advanced: 0 } },
  { label: '50/50', mix: { standard: 50, honors: 50, advanced: 0 } },
  { label: '20/40/40', mix: { standard: 20, honors: 40, advanced: 40 } },
  { label: '100% ADV', mix: { standard: 0, honors: 0, advanced: 100 } }
];

// Keep the three track percentages summing to exactly 100.
function normalizeTierMix(next, changedKey = null) {
  const clean = {};
  TIER_KEYS.forEach((key) => {
    clean[key] = clamp(Math.round(Number(next?.[key]) || 0), 0, 100);
  });
  if (changedKey) {
    const others = TIER_KEYS.filter((key) => key !== changedKey);
    const remaining = 100 - clean[changedKey];
    const otherSum = others.reduce((sum, key) => sum + clean[key], 0);
    if (otherSum <= 0) {
      // split the remainder evenly across the other two tracks
      const base = Math.floor(remaining / others.length);
      others.forEach((key, i) => { clean[key] = base + (i === 0 ? remaining - base * others.length : 0); });
    } else {
      let assigned = 0;
      others.forEach((key, i) => {
        if (i === others.length - 1) clean[key] = remaining - assigned;
        else {
          const share = Math.round((clean[key] / otherSum) * remaining);
          clean[key] = share;
          assigned += share;
        }
      });
    }
  } else {
    const sum = TIER_KEYS.reduce((acc, key) => acc + clean[key], 0);
    if (sum !== 100) {
      // scale proportionally to 100
      if (sum <= 0) clean.standard = 100;
      else {
        let assigned = 0;
        TIER_KEYS.forEach((key, i) => {
          if (i === TIER_KEYS.length - 1) clean[key] = 100 - assigned;
          else {
            const share = Math.round((clean[key] / sum) * 100);
            clean[key] = share;
            assigned += share;
          }
        });
      }
    }
  }
  return clean;
}

// Convert percentages into exact integer tier quotas across a total item count.
function tierQuotas(total, mix) {
  const t = Math.max(0, Math.round(Number(total) || 0));
  const std = Math.round(t * ((Number(mix?.standard) || 0) / 100));
  const hon = Math.round(t * ((Number(mix?.honors) || 0) / 100));
  const adv = Math.max(0, t - std - hon);
  return { standard: std, honors: hon, advanced: adv };
}

// Page capacity in layout "units" (~ one printed text line each).
const PAGE_UNITS = 32;
const FIRST_PAGE_UNITS = 29;
const SECTION_HEAD_UNITS = 2.6;
const CONT_HEAD_UNITS = 1.6;
const WORD_BANK_UNITS = 3.5;

const WASTE_COLORS = ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'];

const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value || 0)}`);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const toInt = (raw, fallback = 0) => {
  const n = Math.round(Number(raw));
  return Number.isFinite(n) ? n : fallback;
};

function kindLabelFor(assignmentType, cwHwMode) {
  if (assignmentType === 'reading_sheet') return cwHwMode === 'hw' ? 'READING SHEET (HW)' : 'READING SHEET (CW)';
  return assignmentType === 'test' ? 'TEST' : 'QUIZ';
}

const ORDER_STORAGE_KEY = 'ra.bookAssessment.sectionOrder';


function initialPeriodFor(schedule, activePeriod, coursePeriod) {
  const entries = Array.isArray(schedule) ? schedule : [];
  const science = entries.filter((entry) => entry.teaching && ['physics', 'chemistry', 'biology'].includes(subjectKeyFromCourse(entry.label)));
  const preferred = science.find((entry) => entry.period === activePeriod)
    || science.find((entry) => entry.period === coursePeriod)
    || science[0];
  const fallback = entries.find((entry) => entry.period === activePeriod)
    || entries.find((entry) => entry.period === coursePeriod)
    || entries[0];
  const chosen = preferred || fallback;
  return chosen ? chosen.period : null;
}

// Clamp every active section to its own cap, then to the 60-item / 200-pt
// totals in the given order. Inactive sections print 0.
function fitCounts(order, types, counts, pointsEach) {
  let items = 0;
  let points = 0;
  const out = {};
  order.forEach((id) => {
    if (!types[id]) {
      out[id] = 0;
      return;
    }
    const sid = sectionIdOnly(id);
    const pts = pointsEach[id] || 1;
    let n = clamp(toInt(counts[id], 0), 0, SECTION_META[sid]?.cap || 20);
    n = Math.min(n, MAX_ITEMS - items, Math.floor((MAX_POINTS - points) / pts));
    n = Math.max(0, n);
    out[id] = n;
    items += n;
    points += n * pts;
  });
  return out;
}

// ---------------------------------------------------------------------------
// Unit data → question pools
// ---------------------------------------------------------------------------

function sectionPools(selectedSections) {
  const quotes = [];
  const vocab = [];
  const characters = [];
  const labels = [];
  const seenWords = new Set();
  selectedSections.forEach((ref) => {
    const section = ref.section;
    labels.push(section.title || section.id);
    (section.vocab || []).forEach((entry) => {
      const word = typeof entry === 'string' ? entry : (entry?.term || entry?.word);
      if (!word || seenWords.has(word.toLowerCase())) return;
      seenWords.add(word.toLowerCase());
      vocab.push({ word, definition: typeof entry === 'object' ? entry.definition || '' : '' });
    });
  });
  return { quotes, vocab, characters, labels };
}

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

const CODON_PAIRS = [
  { dna: 'TAC', mrna: 'AUG', aa: 'Met' }, { dna: 'AAA', mrna: 'UUU', aa: 'Phe' },
  { dna: 'TTT', mrna: 'AAA', aa: 'Lys' }, { dna: 'AAC', mrna: 'UUG', aa: 'Leu' },
  { dna: 'ACC', mrna: 'UGG', aa: 'Trp' }, { dna: 'CGA', mrna: 'GCU', aa: 'Ala' },
  { dna: 'GGA', mrna: 'CCU', aa: 'Pro' }, { dna: 'CTG', mrna: 'GAC', aa: 'Asp' },
  { dna: 'CCG', mrna: 'GGC', aa: 'Gly' }, { dna: 'GAA', mrna: 'CUU', aa: 'Leu' },
  { dna: 'TTG', mrna: 'AAC', aa: 'Asn' }, { dna: 'CAC', mrna: 'GUG', aa: 'Val' }
];
const MINI_CODON_CHART_NOTE = 'AUG = Met · UUU = Phe · AAA = Lys · UUG = Leu · UGG = Trp · GCU = Ala · CCU = Pro · GAC = Asp · GGC = Gly · CUU = Leu · AAC = Asn · GUG = Val';

const PROCESS_BANK = {
  mitosis: ['G1 — cell grows and prepares for DNA replication', 'S — DNA replicates', 'G2 — cell prepares for division', 'Prophase — chromosomes condense, spindle forms', 'Metaphase — chromosomes align at the equator', 'Anaphase — sister chromatids separate', 'Telophase — nuclear envelopes reform', 'Cytokinesis — cytoplasm divides'],
  meiosis: ['Prophase I — homologous chromosomes pair and cross over', 'Metaphase I — homologous pairs align at the equator', 'Anaphase I — homologous chromosomes separate', 'Telophase I — two haploid cells form', 'Prophase II — spindle forms in each cell', 'Metaphase II — chromosomes align in each cell', 'Anaphase II — sister chromatids separate', 'Telophase II — four haploid nuclei form'],
  cellular_respiration: ['Glycolysis splits glucose into 2 pyruvate', 'Pyruvate oxidation forms acetyl-CoA', 'Citric acid cycle produces NADH and FADH2', 'Electron transport chain pumps H+ ions', 'Chemiosmosis drives ATP synthase', 'Oxygen accepts electrons to form water', 'NAD+ and FAD are regenerated', 'Net yield is about 30–32 ATP in eukaryotes'],
  protein_secretion: ['DNA is transcribed to mRNA in the nucleus', 'mRNA exits through a nuclear pore', 'Ribosome translates protein on rough ER', 'Protein folds in the ER lumen', 'Vesicle buds from the ER', 'Vesicle fuses with the Golgi apparatus', 'Golgi modifies and sorts the protein', 'Secretory vesicle fuses with the membrane'],
  signal_transduction: ['Ligand binds to a receptor', 'Receptor changes shape', 'G protein is activated', 'Enzyme produces a second messenger', 'Protein kinase cascade amplifies the signal', 'Target protein is activated', 'Cellular response occurs', 'Phosphatase deactivates the signal'],
  nitrogen_cycle: ['Atmospheric nitrogen gas (N2) is present', 'Nitrogen-fixing bacteria convert N2 to ammonia/ammonium', 'Nitrifying bacteria convert ammonium to nitrite', 'Nitrifying bacteria convert nitrite to nitrate', 'Plants absorb nitrate and ammonium from soil', 'Animals eat plants and incorporate nitrogen', 'Decomposers return nitrogen to ammonia', 'Denitrifying bacteria return N2 to the atmosphere']
};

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
    { nodes: ['Producers', 'Primary consumers', 'Secondary consumers', 'Tertiary consumers', 'Apex predators', 'Decomposers', 'Energy loss', 'Heat'], chain: 'Producers 100% → primary consumers 10% → secondary consumers 1% → tertiary consumers 0.1%' }
  ],
  feedback: [
    { nodes: ['Grass', 'Rabbit', 'Fox', 'Disease', 'Hunting', 'Food supply', 'Birth rate', 'Death rate'], chain: 'Grass → Rabbit → Fox; more grass increases rabbits, and more foxes reduce rabbits' }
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

function buildOfflineDiagramItems(sectionId, count, ctx, config) {
  const pool = ctx?.figurePool || [];
  const fixedId = config?.diagramFigure && config.diagramFigure !== 'auto' ? config.diagramFigure : null;
  const fixedFigure = fixedId ? pool.find((fig) => fig.id === fixedId) : null;
  const partsCount = clamp(toInt(config?.diagramParts ?? 4, 4), 1, 8);
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const fallback = pool.length ? pool[i % pool.length] : null;
    const chosen = fixedFigure || fallback;
    const figureTitle = chosen?.title || 'SELECTED FIGURE';
    const partNames = ['Primary structure', 'Secondary structure', 'Key part', 'Supporting part', 'Outer layer', 'Inner region', 'Process step', 'Label target'].slice(0, partsCount);
    const wordBank = shuffleWithSeed(partNames, `${sectionId}|${chosen?.id || fixedId || ''}|${i}`);
    const mapping = partNames.map((name, idx) => `${String.fromCharCode(65 + idx)} = ${name}`).join('; ');
    out.push({
      key: `${sectionId}-${i + 1}`,
      prompt: `Label parts A–${String.fromCharCode(64 + partsCount)} on the diagram: ${figureTitle}.`,
      answer: mapping,
      answerKey: mapping,
      figureId: chosen?.id || fixedId || '',
      figureTitle,
      figureCaption: chosen?.caption || '',
      parts: partNames,
      partsCount,
      wordBank,
      wordBankOn: config?.diagramWordBank !== false,
      mode: config?.diagramMode || 'label',
      unitId: chosen?.unitId || null,
      chapterId: chosen?.chapterId || null,
      sectionId: chosen?.sectionId || null
    });
  }
  return out;
}

function buildOfflineBioItems(sectionId, count, ctx, config) {
  const sourceId = sectionIdOnly(sectionId);
  const variantLabels = (BIO_VARIANT_OPTIONS[sourceId] || []).find((opt) => opt.value === config?.bioVariant)?.label || '';
  const helper = config?.bioHelper !== undefined ? Boolean(config.bioHelper) : true;
  const settingCount = config?.bioCount || null;
  const rng = seededRng(`${ctx?.seed || 0}|${ctx?.choiceSeed || 0}|${ctx?.formKey || 'A'}|${sectionId}|${config?.bioVariant || ''}|${settingCount || ''}|${helper ? 'h1' : 'h0'}`);
  const pick = (list) => list[Math.floor(rng() * list.length) % list.length];
  const out = [];

  for (let i = 0; i < count; i += 1) {
    const key = `${sectionId}-${i + 1}`;
    if (sourceId === 'bio_punnett') {
      const variant = config?.bioVariant || 'monohybrid';
      const bank = PUNNETT_BANK[variant] || PUNNETT_BANK.monohybrid;
      const entry = pick(bank);
      out.push({
        key,
        prompt: `Complete the Punnett square for ${entry.cross} (${variantLabels || variant}).`,
        answer: entry.answer,
        variant,
        cross: entry.cross,
        gametes1: entry.gametes1,
        gametes2: entry.gametes2,
        gridSize: variant === 'dihybrid' ? 4 : 2
      });
    } else if (sourceId === 'bio_pedigree') {
      const variant = config?.bioVariant || 'random';
      const bank = PEDIGREE_BANK[variant] || PEDIGREE_BANK.random;
      const entry = pick(bank);
      const generations = clamp(toInt(settingCount ?? 3, 3), 3, 4);
      out.push({
        key,
        prompt: `Analyze the ${generations}-generation pedigree. ${entry.prompt}`,
        answer: entry.answer,
        variant,
        generations
      });
    } else if (sourceId === 'bio_dna_pipeline') {
      const variant = config?.bioVariant || 'central_dogma';
      const codons = clamp(toInt(settingCount ?? 4, 4), 3, 6);
      const selected = Array.from({ length: codons }, (_, idx) => (variant === 'central_dogma' && idx === 0 ? CODON_PAIRS[0] : pick(CODON_PAIRS)));
      const dna = selected.map((entry) => entry.dna).join(' ');
      const mrna = selected.map((entry) => entry.mrna).join(' ');
      const aminoAcids = selected.map((entry) => entry.aa).join(' - ');
      let answer;
      let mutationType = '';
      let mutationText = '';
      if (variant === 'replication') {
        const complement = dna.replace(/[ATCG]/g, (base) => ({ A: 'T', T: 'A', C: 'G', G: 'C' }[base]));
        answer = `Complementary DNA (5'→3'): ${complement}`;
      } else if (variant === 'transcription') {
        answer = `mRNA (5'→3'): ${mrna}`;
      } else if (variant === 'mutation') {
        const isFrameshift = rng() < 0.5;
        mutationType = isFrameshift ? 'frameshift' : 'point';
        mutationText = isFrameshift ? 'One base is inserted near the start of the sequence.' : 'One base is substituted in the second codon.';
        answer = `${isFrameshift ? 'Frameshift' : 'Point'} mutation: ${mutationText} mRNA would be ${mrna}; amino acids: ${aminoAcids}.`;
      } else {
        answer = `mRNA (5'→3'): ${mrna}. Amino acids: ${aminoAcids}.`;
      }
      out.push({ key, prompt: `Complete the ${variantLabels || 'DNA → mRNA → Protein'} pipeline for ${codons} codons.${variant === 'mutation' ? ` ${mutationText}` : ''}`, answer, variant, codons, dna, mrna, aminoAcids, mutationType, mutationText, codonChart: MINI_CODON_CHART_NOTE });
    } else if (sourceId === 'bio_process_order') {
      const process = config?.bioVariant || 'mitosis';
      const label = (BIO_PROCESS_OPTIONS.find((opt) => opt.value === process) || BIO_PROCESS_OPTIONS[0]).label;
      const steps = clamp(toInt(settingCount ?? 5, 5), 4, 8);
      const ordered = (PROCESS_BANK[process] || PROCESS_BANK.mitosis).slice(0, steps);
      const wordBank = shuffleWithSeed(ordered, `${key}|word-bank`);
      out.push({
        key,
        prompt: `Number the steps of ${label} in the correct order.`,
        answer: ordered.map((step, idx) => `${idx + 1}. ${step}`).join(' · '),
        process,
        processLabel: label,
        steps: ordered.length,
        ordered,
        wordBank
      });
    } else if (sourceId === 'bio_cladogram') {
      const variant = config?.bioVariant || 'trait_table';
      const taxaCount = clamp(toInt(settingCount ?? 4, 4), 4, 6);
      const bank = CLADOGRAM_BANK[taxaCount] || CLADOGRAM_BANK[4];
      out.push({
        key,
        prompt: `${variantLabels || 'Build a cladogram'}. Use ${taxaCount} taxa: ${bank.taxa.join(', ')}.`,
        answer: bank.answer,
        variant,
        taxa: bank.taxa,
        taxaCount,
        traits: bank.traits,
        showMatrix: helper
      });
    } else if (sourceId === 'bio_food_web') {
      const variant = config?.bioVariant || 'arrows';
      const nodeCount = clamp(toInt(settingCount ?? 5, 5), 4, 8);
      const bank = pick(FOOD_WEB_BANKS[variant] || FOOD_WEB_BANKS.arrows);
      const nodes = bank.nodes.slice(0, nodeCount);
      out.push({
        key,
        prompt: `${variantLabels || 'Food web arrows'}. Draw arrows among ${nodeCount} nodes: ${nodes.join(', ')}.`,
        answer: `${bank.chain}. Arrows point from the organism eaten to the consumer; about 10% of energy passes to the next level.`,
        variant,
        nodes,
        nodeCount
      });
    } else if (sourceId === 'bio_graph_error') {
      const variant = config?.bioVariant || 'bar_sem';
      const groupCount = clamp(toInt(settingCount ?? 4, 4), 3, 6);
      const names = ['Control', 'Low Dose', 'Medium Dose', 'High Dose', 'Treatment A', 'Treatment B'].slice(0, groupCount);
      const data = names.map((name, idx) => ({ name, mean: Math.round((12 + idx * 4 + rng() * 8) * 10) / 10, sem: Math.round((2 + rng() * 4) * 10) / 10 }));
      const overlap = Math.abs((data[0]?.mean || 0) - (data[1]?.mean || 0)) <= ((data[0]?.sem || 0) + (data[1]?.sem || 0));
      const dataText = data.map((entry) => `${entry.name}: ${entry.mean} ± ${entry.sem}`).join('; ');
      out.push({
        key,
        prompt: `${variantLabels || 'Graph and error bars'}. Plot these means ± SEM: ${dataText}.`,
        answer: `${overlap ? 'YES — the error bars for ' + data[0].name + ' and ' + data[1].name + ' overlap.' : 'NO — the error bars for ' + data[0].name + ' and ' + data[1].name + ' do not overlap.'} Use the overlap to judge whether the difference is likely meaningful.`,
        variant,
        groups: groupCount,
        data,
        overlap
      });
    } else if (sourceId === 'bio_cer') {
      const variant = config?.bioVariant || 'cer';
      const bank = CER_BANK[variant] || CER_BANK.cer;
      const entry = pick(bank);
      const lines = clamp(toInt(settingCount ?? 3, 3), 2, 5);
      out.push({ key, prompt: entry.prompt, answer: entry.answer, variant, lines });
    }
  }
  return out;
}

function buildSectionItems(sectionId, count, ctx) {
  const { agentItems } = ctx || {};
  const sourceId = sectionIdOnly(sectionId);
  // Prefer agent-generated grounded items when available.
  if (agentItems && Array.isArray(agentItems[sectionId]) && agentItems[sectionId].length) {
    const source = agentItems[sectionId];
    const out = [];
    for (let i = 0; i < count; i += 1) {
      const base = source[i % source.length];
      if (!base) break;
      out.push({ ...base, key: base.key || `${sectionId}-${i + 1}` });
    }
    return out;
  }
  // Never render synchronous stub/placeholder questions. Items come from only
  // generateBookAssessment (which runs on boot). Return none until then.
  // This applies equally to bio_*, chem_*, and phys_* exclusive rows — they all
  // wait for agentItems[row.id] from the qwen3.5:4b agent before rendering.
  return [];
}

/*
  const character = (i) => (hasChars ? pools.characters[(i + seed) % pools.characters.length] : 'the main character');
  const vocab = shuffleWithSeed(pools.vocab, `${seed}|vocab`);
  const defined = vocab.filter((entry) => entry.definition);
  const items = [];

  for (let i = 0; i < count; i += 1) {
    const key = `${sectionId}:${i}`;
    const t = i + seed;
    if (sectionId === 'mcq') {
      if (defined.length >= 2 && i % 3 === 2) {
        const entry = defined[Math.floor(i / 3) % defined.length];
        const others = shuffleWithSeed(defined.filter((d) => d.word !== entry.word), `${seed}|${key}|d`)
          .map((d) => d.definition);
        const options = [{ text: entry.definition, correct: true }];
        for (let j = 0; options.length < mcqChoices; j += 1) {
          options.push({ text: others[j] || `A contrasting detail from ${label(i)}`, correct: false });
        }
        items.push({ key, prompt: `As used in ${label(i)}, "${entry.word}" most nearly means:`, options });
      } else {
        // Build MCQ options from real book details only (no generic placeholders).
        let branch = 'labels';
        if (hasChars && t % 3 === 0) branch = 'chars';
        else if (defined.length >= 2 && t % 3 === 1) branch = 'vocab';
        else if (pools.quotes.length >= 2 && t % 3 === 2) branch = 'quotes';

        let prompt = `Which detail best fits ${label(i)}?`;
        let optionTexts = [];
        if (branch === 'chars') {
          const correct = character(i);
          prompt = `Which character is most central to ${label(i)}?`;
          const others = shuffleWithSeed(pools.characters.filter((c) => c !== correct), `${seed}|${key}|c`).slice(0, mcqChoices - 1);
          optionTexts = [correct, ...others];
        } else if (branch === 'vocab') {
          const entry = defined[i % defined.length];
          prompt = `Which term is most important in ${label(i)}?`;
          const others = shuffleWithSeed(defined.filter((d) => d.word !== entry.word), `${seed}|${key}|d`).map((d) => d.word).slice(0, mcqChoices - 1);
          optionTexts = [entry.word, ...others];
        } else if (branch === 'quotes') {
          const qs = pools.quotes;
          const correctQ = qs[i % qs.length];
          const correctSpeaker = correctQ.speaker || 'the narrator';
          prompt = `Who speaks a key line in ${label(i)}?`;
          const speakers = [...new Set(qs.map((q) => q.speaker).filter(Boolean))];
          if (!speakers.includes(correctSpeaker)) speakers.unshift(correctSpeaker);
          if (speakers.length < 2) speakers.push('an unnamed character', 'the narrator');
          const others = shuffleWithSeed(speakers.filter((s) => s !== correctSpeaker), `${seed}|${key}|s`).slice(0, mcqChoices - 1);
          optionTexts = [correctSpeaker, ...others];
        } else {
          prompt = `Which unit is most important to ${bookTitle}?`;
          const correct = label(i);
          const others = shuffleWithSeed(labels.filter((l) => l !== correct), `${seed}|${key}|l`).slice(0, mcqChoices - 1);
          optionTexts = [correct, ...others];
        }

        // de-dup + pad with book-related text
        const seenOpts = new Set();
        const uniqOpts = [];
        for (const txt of optionTexts) {
          const v = String(txt || '').trim();
          if (!v || seenOpts.has(v)) continue;
          seenOpts.add(v);
          uniqOpts.push(v);
        }
        const padSource = hasChars ? pools.characters : (defined.length ? defined.map((d) => d.word) : labels);
        let padIdx = 0;
        while (uniqOpts.length < mcqChoices) {
          const cand = padSource.length ? padSource[padIdx % padSource.length] : bookTitle;
          const v = String(cand || bookTitle).trim();
          const padded = seenOpts.has(v) ? `${v} (${label(i)})` : v;
          if (!seenOpts.has(padded)) { seenOpts.add(padded); uniqOpts.push(padded); }
          padIdx += 1;
          if (padIdx > mcqChoices * 4 + 5) break;
        }
        while (uniqOpts.length < mcqChoices) uniqOpts.push(`${label(i)} — related unit ${uniqOpts.length + 1}`);
        const options = uniqOpts.slice(0, mcqChoices).map((text, j) => ({ text, correct: j === 0 }));
        items.push({ key, prompt, options });
      }
    } else if (sectionId === 'short_answer') {
      const templates = [
        `Summarize the most important event in ${label(i)} in 2–3 sentences.`,
        `Explain how ${character(i)} changes over the course of ${label(i)}. Use at least one detail from the text.`,
        `What conflict drives ${label(i)}? Explain in 2–3 sentences.`,
        `Describe the mood of ${label(i)} and cite one detail that creates it.`,
        `Why is ${character(i)} important to ${label(i)}? Support your answer with evidence.`
      ];
      items.push({ key, prompt: templates[t % templates.length] });
    } else if (sectionId === 'true_false') {
      const candidates = [];
      pools.characters.forEach((name) => candidates.push({ prompt: `${name} appears in ${labels[0]}.`, answer: 'TRUE' }));
      defined.forEach((entry, j) => {
        if (j % 2 === 0 || defined.length < 2) {
          candidates.push({ prompt: `"${entry.word}" means "${entry.definition}."`, answer: 'TRUE' });
        } else {
          const wrong = defined[(j + 1) % defined.length];
          candidates.push({ prompt: `"${entry.word}" means "${wrong.definition}."`, answer: 'FALSE' });
        }
      });
      pools.quotes.forEach((quote) => {
        if (quote.speaker) candidates.push({ prompt: `"${quote.text}" is spoken by ${quote.speaker}.`, answer: 'TRUE' });
      });
      const pick = candidates.length
        ? shuffleWithSeed(candidates, `${seed}|tf`)[i % candidates.length]
        : { prompt: `${character(i)} is an important figure in ${label(i)}.`, answer: 'TRUE' };
      items.push({ key, ...pick });
    } else if (sectionId === 'matching') {
      const entry = defined[i % Math.max(1, defined.length)] || (vocab.length ? vocab[i % vocab.length] : null);
      if (entry && entry.word) {
        items.push({ key, prompt: entry.word, definition: entry.definition || `A key term from ${label(i)}`, term: entry.word });
      } else {
        const term = hasChars ? pools.characters[i % pools.characters.length] : `Term from ${label(i)}`;
        items.push({ key, prompt: term, definition: `A key detail from ${label(i)}`, term });
      }
    } else if (sectionId === 'fill_in_blank') {
      const offset = pools.vocab.length ? (i + (ctx.matchingCount || 0)) : i;
      const entry = defined.length ? defined[offset % defined.length] : (vocab.length ? vocab[i % vocab.length] : null);
      if (entry && entry.definition) {
        items.push({ key, prompt: `The word that means "${entry.definition}" is ____________.`, answer: entry.word, term: entry.word });
      } else if (entry) {
        items.push({ key, prompt: `Fill in the blank with a vocabulary word from ${label(i)}: ____________`, answer: entry.word, term: entry.word });
      } else {
        const word = hasChars ? pools.characters[i % Math.max(1, pools.characters.length)] : `detail`;
        items.push({ key, prompt: `Fill in the blank with a key word from ${label(i)}: ____________`, answer: word, term: word });
      }
    } else if (sectionId === 'passage_quote_id') {
      const quote = quoteList.length ? quoteList[i % quoteList.length] : null;
      if (quote) {
        items.push({
          key,
          quote: quote.text,
          prompt: quote.kind === 'passage'
            ? `Read the passage above. What does it reveal about ${quote.unitLabel || label(i)}?`
            : 'Identify the speaker and explain the significance of this quote.',
          answer: quote.speaker ? `SPEAKER: ${quote.speaker} · ${quote.unitLabel || label(i)}` : (quote.unitLabel || label(i))
        });
      } else {
        const fallbackQuote = (pools.quotes.length ? pools.quotes[i % pools.quotes.length].text : `A key moment in ${label(i)}.`);
        items.push({ key, quote: fallbackQuote, prompt: `Identify the speaker and significance of this passage from ${label(i)}.`, answer: label(i) });
      }
    } else if (sectionId === 'essay_prompt') {
      const evidence = EVIDENCE_BY_RIGOR[rigor] || 3;
      const templates = [
        `In a well-organized essay, analyze how ${bookTitle} develops a central theme. Use at least ${evidence} pieces of textual evidence.`,
        `Choose one character from ${label(i)} and trace how they change. Support your claims with at least ${evidence} quotations.`,
        `Argue whether ${character(i)} is responsible for the main conflict in ${label(i)}. Use at least ${evidence} pieces of evidence.`
      ];
      items.push({ key, prompt: templates[t % templates.length] });
    }
  }
  return items;
}
*/

const SECTION_INSTRUCTIONS = {
  mcq: (opts) => (opts.mcqStyle === 'bubble'
    ? 'Fill in the bubble next to the best answer.'
    : 'Circle the letter of the best answer.'),
  short_answer: () => 'Answer each question in complete sentences on the lines provided.',
  true_false: () => 'Circle TRUE or FALSE for each statement.',
  matching: () => 'Write the letter of the correct definition on the line next to each term.',
  fill_in_blank: (opts) => (opts.wordBank ? 'Complete each sentence using a word from the word bank.' : 'Complete each sentence with the correct word.'),
  calculation: () => 'Show all work. Include units in your final answer.',
  diagram_id: (opts) => (opts?.diagramParts ? `Identify the labeled parts of the diagram (A–${String.fromCharCode(64 + Math.max(1, Math.min(8, Number(opts.diagramParts) || 4)))}).` : 'Identify the labeled parts of the diagram.'),
  short_answer: () => 'Answer each question in complete sentences on the lines provided.',
  frq: () => 'Write a well-organized response. Show reasoning and use evidence from the text.',
  lab_analysis: () => 'Analyze the data and answer the questions that follow.',
  bio_punnett: () => 'Complete each Punnett square. Show parent gametes and write the genotype and phenotype ratios.',
  bio_pedigree: () => 'Analyze each pedigree. Identify the most likely inheritance pattern and support it with evidence.',
  bio_dna_pipeline: () => 'Complete each DNA → mRNA → protein pipeline. Use the codon chart when needed.',
  bio_process_order: () => 'Number each process step from first to last. Use the word bank when provided.',
  bio_cladogram: () => 'Build each cladogram. Mark the outgroup, clades, and shared derived traits.',
  bio_food_web: () => 'Draw arrows to show energy flow. Label each organism or node.',
  bio_graph_error: () => 'Graph the data with axes, labels, and ±SEM error bars. Answer the overlap question.',
  bio_cer: () => 'Write a claim, evidence, and reasoning response in the boxes provided.',
  phys_motion_graph: () => 'Sketch the requested motion graph. Label axes, key points, and units.',
  phys_vector_canvas: () => 'Draw the vectors on the axes. Label magnitudes, directions, and components.',
  phys_fbd: () => 'Draw and label all forces acting on each object. Use standard force symbols.',
  phys_energy_bar: () => 'Complete each energy bar chart for the labeled snapshots.',
  phys_momentum_vec: () => 'Draw the before and after momentum vectors. Label masses and directions.',
  phys_torque_rigid: () => 'Draw the extended free-body diagram. Mark the pivot and label each force.',
  phys_wave_sketch: () => 'Sketch the wave and label the requested features.',
  phys_pv_diagram: () => 'Sketch the process on the PV axes. Label each process and the direction.',
  phys_field_diagram: () => 'Draw the field lines or circuit elements and label directions as requested.',
  phys_circuit: () => 'Build the circuit schematic. Label each component, branch, and meter.',
  phys_ray_diagram: () => 'Draw the principal rays. Mark the focal points and image location.',
  phys_modern_energy: () => 'Draw the energy levels and transition arrows. Label the requested values.',
  phys_cer: () => 'Write a claim, evidence, and reasoning response in the boxes provided.'
};

// ---------------------------------------------------------------------------
// Section list model (types + formats in one ordered list)
// ---------------------------------------------------------------------------

function sectionIdOnly(id) { return String(id || '').split('#')[0]; }
const fmtId = (id) => id;

// Build the full ordered section list: types (honoring DEFAULT_TYPES/DEFAULT_COUNTS/DEFAULT_POINTS)
// followed by QUIZ formats (disabled by default). Migration merges saved state in.
function buildSectionList(saved = null) {
  const list = [];
  const byId = {};
  const apply = (id, enabled, count, pts) => {
    const row = { id, type: sectionIdOnly(id), enabled: Boolean(enabled), count: Math.max(0, toInt(count, 0)), pts: clamp(toInt(pts, 1), 1, MAX_POINTS_EACH) };
    list.push(row);
    byId[id] = row;
  };

  const migration = saved?.sections && Array.isArray(saved.sections) ? saved.sections : null;
  const savedTypes = saved?.questionTypes || {};
  const savedCounts = saved?.counts || {};
  const savedPoints = saved?.pointsEach || {};
  SECTION_IDS.forEach((id) => {
    const prev = migration?.find((row) => row.id === id);
    if (prev) {
      apply(id, prev.enabled, prev.count, prev.pts);
    } else {
      apply(id, savedTypes[id] !== undefined ? Boolean(savedTypes[id]) : DEFAULT_TYPES[id],
        savedCounts[id] !== undefined ? savedCounts[id] : DEFAULT_COUNTS[id],
        savedPoints[id] !== undefined ? savedPoints[id] : DEFAULT_POINTS[id]);
    }
  });

  // Vocab quiz formats (`fmt:` rows) are intentionally omitted here —
  // the book version only carries book question types.

  return { list, byId };
}

// ---------------------------------------------------------------------------
// Item edits (stable per question, survive regens / Form A / B)
// ---------------------------------------------------------------------------

function emptyItemEdit(sectionId, item) {
  sectionId = sectionIdOnly(sectionId);
  const base = {
    prompt: item.prompt ?? '',
    answer: item.answer ?? ''
  };
  if (sectionId === 'mcq') {
    return { ...base, options: (item.options || []).map((o) => ({ text: o.text, correct: Boolean(o.correct) })) };
  }
  if (sectionId === 'matching') {
    return { ...base, definition: item.definition ?? '' };
  }
  return base;
}

function itemEditKey(sectionId, index) {
  return `${sectionId}|${index}`;
}

// Normalize edits into the printable item shape.
function applyItemEdit(baseItem, sectionId, edit) {
  if (!edit) return baseItem;
  const next = { ...baseItem };
  if (edit.prompt !== undefined) next.prompt = edit.prompt;
  if (edit.answer !== undefined) next.answer = edit.answer;
  if (edit.definition !== undefined) next.definition = edit.definition;
  if (sectionId === 'mcq') {
    const options = (edit.options || (baseItem.options || [])).map((o, i) => ({
      ...baseItem.options[i],
      text: o.text,
      correct: Boolean(o.correct)
    }));
    let correctIndex = options.findIndex((o) => o.correct);
    if (correctIndex < 0) correctIndex = 0;
    options.forEach((o, i) => { o.correct = i === correctIndex; });
    next.options = options;
    next.answer = String.fromCharCode(65 + correctIndex);
  }
  return next;
}

// ---------------------------------------------------------------------------
// Pagination: questions flow one at a time, header attaches to first item,
// long sections continue onto as many pages as needed.
// ---------------------------------------------------------------------------

function itemCost(sectionId, item, opts) {
  sectionId = sectionIdOnly(sectionId);
  const keyExtra = opts.teacherKey && sectionId !== 'matching' ? 1 : 0;
  switch (sectionId) {
    case 'mcq': return 1.4 + (item.options?.length || 4) * 0.9 + keyExtra;
    case 'short_answer': return 1.4 + opts.saLines * 1.1 + keyExtra;
    case 'true_false': return 2.2 + keyExtra;
    case 'matching': return 1.2 + Math.ceil(String(item.definition || '').length / 40) * 0.6;
    case 'fill_in_blank': return 2 + keyExtra;
    case 'calculation': return 2.2 + keyExtra;
    case 'diagram_id': return 2.4 + keyExtra;
    case 'short_answer': return 1.4 + opts.saLines * 1.1 + keyExtra;
    case 'frq': return 2 + (opts.saLines || 3) * 1.1 + keyExtra;
    case 'lab_analysis': return 2.2 + keyExtra;
    case 'bio_punnett': return 6 + keyExtra;
    case 'bio_pedigree': return 5.5 + keyExtra;
    case 'bio_dna_pipeline': return 4 + keyExtra;
    case 'bio_process_order': return 4 + keyExtra;
    case 'bio_cladogram': return 5.5 + keyExtra;
    case 'bio_food_web': return 5.5 + keyExtra;
    case 'bio_graph_error': return 7 + keyExtra;
    case 'bio_cer': return 6.5 + keyExtra;
    // Question formats
    case 'multipleChoice': return 1.4 + (item.options?.length || 4) * 0.9 + keyExtra;
    case 'fillBlank': return 2 + keyExtra;
    case 'shortDefinition': return 1.4 + 2 * 1.1 + keyExtra;
    case 'writeSentences': return 2 + 3 * 1.1 + keyExtra;
    case 'synonymAntonym': return 2 + 2 * 1.1 + keyExtra;
    case 'contextClues': return 1.4 + 1.1 + keyExtra;
    case 'wordRoots': return 1.4 + 2 * 1.1 + keyExtra;
    default: return 2;
  }
}

// Paginate printed sections into fixed-size pages (same font size on every
// page; overflow moves to the next page). Each question item stays whole;
// section headers ride with their first question; long sections continue on
// subsequent pages. Scrap pages are appended at the end.
function buildAssessmentPages({ sections, stackSections = true, wordBankTerms, scrapPaper, extraBlankPages, teacherKey, showScore, saLines, seed, formulaSheet = false, formulaSheetPlacement = 'first_page', formulaSheetBoxed = true, checkedFormulas = [] }) {
  const pages = [];
  const opts = { teacherKey, saLines };
  let current = null;
  const newPage = () => {
    current = {
      kind: 'content',
      blocks: [],
      used: showScore ? 1 : 0,
      cap: pages.length === 0 ? FIRST_PAGE_UNITS : PAGE_UNITS
    };
    pages.push(current);
  };

  const startBlock = (section, continued) => {
    const block = { ...section, continued, items: [] };
    current.blocks.push(block);
    current.used += continued ? CONT_HEAD_UNITS : SECTION_HEAD_UNITS;
    return block;
  };

  const fitItems = (items, startIdx, block) => {
    let i = startIdx;
    while (i < items.length) {
      const cost = itemCost(block.id, items[i], opts);
      if (current.used + cost > current.cap) break;
      block.items.push(items[i]);
      current.used += cost;
      i += 1;
    }
    return i;
  };

  if (sections.length) {
    newPage();
    if (wordBankTerms.length) {
      current.wordBankTerms = wordBankTerms;
      current.used += WORD_BANK_UNITS;
    }
    if (formulaSheet && formulaSheetPlacement === 'first_page' && checkedFormulas.length) {
      const perItem = 1.5;
      const titleUnits = 1.2;
      let used = current.used + titleUnits;
      const chunk = [];
      for (const f of checkedFormulas) {
        if (used + perItem > current.cap && chunk.length) break;
        chunk.push(f);
        used += perItem;
      }
      if (chunk.length) {
        current.formulaSheetTerms = chunk;
        current.formulaSheetBoxed = formulaSheetBoxed;
      }
      const rest = checkedFormulas.slice(chunk.length);
      let remaining = rest;
      while (remaining.length) {
        newPage();
        current.kind = 'formula';
        const pageCap = PAGE_UNITS;
        let pageUsed = titleUnits;
        const pageChunk = [];
        for (const f of remaining) {
          if (pageUsed + perItem > pageCap && pageChunk.length) break;
          pageChunk.push(f);
          pageUsed += perItem;
        }
        if (!pageChunk.length && remaining.length) {
          pageChunk.push(remaining[0]);
          remaining = remaining.slice(1);
        } else {
          remaining = remaining.slice(pageChunk.length);
        }
        current.formulaSheetTerms = pageChunk;
        current.formulaSheetBoxed = formulaSheetBoxed;
      }
    }

    sections.forEach((section) => {
      const items = section.items;
      if (!items.length) return;

      // Can the section header + first question fit on the current page?
      const firstCost = itemCost(section.id, items[0], opts);
      const needNewPage = current.blocks.length > 0 &&
        (!stackSections || current.used + SECTION_HEAD_UNITS + firstCost > current.cap);

      if (needNewPage) newPage();

      const block = startBlock(section, false);
      let nextIdx = fitItems(items, 0, block);

      // Keep pulling items off the next page until the section is exhausted.
      while (nextIdx < items.length) {
        newPage();
        const contBlock = startBlock(section, true);
        nextIdx = fitItems(items, nextIdx, contBlock);
      }
    });
  } else {
    pages.push({ kind: 'empty', blocks: [] });
  }

  // Matching definitions are lettered per printed block.
  pages.forEach((page, pageIdx) => {
    (page.blocks || []).forEach((block, blockIdx) => {
      if (sectionIdOnly(block.id) !== 'matching') return;
      const defs = shuffleWithSeed(
        block.items.map((item) => ({ key: item.key, definition: item.definition })),
        `${seed}|match|${pageIdx}|${blockIdx}`
      ).map((def, i) => ({ ...def, letter: String.fromCharCode(65 + (i % 26)) }));
      block.definitions = defs;
      block.items = block.items.map((item) => ({
        ...item,
        answer: (defs.find((def) => def.key === item.key) || {}).letter || '—'
      }));
    });
  });

  if (formulaSheet && formulaSheetPlacement === 'last_page' && checkedFormulas.length) {
    const perItem = 1.5;
    const titleUnits = 1.2;
    let remaining = [...checkedFormulas];
    while (remaining.length) {
      newPage();
      current.kind = 'formula';
      const pageCap = PAGE_UNITS;
      let pageUsed = titleUnits;
      const pageChunk = [];
      for (const f of remaining) {
        if (pageUsed + perItem > pageCap && pageChunk.length) break;
        pageChunk.push(f);
        pageUsed += perItem;
      }
      if (!pageChunk.length && remaining.length) {
        pageChunk.push(remaining[0]);
        remaining = remaining.slice(1);
      } else {
        remaining = remaining.slice(pageChunk.length);
      }
      current.formulaSheetTerms = pageChunk;
      current.formulaSheetBoxed = formulaSheetBoxed;
    }
  }
  if (scrapPaper) {
    const scrapCount = 1 + clampExtraBlankPages(extraBlankPages);
    for (let i = 0; i < scrapCount; i += 1) pages.push({ kind: 'scrap', blocks: [] });
  }
  return pages;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function ScienceAssessmentStudio({
  subject = 'physics',
  courseId = null,
  course: courseProp = null,
  selectedSectionId = null,
  onClose,
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  openDoc = null
}) {
  // Science course selection (9 science textbooks).
  const scienceCourses = useMemo(() => listTextbookCourses().filter((c) => ['physics', 'chemistry', 'biology'].includes(c.subject)), []);
  const initialCourse = useMemo(() => {
    if (courseProp) return courseProp;
    if (courseId) {
      const found = scienceCourses.find((c) => c.courseId === courseId && c.subject === subject);
      if (found) return found;
    }
    const bySubject = scienceCourses.find((c) => c.subject === subject);
    return bySubject || scienceCourses[0] || null;
  }, [courseProp, courseId, subject, scienceCourses]);
  const [course, setCourse] = useState(initialCourse);
  const [expandedUnits, setExpandedUnits] = useState(new Set());
  const [expandedChapters, setExpandedChapters] = useState(new Set());

  const safeSections = useMemo(() => (course ? flattenSections(course) : []), [course]);
  const initialCheckedSections = () => {
    if (safeSections.length === 0) return new Set();
    if (selectedSectionId && safeSections.some((r) => r.section.id === selectedSectionId)) return new Set([selectedSectionId]);
    return new Set([safeSections[0].section.id]);
  };

  const [period, setPeriod] = useState(() => initialPeriodFor(schedule, activePeriod, coursePeriod));
  const [assignmentType, setAssignmentType] = useState('reading_sheet');
  const [cwHwMode, setCwHwMode] = useState('cw');
  const [scope, setScope] = useState('current');
  const [checkedSections, setCheckedSections] = useState(initialCheckedSections);
  const [checkedFormulaIds, setCheckedFormulaIds] = useState(() => {
    const ids = new Set();
    if (!safeSections.length) return ids;
    const deduper = createFormulaSheetDeduper();
    (course?.textbook?.units || []).forEach((unit) => {
      (unit.chapters || []).forEach((chapter) => {
        (chapter.sections || []).forEach((section) => {
          (section.formulas || []).forEach((f) => {
            const { key, duplicate } = deduper.accept(f);
            if (key && !duplicate) ids.add(key);
          });
        });
      });
    });
    return ids;
  });
  const [rigor, setRigor] = useState('balanced');
  const initialTrack = initialCourse?.textbook?.track || 'standard';
  const initialTierMix = initialTrack === 'honors'
    ? { standard: 0, honors: 100, advanced: 0 }
    : initialTrack === 'advanced'
      ? { standard: 0, honors: 0, advanced: 100 }
      : { standard: 100, honors: 0, advanced: 0 };
  const [track, setTrack] = useState(initialTrack);
  const [tierMix, setTierMix] = useState(initialTierMix);
  const [agentItems, setAgentItems] = useState({});
  const [agentStatus, setAgentStatus] = useState(null);
  const [sourceStatus, setSourceStatus] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [genProgress, setGenProgress] = useState(0);
  const [genTask, setGenTask] = useState(null);


  const tierMismatchWarning = useMemo(() => {
    if (track === 'standard' && (tierMix.honors + tierMix.advanced) > 0) return 'Higher-tier questions dialed into a Standard class — morale / parent-email / grade-inflation risk.';
    if (track === 'honors' && (tierMix.standard > 0 || tierMix.advanced > 0)) return 'Tier mix does not match an Honors class — morale / parent-email / grade-inflation risk.';
    if (track === 'advanced' && (tierMix.standard + tierMix.honors) > 0) return 'Lower-tier questions dialed into an Advanced class — grade-inflation risk.';
    return null;
  }, [track, tierMix]);
  const normalizeSubMix = (next, changedKey = null) => {
    const keys = ['concept', 'vocab', 'calculation', 'misconception'];
    const clean = {};
    keys.forEach((k) => { clean[k] = clamp(Math.round(Number(next?.[k]) || 0), 0, 100); });
    if (changedKey) {
      const others = keys.filter((k) => k !== changedKey);
      const remaining = 100 - clean[changedKey];
      const otherSum = others.reduce((s, k) => s + clean[k], 0);
      if (otherSum <= 0) {
        const base = Math.floor(remaining / others.length);
        others.forEach((k, i) => { clean[k] = base + (i === 0 ? remaining - base * others.length : 0); });
      } else {
        let assigned = 0;
        others.forEach((k, i) => {
          if (i === others.length - 1) clean[k] = remaining - assigned;
          else {
            const share = Math.round((clean[k] / otherSum) * remaining);
            clean[k] = share;
            assigned += share;
          }
        });
      }
    }
    return clean;
  };
  const normalizeCalcMix = (next, changedKey = null) => {
    const keys = ['onestep', 'multistep', 'wordproblem'];
    const clean = {};
    keys.forEach((k) => { clean[k] = clamp(Math.round(Number(next?.[k]) || 0), 0, 100); });
    if (changedKey) {
      const others = keys.filter((k) => k !== changedKey);
      const remaining = 100 - clean[changedKey];
      const otherSum = others.reduce((s, k) => s + clean[k], 0);
      if (otherSum <= 0) {
        const base = Math.floor(remaining / others.length);
        others.forEach((k, i) => { clean[k] = base + (i === 0 ? remaining - base * others.length : 0); });
      } else {
        let assigned = 0;
        others.forEach((k, i) => {
          if (i === others.length - 1) clean[k] = remaining - assigned;
          else {
            const share = Math.round((clean[k] / otherSum) * remaining);
            clean[k] = share;
            assigned += share;
          }
        });
      }
    }
    return clean;
  };
  const [sections, setSections] = useState(() => buildSectionList().list);
  // sectionsById is derived from `sections` so toggles/counts/points stay in sync
  // (a separate state copy here was going stale after every setSectionField).
  const sectionsById = useMemo(() => Object.fromEntries(sections.map((row) => [row.id, row])), [sections]);
  const [mcqChoices, setMcqChoices] = useState(4);
  const [mcqStyle, setMcqStyle] = useState('circle');
  const [shortAnswerLines, setShortAnswerLines] = useState('standard');
  const [wordBank, setWordBank] = useState(false);
  const [printOptions, setPrintOptions] = useState({ formulaSheet: false, formulaSheetPlacement: 'first_page', formulaSheetBoxed: true });
  const formulaSheet = printOptions.formulaSheet;
  const formulaSheetPlacement = printOptions.formulaSheetPlacement;
  const formulaSheetBoxed = printOptions.formulaSheetBoxed;
  const [mcqSubMix, setMcqSubMix] = useState({ concept: 25, vocab: 25, calculation: 25, misconception: 25 });
  const [tfCorrectIfFalse, setTfCorrectIfFalse] = useState(false);
  const [saMode, setSaMode] = useState('single');
  const [saParts, setSaParts] = useState(2);
  const [matchingChips, setMatchingChips] = useState({ vocab: true, formulas: false, units: false, process: false });
  const [matchingCounts, setMatchingCounts] = useState({ vocab: 5, formulas: 3, units: 3, process: 3 });
  const [matchingDistractors, setMatchingDistractors] = useState(0);
  const [collapsedCards, setCollapsedCards] = useState({});
  const [mcqStyleById, setMcqStyleById] = useState({});
  const [mcqChoicesById, setMcqChoicesById] = useState({});
  const [mcqSubMixById, setMcqSubMixById] = useState({});
  const [mcqAutoMixById, setMcqAutoMixById] = useState({});
  const [tfCorrectIfFalseById, setTfCorrectIfFalseById] = useState({});
  const [shortAnswerLinesById, setShortAnswerLinesById] = useState({});
  const [saModeById, setSaModeById] = useState({});
  const [saPartsById, setSaPartsById] = useState({});
  const [matchingChipsById, setMatchingChipsById] = useState({});
  const [matchingCountsById, setMatchingCountsById] = useState({});
  const [matchingDistractorsById, setMatchingDistractorsById] = useState({});
  const [fibSourceById, setFibSourceById] = useState({});
  const [fibWordBankById, setFibWordBankById] = useState({});
  const [fibBlankStyleById, setFibBlankStyleById] = useState({});
  const [calcSubMixById, setCalcSubMixById] = useState({});
  const [calcAutoMixById, setCalcAutoMixById] = useState({});
  const [calcShowWorkById, setCalcShowWorkById] = useState({});
  const [calcRequireUnitsById, setCalcRequireUnitsById] = useState({});
  const [diagramModeById, setDiagramModeById] = useState({});
  const [diagramWordBankById, setDiagramWordBankById] = useState({});
  const [diagramFigureById, setDiagramFigureById] = useState({});
  const [diagramPartsById, setDiagramPartsById] = useState({});
  const [exclusiveVariantById, setExclusiveVariantById] = useState({});
  const [exclusiveCountById, setExclusiveCountById] = useState({});
  const [exclusiveHelperToggleById, setExclusiveHelperToggleById] = useState({});
  const [exclusiveHelper2ById, setExclusiveHelper2ById] = useState({});
  const [frqPartsById, setFrqPartsById] = useState({});
  const [frqScenarioById, setFrqScenarioById] = useState({});
  const [frqLinesById, setFrqLinesById] = useState({});
  const [labFocusById, setLabFocusById] = useState({});
  const [labLengthById, setLabLengthById] = useState({});
  const [drawingToggles, setDrawingToggles] = useState({});
  const [openBook, setOpenBook] = useState(true);
  const [scrapPaper, setScrapPaper] = useState(false);
  const [extraBlankPages, setExtraBlankPages] = useState(0);
  const [teacherKey, setTeacherKey] = useState(false);
  const [doubleSided, setDoubleSided] = useState(false);
  const [stackSections, setStackSections] = useState(true);
  const [formMode, setFormMode] = useState(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [orderSeed, setOrderSeed] = useState(0);
  const [choiceSeed, setChoiceSeed] = useState(0);
  const [rosterSize, setRosterSize] = useState(22);
  const [insertedQuotes, setInsertedQuotes] = useState([]);
  const [insertedPassages, setInsertedPassages] = useState([]);
  const [itemEdits, setItemEdits] = useState({});   // { [itemEditKey]: ItemEdit }
  const [customTitle, setCustomTitle] = useState(null);
  const [customInstructions, setCustomInstructions] = useState(null);
  const [leftPane, setLeftPane] = useState('builder'); // builder | text
  const [pageIndex, setPageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [notice, setNotice] = useState(null);
  const [savedItem, setSavedItem] = useState(null);
  const hydratingRef = useRef(false);
  const abortRef = useRef(null);


  const flash = (text, tone = 'good') => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 2200);
  };

  // (scope syncing is handled by chooseScope + course switching)

  // ---- abort in-flight requests on unmount ----
  useEffect(() => () => {
    if (abortRef.current) {
      try { abortRef.current.abort(); } catch { /* ignore */ }
    }
  }, []);

  // ---- hydrate a saved library item (OPEN in Saved Library) ----
  useEffect(() => {
    const saved = openDoc?.doc?.bookAssessment;
    if (!openDoc || !saved) return;
    hydratingRef.current = true;
    if (saved.period !== undefined) setPeriod(saved.period);
    setAssignmentType(['reading_sheet', 'quiz', 'test'].includes(saved.assignmentType) ? saved.assignmentType : 'reading_sheet');
    setCwHwMode(saved.cwHwMode === 'hw' ? 'hw' : 'cw');
    setScope(saved.scope === 'all' ? 'all' : 'current');
    setCheckedSections(new Set(Array.isArray(saved.checkedSections) ? saved.checkedSections : []));
    setCheckedFormulaIds(new Set(remapSavedFormulaIds(Array.isArray(saved.checkedFormulaIds) ? saved.checkedFormulaIds : [], course)));
    setRigor(['easy', 'balanced', 'brutal'].includes(saved.rigor) ? saved.rigor : 'balanced');
    setTrack(TRACK_ORDER.includes(saved.track) ? saved.track : 'standard');
    if (saved.tierMix) setTierMix(normalizeTierMix(saved.tierMix));

    const migrated = buildSectionList(saved);
    setSections(migrated.list);

    setMcqChoices([3, 4, 5].includes(saved.mcqChoices) ? saved.mcqChoices : 4);
    setMcqStyle(saved.mcqStyle === 'bubble' ? 'bubble' : 'circle');
    setShortAnswerLines(SHORT_ANSWER_LINES[saved.shortAnswerLines] ? saved.shortAnswerLines : 'standard');
    setWordBank(Boolean(saved.wordBank));
    setOpenBook(saved.openBook !== undefined ? Boolean(saved.openBook) : true);
    setScrapPaper(Boolean(saved.scrapPaper));
    setExtraBlankPages(clampExtraBlankPages(saved.extraBlankPages));
    setTeacherKey(Boolean(saved.teacherKey));
    setDoubleSided(Boolean(saved.doubleSided));
    setStackSections(saved.stackSections !== undefined ? Boolean(saved.stackSections) : true);
    setFormMode(saved.formMode === 'A' || saved.formMode === 'B' ? saved.formMode : null);
    setShuffleSeed(toInt(saved.shuffleSeed, 0));
    setOrderSeed(toInt(saved.orderSeed, 0));
    setChoiceSeed(toInt(saved.choiceSeed, 0));
    setRosterSize(toInt(saved.rosterSize, 22) || 22);
    setInsertedQuotes(Array.isArray(saved.insertedQuotes) ? saved.insertedQuotes : []);
    setInsertedPassages(Array.isArray(saved.insertedPassages) ? saved.insertedPassages : []);
    setItemEdits(saved.itemEdits || {});
    setDiagramModeById(saved.diagramModeById || {});
    setDiagramWordBankById(saved.diagramWordBankById || saved.diagramLabelBankById || {});
    setDiagramFigureById(saved.diagramFigureById || {});
    setDiagramPartsById(saved.diagramPartsById || {});
    setExclusiveVariantById(saved.exclusiveVariantById || saved.bioVariantById || {});
    setExclusiveCountById(saved.exclusiveCountById || saved.bioCountById || {});
    setExclusiveHelperToggleById(saved.exclusiveHelperToggleById || saved.bioHelperToggleById || {});
    setExclusiveHelper2ById(saved.exclusiveHelper2ById || {});
    setCustomTitle(saved.customTitle ?? null);
    setCustomInstructions(saved.customInstructions ?? null);
    setSavedItem(openDoc);
    setPageIndex(0);
  }, [openDoc?.id]);

  // ---- persist section order + active types ----
  useEffect(() => {
    try {
      window.localStorage?.setItem(ORDER_STORAGE_KEY, JSON.stringify({
        sections: sections.map((row) => ({ id: row.id, enabled: row.enabled, count: row.count, pts: row.pts })),
        questionTypes: Object.fromEntries(SECTION_IDS.map((id) => [id, sectionsById[id]?.enabled])),
        formats: [],
        sectionCounts: {},
        sectionPoints: {}
      }));
    } catch {
      // storage unavailable — layout simply won't persist
    }
  }, [sections, sectionsById]);

  // ---- derived: book + scope ----
  const displayTitle = course?.textbook?.title || 'SCIENCE TEXTBOOK';
  const selectedSections = useMemo(
    () => safeSections.filter((r) => checkedSections.has(r.section.id)),
    [safeSections, checkedSections]
  );
  const scopeLabel = selectedSections.length === 0
    ? 'NO SECTIONS'
    : selectedSections.length === 1
      ? (selectedSections[0].section.title || selectedSections[0].section.id)
      : selectedSections.length === safeSections.length ? 'ALL SECTIONS' : `${selectedSections.length} SECTIONS`;
  const pools = useMemo(() => sectionPools(selectedSections), [selectedSections]);
  const poolCounts = useMemo(() => {
    const vocabSet = new Set();
    const formulaSet = new Set();
    const deduper = createFormulaSheetDeduper();
    let figures = 0;
    let problems = 0;
    selectedSections.forEach((ref) => {
      const s = ref.section;
      (s.vocab || []).forEach((v) => vocabSet.add((typeof v === 'string' ? v : (v?.term || v?.word || '')).toLowerCase()));
      (s.formulas || []).forEach((f) => {
        const { key, duplicate } = deduper.accept(f);
        if (key && !duplicate) formulaSet.add(key);
      });
      figures += (s.figureIds || []).length;
      problems += (s.practiceProblems || []).length;
    });
    return { vocab: vocabSet.size, formulas: formulaSet.size, figures, problems };
  }, [selectedSections]);
  const checkedFormulas = useMemo(() => {
    const deduper = createFormulaSheetDeduper();
    const out = [];
    (course?.textbook?.units || []).forEach((unit) => {
      (unit.chapters || []).forEach((chapter) => {
        (chapter.sections || []).forEach((section) => {
          (section.formulas || []).forEach((f) => {
            const { key, duplicate } = deduper.accept(f);
            if (!key || duplicate || !checkedFormulaIds.has(key)) return;
            out.push(f);
          });
        });
      });
    });
    return out;
  }, [course, checkedFormulaIds]);
  const formulaSheetUnits = useMemo(() => {
    const deduper = createFormulaSheetDeduper();
    return (course?.textbook?.units || []).map((unit) => ({
      ...unit,
      chapters: (unit.chapters || []).map((chapter) => ({
        ...chapter,
        sections: (chapter.sections || []).map((section) => ({
          ...section,
          uniqueFormulaEntries: (section.formulas || []).reduce((acc, formula) => {
            const { key, duplicate } = deduper.accept(formula);
            if (!key || duplicate) return acc;
            acc.push({ key, formula });
            return acc;
          }, [])
        }))
      }))
    }));
  }, [course]);
  const unassigned = selectedSections.length === 0;
  const drawingOptions = course?.subject === 'physics'
    ? ['FBD', 'RAY', 'CIRCUIT', 'MOTION/VECTOR SKETCH']
    : course?.subject === 'chemistry'
      ? ['LEWIS DOT', 'EQUATION BALANCING', 'ELECTRON/ORBITAL DIAGRAM']
      : [];

  const biologyTrack = String(course?.textbook?.track || 'standard').toLowerCase();
  const chemistryTrack = String(course?.textbook?.track || 'standard').toLowerCase();
  const physicsTrack = String(course?.textbook?.track || 'standard').toLowerCase();
  const isBioExclusiveType = (type) => BIO_EXCLUSIVE_IDS.includes(type);
  const isChemExclusiveType = (type) => CHEM_EXCLUSIVE_IDS.includes(type);
  const isPhysExclusiveType = (type) => PHYS_EXCLUSIVE_IDS.includes(type);
  const isTypeVisible = (type) => {
    if (isPhysExclusiveType(type)) {
      if (course?.subject !== 'physics') return false;
      const allowed = PHYS_EXCLUSIVE_SECTIONS[physicsTrack]?.[type] || [];
      if (!allowed.length) return false;
      return selectedSections.some((ref) => allowed.includes(ref.section.id));
    }
    if (isChemExclusiveType(type)) {
      if (course?.subject !== 'chemistry') return false;
      const allowed = CHEM_EXCLUSIVE_SECTIONS[chemistryTrack]?.[type] || [];
      if (!allowed.length) return false;
      return selectedSections.some((ref) => allowed.includes(ref.section.id));
    }
    if (!isBioExclusiveType(type)) return true;
    if (course?.subject !== 'biology') return false;
    const allowed = BIO_EXCLUSIVE_SECTIONS[biologyTrack]?.[type] || [];
    if (allowed.length && selectedSections.some((ref) => allowed.includes(ref.section.id))) return true;
    if (type === 'bio_cer' && biologyTrack !== 'standard') {
      return selectedSections.some((ref) => isLabOrDataSection(ref.section));
    }
    return false;
  };
  const isRowVisible = (row) => isTypeVisible(sectionIdOnly(row.id));
  const availableSections = sections.filter(isRowVisible);
  const visibleBaseIds = SECTION_IDS.filter(isTypeVisible);
  const availableFigures = useMemo(() => {
    const subjectKey = String(course?.subject || subject || '').trim().toLowerCase();
    const trackKey = String(course?.textbook?.track || 'standard').trim().toLowerCase() || 'standard';
    const indexTrack = diagramFigureIndex?.[subjectKey]?.[trackKey] || {};
    const seen = new Set();
    const out = [];
    const trailingNum = (value) => {
      const match = String(value ?? '').match(/(\d+)$/);
      return match ? match[1] : '';
    };
    selectedSections.forEach((ref) => {
      const section = ref.section || {};
      const sectionEntry = indexTrack[section.id] || {};
      const unitNumber = ref.unit?.unitNumber ?? trailingNum(sectionEntry.unitId || ref.unit?.id);
      const chapterNumber = ref.chapter?.chapterNumber ?? trailingNum(sectionEntry.chapterId || ref.chapter?.id);
      const sectionNumber = section.sectionNumber || trailingNum(section.id);
      const figureIds = sectionEntry.figureIds?.length ? sectionEntry.figureIds : (section.figureIds || []);
      figureIds.forEach((figureId) => {
        if (!figureId || seen.has(figureId)) return;
        seen.add(figureId);
        const figure = getScienceFigure(subjectKey, figureId);
        const title = figure?.title || sectionEntry.title || figureId;
        const caption = figure?.caption || sectionEntry.title || '';
        const label = `Unit ${unitNumber || '?'} · Ch ${chapterNumber || '?'} · Sec ${sectionNumber || '?'} — ${title} (${figureId})`;
        out.push({
          id: figureId,
          title,
          caption,
          label,
          unitId: sectionEntry.unitId || ref.unit?.id || '',
          chapterId: sectionEntry.chapterId || ref.chapter?.id || '',
          sectionId: section.id || '',
          sectionTitle: sectionEntry.title || section.title || ''
        });
      });
    });
    return out;
  }, [selectedSections, course, subject]);
  const figuresInScope = availableFigures;
  const bioProcessOptions = useMemo(() => bioProcessOptionsFor(selectedSections), [selectedSections]);
  const getExclusiveOptionsFor = (type) => (type === 'bio_process_order' ? bioProcessOptions : (BIO_VARIANT_OPTIONS[type] || CHEM_VARIANT_OPTIONS[type] || PHYS_VARIANT_OPTIONS[type] || []));
  const getExclusiveMetaFor = (type) => BIO_EXCLUSIVE_META[type] || CHEM_EXCLUSIVE_META[type] || PHYS_EXCLUSIVE_META[type];
  const rowConfigById = {};
  availableSections.forEach((row) => {
    const type = sectionIdOnly(row.id);
    const options = getExclusiveOptionsFor(type);
    const rawVariant = exclusiveVariantById[row.id];
    const variant = options.some((opt) => opt.value === rawVariant) ? rawVariant : (options[0]?.value || '');
    const spec = getExclusiveMetaFor(type);
    const countSpec = spec?.count;
    const count = countSpec ? clamp(toInt(exclusiveCountById[row.id] ?? countSpec.default, countSpec.default), countSpec.min, countSpec.max) : null;
    const helper = spec?.helper
      ? (exclusiveHelperToggleById[row.id] === undefined ? Boolean(spec.helperDefault) : Boolean(exclusiveHelperToggleById[row.id]))
      : false;
    const helper2 = spec?.helper2
      ? (exclusiveHelper2ById[row.id] === undefined ? Boolean(spec.helper2Default) : Boolean(exclusiveHelper2ById[row.id]))
      : false;
    const rawFigure = diagramFigureById[row.id] || 'auto';
    const diagramFigureMeta = rawFigure !== 'auto' ? (availableFigures.find((fig) => fig.id === rawFigure) || null) : null;
    const diagramFigure = rawFigure === 'auto' || diagramFigureMeta ? rawFigure : 'auto';
    const diagramMode = DIAGRAM_MODE_OPTIONS.some((option) => option.value === diagramModeById[row.id]) ? diagramModeById[row.id] : 'label';
    const diagramParts = clamp(toInt(diagramPartsById[row.id] ?? 4, 4), 1, 8);
    const diagramWordBank = diagramWordBankById[row.id] !== false;
    rowConfigById[row.id] = {
      type, diagramFigure, diagramFigureMeta, diagramMode, diagramParts, diagramWordBank,
      bioVariant: variant, bioCount: count, bioHelper: helper, bioHelper2: helper2
    };
  });

  const isQuiz = assignmentType === 'quiz' || assignmentType === 'test';
  const enabledRows = availableSections.filter((row) => row.enabled);
  const typeRows = enabledRows;
  const getRowMcqStyle = (id) => mcqStyleById[id] || 'circle';
  const getRowMcqChoices = (id) => mcqChoicesById[id] || 4;
  const getRowMcqSubMix = (id) => mcqSubMixById[id] || { concept: 25, vocab: 25, calculation: 25, misconception: 25 };
  const getRowMcqAutoMix = (id) => mcqAutoMixById[id] !== false;
  const getRowTfCorrectIfFalse = (id) => Boolean(tfCorrectIfFalseById[id]);
  const getRowShortAnswerLines = (id) => shortAnswerLinesById[id] || 'standard';
  const getRowSaMode = (id) => saModeById[id] || 'single';
  const getRowSaParts = (id) => saPartsById[id] || 2;
  const getRowMatchingChips = (id) => matchingChipsById[id] || { vocab: true, formulas: false, units: false, process: false };
  const getRowMatchingCounts = (id) => matchingCountsById[id] || { vocab: 5, formulas: 3, units: 3, process: 3 };
  const getRowMatchingDistractors = (id) => matchingDistractorsById[id] || 0;
  const getRowFibSource = (id) => fibSourceById[id] || { vocab: true, keyFacts: false, formulaVars: false, autoMix: true };
  const getRowFibWordBank = (id) => Boolean(fibWordBankById[id]);
  const getRowFibBlankStyle = (id) => fibBlankStyleById[id] || 'inline';
  const getRowCalcSubMix = (id) => calcSubMixById[id] || { onestep: 34, multistep: 33, wordproblem: 33 };
  const getRowCalcAutoMix = (id) => calcAutoMixById[id] !== false;
  const getRowCalcShowWork = (id) => calcShowWorkById[id] !== false;
  const getRowCalcRequireUnits = (id) => calcRequireUnitsById[id] !== false;
  const getRowDiagramMode = (id) => rowConfigById[id]?.diagramMode || 'label';
  const getRowDiagramWordBank = (id) => rowConfigById[id]?.diagramWordBank !== false;
  const getRowDiagramFigure = (id) => rowConfigById[id]?.diagramFigure || 'auto';
  const getRowDiagramParts = (id) => rowConfigById[id]?.diagramParts ?? 4;
  const getRowExclusiveVariant = (id, type) => rowConfigById[id]?.bioVariant || (getExclusiveOptionsFor(type)[0]?.value || '');
  const getRowExclusiveCount = (id, type) => rowConfigById[id]?.bioCount ?? (getExclusiveMetaFor(type)?.count?.default ?? null);
  const getRowExclusiveHelper = (id, type) => {
    if (rowConfigById[id]?.bioHelper !== undefined) return Boolean(rowConfigById[id].bioHelper);
    return Boolean(getExclusiveMetaFor(type)?.helperDefault);
  };
  const getRowExclusiveHelper2 = (id, type) => {
    if (rowConfigById[id]?.bioHelper2 !== undefined) return Boolean(rowConfigById[id].bioHelper2);
    return Boolean(getExclusiveMetaFor(type)?.helper2Default);
  };
  const getRowFrqParts = (id) => frqPartsById[id] || 1;
  const getRowFrqScenario = (id) => Boolean(frqScenarioById[id]);
  const getRowFrqLines = (id) => frqLinesById[id] || 'standard';
  const getRowLabFocus = (id) => labFocusById[id] || { variables: true, procedure: true, error: true, data: true };
  const getRowLabLength = (id) => labLengthById[id] || 'brief';
  const formatRows = EMPTY_FORMAT_ROWS;

  // Clamped per-type counts, distributed in the sections order so reordering
  // changes how the 60-item / 200-point budget is consumed.
  const typeOrder = typeRows.map((row) => row.id);
  const effectiveCounts = useMemo(() => {
    const types = Object.fromEntries(typeRows.map((row) => [row.id, true]));
    const counts = Object.fromEntries(typeRows.map((row) => [row.id, row.count]));
    const pts = Object.fromEntries(typeRows.map((row) => [row.id, row.pts]));
    return fitCounts(typeOrder, types, counts, pts);
  }, [typeOrder, typeRows]);

  const formatAllocated = 0;

  const formatTotalPoints = useMemo(() => {
    if (!isQuiz) return 0;
    return formatRows.reduce((sum, row) => sum + row.count * row.pts, 0);
  }, [isQuiz, formatRows]);

  const typeTotalItems = typeRows.reduce((sum, row) => sum + (effectiveCounts[row.id] || 0), 0);
  const typeTotalPoints = typeRows.reduce((sum, row) => sum + (effectiveCounts[row.id] || 0) * row.pts, 0);

  const totalItems = typeTotalItems + formatAllocated;
  const totalPoints = typeTotalPoints + formatTotalPoints;

  const sectionsByIdForPrint = useMemo(() => Object.fromEntries(sections.map((row) => [row.id, row])), [sections]);

  const isPrinted = (id) => {
    const row = sectionsById[id];
    return Boolean(row && row.enabled && isRowVisible(row) && (effectiveCounts[id] || 0) > 0);
  };
  const hasBankSections = availableSections.some((row) => (sectionIdOnly(row.id) === 'matching' || sectionIdOnly(row.id) === 'fill_in_blank') && row.enabled);

  // Part label for an order row — inactive / 0-count sections are skipped on
  // the paper, so printed parts renumber Part I, II... from the first printed.
  const partLabelAt = (index) => {
    let printed = 0;
    for (let i = 0; i < index; i += 1) {
      if (isPrinted(availableSections[i].id)) printed += 1;
    }
    return isPrinted(availableSections[index].id) ? partLabel(printed) : 'SKIPPED';
  };

  // ---- track inference + neutral rigor badge ----
  const periodEntry = (Array.isArray(schedule) ? schedule : []).find((entry) => entry.period === period) || null;
  const periodLabel = periodEntry ? periodEntry.label.replace('—', '-') : 'ENGLISH / LITERATURE';
  const activeTrack = trackFromCourseLabel(periodLabel);
  const badge = rigorBadge(track, activeTrack);
  const badgeStyle = badge === 'RIGOR: MATCH'
    ? { color: '#39FF14', borderColor: '#2f6f2f' }
    : { color: '#f6d365', borderColor: '#7a5f1d' };

  // ---- document copy ----
  const kindLabel = kindLabelFor(assignmentType, cwHwMode);
  const defaultTitle = `${displayTitle.toUpperCase()} — ${kindLabel} · ${scopeLabel.toUpperCase()}`;
  const defaultInstructions = assignmentType === 'reading_sheet'
    ? `Answer all questions using the text. ${openBook ? 'Open book' : 'Closed book'}.`
    : `${openBook ? 'Open book' : 'Closed book'}. No talking. Eyes on your own paper. Follow the directions printed above each section.`;
  const docTitle = customTitle ?? defaultTitle;
  const docInstructions = customInstructions ?? defaultInstructions;

  // ---- question generation + shuffles ----
  const formKey = formMode === 'B' ? 'B' : 'A';
  const quoteList = useMemo(() => {
    const lookup = (text) => pools.quotes.find((quote) => quote.text === text);
    const inserted = [
      ...insertedQuotes.map((text) => ({ text, speaker: lookup(text)?.speaker || '', unitLabel: lookup(text)?.unitLabel || '', kind: 'quote' })),
      ...insertedPassages.map((text) => ({ text, speaker: '', unitLabel: '', kind: 'passage' }))
    ];
    const insertedTexts = new Set(inserted.map((entry) => entry.text));
    const rest = shuffleWithSeed(pools.quotes.filter((quote) => !insertedTexts.has(quote.text)), `${shuffleSeed}|quotes`)
      .map((quote) => ({ ...quote, kind: 'quote' }));
    return [...inserted, ...rest];
  }, [pools, insertedQuotes, insertedPassages, shuffleSeed]);

  const instructionOpts = { mcqStyle, wordBank: wordBank && hasBankSections, openBook };
  const shouldShuffleOrder = orderSeed > 0 || formKey === 'B';

  const printedSections = useMemo(() => {
    const builtSections = buildPrintedSections({
      sections: availableSections,
      pools,
      seed: shuffleSeed,
      mcqChoices,
      bookTitle: displayTitle,
      rigor,
      quoteList,
      instructionOpts,
      shuffleOrder: shouldShuffleOrder,
      orderSeed,
      formKey,
      choiceSeed,
      effectiveCounts,
      agentItems,
      rowConfigById,
      figuresInScope
    });
    // Apply stable inline edits on top of generated items.
    return builtSections.map((section) => {
      const sectionId = section.id;
      const sourceId = sectionIdOnly(sectionId);
      return {
        ...section,
        items: section.items.map((item, index) => applyItemEdit(item, sourceId, itemEdits[itemEditKey(sectionId, index)]))
      };
    });
  }, [sections, sectionsById, pools, shuffleSeed, mcqChoices, displayTitle, rigor, quoteList, mcqStyle, wordBank, hasBankSections, openBook, orderSeed, formKey, choiceSeed, effectiveCounts, itemEdits, agentItems, availableSections, rowConfigById, figuresInScope, exclusiveVariantById, exclusiveCountById, exclusiveHelperToggleById, diagramFigureById, diagramPartsById, diagramModeById, diagramWordBankById]);

  const wordBankTerms = useMemo(() => {
    if (!wordBank || !hasBankSections) return [];
    const terms = [];
    printedSections.forEach((section) => {
      if (sectionIdOnly(section.id) !== 'matching' && sectionIdOnly(section.id) !== 'fill_in_blank') return;
      section.items.forEach((item) => {
        if (item.term && !terms.includes(item.term)) terms.push(item.term);
      });
    });
    return shuffleWithSeed(terms, `${shuffleSeed}|${formKey}|bank`);
  }, [wordBank, hasBankSections, printedSections, shuffleSeed, formKey]);

  const showScore = assignmentType !== 'reading_sheet' && totalPoints > 0;
  const saLines = SHORT_ANSWER_LINES[shortAnswerLines] || 3;
  const pages = useMemo(() => buildAssessmentPages({
    sections: printedSections,
    stackSections,
    wordBankTerms,
    scrapPaper,
    extraBlankPages,
    teacherKey,
    showScore,
    saLines,
    seed: `${choiceSeed}|${formKey}|${shuffleSeed}`,
    formulaSheet,
    formulaSheetPlacement,
    formulaSheetBoxed,
    checkedFormulas
  }), [printedSections, stackSections, wordBankTerms, scrapPaper, extraBlankPages, teacherKey, showScore, saLines,     choiceSeed, formKey, shuffleSeed, formulaSheet, formulaSheetPlacement, formulaSheetBoxed, checkedFormulas]);

  const safeIndex = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));

  // Reset the page stack position + saved marker when the draft shape changes.
  const controlsKey = [
    period, assignmentType, cwHwMode, rigor, track,
    Array.from(checkedSections).sort().join(','),
    availableSections.map((row) => `${row.id}:${row.enabled ? row.count : 'off'}x${row.pts}`).join(','),
    availableSections.map((row) => {
      const config = rowConfigById[row.id] || {};
      return `${row.id}:${config.diagramFigure || ''}:${config.diagramParts || ''}:${config.diagramMode || ''}:${config.diagramWordBank === false ? '0' : '1'}:${config.bioVariant || ''}:${config.bioCount || ''}:${config.bioHelper ? '1' : '0'}:${config.bioHelper2 ? '1' : '0'}`;
    }).join(','),
    mcqChoices, mcqStyle, shortAnswerLines,
    wordBank ? 'wb' : 'no-wb', openBook ? 'open' : 'closed',
    scrapPaper ? `sp${extraBlankPages}` : 'no-sp', teacherKey ? 'key' : 'student',
    doubleSided ? '2s' : '1s', stackSections ? 'stack' : 'pages',
    formMode || 'noform', shuffleSeed, orderSeed, choiceSeed,
    insertedQuotes.length, insertedPassages.length
  ].join('|');
  useEffect(() => {
    if (hydratingRef.current) {
      hydratingRef.current = false;
      return;
    }
    setPageIndex(0);
    setSavedItem(null);
  }, [controlsKey]);

  // ---- live paper & waste telemetry ----
  const telemetry = estimateVocabPrint({
    pages: pages.length,
    students: rosterSize,
    teacherKey,
    scrapPaper,
    extraBlankPages,
    doubleSided,
    items: totalItems,
    budget
  });

  // ---- handlers ----
  const resetDocCopy = () => {
    setCustomTitle(null);
    setCustomInstructions(null);
  };

  const chooseAssignmentType = (next) => {
    setAssignmentType(next);
    resetDocCopy();
  };

  const toggleSection = (sectionId) => {
    setCheckedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
    resetDocCopy();
  };

  const toggleFormula = (formulaId) => {
    setCheckedFormulaIds((prev) => {
      const next = new Set(prev);
      if (next.has(formulaId)) next.delete(formulaId);
      else next.add(formulaId);
      return next;
    });
    resetDocCopy();
  };

  const toggleUnitExpand = (unitId) => {
    setExpandedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId); else next.add(unitId);
      return next;
    });
  };

  const toggleChapterExpand = (chapterId) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId); else next.add(chapterId);
      return next;
    });
  };

  const chooseScope = (next) => {
    setScope(next);
    setCheckedSections(next === 'all' ? new Set(safeSections.map((r) => r.section.id)) : initialCheckedSections());
    resetDocCopy();
  };

  // ---- section (type + format) toggling & ordering ----
  const setSectionField = (id, field, value) => {
    setSections((current) => current.map((row) => row.id === id ? { ...row, [field]: value } : row));
  };

  const toggleType = (id) => {
    const row = sectionsById[id];
    const turningOn = !row || !row.enabled;
    setSectionField(id, 'enabled', turningOn);
    if (turningOn && !(row && row.count > 0)) setSectionField(id, 'count', 1);
    setCustomInstructions(null);
  };

  const toggleFormat = (formatId) => {
    const id = fmtId(formatId);
    const row = sectionsById[id];
    const turningOn = !row || !row.enabled;
    if (!turningOn && formatRows.length === 1) return; // keep at least one format
    setSectionField(id, 'enabled', turningOn);
    if (turningOn && !(row && row.count > 0)) setSectionField(id, 'count', 5);
    setCustomInstructions(null);
  };

  const othersTotals = (id) => {
    let items = 0;
    let points = 0;
    typeRows.forEach((row) => {
      if (row.id === id) return;
      const n = effectiveCounts[row.id] || 0;
      items += n;
      points += n * row.pts;
    });
    formatRows.forEach((row) => {
      if (row.id === id) return;
      items += row.count;
      points += row.count * row.pts;
    });
    return { items, points };
  };

  const updateCount = (id, raw) => {
    const sid = sectionIdOnly(id);
    const meta = SECTION_META[sid];
    const cap = meta ? meta.cap : 20;
    const requested = clamp(toInt(raw, 0), 0, cap);
    const others = othersTotals(id);
    const pts = sectionsById[id]?.pts || 1;
    let limit = Math.max(0, MAX_ITEMS - others.items);
    limit = Math.min(limit, Math.floor((MAX_POINTS - others.points) / pts));
    const next = Math.min(requested, limit);
    if (next < requested) flash(`CAP REACHED — MAX ${MAX_ITEMS} ITEMS / ${MAX_POINTS} PTS`, 'bad');
    setSectionField(id, 'count', next);
  };

  const updatePoints = (id, raw) => {
    const requested = clamp(toInt(raw, 1) || 1, 1, MAX_POINTS_EACH);
    const row = sectionsById[id];
    const count = row && row.enabled ? (effectiveCounts[id] || 0) : 0;
    let next = requested;
    if (count > 0) {
      const others = othersTotals(id);
      next = Math.max(1, Math.min(requested, Math.floor((MAX_POINTS - others.points) / count)));
      if (next < requested) flash(`POINT CAP — TOTAL MAX ${MAX_POINTS} PTS`, 'bad');
    }
    setSectionField(id, 'pts', next);
  };

  const fillAllSections = () => {
    if (!enabledRows.length) {
      flash('TURN ON A QUESTION TYPE FIRST', 'bad');
      return;
    }
    setSections((current) => current.map((row) => (isRowVisible(row) && row.enabled ? { ...row, count: (SECTION_META[sectionIdOnly(row.id)]?.cap || 20) } : row)));
    flash('FILLED TO CAPS ✓');
  };

  const evenSplit = () => {
    if (!enabledRows.length) {
      flash('TURN ON A QUESTION TYPE FIRST', 'bad');
      return;
    }
    const target = totalItems > 0 ? totalItems : enabledRows.length * 5;
    const base = Math.floor(target / enabledRows.length);
    const remainder = target % enabledRows.length;
    const visibleIds = availableSections.filter((row) => row.enabled).map((row) => row.id);
    setSections((current) => current.map((row) => {
      if (!row.enabled || !visibleIds.includes(row.id)) return row;
      const index = visibleIds.indexOf(row.id);
      const n = Math.max(1, base + (index < remainder ? 1 : 0));
      return { ...row, count: n };
    }));
    flash(`EVEN SPLIT ✓ · ${enabledRows.length} SECTION${enabledRows.length === 1 ? '' : 'S'}`);
  };

  const isCustomOrder = availableSections.map((row) => row.id).join(',') !== visibleBaseIds.join(',')
    || availableSections.length !== visibleBaseIds.length;
  const resetOrder = () => {
    setSections((current) => {
      const byId = Object.fromEntries(current.map((row) => [row.id, row]));
      return SECTION_IDS.map((id) => (byId[id] ? { ...byId[id] } : { id, enabled: DEFAULT_TYPES[id], count: DEFAULT_COUNTS[id], pts: DEFAULT_POINTS[id] }));
    });
    setCustomInstructions(null);
  };

  const reorderSections = (targetId) => {
    const movedId = dragIndex;
    if (!movedId || movedId === targetId) {
      setDragIndex(null);
      return;
    }
    setSections((current) => {
      const visible = current.filter(isRowVisible);
      const hidden = current.filter((row) => !isRowVisible(row));
      const from = visible.findIndex((row) => row.id === movedId);
      const to = visible.findIndex((row) => row.id === targetId);
      if (from < 0 || to < 0) return current;
      const nextVisible = [...visible];
      const [moved] = nextVisible.splice(from, 1);
      nextVisible.splice(to, 0, moved);
      return [...nextVisible, ...hidden];
    });
    setDragIndex(null);
  };

  const moveSection = (rowId, delta) => {
    setSections((current) => {
      const visible = current.filter(isRowVisible);
      const hidden = current.filter((row) => !isRowVisible(row));
      const index = visible.findIndex((row) => row.id === rowId);
      const target = index + delta;
      if (index < 0 || target < 0 || target >= visible.length) return current;
      const nextVisible = [...visible];
      [nextVisible[index], nextVisible[target]] = [nextVisible[target], nextVisible[index]];
      return [...nextVisible, ...hidden];
    });
  };

  const duplicateSection = (rowId) => {
    const row = sectionsById[rowId];
    if (!row) return;
    const type = row.type || sectionIdOnly(row.id);
    const usedNumbers = sections
      .filter((entry) => (entry.type || sectionIdOnly(entry.id)) === type)
      .map((entry) => {
        const match = String(entry.id).match(/#(\d+)$/);
        return match ? Number(match[1]) : 1;
      });
    const nextNumber = Math.max(0, ...usedNumbers) + 1;
    const newId = nextNumber <= 1 ? `${type}#2` : `${type}#${nextNumber}`;
    const wouldExceedItems = totalItems + (row.enabled ? row.count : 0) > MAX_ITEMS;
    const wouldExceedPoints = totalPoints + (row.enabled ? row.count * row.pts : 0) > MAX_POINTS;
    const clone = {
      id: newId,
      type,
      enabled: row.enabled && !wouldExceedItems && !wouldExceedPoints,
      count: row.count,
      pts: row.pts
    };
    const cloneValue = (value) => (Array.isArray(value) ? [...value] : (value && typeof value === 'object' ? { ...value } : value));
    const rowMaps = [
      [setMcqStyleById], [setMcqChoicesById], [setMcqSubMixById], [setMcqAutoMixById],
      [setTfCorrectIfFalseById], [setShortAnswerLinesById], [setSaModeById], [setSaPartsById],
      [setMatchingChipsById], [setMatchingCountsById], [setMatchingDistractorsById],
      [setFibSourceById], [setFibWordBankById], [setFibBlankStyleById],
      [setCalcSubMixById], [setCalcAutoMixById], [setCalcShowWorkById], [setCalcRequireUnitsById],
      [setDiagramModeById], [setDiagramWordBankById], [setDiagramFigureById], [setDiagramPartsById],
      [setExclusiveVariantById], [setExclusiveCountById], [setExclusiveHelperToggleById], [setExclusiveHelper2ById],
      [setFrqPartsById], [setFrqScenarioById], [setFrqLinesById],
      [setLabFocusById], [setLabLengthById]
    ];
    rowMaps.forEach(([setter]) => {
      setter((prev) => (prev[row.id] === undefined ? prev : { ...prev, [newId]: cloneValue(prev[row.id]) }));
    });
    if (type === 'diagram_id') {
      const sourceConfig = rowConfigById[row.id] || {};
      setDiagramFigureById((prev) => ({ ...prev, [newId]: sourceConfig.diagramFigure || 'auto' }));
      setDiagramModeById((prev) => ({ ...prev, [newId]: sourceConfig.diagramMode || 'label' }));
      setDiagramPartsById((prev) => ({ ...prev, [newId]: sourceConfig.diagramParts ?? 4 }));
      setDiagramWordBankById((prev) => ({ ...prev, [newId]: sourceConfig.diagramWordBank !== false }));
    }
    setSections((current) => {
      const next = [...current];
      const index = next.findIndex((entry) => entry.id === row.id);
      if (index < 0) return current;
      next.splice(index + 1, 0, clone);
      return next;
    });
  };

  const removeSection = (rowId) => {
    const row = sectionsById[rowId];
    if (!row || !String(row.id).includes('#')) return;
    setSections((current) => current.filter((entry) => entry.id !== rowId));
  };

  // Build the row configs (keyed by row.id) that the agent consumes. Each enabled
  // row carries its type, count, variant, partCount, helperToggle and figure pick.
  const buildGenerateRows = useMemo(() => {
    const rows = [];
    availableSections.forEach((row) => {
      if (!row.enabled) return;
      const type = sectionIdOnly(row.id);
      const config = rowConfigById[row.id] || {};
      let partCount = 1;
      if (type === 'diagram_id') partCount = config.diagramParts ?? 4;
      else if (type === 'frq') partCount = getRowFrqParts(row.id);
      else if (config.bioCount != null) partCount = config.bioCount;
      const diagramMeta = config.diagramFigureMeta || null;
      rows.push({
        id: row.id,
        enabled: true,
        type,
        count: effectiveCounts[row.id] || row.count,
        variant: config.bioVariant || '',
        partCount,
        helperToggle: config.bioHelper !== undefined ? config.bioHelper : true,
        diagramFigure: config.diagramFigure || 'auto',
        ...(type === 'diagram_id' ? {
          figureId: config.diagramFigure || 'auto',
          figureTitle: diagramMeta?.title || '',
          figureCaption: diagramMeta?.caption || '',
          unitId: diagramMeta?.unitId || '',
          chapterId: diagramMeta?.chapterId || '',
          sectionId: diagramMeta?.sectionId || '',
          mode: config.diagramMode || 'label',
          partsCount: config.diagramParts ?? 4,
          wordBank: config.diagramWordBank !== false,
          figureOptions: availableFigures.map((fig) => ({
            id: fig.id, title: fig.title, caption: fig.caption,
            unitId: fig.unitId, chapterId: fig.chapterId, sectionId: fig.sectionId
          }))
        } : {})
      });
    });
    return rows;
  }, [availableSections, availableFigures, effectiveCounts, rowConfigById]);

  async function runGenerate(manual = false) {
    setGenerating(true);
    setGenProgress(0);
    setGenTask(null);
    setAgentStatus('GENERATING QUESTIONS WITH qwen3.5:4b...');
    const abort = new AbortController();
    abortRef.current = abort;
    setChoiceSeed((s) => s + 1);
    try {
      // Only the checked section slice — subject/track/sectionId discipline keeps
      // qwen3.5:4b compact and fast.
      const checkedSectionRefs = selectedSections.filter((ref) => checkedSections.has(ref.section.id));
      const rows = buildGenerateRows;
      const result = await generateScienceAssessment({
        subject: course?.subject || subject,
        track,
        bookTitle: displayTitle,
        checkedSections: checkedSectionRefs,
        rows,
        tierMix,
        mcqChoices,
        onStatus: setAgentStatus,
        onProgress: setGenProgress,
        onTaskProgress: (task) => { if (!abort.signal.aborted) setGenTask(task); },
        signal: abort.signal
      });
      setAgentItems(result.itemsBySection || {});
      if (result.error) {
        setAgentStatus(`AGENT ERROR: ${result.error}`);
        setSourceStatus(`SOURCE: ERROR — ${result.reason || ''}`);
      } else {
        const total = Object.values(result.itemsBySection || {}).flat().length;
        setSourceStatus(result.source === 'llm' ? 'SOURCE: LLM (qwen3.5:4b)' : `SOURCE: OFFLINE BANKS — ${result.reason || ''}`);
        if (manual) flash(`GENERATE COMPLETE — ${result.source.toUpperCase()} · ${total} ITEMS ✓`);
      }
    } catch (e) {
      setAgentStatus(`AGENT ERROR: ${String(e?.message || e)}`);
      setSourceStatus('SOURCE: ERROR');
    } finally {
      setGenerating(false);
      setGenTask(null);
      abortRef.current = null;
    }
  }
  const generate = () => runGenerate(true);

  const shuffleOrder = () => {
    setOrderSeed((s) => s + 1);
    flash('QUESTION ORDER SHUFFLED ✓');
  };

  const shuffleChoices = () => {
    setChoiceSeed((s) => s + 1);
    flash('ANSWER CHOICES A–E SHUFFLED ✓');
  };

  const toggleForm = () => {
    const next = formMode === null ? 'A' : formMode === 'A' ? 'B' : null;
    setFormMode(next);
    flash(next ? `FORM ${next} ✓` : 'FORM RESET ✓');
  };

  // ---- book text inserts ----
  const selectionText = () => {
    try {
      return String(window.getSelection?.()?.toString() || '').trim();
    } catch {
      return '';
    }
  };

  const insertQuote = (explicit = null) => {
    const unused = pools.quotes.find((quote) => !insertedQuotes.includes(quote.text));
    const text = explicit || selectionText() || unused?.text || `Sample quote from ${scopeLabel}`;
    if (insertedQuotes.includes(text)) {
      flash('QUOTE ALREADY INSERTED', 'bad');
      return;
    }
    setInsertedQuotes((prev) => [...prev, text]);
    setSectionField('passage_quote_id', 'enabled', true);
    if (!(sectionsById.passage_quote_id?.count > 0)) setSectionField('passage_quote_id', 'count', 1);
    flash('QUOTE INSERTED → PASSAGE / QUOTE ID ✓');
  };

  const insertPassage = () => {
    const ref = selectedSections.find((r) => r.unit?.summary && !insertedPassages.includes(r.unit.summary));
    const text = selectionText() || ref?.unit?.summary || `Sample passage from ${scopeLabel}`;
    if (insertedPassages.includes(text)) {
      flash('PASSAGE ALREADY INSERTED', 'bad');
      return;
    }
    setInsertedPassages((prev) => [...prev, text]);
    setSectionField('passage_quote_id', 'enabled', true);
    if (!(sectionsById.passage_quote_id?.count > 0)) setSectionField('passage_quote_id', 'count', 1);
    flash('PASSAGE INSERTED → PASSAGE / QUOTE ID ✓');
  };

  // ---- inline edits ----
  const editItem = (sectionId, index, field, value) => {
    const key = itemEditKey(sectionId, index);
    setItemEdits((current) => {
      const base = printedSections.find((s) => s.id === sectionId)?.items[index];
      const prev = current[key] || emptyItemEdit(sectionId, base || {});
      let next;
      if (field === 'options') {
        next = { ...prev, options: Array.isArray(value) ? value : prev.options };
      } else {
        const text = String(value ?? '').trim();
        if (!text) return current;
        next = { ...prev, [field]: text };
      }
      return { ...current, [key]: next };
    });
    setSavedItem(null);
  };

  const setChoiceCorrect = (sectionId, index, optionIndex) => {
    const key = itemEditKey(sectionId, index);
    setItemEdits((current) => {
      const base = printedSections.find((s) => s.id === sectionId)?.items[index];
      const prev = current[key] || emptyItemEdit(sectionId, base || {});
      const options = (prev.options || []).map((o, i) => ({ ...o, correct: i === optionIndex }));
      return { ...current, [key]: { ...prev, options, answer: String.fromCharCode(65 + optionIndex) } };
    });
    setSavedItem(null);
  };

  const rerollItem = async (sectionId, index) => {
    const key = itemEditKey(sectionId, index);
    setItemEdits((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setChoiceSeed((s) => s + 1);
    setSavedItem(null);
    try {
      const row = sectionsById[sectionId];
      const type = sectionIdOnly(sectionId);
      const config = rowConfigById[sectionId] || {};
      const scopeFigures = type === 'diagram_id' ? availableFigures : [];
      const rotatingMeta = type === 'diagram_id' && scopeFigures.length
        ? scopeFigures[index % scopeFigures.length]
        : null;
      const diagramMeta = config.diagramFigureMeta || rotatingMeta || null;
      const diagramFigureId = config.diagramFigure && config.diagramFigure !== 'auto'
        ? config.diagramFigure
        : (diagramMeta?.id || 'auto');
      const refSectionId = type === 'diagram_id'
        ? (diagramMeta?.sectionId || null)
        : sectionId;
      const ref = (refSectionId && selectedSections.find((r) => r.section.id === refSectionId))
        || (type === 'diagram_id' && diagramFigureId !== 'auto'
          ? selectedSections.find((r) => (r.section.figureIds || []).includes(diagramFigureId))
          : null)
        || selectedSections[0]
        || safeSections[0];
      const section = ref ? ref.section : {};
      const text = [section.text, ...(section.overview || []), ...(section.keyFacts || [])].filter(Boolean).join(' ');
      const figureIds = type === 'diagram_id'
        ? scopeFigures.map((fig) => fig.id)
        : (Array.isArray(section.figureIds) ? section.figureIds : []);
      const orderedFigureIds = type === 'diagram_id' && figureIds.includes(diagramFigureId)
        ? [diagramFigureId, ...figureIds.filter((id) => id !== diagramFigureId)]
        : figureIds;
      let partCount = 1;
      if (type === 'diagram_id') partCount = config.diagramParts ?? 4;
      else if (config.bioCount != null) partCount = config.bioCount;
      const item = await regenerateSingleScienceQuestion({
        rowId: sectionId,
        type,
        unitLabel: section.title || section.id,
        text,
        tier: 'standard',
        mcqChoices: getRowMcqChoices(sectionId),
        variant: config.bioVariant || '',
        partCount,
        helperToggle: config.bioHelper !== undefined ? config.bioHelper : true,
        figureIds: orderedFigureIds,
        ...(type === 'diagram_id' ? {
          figureId: diagramFigureId,
          figureTitle: diagramMeta?.title || '',
          figureCaption: diagramMeta?.caption || '',
          unitId: diagramMeta?.unitId || '',
          chapterId: diagramMeta?.chapterId || '',
          sectionId: diagramMeta?.sectionId || '',
          mode: config.diagramMode || 'label',
          partsCount: config.diagramParts ?? 4,
          wordBank: config.diagramWordBank !== false
        } : {})
      });
      if (item) {
        setAgentItems((prev) => {
          const src = Array.isArray(prev[sectionId]) ? [...prev[sectionId]] : [];
          if (index < src.length) src[index] = item;
          else src.push(item);
          return { ...prev, [sectionId]: src };
        });
      }
      flash('QUESTION RE-ROLLED ✓');
    } catch (e) {
      flash('RE-ROLL FAILED', 'bad');
    }
  };

  const deleteItem = (sectionId) => {
    const row = sectionsById[sectionId];
    if (!row || !row.enabled || row.count <= 1) return;
    setSectionField(sectionId, 'count', row.count - 1);
    setSavedItem(null);
  };

  const addItem = (sectionId) => {
    const row = sectionsById[sectionId];
    if (!row || !row.enabled) return;
    const meta = SECTION_META[sectionIdOnly(sectionId)];
    const cap = meta ? meta.cap : 20;
    if (row.count >= cap) return;
    setSectionField(sectionId, 'count', row.count + 1);
    setSavedItem(null);
  };

  const commitTitle = (value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setCustomTitle(text);
    setSavedItem(null);
  };

  const commitInstructions = (value) => {
    const text = String(value ?? '').trim();
    if (!text) return;
    setCustomInstructions(text);
    setSavedItem(null);
  };

  // ---- library / assign ----
  const saveToLibrary = ({ silent = false } = {}) => {
    if (savedItem) {
      if (!silent) flash('ALREADY SAVED — OPEN THE LIBRARY');
      return savedItem;
    }
    const doc = {
      kindLabel: 'BOOK ASSIGNMENT',
      toolKey: 'book_assessment',
      title: docTitle,
      totalItems,
      source: 'offline',
      bookAssessment: {
        bookId: course ? `${course.subject}:${course.courseId}` : 'science',
        bookTitle: displayTitle,
        selectedSectionId,
        period,
        assignmentType,
        cwHwMode,
        scope,
        rigor,
        track,
        tierMix,
        sections: sections.map((row) => ({ id: row.id, enabled: row.enabled, count: row.count, pts: row.pts })),
        counts: Object.fromEntries(SECTION_IDS.map((id) => [id, sectionsById[id]?.count || 0])),
        pointsEach: Object.fromEntries(SECTION_IDS.map((id) => [id, sectionsById[id]?.pts || 1])),
        totalPoints,
        mcqChoices,
        mcqStyle,
        shortAnswerLines,
        wordBank,
        openBook,
        scrapPaper,
        extraBlankPages,
        teacherKey,
        doubleSided,
        stackSections,
        formMode,
        shuffleSeed,
        orderSeed,
        choiceSeed,
        rosterSize,
        formats: [],
        sectionCounts: {},
        sectionPoints: {},
        checkedSections: Array.from(checkedSections),
        checkedFormulaIds: Array.from(checkedFormulaIds),
        insertedQuotes,
        insertedPassages,
        itemEdits,
        diagramFigureById,
        diagramPartsById,
        diagramModeById,
        diagramWordBankById,
        exclusiveVariantById,
        exclusiveCountById,
        exclusiveHelperToggleById,
        exclusiveHelper2ById,
        customTitle,
        customInstructions,
        title: docTitle,
        instructions: docInstructions,
        pages: pages.length
      }
    };
    const item = {
      id: `mat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
      versionKey: `studio:science_assessment:${course?.subject || 'science'}:${period ?? 'any'}`,
      toolKey: 'book_assessment',
      kindLabel: 'BOOK ASSIGNMENT',
      title: docTitle,
      points: totalPoints,
      source: 'offline',
      cost: 0,
      doc
    };
    onSaveToLibrary?.(item);
    setSavedItem(item);
    if (!silent && unassigned) {
      flash('SAVED — BUT NO CHAPTERS / ACTS SELECTED (NOT TIED TO THE TEXT)', 'bad');
      onToast?.(`SAVED TO LIBRARY — ${docTitle.toUpperCase().slice(0, 28)}`);
    } else if (!silent) {
      flash(`SAVED TO LIBRARY ✓ · ${totalItems} ITEMS · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`);
      onToast?.(`SAVED TO LIBRARY — ${docTitle.toUpperCase().slice(0, 28)}`);
    }
    return item;
  };

  const assignToPeriod = () => {
    if (totalItems <= 0) {
      flash('ADD AT LEAST ONE QUESTION BEFORE ASSIGNING', 'bad');
      return;
    }
    saveToLibrary({ silent: true });
    const label = period ?? '—';
    if (unassigned) flash(`ASSIGNED TO PERIOD ${label} — NO CHAPTERS / ACTS SELECTED`, 'bad');
    else flash(`ASSIGNED TO PERIOD ${label} ✓`);
    onToast?.(`ASSIGNED TO PERIOD ${label}`);
  };

  const resetAll = () => {
    setAssignmentType('reading_sheet');
    setCwHwMode('cw');
    setScope('current');
    setCheckedSections(initialCheckedSections());
    setRigor('balanced');
    setTrack('standard');
    setTierMix({ standard: 100, honors: 0, advanced: 0 });
    setAgentItems({});
    setAgentStatus(null);
    const { list } = buildSectionList();
    setSections(list);
    setMcqChoices(4);
    setMcqStyle('circle');
    setShortAnswerLines('standard');
    setWordBank(false);
    setOpenBook(true);
    setScrapPaper(false);
    setExtraBlankPages(0);
    setTeacherKey(false);
    setDoubleSided(false);
    setStackSections(true);
    setFormMode(null);
    setShuffleSeed(0);
    setOrderSeed(0);
    setChoiceSeed(0);
    setRosterSize(22);
    setInsertedQuotes([]);
    setInsertedPassages([]);
    setItemEdits({});
    setDiagramFigureById({});
    setDiagramPartsById({});
    setDiagramModeById({});
    setDiagramWordBankById({});
    setExclusiveVariantById({});
    setExclusiveCountById({});
    setExclusiveHelperToggleById({});
    setExclusiveHelper2ById({});
    setCustomTitle(null);
    setCustomInstructions(null);
    setPageIndex(0);
    setSavedItem(null);
    flash('RESET — CLEAN ASSIGNMENT');
  };

  const renderPaper = () => (
    <BookPaperView
      pages={pages}
      pageIndex={safeIndex}
      onPageChange={setPageIndex}
      docTitle={docTitle}
      docInstructions={docInstructions}
      courseLabel={periodLabel}
      trackLabel={TRACK_LABELS[track] || 'STANDARD'}
      subject={course?.subject || subject}
      rigor={rigor}
      kindLabel={kindLabel}
      totalItems={totalItems}
      schoolType={schoolType}
      teacherKey={teacherKey}
      formMode={formMode}
      openBook={openBook}
      showScore={showScore}
      totalPoints={totalPoints}
      mcqStyle={mcqStyle}
      saLines={saLines}
      sectionsById={sectionsByIdForPrint}
      rowConfigById={rowConfigById}
      itemEdits={itemEdits}
      onEditItem={editItem}
      onSetChoiceCorrect={setChoiceCorrect}
      onRerollItem={rerollItem}
      onDeleteItem={deleteItem}
      onAddItem={addItem}
      onTitleCommit={commitTitle}
      onInstructionsCommit={commitInstructions}
    />
  );

  const stepper = (value, min, max, onChange, ariaLabel) => (
    <div style={styles.sectionStepper} draggable={false} onDragStart={(event) => event.stopPropagation()}>
      <button
        type="button"
        style={{ ...styles.stepperBtn, ...(value <= min ? styles.stepperBtnDisabled : {}) }}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <input
        type="number"
        min={min}
        max={max}
        aria-label={ariaLabel}
        style={styles.stepperInput}
        value={value}
        onFocus={(event) => event.target.select()}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        style={{ ...styles.stepperBtn, ...(value >= max ? styles.stepperBtnDisabled : {}) }}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );

  const selectControl = (value, options, onChange, ariaLabel) => (
    <select
      aria-label={ariaLabel}
      value={value}
      style={local.bioSelect}
      draggable={false}
      onDragStart={(event) => event.stopPropagation()}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  );

  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onClose}>&larr; BACK TO TEXTBOOK</button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>{`${displayTitle.toUpperCase()} — ASSESSMENT BUILDER`}</span>
          <span style={styles.brandSub}>{`${kindLabel} · ${scopeLabel.toUpperCase()} · ${totalItems} ITEMS · ${totalPoints} PTS`}</span>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="science-assessment-book">SCIENCE TEXTBOOK</label>
          <select
            id="science-assessment-book"
            style={styles.courseSelect}
            value={course ? textbookCourseKey(course) : ''}
            onChange={(event) => {
              const next = scienceCourses.find((c) => textbookCourseKey(c) === event.target.value);
              if (!next) return;
              setCourse(next);
              const secs = flattenSections(next);
              setCheckedSections(secs.length ? new Set([secs[0].section.id]) : new Set());
              setScope('current');
              const nextTrack = next?.textbook?.track || 'standard';
              setTrack(nextTrack);
              setTierMix(nextTrack === 'honors'
                ? { standard: 0, honors: 100, advanced: 0 }
                : nextTrack === 'advanced'
                  ? { standard: 0, honors: 0, advanced: 100 }
                  : { standard: 100, honors: 0, advanced: 0 });
            }}
          >
            {scienceCourses.map((c) => (
              <option key={textbookCourseKey(c)} value={textbookCourseKey(c)}>
                {c.textbook.title.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="science-assessment-course-link">COURSE LINK</label>
          <select
            id="science-assessment-course-link"
            style={styles.courseSelect}
            value={String(period ?? '')}
            onChange={(event) => setPeriod(event.target.value === '' ? null : Number(event.target.value))}
          >
            {(Array.isArray(schedule) && schedule.length > 0)
              ? schedule.filter((e) => e.teaching && ['physics', 'chemistry', 'biology'].includes(subjectKeyFromCourse(e.label))).map((entry) => (
                  <option key={entry.period} value={String(entry.period)}>
                    {entry.label.replace('—', '-')}{entry.teaching ? '' : ' (FREE)'}
                  </option>
                ))
              : <option value="">SCIENCE</option>}
          </select>
        </div>
        <span style={{ ...styles.rigorBadge, ...badgeStyle }}>{badge}</span>
        <span style={styles.topHint}>{`PERIOD TRACK: ${TRACK_LABELS[activeTrack]}`}</span>
      </header>

      <div style={styles.workspace}>
        {/* ---------------- LEFT: CONTROLS ---------------- */}
        <div className="no-scrollbar" style={styles.leftCol}>
          {/* BUILDER / BOOK TEXT switcher */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>{leftPane === 'text' ? 'SECTION NOTES' : 'ASSIGNMENT BUILDER'}</span>
              <div style={styles.chipRow}>
                <Chip active={leftPane === 'builder'} onClick={() => setLeftPane('builder')}>BUILDER</Chip>
                <Chip active={leftPane === 'text'} onClick={() => setLeftPane('text')}>SECTION NOTES</Chip>
              </div>
            </div>
            <div style={styles.panelSub}>
              {`${displayTitle.toUpperCase()} · ${scopeLabel.toUpperCase()} · ${insertedQuotes.length} QUOTE${insertedQuotes.length === 1 ? '' : 'S'} + ${insertedPassages.length} PASSAGE${insertedPassages.length === 1 ? '' : 'S'} INSERTED`}
            </div>
          </div>

          {leftPane === 'builder' && (<>
          {/* 1 · ASSIGNMENT TYPE */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>1 · ASSIGNMENT TYPE</div>
            <div style={styles.chipRow}>
              <Chip active={assignmentType === 'reading_sheet'} onClick={() => chooseAssignmentType('reading_sheet')}>READING SHEET (CW / HW)</Chip>
              <Chip active={assignmentType === 'quiz'} onClick={() => chooseAssignmentType('quiz')}>QUIZ</Chip>
              <Chip active={assignmentType === 'test'} onClick={() => chooseAssignmentType('test')}>TEST</Chip>
            </div>
            {assignmentType === 'reading_sheet' && (
              <div style={styles.chipRow}>
                <Chip active={cwHwMode === 'cw'} onClick={() => { setCwHwMode('cw'); resetDocCopy(); }}>CLASSWORK (CW)</Chip>
                <Chip active={cwHwMode === 'hw'} onClick={() => { setCwHwMode('hw'); resetDocCopy(); }}>HOMEWORK (HW)</Chip>
              </div>
            )}
            <div style={styles.panelSub}>
              {assignmentType === 'reading_sheet'
                ? 'READING SHEETS ARE PRACTICE — NO SCORE LINE PRINTED.'
                : `${kindLabel} PRINTS A SCORE LINE: ____ / ${totalPoints} PTS.`}
            </div>
          </div>

          {/* 2 · SCOPE */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>2 · SCOPE (UNITS / CHAPTERS / SECTIONS)</span>
              <span style={styles.availableChip}>{`${selectedSections.length} / ${safeSections.length} CHECKED`}</span>
            </div>
            <div style={styles.chipRow}>
              <Chip active={scope === 'current'} onClick={() => chooseScope('current')}>CURRENT</Chip>
              <Chip active={scope === 'all'} onClick={() => chooseScope('all')}>ALL</Chip>
            </div>
            <div className="no-scrollbar" style={local.scopeList}>
              {safeSections.length === 0 && (
                <span style={styles.pullNote}>NO SECTIONS AVAILABLE FOR THIS BOOK.</span>
              )}
              {(course?.textbook?.units || []).map((unit) => {
                const unitOpen = expandedUnits.has(unit.id);
                return (
                  <div key={unit.id} style={{ marginBottom: '4px' }}>
                    <button type="button" style={{ ...local.scopeItem, fontWeight: 'bold', border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }} onClick={() => toggleUnitExpand(unit.id)}>
                      <span style={{ marginRight: '6px' }}>{unitOpen ? '▾' : '▸'}</span>
                      {`UNIT ${unit.unitNumber} · ${unit.title}`}
                    </button>
                    {unitOpen && (unit.chapters || []).map((chapter) => {
                      const chapterOpen = expandedChapters.has(chapter.id);
                      return (
                        <div key={chapter.id} style={{ marginLeft: '14px', marginBottom: '2px' }}>
                          <button type="button" style={{ ...local.scopeItem, border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }} onClick={() => toggleChapterExpand(chapter.id)}>
                            <span style={{ marginRight: '6px' }}>{chapterOpen ? '▾' : '▸'}</span>
                            {`CH. ${chapter.chapterNumber} · ${chapter.title}`}
                          </button>
                          {chapterOpen && (chapter.sections || []).map((section) => (
                            <label key={section.id} style={{ ...local.scopeItem, marginLeft: '14px' }}>
                              <input type="checkbox" checked={checkedSections.has(section.id)} onChange={() => toggleSection(section.id)} />
                              {`${section.sectionNumber} · ${section.title}`}
                              {section.id === selectedSectionId && <span style={local.scopeCurrent}>· CURRENT</span>}
                            </label>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            {unassigned && (
              <div style={local.warnSub}>
                {"⚠ NO SECTIONS SELECTED — QUESTIONS WON'T BE TIED TO THE TEXT."}
              </div>
            )}
            <div style={styles.panelSub}>
              {`POOL: ${poolCounts.vocab} VOCAB · ${poolCounts.formulas} FORMULAS · ${poolCounts.figures} FIGURES · ${poolCounts.problems} PRACTICE PROBLEMS`}
            </div>
          </div>

          {/* 3 · DIFFICULTY MIX */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>3 · DIFFICULTY MIX</span>
              <span style={{ ...styles.rigorBadgeSm, ...badgeStyle }}>{badge}</span>
            </div>
            <div style={styles.subLabel}>TRACK MIX (% — AUTO-BALANCES TO 100%)</div>
            {TIER_KEYS.map((key) => (
              <div key={key} style={styles.sliderRow}>
                <span style={styles.smallLabel}>{`${key.toUpperCase()} %`}</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  style={styles.countInput}
                  value={tierMix[key]}
                  onChange={(event) => setTierMix((prev) => normalizeTierMix({ ...prev, [key]: event.target.value }, key))}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  style={styles.range}
                  value={tierMix[key]}
                  onChange={(event) => setTierMix((prev) => normalizeTierMix({ ...prev, [key]: event.target.value }, key))}
                />
                <span style={styles.smallLabel}>{`${tierMix[key]}%`}</span>
              </div>
            ))}
            <div style={styles.chipRow}>
              {TIER_PRESETS.map((preset) => (
                <Chip
                  key={preset.label}
                  active={tierMix.standard === preset.mix.standard && tierMix.honors === preset.mix.honors && tierMix.advanced === preset.mix.advanced}
                  onClick={() => setTierMix(normalizeTierMix(preset.mix))}
                >
                  {preset.label}
                </Chip>
              ))}
            </div>
            <div style={styles.panelSub}>
              {`QUOTAS @ ${totalItems} ITEMS: ${tierQuotas(totalItems, tierMix).standard} STD · ${tierQuotas(totalItems, tierMix).honors} HON · ${tierQuotas(totalItems, tierMix).advanced} ADV`}
            </div>
            {tierMismatchWarning && (
              <div style={{ ...local.warnSub, color: '#f6d365', borderColor: '#7a5f1d' }}>
                {`⚠ ${tierMismatchWarning}`}
              </div>
            )}
            <div style={styles.subLabel}>CLASS TRACK</div>
            <div style={styles.chipRow}>
              {TRACK_ORDER.map((key) => (
                <Chip key={key} active={track === key} onClick={() => setTrack(key)}>{TRACK_LABELS[key]}</Chip>
              ))}
            </div>
            <div style={styles.panelSub}>
              {`ALL 3 TRACKS UNLOCKED · PERIOD TRACK: ${TRACK_LABELS[activeTrack]} · NEUTRAL TELEMETRY ONLY`}
            </div>
          </div>

          {/* 4 · QUESTIONS (types + formats unified) */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>4 · QUESTIONS</div>
            <div style={styles.panelSub}>
              {`HARD CAPS: MCQ 0–50 · SHORT ANSWER 0–20 · OTHERS 0–20 · FORMATS 0–60 · TOTAL ≤ ${MAX_ITEMS} ITEMS · ≤ ${MAX_POINTS} PTS`}
            </div>

            {/* Section-type pills (always) */}
            <div style={styles.subLabel}>QUESTION TYPES</div>
            <div style={styles.chipRow}>
              {SECTION_IDS.filter(isTypeVisible).map((id) => {
                const row = sectionsById[id];
                const enabled = Boolean(row?.enabled);
                return (
                  <Chip
                    key={id}
                    active={enabled}
                    disabled={!enabled && totalItems >= MAX_ITEMS}
                    onClick={() => toggleType(id)}
                    title={!enabled && totalItems >= MAX_ITEMS ? `CAP REACHED — MAX ${MAX_ITEMS} ITEMS` : undefined}
                  >
                    {SECTION_META[id].title}
                  </Chip>
                );
              })}
            </div>

            {/* Vocab quiz formats are intentionally omitted from the book version. */}

            {/* Unified order rows */}
            <div style={styles.orderBlock}>
              <div style={styles.orderTitle}>{'⇅ SECTION ORDER & QUESTION COUNTS — DRAG TO REARRANGE PARTS'}</div>
              {availableSections.map((row, index) => {
                const id = row.id;
                const sourceId = sectionIdOnly(id);
                const isActive = row.enabled;
                const value = isActive ? row.count : clamp(toInt(row.count, 0), 0, SECTION_META[sourceId]?.cap || 20);
                const pts = row.pts || 1;
                const isFormat = false;
                const label = `${SECTION_META[sourceId].label}`;
                const cap = isFormat ? 60 : (SECTION_META[sourceId]?.cap || 20);
                return (
                  <div
                    key={id}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = 'move';
                      setDragIndex(id);
                    }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => { event.preventDefault(); reorderSections(id); }}
                    onDragEnd={() => setDragIndex(null)}
                    style={{
                      ...styles.orderRow,
                      ...(dragIndex === id ? styles.orderRowActive : {}),
                      ...local.orderRowWrap,
                      ...(!isActive ? local.orderRowInactive : {})
                    }}
                  >
                    <span style={styles.orderHandle}>{'⠿'}</span>
                    <span style={styles.orderIndex}>{`${index + 1}.`}</span>
                    <input
                      type="checkbox"
                      checked={isActive}
                      aria-label={`Include ${label}`}
                      onChange={() => isFormat ? toggleFormat(sourceId) : toggleType(id)}
                    />
                    <span style={styles.orderLabel}>{`${partLabelAt(index)} — ${label}${isFormat ? ' (FORMAT)' : ''}`}</span>
                    {stepper(value, 0, cap, (raw) => updateCount(id, raw), `${label} question count`)}
                    <div style={{ ...styles.sectionStepper, ...local.ptsStepper }}>
                      <span style={local.ptsLabel}>PTS</span>
                      {stepper(pts, 1, MAX_POINTS_EACH, (raw) => updatePoints(id, raw), `${label} points each`)}
                    </div>
                    <div style={{ ...styles.sectionStepper, ...local.arrowGroup }}>
                      <button type="button" style={styles.tinyButton} disabled={index === 0} onClick={() => moveSection(id, -1)}>↑</button>
                      <button type="button" style={styles.tinyButton} disabled={index === availableSections.length - 1} onClick={() => moveSection(id, 1)}>↓</button>
                      <button type="button" style={styles.tinyButton} onClick={() => duplicateSection(id)} title="DUPLICATE THIS PART">⧉</button>
                      {String(row.id).includes('#') && (
                        <button type="button" style={styles.tinyButton} onClick={() => removeSection(id)} title="REMOVE THIS PART">×</button>
                      )}
                    </div>
                    {!isActive && (
                      <span style={local.skippedChip}>SKIPPED ON PAPER</span>
                    )}
                  </div>
                );
              })}
              <div style={styles.allocRow}>
                <span style={{ ...styles.allocChip, ...(totalItems >= MAX_ITEMS || totalPoints >= MAX_POINTS ? styles.allocOver : {}) }}>
                  {`TOTAL: ${totalItems} / ${MAX_ITEMS} ITEMS · ${totalPoints} / ${MAX_POINTS} PTS`}
                </span>
                <button type="button" style={styles.tinyButton} onClick={fillAllSections}>FILL ALL</button>
                <button type="button" style={styles.tinyButton} onClick={evenSplit}>EVEN SPLIT</button>
                {isCustomOrder && (
                  <button type="button" style={styles.tinyButton} onClick={resetOrder}>RESET ORDER</button>
                )}
              </div>
              <div style={styles.allocNote}>
                {`TURN A TYPE ON TO LIGHT IT UP — PARTS RENUMBER PART I, II, III… IN ORDER. 0-COUNT SECTIONS ARE SKIPPED ON THE PAPER. PTS EACH ARE 1–${MAX_POINTS_EACH}; TOTAL CAP: ${MAX_ITEMS} ITEMS / ${MAX_POINTS} PTS.`}
              </div>
            </div>

            <div style={styles.subLabel}>SECTION LAYOUT</div>
            <div style={styles.chipRow}>
              <Chip active={stackSections} onClick={() => setStackSections((on) => !on)}>
                {`NEXT SECTION: ${stackSections ? 'BELOW (SAME PAGE)' : 'NEW PAGE'}`}
              </Chip>
            </div>
            <div style={styles.panelSub}>
              {stackSections
                ? 'SECTIONS PRINT ONE BELOW THE OTHER ON THE SAME PAGE WHEN SPACE ALLOWS.'
                : 'EACH SECTION STARTS ON ITS OWN PAGE.'}
            </div>
            <div style={styles.panelSub}>
              {`PARTS RENUMBER AUTOMATICALLY: ${enabledRows.map((row) => `${partLabelAt(availableSections.findIndex((r) => r.id === row.id))} ${sectionIdOnly(row.id) === 'matching' ? 'MATCHING' : SECTION_META[sectionIdOnly(row.id)]?.title}`).join(' · ') || 'NONE'}`}
            </div>

            {/* PRINT OPTIONS — Vocab chip bar */}
            <div style={styles.subLabel}>PRINT OPTIONS</div>
            <div style={styles.chipRow}>
              {hasBankSections && (
                <Chip active={wordBank} onClick={() => setWordBank((on) => !on)}>
                  {`WORD BANK: ${wordBank ? 'ON' : 'OFF'}`}
                </Chip>
              )}
              <Chip active={openBook} onClick={() => { setOpenBook((on) => !on); setCustomInstructions(null); }}>
                {openBook ? 'OPEN BOOK' : 'CLOSED BOOK'}
              </Chip>
              <Chip active={scrapPaper} onClick={() => setScrapPaper((on) => !on)}>
                {`SCRAP PAPER: ${scrapPaper ? 'ON' : 'OFF'}`}
              </Chip>
              {scrapPaper && (
                <div style={styles.extraBlankRow}>
                  <span style={styles.smallLabel}>EXTRA BLANK PAGES</span>
                  {stepper(extraBlankPages, 0, MAX_EXTRA_BLANK_PAGES, (raw) => setExtraBlankPages(clampExtraBlankPages(raw)), 'Extra blank pages')}
                  <span style={styles.pullNote}>{`0–${MAX_EXTRA_BLANK_PAGES} PAGES`}</span>
                </div>
              )}
              <Chip
                active={teacherKey}
                onClick={() => { setTeacherKey((on) => !on); setSavedItem(null); }}
              >
                {teacherKey ? 'TEACHER KEY: ON — ANSWER KEY' : 'TEACHER KEY: OFF — STUDENT COPY'}
              </Chip>
              <Chip active={doubleSided} onClick={() => setDoubleSided((on) => !on)}>
                {`2-SIDED: ${doubleSided ? 'ON' : 'OFF'}`}
              </Chip>
            </div>
          </div>

          {/* 5 · FORMULA SHEET */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>5 · FORMULA SHEET</div>
            <div style={styles.chipRow}>
              <Chip active={printOptions.formulaSheet} onClick={() => setPrintOptions((prev) => ({ ...prev, formulaSheet: !prev.formulaSheet }))}>
                {`FORMULA SHEET: ${printOptions.formulaSheet ? 'ON' : 'OFF'}`}
              </Chip>
            </div>
            {printOptions.formulaSheet && (
              <>
                <div style={styles.subLabel}>PLACEMENT</div>
                <div style={styles.chipRow}>
                  <Chip active={printOptions.formulaSheetPlacement === 'first_page'} onClick={() => setPrintOptions((prev) => ({ ...prev, formulaSheetPlacement: 'first_page' }))}>
                    FIRST PAGE
                  </Chip>
                  <Chip active={printOptions.formulaSheetPlacement === 'last_page'} onClick={() => setPrintOptions((prev) => ({ ...prev, formulaSheetPlacement: 'last_page' }))}>
                    LAST PAGE
                  </Chip>
                  <Chip active={printOptions.formulaSheetPlacement === 'inline'} onClick={() => setPrintOptions((prev) => ({ ...prev, formulaSheetPlacement: 'inline' }))}>
                    INLINE (WITH QUESTIONS)
                  </Chip>
                </div>
                <div style={styles.chipRow}>
                  <Chip active={printOptions.formulaSheetBoxed} onClick={() => setPrintOptions((prev) => ({ ...prev, formulaSheetBoxed: !prev.formulaSheetBoxed }))}>
                    {`BOX STYLE: ${printOptions.formulaSheetBoxed ? 'ON' : 'OFF'}`}
                  </Chip>
                </div>
                <div style={styles.panelSub}>
                  {`${checkedFormulas.length} FORMULAS SELECTED`}
                </div>
                <div style={styles.chipRow}>
                  <Chip active={false} onClick={() => {
                    const all = new Set();
                    const deduper = createFormulaSheetDeduper();
                    (course?.textbook?.units || []).forEach((unit) => {
                      (unit.chapters || []).forEach((chapter) => {
                        (chapter.sections || []).forEach((section) => {
                          (section.formulas || []).forEach((f) => {
                            const { key, duplicate } = deduper.accept(f);
                            if (key && !duplicate) all.add(key);
                          });
                        });
                      });
                    });
                    setCheckedFormulaIds(all);
                    resetDocCopy();
                  }}>ALL</Chip>
                  <Chip active={false} onClick={() => { setCheckedFormulaIds(new Set()); resetDocCopy(); }}>NONE</Chip>
                </div>
                <div className="no-scrollbar" style={local.scopeList}>
                  {formulaSheetUnits.map((unit) => {
                    const unitOpen = expandedUnits.has(unit.id);
                    return (
                      <div key={unit.id} style={{ marginBottom: '4px' }}>
                        <button type="button" style={{ ...local.scopeItem, fontWeight: 'bold', border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }} onClick={() => toggleUnitExpand(unit.id)}>
                          <span style={{ marginRight: '6px' }}>{unitOpen ? '▾' : '▸'}</span>
                          {`UNIT ${unit.unitNumber} · ${unit.title}`}
                        </button>
                        {unitOpen && (unit.chapters || []).map((chapter) => {
                          const chapterOpen = expandedChapters.has(chapter.id);
                          return (
                            <div key={chapter.id} style={{ marginLeft: '14px', marginBottom: '2px' }}>
                              <button type="button" style={{ ...local.scopeItem, border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }} onClick={() => toggleChapterExpand(chapter.id)}>
                                <span style={{ marginRight: '6px' }}>{chapterOpen ? '▾' : '▸'}</span>
                                {`CH. ${chapter.chapterNumber} · ${chapter.title}`}
                              </button>
                              {chapterOpen && (chapter.sections || []).map((section) => (
                                <div key={section.id} style={{ marginLeft: '14px' }}>
                                  {(section.uniqueFormulaEntries || []).map(({ key, formula: f }) => (
                                    <label key={key} style={{ ...local.scopeItem, marginLeft: '14px' }}>
                                      <input type="checkbox" checked={checkedFormulaIds.has(key)} onChange={() => toggleFormula(key)} />
                                      {f.name}
                                    </label>
                                  ))}
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

              </>
            )}
          </div>

          {/* Dynamic cards: one per enabled row in Card 4 */}
          {enabledRows.map((row, idx) => {
            const type = sectionIdOnly(row.id);
            const cardNum = 6 + idx;
            const collapsed = Boolean(collapsedCards[row.id]);
            const title = SECTION_META[type]?.title || type.toUpperCase();
            const summary = `${row.count} ITEMS · ${row.pts * row.count} PTS`;
            const header = (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span>{`${cardNum} · PART ${romanNumeral(idx + 1)} — ${title}`}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={styles.generateMeta}>{summary}</span>
                  <button type="button" style={styles.tinyButton} onClick={(event) => { event.stopPropagation(); setCollapsedCards((prev) => ({ ...prev, [row.id]: !prev[row.id] })); }}>
                    {collapsed ? '▸' : '▾'}
                  </button>
                </span>
              </div>
            );
            let body = null;
            if (type === 'mcq') {
              const styleVal = getRowMcqStyle(row.id);
              const choicesVal = getRowMcqChoices(row.id);
              const mixVal = getRowMcqSubMix(row.id);
              const autoOn = getRowMcqAutoMix(row.id);
              const displayMix = autoOn ? { concept: 25, vocab: 25, calculation: 25, misconception: 25 } : mixVal;
              body = (
                <>
                  <div style={styles.subLabel}>MCQ STYLE · CHOICES</div>
                  <div style={styles.chipRow}>
                    <Chip active={styleVal === 'circle'} onClick={() => setMcqStyleById((prev) => ({ ...prev, [row.id]: 'circle' }))}>CIRCLE</Chip>
                    <Chip active={styleVal === 'bubble'} onClick={() => setMcqStyleById((prev) => ({ ...prev, [row.id]: 'bubble' }))}>BUBBLE</Chip>
                    {[3, 4, 5].map((n) => (
                      <Chip key={n} active={choicesVal === n} onClick={() => setMcqChoicesById((prev) => ({ ...prev, [row.id]: n }))}>{`${n} CHOICES`}</Chip>
                    ))}
                  </div>
                  <div style={styles.subLabel}>MCQ SUB-TYPES (AUTO-BALANCES TO 100%)</div>
                  {['concept', 'vocab', 'calculation', 'misconception'].map((key) => (
                    <div key={key} style={styles.sliderRow}>
                      <span style={styles.smallLabel}>{key.toUpperCase()} %</span>
                      <input type="number" min="0" max="100" style={styles.countInput} value={displayMix[key]} disabled={autoOn} onChange={(event) => { setMcqAutoMixById((prev) => ({ ...prev, [row.id]: false })); setMcqSubMixById((prev) => ({ ...prev, [row.id]: normalizeSubMix({ ...displayMix, [key]: event.target.value }, key) })); }} />
                      <input type="range" min="0" max="100" step="1" style={styles.range} value={displayMix[key]} disabled={autoOn} onChange={(event) => { setMcqAutoMixById((prev) => ({ ...prev, [row.id]: false })); setMcqSubMixById((prev) => ({ ...prev, [row.id]: normalizeSubMix({ ...displayMix, [key]: event.target.value }, key) })); }} />
                      <span style={styles.smallLabel}>{`${displayMix[key]}%`}</span>
                    </div>
                  ))}
                  <div style={styles.chipRow}>
                    <Chip active={autoOn} onClick={() => {
                      if (autoOn) {
                        setMcqAutoMixById((prev) => ({ ...prev, [row.id]: false }));
                      } else {
                        setMcqAutoMixById((prev) => ({ ...prev, [row.id]: true }));
                        setMcqSubMixById((prev) => ({ ...prev, [row.id]: { concept: 25, vocab: 25, calculation: 25, misconception: 25 } }));
                      }
                    }}>AUTO MIX</Chip>
                  </div>
                </>
              );
            } else if (type === 'true_false') {
              const tfVal = getRowTfCorrectIfFalse(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>TRUE / FALSE MODE</div>
                  <div style={styles.chipRow}>
                    <Chip active>RANDOM MIX</Chip>
                    <Chip active={tfVal} onClick={() => setTfCorrectIfFalseById((prev) => ({ ...prev, [row.id]: !prev[row.id] }))}>
                      {`CORRECT-IF-FALSE: ${tfVal ? 'ON' : 'OFF'}`}
                    </Chip>
                  </div>
                  <div style={styles.panelSub}>Randomly mixes facts, misconceptions, and rules.</div>
                </>
              );
            } else if (type === 'short_answer') {
              const linesVal = getRowShortAnswerLines(row.id);
              const modeVal = getRowSaMode(row.id);
              const partsVal = getRowSaParts(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>SHORT ANSWER LINES</div>
                  <div style={styles.chipRow}>
                    {Object.keys(SHORT_ANSWER_LINES).map((key) => (
                      <Chip key={key} active={linesVal === key} onClick={() => setShortAnswerLinesById((prev) => ({ ...prev, [row.id]: key }))}>
                        {`${key.toUpperCase()} (${SHORT_ANSWER_LINES[key]})`}
                      </Chip>
                    ))}
                  </div>
                  <div style={styles.subLabel}>SHORT ANSWER MODE</div>
                  <div style={styles.chipRow}>
                    <Chip active={modeVal === 'single'} onClick={() => setSaModeById((prev) => ({ ...prev, [row.id]: 'single' }))}>SINGLE</Chip>
                    <Chip active={modeVal === 'multi'} onClick={() => setSaModeById((prev) => ({ ...prev, [row.id]: 'multi' }))}>MULTI-PART</Chip>
                    {modeVal === 'multi' && (
                      <div style={styles.extraBlankRow}>
                        <span style={styles.smallLabel}>PARTS</span>
                        {stepper(partsVal, 2, 5, (raw) => setSaPartsById((prev) => ({ ...prev, [row.id]: clamp(toInt(raw, 2), 2, 5) })), 'Short answer parts')}
                      </div>
                    )}
                  </div>
                </>
              );
            } else if (type === 'matching') {
              const chipsVal = getRowMatchingChips(row.id);
              const countsVal = getRowMatchingCounts(row.id);
              const distVal = getRowMatchingDistractors(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>MATCHING CHIPS</div>
                  <div style={styles.chipRow}>
                    {['vocab', 'formulas', 'units', 'process'].map((key) => (
                      <Chip key={key} active={chipsVal[key]} onClick={() => setMatchingChipsById((prev) => ({ ...prev, [row.id]: { ...chipsVal, [key]: !chipsVal[key] } }))}>
                        {key === 'process' ? 'PROCESS / EXAMPLE' : key.toUpperCase()}
                      </Chip>
                    ))}
                  </div>
                  <div style={styles.chipRow}>
                    {['vocab', 'formulas', 'units', 'process'].map((key) => (
                      chipsVal[key] ? (
                        <div key={key} style={styles.extraBlankRow}>
                          <span style={styles.smallLabel}>{key === 'process' ? 'PROCESS / EXAMPLE' : key.toUpperCase()} COUNT</span>
                          {stepper(countsVal[key], 1, 20, (raw) => setMatchingCountsById((prev) => ({ ...prev, [row.id]: { ...countsVal, [key]: clamp(toInt(raw, 1), 1, 20) } })), `${key} count`)}
                        </div>
                      ) : null
                    ))}
                  </div>
                  <div style={styles.chipRow}>
                    <span style={styles.smallLabel}>EXTRA DISTRACTORS</span>
                    {stepper(distVal, 0, 10, (raw) => setMatchingDistractorsById((prev) => ({ ...prev, [row.id]: clamp(toInt(raw, 0), 0, 10) })), 'Extra distractors')}
                  </div>
                </>
              );
            } else if (type === 'fill_in_blank') {
              const fibSrc = getRowFibSource(row.id);
              const fibAuto = fibSrc.autoMix;
              const displaySrc = fibAuto ? { vocab: true, keyFacts: true, formulaVars: true, autoMix: true } : fibSrc;
              const wbVal = getRowFibWordBank(row.id);
              const bsVal = getRowFibBlankStyle(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>FILL-IN-BLANK SOURCES</div>
                  <div style={styles.chipRow}>
                    {['vocab', 'keyFacts', 'formulaVars'].map((key) => (
                      <Chip key={key} active={displaySrc[key]} disabled={fibAuto} onClick={() => {
                        if (fibAuto) return;
                        setFibSourceById((prev) => ({ ...prev, [row.id]: { ...displaySrc, [key]: !displaySrc[key], autoMix: false } }));
                      }}>
                        {key === 'vocab' ? 'VOCAB TERMS' : key === 'keyFacts' ? 'KEY FACTS' : 'FORMULA VARIABLES'}
                      </Chip>
                    ))}
                    <Chip active={fibAuto} onClick={() => {
                      if (fibAuto) setFibSourceById((prev) => ({ ...prev, [row.id]: { vocab: displaySrc.vocab, keyFacts: displaySrc.keyFacts, formulaVars: displaySrc.formulaVars, autoMix: false } }));
                      else setFibSourceById((prev) => ({ ...prev, [row.id]: { vocab: true, keyFacts: true, formulaVars: true, autoMix: true } }));
                    }}>AUTO MIX</Chip>
                  </div>
                  <div style={styles.chipRow}>
                    <Chip active={wbVal} onClick={() => setFibWordBankById((prev) => ({ ...prev, [row.id]: !prev[row.id] }))}>
                      {`WORD BANK: ${wbVal ? 'ON' : 'OFF'}`}
                    </Chip>
                  </div>
                  <div style={styles.subLabel}>BLANK STYLE</div>
                  <div style={styles.chipRow}>
                    <Chip active={bsVal === 'inline'} onClick={() => setFibBlankStyleById((prev) => ({ ...prev, [row.id]: 'inline' }))}>INLINE LINE (____)</Chip>
                    <Chip active={bsVal === 'numbered'} onClick={() => setFibBlankStyleById((prev) => ({ ...prev, [row.id]: 'numbered' }))}>NUMBERED LIST</Chip>
                  </div>
                </>
              );
            } else if (type === 'calculation') {
              const calcMix = getRowCalcSubMix(row.id);
              const calcAuto = getRowCalcAutoMix(row.id);
              const displayCalc = calcAuto ? { onestep: 34, multistep: 33, wordproblem: 33 } : calcMix;
              const swVal = getRowCalcShowWork(row.id);
              const ruVal = getRowCalcRequireUnits(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>CALCULATION SUB-TYPES (AUTO-BALANCES TO 100%)</div>
                  {['onestep', 'multistep', 'wordproblem'].map((key) => (
                    <div key={key} style={styles.sliderRow}>
                      <span style={styles.smallLabel}>{key === 'onestep' ? '1-STEP' : key === 'multistep' ? 'MULTI-STEP' : 'WORD PROBLEM'} %</span>
                      <input type="number" min="0" max="100" style={styles.countInput} value={displayCalc[key]} disabled={calcAuto} onChange={(event) => { setCalcAutoMixById((prev) => ({ ...prev, [row.id]: false })); setCalcSubMixById((prev) => ({ ...prev, [row.id]: normalizeCalcMix({ ...displayCalc, [key]: event.target.value }, key) })); }} />
                      <input type="range" min="0" max="100" step="1" style={styles.range} value={displayCalc[key]} disabled={calcAuto} onChange={(event) => { setCalcAutoMixById((prev) => ({ ...prev, [row.id]: false })); setCalcSubMixById((prev) => ({ ...prev, [row.id]: normalizeCalcMix({ ...displayCalc, [key]: event.target.value }, key) })); }} />
                      <span style={styles.smallLabel}>{`${displayCalc[key]}%`}</span>
                    </div>
                  ))}
                  <div style={styles.chipRow}>
                    <Chip active={calcAuto} onClick={() => {
                      if (calcAuto) setCalcAutoMixById((prev) => ({ ...prev, [row.id]: false }));
                      else { setCalcAutoMixById((prev) => ({ ...prev, [row.id]: true })); setCalcSubMixById((prev) => ({ ...prev, [row.id]: { onestep: 34, multistep: 33, wordproblem: 33 } })); }
                    }}>AUTO MIX</Chip>
                  </div>
                  <div style={styles.chipRow}>
                    <Chip active={swVal} onClick={() => setCalcShowWorkById((prev) => ({ ...prev, [row.id]: !swVal }))}>
                      {`SHOW WORK BOX: ${swVal ? 'ON' : 'OFF'}`}
                    </Chip>
                    <Chip active={ruVal} onClick={() => setCalcRequireUnitsById((prev) => ({ ...prev, [row.id]: !ruVal }))}>
                      {`REQUIRE UNITS: ${ruVal ? 'ON' : 'OFF'}`}
                    </Chip>
                  </div>
                </>
              );
            } else if (type === 'diagram_id') {
              const dMode = getRowDiagramMode(row.id);
              const wbVal = getRowDiagramWordBank(row.id);
              const figCount = availableFigures.length;
              const figVal = getRowDiagramFigure(row.id);
              const partsVal = getRowDiagramParts(row.id);
              const figureOptions = [
                { value: 'auto', label: 'AUTO (PICK FROM CHECKED SCOPE)' },
                ...availableFigures.map((fig) => ({ value: fig.id, label: fig.label }))
              ];
              body = (
                <>
                  <div style={styles.subLabel}>DIAGRAM</div>
                  {selectControl(figVal, figureOptions, (value) => setDiagramFigureById((prev) => ({ ...prev, [row.id]: value })), 'Diagram figure')}
                  <div style={styles.extraBlankRow}>
                    <span style={styles.smallLabel}>PARTS TO LABEL</span>
                    {stepper(partsVal, 1, 8, (raw) => setDiagramPartsById((prev) => ({ ...prev, [row.id]: clamp(toInt(raw, 4), 1, 8) })), 'Diagram parts to label')}
                    <span style={styles.pullNote}>1–8</span>
                  </div>
                  <div style={styles.subLabel}>MODE</div>
                  {selectControl(dMode, DIAGRAM_MODE_OPTIONS, (value) => setDiagramModeById((prev) => ({ ...prev, [row.id]: value })), 'Diagram mode')}
                  <div style={styles.chipRow}>
                    <Chip active={wbVal} onClick={() => setDiagramWordBankById((prev) => ({ ...prev, [row.id]: !wbVal }))}>
                      {`WORD BANK: ${wbVal ? 'ON' : 'OFF'}`}
                    </Chip>
                  </div>
                  <div style={styles.panelSub}>{`${figCount} FIGURE${figCount === 1 ? '' : 'S'} IN CHECKED SCOPE`}</div>
                </>
              );
            } else if (BIO_EXCLUSIVE_IDS.includes(type) || CHEM_EXCLUSIVE_IDS.includes(type) || PHYS_EXCLUSIVE_IDS.includes(type)) {
              const spec = getExclusiveMetaFor(type);
              const options = getExclusiveOptionsFor(type);
              const variantVal = getRowExclusiveVariant(row.id, type);
              const countVal = getRowExclusiveCount(row.id, type);
              const helperVal = getRowExclusiveHelper(row.id, type);
              const helper2Val = getRowExclusiveHelper2(row.id, type);
              body = (
                <>
                  <div style={styles.subLabel}>{spec.selectLabel}</div>
                  {selectControl(variantVal, options, (value) => setExclusiveVariantById((prev) => ({ ...prev, [row.id]: value })), `${title} option`)}
                  {spec.count && (
                    <div style={styles.extraBlankRow}>
                      <span style={styles.smallLabel}>{spec.countLabel}</span>
                      {stepper(countVal, spec.count.min, spec.count.max, (raw) => setExclusiveCountById((prev) => ({ ...prev, [row.id]: clamp(toInt(raw, spec.count.default), spec.count.min, spec.count.max) })), `${title} ${spec.countLabel}`)}
                      <span style={styles.pullNote}>{`${spec.count.min}–${spec.count.max}`}</span>
                    </div>
                  )}
                  {spec.helper && (
                    <div style={styles.chipRow}>
                      <Chip active={helperVal} onClick={() => setExclusiveHelperToggleById((prev) => ({ ...prev, [row.id]: !getRowExclusiveHelper(row.id, type) }))}>
                        {`${spec.helper}: ${helperVal ? 'ON' : 'OFF'}`}
                      </Chip>
                      {spec.helper2 && (
                        <Chip active={helper2Val} onClick={() => setExclusiveHelper2ById((prev) => ({ ...prev, [row.id]: !getRowExclusiveHelper2(row.id, type) }))}>
                          {`${spec.helper2}: ${helper2Val ? 'ON' : 'OFF'}`}
                        </Chip>
                      )}
                    </div>
                  )}
                </>
              );
            } else if (type === 'frq') {
              const partsVal = getRowFrqParts(row.id);
              const scenVal = getRowFrqScenario(row.id);
              const linesVal = getRowFrqLines(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>PARTS PER QUESTION</div>
                  <div style={styles.extraBlankRow}>
                    <span style={styles.smallLabel}>PARTS</span>
                    {stepper(partsVal, 1, 5, (raw) => setFrqPartsById((prev) => ({ ...prev, [row.id]: clamp(toInt(raw, 1), 1, 5) })), 'FRQ parts')}
                  </div>
                  <div style={styles.chipRow}>
                    <Chip active={scenVal} onClick={() => setFrqScenarioById((prev) => ({ ...prev, [row.id]: !prev[row.id] }))}>
                      {`INCLUDE DATA TABLE / SCENARIO: ${scenVal ? 'ON' : 'OFF'}`}
                    </Chip>
                  </div>
                  <div style={styles.subLabel}>LINE COUNT</div>
                  <div style={styles.chipRow}>
                    <Chip active={linesVal === 'standard'} onClick={() => setFrqLinesById((prev) => ({ ...prev, [row.id]: 'standard' }))}>STANDARD (3)</Chip>
                    <Chip active={linesVal === 'extended'} onClick={() => setFrqLinesById((prev) => ({ ...prev, [row.id]: 'extended' }))}>EXTENDED (5)</Chip>
                  </div>
                </>
              );
            } else if (type === 'lab_analysis') {
              const focusVal = getRowLabFocus(row.id);
              const lenVal = getRowLabLength(row.id);
              body = (
                <>
                  <div style={styles.subLabel}>LAB FOCUS</div>
                  <div style={styles.chipRow}>
                    {['variables', 'procedure', 'error', 'data'].map((key) => (
                      <Chip key={key} active={focusVal[key]} onClick={() => setLabFocusById((prev) => ({ ...prev, [row.id]: { ...focusVal, [key]: !focusVal[key] } }))}>
                        {key === 'variables' ? 'VARIABLES (IV / DV / CONTROL)' : key === 'procedure' ? 'PROCEDURE & SAFETY' : key === 'error' ? 'ERROR ANALYSIS' : 'DATA / CONCLUSION'}
                      </Chip>
                    ))}
                  </div>
                  <div style={styles.subLabel}>SCENARIO LENGTH</div>
                  <div style={styles.chipRow}>
                    <Chip active={lenVal === 'brief'} onClick={() => setLabLengthById((prev) => ({ ...prev, [row.id]: 'brief' }))}>BRIEF</Chip>
                    <Chip active={lenVal === 'full'} onClick={() => setLabLengthById((prev) => ({ ...prev, [row.id]: 'full' }))}>FULL LAB</Chip>
                  </div>
                </>
              );
            } else {
              body = (
                <div style={styles.panelSub}>
                  {`${row.count} ITEMS · ${row.pts} PTS EACH — Detailed options coming in agent pass.`}
                </div>
              );
            }
            return (
              <div key={row.id} style={styles.panel}>
                <div style={{ ...styles.panelTitle, cursor: 'pointer' }} onClick={() => setCollapsedCards((prev) => ({ ...prev, [row.id]: !prev[row.id] }))}>
                  {header}
                </div>
                {!collapsed && body}
              </div>
            );
          })}

          {/* 6 · GENERATE & SHUFFLE (GENERATE / SHUFFLE / FORM A / B live on the totals line) */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>{`${6 + enabledRows.length} · GENERATE & SHUFFLE`}</div>
            <div style={styles.generateRow}>
              <button type="button" style={{ ...styles.generateBtn, ...(generating ? styles.actionDisabled : {}) }} disabled={generating} onClick={generate}>
                {generating ? 'GENERATING...' : '⚡ GENERATE'}
              </button>
              {agentStatus && (
                <span style={styles.generateMeta}>{agentStatus}</span>
              )}
              {sourceStatus && (
                <span style={{ ...styles.generateMeta, color: sourceStatus.startsWith('SOURCE:') ? '#39FF14' : '#ff5a5a' }}>{sourceStatus}</span>
              )}
              <button type="button" style={styles.tinyButton} onClick={shuffleOrder}>SHUFFLE ORDER</button>
              <button type="button" style={styles.tinyButton} onClick={shuffleChoices}>SHUFFLE CHOICES (A–E)</button>
              <button type="button" style={styles.tinyButton} onClick={toggleForm}>
                {formMode ? `FORM ${formMode}` : 'FORM A / FORM B'}
              </button>
              <span style={styles.generateMeta}>
                {`${kindLabel} · ${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${rigor.toUpperCase()} · ${TRACK_LABELS[track]}${formMode ? ` · FORM ${formMode}` : ''}`}
              </span>
            </div>
            {generating && (
              <div style={{ marginTop: '8px' }}>
                <div style={{ fontSize: '10px', color: '#39FF14', marginBottom: '2px', letterSpacing: '0.08em' }}>
                  {genTask
                    ? `STEP ${genTask.stepIndex} OF ${genTask.totalSteps} · ${genTask.state === 'done' ? 'DONE ✓' : 'GENERATING'} ${genTask.label} (${genTask.currentItem}/${genTask.totalItems})`
                    : (agentStatus || 'GENERATING QUESTIONS WITH qwen3.5:4b...')}
                </div>
                <div style={{ height: '6px', background: '#111', border: '1px solid #39FF14', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${genTask?.taskPct ?? genProgress}%`, height: '100%', background: '#39FF14', transition: 'width 0.2s linear' }} />
                </div>
                <div style={{ fontSize: '10px', color: '#39FF14', marginTop: '2px', letterSpacing: '0.08em' }}>
                  {`${genTask?.taskPct ?? genProgress}% TASK · ${genTask?.currentItem ?? 0}/${genTask?.totalItems ?? 0} ITEMS · OVERALL ${genTask?.overallPct ?? genProgress}%`}
                </div>
              </div>
            )}
            <div style={styles.panelSub}>
              GENERATE RE-ROLLS PROMPTS FROM THE CHECKED UNITS · SHUFFLE ORDER REORDERS QUESTIONS IN EACH PART ·
              SHUFFLE CHOICES REORDERS ANSWERS A–E · FORM B USES ITS OWN SHUFFLE.
            </div>
          </div>

          </>)}

          {/* SECTION NOTES (single panel, shown via the SECTION NOTES switcher) */}
          {leftPane === 'text' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>{`SECTION NOTES — ${displayTitle.toUpperCase()}`}</div>
            {unassigned && (
              <div style={local.warnSub}>
                {"⚠ NO SECTIONS SELECTED — CHECK SECTIONS IN SCOPE (BUILDER)."}
              </div>
            )}
            <div className="no-scrollbar" style={local.bookTextBody}>
                {selectedSections.length === 0 ? (
                  <p style={local.bookTextEmpty}>Check a section in SCOPE (BUILDER) to view its notes.</p>
                ) : selectedSections.map((ref) => {
                  const s = ref.section;
                  const figs = (s.figureIds || [])
                    .map((fid) => getScienceFigure(course?.subject || subject, fid))
                    .filter(Boolean);
                  return (
                    <div key={s.id} style={local.bookUnit}>
                      <div style={local.bookUnitTitle}>
                        {`${ref.unit?.title || ''} · ${s.title}`.toUpperCase()}
                      </div>
                      {Array.isArray(s.keyFacts) && s.keyFacts.length > 0 && (
                        <div style={{ marginTop: '6px' }}>
                          <div style={{ color: '#39FF14', fontSize: '0.6rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '2px' }}>KEY FACTS</div>
                          <ol style={{ margin: '0', paddingLeft: '16px', color: '#cfcfcf', fontSize: '0.62rem', lineHeight: 1.5 }}>
                            {s.keyFacts.map((f, i) => <li key={i}>{f}</li>)}
                          </ol>
                        </div>
                      )}
                      {Array.isArray(s.formulas) && s.formulas.length > 0 && (
                        <div style={{ marginTop: '6px' }}>
                          <div style={{ color: '#39FF14', fontSize: '0.6rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '2px' }}>FORMULAS</div>
                          {s.formulas.map((f) => (
                            <div key={f.id} style={{ marginBottom: '4px' }}>
                              <div style={{ color: '#f6d365', fontSize: '0.6rem', fontWeight: 'bold' }}>{f.name}</div>
                              <MathFormula latex={f.latex || f.equation} displayMode />
                            </div>
                          ))}
                        </div>
                      )}
                      {Array.isArray(s.vocab) && s.vocab.length > 0 && (
                        <div style={{ marginTop: '6px' }}>
                          <div style={{ color: '#39FF14', fontSize: '0.6rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '2px' }}>VOCAB</div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {s.vocab.map((v) => (
                              <span key={v.term} style={{ color: '#00FFFF', fontSize: '0.56rem', border: '1px solid #006666', borderRadius: '999px', padding: '2px 6px' }}>{v.term}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      {figs.length > 0 && (
                        <div style={{ marginTop: '6px' }}>
                          <div style={{ color: '#39FF14', fontSize: '0.6rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '2px' }}>FIGURES</div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {figs.map((fig) => (
                              <div key={fig.id} style={{ width: '140px', maxWidth: '100%' }}>
                                {(() => {
                                  const rendered = fig.render ? fig.render() : null;
                                  if (typeof rendered === 'string') {
                                    return <div className="science-diagram-canvas" style={local.thumbFigure} dangerouslySetInnerHTML={{ __html: rendered }} />;
                                  }
                                  if (rendered) return <div className="science-diagram-canvas" style={local.thumbFigure}>{rendered}</div>;
                                  return <div style={local.diagramMissing}>{`[DIAGRAM NOT FOUND: ${fig.id || 'unknown'}]`}</div>;
                                })()}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
          )}

          <div style={styles.tipBox}>
            CLICK ANY TITLE, DIRECTIONS LINE, OR QUESTION PROMPT IN THE LIVE PREVIEW TO EDIT IT INLINE.
            HOVER AN ITEM FOR ↻ RE-ROLL, ✕ DELETE, AND ANSWER-LINE CONTROLS. MCQ CHOICES ARE CLICKABLE TO SET
            THE CORRECT ANSWER. EDITS UPDATE THE STUDENT SHEET AND TEACHER KEY IMMEDIATELY.
          </div>
        </div>

        {/* ---------------- RIGHT: LIVE PREVIEW + METER ---------------- */}
        <div className="no-scrollbar" style={styles.rightCol}>
          <div style={styles.previewBar}>
            <div style={styles.previewBarTitle}>
              LIVE PREVIEW
              <span style={styles.previewBarMeta}>
                {`${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${totalPoints} PTS · ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}`}
              </span>
            </div>
            <div style={styles.previewBarActions}>
              <button type="button" style={styles.actionPrimary} onClick={() => setPreviewOpen(true)}>FULL PREVIEW</button>
              <button
                type="button"
                style={{ ...styles.actionSave, ...(savedItem ? styles.actionDisabled : {}) }}
                disabled={Boolean(savedItem)}
                onClick={() => saveToLibrary()}
              >
                {savedItem ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
              </button>
              <button type="button" style={styles.actionGhost} onClick={() => setPreviewOpen(true)}>PRINT / EXPORT</button>
              <button type="button" style={styles.actionGhost} onClick={assignToPeriod}>ASSIGN TO PERIOD</button>
              <button type="button" style={styles.actionGhost} onClick={resetAll}>CLEAR / RESET</button>
            </div>
          </div>

          {notice && (
            <div style={{ ...styles.noticeChip, ...(notice.tone === 'bad' ? { color: '#ff5a5a', borderColor: '#7a2020' } : {}) }}>
              {notice.text}
            </div>
          )}


          {generating ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: '#9acb92', fontFamily: 'inherit', letterSpacing: '0.08em' }}>
              <div>{`READING ${(displayTitle || 'BOOK').toUpperCase()} · ${(scopeLabel || 'UNIT').toUpperCase()}...`}</div>
              <div style={{ marginTop: '8px' }}>
                {genTask
                  ? `STEP ${genTask.stepIndex} OF ${genTask.totalSteps} · ${genTask.state === 'done' ? 'DONE ✓' : 'GENERATING'} ${genTask.label} (${genTask.currentItem}/${genTask.totalItems})`
                  : (agentStatus && String(agentStatus).toLowerCase().startsWith('generating') ? String(agentStatus).toUpperCase() : 'GENERATING QUESTIONS WITH qwen3.5:4b...')}
              </div>
              <div style={{ marginTop: '12px', width: '60%', margin: '12px auto 0', height: '10px', background: '#111', border: '1px solid #39FF14', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{ width: `${genTask?.taskPct ?? genProgress}%`, height: '100%', background: '#39FF14', transition: 'width 0.2s linear' }} />
              </div>
              <div style={{ marginTop: '6px', color: '#39FF14', letterSpacing: '0.08em' }}>
                {`${genTask?.taskPct ?? genProgress}% TASK · ${genTask?.currentItem ?? 0}/${genTask?.totalItems ?? 0} ITEMS · OVERALL ${genTask?.overallPct ?? genProgress}%`}
              </div>
            </div>
          ) : renderPaper()}

          {/* COST & WASTE METER */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>PAPER &amp; WASTE METER</div>
            <div style={styles.telemetryGrid}>
              <Stat label="ITEMS" value={totalItems} color="#f5f1dd" />
              <Stat label="PAGES" value={pages.length} color="#fff" />
              <Stat label="COPIES" value={telemetry.copies} color="#00FFFF" />
              <Stat label="WASTE" value={telemetry.waste.level} color={WASTE_COLORS[telemetry.waste.index]} />
            </div>
            <div style={styles.rosterRow}>
              <span style={styles.smallLabel}>CLASS ROSTER SIZE</span>
              <input
                type="number"
                min="1"
                max="60"
                style={styles.countInput}
                value={rosterSize}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setRosterSize(clamp(toInt(event.target.value, 1) || 1, 1, 60))}
              />
              <span style={styles.rosterNote}>
                {`COPIES = ${pages.length} PAGE${pages.length === 1 ? '' : 'S'}${doubleSided ? ` (${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} 2-SIDED)` : ''} × ${telemetry.rosterCopies} STUDENT${telemetry.rosterCopies === 1 ? '' : 'S'}${teacherKey ? ' + 1 TEACHER KEY' : ''}`}
              </span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>QUESTIONS PRINTED</span>
              <span style={styles.costValue}>{totalItems}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>PAPER / COPY COST</span>
              <span style={styles.costValue}>{dollar(telemetry.paperCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>INK / TONER</span>
              <span style={styles.costValue}>{dollar(telemetry.tonerCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>{`TOTAL ON PRINT · ${telemetry.totalSheets} SHEETS`}</span>
              <span style={{ ...styles.costValue, color: telemetry.totalCost > 12 ? '#f6d365' : '#fff' }}>
                {dollar(telemetry.totalCost)}
              </span>
            </div>
            {scrapPaper && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#ff9f43' }}>SCRAP PAPER EXTRA SHEETS</span>
                <span style={styles.costValue}>
                  {`+${telemetry.scrapPages} PAGE${telemetry.scrapPages === 1 ? '' : 'S'} × ${telemetry.copies} COPIES`}
                </span>
              </div>
            )}
            {teacherKey && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#ff9f43' }}>TEACHER KEY COPY</span>
                <span style={styles.costValue}>{'+1 FULL COPY'}</span>
              </div>
            )}
            {doubleSided && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#39FF14' }}>DOUBLE-SIDED PRINTING</span>
                <span style={styles.costValue}>{`${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} / COPY`}</span>
              </div>
            )}
            <div style={styles.costRow}>
              <span style={styles.costLabel}>{`BUDGET ($ ${Number(budget || 0).toFixed(2)} NOW)`}</span>
              <span style={{
                ...styles.costValue,
                color: telemetry.overBudget ? '#ff5a5a' : telemetry.budgetAfter < 20 ? '#f6d365' : '#39FF14'
              }}>
                {telemetry.overBudget ? 'NEGATIVE!' : dollar(telemetry.budgetAfter)}
              </span>
            </div>
            <div style={styles.wasteTrack}>
              <div
                style={{
                  ...styles.wasteFill,
                  width: `${telemetry.waste.pct}%`,
                  backgroundColor: WASTE_COLORS[telemetry.waste.index]
                }}
              />
            </div>
            <div style={styles.wasteTicks}>
              {WASTE_LEVELS.map((level, index) => (
                <span
                  key={level}
                  style={{
                    ...styles.wasteTick,
                    color: index === telemetry.waste.index ? '#fff' : '#4d5d4d',
                    fontWeight: index === telemetry.waste.index ? 'bold' : 'normal'
                  }}
                >
                  {level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {previewOpen && (
        <PreviewModal
          title={`PREVIEW · ${displayTitle.toUpperCase()} — ${kindLabel}`}
          warn={teacherKey ? 'ANSWER KEY COPY — +1 PRINTED SHEET' : null}
          publishLabel={savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
          publishDisabled={Boolean(savedItem)}
          onPublish={() => saveToLibrary()}
          onClose={() => setPreviewOpen(false)}
        >
          {renderPaper()}
        </PreviewModal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Build the printable section list from the flat section list (types + formats)
// ---------------------------------------------------------------------------

function buildPrintedSections({ sections, pools, seed, mcqChoices, bookTitle, rigor, quoteList, instructionOpts, shuffleOrder, orderSeed, formKey, choiceSeed, effectiveCounts, agentItems, rowConfigById, figuresInScope }) {
  const out = [];
  let number = 1;
  let printedIndex = 0;

  const emitSection = (id, title, instructions, pointsEach, items) => {
    items = items.map((item) => ({ ...item, number: number++ }));
    out.push({
      id,
      partLabel: partLabel(printedIndex),
      title,
      instructions,
      pointsEach,
      items,
      continued: false
    });
    printedIndex += 1;
  };

  sections.forEach((row) => {
    const id = row.id;
    const sourceId = sectionIdOnly(id);
    const count = row.enabled ? (effectiveCounts[id] || 0) : 0;
    if (count <= 0) return;

    const matchingCount = sections.filter((r) => sectionIdOnly(r.id) === 'matching').reduce((sum, r) => sum + (effectiveCounts[r.id] || 0), 0);
    const ctx = { pools, seed, mcqChoices, bookTitle, rigor, quoteList, matchingCount, agentItems, choiceSeed, formKey, rowConfigById, figurePool: figuresInScope, figureTitle: figuresInScope };

    let items = buildSectionItems(id, count, ctx);
    {
      if (shuffleOrder) items = shuffleWithSeed(items, `${orderSeed}|${formKey}|${id}`);
      if (sourceId === 'mcq') {
        items = items.map((item) => {
          const options = shuffleWithSeed(item.options || [], `${choiceSeed}|${formKey}|${item.key}`);
          const correctIndex = Math.max(0, options.findIndex((option) => option.correct));
          return { ...item, options, answer: String.fromCharCode(65 + correctIndex) };
        });
      }
      const sectionInstructionOpts = { ...instructionOpts, diagramParts: rowConfigById?.[id]?.diagramParts ?? 4 };
      emitSection(id, SECTION_META[sourceId].title, (SECTION_INSTRUCTIONS[sourceId] || (() => ''))(sectionInstructionOpts), row.pts, items);
    }
  });

  return out;
}

// ---------------------------------------------------------------------------
// Live paper renderer (shared by the inline preview and FULL PREVIEW modal)
// ---------------------------------------------------------------------------

function BookPaperView({
  pages,
  pageIndex,
  onPageChange,
  docTitle,
  docInstructions,
  courseLabel,
  trackLabel,
  subject,
  rigor,
  kindLabel,
  totalItems,
  schoolType,
  teacherKey,
  formMode,
  openBook,
  showScore,
  totalPoints,
  mcqStyle,
  saLines,
  sectionsById,
  rowConfigById,
  itemEdits,
  onEditItem,
  onSetChoiceCorrect,
  onRerollItem,
  onDeleteItem,
  onAddItem,
  onTitleCommit,
  onInstructionsCommit
}) {
  const index = Math.min(Math.max(0, pageIndex), Math.max(0, pages.length - 1));
  const page = pages[index] || pages[0] || { kind: 'empty', blocks: [] };
  const kindChip = [
    kindLabel,
    `${totalItems} ITEMS`,
    `PAGE ${index + 1} OF ${Math.max(1, pages.length)}`,
    teacherKey ? 'ANSWER KEY' : 'STUDENT COPY',
    ...(formMode ? [`FORM ${formMode}`] : [])
  ].join(' · ');

  const promptFor = (item) => (
    <EditableText
      value={(itemEdits[itemEditKey(item.sectionId, item.itemIndex)]?.prompt) ?? item.prompt}
      onCommit={(next) => onEditItem(item.sectionId, item.itemIndex, 'prompt', next)}
      multiline
    />
  );

  const keyBox = (tag, text) => (teacherKey ? (
    <div style={styles.keyAnswer}>
      <span style={styles.keyTag}>{tag}</span>
      <span style={styles.keyAnswerText}>{text}</span>
    </div>
  ) : null);

  const itemToolbar = (sectionId, itemIndex) => (
    <div style={local.itemToolbar}>
      <button
        type="button"
        style={local.toolBtn}
        onClick={() => onRerollItem(sectionId, itemIndex)}
        title="RE-ROLL THIS QUESTION"
      >
        ↻
      </button>
      <button
        type="button"
        style={local.toolBtn}
        onClick={() => onDeleteItem(sectionId, itemIndex)}
        title="DELETE THIS QUESTION"
      >
        ✕
      </button>
    </div>
  );

  const renderItem = (rowId, item, itemIndex) => {
    const sectionId = sectionIdOnly(rowId);
    const edit = itemEdits[itemEditKey(rowId, itemIndex)] || {};
    const isMcq = sectionId === 'mcq';
    const rowConfig = rowConfigById?.[rowId] || {};
    const head = (
      <div style={styles.quizPromptRow}>
        <span style={styles.itemNo}>{`${item.number}.`}</span>
        <span style={styles.quizPrompt}>{promptFor({ ...item, key: `${rowId}:${itemIndex}`, sectionId: rowId, itemIndex })}</span>
        {teacherKey && isMcq && <span style={styles.keyTag}>{`ANS: ${item.answer}`}</span>}
        {itemToolbar(rowId, itemIndex)}
      </div>
    );
    if (sectionId === 'mcq') {
      const options = edit.options || item.options || [];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={styles.mcList}>
            {options.map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              const isCorrect = teacherKey && option.correct;
              const isSelectedCorrect = teacherKey && letter === item.answer;
              return (
                <div
                  key={`${item.key}-${optionIndex}`}
                  style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}
                  onClick={() => onSetChoiceCorrect(sectionId, itemIndex, optionIndex)}
                  title={`SET ${letter} AS CORRECT ANSWER`}
                >
                  {mcqStyle === 'bubble' && (
                    <span style={{ ...local.bubble, ...(isCorrect || isSelectedCorrect ? local.bubbleFilled : {}) }} />
                  )}
                  <span style={styles.mcLetter}>{`${letter}.`}</span>
                  <span style={styles.mcText}>
                    <EditableText
                      value={edit.options ? (edit.options[optionIndex]?.text ?? option.text) : option.text}
                      onCommit={(next) => onEditItem(rowId, itemIndex, 'options', options.map((o, i) => ({
                        ...o,
                        text: i === optionIndex ? next : o.text
                      })))}
                    />
                  </span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </div>
              );
            })}
          </div>
          {teacherKey && item.rationale && keyBox('RATIONALE', item.rationale)}
        </div>
      );
    }
    if (sectionId === 'short_answer') {
      const lines = edit.lines !== undefined ? edit.lines : saLines;
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          {Array.from({ length: lines }, (_, lineIndex) => <div key={lineIndex} style={styles.answerLine} />)}
          {keyBox('SAMPLE ANSWER', ((edit.answer ?? item.answer) || 'Answers will vary — look for a clear claim supported by a detail from the text.') + (Array.isArray(item.keyPoints) && item.keyPoints.length ? `\nKey points: ${item.keyPoints.join('; ')}` : ''))}
          <div style={local.lineControls}>
            <button type="button" style={local.toolBtn} onClick={() => onEditItem(rowId, itemIndex, 'lines', Math.max(1, lines - 1))}>− LINES</button>
            <button type="button" style={local.toolBtn} onClick={() => onEditItem(rowId, itemIndex, 'lines', lines + 1)}>+ LINES</button>
          </div>
        </div>
      );
    }
    if (sectionId === 'true_false') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...styles.mcList, ...local.tfList }}>
            {['TRUE', 'FALSE'].map((choice) => {
              const isCorrect = teacherKey && item.answer === choice;
              return (
                <span
                  key={choice}
                  style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}
                  onClick={() => onEditItem(rowId, itemIndex, 'answer', choice)}
                  title={`SET ANSWER TO ${choice}`}
                >
                  <span style={styles.mcLetter}>{choice}</span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </span>
              );
            })}
          </div>
          {teacherKey && item.justification && keyBox('JUSTIFICATION', item.justification)}
        </div>
      );
    }
    if (sectionId === 'fill_in_blank') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          {keyBox('ANSWER', item.answer)}
        </div>
      );
    }
    if (sectionId === 'passage_quote_id') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={local.quoteBox}>{`“${item.quote}”`}</div>
          <div style={styles.answerLine} />
          <div style={styles.answerLine} />
          {keyBox('ANSWER', item.answer)}
        </div>
      );
    }
    if (sectionId === 'essay_prompt') {
      const lines = edit.lines !== undefined ? edit.lines : ESSAY_LINES;
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          {Array.from({ length: lines }, (_, lineIndex) => <div key={lineIndex} style={styles.answerLine} />)}
          {keyBox('RUBRIC / TEACHER KEY', (edit.answer ?? item.answer) || 'Thesis · Textual evidence · Analysis · Organization · Conventions')}
          <div style={local.lineControls}>
            <button type="button" style={local.toolBtn} onClick={() => onEditItem(rowId, itemIndex, 'lines', Math.max(1, lines - 1))}>− LINES</button>
            <button type="button" style={local.toolBtn} onClick={() => onEditItem(rowId, itemIndex, 'lines', lines + 1)}>+ LINES</button>
          </div>
        </div>
      );
    }
    if (sectionId === 'matching') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.matchTerm}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
              />
            </span>
            <span style={styles.matchDef}>
              <EditableText
                value={edit.definition ?? item.definition}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'definition', next)}
                multiline
              />
            </span>
            <span style={{ ...styles.matchBlank, ...(teacherKey ? styles.keyHighlight : {}) }}>
              {teacherKey ? item.answer : '______'}
            </span>
            {itemToolbar(rowId, itemIndex)}
          </div>
        </div>
      );
    }

    // ---- Question format rendering ----
    if (sectionId === 'multipleChoice') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
                multiline
              />
            </span>
            {teacherKey && <span style={styles.keyTag}>{`ANS: ${item.answer}`}</span>}
            {itemToolbar(rowId, itemIndex)}
          </div>
          <div style={styles.mcList}>
            {(item.options || []).map((option, optionIndex) => {
              const letter = String.fromCharCode(65 + optionIndex);
              const isCorrect = teacherKey && letter === item.answer;
              return (
                <div
                  key={`${item.key}-${optionIndex}`}
                  style={{ ...styles.mcOption, ...(isCorrect ? styles.keyHighlight : {}) }}
                  onClick={() => onEditItem(rowId, itemIndex, 'answer', letter)}
                  title={`SET ${letter} AS CORRECT ANSWER`}
                >
                  <span style={styles.mcLetter}>{`${letter}.`}</span>
                  <span style={styles.mcText}>
                    <EditableText
                      value={option}
                      onCommit={(next) => {
                        const options = [...(item.options || [])];
                        options[optionIndex] = next;
                        onEditItem(rowId, itemIndex, 'options', options);
                      }}
                    />
                  </span>
                  {isCorrect && <span style={styles.keyCheck}>✓</span>}
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    if (sectionId === 'fillBlank') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
                multiline
              />
            </span>
            {teacherKey && (
              <div style={styles.keyAnswer}>
                <span style={styles.keyTag}>ANSWER</span>
                <span style={styles.keyAnswerText}>{item.answer}</span>
              </div>
            )}
            {itemToolbar(rowId, itemIndex)}
          </div>
        </div>
      );
    }
    if (sectionId === 'shortDefinition') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
              />
            </span>
            {itemToolbar(rowId, itemIndex)}
          </div>
          <div style={styles.answerLine} />
          <div style={styles.answerLine} />
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE DEFINITION</span>
              <span style={styles.keyAnswerText}>{item.definition || item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'writeSentences') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
              />
            </span>
            {itemToolbar(rowId, itemIndex)}
          </div>
          {Array.from({ length: item.lines || 3 }, (_, lineIndex) => (
            <div key={lineIndex} style={styles.answerLine} />
          ))}
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE SENTENCE</span>
              <span style={styles.keyAnswerText}>{item.answer || item.sampleSentence}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'synonymAntonym') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.term}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
              />
            </span>
            {itemToolbar(rowId, itemIndex)}
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>SYNONYM:</span>
            <span style={styles.blankLine} />
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>ANTONYM:</span>
            <span style={styles.blankLine} />
          </div>
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE SYNONYM / ANTONYM</span>
              <span style={styles.keyAnswerText}>{item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'contextClues') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
                multiline
              />
            </span>
            {teacherKey && (
              <div style={styles.keyAnswer}>
                <span style={styles.keyTag}>ANSWER</span>
                <span style={styles.keyAnswerText}>{item.answer}</span>
              </div>
            )}
            {itemToolbar(rowId, itemIndex)}
          </div>
        </div>
      );
    }
    if (sectionId === 'wordRoots') {
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          <div style={styles.quizPromptRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.quizPrompt}>
              <EditableText
                value={edit.prompt ?? item.term}
                onCommit={(next) => onEditItem(rowId, itemIndex, 'prompt', next)}
              />
            </span>
            {itemToolbar(rowId, itemIndex)}
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>ROOT / PREFIX / SUFFIX:</span>
            <span style={styles.blankLine} />
          </div>
          <div style={styles.blankRow}>
            <span style={styles.wordField}>MEANING:</span>
            <span style={styles.blankLine} />
          </div>
          {teacherKey && (
            <div style={styles.keyAnswer}>
              <span style={styles.keyTag}>SAMPLE ANSWER</span>
              <span style={styles.keyAnswerText}>{item.answer}</span>
            </div>
          )}
        </div>
      );
    }
    if (sectionId === 'diagram_id') {
      const figure = getScienceFigure(subject, item.figureId);
      const figureTitle = figure?.title || item.figureTitle || item.figureId || 'DIAGRAM';
      const figureCaption = figure?.caption || item.figureCaption || '';
      const renderedFigure = figure && typeof figure.render === 'function' ? figure.render() : null;
      const figureIsMarkup = typeof renderedFigure === 'string' && renderedFigure.trim().length > 0;
      const figureNode = renderedFigure && !figureIsMarkup ? renderedFigure : null;
      const hasFigure = Boolean(figureIsMarkup || figureNode);
      const partNames = Array.isArray(item.parts)
        ? item.parts.map((part) => String(part ?? '').trim()).filter(Boolean)
        : [];
      const fallbackPartsCount = clamp(toInt(item.partsCount ?? rowConfig.diagramParts ?? 4, 4), 1, 8);
      const partsCount = partNames.length || fallbackPartsCount;
      const wordBankNames = Array.isArray(item.wordBank) && item.wordBank.length
        ? item.wordBank.map((part) => String(part ?? '').trim()).filter(Boolean)
        : partNames;
      const showWordBank = (item.wordBankOn !== undefined ? item.wordBankOn !== false : rowConfig.diagramWordBank !== false);
      const mappingLines = partNames.length
        ? partNames.map((name, idx) => `${String.fromCharCode(65 + idx)} = ${name}`)
        : (item.answerKey ? String(item.answerKey).split(';').map((line) => line.trim()).filter(Boolean) : []);
      const mappingText = mappingLines.join('; ');
      const teacherNotes = edit.answer ?? item.answer;
      const keyPoints = Array.isArray(item.keyPoints) ? item.keyPoints.filter(Boolean) : [];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.diagramBox }}>
            <div style={local.printBoxTitle}>{`${String(figureTitle).toUpperCase()}${item.figureId ? ` (${item.figureId})` : ''}`}</div>
            {hasFigure ? (
              <div className="science-diagram-canvas" style={local.diagramCanvas}>
                {figureIsMarkup
                  ? <div dangerouslySetInnerHTML={{ __html: renderedFigure }} />
                  : figureNode}
              </div>
            ) : (
              <div style={local.diagramMissing}>{`[DIAGRAM NOT FOUND: ${item.figureId || 'NO FIGURE ID'}]`}</div>
            )}
            {figureCaption && <div style={local.printNote}>{figureCaption}</div>}
          </div>
          {!teacherKey && showWordBank && wordBankNames.length > 0 && (
            <div style={local.wordBankBox}>
              <div style={local.printBoxTitle}>WORD BANK</div>
              <div>{wordBankNames.join(' · ')}</div>
            </div>
          )}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>{teacherKey ? 'ANSWER KEY — LETTER-TO-PART MAPPING' : 'WRITE YOUR LABELS'}</div>
            {teacherKey ? (
              mappingLines.length ? (
                mappingLines.map((line, idx) => (
                  <div key={idx} style={local.numberedBlank}>{line}</div>
                ))
              ) : (
                <div style={local.numberedBlank}>{teacherNotes || 'ANSWER KEY'}</div>
              )
            ) : (
              Array.from({ length: partsCount }, (_, partIndex) => (
                <div key={partIndex} style={local.numberedBlank}>{`${String.fromCharCode(65 + partIndex)}. ______________________________________`}</div>
              ))
            )}
          </div>
          {teacherKey && teacherNotes && teacherNotes !== mappingText && keyBox('TEACHER NOTES', teacherNotes)}
          {teacherKey && keyPoints.length > 0 && keyBox('KEY POINTS', keyPoints.join(' · '))}
        </div>
      );
    }

    if (sectionId === 'bio_punnett') {
      const variant = item.variant || rowConfig.bioVariant || 'monohybrid';
      const size = clamp(toInt(item.gridSize ?? (variant === 'dihybrid' ? 4 : 2), 2), 2, 4);
      const gametes1 = item.gametes1 || (size === 4 ? ['AB', 'Ab', 'aB', 'ab'] : ['A', 'a']);
      const gametes2 = item.gametes2 || gametes1;
      const showHeaders = rowConfig.bioHelper !== false;
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>{`${variant === 'dihybrid' ? 'DIHYBRID 4×4' : 'PUNNETT 2×2'} — ${String(item.cross || '').toUpperCase()}`}</div>
            <table style={local.punnettTable}>
              {showHeaders && (
                <thead>
                  <tr>
                    <th style={local.punnettCorner} />
                    {gametes2.map((gamete, colIndex) => <th key={`h-${colIndex}`} style={local.punnettHead}>{gamete}</th>)}
                  </tr>
                </thead>
              )}
              <tbody>
                {Array.from({ length: size }, (_, rowIndex) => (
                  <tr key={rowIndex}>
                    {showHeaders && <th style={local.punnettHead}>{gametes1[rowIndex] || ''}</th>}
                    {Array.from({ length: size }, (_, colIndex) => <td key={colIndex} style={local.punnettCell} />)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_pedigree') {
      const generations = clamp(toInt(item.generations ?? rowConfig.bioCount ?? 3, 3), 3, 4);
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>{`PEDIGREE — ${generations} GENERATIONS`}</div>
            {Array.from({ length: generations }, (_, genIndex) => (
              <div key={genIndex} style={local.pedigreeRow}>
                <span style={local.pedigreeGen}>{`GEN ${romanNumeral(genIndex + 1)}`}</span>
                <div style={local.pedigreeSpace} />
              </div>
            ))}
            <div style={local.printLine}>{'MOST LIKELY INHERITANCE PATTERN: ______________________________'}</div>
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_dna_pipeline') {
      const variant = item.variant || rowConfig.bioVariant || 'central_dogma';
      const codons = clamp(toInt(item.codons ?? rowConfig.bioCount ?? 4, 4), 3, 6);
      const dnaParts = String(item.dna || '').split(/\s+/).filter(Boolean);
      const dnaCells = Array.from({ length: codons }, (_, idx) => dnaParts[idx] || '_____');
      const blankCells = Array.from({ length: codons }, () => '______');
      const rows = variant === 'replication'
        ? [{ label: "DNA 3'→5'", cells: dnaCells }, { label: "DNA 5'→3'", cells: blankCells }]
        : variant === 'transcription'
          ? [{ label: "DNA 3'→5'", cells: dnaCells }, { label: "mRNA 5'→3'", cells: blankCells }]
          : [{ label: "DNA 3'→5'", cells: dnaCells }, { label: "mRNA 5'→3'", cells: blankCells }, { label: 'Amino Acid', cells: blankCells }];
      const gridStyle = { ...local.pipelineRow, gridTemplateColumns: `112px repeat(${codons}, 1fr)` };
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={local.printBox}>
            <div style={local.printBoxTitle}>ALIGNED PIPELINE — {codons} CODONS</div>
            {rows.map((row) => (
              <div key={row.label} style={gridStyle}>
                <div style={local.pipelineLabel}>{row.label}</div>
                {row.cells.map((cell, idx) => <div key={idx} style={local.pipelineCell}>{cell}</div>)}
              </div>
            ))}
            {rowConfig.bioHelper !== false && (
              <div style={local.printNote}>{`MINI CODON CHART: ${item.codonChart || MINI_CODON_CHART_NOTE}`}</div>
            )}
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_process_order') {
      const steps = clamp(toInt(item.steps ?? rowConfig.bioCount ?? 5, 5), 4, 8);
      const wordBank = item.wordBank || item.ordered || [];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          {rowConfig.bioHelper !== false && wordBank.length > 0 && (
            <div style={local.wordBankBox}>
              <div style={local.printBoxTitle}>WORD BANK</div>
              <div>{wordBank.join(' · ')}</div>
            </div>
          )}
          <div style={local.printBox}>
            {Array.from({ length: steps }, (_, stepIndex) => (
              <div key={stepIndex} style={local.numberedBlank}>{`${stepIndex + 1}. ____________________________________`}</div>
            ))}
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_cladogram') {
      const taxa = item.taxa && item.taxa.length ? item.taxa : ['Taxon 1', 'Taxon 2', 'Taxon 3', 'Taxon 4'];
      const layout = cladogramLayout(taxa);
      const traits = item.traits || [];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>{`CLADOGRAM — ${taxa.length} TAXA`}</div>
            <svg viewBox={`0 0 ${layout.width} ${layout.height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {layout.edges.map((edge, edgeIndex) => (
                <line key={edgeIndex} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} stroke="#1c1c1c" strokeWidth="1.4" />
              ))}
              {layout.tips.map((tip, tipIndex) => (
                <text key={tipIndex} x={tip.x + 4} y={tip.y + 3} fontSize="8" fill="#1c1c1c">{tip.taxon}</text>
              ))}
            </svg>
            {rowConfig.bioHelper !== false && traits.length > 0 && (
              <table style={local.matrixTable}>
                <thead>
                  <tr>
                    <th style={local.matrixHead}>TRAIT</th>
                    {taxa.map((taxon, idx) => <th key={idx} style={local.matrixHead}>{taxon}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {traits.map((trait, traitIndex) => (
                    <tr key={traitIndex}>
                      <td style={local.matrixCell}>{trait}</td>
                      {taxa.map((_, idx) => <td key={idx} style={local.matrixCell} />)}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_food_web') {
      const nodes = item.nodes && item.nodes.length ? item.nodes : ['Producer', 'Primary consumer', 'Secondary consumer', 'Decomposer'];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>DRAW ENERGY-FLOW ARROWS</div>
            <div style={local.foodWebGrid}>
              {nodes.map((node, nodeIndex) => <span key={nodeIndex} style={local.foodWebNode}>{node}</span>)}
            </div>
            <div style={local.foodWebSpace} />
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_graph_error') {
      const data = item.data || [];
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <svg viewBox="0 0 320 172" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <rect x="2" y="2" width="316" height="168" fill="none" stroke="#1c1c1c" strokeWidth="1.2" />
              {[0, 1, 2, 3, 4, 5].map((lineIndex) => (
                <g key={lineIndex}>
                  <line x1="48" y1={24 + lineIndex * 22} x2="298" y2={24 + lineIndex * 22} stroke="#bdbdbd" strokeWidth="0.7" />
                  <line x1={48 + lineIndex * 46} y1="24" x2={48 + lineIndex * 46} y2="146" stroke="#bdbdbd" strokeWidth="0.7" />
                </g>
              ))}
              <line x1="48" y1="146" x2="48" y2="24" stroke="#1c1c1c" strokeWidth="1.4" />
              <line x1="48" y1="146" x2="298" y2="146" stroke="#1c1c1c" strokeWidth="1.4" />
              <text x="56" y="17" fontSize="8" fill="#1c1c1c">Y-AXIS (MEAN ± SEM)</text>
              <text x="220" y="162" fontSize="8" fill="#1c1c1c">X-AXIS</text>
              {data.map((entry, idx) => (
                <text key={entry.name} x={56 + idx * 38} y="157" fontSize="6.5" fill="#1c1c1c">{entry.name.slice(0, 8)}</text>
              ))}
            </svg>
            <div style={local.printNote}>PLOT EACH GROUP AS A BAR, POINT, OR BOX WITH ±SEM ERROR BARS.</div>
            {rowConfig.bioHelper !== false && (
              <div style={local.printLine}>DO THE ERROR BARS OVERLAP? YES / NO — EXPLAIN: ______________________________</div>
            )}
          </div>
          {keyBox('ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    if (sectionId === 'bio_cer') {
      const lines = clamp(toInt(item.lines ?? rowConfig.bioCount ?? 3, 3), 2, 5);
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          {['CLAIM:', 'EVIDENCE:', 'REASONING:'].map((label) => (
            <div key={label} style={local.cerBox}>
              <div style={local.printBoxTitle}>{label}</div>
              {Array.from({ length: lines }, (_, lineIndex) => <div key={lineIndex} style={local.cerLine} />)}
            </div>
          ))}
          {keyBox('SAMPLE ANSWER', edit.answer ?? item.answer)}
        </div>
      );
    }

    // ---- Generic science work/drawing boxes for Chemistry, Physics, and base types ----
    const boxSpec = SCIENCE_BOX_META[sectionId];
    if (boxSpec) {
      const cerLines = clamp(toInt(item.lines ?? rowConfig.bioCount ?? 3, 3), 2, 5);
      if (boxSpec.kind === 'cer') {
        return (
          <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
            {head}
            {['CLAIM:', 'EVIDENCE:', 'REASONING:'].map((label) => (
              <div key={label} style={local.cerBox}>
                <div style={local.printBoxTitle}>{label}</div>
                {Array.from({ length: cerLines }, (_, lineIndex) => <div key={lineIndex} style={local.cerLine} />)}
              </div>
            ))}
            {keyBox('TEACHER KEY', edit.answer ?? item.answer)}
          </div>
        );
      }
      if (boxSpec.kind === 'ice') {
        return (
          <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
            {head}
            <div style={{ ...local.printBox, ...local.drawingBox }}>
              <div style={local.printBoxTitle}>ICE TABLE</div>
              <table style={local.iceTable}>
                <thead>
                  <tr>
                    {['SPECIES', 'INITIAL (M)', 'CHANGE (M)', 'EQUILIBRIUM (M)'].map((label) => (
                      <th key={label} style={local.iceCellHead}>{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {['Initial', 'Change', 'Equilibrium'].map((rowLabel) => (
                    <tr key={rowLabel}>
                      {Array.from({ length: 4 }, (_, colIndex) => (
                        <td key={colIndex} style={local.iceCell} />
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={local.printNote}>Write the balanced equation and use the given values to complete I, C, and E rows.</div>
            </div>
            {keyBox('TEACHER KEY', edit.answer ?? item.answer)}
          </div>
        );
      }
      if (boxSpec.kind === 'grid') {
        return (
          <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
            {head}
            <div style={{ ...local.printBox, ...local.drawingBox }}>
              <div style={local.printBoxTitle}>{boxSpec.label}</div>
              <div style={local.sketchBox} />
              <div style={local.printNote}>Draw, label, and annotate all required quantities with correct units and directions.</div>
            </div>
            {keyBox('TEACHER KEY', edit.answer ?? item.answer)}
          </div>
        );
      }
      const lineCount = sectionId === 'calculation' ? 5
        : sectionId === 'frq' ? clamp(toInt((item.parts || 1) * 2, 2), 2, 8)
          : 4;
      return (
        <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
          {head}
          <div style={{ ...local.printBox, ...local.drawingBox }}>
            <div style={local.printBoxTitle}>{boxSpec.label}</div>
            {Array.from({ length: lineCount }, (_, lineIndex) => (
              <div key={lineIndex} style={local.writingLine} />
            ))}
          </div>
          {keyBox('TEACHER KEY', edit.answer ?? item.answer)}
        </div>
      );
    }

    // Last-resort renderer: never silently drop a generated science question.
    return (
      <div key={item.key} style={{ ...styles.quizItem, ...local.itemWrap }}>
        {head}
        <div style={{ ...local.printBox, ...local.drawingBox }}>
          <div style={local.printBoxTitle}>{(SECTION_META[sectionId]?.title || sectionId).toUpperCase()}</div>
          <div style={local.sketchBox} />
        </div>
        {keyBox('TEACHER KEY', edit.answer ?? item.answer)}
      </div>
    );
  };

  const renderMatching = (block) => (
    <div style={styles.matchingGrid}>
      <div style={styles.matchCol}>
        <div style={styles.matchColTitle}>TERM</div>
        {block.items.map((item, index) => (
          <div key={item.key} style={styles.matchRow}>
            <span style={styles.itemNo}>{`${item.number}.`}</span>
            <span style={styles.matchTerm}>
              <EditableText
                value={itemEdits[itemEditKey(block.id, index)]?.prompt ?? item.prompt}
                onCommit={(next) => onEditItem(block.id, index, 'prompt', next)}
              />
            </span>
            <span style={styles.matchDef}>
              <EditableText
                value={itemEdits[itemEditKey(block.id, index)]?.definition ?? item.definition}
                onCommit={(next) => onEditItem(block.id, index, 'definition', next)}
                multiline
              />
            </span>
            <span style={{ ...styles.matchBlank, ...(teacherKey ? styles.keyHighlight : {}) }}>
              {teacherKey ? item.answer : '______'}
            </span>
          </div>
        ))}
      </div>
      <div style={styles.matchCol}>
        <div style={styles.matchColTitle}>DEFINITION</div>
        {(block.definitions || []).map((definition) => (
          <div key={definition.key} style={styles.matchRow}>
            <span style={styles.matchLetter}>{`${definition.letter}.`}</span>
            <span style={styles.matchDef}>{definition.definition}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <style>{`.science-diagram-canvas { width: 100%; max-width: 520px; height: auto; overflow: visible; } .science-diagram-canvas > div { width: 100%; height: auto; overflow: visible; } .science-diagram-canvas svg { width: 100% !important; max-width: 100% !important; height: auto !important; display: block !important; overflow: visible !important; }`}</style>
      <div style={{ ...paperSheetStyles.paper, ...styles.paperSheetFixed }}>
        <PaperSheetHeader
          course={courseLabel || 'ENGLISH / LITERATURE'}
          chips={[
            { label: `RIGOR: ${trackLabel}` },
            { label: `DIAL: ${String(rigor || '').toUpperCase()}` },
            { label: openBook ? 'OPEN BOOK' : 'CLOSED BOOK' },
            ...(formMode ? [{ label: `FORM ${formMode}` }] : []),
            ...(teacherKey ? [{ label: 'ANSWER KEY', danger: true }] : [{ label: 'STUDENT COPY' }])
          ]}
          showPageHead
          showSchool
          showNameLine={index === 0 && !teacherKey}
          showBodyHead
          schoolType={schoolType}
          title={<EditableText value={docTitle} onCommit={onTitleCommit} />}
          kindChip={kindChip}
          directions={<EditableText value={docInstructions} onCommit={onInstructionsCommit} multiline />}
        />
        {showScore && (
          <div style={local.scoreLine}>
            {`SCORE: ____ / ${totalPoints} PTS`}
          </div>
        )}

        {page.kind === 'empty' && (
          <div style={styles.paperEmpty}>NO QUESTIONS SELECTED — CHECK A QUESTION TYPE AND SET A COUNT ABOVE 0.</div>
        )}

        {page.kind === 'scrap' && (
          <div>
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>SCRAP PAPER</span>
              <span style={styles.paperSectionPoints}>UNGRADED · EXTRA SHEET</span>
            </div>
            <div style={styles.scrapHint}>[SCRATCH WORK / PLANNING SPACE — DO NOT GRADE]</div>
            {Array.from({ length: 28 }, (_, lineIndex) => (
              <div key={lineIndex} style={styles.answerLine} />
            ))}
          </div>
        )}

        {page.kind === 'formula' && (
          <div style={page.formulaSheetBoxed ? { padding: '8px', border: '1.5px solid #222', borderRadius: '4px', backgroundColor: '#ffffff' } : { padding: '8px' }}>
            <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '8px', borderBottom: page.formulaSheetBoxed ? '1.5px solid #222' : '1px solid #222', paddingBottom: '4px' }}>FORMULA SHEET</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {(page.formulaSheetTerms || []).map((f) => (
                <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <div style={{ fontSize: '0.68rem', fontWeight: 'bold', color: '#222' }}>{f.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#000' }}>
                    <MathFormula latex={f.latex || f.equation || ''} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.kind === 'content' && (
          <div>
            {page.formulaSheetTerms && (
              <div style={{ marginTop: '10px', marginBottom: '10px', padding: '8px', border: page.formulaSheetBoxed ? '1.5px solid #222' : 'none', borderRadius: page.formulaSheetBoxed ? '4px' : '0', backgroundColor: page.formulaSheetBoxed ? '#ffffff' : 'transparent' }}>
                <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '0.72rem', letterSpacing: '1px', marginBottom: '6px', borderBottom: '1px solid #222', paddingBottom: '4px' }}>FORMULA SHEET</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {page.formulaSheetTerms.map((f) => (
                    <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <div style={{ fontSize: '0.62rem', fontWeight: 'bold', color: '#222' }}>{f.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#000' }}>
                        <MathFormula latex={f.latex || f.equation || ''} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {page.wordBankTerms && <WordBankBox terms={page.wordBankTerms} />}
            {(page.blocks || []).map((block, blockIndex) => {
              const sectionId = block.id;
              const sourceId = sectionIdOnly(sectionId);
              return (
                <div key={`${sectionId}-${blockIndex}`} style={local.blockWrap}>
                  <div style={{ ...styles.paperSectionHead, ...local.sectionHead }}>
                    <span style={styles.paperSectionTitle}>
                      {`${block.partLabel} — ${block.title}${block.continued ? " (CONT'D)" : ''}`}
                    </span>
                    <span style={styles.paperSectionPoints}>
                      {block.items.length
                        ? `Q${block.items[0].number}–Q${block.items[block.items.length - 1].number} · ${block.pointsEach} PT${block.pointsEach === 1 ? '' : 'S'} EA`
                        : ''}
                    </span>
                  </div>
                  {!block.continued && block.instructions && (
                    <div style={styles.paperSectionInstructions}>{block.instructions}</div>
                  )}
                  {sourceId === 'matching'
                    ? renderMatching(block)
                    : block.items.map((item, itemIndex) => renderItem(sectionId, { ...item, sectionId, itemIndex }, itemIndex))}
                  {(!block.continued) && sectionsAddButton(sectionId)}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div style={styles.pageNav}>
        <button
          type="button"
          style={{ ...styles.pageNavBtn, ...(index <= 0 ? styles.pageNavDisabled : {}) }}
          disabled={index <= 0}
          onClick={() => onPageChange(index - 1)}
        >
          &larr;
        </button>
        <span style={styles.pageNavLabel}>{`< PAGE ${index + 1} OF ${Math.max(1, pages.length)} >`}</span>
        <button
          type="button"
          style={{ ...styles.pageNavBtn, ...(index >= pages.length - 1 ? styles.pageNavDisabled : {}) }}
          disabled={index >= pages.length - 1}
          onClick={() => onPageChange(index + 1)}
        >
          &rarr;
        </button>
      </div>
    </div>
  );

  // + ADD at the end of each section block (only for question types, not formats).
  function sectionsAddButton(sectionId) {
    const sourceId = sectionIdOnly(sectionId);
    const row = sectionsById[sectionId];
    if (!row?.enabled) return null;
    const meta = SECTION_META[sourceId];
    const cap = meta ? meta.cap : 20;
    if (row.count >= cap) return null;
    return (
      <button
        type="button"
        style={local.addBtn}
        onClick={() => onAddItem(sectionId)}
        title={`ADD A QUESTION TO ${meta ? meta.title : sourceId}`}
      >
        + ADD
      </button>
    );
  }
}

// ---------------------------------------------------------------------------
// Book-only style additions (no Vocab equivalent) — same RETRO-OS palette.
// Everything else comes from the shared `studioStyles`.
// ---------------------------------------------------------------------------

const local = {
  scopeList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    maxHeight: '160px',
    overflowY: 'auto',
    marginTop: '8px'
  },
  scopeItem: {
    color: '#ccc',
    fontSize: '0.58rem',
    letterSpacing: '0.8px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer'
  },
  scopeCurrent: {
    color: '#39FF14',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  warnSub: {
    color: '#ff5a5a',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    lineHeight: 1.5,
    marginTop: '6px',
    border: '1px solid #7a2020',
    borderRadius: '6px',
    backgroundColor: '#1a0a0a',
    padding: '5px 8px'
  },
  forecastBox: {
    marginTop: '6px',
    color: '#9acb92',
    fontSize: '0.56rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '6px 8px'
  },
  orderRowWrap: {
    flexWrap: 'wrap'
  },
  orderRowInactive: {
    opacity: 0.55
  },
  ptsStepper: {
    marginLeft: '6px'
  },
  ptsLabel: {
    fontSize: '0.5rem',
    color: '#7ca37f',
    marginRight: '2px'
  },
  arrowGroup: {
    marginLeft: '4px'
  },
  insertedList: {
    marginTop: '8px'
  },
  bookTextBody: {
    marginTop: '8px',
    backgroundColor: '#0d0d0d',
    border: '1px solid #252525',
    borderRadius: '6px',
    padding: '8px 10px',
    maxHeight: '60vh',
    overflowY: 'auto',
    color: '#e8e4d8',
    fontSize: '0.66rem',
    lineHeight: 1.6
  },
  bookTextEmpty: {
    margin: 0,
    color: '#6f7f6f',
    fontStyle: 'italic'
  },
  bookUnit: {
    marginBottom: '10px'
  },
  bookUnitTitle: {
    color: '#39FF14',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px'
  },
  bookSummary: {
    margin: '3px 0',
    fontFamily: 'Georgia, "Times New Roman", serif'
  },
  bookCharacters: {
    color: '#9acb92',
    fontSize: '0.58rem',
    letterSpacing: '0.5px'
  },
  bookQuoteRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    marginTop: '4px'
  },
  bookQuoteText: {
    flex: 1,
    fontStyle: 'italic',
    fontFamily: 'Georgia, "Times New Roman", serif'
  },
  // --- printed paper interior ---
  scoreLine: {
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginTop: '6px',
    color: '#1c1c1c'
  },
  bubble: {
    display: 'inline-block',
    width: '11px',
    height: '11px',
    flex: '0 0 11px',
    border: '1px solid #1c1c1c',
    borderRadius: '50%',
    boxSizing: 'border-box',
    alignSelf: 'center'
  },
  bubbleFilled: {
    backgroundColor: '#1c1c1c'
  },
  tfList: {
    flexDirection: 'row',
    gap: '18px'
  },
  quoteBox: {
    margin: '4px 0 4px 22px',
    padding: '4px 8px',
    borderLeft: '3px solid #1c1c1c',
    fontStyle: 'italic',
    fontSize: '0.68rem',
    lineHeight: 1.55,
    backgroundColor: 'rgba(28, 28, 28, 0.04)'
  },
  // --- per-item inline editing chrome (kept intact across pages) ---
  itemWrap: {
    breakInside: 'avoid',
    pageBreakInside: 'avoid',
    marginTop: '10px'
  },
  blockWrap: {
    breakInside: 'avoid',
    pageBreakInside: 'avoid'
  },
  sectionHead: {
    breakAfter: 'avoid',
    pageBreakAfter: 'avoid'
  },
  itemToolbar: {
    display: 'flex',
    gap: '4px',
    marginTop: '3px',
    marginLeft: '22px',
    flexWrap: 'wrap'
  },
  toolBtn: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: 'transparent',
    border: '1px dashed #7a5f1d',
    borderRadius: '4px',
    padding: '2px 6px',
    cursor: 'pointer'
  },
  lineControls: {
    display: 'flex',
    gap: '6px',
    marginTop: '3px',
    marginLeft: '22px'
  },
  addBtn: {
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '4px',
    padding: '3px 8px',
    cursor: 'pointer',
    marginTop: '4px',
    marginLeft: '22px',
    boxShadow: '0 0 6px rgba(57, 255, 20, 0.3)'
  },
  skippedChip: {
    fontSize: '0.5rem',
    color: '#666',
    letterSpacing: '0.6px',
    marginLeft: '8px'
  },
  bioSelect: {
    width: '100%',
    marginTop: '4px',
    marginBottom: '6px',
    padding: '6px 8px',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#f5f1dd',
    backgroundColor: '#0d130d',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  printBox: {
    marginTop: '8px',
    marginLeft: '22px',
    padding: '10px 12px',
    border: '2px solid #1c1c1c',
    borderRadius: '3px',
    backgroundColor: '#ffffff',
    color: '#141414'
  },
  drawingBox: {
    minHeight: '160px',
    border: '2px solid #1c1c1c',
    backgroundColor: '#fcfcf7'
  },
  diagramBox: {
    minHeight: '170px'
  },
  diagramCanvas: {
    width: '100%',
    maxWidth: '520px',
    height: 'auto',
    overflow: 'visible',
    marginTop: '8px',
    border: '1.5px solid #1c1c1c',
    borderRadius: '6px',
    backgroundColor: '#050b05',
    padding: '2px'
  },
  thumbFigure: {
    width: '100%',
    maxWidth: '140px',
    height: 'auto',
    overflow: 'visible',
    border: '1px solid #1f6f1f',
    borderRadius: '4px',
    backgroundColor: '#050b05'
  },
  diagramMissing: {
    marginTop: '8px',
    padding: '12px',
    border: '2px dashed #aa2222',
    borderRadius: '4px',
    color: '#aa2222',
    backgroundColor: '#fff5f5',
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '0.4px'
  },
  printBoxTitle: {
    fontSize: '11px',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    marginBottom: '6px',
    color: '#111111'
  },
  printNote: {
    marginTop: '6px',
    fontSize: '11px',
    lineHeight: '1.5',
    color: '#222222'
  },
  printLine: {
    marginTop: '8px',
    fontSize: '12px',
    lineHeight: '1.6',
    fontWeight: 'bold',
    color: '#141414'
  },
  numberedBlank: {
    fontSize: '12px',
    lineHeight: '2',
    letterSpacing: '0.2px',
    color: '#141414',
    borderBottom: '1px solid #b8b8b8',
    paddingBottom: '2px'
  },
  writingLine: {
    height: '28px',
    borderBottom: '1.5px solid #555555'
  },
  sketchBox: {
    minHeight: '190px',
    width: '100%',
    marginTop: '8px',
    border: '2px solid #1c1c1c',
    borderRadius: '4px',
    backgroundColor: '#fcfcf7',
    backgroundImage: 'linear-gradient(#d5d1c4 1px, transparent 1px), linear-gradient(90deg, #d5d1c4 1px, transparent 1px)',
    backgroundSize: '22px 22px'
  },
  iceTable: {
    width: '100%',
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
    marginTop: '8px',
    border: '1.5px solid #1c1c1c'
  },
  iceCellHead: {
    border: '1.5px solid #1c1c1c',
    padding: '7px 5px',
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#141414',
    backgroundColor: '#efeee6',
    textAlign: 'center'
  },
  iceCell: {
    border: '1.5px solid #1c1c1c',
    height: '42px',
    padding: '4px 6px',
    fontSize: '12px',
    color: '#141414'
  },
  punnettTable: {
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
    marginTop: '6px'
  },
  punnettCorner: {
    width: '48px',
    height: '46px',
    border: '1.5px solid #1c1c1c'
  },
  punnettHead: {
    minWidth: '48px',
    height: '46px',
    border: '1.5px solid #1c1c1c',
    fontSize: '12px',
    fontWeight: 'bold',
    textAlign: 'center',
    padding: '4px',
    color: '#141414',
    backgroundColor: '#efeee6'
  },
  punnettCell: {
    width: '48px',
    height: '52px',
    border: '1.5px solid #1c1c1c',
    backgroundColor: '#ffffff'
  },
  pedigreeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px'
  },
  pedigreeGen: {
    width: '52px',
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#141414'
  },
  pedigreeSpace: {
    flex: 1,
    minHeight: '48px',
    border: '1.5px dashed #444444',
    backgroundColor: '#fcfcf7'
  },
  pipelineRow: {
    display: 'grid',
    borderTop: '1.5px solid #1c1c1c',
    borderLeft: '1.5px solid #1c1c1c'
  },
  pipelineLabel: {
    padding: '8px 6px',
    borderRight: '1.5px solid #1c1c1c',
    borderBottom: '1.5px solid #1c1c1c',
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#141414',
    backgroundColor: '#efeee6'
  },
  pipelineCell: {
    padding: '8px 4px',
    borderRight: '1.5px solid #1c1c1c',
    borderBottom: '1.5px solid #1c1c1c',
    fontSize: '12px',
    textAlign: 'center',
    letterSpacing: '0.4px',
    color: '#141414',
    minHeight: '38px'
  },
  wordBankBox: {
    marginTop: '8px',
    marginLeft: '22px',
    padding: '8px 10px',
    border: '2px dashed #1c1c1c',
    borderRadius: '3px',
    backgroundColor: '#fafafa',
    fontSize: '12px',
    lineHeight: '1.6',
    color: '#141414'
  },
  matrixTable: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '10px',
    tableLayout: 'fixed',
    border: '1.5px solid #1c1c1c'
  },
  matrixHead: {
    border: '1.5px solid #1c1c1c',
    padding: '6px 5px',
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#141414',
    textAlign: 'center',
    backgroundColor: '#efeee6'
  },
  matrixCell: {
    border: '1.5px solid #1c1c1c',
    height: '32px',
    padding: '4px 6px',
    fontSize: '12px',
    color: '#141414',
    textAlign: 'center'
  },
  foodWebGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px'
  },
  foodWebNode: {
    border: '1.5px solid #1c1c1c',
    borderRadius: '3px',
    padding: '5px 9px',
    fontSize: '12px',
    color: '#141414',
    backgroundColor: '#f4f4f4'
  },
  foodWebSpace: {
    height: '140px',
    marginTop: '8px',
    border: '2px dashed #444444',
    borderRadius: '4px',
    backgroundColor: '#fcfcf7',
    backgroundImage: 'linear-gradient(#d5d1c4 1px, transparent 1px), linear-gradient(90deg, #d5d1c4 1px, transparent 1px)',
    backgroundSize: '22px 22px'
  },
  cerBox: {
    marginTop: '10px',
    marginLeft: '22px',
    padding: '8px 10px',
    border: '2px solid #1c1c1c',
    borderRadius: '3px',
    minHeight: '140px',
    backgroundColor: '#ffffff',
    color: '#141414'
  },
  cerLine: {
    height: '28px',
    borderBottom: '1.5px solid #555555'
  }
};
