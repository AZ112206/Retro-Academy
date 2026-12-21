// quizAgent.js — generates Quizzes / Pop Quizzes / Unit Tests / Exit Tickets
// as a numbered exam paper: multiple-choice + short answer, total points,
// answer key. AI when a Gemini key exists; deterministic offline template
// otherwise. Re-runs the content filter as a second guard.

import { callGemini, parseGeminiJson, clampInt } from './geminiClient.js';
import { screenPrompt } from '../contentFilter.js';
import { deriveSubject } from './handoutAgent.js';
import { defaultTopicFor, LAYOUT_FOR_SUBJECT, SUBJECT_TAG, subjectKeyFromCourse } from '../courseModel.js';

const KIND_LABEL = {
  quiz: 'QUIZ',
  test: 'UNIT TEST',
  exam: 'EXAM',
  'exit ticket': 'EXIT TICKET'
};

// Reuse the handout agent's formula/reference banks for math + science quizzes.
import { FORMULA_BOX } from './handoutAgent.js';

function quizDirections(kind, controls = {}) {
  const base = kind === 'exit ticket'
    ? 'Hand in before you leave.'
    : 'No talking. Eyes on your own paper. Bubble or write clearly. Unreadable = wrong.';
  const note = {
    allowed: ' OPEN NOTE: your binder may help, but the clock does not care.',
    banned: ' CLOSED NOTE: eyes up, phones in bags.'
  }[controls.openNote || 'banned'];
  const vibe = controls.vibe === 'wall'
    ? ' FULL SENTENCES REQUIRED. ONE-WORD ANSWERS SCORE ZERO.'
    : controls.vibe === 'minimal' ? ' Answer only what was covered. Nothing tricky. I promise.'
    : controls.vibe === 'chaotic' ? ' There is at least one joke in the options. It is not the right answer. Probably.'
    : '';
  return `${base}${note}${vibe}`;
}

const DIFFICULTY_VOICE = {
  easy: 'gentle and confidence-building; forgiving wording',
  standard: 'fair standard-course rigor',
  brutal: 'unforgiving, tricky distractors, zero mercy — classic brutal exam voice'
};

export function buildOfflineQuiz({ topic, kind = 'quiz', count = 5, difficulty = 'standard', subjectKey = null, courseLabel = '', controls = {} } = {}) {
  const safeKind = KIND_LABEL[kind] ? kind : 'quiz';
  const topicText = String(topic || '').trim() || defaultTopicFor(subjectKey || 'general');
  const key = subjectKey && LAYOUT_FOR_SUBJECT[subjectKey] ? subjectKey : subjectKeyFromCourse(courseLabel) || 'general';
  const shortCount = safeKind === 'exit ticket' ? count : Math.min(3, Math.max(1, count - 2));
  const mcCount = Math.max(0, count - shortCount);
  const pointsEachMC = safeKind === 'exam' ? 4 : 2;
  const pointsEachShort = safeKind === 'exam' ? 10 : safeKind === 'test' ? 8 : 5;

  const mcItems = Array.from({ length: mcCount }, (_, i) => ({
    type: 'mc',
    points: pointsEachMC,
    prompt: offlineMcPrompt(topicText, difficulty, i),
    options: offlineMcOptions(topicText, difficulty, i),
    answer: difficulty === 'brutal' ? 0 : i % 4
  }));

  const shortItems = Array.from({ length: shortCount }, (_, i) => ({
    type: 'short',
    points: pointsEachShort,
    prompt: offlineShortPrompt(topicText, difficulty, i)
  }));

  const items = [...mcItems, ...shortItems];
  const totalPoints = items.reduce((sum, item) => sum + item.points, 0);

  return {
    kindLabel: KIND_LABEL[safeKind],
    title: `${KIND_LABEL[safeKind]}: ${topicText}`,
    subject: courseLabel || SUBJECT_TAG[key] || deriveSubject(topic),
    subjectKey: key,
    directions: quizDirections(safeKind, controls),
    sections: [{ title: safeKind === 'exit ticket' ? 'TODAY\'S CHECK' : `${KIND_LABEL[safeKind]} QUESTIONS`, items }],
    extras: (key === 'math' || key === 'chemistry' || key === 'physics') ? { formulaBox: FORMULA_BOX[key], workLabel: 'Show your work:' } : {},
    totalPoints,
    answerKey: items.map((item, i) => (
      item.type === 'mc'
        ? `${i + 1}. ${String.fromCharCode(65 + item.answer)} — ${item.options[item.answer]}`
        : `${i + 1}. ${difficulty === 'brutal' ? 'Rigorous, evidence-heavy answer required.' : 'Any answer that addresses the core idea of ' + topicText + '.'}`
    )),
    source: 'offline'
  };
}

function offlineMcPrompt(topicText, difficulty, index) {
  const frames = {
    easy: [
      `Which statement best describes ${topicText}?`,
      `Which example clearly shows ${topicText} in action?`,
      `Pick the correct basic definition of ${topicText}.`
    ],
    standard: [
      `Applying what we studied: which option shows ${topicText} causing the outcome?`,
      `Which pair of facts correctly pairs with ${topicText}?`,
      `A student claimed X about ${topicText}. Which evidence supports the claim?`
    ],
    brutal: [
      `Which option is the ONLY defensible interpretation of ${topicText}?`,
      `Two scenarios are nearly identical except one detail — which still fails as ${topicText}?`,
      `Select the option whose reasoning about ${topicText} does NOT collapse on inspection.`
    ]
  };
  const bank = frames[difficulty] || frames.standard;
  return bank[index % bank.length];
}

