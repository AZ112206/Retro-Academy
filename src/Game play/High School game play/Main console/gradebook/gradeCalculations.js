// gradeCalculations.js — pure helper functions for the Gradebook & Syllabus Maker.
// No side effects, no component code — safe to unit test or reuse in future apps.

// Full traditional letter scale, A+ down to F (F = below the lowest cutoff).
export const LETTER_ROWS = [
  { letter: 'A+', defaultPct: 97 },
  { letter: 'A', defaultPct: 93 },
  { letter: 'A-', defaultPct: 90 },
  { letter: 'B+', defaultPct: 87 },
  { letter: 'B', defaultPct: 83 },
  { letter: 'B-', defaultPct: 80 },
  { letter: 'C+', defaultPct: 77 },
  { letter: 'C', defaultPct: 73 },
  { letter: 'C-', defaultPct: 70 },
  { letter: 'D+', defaultPct: 67 },
  { letter: 'D', defaultPct: 63 },
  { letter: 'D-', defaultPct: 60 },
  { letter: 'F', defaultPct: 0 }
];

export const DEFAULT_CUTOFFS = Object.fromEntries(LETTER_ROWS.map((row) => [row.letter, row.defaultPct]));

export const QUARTERS = [1, 2, 3, 4];

export const LATE_WORK_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: '-10', label: '-10%/day' },
  { value: '-25', label: '-25%/day' },
  { value: 'zero', label: 'Instant Zero' },
  { value: 'custom', label: 'Custom' }
];

