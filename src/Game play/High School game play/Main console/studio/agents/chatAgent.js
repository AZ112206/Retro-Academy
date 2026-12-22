// chatAgent.js — the STUDIO multi-turn AI chatbot agent core. Local mode
// (Ollama, qwen3.5:4b) does natural-language turns returning structured
// agent responses; OFFLINE TEMPLATE MODE stays deterministic (labeled), and
// a dead Ollama surfaces a CLEAR retry error instead of placeholder filler.
// Pure + testable: turns, the surgical doc editor, and payload validation.

import { getAIMode, generateJSON } from '../../../../../services/localLLM.js';
import { offlinePlanFor } from './planAgent.js';
import { classifyTool } from './planAgent.js';

export const AGENT_ACTIONS = ['none', 'plan', 'build', 'update_item', 'update_meta'];
export const OLLAMA_ERROR_MESSAGE =
  'Could not reach Ollama at http://localhost:11434 — make sure qwen3.5:4b is running, then click Retry.';

/** Compact summary of the current Studio draft for the agent context. */
export function summarizeDraft(doc = null, planCard = null) {
  const draft = doc || planCard;
  if (!draft) return 'No draft open yet.';
  const type = draft.type || draft.kindLabel || 'draft';
  const mode = draft.submission || draft.mode || 'paper';
  const points = draft.totalPoints ?? '—';
  const items = [];
  const sections = draft.sections || [];
  let n = 0;
  sections.forEach((section) => {
    (section.items || []).forEach((item) => {
      n += 1;
      items.push(`#${n} ${item.type || item.kind || (item.isTable ? 'table' : 'question')} — ${String(item.prompt || '').slice(0, 60)} [${item.points ?? section.pointsEach ?? 0} pts]`);
    });
  });
  if (!n && draft.slides) items.push(`${draft.slides.length} slides`);
  if (planCard?.items?.length) {
    planCard.items.forEach((item) => items.push(`#${item.number} ${item.kind} — ${item.notes || item.topic || '—'} [${item.points} pts]`));
  }
  return `Draft: "${String(draft.title || 'untitled').slice(0, 60)}" · type ${String(type).toUpperCase()} · mode ${String(mode).toUpperCase()} · ${points} pts\nItems:\n${items.slice(0, 12).join('\n') || '(none)'}`;
}

/** The exact payload the chat panel needs for doc edits. */
function agentPayload(result) {
  const payload = result?.payload;
  if (!payload || typeof payload !== 'object') return {};
  const out = { ...payload };
  const n = Math.round(Number(payload.number ?? payload.item ?? payload.index));
  if (Number.isFinite(n) && n > 0) out.number = n;
  if (typeof payload.field === 'string') out.field = payload.field.toLowerCase();
  out.value = payload.value;
  return out;
}

/** Validate + normalize the model's structured response. */
function normalizeTurn(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const action = AGENT_ACTIONS.includes(raw.action) ? raw.action : 'none';
  const message = String(raw.message || '').trim().slice(0, 400);
  return { message, action, payload: agentPayload(raw) };
}

// ---------------------------------------------------------------------------
// OFFLINE TEMPLATE MODE — deterministic multi-turn commands (labeled)
// ---------------------------------------------------------------------------

