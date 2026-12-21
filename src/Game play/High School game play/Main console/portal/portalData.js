// portalData.js — offline generators for the PORTAL (LMS parody app):
// student stream comments, late excuses, blank/wrong-file upload glitches,
// suspected copy-paste/AI flags, submission simulation, and auto-grading.
// Pure + deterministic-in-shape so tests can lock the behavior.

export const STATUS = {
  TURNED_IN: 'TURNED IN',
  LATE: 'LATE',
  MISSING: 'MISSING',
  EXCUSED: 'EXCUSED',
  FLAGGED: 'FLAGGED'
};

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const roll = (chance) => Math.random() < chance;

// ---------------------------------------------------------------------------
// stream comments
// ---------------------------------------------------------------------------

const COMMENT_POOLS = {
  due: [
    'Wait is this due TOMORROW??',
    'the portal says there is no due date and i am choosing to believe that',
    'due date is in ms-paint handwriting levels of confusing',
    'so when I say due tomorrow, is that like... due? due?',
    'i have 3 other things due tomorrow. i am legally required to tell you this'
  ],
  brokenLink: [
    'The PDF link is broken',
    'the file downloads as "document(34).tmp" and opens in 2 frames of a horse',
    'link goes to a 404 page that says "you had one job" which feels targeted',
    'the attachment is 0 bytes. i attached a screenshot of my tears instead',
    'PORTAL ERROR: FOLDER DOES NOT EXIST. neither does my motivation'
  ],
  extension: [
    'Can we get an extension pls half the class is at a track meet',
    'band trip. orchestra trip. also a parade for some reason. please',
    'my whole table group is at the JV game. an extension would be academically merciful',
    'can i have until monday. i will do anything. legal things'
  ],
  panic: [
    'FORTY QUESTIONS. ninety minutes. i have seen horror movies that end better',
    'my printer just printed an error message about the error message',
    'i read the study guide and now i know LESS',
    'brutal. completely brutal. my parents are going to hear about this',
    'is it too late to transfer schools. asking for me',
    'the guessing penalty is psychological warfare and i am NOT okay'
  ],
  easy: [
    'this took me 4 minutes including logging in',
    'finally an assignment that respects my weekend',
    'is there a trick. there has to be a trick',
    'i did it during the announcements and got 100. we move'
  ],
  digital: [
    'uploaded it. portal says "submitting..." forever. iconic',
    'i pasted from notes and the portal auto-flagged me?? it WAS my notes',
    'why does the portal think my meme insert is inappropriate. it was a GOOD meme',
    'portal logged me out mid-essay. my essay is gone. i am also gone'
  ],
  paper: [
    'printer is out of ink AGAIN. sending a written apology instead',
    'my dog did not eat my homework but the copier ate my paper. close enough',
    'left it in my locker. locker code is 28-4-... wait nevermind'
  ],
  inflation: [
    'why is this quiz worth 1,000 points?!',
    'ONE question is worth 50 points?? one. question.',
    'the single FRQ is 500 points. that is not a test that is a hostage situation',
    'so if i miss the essay i fail everything. cool. cool cool cool',
    '2 questions x 50 pts. why even include the other 38 questions'
  ],
  confused: [
    'The assignment is... blank??',
    'is the quiz in invisible ink. is this a mime assignment',
    'portal says TOTAL: 0 PTS. i have achieved nothing and i fear everything',
    'did the printer die mid-run. blink twice if the assignment exists',
    'my dog could have done this assignment. no offense to the assignment'
  ],
  rubric: [
    'there is a RUBRIC. on the BACK PAGE. we are being evaluated by a committee now',
    'the rubric scores PRESENTATION. my handwriting has never met a good score',
    'who knew homework came with a rubric... my parents are thrilled actually',
    'criteria: ACADEMIC ACCURACY. i have never met accuracy in my life'
  ],
  general: [
    'ok bet',
    'the real homework was the posts we complained about along the way',
    'portal notifications in 2026, we are truly back'
  ]
};

