// TextbookView.jsx — Zero-scroll 2-column RETRO-OS TEXTBOOK reader for STUDIO.
// Left: collapsible Unit -> Chapter -> Section tree (+ client-side keyword search).
// Right: active section facts, vocab, reusable CRT figures, and hand-off actions.

import { useEffect, useMemo, useRef, useState } from 'react';
import MathFormula from '../MathFormula.jsx';

// Minimal inline markdown for section prose: **bold**, *italic*.
function renderProseInline(text) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) out.push(<strong key={k++} style={{ color: '#39FF14' }}>{tok.slice(2, -2)}</strong>);
    else out.push(<em key={k++}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderProseBlock(para, index) {
  const text = String(para);
  if (text.startsWith('## ')) return <div key={index} style={styles.proseH}>{renderProseInline(text.slice(3))}</div>;
  if (text.startsWith('> ')) return <div key={index} style={styles.proseCallout}>{renderProseInline(text.slice(2))}</div>;
  return <p key={index} style={styles.proseP}>{renderProseInline(text)}</p>;
}
import ScienceAssessmentStudio from './science/ScienceAssessmentStudio.jsx';
import HistoryAssessmentStudio from './history/HistoryAssessmentStudio.jsx';
import { askTextbook } from '../../../../../services/agents/textbookAgent/index.js';
import {
  listTextbookCourses,
  isHistorySubject,
  textbookCourseKey,
  findActiveTextbookCourse,
  findPeriodForSubject,
  flattenSections,
  findSectionRef,
  chapterPageRef,
  searchTextbook,
  buildTextbookLink,
  isFigureSaved,
  makeFigureLibraryItem,
  isFormulaSaved,
  makeFormulaLibraryItem,
  isQuestionSaved,
  makeQuestionLibraryItem,
  countChapters,
  countSections
} from './index.js';

export default function TextbookView({
  schedule = [],
  activePeriod = null,
  library = [],
  focus = null,
  budget = 500,
  schoolType = null,
  onBackToHub,
  onBackToLibrary,
  onSaveToLibrary,
  onUseIn,
  onToast
}) {
  const courses = useMemo(() => {
    const base = listTextbookCourses();
    if (focus?.course && !base.some((course) => textbookCourseKey(course) === textbookCourseKey(focus.course))) {
      return [...base, focus.course];
    }
    return base;
  }, [focus?.course]);
  const activeMatch = useMemo(() => findActiveTextbookCourse(schedule, activePeriod), [schedule, activePeriod]);
  const focusCourse = focus?.course
    ? courses.find((course) => textbookCourseKey(course) === textbookCourseKey(focus.course)) || focus.course
    : focus
      ? courses.find((course) => (
        course.subject === focus.subject
        && (!focus.courseId || course.courseId === focus.courseId)
      )) || null
      : null;
  const initialCourse = focusCourse
    || (activeMatch && courses.find((course) => textbookCourseKey(course) === textbookCourseKey(activeMatch.entry)))
    || courses[0]
    || null;
  const initialRef = initialCourse
    ? (focus ? findSectionRef(initialCourse, focus.sectionId) : null)
      || flattenSections(initialCourse)[0]
      || null
    : null;

  const [courseKey] = useState(() => (initialCourse ? textbookCourseKey(initialCourse) : ''));
  const [selection, setSelection] = useState(() => ({
    unitId: initialRef?.unit.id || '',
    chapterId: initialRef?.chapter.id || '',
    sectionId: initialRef?.section.id || ''
  }));
  const [expandedUnits, setExpandedUnits] = useState(() => new Set(initialRef ? [initialRef.unit.id] : []));
  const [expandedChapters, setExpandedChapters] = useState(() => new Set(initialRef ? [initialRef.chapter.id] : []));
  const [query, setQuery] = useState('');
  const [agentMatch, setAgentMatch] = useState(null); // last assistant match: { sectionId, matchedSectionIds }
  const [shownSolutions, setShownSolutions] = useState(() => new Set());
  const [copiedCard, setCopiedCard] = useState('');
  const [showScienceAssessment, setShowScienceAssessment] = useState(false);
  const [showHistoryAssessment, setShowHistoryAssessment] = useState(false);
  const viewerRef = useRef(null);

  const entry = courses.find((course) => textbookCourseKey(course) === courseKey) || initialCourse;

  const rows = useMemo(() => (entry ? flattenSections(entry) : []), [entry]);
  const current = useMemo(() => (
    entry ? (findSectionRef(entry, selection.sectionId) || rows[0] || null) : null
  ), [entry, rows, selection.sectionId]);
  const currentSectionId = current?.section.id || '';

  useEffect(() => {
    if (viewerRef.current) viewerRef.current.scrollTop = 0;
  }, [currentSectionId]);

  const linkedPeriod = useMemo(() => (
    entry ? findPeriodForSubject(schedule, entry.subject, activePeriod) : null
  ), [schedule, entry, activePeriod]);

  const searchActive = query.trim().length > 0;
  const localFiltering = searchActive;
  const searchResults = useMemo(() => (
    entry && searchActive ? searchTextbook(entry, query) : null
  ), [entry, query, searchActive]);
  const matchIds = useMemo(
    () => new Set((searchResults || []).map((row) => row.section.id)),
    [searchResults]
  );
  const agentMatchIds = useMemo(
    () => new Set(agentMatch?.matchedSectionIds || []),
    [agentMatch]
  );
  const highlightActive = Boolean(agentMatch && agentMatch.sectionId === currentSectionId);
  const visibleUnits = useMemo(() => {
    if (!entry) return [];
    if (!localFiltering) return entry.textbook.units;
    return entry.textbook.units
      .map((unit) => ({
        ...unit,
        chapters: unit.chapters
          .map((chapter) => ({
            ...chapter,
            sections: chapter.sections.filter((section) => matchIds.has(section.id))
          }))
          .filter((chapter) => chapter.sections.length > 0)
      }))
      .filter((unit) => unit.chapters.length > 0);
  }, [entry, localFiltering, matchIds]);

  const savedCount = useMemo(() => {
    if (!entry) return 0;
    const ids = new Set();
    (library || []).forEach((item) => {
      const ref = item?.textbookRef;
      if (item?.toolKey === 'textbook' && ref?.subject === entry.subject && ref?.courseId === entry.courseId) {
        if (ref.figureId) ids.add(`figure:${ref.figureId}`);
        if (ref.formulaId) ids.add(`formula:${ref.formulaId}`);
        if (ref.type === 'question' && ref.questionId) ids.add(`question:${ref.questionId}`);
      }
    });
    return ids.size;
  }, [library, entry]);

  if (!entry || !current) {
    return (
      <div style={styles.root}>
        <div style={styles.topBar}>
          <button type="button" style={styles.backButton} onClick={onBackToLibrary || onBackToHub}>&larr; {onBackToLibrary ? 'BACK TO LIBRARY' : 'BACK TO STUDIO'}</button>
          <span style={styles.brandTitle}>TEXTBOOK</span>
        </div>
        <div style={styles.emptyState}>NO TEXTBOOK REGISTERED YET.</div>
      </div>
    );
  }

  const pageRef = chapterPageRef(current.chapter, current.section);
  const sectionFormulas = current.section.formulas || [];
  const sectionFigures = (current.section.figureIds || [])
    .map((figureId) => entry.figures?.[figureId])
    .filter(Boolean);
  const chapterSections = current.chapter.sections || [];
  const isChapterEnd = chapterSections.length > 0
    && chapterSections[chapterSections.length - 1].id === current.section.id;
  const reviewQuestions = current.chapter.reviewQuestions || null;
  const reviewBlocks = reviewQuestions ? [
    { label: 'VOCAB CHECK', items: reviewQuestions.vocabCheck, numbered: true },
    { label: 'TIMELINE ORDER', items: reviewQuestions.timelineOrder, numbered: true },
    { label: 'VISUAL ANALYSIS', items: reviewQuestions.visualAnalysis, numbered: false },
    { label: 'SOURCE ANALYSIS', items: reviewQuestions.sourceAnalysis, numbered: false },
    { label: 'CHECK UNDERSTANDING', items: reviewQuestions.checkUnderstanding, numbered: true },
    { label: 'DISCUSSION', items: reviewQuestions.discussion, numbered: false }
  ].filter((block) => Array.isArray(block.items) && block.items.length > 0) : [];
  const primarySources = current.section.primarySources || [];
  const selectSection = (unit, chapter, section) => {
    setSelection({ unitId: unit.id, chapterId: chapter.id, sectionId: section.id });
    setExpandedUnits((existing) => new Set(existing).add(unit.id));
    setExpandedChapters((existing) => new Set(existing).add(chapter.id));
  };

  const toggleUnit = (unitId) => {
    setExpandedUnits((existing) => {
      const next = new Set(existing);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      return next;
    });
  };

  const toggleChapter = (chapterId) => {
    setExpandedChapters((existing) => {
      const next = new Set(existing);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedUnits(new Set(entry.textbook.units.map((unit) => unit.id)));
    setExpandedChapters(new Set(entry.textbook.units.flatMap((unit) => unit.chapters.map((chapter) => chapter.id))));
  };

  const collapseAll = () => {
    setExpandedUnits(new Set());
    setExpandedChapters(new Set());
  };

  const handleQueryChange = (event) => {
    setQuery(event.target.value);
  };

  const clearSearch = () => {
    setQuery('');
  };

  const jumpToMatch = (sectionId) => {
    if (!entry) return;
    const ref = findSectionRef(entry, sectionId);
    if (!ref) return;
    selectSection(ref.unit, ref.chapter, ref.section);
  };

  const handleSearchKey = (event) => {
    if (event.key === 'Escape') clearSearch();
  };

  const handleSaveQuestion = (question, ref) => {
    if (!ref || isQuestionSaved(library, entry, question.id)) return;
    const item = makeQuestionLibraryItem(entry, ref.unit, ref.chapter, ref.section, question);
    onSaveToLibrary?.(item);
  };

  const handleQuestionToQuiz = (question, ref, saved) => {
    if (!entry || !ref) return;
    if (!saved) {
      const item = makeQuestionLibraryItem(entry, ref.unit, ref.chapter, ref.section, question);
      onSaveToLibrary?.(item);
    }
    const link = buildTextbookLink(entry, ref.unit, ref.chapter, ref.section, 'quiz', linkedPeriod);
    if (onUseIn) onUseIn('quiz', { ...link, question });
    else onToast?.(`QUIZ LINK READY — ${link.pageRef}`);
  };

  const handleSaveFigure = (figure, refArg = null) => {
    if (isFigureSaved(library, entry, figure.id)) return;
    const target = refArg || current;
    const item = makeFigureLibraryItem(entry, target.unit, target.chapter, target.section, figure);
    onSaveToLibrary?.(item);
  };

  const handleSaveFormula = (formula, refArg = null) => {
    if (isFormulaSaved(library, entry, formula.id)) return;
    const target = refArg || current;
    const item = makeFormulaLibraryItem(entry, target.unit, target.chapter, target.section, formula);
    onSaveToLibrary?.(item);
  };

  const handleUseIn = (toolKey, sectionId = null) => {
    const target = sectionId ? findSectionRef(entry, sectionId) : current;
    if (!target) return;
    const link = buildTextbookLink(entry, target.unit, target.chapter, target.section, toolKey, linkedPeriod);
    if (onUseIn) onUseIn(toolKey, link);
    else onToast?.(`TEXTBOOK LINK READY — ${chapterPageRef(target.chapter, target.section)}`);
  };

  const toggleSolution = (id) => {
    setShownSolutions((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const copyCardText = (id, text) => {
    try {
      Promise.resolve(navigator.clipboard?.writeText(text)).catch(() => {});
    } catch {
      // clipboard blocked — ignore
    }
    setCopiedCard(id);
    setTimeout(() => setCopiedCard((value) => (value === id ? '' : value)), 1600);
  };

  const workedExampleQuestion = (example, sectionId) => ({
    id: example.id,
    type: 'short_answer',
    prompt: `Worked example: ${example.title} — ${example.prompt}`,
    choices: [],
    answer: example.answer,
    solution: (example.steps || []).join(' '),
    sectionId
  });

  const workedExampleCopy = (example) => [
    `WORKED EXAMPLE · ${example.title}`,
    example.prompt,
    ...(example.steps || []).map((step, index) => `${index + 1}. ${step}`),
    `ANSWER: ${example.answer}`
  ].join('\n');

  const practiceProblemCopy = (problem) => [
    `PRACTICE PROBLEM · ${String(problem.difficulty || '').toUpperCase()} · ${String(problem.type || '').toUpperCase()}`,
    problem.prompt,
    ...(problem.choices || []),
    `ANSWER: ${problem.answer}`,
    problem.solution ? `SOLUTION: ${problem.solution}` : ''
  ].filter(Boolean).join('\n');

  if (showScienceAssessment && entry) {
    return (
      <ScienceAssessmentStudio
        subject={entry.subject}
        courseId={entry.courseId}
        course={entry}
        selectedSectionId={current?.section?.id || selection.sectionId}
        schedule={schedule}
        activePeriod={activePeriod}
        budget={budget}
        schoolType={schoolType}
        onSaveToLibrary={onSaveToLibrary}
        onToast={onToast}
        onClose={() => setShowScienceAssessment(false)}
      />
    );
  }

  if (showHistoryAssessment && entry) {
    return (
      <HistoryAssessmentStudio
        subject={entry.subject}
        courseId={entry.courseId}
        course={entry}
        selectedSectionId={current?.section?.id || selection.sectionId}
        schedule={schedule}
        activePeriod={activePeriod}
        budget={budget}
        schoolType={schoolType}
        onSaveToLibrary={onSaveToLibrary}
        onToast={onToast}
        onClose={() => setShowHistoryAssessment(false)}
      />
    );
  }

  return (
    <div style={styles.root}>
      <header style={styles.topBar}>
        {onBackToLibrary ? (
          <button type="button" style={styles.backButton} onClick={onBackToLibrary}>&larr; BACK TO LIBRARY</button>
        ) : (
          <button type="button" style={styles.backButton} onClick={onBackToHub}>&larr; BACK TO STUDIO</button>
        )}
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>TEXTBOOK</span>
          <span style={styles.brandSub}>{entry.textbook.edition}</span>
        </div>
        <label style={{ ...styles.topField, ...styles.searchField }}>
          <span style={styles.topLabel}>SECTION SEARCH</span>
          <span style={styles.searchWrap}>
            <input
              style={styles.searchInput}
              value={query}
              onChange={handleQueryChange}
              onKeyDown={handleSearchKey}
              placeholder="FILTER SECTIONS BY TITLE, TERM, OR FORMULA... (ESC TO CLEAR)"
              aria-label="Filter sections"
            />
            {query ? (
              <button type="button" style={styles.searchClear} onClick={clearSearch} aria-label="Clear search">&times;</button>
            ) : null}
          </span>
        </label>
        <div style={styles.topChips}>
          <span style={localFiltering ? styles.matchChip : styles.infoChip}>
            {localFiltering
              ? `${(searchResults || []).length} MATCH${(searchResults || []).length === 1 ? '' : 'ES'}`
              : `${entry.textbook.units.length}U · ${countChapters(entry)}CH · ${countSections(entry)}SEC`}
          </span>
          {savedCount > 0 ? <span style={styles.savedChip}>{`${savedCount} SAVED`}</span> : null}
        </div>
      </header>

      <div style={styles.columns}>
        <aside style={styles.leftColumn} aria-label="Textbook unit and chapter outline">
          <div style={styles.tree}>
          <div style={styles.treeHead}>
            <div style={styles.treeHeadText}>
              <div style={styles.treeTitle}>{`${entry.shortLabel || 'COURSE'} SEQUENCE`}</div>
              <div style={styles.treeSub}>{entry.textbook.tagline}</div>
            </div>
            <div style={styles.treeTools}>
              <button type="button" style={styles.treeTool} onClick={expandAll} title="Expand every unit and chapter">ALL +</button>
              <button type="button" style={styles.treeTool} onClick={collapseAll} title="Collapse every unit and chapter">ALL &minus;</button>
            </div>
          </div>
          <div className="no-scrollbar" style={styles.treeScroll}>
            {visibleUnits.length === 0 ? (
              <div style={styles.treeEmpty}>
                {`NO SECTIONS MATCH "${query.trim().toUpperCase()}". TRY A FORMULA, VOCAB TERM, OR CHAPTER NAME.`}
              </div>
            ) : null}
            {visibleUnits.map((unit) => {
              const unitOpen = localFiltering || expandedUnits.has(unit.id);
              const unitActive = current.unit.id === unit.id;
              return (
                <div key={unit.id} style={styles.unitBlock}>
                  <button
                    type="button"
                    style={{ ...styles.unitRow, ...(unitActive ? styles.unitRowActive : {}) }}
                    onClick={() => toggleUnit(unit.id)}
                    aria-expanded={unitOpen}
                  >
                    <span style={styles.caret}>{unitOpen ? '▾' : '▸'}</span>
                    <span style={styles.unitTag}>{`UNIT ${unit.unitNumber}`}</span>
                    <span style={styles.unitName}>{unit.title}</span>
                  </button>
                  {unitOpen ? unit.chapters.map((chapter) => {
                    const chapterOpen = localFiltering || expandedChapters.has(chapter.id);
                    const chapterActive = current.chapter.id === chapter.id;
                    return (
                      <div key={chapter.id} style={styles.chapterBlock}>
                        <button
                          type="button"
                          style={{ ...styles.chapterRow, ...(chapterActive ? styles.chapterRowActive : {}) }}
                          onClick={() => toggleChapter(chapter.id)}
                          aria-expanded={chapterOpen}
                        >
                          <span style={styles.caretSmall}>{chapterOpen ? '▾' : '▸'}</span>
                          <span style={styles.chapterTag}>{`CH. ${chapter.chapterNumber}`}</span>
                          <span style={styles.chapterName}>{chapter.title}</span>
                          {localFiltering ? <span style={styles.chapterCount}>{chapter.sections.length}</span> : null}
                        </button>
                        {chapterOpen ? chapter.sections.map((section) => {
                          const active = current.section.id === section.id;
                          return (
                            <button
                              key={section.id}
                              type="button"
                              style={{
                                ...styles.sectionRow,
                                ...(active ? styles.sectionRowActive : {}),
                                ...(localFiltering && !active ? styles.sectionRowMatch : {}),
                                ...(agentMatchIds.has(section.id) && !active ? styles.sectionRowAgent : {})
                              }}
                              onClick={() => selectSection(unit, chapter, section)}
                            >
                              <span style={styles.sectionNum}>{section.sectionNumber}</span>
                              <span style={styles.sectionName}>{section.title}</span>
                            </button>
                          );
                        }) : null}
                      </div>
                    );
                  }) : null}
                </div>
              );
            })}
          </div>
          </div>

          <AskBookPanel
            entry={entry}
            current={current}
            currentSectionId={currentSectionId}
            library={library}
            onMatchChange={setAgentMatch}
            onJumpSection={jumpToMatch}
            onSaveQuestion={handleSaveQuestion}
            onQuestionToQuiz={handleQuestionToQuiz}
            onSaveFormula={handleSaveFormula}
            onSaveFigure={handleSaveFigure}
            onUseIn={handleUseIn}
            onToast={onToast}
          />
        </aside>

        <section style={styles.viewer} aria-label="Active textbook section">
          <div ref={viewerRef} className="no-scrollbar" style={styles.viewerScroll}>
            <div style={styles.sectionHead}>
              <div style={styles.badgeRow}>
                <span style={styles.unitBadge}>{`UNIT ${current.unit.unitNumber} · ${current.unit.title.toUpperCase()}`}</span>
                <span style={styles.chapterBadge}>{`CH. ${current.chapter.chapterNumber} · ${current.chapter.title.toUpperCase()}`}</span>
              </div>
              <h2 style={styles.sectionTitle}>{current.section.title}</h2>
              <div style={styles.sectionMetaRow}>
                <span style={styles.pageRef}>{pageRef}</span>
                <span style={styles.metaDot}>·</span>
                <span style={styles.metaText}>{`${(current.section.keyFacts || []).length} KEY FACTS`}</span>
                {sectionFormulas.length > 0 ? (
                  <>
                    <span style={styles.metaDot}>·</span>
                    <span style={styles.metaText}>{`${sectionFormulas.length} FORMULA${sectionFormulas.length === 1 ? '' : 'S'}`}</span>
                  </>
                ) : null}
                <span style={styles.metaDot}>·</span>
                <span style={styles.metaText}>{`${(current.section.vocab || []).length} TERMS`}</span>
                <span style={styles.metaDot}>·</span>
                <span style={styles.metaText}>{`${sectionFigures.length} FIGURE${sectionFigures.length === 1 ? '' : 'S'}`}</span>
              </div>
              {current.unit.summary ? <div style={styles.unitSummary}>{current.unit.summary}</div> : null}
              {current.chapter.essentialQuestion ? (
                <div style={styles.eqPanel}>
                  <span style={styles.eqLabel}>ESSENTIAL QUESTION · CH. {current.chapter.chapterNumber}</span>
                  <div style={styles.eqText}>{current.chapter.essentialQuestion}</div>
                </div>
              ) : null}
            </div>

            <div style={{ ...styles.factPanel, ...(highlightActive ? styles.matchPanel : {}) }}>
              <div style={styles.factHead}>
                <span style={styles.factHeadTitle}>KEY FACTS</span>
                <span style={styles.headRight}>
                  {highlightActive ? <span style={styles.aiHitChip}>AGENT MATCH</span> : null}
                  <span style={styles.factHeadHint}>PLAIN-ENGLISH CONCEPTS — 10 SECOND SCAN</span>
                </span>
              </div>
              <ol style={styles.factList}>
                {(current.section.keyFacts || []).map((fact, index) => (
                  <li key={index} style={styles.factItem}>
                    <span style={styles.factIndex}>{String(index + 1).padStart(2, '0')}</span>
                    <span style={styles.factText}>{fact}</span>
                  </li>
                ))}
              </ol>
            </div>

            {Array.isArray(current.section.paragraphs) && current.section.paragraphs.length > 0 ? (
              <div style={styles.proseCard}>
                <div style={styles.proseHead}>SECTION READING</div>
                {current.section.paragraphs.map((para, index) => renderProseBlock(para, index))}
              </div>
            ) : null}

            {sectionFormulas.length > 0 ? (
              <div style={{ ...styles.formulaPanel, ...(highlightActive ? styles.matchPanel : {}) }}>
                <div style={styles.formulaHeadRow}>
                  <span style={styles.formulaHead}>FORMULAS &amp; EQUATIONS</span>
                  <span style={styles.headRight}>
                    {highlightActive ? <span style={styles.aiHitChip}>AGENT MATCH</span> : null}
                    <span style={styles.formulaHint}>SAVE TO LIBRARY → REUSE IN QUIZZES · TESTS · HANDOUTS · SLIDES</span>
                  </span>
                </div>
                <div style={styles.formulaGrid}>
                  {sectionFormulas.map((formula) => {
                    const saved = isFormulaSaved(library, entry, formula.id);
                    return (
                      <div key={formula.id} style={styles.formulaCard}>
                        <div style={styles.formulaCardHead}>
                          <span style={styles.formulaName}>{formula.name.toUpperCase()}</span>
                          <button
                            type="button"
                            style={{ ...styles.saveButton, ...(saved ? styles.saveButtonSaved : {}) }}
                            disabled={saved}
                            onClick={() => handleSaveFormula(formula)}
                            title="Save a reusable formula reference to Studio's SAVED LIBRARY"
                          >
                            {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                          </button>
                        </div>
                        <div style={styles.formulaEquation}>
                          <MathFormula latex={formula.latex || formula.equation} displayMode />
                        </div>
                        <div style={styles.formulaVariables}>{formula.variables}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div style={styles.vocabPanel}>
              <div style={styles.vocabHead}>KEY TERMS / VOCAB</div>
              <div style={styles.vocabGrid}>
                {(current.section.vocab || []).map((item) => (
                  <div key={item.term} style={styles.vocabItem}>
                    <div style={styles.vocabTerm}>{item.term.toUpperCase()}</div>
                    <div style={styles.vocabDef}>{item.definition}</div>
                  </div>
                ))}
              </div>
            </div>

            {primarySources.length > 0 ? (
              <div style={{ ...styles.sourcesPanel, ...(highlightActive ? styles.matchPanel : {}) }}>
                <div style={styles.sourcesHeadRow}>
                  <span style={styles.sourcesHead}>PRIMARY SOURCES · COMPARING VIEWPOINTS</span>
                  <span style={styles.sourcesHint}>
                    {primarySources.some((source) => source?.question)
                      ? 'READ THE EXCERPT · ANSWER THE QUESTION'
                      : 'COMPARING VIEWPOINTS · INLINE SOURCE HOOKS'}
                  </span>
                </div>
                {primarySources.map((source, index) => {
                  const metaText = source.type
                    ? source.type
                    : [source.author || 'Unknown', source.date].filter(Boolean).join(' · ');
                  const bodyText = source.hook || source.excerpt || '';
                  return (
                    <div key={`${source.title}-${index}`} style={styles.sourceCard}>
                      <div style={styles.sourceTitle}>{`SOURCE ${index + 1} · ${String(source.title || '').toUpperCase()}`}</div>
                      {metaText ? <div style={styles.sourceMeta}>{metaText}</div> : null}
                      {bodyText ? <div style={styles.sourceExcerpt}>{bodyText}</div> : null}
                      {source.hipp ? (
                        <div style={styles.sourceHipp}>
                          <div style={styles.sourceHippHead}>HIPP SOURCING</div>
                          <div style={styles.sourceHippLine}><b>H</b> · {source.hipp.historicalSituation}</div>
                          <div style={styles.sourceHippLine}><b>I</b> · {source.hipp.intendedAudience}</div>
                          <div style={styles.sourceHippLine}><b>P</b> · {source.hipp.purpose}</div>
                          <div style={styles.sourceHippLine}><b>P</b> · {source.hipp.pointOfView}</div>
                        </div>
                      ) : null}
                      {source.question ? <div style={styles.sourceQuestion}>{`? ${source.question}`}</div> : null}
                    </div>
                  );
                })}
              </div>
            ) : null}

            <div style={{ ...styles.figuresBlock, ...(highlightActive ? styles.matchPanelBlock : {}) }}>
              <div style={styles.figuresHeadRow}>
                <span style={styles.figuresHead}>VISUAL FIGURES</span>
                <span style={styles.headRight}>
                  {highlightActive ? <span style={styles.aiHitChip}>AGENT MATCH</span> : null}
                  <span style={styles.figuresHint}>SAVE TO LIBRARY → REUSE IN SLIDES · HANDOUTS · HW · QUIZZES</span>
                </span>
              </div>
              {sectionFigures.length === 0 ? (
                <div style={styles.noFigures}>NO FIGURE ASSIGNED TO THIS SECTION — THE KEY FACTS STAND ALONE.</div>
              ) : sectionFigures.map((figure, index) => {
                const saved = isFigureSaved(library, entry, figure.id);
                const svg = entry.renderFigure(figure.id);
                return (
                  <div key={figure.id} style={styles.figureCard}>
                    <div style={styles.figureHead}>
                      <span style={styles.figureTitle}>{`FIG. ${index + 1} · ${figure.title.toUpperCase()}`}</span>
                      <button
                        type="button"
                        style={{ ...styles.saveButton, ...(saved ? styles.saveButtonSaved : {}) }}
                        disabled={saved}
                        onClick={() => handleSaveFigure(figure)}
                        title="Save a reusable reference copy to Studio's SAVED LIBRARY"
                      >
                        {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                      </button>
                    </div>
                    <div style={styles.figureCanvas} dangerouslySetInnerHTML={{ __html: svg }} />
                    <div style={styles.figureCaption}>{figure.caption}</div>
                  </div>
                );
              })}
            </div>

            {(!isHistorySubject(entry?.subject) || (current.section.workedExamples || []).length > 0) ? (
            <div style={styles.examplesBlock}>
              <div style={styles.examplesHeadRow}>
                <span style={styles.examplesHead}>WORKED EXAMPLES</span>
                <span style={styles.examplesHint}>STEP-BY-STEP MODELS — SHOW, COPY, SAVE, OR SEND TO QUIZ / TEST</span>
              </div>
              {((current.section.workedExamples || []).length === 0) ? (
                <div style={styles.noExamples}>NO WORKED EXAMPLE ASSIGNED TO THIS SECTION.</div>
              ) : (current.section.workedExamples || []).map((example, index) => {
                const shown = shownSolutions.has(example.id);
                const saved = isQuestionSaved(library, entry, example.id);
                const question = workedExampleQuestion(example, current.section.id);
                return (
                  <div key={example.id} style={styles.exampleCard}>
                    <div style={styles.exampleHead}>
                      <span style={styles.exampleTitle}>{`EX. ${index + 1} · ${String(example.title || '').toUpperCase()}`}</span>
                      <span style={styles.exampleTag}>WORKED EXAMPLE</span>
                    </div>
                    <div style={styles.examplePrompt}>{example.prompt}</div>
                    {shown ? (
                      <div style={styles.exampleSolution}>
                        {(example.steps || []).map((step, stepIndex) => (
                          <div key={stepIndex} style={styles.exampleStep}>{`${stepIndex + 1}. ${step}`}</div>
                        ))}
                        <div style={styles.exampleAnswer}>{`ANSWER: ${example.answer}`}</div>
                      </div>
                    ) : null}
                    <div style={styles.exampleActions}>
                      <button type="button" style={styles.exampleButton} onClick={() => toggleSolution(example.id)}>
                        {shown ? 'HIDE SOLUTION' : 'SHOW SOLUTION'}
                      </button>
                      <button type="button" style={styles.exampleButton} onClick={() => copyCardText(example.id, workedExampleCopy(example))}>
                        {copiedCard === example.id ? 'COPIED ✓' : 'COPY'}
                      </button>
                      <button
                        type="button"
                        style={{ ...styles.exampleButton, ...(saved ? styles.exampleButtonSaved : {}) }}
                        disabled={saved}
                        onClick={() => handleSaveQuestion(question, current)}
                        title="Save this worked example as a question item in Studio's SAVED LIBRARY"
                      >
                        {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                      </button>
                      <button
                        type="button"
                        style={styles.exampleButtonQuiz}
                        onClick={() => handleQuestionToQuiz(question, current, saved)}
                        title="Open Studio's QUIZ / TEST builder with this worked example linked"
                      >
                        &rarr; USE IN QUIZ / TEST
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            ) : null}

            {(!isHistorySubject(entry?.subject) || (current.section.practiceProblems || []).length > 0) ? (
            <div style={styles.examplesBlock}>
              <div style={styles.examplesHeadRow}>
                <span style={styles.examplesHead}>PRACTICE PROBLEMS</span>
                <span style={styles.examplesHint}>TRACK-LEVEL PRACTICE — SHOW, COPY, SAVE, OR SEND TO QUIZ / TEST</span>
              </div>
              {((current.section.practiceProblems || []).length === 0) ? (
                <div style={styles.noExamples}>NO PRACTICE PROBLEMS ASSIGNED TO THIS SECTION.</div>
              ) : (current.section.practiceProblems || []).map((problem, index) => {
                const shown = shownSolutions.has(problem.id);
                const saved = isQuestionSaved(library, entry, problem.id);
                const question = { ...problem, sectionId: current.section.id };
                const typeLabel = String(problem.type || '').replace(/_/g, ' ').toUpperCase();
                return (
                  <div key={problem.id} style={styles.exampleCard}>
                    <div style={styles.exampleHead}>
                      <span style={styles.exampleTitle}>{`PP ${index + 1} · ${typeLabel}`}</span>
                      <span style={styles.exampleTag}>{String(problem.difficulty || '').toUpperCase()}</span>
                    </div>
                    <div style={styles.examplePrompt}>{problem.prompt}</div>
                    {Array.isArray(problem.choices) && problem.choices.length > 0 ? (
                      <div style={styles.exampleChoices}>
                        {problem.choices.map((choice) => (
                          <div key={choice} style={styles.exampleChoice}>{choice}</div>
                        ))}
                      </div>
                    ) : null}
                    {shown ? (
                      <div style={styles.exampleSolution}>
                        <div style={styles.exampleAnswer}>{`ANSWER: ${problem.answer}`}</div>
                        {problem.solution ? <div style={styles.exampleStep}>{problem.solution}</div> : null}
                      </div>
                    ) : null}
                    <div style={styles.exampleActions}>
                      <button type="button" style={styles.exampleButton} onClick={() => toggleSolution(problem.id)}>
                        {shown ? 'HIDE SOLUTION' : 'SHOW SOLUTION'}
                      </button>
                      <button type="button" style={styles.exampleButton} onClick={() => copyCardText(problem.id, practiceProblemCopy(problem))}>
                        {copiedCard === problem.id ? 'COPIED ✓' : 'COPY'}
                      </button>
                      <button
                        type="button"
                        style={{ ...styles.exampleButton, ...(saved ? styles.exampleButtonSaved : {}) }}
                        disabled={saved}
                        onClick={() => handleSaveQuestion(question, current)}
                        title="Save this practice problem as a question item in Studio's SAVED LIBRARY"
                      >
                        {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                      </button>
                      <button
                        type="button"
                        style={styles.exampleButtonQuiz}
                        onClick={() => handleQuestionToQuiz(question, current, saved)}
                        title="Open Studio's QUIZ / TEST builder with this practice problem linked"
                      >
                        &rarr; USE IN QUIZ / TEST
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            ) : null}

            {isChapterEnd && reviewQuestions ? (
              <div style={styles.reviewPanel}>
                <div style={styles.reviewHeadRow}>
                  <span style={styles.reviewHead}>CHAPTER {current.chapter.chapterNumber} REVIEW</span>
                  <span style={styles.reviewHint}>{String(current.chapter.title || '').toUpperCase()}</span>
                </div>
                {reviewBlocks.map((block) => (
                  <div key={block.label} style={styles.reviewBlock}>
                    <div style={styles.reviewBlockTitle}>{block.label}</div>
                    {block.items.map((item, index) => (
                      <div key={index} style={styles.reviewItem}>{block.numbered ? `${index + 1}. ${item}` : `• ${item}`}</div>
                    ))}
                  </div>
                ))}
                {reviewQuestions.writingPrompt ? (
                  <div style={styles.reviewBlock}>
                    <div style={styles.reviewBlockTitle}>WRITING PROMPT</div>
                    <div style={styles.reviewWriting}>{reviewQuestions.writingPrompt}</div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div style={styles.actionBar}>
            <button
              type="button"
              style={{ ...styles.actionButton, ...styles.actionButtonPrimary }}
              onClick={() => handleUseIn('handout')}
              title="Prefill HANDOUT / DOC with this chapter, section, title and page range"
            >
              &rarr; USE IN HANDOUT / DOC
            </button>
            <button
              type="button"
              style={{ ...styles.actionButton, ...styles.actionButtonSlides }}
              onClick={() => handleUseIn('slides')}
              title="Prefill SLIDES DECK with this chapter, section, title and page range"
            >
              &rarr; USE IN SLIDES DECK
            </button>
            <button
              type="button"
              style={{ ...styles.actionButton, ...styles.actionButtonQuiz }}
              onClick={() => handleUseIn('quiz')}
              title="Prefill QUIZ / TEST with this chapter, section, title and page range"
            >
              &rarr; USE IN QUIZ / TEST
            </button>
            {['physics', 'chemistry', 'biology'].includes(entry?.subject) && (
              <button
                type="button"
                style={{ ...styles.actionButton, backgroundColor: '#f6d365', color: '#0c0c0c', borderColor: '#f6d365' }}
                onClick={() => setShowScienceAssessment(true)}
                title="Build a Science assignment from this textbook"
              >
                ⚡ BUILD SCIENCE ASSIGNMENT
              </button>
            )}
            {isHistorySubject(entry?.subject) && (
              <button
                type="button"
                style={{ ...styles.actionButton, backgroundColor: '#f6d365', color: '#0c0c0c', borderColor: '#f6d365' }}
                onClick={() => setShowHistoryAssessment(true)}
                title="Build a History / Social Studies assignment from this textbook"
              >
                ⚡ BUILD HISTORY ASSIGNMENT
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

const ASK_MODES = ['chat', 'plan', 'act'];
const CHAT_STORAGE_PREFIX = 'retro-academy:textbook-chat:';
const STARTER_CHIPS = [
  { label: 'Explain simply', mode: 'chat' },
  { label: 'Make 2 quiz questions', mode: 'act' },
  { label: 'Plan a 45m lesson', mode: 'plan' },
  { label: 'Key formula recap', mode: 'act' }
];
let chatIdSeq = 0;

function nowMs() {
  return Date.now();
}

function newChatId(prefix) {
  chatIdSeq += 1;
  return `${prefix}-${Date.now().toString(36)}-${chatIdSeq}`;
}

function titleFromPrompt(text) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!clean) return 'NEW CHAT';
  return clean.length > 26 ? `${clean.slice(0, 26)}…` : clean;
}

function makeEmptyThread() {
  return { id: newChatId('thread'), title: 'NEW CHAT', mode: 'chat', createdAt: Date.now(), messages: [] };
}

function createInitialChatState() {
  const thread = makeEmptyThread();
  return { threads: [thread], activeId: thread.id };
}

function loadChatState(courseKey) {
  try {
    const raw = window.localStorage?.getItem(`${CHAT_STORAGE_PREFIX}${courseKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.threads) || !parsed.threads.length) return null;
    const threads = parsed.threads
      .filter((thread) => thread && typeof thread === 'object' && Array.isArray(thread.messages))
      .map((thread) => ({
        id: String(thread.id || newChatId('thread')),
        title: String(thread.title || 'NEW CHAT'),
        mode: ASK_MODES.includes(thread.mode) ? thread.mode : 'chat',
        createdAt: Number(thread.createdAt) || Date.now(),
        messages: thread.messages
          .filter((message) => message && (message.role === 'user' || message.role === 'assistant'))
          .map((message) => ({
            ...message,
            id: String(message.id || newChatId('m')),
            text: String(message.text || ''),
            questions: Array.isArray(message.questions) ? message.questions : [],
            formulas: Array.isArray(message.formulas) ? message.formulas : [],
            figureIds: Array.isArray(message.figureIds) ? message.figureIds : [],
            matchedSectionIds: Array.isArray(message.matchedSectionIds) ? message.matchedSectionIds : []
          }))
      }));
    if (!threads.length) return null;
    const activeId = threads.some((thread) => thread.id === parsed.activeId) ? parsed.activeId : threads[0].id;
    return { threads, activeId };
  } catch {
    return null;
  }
}

function AskBookPanel({
  entry,
  current,
  currentSectionId,
  library,
  onMatchChange,
  onJumpSection,
  onSaveQuestion,
  onQuestionToQuiz,
  onSaveFormula,
  onSaveFigure,
  onUseIn,
  onToast
}) {
  const courseKey = textbookCourseKey(entry);
  const [initialChat] = useState(() => loadChatState(courseKey) || createInitialChatState());
  const [threads, setThreads] = useState(initialChat.threads);
  const [activeId, setActiveId] = useState(initialChat.activeId);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle | thinking
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [contextOn, setContextOn] = useState(true);
  const [copiedId, setCopiedId] = useState(null);
  const [showLatest, setShowLatest] = useState(false);

  const requestRef = useRef(0);
  const abortRef = useRef(null);
  const scrollRef = useRef(null);
  const textareaRef = useRef(null);
  const lastSentRef = useRef('');
  const atBottomRef = useRef(true);
  const copyTimerRef = useRef(null);
  const courseRef = useRef(courseKey);
  const skipPersistRef = useRef(false);

  const activeThread = threads.find((thread) => thread.id === activeId) || threads[0] || null;
  const mode = activeThread && ASK_MODES.includes(activeThread.mode) ? activeThread.mode : 'chat';
  const messages = activeThread?.messages || [];

  function stopThinking() {
    requestRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
  }

  function scrollToBottom() {
    const element = scrollRef.current;
    if (!element) return;
    element.scrollTop = element.scrollHeight;
    atBottomRef.current = true;
    setShowLatest(false);
  }

  const handleScroll = () => {
    const element = scrollRef.current;
    if (!element) return;
    const nearBottom = element.scrollHeight - element.scrollTop - element.clientHeight < 40;
    atBottomRef.current = nearBottom;
    setShowLatest(!nearBottom);
  };

  useEffect(() => {
    if (courseRef.current === courseKey) return;
    courseRef.current = courseKey;
    requestRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
    setInput('');
    setEditingId(null);
    setEditText('');
    const loaded = loadChatState(courseKey) || createInitialChatState();
    skipPersistRef.current = true;
    setThreads(loaded.threads);
    setActiveId(loaded.activeId);
    atBottomRef.current = true;
    setShowLatest(false);
    onMatchChange?.(null);
  }, [courseKey, onMatchChange]);

  useEffect(() => {
    if (!courseKey) return;
    if (skipPersistRef.current) {
      skipPersistRef.current = false;
      return;
    }
    try {
      window.localStorage?.setItem(`${CHAT_STORAGE_PREFIX}${courseKey}`, JSON.stringify({ threads, activeId }));
    } catch {
      // storage blocked — session-only threads
    }
  }, [courseKey, threads, activeId]);

  useEffect(() => {
    if (atBottomRef.current) scrollToBottom();
  }, [messages.length, status, activeId]);

  useEffect(() => () => {
    requestRef.current += 1;
    abortRef.current?.abort();
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
  }, []);

  function buildAssistantMessage(result, requestedMode) {
    const validIds = (Array.isArray(result?.matchedSectionIds) ? result.matchedSectionIds : [])
      .filter((id) => Boolean(findSectionRef(entry, id)));
    const primaryRef = result?.sectionId ? findSectionRef(entry, result.sectionId) : null;
    const questions = (Array.isArray(result?.questions) ? result.questions : [])
      .map((question) => {
        const ref = question?.sectionId ? findSectionRef(entry, question.sectionId) : null;
        return ref ? { ...question, sectionId: ref.section.id } : null;
      })
      .filter(Boolean);
    const formulas = (Array.isArray(result?.formulas) ? result.formulas : [])
      .map((formula) => {
        const ref = formula?.sectionId ? findSectionRef(entry, formula.sectionId) : null;
        const real = ref?.section.formulas?.find((item) => item.id === formula.id);
        return real ? { ...formula, sectionId: ref.section.id } : null;
      })
      .filter(Boolean);
    const figureIds = (Array.isArray(result?.figureIds) ? result.figureIds : [])
      .filter((id) => Boolean(entry.figures?.[id]));
    const planRef = result?.plan?.sectionId ? findSectionRef(entry, result.plan.sectionId) : null;
    const plan = planRef && Array.isArray(result.plan.steps) && result.plan.steps.length ? result.plan : null;

    let text = String(result?.answer || '').trim();
    if (!text) {
      if (questions.length) text = `Made ${questions.length} question${questions.length === 1 ? '' : 's'} from the open section.`;
      else if (plan) text = 'Lesson plan ready.';
      else if (formulas.length || figureIds.length) text = 'Here are the matching assets from the open section.';
      else text = 'I could not read that just now. Please try again in a moment.';
    }

    return {
      id: newChatId('m'),
      role: 'assistant',
      mode: result?.mode || requestedMode || 'chat',
      createdAt: nowMs(),
      text,
      sectionId: primaryRef?.section.id || null,
      sectionNumber: primaryRef?.section.sectionNumber || '',
      sectionTitle: primaryRef?.section.title || '',
      matchedSectionIds: primaryRef
        ? [primaryRef.section.id, ...validIds.filter((id) => id !== primaryRef.section.id)]
        : [],
      questions,
      formulas,
      figureIds,
      plan
    };
  }

  const runPrompt = async (rawText, options = {}) => {
    const text = String(rawText ?? '').trim();
    if (!entry || !text) return;
    const threadId = options.threadId || activeId;
    const thread = threads.find((item) => item.id === threadId) || activeThread;
    if (!thread) return;
    const useMode = ASK_MODES.includes(options.mode)
      ? options.mode
      : (ASK_MODES.includes(thread.mode) ? thread.mode : 'chat');
    const baseMessages = Array.isArray(options.baseMessages) ? options.baseMessages : thread.messages;
    const history = baseMessages
      .filter((message) => message.role === 'user' || message.role === 'assistant')
      .map((message) => ({ role: message.role, content: message.text || '' }))
      .slice(-6);

    lastSentRef.current = text;
    setInput('');
    setEditingId(null);
    setEditText('');
    atBottomRef.current = true;
    setShowLatest(false);

    const userMessage = { id: newChatId('m'), role: 'user', text, mode: useMode, createdAt: nowMs() };
    const isFirstUser = !baseMessages.some((message) => message.role === 'user');
    setThreads((previous) => previous.map((item) => (item.id === threadId ? {
      ...item,
      mode: useMode,
      title: isFirstUser ? titleFromPrompt(text) : item.title,
      messages: [...baseMessages, userMessage]
    } : item)));

    abortRef.current?.abort();
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    abortRef.current = controller;
    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setStatus('thinking');

    let result;
    try {
      result = await askTextbook({
        query: text,
        textbook: entry.textbook,
        activeSectionId: contextOn ? currentSectionId : null,
        subject: entry.subject,
        mode: useMode,
        history,
        signal: controller?.signal || null
      });
    } catch {
      result = null;
    }
    if (requestId !== requestRef.current) return;
    abortRef.current = null;
    setStatus('idle');
    if (result?.aborted) return;

    const assistantMessage = buildAssistantMessage(result, useMode);
    setThreads((previous) => previous.map((item) => (item.id === threadId ? {
      ...item,
      messages: [...item.messages, assistantMessage]
    } : item)));
    onMatchChange?.({
      sectionId: assistantMessage.sectionId || null,
      matchedSectionIds: assistantMessage.matchedSectionIds || []
    });
    if (useMode !== 'chat' && assistantMessage.sectionId) onJumpSection?.(assistantMessage.sectionId);
  };

  const handleSend = () => {
    if (status === 'thinking') return;
    runPrompt(input);
  };

  const handleStop = () => {
    stopThinking();
  };

  const handleInputKey = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (status !== 'thinking') runPrompt(input);
      return;
    }
    if (event.key === 'ArrowUp' && !input && status !== 'thinking') {
      const lastUser = [...messages].reverse().find((message) => message.role === 'user');
      const recalled = lastSentRef.current || lastUser?.text || '';
      if (recalled) {
        event.preventDefault();
        setInput(recalled);
      }
    }
  };

  const setMode = (nextMode) => {
    if (!activeThread) return;
    setThreads((previous) => previous.map((item) => (
      item.id === activeThread.id ? { ...item, mode: nextMode } : item
    )));
  };

  const handleNewChat = () => {
    stopThinking();
    setInput('');
    setEditingId(null);
    setEditText('');
    if (activeThread && activeThread.messages.length === 0) {
      setThreads((previous) => previous.map((item) => (
        item.id === activeThread.id ? { ...item, mode: 'chat', title: 'NEW CHAT' } : item
      )));
      onMatchChange?.(null);
      return;
    }
    const fresh = makeEmptyThread();
    setThreads((previous) => [fresh, ...previous]);
    setActiveId(fresh.id);
    onMatchChange?.(null);
  };

  const switchThread = (nextId) => {
    if (nextId === activeId) return;
    stopThinking();
    setActiveId(nextId);
    setInput('');
    setEditingId(null);
    setEditText('');
    atBottomRef.current = true;
    setShowLatest(false);
    const target = threads.find((thread) => thread.id === nextId);
    const lastAssistant = target ? [...target.messages].reverse().find((message) => message.role === 'assistant') : null;
    onMatchChange?.(lastAssistant ? {
      sectionId: lastAssistant.sectionId || null,
      matchedSectionIds: lastAssistant.matchedSectionIds || []
    } : null);
  };

  const deleteThread = () => {
    if (!activeThread) return;
    stopThinking();
    const remaining = threads.filter((thread) => thread.id !== activeThread.id);
    const nextThreads = remaining.length ? remaining : [makeEmptyThread()];
    setThreads(nextThreads);
    setActiveId(nextThreads[0].id);
    setInput('');
    setEditingId(null);
    setEditText('');
    onMatchChange?.(null);
  };

  const startEdit = (message) => {
    if (status === 'thinking') return;
    setEditingId(message.id);
    setEditText(message.text || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const saveEdit = (message) => {
    const text = editText.trim();
    if (!text || !activeThread) return;
    const index = activeThread.messages.findIndex((item) => item.id === message.id);
    if (index < 0) return;
    runPrompt(text, {
      baseMessages: activeThread.messages.slice(0, index),
      mode: message.mode || activeThread.mode || 'chat',
      threadId: activeThread.id
    });
  };

  const handleRetry = () => {
    if (status === 'thinking' || !activeThread) return;
    const list = activeThread.messages;
    let assistantIndex = -1;
    for (let i = list.length - 1; i >= 0; i -= 1) {
      if (list[i].role === 'assistant') {
        assistantIndex = i;
        break;
      }
    }
    if (assistantIndex < 0) return;
    let userIndex = -1;
    for (let i = assistantIndex - 1; i >= 0; i -= 1) {
      if (list[i].role === 'user') {
        userIndex = i;
        break;
      }
    }
    if (userIndex < 0) return;
    const userMessage = list[userIndex];
    runPrompt(userMessage.text, {
      baseMessages: list.slice(0, userIndex),
      mode: userMessage.mode || activeThread.mode || 'chat',
      threadId: activeThread.id
    });
  };

  const togglePin = (messageId) => {
    if (!activeThread) return;
    setThreads((previous) => previous.map((thread) => (
      thread.id === activeThread.id
        ? {
          ...thread,
          messages: thread.messages.map((message) => (
            message.id === messageId ? { ...message, pinned: !message.pinned } : message
          ))
        }
        : thread
    )));
  };

  const copyText = (text) => {
    try {
      Promise.resolve(navigator.clipboard?.writeText(text)).catch(() => {});
    } catch {
      // clipboard blocked — ignore
    }
  };

  const copyMessage = (message) => {
    const lines = [message.text || ''];
    if (message.plan) {
      lines.push(`${message.plan.title} (${message.plan.duration} min)`);
      (message.plan.steps || []).forEach((step) => {
        lines.push(`${step.name} — ${step.minutes}m: ${step.detail}`);
      });
    }
    (message.questions || []).forEach((question, index) => {
      lines.push(`Q${index + 1} (${question.type === 'multiple_choice' ? 'Multiple choice' : 'Short answer'}): ${question.prompt}`);
      (question.choices || []).forEach((choice) => lines.push(choice));
      lines.push(`Answer: ${question.answer}`);
    });
    (message.formulas || []).forEach((formula) => {
      lines.push(`${formula.name}: ${formula.equation}${formula.variables ? ` (${formula.variables})` : ''}`);
    });
    (message.figureIds || []).forEach((figureId) => {
      const figure = entry.figures?.[figureId];
      if (figure) lines.push(`Figure: ${figure.title} — ${figure.caption}`);
    });
    copyText(lines.filter(Boolean).join('\n'));
    setCopiedId(message.id);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedId((currentId) => (currentId === message.id ? null : currentId)), 1600);
  };

  const openPlanTool = (toolKey) => {
    if (onUseIn) onUseIn(toolKey);
    else onToast?.('TEXTBOOK LINK READY');
  };

  const pinned = messages.filter((message) => message.pinned);
  const latestAssistant = [...messages].reverse().find((message) => message.role === 'assistant');
  const latestAssistantId = latestAssistant?.id || null;

  return (
    <div style={styles.askPanel} aria-label="Ask the book curriculum assistant">
      <div style={styles.askHead}>
        <div style={styles.askHeadTop}>
          <span style={styles.askTitle}>ASK THE BOOK</span>
          <span style={styles.askSourceTag}>{status === 'thinking' ? 'THINKING...' : 'READY'}</span>
        </div>
        <div style={styles.askThreadBar}>
          <button type="button" style={styles.askThreadButton} onClick={handleNewChat} title="Start a new chat thread">+ NEW CHAT</button>
          <label style={styles.askHistoryWrap}>
            <span style={styles.askHistoryLabel}>HISTORY</span>
            <select
              style={styles.askHistorySelect}
              value={activeId}
              onChange={(event) => switchThread(event.target.value)}
              aria-label="Chat history"
            >
              {threads.map((thread) => (
                <option key={thread.id} value={thread.id}>{thread.title}</option>
              ))}
            </select>
          </label>
          <button type="button" style={styles.askDeleteButton} onClick={deleteThread} title="Delete this chat thread">&times;</button>
        </div>
      </div>

      {pinned.length > 0 ? (
        <div style={styles.askPinned}>
          <span style={styles.askPinnedLabel}>PINNED</span>
          {pinned.map((message) => (
            <div key={message.id} style={styles.askPinnedItem}>
              <span style={styles.askPinnedText}>
                {(message.text || message.plan?.title || '').slice(0, 48)}
              </span>
              <button type="button" style={styles.askPinnedRemove} onClick={() => togglePin(message.id)} title="Unpin">&times;</button>
            </div>
          ))}
        </div>
      ) : null}

      <div style={styles.askResultsWrap}>
        <div ref={scrollRef} className="no-scrollbar" style={styles.askResults} onScroll={handleScroll}>
          {messages.length === 0 && status !== 'thinking' ? (
            <div style={styles.askEmpty}>
              <div style={styles.askHint}>
                ASK A QUESTION, PLAN A LESSON, OR MAKE QUIZ QUESTIONS FROM THE OPEN SECTION.
              </div>
              <div style={styles.askChips}>
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    style={styles.askChip}
                    onClick={() => runPrompt(chip.label, { mode: chip.mode })}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {messages.map((message) => {
            if (message.role === 'user') {
              const isEditing = editingId === message.id;
              return (
                <div key={message.id} style={styles.askUserRow}>
                  {isEditing ? (
                    <div style={styles.askEditBox}>
                      <textarea
                        style={styles.askEditInput}
                        rows={2}
                        value={editText}
                        onChange={(event) => setEditText(event.target.value)}
                        aria-label="Edit prompt"
                      />
                      <div style={styles.askMsgActions}>
                        <button type="button" style={styles.askSaveButton} onClick={() => saveEdit(message)}>SAVE &amp; RUN</button>
                        <button type="button" style={styles.askMsgAction} onClick={cancelEdit}>CANCEL</button>
                      </div>
                    </div>
                  ) : (
                    <div style={styles.askUserBubble}>
                      <div style={styles.askUserText}>{message.text}</div>
                      <div style={styles.askMsgActions}>
                        <button
                          type="button"
                          style={styles.askMsgAction}
                          onClick={() => startEdit(message)}
                          disabled={status === 'thinking'}
                          title="Edit this prompt and re-run from here"
                        >
                          EDIT
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isLatest = message.id === latestAssistantId;
            const runnerIds = (message.matchedSectionIds || []).filter((id) => id !== message.sectionId);
            return (
              <div key={message.id} style={styles.askBotRow}>
                <div style={styles.askBotHead}>
                  <span style={styles.askBotLabel}>{`BOOK · ${String(message.mode || 'chat').toUpperCase()}`}</span>
                  {message.pinned ? <span style={styles.askPinnedTag}>PINNED</span> : null}
                </div>
                <div style={styles.askAnswer}>{message.text}</div>

                {message.sectionId ? (
                  <div style={styles.askJumpRow}>
                    <button
                      type="button"
                      style={styles.askJumpButton}
                      onClick={() => onJumpSection?.(message.sectionId)}
                    >
                      {`OPEN SEC. ${message.sectionNumber}`}
                    </button>
                    {runnerIds.length > 0 ? (
                      <>
                        <span style={styles.askRunnerLabel}>MORE:</span>
                        {runnerIds.map((id) => {
                          const ref = findSectionRef(entry, id);
                          if (!ref) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              style={styles.askRunnerButton}
                              onClick={() => onJumpSection?.(id)}
                              title={`Jump to Sec. ${ref.section.sectionNumber} — ${ref.section.title}`}
                            >
                              {`SEC. ${ref.section.sectionNumber}`}
                            </button>
                          );
                        })}
                      </>
                    ) : null}
                  </div>
                ) : null}

                {message.plan ? (
                  <div style={styles.askPlanCard}>
                    <div style={styles.askPlanHead}>
                      <span style={styles.askPlanTitle}>{message.plan.title}</span>
                      <span style={styles.askPlanDuration}>{`${message.plan.duration} MIN`}</span>
                    </div>
                    <div style={styles.askPlanSteps}>
                      {message.plan.steps.map((step) => (
                        <div key={step.name} style={styles.askPlanStep}>
                          <span style={styles.askPlanStepMinutes}>{`${step.minutes}m`}</span>
                          <div style={styles.askPlanStepBody}>
                            <div style={styles.askPlanStepName}>{step.name}</div>
                            <div style={styles.askPlanStepDetail}>{step.detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={styles.askQuestionActions}>
                      <button
                        type="button"
                        style={styles.askSaveButton}
                        onClick={() => openPlanTool('handout')}
                        title="Open HANDOUT / DOC with this section linked"
                      >
                        &rarr; USE IN HANDOUT / DOC
                      </button>
                      <button
                        type="button"
                        style={styles.askQuizButton}
                        onClick={() => openPlanTool('slides')}
                        title="Open SLIDES DECK with this section linked"
                      >
                        &rarr; USE IN SLIDES DECK
                      </button>
                    </div>
                  </div>
                ) : null}

                {(message.questions || []).length > 0 ? (
                  <div style={styles.askQuestions}>
                    {message.questions.map((question, index) => {
                      const qRef = findSectionRef(entry, question.sectionId) || current;
                      const saved = isQuestionSaved(library, entry, question.id);
                      return (
                        <div key={question.id} style={styles.askQuestionCard}>
                          <div style={styles.askQuestionHead}>
                            <span style={styles.askQuestionNum}>
                              {`Q${index + 1} · ${question.type === 'multiple_choice' ? 'MULTIPLE CHOICE' : 'SHORT ANSWER'}`}
                            </span>
                            <span style={styles.askQuestionSec}>{`SEC. ${qRef.section.sectionNumber}`}</span>
                          </div>
                          <div style={styles.askQuestionPrompt}>{question.prompt}</div>
                          {Array.isArray(question.choices) && question.choices.length > 0 ? (
                            <div style={styles.askChoices}>
                              {question.choices.map((choice) => (
                                <div key={choice} style={styles.askChoice}>{choice}</div>
                              ))}
                            </div>
                          ) : null}
                          <div style={styles.askAnswerKey}>{`ANSWER: ${question.answer}`}</div>
                          <div style={styles.askQuestionActions}>
                            <button
                              type="button"
                              style={{ ...styles.askSaveButton, ...(saved ? styles.askSaveButtonSaved : {}) }}
                              disabled={saved}
                              onClick={() => onSaveQuestion?.(question, qRef)}
                              title="Save this question to Studio's SAVED LIBRARY"
                            >
                              {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                            </button>
                            <button
                              type="button"
                              style={styles.askQuizButton}
                              onClick={() => onQuestionToQuiz?.(question, qRef, saved)}
                              title="Open Studio's QUIZ / TEST builder with this question and section linked"
                            >
                              &rarr; QUIZ / TEST
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {(message.formulas || []).length > 0 ? (
                  <div style={styles.askQuestions}>
                    {message.formulas.map((formula) => {
                      const qRef = findSectionRef(entry, formula.sectionId) || current;
                      const saved = isFormulaSaved(library, entry, formula.id);
                      return (
                        <div key={formula.id} style={styles.askQuestionCard}>
                          <div style={styles.askQuestionHead}>
                            <span style={styles.askQuestionNum}>FORMULA</span>
                            <span style={styles.askQuestionSec}>{`SEC. ${qRef.section.sectionNumber}`}</span>
                          </div>
                          <div style={styles.askQuestionPrompt}>{formula.name}</div>
                          <div style={styles.askFormulaEquation}>
                            <MathFormula latex={formula.latex || formula.equation} displayMode />
                          </div>
                          {formula.variables ? <div style={styles.askFormulaVars}>{formula.variables}</div> : null}
                          <div style={styles.askQuestionActions}>
                            <button
                              type="button"
                              style={{ ...styles.askSaveButton, ...(saved ? styles.askSaveButtonSaved : {}) }}
                              disabled={saved}
                              onClick={() => onSaveFormula?.(formula, qRef)}
                              title="Save this formula to Studio's SAVED LIBRARY"
                            >
                              {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {(message.figureIds || []).length > 0 ? (
                  <div style={styles.askQuestions}>
                    {message.figureIds.map((figureId) => {
                      const figure = entry.figures?.[figureId];
                      if (!figure) return null;
                      const qRef = message.sectionId ? findSectionRef(entry, message.sectionId) : current;
                      const saved = isFigureSaved(library, entry, figure.id);
                      return (
                        <div key={figureId} style={styles.askQuestionCard}>
                          <div style={styles.askQuestionHead}>
                            <span style={styles.askQuestionNum}>FIGURE</span>
                            <span style={styles.askQuestionSec}>{`SEC. ${qRef.section.sectionNumber}`}</span>
                          </div>
                          <div style={styles.askQuestionPrompt}>{figure.title}</div>
                          <div
                            style={styles.askFigureCanvas}
                            dangerouslySetInnerHTML={{ __html: entry.renderFigure(figure.id) || '' }}
                          />
                          <div style={styles.askFigureCaption}>{figure.caption}</div>
                          <div style={styles.askQuestionActions}>
                            <button
                              type="button"
                              style={{ ...styles.askSaveButton, ...(saved ? styles.askSaveButtonSaved : {}) }}
                              disabled={saved}
                              onClick={() => onSaveFigure?.(figure, qRef)}
                              title="Save this figure to Studio's SAVED LIBRARY"
                            >
                              {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                <div style={styles.askMsgActions}>
                  <button type="button" style={styles.askMsgAction} onClick={() => copyMessage(message)}>
                    {copiedId === message.id ? 'COPIED ✓' : 'COPY'}
                  </button>
                  <button
                    type="button"
                    style={{ ...styles.askMsgAction, ...(message.pinned ? styles.askMsgActionOn : {}) }}
                    onClick={() => togglePin(message.id)}
                  >
                    {message.pinned ? 'UNPIN' : 'PIN'}
                  </button>
                  {isLatest && status !== 'thinking' ? (
                    <button type="button" style={styles.askMsgAction} onClick={handleRetry} title="Reroll this reply">
                      RETRY
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}

          {status === 'thinking' ? (
            <div style={styles.askThinking}>THINKING...</div>
          ) : null}
        </div>
        {showLatest ? (
          <button type="button" style={styles.askLatest} onClick={scrollToBottom}>
            &darr; LATEST
          </button>
        ) : null}
      </div>

      <div style={styles.askModeRow}>
        <div style={styles.askModePills}>
          {ASK_MODES.map((item) => (
            <button
              key={item}
              type="button"
              style={{ ...styles.askModePill, ...(mode === item ? styles.askModePillActive : {}) }}
              onClick={() => setMode(item)}
              disabled={status === 'thinking'}
              title={`Switch to ${item.toUpperCase()} mode`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
        {contextOn && current ? (
          <button
            type="button"
            style={styles.askContextPill}
            onClick={() => setContextOn(false)}
            title="Assistant uses the open section as context. Click to remove."
          >
            {`CTX: SEC. ${current.section.sectionNumber} \u00d7`}
          </button>
        ) : (
          <button
            type="button"
            style={styles.askContextPillOff}
            onClick={() => setContextOn(true)}
            title="Use the open section as context"
          >
            + CTX
          </button>
        )}
      </div>

      <div style={styles.askInputRow}>
        <textarea
          ref={textareaRef}
          rows={2}
          style={styles.askInput}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleInputKey}
          placeholder="Ask, plan, or make... (Shift+Enter = new line)"
          aria-label="Ask the book"
        />
        {status === 'thinking' ? (
          <button type="button" style={styles.askStopButton} onClick={handleStop} title="Stop this reply">STOP</button>
        ) : (
          <button type="button" style={styles.askButton} onClick={handleSend} disabled={!input.trim()}>
            ASK
          </button>
        )}
      </div>
    </div>
  );
}
const styles = {
  root: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflow: 'hidden'
  },
  topBar: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    padding: '9px 12px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 11px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  brandBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
    minWidth: 0
  },
  brandTitle: {
    color: '#39FF14',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    letterSpacing: '2.5px',
    lineHeight: 1.1
  },
  brandSub: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  topField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    minWidth: 0
  },
  searchField: {
    flex: '1 1 220px',
    minWidth: '180px'
  },
  topLabel: {
    color: '#6f8f6f',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1.3px'
  },
  courseSelect: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '7px 8px',
    cursor: 'pointer',
    maxWidth: '260px'
  },
  searchWrap: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '5px',
    overflow: 'hidden'
  },
  searchInput: {
    flex: '1 1 auto',
    minWidth: 0,
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    letterSpacing: '0.4px',
    color: '#f5f1dd',
    backgroundColor: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '7px 9px'
  },
  searchClear: {
    flex: '0 0 auto',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#9acb92',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 9px'
  },
  searchingTag: {
    flex: '0 0 auto',
    color: '#f6d365',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    padding: '4px 6px',
    whiteSpace: 'nowrap',
    borderLeft: '1px dashed #5a4a1a'
  },
  searchButton: {
    flex: '0 0 auto',
    fontFamily: 'inherit',
    fontSize: '0.54rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '0 4px 4px 0',
    padding: '7px 9px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  matchStrip: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px',
    padding: '5px 12px',
    backgroundColor: '#0c150c',
    borderBottom: '1px solid #1f3a1f',
    fontSize: '0.56rem',
    letterSpacing: '0.4px',
    lineHeight: 1.3
  },
  matchPrefix: {
    color: '#39FF14',
    fontWeight: 'bold',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  matchTitle: {
    color: '#f5f1dd',
    fontWeight: 'bold',
    whiteSpace: 'nowrap'
  },
  matchDot: {
    color: '#3f5a3f'
  },
  matchReason: {
    flex: '1 1 140px',
    minWidth: 0,
    color: '#9ab09a',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  matchRunners: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    flexWrap: 'wrap'
  },
  matchRunnerLabel: {
    color: '#6f8f6f',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  matchRunnerButton: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px',
    color: '#00FFFF',
    backgroundColor: '#081414',
    border: '1px solid #1f5a5a',
    borderRadius: '4px',
    padding: '3px 6px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  matchSourceTag: {
    marginLeft: 'auto',
    color: '#7f9f7f',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #2f4a2f',
    borderRadius: '999px',
    padding: '2px 7px',
    whiteSpace: 'nowrap'
  },
  headRight: {
    display: 'flex',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '6px',
    minWidth: 0
  },
  aiHitChip: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    borderRadius: '3px',
    padding: '2px 5px',
    whiteSpace: 'nowrap'
  },
  matchPanel: {
    borderColor: '#39FF14',
    boxShadow: '0 0 0 1px rgba(57, 255, 20, 0.4), inset 0 0 24px rgba(57, 255, 20, 0.09)'
  },
  matchPanelBlock: {
    border: '1px solid #39FF14',
    borderRadius: '8px',
    padding: '10px',
    backgroundColor: '#0a140a',
    boxShadow: '0 0 0 1px rgba(57, 255, 20, 0.3), inset 0 0 22px rgba(57, 255, 20, 0.06)'
  },
  topChips: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    marginLeft: 'auto'
  },
  infoChip: {
    color: '#7f9f7f',
    fontSize: '0.55rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #2f4a2f',
    borderRadius: '999px',
    padding: '4px 9px',
    whiteSpace: 'nowrap'
  },
  matchChip: {
    color: '#f6d365',
    fontSize: '0.55rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #7a5f1d',
    borderRadius: '999px',
    padding: '4px 9px',
    backgroundColor: '#1a1608',
    whiteSpace: 'nowrap'
  },
  savedChip: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    fontSize: '0.55rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderRadius: '999px',
    padding: '4px 9px',
    whiteSpace: 'nowrap'
  },
  columns: {
    flex: 1,
    minHeight: 0,
    minWidth: 0,
    display: 'grid',
    gridTemplateColumns: 'minmax(230px, 32%) minmax(0, 1fr)',
    gap: '10px',
    padding: '10px',
    overflow: 'hidden'
  },
  leftColumn: {
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    overflow: 'hidden'
  },
  tree: {
    flex: '1 1 auto',
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  askPanel: {
    flex: '1 1 54%',
    minHeight: '260px',
    maxHeight: '440px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#0c150c',
    border: '1px solid #39FF14',
    borderRadius: '8px',
    boxShadow: '0 0 0 1px rgba(57, 255, 20, 0.25), inset 0 0 22px rgba(57, 255, 20, 0.06)',
    overflow: 'hidden'
  },
  askHead: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: '5px',
    padding: '8px 10px',
    borderBottom: '1px solid #1f3a1f',
    backgroundColor: '#0f1a0f'
  },
  askTitle: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1.4px'
  },
  askSourceTag: {
    color: '#7f9f7f',
    fontSize: '0.46rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #2f4a2f',
    borderRadius: '999px',
    padding: '2px 6px',
    whiteSpace: 'nowrap'
  },
  askResults: {
    height: '100%',
    minHeight: 0,
    overflowY: 'auto',
    padding: '8px 9px',
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  askBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  askHint: {
    color: '#7f9f7f',
    fontSize: '0.54rem',
    lineHeight: 1.5,
    letterSpacing: '0.5px'
  },
  askThinking: {
    color: '#f6d365',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  askAnswer: {
    color: '#e6efe0',
    fontSize: '0.6rem',
    lineHeight: 1.5
  },
  askJumpRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '5px'
  },
  askJumpButton: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#00FFFF',
    backgroundColor: '#081414',
    border: '1px solid #1f5a5a',
    borderRadius: '4px',
    padding: '3px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askRunnerLabel: {
    color: '#6f8f6f',
    fontSize: '0.48rem',
    letterSpacing: '0.8px'
  },
  askRunnerButton: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px',
    color: '#9acb92',
    backgroundColor: '#101a10',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    padding: '3px 6px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askQuestions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  askQuestionCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    backgroundColor: '#0a120a',
    border: '1px solid #245624',
    borderRadius: '6px',
    padding: '8px'
  },
  askQuestionHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '5px'
  },
  askQuestionNum: {
    color: '#39FF14',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  askQuestionSec: {
    color: '#6f8f6f',
    fontSize: '0.46rem',
    letterSpacing: '0.6px',
    whiteSpace: 'nowrap'
  },
  askQuestionPrompt: {
    color: '#f5f1dd',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    lineHeight: 1.4
  },
  askChoices: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  askChoice: {
    color: '#bfd0c4',
    fontSize: '0.52rem',
    lineHeight: 1.35
  },
  askAnswerKey: {
    color: '#f6d365',
    fontSize: '0.5rem',
    lineHeight: 1.4,
    borderTop: '1px dashed #2f4a2f',
    paddingTop: '4px',
    overflowWrap: 'break-word'
  },
  askQuestionActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  askSaveButton: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#39FF14',
    backgroundColor: '#0a160a',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '5px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askSaveButtonSaved: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    cursor: 'default'
  },
  askQuizButton: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#f6d365',
    backgroundColor: '#161207',
    border: '1px solid #6f5a1f',
    borderRadius: '4px',
    padding: '5px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askInputRow: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'flex-end',
    gap: '5px',
    padding: '6px 8px 7px',
    backgroundColor: '#0b120b'
  },
  askInput: {
    flex: '1 1 auto',
    minWidth: 0,
    minHeight: '34px',
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    lineHeight: 1.4,
    letterSpacing: '0.3px',
    color: '#f5f1dd',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '4px',
    padding: '6px 7px',
    outline: 'none',
    resize: 'none'
  },
  askThinkingTag: {
    flexShrink: 0,
    color: '#f6d365',
    fontSize: '0.46rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  askButton: {
    flexShrink: 0,
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '4px',
    padding: '6px 8px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  treeHead: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '6px',
    padding: '9px 10px',
    borderBottom: '1px solid #252525',
    backgroundColor: '#0f150f'
  },
  treeHeadText: {
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  treeTitle: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1.4px'
  },
  treeSub: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    lineHeight: 1.35
  },
  treeTools: {
    flexShrink: 0,
    display: 'flex',
    gap: '4px'
  },
  treeTool: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    padding: '4px 5px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  treeScroll: {
    flex: '1 1 auto',
    minHeight: 0,
    overflowY: 'auto',
    padding: '6px'
  },
  treeEmpty: {
    color: '#f6d365',
    fontSize: '0.6rem',
    lineHeight: 1.5,
    letterSpacing: '0.5px',
    border: '1px dashed #4a3d1a',
    borderRadius: '6px',
    padding: '10px',
    margin: '4px'
  },
  unitBlock: {
    marginBottom: '4px'
  },
  unitRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    textAlign: 'left',
    color: '#d6e8d6',
    backgroundColor: '#101a10',
    border: '1px solid #223522',
    borderRadius: '5px',
    padding: '7px 7px',
    cursor: 'pointer'
  },
  unitRowActive: {
    borderColor: '#39ff14',
    boxShadow: 'inset 2px 0 0 #39ff14'
  },
  caret: {
    flexShrink: 0,
    color: '#39FF14',
    fontSize: '0.72rem',
    width: '10px'
  },
  unitTag: {
    flexShrink: 0,
    color: '#39FF14',
    fontSize: '0.55rem',
    letterSpacing: '1px'
  },
  unitName: {
    flex: '1 1 auto',
    minWidth: 0,
    overflowWrap: 'break-word'
  },
  chapterBlock: {
    marginLeft: '10px',
    marginTop: '3px'
  },
  chapterRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.3px',
    textAlign: 'left',
    color: '#9acb92',
    backgroundColor: 'transparent',
    border: '1px solid transparent',
    borderRadius: '4px',
    padding: '5px 6px',
    cursor: 'pointer'
  },
  chapterRowActive: {
    color: '#f5f1dd',
    backgroundColor: '#151f15'
  },
  caretSmall: {
    flexShrink: 0,
    color: '#6f9f6f',
    fontSize: '0.62rem',
    width: '9px'
  },
  chapterTag: {
    flexShrink: 0,
    color: '#00FFFF',
    fontSize: '0.53rem',
    letterSpacing: '0.6px'
  },
  chapterName: {
    flex: '1 1 auto',
    minWidth: 0,
    overflowWrap: 'break-word'
  },
  chapterCount: {
    flexShrink: 0,
    color: '#f6d365',
    fontSize: '0.5rem',
    border: '1px solid #5a4a1a',
    borderRadius: '999px',
    padding: '1px 5px'
  },
  sectionRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'baseline',
    gap: '6px',
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    textAlign: 'left',
    color: '#a8b8a8',
    backgroundColor: 'transparent',
    border: '1px solid transparent',
    borderRadius: '4px',
    padding: '5px 6px 5px 14px',
    cursor: 'pointer',
    lineHeight: 1.3
  },
  sectionRowActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    fontWeight: 'bold'
  },
  sectionRowMatch: {
    backgroundColor: '#121a12',
    borderColor: '#2a3f2a'
  },
  sectionRowAgent: {
    backgroundColor: '#101a10',
    borderColor: '#39FF14',
    boxShadow: 'inset 2px 0 0 #39FF14',
    color: '#f5f1dd',
    fontWeight: 'bold'
  },
  sectionNum: {
    flexShrink: 0,
    fontSize: '0.53rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    opacity: 0.9
  },
  sectionName: {
    flex: '1 1 auto',
    minWidth: 0,
    overflowWrap: 'break-word'
  },
  viewer: {
    minHeight: 0,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  viewerScroll: {
    flex: '1 1 auto',
    minHeight: 0,
    overflowY: 'auto',
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  sectionHead: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    borderBottom: '1px solid #252525',
    paddingBottom: '10px'
  },
  badgeRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  unitBadge: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    fontSize: '0.53rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    borderRadius: '3px',
    padding: '3px 6px'
  },
  chapterBadge: {
    color: '#00FFFF',
    backgroundColor: '#081818',
    border: '1px solid #1f5a5a',
    fontSize: '0.53rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    borderRadius: '3px',
    padding: '3px 6px'
  },
  sectionTitle: {
    margin: 0,
    color: '#f5f1dd',
    fontSize: '1.08rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    lineHeight: 1.25
  },
  sectionMetaRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '6px'
  },
  pageRef: {
    color: '#39FF14',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  metaDot: {
    color: '#3f5a3f',
    fontSize: '0.6rem'
  },
  metaText: {
    color: '#7f9f7f',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  unitSummary: {
    color: '#9ab09a',
    fontSize: '0.62rem',
    lineHeight: 1.45,
    fontStyle: 'italic'
  },
  proseCard: {
    backgroundColor: '#0d150d',
    border: '1px solid #233a23',
    borderRadius: '8px',
    padding: '12px 14px'
  },
  proseHead: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px',
    marginBottom: '8px'
  },
  proseP: {
    color: '#e6efe0',
    fontSize: '0.72rem',
    lineHeight: 1.65,
    margin: '0 0 9px 0'
  },
  proseH: {
    color: '#ffd24a',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    margin: '12px 0 5px 0'
  },
  proseCallout: {
    color: '#e6efe0',
    fontSize: '0.72rem',
    lineHeight: 1.6,
    margin: '4px 0 10px 0',
    padding: '8px 11px',
    backgroundColor: '#161f10',
    border: '1px solid #3a4a1c',
    borderLeft: '3px solid #ffd24a',
    borderRadius: '6px'
  },
  factPanel: {
    backgroundColor: '#101a10',
    border: '1px solid #233a23',
    borderLeft: '3px solid #39FF14',
    borderRadius: '8px',
    padding: '11px 13px'
  },
  factHead: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px',
    marginBottom: '8px'
  },
  factHeadTitle: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  factHeadHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  factList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  factItem: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px'
  },
  factIndex: {
    flexShrink: 0,
    color: '#39FF14',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px'
  },
  factText: {
    flex: '1 1 auto',
    minWidth: 0,
    color: '#e6efe0',
    fontSize: '0.68rem',
    lineHeight: 1.5
  },
  formulaPanel: {
    background: 'linear-gradient(180deg, #0d1a0b 0%, #081207 100%)',
    border: '1px solid #2a5a2a',
    borderLeft: '3px solid #39FF14',
    borderRadius: '8px',
    padding: '11px 13px',
    boxShadow: 'inset 0 0 22px rgba(57, 255, 20, 0.05)'
  },
  formulaHeadRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px',
    marginBottom: '9px'
  },
  formulaHead: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  formulaHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  formulaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))',
    gap: '9px'
  },
  formulaCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
    minWidth: 0,
    padding: '10px 11px',
    background: 'linear-gradient(180deg, #0b1d0b 0%, #061006 100%)',
    border: '1px solid #245624',
    borderRadius: '7px',
    boxShadow: 'inset 0 0 18px rgba(57, 255, 20, 0.06), 0 2px 0 #030803'
  },
  formulaCardHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '5px'
  },
  formulaName: {
    color: '#7f9f7f',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px'
  },
  formulaEquation: {
    color: '#39FF14',
    fontSize: '0.92rem',
    fontWeight: 'bold',
    lineHeight: 1.4,
    minHeight: '2.2em',
    display: 'flex',
    alignItems: 'center',
    overflowX: 'auto',
    overflowY: 'hidden',
    padding: '1px 0',
    textShadow: '0 0 10px rgba(57, 255, 20, 0.28)'
  },
  formulaVariables: {
    color: '#9ab09a',
    fontSize: '0.56rem',
    lineHeight: 1.5,
    overflowWrap: 'break-word'
  },
  eqPanel: {
    marginTop: '9px',
    backgroundColor: '#111a10',
    border: '1px solid #3a4a2a',
    borderLeft: '3px solid #f6d365',
    borderRadius: '7px',
    padding: '9px 11px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  eqLabel: {
    color: '#f6d365',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1.4px'
  },
  eqText: {
    color: '#f5f1dd',
    fontSize: '0.68rem',
    lineHeight: 1.45,
    fontWeight: 'bold'
  },
  sourcesPanel: {
    backgroundColor: '#0d1616',
    border: '1px solid #1f3a3a',
    borderLeft: '3px solid #f6d365',
    borderRadius: '8px',
    padding: '11px 13px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  sourcesHeadRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px'
  },
  sourcesHead: {
    color: '#f6d365',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  sourcesHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  sourceCard: {
    backgroundColor: '#0a1212',
    border: '1px solid #1a2f2f',
    borderRadius: '6px',
    padding: '9px 10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  sourceTitle: {
    color: '#00FFFF',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.9px'
  },
  sourceMeta: {
    color: '#7ca37f',
    fontSize: '0.54rem',
    letterSpacing: '0.5px'
  },
  sourceExcerpt: {
    color: '#e6e2cf',
    fontSize: '0.6rem',
    lineHeight: 1.55,
    fontStyle: 'italic',
    borderLeft: '2px solid #2f6f2f',
    paddingLeft: '8px'
  },
  sourceQuestion: {
    color: '#f6d365',
    fontSize: '0.58rem',
    lineHeight: 1.45,
    fontWeight: 'bold'
  },
  sourceHipp: {
    backgroundColor: '#0d130d',
    border: '1px dashed #2f6f2f',
    borderRadius: '5px',
    padding: '7px 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  sourceHippHead: {
    color: '#39FF14',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px'
  },
  sourceHippLine: {
    color: '#9ab09a',
    fontSize: '0.54rem',
    lineHeight: 1.45
  },
  reviewPanel: {
    backgroundColor: '#111a10',
    border: '1px solid #3a4a2a',
    borderLeft: '3px solid #39FF14',
    borderRadius: '8px',
    padding: '11px 13px',
    display: 'flex',
    flexDirection: 'column',
    gap: '9px'
  },
  reviewHeadRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px'
  },
  reviewHead: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  reviewHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  reviewBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  reviewBlockTitle: {
    color: '#f6d365',
    fontSize: '0.55rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px'
  },
  reviewItem: {
    color: '#bfd0c4',
    fontSize: '0.6rem',
    lineHeight: 1.5
  },
  reviewWriting: {
    color: '#f5f1dd',
    fontSize: '0.6rem',
    lineHeight: 1.5,
    backgroundColor: '#0a1212',
    border: '1px solid #1a2f2f',
    borderRadius: '5px',
    padding: '8px 9px'
  },
  vocabPanel: {
    backgroundColor: '#0d1616',
    border: '1px solid #1f3a3a',
    borderLeft: '3px solid #00FFFF',
    borderRadius: '8px',
    padding: '11px 13px'
  },
  vocabHead: {
    color: '#00FFFF',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px',
    marginBottom: '8px'
  },
  vocabGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '8px'
  },
  vocabItem: {
    backgroundColor: '#0a1212',
    border: '1px solid #1a2f2f',
    borderRadius: '5px',
    padding: '7px 8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  vocabTerm: {
    color: '#f6d365',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  vocabDef: {
    color: '#bfd0c4',
    fontSize: '0.58rem',
    lineHeight: 1.45
  },
  figuresBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '9px'
  },
  figuresHeadRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px'
  },
  figuresHead: {
    color: '#39FF14',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  figuresHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  noFigures: {
    color: '#5e7e5e',
    fontSize: '0.58rem',
    letterSpacing: '0.6px',
    border: '1px dashed #2b2b2b',
    borderRadius: '6px',
    padding: '10px'
  },
  figureCard: {
    backgroundColor: '#0d130d',
    border: '1px solid #263326',
    borderRadius: '8px',
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  figureHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '6px'
  },
  figureTitle: {
    color: '#f5f1dd',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  saveButton: {
    fontFamily: 'inherit',
    fontSize: '0.55rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#39FF14',
    backgroundColor: '#0a160a',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '6px 9px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  saveButtonSaved: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    cursor: 'default'
  },
  figureCanvas: {
    border: '1px solid #1d2a1d',
    borderRadius: '6px',
    backgroundColor: '#050b05',
    overflow: 'hidden',
    padding: '2px'
  },
  figureCaption: {
    color: '#9ab09a',
    fontSize: '0.58rem',
    lineHeight: 1.45
  },
  examplesBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '4px'
  },
  examplesHeadRow: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '4px'
  },
  examplesHead: {
    color: '#f6d365',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  examplesHint: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '0.8px'
  },
  noExamples: {
    color: '#5e7e5e',
    fontSize: '0.58rem',
    letterSpacing: '0.6px',
    border: '1px dashed #2b2b2b',
    borderRadius: '6px',
    padding: '10px'
  },
  exampleCard: {
    backgroundColor: '#0d130d',
    border: '1px solid #2a3828',
    borderRadius: '8px',
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  exampleHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '6px'
  },
  exampleTitle: {
    color: '#f5f1dd',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.9px'
  },
  exampleTag: {
    color: '#9acb92',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #2b3f28',
    borderRadius: '4px',
    padding: '2px 5px'
  },
  examplePrompt: {
    color: '#d7e4d7',
    fontSize: '0.6rem',
    lineHeight: 1.5
  },
  exampleChoices: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  exampleChoice: {
    color: '#a9bfa9',
    fontSize: '0.56rem',
    lineHeight: 1.4
  },
  exampleSolution: {
    borderTop: '1px dashed #253625',
    paddingTop: '6px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  exampleStep: {
    color: '#bfd0c4',
    fontSize: '0.56rem',
    lineHeight: 1.45
  },
  exampleAnswer: {
    color: '#39FF14',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    lineHeight: 1.4
  },
  exampleActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  exampleButton: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#9acb92',
    backgroundColor: '#0a140a',
    border: '1px solid #2f4a2f',
    borderRadius: '5px',
    padding: '5px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  exampleButtonSaved: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    cursor: 'default'
  },
  exampleButtonQuiz: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#0f140a',
    backgroundColor: '#f6d365',
    border: '1px solid #f6d365',
    borderRadius: '5px',
    padding: '5px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  actionBar: {
    flexShrink: 0,
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '10px 12px',
    borderTop: '1px solid #2b3a2b',
    backgroundColor: '#0f150f'
  },
  actionButton: {
    flex: '1 1 165px',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    borderRadius: '6px',
    padding: '10px 8px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    textAlign: 'center'
  },
  actionButtonPrimary: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: '1px solid #39FF14',
    boxShadow: '0 3px #1f7a0c'
  },
  actionButtonSlides: {
    color: '#00FFFF',
    backgroundColor: '#081414',
    border: '1px solid #1f6f6f'
  },
  actionButtonQuiz: {
    color: '#f6d365',
    backgroundColor: '#161207',
    border: '1px solid #6f5a1f'
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#7f9f7f',
    fontSize: '0.7rem',
    letterSpacing: '1.5px'
  },
  askHeadTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px'
  },
  askThreadBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    minWidth: 0
  },
  askThreadButton: {
    flexShrink: 0,
    fontFamily: 'inherit',
    fontSize: '0.46rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#39FF14',
    backgroundColor: '#0a160a',
    border: '1px solid #2f6f2f',
    borderRadius: '4px',
    padding: '4px 6px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askHistoryWrap: {
    flex: '1 1 auto',
    minWidth: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '4px',
    padding: '0 4px'
  },
  askHistoryLabel: {
    flexShrink: 0,
    color: '#6f8f6f',
    fontSize: '0.42rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  askHistorySelect: {
    flex: '1 1 auto',
    minWidth: 0,
    width: '100%',
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    letterSpacing: '0.2px',
    color: '#d6e8d6',
    backgroundColor: '#0d130d',
    border: 'none',
    outline: 'none',
    padding: '4px 2px',
    cursor: 'pointer'
  },
  askDeleteButton: {
    flexShrink: 0,
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    lineHeight: 1,
    color: '#ff8080',
    backgroundColor: '#1a0d0d',
    border: '1px solid #5a2a2a',
    borderRadius: '4px',
    padding: '4px 6px',
    cursor: 'pointer'
  },
  askPinned: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '4px',
    padding: '4px 8px',
    borderBottom: '1px dashed #2f4a2f',
    backgroundColor: '#0a120a'
  },
  askPinnedLabel: {
    flexShrink: 0,
    color: '#f6d365',
    fontSize: '0.42rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  askPinnedItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    maxWidth: '100%',
    backgroundColor: '#121a12',
    border: '1px solid #4a3d1a',
    borderRadius: '4px',
    padding: '2px 4px'
  },
  askPinnedText: {
    color: '#d6e8d6',
    fontSize: '0.46rem',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '150px'
  },
  askPinnedRemove: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '0 2px',
    lineHeight: 1
  },
  askPinnedTag: {
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    fontSize: '0.4rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    borderRadius: '3px',
    padding: '1px 4px',
    whiteSpace: 'nowrap'
  },
  askResultsWrap: {
    flex: '1 1 auto',
    minHeight: 0,
    position: 'relative',
    display: 'flex',
    flexDirection: 'column'
  },
  askEmpty: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px'
  },
  askChips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px'
  },
  askChip: {
    fontFamily: 'inherit',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.3px',
    color: '#00FFFF',
    backgroundColor: '#081414',
    border: '1px solid #1f5a5a',
    borderRadius: '999px',
    padding: '4px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askUserRow: {
    display: 'flex',
    justifyContent: 'flex-end'
  },
  askUserBubble: {
    maxWidth: '92%',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    backgroundColor: '#101c10',
    border: '1px solid #2f6f2f',
    borderRadius: '6px',
    padding: '6px 8px'
  },
  askUserText: {
    color: '#f5f1dd',
    fontSize: '0.58rem',
    lineHeight: 1.45,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'break-word'
  },
  askEditBox: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    backgroundColor: '#0d160d',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '6px'
  },
  askEditInput: {
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    lineHeight: 1.4,
    color: '#f5f1dd',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '4px',
    padding: '5px 6px',
    outline: 'none',
    resize: 'none'
  },
  askBotRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    backgroundColor: '#0a120a',
    border: '1px solid #1f3a1f',
    borderRadius: '6px',
    padding: '7px 8px'
  },
  askBotHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '5px'
  },
  askBotLabel: {
    color: '#39FF14',
    fontSize: '0.44rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px'
  },
  askMsgActions: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '4px'
  },
  askMsgAction: {
    fontFamily: 'inherit',
    fontSize: '0.44rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    color: '#9acb92',
    backgroundColor: 'transparent',
    border: '1px solid #2b3524',
    borderRadius: '4px',
    padding: '3px 5px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askMsgActionOn: {
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    borderColor: '#f6d365'
  },
  askPlanCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    backgroundColor: '#0b140b',
    border: '1px solid #39FF14',
    borderRadius: '6px',
    padding: '8px'
  },
  askPlanHead: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '6px'
  },
  askPlanTitle: {
    color: '#f5f1dd',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    lineHeight: 1.35,
    overflowWrap: 'break-word'
  },
  askPlanDuration: {
    flexShrink: 0,
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    fontSize: '0.44rem',
    fontWeight: 'bold',
    letterSpacing: '0.6px',
    borderRadius: '3px',
    padding: '2px 5px',
    whiteSpace: 'nowrap'
  },
  askPlanSteps: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  askPlanStep: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '6px',
    borderTop: '1px dashed #1f3a1f',
    paddingTop: '5px'
  },
  askPlanStepMinutes: {
    flexShrink: 0,
    minWidth: '28px',
    color: '#f6d365',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px'
  },
  askPlanStepBody: {
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '1px'
  },
  askPlanStepName: {
    color: '#39FF14',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px'
  },
  askPlanStepDetail: {
    color: '#bfd0c4',
    fontSize: '0.52rem',
    lineHeight: 1.4,
    overflowWrap: 'break-word'
  },
  askFormulaEquation: {
    color: '#f5f1dd',
    fontSize: '0.6rem',
    overflowX: 'auto',
    overflowY: 'hidden'
  },
  askFormulaVars: {
    color: '#9ab09a',
    fontSize: '0.5rem',
    lineHeight: 1.4,
    overflowWrap: 'break-word'
  },
  askFigureCanvas: {
    border: '1px solid #1f3a1f',
    borderRadius: '4px',
    backgroundColor: '#050b05',
    padding: '4px',
    overflow: 'hidden'
  },
  askFigureCaption: {
    color: '#9ab09a',
    fontSize: '0.5rem',
    lineHeight: 1.4
  },
  askLatest: {
    position: 'absolute',
    right: '10px',
    bottom: '8px',
    fontFamily: 'inherit',
    fontSize: '0.48rem',
    fontWeight: 'bold',
    letterSpacing: '0.8px',
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    border: 'none',
    borderRadius: '999px',
    padding: '4px 8px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.6)'
  },
  askModeRow: {
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '5px',
    padding: '5px 8px',
    borderTop: '1px solid #1f3a1f',
    backgroundColor: '#0b120b'
  },
  askModePills: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '999px',
    padding: '2px'
  },
  askModePill: {
    fontFamily: 'inherit',
    fontSize: '0.46rem',
    fontWeight: 'bold',
    letterSpacing: '0.7px',
    color: '#7f9f7f',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '999px',
    padding: '3px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askModePillActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14'
  },
  askContextPill: {
    fontFamily: 'inherit',
    fontSize: '0.44rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px',
    color: '#00FFFF',
    backgroundColor: '#081414',
    border: '1px solid #1f5a5a',
    borderRadius: '999px',
    padding: '3px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '55%'
  },
  askContextPillOff: {
    fontFamily: 'inherit',
    fontSize: '0.44rem',
    fontWeight: 'bold',
    letterSpacing: '0.4px',
    color: '#6f8f6f',
    backgroundColor: 'transparent',
    border: '1px dashed #2f4a2f',
    borderRadius: '999px',
    padding: '3px 7px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  askStopButton: {
    flexShrink: 0,
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#fff',
    backgroundColor: '#a32626',
    border: '1px solid #ff5a5a',
    borderRadius: '4px',
    padding: '6px 8px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  }
};
