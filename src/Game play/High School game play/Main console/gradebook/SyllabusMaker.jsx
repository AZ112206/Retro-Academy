// SyllabusMaker.jsx — sub-tab: customize category weights, grading scale, policies,
// and one-click presets, with a live classroom-impact preview.

import { useCallback, useState } from 'react';
import {
  LETTER_ROWS, QUARTERS, LATE_WORK_OPTIONS, DROP_LOWEST_OPTIONS,
  autoBalanceWeightsAllQuarters, evaluateSyllabusImpact, fuzzyCategoryClass,
  letterColor, setLabelClassOverride, totalWeight, weightFor
} from './gradeCalculations';
import { classifyCategoryLabel } from './classificationService';
import { CUSTOM_CHOICE, NEW_CATEGORY_PRESETS, presetsForSubject, resolveCustomCategoryLabel } from './categoryOptions';
import SyllabusPreview from './SyllabusPreview';

const PRESETS = {
  chill: {
    name: 'CHILL / EASY A',
    build: (baseCategories) => ({
      categories: [
        { label: 'Attendance', weight: 5 },
        { label: 'Participation', weight: 45 },
        { label: 'Homework', weight: 10 },
        { label: 'Quizzes', weight: 15 },
        { label: 'Exams', weight: 25 }
      ].map((cat) => ({
        ...cat,
        id: idForLabel(cat.label, baseCategories),
        weights: Object.fromEntries(QUARTERS.map((q) => [q, cat.weight]))
      })),
      cutoffs: { 'A+': 85, A: 80, 'A-': 75, 'B+': 70, B: 65, 'B-': 60, 'C+': 55, C: 50, 'C-': 45, 'D+': 40, D: 35, 'D-': 30 },
      policies: { lateWork: 'none', dropLowest: 2 }
    })
  },
  balanced: {
    name: 'BALANCED / STANDARD',
    build: (baseCategories) => ({
      categories: [
        { label: 'Attendance', weight: 15 },
        { label: 'Participation', weight: 10 },
        { label: 'Homework', weight: 20 },
        { label: 'Quizzes', weight: 25 },
        { label: 'Exams', weight: 30 }
      ].map((cat) => ({
        ...cat,
        id: idForLabel(cat.label, baseCategories),
        weights: Object.fromEntries(QUARTERS.map((q) => [q, cat.weight]))
      })),
      cutoffs: { 'A+': 97, A: 93, 'A-': 90, 'B+': 87, B: 83, 'B-': 80, 'C+': 77, C: 73, 'C-': 70, 'D+': 67, D: 63, 'D-': 60 },
      policies: { lateWork: '-10', dropLowest: 0 }
    })
  },
  evil: {
    name: 'DEAD EVIL',
    build: (baseCategories) => ({
      categories: [
        { label: 'Attendance', weight: 0 },
        { label: 'Participation', weight: 0 },
        { label: 'Homework', weight: 10 },
        { label: 'Quizzes', weight: 20 },
        { label: 'Exams', weight: 70 }
      ].map((cat) => ({
        ...cat,
        id: idForLabel(cat.label, baseCategories),
        weights: Object.fromEntries(QUARTERS.map((q) => [q, cat.weight]))
      })),
      cutoffs: { 'A+': 97, A: 95, 'A-': 93, 'B+': 90, B: 88, 'B-': 86, 'C+': 83, C: 80, 'C-': 78, 'D+': 75, D: 74, 'D-': 72 },
      policies: { lateWork: 'zero', dropLowest: 0 }
    })
  }
};

