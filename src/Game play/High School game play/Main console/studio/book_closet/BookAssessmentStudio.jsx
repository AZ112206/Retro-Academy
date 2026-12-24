// BookAssessmentStudio.jsx — integrated Book Quiz / Test / Reading Sheet (CW/HW) Maker
// for the English department in Retro-Academy.

import { useEffect, useState, useMemo, useCallback } from 'react';
import { paperSheetStyles as pss } from '../paperSheetStyles.js';
import PaperSheetHeader from '../paperSheet.jsx';

// ---------------------------------------------------
// Helper
// ---------------------------------------------------
function categoryLabel(toolKind) {
  const map = {
    reading_sheet: 'Reading Sheet (CW / HW)',
    quiz: 'Quiz',
    test: 'Test',
  };
  return map[toolKind] || toolKind;
}

const HARD_CAPS = {
  mcq: { min: 1, max: 50 },
  short_answer: { min: 1, max: 20 },
  total: 60,
};

// ---------------------------------------------------
// Component
// ---------------------------------------------------
export default function BookAssessmentStudio({
  bookId,
  selectedUnitId,
  units = [],
  onClose,
  onGenerate,
  onSaveDraft,
  onPrintExport,
  onAssignToPeriod,
  schedule,
  coursePeriod,
  budget = 500,
  schoolType = 'general',
}) {
  // Core state
  const [assignmentType, setAssignmentType] = useState('reading_sheet');
  const [cwHwMode, setCwHwMode] = useState('cw');
  const [scope, setScope] = useState('current');
  const [rigor, setRigor] = useState('balanced');

  const [questionTypes, setQuestionTypes] = useState({
    mcq: true, short_answer: false, true_false: false, matching: false,
    fill_in_blank: false, passage_quote_id: false, essay_prompt: false,
  });

  const [counts, setCounts] = useState({
    mcq: 5, short_answer: 3, true_false: 5, matching: 5,
    fill_in_blank: 5, passage_quote_id: 3, essay_prompt: 1,
  });
  const [pointsEach, setPointsEach] = useState({
    mcq: 2, short_answer: 5, true_false: 1, matching: 2,
    fill_in_blank: 2, passage_quote_id: 3, essay_prompt: 20,
  });

  const [mcqChoices, setMcqChoices] = useState(4);
  const [mcqStyle, setMcqStyle] = useState('circle');
  const [shortAnswerLines, setShortAnswerLines] = useState('standard');
  const [frontBack, setFrontBack] = useState(false);

  const [wordBank, setWordBank] = useState(false);
  const [scrapPaper, setScrapPaper] = useState(false);
  const [openBook, setOpenBook] = useState(true);

  const [sectionOrder, setSectionOrder] = useState([
    'mcq', 'short_answer', 'true_false', 'matching', 'fill_in_blank', 'passage_quote_id', 'essay_prompt',
  ]);

  const [checkedUnits, setCheckedUnits] = useState(() => {
    if (units.length === 0) return new Set();
    if (selectedUnitId) return new Set([selectedUnitId]);
    return new Set([units[0].unitId]);
  });

  const [leftPane, setLeftPane] = useState('builder');
  const [previewMode, setPreviewMode] = useState('student');
  const [sheetMode, setSheetMode] = useState('single');
  const [collapsed, setCollapsed] = useState(false);

  const [insertedQuotes, setInsertedQuotes] = useState([]);
  const [insertedPassages, setInsertedPassages] = useState([]);

  const [notice, setNotice] = useState(null);
  const [savedItem, setSavedItem] = useState(null);

  const flash = (text, tone = 'good') => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 2200);
  };

  // Derived
  const bookTitle = bookId ? bookId.replace(/_/g, ' ') : 'ASSESSMENT BUILDER';

  const activeSections = useMemo(() => {
    const active = [];
    if (questionTypes.mcq) active.push('mcq');
    if (questionTypes.short_answer) active.push('short_answer');
    if (questionTypes.true_false) active.push('true_false');
    if (questionTypes.matching) active.push('matching');
    if (questionTypes.fill_in_blank) active.push('fill_in_blank');
    if (questionTypes.passage_quote_id) active.push('passage_quote_id');
    if (questionTypes.essay_prompt) active.push('essay_prompt');
    return sectionOrder.filter((id) => active.includes(id));
  }, [questionTypes, sectionOrder]);

  const totalItems = useMemo(() => {
    return activeSections.reduce((sum, id) => sum + (counts[id] || 0), 0);
  }, [activeSections, counts]);

  const rigorForecast = useMemo(() => {
    const maps = {
      easy: 'High student morale, grade-inflation audit risk from Admin/Dept Head.',
      balanced: 'Steady morale, Dept Head on track.',
      brutal: 'Revolt/low-morale risk, higher rigor respect (with parent-email escalation risk if class average crashes).',
    };
    return maps[rigor] || maps.balanced;
  }, [rigor]);

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  const setCount = useCallback((id, delta) => {
    setCounts((prev) => {
      const cap = HARD_CAPS[id] || { min: 1, max: 20 };
      const next = clamp((prev[id] || 0) + delta, cap.min, cap.max);
      const otherSum = activeSections.filter((s) => s !== id).reduce((s, sid) => s + (counts[sid] || 0), 0);
      if (otherSum + next > HARD_CAPS.total) return prev;
      return { ...prev, [id]: next };
    });
  }, [activeSections, counts]);

  const setPoints = useCallback((id, delta) => {
    setPointsEach((prev) => {
      const next = clamp((prev[id] || 1) + delta, 1, 30);
      return { ...prev, [id]: next };
    });
  }, []);

  const moveSection = useCallback((id, direction) => {
    setSectionOrder((prev) => {
      const idx = prev.indexOf(id);
      if (idx < 0) return prev;
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[newIdx]] = [next[newIdx], next[idx]];
      return next;
    });
  }, []);

  const toggleType = useCallback((id) => {
    setQuestionTypes((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleUnit = useCallback((unitId) => {
    setCheckedUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      return next;
    });
  }, []);

  const checkCurrent = useCallback(() => {
    if (selectedUnitId) setCheckedUnits(new Set([selectedUnitId]));
    else if (units.length > 0) setCheckedUnits(new Set([units[0].unitId]));
  }, [selectedUnitId, units]);

  const checkAll = useCallback(() => {
    setCheckedUnits(new Set(units.map((u) => u.unitId)));
  }, [units]);

  const handleGenerate = useCallback(() => {
    const payload = {
      assignmentType, cwHwMode, scope, rigor, questionTypes, counts, pointsEach,
      mcqChoices, mcqStyle, shortAnswerLines, frontBack, wordBank, scrapPaper, openBook,
      sectionOrder: activeSections, checkedUnits: Array.from(checkedUnits),
      units, bookId, selectedUnitId, rigorForecast, totalItems,
    };
    if (onGenerate) onGenerate(payload);
    flash('GENERATED ✓');
  }, [assignmentType, cwHwMode, scope, rigor, questionTypes, counts, pointsEach, mcqChoices, mcqStyle, shortAnswerLines, frontBack, wordBank, scrapPaper, openBook, activeSections, checkedUnits, units, bookId, selectedUnitId, rigorForecast, totalItems, onGenerate]);

  const handleSaveDraft = useCallback(() => {
    if (onSaveDraft) onSaveDraft({
      assignmentType, cwHwMode, scope, rigor, questionTypes, counts, pointsEach,
      mcqChoices, mcqStyle, shortAnswerLines, frontBack, wordBank, scrapPaper, openBook,
      sectionOrder: activeSections, checkedUnits: Array.from(checkedUnits),
      units, bookId, selectedUnitId,
    });
    flash('SAVED DRAFT ✓');
  }, [assignmentType, cwHwMode, scope, rigor, questionTypes, counts, pointsEach, mcqChoices, mcqStyle, shortAnswerLines, frontBack, wordBank, scrapPaper, openBook, activeSections, checkedUnits, units, bookId, selectedUnitId, onSaveDraft]);

  const handlePrintExport = useCallback(() => { if (onPrintExport) onPrintExport(); }, [onPrintExport]);
  const handleAssignToPeriod = useCallback(() => { if (onAssignToPeriod) onAssignToPeriod(); }, [onAssignToPeriod]);
  const handleClose = useCallback(() => { if (onClose) onClose(); }, [onClose]);

  const handleInsertQuote = useCallback((text) => { setInsertedQuotes((prev) => [...prev, text]); }, []);
  const handleInsertPassage = useCallback((text) => { setInsertedPassages((prev) => [...prev, text]); }, []);

  const typeLabels = {
    mcq: 'MCQ (Multiple Choice)', short_answer: 'Short Answer', true_false: 'True / False',
    matching: 'Matching', fill_in_blank: 'Fill-in-the-Blank',
    passage_quote_id: 'Passage / Quote ID', essay_prompt: 'Essay Prompt',
  };

  const kindChip = assignmentType === 'reading_sheet'
    ? (cwHwMode === 'cw' ? 'Reading Sheet (CW)' : 'Reading Sheet (HW)')
    : assignmentType === 'quiz' ? 'Quiz' : 'Test';

  const directions = assignmentType === 'reading_sheet'
    ? `Answer all questions using the text. ${openBook ? 'Open book' : 'Closed book'}.`
    : `Rigor: ${rigor}. No talking. Eyes on your own paper.`;

  const Chip = ({ active = false, disabled = false, onClick, children, title }) => (
    <button type="button" disabled={disabled} title={title}
      style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '0.5px', color: active ? '#0c0c0c' : '#888', backgroundColor: active ? '#39FF14' : '#111', borderWidth: '1px', borderStyle: 'solid', borderColor: active ? '#39FF14' : '#2b2b2b', borderRadius: '999px', padding: '5px 9px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.8 : 1, boxShadow: active ? '0 0 8px rgba(57, 255, 20, 0.3)' : 'none' }}
      onClick={disabled ? undefined : onClick}>
      {children}
    </button>
  );

  // -------------------------------------------------
  // Render: Left Controls Content
  // -------------------------------------------------
  const renderLeftControls = () => (
    <>
      {/* 1 · ASSIGNMENT TYPE */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>1 · ASSIGNMENT TYPE</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
          {[
            { id: 'reading_sheet', label: 'READING SHEET (CW / HW)' },
            { id: 'quiz', label: 'QUIZ' },
            { id: 'test', label: 'TEST' },
          ].map((t) => (
            <Chip key={t.id} active={assignmentType === t.id} onClick={() => setAssignmentType(t.id)}>{t.label}</Chip>
          ))}
        </div>
        {assignmentType === 'reading_sheet' && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '8px' }}>
            {[
              { id: 'cw', label: 'CLASSWORK (CW)' },
              { id: 'hw', label: 'HOMEWORK (HW)' },
            ].map((t) => (
              <Chip key={t.id} active={cwHwMode === t.id} onClick={() => setCwHwMode(t.id)}>{t.label}</Chip>
            ))}
          </div>
        )}
      </div>

      {/* 2 · SCOPE */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>2 · SCOPE (CHAPTERS / ACTS)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px', marginBottom: '8px' }}>
          <Chip active={scope === 'current'} onClick={() => { setScope('current'); checkCurrent(); }}>CURRENT</Chip>
          <Chip active={scope === 'all'} onClick={() => { setScope('all'); checkAll(); }}>ALL</Chip>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '160px', overflowY: 'auto' }}>
          {units.map((u) => (
            <label key={u.unitId} style={{ fontSize: '0.56rem', color: '#cfcfcf', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <input type="checkbox" checked={checkedUnits.has(u.unitId)} onChange={() => toggleUnit(u.unitId)} />
              {u.label || u.unitId}
            </label>
          ))}
        </div>
      </div>

      {/* 3 · RIGOR */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>3 · RIGOR / DIFFICULTY DIAL</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
          {['easy', 'balanced', 'brutal'].map((r) => (
            <Chip key={r} active={rigor === r} onClick={() => setRigor(r)}>{r.toUpperCase()}</Chip>
          ))}
        </div>
        <div style={{ marginTop: '6px', fontSize: '0.56rem', color: '#cfcfcf', backgroundColor: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '6px 8px' }}>
          {rigorForecast}
        </div>
      </div>

      {/* 4 · QUESTION TYPES */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>4 · QUESTION TYPES</div>
        <div style={{ fontSize: '0.52rem', color: '#7ca37f', marginBottom: '8px' }}>
          Universal Hard Caps: MCQ 1–50 | Short Answer 1–20 | Total Max 60 items
        </div>
        <div style={{ border: '1px dashed #2f6f2f', borderRadius: '6px', backgroundColor: 'rgba(57, 255, 20, 0.04)', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ color: '#9acb92', fontSize: '0.56rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '2px' }}>⇅ SECTION ORDER & QUESTION COUNTS — DRAG TO REARRANGE</div>
          {sectionOrder.map((id, index) => {
            const isActive = questionTypes[id];
            const value = counts[id] || 0;
            return (
              <div key={id} style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '5px 7px', backgroundColor: '#141414', border: '1px solid #2b2b2b', borderRadius: '5px', opacity: isActive ? 1 : 0.5 }}>
                <span style={{ color: '#39FF14', fontSize: '0.62rem', fontWeight: 'bold', minWidth: '16px' }}>{`${index + 1}.`}</span>
                <label style={{ fontSize: '0.58rem', color: '#f5f1dd', display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
                  <input type="checkbox" checked={isActive} onChange={() => toggleType(id)} />
                  {typeLabels[id]}
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.66rem', fontWeight: 'bold', lineHeight: 1, color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none', borderRadius: '4px', width: '20px', height: '20px', cursor: 'pointer', padding: 0, ...(value <= 0 ? { backgroundColor: '#333', color: '#777', cursor: 'not-allowed' } : {}) }} disabled={value <= 0} onClick={() => setCount(id, -1)}>−</button>
                  <input type="number" min="0" max={HARD_CAPS[id]?.max || 20} aria-label={`${typeLabels[id]} question count`} style={{ width: '36px', boxSizing: 'border-box', fontFamily: 'inherit', fontSize: '0.62rem', fontWeight: 'bold', color: '#f5f1dd', backgroundColor: '#0d0d0d', border: '1px solid #2f6f2f', borderRadius: '4px', padding: '3px 2px', textAlign: 'center', outline: 'none' }} value={value} onFocus={(e) => e.target.select()} onChange={(e) => setCount(id, 0)} />
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.66rem', fontWeight: 'bold', lineHeight: 1, color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none', borderRadius: '4px', width: '20px', height: '20px', cursor: 'pointer', padding: 0, ...(value >= (HARD_CAPS[id]?.max || 20) ? { backgroundColor: '#333', color: '#777', cursor: 'not-allowed' } : {}) }} disabled={value >= (HARD_CAPS[id]?.max || 20)} onClick={() => setCount(id, 1)}>+</button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0, marginLeft: '6px' }}>
                  <span style={{ fontSize: '0.5rem', color: '#7ca37f', marginRight: '2px' }}>PTS</span>
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.66rem', fontWeight: 'bold', lineHeight: 1, color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none', borderRadius: '4px', width: '20px', height: '20px', cursor: 'pointer', padding: 0, ...((pointsEach[id] || 1) <= 1 ? { backgroundColor: '#333', color: '#777', cursor: 'not-allowed' } : {}) }} disabled={(pointsEach[id] || 1) <= 1} onClick={() => setPoints(id, -1)}>−</button>
                  <input type="number" min="1" max="10" aria-label={`${typeLabels[id]} points each`} style={{ width: '36px', boxSizing: 'border-box', fontFamily: 'inherit', fontSize: '0.62rem', fontWeight: 'bold', color: '#f5f1dd', backgroundColor: '#0d0d0d', border: '1px solid #2f6f2f', borderRadius: '4px', padding: '3px 2px', textAlign: 'center', outline: 'none' }} value={pointsEach[id] || 1} onFocus={(e) => e.target.select()} onChange={(e) => setPoints(id, 0)} />
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.66rem', fontWeight: 'bold', lineHeight: 1, color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none', borderRadius: '4px', width: '20px', height: '20px', cursor: 'pointer', padding: 0, ...((pointsEach[id] || 1) >= 10 ? { backgroundColor: '#333', color: '#777', cursor: 'not-allowed' } : {}) }} disabled={(pointsEach[id] || 1) >= 10} onClick={() => setPoints(id, 1)}>+</button>
                </div>
                <div style={{ display: 'flex', gap: '2px', flexShrink: 0, marginLeft: '4px' }}>
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.5rem', fontWeight: 'bold', color: '#9acb92', backgroundColor: '#12140f', border: '1px solid #2b3524', borderRadius: '4px', padding: '2px 5px', cursor: 'pointer' }} onClick={() => moveSection(id, 'up')}>↑</button>
                  <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.5rem', fontWeight: 'bold', color: '#9acb92', backgroundColor: '#12140f', border: '1px solid #2b3524', borderRadius: '4px', padding: '2px 5px', cursor: 'pointer' }} onClick={() => moveSection(id, 'down')}>↓</button>
                </div>
              </div>
            );
          })}

          {/* MCQ sub-settings */}
          {questionTypes.mcq && (
            <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.52rem', color: '#7ca37f' }}>MCQ Style:</span>
              {['circle', 'bubble'].map((s) => (
                <Chip key={s} active={mcqStyle === s} onClick={() => setMcqStyle(s)}>{s.toUpperCase()}</Chip>
              ))}
              <span style={{ fontSize: '0.52rem', color: '#7ca37f', marginLeft: '8px' }}>Choices:</span>
              {[3, 4, 5].map((n) => (
                <Chip key={n} active={mcqChoices === n} onClick={() => setMcqChoices(n)}>{n}</Chip>
              ))}
            </div>
          )}

          {/* Short answer sub-settings */}
          {questionTypes.short_answer && (
            <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.52rem', color: '#7ca37f' }}>Lines:</span>
              {['compact', 'standard', 'extended'].map((l) => (
                <Chip key={l} active={shortAnswerLines === l} onClick={() => setShortAnswerLines(l)}>{l.toUpperCase()}</Chip>
              ))}
              <label style={{ fontSize: '0.52rem', color: '#cfcfcf', marginLeft: '8px' }}>
                <input type="checkbox" checked={frontBack} onChange={(e) => setFrontBack(e.target.checked)} />
                {' '}Front & Back
              </label>
            </div>
          )}

          {/* Matching / Fill-in word bank */}
          {(questionTypes.matching || questionTypes.fill_in_blank) && (
            <div style={{ marginTop: '8px' }}>
              <label style={{ fontSize: '0.52rem', color: '#cfcfcf' }}>
                <input type="checkbox" checked={wordBank} onChange={(e) => setWordBank(e.target.checked)} />
                {' '}Include Word Bank
              </label>
            </div>
          )}

          {/* Total readout */}
          <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'inherit', fontSize: '0.56rem', fontWeight: 'bold', letterSpacing: '0.8px', color: '#9acb92', backgroundColor: '#0d130d', border: '1px solid #2f6f2f', borderRadius: '999px', padding: '4px 8px', whiteSpace: 'nowrap' }}>
              {`TOTAL: ${totalItems} ITEMS · ${activeSections.reduce((s, id) => s + (counts[id] || 0) * (pointsEach[id] || 1), 0)} / 200 PTS`}
            </span>
            <span style={{ fontFamily: 'inherit', fontSize: '0.54rem', fontWeight: 'bold', letterSpacing: '0.8px', color: '#9acb92', backgroundColor: '#0d130d', border: '1px solid #2f6f2f', borderRadius: '999px', padding: '4px 8px', whiteSpace: 'nowrap' }}>
              {`MAX 60 ITEMS`}
            </span>
          </div>
        </div>
      </div>

      {/* 5 · SHEET EXTRAS */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>5 · SHEET EXTRAS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.56rem', color: '#cfcfcf' }}>
            <input type="checkbox" checked={openBook} onChange={(e) => setOpenBook(e.target.checked)} />
            {openBook ? ' OPEN BOOK' : ' CLOSED BOOK'}
          </label>
          <label style={{ fontSize: '0.56rem', color: '#cfcfcf' }}>
            <input type="checkbox" checked={wordBank} onChange={(e) => setWordBank(e.target.checked)} />
            {' '}INCLUDE WORD BANK
          </label>
          <label style={{ fontSize: '0.56rem', color: '#cfcfcf' }}>
            <input type="checkbox" checked={scrapPaper} onChange={(e) => setScrapPaper(e.target.checked)} />
            {' '}SCRAP PAPER / EXTRA LINES
          </label>
        </div>
      </div>

      {/* 6 · GENERATE, SHUFFLE & ASSIGN BAR */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>6 · GENERATE, SHUFFLE & ASSIGN</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.64rem', fontWeight: 'bold', letterSpacing: '1.2px', color: '#0c0c0c', backgroundColor: '#39FF14', border: 'none', borderRadius: '6px', padding: '7px 12px', cursor: 'pointer', boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)' }} onClick={handleGenerate}>GENERATE</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#f6d365', backgroundColor: '#1a1608', border: '1px dashed #7a5f1d', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => { /* re-roll */ }}>↻</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#f6d365', backgroundColor: '#1a1608', border: '1px dashed #7a5f1d', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => { /* shuffle */ }}>SHUFFLE ORDER</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#f6d365', backgroundColor: '#1a1608', border: '1px dashed #7a5f1d', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => { /* shuffle A-E */ }}>SHUFFLE A–E</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#f6d365', backgroundColor: '#1a1608', border: '1px dashed #7a5f1d', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => { /* form A/B */ }}>FORM A / FORM B</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#999', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '6px', padding: '7px 10px', cursor: 'pointer' }} onClick={handleSaveDraft}>SAVE DRAFT</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#999', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '6px', padding: '7px 10px', cursor: 'pointer' }} onClick={handlePrintExport}>PRINT / EXPORT</button>
          <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#999', backgroundColor: 'transparent', border: '1px solid #444', borderRadius: '6px', padding: '7px 10px', cursor: 'pointer' }} onClick={handleAssignToPeriod}>ASSIGN TO PERIOD</button>
        </div>
      </div>

      {/* BOOK TEXT toggle */}
      <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px', marginBottom: '10px' }}>
        <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>BOOK TEXT</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
          <Chip active={leftPane === 'builder'} onClick={() => setLeftPane('builder')}>BUILDER</Chip>
          <Chip active={leftPane === 'text'} onClick={() => setLeftPane('text')}>BOOK TEXT</Chip>
        </div>
        {leftPane === 'text' && (
          <div style={{ marginTop: '8px' }}>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
              <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#0c0c0c', backgroundColor: '#f6d365', border: 'none', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => handleInsertQuote('Sample quote from selected text')}>+ QUOTE</button>
              <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#0c0c0c', backgroundColor: '#f6d365', border: 'none', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => handleInsertPassage('Sample passage from selected text')}>+ PASSAGE</button>
            </div>
            {(insertedQuotes.length > 0 || insertedPassages.length > 0) && (
              <div style={{ backgroundColor: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '8px', maxHeight: '120px', overflowY: 'auto' }}>
                {insertedQuotes.map((q, i) => (
                  <div key={`q-${i}`} style={{ fontSize: '0.52rem', color: '#cfcfcf', marginBottom: '4px' }}>Quote: {q}</div>
                ))}
                {insertedPassages.map((p, i) => (
                  <div key={`p-${i}`} style={{ fontSize: '0.52rem', color: '#cfcfcf', marginBottom: '4px' }}>Passage: {p}</div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );

  // -------------------------------------------------
  // Render: Right Paper Preview
  // -------------------------------------------------
  const renderRightPreview = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Preview mode toggles */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
        <Chip active={previewMode === 'student'} onClick={() => setPreviewMode('student')}>STUDENT SHEET</Chip>
        <Chip active={previewMode === 'teacher'} onClick={() => setPreviewMode('teacher')}>TEACHER ANSWER KEY</Chip>
        <Chip active={sheetMode === 'single'} onClick={() => setSheetMode('single')}>SINGLE SHEET</Chip>
        <Chip active={sheetMode === 'frontback'} onClick={() => setSheetMode('frontback')}>FRONT & BACK</Chip>
      </div>

      {/* Paper sheet */}
      <div style={{ ...pss.paper, width: '100%', maxWidth: '820px', aspectRatio: '8.5 / 11', height: 'auto', overflow: 'hidden', position: 'relative', flexShrink: 0, margin: '0 auto' }}>
        <PaperSheetHeader
          course={coursePeriod ? `Period ${coursePeriod}` : 'General Academic'}
          chips={[]}
          showPageHead showSchool showNameLine showBodyHead
          schoolType={schoolType}
          title={kindChip}
          kindChip={kindChip}
          directions={directions}
        />
        <div style={{ marginTop: '12px', fontSize: '0.72rem', color: '#1c1c1c' }}>
          {previewMode === 'teacher' && (
            <div style={{ fontSize: '0.62rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '8px', color: '#1c1c1c' }}>
              {`SCORE: ____ / ${activeSections.reduce((s, id) => s + (counts[id] || 0) * (pointsEach[id] || 1), 0)} PTS`}
            </div>
          )}

          {activeSections.map((sectionId, sectionIndex) => {
            const sectionLabels = { mcq: 'MCQ', short_answer: 'Short Answer', true_false: 'True / False', matching: 'Matching', fill_in_blank: 'Fill-in-the-Blank', passage_quote_id: 'Passage / Quote ID', essay_prompt: 'Essay Prompt' };
            const count = counts[sectionId] || 0;
            if (count <= 0) return null;
            const pts = pointsEach[sectionId] || 1;
            const startNum = activeSections.slice(0, sectionIndex).reduce((s, id) => s + (counts[id] || 0), 0) + 1;
            const letters = ['A', 'B', 'C', 'D', 'E'];
            return (
              <div key={sectionId} style={{ marginBottom: '12px' }}>
                <div style={{ fontWeight: 'bold', fontSize: '0.7rem', marginBottom: '4px', borderBottom: '1px solid #ccc', paddingBottom: '2px' }}>
                  {sectionLabels[sectionId] || sectionId} — {count} × {pts} pts = {count * pts} pts
                </div>
                {Array.from({ length: count }, (_, i) => {
                  const num = startNum + i;
                  return (
                    <div key={`${sectionId}-${i}`} style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '0.7rem', marginBottom: '2px' }}>
                        {`${num}. `}
                        {sectionId === 'mcq' && `Which statement best describes the concept?`}
                        {sectionId === 'short_answer' && `Explain the concept in 2-3 sentences.`}
                        {sectionId === 'true_false' && `True or False: The statement is correct.`}
                        {sectionId === 'matching' && `Match the term with its definition.`}
                        {sectionId === 'fill_in_blank' && `Fill in the blank: ____`}
                        {sectionId === 'passage_quote_id' && `Identify the passage/quote.`}
                        {sectionId === 'essay_prompt' && `Write a short essay on the topic.`}
                      </div>
                      {sectionId === 'mcq' && (
                        <div style={{ marginLeft: '14px', fontSize: '0.66rem' }}>
                          {Array.from({ length: mcqChoices }, (_, j) => (
                            <div key={j} style={{ marginBottom: '1px' }}>
                              {`${letters[j]}. `}
                              {j === 0 ? 'Correct application of the concept' : j === 1 ? 'Close, but confuses cause with correlation' : j === 2 ? 'Describes a related but different concept' : 'Correct definition, wrong context'}
                            </div>
                          ))}
                        </div>
                      )}
                      {sectionId === 'short_answer' && (
                        <div style={{ marginLeft: '14px' }}>
                          {Array.from({ length: shortAnswerLines === 'compact' ? 2 : shortAnswerLines === 'extended' ? 5 : 3 }, (_, j) => (
                            <div key={j} style={{ borderBottom: '1px solid #ccc', height: '12px', marginBottom: '2px' }} />
                          ))}
                        </div>
                      )}
                      {sectionId === 'true_false' && (
                        <div style={{ marginLeft: '14px', fontSize: '0.66rem' }}>
                          <span style={{ marginRight: '12px' }}>TRUE</span>
                          <span>FALSE</span>
                        </div>
                      )}
                      {sectionId === 'matching' && (
                        <div style={{ marginLeft: '14px', fontSize: '0.66rem' }}>
                          <span style={{ borderBottom: '1px solid #ccc', display: 'inline-block', width: '30px', marginRight: '6px' }}>&nbsp;</span>
                          <span>Term — Definition</span>
                        </div>
                      )}
                      {sectionId === 'fill_in_blank' && (
                        <div style={{ marginLeft: '14px' }}>
                          <span style={{ borderBottom: '1px solid #ccc', display: 'inline-block', width: '120px', marginRight: '6px' }}>&nbsp;</span>
                        </div>
                      )}
                      {sectionId === 'passage_quote_id' && (
                        <div style={{ marginLeft: '14px', fontSize: '0.66rem', fontStyle: 'italic', color: '#555' }}>
                          "Sample passage from the text..."
                        </div>
                      )}
                      {sectionId === 'essay_prompt' && (
                        <div style={{ marginLeft: '14px' }}>
                          {Array.from({ length: 6 }, (_, j) => (
                            <div key={j} style={{ borderBottom: '1px solid #ccc', height: '12px', marginBottom: '2px' }} />
                          ))}
                        </div>
                      )}
                      {previewMode === 'teacher' && (
                        <div style={{ marginLeft: '14px', fontSize: '0.6rem', color: '#555', marginTop: '2px' }}>
                          {sectionId === 'mcq' ? 'ANS: A' : sectionId === 'true_false' ? 'ANS: TRUE' : sectionId === 'fill_in_blank' ? 'ANS: sample answer' : sectionId === 'passage_quote_id' ? 'ANS: sample passage' : ''}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}

          {previewMode === 'teacher' && (
            <div style={{ marginTop: '16px', borderTop: '1px dashed #1c1c1c', paddingTop: '8px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>ANSWER KEY</div>
              <div style={{ fontSize: '0.68rem', color: '#555' }}>
                {activeSections.map((s) => {
                  const pts = pointsEach[s] || 0;
                  const cnt = counts[s] || 0;
                  return `${s}: ${cnt} × ${pts} pts = ${cnt * pts} pts`;
                }).join(' · ')}
              </div>
            </div>
          )}
          {(insertedQuotes.length > 0 || insertedPassages.length > 0) && (
            <div style={{ marginTop: '12px', borderTop: '1px dashed #1c1c1c', paddingTop: '8px' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>INSERTED CONTENT</div>
              {insertedQuotes.map((q, i) => (
                <div key={`iq-${i}`} style={{ fontSize: '0.68rem', marginBottom: '2px' }}>Quote {i + 1}: {q}</div>
              ))}
              {insertedPassages.map((p, i) => (
                <div key={`ip-${i}`} style={{ fontSize: '0.68rem', marginBottom: '2px' }}>Passage {i + 1}: {p}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {notice && (
        <div style={{ alignSelf: 'flex-start', color: notice.tone === 'bad' ? '#ff5a5a' : '#39FF14', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', border: `1px solid ${notice.tone === 'bad' ? '#7a2020' : '#2f6f2f'}`, borderRadius: '6px', padding: '5px 9px', backgroundColor: notice.tone === 'bad' ? '#1a0a0a' : '#0f1a0f' }}>
          {notice.text}
        </div>
      )}
    </div>
  );

  // -------------------------------------------------
  // Render root
  // -------------------------------------------------
  return (
    <div style={{ flex: 1, minHeight: 0, minWidth: 0, display: 'flex', flexDirection: 'column', fontFamily: '"Courier New", Courier, monospace', backgroundColor: '#101010', overflow: 'hidden' }}>
      {/* Top bar */}
      <header style={{ flexShrink: 0, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px', padding: '9px 12px', backgroundColor: '#131313', borderBottom: '2px solid #39FF14' }}>
        <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.66rem', fontWeight: 'bold', letterSpacing: '1px', color: '#9acb92', backgroundColor: '#12140f', border: '1px solid #2b3524', borderRadius: '6px', padding: '8px 11px', cursor: 'pointer', whiteSpace: 'nowrap' }} onClick={handleClose}>
          &larr; BACK TO BOOK CLOSET
        </button>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', minWidth: 0 }}>
          <span style={{ color: '#39FF14', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '2.5px', lineHeight: 1.1 }}>
            {bookTitle.toUpperCase()} — ASSESSMENT BUILDER
          </span>
          <span style={{ color: '#5e7e5e', fontSize: '0.5rem', letterSpacing: '1px', whiteSpace: 'nowrap' }}>
            {selectedUnitId ? `· ${selectedUnitId}` : ''}
          </span>
        </div>
        <span style={{ marginLeft: 'auto', color: '#7ca37f', fontSize: '0.52rem', letterSpacing: '1px', whiteSpace: 'nowrap' }}>
          {rigor.toUpperCase()} · {categoryLabel(assignmentType)} · {totalItems} ITEMS
        </span>
      </header>

      {/* Workspace grid matching VocabListsStudio */}
      <div style={{ flex: 1, minHeight: 0, minWidth: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 3fr) minmax(360px, 2.4fr)', gap: '12px', padding: '12px', overflow: 'hidden', alignItems: 'stretch' }}>
        {/* LEFT: CONTROLS */}
        <div className="no-scrollbar" style={{ minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', paddingRight: '2px' }}>
          {leftPane === 'builder' ? renderLeftControls() : (
            <div style={{ backgroundColor: '#131313', border: '1px solid #252525', borderRadius: '8px', padding: '12px' }}>
              <div style={{ color: '#39FF14', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '8px' }}>BOOK TEXT — {bookTitle}</div>
              <div style={{ fontSize: '0.56rem', color: '#7ca37f', marginBottom: '8px' }}>
                {selectedUnitId ? `Unit: ${selectedUnitId}` : 'No unit selected'}
              </div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#0c0c0c', backgroundColor: '#f6d365', border: 'none', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => handleInsertQuote('Sample quote from selected text')}>+ QUOTE</button>
                <button type="button" style={{ fontFamily: 'inherit', fontSize: '0.58rem', fontWeight: 'bold', letterSpacing: '1px', color: '#0c0c0c', backgroundColor: '#f6d365', border: 'none', borderRadius: '5px', padding: '4px 8px', cursor: 'pointer' }} onClick={() => handleInsertPassage('Sample passage from selected text')}>+ PASSAGE</button>
              </div>
              {(insertedQuotes.length > 0 || insertedPassages.length > 0) && (
                <div style={{ backgroundColor: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '8px', maxHeight: '120px', overflowY: 'auto', marginBottom: '8px' }}>
                  {insertedQuotes.map((q, i) => (
                    <div key={`q-${i}`} style={{ fontSize: '0.52rem', color: '#cfcfcf', marginBottom: '4px' }}>Quote: {q}</div>
                  ))}
                  {insertedPassages.map((p, i) => (
                    <div key={`p-${i}`} style={{ fontSize: '0.52rem', color: '#cfcfcf', marginBottom: '4px' }}>Passage: {p}</div>
                  ))}
                </div>
              )}
              <div style={{ backgroundColor: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '8px', fontSize: '0.7rem', color: '#e8e4d8', fontFamily: 'Georgia, "Times New Roman", serif', lineHeight: 1.6, minHeight: '200px' }}>
                {units.length > 0 ? (
                  <p style={{ margin: 0 }}>Select a unit to read the full text. Use + QUOTE or + PASSAGE to insert text into the assessment.</p>
                ) : (
                  <p style={{ margin: 0, color: '#6f6f6f', fontStyle: 'italic' }}>No units available for this book.</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: LIVE PREVIEW */}
        <div className="no-scrollbar" style={{ minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', paddingRight: '2px' }}>
          {renderRightPreview()}
        </div>
      </div>
    </div>
  );
}