export const DROP_LOWEST_OPTIONS = [
  { value: 0, label: 'Off' },
  { value: 1, label: 'Drop 1' },
  { value: 2, label: 'Drop 2' },
  { value: 'custom', label: 'Custom' }
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// A category either carries per-quarter weights ({ 1: n, 2: n, 3: n, 4: n })
// or (legacy) a single flat `weight` shared by every quarter.
export function weightFor(category, quarter) {
  if (category?.weights && typeof category.weights === 'object') {
    return Number(category.weights[quarter]) || 0;
  }
  return Number(category?.weight) || 0;
}

export function totalWeight(categories, quarter = 1) {
  return (categories || []).reduce((sum, cat) => sum + weightFor(cat, quarter), 0);
}

// Scale the selected quarter's weights proportionally so they total exactly 100.
// Other quarters' weights are left untouched.
export function autoBalanceWeights(categories, quarter = 1) {
  const list = (categories || []).map((cat) => ({ ...cat }));
  const total = totalWeight(list, quarter);
  const applyWeight = (cat, weight) => ({
    ...cat,
    weights: { 1: 0, 2: 0, 3: 0, 4: 0, ...(cat.weights || {}), [quarter]: weight }
  });
  if (total <= 0) {
    const even = Math.floor(100 / Math.max(list.length, 1));
    let remainder = 100 - even * list.length;
    return list.map((cat) => {
      const weight = even + (remainder > 0 ? 1 : 0);
      remainder -= remainder > 0 ? 1 : 0;
      return applyWeight(cat, weight);
    });
  }
  let running = 0;
  return list.map((cat, index) => {
    if (index === list.length - 1) {
      // Last category absorbs rounding drift so the quarter totals exactly 100.
      return applyWeight(cat, Math.max(0, 100 - running));
    }
    const weight = Math.round((weightFor(cat, quarter) / total) * 100);
    running += weight;
    return applyWeight(cat, weight);
  });
}

// One weight plan for the whole year: balance Q1, then copy the same weights
// to Q2, Q3 and Q4 so the teacher never has to copy them by hand.
export function autoBalanceWeightsAllQuarters(categories) {
  const balanced = autoBalanceWeights(categories, 1);
  return balanced.map((cat) => {
    const weight = weightFor(cat, 1);
    return { ...cat, weights: Object.fromEntries(QUARTERS.map((q) => [q, weight])) };
  });
}

export function normalizeCutoffs(cutoffs) {
  const source = cutoffs && typeof cutoffs === 'object' ? cutoffs : {};
  return Object.fromEntries(LETTER_ROWS.map((row) => [row.letter, Number(source[row.letter] ?? row.defaultPct)]));
}

export function letterFor(percent, cutoffs = DEFAULT_CUTOFFS) {
  if (percent === null || percent === undefined || !Number.isFinite(percent)) return '—';
  const scale = normalizeCutoffs(cutoffs);
  const value = Number(percent);
  for (const row of LETTER_ROWS) {
    if (row.letter === 'F') return 'F';
    if (value >= scale[row.letter]) return row.letter;
  }
  return 'F';
}

export function letterColor(letter) {
  if (letter === '—') return '#555';
  if (letter.startsWith('A') || letter.startsWith('B')) return '#39FF14';
  if (letter.startsWith('C')) return '#f6d365';
  if (letter.startsWith('D') || letter === 'F') return '#ff5a5a';
  return '#555';
}

// Raw grade cell value: number, 'M' (missing), 'E' (excused), or undefined (ungraded).
// Scores are custom but follow the rules: 0..maxPoints. Extra credit gets its own
// category (and weight) instead of oversized scores.
export function computeStudentGrade({ studentId, grades, assignments, syllabus, quarter = 1 }) {
  const cutoffs = syllabus?.cutoffs || DEFAULT_CUTOFFS;
  const policies = syllabus?.policies || { lateWork: 'none', dropLowest: 0 };
  const categories = syllabus?.categories || [];
  let weightSum = 0;
  let weightedSum = 0;
  const breakdown = [];

  for (const cat of categories) {
    const weight = weightFor(cat, quarter);
    if (weight <= 0) continue;
    const catAssignments = (assignments || []).filter(
      (a) => a.category === cat.label && (Number(a.quarter) || 1) === quarter
    );
    const scored = [];
    for (const assignment of catAssignments) {
      const raw = grades?.[assignment.id]?.[studentId];
      if (raw === 'E') continue; // excused — ignored entirely
      const score = raw === 'M' ? 0 : Number(raw);
      if (!Number.isFinite(score)) continue; // ungraded — ignored
      scored.push(clamp(score, 0, assignment.maxPoints) / Math.max(assignment.maxPoints, 1));
    }
    if (scored.length === 0) continue;
    const dropCount = Number(policies.dropLowest) || 0;
    const used = dropCount > 0 && scored.length > dropCount
      ? [...scored].sort((a, b) => a - b).slice(dropCount)
      : scored;
    const categoryPercent = (used.reduce((sum, value) => sum + value, 0) / used.length) * 100;
    weightedSum += categoryPercent * weight;
    weightSum += weight;
    breakdown.push({ label: cat.label, percent: categoryPercent, weight });
  }

  const percent = weightSum > 0 ? weightedSum / weightSum : null;
  return { percent, letter: letterFor(percent, cutoffs), breakdown };
}

export function computeClassStats({ students, grades, assignments, syllabus, quarter = 1 }) {
  let sum = 0;
  let graded = 0;
  let failing = 0;
  (students || []).forEach((student) => {
    const grade = computeStudentGrade({ studentId: student.id, grades, assignments, syllabus, quarter });
    if (grade.percent === null) return;
    sum += grade.percent;
    graded += 1;
    if (grade.letter === 'F') failing += 1;
  });
  return {
    average: graded ? sum / graded : null,
    passingRate: graded ? ((graded - failing) / graded) * 100 : null,
    failingCount: failing,
    gradedCount: graded
  };
}

// DAY 1 CLEAN SLATE: a course with no graded work shows a 100% (A) standing —
// everyone starts the semester at 100 until the teacher creates and grades work.
// `hasNoWork` = the course has zero graded assignments; the engine returns
// percent: null for that case, the UI stands in for it.
export function standinGradeFor(hasNoWork, grade) {
  if (hasNoWork) {
    return { percent: 100, letter: 'A', breakdown: [], noWork: true };
  }
  return grade || { percent: null, letter: '—' };
}

export function standinClassStatsFor(hasNoWork, stats) {
  if (hasNoWork) {
    return { average: 100, passingRate: 100, failingCount: 0, gradedCount: 0, noWork: true };
  }
  return stats;
}

// Heuristic readout: what does this syllabus do to the classroom climate?
// Every meter reacts to the category weights (averaged across the four quarters)
// AND to the full A+..F cutoff ladder — including custom/renamed categories, which
// are classified by keywords (exam/test = hard, participation/attendance = soft,
// everything else = mid) so ANY weighting edit or new category moves the preview.
const HARD_CATEGORY_RE = /exam|test|final|assessment/i;
const SOFT_CATEGORY_RE = /particip|attend|effort|behav|citizenship|conduct/i;

// Known grading-category vocabulary with common misspellings/abbreviations baked in,
// so typed names like "HomeWrk", "Atendence" or "xtra credit" still classify correctly.
const CLASSIFIER_DICT = {
  hard: ['exam', 'exams', 'test', 'tests', 'testing', 'final', 'finals', 'midterm', 'assessment', 'assessments', 'benchmark', 'benchmarks', 'dbqs', 'dbq', 'proofs', 'timed drills', 'unit conversions', 'conjugation drills', 'conjugation drill', 'bell ringers'],
  soft: ['participation', 'attendance', 'attendence', 'atendence', 'effort', 'behavior', 'behaviour', 'citizenship', 'conduct', 'engagement', 'discussion', 'discussions', 'binder checks', 'binder check', 'exit tickets', 'exit ticket', 'speaking oral', 'rehearsals', 'rehearsal', 'practice logs', 'field observations', 'field observation', 'socratic seminars', 'socratic seminar'],
  mid: ['homework', 'homewrk', 'homewrok', 'hwork', 'hw', 'classwork', 'class wrk', 'clswrk', 'quiz', 'quizzes', 'quizes', 'quizzez', 'lab', 'labs', 'labwork', 'project', 'projects', 'essay', 'essays', 'paper', 'papers', 'presentation', 'presentations', 'seminar', 'seminars', 'group work', 'groupwork', 'worksheet', 'worksheets', 'assignment', 'assignments', 'notebook', 'portfolio', 'reading', 'report', 'reports', 'practicum', 'activity', 'activities', 'extra credit', 'extracredit', 'xtra credit', 'ec', 'bonus', 'retake', 'redo', 'vocab lists', 'vocab list', 'vocab', 'handouts', 'handout', 'terms', 'primary sources', 'primary source', 'research essays', 'research essay', 'map', 'maps', 'timeline checks', 'timeline check', 'current events', 'reading logs', 'reading log', 'annotations', 'annotation', 'drafts', 'grammar', 'mechanics', 'translations', 'translation', 'listening checks', 'listening check', 'cultural projects', 'cultural project', 'studio critiques', 'studio critique', 'portfolios', 'performances', 'performance', 'demos', 'lab reports', 'lab report', 'problem sets', 'problem set', 'error analysis', 'safety checks', 'safety check', 'vocabulary', 'vocab in context', 'thesis', 'thesis checks', 'thesis statement']
};

const isAnagram = (a, b) => [...a].sort().join('') === [...b].sort().join('');

function editDistance(a, b) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let previous = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i += 1) {
    const current = [i];
    for (let j = 1; j <= n; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    previous = current;
  }
  return previous[n];
}

