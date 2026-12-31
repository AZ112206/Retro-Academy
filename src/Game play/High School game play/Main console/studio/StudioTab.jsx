// StudioTab.jsx — App #4 of the High School Teacher Main Console (RETRO-OS v2.1).
// The STUDIO material foundry: Steam-sim material workshop. Each creator tool:
// a Period/Course selector (subject-aware layouts), quick presets OR an AI
// prompt behind the strict admin filter, customization controls with a LIVE
// IMPACT PREVIEW (expected avg %, morale/rigor deltas, paper cost), a
// click-to-edit document preview, SAVE TO LIBRARY, and PUSH TO GRADEBOOK
// (which appends a real assignment column + charges the department budget).

import { useEffect, useState } from 'react';
import { FILTER_BLOCKED_BANNER, screenPrompt } from './contentFilter';
import {
  subjectKeyFromCourse, defaultTopicFor, SUBJECT_TAG, LAYOUT_FOR_SUBJECT, isScienceSubject as isInScienceCourse
} from './courseModel';
import { CONTROL_OPTIONS, DEFAULT_CONTROLS, applyVarianceToTelemetry, varianceForDoc } from './impactModel';
import { withRecomputedTotals, clampTotalPoints } from './pointDistribution';
import { generateSpecDoc, buildSpecDoc } from './agents/specBuilder';
import { buildHandoutDoc, buildHwDoc, buildSlidesDoc } from './agents/categoryBuilders';
import { buildPlan, applyPlanToSpec, classifyTool, studioAIBadge } from './agents/planAgent.js';
import {
  SPEC_DEFAULTS, TYPE_META, activeSections, blueprintTelemetry, emailTrigger, normalizeSpec
} from './blueprint';
import {
  estimateCategory, wasteEmailTrigger,
  HANDOUT_SPEC_DEFAULTS, HW_SPEC_DEFAULTS, SLIDES_SPEC_DEFAULTS, WASTE_LEVELS
} from './costMeter';
import { totalPoints as blueprintTotalPoints, countItems } from './blueprint';
import { rewriteItem, rewriteAllItems } from './agents/itemRewriter';
import { normalizeRubric } from './rubricModel';
import PreviewModal from '../PreviewModal.jsx';
import { RetroStudioIcon } from '../../../../components/RetroIcon.jsx';
import PaperSheetHeader from './paperSheet.jsx';
import { paperSheetStyles } from './paperSheetStyles.js';
import { extraTypesFor, findExtraType } from './subjectTypes';
import TextbookView from './textbooks/TextbookView.jsx';
import ScienceTextbookLibrary from './textbooks/science/ScienceTextbookLibrary.jsx';
import ScienceAssessmentStudio from './textbooks/science/ScienceAssessmentStudio.jsx';
import HistoryTextbookLibrary from './textbooks/history/HistoryTextbookLibrary.jsx';
import HistoryAssessmentStudio from './textbooks/history/HistoryAssessmentStudio.jsx';
import VocabListsStudio from './VocabListsStudio.jsx';
import BookClosetStudio from './book_closet/BookClosetStudio.jsx';
import { MathText } from './MathFormula.jsx';

// Controls only ride along; a preset still owns the shape/kind knobs.
// specPatch: each preset also reshapes the granular spec to fit its job.
const TOOLS = {
  handout: {
    box: '[DOC]',
    icon: 'doc',
    label: 'HANDOUT / DOC',
    sub: 'Worksheets · Guided Notes · Reading Packets',
    kind: 'handout',
    hiddenInHub: true,
    specTool: true,
    pushDefaultCategory: 'Homework',
    presets: [
      { id: 'guided', label: 'GUIDED NOTES TEMPLATE', specPatch: { archetype: 'guided', keyTerms: 3, fillBlanks: 2, practice: 2, prompts: 1, diagramCount: 2, wordDensity: 'standard', blankRatio: 30, fontVibe: 'clean', totalPoints: 10, distribution: 'auto' } },
      { id: 'worksheet', label: 'STANDARD WORKSHEET', specPatch: { archetype: 'guided', keyTerms: 5, fillBlanks: 10, practice: 4, prompts: 0, blankRatio: 60, diagramCount: 1, fontVibe: 'tiny', totalPoints: 25, distribution: 'auto' } },
      { id: 'packet', label: 'READING PACKET', specPatch: { archetype: 'packet', keyTerms: 6, fillBlanks: 4, practice: 6, prompts: 2, wordDensity: 'dense', blankRatio: 10, diagramCount: 0, totalPoints: 40, distribution: 'auto' } },
      { id: 'dbq', label: 'PRIMARY SOURCE DBQ', specPatch: { archetype: 'dbq', keyTerms: 0, fillBlanks: 4, practice: 0, prompts: 2, wordDensity: 'standard', blankRatio: 50, diagramCount: 0, totalPoints: 50, distribution: 'auto' } },
      { id: 'cornell', label: 'CORNELL NOTES', specPatch: { archetype: 'cornell', keyTerms: 4, fillBlanks: 0, practice: 1, prompts: 1, blankRatio: 40, fontVibe: 'clean', diagramCount: 2, totalPoints: 20, distribution: 'auto' } },
      { id: 'lab', label: 'LAB SHEET', specPatch: { archetype: 'lab', keyTerms: 2, fillBlanks: 0, practice: 3, prompts: 1, blankRatio: 25, diagramCount: 4, totalPoints: 30, distribution: 'auto' } },
      { id: 'reference', label: 'UNGRADED REFERENCE SHEET', specPatch: { archetype: 'guided', keyTerms: 8, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 3, ungraded: true, distribution: 'custom' } }
    ]
  },
  quiz: {
    box: '[QUIZ]',
    icon: 'quiz',
    label: 'QUIZ / TEST',
    sub: 'Pop Quizzes · Unit Tests · Exams',
    kind: 'quiz',
    hiddenInHub: true,
    specTool: true,
    pushDefaultCategory: 'Quizzes',
    presets: [
      { id: 'pop', label: 'POP QUIZ (5 Qs)', specPatch: { mc: 3, tf: 2, fill: 0, frq: 1, essay: 0, timeLimit: 10, points: { mc: 2, tf: 1, frq: 8 }, guessingPenalty: false } },
      { id: 'ticket', label: 'EXIT TICKET (3 Qs)', specPatch: { mc: 2, tf: 0, fill: 0, frq: 1, essay: 0, timeLimit: 5 } },
      { id: 'unit', label: 'UNIT TEST (10 Qs)', specPatch: { mc: 10, tf: 5, fill: 6, frq: 3, essay: 0, timeLimit: 55 } },
      { id: 'brutal', label: 'BRUTAL UNIT EXAM', specPatch: { mc: 30, tf: 10, fill: 12, frq: 6, essay: 2, timeLimit: 90, points: { mc: 3, tf: 2, fill: 3, frq: 10, essay: 30 }, guessingPenalty: true, doubleSided: true } }
    ]
  },
  hw: {
    box: '[HW]',
    icon: 'hw',
    label: 'HOMEWORK (HW)',
    sub: 'Practice Sets · Exit Tickets · Problem Sets',
    kind: 'hw',
    hiddenInHub: true,
    specTool: true,
    pushDefaultCategory: 'Homework',
    presets: [
      { id: 'easy', label: 'EASY COMPLETION HW', specPatch: { drills: 5, readingPages: 0, reflections: 1, multiPart: 0, bonus: 0, gradingMode: 'completion', dueDate: '2days', latePenalty: 'none', parentSignature: false, submission: 'paper', totalPoints: 20, distribution: 'auto' } },
      { id: 'practice', label: 'PRACTICE SET', specPatch: { drills: 15, reflections: 2, gradingMode: 'spotcheck', dueDate: 'week', latePenalty: 'ten', submission: 'paper', totalPoints: 50, distribution: 'auto' } },
      { id: 'problem', label: 'PROBLEM SET (10+)', specPatch: { drills: 30, multiPart: 3, gradingMode: 'full', dueDate: 'break', latePenalty: 'twentyfive', submission: 'paper', totalPoints: 100, distribution: 'auto' } },
      { id: 'digital', label: 'DIGITAL PORTAL HW', specPatch: { drills: 12, submission: 'digital', gradingMode: 'spotcheck', dueDate: 'tomorrow', latePenalty: 'ten', totalPoints: 40, distribution: 'auto' } },
      { id: 'signature', label: 'PARENT SIGNATURE PACK', specPatch: { drills: 10, reflections: 1, parentSignature: true, dueDate: 'week', latePenalty: 'twentyfive', submission: 'paper', totalPoints: 30, distribution: 'auto' } },
      { id: 'weekend', label: 'WEEKEND RUINER (200 DRILLS)', specPatch: { drills: 200, readingPages: 150, reflections: 5, dueDate: 'break', latePenalty: 'instant', gradingMode: 'full', submission: 'paper', totalPoints: 500, distribution: 'auto' } }
    ]
  },
  slides: {
    box: '[SLD]',
    icon: 'slides',
    label: 'SLIDES DECK',
    sub: 'Visual-Only Whiteboard Props · Zero Bullet Points',
    kind: 'slides',
    hiddenInHub: true,
    pushDefaultCategory: null, // slides never push — chalkboard work costs nothing per se
    presets: [
      { id: 'minimal', label: 'BARELY USEFUL MINIMAL SLIDE', specPatch: { slideCount: 3, propStyle: 'minimal', textAllowed: 'title', printHandout: false } },
      { id: 'chart', label: 'DRAMATIC CHART SLIDE', specPatch: { slideCount: 6, propStyle: 'chart', textAllowed: 'caption' } },
      { id: 'clipart', label: 'CLIP-ART OVERLOAD SLIDE', specPatch: { slideCount: 10, propStyle: 'clipart', textAllowed: 'caption', transitionChaos: 'starwipe' } },
      { id: 'chaos', label: 'PURE MEME / CHAOS SLIDES', specPatch: { slideCount: 15, propStyle: 'chaos', textAllowed: 'none', transitionChaos: 'neon', printHandout: true } }
    ]
  },
  vocab: {
    box: '[ENG]',
    icon: 'doc',
    label: 'VOCAB LISTS',
    sub: 'ENGLISH EXCLUSIVE · Weekly Vocab Books · Packets · Quizzes',
    kind: 'vocab',
    specTool: false,
    pushDefaultCategory: null,
    presets: []
  },
  book_closet: {
    box: '[BC]',
    icon: 'library',
    label: 'BOOK CLOSET',
    sub: 'ENGLISH EXCLUSIVE · Public-Domain Classics · Desk Copies',
    kind: 'book_closet',
    specTool: false,
    pushDefaultCategory: null,
    presets: []
  },
  textbook: {
    box: '[TXT]',
    icon: 'textbook',
    label: 'TEXTBOOK / SCIENCE LIBRARY',
    sub: 'Science Textbooks · Units · Chapters · Reference Charts',
    kind: 'textbook',
    specTool: false,
    pushDefaultCategory: null, // placeholder shell — not wired to a builder yet
    presets: []
  },
  history_textbook: {
    box: '[HIST]',
    icon: 'textbook',
    label: 'HISTORY / SOCIAL STUDIES LIBRARY',
    sub: 'World · U.S. · Civics · Economics · Grade 9-12 Blueprint',
    kind: 'history_textbook',
    specTool: false,
    pushDefaultCategory: null,
    presets: []
  }
};

const TOOL_ORDER = ['handout', 'quiz', 'hw', 'slides', 'vocab', 'book_closet', 'textbook', 'history_textbook'];

// Subjects that get a real lab bench (and therefore the LAB SHEET archetype).
// QUIZ/TEST tool — PAPER KIND selector (coarse level above the presets).
const QUIZ_KINDS = [
  { id: 'quiz', label: 'QUIZ (QUICK CHECK)', specPatch: { mc: 5, tf: 2, fill: 2, frq: 1, essay: 0, bonus: 0, multiPart: 0, timeLimit: 15, totalPoints: 20, points: { mc: 2, tf: 1, fill: 2, frq: 8, essay: 20, bonus: 2, multiPart: 6 } } },
  { id: 'test', label: 'UNIT TEST', specPatch: { mc: 10, tf: 5, fill: 6, frq: 3, essay: 0, bonus: 0, multiPart: 0, timeLimit: 55, totalPoints: 100, points: { mc: 2, tf: 1, fill: 2, frq: 10, essay: 25, bonus: 2, multiPart: 8 } } },
  { id: 'exam', label: 'FINAL / MIDTERM EXAM', specPatch: { mc: 25, tf: 12, fill: 10, frq: 5, essay: 2, bonus: 1, extraCredit: true, multiPart: 2, timeLimit: 120, totalPoints: 200, points: { mc: 2, tf: 1, fill: 2, frq: 10, essay: 30, bonus: 2, multiPart: 10 }, doubleSided: true, guessingPenalty: true } },
  { id: 'custom', label: 'CUSTOM', specPatch: null }
];

// HW tool — ASSIGNMENT KIND selector, same pattern as the quiz kinds.
const HW_KINDS = [
  { id: 'hw', label: 'HOMEWORK SET', specPatch: { drills: 8, readingPages: 0, reflections: 1, multiPart: 0, bonus: 0, gradingMode: 'spotcheck', dueDate: 'tomorrow' } },
  { id: 'worksheet', label: 'WORKSHEET', specPatch: { drills: 14, readingPages: 0, reflections: 2, multiPart: 0, bonus: 0, gradingMode: 'completion', dueDate: 'tomorrow' } },
  { id: 'takehome', label: 'TAKE-HOME TEST', specPatch: { drills: 25, readingPages: 0, reflections: 4, multiPart: 3, bonus: 0, gradingMode: 'full', dueDate: 'week', latePenalty: 'twentyfive', totalPoints: 100 } },
  { id: 'custom', label: 'CUSTOM', specPatch: null }
];

const makeId = (prefix) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

// Quiz/Test is the one tool on the shared exam spec; the rest own their specs.
const toolsIsQuiz = (toolKey) => TOOLS[toolKey]?.kind === 'quiz';
const specSum = (spec, keys) => keys.reduce((sum, key) => sum + (Number(spec && spec[key]) || 0), 0);

