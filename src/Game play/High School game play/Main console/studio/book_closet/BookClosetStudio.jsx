import { useEffect, useMemo, useRef, useState } from 'react';
import BookAssessmentStudio from './BookAssessmentStudio.jsx';
import indexData from './index.json' with { type: 'json' };
import poe from './books/edgar_allan_poe_stories.json' with { type: 'json' };
import odyssey from './books/the_odyssey.json' with { type: 'json' };
import rj from './books/romeo_and_juliet.json' with { type: 'json' };
import jh from './books/jekyll_and_hyde.json' with { type: 'json' };
import antigone from './books/antigone.json' with { type: 'json' };
import macbeth from './books/macbeth.json' with { type: 'json' };
import frankenstein from './books/frankenstein.json' with { type: 'json' };
import greatExpectations from './books/great_expectations.json' with { type: 'json' };
import frederickDouglass from './books/frederick_douglass.json' with { type: 'json' };
import ethanFrome from './books/ethan_frome.json' with { type: 'json' };
import theGreatGatsby from './books/the_great_gatsby.json' with { type: 'json' };
import theScarletLetter from './books/the_scarlet_letter.json' with { type: 'json' };
import theImportanceOfBeingEarnest from './books/the_importance_of_being_earnest.json' with { type: 'json' };
import prideAndPrejudice from './books/pride_and_prejudice.json' with { type: 'json' };
import hamlet from './books/hamlet.json' with { type: 'json' };
import asILayDying from './books/as_i_lay_dying.json' with { type: 'json' };

const BOOKS_BY_ID = {
  edgar_allan_poe_stories: poe,
  the_odyssey: odyssey,
  romeo_and_juliet: rj,
  jekyll_and_hyde: jh,
  antigone,
  macbeth,
  frankenstein,
  great_expectations: greatExpectations,
  frederick_douglass: frederickDouglass,
  ethan_frome: ethanFrome,
  the_great_gatsby: theGreatGatsby,
  the_scarlet_letter: theScarletLetter,
  the_importance_of_being_earnest: theImportanceOfBeingEarnest,
  pride_and_prejudice: prideAndPrejudice,
  hamlet,
  as_i_lay_dying: asILayDying
};

const GRADE_TABS = ['ALL', '9TH', '10TH', '11TH', '12TH'];

function gradeFromTab(tab) {
  return tab === 'ALL' ? null : Number(tab.replace('TH', ''));
}

function weightLabel(w) {
  if (!w) return 'LIGHT';
  const map = {
    'light': 'LIGHT',
    'medium-light': 'MEDIUM-LIGHT',
    'medium-heavy': 'MEDIUM-HEAVY',
    'heavy': 'HEAVY'
  };
  return map[w] || String(w).toUpperCase();
}

