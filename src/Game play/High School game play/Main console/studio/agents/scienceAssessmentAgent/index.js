// index.js — public entry point for scienceAssessmentAgent (qwen3.5:4b).
// Reads the active subject/track and ONLY the checked section slice, then generates
// grounded questions AND complete Teacher Answer Key entries for every enabled row.
// Rows are keyed by row.id so duplicate rows (e.g. bio_process_order#2 [Meiosis])
// generate independently and store under result.itemsBySection[row.id].
// Never throws; never invents figure ids.

import { getAIMode, generateRaw, TEXTBOOK_AGENT_MODEL } from '../../../../../../services/localLLM.js';
import { systemPrompt, buildTypePrompt, buildRegeneratePrompt } from './prompts.js';
import {
  SECTION_IDS,
  sanitizeScienceQuestions,
  topUpItems,
  offlineItemsForType,
  loadUnitText,
  windowText,
  buildTierSequence,
  normalizeTier,
  stripCodeFences,
  resolveFigureId,
  maxTokensFor
} from './validator.js';

const MODEL = TEXTBOOK_AGENT_MODEL;
const THINK = false;
const TYPE_TIMEOUT_MS = 120000;

function labelFor(type) {
  return (type || '').replace(/_/g, ' ').toUpperCase();
}

function sectionIdOnly(id) {
  return String(id || '').split('#')[0];
}

// Build a single grounded excerpt + the set of valid figureIds from the checked
// section slice only (subject/track/sectionId discipline keeps qwen3.5:4b compact).
function buildScope(checkedSections = []) {
  const parts = [];
  const figureIds = [];
  const seenFigures = new Set();
  checkedSections.forEach((ref) => {
    const section = ref.section || ref;
    const title = section.title || section.id || 'section';
    const textBits = [];
    if (typeof section.text === 'string' && section.text.trim()) textBits.push(section.text);
    if (Array.isArray(section.overview)) textBits.push(...section.overview);
    if (Array.isArray(section.keyFacts)) textBits.push(...section.keyFacts);
    if (Array.isArray(section.vocab)) {
      section.vocab.forEach((v) => {
        const term = typeof v === 'string' ? v : (v?.term || v?.word || '');
        if (term) textBits.push(`${term}: ${typeof v === 'string' ? '' : (v.definition || '')}`);
      });
    }
    if (Array.isArray(section.formulas)) {
      section.formulas.forEach((f) => textBits.push(`${f.name}: ${f.equation || f.latex || ''}`));
    }
    const sectionText = textBits.filter(Boolean).join(' ');
    if (sectionText.trim()) parts.push(`[${title}]\n${sectionText}`);
    (section.figureIds || []).forEach((fid) => { if (fid && !seenFigures.has(fid)) { seenFigures.add(fid); figureIds.push(fid); } });
  });
  return { text: parts.join('\n\n'), figureIds };
}

async function loadSections(checkedSections, onStatus) {
  const out = [];
  for (const ref of checkedSections) {
    const section = ref.section || ref;
    if (onStatus) onStatus(`Reading ${section.title || section.id}...`);
    let text = typeof section.text === 'string' && section.text.trim() ? section.text : '';
    if (!text && section.textFile) {
      text = await loadUnitText(section);
    }
    out.push({ ...ref, section: { ...section, text } });
    console.log(`[scienceAssessment] section=${section.id} textFile=${section.textFile} chars=${String(text || '').length}`);
  }
  return out;
}

