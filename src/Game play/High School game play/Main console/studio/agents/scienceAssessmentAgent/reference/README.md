# scienceAssessmentAgent / reference

Machine-readable reference data for the dedicated qwen3.5:4b science assessment agent.

## Files

- **question_types_manifest.json** — All 41 science question types (9 base + 8 bio_* + 11 chem_* + 13 phys_*) with `label`, `title`, `cap`, `defaultCount`, `defaultPts`, and expected JSON schema fields (`prompt`, `answer`, plus Teacher Key extras).
- **section_gating_map.json** — `BIO_EXCLUSIVE_SECTIONS`, `CHEM_EXCLUSIVE_SECTIONS`, and `PHYS_EXCLUSIVE_SECTIONS` keyed by `subject -> track (standard | honors | advanced) -> typeId -> [sec-x-y]`.
- **diagram_figure_index.json** — Programmatically extracted from all 9 `textbook.json` files. Map: `subject -> track -> sectionId -> { title, unitId, chapterId, figureIds: [...] }`.

## Context-window discipline

`scienceAssessmentAgent` loads only the matching `subject` / `track` / `sectionId` slice of each textbook — never the whole book — so qwen3.5:4b stays compact and fast. Each generate call receives only the checked section's text, vocab, formulas, key facts, and figure ids.

## Duplicate folder note

A duplicate `studio/textbooks/science/scienceAssessmentAgent/` folder still exists. `studio/agents/scienceAssessmentAgent/` is the single canonical agent; the duplicate folder is kept for now and should be cleaned up in a future pass.