export function offlineTurn(input, doc = null, mode = 'PLAN') {
  const text = String(input || '').trim();

  // points: "drop Q3 to 5 points" / "make Q2 worth 8"
  const pointsMatch = /(?:q|item|question)\s*#?\s*(\d+)[^\n]{0,24}?(?:to|worth|=)\s*(\d{1,3})\s*(?:pts|points|pt)/i.exec(text)
    || /\b(\d{1,3})\s*(?:pts|points|pt)\b.*?(?:q|item|question)\s*#?\s*(\d+)/i.exec(text);
  if (pointsMatch) {
    // which pattern matched: points-first (value, number) vs q-first (number, value)
    const pointsFirst = /^\s*\d/.test(pointsMatch[0]);
    const number = Number(pointsFirst ? pointsMatch[2] : pointsMatch[1]);
    const value = Number(pointsFirst ? pointsMatch[1] : pointsMatch[2]);
    if (Number.isFinite(number) && Number.isFinite(value)) {
      return {
        message: `[OFFLINE TEMPLATE MODE] Q${number} set to ${value} pts.`,
        action: 'update_item',
        payload: { number, field: 'points', value: Math.max(0, Math.min(1000, value)) },
        chips: [`[UPDATED Q${number} · ${value} PTS]`]
      };
    }
  }

  // kind: "make Q3 multiple choice"
  const kindMatch = /(?:q|item|question)\s*#?\s*(\d+)[^\n]{0,40}?(multiple[ -]?choice|true[ /-]?false|fill[ -]?in|short[ -]?answer|free[ -]?response|frq|essay|bonus|multi[ -]?part)/i.exec(text);
  if (kindMatch && doc) {
    const number = Number(kindMatch[1]);
    const kindRaw = kindMatch[2].toLowerCase();
    const kind = kindRaw.includes('multiple') ? 'mc'
      : kindRaw.includes('true') ? 'tf'
      : kindRaw.includes('fill') ? 'fill'
      : kindRaw.includes('free') || kindRaw === 'frq' ? 'frq'
      : kindRaw.includes('essay') ? 'essay'
      : kindRaw.includes('bonus') ? 'bonus'
      : 'multiPart';
    return {
      message: `[OFFLINE TEMPLATE MODE] Q${number} changed to ${kindRaw}.`,
      action: 'update_item',
      payload: { number, field: 'kind', value: kind },
      chips: [`[UPDATED Q${number} → ${kind.toUpperCase()}]`]
    };
  }

  // title: "rewrite the title to ..." / "rename it ..."
  const titleMatch = /(?:title|rename|call it)[^:\n]{0,30}?(?:to|:)\s*(.{2,60})/i.exec(text);
  if (titleMatch) {
    const value = titleMatch[1].replace(/["“”.]+$/g, '').trim();
    return {
      message: `[OFFLINE TEMPLATE MODE] Title set to "${value}".`,
      action: 'update_meta',
      payload: { field: 'title', value },
      chips: ['[UPDATED TITLE]']
    };
  }

  // plan / outline request → deterministic blueprint
  if (/\b(plan|blueprint|outline)\b/i.test(text) || mode === 'PLAN') {
    const plan = offlinePlanFor({ prompt: text });
    return {
      message: `[OFFLINE TEMPLATE MODE] Blueprint drafted locally — edit it in the plan card.`,
      action: 'plan',
      payload: plan,
      chips: [`[PLAN DRAFTED · ${plan.itemCount} ITEMS]`]
    };
  }

  // build / generate request → route through the classified tool's pipeline
  if (/\b(build|generate|make|create)\b/i.test(text)) {
    const toolKey = classifyTool(text);
    return {
      message: `[OFFLINE TEMPLATE MODE] Building with the deterministic ${toolKey.toUpperCase()} builder.`,
      action: 'build',
      payload: { toolKey, prompt: text },
      chips: [`[BUILDING ${toolKey.toUpperCase()}]`]
    };
  }

  return {
    message: '[OFFLINE TEMPLATE MODE] Deterministic assistant online. I can set points, change item kinds, rename the title, draft blueprints, and build — switch the HUD pill to `AI: LOCAL` for natural-language turns.',
    action: 'none',
    payload: {},
    chips: []
  };
}

/** The multi-turn agent entry point. Never throws; errors carry retry. */
export async function studioTurn({ history = [], input = '', doc = null, planCard = null, mode = 'PLAN', boardText = '' } = {}) {
  if (getAIMode() !== 'local') return offlineTurn(input, doc, mode);

  const transcript = (history || []).slice(-8)
    .map((entry) => `${entry.role === 'you' ? 'TEACHER' : 'AGENT'}: ${String(entry.text || '').slice(0, 140)}`)
    .join(' | ');
  const result = await generateJSON({
    system: `You are the STUDIO AI agent inside a retro high-school teacher simulator. You help a teacher plan, build, and surgically edit classroom material.
${summarizeDraft(doc, planCard)}
Classroom context: "${String(boardText || '').slice(0, 80)}".
Return STRICT JSON only:
{"message": "conversational reply — explain what you changed or ask a clarifying question (short, mildly dry, classroom-safe)",
"action": "none|plan|build|update_item|update_meta",
"payload": {...}}
Payload shapes:
- plan: {"title","type":"quiz|hw|handout|slides","mode":"PAPER|DIGITAL","totalPoints",n,"itemCount":n,"items":[{"number",n,"kind","topic","points",n,"notes"}]}
- build: {"toolKey":"quiz|hw|handout|slides","prompt":"the material brief"}
- update_item: {"number": n, "field": "points|kind|prompt", "value": ...}
- update_meta: {"field":"title|directions","value":"..."}
Prefer action "${String(mode || 'PLAN').toUpperCase() === 'BUILD' ? 'build' : 'plan'}" (current Studio mode). Never invent item counts that contradict the plan.`,
    prompt: (transcript ? `Conversation so far:
${transcript}\n\n` : '') + `TEACHER now says: "${String(input || '').slice(0, 300)}"`,
    temperature: 0.6,
    fallback: null
  });
  if (!result) {
    return {
      message: OLLAMA_ERROR_MESSAGE,
      action: 'none',
      payload: {},
      error: true,
      chips: []
    };
  }
  const turn = normalizeTurn(result);
  if (!turn) {
    return { message: 'I could not parse that into an agent action — try rephrasing, then click Retry.', action: 'none', payload: {}, error: true, chips: [] };
  }
  const chips = [];
  if (turn.action === 'plan' && turn.payload?.items?.length) chips.push(`[PLAN DRAFTED · ${turn.payload.items.length} ITEMS]`);
  if (turn.action === 'update_item' && turn.payload?.number) chips.push(`[UPDATED Q${turn.payload.number}]`);
  if (turn.action === 'update_meta' && turn.payload?.field) chips.push(`[UPDATED ${(turn.payload.field || '').toUpperCase()}]`);
  return { ...turn, chips, error: false };
}

// ---------------------------------------------------------------------------
// Surgical doc editing — update_item / update_meta without wiping the draft
// ---------------------------------------------------------------------------

const KIND_TO_TYPE = {
  mc: 'mc', multiplechoice: 'mc', tf: 'tf', fill: 'fill', frq: 'frq',
  essay: 'essay', bonus: 'bonus', multipart: 'multiPart'
};

/** Pure doc mutation for `update_item` / `update_meta`. Returns next doc or null. */
export function applyDocEdit(doc = null, payload = {}) {
  if (!doc || !payload) return null;
  if (payload.field === 'title' && typeof payload.value === 'string' && payload.value.trim()) {
    return { ...doc, title: payload.value.trim().slice(0, 80) };
  }
  if (payload.field === 'directions' && typeof payload.value === 'string') {
    return { ...doc, directions: payload.value.slice(0, 240) };
  }
  const number = Math.round(Number(payload.number));
  if (!Number.isFinite(number) || number <= 0) return null;
  if (Array.isArray(doc.sections)) {
    let position = 0;
    let changed = false;
    const sections = doc.sections.map((section) => ({
      ...section,
      items: (section.items || []).map((item) => {
        position += 1;
        if (changed || position !== number) return item;
        changed = true;
        if (payload.field === 'points') {
          return { ...item, points: Math.max(0, Math.min(1000, Math.round(Number(payload.value)) || 0)) };
        }
        if (payload.field === 'kind' && typeof payload.value === 'string') {
          const type = KIND_TO_TYPE[payload.value.toLowerCase().replace(/[^a-z]/g, '')] || null;
          if (!type) return item;
          if (type === 'tf') return { ...item, type, options: undefined, lines: item.lines ?? 0 };
          if (type === 'mc') return { ...item, type, options: item.options || ['A', 'B', 'C', 'D'], lines: 0 };
          if (type === 'frq') return { ...item, type, options: undefined, lines: item.lines || 4 };
          return { ...item, type, options: undefined };
        }
        if (payload.field === 'prompt' && typeof payload.value === 'string' && payload.value.trim()) {
          return { ...item, prompt: payload.value.trim().slice(0, 240) };
        }
        return item;
      })
    }));
    return changed ? { ...doc, sections } : null;
  }
  return null;
}