export async function generateScienceAssessment({
  subject = null,
  track = 'standard',
  bookTitle = null,
  checkedSections = [],
  rows = [],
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
    const sections = await loadSections(checkedSections, onStatus);
    const { text: allText, figureIds: scopeFigureIds } = buildScope(sections);
    const hasText = sections.some((s) => String(s.section.text || '').trim().length > 0);

    if (!sections.length) {
      result.status = 'no-sections';
      result.reason = 'No sections checked';
    } else if (!hasText) {
      result.reason = 'Empty section text';
    }

    const isLocal = getAIMode() === 'local';

    // Rows keyed by row.id; only enabled rows with count > 0 are generated.
    const enabledRows = Array.isArray(rows) ? rows.filter((row) => row && row.enabled && (row.count || 0) > 0) : [];
    const taskRows = enabledRows.filter((row) => {
      const type = row.type || sectionIdOnly(String(row.id));
      return Math.round(Number(row.count) || 0) > 0 && SECTION_IDS.includes(type);
    });
    const totalSteps = Math.max(1, taskRows.length);
    let completedSteps = 0;
    const bumpProgress = (label) => {
      completedSteps += 1;
      const pct = Math.min(99, Math.round(5 + 95 * (completedSteps / totalSteps)));
      if (onProgress) onProgress(pct, label || null);
    };
    if (onProgress) onProgress(0, 'Starting...');
    if (onProgress) onProgress(5, 'Reading sections...');

    for (let i = 0; i < taskRows.length; i++) {
      const row = taskRows[i];
      const rowId = String(row.id);
      const type = row.type || sectionIdOnly(rowId);
      const count = Math.max(0, Math.round(Number(row.count) || 0));
      if (count <= 0) continue;
      if (!SECTION_IDS.includes(type)) continue;
      if (onStatus) onStatus(`Generating ${labelFor(type)} (${rowId})...`);

      const stepIndex = i + 1;
      const rowVariant = row.variant || null;
      const label = `${labelFor(type)} · ${rowId}${rowVariant ? ` · ${String(rowVariant).replace(/_/g, ' ').toUpperCase()}` : ''}`;
      let taskPct = 10;
      const emitTask = (state, pct) => {
        if (!onTaskProgress) return;
        const overallPct = state === 'done'
          ? Math.round(((i + 1) / totalSteps) * 100)
          : Math.round(((i + pct / 100) / totalSteps) * 100);
        onTaskProgress({ stepIndex, totalSteps, rowId, type, label, taskPct: pct, overallPct, state });
      };
      currentTask = { stepIndex, totalSteps, rowId, type, label };
      emitTask('running', taskPct);
      activeTicker = setInterval(() => {
        if (taskPct >= 90) return;
        taskPct = Math.min(90, taskPct + Math.max(1, Math.ceil((90 - taskPct) * 0.15)));
        emitTask('running', taskPct);
      }, 650);

      const tiers = buildTierSequence(count, tierMix);
      const maxTokens = maxTokensFor(type, count);
      const rowPartCount = row.partCount != null ? row.partCount : 1;
      const rowHelper = row.helperToggle !== undefined ? Boolean(row.helperToggle) : false;

      // diagram_id: restrict figureIds to the single selected figure if it's in scope,
      // otherwise expose all valid figureIds in scope.
      let rowFigureIds = [...scopeFigureIds];
      if (type === 'diagram_id') {
        const selected = row.diagramFigure || 'auto';
        if (selected && selected !== 'auto' && scopeFigureIds.includes(selected)) {
          rowFigureIds = [selected];
        }
      }

      let collected = [];
      let source = 'fallback';

      if (isLocal && sections.length) {
        // Chunk items across checked sections to stay grounded; group into tier runs.
        const perUnit = Math.max(1, Math.ceil(count / sections.length));
        let globalOffset = 0;
        let remaining = count;
        for (const ref of sections) {
          if (remaining <= 0) break;
          const section = ref.section;
          const want = Math.min(perUnit, remaining);
          const sliceTiers = tiers.slice(globalOffset, globalOffset + want);
          const runs = [];
          for (let k = 0; k < sliceTiers.length; k++) {
            const t = sliceTiers[k] || 'standard';
            if (k === 0 || t !== runs[runs.length - 1].tier) runs.push({ tier: t, n: 1, start: k });
            else runs[runs.length - 1].n += 1;
          }
          const sectionText = [section.text, ...(section.overview || []), ...(section.keyFacts || [])].filter(Boolean).join(' ');
          const unitLabel = section.title || section.id;
          for (const run of runs) {
            const tier = run.tier;
            const runWant = run.n;
            const runOffset = globalOffset + run.start;
            const prompt = buildTypePrompt({
              type,
              tier,
              unitLabel,
              text: sectionText || allText,
              count: runWant,
              mcqChoices,
              variant: rowVariant,
              partCount: rowPartCount,
              helperToggle: rowHelper,
              figureIds: rowFigureIds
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
            console.log(`[scienceAssessment] type=${type} row=${rowId} section=${section.id} tier=${tier} raw.ok=${raw?.ok}`);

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
              const sanitized = sanitizeScienceQuestions(list, {
                type,
                unitId: section.id,
                tier,
                mcqChoices,
                limit: runWant,
                text: sectionText || allText,
                figureIds: rowFigureIds
              });
              console.log(`[scienceAssessment] type=${type} row=${rowId} section=${section.id} parsed=${list.length} sanitized=${sanitized.length}`);
              sanitized.forEach((item, idx) => {
                if (!item.unitId) item.unitId = section.id;
                item.tier = tiers[runOffset + idx] || item.tier || tier;
              });
              collected.push(...sanitized);
              if (sanitized.length) source = 'llm';
            }
          }
          globalOffset += want;
          remaining -= want;
        }
      }

      // top up with offline builders scoped to this row's settings
      collected = topUpItems(collected, {
        type,
        count,
        unitLabel: bookTitle || (sections[0]?.section?.title || 'the text'),
        text: allText,
        tier: tiers[collected.length] || 'standard',
        mcqChoices,
        variant: rowVariant,
        partCount: rowPartCount,
        helperToggle: rowHelper,
        figureIds: rowFigureIds
      });

      collected = collected.slice(0, count).map((item, i) => ({
        ...item,
        key: item.key || `${type}-${i + 1}`,
        sectionId: rowId,
        tier: normalizeTier(tiers[i] || item.tier || 'standard')
      }));

      result.itemsBySection[rowId] = collected;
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

export async function regenerateSingleScienceQuestion({
  rowId = null,
  type = null,
  unitLabel = 'the text',
  text = '',
  tier = 'standard',
  mcqChoices = 4,
  variant = null,
  partCount = 1,
  helperToggle = false,
  figureIds = [],
  checkedUnitIds = [],
  unitId = null
} = {}) {
  const resolvedType = type || (rowId ? sectionIdOnly(rowId) : null);
  if (!resolvedType) return null;
  const t = normalizeTier(tier);
  if (getAIMode() === 'local') {
    const prompt = buildRegeneratePrompt({ type: resolvedType, tier: t, unitLabel, text, mcqChoices, variant, partCount, helperToggle, figureIds });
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
        const sanitized = sanitizeScienceQuestions(list, {
          type: resolvedType,
          checkedUnitIds,
          unitId,
          tier: t,
          mcqChoices,
          limit: 1,
          text,
          figureIds
        });
        if (sanitized.length) {
          let item = sanitized[0];
          item.key = item.key || `${resolvedType}-reroll`;
          item.tier = normalizeTier(item.tier || t);
          if (resolvedType === 'diagram_id') item = { ...item, ...resolveFigureId(item.figureId, figureIds) };
          return item;
        }
      }
    } catch { /* fall through */ }
  }
  const fallback = offlineItemsForType({ type: resolvedType, count: 1, unitLabel, text, tier: t, mcqChoices, variant, partCount, helperToggle, figureIds });
  let item = fallback[0] || { prompt: `Question about ${unitLabel}.`, answer: 'Answer', tier: t };
  item.key = item.key || `${resolvedType}-reroll`;
  if (resolvedType === 'diagram_id') item = { ...item, ...resolveFigureId(item.figureId, figureIds) };
  return item;
}

// Convenience aliases used by some callers.
export async function generateScienceQuestions(options) {
  return generateScienceAssessment(options);
}
export async function generateBookAssessment(options) {
  return generateScienceAssessment(options);
}
export const regenerateSingleBookQuestion = regenerateSingleScienceQuestion;
