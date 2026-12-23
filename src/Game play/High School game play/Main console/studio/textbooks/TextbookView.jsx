// TextbookView.jsx — Zero-scroll 2-column RETRO-OS TEXTBOOK reader for STUDIO.
// Left: collapsible Unit -> Chapter -> Section tree (+ client-side keyword search).
// Right: active section facts, vocab, reusable CRT figures, and hand-off actions.

import { useEffect, useMemo, useRef, useState } from 'react';
import MathFormula from '../MathFormula.jsx';
import { askTextbook } from '../../../../../services/agents/textbookAgent/index.js';
import {
  listTextbookCourses,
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
  onBackToHub,
  onSaveToLibrary,
  onUseIn,
  onToast
}) {
  const courses = useMemo(() => listTextbookCourses(), []);
  const activeMatch = useMemo(() => findActiveTextbookCourse(schedule, activePeriod), [schedule, activePeriod]);
  const focusCourse = focus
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

  const [courseKey, setCourseKey] = useState(() => (initialCourse ? textbookCourseKey(initialCourse) : ''));
  const [selection, setSelection] = useState(() => ({
    unitId: initialRef?.unit.id || '',
    chapterId: initialRef?.chapter.id || '',
    sectionId: initialRef?.section.id || ''
  }));
  const [expandedUnits, setExpandedUnits] = useState(() => new Set(initialRef ? [initialRef.unit.id] : []));
  const [expandedChapters, setExpandedChapters] = useState(() => new Set(initialRef ? [initialRef.chapter.id] : []));
  const [query, setQuery] = useState('');
  const [askQuery, setAskQuery] = useState('');
  const [agentStatus, setAgentStatus] = useState('idle'); // idle | thinking
  const [agentMatch, setAgentMatch] = useState(null);
  const agentRequestRef = useRef(0);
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

  useEffect(() => () => {
    agentRequestRef.current += 1;
  }, []);

  const linkedPeriod = useMemo(() => (
    entry ? findPeriodForSubject(schedule, entry.subject, activePeriod) : null
  ), [schedule, entry, activePeriod]);

  const searchActive = query.trim().length > 0;
  const localFiltering = searchActive && !agentMatch;
  const searchResults = useMemo(() => (
    entry && localFiltering ? searchTextbook(entry, query) : null
  ), [entry, query, localFiltering]);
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
          <button type="button" style={styles.backButton} onClick={onBackToHub}>&larr; BACK TO STUDIO</button>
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
  const askRunnerUps = agentMatch
    ? agentMatch.matchedSectionIds
      .filter((id) => id !== agentMatch.sectionId)
      .map((id) => findSectionRef(entry, id))
      .filter(Boolean)
    : [];

  const optionLabel = (course) => {
    const period = findPeriodForSubject(schedule, course.subject, activePeriod);
    return `${course.textbook.title.toUpperCase()}${period ? ` · P${period}` : ''}`;
  };

  const changeCourse = (nextKey) => {
    const next = courses.find((course) => textbookCourseKey(course) === nextKey);
    if (!next) return;
    const ref = flattenSections(next)[0] || null;
    agentRequestRef.current += 1;
    setCourseKey(nextKey);
    setSelection({
      unitId: ref?.unit.id || '',
      chapterId: ref?.chapter.id || '',
      sectionId: ref?.section.id || ''
    });
    setExpandedUnits(new Set(ref ? [ref.unit.id] : []));
    setExpandedChapters(new Set(ref ? [ref.chapter.id] : []));
    setQuery('');
    setAskQuery('');
    setAgentStatus('idle');
    setAgentMatch(null);
  };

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
    agentRequestRef.current += 1;
    setQuery(event.target.value);
    setAgentStatus('idle');
    setAgentMatch(null);
  };

  const clearSearch = () => {
    agentRequestRef.current += 1;
    setQuery('');
    setAgentStatus('idle');
    setAgentMatch(null);
  };

  const jumpToMatch = (sectionId) => {
    if (!entry) return;
    const ref = findSectionRef(entry, sectionId);
    if (!ref) return;
    selectSection(ref.unit, ref.chapter, ref.section);
    setAgentMatch((previous) => {
      if (!previous) return previous;
      const ids = [ref.section.id, ...previous.matchedSectionIds.filter((id) => id !== ref.section.id)];
      return {
        ...previous,
        sectionId: ref.section.id,
        sectionNumber: ref.section.sectionNumber,
        sectionTitle: ref.section.title,
        matchedSectionIds: ids
      };
    });
  };

  const runAsk = async (rawQuery = askQuery) => {
    const text = String(rawQuery ?? '').trim();
    if (!entry || !text) return;
    const requestId = agentRequestRef.current + 1;
    agentRequestRef.current = requestId;
    setAskQuery(text);
    setAgentStatus('thinking');
    setAgentMatch(null);
    let result = null;
    try {
      result = await askTextbook({
        query: text,
        textbook: entry.textbook,
        activeSectionId: currentSectionId,
        subject: entry.subject
      });
    } catch {
      // keep result = null when the local model is unreachable
    }
    if (requestId !== agentRequestRef.current) return;
    setAgentStatus('idle');
    const validIds = (Array.isArray(result?.matchedSectionIds) ? result.matchedSectionIds : [])
      .filter((id) => Boolean(findSectionRef(entry, id)));
    const primaryId = result?.sectionId && findSectionRef(entry, result.sectionId)
      ? result.sectionId
      : validIds[0] || null;
    const primary = primaryId ? findSectionRef(entry, primaryId) : null;
    const questions = (Array.isArray(result?.questions) ? result.questions : [])
      .map((question) => {
        const ref = question?.sectionId ? findSectionRef(entry, question.sectionId) : null;
        return ref ? { ...question, sectionId: ref.section.id } : null;
      })
      .filter(Boolean);
    if (!primary && !questions.length) {
      setAgentMatch({
        sectionId: null,
        sectionNumber: '',
        sectionTitle: '',
        matchedSectionIds: [],
        reason: result?.reason || '',
        answer: result?.answer || '',
        questions: [],
        source: result?.source || 'fallback',
        query: text
      });
      return;
    }
    const orderedIds = primary
      ? [primary.section.id, ...validIds.filter((id) => id !== primary.section.id)]
      : [];
    if (primary) selectSection(primary.unit, primary.chapter, primary.section);
    setAgentMatch({
      sectionId: primary?.section.id || questions[0]?.sectionId || null,
      sectionNumber: primary?.section.sectionNumber || '',
      sectionTitle: primary?.section.title || '',
      matchedSectionIds: orderedIds,
      reason: result?.reason || '',
      answer: result?.answer || '',
      questions,
      source: result?.source || 'fallback',
      query: text
    });
  };

  const handleSearchKey = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      runAsk(query);
    }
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

  const handleSaveFigure = (figure) => {
    if (isFigureSaved(library, entry, figure.id)) return;
    const item = makeFigureLibraryItem(entry, current.unit, current.chapter, current.section, figure);
    onSaveToLibrary?.(item);
  };

  const handleSaveFormula = (formula) => {
    if (isFormulaSaved(library, entry, formula.id)) return;
    const item = makeFormulaLibraryItem(entry, current.unit, current.chapter, current.section, formula);
    onSaveToLibrary?.(item);
  };

  const handleUseIn = (toolKey) => {
    const link = buildTextbookLink(entry, current.unit, current.chapter, current.section, toolKey, linkedPeriod);
    if (onUseIn) onUseIn(toolKey, link);
    else onToast?.(`TEXTBOOK LINK READY — ${pageRef}`);
  };

  return (
    <div style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onBackToHub}>&larr; BACK TO STUDIO</button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>TEXTBOOK</span>
          <span style={styles.brandSub}>{entry.textbook.edition}</span>
        </div>
        <label style={styles.topField}>
          <span style={styles.topLabel}>COURSE</span>
          <select
            style={styles.courseSelect}
            value={textbookCourseKey(entry)}
            onChange={(event) => changeCourse(event.target.value)}
            aria-label="Course selector"
          >
            {courses.map((course) => (
              <option key={textbookCourseKey(course)} value={textbookCourseKey(course)}>
                {optionLabel(course)}
              </option>
            ))}
          </select>
        </label>
        <label style={{ ...styles.topField, ...styles.searchField }}>
          <span style={styles.topLabel}>SECTION SEARCH</span>
          <span style={styles.searchWrap}>
            <input
              style={styles.searchInput}
              value={query}
              onChange={handleQueryChange}
              onKeyDown={handleSearchKey}
              placeholder="ASK THE TEXTBOOK OR REQUEST QUIZ QUESTIONS... (ENTER)"
              aria-label="Search sections"
            />
            {agentStatus === 'thinking' ? <span style={styles.searchingTag}>THINKING...</span> : null}
            {query ? (
              <button type="button" style={styles.searchClear} onClick={clearSearch} aria-label="Clear search">&times;</button>
            ) : null}
            <button
              type="button"
              style={styles.searchButton}
              onClick={() => runAsk(query)}
              disabled={!query.trim() || agentStatus === 'thinking'}
              title="Ask the textbook agent in the ASK THE BOOK panel"
            >
              ASK
            </button>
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

          <div style={styles.askPanel} aria-label="Ask the book curriculum assistant">
            <div style={styles.askHead}>
              <span style={styles.askTitle}>ASK THE BOOK</span>
              <span style={styles.askSourceTag}>
                {agentMatch ? (agentMatch.source === 'llm' ? 'AI ANSWER' : 'BOOK MATCH') : 'READY'}
              </span>
            </div>
            <div className="no-scrollbar" style={styles.askResults}>
              {agentStatus === 'thinking' ? (
                <div style={styles.askThinking}>THINKING...</div>
              ) : null}
              {!agentMatch && agentStatus !== 'thinking' ? (
                <div style={styles.askHint}>
                  ASK A QUESTION OR SAY &quot;MAKE 2 QUIZ QUESTIONS ON MOMENTUM&quot;.
                </div>
              ) : null}
              {agentMatch ? (
                <div style={styles.askBody}>
                  {agentMatch.sectionId ? (
                    <div style={styles.askAnswer}>{agentMatch.answer || agentMatch.reason}</div>
                  ) : (
                    <div style={styles.askHint}>
                      {agentMatch.reason || 'NO SECTION MATCHED — TRY A FORMULA, VOCAB TERM, OR CHAPTER NAME.'}
                    </div>
                  )}
                  {agentMatch.sectionId ? (
                    <div style={styles.askJumpRow}>
                      <button
                        type="button"
                        style={styles.askJumpButton}
                        onClick={() => jumpToMatch(agentMatch.sectionId)}
                        title={agentMatch.reason || agentMatch.sectionTitle}
                      >
                        {`OPEN SEC. ${agentMatch.sectionNumber}`}
                      </button>
                      {askRunnerUps.length > 0 ? (
                        <>
                          <span style={styles.askRunnerLabel}>MORE:</span>
                          {askRunnerUps.map(({ section }) => (
                            <button
                              key={section.id}
                              type="button"
                              style={styles.askRunnerButton}
                              onClick={() => jumpToMatch(section.id)}
                              title={`Jump to Sec. ${section.sectionNumber} — ${section.title}`}
                            >
                              {`SEC. ${section.sectionNumber}`}
                            </button>
                          ))}
                        </>
                      ) : null}
                    </div>
                  ) : null}
                  {agentMatch.questions.length > 0 ? (
                    <div style={styles.askQuestions}>
                      {agentMatch.questions.map((question, index) => {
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
                                onClick={() => handleSaveQuestion(question, qRef)}
                                title="Save this question to Studio's SAVED LIBRARY"
                              >
                                {saved ? 'SAVED ✓' : '+ SAVE TO LIBRARY'}
                              </button>
                              <button
                                type="button"
                                style={styles.askQuizButton}
                                onClick={() => handleQuestionToQuiz(question, qRef, saved)}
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
                </div>
              ) : null}
            </div>
            <div style={styles.askInputRow}>
              <input
                style={styles.askInput}
                value={askQuery}
                onChange={(event) => setAskQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    runAsk(askQuery);
                  }
                }}
                placeholder="Ask or make quiz questions..."
                aria-label="Ask the book"
              />
              {agentStatus === 'thinking' ? <span style={styles.askThinkingTag}>THINKING...</span> : null}
              <button
                type="button"
                style={styles.askButton}
                onClick={() => runAsk(askQuery)}
                disabled={!askQuery.trim() || agentStatus === 'thinking'}
              >
                ASK
              </button>
            </div>
          </div>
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
          </div>
        </section>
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
    flex: '0 0 44%',
    minHeight: '240px',
    maxHeight: '300px',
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
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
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
    flex: '1 1 auto',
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
    alignItems: 'center',
    gap: '5px',
    padding: '7px 8px',
    borderTop: '1px solid #1f3a1f',
    backgroundColor: '#0b120b'
  },
  askInput: {
    flex: '1 1 auto',
    minWidth: 0,
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    letterSpacing: '0.3px',
    color: '#f5f1dd',
    backgroundColor: '#0d130d',
    border: '1px solid #2f4a2f',
    borderRadius: '4px',
    padding: '6px 7px',
    outline: 'none'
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
  }
};