/** 2–4 reactive comments for a post, driven by the situation. */
export function buildStudentComments({
  students, panic = 'LOW', submission = 'paper', dueSoon = true, brokenLink = false, variance = null,
  blankPaper = false, rubric = false
}) {
  const count = 2 + Math.floor(Math.random() * 3); // 2..4
  const pool = [];
  if (brokenLink) pool.push('brokenLink');
  if (panic === 'HIGH' || panic === 'CRITICAL') pool.push('panic', 'panic', 'due');
  else if (panic === 'MOD') pool.push('panic', 'extension');
  if (blankPaper) pool.push('confused', 'confused', 'due');
  if (rubric) pool.push('rubric');
  // absurd point weighting / inflated totals breed their own brand of panic
  const inflatedShare = Number(variance?.share) || 0;
  const inflatedTotal = Number(variance?.totalPoints) || 0;
  const outrageous = inflatedShare >= 0.25 || inflatedTotal >= 400;
  if (outrageous) pool.push('inflation', 'inflation', 'panic');
  if (dueSoon) pool.push('due', 'extension');
  if (submission === 'digital') pool.push('digital');
  else pool.push('paper');
  pool.push('general');
  // a genuinely light assignment invites the smug ones
  if (panic === 'LOW' && roll(0.35)) pool.push('easy');

  const poolCopy = [...pool];
  const comments = [];
  const guaranteed = blankPaper ? 'confused' : (outrageous ? 'inflation' : (rubric ? 'rubric' : (panic === 'HIGH' || panic === 'CRITICAL') ? 'panic' : null));
  for (let i = 0; i < count; i += 1) {
    let key;
    if (guaranteed && i === 0) key = guaranteed;
    else key = poolCopy.length ? poolCopy.splice(Math.floor(Math.random() * poolCopy.length), 1)[0] : pick(Object.keys(COMMENT_POOLS));
    const student = students && students.length ? pick(students) : null;
    comments.push({
      id: `cmt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}_${i}`,
      studentId: student?.id || `guest_${i}`,
      studentName: student?.name || 'A Student',
      kind: key,
      complaint: key === 'brokenLink' || key === 'extension' ? key : null,
      body: pick(COMMENT_POOLS[key]),
      ts: 'P4 · TODAY',
      unread: true,
      resolved: false,
      flaggedToAdmin: false
    });
  }
  return comments;
}

