// geminiClient.js — shared transport for every STUDIO agent. Mirrors the call
// pattern from emailAIService.js: strict JSON extraction, silent failure (the
// caller always owns an offline fallback), and a no-op when no key is set.
// LOCAL AI MODE: when the player toggles `AI: LOCAL` (Ollama running on
// :11434), this transport routes there first — one branch serves every
// agent call site; mode off / dead server = the legacy path (null → the
// callers' offline builders, untouched).

import { getAIMode, generateText } from '../../../../../services/localLLM.js';

const API_KEY = import.meta.env?.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

export function stripCodeFences(text) {
  return String(text ?? '').replace(/```json/gi, '').replace(/```/g, '').trim();
}

export function parseGeminiJson(text) {
  try {
    return JSON.parse(stripCodeFences(text));
  } catch {
    return null;
  }
}

export async function callGemini(prompt) {
  if (getAIMode() === 'local') {
    // LOCAL (Ollama): plain completion; the caller parses with the same fences.
    const direct = await generateText({
      system: 'You write classroom-safe content for a retro high-school teacher simulator. Respond in the exact shape the user prompt demands.',
      prompt,
      temperature: 0.8,
      fallback: null
    });
    return direct ?? null;
  }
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

export const clampInt = (value, min, max, fallback) => {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
};
