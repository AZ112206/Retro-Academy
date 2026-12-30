// index.js — public entry point for bookAssessmentAgent. Reads the active book and
// ONLY the chapters/acts/scenes selected in SCOPE, then generates grounded questions
// AND complete Teacher Answer Key entries for all enabled question types.
// Never throws; never invents unit ids.

import { getAIMode, generateRaw, TEXTBOOK_AGENT_MODEL } from '../../../../../../services/localLLM.js';
import { systemPrompt, buildTypePrompt, buildRegeneratePrompt } from './prompts.js';
import {
  SECTION_IDS,
  sanitizeBookQuestions,
  topUpItems,
  offlineItemsForType,
  loadUnitText,
  windowText,
  buildTierSequence,
  normalizeTier,
  stripCodeFences
} from './validator.js';

const MODEL = TEXTBOOK_AGENT_MODEL;
const THINK = false;
const TYPE_TIMEOUT_MS = 120000;

// Scale maxTokens so longer question types (short answer, essay, matching)
// never get cut off mid-JSON by the 4B model.
export function maxTokensFor(type, count = 1) {
  const perItem = {
    mcq: 320,
    true_false: 240,
    fill_in_blank: 240,
    matching: 300,
    passage_quote_id: 420,
    short_answer: 520,
    essay_prompt: 760
  }[type] || 320;
  const n = Math.max(1, Math.round(Number(count) || 1));
  return Math.min(4096, Math.max(512, perItem * n + 256));
}

function labelFor(type) {
  return (type || '').replace(/_/g, ' ').toUpperCase();
}

