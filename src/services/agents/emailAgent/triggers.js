// triggers.js — maps real game events to sender categories, urgency, and the
// context payload the prompts need to write a concrete, in-character email.
// Pure + dependency-free. `senderTypes` may hold more than one entry;
// resolveTrigger picks a single concrete senderType (preferring a hint when one
// is provided in the sender or context).
//
// DEFERRED HOOK POINTS — wiring these into live gameplay is a follow-up. Each
// trigger documents exactly which game system should fire it and what payload
// to pass, so the classroom/studio integrations can call
// `generateIncomingEmail({ trigger, gameState, sender })` directly.

import { normalizeSenderType, normalizeUrgency } from './validator.js';

export const TRIGGERS = {
  // FIRE FROM: ClassroomLive — a quiz is assigned but the whiteboard has no
  // matching announcement text. Cite the exact quiz title + points + the missing
  // board notice.
  blank_whiteboard_quiz: {
    senderTypes: ['PARENT'],
    urgency: 'urgent',
    summary: 'Parent flags a quiz assigned with no whiteboard notice',
    context: ({ quizTitle, points, boardText }) => ({
      quizTitle: quizTitle || 'the quiz',
      points: Number(points) || 0,
      boardText: boardText || ''
    })
  },
  // FIRE FROM: ClassroomLive — a phone was confiscated with no published phone policy.
  phone_confiscated_no_policy: {
    senderTypes: ['STUDENT', 'PARENT'],
    urgency: 'urgent',
    summary: 'Student or parent challenges a confiscation with no written policy',
    context: ({ studentName }) => ({ studentName: studentName || 'a student' })
  },
  // FIRE FROM: ClassroomLive desk queue — items sit ungraded on the desk.
  ungraded_desk_queue: {
    senderTypes: ['STUDENT', 'ADMIN'],
    urgency: 'normal',
    summary: 'Student asks about grading, or the Dept Chair nudges on the ungraded queue',
    context: ({ itemTitle, count }) => ({ itemTitle: itemTitle || 'the assignment', count: Number(count) || 1 })
  },
  // FIRE FROM: ClassroomLive meters — high noise + low focus sustained.
  high_noise_low_focus: {
    senderTypes: ['ADMIN'],
    urgency: 'urgent',
    summary: 'Principal check-in on a loud, unfocused room',
    context: ({ noise, focus }) => ({ noise: Number(noise) || 0, focus: Number(focus) || 0 })
  },
  // FIRE FROM: Studio push / copier — budget too low for a print run.
  low_budget_copier: {
    senderTypes: ['STAFF'],
    urgency: 'normal',
    summary: 'Colleague toner/coverage note on the copy budget',
    context: ({ budget }) => ({ budget: Number(budget) || 0 })
  },
  // FIRE FROM: ClassroomLive meters — sustained good focus streak.
  good_focus_streak: {
    senderTypes: ['ADMIN', 'STAFF'],
    urgency: 'normal',
    summary: 'Positive note on a strong focus streak',
    context: ({ focus }) => ({ focus: Number(focus) || 0 })
  },
  // FIRE FROM: ClassroomLive / Studio / Portal — a support referral. The
  // counselor / nurse / IT subtype is passed via `sender.subtype`.
  support_alert: {
    senderTypes: ['SUPPORT'],
    urgency: 'normal',
    summary: 'Guidance Counselor / Nurse / IT note',
    context: ({ subtype, studentName }) => ({ subtype: subtype || 'counselor', studentName: studentName || 'a student' })
  },
  // Ambient morning email (the daily "random colleague" reach-out). Not a gameplay
  // event — used by the console shell so the morning inbox roll is AI-driven too.
  staff_reachout: {
    senderTypes: ['STAFF'],
    urgency: 'normal',
    summary: 'A colleague reaches out with routine department business',
    context: () => ({})
  }
};

export function triggerConfig(trigger) {
  return TRIGGERS[trigger] || null;
}

// Pick a concrete senderType. If the sender or context carries a hint, prefer it;
// otherwise fall back to the first allowed type. The resolved type is validated
// against the trigger's allowed list so an out-of-band hint can't cross buckets.
export function resolveTrigger(trigger, context = {}, sender = null) {
  const config = TRIGGERS[trigger];
  if (!config) return null;
  let senderType;
  if (sender?.senderType) senderType = normalizeSenderType(sender.senderType);
  else if (context?.senderType) senderType = normalizeSenderType(context.senderType);
  else senderType = normalizeSenderType(config.senderTypes[0]);
  if (!config.senderTypes.includes(senderType)) senderType = normalizeSenderType(config.senderTypes[0]);
  return {
    trigger,
    senderType,
    urgency: normalizeUrgency(config.urgency),
    context: config.context(context || {})
  };
}