const makeCategoryId = () => `cat_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

// Reuse a preset category's existing id when its label survived the swap.
function idForLabel(label, categories) {
  return categories?.find((cat) => cat.label === label)?.id || makeCategoryId();
}

export default function SyllabusMaker({
  draft,
  onDraftChange,
  isDirty,
  onPublish,
  publishAllowed,
  onBack,
  periodLabel = '',
  subjectKey = 'general',
  linkedPeriods = [],
  schoolType = null
}) {
  const isLinked = linkedPeriods.length > 1;
  const [quarter, setQuarter] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryChoice, setNewCategoryChoice] = useState(NEW_CATEGORY_PRESETS[0]);
  const [newCategoryText, setNewCategoryText] = useState('');
  const [aiPendingLabel, setAiPendingLabel] = useState(null);
  const [classifierTick, setClassifierTick] = useState(0);
  const total = totalWeight(draft.categories, quarter);
  const impact = evaluateSyllabusImpact({ ...draft, analyzeTick: classifierTick });
  const isCustomDrop = Number(draft.policies.dropLowest) > 2;
  const isCustomLate = draft.policies.lateWork === 'custom';

  const setCategories = useCallback((updater) => {
    onDraftChange((current) => ({ ...current, categories: updater(current.categories) }));
  }, [onDraftChange]);

  // All 4 quarters share one weight plan: an edit lands on Q1, Q2, Q3 and Q4
  // together so the teacher never copies weights by hand.
  const setWeight = (categoryId, value) => {
    const weight = Math.max(0, Math.min(100, Number(value) || 0));
    setCategories((cats) => cats.map((cat) => (
      cat.id === categoryId
        ? { ...cat, weights: { 1: weight, 2: weight, 3: weight, 4: weight } }
        : cat
    )));
  };

  const setWeightLabel = (categoryId, label) => {
    setCategories((cats) => cats.map((cat) => (cat.id === categoryId ? { ...cat, label } : cat)));
  };

  const removeCategory = (categoryId) => {
    setCategories((cats) => cats.filter((cat) => cat.id !== categoryId));
  };

  // Fire the class analyzer for a custom name; the AI (or offline fuzzy) result
  // lands in an override that the impact meters read on the next render.
  const analyzeLabel = (label) => {
    const text = String(label || '').trim();
    if (!text || fuzzyCategoryClass(text)) return; // known vocabulary — instant, no AI needed
    setAiPendingLabel(text);
    classifyCategoryLabel(text)
      .then((result) => {
        setLabelClassOverride(text, result.className);
      })
      .catch(() => { /* keep the mid assumption */ })
      .finally(() => {
        setAiPendingLabel((current) => (current === text ? null : current));
        setClassifierTick((tick) => tick + 1); // meters re-read overrides
      });
  };

  const addCategoryFromPicker = () => {
    const rawLabel = newCategoryChoice === CUSTOM_CHOICE ? newCategoryText.trim() : newCategoryChoice;
    if (!rawLabel) return;
    // Typed text equal to a preset (ignoring case/punctuation) acts as that preset.
    const label = newCategoryChoice === CUSTOM_CHOICE ? resolveCustomCategoryLabel(rawLabel) : rawLabel;
    setCategories((cats) => [
      ...cats,
      { id: makeCategoryId(), label, weights: { 1: 0, 2: 0, 3: 0, 4: 0 } }
    ]);
    setAddingCategory(false);
    setNewCategoryText('');
    analyzeLabel(label);
  };

  const setCutoff = (letter, value) => {
    onDraftChange((current) => ({ ...current, cutoffs: { ...current.cutoffs, [letter]: value } }));
  };

  // Each cutoff must stay within its neighbors: below the letter on its left,
  // above the letter on its right. Out-of-range typing snaps back on commit.
  const commitCutoff = (letter) => {
    onDraftChange((current) => {
      const letters = LETTER_ROWS.filter((row) => row.letter !== 'F').map((row) => row.letter);
      const index = letters.indexOf(letter);
      const raw = Number(current.cutoffs[letter]) || 0;
      const upper = index === 0 ? 100 : Number(current.cutoffs[letters[index - 1]]) || 100;
      const lower = index >= letters.length - 1 ? 0 : Number(current.cutoffs[letters[index + 1]]) || 0;
      return {
        ...current,
        cutoffs: { ...current.cutoffs, [letter]: Math.max(lower, Math.min(upper, raw)) }
      };
    });
  };

  const cutoffWindow = (letter) => {
    const letters = LETTER_ROWS.filter((row) => row.letter !== 'F').map((row) => row.letter);
    const index = letters.indexOf(letter);
    return {
      upper: index === 0 ? 100 : Number(draft.cutoffs[letters[index - 1]]) || 100,
      lower: index >= letters.length - 1 ? 0 : Number(draft.cutoffs[letters[index + 1]]) || 0
    };
  };

  const cutOffInvalid = (row) => {
    if (row.letter === 'F') return false;
    const { upper, lower } = cutoffWindow(row.letter);
    const value = Number(draft.cutoffs[row.letter] ?? row.defaultPct);
    return !Number.isFinite(value) || value > upper || value < lower;
  };

  const setPolicy = (key, value) => {
    onDraftChange((current) => ({ ...current, policies: { ...current.policies, [key]: value } }));
  };

  const applyPreset = (key) => {
    onDraftChange(() => PRESETS[key].build(draft.categories));
  };

  const totalColor = total === 100 ? '#39FF14' : total >= 90 || total <= 110 ? '#f6d365' : '#ff5a5a';

  return (
    <div className="no-scrollbar" style={styles.pane}>
      {/* Header: back + quarter tabs + dirty badge */}
      <div style={styles.topBar}>
        <button style={styles.backButton} onClick={onBack}>&larr; BACK TO GRADEBOOK</button>
        <span style={styles.quarterTabsLabel}>QUARTER</span>
        <div style={styles.quarterTabs}>
          {QUARTERS.map((q) => (
            <button
              key={q}
              style={{ ...styles.quarterTab, ...(quarter === q ? styles.quarterTabActive : {}) }}
              onClick={() => setQuarter(q)}
            >
              Q{q}
            </button>
          ))}
        </div>
        {periodLabel && (
          <span style={styles.periodChip}>{`EDITING: ${periodLabel.toUpperCase()}`}</span>
        )}
        {isLinked && (
          <span style={styles.linkChip} title="Same class name and type — changes apply to every linked period">
            {`LINKED: ${linkedPeriods.map((entry) => `P${entry.period}`).join(' + ')}`}
          </span>
        )}
        {isDirty && <span style={styles.dirtyBadge}>&#9679; UNSAVED CHANGES</span>}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ ...styles.totalChip, color: totalColor, borderColor: `${totalColor}55` }}>{`TOTAL Q${quarter}: ${total}%`}</span>
          <button style={styles.balanceButton} onClick={() => setCategories((cats) => autoBalanceWeightsAllQuarters(cats))}>
            AUTO-BALANCE ALL QUARTERS TO 100%
          </button>
        </div>
      </div>

      {/* Presets */}
      <div style={styles.presetRow}>
        <span style={styles.presetLabel}>ONE-CLICK PRESETS</span>
        {Object.entries(PRESETS).map(([key, preset]) => (
          <button key={key} style={styles.presetButton} onClick={() => applyPreset(key)}>
            {preset.name}
          </button>
        ))}
      </div>

      <div style={styles.columns}>
        {/* Left column: weights + cutoffs */}
        <div style={styles.column}>
          <div style={styles.panel}>
            <div style={styles.panelTitle}>CATEGORY WEIGHTS</div>
            <div style={styles.quarterHint}>ONE WEIGHT PLAN FOR ALL 4 QUARTERS — EVERY EDIT APPLIES TO Q1-Q4 TOGETHER</div>
            {draft.categories.map((cat) => (
              <div key={cat.id} style={styles.weightRow}>
                <input
                  style={styles.weightLabel}
                  value={cat.label}
                  onChange={(event) => setWeightLabel(cat.id, event.target.value)}
                  onBlur={(event) => analyzeLabel(event.target.value)}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={weightFor(cat, quarter)}
                  style={styles.weightSlider}
                  onChange={(event) => setWeight(cat.id, event.target.value)}
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={weightFor(cat, quarter)}
                  style={{ ...styles.weightNumber, borderColor: `${totalColor}66` }}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setWeight(cat.id, event.target.value)}
                />
                <button style={styles.weightRemove} onClick={() => removeCategory(cat.id)} title="Remove category">&#10005;</button>
              </div>
            ))}
            {addingCategory ? (
              <div style={styles.addPicker}>
                <select
                  style={styles.addPickerSelect}
                  value={newCategoryChoice}
                  onChange={(event) => setNewCategoryChoice(event.target.value)}
                >
                  {[...presetsForSubject(subjectKey), ...NEW_CATEGORY_PRESETS].filter((preset, i, arr) => arr.indexOf(preset) === i).map((preset) => (
                    <option key={preset} value={preset}>{preset}</option>
                  ))}
                  <option value={CUSTOM_CHOICE}>&#9998; Custom (type it)...</option>
                </select>
                {newCategoryChoice === CUSTOM_CHOICE && (
                  <input
                    autoFocus
                    style={styles.addPickerInput}
                    value={newCategoryText}
                    placeholder="e.g. Participation Labs / HomeWrk / Xtra Credit"
                    onChange={(event) => setNewCategoryText(event.target.value)}
                    onKeyDown={(event) => { if (event.key === 'Enter') addCategoryFromPicker(); }}
                  />
                )}
                <button style={styles.addPickerAdd} onClick={addCategoryFromPicker} disabled={newCategoryChoice === CUSTOM_CHOICE && !newCategoryText.trim()}>ADD</button>
                <button style={styles.addPickerCancel} onClick={() => setAddingCategory(false)}>&#10005;</button>
              </div>
            ) : (
              <button style={styles.addCategory} onClick={() => setAddingCategory(true)}>+ ADD CATEGORY</button>
            )}
          </div>

          <div style={styles.panel}>
            <div style={styles.panelTitle}>GRADING SCALE (MINIMUM % FOR EACH LETTER)</div>
            <div style={styles.cutoffGrid}>
              {LETTER_ROWS.map((row) => (
                row.letter === 'F' ? (
                  <div key="F" style={styles.cutoffCellF}>
                    <span style={{ ...styles.cutoffLetter, color: '#ff5a5a' }}>F</span>
                    <span style={styles.cutoffFixed}>below {Math.max(0, Number(draft.cutoffs['D-'] ?? 60) - 1)}%</span>
                  </div>
                ) : (
                  <div key={row.letter} style={styles.cutoffCell}>
                    <span style={{ ...styles.cutoffLetter, color: letterColor(row.letter) }}>{row.letter}</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={draft.cutoffs[row.letter] ?? row.defaultPct}
                      style={{
                        ...styles.cutoffInput,
                        ...(cutOffInvalid(row) ? styles.cutoffInvalid : {})
                      }}
                      onFocus={(event) => event.target.select()}
                      onBlur={() => commitCutoff(row.letter)}
                      onChange={(event) => setCutoff(row.letter, event.target.value)}
                    />
                  </div>
                )
              ))}
            </div>
            <div style={styles.cutoffHint}>EVEN COLUMN LADDER · EACH LETTER STAYS BELOW ITS LEFT NEIGHBOR AND ABOVE ITS RIGHT — WRONG VALUES SNAP BACK (RED WHILE INVALID)</div>
          </div>
        </div>

        {/* Right column: policies + impact preview */}
        <div style={styles.column}>
          <div style={styles.panel}>
            <div style={styles.panelTitle}>CLASSROOM POLICIES</div>

            <PolicyRow
              label="LATE WORK PENALTY"
              options={LATE_WORK_OPTIONS}
              activeValue={draft.policies.lateWork}
              onSelect={(value) => setPolicy('lateWork', value === 'custom' ? 'custom' : value)}
            />
            {isCustomLate && (
              <div style={styles.customField}>
                <span style={styles.customLabel}>%/DAY</span>
                <input
                  type="number"
                  min="1"
                  max="99"
                  value={draft.policies.latePercent ?? 15}
                  style={styles.customInput}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setPolicy('latePercent', Math.max(1, Math.min(99, Number(event.target.value) || 0)))}
                />
              </div>
            )}

            <PolicyRow
              label="DROP LOWEST SCORE"
              options={DROP_LOWEST_OPTIONS}
              activeValue={isCustomDrop ? 'custom' : String(draft.policies.dropLowest)}
              onSelect={(value) => setPolicy('dropLowest', value === 'custom' ? 3 : Number(value))}
            />
            {isCustomDrop && (
              <div style={styles.customField}>
                <span style={styles.customLabel}>DROP</span>
                <input
                  type="number"
                  min="3"
                  max="10"
                  value={draft.policies.dropLowest}
                  style={styles.customInput}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setPolicy('dropLowest', Math.max(3, Math.min(10, Number(event.target.value) || 3)))}
                />
                <span style={styles.customLabel}>LOWEST SCORES</span>
              </div>
            )}
          </div>

          <div style={styles.panel}>
            <div style={styles.panelTitle}>LIVE IMPACT PREVIEW</div>
            {aiPendingLabel && (
              <div style={styles.aiPending}>
                AI ANALYZING "{aiPendingLabel.toUpperCase()}"...
              </div>
            )}
            <ImpactMeter label="RIGOR" value={impact.rigor} color="#ff9f43" />
            <ImpactMeter label="STUDENT MORALE" value={impact.morale} color="#39FF14" />
            <ImpactMeter label="FAILURE RISK" value={impact.failureRisk} color="#ff5a5a" />
            <ImpactMeter label="PARENT RISK" value={impact.parentRisk} color="#f6d365" />
            <ImpactMeter label="ADMIN SCRUTINY" value={impact.adminScrutiny} color="#00FFFF" />
            <div style={styles.flagRow}>
              {impact.flags.map((flag) => (
                <span
                  key={flag}
                  style={{ ...styles.flagChip, ...(flag === 'BALANCED PROFILE' ? styles.flagGood : {}) }}
                >
                  {flag}
                </span>
              ))}
            </div>
            <div style={styles.cutoffHint}>EACH CATEGORY TYPE MOVES THESE METERS BY ITS WEIGHT — EXTRA CREDIT LOWERS RIGOR; ATTENDANCE AND PARTICIPATION RAISE MORALE</div>
          </div>

          <div style={styles.actionRow}>
            <button style={styles.previewButton} onClick={() => setPreviewOpen(true)}>
              PREVIEW SYLLABUS
            </button>
            <button
              style={{
                ...styles.publishButton,
                ...(publishAllowed ? {} : styles.publishDisabled)
              }}
              disabled={!publishAllowed}
              onClick={onPublish}
            >
              PUBLISH SYLLABUS
            </button>
          </div>
          {!publishAllowed && (
            <div style={styles.publishHint}>EVERY QUARTER (Q1-Q4) MUST TOTAL 100% TO PUBLISH</div>
          )}
        </div>
      </div>

      {previewOpen && (
        <SyllabusPreview
          draft={draft}
          periodLabel={periodLabel}
          schoolType={schoolType}
          publishAllowed={publishAllowed}
          onClose={() => setPreviewOpen(false)}
          onPublish={() => { setPreviewOpen(false); onPublish(); }}
        />
      )}
    </div>
  );
}

function PolicyRow({ label, options, activeValue, onSelect }) {
  return (
    <div style={styles.policyRow}>
      <span style={styles.policyLabel}>{label}</span>
      <div style={styles.policyOptions}>
        {options.map((option) => (
          <button
            key={String(option.value)}
            style={{ ...styles.policyChip, ...(String(activeValue) === String(option.value) ? styles.policyChipActive : {}) }}
            onClick={() => onSelect(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ImpactMeter({ label, value, color }) {
  return (
    <div style={styles.impactRow}>
      <span style={styles.impactLabel}>{label}</span>
      <div style={styles.impactTrack}>
        <div style={{ ...styles.impactFill, width: `${value}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}` }} />
      </div>
      <span style={styles.impactValue}>{Math.round(value)}</span>
    </div>
  );
}

const styles = {
  pane: {
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Courier New", Courier, monospace',
    backgroundColor: '#101010',
    overflowY: 'auto'
  },
  topBar: {
    position: 'sticky',
    top: 0,
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    backgroundColor: '#131313',
    borderBottom: '2px solid #39FF14'
  },
  backButton: {
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '8px 12px',
    cursor: 'pointer'
  },
  dirtyBadge: {
    color: '#f6d365',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px dashed #7a5f1d',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#1a1608'
  },
  totalChip: {
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid',
    borderRadius: '6px',
    padding: '5px 12px',
    backgroundColor: '#0d0d0d'
  },
  balanceButton: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: '#12140f',
    border: '1px solid #2b3524',
    borderRadius: '6px',
    padding: '6px 10px',
    cursor: 'pointer'
  },
  presetRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
    padding: '10px 14px',
    borderBottom: '1px solid #252525',
    backgroundColor: '#0e0e0e'
  },
  presetLabel: {
    color: '#5e6e5e',
    fontSize: '0.62rem',
    letterSpacing: '2px'
  },
  presetButton: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#f6d365',
    backgroundColor: '#1a1608',
    border: '1px solid #7a5f1d',
    borderRadius: '6px',
    padding: '6px 12px',
    cursor: 'pointer'
  },
  columns: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
    gap: '12px',
    padding: '12px',
    alignItems: 'start'
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    minWidth: 0
  },
  panel: {
    backgroundColor: '#131313',
    border: '1px solid #252525',
    borderRadius: '8px',
    padding: '12px'
  },
  panelTitle: {
    color: '#39FF14',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    marginBottom: '10px'
  },
  quarterTabs: {
    display: 'flex',
    gap: '5px',
    alignItems: 'center'
  },
  quarterTabsLabel: {
    color: '#5e6e5e',
    fontSize: '0.6rem',
    letterSpacing: '2px'
  },
  periodChip: {
    color: '#00FFFF',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #006666',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#0c1a1a'
  },
  linkChip: {
    color: '#f6d365',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #7a5f1d',
    borderRadius: '999px',
    padding: '4px 10px',
    backgroundColor: '#1a1608'
  },
  linkHint: {
    color: '#c9a23a',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    marginBottom: '10px',
    borderBottom: '1px dashed #7a5f1d',
    paddingBottom: '6px'
  },
  quarterTab: {
    fontFamily: 'inherit',
    fontSize: '0.68rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#777',
    backgroundColor: '#111',
    border: '1px solid #2b2b2b',
    borderRadius: '6px',
    padding: '5px 12px',
    cursor: 'pointer',
    alignSelf: 'center'
  },
  quarterTabActive: {
    color: '#0c0c0c',
    backgroundColor: '#00FFFF',
    borderColor: '#00FFFF',
    boxShadow: '0 0 8px rgba(0, 255, 255, 0.3)'
  },
  quarterHint: {
    color: '#4d5d4d',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    marginBottom: '10px'
  },
  weightRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '7px'
  },
  weightLabel: {
    flex: '0 0 140px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '5px 8px',
    outline: 'none'
  },
  weightSlider: {
    flex: 1,
    minWidth: 0,
    accentColor: '#39FF14',
    cursor: 'pointer'
  },
  weightNumber: {
    width: '52px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid',
    borderRadius: '5px',
    padding: '5px 6px',
    outline: 'none',
    textAlign: 'center'
  },
  weightRemove: {
    fontFamily: 'inherit',
    color: '#ff8a8a',
    width: '24px',
    height: '24px',
    borderRadius: '5px',
    border: '1px solid #4a2020',
    backgroundColor: '#1a0f0f',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '20px'
  },
  addCategory: {
    marginTop: '8px',
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    letterSpacing: '1px',
    color: '#9acb92',
    backgroundColor: 'transparent',
    border: '1px dashed #2b3524',
    borderRadius: '6px',
    padding: '6px 10px',
    cursor: 'pointer',
    width: '100%'
  },
  addPicker: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap',
    marginTop: '8px',
    padding: '8px',
    backgroundColor: '#0f140f',
    border: '1px dashed #2b3524',
    borderRadius: '6px'
  },
  addPickerSelect: {
    flex: '1 1 150px',
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#39FF14',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2f6f2f',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none',
    cursor: 'pointer'
  },
  addPickerInput: {
    flex: '1 1 170px',
    minWidth: 0,
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#f5f1dd',
    backgroundColor: '#0d0d0d',
    border: '1px solid #39FF14',
    borderRadius: '5px',
    padding: '6px 8px',
    outline: 'none'
  },
  addPickerAdd: {
    fontFamily: 'inherit',
    fontSize: '0.64rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '5px',
    padding: '6px 12px',
    cursor: 'pointer'
  },
  addPickerCancel: {
    fontFamily: 'inherit',
    fontSize: '0.7rem',
    color: '#999',
    width: '26px',
    height: '26px',
    borderRadius: '5px',
    border: '1px solid #333',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    padding: 0,
    lineHeight: '24px'
  },
  aiPending: {
    color: '#f6d365',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    marginBottom: '8px',
    borderBottom: '1px dashed #7a5f1d',
    paddingBottom: '6px'
  },
  cutoffGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '8px'
  },
  cutoffCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    backgroundColor: '#0d0d0d',
    border: '1px solid #252525',
    borderRadius: '6px',
    padding: '6px 8px'
  },
  cutoffCellF: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    backgroundColor: '#140d0d',
    border: '1px solid #4a2020',
    borderRadius: '6px',
    padding: '6px 8px',
    gridColumn: 'span 2'
  },
  cutoffLetter: {
    fontWeight: 'bold',
    fontSize: '0.85rem',
    minWidth: '24px'
  },
  cutoffInput: {
    width: '100%',
    boxSizing: 'border-box',
    minWidth: 0,
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#fff',
    backgroundColor: '#0d0d0d',
    border: '1px solid #2b2b2b',
    borderRadius: '5px',
    padding: '4px 6px',
    outline: 'none',
    textAlign: 'center'
  },
  cutoffFixed: {
    color: '#777',
    fontSize: '0.66rem'
  },
  cutoffHint: {
    color: '#4d5d4d',
    fontSize: '0.58rem',
    letterSpacing: '1px',
    marginTop: '9px'
  },
  cutoffInvalid: {
    color: '#ff5a5a',
    borderColor: '#ff5a5a',
    boxShadow: '0 0 8px rgba(255, 90, 90, 0.4)'
  },
  policyRow: {
    marginBottom: '4px'
  },
  policyLabel: {
    display: 'block',
    color: '#6f7f6f',
    fontSize: '0.6rem',
    letterSpacing: '2px',
    marginBottom: '5px'
  },
  policyOptions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  policyChip: {
    fontFamily: 'inherit',
    fontSize: '0.66rem',
    color: '#888',
    backgroundColor: '#111',
    border: '1px solid #2b2b2b',
    borderRadius: '999px',
    padding: '5px 10px',
    cursor: 'pointer'
  },
  policyChipActive: {
    color: '#00FFFF',
    borderColor: '#006666',
    backgroundColor: '#0c1a1a',
    boxShadow: '0 0 8px rgba(0, 255, 255, 0.2)'
  },
  customField: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    margin: '6px 0 10px 0',
    padding: '6px 10px',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '6px'
  },
  customLabel: {
    color: '#5ea8a8',
    fontSize: '0.6rem',
    letterSpacing: '1.5px'
  },
  customInput: {
    width: '58px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    fontSize: '0.74rem',
    color: '#00FFFF',
    backgroundColor: '#0d0d0d',
    border: '1px solid #006666',
    borderRadius: '5px',
    padding: '4px 6px',
    outline: 'none',
    textAlign: 'center'
  },
  impactRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '7px'
  },
  impactLabel: {
    color: '#8a8a8a',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    width: '118px'
  },
  impactTrack: {
    flex: 1,
    height: '9px',
    borderRadius: '999px',
    backgroundColor: '#1c1c1c',
    border: '1px solid #2b2b2b',
    overflow: 'hidden'
  },
  impactFill: {
    height: '100%',
    transition: 'width 0.25s ease'
  },
  impactValue: {
    color: '#ccc',
    fontSize: '0.68rem',
    width: '26px',
    textAlign: 'right'
  },
  flagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '9px'
  },
  flagChip: {
    color: '#ff9f43',
    fontSize: '0.6rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    border: '1px solid #7a4a1d',
    borderRadius: '4px',
    padding: '3px 7px',
    backgroundColor: '#1a1208'
  },
  flagGood: {
    color: '#39FF14',
    borderColor: '#2f6f2f',
    backgroundColor: '#0f1a0f'
  },
  actionRow: {
    display: 'flex',
    gap: '8px'
  },
  previewButton: {
    flex: '0 0 auto',
    fontFamily: 'inherit',
    fontSize: '0.72rem',
    fontWeight: 'bold',
    letterSpacing: '1.5px',
    color: '#00FFFF',
    backgroundColor: '#0c1a1a',
    border: '1px solid #006666',
    borderRadius: '6px',
    padding: '10px 14px',
    cursor: 'pointer'
  },
  publishButton: {
    flex: 1,
    fontFamily: 'inherit',
    fontSize: '0.82rem',
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#000',
    backgroundColor: '#39FF14',
    border: 'none',
    borderRadius: '6px',
    padding: '12px 20px',
    cursor: 'pointer',
    boxShadow: '0 4px #24a10e'
  },
  publishDisabled: {
    backgroundColor: '#333',
    color: '#777',
    boxShadow: 'none',
    cursor: 'not-allowed'
  },
  publishHint: {
    color: '#777',
    fontSize: '0.62rem',
    letterSpacing: '1px',
    textAlign: 'center',
    marginTop: '5px'
  }
};
