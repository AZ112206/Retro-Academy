// ScienceTextbookLibrary.jsx — CRT shelf browser for the 9 Science textbooks.
// Mirrors BookClosetStudio's shelf view, but every card launches either the
// TEXTBOOK reader (TextbookView.jsx) or the Science Assessment Builder
// (ScienceAssessmentStudio.jsx).

import { useMemo, useState } from 'react';

import TextbookView from '../TextbookView.jsx';
import ScienceAssessmentStudio from './ScienceAssessmentStudio.jsx';
import { listTextbookCourses, countChapters, countSections, flattenSections } from '../index.js';

const SUBJECTS = ['biology', 'chemistry', 'physics'];

function trackFromCourse(course) {
  return String(course?.courseId || '').split('-').pop() || 'standard';
}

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

export default function ScienceTextbookLibrary({
  schedule = [],
  activePeriod = null,
  coursePeriod = null,
  budget = 500,
  schoolType = null,
  onSaveToLibrary,
  onToast,
  onBackToHub,
  onOpenTextbook,
  onBuildAssessment
}) {
  const courses = useMemo(
    () => listTextbookCourses().filter((course) => SUBJECTS.includes(course.subject)),
    []
  );

  const [subjectFilter, setSubjectFilter] = useState('all');
  const [trackFilter, setTrackFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [view, setView] = useState('shelf');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const subjectCounts = useMemo(() => {
    const counts = { all: courses.length };
    SUBJECTS.forEach((subject) => {
      counts[subject] = courses.filter((course) => course.subject === subject).length;
    });
    return counts;
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (subjectFilter !== 'all' && course.subject !== subjectFilter) return false;
      const track = trackFromCourse(course);
      if (trackFilter !== 'all' && track !== trackFilter) return false;
      if (!needle) return true;
      const haystack = [
        course.subject,
        track,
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
  }, [courses, subjectFilter, trackFilter, query]);

  const openReader = (course) => {
    if (onOpenTextbook) {
      onOpenTextbook(course);
      return;
    }
    setSelectedCourse(course);
    setView('reader');
  };

  const openAssessment = (course) => {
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
        focus={{ subject: selectedCourse.subject, courseId: selectedCourse.courseId }}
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
      <ScienceAssessmentStudio
        subject={selectedCourse.subject}
        courseId={selectedCourse.courseId}
        course={selectedCourse}
        schedule={schedule}
        activePeriod={activePeriod}
        coursePeriod={coursePeriod}
        budget={budget}
        schoolType={schoolType}
        onSaveToLibrary={onSaveToLibrary}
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
          <span style={styles.brandTitle}>SCIENCE TEXTBOOK LIBRARY</span>
          <span style={styles.brandSub}>9 BOOKS · PHYSICS · CHEMISTRY · BIOLOGY</span>
        </div>
        <span style={styles.topHint}>
          {activePeriod ? `COURSE LINK · PERIOD ${activePeriod}` : 'COURSE LINK · NO ACTIVE PERIOD'}
        </span>
      </header>

      <div style={styles.body}>
        <div style={styles.filterRow}>
          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>SUBJECT</span>
            <div style={styles.chipRow}>
              <Chip active={subjectFilter === 'all'} onClick={() => setSubjectFilter('all')}>
                {`ALL (${subjectCounts.all})`}
              </Chip>
              {SUBJECTS.map((subject) => (
                <Chip
                  key={subject}
                  active={subjectFilter === subject}
                  onClick={() => setSubjectFilter(subject)}
                >
                  {`${subject.toUpperCase()} (${subjectCounts[subject]})`}
                </Chip>
              ))}
            </div>
          </div>

          <div style={styles.filterGroup}>
            <span style={styles.filterLabel}>TRACK</span>
            <div style={styles.chipRow}>
              {['all', 'standard', 'honors', 'advanced'].map((track) => (
                <Chip
                  key={track}
                  active={trackFilter === track}
                  onClick={() => setTrackFilter(track)}
                >
                  {track === 'all' ? 'ALL TRACKS' : track.toUpperCase()}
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
              aria-label="Filter science textbooks"
            />
          </div>
        </div>

        <div style={styles.grid}>
          {filteredCourses.map((course) => {
            const track = trackFromCourse(course);
            const units = course.textbook?.units?.length || 0;
            const chapters = countChapters(course);
            const sections = countSections(course);
            const figureCount = Object.keys(course.figures || {}).length;
            return (
              <div key={course.courseId} style={styles.card}>
                <div style={styles.cardTop}>
                  <span style={styles.subjectBadge}>{course.subject.toUpperCase()}</span>
                  <span style={styles.trackBadge}>{track.toUpperCase()}</span>
                </div>
                <div style={styles.cardTitle}>{course.textbook?.title}</div>
                <div style={styles.cardTagline}>{course.textbook?.tagline || course.textbook?.edition}</div>
                <div style={styles.cardStats}>
                  {`${units} UNITS · ${chapters} CH. · ${sections} SEC.`}
                </div>
                <div style={styles.cardStats}>{`${figureCount} SVG DIAGRAMS`}</div>
                <div style={styles.cardActions}>
                  <button type="button" style={styles.openBtn} onClick={() => openReader(course)}>
                    OPEN TEXTBOOK
                  </button>
                  <button type="button" style={styles.buildBtn} onClick={() => openAssessment(course)}>
                    ⚡ BUILD TEST / QUIZ
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCourses.length === 0 ? (
          <div style={styles.emptyHint}>NO SCIENCE TEXTBOOKS MATCH THIS FILTER.</div>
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
    gap: '12px'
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
  emptyHint: {
    color: '#6f6f6f',
    fontSize: '0.62rem',
    fontStyle: 'italic',
    letterSpacing: '0.8px',
    textAlign: 'center',
    padding: '20px'
  }
};
