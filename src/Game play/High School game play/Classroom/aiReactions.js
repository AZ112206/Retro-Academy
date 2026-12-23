// aiReactions.js — optional LOCAL-AI flavored classroom reactions. When the
// player runs `AI: LOCAL` (Ollama), typed student prompts / key room moments
// get AI-generated reply + thought lines with clamped meter deltas (±8).
// Every helper is null/`null`-shaped on any failure — the deterministic
// baseline in ClassroomLive applies whenever the AI is unavailable.

import { generateJSON } from '../../../services/localLLM.js';

// The modular classroomAgent now drives live classroom reactions (whiteboard,
// class prompts, student messages, hand-outs). Re-exported here so ClassroomLive
// and other callers keep one classroom AI entry point.
export {
  reactToWhiteboard,
  reactToClassPrompt,
  reactToStudentMessage,
  reactToHandOut,
  reactToRoomDrift,
  errorLabel as classroomAIErrorLabel
} from '../../../services/agents/classroomAgent/index.js';

const clamp100 = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

/** Clamp an AI meter delta to the spec'd safe range (-8..+8). */
export function clampDelta(delta = {}) {
  const clamp = (value) => Math.max(-8, Math.min(8, Math.round(Number(value) || 0)));
  return {
    focus: clamp(delta.focus),
    noise: clamp(delta.noise),
    morale: clamp(delta.morale),
    trust: clamp(delta.trust),
    panic: clamp(delta.panic)
  };
}

const SYSTEM = 'You react as one high-school student in a retro teacher simulator. Mildly dry voice, classroom-safe, max 25 words per field.';

/**
 * The SAY / TYPE TO STUDENT flow: returns { reply, thought, delta } or null.
 * delta is pre-clamped (±8); meters application stays in ClassroomLive.
 */
export async function aiStudentReply({ text = '', student = null, meters = {}, boardText = '' } = {}) {
  const fallback = null;
  const result = await generateJSON({
    system: SYSTEM,
    prompt: `The teacher says to ${student?.name || 'a student'} (trait: ${student?.trait || 'student'}, behavior ${student?.behavior ?? 50}/100): "${String(text).slice(0, 120)}"
Classroom right now: focus ${meters?.focus ?? 50}, noise ${meters?.noise ?? 25}, morale ${meters?.morale ?? 60}. Whiteboard: "${String(boardText || 'blank').slice(0, 100)}".
Respond with strict JSON only: {"reply": "what the student says back", "thought": "their thought bubble", "delta": {"focus": n, "noise": n, "morale": n, "trust": n, "panic": n}} — delta numbers in -8..8.`,
    temperature: 0.85,
    fallback
  });
  if (!result || typeof result !== 'object') return null;
  const reply = String(result.reply || '').trim();
  const thought = String(result.thought || '').trim();
  if (!reply && !thought) return null;
  return { reply, thought, delta: clampDelta(result.delta || {}) };
}

/**
 * Best-effort flavor for key room moments (blank-board hand-outs, confiscated
 * phones, PROMPT actions). Returns { thoughts: {studentId: line}, delta } or
 * null — the deterministic quips stay the baseline.
 */
export async function aiRoomFlavor(kind = '', roster = [], context = {}) {
  const picked = (roster || []).filter(Boolean).slice(0, 3);
  if (!picked.length) return null;
  const names = picked.map((student) => `${student.name} (${student.trait})`).join('; ');
  const result = await generateJSON({
    system: SYSTEM,
    prompt: `Room moment kind: "${kind}". Students: ${names}. Classroom: focus ${context?.meters?.focus ?? 50}, noise ${context?.meters?.noise ?? 25}. Whiteboard: "${String(context?.boardText || 'blank').slice(0, 100)}". Recent event: ${String(context?.event || '').slice(0, 100)}.
Respond with strict JSON only: {"thoughts": {name: "their one-line reaction"}, "delta": {"focus": n, "noise": n, "morale": n, "trust": n, "panic": n}} — delta numbers in -8..8.`,
    temperature: 0.9,
    fallback: null
  });
  if (!result || typeof result !== 'object') return null;
  const thoughts = {};
  picked.forEach((student) => {
    const line = String(result.thoughts?.[student.name] || '').trim();
    if (line) thoughts[student.id] = line;
  });
  if (!Object.keys(thoughts).length) return null;
  return { thoughts, delta: clampDelta(result.delta || {}) };
}
