// StudioTab.jsx — App #4 of the High School Teacher Main Console (RETRO-OS v2.1).
// The STUDIO material foundry: Steam-sim material workshop. Each creator tool:
// a Period/Course selector (subject-aware layouts), quick presets OR an AI
// prompt behind the strict admin filter, customization controls with a LIVE
// IMPACT PREVIEW (expected avg %, morale/rigor deltas, paper cost), a
// click-to-edit document preview, SAVE TO LIBRARY, and PUSH TO GRADEBOOK
// (which appends a real assignment column + charges the department budget).

import { useState } from 'react';
import { FILTER_BLOCKED_BANNER, screenPrompt } from './contentFilter';
import {
  subjectKeyFromCourse, defaultTopicFor, SUBJECT_TAG, LAYOUT_FOR_SUBJECT
} from './courseModel';
import { CONTROL_OPTIONS, DEFAULT_CONTROLS } from './impactModel';
import { generateSpecDoc, buildSpecDoc } from './agents/specBuilder';
import { buildHandoutDoc, buildHwDoc, buildSlidesDoc } from './agents/categoryBuilders';
import {
  SPEC_DEFAULTS, TYPE_META, blueprintTelemetry, emailTrigger, normalizeSpec
} from './blueprint';
import {
  estimateCategory, wasteEmailTrigger,
  HANDOUT_SPEC_DEFAULTS, HW_SPEC_DEFAULTS, SLIDES_SPEC_DEFAULTS, WASTE_LEVELS
} from './costMeter';

// Controls only ride along; a preset still owns the shape/kind knobs.
// specPatch: each preset also reshapes the granular spec to fit its job.
const TOOLS = {
  handout: {
    box: '[DOC]',
    label: 'HANDOUT / DOC',
    sub: 'Worksheets · Guided Notes · Reading Packets',
    kind: 'handout',
    specTool: true,
    pushDefaultCategory: 'Homework',
    presets: [
      { id: 'guided', label: 'GUIDED NOTES TEMPLATE', specPatch: { archetype: 'guided', wordDensity: 'standard', blankRatio: 30, diagramCount: 2, fontVibe: 'clean' } },
      { id: 'worksheet', label: 'STANDARD WORKSHEET', specPatch: { archetype: 'guided', blankRatio: 60, diagramCount: 1, fontVibe: 'tiny' } },
      { id: 'packet', label: 'READING PACKET', specPatch: { archetype: 'packet', wordDensity: 'dense', blankRatio: 10, diagramCount: 0 } },
      { id: 'dbq', label: 'PRIMARY SOURCE DBQ', specPatch: { archetype: 'dbq', wordDensity: 'standard', blankRatio: 50, diagramCount: 0 } },
      { id: 'cornell', label: 'CORNELL NOTES', specPatch: { archetype: 'cornell', blankRatio: 40, fontVibe: 'clean', diagramCount: 2 } },
      { id: 'lab', label: 'LAB SHEET', specPatch: { archetype: 'lab', blankRatio: 25, diagramCount: 4 } }
    ]
  },
  quiz: {
    box: '[QUIZ]',
    label: 'QUIZ / TEST',
    sub: 'Pop Quizzes · Unit Tests · Exams',
    kind: 'quiz',
    specTool: true,
    pushDefaultCategory: 'Quizzes',
    presets: [
      { id: 'pop', label: 'POP QUIZ (5 Qs)', specPatch: { mc: 3, tf: 2, fill: 0, frq: 1, essay: 0, bonus: 0, timeLimit: 10, points: { mc: 2, tf: 1, frq: 8 }, guessingPenalty: false, hiddenFrq: false } },
      { id: 'ticket', label: 'EXIT TICKET (3 Qs)', specPatch: { mc: 2, tf: 0, fill: 0, frq: 1, essay: 0, bonus: 0, timeLimit: 5 } },
      { id: 'unit', label: 'UNIT TEST (10 Qs)', specPatch: { mc: 10, tf: 5, fill: 6, frq: 3, essay: 0, bonus: 1, timeLimit: 55 } },
      { id: 'brutal', label: 'BRUTAL UNIT EXAM', specPatch: { mc: 30, tf: 10, fill: 12, frq: 6, essay: 2, bonus: 3, timeLimit: 90, points: { mc: 3, tf: 2, fill: 3, frq: 10, essay: 30 }, guessingPenalty: true, hiddenFrq: true, doubleSided: true } }
    ]
  },
  hw: {
    box: '[HW]',
    label: 'HOMEWORK (HW)',
    sub: 'Practice Sets · Exit Tickets · Problem Sets',
    kind: 'hw',
    specTool: true,
    pushDefaultCategory: 'Homework',
    presets: [
      { id: 'easy', label: 'EASY COMPLETION HW', specPatch: { completionTime: 20, practiceMix: 'drills', gradingMode: 'completion', dueDate: '2days', submission: 'paper' } },
      { id: 'practice', label: 'PRACTICE SET', specPatch: { completionTime: 45, practiceMix: 'drills', gradingMode: 'spotcheck', dueDate: 'week', submission: 'paper' } },
      { id: 'problem', label: 'PROBLEM SET (10+)', specPatch: { completionTime: 90, practiceMix: 'drills', gradingMode: 'full', dueDate: 'break', submission: 'paper' } },
      { id: 'digital', label: 'DIGITAL PORTAL HW', specPatch: { submission: 'digital', completionTime: 30, gradingMode: 'spotcheck', dueDate: 'tomorrow' } }
    ]
  },
  slides: {
    box: '[SLD]',
    label: 'SLIDES DECK',
    sub: 'Visual-Only Whiteboard Props · Zero Bullet Points',
    kind: 'slides',
    pushDefaultCategory: null, // slides never push — chalkboard work costs nothing per se
    presets: [
      { id: 'minimal', label: 'BARELY USEFUL MINIMAL SLIDE', specPatch: { slideCount: 3, propStyle: 'minimal', textAllowed: 'title', printHandout: false } },
      { id: 'chart', label: 'DRAMATIC CHART SLIDE', specPatch: { slideCount: 6, propStyle: 'chart', textAllowed: 'caption' } },
      { id: 'clipart', label: 'CLIP-ART OVERLOAD SLIDE', specPatch: { slideCount: 10, propStyle: 'clipart', textAllowed: 'caption', transitionChaos: 'starwipe' } },
      { id: 'chaos', label: 'PURE MEME / CHAOS SLIDES', specPatch: { slideCount: 15, propStyle: 'chaos', textAllowed: 'none', transitionChaos: 'neon', printHandout: true } }
    ]
  }
};

