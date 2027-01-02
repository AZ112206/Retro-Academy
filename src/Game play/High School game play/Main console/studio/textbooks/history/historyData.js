// historyData.js — Vite-only loader. Scans textbooks/history/**/textbook.json
// at build time and merges any files found with the History course config.
// Courses without a textbook.json stay in the menu as "DATA PENDING".
// (Kept out of textbooks/index.js so Node tests can import the registry.)

import { resolveHistoryCourses } from './historyConfig.js';

const textbookModules = import.meta.glob(['./**/textbook.json', '../civics/**/textbook.json'], { eager: true, import: 'default' });

const textbookByFile = {};
Object.entries(textbookModules).forEach(([path, data]) => {
  textbookByFile[path.replace(/^\.\.\//, '').replace(/^\.\//, '')] = data;
});

export const HISTORY_COURSES = resolveHistoryCourses(textbookByFile);
