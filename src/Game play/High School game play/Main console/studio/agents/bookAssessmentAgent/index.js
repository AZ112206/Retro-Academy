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

    const taskTypes = SECTION_IDS.filter((t) => requestedCount(itemCounts, t) > 0);
    const totalSteps = Math.max(1, taskTypes.length);
    const totalItemsAcrossAllTasks = Math.max(1, taskTypes.reduce((sum, t) => sum + Math.max(1, requestedCount(itemCounts, t)), 0));
    let completedOverall = 0;
    if (onProgress) onProgress(0, 'Starting...');
    if (onProgress) onProgress(5, 'Reading text...');

    for (let i = 0; i < taskTypes.length; i++) {
      const type = taskTypes[i];
      const count = Math.max(1, requestedCount(itemCounts, type));
      const stepIndex = i + 1;
      const label = labelFor(type);
      currentTask = { stepIndex, totalSteps, rowId: type, type, label, currentItem: 0, totalItems: count };

      const tiers = buildTierSequence(count, tierMix);
      const maxTokens = maxTokensFor(type, 1);
      const perUnit = Math.max(1, Math.ceil(count / Math.max(1, selectedUnits.length || 1)));
      const generatedPromptsSoFar = [];
      const collected = [];
      let source = 'fallback';

      for (let q = 0; q < count; q++) {
        const tier = tiers[q] || 'standard';
        const unit = selectedUnits.length ? selectedUnits[Math.min(selectedUnits.length - 1, Math.floor(q / perUnit))] : null;
        const unitLabel = unit ? (unit.label || unit.unitId) : primaryLabel;
        const unitText = unit ? (unit.text || '') : (primaryText || allText);
        let item = null;
        let fromLlm = false;

        if (isLocal && selectedUnits.length) {
          const prompt = buildTypePrompt({
            type,
            tier,
            unitLabel,
            text: unitText,
            count: 1,
            mcqChoices,
            avoid: generatedPromptsSoFar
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
          console.log(`[bookAssessment] type=${type} unit=${unit?.unitId} tier=${tier} item=${q + 1}/${count} raw.ok=${raw?.ok} raw.text=${String(raw?.text || raw?.reason || '').slice(0, 120)}`);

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
              limit: 1,
              text: unitText
            });
            console.log(`[bookAssessment] type=${type} unit=${unit.unitId} tier=${tier} parsed=${list.length} sanitized=${sanitized.length}`);
            if (sanitized.length) {
              item = sanitized[0];
              if (!item.unitId) item.unitId = unit.unitId;
              item.tier = item.tier || tier;
              fromLlm = true;
            }
          }
        }

        if (!item) {
          const fallback = topUpItems([], {
            type,
            count: 1,
            unitLabel,
            text: unitText || allText,
            tier,
            mcqChoices,
            checkedUnitIds: checked
          });
          item = fallback[0] || { key: `${type}-${q + 1}`, prompt: `Question ${q + 1} about ${unitLabel}.`, answer: 'Answer', tier, unitId: null };
          if (unit && !item.unitId) item.unitId = unit.unitId;
          item.tier = item.tier || tier;
        }

        item = {
          ...item,
          key: `${type}-${q + 1}`,
          tier: normalizeTier(tier || item.tier || 'standard')
        };
        collected.push(item);
        if (item.prompt) generatedPromptsSoFar.push(item.prompt);
        if (fromLlm) source = 'llm';

        const completedItems = q + 1;
        const taskPct = Math.round((completedItems / count) * 100);
        const overallPct = Math.min(100, Math.round(((completedOverall + completedItems) / totalItemsAcrossAllTasks) * 100));
        const isDone = completedItems === count;
        if (onStatus) onStatus(`GENERATING ${label} (${completedItems}/${count})...`);
        if (onTaskProgress) {
          onTaskProgress({
            stepIndex,
            totalSteps,
            rowId: type,
            type,
            label,
            currentItem: completedItems,
            totalItems: count,
            taskPct,
            overallPct,
            state: isDone ? 'done' : 'running'
          });
        }
        if (onProgress) onProgress(overallPct, `Generating ${label}...`);
        currentTask = { stepIndex, totalSteps, rowId: type, type, label, currentItem: completedItems, totalItems: count };
      }

      result.itemsBySection[type] = collected;
      result.sourceByType[type] = source;
      if (source === 'llm') result.source = 'llm';
      completedOverall += count;
      currentTask = null;
      if (typeof window !== 'undefined') await new Promise((resolve) => setTimeout(resolve, 150));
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
