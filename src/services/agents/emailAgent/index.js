// index.js — public entry point for the emailAgent. Drives real, event-triggered
// school emails and threaded replies through the single shared Ollama client
// (localLLM.js). There are NO hardcoded sample/placeholder templates here: when
// Ollama is unreachable, times out, or returns malformed JSON, the caller gets a
// structured { ok: false, error } so the UI can show a retryable notice.

import { getAIMode, getLocalModel, generateRaw, stripCodeFences } from '../../localLLM.js';
import { resolveTrigger } from './triggers.js';
import { systemPrompt, buildIncomingPrompt, buildReplyPrompt } from './prompts.js';
import { sanitizeEmail, sanitizeReply, errorState, normalizeSenderType } from './validator.js';

/** Human label shown by the UI for any retryable Ollama failure. */
export function errorLabel(reason = 'unreachable') {
  const model = getLocalModel();
  if (reason === 'timeout') return `Ollama timed out (${model}) - Retry`;
  if (reason === 'empty' || reason === 'malformed') return `Ollama returned an invalid reply (${model}) - Retry`;
  if (reason === 'not_local') return `AI is OFFLINE - flip AI: LOCAL on the HUD`;
  return `Could not reach Ollama (${model}) - Retry`;
}

function resolveSender(sender = {}) {
  return {
    senderType: normalizeSenderType(sender.senderType || sender.type),
    senderName: sender.senderName || sender.name || '',
    senderRole: sender.senderRole || sender.role || ''
  };
}

// Generate an event-triggered incoming email. Returns { ok: true, email } or a
// structured { ok: false, error } — never a placeholder template.
export async function generateIncomingEmail({ trigger, gameState = {}, sender = {} }) {
  const resolved = resolveTrigger(trigger, gameState, sender);
  if (!resolved) return errorState('malformed');

  const concrete = { ...resolveSender(sender), senderType: resolved.senderType };

  if (getAIMode() !== 'local') return errorState('not_local');

  const raw = await generateRaw({
    system: systemPrompt(resolved.senderType, concrete),
    prompt: buildIncomingPrompt({ ...resolved, gameState, sender: concrete }),
    temperature: 0.8,
    json: true
  });

  if (!raw.ok) return errorState(raw.reason);

  let parsed = null;
  try {
    parsed = JSON.parse(stripCodeFences(raw.text));
  } catch {
    return errorState('malformed');
  }

  const email = sanitizeEmail({ ...parsed, senderType: resolved.senderType, urgency: resolved.urgency });
  if (!email) return errorState('malformed');

  return {
    ok: true,
    email: {
      ...email,
      senderName: concrete.senderName,
      senderRole: concrete.senderRole
    }
  };
}

// Generate the next message in an existing thread. Returns { ok: true, reply } or
// { ok: false, error } — never a placeholder template.
export async function generateThreadReply({ thread, playerReply, gameState = {} }) {
  if (getAIMode() !== 'local') return errorState('not_local');

  const sender = {
    senderType: normalizeSenderType(thread?.senderType),
    senderName: thread?.senderName || '',
    senderRole: thread?.senderRole || ''
  };

  const raw = await generateRaw({
    system: systemPrompt(sender.senderType, sender),
    prompt: buildReplyPrompt({ thread, playerReply, gameState, sender }),
    temperature: 0.8,
    json: true
  });

  if (!raw.ok) return errorState(raw.reason);

  let parsed = null;
  try {
    parsed = JSON.parse(stripCodeFences(raw.text));
  } catch {
    return errorState('malformed');
  }

  const reply = sanitizeReply(parsed);
  if (!reply) return errorState('malformed');

  return { ok: true, reply };
}