// Group units into collapsible act/chapter groups (like science textbooks)
function getUnitGroups(units, bookId) {
  if (!units || !units.length) return [];
  const groups = new Map();
  for (const u of units) {
    let groupKey = 'default';
    let groupLabel = 'ALL UNITS';
    const id = u.unitId || '';
    // Plays: act-N-scene-M
    const actMatch = id.match(/^act-(\d+)-scene-(\d+)$/);
    if (actMatch) {
      const actNum = parseInt(actMatch[1], 10);
      const roman = ['', 'I', 'II', 'III', 'IV', 'V'][actNum] || actNum;
      groupKey = `act-${actNum}`;
      groupLabel = `ACT ${roman}`;
    }
    // Plays: act-N (no scenes)
    else if (id.match(/^act-(\d+)$/)) {
      const actNum = parseInt(id.match(/^act-(\d+)$/)[1], 10);
      const roman = ['', 'I', 'II', 'III', 'IV', 'V'][actNum] || actNum;
      groupKey = `act-${actNum}`;
      groupLabel = `ACT ${roman}`;
    }
    // Odyssey: book-N
    else if (id.match(/^book-(\d+)$/)) {
      const bookNum = parseInt(id.match(/^book-(\d+)$/)[1], 10);
      groupKey = `book-${bookNum}`;
      groupLabel = `BOOK ${bookNum}`;
    }
    // Frankenstein: letter-N
    else if (id.match(/^letter-(\d+)$/)) {
      const letterNum = parseInt(id.match(/^letter-(\d+)$/)[1], 10);
      groupKey = `letter-${letterNum}`;
      groupLabel = `LETTER ${letterNum}`;
    }
    // As I Lay Dying: section-N (group into sets of 10)
    else if (id.match(/^section-(\d+)$/)) {
      const secNum = parseInt(id.match(/^section-(\d+)$/)[1], 10);
      const groupStart = Math.floor((secNum - 1) / 10) * 10 + 1;
      const groupEnd = groupStart + 9;
      groupKey = `sections-${groupStart}-${groupEnd}`;
      groupLabel = `SECTIONS ${groupStart}–${groupEnd}`;
    }
    // Frankenstein / novels: chapter-N
    else if (id.match(/^chapter-(\d+)$/)) {
      const chNum = parseInt(id.match(/^chapter-(\d+)$/)[1], 10);
      const groupStart = Math.floor((chNum - 1) / 10) * 10 + 1;
      const groupEnd = groupStart + 9;
      groupKey = `chapters-${groupStart}-${groupEnd}`;
      groupLabel = `CHAPTERS ${groupStart}–${groupEnd}`;
    }
    // Antigone: all scenes under one group
    const antigoneIds = ['prologue-parodos', 'scene-1-2', 'scene-3-4', 'scene-5-exodos'];
    if (antigoneIds.includes(id)) {
      groupKey = 'antigone-scenes';
      groupLabel = 'SCENES';
    }
    // Poe stories: all under one group
    const poeIds = ['tell-tale-heart', 'cask-amontillado', 'the-raven'];
    if (poeIds.includes(id)) {
      groupKey = 'poe-stories';
      groupLabel = 'STORIES';
    }
    if (!groups.has(groupKey)) {
      groups.set(groupKey, { key: groupKey, label: groupLabel, units: [] });
    }
    groups.get(groupKey).units.push(u);
  }
  return Array.from(groups.values());
}

function Chip({ active = false, disabled = false, onClick, children, title }) {
  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      style={{
        ...styles.chip,
        ...(active ? styles.chipActive : {}),
        ...(disabled ? styles.chipDisabled : {})
      }}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
}

