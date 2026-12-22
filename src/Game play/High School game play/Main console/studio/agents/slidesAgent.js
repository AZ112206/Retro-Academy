// slidesAgent.js — generates VISUAL-ONLY classroom slides: one bold academic
// title + one minimal ASCII visual prop + one caption. ZERO bullet points, by
// design and by enforcement. AI supplies the wording and art choice; a
// deterministic offline template covers no-key play.

import { callGemini, parseGeminiJson } from './geminiClient.js';
import { screenPrompt } from '../contentFilter.js';
import { deriveSubject } from './handoutAgent.js';
import { SUBJECT_TAG, subjectKeyFromCourse } from '../courseModel.js';

export const ART_STYLES = ['chart', 'flow', 'cycle', 'molecule', 'globe', 'book', 'clock', 'doodle'];

const ASCII_ART = {
  chart: [
    '  ^',
    '  |            ██',
    '  |        ██  ██',
    '  |    ██  ██  ██  ██',
    '  |██  ██  ██  ██  ██',
    '  +---------------------->'
  ],
  flow: [
    '  ┌──────┐     ┌──────┐     ┌──────┐',
    '  │  A   │ --> │  B   │ --> │ ???  │',
    '  └──────┘     └──────┘     └──────┘',
    '   cause        effect       you decide'
  ],
  cycle: [
    '      ┌────────────┐',
    '      v            │',
    '  [ STAGE 1 ]  [ STAGE 2 ]',
    '      ^            │',
    '      └─[ STAGE 3 ]┘'
  ],
  molecule: [
    '        O',
    '       / \\',
    '      H   H',
    '  (science! sort of)'
  ],
  globe: [
    '      ,--.',
    '   ,--(  )--.',
    '  (          )',
    '   `--(____)--\'',
    '      WORLD'
  ],
  book: [
    '   ______ ______',
    '  |      |      |',
    '  | TEXT | MORE |',
    '  |______|______|',
    '   READ   IT'
  ],
  clock: [
    '     .--.',
    '    | o  |',
    '    |    |',
    '    | o  |',
    '    `-----\'',
    '   time is passing'
  ],
  doodle: [
    '      \\|/',
    '     -- o --',
    '      /|\\',
    '     / | \\',
    '   (staring class)'
  ]
};

export function buildOfflineSlides({ topic = '', style = 'chart', courseLabel = '', controls = {} } = {}) {
  const topicText = String(topic || '').trim();
  const styleKey = ASCII_ART[style] ? style : ART_STYLES[topicText.length % ART_STYLES.length];
  const key = subjectKeyFromCourse(courseLabel) || (deriveSubject(topic) === 'GENERAL ACADEMIC' ? 'general' : 'social');
  return {
    kindLabel: 'SLIDES',
    title: topicText ? topicText.toUpperCase() : 'SLIDES',
    subject: courseLabel || SUBJECT_TAG[key] || deriveSubject(topic),
    caption: offlineCaption(topicText, styleKey, controls.vibe),
    artText: ASCII_ART[styleKey].join('\n'),
    artStyle: styleKey,
    source: 'offline'
  };
}

function offlineCaption(rawTopic, styleKey, vibe = 'clean') {
  const topicText = rawTopic || 'Today';
  const captions = {
    chart: `${topicText}: numbers went SOMEWHERE. Ask me which.`,
    flow: `${topicText} cause → effect → you explain the missing box.`,
    cycle: `${topicText} never ends. Neither will grading.`,
    molecule: `${topicText} holds together. Barely. Like this class.`,
    globe: `${topicText}: it happened somewhere. We live there.`,
    book: `${topicText} — the reading is the homework. Sorry.`,
    clock: `${topicText} in 45 minutes. The clock does not care.`,
    doodle: `${topicText}. The doodle is not on the test. Everything else is.`
  };
  const caps = { ...captions };
  if (vibe === 'minimal') {
    caps.clock = `${topicText}. Look at it. That is the lesson.`;
    caps.chart = `${topicText}: a chart exists.`;
  }
  if (vibe === 'chaotic') {
    caps.chart = `${topicText}: the numbers were possessed. We handle possession in unit 7.`;
    caps.doodle = `${topicText}. Yes, that is me. No, I am not okay.`;
  }
  if (vibe === 'wall') {
    caps.clock = `${topicText}. Copy the board. Word for word. There is a quiz.`;
  }
  return caps[styleKey] || caps.chart;
}

// The zero-bullet rule, enforced on anything the AI (or a bug) sends back.
export function stripBulletPoints(text) {
  return String(text ?? '').replace(/^[ \t]*(?:[-–—*•·]|>\s|\d+[.)])[ \t]+/gm, '· ');
}

export async function generateSlides({ topic = '', preset = {}, courseLabel = '', controls = {} } = {}) {
  const check = screenPrompt(topic);
  if (!check.allowed) {
    return { blocked: true, rule: check.rule, reason: check.reason };
  }

  const topicText = String(topic || '').trim();
  const prompt = `
    You are designing ONE visual-only whiteboard slide for a retro high school
    teacher-simulator game. Topic: "${topicText.slice(0, 120)}".
    Rules: ONE bold academic title (max 6 words), ZERO bullet points, zero lists.
    Pick ONE visual prop style from: ${ART_STYLES.join(', ')}.
    Caption: one dry, funny-but-academic teacher sentence (max 18 words). Classroom-safe.
    Respond ONLY with raw JSON, no markdown:
    {"title":"...","style":"chart|flow|cycle|molecule|globe|book|clock|doodle","caption":"..."}
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? parseGeminiJson(raw) : null;

  let title = stripBulletPoints(parsed?.title);
  const caption = stripBulletPoints(parsed?.caption);
  const artStyle = parsed && ART_STYLES.includes(parsed.style) ? parsed.style : null;

  // AI wording wins when it passes shape checks; otherwise the topic itself
  // becomes the slide and the offline template fills the rest.
  if (title && caption) {
    title = title.replace(/\s+/g, ' ').trim().slice(0, 60);
    const key = courseLabel ? (SUBJECT_TAG[subjectKeyFromCourse(courseLabel)] ? subjectKeyFromCourse(courseLabel) : 'general') : 'general';
    return {
      blocked: false,
      doc: {
        kindLabel: 'SLIDES',
        title: title.toUpperCase(),
        subject: courseLabel || SUBJECT_TAG[key] || deriveSubject(topic),
        caption: caption.trim().slice(0, 140),
        artText: ASCII_ART[artStyle || (ART_STYLES[topicText.length % ART_STYLES.length])].join('\n'),
        artStyle,
        source: 'ai'
      }
    };
  }

  return { blocked: false, doc: buildOfflineSlides({ topic, style: preset.style || 'chart', courseLabel, controls }) };
}