function offlineMcOptions(topicText, difficulty, index) {
  if (difficulty === 'brutal') {
    return [
      `The correct-but-annoyingly-worded reading of ${topicText} (option set ${index + 1})`,
      'The tempting trap with one swapped term',
      'The overgeneralized distractor',
      'The answer that sounds scholarly and means nothing'
    ];
  }
  return [
    `Correct application of ${topicText}`,
    'Close, but confuses cause with correlation',
    'Describes a related but different concept',
    'Correct definition, wrong context'
  ];
}

function offlineShortPrompt(topicText, difficulty, index) {
  const frames = {
    easy: [
      `In 2–3 sentences, explain ${topicText} like the notes say.`,
      `Give one real-world example of ${topicText}.`,
      `What is the most important thing to remember about ${topicText}?`
    ],
    standard: [
      `Explain how ${topicText} works, then give one piece of evidence.`,
      `Compare two effects of ${topicText}. Support each with a detail.`,
      `Trace the sequence we covered in class involving ${topicText}.`
    ],
    brutal: [
      `Defend or attack the thesis: "${topicText} explains more than any rival theory." Cite specifics.`,
      `Two claims about ${topicText} conflict below. Resolve them with evidence, or mark both wrong.`,
      `Prove you understand ${topicText} deeply enough to teach it. Vague answers score zero.`
    ]
  };
  const bank = frames[difficulty] || frames.standard;
  return bank[index % bank.length];
}

//
// --- AI path ----------------------------------------------------------------
//

export async function generateQuiz({ topic = '', kind = 'quiz', preset = {}, subject = '', subjectKey = null, courseLabel = '', controls = {} } = {}) {
  const check = screenPrompt(topic);
  if (!check.allowed) {
    return { blocked: true, rule: check.rule, reason: check.reason };
  }

  const safeKind = KIND_LABEL[kind] ? kind : 'quiz';
  const key = subjectKey && LAYOUT_FOR_SUBJECT[subjectKey] ? subjectKey : subjectKeyFromCourse(courseLabel) || 'general';
  const count = clampInt(preset.count, 3, 20, safeKind === 'exit ticket' ? 3 : 8);
  const difficulty = controls.difficulty && controls.difficulty !== 'grade' ? controls.difficulty : (preset.difficulty || 'standard');
  const pointsEachMC = clampInt(preset.pointsEachMC ?? (safeKind === 'exam' ? 4 : 2), 1, 10, 2);
  const pointsEachShort = clampInt(preset.pointsEachShort ?? (safeKind === 'exam' ? 10 : 5), 1, 25, 5);
  const topicText = String(topic || '').trim() || defaultTopicFor(key);

  const prompt = `
    You are writing a printable ${KIND_LABEL[safeKind]} for a retro high school teacher-simulator game.
    Course: ${courseLabel || 'a high school course'} (${SUBJECT_TAG[key]}). Topic: "${topicText.slice(0, 120)}".
    Difficulty: ${DIFFICULTY_VOICE[difficulty] || DIFFICULTY_VOICE.standard}. Open-note: ${controls.openNote || 'banned'}.
    Mix multiple-choice and short-answer questions — roughly 2 MC per 1 short answer, ${count} questions total.
    MC questions: 4 options, exactly one correct (rotate the correct position).
    Short questions: a concrete task 1-2 sentences long. Vibe: ${controls.vibe || 'clean academic'}.
    Teacher voice: dry, slightly funny, school-appropriate. Everything must stay classroom-safe.
    Respond ONLY with raw JSON, no markdown:
    {"title":"... (max 60 chars)","directions":"1-2 sentences",
     "items":[{"type":"mc","prompt":"...","options":["A","B","C","D"],"answer":0},
              {"type":"short","prompt":"..."}],
     "answerKey":["short correct answer per item"]}
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? parseGeminiJson(raw) : null;
  const fallbackQuiz = buildOfflineQuiz({ topic: topicText, kind: safeKind, count, difficulty, subject, subjectKey: key, courseLabel, controls });

  if (parsed && Array.isArray(parsed.items) && parsed.items.length >= 3) {
    const items = parsed.items.map((item) => {
      if (item?.type === 'mc' && Array.isArray(item.options) && item.options.length === 4) {
        return {
          type: 'mc',
          points: pointsEachMC,
          prompt: String(item.prompt || '').slice(0, 220),
          options: item.options.map((option) => String(option).slice(0, 90)),
          answer: clampInt(item.answer, 0, 3, 0)
        };
      }
      return {
        type: 'short',
        points: pointsEachShort,
        prompt: String(item?.prompt || `Explain one thing we learned about ${topicText}.`).slice(0, 220)
      };
    }).filter((item) => item.prompt);

    if (items.length >= 3) {
      const totalPoints = items.reduce((sum, item) => sum + item.points, 0);
      return {
        blocked: false,
        doc: {
          kindLabel: KIND_LABEL[safeKind],
          title: String(parsed.title || fallbackQuiz.title).slice(0, 70),
          subject: courseLabel || fallbackQuiz.subject,
          subjectKey: key,
          directions: String(parsed.directions || quizDirections(safeKind, controls)).slice(0, 240),
          sections: [{ title: `${KIND_LABEL[safeKind]} QUESTIONS`, items }],
          extras: fallbackQuiz.extras,
          totalPoints,
          answerKey: (Array.isArray(parsed.answerKey) ? parsed.answerKey : []).map((line) => String(line).slice(0, 200)),
          source: 'ai'
        }
      };
    }
  }

  return {
    blocked: false,
    doc: buildOfflineQuiz({ topic: topicText, kind: safeKind, count, difficulty, subject, subjectKey: key, courseLabel, controls })
  };
}
