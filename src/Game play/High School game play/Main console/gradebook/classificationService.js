// classificationService.js — analyzes custom grading-category names (including
// misspellings and abbreviations) and classifies them as hard / mid / soft.
// Offline fuzzy matching handles most names; Gemini refines exotic ones when a key exists.

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

import { fuzzyCategoryClass } from './gradeCalculations';

const labelCache = new Map();

export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

function parseGeminiJson(text) {
  try {
    return JSON.parse(stripCodeFences(text));
  } catch {
    return null;
  }
}

async function callGemini(prompt) {
  if (!API_KEY) return null;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch {
    return null;
  }
}

/**
 * Analyzes a custom category name and returns { className, source, reason }.
 * source: 'fuzzy'  — typo-tolerant dictionary/edit-distance match
 *         'ai'     — Gemini analyzed an exotic/unknown name
 *         'guess'  — nothing matched offline and no AI is configured; treated as mid
 * Results are cached per label so repeat reads never re-call the network.
 */
export async function classifyCategoryLabel(label) {
  const key = String(label || '').toLowerCase().trim();
  if (!key) return { className: 'mid', source: 'guess', reason: 'empty name' };
  if (labelCache.has(key)) return labelCache.get(key);

  const local = fuzzyCategoryClass(label);
  if (local) {
    const result = { className: local, source: 'fuzzy', reason: 'matched known category vocabulary' };
    labelCache.set(key, result);
    return result;
  }

  if (!API_KEY) {
    const result = { className: 'mid', source: 'guess', reason: 'unknown name, no AI key' };
    labelCache.set(key, result);
    return result;
  }

  const prompt = `
    A high school teacher made up a custom grading category name. Even if it is misspelled,
    abbreviated, or an inside joke, infer what it means and classify how it affects the class.
    Name: "${label}"
    Classify as exactly one of:
    - "hard": graded knowledge checks and high-stakes work (exams, tests, finals, assessments, major papers).
    - "mid": standard graded work (homework, classwork, quizzes, labs, projects, essays, worksheets).
    - "soft": non-academic-effort factors (participation, attendance, behavior, effort, engagement).
    Respond ONLY with raw JSON, no markdown:
    {"class":"hard"|"mid"|"soft","reason":"one short sentence explaining the interpretation"}
  `;
  const raw = await callGemini(prompt);
  const parsed = parseGeminiJson(raw);
  const className = parsed && ['hard', 'mid', 'soft'].includes(parsed.className) ? parsed.className : 'mid';
  const result = {
    className,
    source: className && parsed ? 'ai' : 'guess',
    reason: parsed?.reason || "couldn't read AI reply; treated as standard graded work"
  };
  labelCache.set(key, result);
  return result;
}

