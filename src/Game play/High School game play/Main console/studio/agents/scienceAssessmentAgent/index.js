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
  getScopeFigureIds,
  getDiagramFigureIndexEntry,
  normalizeDiagramMode,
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
function buildScope(checkedSections = [], subject = null, track = 'standard') {
  const parts = [];
  const figureIds = [];
  const seenFigures = new Set();
  const addFigure = (fid) => { if (fid && !seenFigures.has(fid)) { seenFigures.add(fid); figureIds.push(fid); } };
  const sectionIds = checkedSections.map((ref) => (ref.section || ref)?.id).filter(Boolean);
  getScopeFigureIds(subject, track, sectionIds).forEach(addFigure);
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
    (section.figureIds || []).forEach(addFigure);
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
  let currentTask = null;
  try {
    const sections = await loadSections(checkedSections, onStatus);
    const { text: allText, figureIds: scopeFigureIds } = buildScope(sections, subject, track);
    const hasText = sections.some((s) => String(s.section.text || '').trim().length > 0);

    if (!sections.length) {
      result.status = 'no-sections';
      result.reason = 'No sections checked';
    } else if (!hasText) {
      result.reason = 'Empty section text';
    }

    const isLocal = getAIMode() === 'local';

    // Rows keyed by row.id; only enabled rows with count > 0 are generated.
    const enabledRows = Array.isArray(rows) ? rows.filter((row) => row && row.enabled !== false && (row.count || 0) > 0) : [];
    const taskRows = enabledRows.filter((row) => {
      const type = row.type || sectionIdOnly(String(row.id));
      return Math.round(Number(row.count) || 0) > 0 && SECTION_IDS.includes(type);
    });
    const totalSteps = Math.max(1, taskRows.length);
    const totalItemsAcrossAllTasks = Math.max(1, taskRows.reduce((sum, row) => sum + Math.max(1, Math.round(Number(row.count) || 1)), 0));
    let completedOverall = 0;
    if (onProgress) onProgress(0, 'Starting...');
    if (onProgress) onProgress(5, 'Reading sections...');

    for (let i = 0; i < taskRows.length; i++) {
      const row = taskRows[i];
      const rowId = String(row.id);
      const type = row.type || sectionIdOnly(rowId);
      const count = Math.max(1, Math.round(Number(row.count) || 1));
      if (!SECTION_IDS.includes(type)) continue;

      const stepIndex = i + 1;
      const rowVariant = row.variant || null;
      const label = `${labelFor(type)} · ${rowId}${rowVariant ? ` · ${String(rowVariant).replace(/_/g, ' ').toUpperCase()}` : ''}`;
      const rowPartCount = type === 'diagram_id'
        ? Math.max(1, Math.min(8, Math.round(Number(row.partsCount ?? row.partCount ?? 4) || 4)))
        : (row.partCount != null ? row.partCount : 1);
      const rowHelper = row.helperToggle !== undefined ? Boolean(row.helperToggle) : false;
      const rowMode = normalizeDiagramMode(row.mode);
      const rowWordBank = row.wordBank === false ? false : true;
      currentTask = { stepIndex, totalSteps, rowId, type, label, currentItem: 0, totalItems: count };

      // diagram_id: restrict figureIds to the single selected figure if it's in scope,
      // otherwise expose all valid figureIds in scope.
      let rowFigureIds = [...scopeFigureIds];
      const selectedDiagramFigure = String(row.figureId || row.diagramFigure || 'auto').trim();
      if (type === 'diagram_id') {
        if (selectedDiagramFigure && selectedDiagramFigure !== 'auto' && scopeFigureIds.includes(selectedDiagramFigure)) {
          rowFigureIds = [selectedDiagramFigure];
        } else if (!rowFigureIds.length && selectedDiagramFigure && selectedDiagramFigure !== 'auto') {
          // No indexed figures for the checked scope; keep the requested figure as a last resort.
          rowFigureIds = [selectedDiagramFigure];
        }
      }

      const tiers = buildTierSequence(count, tierMix);
      const maxTokens = maxTokensFor(type, 1);
      const perUnit = Math.max(1, Math.ceil(count / Math.max(1, sections.length || 1)));
      const generatedPromptsSoFar = [];
      const collected = [];
      let source = 'fallback';

      for (let q = 0; q < count; q++) {
        const tier = tiers[q] || 'standard';
        let ref = sections.length ? sections[Math.min(sections.length - 1, Math.floor(q / perUnit))] : null;
        let section = ref?.section || null;
        let refUnit = ref?.unit || null;
        let refChapter = ref?.chapter || null;
        let sectionText = section
          ? [section.text, ...(section.overview || []), ...(section.keyFacts || [])].filter(Boolean).join(' ')
          : allText;
        let unitLabel = section ? (section.title || section.id) : (bookTitle || 'the text');
        let item = null;
        let fromLlm = false;

        // diagram_id: choose the exact figure for this item (rotate in AUTO mode)
        // and keep the whole valid scope ordered after it for validator fallback.
        let diagramMeta = null;
        let itemFigureIds = rowFigureIds;
        if (type === 'diagram_id') {
          const fixedId = selectedDiagramFigure && selectedDiagramFigure !== 'auto' && rowFigureIds.includes(selectedDiagramFigure)
            ? selectedDiagramFigure
            : null;
          const options = Array.isArray(row.figureOptions)
            ? row.figureOptions.filter((opt) => opt && opt.id && rowFigureIds.includes(opt.id))
            : [];
          let chosenId = fixedId;
          let optMeta = null;
          if (!chosenId) {
            if (options.length) {
              optMeta = options[q % options.length];
              chosenId = optMeta.id;
            } else if (rowFigureIds.length) {
              chosenId = rowFigureIds[q % rowFigureIds.length];
            }
          } else {
            optMeta = options.find((opt) => opt.id === chosenId) || null;
          }
          // Bind this item to the checked section that actually owns the chosen figure.
          let targetRef = null;
          if (optMeta?.sectionId) targetRef = sections.find((r) => r.section?.id === optMeta.sectionId) || null;
          if (!targetRef && row.sectionId) targetRef = sections.find((r) => r.section?.id === row.sectionId) || null;
          if (!targetRef && chosenId) targetRef = sections.find((r) => (r.section?.figureIds || []).includes(chosenId)) || null;
          if (targetRef) {
            ref = targetRef;
            section = targetRef.section || null;
            refUnit = targetRef.unit || null;
            refChapter = targetRef.chapter || null;
            sectionText = section
              ? [section.text, ...(section.overview || []), ...(section.keyFacts || [])].filter(Boolean).join(' ')
              : allText;
            unitLabel = section ? (section.title || section.id) : (bookTitle || 'the text');
          }
          const idxEntry = section ? getDiagramFigureIndexEntry(subject, track, section.id) : null;
          diagramMeta = {
            figureId: chosenId || '',
            figureTitle: (optMeta?.title || (fixedId && selectedDiagramFigure === chosenId ? row.figureTitle : '') || row.figureTitle || chosenId || ''),
            figureCaption: (optMeta?.caption || (fixedId && selectedDiagramFigure === chosenId ? row.figureCaption : '') || row.figureCaption || ''),
            unitId: optMeta?.unitId || row.unitId || idxEntry?.unitId || refUnit?.id || null,
            chapterId: optMeta?.chapterId || row.chapterId || idxEntry?.chapterId || refChapter?.id || null,
            sectionId: optMeta?.sectionId || row.sectionId || section?.id || null
          };
          const startIdx = rowFigureIds.indexOf(chosenId);
          itemFigureIds = startIdx > 0
            ? [...rowFigureIds.slice(startIdx), ...rowFigureIds.slice(0, startIdx)]
            : [...rowFigureIds];
        }

        if (isLocal && sections.length) {
          const prompt = buildTypePrompt({
            type,
            tier,
            unitLabel,
            text: sectionText || allText,
            count: 1,
            mcqChoices,
            variant: rowVariant,
            partCount: rowPartCount,
            helperToggle: rowHelper,
            figureIds: itemFigureIds,
            ...(type === 'diagram_id' && diagramMeta ? {
              figureId: diagramMeta.figureId,
              figureTitle: diagramMeta.figureTitle,
              figureCaption: diagramMeta.figureCaption,
              unitId: diagramMeta.unitId,
              chapterId: diagramMeta.chapterId,
              sectionId: diagramMeta.sectionId,
              mode: rowMode,
              partsCount: rowPartCount,
              wordBank: rowWordBank
            } : {}),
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
          console.log(`[scienceAssessment] type=${type} row=${rowId} section=${section.id} tier=${tier} item=${q + 1}/${count} raw.ok=${raw?.ok}`);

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
              unitId: type === 'diagram_id' && diagramMeta ? diagramMeta.unitId : section.id,
              tier,
              mcqChoices,
              limit: 1,
              text: sectionText || allText,
              figureIds: itemFigureIds,
              ...(type === 'diagram_id' && diagramMeta ? {
                figureTitle: diagramMeta.figureTitle,
                figureCaption: diagramMeta.figureCaption,
                chapterId: diagramMeta.chapterId,
                sectionId: diagramMeta.sectionId,
                mode: rowMode,
                partsCount: rowPartCount,
                wordBankOn: rowWordBank
              } : {})
            });
            console.log(`[scienceAssessment] type=${type} row=${rowId} section=${section.id} parsed=${list.length} sanitized=${sanitized.length}`);
            if (sanitized.length) {
              item = sanitized[0];
              if (!item.unitId) item.unitId = section.id;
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
            text: sectionText || allText,
            tier,
            mcqChoices,
            variant: rowVariant,
            partCount: rowPartCount,
            helperToggle: rowHelper,
            figureIds: itemFigureIds,
            ...(type === 'diagram_id' && diagramMeta ? {
              figureId: diagramMeta.figureId,
              figureTitle: diagramMeta.figureTitle,
              figureCaption: diagramMeta.figureCaption,
              mode: rowMode,
              partsCount: rowPartCount,
              wordBankOn: rowWordBank,
              unitId: diagramMeta.unitId,
              chapterId: diagramMeta.chapterId,
              sectionId: diagramMeta.sectionId
            } : {})
          });
          item = fallback[0] || { key: `${type}-${q + 1}`, prompt: `Question ${q + 1} about ${unitLabel}.`, answer: 'Answer', tier, unitId: section?.id || null };
          if (section && !item.unitId) item.unitId = section.id;
          item.tier = item.tier || tier;
        }

        if (type === 'diagram_id' && diagramMeta) {
          item.figureId = resolveFigureId(item.figureId, itemFigureIds);
          item.figureTitle = diagramMeta.figureTitle || item.figureTitle || item.figureId;
          item.figureCaption = diagramMeta.figureCaption || item.figureCaption || '';
          item.unitId = diagramMeta.unitId || item.unitId || null;
          item.chapterId = diagramMeta.chapterId || item.chapterId || null;
          item.sectionId = diagramMeta.sectionId || item.sectionId || null;
          item.mode = rowMode;
          item.partsCount = rowPartCount;
          item.wordBankOn = rowWordBank;
        }

        item = {
          ...item,
          key: `${type}-${q + 1}`,
          sectionId: type === 'diagram_id'
            ? (diagramMeta?.sectionId || item.sectionId || rowId)
            : rowId,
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
            rowId,
            type,
            label,
            currentItem: completedItems,
            totalItems: count,
            taskPct,
            overallPct,
            state: isDone ? 'done' : 'running'
          });
        }
        if (onProgress) onProgress(overallPct, `Generating ${labelFor(type)}...`);
        currentTask = { stepIndex, totalSteps, rowId, type, label, currentItem: completedItems, totalItems: count };
      }

      result.itemsBySection[rowId] = collected;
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
  figureId = null,
  figureTitle = '',
  figureCaption = '',
  unitId = null,
  chapterId = null,
  sectionId = null,
  mode = null,
  partsCount = null,
  wordBank = null,
  checkedUnitIds = []
} = {}) {
  const resolvedType = type || (rowId ? sectionIdOnly(rowId) : null);
  if (!resolvedType) return null;
  const t = normalizeTier(tier);
  const validFigureIds = Array.isArray(figureIds) ? figureIds.filter(Boolean) : [];
  const requestedFigureId = String(figureId ?? '').trim();
  const chosenFigureId = requestedFigureId && requestedFigureId !== 'auto'
    ? resolveFigureId(requestedFigureId, validFigureIds)
    : (validFigureIds.length ? validFigureIds[0] : '');
  const resolvedFigureIds = chosenFigureId
    ? [chosenFigureId, ...validFigureIds.filter((id) => id !== chosenFigureId)]
    : validFigureIds;
  const diagramMode = normalizeDiagramMode(mode);
  const diagramParts = Math.max(1, Math.min(8, Math.round(Number(partsCount ?? partCount ?? 4) || 4)));
  const diagramWordBankOn = wordBank === false ? false : true;
  const diagramContext = resolvedType === 'diagram_id' ? {
    figureId: chosenFigureId || requestedFigureId || '',
    figureTitle: figureTitle || chosenFigureId || '',
    figureCaption: figureCaption || '',
    unitId,
    chapterId,
    sectionId,
    mode: diagramMode,
    partsCount: diagramParts,
    wordBankOn: diagramWordBankOn
  } : {};
  if (getAIMode() === 'local') {
    const prompt = buildRegeneratePrompt({
      type: resolvedType, tier: t, unitLabel, text, mcqChoices, variant,
      partCount: resolvedType === 'diagram_id' ? diagramParts : partCount,
      helperToggle, figureIds: resolvedFigureIds,
      ...(resolvedType === 'diagram_id' ? {
        figureId: chosenFigureId || requestedFigureId || null,
        figureTitle, figureCaption, unitId, chapterId, sectionId,
        mode: diagramMode, partsCount: diagramParts, wordBank: diagramWordBankOn
      } : {})
    });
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
          figureIds: resolvedFigureIds,
          ...diagramContext
        });
        if (sanitized.length) {
          let item = sanitized[0];
          item.key = item.key || `${resolvedType}-reroll`;
          item.tier = normalizeTier(item.tier || t);
          if (resolvedType === 'diagram_id') {
            item.figureId = resolveFigureId(item.figureId, resolvedFigureIds);
            item.figureTitle = diagramContext.figureTitle || item.figureTitle || item.figureId;
            item.figureCaption = diagramContext.figureCaption || item.figureCaption || '';
            item.unitId = unitId || item.unitId || null;
            item.chapterId = chapterId || item.chapterId || null;
            item.sectionId = sectionId || item.sectionId || null;
            item.mode = diagramMode;
            item.partsCount = diagramParts;
            item.wordBankOn = diagramWordBankOn;
          }
          return item;
        }
      }
    } catch { /* fall through */ }
  }
  const fallback = offlineItemsForType({
    type: resolvedType, count: 1, unitLabel, text, tier: t, mcqChoices, variant,
    partCount: resolvedType === 'diagram_id' ? diagramParts : partCount,
    helperToggle, figureIds: resolvedFigureIds,
    ...(resolvedType === 'diagram_id' ? {
      figureId: chosenFigureId || requestedFigureId || null,
      figureTitle, figureCaption, mode: diagramMode, partsCount: diagramParts,
      wordBankOn: diagramWordBankOn, unitId, chapterId, sectionId
    } : {})
  });
  let item = fallback[0] || { prompt: `Question about ${unitLabel}.`, answer: 'Answer', tier: t };
  item.key = item.key || `${resolvedType}-reroll`;
  if (resolvedType === 'diagram_id') {
    item.figureId = resolveFigureId(item.figureId, resolvedFigureIds);
    item.figureTitle = diagramContext.figureTitle || item.figureTitle || item.figureId;
    item.figureCaption = diagramContext.figureCaption || item.figureCaption || '';
    item.unitId = unitId || item.unitId || null;
    item.chapterId = chapterId || item.chapterId || null;
    item.sectionId = sectionId || item.sectionId || null;
    item.mode = diagramMode;
    item.partsCount = diagramParts;
    item.wordBankOn = diagramWordBankOn;
  }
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
