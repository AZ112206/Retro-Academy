// HistoryTextbookLibrary.jsx — CRT shelf browser for the History & Social
// Studies textbooks. Mirrors ScienceTextbookLibrary's layout, styling and
// two-button workflow (OPEN TEXTBOOK / ⚡ BUILD ASSIGNMENT).
//
// Data-driven from historyConfig.js via historyData.js: adding a
// textbooks/history/<subject>/<track>/textbook.json automatically enables that
// card's two action buttons.

import { useMemo, useState } from 'react';

import TextbookView from '../TextbookView.jsx';
import HistoryAssessmentStudio from './HistoryAssessmentStudio.jsx';
import { HISTORY_COURSES } from './historyData.js';
import { HISTORY_GROUPS, HISTORY_TRACK_LABELS, groupHistoryCourses } from './historyConfig.js';
import { countChapters, countSections, flattenSections } from '../index.js';

const TRACK_FILTERS = ['all', 'standard', 'honors', 'advanced'];

function Chip({ active = false, onClick, children }) {
  return (
    <button
      type="button"
      style={{ ...styles.chip, ...(active ? styles.chipActive : {}) }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default function HistoryTextbookLibrary({
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  onBackToHub,
  onOpenTextbook,
  onBuildAssessment,
  onQueueOnDesk
}) {
  const courses = HISTORY_COURSES;

  const [groupFilter, setGroupFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('shelf');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const groupCounts = useMemo(() => {
    const counts = { all: courses.length };
    HISTORY_GROUPS.forEach((group) => {
      counts[group.id] = courses.filter((course) => course.group === group.id).length;
    });
    return counts;
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (groupFilter !== 'all' && course.group !== groupFilter) return false;
      if (trackFilter !== 'all' && course.track !== trackFilter) return false;
      if (!needle) return true;
      const haystack = [
        course.subject,
        course.group,
        course.groupTitle,
        course.track,
        course.unitNote,
        course.textbook?.title,
        course.textbook?.tagline,
        course.textbook?.edition,
        ...(flattenSections(course).flatMap((row) => [row.unit.title, row.chapter.title, row.section.title]))
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [courses, groupFilter, trackFilter, query]);

  const groupedCourses = useMemo(
    () => groupHistoryCourses(filteredCourses),
    [filteredCourses]
  );

  const openReader = (course) => {
    if (!course?.hasTextbook) return;
    if (onOpenTextbook) {
      onOpenTextbook(course);
      return;
    }
    setSelectedCourse(course);
    setView('reader');
  };

  const openAssessment = (course) => {
    if (!course?.hasTextbook) return;
    if (onBuildAssessment) {
      onBuildAssessment(course);
      return;
    }
    setSelectedCourse(course);
    setView('assessment');
  };

  if (view === 'reader' && selectedCourse) {
    return (
      <TextbookView
        schedule={schedule}
        activePeriod={activePeriod}
        library={[]}
        focus={{ subject: selectedCourse.subject, courseId: selectedCourse.courseId, course: selectedCourse }}
        budget={budget}
        schoolType={schoolType}
        onBackToHub={() => setView('shelf')}
        onBackToLibrary={() => setView('shelf')}
        onSaveToLibrary={onSaveToLibrary}
        onUseIn={() => {}}
        onToast={onToast}
      />
    );
  }

  if (view === 'assessment' && selectedCourse) {
    return (
      <HistoryAssessmentStudio
        subject={selectedCourse.subject}
        courseId={selectedCourse.courseId}
        course={selectedCourse}
        schedule={schedule}
        activePeriod={activePeriod}
        coursePeriod={coursePeriod}
        budget={budget}
        schoolType={schoolType}
        onSaveToLibrary={onSaveToLibrary}
        onQueueOnDesk={onQueueOnDesk}
        onToast={onToast}
        onClose={() => setView('shelf')}
      />
    );
  }

  return (
    <div className="no-scrollbar" style={styles.root}>
      <header style={styles.topBar}>
        <button type="button" style={styles.backButton} onClick={onBackToHub}>
          &larr; BACK TO STUDIO
        </button>
        <div style={styles.brandBlock}>
          <span style={styles.brandTitle}>HISTORY TEXTBOOK LIBRARY</span>
          <span style={styles.brandSub}>15 BOOKS · WORLD · U.S. · CIVICS · ECONOMICS</span>
        </div>
        <span style={styles.topHint}>
          {activePeriod ? `COURSE LINK · PERIOD ${activePeriod}` : 'COURSE LINK · NO ACTIVE PERIOD'}
        </span>
      </header>

      <div style={styles.body}>
        <div style={styles.filterRow}>
          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>COURSE</span>
            <div style={styles.chipRow}>
              <Chip active={groupFilter === 'all'} onClick={() => setGroupFilter('all')}>
                {`ALL (${groupCounts.all})`}
              </Chip>
              {HISTORY_GROUPS.map((group) => (
                <Chip
                  key={group.id}
                  active={groupFilter === group.id}
                  onClick={() => setGroupFilter(group.id)}
                >
                  {`${group.title} (${groupCounts[group.id]})`}
                </Chip>
              ))}
            </div>
          </div>

          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>TRACK</span>
            <div style={styles.chipRow}>
              {TRACK_FILTERS.map((track) => (
                <Chip
                  key={track}
                  active={trackFilter === track}
                  onClick={() => setTrackFilter(track)}
                >
                  {track === 'all' ? 'ALL TRACKS' : HISTORY_TRACK_LABELS[track]}
                </Chip>
              ))}
            </div>
          </div>

          <div style={styles.searchGroup}>
            <span style={styles.filterLabel}>SEARCH</span>
            <input
              type="text"
              style={styles.searchInput}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="FILTER BY TITLE, UNIT, OR KEYWORD"
              aria-label="Filter history textbooks"
            />
          </div>
        </div>

        {groupedCourses.map((group) => (
          <section key={group.id} style={styles.groupBlock}>
            <div style={styles.groupHead}>
              <span style={styles.groupTitle}>{group.title}</span>
              <span style={styles.groupMeta}>
                {`${group.unitCount} UNIT${group.unitCount === 1 ? '' : 'S'} · ${group.courses.length} TRACK${group.courses.length === 1 ? '' : 'S'}`}
              </span>
            </div>
            <div style={styles.grid}>
              {group.courses.map((course) => {
                const units = course.hasTextbook
                  ? (course.textbook?.units?.length || 0)
                  : course.unitCount;
                const chapters = countChapters(course);
                const sections = countSections(course);
                const figureCount = Object.keys(course.figures || {}).length;
                const disabled = !course.hasTextbook;
                return (
                  <div key={course.courseId} style={{ ...styles.card, ...(disabled ? styles.cardPending : {}) }}>
                    <div style={styles.cardTop}>
                      <span style={styles.subjectBadge}>{course.shortLabel}</span>
                      <span style={styles.trackBadge}>{HISTORY_TRACK_LABELS[course.track]}</span>
                    </div>
                    <div style={styles.cardTitle}>{course.textbook?.title}</div>
                    <div style={styles.cardTagline}>{course.textbook?.tagline || course.textbook?.edition}</div>
                    <div style={styles.cardStats}>
                      {course.hasTextbook
                        ? `${units} UNITS · ${chapters} CH. · ${sections} SEC.`
                        : `${units} UNITS · DATA PENDING`}
                    </div>
                    {course.unitNote ? (
                      <div style={styles.cardStats}>{course.unitNote}</div>
                    ) : null}
                    {course.hasTextbook ? (
                      <div style={styles.cardStats}>{`${figureCount} SOURCE MAPS`}</div>
                    ) : (
                      <div style={styles.cardPendingNote}>
                        {`COMING SOON — ADD ${course.dataFile.toUpperCase()}`}
                      </div>
                    )}
                    <div style={styles.cardActions}>
                      <button
                        type="button"
                        style={{ ...styles.openBtn, ...(disabled ? styles.btnDisabled : {}) }}
                        disabled={disabled}
                        title={disabled ? `Textbook data pending: ${course.dataFile}` : 'Open this textbook'}
                        onClick={() => openReader(course)}
                      >
                        OPEN TEXTBOOK
                      </button>
                      <button
                        type="button"
                        style={{ ...styles.buildBtn, ...(disabled ? styles.btnDisabled : {}) }}
                        disabled={disabled}
                        title={disabled ? `Textbook data pending: ${course.dataFile}` : 'Build an assignment from this textbook'}
                        onClick={() => openAssessment(course)}
                      >
                        ⚡ BUILD ASSIGNMENT
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {filteredCourses.length === 0 ? (
          <div style={styles.emptyHint}>NO HISTORY TEXTBOOKS MATCH THIS FILTER.</div>
        ) : null}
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
  topHint: {
    marginLeft: 'auto',
    color: '#7ca37f',
    fontSize: '0.52rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  body: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  filterRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'flex-end'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  filterLabel: {
    color: '#6f7f6f',
    fontSize: '0.5rem',
    fontWeight: 'bold',
    letterSpacing: '1.2px'
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px'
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
  searchGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flex: '1 1 220px',
    minWidth: '180px'
  },
  searchInput: {
    fontFamily: 'inherit',
    fontSize: '0.62rem',
    fontWeight: 'bold',
    color: '#f6d365',
    backgroundColor: '#0d130d',
    border: '1px solid #3a4a2a',
    borderRadius: '5px',
    padding: '8px 10px',
    outline: 'none',
    boxSizing: 'border-box',
    width: '100%'
  },
  groupBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  groupHead: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: '10px',
    borderBottom: '1px solid #252525',
    paddingBottom: '5px'
  },
  groupTitle: {
    color: '#f6d365',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1.6px'
  },
  groupMeta: {
    color: '#5e7e5e',
    fontSize: '0.5rem',
    letterSpacing: '1px',
    whiteSpace: 'nowrap'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '12px'
  },
  card: {
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  cardPending: {
    borderStyle: 'dashed',
    borderColor: '#2b3524'
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px'
  },
  subjectBadge: {
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    borderRadius: '999px',
    padding: '3px 8px',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  trackBadge: {
    color: '#f6d365',
    border: '1px solid #7a5f1d',
    borderRadius: '999px',
    padding: '3px 8px',
    fontSize: '0.52rem',
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  cardTitle: {
    color: '#f5f1dd',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    lineHeight: 1.2
  },
  cardTagline: {
    color: '#6f7f6f',
    fontSize: '0.58rem',
    letterSpacing: '0.5px',
    minHeight: '1.2em'
  },
  cardStats: {
    color: '#7ca37f',
    fontSize: '0.56rem',
    letterSpacing: '0.8px'
  },
  cardPendingNote: {
    color: '#f6d365',
    fontSize: '0.52rem',
    letterSpacing: '0.6px',
    wordBreak: 'break-word'
  },
  cardActions: {
    display: 'flex',
    gap: '6px',
    marginTop: '4px'
  },
  openBtn: {
    flex: 1,
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 8px',
    cursor: 'pointer'
  },
  buildBtn: {
    flex: 1,
    fontFamily: 'inherit',
    fontSize: '0.58rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#0c0c0c',
    backgroundColor: '#f6d365',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 8px',
    cursor: 'pointer'
  },
  btnDisabled: {
    backgroundColor: '#1c1c1c',
    color: '#555',
    border: '1px solid #2b2b2b',
    cursor: 'not-allowed',
    opacity: 0.85
  },
  emptyHint: {
    color: '#6f6f6f',
    fontSize: '0.62rem',
    fontStyle: 'italic',
    letterSpacing: '0.8px',
    textAlign: 'center',
    padding: '20px'
  }
};
