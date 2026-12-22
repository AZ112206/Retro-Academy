// SyllabusPreview.jsx — read-only student-facing syllabus sheet. Shares the
// modal frame and printed-sheet masthead with every Studio assignment preview.

import { LATE_WORK_OPTIONS, LETTER_ROWS, QUARTERS, weightFor } from './gradeCalculations';
import { schoolHeaderFromType } from '../consoleProfile';
import { syllabusTitleFor } from './syllabusPaper';
import PreviewModal from '../PreviewModal.jsx';
import PaperSheetHeader from '../studio/paperSheet.jsx';
import { paperSheetStyles } from '../studio/paperSheetStyles.js';

function policyText(policies = {}) {
  const option = LATE_WORK_OPTIONS.find((entry) => String(entry.value) === String(policies.lateWork));
  const late = policies.lateWork === 'custom'
    ? `${policies.latePercent ?? 15}%/day (custom)`
    : (option?.label || 'None');
  const drop = Number(policies.dropLowest) || 0;
  return {
    late,
    drop: drop === 0 ? 'None' : `Drop ${drop} lowest score${drop === 1 ? '' : 's'}`
  };
}

export default function SyllabusPreview({
  draft,
  periodLabel = '',
  schoolType = null,
  publishAllowed = true,
  onClose,
  onPublish
}) {
  const title = syllabusTitleFor(periodLabel);
  const header = schoolHeaderFromType(schoolType);
  const { late, drop } = policyText(draft.policies);
  const categories = draft.categories || [];

  return (
    <PreviewModal
      title="PREVIEW · STUDENT SYLLABUS SHEET"
      warn={!publishAllowed ? 'EVERY QUARTER (Q1-Q4) MUST TOTAL 100% TO PUBLISH' : null}
      publishLabel="PUBLISH SYLLABUS"
      publishDisabled={!publishAllowed}
      onPublish={onPublish}
      onClose={onClose}
    >
      <div style={paperSheetStyles.paper}>
        <PaperSheetHeader
          course={periodLabel ? periodLabel.toUpperCase() : 'COURSE SYLLABUS'}
          chips={[
            { label: 'Q1-Q4' },
            { label: `${categories.length} CATEGORIES` },
            { label: '2 PAGES' }
          ]}
          schoolType={schoolType}
          title={title}
          kindChip={`SYLLABUS · Q1-Q4 · ${categories.length} CATEGORIES`}
          directions="Grading categories, scale and classroom policies for this course. Keep this sheet in your binder."
        />

        <div style={styles.section}>
          <div style={styles.sectionHead}>CATEGORY WEIGHTS (Q1-Q4)</div>
          <div style={styles.weightTable}>
            <div style={{ ...styles.weightRow, ...styles.weightHead }}>
              <span style={styles.weightName}>CATEGORY</span>
              {QUARTERS.map((q) => <span key={q} style={styles.weightCell}>{`Q${q}`}</span>)}
            </div>
            {categories.map((cat) => (
              <div key={cat.id} style={styles.weightRow}>
                <span style={styles.weightName}>{cat.label || 'UNTITLED'}</span>
                {QUARTERS.map((q) => <span key={q} style={styles.weightCell}>{`${weightFor(cat, q)}%`}</span>)}
              </div>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHead}>GRADING SCALE (MINIMUM % FOR EACH LETTER)</div>
          <div style={styles.scaleGrid}>
            {LETTER_ROWS.map((row) => (
              <div key={row.letter} style={styles.scaleCell}>
                <span style={styles.scaleLetter}>{row.letter}</span>
                <span style={styles.scaleValue}>
                  {row.letter === 'F'
                    ? `below ${Math.max(0, Number(draft.cutoffs?.['D-'] ?? 60) - 1)}%`
                    : `${draft.cutoffs?.[row.letter] ?? row.defaultPct}%`}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHead}>CLASSROOM POLICIES</div>
          <div style={styles.policyRow}>
            <span style={styles.policyLabel}>LATE WORK PENALTY</span>
            <span>{late}</span>
          </div>
          <div style={styles.policyRow}>
            <span style={styles.policyLabel}>DROP LOWEST SCORE</span>
            <span>{drop}</span>
          </div>
        </div>

        <div style={styles.paperFooter}>{`${header} · PRINTED FROM THE TEACHER'S DESK`}</div>
      </div>
    </PreviewModal>
  );
}

const styles = {
  section: {
    marginTop: '14px'
  },
  sectionHead: {
    fontWeight: 'bold',
    fontSize: '0.72rem',
    letterSpacing: '2px',
    borderBottom: '2px solid #1c1c1c',
    paddingBottom: '4px',
    marginBottom: '8px'
  },
  weightTable: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  weightRow: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) repeat(4, 56px)',
    gap: '6px',
    alignItems: 'center',
    fontSize: '0.7rem',
    padding: '3px 4px',
    borderBottom: '1px dotted #aaa48f'
  },
  weightHead: {
    fontWeight: 'bold',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    borderBottom: '1px solid #1c1c1c'
  },
  weightName: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  weightCell: {
    textAlign: 'center'
  },
  scaleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '6px'
  },
  scaleCell: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
    border: '1px solid #8a8574',
    borderRadius: '3px',
    padding: '4px 7px',
    fontSize: '0.66rem'
  },
  scaleLetter: {
    fontWeight: 'bold'
  },
  scaleValue: {
    fontSize: '0.62rem'
  },
  policyRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    fontSize: '0.7rem',
    padding: '5px 2px',
    borderBottom: '1px dotted #aaa48f'
  },
  policyLabel: {
    fontWeight: 'bold',
    letterSpacing: '1px'
  },
  paperFooter: {
    textAlign: 'center',
    fontSize: '0.56rem',
    letterSpacing: '1px',
    marginTop: '18px',
    borderTop: '1px solid #1c1c1c',
    paddingTop: '6px'
  }
};
