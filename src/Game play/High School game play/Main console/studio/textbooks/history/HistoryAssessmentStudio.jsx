// HistoryAssessmentStudio.jsx — History & Social Studies assignment builder.
// Mirrors the shell/layout of ScienceAssessmentStudio: course/track selector,
// unit/section checklist, item count controls, live paper preview, cost meter
// and Preview / Print / Place on Desk actions.
//
// Deliberately decoupled from Science-only question types and figures. The
// HISTORY_QUESTION_TYPES list below is plain config; it will be replaced by
// historyAssessmentAgent + its reference/ maps (question_types_manifest.json,
// section_gating_map.json, diagram_figure_index.json) next.

import { useMemo, useState } from 'react';
import PreviewModal from '../../../PreviewModal.jsx';
import PaperSheetHeader from '../../paperSheet.jsx';
import { paperSheetStyles } from '../../paperSheetStyles.js';
import { estimateVocabPrint, WASTE_LEVELS } from '../../costMeter.js';
import { Chip, Stat, studioStyles as baseStyles } from '../../studioShared.jsx';
import { subjectKeyFromCourse } from '../../courseModel.js';
import { flattenSections } from '../index.js';
import { HISTORY_COURSES } from './historyData.js';
import { HISTORY_TRACK_LABELS, historyCourseKey } from './historyConfig.js';
import {
  TRACK_ORDER,
  TRACK_LABELS,
  rigorBadge,
  clampExtraBlankPages,
  MAX_EXTRA_BLANK_PAGES
} from '../english/vocab/index.js';

const styles = { ...baseStyles };

// History-only question types (no biology/chemistry/physics types).
// Counts/points stay editable; generation is intentionally not wired yet.
const HISTORY_QUESTION_TYPES = [
  { id: 'mcq', label: 'MCQ (MULTIPLE CHOICE)', count: 5, cap: 50, points: 2, enabled: true },
  { id: 'true_false', label: 'TRUE / FALSE', count: 5, cap: 20, points: 1, enabled: false },
  { id: 'matching', label: 'MATCHING', count: 5, cap: 20, points: 2, enabled: false },
  { id: 'fill_in_blank', label: 'FILL-IN-THE-BLANK', count: 5, cap: 20, points: 2, enabled: false },
  { id: 'short_answer', label: 'SHORT ANSWER', count: 3, cap: 20, points: 5, enabled: false },
  { id: 'document_analysis', label: 'DOCUMENT / SOURCE ANALYSIS', count: 1, cap: 10, points: 8, enabled: false },
  { id: 'essay_prompt', label: 'ESSAY / DBQ PROMPT', count: 1, cap: 10, points: 10, enabled: false },
  { id: 'chronology', label: 'CHRONOLOGY / TIMELINE', count: 1, cap: 10, points: 4, enabled: false },
  { id: 'map_id', label: 'MAP / REGION IDENTIFICATION', count: 1, cap: 20, points: 3, enabled: false },
  { id: 'quote_id', label: 'PRIMARY SOURCE QUOTE ID', count: 1, cap: 20, points: 3, enabled: false }
];

const WASTE_COLORS = ['#39FF14', '#9acb92', '#f6d365', '#ff9f43', '#ff5a5a'];
const MAX_ITEMS = 100;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const toInt = (raw, fallback = 0) => {
  const n = Math.round(Number(raw));
  return Number.isFinite(n) ? n : fallback;
};
const dollar = (value) => (Number.isFinite(value) && value % 1 ? `$${value.toFixed(2)}` : `$${Math.round(value || 0)}`);

function initialTypeConfig() {
  return Object.fromEntries(HISTORY_QUESTION_TYPES.map((type) => [
    type.id,
    { enabled: Boolean(type.enabled), count: type.count, points: type.points }
  ]));
}

function initialPeriodFor(schedule, activePeriod, coursePeriod) {
  const entries = Array.isArray(schedule) ? schedule : [];
  const social = entries.filter((entry) => entry.teaching && subjectKeyFromCourse(entry.label) === 'social');
  if (!social.length) return activePeriod ?? coursePeriod ?? null;
  const preferred = social.find((entry) => entry.period === activePeriod) || social.find((entry) => entry.period === coursePeriod);
  return (preferred || social[0]).period;
}