const TOOL_ORDER = ['handout', 'quiz', 'hw', 'slides'];

const makeId = (prefix) => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

// Quiz/Test is the one tool on the shared exam spec; the rest own their specs.
const toolsIsQuiz = (toolKey) => TOOLS[toolKey]?.kind === 'quiz';

const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value)}`);

export default function StudioTab({
  library = [],
  onSaveToLibrary,
  onDeleteLibraryItem,
  onPushToGradebook,
  schedule = [],
  syllabi = {},
  onToast,
  activePeriod = null,
  budget = 500
}) {
  const teachingPeriods = schedule.filter((entry) => entry.teaching).map((entry) => entry.period);
  const [view, setView] = useState('hub'); // 'hub' | tool key | 'library'
  const [prompts, setPrompts] = useState({}); // { [toolKey]: draft string }
  const [pending, setPending] = useState(null); // tool key mid-generation
  const [banner, setBanner] = useState(null); // { toolKey, rule }
  const [lastDocs, setLastDocs] = useState({}); // { [toolKey]: previewPayload }
  const [preview, setPreview] = useState(null); // { toolKey, doc, savedItem }
  const [pushTarget, setPushTarget] = useState(null); // { toolKey, title, period, category, maxPoints }
  const [notice, setNotice] = useState(null); // { text }
  // Steam-sim tone controls (quiz difficulty / open-note shaping).
  const [controls, setControls] = useState(DEFAULT_CONTROLS);
  // Quiz/Test keeps the shared granular exam spec...
  const [spec, setSpec] = useState(SPEC_DEFAULTS);
  const [specCaches, setSpecCaches] = useState({}); // { [toolKey]: { mc:[...], ... } } AI item texts
  // ...while the other categories own their dedicated spec builders.
  const [handoutSpec, setHandoutSpec] = useState(HANDOUT_SPEC_DEFAULTS);
  const [hwSpec, setHwSpec] = useState(HW_SPEC_DEFAULTS);
  const [slidesSpec, setSlidesSpec] = useState(SLIDES_SPEC_DEFAULTS);
  // The linked course, defaulting to the console's active period.
  const [coursePeriod, setCoursePeriod] = useState(
    activePeriod && schedule.some((entry) => entry.period === activePeriod) ? activePeriod : teachingPeriods[0]
  );

  const setPrompt = (toolKey, value) => setPrompts((current) => ({ ...current, [toolKey]: value }));
  const setControl = (key, value) => setControls((current) => ({ ...current, [key]: value }));
  const setSpecKey = (key, value) => setSpec(normalizeSpec({ ...spec, [key]: value }));
  const setSpecPoint = (type, value) => setSpec(normalizeSpec({ ...spec, points: { ...spec.points, [type]: value } }));
  const patchSpec = (patch) => setSpec(normalizeSpec({ ...spec, ...patch }));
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

    setLastDocs((current) => ({ ...current, [toolKey]: previewPayload }));
    setPreview(previewPayload);
    const itemCount = previewPayload.doc.totalItems ?? previewPayload.doc.slideCount ?? '?';
    flashNotice(previewPayload.doc.source === 'ai' ? `AI DRAFT READY ✓ (${itemCount} ITEMS)` : `DRAFT READY ✓ (${itemCount} ITEMS)`);
  };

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
    setPreview((current) => edit(current));
    if (view !== 'hub' && TOOLS[view]) {
      setLastDocs((current) => (current[view]?.doc ? { ...current, [view]: edit(current[view]) } : current));
    }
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

  const previewComposed = preview ? compose(preview) : null;
  const quizTelemetry = blueprintTelemetry(spec, controls);
  const telemetry = estimateCategory({
    toolKey: view,
    spec: categorySpec(view),
    controls,
    budget,
    quizTelemetry: view === 'quiz' ? quizTelemetry : null
  });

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
    const maxPoints = Math.max(1, Math.min(500, Math.round(Number(pushTarget.maxPoints) || 0)));
    const payloadTelemetry = { ...telemetry, guessingPenalty: Boolean(spec.guessingPenalty) };
    const trigger = wasteEmailTrigger(payloadTelemetry)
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
      sourceTool: previewComposed.toolKey
    });
    onToast?.(
      `PUSHED TO GRADEBOOK — ${pushTarget.title.toUpperCase().slice(0, 20)} / ${maxPoints} PTS`
      + ` · -${dollar(telemetry.totalCost)} BUDGET · -${telemetry.sanityCost} SANITY`
      + (trigger ? ' · +1 UNREAD EMAIL' : '')
    );
    setPushTarget(null);
  };

  const openLibraryItem = (item) => {
    if (!TOOLS[item.toolKey]) {
      setView('library');
      return;
    }
    setPreview({ toolKey: item.toolKey, doc: item.doc, savedItem: item });
    setView(item.toolKey);
  };

  const activeTool = TOOLS[view];

  return (
    <div className="no-scrollbar" style={styles.tab}>
      {/* Top bar */}
      <div style={styles.topBar}>
        {activeTool ? (
          <button style={styles.backButton} onClick={() => { setPreview(null); setView('hub'); }}>&larr; BACK TO STUDIO</button>
        ) : (
          <span style={styles.hubTitle}>STUDIO <span style={styles.hubVersion}>&mdash; MATERIAL FOUNDRY</span></span>
        )}
        {view === 'library' && <span style={styles.libCountChip}>{`${library.length} SAVED ITEM${library.length === 1 ? '' : 'S'}`}</span>}
        <span style={styles.topHint}>ASSIGNMENT APP · BUILD 0.5</span>
      </div>

      {view === 'hub' && (
        <div style={styles.hub}>
          <div style={styles.hubGrid}>
            {TOOL_ORDER.map((key) => (
              <button key={key} style={styles.hubCard} onClick={() => { setPreview(null); setBanner(null); setView(key); }}>
                <span style={styles.hubBox}>{TOOLS[key].box}</span>
                <span style={styles.hubLabel}>{TOOLS[key].label}</span>
                <span style={styles.hubSub}>{TOOLS[key].sub}</span>
              </button>
            ))}
            <button style={styles.hubCard} onClick={() => { setPreview(null); setView('library'); }}>
              <span style={styles.hubBox}>[LIB]</span>
              <span style={styles.hubBadge}>{library.length}</span>
              <span style={styles.hubLabel}>SAVED LIBRARY</span>
              <span style={styles.hubSub}>Every material you generated &amp; kept</span>
            </button>
          </div>
          <div style={styles.hubFooter}>
            EVERY TOOL: QUICK PRESETS OR TYPE A TOPIC + GENERATE &middot; AI DRAFTS PASS THE ADMIN CONTENT FILTER FIRST
          </div>
        </div>
      )}

      {view === 'library' && (
        <div style={styles.libraryPane}>
          {library.length === 0 ? (
            <div style={styles.emptyPane}>LIBRARY EMPTY — GENERATE SOMETHING AND PRESS SAVE TO LIBRARY</div>
          ) : library.map((item) => (
            <div key={item.id} style={styles.libRow}>
              <span style={styles.libBox}>{TOOLS[item.toolKey]?.box || '[?]'}</span>
              <span style={styles.libKind}>{item.kindLabel}</span>
              <span style={styles.libTitle}>{item.title}</span>
              <span style={styles.libMeta}>
                {item.points ? `/${item.points} PTS · ` : ''}{item.source === 'ai' ? 'AI' : 'OFFLINE'}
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

      {activeTool && (
        <ToolWorkspace
          tool={activeTool}
          prompt={prompts[view] || ''}
          onPrompt={(value) => setPrompt(view, value)}
          pending={pending === view}
          banner={banner?.toolKey === view ? banner : null}
          preview={preview?.toolKey === view ? previewComposed : compose(lastDocs[view])}
          onPreset={(preset) => runTool(view, preset)}
          notice={notice}
          onSave={saveCurrent}
          onOpenPush={openPushModal}
          onBackToHub={() => { setPreview(null); setView('hub'); }}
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
          onSetSpecPoint={setSpecPoint}
          onPatchSpec={patchSpec}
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
        />
      )}

      {/* PUSH TO GRADEBOOK modal */}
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
// Tool workspace: course link → presets + prompt + controls + impact preview.
// ---------------------------------------------------------------------------

function ToolWorkspace({
  tool,
  prompt,
  onPrompt,
  pending,
  banner,
  preview,
  onPreset,
  notice,
  onSave,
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
  onSetSpecPoint,
  onPatchSpec,
  handoutSpec,
  hwSpec,
  slidesSpec,
  onPatchCategorySpec,
  telemetry,
  budget,
  onPatch,
  onCommitEdit
}) {
  return (
    <div className="no-scrollbar" style={styles.workspace}>
      <div style={styles.toolCol}>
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

          <div style={styles.quickLabel}>QUICK PRESETS — ONE CLICK, NO TYPING</div>
          <div style={styles.presetRow}>
            {tool.presets.map((preset) => (
              <button key={preset.id} style={styles.presetButton} disabled={pending} onClick={() => onPreset(preset)}>
                {pending ? '...' : preset.label}
              </button>
            ))}
          </div>

          <div style={styles.quickLabel}>OR WRITE IT YOURSELF</div>
          <div style={styles.promptRow}>
            <input
              style={styles.promptInput}
              value={prompt}
              placeholder={`default: ${defaultTopicFor(subjectKey)}`}
              onChange={(event) => onPrompt(event.target.value)}
              onKeyDown={(event) => { if (event.key === 'Enter' && !pending) onPreset(tool.presets[0]); }}
            />
            <button style={styles.generateButton} disabled={pending} onClick={() => onPreset(tool.presets[0])}>
              {pending ? 'GENERATING…' : 'GENERATE'}
            </button>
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
            <ControlGroup
              label="DIFFICULTY TONE"
              options={CONTROL_OPTIONS.difficulty}
              value={controls.difficulty}
              onChange={(id) => onSetControl('difficulty', id)}
            />
            <Counter label="MCQ" value={spec.mc} onChange={(v) => onSetSpecKey('mc', v)} hint={TYPE_META.mc} />
            <ChoiceRow value={spec.mcChoices} onChange={(v) => onSetSpecKey('mcChoices', v)} />
            <Counter label="TRUE / FALSE" value={spec.tf} onChange={(v) => onSetSpecKey('tf', v)} hint={TYPE_META.tf} />
            <Counter label="FILL-IN / TERMS" value={spec.fill} onChange={(v) => onSetSpecKey('fill', v)} hint={TYPE_META.fill} />
            <Counter label="FRQ (SHORT ANSWER)" value={spec.frq} onChange={(v) => onSetSpecKey('frq', v)} hint={TYPE_META.frq} />
            <Counter label="ESSAYS / DBQs" value={spec.essay} onChange={(v) => onSetSpecKey('essay', v)} hint={TYPE_META.essay} />
            <Counter label="BONUS / TRICK Qs" value={spec.bonus} onChange={(v) => onSetSpecKey('bonus', v)} hint={TYPE_META.bonus} />

            <div style={styles.pointsRow}>
              {Object.keys(TYPE_META).map((type) => (
                <PointsStepper
                  key={type}
                  tag={type.toUpperCase().slice(0, 4)}
                  value={spec.points[type]}
                  meta={TYPE_META[type]}
                  onChange={(v) => onSetSpecPoint(type, v)}
                />
              ))}
            </div>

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
              <button
                style={{ ...styles.chip, ...(spec.hiddenFrq ? styles.chipDanger : {}) }}
                onClick={() => onPatchSpec({ hiddenFrq: !spec.hiddenFrq })}
              >
                {`HIDDEN BACK-PAGE FRQ ${spec.hiddenFrq ? 'ON' : 'OFF'}`}
              </button>
            </div>
            <ControlGroup
              label="OPEN NOTE / EXTRA CREDIT"
              options={CONTROL_OPTIONS.openNote}
              value={controls.openNote}
              onChange={(id) => onSetControl('openNote', id)}
            />
          </div>
        )}

        {tool.kind === 'handout' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>HANDOUT SPEC</div>
            <ChipGroup
              label="LAYOUT ARCHETYPE"
              options={[
                { id: 'guided', label: 'GUIDED NOTES' }, { id: 'packet', label: 'READING PACKET' },
                { id: 'lab', label: 'LAB SHEET' }, { id: 'dbq', label: 'PRIMARY SOURCE DBQ' },
                { id: 'cornell', label: 'CORNELL NOTES' }
              ]}
              value={handoutSpec.archetype}
              onChange={(id) => onPatchCategorySpec({ archetype: id })}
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
            <Counter label="DIAGRAMS / VISUALS" value={handoutSpec.diagramCount} onChange={(value) => onPatchCategorySpec({ diagramCount: value })} hint={{ min: 0, max: 6 }} />
            <ChipGroup
              label="FONT / READABILITY VIBE"
              options={[
                { id: 'clean', label: 'CLEAN ACADEMIC' }, { id: 'tiny', label: 'TINY 8PT (SAVES PAPER, TANKS MORALE)' },
                { id: 'handwritten', label: 'HANDWRITTEN MESS' }
              ]}
              value={handoutSpec.fontVibe}
              onChange={(id) => onPatchCategorySpec({ fontVibe: id })}
            />
          </div>
        )}

        {tool.kind === 'hw' && (
          <div style={styles.panel}>
            <div style={styles.panelTitle}>HOMEWORK SPEC</div>
            <SliderRow
              label="EST. COMPLETION TIME"
              min={5} max={180} step={5}
              value={hwSpec.completionTime}
              onChange={(value) => onPatchCategorySpec({ completionTime: value })}
              display={hwSpec.completionTime >= 120 ? `${hwSpec.completionTime}M (WEEKEND RUINER)` : `${hwSpec.completionTime}M`}
            />
            <ChipGroup
              label="PRACTICE MIX"
              options={[
                { id: 'drills', label: 'DRILL PROBLEMS' }, { id: 'reflection', label: 'SHORT REFLECTION' },
                { id: 'reading', label: 'READING CHAPTERS' }, { id: 'signature', label: 'PARENT-SIGNATURE REQUIRED' }
              ]}
              value={hwSpec.practiceMix}
              onChange={(id) => onPatchCategorySpec({ practiceMix: id })}
            />
            <ChipGroup
              label="DUE DATE WINDOW"
              options={[
                { id: 'tomorrow', label: 'TOMORROW' }, { id: '2days', label: '2 DAYS' },
                { id: 'week', label: 'END OF WEEK' }, { id: 'break', label: 'OVER BREAK (EVIL)' }
              ]}
              value={hwSpec.dueDate}
              onChange={(id) => onPatchCategorySpec({ dueDate: id })}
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

        {/* Actions */}
        <div style={styles.panel}>
          <div style={styles.panelTitle}>ACTIONS</div>
          <div style={styles.actionRow}>
            <button style={{ ...styles.actionButton, ...(preview?.doc ? {} : styles.actionDisabled) }} disabled={!preview?.doc} onClick={onSave}>
              {preview?.savedItem ? 'SAVED ✓' : 'SAVE TO LIBRARY'}
            </button>
            {tool.pushDefaultCategory && (
              <button style={{ ...styles.actionButtonPush, ...(preview?.doc ? {} : styles.actionDisabled) }} disabled={!preview?.doc} onClick={onOpenPush}>
                PUSH TO GRADEBOOK
              </button>
            )}
            <button style={styles.actionGhost} onClick={onBackToHub}>CLOSE</button>
          </div>
          {!preview?.doc && <div style={styles.actionHint}>GENERATE SOMETHING FIRST.</div>}
        </div>
      </div>

      <div style={styles.previewCol}>
        <div style={styles.previewFrame}>
          {preview?.specStale && (
            <div style={styles.specStale}>SPEC CHANGED — THIS DRAFT HOLDS YOUR EDITS. HIT A PRESET / GENERATE TO RE-FORM.</div>
          )}
          {preview?.doc
            ? (preview.doc.kindLabel === 'SLIDES'
              ? <SlidePreview doc={preview.doc} onPatch={onPatch} onCommitEdit={onCommitEdit} />
              : (
                <PaperPreview
                  doc={preview.doc}
                  onPatch={onPatch}
                  onCommitEdit={onCommitEdit}
                />
              ))
            : (
              <div style={styles.previewEmpty}>
                DOCUMENT PREVIEW
                <div style={styles.previewEmptySub}>YOUR GENERATED {tool.box} APPEARS HERE</div>
              </div>
            )}
        </div>
      </div>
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
function PointsStepper({ tag, value, meta, onChange }) {
  const set = (next) => onChange(Math.max(meta.minPts, Math.min(meta.maxPts, Number(next) || meta.minPts)));
  return (
    <div style={styles.pointChip}>
      <span style={styles.pointChipTag}>{tag}</span>
      <button style={styles.counterBtnSmall} onClick={() => set(value - 1)}>&minus;</button>
      <span style={styles.pointChipValue}>{value}</span>
      <button style={styles.counterBtnSmall} onClick={() => set(value + 1)}>+</button>
    </div>
  );
}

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
  return pages;
}

function PaperPreview({ doc, onPatch, onCommitEdit }) {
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

  const setDirections = (directions) => onCommitEdit(directions, () => onPatch((current) => ({ ...current, directions })));
  const setTitle = (title) => onCommitEdit(title, () => onPatch((current) => ({ ...current, title })));

  const addItem = () => onPatch((current) => {
    const sectionList = current.sections && current.sections.length
      ? current.sections
      : [{ title: 'BONUS ITEMS', instructions: 'Extra credit arena.', pointsEach: 2, items: [] }];
    const target = sectionList.length - 1;
    const next = sectionList.map((section, si) => (
      si === target
        ? { ...section, items: [...section.items, { prompt: 'YOUR CUSTOM QUESTION — type over me:', lines: 2 }] }
        : section
    ));
    return {
      ...current,
      sections: next,
      totalPoints: current.totalPoints + sectionList[target].pointsEach
    };
  });

  return (
    <div>
      <div style={{
        ...styles.paper,
        ...(doc.fontVibe === 'tiny' ? { fontSize: '0.66rem' } : {}),
        ...(doc.fontVibe === 'handwritten' ? { fontFamily: '"Comic Sans MS", "Segoe Print", cursive' } : {})
      }}>
        <div style={styles.paperPageHead}>
          <span style={styles.paperPageCourse}>{doc.subject || 'ACADEMIC COURSE'}</span>
          {doc.timeLimit && <span style={styles.paperPageChip}>{`TIME LIMIT: ${doc.timeLimit} MIN`}</span>}
          {doc.dueDate && (
            <span style={{ ...styles.paperPageChip, ...(doc.dueDate === 'break' ? { borderColor: '#8a1f1f', color: '#8a1f1f' } : {}) }}>
              {`DUE: ${doc.dueDate.toUpperCase()}`}
            </span>
          )}
          {doc.submission && <span style={styles.paperPageChip}>{`SUBMIT: ${doc.submission.toUpperCase()}`}</span>}
          {doc.estimateMinutes && <span style={styles.paperPageChip}>{`EST: ${doc.estimateMinutes}M`}</span>}
          <span style={styles.paperPageChip}>{`TOTAL: ${doc.totalPoints} PTS`}</span>
        </div>
        <div style={styles.paperSchool}>{'RETRO SENIOR HIGH SCHOOL'}</div>

        <div style={styles.paperNameLine}>
          <span>NAME <span style={styles.paperRule} /></span>
          <span>DATE <span style={styles.paperRule} /></span>
          <span>PERIOD <span style={styles.paperRuleShort} /></span>
        </div>

        <div style={styles.paperTitle}>
          <EditableText value={doc.title} onCommit={setTitle} />
        </div>
        <div style={styles.paperKindChip}>
          {doc.kindLabel} · {doc.totalItems ?? (doc.sections || []).reduce((n, s) => n + s.items.length, 0)} QUESTIONS {doc.source === 'ai' ? '· AI DRAFT' : '· OFFLINE BANKS'}
        </div>
        <div style={styles.paperDirections}>
          <EditableText value={doc.directions || ''} onCommit={setDirections} multiline />
        </div>

        {/* Cornell cue column */}
        {(extras.cornell || { cues: [] }).cues.length > 0 && (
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
        {(extras.diagrams || []).length > 0 && (
          <div style={styles.diagramRow}>
            {extras.diagrams.map((figure) => (
              <div key={figure} style={styles.diagramBox}>{figure}<div style={styles.diagramSpace} /></div>
            ))}
          </div>
        )}

        {/* subject extras */}
        {extras.sourceQuote && (
          <div style={styles.sourceQuoteBox}>
            <div style={styles.sourceQuoteText}>{extras.sourceQuote}</div>
            <div style={styles.sourceQuoteSource}>{ ExtrasLine(extras.quoteSource, 'Primary source') }</div>
          </div>
        )}
        {(extras.formulaBox || []).length > 0 && (
          <div style={styles.formulaBox}>
            <div style={styles.formulaBoxTitle}>FORMULA / REFERENCE BOX</div>
            {extras.formulaBox.map((line, i) => (
              <div key={i} style={styles.formulaLine}>{line}</div>
            ))}
          </div>
        )}
        {extras.annotatedPassage && (
          <div style={styles.passageBox}>
            <div style={styles.passageText}>{extras.annotatedPassage}</div>
            <div style={styles.passageSource}>{ ExtrasLine(extras.passageSource, 'class reader') }</div>
          </div>
        )}

        {page.parts.map((part, partIndex) => (
          <div key={part.section.title + partIndex} style={styles.paperSection}>
            {part.isHidden && (
              <div style={styles.hiddenWarn}>SURPRISE — DO NOT SKIP. THE PAPER WAS NEVER ONE-SIDED.</div>
            )}
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>{part.continued ? `${part.section.title} (CONT'D)` : part.section.title.toUpperCase()}</span>
              <span style={styles.paperSectionPoints}>{`${part.section.pointsEach} PT EACH · Q${part.items[0].number}–${part.items[part.items.length - 1].number}`}</span>
            </div>
            {!part.continued && part.section.instructions && (
              <div style={styles.paperSectionInstructions}>{part.section.instructions}</div>
            )}
            {part.items.map((item) => (
              <div key={item.number} style={styles.paperItem}>
                <div style={styles.paperItemRow}>
                  <span style={styles.paperItemNumber}>{item.number}.</span>
                  <span style={styles.paperItemPrompt}>
                    <EditableText
                      value={item.prompt}
                      onCommit={(next) => setItemPrompt(item.sectionIndex, item.itemIndex, next)}
                      multiline
                    />
                  </span>
                  <span style={{ ...styles.paperItemPoints, ...(item.isHidden ? styles.paperItemPointsHidden : {}) }}>{`(+${item.points})`}</span>
                </div>
                {item.isTable && (extras.observationTable || {}).columns && (
                  <LabTable table={extras.observationTable} />
                )}
                {(item.options || []).length > 0 && (
                  <div style={styles.mcOptions}>
                    {item.options.map((option, optionIndex) => (
                      <div key={optionIndex} style={styles.mcOption}>{`${String.fromCharCode(65 + optionIndex)}) ${option}`}</div>
                    ))}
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
              </div>
            ))}
          </div>
        ))}

        {extras.signatureBox && (
          <div style={styles.signatureBox}>
            <div style={styles.signatureLine}>{'GUARDIAN SIGNATURE: ______________________'}</div>
            <div style={styles.signatureLine}>{'DATE: ____________  COMMENTS: ______________________'}</div>
          </div>
        )}

        <button style={styles.addItemButton} onClick={addItem}>+ ADD QUESTION / ITEM</button>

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

