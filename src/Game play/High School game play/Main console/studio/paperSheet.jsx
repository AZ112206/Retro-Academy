// paperSheet.jsx — the single school-paper sheet header shared by Studio's
// assignment previews (quiz / test / hw / handout) and the Syllabus Maker's
// read-only preview. Both previews must look like the same printed sheet.

import { schoolHeaderFromType } from '../consoleProfile.js';
import { paperSheetStyles as styles } from './paperSheetStyles.js';

/**
 * Shared printed-sheet masthead: page-head chips, school name, NAME/DATE/PERIOD
 * line, underlined title, kind line and directions. `title` and `directions`
 * accept either plain text or editable nodes (Studio's inline editor).
 */
export default function PaperSheetHeader({
  course = 'GENERAL ACADEMIC',
  chips = [],
  showPageHead = true,
  showSchool = true,
  showNameLine = true,
  showBodyHead = true,
  schoolType = null,
  title = null,
  kindChip = null,
  directions = null
}) {
  return (
    <>
      {showPageHead && (
        <div style={styles.paperPageHead}>
          <span style={styles.paperPageCourse}>{course}</span>
          {chips.map((chip, index) => (
            <span
              key={`${chip.label}_${index}`}
              style={{
                ...styles.paperPageChip,
                ...(chip.danger ? { borderColor: '#8a1f1f', color: '#8a1f1f' } : {})
              }}
            >
              {chip.label}
            </span>
          ))}
        </div>
      )}
      {showSchool && (
        <div style={styles.paperSchool}>{schoolHeaderFromType(schoolType)}</div>
      )}
      {showNameLine && (
        <div style={styles.paperNameLine}>
          <span>NAME <span style={styles.paperRule} /></span>
          <span>DATE <span style={styles.paperRule} /></span>
          <span>PERIOD <span style={styles.paperRuleShort} /></span>
        </div>
      )}
      {showBodyHead && (
        <>
          <div style={styles.paperTitle}>{title}</div>
          <div style={styles.paperKindChip}>{kindChip}</div>
          <div style={styles.paperDirections}>{directions}</div>
        </>
      )}
    </>
  );
}