function requestedCount(itemCounts, type) {
  const raw = itemCounts && (itemCounts[type] ?? itemCounts[type.replace(/_/g, '')]);
  const n = Math.round(Number(raw));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

async function loadUnits(units, checkedUnitIds, onStatus) {
  const checked = Array.isArray(checkedUnitIds) ? checkedUnitIds.map(String) : [];
  const selected = (Array.isArray(units) ? units : []).filter((unit) => {
    if (!checked.length) return true;
    return checked.includes(String(unit?.unitId ?? ''));
  });
      const out = [];
  for (const unit of selected) {
    if (onStatus) onStatus(`Reading ${unit.label || unit.unitId}...`);
    const text = await loadUnitText(unit);
    console.log(`[bookAssessment] unit=${unit.unitId} textFile=${unit.textFile} chars=${String(text || '').length}`);
    out.push({ ...unit, text });
  }
  return out;
}

export async function generateBookAssessment({
  bookTitle = null,
  units = [],
  checkedUnitIds = [],
  itemCounts = {},
  tierMix = { standard: 100, honors: 0, advanced: 0 },
  mcqChoices = 4,
  onStatus = null,
  onProgress = null,
  onTaskProgress = null,
  signal = null
} = {}) {
  const result = { itemsBySection: {}, source: 'fallback', sourceByType: {}, status: 'done', error: null, reason: null };
  let activeTicker = null;
  let currentTask = null;
  try {
    const selectedUnits = await loadUnits(units, checkedUnitIds, onStatus);
    const checked = Array.isArray(checkedUnitIds) && checkedUnitIds.length
      ? checkedUnitIds.map(String)
      : selectedUnits.map((u) => String(u.unitId));

    if (!selectedUnits.length) {
      result.status = 'no-units';
      result.reason = 'Empty .txt excerpt';
    }
    const hasText = selectedUnits.some((u) => String(u.text || '').trim().length > 0);
    if (selectedUnits.length && !hasText) {
      result.reason = 'Empty .txt excerpt';
    }

    const allText = selectedUnits.map((u) => `[${u.label || u.unitId}]\n${windowText(u.text, 1400)}`).join('\n\n');
    const primaryUnit = selectedUnits[0] || null;
    const primaryLabel = primaryUnit ? (primaryUnit.label || primaryUnit.unitId) : (bookTitle || 'the text');
    const primaryText = primaryUnit ? primaryUnit.text : '';

    const isLocal = getAIMode() === 'local';

    const enabledTypes = SECTION_IDS.filter((t) => requestedCount(itemCounts, t) > 0);
    const unitCount = Math.max(1, selectedUnits.length || 1);
    const totalSteps = Math.max(1, (selectedUnits.length ? selectedUnits.length : 1) + enabledTypes.length * (unitCount + 1));
    let completedSteps = 0;
    const bumpProgress = (label) => {
      completedSteps += 1;
      const pct = Math.min(99, Math.round(5 + 95 * (completedSteps / totalSteps)));
      if (onProgress) onProgress(pct, label || null);
    };
    if (onProgress) onProgress(0, 'Starting...');
    if (onProgress) onProgress(5, 'Reading text...');

    const taskTypes = SECTION_IDS.filter((t) => requestedCount(itemCounts, t) > 0);
    const taskTotal = Math.max(1, taskTypes.length);
    for (let i = 0; i < taskTypes.length; i++) {
      const type = taskTypes[i];
      const count = requestedCount(itemCounts, type);
      if (count <= 0) continue;
      if (onStatus) onStatus(`Generating ${labelFor(type)}...`);

      const stepIndex = i + 1;
      const label = labelFor(type);
      let taskPct = 10;
      const emitTask = (state, pct) => {
        if (!onTaskProgress) return;
        const overallPct = state === 'done'
          ? Math.round(((i + 1) / taskTotal) * 100)
          : Math.round(((i + pct / 100) / taskTotal) * 100);
        onTaskProgress({ stepIndex, totalSteps: taskTotal, rowId: type, type, label, taskPct: pct, overallPct, state });
      };
      currentTask = { stepIndex, totalSteps: taskTotal, rowId: type, type, label };
      emitTask('running', taskPct);
      activeTicker = setInterval(() => {
        if (taskPct >= 90) return;
        taskPct = Math.min(90, taskPct + Math.max(1, Math.ceil((90 - taskPct) * 0.15)));
        emitTask('running', taskPct);
      }, 650);

      let collected = [];
      let source = 'fallback';

      // tier for this type's items: distribute mix across count
      const tiers = buildTierSequence(count, tierMix);
      const maxTokens = maxTokensFor(type, count);

      if (isLocal && selectedUnits.length) {
        // Chunk per unit to stay grounded. Within each unit chunk, split items
        // into consecutive tier runs so the 3-track mix (Standard/Honors/Advanced)
        // is actually requested from the model for every question type.
        const perUnit = Math.max(1, Math.ceil(count / selectedUnits.length));
        let globalOffset = 0;
        let remaining = count;
        for (const unit of selectedUnits) {
          if (remaining <= 0) break;
          const want = Math.min(perUnit, remaining);
          const sliceTiers = tiers.slice(globalOffset, globalOffset + want);
          // group consecutive identical tiers into runs
          const runs = [];
          for (let k = 0; k < sliceTiers.length; k++) {
            const t = sliceTiers[k] || 'standard';
            if (k === 0 || t !== runs[runs.length - 1].tier) runs.push({ tier: t, n: 1, start: k });
            else runs[runs.length - 1].n += 1;
          }
          for (const run of runs) {
            const tier = run.tier;
            const runWant = run.n;
            const runOffset = globalOffset + run.start;
            const prompt = buildTypePrompt({
              type,
              tier,
              unitLabel: unit.label || unit.unitId,
              text: unit.text || '',
              count: runWant,
              mcqChoices
            });
            let raw = null;
            try {
              raw = await generateRaw({
                system: systemPrompt(),
                prompt,
                temperature: 0.7,
                json: true,
                timeoutMs: TYPE_TIMEOUT_MS,
                signal,
                model: MODEL,
                think: THINK,
                maxTokens
              });
            } catch (e) { raw = { ok: false, reason: e?.message || 'unreachable' }; }
            console.log(`[bookAssessment] type=${type} unit=${unit.unitId} tier=${tier} raw.ok=${raw?.ok} raw.text=${String(raw?.text || raw?.reason || '').slice(0, 120)}`);

            if (raw && !raw.ok && !result.reason) {
              const r = raw.reason;
              result.reason = r === 'model_not_found' ? 'Model not found'
                : r === 'empty' ? 'Empty model output'
                : r === 'timeout' ? 'Timed out'
                : r === 'aborted' ? 'Aborted'
                : (r || raw?.error || 'unknown');
              result.error = raw?.error || raw?.reason || result.error;
            }

            if (raw?.ok) {
              let parsed = null;
              try { parsed = JSON.parse(stripCodeFences(raw.text)); } catch { parsed = null; }
              if (parsed === null) {
                if (!result.reason) result.reason = 'JSON parse failed';
                if (!result.error) result.error = String(raw.text || '').slice(0, 200);
              }
              const list = Array.isArray(parsed?.items) ? parsed.items : (Array.isArray(parsed) ? parsed : []);
              const sanitized = sanitizeBookQuestions(list, {
                type,
                checkedUnitIds: checked,
                unitId: unit.unitId,
                tier,
                mcqChoices,
                limit: runWant,
                text: unit.text || ''
              });
              console.log(`[bookAssessment] type=${type} unit=${unit.unitId} tier=${tier} parsed=${list.length} sanitized=${sanitized.length}`);
              sanitized.forEach((item, idx) => {
                if (!item.unitId) item.unitId = unit.unitId;
                item.tier = tiers[runOffset + idx] || item.tier || tier;
              });
              collected.push(...sanitized);
              if (sanitized.length) source = 'llm';
            }
          }
          globalOffset += want;
          remaining -= want;
          bumpProgress(`Generating ${labelFor(type)}...`);
        }
      }

      // top up with offline
      const fallbackLabel = primaryLabel;
      const fallbackText = primaryText || allText;
      let tierForFallback = tiers[collected.length] || 'standard';
      collected = topUpItems(collected, {
        type,
        count,
        unitLabel: fallbackLabel,
        text: fallbackText,
        tier: tierForFallback,
        mcqChoices,
        checkedUnitIds: checked
      });

      // ensure keys
      collected = collected.slice(0, count).map((item, i) => ({
        ...item,
        key: item.key || `${type}-${i + 1}`,
        tier: normalizeTier(tiers[i] || item.tier || 'standard')
      }));

      result.itemsBySection[type] = collected;
      result.sourceByType[type] = source;
      if (activeTicker) { clearInterval(activeTicker); activeTicker = null; }
      emitTask('done', 100);
      currentTask = null;
      bumpProgress(`Generating ${labelFor(type)}...`);
      if (source === 'llm') result.source = 'llm';
      if (typeof window !== 'undefined') await new Promise((resolve) => setTimeout(resolve, 200));
    }

    if (result.source === 'llm') {
      result.reason = null;
    } else if (!result.reason) {
      result.reason = 'Ollama unreachable';
    }
    if (!Object.keys(result.itemsBySection).length) {
      result.source = 'fallback';
    }
  } catch (error) {
    if (activeTicker) { clearInterval(activeTicker); activeTicker = null; }
    if (onTaskProgress && currentTask) {
      onTaskProgress({ ...currentTask, taskPct: 0, overallPct: Math.round(((currentTask.stepIndex - 1) / Math.max(1, currentTask.totalSteps)) * 100), state: 'error' });
      currentTask = null;
    }
    result.error = String(error?.message || error);
    result.status = 'error';
  }
  if (onProgress) onProgress(100, 'Done');
  return result;
}

export async function regenerateSingleBookQuestion({
  sectionId = null,
  type = null,
  unitLabel = 'the text',
  text = '',
  tier = 'standard',
  mcqChoices = 4,
  checkedUnitIds = [],
  unitId = null
} = {}) {
  const resolvedType = type || sectionId;
  if (!resolvedType) return null;
  const t = normalizeTier(tier);
  // try LLM
  if (getAIMode() === 'local') {
    const prompt = buildRegeneratePrompt({ type: resolvedType, tier: t, unitLabel, text, mcqChoices });
    try {
      const raw = await generateRaw({
        system: systemPrompt(),
        prompt,
        temperature: 0.7,
        json: true,
        timeoutMs: TYPE_TIMEOUT_MS,
        model: MODEL,
        think: THINK,
        maxTokens: maxTokensFor(resolvedType, 1)
      });
      if (raw?.ok) {
        let parsed = null;
        try { parsed = JSON.parse(stripCodeFences(raw.text)); } catch { parsed = null; }
        const list = Array.isArray(parsed?.items) ? parsed.items : (Array.isArray(parsed) ? parsed : (parsed ? [parsed] : []));
        const sanitized = sanitizeBookQuestions(list, {
          type: resolvedType,
          checkedUnitIds,
          unitId,
          tier: t,
          mcqChoices,
          limit: 1,
          text
        });
        if (sanitized.length) {
          const item = sanitized[0];
          item.key = item.key || `${resolvedType}-reroll`;
          item.tier = normalizeTier(item.tier || t);
          return item;
        }
      }
    } catch { /* fall through */ }
  }
  const fallback = offlineItemsForType({ type: resolvedType, count: 1, unitLabel, text, tier: t, mcqChoices });
  const item = fallback[0] || { prompt: `Question about ${unitLabel}.`, answer: 'Answer', tier: t };
  item.key = item.key || `${resolvedType}-reroll`;
  return item;
}

// Convenience alias used by some callers.
export async function generateBookQuestions(options) {
  return generateBookAssessment(options);
}