export default function BookClosetStudio({
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  onBackToHub,
  onSendToVocabLists = null,
  openDoc = null
}) {
  const [gradeTab, setGradeTab] = useState('ALL');
  const [view, setView] = useState('shelf'); // 'shelf' | 'desk'
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const [checkedOut, setCheckedOut] = useState(0);
  const [mode, setMode] = useState('in-class');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [period, setPeriod] = useState(activePeriod ?? coursePeriod ?? null);

  // Desk-view UI state
  const [sideMode, setSideMode] = useState('chapters'); // 'chapters' | 'agent'
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());
  const [groupsInitialized, setGroupsInitialized] = useState(false);
  const [rightTab, setRightTab] = useState('fulltext'); // 'fulltext' | 'notes'
  const [loadedText, setLoadedText] = useState(null); // string | null
  const [textLoading, setTextLoading] = useState(false);
  const [textError, setTextError] = useState(null);
  const [agentInput, setAgentInput] = useState('');
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentDoc, setAssessmentDoc] = useState(null);

  const allBooks = indexData.books || [];

  const filteredBooks = useMemo(() => {
    const grade = gradeFromTab(gradeTab);
    if (grade === null) return allBooks;
    return allBooks.filter((b) => b.grade === grade);
  }, [allBooks, gradeTab]);

  const selectedBook = selectedBookId ? (BOOKS_BY_ID[selectedBookId] || null) : null;
  const selectedUnit = selectedBook?.units?.find((u) => u.unitId === selectedUnitId) || null;

  // Auto-select first unit when opening a book
  useEffect(() => {
    if (selectedBook && !selectedUnitId && selectedBook.units?.length) {
      setSelectedUnitId(selectedBook.units[0].unitId);
    }
  }, [selectedBook, selectedUnitId]);

  // Reset desk state when book changes
  useEffect(() => {
    if (selectedBook) {
      setSideMode('chapters');
      setRightTab('fulltext');
      setLoadedText(null);
      setTextError(null);
      setDrawerOpen(false);
    }
  }, [selectedBookId]);

  // Reopen a saved book assessment from the Saved Library
  useEffect(() => {
    const saved = openDoc?.doc?.bookAssessment;
    if (!openDoc || (openDoc.toolKey !== 'book_assessment' && !saved)) return;
    if (!saved?.bookId) return;
    setSelectedBookId(saved.bookId);
    const book = BOOKS_BY_ID[saved.bookId];
    setSelectedUnitId(saved.selectedUnitId ?? book?.units?.[0]?.unitId ?? null);
    setExpandedGroups(new Set());
    setGroupsInitialized(false);
    setView('desk');
    setAssessmentDoc(openDoc);
    setShowAssessment(true);
  }, [openDoc?.id]);

  const openAssessmentBuilder = () => {
    setAssessmentDoc(null);
    setShowAssessment(true);
  };

  const closeAssessmentBuilder = () => {
    setShowAssessment(false);
    setAssessmentDoc(null);
  };

  // Lazy-load full text when unit or tab changes
  useEffect(() => {
    if (!selectedUnit || rightTab !== 'fulltext') return;
    const url = selectedUnit.textFile;
    if (!url) { setLoadedText(null); setTextError('No text file registered for this unit.'); return; }
    let cancelled = false;
    setTextLoading(true);
    setTextError(null);
    setLoadedText(null);
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((t) => {
        if (cancelled) return;
        setLoadedText(t);
        setTextLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setTextError(`Failed to load text: ${e.message}`);
        setTextLoading(false);
      });
    return () => { cancelled = true; };
  }, [selectedUnit, rightTab]);

  const handleOpenBook = (bookId) => {
    setSelectedBookId(bookId);
    setSelectedUnitId(null);
    setCheckedOut(0);
    setMode('in-class');
    setDrawerOpen(false);
    setExpandedGroups(new Set());
    setGroupsInitialized(false);
    setView('desk');
  };

  const handleCheckout = (periodValue, modeValue, count) => {
    setCheckedOut(count);
    setMode(modeValue);
    setPeriod(periodValue);
    setDrawerOpen(false);
    if (onToast) onToast(`CHECKED OUT ${count} COPIES · PERIOD ${periodValue} · ${modeValue.toUpperCase()}`);
  };

  const handleSendToVocab = (bookId, unitId, vocab) => {
    if (onSendToVocabLists) {
      onSendToVocabLists(bookId, unitId, vocab);
    }
  };

  const availableCopies = selectedBook ? (selectedBook.totalCopies - checkedOut) : 0;

  // ---- Shelf view ----
  if (view === 'shelf') {
    return (
      <div className="no-scrollbar" style={styles.root}>
        <header style={styles.topBar}>
          <button type="button" style={styles.backButton} onClick={onBackToHub}>
            &larr; BACK TO STUDIO
          </button>
          <div style={styles.brandBlock}>
            <span style={styles.brandTitle}>BOOK CLOSET</span>
            <span style={styles.brandSub}>ENGLISH EXCLUSIVE · PUBLIC-DOMAIN CLASSICS · DESK COPIES</span>
          </div>
          <span style={styles.topHint}>RETRO-ACADEMY · SHELF VIEW</span>
        </header>

        <div style={styles.shelfBody}>
          <div style={styles.gradeTabs}>
            {GRADE_TABS.map((g) => (
              <Chip key={g} active={gradeTab === g} onClick={() => setGradeTab(g)}>
                {g === 'ALL' ? 'ALL GRADES' : `${g.replace('TH', '')}TH GRADE`}
              </Chip>
            ))}
          </div>
          <div style={{marginBottom: '12px'}}>
            <label style={styles.selectLabel}>QUICK SELECT BOOK</label>
            <select
              style={styles.selectField}
              value=""
              onChange={(e) => {
                if (e.target.value) handleOpenBook(e.target.value);
              }}
            >
              <option value="" style={{color: '#6f7f6f'}}>SELECT A BOOK TO OPEN</option>
              {allBooks.filter(b => b.status === 'ready').map((b) => (
                <option key={b.id} value={b.id} style={{color: '#f6d365'}}>{b.title} ({b.grade}th Grade)</option>
              ))}
            </select>
          </div>

          <div style={styles.shelfGrid}>
            {filteredBooks.map((book) => (
              <div key={book.id} style={styles.bookCard}>
                <div style={styles.cardTop}>
                  <span style={{ ...styles.weightBadge, ...styles['w_' + (book.weight || 'light').replace('-', '_')] }}>
                    {weightLabel(book.weight)}
                  </span>
                  <span style={styles.copiesBadge}>{book.totalCopies} / {book.totalCopies} COPIES</span>
                </div>
                <div style={styles.cardTitle}>{book.title}</div>
                <div style={styles.cardMeta}>{book.author} · {book.year}</div>
                {book.status === 'ready' ? (
                  <button type="button" style={styles.openBtn} onClick={() => handleOpenBook(book.id)}>
                    OPEN DESK COPY
                  </button>
                ) : (
                  <div style={styles.stubLabel}>COMING NEXT</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- Book Assessment Studio view ----
  if (showAssessment && selectedBook) {
    return (
      <BookAssessmentStudio
        bookId={selectedBookId}
        bookTitle={selectedBook.title}
        selectedUnitId={selectedUnitId}
        units={selectedBook.units || []}
        onClose={closeAssessmentBuilder}
        schedule={schedule}
        activePeriod={activePeriod}
        coursePeriod={coursePeriod}
        budget={budget}
        schoolType={schoolType}
        onSaveToLibrary={onSaveToLibrary}
        onToast={onToast}
        openDoc={assessmentDoc}
      />
    );
  }

  // ---- Desk copy view ----
  if (view === 'desk' && selectedBook) {
    const book = selectedBook;
    const units = book.units || [];
  const groups = getUnitGroups(units, book.id);

  // Auto-expand first group on first render only
  if (!groupsInitialized && groups.length > 0 && expandedGroups.size === 0) {
    setExpandedGroups(new Set([groups[0].key]));
    setGroupsInitialized(true);
  }

    return (
      <div className="no-scrollbar" style={styles.root}>
        {/* Top bar */}
        <header style={styles.topBar}>
          <button type="button" style={styles.backButton} onClick={() => setView('shelf')}>
            &larr; BACK TO SHELF
          </button>
          <div style={styles.brandBlock}>
            <span style={styles.brandTitle}>{book.title.toUpperCase()}</span>
            <span style={styles.brandSub}>{book.author} · {book.year} · {book.type?.toUpperCase() || 'BOOK'}</span>
          </div>
          <span style={{ ...styles.weightBadge, ...styles['w_' + (book.weight || 'light').replace('-', '_')], marginRight: '6px' }}>
            {weightLabel(book.weight)}
          </span>
          <span style={styles.topHint}>{`${availableCopies} OF ${book.totalCopies} AVAILABLE`}</span>
          <select
            style={styles.selectField}
            value={selectedBookId ?? ''}
            onChange={(e) => {
              if (e.target.value) {
                handleOpenBook(e.target.value);
              }
            }}
          >
            <option value="" style={{color: '#6f7f6f'}}>SWITCH BOOK</option>
            {allBooks.filter(b => b.status === 'ready').map((b) => (
              <option key={b.id} value={b.id} style={{color: '#f6d365'}}>{b.title}</option>
            ))}
          </select>
          <button type="button" style={styles.checkoutBtn} onClick={() => setDrawerOpen((o) => !o)}>
            {drawerOpen ? 'CLOSE CHECK OUT' : 'CHECK OUT'}
          </button>
          <button type="button" style={{...styles.checkoutBtn, backgroundColor: '#39FF14', color: '#0c0c0c'}} onClick={openAssessmentBuilder}>
            MAKE QUIZ / TEST / HW
          </button>
        </header>

        {/* Sign-out drawer */}
        {drawerOpen && (
          <div style={styles.drawer}>
            <div style={styles.drawerTitle}>SIGN-OUT SHEET</div>
            <div style={styles.drawerForm}>
              <div style={styles.fieldBlock}>
                <label style={styles.fieldLabel}>PERIOD</label>
                <select
                  style={styles.select}
                  value={period ?? ''}
                  onChange={(e) => setPeriod(e.target.value === '' ? null : Number(e.target.value))}
                >
                  <option value="">SELECT PERIOD</option>
                  {(Array.isArray(schedule) ? schedule : []).map((e) => (
                    <option key={e.period} value={e.period}>{e.label.replace('—', '-')} (P{e.period})</option>
                  ))}
                </select>
              </div>
              <div style={styles.fieldBlock}>
                <label style={styles.fieldLabel}>MODE</label>
                <div style={styles.chipRow}>
                  <Chip active={mode === 'in-class'} onClick={() => setMode('in-class')}>IN-CLASS READING</Chip>
                  <Chip active={mode === 'homework'} onClick={() => setMode('homework')}>HOMEWORK MODE</Chip>
                </div>
              </div>
              <div style={styles.fieldBlock}>
                <label style={styles.fieldLabel}>COPIES CHECKED OUT</label>
                <select
                  style={styles.select}
                  value={checkedOut}
                  onChange={(e) => setCheckedOut(Number(e.target.value) || 0)}
                >
                  {Array.from({ length: book.totalCopies + 1 }, (_, i) => i).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <button type="button" style={styles.submitBtn} onClick={() => handleCheckout(period, mode, checkedOut)}>
                SIGN OUT &amp; CLOSE
              </button>
            </div>
          </div>
        )}

        {/* Two-column body */}
        <div style={styles.body}>
          {/* Left sidebar */}
          <aside className="no-scrollbar" style={styles.sidebar}>
            <div style={styles.sideToggle}>
              <Chip active={sideMode === 'chapters'} onClick={() => setSideMode('chapters')}>CHAPTERS</Chip>
              <button type="button" style={{...styles.chip, color: '#f6d365', backgroundColor: '#1a1608', border: '1px dashed #7a5f1d', fontWeight: 'bold'}} onClick={openAssessmentBuilder}>
                MAKE QUIZ / TEST / HW
              </button>
              <Chip active={sideMode === 'agent'} onClick={() => setSideMode('agent')}>AI AGENT</Chip>
            </div>

            {sideMode === 'chapters' && (
              <div style={styles.sideContent}>
                <div style={styles.sideLabel}>UNITS · STORIES · ACTS</div>
                <div style={styles.unitList}>
                  {groups.map((g) => (
                    <div key={g.key} style={{marginBottom: '4px'}}>
                      <button
                        type="button"
                        style={{
                          ...styles.unitTab,
                          ...(expandedGroups.has(g.key) ? styles.unitTabActive : {})
                        }}
                        onClick={() => setExpandedGroups((existing) => {
                          const next = new Set(existing);
                          if (next.has(g.key)) next.delete(g.key);
                          else next.add(g.key);
                          return next;
                        })}
                      >
                        <span style={{marginRight: '6px'}}>{expandedGroups.has(g.key) ? '▾' : '▸'}</span>
                        {g.label} ({g.units.length})
                      </button>
                      {expandedGroups.has(g.key) && (
                        <div style={{marginLeft: '16px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '4px'}}>
                          {g.units.map((u) => (
                            <button
                              key={u.unitId}
                              type="button"
                              style={{
                                ...styles.unitTab,
                                ...(selectedUnitId === u.unitId ? styles.unitTabActive : {}),
                                fontSize: '0.56rem'
                              }}
                              onClick={() => setSelectedUnitId(u.unitId)}
                            >
                              {u.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {units.length === 0 && (
                  <div style={styles.emptyHint}>NO UNITS REGISTERED</div>
                )}
              </div>
            )}

            {sideMode === 'agent' && (
              <div style={styles.agentPanel}>
                <div style={styles.agentGreeting}>
                  ASK THE BOOK — scoped to {book.title} {selectedUnit ? `· ${selectedUnit.label}` : ''}.
                </div>
                <div style={styles.agentChips}>
                  <Chip onClick={() => setAgentInput('Lesson Hook')}>Lesson Hook</Chip>
                  <Chip onClick={() => setAgentInput('Quiz Questions')}>Quiz Questions</Chip>
                  <Chip onClick={() => setAgentInput('Hard Vocab')}>Hard Vocab</Chip>
                </div>
                <input
                  type="text"
                  style={styles.agentInput}
                  placeholder="Ask about this book or unit..."
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                />
                <div style={styles.agentNote}>CONNECT TO LLM SERVICE TO ENABLE CHAT.</div>
              </div>
            )}

            {/* Pinned SEND TO VOCAB LISTS at bottom of sidebar */}
            <div style={styles.sideFooter}>
              <button
                type="button"
                style={{
                  ...styles.sendBtn,
                  ...(!selectedUnit ? styles.sendBtnDisabled : {})
                }}
                disabled={!selectedUnit}
                onClick={() => handleSendToVocab(book.id, selectedUnit?.unitId, selectedUnit?.vocab || [])}
              >
                SEND TO VOCAB LISTS
              </button>
              {!selectedUnit && (
                <div style={styles.sendHint}>SELECT A UNIT FIRST</div>
              )}
            </div>
          </aside>

          {/* Right panel */}
          <main className="no-scrollbar" style={styles.rightPanel}>
            <div style={styles.rightToggle}>
              <Chip active={rightTab === 'fulltext'} onClick={() => setRightTab('fulltext')}>FULL TEXT</Chip>
              <Chip active={rightTab === 'notes'} onClick={() => setRightTab('notes')}>TEACHER NOTES</Chip>
            </div>

            {rightTab === 'fulltext' && (
              <div style={styles.textPane}>
                {textLoading && <div style={styles.loadingHint}>LOADING FULL TEXT...</div>}
                {textError && <div style={styles.errorHint}>{textError}</div>}
                {!textLoading && !textError && loadedText && (
                  <article style={styles.bookText}>
                    {loadedText.split(/\n\s*\n/).map((para, i) => {
                      const trimmed = para.trim();
                      if (!trimmed) return null;
                      return <p key={i} style={styles.paragraph}>{trimmed}</p>;
                    })}
                  </article>
                )}
                {!textLoading && !textError && !loadedText && (
                  <div style={styles.emptyHint}>SELECT A UNIT TO READ THE FULL TEXT</div>
                )}
              </div>
            )}

            {rightTab === 'notes' && selectedUnit && (
              <div style={styles.notesPane}>
                <div style={styles.notesTitle}>{selectedUnit.label}</div>
                <div style={styles.pacingBadge}>PACING: {selectedUnit.pacing?.toUpperCase() || '—'}</div>
                <div style={styles.unitSummary}>{selectedUnit.summary}</div>

                <div style={styles.sectionBlock}>
                  <div style={styles.sectionLabel}>KEY CHARACTERS</div>
                  <div style={styles.tagRow}>
                    {(selectedUnit.keyCharacters || []).map((c) => (
                      <span key={c} style={styles.charTag}>{c}</span>
                    ))}
                  </div>
                </div>

                <div style={styles.sectionBlock}>
                  <div style={styles.sectionLabel}>KEY QUOTES</div>
                  <div style={styles.quotesList}>
                    {(selectedUnit.keyQuotes || []).map((q, i) => (
                      <div key={i} style={styles.quoteItem}>
                        <span style={styles.quoteSpeaker}>{q.speaker || '—'}:</span> {q.text}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={styles.sectionBlock}>
                  <div style={styles.sectionLabel}>VOCAB POOL · {selectedUnit.vocab?.length || 0} TERMS</div>
                  <div style={styles.tagRow}>
                    {(selectedUnit.vocab || []).map((v) => (
                      <span key={v.word} style={styles.vocabTag}>{v.word}</span>
                    ))}
                  </div>
                </div>

                {selectedUnit.suggestedHomework && (
                  <div style={styles.sectionBlock}>
                    <div style={styles.sectionLabel}>SUGGESTED HOMEWORK</div>
                    <div style={styles.hwText}>{selectedUnit.suggestedHomework}</div>
                  </div>
                )}
              </div>
            )}

            {rightTab === 'notes' && !selectedUnit && (
              <div style={styles.emptyHint}>SELECT A UNIT TO VIEW TEACHER NOTES</div>
            )}
          </main>
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onBackToHub}>
          &larr; BACK TO STUDIO
        </button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>BOOK CLOSET</span>
        </div>
      </header>
      <div style={styles.emptyState}>BOOK CLOSET</div>
    </div>
  );
}

// ---------------------------------------------------------------------------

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
  topHint: {
    marginLeft: 'auto',
    color: '#7ca37f',
    fontSize: '0.52rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  weightBadge: {
    fontFamily: 'inherit',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    borderRadius: '999px',
    padding: '3px 8px',
    whiteSpace: 'nowrap'
  },
  w_light: { color: '#0c0c0c', backgroundColor: '#39FF14', border: '1px solid #39FF14' },
  w_medium_light: { color: '#0c0c0c', backgroundColor: '#9acb92', border: '1px solid #9acb92' },
  w_medium_heavy: { color: '#0c0c0c', backgroundColor: '#f6d365', border: '1px solid #f6d365' },
  w_heavy: { color: '#fff', backgroundColor: '#ff5a5a', border: '1px solid #ff5a5a' },
  checkoutBtn: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 12px',
    cursor: 'pointer'
  },
  drawer: {
    flexShrink: 0,
    backgroundColor: '#131313',
    border: '1px solid #3a4a2a',
    borderRadius: '8px',
    padding: '12px',
    margin: '8px 12px 0'
  },
  drawerTitle: {
    color: '#39FF14',
    fontSize: '0.7rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    marginBottom: '8px'
  },
  drawerForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  fieldBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  fieldLabel: {
    color: '#6f7f6f',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px'
  },
  select: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '7px 8px',
    cursor: 'pointer',
    width: '100%',
    boxSizing: 'border-box'
  },
  selectLabel: {
    color: '#6f7f6f',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    display: 'block',
    marginBottom: '4px',
    textTransform: 'uppercase'
  },
  selectField: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '8px 10px',
    cursor: 'pointer',
    maxWidth: '260px',
    boxSizing: 'border-box',
    outline: 'none',
    textAlign: 'left'
  },
  submitBtn: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  body: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    gap: '0',
    overflow: 'hidden'
  },
  sidebar: {
    width: '280px',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    padding: '12px',
    borderRight: '1px solid #252525',
    backgroundColor: '#0d0d0d',
    overflowY: 'auto'
  },
  sideToggle: {
    display: 'flex',
    gap: '6px',
    flexShrink: 0
  },
  sideContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  },
  sideLabel: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px'
  },
  unitList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  unitTab: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    color: '#888',
    backgroundColor: '#111',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '8px 10px',
    cursor: 'pointer',
    textAlign: 'left',
    width: '100%'
  },
  unitTabActive: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderColor: '#39FF14',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  sideFooter: {
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingTop: '8px',
    borderTop: '1px solid #252525'
  },
  sendBtn: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)',
    width: '100%'
  },
  sendBtnDisabled: {
    backgroundColor: '#333',
    color: '#777',
    cursor: 'not-allowed',
    boxShadow: 'none'
  },
  sendHint: {
    color: '#6f6f6f',
    fontSize: '0.54rem',
    fontStyle: 'italic',
    letterSpacing: '0.8px',
    textAlign: 'center'
  },
  agentPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flex: 1
  },
  agentGreeting: {
    color: '#9acb92',
    fontSize: '0.62rem',
    lineHeight: 1.5,
    letterSpacing: '0.5px',
    padding: '8px',
    backgroundColor: '#121a12',
    border: '1px solid #2f4a2f',
    borderRadius: '6px'
  },
  agentChips: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  agentInput: {
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f4a2f',
    borderRadius: '5px',
    padding: '8px',
    outline: 'none',
    width: '100%'
  },
  agentNote: {
    color: '#6f6f6f',
    fontSize: '0.5rem',
    fontStyle: 'italic',
    letterSpacing: '0.8px',
    textAlign: 'center'
  },
  rightPanel: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '12px',
    overflowY: 'auto'
  },
  rightToggle: {
    display: 'flex',
    gap: '6px',
    flexShrink: 0
  },
  textPane: {
    flex: 1,
    minHeight: 0
  },
  loadingHint: {
    color: '#7ca37f',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    textAlign: 'center',
    padding: '20px'
  },
  errorHint: {
    color: '#ff5a5a',
    fontSize: '0.62rem',
    letterSpacing: '0.8px',
    textAlign: 'center',
    padding: '20px'
  },
  bookText: {
    fontFamily: 'Georgia, "Times New Roman", serif',
    color: '#e8e4d8',
    fontSize: '1.05rem',
    lineHeight: 1.75,
    letterSpacing: '0.2px',
    maxWidth: '720px',
    margin: '0 auto',
    padding: '8px 4px'
  },
  paragraph: {
    margin: '0 0 1.1em 0',
    textIndent: '1.5em'
  },
  notesPane: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  notesTitle: {
    color: '#f5f1dd',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px'
  },
  pacingBadge: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#9acb92',
    borderRadius: '999px',
    padding: '3px 8px',
    alignSelf: 'flex-start'
  },
  unitSummary: {
    color: '#cfcfcf',
    fontSize: '0.72rem',
    lineHeight: 1.6,
    letterSpacing: '0.3px'
  },
  sectionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  sectionLabel: {
    color: '#39FF14',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px'
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  charTag: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    color: '#9acb92',
    backgroundColor: '#121a12',
    border: '1px solid #2f4a2f',
    borderRadius: '999px',
    padding: '3px 8px'
  },
  quotesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  quoteItem: {
    color: '#cfcfcf',
    fontSize: '0.66rem',
    lineHeight: 1.5,
    letterSpacing: '0.3px',
    padding: '8px 10px',
    backgroundColor: '#141414',
    border: '1px solid #2b2b2b',
    borderRadius: '6px'
  },
  quoteSpeaker: {
    color: '#f6d365',
    fontWeight: 'bold'
  },
  vocabTag: {
    fontFamily: 'inherit',
    fontSize: '0.56rem',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '999px',
    padding: '3px 8px'
  },
  hwText: {
    color: '#cfcfcf',
    fontSize: '0.66rem',
    lineHeight: 1.5
  },
  emptyHint: {
    color: '#6f6f6f',
    fontSize: '0.62rem',
    fontStyle: 'italic',
    letterSpacing: '0.8px',
    textAlign: 'center',
    padding: '20px'
  },
  emptyState: {
    color: '#6f6f6f',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    textAlign: 'center',
    padding: '40px 20px'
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
  chipDisabled: {
    color: '#4a4a4a',
    backgroundColor: '#0c0c0c',
    borderColor: '#1f1f1f',
    cursor: 'not-allowed',
    opacity: 0.8
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '4px'
  },
  shelfBody: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  gradeTabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
  },
  shelfGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
    gap: '12px'
  },
  bookCard: {
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px'
  },
  copiesBadge: {
    color: '#7ca37f',
    fontSize: '0.5rem',
    letterSpacing: '0.8px',
    whiteSpace: 'nowrap'
  },
  cardTitle: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    lineHeight: 1.2,
    minHeight: '2.4em'
  },
  cardMeta: {
    color: '#6f7f6f',
    fontSize: '0.58rem',
    letterSpacing: '0.5px'
  },
  openBtn: {
    fontFamily: 'inherit',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer',
    marginTop: '4px',
    boxShadow: '0 0 8px rgba(57, 255, 20, 0.3)'
  },
  stubLabel: {
    color: '#6f6f6f',
    fontSize: '0.58rem',
    fontStyle: 'italic',
    letterSpacing: '1px',
    marginTop: '4px',
    textAlign: 'center',
    padding: '7px 10px',
    border: '1px dashed #2b2b2b',
    borderRadius: '6px'
  }
};

