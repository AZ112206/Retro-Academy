// agentCore.js — the GLOBAL RETRO-OS side copilot's pure core. Read-only game
// context in, honest answers out. The Agent NEVER executes player actions
// (hand out / send / confiscate / email) — it summarizes, flags, and drafts;
// the player always reviews and commits the final action.
// Deterministic lookups work in ANY mode; everything else needs AI: LOCAL.

import { generateJSON } from '../../../services/localLLM.js';

/** Shown verbatim when generation is asked for while OFFLINE. */
export const AGENT_OFFLINE_NOTICE =
  'AI is currently OFFLINE — click the AI: OFFLINE pill in the top bar to switch to LOCAL (qwen3.5:4b) and make sure Ollama is running.';

const clamp100 = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

/** Per-prompt resource cost: quick context reads are cheap; drafting is not. */
export function agentCostFor(input = '') {
  const text = String(input || '');
  const isLookup = /\b(who|when|what time|how many|which students?|list|show me|status|schedule|where)\b/i.test(text)
    && !/\b(make|build|draft|write|create|generate|edit|change|update|revise)\b/i.test(text);
  if (isLookup) return { energy: 1, budget: 0, label: '-1 EN · QUIET LOOKAWAY' };
  const isPrintDuty = /\b(quiz|test|handout|worksheet|packet|slides|email|parent|whiteboard|build|plan)\b/i.test(text);
  return isPrintDuty
    ? { energy: 5, budget: 2, label: '-5 EN · -$2 DESK DUTY' }
    : { energy: 5, budget: 0, label: '-5 EN · COPILOT DUTY' };
}

