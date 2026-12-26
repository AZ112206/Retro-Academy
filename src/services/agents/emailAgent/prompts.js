// prompts.js — role-specific system + user prompts for each senderType. Injects
// real student/staff names, the current period, whiteboard plain text, active
// assignments, and full thread history so qwen3.5:4b writes concretely instead
// of generically. Pure + dependency-free.

const SENDER_PERSONAS = {
  ADMIN: 'a high-school administrator (principal or assistant principal)',
  PARENT: 'a concerned parent or guardian',
  STUDENT: 'a high-school student',
  STAFF: 'a fellow teacher or staff colleague',
  SUPPORT: 'a school support staff member (guidance counselor, school nurse, or IT/tech)'
};

export function systemPrompt(senderType, sender = {}) {
  const persona = SENDER_PERSONAS[senderType] || SENDER_PERSONAS.STAFF;
  const name = sender?.senderName || sender?.name || '';
  const role = sender?.senderRole || sender?.role || '';
  return [
    'You write short, realistic, classroom-safe in-character school emails for a retro high-school teacher simulator.',
    `You are ${persona}${name ? ` named "${name}"` : ''}${role ? ` (role: ${role})` : ''}.`,
    'Stay first-person, dry but human, 2-5 sentences. Never mention being an AI.',
    'Respond with strict JSON only, no markdown or commentary.'
  ].join(' ');
}

function gameStateLine(gameState = {}) {
  const parts = [`Day ${gameState.day ?? 1}`, `period ${gameState.period ?? 1}`];
  if (gameState.department) parts.push(`${gameState.department} department`);
  const board = String(gameState.boardText || '').trim();
  if (board) parts.push(`Whiteboard: "${board.slice(0, 120)}"`);
  const m = gameState.classroomMeters;
  if (m) parts.push(`Classroom meters: focus ${m.focus ?? '?'}, noise ${m.noise ?? '?'}, morale ${m.morale ?? '?'}, trust ${m.trust ?? '?'}`);
  return parts.join('. ') + '.';
}

function assignmentsLine(gameState = {}) {
  const list = Array.isArray(gameState.assignments) ? gameState.assignments : [];
  if (!list.length) return '';
  const titles = list.slice(0, 4).map((a) => a.title || a).join(', ');
  return `Active assignments: ${titles}.`;
}

export function buildIncomingPrompt({ trigger, senderType, urgency, context = {}, gameState = {}, sender = {} }) {
  const ctx = Object.entries(context)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${key}: ${String(value)}`)
    .join('; ');
  return [
    `Write an incoming email as ${senderType} (${SENDER_PERSONAS[senderType] || SENDER_PERSONAS.STAFF}) for event "${trigger}".`,
    `Event context: ${ctx || 'none'}.`,
    gameStateLine(gameState),
    assignmentsLine(gameState),
    `Urgency level to convey: ${urgency}.`,
    'Include a subject line and a body.',
    'Respond with strict JSON only:',
    `{"subject":"...","body":"...","senderType":"${senderType}","urgency":"${urgency}","meterDelta":{"admin":0,"dept":0,"sanity":0,"morale":0,"trust":0}}`
  ].filter(Boolean).join('\n');
}

export function buildReplyPrompt({ thread, playerReply, gameState = {}, sender = {} }) {
  const senderType = sender?.senderType || thread?.senderType || 'STAFF';
  const name = sender?.senderName || thread?.senderName || 'a colleague';
  const history = (thread?.messages || []).map((m) => (
    `${m.from === 'player' ? 'TEACHER (player)' : name}: ${m.body}`
  )).join('\n');
  return [
    `Continue an in-character school email thread as ${senderType} (${SENDER_PERSONAS[senderType] || SENDER_PERSONAS.STAFF}).`,
    gameStateLine(gameState),
    assignmentsLine(gameState),
    `Full thread so far:\n${history}`,
    `The player just replied: "${String(playerReply || '').slice(0, 500)}"`,
    'Write the next message (2-4 sentences) referencing what the player said. It may resolve the topic (resolved: true) or continue/escalate (resolved: false).',
    'meterDelta: small integer swings, each -8..8, most 0. Keys: admin, dept, sanity, morale, trust.',
    'Respond with strict JSON only:',
    '{"replyBody":"...","sentiment":"positive"|"neutral"|"negative","resolved":true|false,"meterDelta":{"admin":0,"dept":0,"sanity":0,"morale":0,"trust":0}}'
  ].filter(Boolean).join('\n');
}
