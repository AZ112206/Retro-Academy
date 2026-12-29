// paperSheetStyles.js — printed school-sheet styles shared by Studio's
// assignment previews (quiz / test / hw / handout) and SyllabusPreview.

export const paperSheetStyles = {
  paper: {
    backgroundColor: '#ffffff',
    color: '#1c1c1c',
    borderRadius: '2px',
    padding: '18px 22px',
    boxSizing: 'border-box',
    maxWidth: '820px',
    margin: '0 auto',
    boxShadow: '0 0 18px rgba(0, 0, 0, 0.6)',
    fontFamily: '"Courier New", Courier, monospace'
  },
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
  paperSchool: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '0.85rem',
    letterSpacing: '4px'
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
  }
};