function ExtrasLine(source, fallback) {
  return `— ${source || fallback}`;
}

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
    gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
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
    border: '1px solid #2b2b2b',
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

  // --- tool workspace ---
  workspace: {
    display: 'grid',
    gridTemplateColumns: 'minmax(250px, 330px) minmax(0, 1fr)',
    gap: '12px',
    padding: '12px',
    alignItems: 'start'
  },
  toolCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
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
  generateButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    boxShadow: '0 3px #24a10e'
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
    border: '1px solid #2b2b2b',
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

  // --- actions / preview frame ---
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
  actionHint: {
    color: '#4d5d4d',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    marginTop: '8px'
  },
  previewCol: {
    minWidth: 0
  },
  previewFrame: {
    border: '2px solid #39FF14',
    borderRadius: '10px',
    backgroundColor: '#0d0d0d',
    padding: '14px',
    minHeight: '380px'
  },
  previewEmpty: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '340px',
    color: '#444',
    fontSize: '0.8rem',
    letterSpacing: '3px'
  },
  previewEmptySub: {
    color: '#333',
    fontSize: '0.6rem',
    letterSpacing: '1px'
  },

  // --- paper (school sheet) ---
  paper: {
    backgroundColor: '#f2eddf',
    color: '#1c1c1c',
    borderRadius: '2px',
    padding: '18px 22px',
    boxSizing: 'border-box',
    maxWidth: '820px',
    margin: '0 auto',
    boxShadow: '0 0 18px rgba(0, 0, 0, 0.6)',
    fontFamily: '"Courier New", Courier, monospace'
  },
  paperSchool: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '0.85rem',
    letterSpacing: '4px'
  },
  paperSubject: {
    textAlign: 'center',
    fontSize: '0.66rem',
    letterSpacing: '3px',
    marginTop: '2px',
    marginBottom: '10px'
  },
  paperNameLine: {
    display: 'flex',
    gap: '18px',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    alignItems: 'flex-end',
    borderTop: '2px solid #1c1c1c',
    borderBottom: '1px solid #1c1c1c',
    padding: '6px 0'
  },
  paperRule: {
    display: 'inline-block',
    width: '150px',
    borderBottom: '1px solid #1c1c1c',
    height: '12px'
  },
  paperRuleShort: {
    display: 'inline-block',
    width: '60px',
    borderBottom: '1px solid #1c1c1c',
    height: '12px'
  },
  paperTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '1rem',
    letterSpacing: '2px',
    marginTop: '14px',
    textDecoration: 'underline',
    padding: '2px 6px'
  },
  paperKindChip: {
    textAlign: 'center',
    fontSize: '0.6rem',
    letterSpacing: '1.5px',
    marginTop: '4px'
  },
  paperDirections: {
    fontSize: '0.68rem',
    fontStyle: 'italic',
    marginTop: '10px',
    lineHeight: 1.5
  },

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
    lineHeight: 1.7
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
    margin: '4px 0 0 26px'
  },
  mcOption: {
    fontSize: '0.68rem',
    lineHeight: 1.7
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
  addItemButton: {
    display: 'block',
    margin: '14px auto 0',
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#1c5c1c',
    backgroundColor: 'rgba(57, 255, 20, 0.12)',
    border: '1px dashed #2f6f2f',
    borderRadius: '6px',
    padding: '7px 14px',
    cursor: 'pointer'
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
    fontWeight: 'bold',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    color: '#39FF14',
    border: '1px solid #2f6f2f',
    borderRadius: '999px',
    padding: '3px 9px',
    backgroundColor: '#0f1a0f',
    whiteSpace: 'nowrap'
  },

  // --- COST & WASTE METER ---
  costMeter: {
    marginTop: '11px',
    border: '2px solid #f6d365',
    borderRadius: '8px',
    backgroundColor: '#141208',
    padding: '10px'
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

  // --- paper v3 additions ---
  paperPageHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '8px'
  },
  paperPageCourse: {
    color: '#1c1c1c',
    fontWeight: 'bold',
    fontSize: '0.72rem',
    letterSpacing: '2px'
  },
  paperPageChip: {
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #1c1c1c',
    borderRadius: '999px',
    padding: '2px 8px',
    color: '#1c1c1c',
    backgroundColor: 'rgba(28, 28, 28, 0.06)'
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
  }
};
