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
const TYPE_TIMEOUT_MS = 45000;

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

function assignTierForIndex(i, mix) {
  // map index to tier by cumulative thresholds
  const stdPct = Math.max(0, Number(mix?.standard ?? mix?.std ?? 0));
  const honPct = Math.max(0, Number(mix?.honors ?? mix?.hon ?? 0));
  const advPct = Math.max(0, Number(mix?.advanced ?? mix?.adv ?? 0));
  const sum = stdPct + honPct + advPct || 100;
  const s = stdPct / sum;
  const h = honPct / sum;
  // use modulo over a 100-cycle
  const pos = i % 100;
  if (pos < s * 100) return 'standard';
  if (pos < (s + h) * 100) return 'honors';
  return 'advanced';
}

export async function generateBookAssessment({
  bookTitle = null,
  units = [],
  checkedUnitIds = [],
  itemCounts = {},
  tierMix = { standard: 100, honors: 0, advanced: 0 },
  mcqChoices = 4,
  seed = 0,
  onStatus = null,
  signal = null
} = {}) {
  const result = { itemsBySection: {}, source: 'fallback', status: 'done', error: null, reason: null };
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

    for (const type of SECTION_IDS) {
      const count = requestedCount(itemCounts, type);
      if (count <= 0) continue;
      if (onStatus) onStatus(`Generating ${labelFor(type)}...`);

      let collected = [];
      let source = 'fallback';

      // tier for this type's items: distribute mix across count
      const tiers = buildTierSequence(count, tierMix);

      if (isLocal && selectedUnits.length) {
        // Chunk per unit to stay grounded.
        const perUnit = Math.max(1, Math.ceil(count / selectedUnits.length));
        let remaining = count;
        for (const unit of selectedUnits) {
          if (remaining <= 0) break;
          const want = Math.min(perUnit, remaining);
          const tier = tiers[count - remaining] || 'standard';
          const prompt = buildTypePrompt({
            type,
            tier,
            unitLabel: unit.label || unit.unitId,
            text: unit.text || '',
            count: want,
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
              think: THINK
            });
          } catch (e) { raw = { ok: false, reason: e?.message || 'unreachable' }; }
          console.log(`[bookAssessment] type=${type} unit=${unit.unitId} raw.ok=${raw?.ok} raw.text=${String(raw?.text || raw?.reason || '').slice(0, 120)}`);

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
              limit: want,
              text: unit.text || ''
            });
            console.log(`[bookAssessment] type=${type} unit=${unit.unitId} parsed=${list.length} sanitized=${sanitized.length}`);
            // attach unitId/tier if missing
            sanitized.forEach((item, idx) => {
              if (!item.unitId) item.unitId = unit.unitId;
              // Enforce the dialed tier mix regardless of what the model returned.
              item.tier = tiers[count - remaining + idx] || item.tier || tier;
            });
            collected.push(...sanitized);
            if (sanitized.length) source = 'llm';
          }
          remaining -= want;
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
      if (source === 'llm') result.source = 'llm';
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
    result.error = String(error?.message || error);
    result.status = 'error';
  }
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
        think: THINK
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