// Best-effort local classification: exact/substring vocabulary match first, then a
// fuzzy edit-distance pass over the tokens (catches typos and abbreviations).
export function fuzzyCategoryClass(label) {
  const normalized = ` ${String(label || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
  if (normalized.trim() === '') return null;
  for (const [cls, words] of Object.entries(CLASSIFIER_DICT)) {
    if (words.some((word) => normalized.includes(` ${word} `))) return cls;
  }
  const tokens = normalized.trim().split(' ').filter(Boolean);
  for (const token of tokens) {
    for (const [cls, words] of Object.entries(CLASSIFIER_DICT)) {
      for (const word of words) {
        if (token === word) return cls;
        if (token.length < 4 || word.length < 4) continue;
        const threshold = word.length >= 8 ? 2 : 1;
        const distance = editDistance(token, word);
        if (distance <= threshold) return cls;
        // Transposed-letter typos ("Exma" ≈ "exam") slip through strict distance —
        // accept near-same-length anagrams and close pairs.
        if (Math.abs(word.length - token.length) <= 1 && isAnagram(token, word)) return cls;
        if (word.length >= 5 && token.length >= 5 && distance === 2) return cls;
      }
    }
  }
  return null;
}

// AI/refined label classifications land here at runtime (see classificationService.js).
const labelClassOverrides = new Map();

export function setLabelClassOverride(label, className) {
  const key = String(label || '').toLowerCase();
  if (key && ['hard', 'mid', 'soft'].includes(className)) labelClassOverrides.set(key, className);
}

export function getLabelClassOverride(label) {
  return labelClassOverrides.get(String(label || '').toLowerCase()) || null;
}

// Per-category impact profiles. Each coefficient is the effect of 1 weight point
// in that category type on rigor, student morale, failure risk and parent risk.
// The effect only depends on the category type and its weight — never on the
// quarter or day, so difficulty does not creep upward over time.
// Negative rigor = the category relaxes rigor; positive = it raises rigor.
const CATEGORY_PROFILES = {
  extraCredit:  { rigor: -0.65, morale: 0.60, failure: -0.45, parent: -0.25 },
  attendance:   { rigor: -0.50, morale: 0.35, failure: -0.35, parent: -0.10 },
  participation:{ rigor: -0.45, morale: 0.55, failure: -0.30, parent: -0.10 },
  softDefault:  { rigor: -0.45, morale: 0.45, failure: -0.30, parent: -0.10 },
  highStakes:   { rigor: 0.95,  morale: 0.00, failure: 0.35,  parent: 0.30 },
  exam:         { rigor: 0.855, morale: 0.00, failure: 0.315, parent: 0.27 },
  quiz:         { rigor: 0.665, morale: 0.00, failure: 0.245, parent: 0.21 },
  proof:        { rigor: 0.60,  morale: -0.05, failure: 0.22, parent: 0.18 },
  drill:        { rigor: 0.60,  morale: -0.15, failure: 0.22, parent: 0.18 },
  essay:        { rigor: 0.55,  morale: -0.05, failure: 0.20, parent: 0.18 },
  dbq:          { rigor: 0.50,  morale: -0.05, failure: 0.18, parent: 0.15 },
  labReport:    { rigor: 0.45,  morale: 0.00, failure: 0.16, parent: 0.13 },
  project:      { rigor: 0.45,  morale: 0.10, failure: 0.16, parent: 0.12 },
  lab:          { rigor: 0.30,  morale: 0.15, failure: 0.12, parent: 0.08 },
  homework:     { rigor: 0.38,  morale: 0.03, failure: 0.15, parent: 0.12 },
  classwork:    { rigor: 0.28,  morale: 0.02, failure: 0.11, parent: 0.09 },
  bellRinger:   { rigor: 0.22,  morale: -0.08, failure: 0.08, parent: 0.05 },
  vocab:        { rigor: 0.18,  morale: 0.05, failure: 0.06, parent: 0.04 },
  groupWork:    { rigor: 0.16,  morale: 0.22, failure: 0.05, parent: 0.03 },
  speaking:     { rigor: 0.18,  morale: 0.16, failure: 0.06, parent: 0.04 },
  performance:  { rigor: 0.15,  morale: 0.20, failure: 0.05, parent: 0.03 },
  readingLog:   { rigor: 0.15,  morale: 0.06, failure: 0.05, parent: 0.03 },
  lowStakes:    { rigor: 0.12,  morale: 0.08, failure: 0.04, parent: 0.02 },
  standard:     { rigor: 0.475, morale: 0.00, failure: 0.175, parent: 0.15 }
};

// Ordered keyword rules: earlier rules win. Covers every subject's presets.
const CATEGORY_PROFILE_RULES = [
  { match: /extra\s*credit|xtra\s*credit|\bec\b|bonus|retake|redo/, profile: 'extraCredit' },
  { match: /attendance|attendence|atendence/, profile: 'attendance' },
  { match: /participat|binder\s*check|effort|behav|citizenship|conduct|engagement/, profile: 'participation' },
  { match: /final|midterm|benchmark|regents|state\s*assessment/, profile: 'highStakes' },
  { match: /\bexam|\btest|assessment/, profile: 'exam' },
  { match: /quiz|checkpoint/, profile: 'quiz' },
  { match: /proof/, profile: 'proof' },
  { match: /\bdrill|conjugation/, profile: 'drill' },
  { match: /dbq|primary\s*source/, profile: 'dbq' },
  { match: /essay|\bpaper|research|writing/, profile: 'essay' },
  { match: /lab\s*report/, profile: 'labReport' },
  { match: /\blabs?\b|practical/, profile: 'lab' },
  { match: /project|presentation/, profile: 'project' },
  { match: /homework|homewrk|homewrok|hwork|\bhw\b|problem\s*set/, profile: 'homework' },
  { match: /bell\s*ringer|exit\s*ticket/, profile: 'bellRinger' },
  { match: /vocab|term/, profile: 'vocab' },
  { match: /group\s*work|discussion|socratic|seminar|field\s*observation/, profile: 'groupWork' },
  { match: /speaking|oral|listening/, profile: 'speaking' },
  { match: /performance|demo|rehearsal|practice\s*log|studio\s*critique/, profile: 'performance' },
  { match: /reading|annotation|draft|translation|grammar|mechanics/, profile: 'readingLog' },
  { match: /map|timeline|current\s*event|error\s*analysis|safety\s*check|study\s*skills|check\s*in|portfolio|note/, profile: 'lowStakes' },
  { match: /classwork|class\s*wrk|clswrk|handout|worksheet|assignment|activity|practicum|report|notebook/, profile: 'classwork' }
];

// Resolve the impact profile for any category label (preset, alias, typo, or custom).
export function categoryImpactProfile(label) {
  const override = getLabelClassOverride(label);
  if (override === 'soft') return CATEGORY_PROFILES.softDefault;
  if (override === 'hard') return CATEGORY_PROFILES.exam;
  if (override === 'mid') return CATEGORY_PROFILES.standard;
  const text = ` ${String(label || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
  if (text.trim() === '') return CATEGORY_PROFILES.standard;
  for (const rule of CATEGORY_PROFILE_RULES) {
    if (rule.match.test(text)) return CATEGORY_PROFILES[rule.profile];
  }
  const cls = fuzzyCategoryClass(label);
  if (cls === 'hard') return CATEGORY_PROFILES.exam;
  if (cls === 'soft') return CATEGORY_PROFILES.softDefault;
  return CATEGORY_PROFILES.standard;
}

// Compatibility helper: returns the positive rigor load, or 'soft' when the
// category relieves rigor.
export function stakesFactorForCategory(cat) {
  const profile = categoryImpactProfile(cat?.label ?? cat);
  if (profile.rigor < 0) return 'soft';
  return clamp(profile.rigor, 0, 1);
}

export function evaluateSyllabusImpact(syllabus) {
  const categories = syllabus?.categories || [];
  const scale = normalizeCutoffs(syllabus?.cutoffs);
  const policies = syllabus?.policies || { lateWork: 'none', dropLowest: 0 };

  // Average each category's weight across the four quarters. The impact only
  // depends on the category type and its weight — no time-based escalation.
  let rigorLoad = 0;
  let moraleExtra = 0;
  let failureLoad = 0;
  let parentLoad = 0;
  let hardLoad = 0;
  categories.forEach((cat) => {
    const weight = QUARTERS.reduce((sum, q) => sum + weightFor(cat, q), 0) / QUARTERS.length;
    if (weight <= 0) return;
    const profile = categoryImpactProfile(cat.label);
    rigorLoad += weight * profile.rigor;
    moraleExtra += weight * profile.morale;
    failureLoad += weight * profile.failure;
    parentLoad += weight * profile.parent;
    hardLoad += weight * Math.max(0, profile.rigor);
  });

  // Average drift of the letter ladder from the traditional 97/93/90..60 scale.
  const scoreRows = LETTER_ROWS.filter((row) => row.letter !== 'F');
  const ladderShift = scoreRows.reduce(
    (sum, row) => sum + (scale[row.letter] - row.defaultPct), 0
  ) / scoreRows.length;
  const lateSeverity = policies.lateWork === 'zero' ? 3
    : policies.lateWork === 'custom' ? clamp((Number(policies.latePercent) || 0) / 25, 0, 3)
    : { none: 0, '-10': 1, '-25': 2 }[policies.lateWork] ?? 0;
  const drops = Number(policies.dropLowest) || 0;

  const rigor = clamp(
    15
    + rigorLoad
    + ladderShift * 8
    + lateSeverity * 5
    - drops * 2,
    0, 100
  );
  const morale = clamp(
    100 - rigor * 0.6 - lateSeverity * 6 - drops * 3 + moraleExtra,
    0, 100
  );
  const parentRisk = clamp(
    Math.max(0, ladderShift) * 10 + lateSeverity * 5 + parentLoad - drops * 6,
    0, 100
  );
  // Failure risk reacts to each category's own failure coefficient: heavy
  // exams/finals with a strict ladder and harsh late policy fail students fast;
  // attendance, participation and extra credit soften it.
  const failureRisk = clamp(
    20
    + Math.max(0, ladderShift) * 9
    + failureLoad
    + lateSeverity * 7
    - drops * 5,
    0, 100
  );
  const adminScrutiny = clamp(
    Math.max(0, -ladderShift) * 10 + (100 - rigor) * 0.45 + Math.max(0, hardLoad - 70) * 0.3,
    0, 100
  );

  const flags = [];
  if (ladderShift <= -4 || morale >= 85) flags.push('GRADE INFLATION RISK');
  if (ladderShift >= 4 || scale.A >= 95 || failureRisk >= 75) flags.push('HIGH FAILURE RISK');
  if (parentRisk >= 55) flags.push('PARENT COMPLAINT RISK');
  if (adminScrutiny >= 55) flags.push('ADMIN ATTENTION');
  const offQuarter = QUARTERS.find((q) => totalWeight(categories, q) !== 100);
  if (offQuarter) flags.push(`Q${offQuarter} WEIGHTS NOT 100%`);
  if (flags.length === 0) flags.push('BALANCED PROFILE');

  return { rigor, morale, parentRisk, failureRisk, adminScrutiny, flags };
}