/** Build the announcement post a STUDIO push (or a reminder) creates. */
export function buildPost({ kind = 'assignment', title, meta = {} } = {}) {
  return {
    id: `post_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    kind,
    period: meta.period ?? 2,
    title: title || (kind === 'reminder' ? 'REMINDER' : 'Posted to class'),
    body: meta.body || '',
    meta,
    ts: 'TODAY',
    unread: true,
    comments: []
  };
}

export function assignmentPostBody({ title, kindLabel, dueLabel, points }) {
  return `NEW CLASSWORK: ${title} (${kindLabel || 'ASSIGNMENT'}) — due ${dueLabel || 'soon'}, worth ${points || '?'} points. Posted to the portal. The portal did not crash this time. Progress.`;
}

export function reminderPostBody(title) {
  return `REMINDER: "${title}" is open in CLASSWORK. Missing it counts as missing it, which is a circular but legally sound definition.`;
}

// ---------------------------------------------------------------------------
// anomalies: late excuses, blank uploads, suspected AI/copy-paste
// ---------------------------------------------------------------------------

const EXCUSE_NOTES = [
  'sorry!! internet went out at 10:58pm. i was ONE minute from submitting. i have a witness (my cat)',
  'my little brother unplugged the router because it "sounded weird". a case study in itself',
  'family emergency: my grandmother is flying in and the airport is 45 min away. i can explain in person',
  'was at a track meet until 9. coach has no mercy and neither does the bus schedule',
  'laptop updated itself for 2 hours. windows believes in deadlines more than i do'
];

const BLANK_UPLOADS = [
  { fileName: 'final_final_v2.docx', note: '0 KB — turned in an empty document with formatting so clean it hurts' },
  { fileName: 'spongebob_dancing.gif', note: 'wrong file: a 4-second meme that is, admittedly, a perfect loop' },
  { fileName: 'notes_backup_2019.pdf', note: 'uploaded notes from a DIFFERENT CLASS from THREE YEARS ago' },
  { fileName: 'untitled(41).docx', note: 'blank doc, but the file was renamed with intent (41 attempts)' }
];

const AI_FLAGS = [
  { fileName: 'essay_final.docx', note: 'suspiciously polished: flawless transitions, cites a source that does not exist ("per the unit 7 syllabus, page 12 of infinity")', similarity: 0.92 },
  { fileName: 'short_answer.docx', note: 'five-sentence answer, em-dashes, vocabulary this student has never once used aloud. "Utilize."', similarity: 0.88 },
  { fileName: 'homework_set.pdf', note: 'answers identical to the classmate submitted 7 minutes earlier, including the same wrong answer on item 3', similarity: 0.97 },
  { fileName: 'lab_report.docx', note: 'AI-flavored text: 0 contractions, 3 citations of a worksheet that does not exist, ends with "In conclusion, the experiment was experiment."', similarity: 0.9 }
];

export function lateExcuse(assignmentTitle) {
  const note = pick(EXCUSE_NOTES);
  return { note: assignmentTitle ? `${note} (re: ${assignmentTitle})` : note, kind: 'lateExcuse' };
}

export function blankUpload() {
  return { ...pick(BLANK_UPLOADS), kind: 'blankUpload' };
}

export function aiFlag() {
  return { ...pick(AI_FLAGS), kind: 'suspectedAI' };
}

/**
 * Simulate initial submission statuses for one assignment across the roster.
 * Panic/digital pressure from STUDIO directly shapes missing/late/flag rates.
 */
export function simulateSubmissions({ students, assignmentTitle = '', panic = 'LOW', digital = false, gradingMode = 'full' }) {
  const statuses = {};
  const missingBase = { LOW: 0.06, MOD: 0.13, HIGH: 0.26, CRITICAL: 0.4 }[panic] ?? 0.1;
  const lateBase = { LOW: 0.1, MOD: 0.16, HIGH: 0.25, CRITICAL: 0.22 }[panic] ?? 0.12;
  students.forEach((student) => {
    const attendancePressure = (100 - (student.attendance ?? 80)) / 220; // chronically absent miss more
    const r = Math.random();
    const missingChance = missingBase + attendancePressure;
    let status;
    if (r < missingChance) status = STATUS.MISSING;
    else if (r < missingChance + lateBase) status = STATUS.LATE;
    else if (roll(0.05)) status = STATUS.EXCUSED;
    else status = STATUS.TURNED_IN;

    const entry = { status, score: null, flag: null, excuse: null, flaggedToAdmin: false };

    // flags — overwhelmingly digital, weighted by panic and low behavior
    const flagChance = digital ? 0.16 + (panic === 'HIGH' || panic === 'CRITICAL' ? 0.08 : 0) : 0.03;
    if (status !== STATUS.EXCUSED && roll(flagChance)) {
      entry.status = STATUS.FLAGGED;
      if (roll(0.55)) entry.flag = aiFlag();
      else entry.flag = blankUpload();
    }

    if (status === STATUS.LATE && roll(0.45)) {
      entry.excuse = lateExcuse(assignmentTitle);
    }
    // completion-check homework is graded generously on the spot
    if (gradingMode === 'completion' && (status === STATUS.TURNED_IN || status === STATUS.LATE)) {
      entry.score = null; // left for auto-grade to fill with full credit
    }
    statuses[student.id] = entry;
  });
  return statuses;
}

// ---------------------------------------------------------------------------
// auto-grading
// ---------------------------------------------------------------------------

/**
 * Fill scores for every collected submission. Grade on the student's academic
 * base (grades trait) adjusted by panic (harder material scores lower) and
 * grading mode (completion check = everyone who turned something in passes).
 */
export function autoGradeScores({ students, statuses, expectedAvg = 78, gradingMode = 'full', deductLate = 10 }) {
  const scores = {};
  students.forEach((student) => {
    const entry = statuses[student.id];
    if (!entry || entry.status === STATUS.MISSING || entry.status === STATUS.EXCUSED) return;
    if (entry.status === STATUS.FLAGGED && entry.flag) return; // flagged stack waits for the teacher

    let score;
    if (gradingMode === 'completion') {
      score = 100; // touched the paper → credit
    } else {
      const base = (student.grades ?? 75) + ((student.grades ?? 75) - expectedAvg) * 0.45;
      const wobble = Math.random() * 16 - 8;
      score = Math.round(Math.max(0, Math.min(100, base + wobble)));
    }
    if (entry.status === STATUS.LATE) score = Math.max(0, score - deductLate);
    scores[student.id] = score;
  });
  return scores;
}

/** Counts for classwork status bars and the dock badge. */
export function summarizeStatuses(statuses = {}) {
  const counts = { turnedIn: 0, late: 0, missing: 0, missingOrFlagged: 0, flagged: 0, excused: 0, unresolvedFlags: 0, unresolvedComplaints: 0 };
  Object.values(statuses).forEach((entry) => {
    if (entry.status === STATUS.TURNED_IN) counts.turnedIn += 1;
    else if (entry.status === STATUS.LATE) counts.late += 1;
    else if (entry.status === STATUS.MISSING) counts.missing += 1;
    else if (entry.status === STATUS.EXCUSED) counts.excused += 1;
    else if (entry.status === STATUS.FLAGGED) {
      counts.flagged += 1;
      counts.missingOrFlagged += 1;
      if (entry.flag && !entry.reviewed) counts.unresolvedFlags += 1;
    }
  });
  counts.missingOrFlagged += counts.missing;
  return counts;
}

export function countUnreadComplaints(posts = []) {
  let count = 0;
  posts.forEach((post) => {
    (post.comments || []).forEach((comment) => {
      if (comment.complaint && !comment.resolved) count += 1;
    });
  });
  return count;
}