// Deterministic read-only lookups — pure data reads from the snapshot, no AI.
const LOOKUPS = [
  {
    match: /hand\s*raised|raising hands?|who('?s)? (asking|raising)/i,
    answer: (snapshot) => {
      const names = snapshot.classroom?.raised || [];
      return names.length
        ? `Raised hands in ${snapshot.clock?.periodLabel || 'the room'}: ${names.join(', ')}.`
        : 'No hands raised right now.';
    }
  },
  {
    match: /off.?task|phones? out|sleeping|not paying attention/i,
    answer: (snapshot) => {
      const names = snapshot.classroom?.offTask || [];
      return names.length
        ? `Off-task (■): ${names.join(', ')}.`
        : 'Everyone looks on-task at the moment.';
    }
  },
  {
    match: /awaiting roll|roll call|unposted attendance|who is not marked|take attendance/i,
    answer: (snapshot) => {
      const awaiting = snapshot.attendance?.awaiting || [];
      return awaiting.length
        ? `Roll call awaiting your post: ${awaiting.join(', ')}.`
        : 'All roll calls are posted.';
    }
  },
  {
    match: /who is (here|present)|present today|absent today|today'?s attendance|how many (are )?(here|present|absent)/i,
    answer: (snapshot) => {
      const counts = snapshot.attendance?.counts;
      if (!counts) return 'No marks in yet for the current period.';
      return `Current period marks: ${counts.present} present, ${counts.absent} absent, ${counts.tardy} tardy, ${counts.unmarked} unmarked. Roll call post: ${snapshot.attendance?.posted ? 'DONE' : 'PENDING'}.`;
    }
  },
  {
    match: /struggl|failing|at risk|below/i,
    answer: (snapshot) => {
      const names = snapshot.studio?.struggling || [];
      return names.length
        ? `Flagged for follow-up: ${names.join(', ')} — standing below the pass line or ungraded.`
        : 'No student is currently below the pass line.';
    }
  },
  {
    match: /whiteboard|board says|what.?s on the board/i,
    answer: (snapshot) => {
      const text = String(snapshot.whiteboard || '').trim();
      return text ? `Whiteboard: "${text}"` : 'The whiteboard is blank — blank boards make every hand-out "unannounced."';
    }
  },
  {
    match: /desk queue|papers on (the )?desk|what.?s (queued|on the desk)/i,
    answer: (snapshot) => {
      const queue = snapshot.deskQueue || [];
      return queue.length ? `On the desk queue: ${queue.join('; ')}.` : 'The desk queue is empty — queue stacks from the Studio LIBRARY.';
    }
  },
  {
    match: /what time|current period|which period|schedule now|time is it|what.?s now/i,
    answer: (snapshot) => {
      const clock = snapshot.clock || {};
      return `${clock.time || '—'} · ${clock.period || '—'} · ${clock.phase || ''} · Day ${clock.day} (${clock.dayName || ''}) · ${clock.paused ? 'PAUSED — PLANNING MODE' : 'LIVE'}.`;
    }
  },
  {
    match: /how (are|is) (the )?(class|meters|room)|meters|noise level/i,
    answer: (snapshot) => {
      const m = snapshot.meters || {};
      const s = snapshot.stats || {};
      return `Room: FOCUS ${m.focus ?? '—'} · NOISE ${m.noise ?? '—'} · MORALE ${m.morale ?? '—'} · TRUST ${m.trust ?? '—'} · PANIC ${m.panic ?? '—'} | You: SANITY ${s.sanity ?? '—'} · ENERGY ${s.energy ?? '—'} · ADMIN ${s.admin ?? '—'} · DEPT ${s.dept ?? '—'} · BUDGET $${s.budget ?? '—'}.`;
    }
  }
];

/** Deterministic read-only answer from the snapshot, or null to defer to AI. */
export function agentLookup(input = '', snapshot = {}) {
  for (const lookup of LOOKUPS) {
    if (lookup.match.test(String(input || ''))) {
      try {
        return lookup.answer(snapshot);
      } catch {
        return null;
      }
    }
  }
  return null;
}

/** Compact game snapshot string for the LOCAL system prompt. */
export function snapshotText(snapshot = {}) {
  return `GAME SNAPSHOT (read-only)\n${JSON.stringify(snapshot)}`;
}

/** LOCAL (Ollama) turn. Returns the agent turn or null when unreachable. */
export async function agentTurn({ history = [], input = '', snapshotText: snapshot = '', bias = 'PLAN' } = {}) {
  const transcript = (history || []).slice(-8)
    .map((entry) => `${entry.role === 'you' ? 'TEACHER' : 'AGENT'}: ${String(entry.text || '').slice(0, 120)}`)
    .join(' | ');
  const payload = await generateJSON({
    system: `You are AGENT, a read-only copilot for a teacher in a retro high-school simulator. High stakes: you summarize, flag, and DRAFT — you never claim to have executed player actions (handing out papers, sending emails, confiscating phones). If asked, describe the steps for the teacher to confirm in the app.
${snapshot}
Answer with STRICT JSON only:
{"message": "short, mildly dry, classroom-safe reply (max 60 words)",
"action": "none|plan|build|update_item|update_meta",
"payload": { ... }}
Shapes — plan: {"title","type":"quiz|hw|handout|slides","mode":"PAPER|DIGITAL","totalPoints",n,"itemCount":n,"items":[{"number",n,"kind","topic","points",n,"notes"}]} · build: {"toolKey":"quiz|hw|handout|slides","prompt":"material brief"} · update_item: {"number":n,"field":"points|kind|prompt","value":...} · update_meta: {"field":"title|directions","value":"..."}. For read-only questions set action "none" and just answer. Prefer ${(String(bias).toUpperCase() === 'BUILD' ? 'build' : 'plan')} (bias).`,
    prompt: (transcript ? `Recent conversation: ${transcript}\n` : '') + `TEACHER asks: "${String(input || '').slice(0, 240)}"`,
    temperature: 0.55,
    fallback: null
  });
  if (!payload || typeof payload !== 'object') return null;
  const action = ['none', 'plan', 'build', 'update_item', 'update_meta'].includes(payload.action) ? payload.action : 'none';
  return {
    message: String(payload.message || '').trim().slice(0, 400) || 'Done — review it in the app.',
    action,
    payload: payload.payload || {}
  };
}

/** Clamp helper shared by the drawer for display of live meters. */
export const meterDisplay = (meters = {}) => ({
  focus: clamp100(meters.focus), noise: clamp100(meters.noise), morale: clamp100(meters.morale),
  trust: clamp100(meters.trust), panic: clamp100(meters.panic)
});