const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value)}`);

export default function StudioTab({
  library = [],
  onSaveToLibrary,
  onDeleteLibraryItem,
  onPushToGradebook,
  onQueueOnDesk,
  schedule = [],
  syllabi = {},
  onToast,
  activePeriod = null,
  budget = 500,
  schoolType = null
}) {
  const teachingPeriods = schedule.filter((entry) => entry.teaching).map((entry) => entry.period);
  const [view, setView] = useState('hub'); // 'hub' | tool key | 'library'
  const [hoverCard, setHoverCard] = useState(null); // launcher card hover state
  const [prompts, setPrompts] = useState({}); // { [toolKey]: draft string }
  const [pending, setPending] = useState(null); // tool key mid-generation
  const [banner, setBanner] = useState(null); // { toolKey, rule }
  const [preview, setPreview] = useState(null); // { toolKey, doc, savedItem }
  const [pushTarget, setPushTarget] = useState(null); // { toolKey, title, period, category, maxPoints }
  // STUDIO AI AGENT (PLAN ↔ BUILD)
  const [aiBar, setAiBar] = useState('');           // freeform prompt draft
  const [studioMode, setStudioMode] = useState('PLAN'); // PLAN | BUILD
  const [planCard, setPlanCard] = useState(null);   // editable blueprint
  const [planPending, setPlanPending] = useState(false);
  const [planNote, setPlanNote] = useState('');     // quick refinement draft
  // STUDIO AI CHAT — multi-turn panel state
  const [notice, setNotice] = useState(null); // { text }
  // Steam-sim tone controls (quiz difficulty / open-note shaping).
  const [controls, setControls] = useState(DEFAULT_CONTROLS);
  const [textbookTarget, setTextbookTarget] = useState(null); // saved textbook figure → open its section
  const [scienceTextbookOpenedFromLibrary, setScienceTextbookOpenedFromLibrary] = useState(false);
  const [scienceAssessmentCourse, setScienceAssessmentCourse] = useState(null);
  const [historyTextbookOpenedFromLibrary, setHistoryTextbookOpenedFromLibrary] = useState(false);
  const [historyAssessmentCourse, setHistoryAssessmentCourse] = useState(null);
  const [vocabOpenDoc, setVocabOpenDoc] = useState(null); // saved vocab list opened from the library
  const [vocabBookPayload, setVocabBookPayload] = useState(null); // Book Closet → Vocab BY THE BOOK payload
  const [bookClosetOpenDoc, setBookClosetOpenDoc] = useState(null); // saved book assessment opened from the library
  // Quiz/Test keeps the shared granular exam spec...
  const [spec, setSpec] = useState(SPEC_DEFAULTS);
  const [specCaches, setSpecCaches] = useState({}); // { [toolKey]: { mc:[...], ... } } AI item texts
  // ...while the other categories own their dedicated spec builders.
  // HANDOUT / DOC starts genuinely blank: no pre-filled counters, no sample paper.
  const [handoutSpec, setHandoutSpec] = useState({
    ...HANDOUT_SPEC_DEFAULTS,
    keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0
  });
  const [hwSpec, setHwSpec] = useState(HW_SPEC_DEFAULTS);
  const [slidesSpec, setSlidesSpec] = useState(SLIDES_SPEC_DEFAULTS);
  // The linked course, defaulting to the console's active period.
  const [coursePeriod, setCoursePeriod] = useState(
    activePeriod && schedule.some((entry) => entry.period === activePeriod) ? activePeriod : teachingPeriods[0]
  );

  const setPrompt = (toolKey, value) => setPrompts((current) => ({ ...current, [toolKey]: value }));
  const setControl = (key, value) => setControls((current) => ({ ...current, [key]: value }));
  // Hand-editing an item counter drops the paper kind to CUSTOM (kind patches
  // are the only way to get the standard shapes back).
  const ITEM_COUNT_KEYS = ['mc', 'tf', 'fill', 'frq', 'essay', 'bonus', 'multiPart', 'hiddenFrq'];
  const setSpecKey = (key, value) => setSpec(normalizeSpec({
    ...spec,
    [key]: value,
    ...(ITEM_COUNT_KEYS.includes(key) && spec.quizKind !== 'custom' ? { quizKind: 'custom' } : {})
  }));
  const patchSpec = (patch) => setSpec(normalizeSpec({ ...spec, ...patch }));
  const setExtraCount = (typeId, count) => setSpec(normalizeSpec({
    ...spec,
    quizKind: 'custom', // extras are hand-set — the paper is custom from here
    extraCounts: { ...(spec.extraCounts || {}), [typeId]: count }
  }));
  const categorySpec = (toolKey) => (
    toolKey === 'handout' ? handoutSpec : toolKey === 'hw' ? hwSpec : toolKey === 'slides' ? slidesSpec : spec
  );
  const setCategorySpec = (toolKey, patch) => {
    if (toolKey === 'handout') setHandoutSpec((current) => ({ ...current, ...patch }));
    else if (toolKey === 'hw') setHwSpec((current) => ({ ...current, ...patch }));
    else if (toolKey === 'slides') setSlidesSpec((current) => ({ ...current, ...patch }));
    else setSpec(normalizeSpec({ ...spec, ...patch }));
  };

  const courseEntry = schedule.find((entry) => entry.period === coursePeriod) || null;
  const courseLabel = courseEntry ? courseEntry.label.replace('—', '-') : 'P? — COURSE';
  const subjectKey = subjectKeyFromCourse(courseEntry?.label || '');
  const layout = LAYOUT_FOR_SUBJECT[subjectKey] || 'general';
  const isScienceSubject = isInScienceCourse(subjectKey);

  // LAB SHEET needs a lab bench: switching to a non-science course snaps a
  // stale LAB archetype back to GUIDED NOTES.
  useEffect(() => {
    if (!isScienceSubject && handoutSpec.archetype === 'lab') {
      setHandoutSpec((current) => ({ ...current, archetype: 'guided' }));
    }
  }, [isScienceSubject, handoutSpec.archetype]);

  const flashNotice = (text, tone = 'good') => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 2400);
  };

  // --- shared generator workflow ---
  const buildCategoryDoc = (toolKey, topic, catSpec, source) => {
    const ctx = { subjectKey, courseLabel };
    if (toolKey === 'handout') return buildHandoutDoc({ topic, spec: catSpec, ...ctx, source });
    if (toolKey === 'hw') return buildHwDoc({ topic, spec: catSpec, ...ctx, source });
    if (toolKey === 'slides') return buildSlidesDoc({ topic, spec: catSpec, ...ctx, source });
    return null;
  };

  // ---- STUDIO AI AGENT (PLAN ↔ BUILD) ----


  const refinePlanCard = async () => {
    const note = String(planNote || '').trim();
    if (!note || !planCard) return;
    const check = screenPrompt(note);
    if (!check.allowed) { flashNotice('[ADMIN FILTER TRIGGERED: Inappropriate language detected — prompt blocked.]', 'bad'); return; }
    setPlanPending(true);
    try {
      const prior = planCard;
      const revised = await buildPlan({ prompt: `Revision request: "${note.slice(0, 120)}" — original: "${prior.title}" (${prior.type}, ${prior.itemCount} items)`, toolKey: prior.type, subjectKey });
      setPlanCard({ ...revised, title: revised.title || prior.title });
      flashNotice('BLUEPRINT REVISED ✓');
    } finally {
      setPlanPending(false);
    }
    setPlanNote('');
  };

  const approvePlan = async () => {
    if (!planCard || pending) return;
    const { toolKey, patch } = applyPlanToSpec(planCard);
    // hand the locked blueprint straight to the builders: the item/point locks
    // live in the builder pipeline, which runs the normal AI-or-offline path.
    const blueprintPrompt = [
      planCard.title,
      ...(planCard.items || []).map((item) => `#${item.number} ${item.kind}${item.topic ? ` about ${item.topic}` : ''}${item.notes ? ` — ${item.notes}` : ''}`)
    ].join(' | ');
    const check = screenPrompt(blueprintPrompt);
    if (!check.allowed) { setNotice({ text: '[ADMIN FILTER TRIGGERED ON BLUEPRINT — EDIT THE NOTES.]', tone: 'bad' }); return; }
    setPrompt(toolKey, blueprintPrompt.slice(0, 400));
    setPlanCard(null);
    setView(toolKey);
    await runTool(toolKey, { specPatch: patch });
  };

  const runTool = async (toolKey, preset) => {
    const tool = TOOLS[toolKey];
    if (!tool || pending) return;
    const topic = String(prompts[toolKey] || '').trim() || defaultTopicFor(subjectKey);

    // 1. Admin filter pre-check — zero AI calls, zero output when flagged.
    const check = screenPrompt(topic);
    if (!check.allowed) {
      setBanner({ toolKey, rule: check.rule });
      setNotice(null);
      return;
    }
    setBanner(null);

    setPending(toolKey);
    const previewPayload = { toolKey, savedItem: null };
    try {
      if (toolsIsQuiz(toolKey)) {
        // Quiz preset may reshape the granular exam spec before the doc is built.
        if (preset?.specPatch) setSpec(normalizeSpec({ ...spec, ...preset.specPatch }));
        const nextSpec = normalizeSpec(preset?.specPatch ? { ...spec, ...preset.specPatch } : spec);
        const result = await generateSpecDoc({
          topic, kind: 'quiz', subjectKey, courseLabel, controls, spec: nextSpec, existingCaches: specCaches[toolKey] || {}
        });
        if (result?.blocked) {
          setBanner({ toolKey, rule: result.rule });
          return;
        }
        previewPayload.doc = result.doc;
        previewPayload.specMeta = { topic, kind: 'quiz' };
        if (result.caches) setSpecCaches((current) => ({ ...current, [toolKey]: result.caches }));
      } else {
        // Dedicated category builder — preset patches its own spec, then composes.
        const catSpec = preset?.specPatch
          ? { ...categorySpec(toolKey), ...preset.specPatch }
          : categorySpec(toolKey);
        if (preset?.specPatch) setCategorySpec(toolKey, preset.specPatch);
        previewPayload.doc = buildCategoryDoc(toolKey, topic, catSpec, 'offline');
        previewPayload.specMeta = { topic };
      }
    } catch {
      // Never leave the teacher without paper.
      previewPayload.doc = toolsIsQuiz(toolKey)
        ? buildSpecDoc({ topic, kind: 'quiz', subjectKey, courseLabel, controls, spec: normalizeSpec(spec), caches: specCaches[toolKey] || {}, source: 'offline' })
        : buildCategoryDoc(toolKey, topic, categorySpec(toolKey), 'offline');
      previewPayload.specMeta = toolsIsQuiz(toolKey) ? { topic, kind: 'quiz' } : { topic };
    } finally {
      setPending(null);
    }
    if (!previewPayload.doc) return;

    setPreview(previewPayload);
    const itemCount = previewPayload.doc.totalItems ?? previewPayload.doc.slideCount ?? '?';
    flashNotice(previewPayload.doc.source === 'ai' ? `AI DRAFT READY ✓ (${itemCount} ITEMS)` : `DRAFT READY ✓ (${itemCount} ITEMS)`);
  };

  // LIVE DRAFT: the paper is always composed straight from the current spec /
  // category counters, so no separate GENERATE step is needed. Clicking a preset
  // still runs the AI-or-offline builder and can supply drafted item text.
  const draftFor = (toolKey) => {
    const topic = String(prompts[toolKey] || '').trim() || defaultTopicFor(subjectKey);
    const doc = toolsIsQuiz(toolKey)
      ? buildSpecDoc({
        topic, kind: 'quiz', subjectKey, courseLabel, controls,
        spec: normalizeSpec(spec), caches: specCaches[toolKey] || {}, source: 'offline'
      })
      : buildCategoryDoc(toolKey, topic, categorySpec(toolKey), 'offline');
    return {
      toolKey,
      doc,
      specMeta: toolsIsQuiz(toolKey) ? { topic, kind: 'quiz' } : { topic },
      savedItem: null
    };
  };

  // START BLANK: clean slate for the active tool — every content counter to 0,
  // stale generated questions + rubric OFF, auto-inserted quotes/excerpts gone.
  // Keeps the linked Period/Course, BLANK HEADER and SCRATCH PAPER settings.
  const startBlank = (toolKey) => {
    setPreview(null);
    setSpecCaches((current) => ({ ...current, [toolKey]: {} }));
    if (toolsIsQuiz(toolKey)) {
      setSpec(normalizeSpec({
        ...spec,
        mc: 0, tf: 0, fill: 0, frq: 0, essay: 0, bonus: 0,
        extraCounts: {}, hiddenFrq: false, rubric: false, rubricData: null,
        quizKind: 'custom'
      }));
    } else if (toolKey === 'hw') {
      setHwSpec({
        ...HW_SPEC_DEFAULTS, ...hwSpec,
        drills: 0, readingPages: 0, reflections: 0, multiPart: 0, bonus: 0,
        rubric: false, rubricData: null
      });
    } else if (toolKey === 'handout') {
      setHandoutSpec({
        ...HANDOUT_SPEC_DEFAULTS, ...handoutSpec,
        keyTerms: 0, fillBlanks: 0, practice: 0, prompts: 0, diagramCount: 0,
        rubric: false, rubricData: null
      });
    }
    onToast?.('BLANK SLATE — 0 ITEMS · PREP WINDOW OPEN');
  };

  // helper: simple sum over spec counters

  // Spec-built docs re-compose live from the spec, but a doc the player has
  // hand-edited wins (its counts are shown as out-of-sync until re-formed).
  const compose = (payload) => {
    if (!payload?.doc || !payload.specMeta) return payload;
    if (payload.doc.specDoc) {
      const signature = JSON.stringify(normalizeSpec(spec));
      if (payload.doc.edited) {
        return { ...payload, specStale: payload.doc.specSignature !== signature };
      }
      const doc = buildSpecDoc({
        topic: payload.specMeta.topic,
        kind: 'quiz',
        subjectKey,
        courseLabel,
        controls,
        spec,
        caches: specCaches[payload.toolKey] || {},
        source: payload.doc.source
      });
      return { ...payload, doc: { ...doc, specSignature: signature }, specStale: false };
    }
    if (payload.doc.catSpecDoc) {
      const signature = JSON.stringify(categorySpec(payload.toolKey));
      if (payload.doc.edited) {
        return { ...payload, specStale: payload.doc.specSignature !== signature };
      }
      const doc = buildCategoryDoc(payload.toolKey, payload.specMeta.topic, categorySpec(payload.toolKey), payload.doc.source);
      return { ...payload, doc: { ...doc, specSignature: signature }, specStale: false };
    }
    return payload;
  };

  // Edits mutate the live preview (and each tool's cached last doc). A spec
  // doc gets an `edited` flag so live recompose stops overriding the player.
  const patchPreview = (mutator) => {
    const edit = (payload) => (payload?.doc ? {
      ...payload,
      doc: payload.doc.specDoc || payload.doc.catSpecDoc ? { ...mutator(payload.doc), edited: true } : mutator(payload.doc)
    } : payload);
    setPreview((current) => edit(current || (view !== 'hub' && TOOLS[view] ? draftFor(view) : null)));
  };

  // Player-typed edits pass the same admin gate as generation.
  const commitEdit = (next, apply) => {
    const check = screenPrompt(next);
    if (!check.allowed) {
      flashNotice('[ADMIN FILTER TRIGGERED: Inappropriate language detected — prompt blocked.]', 'bad');
      return;
    }
    apply();
  };

  const previewComposed = view !== 'hub' && TOOLS[view]
    ? compose(preview?.toolKey === view ? preview : draftFor(view))
    : null;
  const quizTelemetry = blueprintTelemetry(spec, controls);
  const rawTelemetry = estimateCategory({
    toolKey: view,
    spec: categorySpec(view),
    controls,
    budget,
    quizTelemetry: view === 'quiz' ? quizTelemetry : null
  });
  // High-stakes / variance analysis from the composed doc: a single monster
  // question bumps panic, tanks morale, and stamps warnings on the readout.
  const telemetry = applyVarianceToTelemetry(
    rawTelemetry,
    previewComposed?.doc && (previewComposed.doc.specDoc || previewComposed.doc.catSpecDoc)
      ? varianceForDoc(previewComposed.doc)
      : null
  );

  // Physical copies cost money the moment they exist: paper tools charge the
  // department at PUSH; slides charge at SAVE (the print-handout run).
  const saveCurrent = () => {
    const shown = previewComposed;
    if (!shown?.doc) return;
    if (shown.savedItem) {
      flashNotice('ALREADY SAVED — OPEN THE LIBRARY');
      return;
    }
    const chargeOnSave = toolsIsQuiz(shown.toolKey) || shown.toolKey === 'handout' || shown.toolKey === 'hw' ? 0 : telemetry.totalCost;
    const item = {
      id: makeId('mat'),
      versionKey: `studio:${shown.toolKey}:${coursePeriod}`,
      toolKey: shown.toolKey,
      kindLabel: shown.doc.kindLabel,
      title: shown.doc.title,
      points: shown.doc.totalPoints ?? null,
      source: shown.doc.source,
      cost: chargeOnSave,
      doc: shown.doc
    };
    onSaveToLibrary?.(item);
    setPreview({ ...shown, savedItem: item });
    onToast?.(chargeOnSave > 0
      ? `SAVED + PRINT RUN CHARGED — -${dollar(chargeOnSave)} BUDGET`
      : `SAVED TO LIBRARY — ${item.title.toUpperCase().slice(0, 24)}`);
  };

  // PLACE ON DESK (paper tools only): append the current paper as a versioned
  // card in the Classroom Live desk tray. Clicking again adds an UPDATED card
  // to the right instead of replacing the earlier version.
  const queueCurrent = () => {
    const shown = previewComposed;
    if (!shown?.doc || !onQueueOnDesk || shown.toolKey === 'slides') return;
    const item = {
      versionKey: shown.savedItem?.versionKey || `studio:${shown.toolKey}:${coursePeriod}`,
      toolKey: shown.toolKey,
      kindLabel: shown.doc.kindLabel,
      title: shown.doc.title,
      points: shown.doc.totalPoints ?? null,
      source: shown.doc.source,
      doc: shown.doc // snapshot the CURRENT draft, never a stale saved item
    };
    onQueueOnDesk(item, coursePeriod);
  };

  // PUBLISH (all assignment types): save the current paper to the library and
  // append it to the desk queue for paper types — the same PREVIEW + PUBLISH
  // pair Syllabus Maker uses. Slides publish to the library only (no stack).
  const publishCurrent = () => {
    const shown = previewComposed;
    if (!shown?.doc) return;
    if (!shown.savedItem) saveCurrent();
    if (shown.toolKey !== 'slides') queueCurrent();
  };

  // --- push to gradebook (paper docs only) ---
  const openPushModal = () => {
    if (!previewComposed?.doc) return;
    const tool = TOOLS[previewComposed.toolKey];
    const period = coursePeriod;
    const categories = Object.values(syllabi?.[period]?.categories || {}).map((cat) => cat.label);
    const suggested = tool.pushDefaultCategory;
    const category = categories.includes(suggested) ? suggested : (categories[0] || suggested || 'Homework');
    setPushTarget({
      toolKey: previewComposed.toolKey,
      title: previewComposed.doc.title,
      period,
      category,
      maxPoints: previewComposed.doc.totalPoints || 10
    });
  };

  const confirmPush = () => {
    if (!pushTarget) return;
    const maxPoints = Math.max(1, Math.min(1000, Math.round(Number(pushTarget.maxPoints) || 0)));
    const docRubric = previewComposed?.doc?.rubric ? previewComposed.doc.rubricData : null;
    const docTotalItems = previewComposed?.doc?.totalItems
      ?? (previewComposed?.doc?.sections || []).reduce((n, s) => n + (s.items || []).length, 0);
    const digitalDocBlankScratch = Boolean(previewComposed?.doc?.blankScratch);
    const payloadTelemetry = {
      ...telemetry,
      guessingPenalty: Boolean(spec.guessingPenalty),
      items: telemetry.items ?? telemetry.totalItems,
      blankScratch: Boolean(previewComposed?.doc?.blankScratch),
      rubricSummary: docRubric
        ? `${docRubric.rows.length} CRITERIA / ${docRubric.rows.reduce((n, row) => n + row.points, 0)} PTS`
        : null
    };
    const docVariance = previewComposed?.doc?.variance || null;
    const digital = (previewComposed?.doc?.submission || 'paper') === 'digital';
    // absurd single-question weighting / inflated totals summon their own email
    const inflatedTrigger = docVariance && (docVariance.share >= 0.25 || docVariance.inflated) ? 'inflated' : null;
    const trigger = wasteEmailTrigger(payloadTelemetry)
      || inflatedTrigger
      || (previewComposed?.doc?.specDoc ? emailTrigger(payloadTelemetry, spec) : null);
    onPushToGradebook?.({
      title: pushTarget.title,
      category: pushTarget.category,
      maxPoints,
      period: Number(pushTarget.period),
      telemetry: payloadTelemetry,
      trigger,
      submission: previewComposed.doc.submission || 'paper',
      gradingMode: previewComposed.doc.gradingMode || 'full',
      sourceTool: previewComposed.toolKey,
      dueLabel: previewComposed.doc.dueDate || 'next class',
      latePenalty: previewComposed.doc.latePenalty || 'ten',
      parentSignature: Boolean(previewComposed.doc.parentSignature)
    });
    const rubricSummary = docRubric
      ? `${docRubric.rows.length} CRITERIA / ${docRubric.rows.reduce((n, row) => n + row.points, 0)} PTS`
      : null;
    onToast?.(
      `[PUSHED TO GRADEBOOK${digital ? ' + PORTAL' : ' (PAPER)'}`
      + ` · ${maxPoints} PTS`
      + (rubricSummary ? ` · RUBRIC (${rubricSummary})` : '')
      + (docTotalItems === 0 ? (digitalDocBlankScratch ? ' · BLANK + SCRATCH' : ' · BLANK PAPER = WASTE') : '')
      + (docVariance && docVariance.share >= 0.2 ? ` · SINGLE Q = ${Math.round(docVariance.share * 100)}%` : '')
      + ` · PANIC: ${telemetry.panic}`
      + ` · -${dollar(telemetry.totalCost)} BUDGET`
      + (trigger ? ' · NEW EMAIL' : '')
      + ']'
    );
    setPushTarget(null);
  };

  // TEXTBOOK reference (figure or formula) → SAVED LIBRARY (costs $0, one per item)
  const saveTextbookItem = (item) => {
    if (!item) return;
    if (library.some((entry) => entry.id === item.id)) {
      onToast?.('ALREADY IN SAVED LIBRARY');
      return;
    }
    onSaveToLibrary?.(item);
    const ref = item.textbookRef || {};
    const label = ref.type === 'formula'
      ? `FORMULA · ${ref.formulaName || item.title}`
      : ref.type === 'question'
        ? `QUESTION · ${String(ref.questionPrompt || item.title).slice(0, 40)}`
        : `FIGURE · ${ref.figureTitle || item.title}`;
    onToast?.(`TEXTBOOK ${label.toUpperCase()} SAVED TO LIBRARY`);
  };

  // TEXTBOOK → USE IN HANDOUT / SLIDES / QUIZ: prefill the target tool's
  // TOPIC with the active chapter, section, title, and page range, then open it.
  const useTextbookIn = (toolKey, link) => {
    const target = TOOLS[toolKey];
    if (!target || !link) return;
    const questionRef = link.question?.prompt
      ? ` | Question: ${link.question.prompt}${Array.isArray(link.question.choices) && link.question.choices.length ? ` [${link.question.choices.join(' ')}]` : ''} | Answer: ${link.question.answer}`
      : '';
    setPrompt(toolKey, `${link.topic}${questionRef}`.slice(0, 400));
    if (link.period != null && schedule.some((entry) => entry.period === link.period)) {
      setCoursePeriod(link.period);
    }
    setPreview(null);
    setBanner(null);
    setNotice(null);
    setView(toolKey);
    onToast?.(`TEXTBOOK → ${target.label} · ${link.pageRef}`);
  };

  const openLibraryItem = (item) => {
    if (item?.toolKey === 'vocab') {
      setVocabOpenDoc(item);
      setView('vocab');
      return;
    }
    if (item?.toolKey === 'book_assessment') {
      setBookClosetOpenDoc(item);
      setView('book_closet');
      return;
    }
    if (item?.toolKey === 'textbook') {
      // Saved textbook figures/formulas reopen the reader on their source section.
      setTextbookTarget({ ...(item.textbookRef || {}) });
      setView('textbook');
      return;
    }
    if (!TOOLS[item.toolKey]) {
      setView('library');
      return;
    }
    setPreview({ toolKey: item.toolKey, doc: item.doc, savedItem: item });
    setView(item.toolKey);
  };

  const activeTool = TOOLS[view];
  const isHandoutView = activeTool?.kind === 'handout';
  const isTextbookView = activeTool?.kind === 'textbook';
  const isVocabView = activeTool?.kind === 'vocab';
  const isBookClosetView = activeTool?.kind === 'book_closet';
  const isScienceLibraryView = view === 'science_textbook_library';
  const isScienceAssessmentView = view === 'science_assessment';
  const isHistoryLibraryView = view === 'history_textbook_library';
  const isHistoryAssessmentView = view === 'history_assessment';
  const prepItems = toolsIsQuiz(view)
    ? countItems(spec)
    : view === 'hw'
      ? specSum(hwSpec, ['drills', 'readingPages', 'reflections', 'multiPart', 'bonus'])
      : view === 'handout'
        ? specSum(handoutSpec, ['keyTerms', 'fillBlanks', 'practice', 'prompts'])
        : 0;

  return (
    <div className="no-scrollbar" style={(isHandoutView || isTextbookView || isVocabView || isBookClosetView || isScienceLibraryView || isScienceAssessmentView || isHistoryLibraryView || isHistoryAssessmentView) ? styles.tabLocked : styles.tab}>
      {/* Top bar */}
      {isHandoutView ? (
        <div style={styles.handoutHeader}>
          <button style={styles.backButton} onClick={() => { setPreview(null); setView('hub'); }}>&larr; BACK TO STUDIO</button>
          <div style={styles.handoutHeaderField}>
            <label style={styles.handoutHeaderLabel} htmlFor="handout-course-link">COURSE LINK</label>
            <select
              id="handout-course-link"
              style={styles.handoutHeaderSelect}
              value={String(coursePeriod)}
              onChange={(event) => setCoursePeriod(Number(event.target.value))}
            >
              {schedule.map((entry) => (
                <option key={entry.period} value={String(entry.period)}>
                  {entry.label.replace('—', '-')}{entry.teaching ? '' : ' (FREE)'}
                </option>
              ))}
            </select>
          </div>
          <div style={{ ...styles.handoutHeaderField, flex: '1 1 220px', minWidth: '160px' }}>
            <label style={styles.handoutHeaderLabel} htmlFor="handout-topic">TOPIC</label>
            <input
              id="handout-topic"
              style={styles.handoutHeaderInput}
              value={prompts.handout || ''}
              onChange={(event) => setPrompt('handout', event.target.value)}
            />
          </div>
          <div style={styles.handoutHeaderMeta}>
            <span style={styles.courseTag}>{SUBJECT_TAG[subjectKey]}</span>
            <span style={styles.courseLayout}>{`LAYOUT: ${layout.toUpperCase()}`}</span>
          </div>
        </div>
      ) : (isTextbookView || isVocabView || isBookClosetView || isScienceLibraryView || isScienceAssessmentView || isHistoryLibraryView || isHistoryAssessmentView) ? null : (
        <div style={styles.topBar}>
          {activeTool ? (
            <button style={styles.backButton} onClick={() => { setPreview(null); setView('hub'); }}>&larr; BACK TO STUDIO</button>
          ) : (
            <span style={styles.hubTitle}>STUDIO <span style={styles.hubVersion}>&mdash; MATERIAL FOUNDRY</span></span>
          )}
          {view === 'library' && <span style={styles.libCountChip}>{`${library.length} SAVED ITEM${library.length === 1 ? '' : 'S'}`}</span>}
          <span style={styles.topHint}>ASSIGNMENT APP · BUILD 0.5</span>
        </div>
      )}

      {view === 'hub' && (
        <div style={styles.hub}>
          <div style={styles.hubGrid}>
            {TOOL_ORDER.filter((key) => !TOOLS[key].hiddenInHub && !(key === 'vocab' && subjectKey !== 'english') && !(key === 'book_closet' && subjectKey !== 'english') && !(key === 'textbook' && !isScienceSubject) && !(key === 'history_textbook' && subjectKey !== 'social')).map((key) => {
              const hovered = hoverCard === key;
              return (
                <button
                  key={key}
                  style={{ ...styles.hubCard, ...(hovered ? styles.hubCardHover : null) }}
                  onMouseEnter={() => setHoverCard(key)}
                  onMouseLeave={() => setHoverCard((current) => (current === key ? null : current))}
                  onFocus={() => setHoverCard(key)}
                  onBlur={() => setHoverCard((current) => (current === key ? null : current))}
                  onClick={() => {
                    setPreview(null);
                    setBanner(null);
                    if (key === 'textbook') {
                      setTextbookTarget(null);
                      setScienceTextbookOpenedFromLibrary(false);
                      setScienceAssessmentCourse(null);
                      setView('science_textbook_library');
                      return;
                    }
                    if (key === 'history_textbook') {
                      setTextbookTarget(null);
                      setHistoryTextbookOpenedFromLibrary(false);
                      setHistoryAssessmentCourse(null);
                      setView('history_textbook_library');
                      return;
                    }
                    if (key === 'vocab') setVocabOpenDoc(null);
                    if (key === 'book_closet') setBookClosetOpenDoc(null);
                    setView(key);
                  }}
                >
                  <span style={{ ...styles.hubIcon, ...(hovered ? styles.hubIconHover : null) }}>
                    <RetroStudioIcon kind={TOOLS[key].icon} size={52} style={hovered ? styles.hubIconSvgHover : null} />
                  </span>
                  <span style={styles.hubLabel}>{TOOLS[key].label}</span>
                  <span style={styles.hubSub}>{TOOLS[key].sub}</span>
                </button>
              );
            })}
            {(() => {
              const hovered = hoverCard === 'library';
              return (
                <button
                  style={{ ...styles.hubCard, ...(hovered ? styles.hubCardHover : null) }}
                  onMouseEnter={() => setHoverCard('library')}
                  onMouseLeave={() => setHoverCard((current) => (current === 'library' ? null : current))}
                  onFocus={() => setHoverCard('library')}
                  onBlur={() => setHoverCard((current) => (current === 'library' ? null : current))}
                  onClick={() => { setPreview(null); setView('library'); }}
                >
                  <span style={{ ...styles.hubIcon, ...(hovered ? styles.hubIconHover : null) }}>
                    <RetroStudioIcon kind="library" size={52} style={hovered ? styles.hubIconSvgHover : null} />
                  </span>
                  <span style={styles.hubBadge}>{library.length}</span>
                  <span style={styles.hubLabel}>SAVED LIBRARY</span>
                  <span style={styles.hubSub}>Every material you generated &amp; kept</span>
                </button>
              );
            })()}
          </div>
          <div style={styles.hubFooter}>
            EVERY TOOL: QUICK PRESETS + LIVE COUNTERS &middot; AI DRAFTS PASS THE ADMIN CONTENT FILTER FIRST
          </div>
        </div>
      )}

      {view === 'library' && (
        <div style={styles.libraryPane}>
          {library.length === 0 ? (
            <div style={styles.emptyPane}>LIBRARY EMPTY — MAKE SOMETHING AND PRESS PUBLISH OR SAVE TO LIBRARY</div>
          ) : library.map((item) => (
            <div key={item.id} style={styles.libRow}>
              <span style={styles.libBox}>{TOOLS[item.toolKey]?.box || (item.toolKey === 'book_assessment' ? TOOLS.book_closet.box : '[?]')}</span>
              <span style={styles.libKind}>{item.kindLabel}</span>
              <span style={styles.libTitle}>{item.title}</span>
              <span style={styles.libMeta}>
                {item.points ? `/${item.points} PTS · ` : ''}{item.source === 'textbook' ? 'TEXTBOOK' : item.source === 'ai' ? 'AI' : 'OFFLINE'}
              </span>
              <button style={styles.libOpen} onClick={() => openLibraryItem(item)}>OPEN</button>
              {TOOLS[item.toolKey]?.pushDefaultCategory && (
                <button style={styles.libPush} onClick={() => openLibraryItem(item)} title="Open, then use PUSH TO GRADEBOOK">
                  OPEN+GRADE
                </button>
              )}
              <button style={styles.libDelete} onClick={() => onDeleteLibraryItem?.(item.id)}>DEL</button>
            </div>
          ))}
        </div>
      )}

      {view === 'vocab' && subjectKey === 'english' && (
        <VocabListsStudio
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onBackToHub={() => { setPreview(null); setVocabOpenDoc(null); setView('hub'); }}
          openDoc={vocabOpenDoc}
          bookVocab={vocabBookPayload}
        />
      )}

      {view === 'book_closet' && subjectKey === 'english' && (
        <BookClosetStudio
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onBackToHub={() => { setPreview(null); setBookClosetOpenDoc(null); setView('hub'); }}
          openDoc={bookClosetOpenDoc}
          onSendToVocabLists={(bookId, unitId, vocab) => {
            setVocabBookPayload({ bookId, unitId, vocab });
            setView('vocab');
            onToast?.(`SENT ${vocab?.length || 0} TERMS FROM ${bookId} → VOCAB LISTS`);
          }}
        />
      )}

      {view === 'science_textbook_library' && isScienceSubject && (
        <ScienceTextbookLibrary
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onBackToHub={() => { setView('hub'); }}
          onOpenTextbook={(course) => {
            setTextbookTarget({ subject: course.subject, courseId: course.courseId });
            setScienceTextbookOpenedFromLibrary(true);
            setView('textbook');
          }}
          onBuildAssessment={(course) => {
            setScienceAssessmentCourse(course);
            setView('science_assessment');
          }}
        />
      )}

      {view === 'science_assessment' && scienceAssessmentCourse && isScienceSubject && (
        <ScienceAssessmentStudio
          subject={scienceAssessmentCourse.subject}
          courseId={scienceAssessmentCourse.courseId}
          course={scienceAssessmentCourse}
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onClose={() => {
            setScienceAssessmentCourse(null);
            setView('science_textbook_library');
          }}
        />
      )}

      {view === 'history_textbook_library' && (
        <HistoryTextbookLibrary
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onBackToHub={() => { setView('hub'); }}
          onOpenTextbook={(course) => {
            setTextbookTarget({ subject: course.subject, courseId: course.courseId, course });
            setHistoryTextbookOpenedFromLibrary(true);
            setView('textbook');
          }}
          onBuildAssessment={(course) => {
            setHistoryAssessmentCourse(course);
            setView('history_assessment');
          }}
        />
      )}

      {view === 'history_assessment' && historyAssessmentCourse && (
        <HistoryAssessmentStudio
          subject={historyAssessmentCourse.subject}
          courseId={historyAssessmentCourse.courseId}
          course={historyAssessmentCourse}
          schedule={schedule}
          activePeriod={activePeriod}
          coursePeriod={coursePeriod}
          budget={budget}
          schoolType={schoolType}
          onSaveToLibrary={onSaveToLibrary}
          onToast={onToast}
          onClose={() => {
            setHistoryAssessmentCourse(null);
            setView('history_textbook_library');
          }}
        />
      )}

      {activeTool && view !== 'vocab' && view !== 'book_closet' && (
        <ToolWorkspace
          tool={activeTool}
          schoolType={schoolType}
          prompt={prompts[view] || ''}
          onPrompt={(value) => setPrompt(view, value)}
          pending={pending === view}
          banner={banner?.toolKey === view ? banner : null}
          preview={previewComposed}
          onPreset={(preset) => runTool(view, preset)}
          onStartBlank={() => startBlank(view)}
          prepItems={prepItems}
          notice={notice}
          onSave={saveCurrent}
          onPublish={publishCurrent}
          onOpenPush={openPushModal}
          onBackToHub={() => {
            setPreview(null);
            setTextbookTarget(null);
            setScienceTextbookOpenedFromLibrary(false);
            setHistoryTextbookOpenedFromLibrary(false);
            setView('hub');
          }}
          // course linking
          schedule={schedule}
          coursePeriod={coursePeriod}
          onCoursePeriod={setCoursePeriod}
          subjectKey={subjectKey}
          layout={layout}
          // steam-sim tone controls
          controls={controls}
          onSetControl={setControl}
          // dedicated per-category specs (quiz keeps the shared exam spec)
          spec={spec}
          onSetSpecKey={setSpecKey}
          onPatchSpec={patchSpec}
          onSetExtra={setExtraCount}
          quizAllocated={toolsIsQuiz(view) ? blueprintTotalPoints(spec) : null}
          docTotal={preview?.doc ? (previewComposed?.doc?.totalPoints ?? null) : null}
          handoutSpec={handoutSpec}
          hwSpec={hwSpec}
          slidesSpec={slidesSpec}
          onPatchCategorySpec={(patch) => setCategorySpec(view, patch)}
          // blueprint telemetry + cost/waste meter
          telemetry={telemetry}
          budget={budget}
          // preview editing
          onPatch={patchPreview}
          onCommitEdit={commitEdit}
          // TEXTBOOK reader wiring
          library={library}
          activePeriod={activePeriod}
          textbookTarget={textbookTarget}
          onBackToLibrary={scienceTextbookOpenedFromLibrary || historyTextbookOpenedFromLibrary ? () => {
            const toScience = scienceTextbookOpenedFromLibrary;
            setScienceTextbookOpenedFromLibrary(false);
            setHistoryTextbookOpenedFromLibrary(false);
            setView(toScience ? 'science_textbook_library' : 'history_textbook_library');
          } : undefined}
          onSaveTextbookItem={saveTextbookItem}
          onUseTextbookIn={useTextbookIn}
          onToast={onToast}
        />
      )}

      {/* PUSH TO GRADEBOOK modal */}
      {/* PLAN CARD — editable blueprint before the builders run */}
      {planCard && (
        <div style={styles.modalOverlay}>
          <div className="no-scrollbar" style={styles.planCard}>
            <div style={styles.planCardHead}>BLUEPRINT — REVIEW, EDIT, APPROVE</div>
            <div style={styles.planRow}>
              <input
                style={{ ...styles.planInput, ...styles.planTitleInput }}
                value={planCard.title}
                maxLength={60}
                onChange={(event) => setPlanCard({ ...planCard, title: event.target.value })}
              />
            </div>
            <div style={styles.planRow}>
              <select
                style={styles.planInput}
                value={planCard.type}
                onChange={(event) => setPlanCard({ ...planCard, type: event.target.value })}
              >
                <option value="quiz">QUIZ / TEST</option>
                <option value="hw">HOMEWORK</option>
                <option value="handout">HANDOUT / DOC</option>
                <option value="slides">SLIDES DECK</option>
              </select>
              <select
                style={styles.planInput}
                value={planCard.mode}
                onChange={(event) => setPlanCard({ ...planCard, mode: event.target.value })}
              >
                <option value="PAPER">PAPER</option>
                <option value="DIGITAL">DIGITAL</option>
              </select>
              <label style={styles.planPtsLabel}>
                {'TOTAL PTS '}
                <input
                  type="number"
                  min="0"
                  max="1000"
                  style={styles.planPtsInput}
                  value={planCard.totalPoints}
                  onChange={(event) => setPlanCard({ ...planCard, totalPoints: Math.max(0, Math.min(1000, Number(event.target.value) || 0)) })}
                />
              </label>
            </div>
            <div style={styles.planItemsHead}>{`ITEMS — ${planCard.items.length} · EDIT NOTES + POINTS (1:1 COUNT LOCKED AT BUILD)`}</div>
            <div className="no-scrollbar" style={styles.planItems}>
              {planCard.items.map((item, index) => (
                <div key={index} style={styles.planItem}>
                  <span style={styles.planItemNo}>{`Q${item.number}`}</span>
                  <input
                    style={{ ...styles.planInput, ...styles.planItemKind }}
                    value={item.kind}
                    maxLength={16}
                    onChange={(event) => setPlanCard({ ...planCard, items: planCard.items.map((row, i) => (i === index ? { ...row, kind: event.target.value } : row)) })}
                  />
                  <input
                    style={{ ...styles.planInput, ...styles.planItemNote }}
                    value={item.notes || item.topic}
                    maxLength={80}
                    placeholder="WHAT ITEM N COVERS..."
                    onChange={(event) => setPlanCard({ ...planCard, items: planCard.items.map((row, i) => (i === index ? { ...row, notes: event.target.value } : row)) })}
                  />
                  <input
                    type="number"
                    min="0"
                    style={{ ...styles.planInput, ...styles.planItemPts }}
                    value={item.points}
                    onChange={(event) => setPlanCard({ ...planCard, items: planCard.items.map((row, i) => (i === index ? { ...row, points: Math.max(0, Math.round(Number(event.target.value) || 0)) } : row)) })}
                  />
                </div>
              ))}
            </div>
            <div style={styles.planRefine}>
              <input
                style={styles.planInput}
                value={planNote}
                maxLength={120}
                placeholder="REVISION INSTRUCTION"
                onChange={(event) => setPlanNote(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter' && !planPending) refinePlanCard(); }}
              />
              <button style={styles.planRefineBtn} disabled={planPending} onClick={refinePlanCard}>REFINE</button>
            </div>
            <div style={styles.planActions}>
              <button style={styles.planCancel} onClick={() => setPlanCard(null)}>CANCEL</button>
              <button style={styles.planApprove} disabled={planPending} onClick={approvePlan}>APPROVE &amp; BUILD</button>
            </div>
          </div>
        </div>
      )}

      {pushTarget && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalTitle}>PUSH TO GRADEBOOK</div>
            <div style={styles.modalBlurb}>
              ADDS A NEW GRADED COLUMN TO THE GRADEBOOK FOR THE PERIOD + CATEGORY YOU PICK.
              &nbsp;<span style={{
                color: telemetry.overBudget ? '#ff5a5a' : '#f6d365'
              }}>{`TOTAL COST: -${dollar(telemetry.totalCost)} · BUDGET AFTER: ${telemetry.overBudget ? 'NEGATIVE' : dollar(telemetry.budgetAfter)} · GRADING: -${telemetry.sanityCost} SANITY`}</span>
            </div>

            <label style={styles.fieldLabel}>PERIOD</label>
            <select
              style={styles.select}
              value={String(pushTarget.period)}
              onChange={(event) => {
                const period = Number(event.target.value);
                const categories = Object.values(syllabi?.[period]?.categories || {}).map((cat) => cat.label);
                setPushTarget((current) => ({
                  ...current,
                  period,
                  category: categories.includes(current.category) ? current.category : (categories[0] || current.category)
                }));
              }}
            >
              {teachingPeriods.map((period) => (
                <option key={period} value={String(period)}>{`P${period}`}</option>
              ))}
            </select>

            <label style={styles.fieldLabel}>CATEGORY (FROM THIS PERIOD'S SYLLABUS)</label>
            <select
              style={styles.select}
              value={String(pushTarget.category)}
              onChange={(event) => setPushTarget((current) => ({ ...current, category: event.target.value }))}
            >
              {(Object.values(syllabi?.[pushTarget.period]?.categories || {}).map((cat) => cat.label)).map((label) => (
                <option key={label} value={label}>{label.toUpperCase()}</option>
              ))}
            </select>

            <label style={styles.fieldLabel}>MAX POINTS</label>
            <input
              type="number"
              min="1"
              max="500"
              style={styles.pointsInput}
              value={pushTarget.maxPoints}
              onFocus={(event) => event.target.select()}
              onChange={(event) => setPushTarget((current) => ({ ...current, maxPoints: event.target.value }))}
            />

            <div style={styles.modalActions}>
              <button style={styles.modalCancel} onClick={() => setPushTarget(null)}>CANCEL</button>
              <button style={styles.modalOk} onClick={confirmPush}>PUSH &amp; CHARGE BUDGET</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tool workspace: course link → presets + live spec + controls + preview/publish.
// ---------------------------------------------------------------------------

function ToolWorkspace({
  tool,
  prompt,
  onPrompt,
  pending,
  banner,
  preview,
  onPreset,
  onStartBlank,
  prepItems,
  notice,
  onSave,
  onPublish,
  onOpenPush,
  onBackToHub,
  schedule,
  coursePeriod,
  onCoursePeriod,
  subjectKey,
  layout,
  controls,
  onSetControl,
  spec,
  onSetSpecKey,
  onPatchSpec,
  onSetExtra,
  quizAllocated,
  docTotal,
  handoutSpec,
  hwSpec,
  slidesSpec,
  onPatchCategorySpec,
  telemetry,
  budget,
  onPatch,
  onCommitEdit,
  schoolType,
  library,
  activePeriod,
  textbookTarget,
  onBackToLibrary,
  onSaveTextbookItem,
  onUseTextbookIn,
  onToast
}) {
  const [previewOpen, setPreviewOpen] = useState(false);

  // SECTION ORDER (quiz): the paper's parts as a drag list. Reordering
  // patches spec.sectionOrder — the spec builder lays parts out in that order.
  const [sectionDragIndex, setSectionDragIndex] = useState(null);

  // TEXTBOOK — real zero-scroll 2-column RETRO-OS reader (curriculum data +
  // CRT figures + reuse hooks), registered per subject/course in textbooks/.
  if (tool.kind === 'textbook') {
    return (
      <TextbookView
        schedule={schedule}
        activePeriod={activePeriod}
        library={library}
        focus={textbookTarget}
        budget={budget}
        schoolType={schoolType}
        onBackToHub={onBackToHub}
        onBackToLibrary={onBackToLibrary}
        onSaveToLibrary={onSaveTextbookItem}
        onUseIn={onUseTextbookIn}
        onToast={onToast}
      />
    );
  }

  // LAB SHEET (preset + archetype) rides only on science courses.
  const isScienceSubject = isInScienceCourse(String(subjectKey));
  const visiblePresets = tool.kind === 'handout'
    ? tool.presets.filter((preset) => preset.id !== 'lab' || isScienceSubject)
    : tool.presets;

  if (tool.kind === 'handout') {
    return (
      <HandoutWorkspace
        tool={tool}
        pending={pending}
        banner={banner}
        preview={preview}
        onPreset={onPreset}
        onStartBlank={onStartBlank}
        prepItems={prepItems}
        notice={notice}
        onSave={onSave}
        onPublish={onPublish}
        onOpenPush={onOpenPush}
        onBackToHub={onBackToHub}
        subjectKey={subjectKey}
        visiblePresets={visiblePresets}
        handoutSpec={handoutSpec}
        onPatchCategorySpec={onPatchCategorySpec}
        docTotal={docTotal}
        telemetry={telemetry}
        budget={budget}
        previewOpen={previewOpen}
        setPreviewOpen={setPreviewOpen}
        onPatch={onPatch}
        onCommitEdit={onCommitEdit}
        schoolType={schoolType}
      />
    );
  }

  const quizSection = (() => {
    if (tool.kind !== 'quiz') return null;
    const SECTION_TYPE_META = {
      mc: 'MCQ (MULTIPLE CHOICE)', tf: 'TRUE / FALSE', fill: 'FILL-IN / TERMS',
      multiPart: 'MULTI-PART / CHALLENGE', frq: 'FRQ (SHORT ANSWER)', essay: 'ESSAYS / DBQs',
      bonus: 'BONUS / EXTRA CREDIT', hidden: 'HIDDEN BACK-PAGE FRQ', scratch: 'SCRATCH WORK'
    };
    // Exact same active parts the spec builder prints — zero-count types never
    // appear in the drag list or the stored sectionOrder.
    const active = activeSections(spec);
    const activeIds = active.map((part) => part.id);
    const byId = Object.fromEntries(active.map((part) => [part.id, part]));
    const requested = Array.isArray(spec.sectionOrder) ? spec.sectionOrder.filter((id) => activeIds.includes(id)) : [];
    const order = requested.length ? [...requested, ...activeIds.filter((id) => !requested.includes(id))] : activeIds;
    return {
      isCustom: requested.length > 0,
      rows: order.map((id) => ({
        ...byId[id],
        label: SECTION_TYPE_META[id] || ((findExtraType(id)?.label || id) + '').toUpperCase()
      }))
    };
  })();
  const reorderSections = (dropIndex) => {
    if (sectionDragIndex === null || sectionDragIndex === dropIndex || !quizSection) { setSectionDragIndex(null); return; }
    const ids = quizSection.rows.map((row) => row.id);
    const [moved] = ids.splice(sectionDragIndex, 1);
    ids.splice(dropIndex, 0, moved);
    setSectionDragIndex(null);
    onPatchSpec({ sectionOrder: ids });
  };
  return (
    <div className="no-scrollbar" style={styles.workspace}>
      <div style={styles.toolCol}>
        {preview?.specStale && (
          <div style={styles.specStale}>SPEC CHANGED — THIS DRAFT HOLDS YOUR EDITS. HIT A PRESET TO RE-FORM.</div>
        )}
        {/* Period / course selector */}
        <div style={styles.panel}>
          <div style={styles.panelTitle}>COURSE LINK</div>
          <select
            style={styles.courseSelect}
            value={String(coursePeriod)}
            onChange={(event) => onCoursePeriod(Number(event.target.value))}
          >
            {schedule.map((entry) => (
              <option key={entry.period} value={String(entry.period)}>
                {entry.label.replace('—', '-')}{entry.teaching ? '' : ' (FREE)'}
              </option>
            ))}
          </select>
          <div style={styles.courseMeta}>
            <span style={styles.courseTag}>{SUBJECT_TAG[subjectKey]}</span>
            <span style={styles.courseLayout}>{`LAYOUT: ${layout.toUpperCase()}`}</span>
          </div>
        </div>

        {/* Presets + prompt */}
        <div style={styles.panel}>
          <div style={styles.panelTitle}>{tool.label}</div>
          <div style={styles.panelSub}>{tool.sub}</div>

          <div style={styles.prepTagRow}>
            <span style={styles.prepTag}>{`PREP WINDOW · ${prepItems} ITEM${prepItems === 1 ? '' : 'S'} QUEUED`}</span>
            {prepItems === 0 ? <span style={styles.prepTagBlank}>BLANK SLATE — 0 ITEMS</span> : null}
          </div>
          <div style={styles.quickLabel}>QUICK PRESETS — ONE CLICK, NO TYPING</div>
          <div style={styles.presetRow}>
            {visiblePresets.map((preset) => (
              <button key={preset.id} style={styles.presetButton} disabled={pending} onClick={() => onPreset(preset)}>
                {pending ? '...' : preset.label}
              </button>
            ))}
            <button style={styles.startBlankButton} disabled={pending} onClick={onStartBlank} title="RESET EVERY COUNTER TO 0 — LITERAL BLANK PAPER">
              START BLANK
            </button>
          </div>

          <div style={styles.quickLabel}>TOPIC</div>
          <div style={styles.promptRow}>
            <input
              style={styles.promptInput}
              value={prompt}
              placeholder="TOPIC"
              onChange={(event) => onPrompt(event.target.value)}
            />
          </div>

          {banner && <div style={styles.blockBanner}>{FILTER_BLOCKED_BANNER}</div>}
          {pending && <div style={styles.pendingLine}>PRESSING THE LAMINATOR&hellip;</div>}
          {notice && !pending && (
            <div style={{ ...styles.noticeChip, ...(notice.tone === 'bad' ? { color: '#ff5a5a', borderColor: '#7a2020' } : {}) }}>
              {notice.text}
            </div>
          )}
        </div>

        {/* Category-specific spec builders */}
        {tool.kind === 'quiz' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>QUESTION SPEC</div>
            <ChipGroup
              label="PAPER KIND"
              options={QUIZ_KINDS.map(({ id, label }) => ({ id, label }))}
              value={spec.quizKind || 'quiz'}
              onChange={(id) => {
                const kindPreset = QUIZ_KINDS.find((entry) => entry.id === id);
                onPatchSpec({ ...(kindPreset?.specPatch || {}), quizKind: id });
              }}
            />
            {(spec.quizKind || 'quiz') === 'custom' && (
              <div style={styles.promptRow}>
                <input
                  style={styles.promptInput}
                  maxLength={28}
                  value={spec.quizName || ''}
                  placeholder="NAME YOUR OWN KIND"
                  onChange={(event) => onSetSpecKey('quizName', event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Enter') event.preventDefault(); }}
                />
              </div>
            )}
            <PointsModeRow
              label="TOTAL POINTS (1–1000)"
              total={spec.totalPoints}
              mode={spec.distribution}
              allocated={spec.distribution === 'custom' ? quizAllocated : null}
              docTotal={docTotal}
              onTotal={(value) => onSetSpecKey('totalPoints', clampTotalPoints(value, spec.totalPoints || 50))}
              onMode={(mode) => onPatchSpec({ distribution: mode })}
            />
            <ControlGroup
              label="DIFFICULTY TONE"
              options={CONTROL_OPTIONS.difficulty}
              value={controls.difficulty}
              onChange={(id) => onSetControl('difficulty', id)}
            />
            <Counter label="MCQ" value={spec.mc} onChange={(v) => onSetSpecKey('mc', v)} hint={TYPE_META.mc} />
            <ChoiceRow value={spec.mcChoices} onChange={(v) => onSetSpecKey('mcChoices', v)} />
            <ControlGroup
              label="MC ANSWER FORMAT"
              options={[
                { id: 'bubble', label: 'BUBBLE IN' },
                { id: 'circle', label: 'CIRCLE IN' }
              ]}
              value={spec.answerFormat || 'bubble'}
              onChange={(id) => onSetSpecKey('answerFormat', id)}
            />
            <Counter label="VOCAB LIST / MATCHING" value={spec.extraCounts?.vocabMatching || 0} onChange={(v) => onSetExtra('vocabMatching', v)} hint={{ min: 0, max: 50 }} />
            <Counter label="BELL RINGER / EXIT TICKET" value={spec.extraCounts?.bellRinger || 0} onChange={(v) => onSetExtra('bellRinger', v)} hint={{ min: 0, max: 20 }} />
            {(extraTypesFor(subjectKey) || []).map((extra) => (
              <Counter
                key={extra.id}
                label={extra.label}
                value={spec.extraCounts?.[extra.id] || 0}
                onChange={(v) => onSetExtra(extra.id, v)}
                hint={{ min: 0, max: 30 }}
              />
            ))}
            {subjectKey === 'math' && (
              <button style={{ ...styles.chip, ...(spec.calculatorAllowed ? styles.chipActiveShort : {}), marginTop: '6px' }} onClick={() => onPatchSpec({ calculatorAllowed: !spec.calculatorAllowed })}>
                {`CALCULATOR ALLOWED: ${spec.calculatorAllowed ? 'ON' : 'OFF'}`}
              </button>
            )}
            <Counter label="TRUE / FALSE" value={spec.tf} onChange={(v) => onSetSpecKey('tf', v)} hint={TYPE_META.tf} />
            <Counter label="FILL-IN / TERMS" value={spec.fill} onChange={(v) => onSetSpecKey('fill', v)} hint={TYPE_META.fill} />
            <Counter label="FRQ (SHORT ANSWER)" value={spec.frq} onChange={(v) => onSetSpecKey('frq', v)} hint={TYPE_META.frq} />
            <Counter label="MULTI-PART / CHALLENGE" value={spec.multiPart || 0} onChange={(v) => onSetSpecKey('multiPart', v)} hint={TYPE_META.multiPart} />
            <Counter label="ESSAYS / DBQs" value={spec.essay} onChange={(v) => onSetSpecKey('essay', v)} hint={TYPE_META.essay} />

            <div style={styles.panelTitle}>&#9203; TIME &amp; PAPER</div>
            <div style={styles.timeRow}>
              <input
                type="range" min="5" max="180" step="5"
                style={styles.timeSlider}
                value={spec.timeLimit}
                onChange={(event) => onSetSpecKey('timeLimit', Number(event.target.value))}
              />
              <span style={{
                ...styles.timeValue,
                color: telemetry.timePressure === 'red' ? '#ff5a5a' : telemetry.timePressure === 'amber' ? '#f6d365' : '#39FF14',
                borderColor: telemetry.timePressure === 'red' ? '#ff5a5a' : telemetry.timePressure === 'amber' ? '#7a5f1d' : '#2f6f2f'
              }}>
                {`TIME ${spec.timeLimit}M`}
              </span>
              <button
                style={{ ...styles.chip, ...(spec.doubleSided ? styles.chipActiveShort : {}) }}
                onClick={() => onPatchSpec({ doubleSided: !spec.doubleSided })}
              >
                {`2-SIDED ${spec.doubleSided ? 'ON' : 'OFF'}`}
              </button>
            </div>
            {(telemetry.timePressure === 'red' || telemetry.timePressure === 'amber') && (
              <div style={styles.timeWarn}>
                {telemetry.timePressure === 'red'
                  ? `UNREALISTIC: ${telemetry.timeNeeded}M NEEDED — THEY WILL RUN OUT OF CLOCK.`
                  : `TIGHT: NEEDS ~${telemetry.timeNeeded}M FOR THIS COUNT.`}
              </div>
            )}

            <div style={styles.panelTitle}>MODIFIERS / EXTREME TOGGLES</div>
            <div style={styles.modifierRow}>
              <button style={{ ...styles.chip, ...(spec.partialCredit ? styles.chipActive : {}) }} onClick={() => onPatchSpec({ partialCredit: !spec.partialCredit })}>
                {`PARTIAL CREDIT ${spec.partialCredit ? 'ON' : 'OFF'}`}
              </button>
              <button
                style={{ ...styles.chip, ...(spec.guessingPenalty ? styles.chipDanger : {}) }}
                onClick={() => onPatchSpec({ guessingPenalty: !spec.guessingPenalty })}
              >
                {spec.guessingPenalty ? 'GUESSING PENALTY -0.25' : 'GUESSING PENALTY NONE'}
              </button>
              <button style={{ ...styles.chip, ...(spec.extraCredit ? styles.chipActive : {}) }} onClick={() => onPatchSpec({ extraCredit: !spec.extraCredit })}>
                {`EXTRA CREDIT ${spec.extraCredit ? 'ON' : 'OFF'}`}
              </button>
            </div>
            {/* Separate extra-credit add control — bonus items only exist when the toggle is ON */}
            {spec.extraCredit && (
              <div style={styles.scratchRow}>
                <Counter
                  label="BONUS / EXTRA CREDIT (SEPARATE PART)"
                  value={spec.bonus || 0}
                  onChange={(v) => onSetSpecKey('bonus', v)}
                  hint={TYPE_META.bonus}
                />
                {spec.bonus > 0 && (
                  <Counter
                    label="BONUS PTS EACH"
                    value={spec.points?.bonus ?? 2}
                    onChange={(v) => onPatchSpec({ points: { ...(spec.points || {}), bonus: v } })}
                    hint={{ min: 1, max: 10 }}
                  />
                )}
              </div>
            )}
            <ControlGroup
              label="OPEN NOTE / EXTRA CREDIT"
              options={CONTROL_OPTIONS.openNote}
              value={controls.openNote}
              onChange={(id) => onSetControl('openNote', id)}
            />
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...(spec.scratchWork ? styles.chipActiveShort : {}) }} onClick={() => onPatchSpec({ scratchWork: !spec.scratchWork })}>
                {`SCRATCH WORK ${spec.scratchWork ? 'ON' : 'OFF'}`}
              </button>
              <Counter label="EXTRA BLANK PAGES" value={spec.scratchPages || 0} onChange={(v) => onPatchSpec({ scratchPages: v })} hint={{ min: 0, max: 10 }} />
            </div>
            <PageModeRow pageMode={spec.pageMode} customPages={spec.customPages ?? 1} onPatch={onPatchSpec} />
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...((spec.blankHeader !== false) ? styles.chipActiveShort : {}) }} onClick={() => onPatchSpec({ blankHeader: !(spec.blankHeader !== false) })}>
                {`BLANK HEADER ${spec.blankHeader !== false ? 'ON' : 'OFF'}`}
              </button>
              <button style={{ ...styles.chip, ...(spec.blankScratch ? styles.chipActiveShort : {}) }} onClick={() => onPatchSpec({ blankScratch: !spec.blankScratch })}>
                {`BLANK PAGES = SCRATCH PAPER ${spec.blankScratch ? 'ON' : 'OFF (PURE WASTE)'}`}
              </button>
            </div>
            {/* SECTION ORDER — drag the parts into the paper flow you want */}
            {quizSection && (
              <div style={styles.sectionOrderBlock}>
                <div style={styles.panelTitle}>&#8597; SECTION ORDER — DRAG TO REARRANGE THE PAPER</div>
                <div style={styles.sectionOrderRows}>
                  {quizSection.rows.length === 0 && (
                    <span style={styles.sectionOrderEmpty}>START BLANK OR SET A COUNTER — NOTHING TO ORDER YET</span>
                  )}
                  {quizSection.rows.map((row, index) => (
                    <div
                      key={row.id}
                      draggable
                      onDragStart={(event) => { event.dataTransfer.effectAllowed = 'move'; setSectionDragIndex(index); }}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => { event.preventDefault(); reorderSections(index); }}
                      onDragEnd={() => setSectionDragIndex(null)}
                      style={{
                        ...styles.sectionOrderRow,
                        ...(sectionDragIndex === index ? styles.sectionOrderRowActive : {})
                      }}
                    >
                      <span style={styles.sectionOrderHandle}>{'⠿'}</span>
                      <span style={styles.sectionOrderIndex}>{`${index + 1}.`}</span>
                      <span style={styles.sectionOrderLabel}>{row.label}</span>
                      <span style={styles.sectionOrderCount}>
                        {row.isQuestion ? `${row.count} Q${row.count === 1 ? '' : 'S'}` : 'UNGRADED'}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={styles.sectionOrderFooter}>
                  <span>
                    {quizSection.isCustom
                      ? 'CUSTOM FLOW — THE PARTS PRINT EXACTLY IN THIS ORDER.'
                      : 'DEFAULT FLOW. DRAG A PART TO MOVE IT — MCQ SECOND, ESSAY FIRST, ETC.'}
                  </span>
                  {quizSection.isCustom && (
                    <button style={styles.chip} onClick={() => onPatchSpec({ sectionOrder: null })}>RESET ORDER</button>
                  )}
                </div>
              </div>
            )}
            <RubricEditor
              enabled={Boolean(spec.rubric)}
              rubricData={spec.rubricData}
              onToggle={() => onPatchSpec({ rubric: !spec.rubric })}
              onPatchData={(data) => onPatchSpec({ rubricData: data })}
            />
          </div>
        )}

        {tool.kind === 'handout' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>HANDOUT SPEC</div>
            <PointsModeRow
              label="TOTAL POINTS (1–1000)"
              total={handoutSpec.totalPoints ?? 10}
              mode={handoutSpec.distribution || 'custom'}
              allocated={null}
              docTotal={docTotal}
              onTotal={(value) => onPatchCategorySpec({ totalPoints: clampTotalPoints(value, 10) })}
              onMode={(mode) => onPatchCategorySpec({ distribution: mode })}
            />
            <ChipGroup
              label="LAYOUT ARCHETYPE"
              options={[
                { id: 'guided', label: 'GUIDED NOTES' }, { id: 'packet', label: 'READING PACKET' },
                // LAB SHEET needs a lab bench — science courses only.
                ...(isScienceSubject ? [{ id: 'lab', label: 'LAB SHEET' }] : []),
                { id: 'dbq', label: 'PRIMARY SOURCE DBQ' },
                { id: 'cornell', label: 'CORNELL NOTES' }
              ]}
              value={handoutSpec.archetype}
              onChange={(id) => onPatchCategorySpec({ archetype: id })}
            />
            {handoutSpec.archetype === 'lab' && !isScienceSubject && (
              <div style={styles.timeWarn}>LAB SHEET NEEDS A SCIENCE BENCH — PICK THE LAB PERIOD OR ANOTHER ARCHETYPE.</div>
            )}
            <ChipGroup
              label="READING / WORD DENSITY"
              options={[
                { id: 'skim', label: 'SKIM (100W)' }, { id: 'standard', label: 'STANDARD' },
                { id: 'dense', label: 'DENSE WALL (1200W+)' }
              ]}
              value={handoutSpec.wordDensity}
              onChange={(id) => onPatchCategorySpec({ wordDensity: id })}
            />
            <SliderRow
              label="BLANK / FILL-IN RATIO"
              min={0} max={100} step={10}
              value={handoutSpec.blankRatio}
              onChange={(value) => onPatchCategorySpec({ blankRatio: value })}
              display={`${handoutSpec.blankRatio}%${handoutSpec.blankRatio === 0 ? ' (ALL GIVEN)' : handoutSpec.blankRatio >= 100 ? ' (LITERALLY BLANK)' : ''}`}
            />
            <Counter label="DIAGRAMS / VISUALS" value={handoutSpec.diagramCount} onChange={(value) => onPatchCategorySpec({ diagramCount: value })} hint={{ min: 0, max: 6 }} />
            <Counter label="KEY TERMS / VOCAB SLOTS" value={handoutSpec.keyTerms} onChange={(v) => onPatchCategorySpec({ keyTerms: v })} hint={{ min: 0, max: 60 }} />
            <Counter label="FILL-IN-THE-BLANK NOTES" value={handoutSpec.fillBlanks} onChange={(v) => onPatchCategorySpec({ fillBlanks: v })} hint={{ min: 0, max: 100 }} />
            <Counter label="CHECK-IN / PRACTICE QUESTIONS" value={handoutSpec.practice} onChange={(v) => onPatchCategorySpec({ practice: v })} hint={{ min: 0, max: 40 }} />
            <Counter label="DISCUSSION / ANNOTATION PROMPTS" value={handoutSpec.prompts} onChange={(v) => onPatchCategorySpec({ prompts: v })} hint={{ min: 0, max: 15 }} />
            <Counter label="DIAGRAMS / VISUALS INCLUDED" value={handoutSpec.diagramCount} onChange={(v) => onPatchCategorySpec({ diagramCount: v })} hint={{ min: 0, max: 10 }} />
            {/* Separate extra-credit add control — only when the toggle is ON */}
            <button style={{ ...styles.chip, ...(handoutSpec.extraCredit ? styles.chipActiveShort : {}), marginTop: '6px' }} onClick={() => onPatchCategorySpec({ extraCredit: !handoutSpec.extraCredit })}>
              {`EXTRA CREDIT ${handoutSpec.extraCredit ? 'ON' : 'OFF'}`}
            </button>
            {handoutSpec.extraCredit && (
              <Counter label="EXTRA CREDIT CHALLENGES (SEPARATE PART)" value={handoutSpec.bonus || 0} onChange={(v) => onPatchCategorySpec({ bonus: v })} hint={{ min: 0, max: 20 }} />
            )}
            <ChipGroup
              label="FONT / READABILITY VIBE"
              options={[
                { id: 'clean', label: 'CLEAN ACADEMIC' }, { id: 'tiny', label: 'TINY 8PT (SAVES PAPER, TANKS MORALE)' },
                { id: 'handwritten', label: 'HANDWRITTEN MESS' }
              ]}
              value={handoutSpec.fontVibe}
              onChange={(id) => onPatchCategorySpec({ fontVibe: id })}
            />
            <button
              style={{ ...styles.chip, ...(handoutSpec.ungraded ? styles.chipActiveShort : {}), marginTop: '6px' }}
              onClick={() => onPatchCategorySpec({ ungraded: !handoutSpec.ungraded })}
            >
              {`UNGRADED REFERENCE HANDOUT: ${handoutSpec.ungraded ? 'ON (0 PTS)' : 'OFF'}`}
            </button>
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...(handoutSpec.scratchWork ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ scratchWork: !handoutSpec.scratchWork })}>
                {`SCRATCH WORK ${handoutSpec.scratchWork ? 'ON' : 'OFF'}`}
              </button>
              <Counter label="EXTRA BLANK PAGES" value={handoutSpec.scratchPages || 0} onChange={(v) => onPatchCategorySpec({ scratchPages: v })} hint={{ min: 0, max: 10 }} />
            </div>
            <PageModeRow pageMode={handoutSpec.pageMode} customPages={handoutSpec.customPages ?? 1} onPatch={onPatchCategorySpec} />
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...((handoutSpec.blankHeader !== false) ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankHeader: !(handoutSpec.blankHeader !== false) })}>
                {`BLANK HEADER ${handoutSpec.blankHeader !== false ? 'ON' : 'OFF'}`}
              </button>
              <button style={{ ...styles.chip, ...(handoutSpec.blankScratch ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankScratch: !handoutSpec.blankScratch })}>
                {`BLANK PAGES = SCRATCH PAPER ${handoutSpec.blankScratch ? 'ON' : 'OFF (PURE WASTE)'}`}
              </button>
            </div>
            <RubricEditor
              enabled={Boolean(handoutSpec.rubric)}
              rubricData={handoutSpec.rubricData}
              onToggle={() => onPatchCategorySpec({ rubric: !handoutSpec.rubric })}
              onPatchData={(data) => onPatchCategorySpec({ rubricData: data })}
            />
          </div>
        )}

        {tool.kind === 'hw' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>HOMEWORK SPEC</div>
            <ChipGroup
              label="ASSIGNMENT KIND"
              options={HW_KINDS.map(({ id, label }) => ({ id, label }))}
              value={hwSpec.workKind || 'hw'}
              onChange={(id) => {
                const kindPreset = HW_KINDS.find((entry) => entry.id === id);
                onPatchCategorySpec({ ...(kindPreset?.specPatch || {}), workKind: id });
              }}
            />
            {(hwSpec.workKind || 'hw') === 'custom' && (
              <div style={styles.promptRow}>
                <input
                  style={styles.promptInput}
                  maxLength={28}
                  value={hwSpec.workName || ''}
                  placeholder="NAME YOUR OWN KIND"
                  onChange={(event) => onPatchCategorySpec({ workName: event.target.value })}
                  onKeyDown={(event) => { if (event.key === 'Enter') event.preventDefault(); }}
                />
              </div>
            )}
            <PointsModeRow
              label="TOTAL POINTS (1–1000)"
              total={hwSpec.totalPoints ?? 20}
              mode={hwSpec.distribution || 'custom'}
              allocated={null}
              docTotal={docTotal}
              onTotal={(value) => onPatchCategorySpec({ totalPoints: clampTotalPoints(value, 20) })}
              onMode={(mode) => onPatchCategorySpec({ distribution: mode })}
            />
            <Counter label="DRILL / PRACTICE PROBLEMS" value={hwSpec.drills} onChange={(v) => onPatchCategorySpec({ drills: v })} hint={{ min: 0, max: 200 }} />
            <Counter label="READING PAGES ASSIGNED" value={hwSpec.readingPages} onChange={(v) => onPatchCategorySpec({ readingPages: v })} hint={{ min: 0, max: 150 }} />
            <Counter label="SHORT ANSWER / REFLECTIONS" value={hwSpec.reflections} onChange={(v) => onPatchCategorySpec({ reflections: v })} hint={{ min: 0, max: 30 }} />
            <Counter label="MULTI-PART / CHALLENGE" value={hwSpec.multiPart} onChange={(v) => onPatchCategorySpec({ multiPart: v })} hint={{ min: 0, max: 20 }} />
            {/* Separate extra-credit add control — only when the toggle is ON */}
            <button style={{ ...styles.chip, ...(hwSpec.extraCredit ? styles.chipActiveShort : {}), marginTop: '6px' }} onClick={() => onPatchCategorySpec({ extraCredit: !hwSpec.extraCredit })}>
              {`EXTRA CREDIT ${hwSpec.extraCredit ? 'ON' : 'OFF'}`}
            </button>
            {hwSpec.extraCredit && (
              <Counter label="BONUS / EXTRA CREDIT (SEPARATE PART)" value={hwSpec.bonus} onChange={(v) => onPatchCategorySpec({ bonus: v })} hint={{ min: 0, max: 10 }} />
            )}
            <ChipGroup
              label="DUE DATE WINDOW"
              options={[
                { id: 'tomorrow', label: 'TOMORROW (OVERNIGHT)' }, { id: '2days', label: '2 DAYS' },
                { id: 'week', label: 'END OF WEEK' }, { id: 'break', label: 'OVER BREAK (PURE EVIL)' }
              ]}
              value={hwSpec.dueDate}
              onChange={(id) => onPatchCategorySpec({ dueDate: id })}
            />
            <ChipGroup
              label="LATE PENALTY"
              options={[
                { id: 'none', label: 'NONE' }, { id: 'ten', label: '-10%/DAY' },
                { id: 'twentyfive', label: '-25%/DAY' }, { id: 'instant', label: 'INSTANT ZERO' }
              ]}
              value={hwSpec.latePenalty || 'ten'}
              onChange={(id) => onPatchCategorySpec({ latePenalty: id })}
            />
            <ChipGroup
              label="GRADING MODE"
              options={[
                { id: 'completion', label: 'COMPLETION CHECK' }, { id: 'spotcheck', label: 'SPOT-CHECK 1' },
                { id: 'full', label: 'FULL ACCURACY' }
              ]}
              value={hwSpec.gradingMode}
              onChange={(id) => onPatchCategorySpec({ gradingMode: id })}
            />
            <ChipGroup
              label="SUBMISSION METHOD"
              options={[
                { id: 'paper', label: 'PAPER (COSTS TONER)' }, { id: 'digital', label: 'DIGITAL ($0 COPY, CHEAT RISK)' }
              ]}
              value={hwSpec.submission}
              onChange={(id) => onPatchCategorySpec({ submission: id })}
            />
            <button
              style={{ ...styles.chip, ...(hwSpec.parentSignature ? styles.chipDanger : {}), marginTop: '8px' }}
              onClick={() => onPatchCategorySpec({ parentSignature: !hwSpec.parentSignature })}
            >
              {`PARENT SIGNATURE REQUIRED: ${hwSpec.parentSignature ? 'ON' : 'OFF'}`}
            </button>
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...(hwSpec.scratchWork ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ scratchWork: !hwSpec.scratchWork })}>
                {`SCRATCH WORK ${hwSpec.scratchWork ? 'ON' : 'OFF'}`}
              </button>
              <Counter label="EXTRA BLANK PAGES" value={hwSpec.scratchPages || 0} onChange={(v) => onPatchCategorySpec({ scratchPages: v })} hint={{ min: 0, max: 10 }} />
            </div>
            <PageModeRow pageMode={hwSpec.pageMode} customPages={hwSpec.customPages ?? 1} onPatch={onPatchCategorySpec} />
            <div style={styles.scratchRow}>
              <button style={{ ...styles.chip, ...((hwSpec.blankHeader !== false) ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankHeader: !(hwSpec.blankHeader !== false) })}>
                {`BLANK HEADER ${hwSpec.blankHeader !== false ? 'ON' : 'OFF'}`}
              </button>
              <button style={{ ...styles.chip, ...(hwSpec.blankScratch ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankScratch: !hwSpec.blankScratch })}>
                {`BLANK PAGES = SCRATCH PAPER ${hwSpec.blankScratch ? 'ON' : 'OFF (PURE WASTE)'}`}
              </button>
            </div>
            <RubricEditor
              enabled={Boolean(hwSpec.rubric)}
              rubricData={hwSpec.rubricData}
              onToggle={() => onPatchCategorySpec({ rubric: !hwSpec.rubric })}
              onPatchData={(data) => onPatchCategorySpec({ rubricData: data })}
            />
          </div>
        )}

        {tool.kind === 'slides' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>SLIDES SPEC</div>
            <SliderRow
              label="SLIDE COUNT"
              min={1} max={40} step={1}
              value={slidesSpec.slideCount}
              onChange={(value) => onPatchCategorySpec({ slideCount: value })}
              display={String(slidesSpec.slideCount)}
            />
            <ChipGroup
              label="VISUAL PROP STYLE"
              options={[
                { id: 'minimal', label: 'MINIMAL / BARELY USEFUL' }, { id: 'bigword', label: 'ONE GIANT WORD' },
                { id: 'chart', label: 'QUESTIONABLE CHART' }, { id: 'clipart', label: 'CLIP-ART OVERLOAD' },
                { id: 'chaos', label: 'PURE MEME / CHAOS' }
              ]}
              value={slidesSpec.propStyle}
              onChange={(id) => onPatchCategorySpec({ propStyle: id })}
            />
            <ChipGroup
              label="TEXT ALLOWED"
              options={[
                { id: 'none', label: 'ZERO TEXT (PURE IMPROV)' }, { id: 'title', label: 'TITLE ONLY' },
                { id: 'caption', label: 'SHORT CAPTION' }
              ]}
              value={slidesSpec.textAllowed}
              onChange={(id) => onPatchCategorySpec({ textAllowed: id })}
            />
            <ChipGroup
              label="TRANSITION / THEME CHAOS"
              options={[
                { id: 'clean', label: 'CLEAN' }, { id: 'starwipe', label: 'AGGRESSIVE STAR-WIPES' },
                { id: 'neon', label: 'COMIC SANS + NEON' }
              ]}
              value={slidesSpec.transitionChaos}
              onChange={(id) => onPatchCategorySpec({ transitionChaos: id })}
            />
            <button
              style={{ ...styles.chip, ...(slidesSpec.printHandout ? styles.chipDanger : {}), marginTop: '8px' }}
              onClick={() => onPatchCategorySpec({ printHandout: !slidesSpec.printHandout })}
            >
              {`PRINT HANDOUT SLIDES: ${slidesSpec.printHandout ? 'ON — FULL-COLOR COPIES' : 'OFF ($0)'}`}
            </button>
          </div>
        )}

        {/* Live telemetry + COST & WASTE METER */}
        <div style={styles.panel}>
          <div style={styles.panelTitle}>
            {tool.kind === 'quiz' ? 'BLUEPRINT TELEMETRY' : 'CATEGORY TELEMETRY'}
          </div>
          <div style={styles.telemetryGrid}>
            <TelemetryStat label={tool.kind === 'slides' ? 'SLIDES' : 'ITEMS'} value={telemetry.items ?? telemetry.totalItems} color="#f5f1dd" />
            <TelemetryStat label="EST. PAGES" value={telemetry.pages === null ? '—' : telemetry.pages} color="#fff" />
            <TelemetryStat
              label="EXPECTED AVG %"
              value={telemetry.expectedAvg === null ? '—' : `${telemetry.expectedAvg}%`}
              color={telemetry.expectedAvg === null ? '#888' : telemetry.expectedAvg >= 75 ? '#39FF14' : telemetry.expectedAvg >= 60 ? '#f6d365' : '#ff5a5a'}
            />
            {tool.kind === 'quiz' ? (
              <TelemetryStat label="TOTAL PTS" value={telemetry.totalPts} color="#39FF14" />
            ) : (
              <TelemetryStat label="MORALE" value={`${telemetry.moraleDelta > 0 ? '+' : ''}${telemetry.moraleDelta}`} color={telemetry.moraleDelta >= 0 ? '#39FF14' : '#ff5a5a'} />
            )}
            <TelemetryStat label="GRADING LOAD" value={telemetry.gradingLoad} color={telemetry.gradingLoad > 40 ? '#ff5a5a' : '#00FFFF'} />
            {tool.kind !== 'slides' && (
              <TelemetryStat
                label="STUDENT PANIC"
                value={telemetry.panic}
                color={{ LOW: '#39FF14', MOD: '#f6d365', HIGH: '#ff9f43', CRITICAL: '#ff5a5a' }[telemetry.panic]}
              />
            )}
          </div>

          {/* ---------------- COST & WASTE METER ---------------- */}
          {(telemetry.warnings || []).length > 0 && (
            <div style={styles.varianceWarnBox}>
              {telemetry.warnings.map((warning) => (
                <div key={warning} style={styles.varianceWarn}>{warning}</div>
              ))}
            </div>
          )}
          {telemetry.gradeVolatility && telemetry.gradeVolatility !== 'NORMAL' && (
            <div style={styles.volatilityRow}>
              <span style={styles.panicLabel}>GRADE VOLATILITY</span>
              <span style={{ ...styles.panicChip, color: '#0c0c0c', backgroundColor: telemetry.gradeVolatility === 'COIN-FLIP' ? '#ff5a5a' : '#ff9f43' }}>
                {telemetry.gradeVolatility}
              </span>
            </div>
          )}
          <div style={styles.costMeter}>
            <div style={styles.costMeterTitle}>COST &amp; WASTE METER</div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>PAPER / COPY COST</span>
              <span style={styles.costValue}>{dollar(telemetry.paperCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>INK / TONER{telemetry.tonerCost > 3 ? ' (SURCHARGE!)' : '/'}</span>
              <span style={{ ...styles.costValue, color: telemetry.tonerCost > 3 ? '#ff9f43' : '#fff' }}>{dollar(telemetry.tonerCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>TOTAL ON {tool.pushDefaultCategory ? 'PUSH' : 'SAVE'}</span>
              <span style={{ ...styles.costValue, color: telemetry.totalCost > 12 ? '#f6d365' : '#fff' }}>{dollar(telemetry.totalCost)}</span>
            </div>
            {(telemetry.paperWaste || 0) > 0 && (
              <div style={styles.costRow}>
                <span style={{ ...styles.costLabel, color: '#ff9f43' }}>
                  {`WASTED PAPER — ${telemetry.blankPageCount || 0} BLANK PAGE${telemetry.blankPageCount === 1 ? '' : 'S'}`}
                </span>
                <span style={{ ...styles.costValue, color: '#ff5a5a' }}>{`${dollar(telemetry.paperWaste)} = PURE WASTE`}</span>
              </div>
            )}
            <div style={styles.costRow}>
              <span style={styles.costLabel}>BUDGET ($ {(budget ?? 0).toFixed ? budget.toFixed(2) : budget} NOW)</span>
              <span style={{
                ...styles.costValue,
                color: telemetry.overBudget ? '#ff5a5a' : telemetry.budgetAfter < 20 ? '#f6d365' : '#39FF14'
              }}>
                {telemetry.overBudget ? 'NEGATIVE!' : dollar(telemetry.budgetAfter)}
              </span>
            </div>
            {telemetry.copyChargeNote && <div style={styles.timeWarn}>{telemetry.copyChargeNote}</div>}
            <div style={styles.wasteTrack}>
              <div
                style={{
                  ...styles.wasteFill,
                  width: `${telemetry.waste.pct}%`,
                  backgroundColor: ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'][telemetry.waste.index]
                }}
              />
            </div>
            <div style={styles.wasteTicks}>
              {WASTE_LEVELS.map((level, i) => (
                <span key={level} style={{
                  ...styles.wasteTick,
                  color: i === telemetry.waste.index ? '#fff' : '#4d5d4d',
                  fontWeight: i === telemetry.waste.index ? 'bold' : 'normal'
                }}>
                  {level}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions — same PREVIEW + PUBLISH pair as Syllabus Maker */}
        <div style={styles.panel}>
          <div style={styles.panelTitle}>ACTIONS</div>
          <div style={styles.primaryActionRow}>
            <button
              style={{ ...styles.previewActionButton, ...(preview?.doc ? {} : styles.actionDisabled) }}
              disabled={!preview?.doc}
              onClick={() => setPreviewOpen(true)}
            >
              {`PREVIEW ${tool.label.toUpperCase()}`}
            </button>
            <button
              style={{ ...styles.publishActionButton, ...(preview?.doc ? {} : styles.publishActionDisabled) }}
              disabled={!preview?.doc}
              onClick={() => { setPreviewOpen(false); onPublish?.(); }}
              title="SAVE TO LIBRARY + APPEND TO THE CLASSROOM DESK QUEUE (REPEAT = UPDATED VERSION TO THE RIGHT)"
            >
              PUBLISH
            </button>
          </div>
          <div style={styles.actionRow}>
            <button style={{ ...styles.actionButton, ...(preview?.doc ? {} : styles.actionDisabled) }} disabled={!preview?.doc} onClick={onSave}>
              {preview?.savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
            </button>
            {tool.pushDefaultCategory && (
              <button style={{ ...styles.actionButtonPush, ...(preview?.doc ? {} : styles.actionDisabled) }} disabled={!preview?.doc} onClick={onOpenPush}>
                {preview?.doc?.submission === 'digital' ? 'PUSH TO GRADEBOOK + PORTAL' : 'PUSH TO GRADEBOOK (PAPER)'}
              </button>
            )}
            <button style={styles.actionGhost} onClick={onBackToHub}>CLOSE</button>
          </div>
        </div>
      </div>

      {previewOpen && preview?.doc && (
        <PreviewModal
          title={`PREVIEW · ${tool.label.toUpperCase()}`}
          warn={preview.specStale ? 'SPEC CHANGED — THIS DRAFT HOLDS YOUR EDITS. HIT A PRESET TO RE-FORM.' : null}
          publishLabel="PUBLISH"
          publishDisabled={!preview?.doc}
          onPublish={() => { setPreviewOpen(false); onPublish?.(); }}
          onClose={() => setPreviewOpen(false)}
        >
          {preview.doc.kindLabel === 'SLIDES'
            ? <SlidePreview doc={preview.doc} onPatch={onPatch} onCommitEdit={onCommitEdit} />
            : <PaperPreview doc={preview.doc} onPatch={onPatch} onCommitEdit={onCommitEdit} schoolType={schoolType} />}
        </PreviewModal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// HANDOUT / DOC — zero-scroll 2-column desktop workspace.
// ---------------------------------------------------------------------------
function HandoutWorkspace({
  tool,
  pending,
  banner,
  preview,
  onPreset,
  onStartBlank,
  prepItems,
  notice,
  onSave,
  onPublish,
  onOpenPush,
  onBackToHub,
  subjectKey,
  visiblePresets,
  handoutSpec,
  onPatchCategorySpec,
  docTotal,
  telemetry,
  budget,
  previewOpen,
  setPreviewOpen,
  onPatch,
  onCommitEdit,
  schoolType,
  onAiDraftAction = null,
  aiDraft = null
}) {
  const [activeTab, setActiveTab] = useState('setup');
  const [draftInstruction, setDraftInstruction] = useState('');
  const [draftStatus, setDraftStatus] = useState('');
  const isScienceSubject = isInScienceCourse(String(subjectKey));
  const tabs = [
    { id: 'setup', label: '1. SETUP' },
    { id: 'content', label: '2. CONTENT' },
    { id: 'print', label: '3. PRINT & VIBE' },
    { id: 'ai', label: '4. AI DRAFT' }
  ];
  const hasStatus = Boolean(preview?.specStale || banner || pending || notice);
  const budgetNow = Number(budget) || 0;
  const budgetAfter = Number(telemetry.budgetAfter) || 0;
  const budgetPct = budgetNow > 0 ? Math.max(0, Math.min(100, (budgetAfter / budgetNow) * 100)) : 0;
  const budgetColor = telemetry.overBudget
    ? '#ff5a5a'
    : budgetPct < 10 ? '#ff9f43' : budgetPct < 25 ? '#f6d365' : '#39FF14';
  const paperWaste = telemetry.paperWaste || 0;
  const blankPageCount = telemetry.blankPageCount || 0;

  const updateDraftInstruction = (value) => {
    setDraftInstruction(value);
    if (draftStatus) setDraftStatus('');
  };
  const runDraftAction = (action) => {
    if (typeof onAiDraftAction === 'function') {
      onAiDraftAction({ action, instruction: draftInstruction });
      return;
    }
    setDraftStatus('AI DRAFT HELPER — NOT CONNECTED YET');
  };

  return (
    <div className="no-scrollbar" style={styles.handoutWorkspace}>
      <div style={styles.handoutLeft}>
        {hasStatus && (
          <div style={styles.handoutStatusStack}>
            {preview?.specStale && (
              <div style={styles.specStale}>SPEC CHANGED — THIS DRAFT HOLDS YOUR EDITS. HIT A PRESET TO RE-FORM.</div>
            )}
            {banner && <div style={styles.blockBanner}>{FILTER_BLOCKED_BANNER}</div>}
            {pending && <div style={styles.pendingLine}>PRESSING THE LAMINATOR&hellip;</div>}
            {notice && !pending && (
              <div style={{ ...styles.noticeChip, ...(notice.tone === 'bad' ? { color: '#ff5a5a', border: '1px solid #7a2020' } : {}) }}>
                {notice.text}
              </div>
            )}
          </div>
        )}

        <div style={styles.handoutTabBar} role="tablist" aria-label="Handout builder sections">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`handout-tab-${tab.id}`}
                aria-selected={active}
                aria-controls="handout-tabpanel"
                style={{ ...styles.handoutTab, ...(active ? styles.handoutTabActive : {}) }}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <section
          id="handout-tabpanel"
          role="tabpanel"
          aria-labelledby={`handout-tab-${activeTab}`}
          className="no-scrollbar"
          style={styles.handoutPane}
        >
          {activeTab === 'setup' && (
            <>
              <div style={styles.handoutPaneHead}>
                <div>
                  <div style={styles.panelTitle}>HANDOUT / DOC</div>
                  <div style={styles.panelSub}>{tool.sub}</div>
                </div>
                <div style={{ ...styles.prepTagRow, marginTop: 0 }}>
                  <span style={styles.prepTag}>{`PREP WINDOW · ${prepItems} ITEM${prepItems === 1 ? '' : 'S'} QUEUED`}</span>
                  {prepItems === 0 ? <span style={styles.prepTagBlank}>BLANK SLATE — 0 ITEMS</span> : null}
                </div>
              </div>

              <div style={styles.quickLabel}>QUICK PRESETS — ONE CLICK, NO TYPING</div>
              <div style={styles.presetRow}>
                {visiblePresets.map((preset) => (
                  <button key={preset.id} type="button" style={styles.presetButton} disabled={pending} onClick={() => onPreset(preset)}>
                    {pending ? '...' : preset.label}
                  </button>
                ))}
                <button type="button" style={styles.startBlankButton} disabled={pending} onClick={onStartBlank} title="RESET EVERY COUNTER TO 0 — LITERAL BLANK PAPER">
                  START BLANK
                </button>
              </div>

              <div style={styles.handoutDivider} />

              <ChipGroup
                label="LAYOUT ARCHETYPE"
                options={[
                  { id: 'guided', label: 'GUIDED NOTES' }, { id: 'packet', label: 'READING PACKET' },
                  ...(isScienceSubject ? [{ id: 'lab', label: 'LAB SHEET' }] : []),
                  { id: 'dbq', label: 'PRIMARY SOURCE DBQ' },
                  { id: 'cornell', label: 'CORNELL NOTES' }
                ]}
                value={handoutSpec.archetype}
                onChange={(id) => onPatchCategorySpec({ archetype: id })}
              />
              {handoutSpec.archetype === 'lab' && !isScienceSubject && (
                <div style={styles.timeWarn}>LAB SHEET NEEDS A SCIENCE BENCH — PICK THE LAB PERIOD OR ANOTHER ARCHETYPE.</div>
              )}

              <PointsModeRow
                label="TOTAL POINTS (1–1000)"
                total={handoutSpec.totalPoints ?? 10}
                mode={handoutSpec.distribution || 'custom'}
                allocated={null}
                docTotal={docTotal}
                onTotal={(value) => onPatchCategorySpec({ totalPoints: clampTotalPoints(value, 10) })}
                onMode={(mode) => onPatchCategorySpec({ distribution: mode })}
              />
              <ChipGroup
                label="READING / WORD DENSITY"
                options={[
                  { id: 'skim', label: 'SKIM (100W)' }, { id: 'standard', label: 'STANDARD' },
                  { id: 'dense', label: 'DENSE WALL (1200W+)' }
                ]}
                value={handoutSpec.wordDensity}
                onChange={(id) => onPatchCategorySpec({ wordDensity: id })}
              />
              <SliderRow
                label="BLANK / FILL-IN RATIO"
                min={0} max={100} step={10}
                value={handoutSpec.blankRatio}
                onChange={(value) => onPatchCategorySpec({ blankRatio: value })}
                display={`${handoutSpec.blankRatio}%${handoutSpec.blankRatio === 0 ? ' (ALL GIVEN)' : handoutSpec.blankRatio >= 100 ? ' (LITERALLY BLANK)' : ''}`}
              />
            </>
          )}

          {activeTab === 'content' && (
            <>
              <div style={styles.handoutPaneHead}>
                <div>
                  <div style={styles.panelTitle}>CONTENT</div>
                  <div style={styles.panelSub}>SET THE WORKLOAD — COUNTERS UPDATE THE PAPER, TELEMETRY AND COST METER LIVE</div>
                </div>
              </div>
              <div style={styles.handoutCounterList}>
                <Counter label="DIAGRAMS / VISUALS" value={handoutSpec.diagramCount} onChange={(value) => onPatchCategorySpec({ diagramCount: value })} hint={{ min: 0, max: 6 }} />
                <Counter label="KEY TERMS / VOCAB" value={handoutSpec.keyTerms} onChange={(v) => onPatchCategorySpec({ keyTerms: v })} hint={{ min: 0, max: 60 }} />
                <Counter label="FILL-IN-THE-BLANK NOTES" value={handoutSpec.fillBlanks} onChange={(v) => onPatchCategorySpec({ fillBlanks: v })} hint={{ min: 0, max: 100 }} />
                <Counter label="CHECK-IN / PRACTICE QUESTIONS" value={handoutSpec.practice} onChange={(v) => onPatchCategorySpec({ practice: v })} hint={{ min: 0, max: 40 }} />
                <Counter label="DISCUSSION / ANNOTATION PROMPTS" value={handoutSpec.prompts} onChange={(v) => onPatchCategorySpec({ prompts: v })} hint={{ min: 0, max: 15 }} />
              </div>
            </>
          )}

          {activeTab === 'print' && (
            <>
              <div style={styles.handoutPaneHead}>
                <div>
                  <div style={styles.panelTitle}>PRINT &amp; VIBE</div>
                  <div style={styles.panelSub}>PAPER FEEL, EXTRA CREDIT, SCRATCH SPACE AND RUBRIC</div>
                </div>
              </div>

              <div style={styles.handoutToggleRow}>
                <button
                  type="button"
                  style={{ ...styles.chip, ...(handoutSpec.extraCredit ? styles.chipActiveShort : {}) }}
                  onClick={() => onPatchCategorySpec({ extraCredit: !handoutSpec.extraCredit })}
                >
                  {`EXTRA CREDIT ${handoutSpec.extraCredit ? 'ON' : 'OFF'}`}
                </button>
                <button
                  type="button"
                  style={{ ...styles.chip, ...(handoutSpec.ungraded ? styles.chipActiveShort : {}) }}
                  onClick={() => onPatchCategorySpec({ ungraded: !handoutSpec.ungraded })}
                >
                  {`UNGRADED REFERENCE HANDOUT: ${handoutSpec.ungraded ? 'ON (0 PTS)' : 'OFF'}`}
                </button>
              </div>
              {handoutSpec.extraCredit && (
                <Counter label="EXTRA CREDIT CHALLENGES (SEPARATE PART)" value={handoutSpec.bonus || 0} onChange={(v) => onPatchCategorySpec({ bonus: v })} hint={{ min: 0, max: 20 }} />
              )}

              <ChipGroup
                label="FONT / READABILITY VIBE"
                options={[
                  { id: 'clean', label: 'CLEAN ACADEMIC' }, { id: 'tiny', label: 'TINY 8PT (SAVES PAPER, TANKS MORALE)' },
                  { id: 'handwritten', label: 'HANDWRITTEN MESS' }
                ]}
                value={handoutSpec.fontVibe}
                onChange={(id) => onPatchCategorySpec({ fontVibe: id })}
              />

              <div style={styles.handoutDivider} />

              <div style={styles.scratchRow}>
                <button type="button" style={{ ...styles.chip, ...(handoutSpec.scratchWork ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ scratchWork: !handoutSpec.scratchWork })}>
                  {`SCRATCH WORK ${handoutSpec.scratchWork ? 'ON' : 'OFF'}`}
                </button>
                <Counter label="EXTRA BLANK PAGES" value={handoutSpec.scratchPages || 0} onChange={(v) => onPatchCategorySpec({ scratchPages: v })} hint={{ min: 0, max: 10 }} />
              </div>
              <PageModeRow pageMode={handoutSpec.pageMode} customPages={handoutSpec.customPages ?? 1} onPatch={onPatchCategorySpec} />
              <div style={styles.scratchRow}>
                <button type="button" style={{ ...styles.chip, ...((handoutSpec.blankHeader !== false) ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankHeader: !(handoutSpec.blankHeader !== false) })}>
                  {`BLANK HEADER ${handoutSpec.blankHeader !== false ? 'ON' : 'OFF'}`}
                </button>
                <button type="button" style={{ ...styles.chip, ...(handoutSpec.blankScratch ? styles.chipActiveShort : {}) }} onClick={() => onPatchCategorySpec({ blankScratch: !handoutSpec.blankScratch })}>
                  {`BLANK PAGES = SCRATCH PAPER ${handoutSpec.blankScratch ? 'ON' : 'OFF (PURE WASTE)'}`}
                </button>
              </div>

              <div style={styles.handoutDivider} />

              <RubricEditor
                enabled={Boolean(handoutSpec.rubric)}
                rubricData={handoutSpec.rubricData}
                onToggle={() => onPatchCategorySpec({ rubric: !handoutSpec.rubric })}
                onPatchData={(data) => onPatchCategorySpec({ rubricData: data })}
              />
            </>
          )}

          {activeTab === 'ai' && (
            <HandoutAiDraft
              instruction={draftInstruction}
              onInstruction={updateDraftInstruction}
              onAction={runDraftAction}
              status={draftStatus}
              draft={aiDraft}
            />
          )}
        </section>
      </div>

      <aside style={styles.handoutSidebar} aria-label="Live handout telemetry and actions">
        <div className="no-scrollbar" style={styles.handoutSidebarScroll}>
          <div style={styles.handoutSideCard}>
            <div style={styles.panelTitle}>CATEGORY TELEMETRY</div>
            <div style={styles.handoutTelemetryGrid}>
              <TelemetryStat label="ITEMS" value={telemetry.items ?? telemetry.totalItems} color="#f5f1dd" />
              <TelemetryStat label="EST. PAGES" value={telemetry.pages === null ? '—' : telemetry.pages} color="#fff" />
              <TelemetryStat
                label="EXPECTED AVG %"
                value={telemetry.expectedAvg === null ? '—' : `${telemetry.expectedAvg}%`}
                color={telemetry.expectedAvg === null ? '#888' : telemetry.expectedAvg >= 75 ? '#39FF14' : telemetry.expectedAvg >= 60 ? '#f6d365' : '#ff5a5a'}
              />
              <TelemetryStat label="MORALE" value={`${telemetry.moraleDelta > 0 ? '+' : ''}${telemetry.moraleDelta}`} color={telemetry.moraleDelta >= 0 ? '#39FF14' : '#ff5a5a'} />
              <TelemetryStat label="GRADING LOAD" value={telemetry.gradingLoad} color={telemetry.gradingLoad > 40 ? '#ff5a5a' : '#00FFFF'} />
              <TelemetryStat
                label="STUDENT PANIC"
                value={telemetry.panic}
                color={{ LOW: '#39FF14', MOD: '#f6d365', HIGH: '#ff9f43', CRITICAL: '#ff5a5a' }[telemetry.panic]}
              />
            </div>

            {(telemetry.warnings || []).length > 0 && (
              <div style={styles.varianceWarnBox}>
                {telemetry.warnings.map((warning) => (
                  <div key={warning} style={styles.varianceWarn}>{warning}</div>
                ))}
              </div>
            )}
            {telemetry.gradeVolatility && telemetry.gradeVolatility !== 'NORMAL' && (
              <div style={styles.volatilityRow}>
                <span style={styles.panicLabel}>GRADE VOLATILITY</span>
                <span style={{ ...styles.panicChip, color: '#0c0c0c', backgroundColor: telemetry.gradeVolatility === 'COIN-FLIP' ? '#ff5a5a' : '#ff9f43' }}>
                  {telemetry.gradeVolatility}
                </span>
              </div>
            )}
          </div>

          <div style={{ ...styles.costMeter, marginTop: 0 }}>
            <div style={styles.costMeterTitle}>COST &amp; WASTE METER</div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>PAPER</span>
              <span style={styles.costValue}>{dollar(telemetry.paperCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>INK / TONER{telemetry.tonerCost > 3 ? ' (SURCHARGE!)' : ''}</span>
              <span style={{ ...styles.costValue, color: telemetry.tonerCost > 3 ? '#ff9f43' : '#fff' }}>{dollar(telemetry.tonerCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>TOTAL</span>
              <span style={{ ...styles.costValue, color: telemetry.totalCost > 12 ? '#f6d365' : '#fff' }}>{dollar(telemetry.totalCost)}</span>
            </div>
            <div style={styles.costRow}>
              <span style={{ ...styles.costLabel, color: paperWaste > 0 ? '#ff9f43' : '#8a8a6a' }}>
                {`WASTED PAPER${blankPageCount > 0 ? ` — ${blankPageCount} BLANK PAGE${blankPageCount === 1 ? '' : 'S'}` : ''}`}
              </span>
              <span style={{ ...styles.costValue, color: paperWaste > 0 ? '#ff5a5a' : '#39FF14' }}>
                {paperWaste > 0 ? `${dollar(paperWaste)} = PURE WASTE` : '$0'}
              </span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>BUDGET ($ {budgetNow.toFixed(2)} NOW)</span>
              <span style={{ ...styles.costValue, color: telemetry.overBudget ? '#ff5a5a' : telemetry.budgetAfter < 20 ? '#f6d365' : '#39FF14' }}>
                {telemetry.overBudget ? 'NEGATIVE!' : dollar(telemetry.budgetAfter)}
              </span>
            </div>
            <div
              style={styles.budgetTrack}
              role="progressbar"
              aria-label="Budget remaining"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.round(budgetPct)}
            >
              <div style={{ ...styles.budgetFill, width: `${budgetPct}%`, backgroundColor: budgetColor }} />
            </div>
            {telemetry.copyChargeNote && <div style={styles.timeWarn}>{telemetry.copyChargeNote}</div>}
            <div style={styles.wasteTrack}>
              <div
                style={{
                  ...styles.wasteFill,
                  width: `${telemetry.waste.pct}%`,
                  backgroundColor: ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'][telemetry.waste.index]
                }}
              />
            </div>
            <div style={styles.wasteTicks}>
              {WASTE_LEVELS.map((level, i) => (
                <span key={level} style={{
                  ...styles.wasteTick,
                  color: i === telemetry.waste.index ? '#fff' : '#4d5d4d',
                  fontWeight: i === telemetry.waste.index ? 'bold' : 'normal'
                }}>
                  {level}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.handoutSideCard}>
          <div style={styles.panelTitle}>ACTIONS</div>
          <div style={{ ...styles.primaryActionRow, marginTop: '8px' }}>
            <button
              type="button"
              style={{ ...styles.previewActionButton, ...(preview?.doc ? {} : styles.actionDisabled) }}
              disabled={!preview?.doc}
              onClick={() => setPreviewOpen(true)}
            >
              PREVIEW HANDOUT / DOC
            </button>
            <button
              type="button"
              style={{ ...styles.publishActionButton, ...(preview?.doc ? {} : styles.publishActionDisabled) }}
              disabled={!preview?.doc}
              onClick={() => { setPreviewOpen(false); onPublish?.(); }}
              title="SAVE TO LIBRARY + APPEND TO THE CLASSROOM DESK QUEUE (REPEAT = UPDATED VERSION TO THE RIGHT)"
            >
              PUBLISH
            </button>
          </div>
          <div style={styles.handoutActionRow}>
            <button
              type="button"
              style={{ ...styles.actionButton, ...styles.handoutActionButton, ...(preview?.doc ? {} : styles.actionDisabled) }}
              disabled={!preview?.doc}
              onClick={onSave}
            >
              {preview?.savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
            </button>
            <button
              type="button"
              style={{ ...styles.actionButtonPush, ...styles.handoutActionButton, ...(preview?.doc ? {} : styles.actionDisabled) }}
              disabled={!preview?.doc}
              onClick={onOpenPush}
            >
              {preview?.doc?.submission === 'digital' ? 'PUSH TO GRADEBOOK + PORTAL' : 'PUSH TO GRADEBOOK (PAPER)'}
            </button>
            <button type="button" style={{ ...styles.actionGhost, ...styles.handoutActionGhost }} onClick={onBackToHub}>CLOSE</button>
          </div>
        </div>
      </aside>

      {previewOpen && preview?.doc && (
        <PreviewModal
          title={`PREVIEW · ${tool.label.toUpperCase()}`}
          warn={preview.specStale ? 'SPEC CHANGED — THIS DRAFT HOLDS YOUR EDITS. HIT A PRESET TO RE-FORM.' : null}
          publishLabel="PUBLISH"
          publishDisabled={!preview?.doc}
          onPublish={() => { setPreviewOpen(false); onPublish?.(); }}
          onClose={() => setPreviewOpen(false)}
        >
          <PaperPreview doc={preview.doc} onPatch={onPatch} onCommitEdit={onCommitEdit} schoolType={schoolType} />
        </PreviewModal>
      )}
    </div>
  );
}

function HandoutAiDraft({ instruction, onInstruction, onAction, status, draft }) {
  const actions = [
    { id: 'generate', label: 'GENERATE FULL HANDOUT', primary: true },
    { id: 'questions', label: 'ADD QUESTIONS' },
    { id: 'format', label: 'AUTO-FORMAT LAYOUT' },
    { id: 'polish', label: 'REWRITE / POLISH' }
  ];
  return (
    <>
      <div style={styles.handoutPaneHead}>
        <div>
          <div style={styles.panelTitle}>AI DRAFT</div>
          <div style={styles.panelSub}>BUILT-IN DOCUMENT HELPER SLOT</div>
        </div>
      </div>

      <div style={styles.controlGroup}>
        <label htmlFor="handout-ai-instruction" style={styles.controlLabel}>INSTRUCTION</label>
        <textarea
          id="handout-ai-instruction"
          style={styles.aiDraftTextarea}
          rows={4}
          value={instruction}
          onChange={(event) => onInstruction(event.target.value)}
        />
      </div>

      <div style={styles.aiDraftActionGrid}>
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            style={{ ...styles.aiDraftAction, ...(action.primary ? styles.aiDraftActionPrimary : {}) }}
            onClick={() => onAction(action.id)}
          >
            {action.label}
          </button>
        ))}
      </div>

      {status && <div style={styles.aiDraftStatus}>{status}</div>}

      <div style={styles.aiDraftPreview}>
        <div style={styles.panelTitle}>DRAFT PREVIEW</div>
        <div className="no-scrollbar" style={styles.aiDraftPreviewBody}>
          {draft ? <HandoutDraftPreview draft={draft} /> : null}
        </div>
      </div>
    </>
  );
}

function HandoutDraftPreview({ draft }) {
  if (!draft) return null;
  const sections = Array.isArray(draft.sections) ? draft.sections : [];
  const hasTitle = Boolean(draft.title);
  if (!hasTitle && sections.length === 0) return null;
  return (
    <div style={styles.aiDraftPreviewInner}>
      {hasTitle && (
        <div style={styles.aiDraftPreviewTitleRow}>
          <span style={styles.aiDraftPreviewTitle}>{draft.title}</span>
          {draft.totalPoints !== null && draft.totalPoints !== undefined && (
            <span style={styles.aiDraftPreviewPoints}>{`${draft.totalPoints} PTS`}</span>
          )}
        </div>
      )}
      {sections.map((section, sectionIndex) => {
        const items = Array.isArray(section.items) ? section.items : [];
        return (
          <div key={`handout-draft-section-${sectionIndex}`} style={styles.aiDraftPreviewSection}>
            {section.title && <div style={styles.aiDraftPreviewSectionTitle}>{section.title}</div>}
            {items.map((item, itemIndex) => {
              const text = typeof item === 'string'
                ? item
                : (item.prompt || item.question || item.text || item.title || '');
              if (!text) return null;
              const points = typeof item === 'object' && item !== null ? (item.points ?? item.pointsEach) : null;
              const typeLabel = typeof item === 'object' && item !== null && item.type ? String(item.type).toUpperCase() : null;
              return (
                <div key={`handout-draft-item-${sectionIndex}-${itemIndex}`} style={styles.aiDraftPreviewItem}>
                  <span style={styles.aiDraftPreviewNumber}>{`${itemIndex + 1}.`}</span>
                  <span style={styles.aiDraftPreviewText}>{text}</span>
                  {(typeLabel || points !== null) && (
                    <span style={styles.aiDraftPreviewMeta}>
                      {[typeLabel, points !== null ? `${points} PTS` : null].filter(Boolean).join(' · ')}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// -/+ numeric counter for one question type.
function Counter({ label, value, onChange, hint }) {
  const set = (next) => onChange(Math.max(hint.min, Math.min(hint.max, Number(next) || 0)));
  return (
    <div style={styles.counterRow}>
      <span style={styles.counterLabel}>{label}</span>
      <div style={styles.counterStepper}>
        <button style={styles.counterBtn} onClick={() => set(value - 1)}>&minus;</button>
        <input
          type="number"
          style={styles.counterInput}
          value={value}
          onFocus={(event) => event.target.select()}
          onChange={(event) => set(event.target.value)}
        />
        <button style={styles.counterBtn} onClick={() => set(value + 1)}>+</button>
      </div>
      <span style={styles.counterMax}>{`0–${hint.max}`}</span>
    </div>
  );
}

// Choices-per-Q selector (shows only with MCQs).
function ChoiceRow({ value, onChange }) {
  return (
    <div style={styles.counterRow}>
      <span style={styles.counterLabel}>CHOICES PER Q</span>
      <div style={styles.chipRow}>
        {[2, 4, 5, 6].map((count) => (
          <button key={count} style={{ ...styles.chip, ...(value === count ? styles.chipActive : {}) }} onClick={() => onChange(count)}>
            {count}
          </button>
        ))}
      </div>
    </div>
  );
}

// Per-type point weight stepper (compact).
function TelemetryStat({ label, value, color }) {
  return (
    <div style={styles.telemetryStat}>
      <span style={styles.telemetryLabel}>{label}</span>
      <span style={{ ...styles.telemetryValue, color }}>{value}</span>
    </div>
  );
}

// Chip row for one category-spec axis (ids are the spec value).
function ChipGroup({ label, options, value, onChange }) {
  return (
    <div style={styles.controlGroup}>
      <span style={styles.controlLabel}>{label}</span>
      <div style={styles.chipRow}>
        {options.map((option) => (
          <button
            key={option.id}
            style={{ ...styles.chip, ...(value === option.id ? styles.chipActive : {}) }}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// TOTAL POINTS (1–1000) + AUTO/CUSTOM distribution toggle + allocation chip.
function PointsModeRow({ label, total, mode, allocated, docTotal, onTotal, onMode }) {
  const showAllocated = mode === 'custom' && allocated !== null;
  const balanced = showAllocated ? allocated === docTotal : true;
  const over = showAllocated ? allocated > docTotal : false;
  return (
    <div style={styles.controlGroup}>
      <span style={styles.controlLabel}>{label}</span>
      <div style={styles.sliderRow}>
        <input
          type="range" min="1" max="1000" step="1"
          style={styles.timeSlider}
          value={total}
          onChange={(event) => onTotal(Number(event.target.value))}
        />
        <input
          type="number" min="1" max="1000"
          style={styles.counterInput}
          value={total}
          onFocus={(event) => event.target.select()}
          onChange={(event) => onTotal(Number(event.target.value))}
        />
        <button style={{ ...styles.chip, ...(mode === 'auto' ? styles.chipActive : {}) }} onClick={() => onMode('auto')}>AUTO</button>
        <button style={{ ...styles.chip, ...(mode === 'custom' ? styles.chipActive : {}) }} onClick={() => onMode('custom')}>CUSTOM</button>
      </div>
      {showAllocated ? (
        <span style={{
          ...styles.sliderChip,
          color: over ? '#ff5a5a' : balanced ? '#39FF14' : '#f6d365',
          borderColor: over ? '#ff5a5a' : balanced ? '#2f6f2f' : '#7a5f1d'
        }}>
          {`ALLOCATED: ${allocated ?? 0} / ${total}${over ? ' — OVER!' : balanced ? ' — BALANCED ' : ' — UNDER'}`}
        </span>
      ) : docTotal !== null && docTotal !== undefined && mode === 'auto' ? (
        <span style={styles.sliderChip}>{`AUTO RESOLVED: ${docTotal} PTS · FRQ/ESSAY WEIGHED HEAVIER THAN MCQ`}</span>
      ) : null}
    </div>
  );
}
// Labelled range slider with a live value chip.
function SliderRow({ label, min, max, step, value, onChange, display }) {
  return (
    <div style={styles.controlGroup}>
      <span style={styles.controlLabel}>{label}</span>
      <div style={styles.sliderRow}>
        <input
          type="range" min={min} max={max} step={step}
          style={styles.timeSlider}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <span style={styles.sliderChip}>{display ?? String(value)}</span>
      </div>
    </div>
  );
}

// PAGE COUNT: AUTO (from content) vs CUSTOM (1–50 physical pages).
function PageModeRow({ pageMode, customPages, onPatch }) {
  return (
    <div style={styles.controlGroup}>
      <span style={styles.controlLabel}>PAGE COUNT</span>
      <div style={styles.sliderRow}>
        <button style={{ ...styles.chip, ...(pageMode !== 'custom' ? styles.chipActive : {}) }} onClick={() => onPatch({ pageMode: 'auto' })}>AUTO</button>
        <button style={{ ...styles.chip, ...(pageMode === 'custom' ? styles.chipActive : {}) }} onClick={() => onPatch({ pageMode: 'custom' })}>CUSTOM</button>
        {pageMode === 'custom' ? (
          <>
            <input
              type="range" min="1" max="50" step="1"
              style={styles.timeSlider}
              value={customPages}
              onChange={(event) => onPatch({ customPages: Number(event.target.value), pageMode: 'custom' })}
            />
            <span style={styles.sliderChip}>{`${customPages} PAGE${customPages === 1 ? '' : 'S'} (MINIMUM)`}</span>
          </>
        ) : (
          <span style={styles.sliderChip}>AUTO — FROM CONTENT + DENSITY + RUBRIC</span>
        )}
      </div>
    </div>
  );
}

// Rubric table editor: toggle + editable instructions + criteria rows.
function RubricEditor({ enabled, rubricData, onToggle, onPatchData }) {
  const data = enabled
    ? normalizeRubric(rubricData || {})
    : normalizeRubric({});
  const patch = (mutator) => onPatchData(mutator(data));
  return (
    <div style={styles.controlGroup}>
      <button style={{ ...styles.chip, ...(enabled ? styles.chipActiveShort : {}) }} onClick={onToggle}>
        {`INCLUDE RUBRIC: ${enabled ? 'ON' : 'OFF'}`}
      </button>
      {enabled && (
        <div style={styles.rubricEditor}>
          <input
            style={styles.rubricInput}
            value={data.instructions}
            placeholder="GRADING INSTRUCTIONS FOR THE RUBRIC..."
            onChange={(event) => patch((current) => ({ ...current, instructions: event.target.value }))}
          />
          {data.rows.map((row, index) => (
            <div key={row.key} style={styles.rubricEditRow}>
              <input
                style={styles.rubricCriterion}
                value={row.criterion}
                onChange={(event) => patch((current) => ({ ...current, rows: current.rows.map((r, i) => (i === index ? { ...r, criterion: event.target.value } : r)) }))}
              />
              <input
                style={styles.rubricDescription}
                value={row.description}
                placeholder="EXPECTATIONS..."
                onChange={(event) => patch((current) => ({ ...current, rows: current.rows.map((r, i) => (i === index ? { ...r, description: event.target.value } : r)) }))}
              />
              <input
                type="number" min="0" max="100"
                style={styles.rubricPoints}
                value={row.points}
                onFocus={(event) => event.target.select()}
                onChange={(event) => patch((current) => ({ ...current, rows: current.rows.map((r, i) => (i === index ? { ...r, points: Math.max(0, Math.min(100, Number(event.target.value) || 0)) } : r)) }))}
              />
              <button style={styles.rubricRemove} onClick={() => patch((current) => ({ ...current, rows: current.rows.filter((_, i) => i !== index) }))}>X</button>
            </div>
          ))}
          <div style={styles.rubricEditRow}>
            <span style={{ ...styles.controlLabel, margin: 0 }}>{'LEVELS EDITABLE'}</span>
            {(data.levelLabels || []).map((label, levelIndex) => (
              <input
                key={levelIndex}
                style={{ ...styles.rubricPoints, flex: '1 1 52px', textAlign: 'left', minWidth: 0 }}
                value={label}
                onChange={(event) => patch((current) => ({ ...current, levelLabels: (current.levelLabels || []).map((l2, li) => (li === levelIndex ? event.target.value : l2)) }))}
              />
            ))}
          </div>
          {data.rows.length < 8 && (
            <button style={styles.rubricAdd} onClick={() => patch((current) => ({ ...current, rows: [...current.rows, { key: `r_${Date.now().toString(36)}`, criterion: 'NEW CRITERION', description: '', points: 1 }] }))}>
              + ADD CRITERION ROW
            </button>
          )}
          <div style={styles.impactHint}>PERFORMANCE LEVELS: EXCEEDS / MEETS / DEVELOPING / MISSING · +1 PAGE IN AUTO MODE · SLIGHTLY CALMS PANIC, LIFTS AVG</div>
        </div>
      )}
    </div>
  );
}

// Compact retro chip row for one customization axis.
function ControlGroup({ label, options, value, onChange }) {
  return (
    <div style={styles.controlGroup}>
      <span style={styles.controlLabel}>{label}</span>
      <div style={styles.chipRow}>
        {options.map((option) => (
          <button
            key={option.id}
            style={{ ...styles.chip, ...(value === option.id ? styles.chipActive : {}) }}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Click-to-edit inline text (player personalization on the preview).
// ---------------------------------------------------------------------------

function EditableText({ value, onCommit, style, multiline = false, minWidth = '60px' }) {
  const [draft, setDraft] = useState(null);
  const editing = draft !== null;

  const commit = () => {
    const next = String(draft ?? '').trim();
    setDraft(null);
    if (next && next !== value) onCommit(next);
  };

  const shared = {
    autoFocus: true,
    value: draft,
    onFocus: (event) => event.target.select(),
    onChange: (event) => setDraft(event.target.value),
    onBlur: commit,
    style: {
      ...style,
      width: '100%',
      minWidth,
      boxSizing: 'border-box',
      fontFamily: 'inherit',
      color: '#8a1f1f',
      background: 'rgba(57, 255, 20, 0.08)',
      border: '1px dashed #2f6f2f',
      outline: 'none',
      padding: multiline ? '4px 6px' : '0 4px'
    },
    onKeyDown: (event) => {
      if (event.key === 'Enter' && !multiline) commit();
      if (event.key === 'Escape') setDraft(null);
    }
  };

  if (editing && multiline) return <textarea rows={3} {...shared} />;
  if (editing) return <input {...shared} />;
  return (
    <span
      style={{ ...style, cursor: 'text', borderBottom: '1px dotted rgba(40, 40, 40, 0.55)' }}
      title="CLICK TO EDIT"
      onClick={() => setDraft(value)}
    >
      {value}
    </span>
  );
}

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Paper preview — subject-aware, PAGINATED school sheet with inline editing.
// ---------------------------------------------------------------------------

function paginate(doc) {
  // Physical page weights per item type — approximates a real photocopied page.
  const weightOf = (item) => {
    if (item.isTable) return 3.5;
    if (item.isHidden) return 3;
    const byType = { mc: 1.6, tf: 0.7, fill: 1, bonus: 1.1 };
    return Math.max(0.6, byType[item.type] || (item.lines || 2) / 2.2);
  };
  const pages = [];
  let page = { weight: 0.6, parts: [] };
  let part = null;
  const flushPart = () => {
    if (part && part.items.length) page.parts.push(part);
    part = null;
  };
  const flushPage = () => {
    flushPart();
    if (page.parts.length) pages.push(page);
    page = { weight: 0.6, parts: [] };
  };

  (doc.sections || []).forEach((section) => {
    const isHidden = (section.items || []).some((item) => item.isHidden);
    if (isHidden) flushPage(); // the hidden FRQ always stars on its own last page
    part = { section, items: [], continued: false, isHidden };
    section.items.forEach((item) => {
      if (item.isScratch) return; // scratch lives on its own page, not with the questions
      const weight = weightOf(item);
      if (page.weight + weight > 13 && (page.parts.length > 0 || part.items.length > 0)) {
        // part boundary on this page, then (CONT'D) on the fresh page
        flushPart();
        flushPage();
        part = { section, items: [], continued: true, isHidden };
      }
      part.items.push({ ...item, isHidden });
      page.weight += weight;
    });
    flushPart();
  });
  flushPage();
  if (doc.rubric && doc.rubricData) {
    pages.push({ rubric: true, blankHeaderOff: doc.blankHeader === false, weight: 1, parts: [] }); // rubric prints on its own final page
  }
  // blank-paper padding: every `doc.scratchPages` requested page is a real, empty page
  const scratchCount = Number(doc.scratchPages) || 0;
  for (let i = 0; i < scratchCount; i += 1) pages.push({ blank: true, blankHeaderOff: doc.blankHeader === false, weight: 1, parts: [] });
  if (doc.scratchWork) {
    pages.push({ scratch: true, blankHeaderOff: doc.blankHeader === false, weight: 1, parts: [{ section: { title: "SCRATCH WORK (DON'T GRADE THIS SIDE)" }, items: [], continued: false, isScratch: true }] });
  }
  if (!pages.length) {
    // BLANK PAPER: the run keeps the hostile 0-item sheet AND adds one extra
    // physical page — and the added page is blank.
    pages.push({ blankPaper: true, blankHeaderOff: doc.blankHeader === false, weight: 1, parts: [] });
    pages.push({ blank: true, blankExtra: true, blankHeaderOff: doc.blankHeader === false, weight: 1, parts: [] });
  }
  return pages;
}

function PaperPreview({ doc, onPatch, onCommitEdit, schoolType }) {
  const layout = doc.layout || 'general';
  const extras = doc.extras || {};
  const [pageIndex, setPageIndex] = useState(0);

  // Pure numbering pass: cumulative section offsets -> stable question numbers.
  const sections = (doc.sections || []).map((section, sectionIndex) => ({
    ...section,
    sectionIndex,
    items: (section.items || []).map((item, itemIndex) => ({
      ...item,
      itemIndex,
      points: item.points ?? section.pointsEach,
      options: item.type === 'mc' ? item.options : undefined,
      lines: item.lines ?? (item.type === 'short' ? 3 : 0),
      isHidden: Boolean(item.isHidden)
    }))
  }));
  const offsets = sections
    .map((section) => section.items.length)
    .reduce((acc, length) => [...acc, acc[acc.length - 1] + length], [0]);
  const numberedSections = sections.map((section, si) => ({
    ...section,
    items: section.items.map((item, ii) => ({ ...item, number: offsets[si] + ii + 1 }))
  }));

  const pages = paginate({ sections: numberedSections });
  const index = Math.min(Math.max(0, pageIndex), pages.length - 1);
  const page = pages[index] || pages[0];

  // ---- hybrid question editing: manual + AI prompt-modify ----
  const [aiBox, setAiBox] = useState(null); // { si, ii } per-item, or 'ALL'
  const [aiDraft, setAiDraft] = useState('');
  const [aiPending, setAiPending] = useState(false);
  // Click a question to select it — then the DELETE key removes it. Works
  // for every paper tool (quiz/test, homework, classwork handout).
  const [selected, setSelected] = useState(null); // { si, ii }
  const selectedKey = selected ? `${selected.si}-${selected.ii}` : null;

  const runAiEdit = async (target) => {
    const directive = String(aiDraft || '').trim();
    if (!directive || aiPending) return;
    setAiPending(true);
    try {
      if (target === 'ALL') {
        const items = (doc.sections || []).flatMap((section) => section.items || []);
        const check = screenPrompt(directive);
        if (!check.allowed) { setAiBox(null); setAiPending(false); return; }
        const rewritten = await rewriteAllItems({ items, prompt: directive, topic: doc.topic || doc.specMeta?.topic || '', subject: doc.subjectKey });
        const flatRewritten = rewritten.map((item) => item.prompt);
        let cursor = 0;
        onPatch((current) => withRecomputedTotals({
          ...current,
          sections: (current.sections || []).map((section) => ({
            ...section,
            items: (section.items || []).map((item) => {
              const next = flatRewritten[cursor] ?? item.prompt;
              cursor += 1;
              return { ...item, prompt: next };
            })
          }))
        }));
      } else {
        const { si, ii } = target;
        const item = ((doc.sections || [])[si] || {}).items?.[ii];
        if (item) {
          const check = screenPrompt(directive);
          if (!check.allowed) { setAiBox(null); setAiPending(false); return; }
          const result = await rewriteItem({ text: item.prompt, prompt: directive, choices: item.options || null, answer: item.answer ?? null, topic: doc.topic || doc.specMeta?.topic || '', subject: doc.subjectKey });
          if (result?.error) {
            setAiDraft('');
            setAiPending(false);
            window.alert(result.error + '\n\n(AI EDIT OFF — switch the HUD pill to AI: LOCAL settings, or edit the text manually.)');
            return;
          }
          onPatch((current) => withRecomputedTotals({
            ...current,
            sections: (current.sections || []).map((section, sIdx) => (
              sIdx === si
                ? { ...section, items: section.items.map((row, iIdx) => (iIdx === ii ? { ...row, prompt: result.text, ...(result.choices ? { options: result.choices } : {}) } : row)) }
                : section
            ))
          }));
        }
      }
      setAiBox(null);
      setAiDraft('');
    } finally {
      setAiPending(false);
    }
  };

  const deleteItem = (si, ii) => onPatch((current) => withRecomputedTotals({
    ...current,
    sections: (current.sections || []).map((section, sIdx) => (
      sIdx === si ? { ...section, items: section.items.filter((_, iIdx) => iIdx !== ii) } : section
    ))
  }));

  // A selected question dies when you press DELETE (typing fields are safe).
  useEffect(() => {
    if (!selected) return undefined;
    const handler = (event) => {
      if (event.key !== 'Delete') return;
      const target = event.target || {};
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable) return;
      event.preventDefault();
      deleteItem(selected.si, selected.ii);
      setSelected(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selected, deleteItem]);

  const duplicateItem = (si, ii) => onPatch((current) => withRecomputedTotals({
    ...current,
    sections: (current.sections || []).map((section, sIdx) => (
      sIdx === si
        ? { ...section, items: section.items.flatMap((row, iIdx) => (iIdx === ii ? [row, { ...row, isHidden: false }] : [row])) }
        : section
    ))
  }));

  const setItemPrompt = (sectionIndex, itemIndex, prompt) => onCommitEdit(prompt, () => (
    onPatch((current) => ({
      ...current,
      sections: current.sections.map((section, si) => (
        si === sectionIndex
          ? { ...section, items: section.items.map((item, ii) => (ii === itemIndex ? { ...item, prompt } : item)) }
          : section
      ))
    }))
  ));

  // CUSTOM distribution: click a point chip and hand out the absurd splits.
  const setItemPoints = (sectionIndex, itemIndex, raw) => onCommitEdit(raw, () => (
    onPatch((current) => withRecomputedTotals({
      ...current,
      sections: current.sections.map((section, si) => (
        si === sectionIndex
          ? { ...section, items: section.items.map((item, ii) => (ii === itemIndex ? { ...item, points: clampItemPoints(raw, item.points) } : item)) }
          : section
      ))
    }))
  ));

  // SECTION WEIGHTING: click the part header's PTS/Q and give every question
  // in that part a new point weight — on any tool's paper (quiz, HW, handout).
  const setSectionPoints = (sectionIndex, raw) => onCommitEdit(raw, () => (
    onPatch((current) => withRecomputedTotals({
      ...current,
      sections: (current.sections || []).map((section, si) => {
        if (si !== sectionIndex) return section;
        const pts = clampItemPoints(raw, section.pointsEach ?? 1);
        return {
          ...section,
          pointsEach: pts,
          pointsLabel: `${pts} PT EACH`,
          items: section.items.map((item) => (item.isScratch ? item : { ...item, points: pts }))
        };
      })
    }))
  ));

  const setDirections = (directions) => onCommitEdit(directions, () => onPatch((current) => ({ ...current, directions })));
  const setTitle = (title) => onCommitEdit(title, () => onPatch((current) => ({ ...current, title })));

  return (
    <div>
      <div style={{
        ...paperSheetStyles.paper,
        ...(page.blankHeaderOff ? { border: '2px solid #c9c3b0' } : {}),
        ...(doc.fontVibe === 'tiny' ? { fontSize: '0.66rem' } : {}),
        ...(doc.fontVibe === 'handwritten' ? { fontFamily: '"Comic Sans MS", "Segoe Print", cursive' } : {})
      }}>
        <PaperSheetHeader
          showPageHead={!page.blankHeaderOff}
          course={doc.subject || 'GENERAL ACADEMIC'}
          chips={[
            ...(doc.timeLimit ? [{ label: `TIME LIMIT: ${doc.timeLimit} MIN` }] : []),
            ...(doc.dueDate ? [{ label: `DUE: ${doc.dueDate.toUpperCase()}`, danger: doc.dueDate === 'break' }] : []),
            ...(doc.submission ? [{ label: `SUBMIT: ${doc.submission.toUpperCase()}` }] : []),
            ...(doc.estimateMinutes ? [{ label: `EST: ${doc.estimateMinutes}M` }] : []),
            { label: `TOTAL: ${doc.totalPoints} PTS` }
          ]}
          showSchool={!page.blankHeaderOff}
          showNameLine={!page.blankHeaderOff && !page.blank && !page.blankPaper}
          showBodyHead={!page.blank && !page.blankPaper && !page.rubric}
          schoolType={schoolType}
          title={<EditableText value={doc.title} onCommit={setTitle} />}
          kindChip={`${doc.kindLabel} · ${doc.totalItems ?? (doc.sections || []).reduce((n, s) => n + s.items.length, 0)} QUESTIONS ${doc.source === 'ai' ? '· AI DRAFT' : '· OFFLINE BANKS'}`}
          directions={<EditableText value={doc.directions || ''} onCommit={setDirections} multiline />}
        />

        {/* Cornell cue column */}
        {!page.blank && !page.blankPaper && (extras.cornell || { cues: [] }).cues.length > 0 && (
          <div style={styles.cornellBox}>
            <div style={styles.cornellCues}>
              <div style={styles.cornellHead}>CUES</div>
              {extras.cornell.cues.map((cue) => (
                <div key={cue} style={styles.cornellCue}>{cue}</div>
              ))}
            </div>
            <div style={styles.cornellNotes}>
              <div style={styles.cornellHead}>NOTES</div>
              {Array.from({ length: 12 }, (_, lineIndex) => (
                <div key={lineIndex} style={styles.paperAnswerLine} />
              ))}
            </div>
          </div>
        )}

        {/* diagrams / visuals */}
        {!page.blank && !page.blankPaper && (extras.diagrams || []).length > 0 && (
          <div style={styles.diagramRow}>
            {extras.diagrams.map((figure) => (
              <div key={figure} style={styles.diagramBox}>{figure}<div style={styles.diagramSpace} /></div>
            ))}
          </div>
        )}

        {/* subject extras — quote/source boxes removed by design; papers carry only
            their declared questions (formula boxes for math/science remain). */}
        {(!page.blank && !page.blankPaper && !page.rubric) && (extras.formulaBox || []).length > 0 && (
          <div style={styles.formulaBox}>
            <div style={styles.formulaBoxTitle}>FORMULA / REFERENCE BOX</div>
            {extras.formulaBox.map((line, i) => (
              <div key={i} style={styles.formulaLine}><MathText text={line} /></div>
            ))}
          </div>
        )}

        {/* RUBRIC page: printed table with the teacher's custom criteria */}
        {page.rubric && (
          <div>
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>{'GRADING RUBRIC — ATTACHED, AS PROMISED'}</span>
              <span style={styles.paperSectionPoints}>{'PRINTED · FINAL PAGE'}</span>
            </div>
            {page.blankHeaderOff ? null : (
              <div style={styles.paperSectionInstructions}>{'Student-facing criteria. Keep this side of the paper.'}</div>
            )}
            <div style={styles.rubricInstructions}>{doc.rubricData?.instructions || ''}</div>
            <div style={styles.rubricTable}>
              <div style={styles.rubricTableHead}>
                <span style={styles.rubricCellTitle}>CRITERION</span>
                <span style={styles.rubricCellTitle}>EXPECTATIONS</span>
                <span style={styles.rubricCellTitle}>PTS</span>
                <span style={styles.rubricCellTitle}>LEVELS</span>
              </div>
              {(doc.rubricData?.rows || []).map((row) => (
                <div key={row.key} style={styles.rubricTableRow}>
                  <span style={{ ...styles.rubricCell, fontWeight: 'bold' }}>{row.criterion}</span>
                  <span style={styles.rubricCell}>{row.description}</span>
                  <span style={{ ...styles.rubricCell, textAlign: 'center' }}>{row.points}</span>
                  <span style={styles.rubricCell}>{(doc.rubricData?.levelLabels || ['Exceeds', 'Meets', 'Developing', 'Missing']).join(' / ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* blank-paper page: nothing between header and footer. Intentionally hostile. */}
        {page.blankPaper && (
          <div style={page.blankHeaderOff ? styles.blankPure : styles.blankPaperNote}>
            {page.blankHeaderOff ? '' : '— THIS PAPER IS BLANK. THERE ARE NO QUESTIONS. USE IT TO JUDGE EVERYONE. —'}
          </div>
        )}
        {page.blank && !page.blankPaper && (
          doc.blankScratch ? (
            <div>
              <div style={styles.blankScratchLabel}>[SCRATCH PAPER / WORKSPACE — DO NOT GRADE]</div>
              <div style={styles.scratchBox}>
                {Array.from({ length: 24 }, (_, lineIndex) => (
                  <div key={lineIndex} style={styles.scratchLine} />
                ))}
              </div>
            </div>
          ) : (
            <div style={page.blankHeaderOff ? styles.blankPure : styles.blankPaperNote}>
              {page.blankHeaderOff ? '' : '[BLANK SHEET — NO CONTENT]'}
            </div>
          )
        )}

        {/* AI MODIFY ALL — hybrid editing at assignment scale */}
        {!page.blank && !page.blankPaper && !page.rubric && (doc.sections || []).some((section) => (section.items || []).length) && (
          <div style={styles.aiBox}>
            <span style={styles.aiBarLabel}>AI MODIFY ALL</span>
            <input
              style={styles.aiInput}
              value={aiDraft}
              placeholder="ONE PROMPT FOR EVERY QUESTION"
              onChange={(event) => setAiDraft(event.target.value)}
            />
            <button style={styles.aiApply} disabled={aiPending || !aiDraft.trim()} onClick={() => runAiEdit('ALL')}>
              {aiPending ? 'REWIRING…' : `REWRITE ${(doc.sections || []).reduce((n, s) => n + (s.items || []).length, 0)} ITEMS`}
            </button>
            <button style={styles.aiCancel} onClick={() => setAiDraft('')}>CLR</button>
          </div>
        )}

        {page.parts.map((part, partIndex) => (
          <div key={part.section.title + partIndex} style={styles.paperSection}>
            {part.isScratch && (
              <div>
                <div style={styles.paperSectionHead}>
                  <span style={styles.paperSectionTitle}>{part.section.title.toUpperCase()}</span>
                  <span style={styles.paperSectionPoints}>UNGRADED · SHOW THE CHAOS</span>
                </div>
                <div style={styles.scratchBox}>
                  {Array.from({ length: 24 }, (_, lineIndex) => (
                    <div key={lineIndex} style={styles.scratchLine} />
                  ))}
                </div>
                <div style={styles.paperSectionInstructions}>{part.section.instructions}</div>
              </div>
            )}
            {!part.isScratch && (
            <div>
            {part.isHidden && (
              <div style={styles.hiddenWarn}>SURPRISE — DO NOT SKIP. THE PAPER WAS NEVER ONE-SIDED.</div>
            )}
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>{part.continued ? `${part.section.title} (CONT'D)` : part.section.title.toUpperCase()}</span>
              <span style={styles.paperSectionPoints}>
                {!part.continued && (
                  <>
                    <EditableText
                      value={String(part.section.pointsEach ?? 0)}
                      onCommit={(next) => setSectionPoints(part.section.sectionIndex, next)}
                      title="CLICK TO SET THE POINT WEIGHT FOR EVERY QUESTION IN THIS PART"
                      minWidth="22px"
                    />
                    <span style={styles.paperSectionPtsNote}>{' PTS/Q · '}</span>
                  </>
                )}
                <span>{`Q${part.items[0].number}–${part.items[part.items.length - 1].number}`}</span>
              </span>
            </div>
            {!part.continued && part.section.instructions && (
              <div style={styles.paperSectionInstructions}>{part.section.instructions}</div>
            )}
            {part.items.map((item) => (
              <div
                key={item.number}
                style={{
                  ...styles.paperItem,
                  ...((!part.isScratch && selectedKey === `${item.sectionIndex}-${item.itemIndex}`) ? styles.paperItemSelected : {})
                }}
                onClick={() => (!part.isScratch && setSelected({ si: item.sectionIndex, ii: item.itemIndex }))}
                title={part.isScratch ? undefined : 'CLICK TO SELECT — PRESS DELETE TO REMOVE'}
              >
                <div style={styles.paperItemRow}>
                  <span style={styles.paperItemNumber}>{item.number}.</span>
                  <span style={styles.paperItemPrompt}>
                    <EditableText
                      value={item.prompt}
                      onCommit={(next) => setItemPrompt(item.sectionIndex, item.itemIndex, next)}
                      multiline
                    />
                  </span>
                  <span style={{ ...styles.paperItemPoints, ...(item.isHidden ? styles.paperItemPointsHidden : {}) }}>
                    <EditableText
                      value={String(item.points ?? 0)}
                      onCommit={(next) => setItemPoints(item.sectionIndex, item.itemIndex, next)}
                      title="CLICK TO EDIT THIS QUESTION'S POINT WEIGHT"
                    />
                  </span>
                </div>
                {item.isTable && (extras.observationTable || {}).columns && (
                  <LabTable table={extras.observationTable} />
                )}
                {/* ONE question = ONE item: MC choices render inline on the same row chain,
                    clearly labeled as answer choices — they never read as extra questions. */}
                {(item.options || []).length > 0 && (
                  <div style={{ ...styles.mcOptions, ...styles.mcOptionsColumn }}>
                    <span style={styles.mcOptionsLabel}>{doc.answerFormat === 'circle' ? 'ANSWER CHOICES (CIRCLE ONE) →' : 'ANSWER CHOICES (BUBBLE ONE) →'}</span>
                    <div style={styles.mcCircleColumn}>
                      {item.options.map((option, optionIndex) => (
                        <div key={optionIndex} style={styles.mcCircleRow}>
                          {doc.answerFormat === 'circle' ? null : (
                            <span style={styles.mcBubble}>{'◯'}</span>
                          )}
                          <span style={styles.mcCircleLetter}>{`${String.fromCharCode(65 + optionIndex)}.`}</span>
                          <span style={styles.mcCircleText}>{option}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {/* T/F prints its own answer markers to circle — the type is
                    unmistakable on the paper, same treatment for every subject. */}
                {item.type === 'tf' && (
                  <div style={styles.tfMarkerRow}>
                    <span style={styles.tfMarkerLabel}>{'TRUE / FALSE (CIRCLE ONE) →'}</span>
                    <span style={styles.tfMark}>{'◯ T'}</span>
                    <span style={styles.tfMark}>{'◯ F'}</span>
                  </div>
                )}
                {!item.isTable && (item.options || []).length === 0 && (item.lines || 0) > 0 && layout !== 'problems' && Array.from({ length: item.lines }, (_, lineIndex) => (
                  <div key={lineIndex} style={styles.paperAnswerLine} />
                ))}
                {layout === 'problems' && (item.lines || 0) >= 3 && !item.isTable && (item.options || []).length === 0 && (
                  <div style={styles.workspaceBox}>
                    <div style={styles.workspaceHint}>{extras.workLabel || 'Show your work:'}</div>
                    {Array.from({ length: item.lines }, (_, lineIndex) => (
                      <div key={lineIndex} style={styles.workspaceLine} />
                    ))}
                  </div>
                )}
                {/* hybrid editing: inline manual + AI prompt-modify */}
                {!part.isScratch && (
                <div style={styles.itemActions}>
                  <button style={styles.itemActionBtn} onClick={() => { setAiBox(aiBox?.si === item.sectionIndex && aiBox?.ii === item.itemIndex ? null : { si: item.sectionIndex, ii: item.itemIndex }); setAiDraft(''); }}>
                    AI EDIT
                  </button>
                  <button style={styles.itemActionBtn} onClick={() => duplicateItem(item.sectionIndex, item.itemIndex)} title="Duplicate question">DUP</button>
                  <button style={styles.itemActionDelete} onClick={() => deleteItem(item.sectionIndex, item.itemIndex)} title="Delete question">DEL</button>
                </div>
                )}
                {aiBox && aiBox.si === item.sectionIndex && aiBox.ii === item.itemIndex && (
                  <div style={styles.aiBox}>
                    <input
                      style={styles.aiInput}
                      value={aiDraft}
                      placeholder="AI EDIT PROMPT"
                      onChange={(event) => setAiDraft(event.target.value)}
                      onKeyDown={(event) => { if (event.key === 'Enter' && !aiPending) runAiEdit({ si: item.sectionIndex, ii: item.itemIndex }); }}
                    />
                    <button style={styles.aiApply} disabled={aiPending} onClick={() => runAiEdit({ si: item.sectionIndex, ii: item.itemIndex })}>
                      {aiPending ? 'REWIRING…' : 'APPLY'}
                    </button>
                    <button style={styles.aiCancel} onClick={() => setAiBox(null)}>X</button>
                  </div>
                )}
              </div>
            ))}
            </div>
            )}
          </div>
        ))}

        {extras.signatureBox && (
          <div style={styles.signatureBox}>
            <div style={styles.signatureLine}>{'GUARDIAN SIGNATURE: ______________________'}</div>
            <div style={styles.signatureLine}>{'DATE: ____________  COMMENTS: ______________________'}</div>
          </div>
        )}

        {(doc.answerKey || []).length > 0 && (
          <details style={styles.paperKey}>
            <summary style={styles.paperKeySummary}>TEACHER ANSWER KEY (DO NOT PHOTOGRAPH)</summary>
            {(doc.answerKey || []).map((line, i) => (
              <div key={i} style={styles.paperKeyItem}>{line}</div>
            ))}
          </details>
        )}
      </div>

      {/* pagination footer */}
      {pages.length > 1 && (
        <div style={styles.pageNav}>
          <button
            style={{ ...styles.pageNavBtn, ...(index <= 0 ? styles.pageNavDisabled : {}) }}
            disabled={index <= 0}
            onClick={() => setPageIndex(index - 1)}
          >
            &larr;
          </button>
          <span style={styles.pageNavLabel}>{`PAGE ${index + 1} OF ${pages.length}`}</span>
          <button
            style={{ ...styles.pageNavBtn, ...(index >= pages.length - 1 ? styles.pageNavDisabled : {}) }}
            disabled={index >= pages.length - 1}
            onClick={() => setPageIndex(index + 1)}
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

const clampItemPoints = (raw, currentValue) => {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n)) return Math.max(0, currentValue ?? 0);
  return Math.max(0, Math.min(1000, n));
};

// The rendered observation grid for lab sheets.
function LabTable({ table }) {
  return (
    <div style={styles.labTable}>
      <div style={styles.labTableHead}>
        {table.columns.map((column) => (
          <span key={column} style={styles.labTableCellTitle}>{column}</span>
        ))}
      </div>
      {Array.from({ length: table.rows || 3 }, (_, rowIndex) => (
        <div key={rowIndex} style={styles.labTableRow}>
          {table.columns.map((column, columnIndex) => (
            <span key={columnIndex} style={styles.labTableCell}>
              {columnIndex === 0 ? `T${rowIndex + 1}` : ''}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}



// ---------------------------------------------------------------------------
// Slide preview — chalkboard. Supports single slides and full DECKS
// (one slide at a time with ←/→ nav, per-slide text rules, theme chaos).
// Zero bullet points. Always.
// ---------------------------------------------------------------------------

function SlidePreview({ doc, onPatch, onCommitEdit }) {
  const deck = Array.isArray(doc.slides) ? doc.slides : null;
  const [slideIndex, setSlideIndex] = useState(0);

  if (!deck) {
    // legacy single-slide shape
    const setTitle = (title) => onCommitEdit(title, () => onPatch((current) => ({ ...current, title })));
    const setCaption = (caption) => onCommitEdit(caption, () => onPatch((current) => ({ ...current, caption })));
    return (
      <div style={styles.board}>
        <div style={styles.boardTitle}>
          <EditableText value={doc.title} onCommit={setTitle} />
        </div>
        <div style={styles.boardSubject}>{doc.subject}</div>
        <pre style={styles.boardArt}>{doc.artText}</pre>
        <div style={styles.boardCaption}>
          <EditableText value={doc.caption} onCommit={setCaption} multiline />
        </div>
        <div style={styles.boardFooter}>VISUAL-ONLY SLIDE &middot; ZERO BULLET POINTS &middot; {doc.source === 'ai' ? 'AI DRAFT' : 'OFFLINE TEMPLATE'}</div>
      </div>
    );
  }

  const index = Math.min(Math.max(0, slideIndex), deck.length - 1);
  const slide = deck[index];
  const chaos = doc.transitionChaos;
  const boardStyle = {
    ...styles.board,
    ...(chaos === 'neon' ? { backgroundColor: '#2a0e2a', borderColor: '#ff4dd2', fontFamily: '"Comic Sans MS", cursive' } : {}),
    ...(chaos === 'starwipe' ? { borderColor: '#f6d365' } : {})
  };

  const patchSlide = (patch) => onPatch((current) => ({
    ...current,
    slides: (current.slides || []).map((entry, si) => (si === index ? { ...entry, ...patch } : entry))
  }));

  return (
    <div>
      <div style={boardStyle}>
        <div style={styles.boardSubject}>
          {`${doc.subject} · SLIDE ${index + 1} OF ${deck.length}${chaos === 'starwipe' ? ' · ✦ STAR-WIPE INCOMING ✦' : ''}`}
        </div>
        {slide.title && (
          <div style={styles.boardTitle}>
            <EditableText value={slide.title} onCommit={(title) => onCommitEdit(title, () => patchSlide({ title }))} />
          </div>
        )}
        <pre style={styles.boardArt}>{slide.artText}</pre>
        {slide.caption && (
          <div style={styles.boardCaption}>
            <EditableText value={slide.caption} onCommit={(caption) => onCommitEdit(caption, () => patchSlide({ caption }))} />
          </div>
        )}
        {!slide.caption && !slide.title && (
          <div style={styles.boardCaption}>{'[ NO TEXT — PURE IMPROV. GESTURE MEANINGFULLY. ]'}</div>
        )}
        <div style={styles.boardFooter}>
          VISUAL-ONLY &middot; ZERO BULLET POINTS{doc.printHandout ? ' · PRINT HANDOUTS ON — TONER ALERT' : ''} · {doc.source === 'ai' ? 'AI DRAFT' : 'OFFLINE TEMPLATE'}
        </div>
      </div>
      {deck.length > 1 && (
        <div style={styles.pageNav}>
          <button
            style={{ ...styles.pageNavBtn, ...(index <= 0 ? styles.pageNavDisabled : {}) }}
            disabled={index <= 0}
            onClick={() => setSlideIndex(index - 1)}
          >
            &larr;
          </button>
          <span style={styles.pageNavLabel}>{`SLIDE ${index + 1} OF ${deck.length}`}</span>
          <button
            style={{ ...styles.pageNavBtn, ...(index >= deck.length - 1 ? styles.pageNavDisabled : {}) }}
            disabled={index >= deck.length - 1}
            onClick={() => setSlideIndex(index + 1)}
          >
            &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

const styles = {
  tab: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflowY: 'auto'
  },
  chatPanel: {
    margin: '8px 12px 0',
    backgroundColor: '#0f130f',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    padding: '8px 10px'
  },
  chatPanelSlim: {
    margin: '8px 12px 0',
    backgroundColor: '#0f130f',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    padding: '6px 10px'
  },
  chatHead: { display: 'flex', alignItems: 'center', gap: '8px' },
  chatToggle: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#39FF14',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '2px 4px'
  },
  chatHeadStatus: {
    color: '#9acb92',
    fontSize: '0.54rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '3px 9px',
    backgroundColor: '#0c0c0c',
    whiteSpace: 'nowrap'
  },
  chatClear: {
    marginLeft: 'auto',
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    letterSpacing: '1px',
    color: '#ff5a5a',
    backgroundColor: '#271414',
    border: '1px solid #7a2020',
    borderRadius: '5px',
    padding: '4px 8px',
    cursor: 'pointer'
  },
  chatLog: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    maxHeight: '180px',
    overflowY: 'auto',
    margin: '8px 0',
    padding: '6px 8px',
    backgroundColor: '#0b0e0b',
    border: '1px solid #243124',
    borderRadius: '6px'
  },
  chatEmpty: { color: '#4a5a4a', fontSize: '0.6rem', letterSpacing: '0.5px' },
  chatYou: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    backgroundColor: '#18281c',
    border: '1px solid #2f6f2f',
    borderRadius: '8px 8px 2px 8px',
    padding: '6px 9px'
  },
  chatAi: {
    alignSelf: 'flex-start',
    maxWidth: '88%',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    backgroundColor: '#101a10',
    border: '1px solid #39FF1444',
    borderRadius: '8px 8px 8px 2px',
    padding: '6px 9px'
  },
  chatRole: { color: '#5e7a5e', fontSize: '0.48rem', fontWeight: 'bold', letterSpacing: '2px' },
  chatText: { color: '#e8e4d4', fontSize: '0.66rem', lineHeight: 1.5 },
  chatError: { color: '#ff8a7a', fontWeight: 'bold' },
  chatChip: {
    alignSelf: 'flex-start',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    borderRadius: '4px',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    padding: '2px 7px'
  },
  chatThinking: { color: '#f6d365', fontSize: '0.6rem', letterSpacing: '2px', animation: 'none' },
  chatInputRow: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' },
  chatInput: {
    flex: '1 1 220px',
    minWidth: '160px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '10px 12px',
    outline: 'none'
  },
  chatSend: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  chatRetry: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px dashed #f6d365',
    borderRadius: '6px',
    padding: '9px 10px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  aiBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
    margin: '8px 12px 0',
    padding: '8px 10px',
    backgroundColor: '#0f130f',
    border: '2px solid #39FF14',
    borderRadius: '8px',
    boxShadow: '0 0 12px rgba(57, 255, 20, 0.18)'
  },
  aiModeChip: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#9acb92',
    backgroundColor: '#0c0c0c',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer'
  },
  aiModeActive: {
    color: '#000000',
    backgroundColor: '#39FF14',
    border: '1px solid #24a10e'
  },
  aiBarInput: {
    flex: '1 1 260px',
    minWidth: '180px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '10px 12px',
    outline: 'none'
  },
  aiBarSubmit: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#00FFFF',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  aiBarStatus: {
    color: '#9acb92',
    fontSize: '0.54rem',
    letterSpacing: '1px',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '5px 10px',
    backgroundColor: '#0c0c0c',
    whiteSpace: 'nowrap'
  },
  planCard: {
    width: '100%',
    maxWidth: '720px',
    maxHeight: '84vh',
    overflowY: 'auto',
    backgroundColor: '#161616',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '18px',
    boxShadow: '0 0 22px rgba(57, 255, 20, 0.28)'
  },
  planCardHead: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '0.86rem',
    marginBottom: '12px'
  },
  planRow: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' },
  planInput: {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '8px 9px',
    outline: 'none'
  },
  planTitleInput: { flex: '1 1 220px', fontWeight: 'bold', fontSize: '0.78rem' },
  planPtsLabel: {
    color: '#9acb92',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },
  planPtsInput: { width: '70px' },
  planItemsHead: {
    color: '#8a8a8a',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    margin: '10px 0 6px'
  },
  planItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    maxHeight: '40vh',
    overflowY: 'auto'
  },
  planItem: { display: 'flex', alignItems: 'center', gap: '6px' },
  planItemNo: { color: '#39FF14', fontSize: '0.6rem', fontWeight: 'bold', minWidth: '26px' },
  planItemKind: { width: '90px', flex: '0 0 90px' },
  planItemNote: { flex: 1, minWidth: '120px' },
  planItemPts: { width: '54px', flex: '0 0 54px' },
  planRefine: { display: 'flex', gap: '6px', flex: '1 1 auto', margin: '10px 0 0' },
  planRefineBtn: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '8px 10px',
    cursor: 'pointer'
  },
  planActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '8px',
    marginTop: '12px'
  },
  planCancel: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    color: '#ddd',
    backgroundColor: 'transparent',
    border: '1px solid #888',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer'
  },
  planApprove: {
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 16px',
    cursor: 'pointer',
    boxShadow: '0 0 10px rgba(57, 255, 20, 0.35)'
  },
  topBar: {
    position: 'sticky',
    top: 0,
    zIndex: 3,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  hubTitle: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '0.95rem'
  },
  hubVersion: {
    color: '#666',
    fontWeight: 'normal',
    fontSize: '0.66rem',
    letterSpacing: '1px'
  },
  libCountChip: {
    color: '#f6d365',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #7a5f1d',
    borderRadius: '999px',
    padding: '3px 10px',
    backgroundColor: '#1a1608'
  },
  topHint: {
    marginLeft: 'auto',
    color: '#3d3d3d',
    fontSize: '0.6rem',
    letterSpacing: '2px'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer'
  },

  // --- hub ---
  hub: {
    padding: '18px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  hubGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '12px'
  },
  hubCard: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '6px',
    textAlign: 'left',
    fontFamily: 'inherit',
    padding: '16px',
    minHeight: '118px',
    borderRadius: '10px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2b2b2b',
    backgroundColor: '#141414',
    cursor: 'pointer'
  },
  hubBox: {
    color: '#39FF14',
    fontWeight: 'bold',
    fontSize: '1.35rem',
    letterSpacing: '2px',
    textShadow: '0 0 10px rgba(57, 255, 20, 0.4)'
  },
  hubIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '52px',
    marginBottom: '2px',
    opacity: 0.92,
    transition: 'opacity 120ms ease'
  },
  hubIconHover: {
    opacity: 1
  },
  hubIconSvgHover: {
    filter: 'brightness(1.25) drop-shadow(0 0 6px rgba(57, 255, 20, 0.9)) drop-shadow(0 0 14px rgba(57, 255, 20, 0.45))'
  },
  hubCardHover: {
    borderColor: '#39FF14',
    backgroundColor: '#171b17',
    boxShadow: '0 0 14px rgba(57, 255, 20, 0.18)'
  },
  hubBadge: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderRadius: '999px',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    padding: '1px 8px'
  },
  hubLabel: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    fontSize: '0.8rem',
    letterSpacing: '1px'
  },
  hubSub: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5
  },
  hubFooter: {
    color: '#3d3d3d',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    textAlign: 'center',
    borderTop: '1px solid #252525',
    paddingTop: '10px'
  },

  // --- tool workspace (centered maker; preview opens on demand in a modal) ---
  workspace: {
    display: 'flex',
    justifyContent: 'center',
    padding: '12px',
    alignItems: 'flex-start'
  },
  toolCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    width: '100%',
    maxWidth: '920px',
    minWidth: 0
  },
  panel: {
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px'
  },
  panelTitle: {
    color: '#39FF14',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  panelSub: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '0.5px',
    marginTop: '3px',
    marginBottom: '10px'
  },
  courseSelect: {
    width: '100%',
    boxSizing: 'border-box',
    marginTop: '8px',
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px 10px',
    outline: 'none',
    cursor: 'pointer'
  },
  courseMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px',
    flexWrap: 'wrap'
  },
  courseTag: {
    color: '#00FFFF',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #006666',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#0c1a1a'
  },
  courseLayout: {
    color: '#5e6e5e',
    fontSize: '0.58rem',
    letterSpacing: '1px'
  },
  prepTagRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    flexWrap: 'wrap',
    marginTop: '10px'
  },
  prepTag: {
    color: '#9acb92',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2b3524',
    borderRadius: '999px',
    padding: '3px 9px',
    backgroundColor: '#101408'
  },
  prepTagBlank: {
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    border: '1px solid #f6d365',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderRadius: '999px',
    padding: '3px 9px'
  },
  startBlankButton: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    border: '2px dashed #0072B2',
    borderRadius: '6px',
    padding: '5px 10px',
    cursor: 'pointer'
  },
  quickLabel: {
    color: '#6f7f6f',
    fontSize: '0.6rem',
    letterSpacing: '1.5px',
    marginTop: '10px',
    marginBottom: '6px'
  },
  presetRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  presetButton: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px solid #7a5f1d',
    borderRadius: '6px',
    padding: '6px 9px',
    cursor: 'pointer'
  },
  promptRow: {
    display: 'flex',
    gap: '6px'
  },
  promptInput: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px 10px',
    outline: 'none'
  },
  blockBanner: {
    marginTop: '10px',
    color: '#ff5a5a',
    backgroundColor: '#1a0d0d',
    border: '2px solid #ff5a5a',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    boxShadow: '0 0 12px rgba(255, 90, 90, 0.35)'
  },
  pendingLine: {
    marginTop: '10px',
    color: '#00FFFF',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  noticeChip: {
    marginTop: '10px',
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '5px 9px',
    backgroundColor: '#0f1a0f',
    display: 'inline-block'
  },

  // --- customization controls + impact ---
  controlGroup: {
    marginTop: '9px'
  },
  controlLabel: {
    display: 'block',
    color: '#6f7f6f',
    fontSize: '0.58rem',
    letterSpacing: '2px',
    marginBottom: '5px'
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  chip: {
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#111',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2b2b2b',
    borderRadius: '999px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  chipActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  impactCard: {
    marginTop: '12px',
    border: '1px solid #006666',
    borderRadius: '8px',
    backgroundColor: '#0c1416',
    padding: '10px'
  },
  impactCardTitle: {
    color: '#00FFFF',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    marginBottom: '8px'
  },
  impactRows: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  impactStat: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '8px',
    alignItems: 'baseline'
  },
  impactStatLabel: {
    color: '#7a8a8a',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  impactStatValue: {
    fontWeight: 'bold',
    fontSize: '0.78rem'
  },
  impactHint: {
    color: '#3d5d5d',
    fontSize: '0.55rem',
    letterSpacing: '1px',
    marginTop: '8px'
  },

  // --- actions (PREVIEW + PUBLISH primary pair; secondary save/push/close) ---
  primaryActionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px'
  },
  previewActionButton: {
    flex: '0 0 auto',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer'
  },
  publishActionButton: {
    flex: 1,
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 20px',
    cursor: 'pointer',
    boxShadow: '0 4px #24a10e'
  },
  publishActionDisabled: {
    opacity: 0.4,
    boxShadow: 'none',
    cursor: 'not-allowed'
  },
  actionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px'
  },
  actionButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '9px 12px',
    cursor: 'pointer'
  },
  actionButtonPush: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '6px',
    padding: '9px 12px',
    cursor: 'pointer'
  },
  actionGhost: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    letterSpacing: '1px',
    color: '#999',
    backgroundColor: 'transparent',
    border: '1px solid #444',
    borderRadius: '6px',
    padding: '9px 12px',
    cursor: 'pointer'
  },
  actionDisabled: {
    opacity: 0.35,
    cursor: 'not-allowed'
  },
  // --- paper sheet styles live in ./paperSheetStyles.js (shared with SyllabusPreview)

  // subject-aware layout blocks
  sourceQuoteBox: {
    marginTop: '12px',
    marginInline: '18px',
    borderLeft: '4px solid #1c1c1c',
    backgroundColor: 'rgba(28, 28, 28, 0.05)',
    padding: '10px 14px'
  },
  sourceQuoteText: {
    fontStyle: 'italic',
    fontSize: '0.8rem',
    lineHeight: 1.6,
    textIndent: '18px'
  },
  sourceQuoteSource: {
    textAlign: 'right',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    marginTop: '4px'
  },
  formulaBox: {
    marginTop: '12px',
    border: '2px solid #1c1c1c',
    borderRadius: '4px',
    padding: '8px 12px',
    backgroundColor: '#fdf7e2'
  },
  formulaBoxTitle: {
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    borderBottom: '1px solid #1c1c1c',
    paddingBottom: '3px',
    marginBottom: '5px'
  },
  formulaLine: {
    fontSize: '0.68rem',
    fontWeight: 'bold',
    lineHeight: 1.9,
    whiteSpace: 'pre-wrap'
  },
  passageBox: {
    margin: '12px 18px 0',
    border: '1px solid #1c1c1c',
    padding: '10px 14px',
    backgroundColor: '#fdfaf0'
  },
  passageText: {
    fontStyle: 'italic',
    fontSize: '0.76rem',
    lineHeight: 1.7,
    whiteSpace: 'pre-line'
  },
  passageSource: {
    textAlign: 'right',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    marginTop: '4px'
  },
  workspaceBox: {
    margin: '6px 20px 0 26px',
    border: '1.5px solid #6a6a6a',
    borderRadius: '3px',
    padding: '6px 10px',
    backgroundColor: '#faf6ea'
  },
  workspaceHint: {
    fontSize: '0.6rem',
    fontStyle: 'italic',
    color: '#333'
  },
  workspaceLine: {
    borderBottom: '1px solid #b9b3a2',
    height: '22px'
  },
  mcOptions: {
    margin: '4px 0 0 26px',
    display: 'flex',
    alignItems: 'baseline',
    gap: '7px',
    flexWrap: 'wrap'
  },
  mcOptionsLabel: {
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#555',
    border: '1px solid #bbb',
    borderRadius: '4px',
    padding: '1px 5px',
    backgroundColor: 'rgba(28, 28, 28, 0.05)',
    whiteSpace: 'nowrap'
  },
  mcOptionsLine: {
    fontSize: '0.68rem',
    lineHeight: 1.7,
    flex: '1 1 auto',
    minWidth: 0
  },
  // CHOICES — label stacked above, each choice on its own line A. / B. / C. / D.,
  // pinned to the left edge (same left margin as the question text).
  mcOptionsColumn: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    flexWrap: 'nowrap'
  },
  mcCircleColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: '2px',
    fontSize: '0.68rem',
    lineHeight: 1.7,
    flex: '1 1 auto',
    width: '100%',
    minWidth: 0,
    textAlign: 'left'
  },
  mcCircleRow: {
    display: 'flex',
    gap: '5px',
    alignItems: 'baseline',
    justifyContent: 'flex-start',
    textAlign: 'left'
  },
  mcCircleLetter: {
    fontWeight: 'bold',
    minWidth: '16px',
    color: '#1c1c1c'
  },
  mcCircleText: {
    color: '#2b2b2b'
  },
  // BUBBLE IN — a classic one-row bubble strip: ◯ A ◯ B ◯ C ◯ D
  mcBubbleStrip: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    fontSize: '0.68rem',
    lineHeight: 1.7,
    flex: '1 1 auto',
    minWidth: 0
  },
  mcBubbleChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '3px',
    whiteSpace: 'nowrap'
  },
  mcBubble: {
    fontSize: '0.82rem',
    color: '#1c1c1c',
    lineHeight: 1
  },
  mcBubbleText: {
    color: '#2b2b2b'
  },
  // T/F answer markers — circles to fill, the same on every subject paper
  tfMarkerRow: {
    margin: '4px 0 0 26px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  tfMarkerLabel: {
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#555',
    border: '1px solid #bbb',
    borderRadius: '4px',
    padding: '1px 5px',
    backgroundColor: 'rgba(28, 28, 28, 0.05)',
    whiteSpace: 'nowrap'
  },
  tfMark: {
    fontSize: '0.82rem',
    color: '#1c1c1c',
    lineHeight: 1
  },

  // SECTION ORDER — drag the paper's parts into the flow you want
  sectionOrderBlock: {
    marginTop: '12px',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    backgroundColor: 'rgba(57, 255, 20, 0.04)',
    padding: '10px'
  },
  sectionOrderRows: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '6px'
  },
  sectionOrderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '5px 8px',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    cursor: 'grab',
    userSelect: 'none'
  },
  sectionOrderRowActive: {
    border: '1px solid #39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.25)'
  },
  sectionOrderHandle: {
    color: '#666',
    fontSize: '0.8rem',
    lineHeight: 1
  },
  sectionOrderIndex: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    minWidth: '18px'
  },
  sectionOrderLabel: {
    color: '#ccc',
    fontSize: '0.68rem',
    letterSpacing: '1px',
    flex: 1
  },
  sectionOrderCount: {
    color: '#888',
    fontSize: '0.62rem',
    whiteSpace: 'nowrap'
  },
  sectionOrderEmpty: {
    color: '#666',
    fontSize: '0.64rem',
    letterSpacing: '1px'
  },
  sectionOrderFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '8px',
    color: '#8a8a8a',
    fontSize: '0.58rem',
    letterSpacing: '0.5px'
  },

  // lab observation grid
  labTable: {
    margin: '6px 20px 0 26px',
    border: '2px solid #1c1c1c'
  },
  labTableHead: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    borderBottom: '2px solid #1c1c1c',
    backgroundColor: 'rgba(28,28,28,0.07)'
  },
  labTableCellTitle: {
    padding: '4px 6px',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderRight: '1px solid #1c1c1c'
  },
  labTableRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    borderBottom: '1px solid #1c1c1c'
  },
  labTableCell: {
    padding: '12px 6px',
    fontSize: '0.66rem',
    borderRight: '1px solid #1c1c1c',
    minHeight: '30px'
  },

  paperSection: {
    marginTop: '14px'
  },
  paperSectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
    borderBottom: '2px solid #1c1c1c',
    paddingBottom: '3px'
  },
  paperSectionTitle: {
    fontWeight: 'bold',
    fontSize: '0.78rem',
    letterSpacing: '2px'
  },
  paperSectionPoints: {
    fontSize: '0.6rem',
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'baseline',
    gap: '3px'
  },
  paperSectionPtsNote: {
    fontSize: '0.56rem',
    color: '#555',
    letterSpacing: '1px'
  },
  paperSectionInstructions: {
    fontSize: '0.62rem',
    fontStyle: 'italic',
    marginTop: '2px'
  },
  paperItem: {
    marginTop: '8px'
  },
  paperItemSelected: {
    outline: '2px dashed #39FF14',
    outlineOffset: '2px',
    backgroundColor: 'rgba(57, 255, 20, 0.06)',
    cursor: 'pointer'
  },
  paperItemRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'baseline',
    fontSize: '0.74rem',
    lineHeight: 1.5
  },
  paperItemNumber: {
    fontWeight: 'bold',
    flex: '0 0 20px'
  },
  paperItemPrompt: {
    flex: 1
  },
  paperItemPoints: {
    flex: '0 0 auto',
    fontSize: '0.62rem'
  },
  paperAnswerLine: {
    borderBottom: '1px dotted #555',
    height: '16px',
    marginLeft: '26px',
    marginRight: '30px'
  },
  scratchRow: {
    marginTop: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap'
  },

  // page count / rubric / blank dressing
  rubricEditor: {
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '8px',
    backgroundColor: '#0f0f0f'
  },
  rubricInput: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '4px',
    padding: '5px 8px',
    outline: 'none'
  },
  rubricEditRow: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center'
  },
  rubricCriterion: {
    flex: '0 0 90px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '4px 6px',
    outline: 'none'
  },
  rubricDescription: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    color: '#bbb',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '4px',
    padding: '4px 6px',
    outline: 'none'
  },
  rubricPoints: {
    flex: '0 0 44px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    color: '#f6d365',
    backgroundColor: '#0d0d0d',
    border: '1px solid #7a5f1d',
    borderRadius: '4px',
    padding: '4px 4px',
    outline: 'none',
    textAlign: 'center'
  },
  rubricRemove: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    color: '#ff8a8a',
    width: '22px',
    height: '22px',
    borderRadius: '4px',
    border: '1px solid #4a2020',
    backgroundColor: '#1a0f0f',
    cursor: 'pointer',
    padding: 0
  },
  rubricAdd: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f6d365',
    backgroundColor: 'transparent',
    border: '1px dashed #7a5f1d',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer',
    width: '100%'
  },
  rubricInstructions: {
    margin: '6px 18px 0',
    fontStyle: 'italic',
    fontSize: '0.62rem',
    lineHeight: 1.5
  },
  rubricTable: {
    margin: '10px 18px 0',
    border: '2px solid #1c1c1c',
    display: 'flex',
    flexDirection: 'column'
  },
  rubricTableHead: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1.8fr 0.4fr 1.4fr',
    borderBottom: '2px solid #1c1c1c',
    backgroundColor: 'rgba(28,28,28,0.08)'
  },
  rubricCellTitle: {
    padding: '4px 6px',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderRight: '1px solid #1c1c1c'
  },
  rubricTableRow: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1.8fr 0.4fr 1.4fr',
    borderBottom: '1px solid #1c1c1c'
  },
  rubricCell: {
    padding: '6px 6px',
    fontSize: '0.62rem',
    borderRight: '1px solid #1c1c1c'
  },
  blankPure: {
    minHeight: '420px'
  },
  blankScratchLabel: {
    textAlign: 'center',
    color: '#6f7f6f',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    marginTop: '16px'
  },
  itemActions: {
    display: 'flex',
    gap: '4px',
    marginLeft: '26px',
    marginTop: '2px'
  },
  itemActionBtn: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#ffffff',
    backgroundColor: '#1d4ed8',
    border: '1px solid #1d4ed8',
    borderRadius: '4px',
    padding: '2px 6px',
    cursor: 'pointer'
  },
  itemActionDelete: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#ffffff',
    backgroundColor: '#9f1239',
    border: '1px solid #9f1239',
    borderRadius: '4px',
    padding: '2px 6px',
    cursor: 'pointer'
  },
  aiBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    margin: '6px 18px 4px 26px',
    flexWrap: 'wrap'
  },
  aiBarLabel: {
    color: '#111827',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  aiInput: {
    flex: 1,
    minWidth: '140px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#111827',
    backgroundColor: '#ffffff',
    border: '1px dashed #1d4ed8',
    borderRadius: '5px',
    padding: '5px 8px',
    outline: 'none'
  },
  aiApply: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#ffffff',
    backgroundColor: '#1d4ed8',
    border: 'none',
    borderRadius: '5px',
    padding: '4px 9px',
    cursor: 'pointer'
  },
  aiCancel: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    color: '#ffffff',
    backgroundColor: '#111827',
    border: '1px solid #111827',
    borderRadius: '5px',
    padding: '4px 7px',
    cursor: 'pointer'
  },

  // blank paper + scratch work
  blankPaperNote: {
    textAlign: 'center',
    color: '#8a8a7a',
    fontSize: '0.62rem',
    letterSpacing: '2.5px',
    border: '2px dashed #8a8a7a',
    borderRadius: '6px',
    margin: '60px 20px',
    padding: '20px 14px',
    backgroundColor: 'rgba(28, 28, 28, 0.03)'
  },
  scratchBox: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    margin: '8px 18px 0',
    border: '2px dashed #6a6a6a',
    borderRadius: '3px',
    padding: '10px 14px',
    minHeight: '420px',
    backgroundColor: '#faf6ea'
  },
  scratchLine: {
    borderBottom: '1px dotted #b9b3a2',
    height: '14px'
  },
  paperKey: {
    marginTop: '16px',
    borderTop: '2px dashed #1c1c1c',
    paddingTop: '8px'
  },
  paperKeySummary: {
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    cursor: 'pointer'
  },
  paperKeyItem: {
    fontSize: '0.64rem',
    marginTop: '4px',
    color: '#333'
  },
  paperFooter: {
    marginTop: '16px',
    textAlign: 'center',
    fontSize: '0.58rem',
    letterSpacing: '2px',
    color: '#555',
    borderTop: '1px solid #1c1c1c',
    paddingTop: '6px'
  },

  // --- chalkboard slide ---
  board: {
    maxWidth: '820px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
    backgroundColor: '#14301f',
    border: '10px solid #5a4632',
    borderRadius: '6px',
    padding: '34px 22px',
    boxShadow: '0 0 18px rgba(0, 0, 0, 0.6)'
  },
  boardTitle: {
    color: '#f3f7ee',
    fontWeight: 'bold',
    fontSize: '1.6rem',
    letterSpacing: '4px',
    textAlign: 'center',
    textShadow: '0 0 8px rgba(240, 255, 230, 0.35)',
    padding: '0 8px'
  },
  boardSubject: {
    color: '#a7c9a9',
    fontSize: '0.6rem',
    letterSpacing: '3px'
  },
  boardArt: {
    margin: 0,
    color: '#d9ead9',
    fontSize: '0.95rem',
    lineHeight: 1.25,
    whiteSpace: 'pre'
  },
  boardCaption: {
    color: '#e8dfc2',
    fontSize: '0.8rem',
    letterSpacing: '1px',
    textAlign: 'center',
    maxWidth: '520px',
    lineHeight: 1.5
  },
  boardFooter: {
    color: '#7ca37f',
    fontSize: '0.55rem',
    letterSpacing: '2px'
  },

  // --- library ---
  libraryPane: {
    display: 'flex',
    flexDirection: 'column'
  },
  emptyPane: {
    padding: '46px 20px',
    textAlign: 'center',
    color: '#444',
    fontSize: '0.72rem',
    letterSpacing: '2px'
  },
  libRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '9px 14px',
    borderBottom: '1px solid #1b1b1b'
  },
  libBox: {
    color: '#39FF14',
    fontWeight: 'bold',
    fontSize: '0.85rem'
  },
  libKind: {
    color: '#00FFFF',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    border: '1px solid #006666',
    borderRadius: '4px',
    padding: '2px 7px',
    backgroundColor: '#0c1a1a'
  },
  libTitle: {
    flex: '1 1 auto',
    minWidth: 0,
    color: '#f5f1dd',
    fontSize: '0.76rem',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap'
  },
  libMeta: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '0.5px',
    textAlign: 'right'
  },
  libOpen: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  libPush: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '5px',
    padding: '5px 9px',
    cursor: 'pointer'
  },
  libDelete: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    color: '#ff8a8a',
    width: '40px',
    height: '26px',
    borderRadius: '5px',
    border: '1px solid #4a2020',
    backgroundColor: '#1a0f0f',
    cursor: 'pointer'
  },

  // --- push modal ---
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.82)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    zIndex: 95
  },
  modal: {
    width: '100%',
    maxWidth: '380px',
    backgroundColor: '#161616',
    border: '2px solid #39FF14',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 0 20px rgba(57, 255, 20, 0.25)'
  },
  modalTitle: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '2px',
    fontSize: '0.9rem'
  },
  modalBlurb: {
    color: '#888',
    fontSize: '0.6rem',
    letterSpacing: '1px',
    marginTop: '4px',
    marginBottom: '10px',
    lineHeight: 1.6
  },
  fieldLabel: {
    display: 'block',
    color: '#6f7f6f',
    fontSize: '0.6rem',
    letterSpacing: '2px',
    margin: '10px 0 4px'
  },
  select: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px 10px',
    outline: 'none',
    cursor: 'pointer'
  },
  pointsInput: {
    width: '110px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px 10px',
    outline: 'none',
    textAlign: 'center'
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '18px'
  },
  modalCancel: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    letterSpacing: '1px',
    color: '#ddd',
    backgroundColor: 'transparent',
    border: '1px solid #888',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer'
  },
  modalOk: {
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 14px',
    cursor: 'pointer'
  },

  // --- granular spec panel ---
  counterRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '6px'
  },
  counterLabel: {
    flex: '1 1 auto',
    color: '#8a9a8a',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },
  counterStepper: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px'
  },
  counterBtn: {
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    color: '#39FF14',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    width: '20px',
    height: '20px',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '18px'
  },
  counterBtnSmall: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px solid #7a5f1d',
    borderRadius: '3px',
    width: '15px',
    height: '16px',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '14px'
  },
  counterInput: {
    width: '40px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '4px',
    padding: '2px 4px',
    outline: 'none',
    textAlign: 'center'
  },
  counterMax: {
    color: '#3d4d3d',
    fontSize: '0.55rem',
    letterSpacing: '0.5px',
    flex: '0 0 40px',
    textAlign: 'right'
  },
  pointsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '10px'
  },
  pointChip: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    backgroundColor: '#101010',
    padding: '3px 5px'
  },
  pointChipTag: {
    color: '#6f7f6f',
    fontSize: '0.54rem',
    letterSpacing: '0.5px',
    marginRight: '2px'
  },
  pointChipValue: {
    color: '#fff',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    minWidth: '14px',
    textAlign: 'center'
  },
  chipActiveShort: {
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    borderColor: '#f6d365'
  },
  chipDanger: {
    color: '#ff5a5a',
    backgroundColor: '#2a0f0f',
    borderColor: '#ff5a5a',
    boxShadow: '0 0 8px rgba(255, 90, 90, 0.3)'
  },
  timeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '8px',
    flexWrap: 'wrap'
  },
  timeSlider: {
    flex: 1,
    minWidth: '70px',
    accentColor: '#39FF14',
    cursor: 'pointer'
  },
  timeValue: {
    fontWeight: 'bold',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '3px 9px',
    backgroundColor: '#0f1a0f'
  },
  timeWarn: {
    marginTop: '6px',
    color: '#f6d365',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px dashed #7a5f1d',
    borderRadius: '5px',
    padding: '4px 8px',
    backgroundColor: '#1a1608'
  },
  modifierRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '8px'
  },

  // --- blueprint telemetry ---
  telemetryGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '5px',
    marginTop: '8px'
  },
  sliderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  sliderChip: {
    display: 'inline-block',
    fontWeight: 'bold',
    fontSize: '0.62rem',
    letterSpacing: '0.5px',
    lineHeight: 1.5,
    color: '#39FF14',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '3px 9px',
    backgroundColor: '#0f1a0f',
    whiteSpace: 'normal',
    overflowWrap: 'break-word',
    wordBreak: 'break-word',
    minWidth: 0,
    flex: '0 1 auto',
    maxWidth: '100%'
  },

  // --- COST & WASTE METER ---
  costMeter: {
    marginTop: '11px',
    border: '2px solid #f6d365',
    borderRadius: '8px',
    backgroundColor: '#141208',
    padding: '10px'
  },
  varianceWarnBox: {
    marginTop: '9px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  varianceWarn: {
    color: '#ff5a5a',
    fontWeight: 'bold',
    fontSize: '0.6rem',
    letterSpacing: '0.5px',
    border: '2px solid #ff5a5a',
    borderRadius: '5px',
    padding: '5px 8px',
    backgroundColor: '#1a0d0d',
    boxShadow: '0 0 10px rgba(255, 90, 90, 0.3)'
  },
  volatilityRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '8px'
  },
  costMeterTitle: {
    color: '#f6d365',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    borderBottom: '1px dashed #7a5f1d',
    paddingBottom: '5px',
    marginBottom: '7px'
  },
  costRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
    marginBottom: '3px'
  },
  costLabel: {
    color: '#8a8a6a',
    fontSize: '0.58rem',
    letterSpacing: '1px'
  },
  costValue: {
    fontWeight: 'bold',
    fontSize: '0.78rem',
    color: '#fff'
  },
  wasteTrack: {
    marginTop: '7px',
    height: '10px',
    borderRadius: '999px',
    backgroundColor: '#1c1c10',
    border: '1px solid #5f4d1d',
    overflow: 'hidden'
  },
  wasteFill: {
    height: '100%',
    transition: 'width 0.25s ease',
    boxShadow: '0 0 8px currentColor'
  },
  wasteTicks: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '2px',
    marginTop: '4px'
  },
  wasteTick: {
    fontSize: '0.44rem',
    letterSpacing: '0.3px',
    textAlign: 'center',
    flex: '1 1 auto'
  },
  telemetryStat: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
    border: '1px solid #252525',
    borderRadius: '5px',
    backgroundColor: '#0e0e0e',
    padding: '5px 7px'
  },
  telemetryLabel: {
    color: '#5e6e5e',
    fontSize: '0.52rem',
    letterSpacing: '1px'
  },
  telemetryValue: {
    fontWeight: 'bold',
    fontSize: '0.82rem'
  },
  panicRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginTop: '9px'
  },
  panicLabel: {
    color: '#8a8a8a',
    fontSize: '0.6rem',
    letterSpacing: '2px'
  },
  panicChip: {
    fontWeight: 'bold',
    fontSize: '0.66rem',
    letterSpacing: '1px',
    borderRadius: '999px',
    padding: '3px 12px'
  },
  specStale: {
    color: '#f6d365',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    border: '1px dashed #7a5f1d',
    borderRadius: '6px',
    padding: '6px 10px',
    marginBottom: '10px',
    backgroundColor: '#1a1608'
  },

  hiddenWarn: {
    margin: '0 18px 6px',
    border: '2px dashed #8a1f1f',
    borderRadius: '5px',
    padding: '6px 10px',
    color: '#8a1f1f',
    fontWeight: 'bold',
    fontSize: '0.6rem',
    letterSpacing: '1.5px',
    backgroundColor: 'rgba(255, 90, 90, 0.08)'
  },

  // Cornell two-column layout
  cornellBox: {
    display: 'grid',
    gridTemplateColumns: '1fr 2.2fr',
    margin: '12px 18px 0',
    border: '2px solid #1c1c1c'
  },
  cornellCues: {
    borderRight: '2px solid #1c1c1c',
    padding: '6px 8px',
    backgroundColor: 'rgba(28, 28, 28, 0.05)'
  },
  cornellNotes: {
    padding: '6px 10px'
  },
  cornellHead: {
    fontWeight: 'bold',
    fontSize: '0.6rem',
    letterSpacing: '2px',
    marginBottom: '4px'
  },
  cornellCue: {
    borderBottom: '1px solid #1c1c1c',
    padding: '5px 0',
    fontSize: '0.6rem'
  },

  // diagrams / figure boxes
  diagramRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    margin: '12px 18px 0'
  },
  diagramBox: {
    width: '110px',
    height: '84px',
    border: '1.5px solid #1c1c1c',
    borderRadius: '3px',
    padding: '5px',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    backgroundColor: '#fdfaf0'
  },
  diagramSpace: {
    height: '52px',
    border: '1px dotted #777',
    marginTop: '4px'
  },

  // parent-signature block (HW)
  signatureBox: {
    margin: '16px 18px 0',
    border: '2px solid #1c1c1c',
    padding: '10px 12px',
    backgroundColor: '#fdf7e2'
  },
  signatureLine: {
    fontSize: '0.7rem',
    letterSpacing: '1px',
    marginTop: '6px'
  },
  paperItemPointsHidden: {
    color: '#ff5a5a',
    fontWeight: 'bold'
  },

  // --- pagination footer ---
  pageNav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '10px'
  },
  pageNavBtn: {
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#39FF14',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    width: '34px',
    height: '28px',
    cursor: 'pointer',
    lineHeight: '24px'
  },
  pageNavDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed'
  },
  pageNavLabel: {
    color: '#9acb92',
    fontWeight: 'bold',
    fontSize: '0.66rem',
    letterSpacing: '2px'
  },

  // --- HANDOUT / DOC zero-scroll workspace ---
  tabLocked: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflow: 'hidden'
  },
  handoutHeader: {
    flexShrink: 0,
    zIndex: 3,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '10px 14px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  handoutHeaderField: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    minWidth: 0
  },
  handoutHeaderLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    letterSpacing: '1.5px',
    whiteSpace: 'nowrap'
  },
  handoutHeaderSelect: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '7px 8px',
    outline: 'none',
    cursor: 'pointer',
    maxWidth: '260px',
    minWidth: '150px'
  },
  handoutHeaderInput: {
    flex: '1 1 180px',
    minWidth: '120px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '7px 9px',
    outline: 'none'
  },
  handoutHeaderMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    marginLeft: 'auto',
    minWidth: 0
  },
  handoutWorkspace: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 3fr) minmax(320px, 2fr)',
    gap: '12px',
    padding: '12px',
    overflow: 'hidden',
    alignItems: 'stretch'
  },
  handoutLeft: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    overflow: 'hidden'
  },
  handoutStatusStack: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  handoutTabBar: {
    flexShrink: 0,
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap'
  },
  handoutTab: {
    flex: '1 1 120px',
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    color: '#7f8f7f',
    backgroundColor: '#121212',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#2b2b2b',
    borderRadius: '6px',
    padding: '9px 10px',
    cursor: 'pointer',
    textAlign: 'center',
    whiteSpace: 'nowrap'
  },
  handoutTabActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 0 10px rgba(57, 255, 20, 0.28)'
  },
  handoutPane: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '14px'
  },
  handoutPaneHead: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    marginBottom: '2px'
  },
  handoutDivider: {
    height: '1px',
    backgroundColor: '#252525',
    margin: '12px 0 2px'
  },
  handoutCounterList: {
    marginTop: '8px'
  },
  handoutToggleRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '2px'
  },
  handoutSidebar: {
    minWidth: 0,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    overflow: 'hidden'
  },
  handoutSidebarScroll: {
    flex: '1 1 auto',
    minHeight: 0,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  handoutSideCard: {
    flexShrink: 0,
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px'
  },
  handoutTelemetryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '5px',
    marginTop: '8px'
  },
  budgetTrack: {
    marginTop: '6px',
    height: '6px',
    borderRadius: '999px',
    backgroundColor: '#1a1a12',
    border: '1px solid #3a3a26',
    overflow: 'hidden'
  },
  budgetFill: {
    height: '100%',
    transition: 'width 0.25s ease'
  },
  aiDraftTextarea: {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: '92px',
    resize: 'vertical',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    lineHeight: 1.5,
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '9px 10px',
    outline: 'none'
  },
  aiDraftActionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '7px',
    marginTop: '10px'
  },
  aiDraftAction: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '9px 8px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  aiDraftActionPrimary: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 3px #24a10e'
  },
  aiDraftStatus: {
    marginTop: '8px',
    color: '#f6d365',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #7a5f1d',
    borderRadius: '5px',
    padding: '6px 8px',
    backgroundColor: '#1a1608'
  },
  aiDraftPreview: {
    marginTop: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  aiDraftPreviewBody: {
    minHeight: '130px',
    maxHeight: '300px',
    overflowY: 'auto',
    border: '1px dashed #2b2b2b',
    borderRadius: '6px',
    backgroundColor: '#0d0d0d',
    padding: '9px'
  },
  aiDraftPreviewInner: {
    display: 'flex',
    flexDirection: 'column',
    gap: '9px'
  },
  aiDraftPreviewTitleRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '8px'
  },
  aiDraftPreviewTitle: {
    color: '#f5f1dd',
    fontSize: '0.74rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  aiDraftPreviewPoints: {
    color: '#39FF14',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },
  aiDraftPreviewSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  aiDraftPreviewSectionTitle: {
    color: '#00FFFF',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderBottom: '1px solid #1f2f2f',
    paddingBottom: '3px'
  },
  aiDraftPreviewItem: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontSize: '0.62rem',
    lineHeight: 1.45,
    color: '#b8c4b8'
  },
  aiDraftPreviewNumber: {
    color: '#39FF14',
    flex: '0 0 auto',
    fontWeight: 'bold'
  },
  aiDraftPreviewText: {
    flex: '1 1 auto',
    minWidth: 0,
    overflowWrap: 'break-word'
  },
  aiDraftPreviewMeta: {
    flex: '0 0 auto',
    color: '#7f8f7f',
    fontSize: '0.52rem',
    letterSpacing: '0.5px',
    whiteSpace: 'nowrap'
  },
  handoutActionRow: {
    display: 'flex',
    flexWrap: 'nowrap',
    gap: '5px',
    marginTop: '8px'
  },
  handoutActionButton: {
    flex: '1 1 auto',
    fontSize: '0.58rem',
    letterSpacing: '0.4px',
    padding: '8px 7px',
    whiteSpace: 'nowrap'
  },
  handoutActionGhost: {
    flex: '0 0 auto',
    fontSize: '0.58rem',
    letterSpacing: '0.4px',
    padding: '8px 9px',
    whiteSpace: 'nowrap'
  }
};