export default function HistoryAssessmentStudio({
  subject = null,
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
  onQueueOnDesk,
  onToast
}) {
  const historyCourses = HISTORY_COURSES;

  const initialCourse = useMemo(() => {
    if (courseProp) return courseProp;
    if (courseId) {
      const found = historyCourses.find((c) => c.courseId === courseId && (!subject || c.subject === subject));
      if (found) return found;
    }
    return historyCourses.find((c) => c.hasTextbook) || historyCourses[0] || null;
  }, [courseProp, courseId, subject, historyCourses]);

  const [course, setCourse] = useState(initialCourse);
  const [expandedUnits, setExpandedUnits] = useState(() => {
    const firstUnit = initialCourse?.textbook?.units?.[0];
    return new Set(firstUnit ? [firstUnit.id] : []);
  });
  const [expandedChapters, setExpandedChapters] = useState(new Set());
  const [period, setPeriod] = useState(() => initialPeriodFor(schedule, activePeriod, coursePeriod));
  const [assignmentType, setAssignmentType] = useState('reading_sheet');
  const [cwHwMode, setCwHwMode] = useState('cw');
  const [scope, setScope] = useState('current');
  const [checkedSections, setCheckedSections] = useState(() => {
    const sections = initialCourse ? flattenSections(initialCourse) : [];
    if (!sections.length) return new Set();
    if (selectedSectionId && sections.some((row) => row.section.id === selectedSectionId)) {
      return new Set([selectedSectionId]);
    }
    return new Set([sections[0].section.id]);
  });
  const [typeConfig, setTypeConfig] = useState(initialTypeConfig);
  const [rosterSize, setRosterSize] = useState(22);
  const [teacherKey, setTeacherKey] = useState(false);
  const [scrapPaper, setScrapPaper] = useState(false);
  const [extraBlankPages, setExtraBlankPages] = useState(0);
  const [doubleSided, setDoubleSided] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [notice, setNotice] = useState(null);
  const [savedItem, setSavedItem] = useState(null);

  const flash = (text, tone = 'good') => {
    setNotice({ text, tone });
    if (typeof window !== 'undefined') {
      window.setTimeout(() => setNotice(null), 2200);
    }
  };

  const safeSections = useMemo(() => (course ? flattenSections(course) : []), [course]);
  const track = course?.track || 'standard';
  const units = course?.textbook?.units || [];
  const hasTextbook = Boolean(course?.hasTextbook);

  const selectedSections = useMemo(
    () => (scope === 'all' ? safeSections : safeSections.filter((row) => checkedSections.has(row.section.id))),
    [safeSections, scope, checkedSections]
  );

  const activeTypes = useMemo(
    () => HISTORY_QUESTION_TYPES.filter((type) => typeConfig[type.id]?.enabled && typeConfig[type.id]?.count > 0),
    [typeConfig]
  );

  const totalItems = useMemo(
    () => HISTORY_QUESTION_TYPES.reduce((sum, type) => {
      const row = typeConfig[type.id];
      return row?.enabled ? sum + (Number(row.count) || 0) : sum;
    }, 0),
    [typeConfig]
  );

  const totalPoints = useMemo(
    () => HISTORY_QUESTION_TYPES.reduce((sum, type) => {
      const row = typeConfig[type.id];
      return row?.enabled ? sum + (Number(row.count) || 0) * (Number(row.points) || 0) : sum;
    }, 0),
    [typeConfig]
  );

  const kindLabel = assignmentType === 'reading_sheet'
    ? (cwHwMode === 'hw' ? 'READING SHEET (HW)' : 'READING SHEET (CW)')
    : assignmentType === 'test' ? 'TEST' : 'QUIZ';
  const displayTitle = course?.textbook?.title || 'HISTORY';
  const courseLabel = course?.groupTitle || 'SOCIAL STUDIES';
  const scopeLabel = scope === 'all' ? 'ALL SECTIONS' : `${selectedSections.length} SECTION${selectedSections.length === 1 ? '' : 'S'}`;
  const badge = rigorBadge(track, track);
  const badgeStyle = track === 'advanced'
    ? { color: '#ff8080', borderColor: '#7a2020' }
    : track === 'honors'
      ? { color: '#f6d365', borderColor: '#7a5f1d' }
      : { color: '#39FF14', borderColor: '#2f6f2f' };

  const pages = Math.max(1, Math.ceil((totalItems * 3 + 10) / 32));
  const telemetry = estimateVocabPrint({
    pages,
    students: rosterSize,
    teacherKey,
    scrapPaper,
    extraBlankPages: clampExtraBlankPages(extraBlankPages),
    doubleSided,
    items: totalItems,
    budget
  });

  const selectCourse = (next) => {
    if (!next) return;
    setCourse(next);
    const sections = flattenSections(next);
    setCheckedSections(sections.length ? new Set([sections[0].section.id]) : new Set());
    setScope('current');
    setSavedItem(null);
    const firstUnit = next.textbook?.units?.[0];
    setExpandedUnits(new Set(firstUnit ? [firstUnit.id] : []));
    setExpandedChapters(new Set());
  };

  const toggleUnitExpand = (unitId) => {
    setExpandedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      return next;
    });
  };

  const toggleChapterExpand = (chapterId) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const toggleSection = (sectionId) => {
    setCheckedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
    setSavedItem(null);
  };

  const chooseScope = (nextScope) => {
    setScope(nextScope);
    setSavedItem(null);
  };

  const patchType = (id, patch) => {
    setTypeConfig((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
    setSavedItem(null);
  };

  const setTypeField = (type, field, raw, min, max) => {
    const value = clamp(toInt(raw, 0), min, max);
    patchType(type.id, { [field]: value });
  };

  const buildDoc = () => {
    const title = `${displayTitle} — ${kindLabel}`;
    const sections = activeTypes.map((type, index) => {
      const row = typeConfig[type.id];
      return {
        id: type.id,
        partLabel: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][index] || String(index + 1),
        title: type.label,
        pointsEach: row.points,
        count: row.count,
        items: []
      };
    });
    return {
      kindLabel,
      title,
      totalItems,
      totalPoints,
      source: 'offline',
      historyAssessment: {
        version: 1,
        subject: course?.subject || 'history',
        courseId: course?.courseId || '',
        courseTitle: displayTitle,
        track,
        grade: course?.grade ?? null,
        assignmentType,
        cwHwMode,
        scope,
        checkedSections: [...checkedSections],
        selectedSections: selectedSections.map((row) => ({
          unitId: row.unit.id,
          chapterId: row.chapter.id,
          sectionId: row.section.id,
          title: row.section.title
        })),
        typeConfig,
        period,
        rosterSize,
        teacherKey,
        doubleSided,
        scrapPaper,
        extraBlankPages,
        totalItems,
        totalPoints,
        agentWired: false
      },
      sections
    };
  };

  const saveToLibrary = () => {
    if (!course || savedItem) return;
    const doc = buildDoc();
    const item = {
      id: `history_assessment_${course.subject}_${course.courseId}_${Date.now().toString(36)}`,
      versionKey: `studio:history_assessment:${course.subject}:${period ?? 'any'}`,
      toolKey: 'history_assessment',
      kindLabel,
      title: doc.title,
      points: doc.totalPoints,
      source: 'offline',
      cost: 0,
      doc
    };
    if (onSaveToLibrary) onSaveToLibrary(item);
    setSavedItem(item);
    flash('SAVED TO LIBRARY ✓');
    onToast?.(`SAVED TO LIBRARY — ${doc.title.toUpperCase().slice(0, 32)}`);
  };

  const placeOnDesk = () => {
    if (!course) return;
    const doc = buildDoc();
    const item = {
      versionKey: `studio:history_assessment:${course.subject}:${period ?? 'any'}`,
      toolKey: 'history_assessment',
      kindLabel,
      title: doc.title,
      points: doc.totalPoints,
      source: 'offline',
      doc
    };
    if (onQueueOnDesk) {
      onQueueOnDesk(item, period);
      flash('PLACED ON DESK ✓');
    } else {
      flash('DESK TRAY NOT LINKED — ASSIGNMENT READY');
      onToast?.(`HISTORY ASSIGNMENT READY — ${doc.title.toUpperCase().slice(0, 32)}`);
    }
  };

  const printPaper = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
      flash('PRINT DIALOG OPENED');
      return;
    }
    flash('PRINT UNAVAILABLE — USE PREVIEW');
  };

  const resetAll = () => {
    setTypeConfig(initialTypeConfig());
    setCheckedSections(safeSections.length ? new Set([safeSections[0].section.id]) : new Set());
    setScope('current');
    setSavedItem(null);
    flash('BUILDER RESET');
  };

  const renderPaper = () => (
    <div style={{ ...paperSheetStyles.paper, ...styles.paperSheetFixed }}>
      <PaperSheetHeader
        course={courseLabel}
        chips={[
          { label: `TRACK: ${HISTORY_TRACK_LABELS[track]}` },
          { label: scopeLabel },
          ...(teacherKey ? [{ label: 'ANSWER KEY', danger: true }] : [{ label: 'STUDENT COPY' }])
        ]}
        showPageHead
        showSchool
        showNameLine={!teacherKey}
        showBodyHead
        schoolType={schoolType}
        title={displayTitle}
        kindChip={kindLabel}
        directions="Use the selected textbook sections to answer each part. Cite evidence from the source where asked."
      />
      {totalItems === 0 ? (
        <div style={styles.paperEmpty}>NO ITEMS SELECTED — ENABLE A QUESTION TYPE AND SET A COUNT ABOVE 0.</div>
      ) : activeTypes.map((type) => {
        const row = typeConfig[type.id];
        return (
          <div key={type.id} style={{ marginTop: '14px' }}>
            <div style={styles.paperSectionHead}>
              <span style={styles.paperSectionTitle}>{type.label}</span>
              <span style={styles.paperSectionPoints}>{`${row.count} × ${row.points} PTS`}</span>
            </div>
            <div style={styles.paperSectionInstructions}>
              {`${row.count} item${row.count === 1 ? '' : 's'} · select from ${scopeLabel.toLowerCase()}${hasTextbook ? '' : ' · textbook data pending'}`}
            </div>
            {Array.from({ length: Math.min(row.count, 4) }).map((_, index) => (
              <div key={index} style={{ ...styles.answerLine, height: '18px', marginTop: '8px' }} />
            ))}
            {row.count > 4 ? (
              <div style={styles.paperEmpty}>{`+ ${row.count - 4} MORE ITEM${row.count - 4 === 1 ? '' : 'S'}`}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onClose}>&larr; BACK TO TEXTBOOK</button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>{`${displayTitle.toUpperCase()} — ASSESSMENT BUILDER`}</span>
          <span style={styles.brandSub}>{`${kindLabel} · ${scopeLabel} · ${totalItems} ITEMS · ${totalPoints} PTS`}</span>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="history-assessment-book">HISTORY TEXTBOOK</label>
          <select
            id="history-assessment-book"
            style={styles.courseSelect}
            value={course ? historyCourseKey(course) : ''}
            onChange={(event) => {
              const next = historyCourses.find((c) => historyCourseKey(c) === event.target.value);
              selectCourse(next);
            }}
          >
            {historyCourses.map((c) => (
              <option key={historyCourseKey(c)} value={historyCourseKey(c)}>
                {`${c.textbook.title.toUpperCase()}${c.hasTextbook ? '' : ' (DATA PENDING)'}`}
              </option>
            ))}
          </select>
        </div>
        <div style={styles.topField}>
          <label style={styles.topLabel} htmlFor="history-assessment-course-link">COURSE LINK</label>
          <select
            id="history-assessment-course-link"
            style={styles.courseSelect}
            value={String(period ?? '')}
            onChange={(event) => setPeriod(event.target.value === '' ? null : Number(event.target.value))}
          >
            {(Array.isArray(schedule) && schedule.length > 0)
              ? schedule.filter((entry) => entry.teaching && subjectKeyFromCourse(entry.label) === 'social').map((entry) => (
                  <option key={entry.period} value={String(entry.period)}>
                    {entry.label.replace('—', '-')}
                  </option>
                ))
              : <option value="">SOCIAL STUDIES</option>}
          </select>
        </div>
        <span style={{ ...styles.rigorBadge, ...badgeStyle }}>{badge}</span>
        <span style={styles.topHint}>{`PERIOD TRACK: ${TRACK_LABELS[TRACK_ORDER.includes(track) ? track : 'standard']}`}</span>
      </header>

      <div style={styles.workspace}>
        {/* ---------------- LEFT: CONTROLS ---------------- */}
        <div className="no-scrollbar" style={styles.leftCol}>
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>ASSIGNMENT BUILDER</span>
              <span style={styles.customTag}>HISTORY / SOCIAL STUDIES</span>
            </div>
            <div style={styles.panelSub}>
              {`${displayTitle.toUpperCase()} · ${HISTORY_TRACK_LABELS[track]} TRACK · ${course?.unitCount || 0} UNIT BLUEPRINT`}
            </div>
          </div>

          {/* 1 · ASSIGNMENT TYPE */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>1 · ASSIGNMENT TYPE</div>
            <div style={styles.chipRow}>
              <Chip active={assignmentType === 'reading_sheet'} onClick={() => { setAssignmentType('reading_sheet'); setSavedItem(null); }}>READING SHEET (CW / HW)</Chip>
              <Chip active={assignmentType === 'quiz'} onClick={() => { setAssignmentType('quiz'); setSavedItem(null); }}>QUIZ</Chip>
              <Chip active={assignmentType === 'test'} onClick={() => { setAssignmentType('test'); setSavedItem(null); }}>TEST</Chip>
            </div>
            {assignmentType === 'reading_sheet' && (
              <div style={styles.chipRow}>
                <Chip active={cwHwMode === 'cw'} onClick={() => { setCwHwMode('cw'); setSavedItem(null); }}>CLASSWORK (CW)</Chip>
                <Chip active={cwHwMode === 'hw'} onClick={() => { setCwHwMode('hw'); setSavedItem(null); }}>HOMEWORK (HW)</Chip>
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
            <div className="no-scrollbar" style={styles.scopeList}>
              {!hasTextbook ? (
                <span style={styles.pullNote}>
                  {`DATA PENDING — ADD ${String(course?.dataFile || '').toUpperCase()} TO ENABLE SECTIONS.`}
                </span>
              ) : safeSections.length === 0 ? (
                <span style={styles.pullNote}>NO SECTIONS AVAILABLE FOR THIS BOOK.</span>
              ) : null}
              {units.map((unit) => {
                const unitOpen = expandedUnits.has(unit.id);
                return (
                  <div key={unit.id} style={{ marginBottom: '4px' }}>
                    <button
                      type="button"
                      style={{ ...styles.scopeItem, fontWeight: 'bold', border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }}
                      onClick={() => toggleUnitExpand(unit.id)}
                    >
                      <span style={{ marginRight: '6px' }}>{unitOpen ? '▾' : '▸'}</span>
                      {`UNIT ${unit.unitNumber} · ${unit.title}`}
                    </button>
                    {unitOpen && (unit.chapters || []).map((chapter) => {
                      const chapterOpen = expandedChapters.has(chapter.id);
                      return (
                        <div key={chapter.id} style={{ marginLeft: '14px', marginBottom: '2px' }}>
                          <button
                            type="button"
                            style={{ ...styles.scopeItem, border: 'none', background: 'transparent', cursor: 'pointer', width: '100%', textAlign: 'left' }}
                            onClick={() => toggleChapterExpand(chapter.id)}
                          >
                            <span style={{ marginRight: '6px' }}>{chapterOpen ? '▾' : '▸'}</span>
                            {`CH. ${chapter.chapterNumber} · ${chapter.title}`}
                          </button>
                          {chapterOpen && (chapter.sections || []).map((section) => (
                            <label key={section.id} style={{ ...styles.scopeItem, marginLeft: '14px' }}>
                              <input
                                type="checkbox"
                                checked={checkedSections.has(section.id)}
                                onChange={() => toggleSection(section.id)}
                              />
                              {`${section.sectionNumber} · ${section.title}`}
                              {section.id === selectedSectionId && <span style={styles.scopeCurrent}>· CURRENT</span>}
                            </label>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 · QUESTION TYPES & ITEM COUNTS */}
          <div style={styles.panel}>
            <div style={styles.panelTitleRow}>
              <span style={styles.panelTitle}>3 · QUESTION TYPES &amp; ITEM COUNTS</span>
              <span style={styles.availableChip}>{`${totalItems} / ${MAX_ITEMS} ITEMS · ${totalPoints} PTS`}</span>
            </div>
            <div style={styles.panelSub}>
              HISTORY TYPES ONLY — SCIENCE-ONLY TYPES ARE NOT INCLUDED. HISTORY AGENT WIRING COMES NEXT.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px' }}>
              {HISTORY_QUESTION_TYPES.map((type) => {
                const row = typeConfig[type.id];
                const active = Boolean(row?.enabled);
                return (
                  <div
                    key={type.id}
                    style={{ ...styles.orderRow, ...(active ? styles.orderRowActive : styles.orderRowInactive), flexWrap: 'wrap' }}
                  >
                    <button
                      type="button"
                      style={{
                        fontFamily: 'inherit',
                        fontSize: '0.54rem',
                        fontWeight: 'bold',
                        letterSpacing: '0.8px',
                        color: active ? '#0c0c0c' : '#888',
                        backgroundColor: active ? '#39FF14' : '#1b1b1b',
                        border: active ? '1px solid #39FF14' : '1px solid #333',
                        borderRadius: '4px',
                        padding: '3px 6px',
                        cursor: 'pointer'
                      }}
                      onClick={() => patchType(type.id, { enabled: !active })}
                    >
                      {active ? 'ON' : 'OFF'}
                    </button>
                    <span style={styles.orderLabel}>{type.label}</span>
                    <div style={styles.sectionStepper}>
                      <button
                        type="button"
                        style={{ ...styles.stepperBtn, ...(!active ? styles.stepperBtnDisabled : {}) }}
                        disabled={!active}
                        onClick={() => setTypeField(type, 'count', row.count - 1, 0, Math.min(type.cap, MAX_ITEMS))}
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min="0"
                        max={type.cap}
                        style={styles.stepperInput}
                        value={row.count}
                        disabled={!active}
                        onFocus={(event) => event.target.select()}
                        onChange={(event) => setTypeField(type, 'count', event.target.value, 0, Math.min(type.cap, MAX_ITEMS))}
                      />
                      <button
                        type="button"
                        style={{ ...styles.stepperBtn, ...(!active ? styles.stepperBtnDisabled : {}) }}
                        disabled={!active}
                        onClick={() => setTypeField(type, 'count', row.count + 1, 0, Math.min(type.cap, MAX_ITEMS))}
                      >
                        +
                      </button>
                    </div>
                    <span style={styles.smallLabel}>PTS</span>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      style={styles.stepperInput}
                      value={row.points}
                      disabled={!active}
                      onFocus={(event) => event.target.select()}
                      onChange={(event) => setTypeField(type, 'points', event.target.value, 1, 10)}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 · PRINT OPTIONS */}
          <div style={styles.panel}>
            <div style={styles.panelTitle}>4 · PRINT OPTIONS</div>
            <div style={styles.chipRow}>
              <Chip active={teacherKey} onClick={() => { setTeacherKey((v) => !v); setSavedItem(null); }}>TEACHER KEY COPY</Chip>
              <Chip active={doubleSided} onClick={() => { setDoubleSided((v) => !v); setSavedItem(null); }}>DOUBLE-SIDED</Chip>
              <Chip active={scrapPaper} onClick={() => { setScrapPaper((v) => !v); setSavedItem(null); }}>SCRAP PAPER</Chip>
            </div>
            <div style={styles.sliderRow}>
              <span style={styles.smallLabel}>EXTRA BLANK PAGES</span>
              <input
                type="number"
                min="0"
                max={MAX_EXTRA_BLANK_PAGES}
                style={styles.countInput}
                value={extraBlankPages}
                onFocus={(event) => event.target.select()}
                onChange={(event) => setExtraBlankPages(clamp(toInt(event.target.value, 0), 0, MAX_EXTRA_BLANK_PAGES))}
              />
            </div>
            <div style={styles.sliderRow}>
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
            </div>
          </div>

          <div style={styles.tipBox}>
            HISTORY ASSESSMENT STUDIO — SHELL READY. QUESTION TYPES ARE DECOUPLED FROM SCIENCE;
            WIRE historyAssessmentAgent AND ITS reference/ MAPS NEXT TO GENERATE GROUNDED ITEMS.
          </div>
        </div>

        {/* ---------------- RIGHT: LIVE PREVIEW + METER ---------------- */}
        <div className="no-scrollbar" style={styles.rightCol}>
          <div style={styles.previewBar}>
            <div style={styles.previewBarTitle}>
              LIVE PREVIEW
              <span style={styles.previewBarMeta}>
                {`${totalItems} ITEM${totalItems === 1 ? '' : 'S'} · ${totalPoints} PTS · ${pages} PAGE${pages === 1 ? '' : 'S'}`}
              </span>
            </div>
            <div style={styles.previewBarActions}>
              <button type="button" style={styles.actionPrimary} onClick={() => setPreviewOpen(true)}>PREVIEW</button>
              <button type="button" style={styles.actionGhost} onClick={printPaper}>PRINT</button>
              <button type="button" style={styles.actionGhost} onClick={placeOnDesk}>PLACE ON DESK</button>
              <button
                type="button"
                style={{ ...styles.actionSave, ...(savedItem ? styles.actionDisabled : {}) }}
                disabled={Boolean(savedItem)}
                onClick={saveToLibrary}
              >
                {savedItem ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
              </button>
              <button type="button" style={styles.actionGhost} onClick={resetAll}>CLEAR / RESET</button>
            </div>
          </div>

          {notice && (
            <div style={{ ...styles.noticeChip, ...(notice.tone === 'bad' ? { color: '#ff5a5a', borderColor: '#7a2020' } : {}) }}>
              {notice.text}
            </div>
          )}

          {renderPaper()}

          <div style={styles.panel}>
            <div style={styles.panelTitle}>PAPER &amp; WASTE METER</div>
            <div style={styles.telemetryGrid}>
              <Stat label="ITEMS" value={totalItems} color="#f5f1dd" />
              <Stat label="PAGES" value={pages} color="#fff" />
              <Stat label="COPIES" value={telemetry.copies} color="#00FFFF" />
              <Stat label="WASTE" value={telemetry.waste.level} color={WASTE_COLORS[telemetry.waste.index]} />
            </div>
            <div style={styles.rosterRow}>
              <span style={styles.rosterNote}>
                {`COPIES = ${pages} PAGE${pages === 1 ? '' : 'S'}${doubleSided ? ` (${telemetry.sheetsPerCopy} SHEET${telemetry.sheetsPerCopy === 1 ? '' : 'S'} 2-SIDED)` : ''} × ${telemetry.rosterCopies} STUDENT${telemetry.rosterCopies === 1 ? '' : 'S'}${teacherKey ? ' + 1 TEACHER KEY' : ''}`}
              </span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>QUESTIONS PRINTED</span>
              <span style={styles.costValue}>{totalItems}</span>
            </div>
            <div style={styles.costRow}>
              <span style={styles.costLabel}>{`TOTAL ON PRINT · ${telemetry.totalSheets} SHEETS`}</span>
              <span style={{ ...styles.costValue, color: telemetry.totalCost > 12 ? '#f6d365' : '#fff' }}>
                {dollar(telemetry.totalCost)}
              </span>
            </div>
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
              <div style={{
                ...styles.wasteFill,
                width: `${telemetry.waste.pct}%`,
                backgroundColor: WASTE_COLORS[telemetry.waste.index]
              }} />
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
          onPublish={saveToLibrary}
          onClose={() => setPreviewOpen(false)}
        >
          {renderPaper()}
        </PreviewModal>
      )}
    </div>
  );
}

const scopeStyles = {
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
  }
};

// Expose the few History-only scope styles alongside the shared studio sheet.
Object.assign(styles, scopeStyles);
