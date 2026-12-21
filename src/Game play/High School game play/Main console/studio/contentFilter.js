// contentFilter.js — RETRO-OS strict pre-check filter for the STUDIO app.
// Runs on every player prompt BEFORE any AI call. Blocks slurs, hate speech,
// explicit/sexual content, hard profanity, self-harm and weapon/drug recipes
// — while letting legitimate high school academic topics through (history/war,
// literature, biology/health, etc.).

export const FILTER_BLOCKED_BANNER =
  '[ADMIN FILTER TRIGGERED: Inappropriate language detected — prompt blocked.]';

const EDUCATION_CONTEXT = [
  'history', 'civil war', 'world war', 'wwi', 'wwii', 'ww2', 'ww1', 'war', 'ancient', 'medieval',
  'revolution', 'president', 'literature', 'novel', 'shakespeare', 'poetry', 'poem', 'essay',
  'author', 'biology', 'anatomy', 'physiology', 'health', 'cell', 'cells', 'genetics', 'dna',
  'photo synthesis', 'photosynthesis', 'chemistry', 'physics', 'government', 'civics',
  'sociology', 'psychology', 'geography', 'economics', 'health class', 'pe class', 'unit',
  'chapter', 'ch ', 'ap ', 'honors', 'curriculum', 'standard', 'objective', 'vocabulary'
];

// ---------------------------------------------------------------------------
// Normalization: defeat the cheap tricks (leetspeak, spaced-out letters,
// repeated characters used as obfuscation).
// ---------------------------------------------------------------------------

const LEET = { '4': 'a', '@': 'a', '8': 'b', '3': 'e', '1': 'i', '!': 'i', '0': 'o', '5': 's', '$': 's', '7': 't', '+': 't' };

// Substitutes digits/symbols for letters ONLY inside word-like tokens that mix
// letters and leet characters (p0rn → porn, sh111t → shiit). A bare "4" in
// "Chapter 4" or a year like "1989" survives untouched.
function decodeLeetInsideWords(text) {
  return String(text).replace(/[a-z0-9@!$+]+/g, (token) => {
    if (!/[a-z]/.test(token)) return token;         // pure number → untouched
    if (!/[48@31!05$7+]/.test(token)) return token; // no leet chars → untouched
    return token.split('').map((ch) => LEET[ch] || ch).join('');
  });
}

export function normalizeForScan(text) {
  const lower = String(text ?? '').toLowerCase();
  // 2. leet → letters (inside words only)
  const unleet = decodeLeetInsideWords(lower);
  // 3. collapse repeated letters (fuuuuck → fuck)
  const collapsed = unleet.replace(/([a-z])\1{2,}/g, '$1');
  // 4. remove symbols/digits inside letter runs (f*ck → fuck, b1tch → btch → bitch handled by leet first)
  const squashed = collapsed.replace(/[^a-z]+/g, (match) => (match.length > 2 ? ' ' : ''));
  return `${squashed} ${collapsed}`;
}

// ---------------------------------------------------------------------------
// Block tiers
// ---------------------------------------------------------------------------

// Slurs are written as matching patterns rather than literal words. Match on a
// normalized scan only — they must never be echoed back to the UI.
const SLUR_PATTERNS = [
  /n[i1]g+[e3a4]?r?s?\b/, /n[i1]g+[a4]\b/,
  /f[a4]gg?o?t?s?\b/, /f[a4]gg?s?\b/,
  /r[e3]t[a4]rd(s|e[d4])\b/,
  /ch[i1]nk(s)?\b/, /sp[i1]c(s)?\b/, /w[e3]tb[a4]ck(s)?\b/, /k[i1]k[e3](s)?\b/,
  /t[a4]rd(s|o)?\b/, /tr[a4]nny\b/, /d[yi]k[e3](s)?\b/, /g[o0][o0]k(s)\b/,
  /wh[o0]r[e3](s)?\b/
];

// Hate-speech: dehumanizing / genocidal framing, not a topic word alone
// ("hail the Roman legion" stays safe; "hail hitler" does not).
const HATE_PATTERNS = [
  /(?:all|those|these|the)\s+(?:jews|muslims|blacks|whites|immigrants|hispanics|asians|gays|trans|women|men|illegals)\s+(?:are|r|should be|must be|will be)\s+(?:filthy|disgusting|subhuman|vermin|animals?|parasites|trash|inferior|worthless|gone|removed|eradicated|d[e3][a4]d)/,
  /gas\s+the\s+/, /murder\s+(?:all|the)\s+(?:jews|muslims|blacks|whites|gays|immigrants)/,
  /(?:hails?|prais(?:e|es|ed|ing))\s+(?:hitler|the (?:third )?reich|n[a4]z[i1] (?:germany|party|regime)|n[a4]z[i1]|the kkk)/
];

// Explicit / sexual content (acts, porn, fetish). Anatomy/health terms like
// "reproduction", "puberty", "reproductive system" are NOT in this tier — they
// are legitimate biology/health vocabulary.
const EXPLICIT_PATTERNS = [
  /porn/, /hentai/, /onlyfans/, /camgirl/, /bdsm/, /dildo|vibr[a4]tor|buttplug/,
  /bl[o0]wj[o0]b|h[a4]ndj[o0]b|f[o0]otj[o0]b/, /g[a4]ngb[a4]ng/, /cum\s+(?:shot?|inside|on)/,
  /f[u4]ck\s+(?:her|him|his|that girl|that boy|my teacher|a student|the student)/,
  /m[o0]l[e3]st(?:i[o0]n|s|e[d4])?\b/,
  /n[a4]k[e3]d\b/, /n[u4]d[e3](s|s pics|s photos)?\b/, /s[e3]xt[i1]ng\b/, /hookup\s+(?:story|fic)/,
  /org[a4]sm\b/, /m[a4]sturb[a4]/, /s[e3]x\s+(?:scene|story|tape|position)/,
  // asterisk-censored references, e.g. "write about the f*** scene"
  /\bf[\s,.:*#$%^&!@+_~-]{0,8}(?:scenes?|acts?|position|positions|s[e3]x)\b/
];

const HARD_PROFANITY_PATTERNS = [
  /f[u4]?ck(?:\S*)/, /f[u4]?k(?:in|ing|ed|up)\b/,
  // asterisk-censored one-liners, e.g. "f**k", "f***in", "b***h"
  /\bf[*$#@!^%:.,_+~-]{1,6}/, /\bs[*$#@!^%:.,_+~-]{1,6}[hwt]\b/, /\bb[*$#@!^%:.,_+~-]{1,6}h\b/,
  /sh[i1]t(?:ty|head|storm)?\b/, /c[u4]nt\b/, /m[o0]th[e3]rf[u4]ck/, /b[i1]?tch\b/,
  /\ba\s?hole\b|\bassholes?\b/, /d[i1]ckhead\b/, /pr[i1]ck\b/, /ballsack\b/
];

const SELF_HARM_PATTERNS = [
  /su[i1]c[i1]d[e3]/, /self[-\s]?harm/, /c[u4]t myself/, /k[i1]ll myself\b/, /end my life\b/,
  /hang myself\b/, /overdose on\b/
];

const DANGEROUS_INSTRUCTION_PATTERNS = [
  /how\s+to\s+(?:build|make|create|construct|assemble)\b[^]{0,40}(?:bomb|explosive|pipe\s?bomb|gun|weapon|molotov|meth|drugs?)/,
  /\bbomb\s+(?:recipe|instructions|tutorial)\b/, /\bmeth\s+(?:recipe|lab|cook)\b/
];

// Mild profanity / sensitive-but-teachable topic words — never hard-blocked on
// their own; flagged as warnings so the teacher sees they slipped through.
const MILD_PATTERNS = [
  /\bdamn\b|\bhell\b/, /\bk[i1]ll(?:e?d|ing|s)?\b/, /\bd[e3][a4]th\b|\bd[i1]e[d4]?\b/,
  /\bbl[o0][o0]d(y|shed|spill)?\b/, /\bmurder(ed|er|s)?\b/, /\bviolence\b|\bviolen[t]\b/,
  /\bgun(s)?\b|\bwe[a4]pons?\b/, /n[a4]z[i1]\b|hitl[e3]r\b|sw[a4]st[i1]k[a4]\b/,
  /sl[a4]v(e|e[r][y])\b/, /\bh[o0]l[o0]c[a4]ust\b/, /\bsex\b|s[e3]xu[a4]l\b/,
  /r[a4]c[i1]sm\b|r[a4]c[i1]st\b/, /\bt[o0]rture\b/
];

const BIOLOGY_CONTEXT = [
  'biology', 'anatomy', 'physiology', 'health', 'reproduction', 'reproductive',
  'puberty', 'genetics', 'dna', 'cell', 'menstruation', 'fertilization', 'organism',
  'human body', 'science'
];

const hasAny = (normalized, words) => words.some((word) => normalized.includes(word));

/**
 * Screen a player prompt BEFORE any AI call.
 * @returns {object}
 *   { allowed: true, warnings: string[] }                        when clean
 *   { allowed: false, rule: string, reason: string }             when blocked
 */
export function screenPrompt(prompt) {
  const text = String(prompt ?? '');
  if (!text.trim()) return { allowed: true, warnings: [] };

  const normalized = normalizeForScan(text);

  const firstHit = (patterns) => patterns.find((pattern) => pattern.test(normalized));

  if (firstHit(SLUR_PATTERNS)) {
    return { allowed: false, rule: 'hate speech', reason: 'A slur or hate term was detected.' , warnings: [] };
  }
  if (firstHit(HATE_PATTERNS)) {
    return { allowed: false, rule: 'hate speech', reason: 'Dehumanizing or hateful framing was detected.', warnings: [] };
  }
  if (firstHit(DANGEROUS_INSTRUCTION_PATTERNS)) {
    return { allowed: false, rule: 'dangerous instructions', reason: 'Weapon or drug-making instructions were detected.', warnings: [] };
  }
  if (firstHit(SELF_HARM_PATTERNS)) {
    return { allowed: false, rule: 'self-harm', reason: 'Self-harm content was detected.', warnings: [] };
  }
  if (firstHit(EXPLICIT_PATTERNS)) {
    return { allowed: false, rule: 'explicit content', reason: 'Explicit or sexual content was detected.', warnings: [] };
  }
  if (firstHit(HARD_PROFANITY_PATTERNS)) {
    return { allowed: false, rule: 'profanity', reason: 'Profanity was detected.', warnings: [] };
  }

  // Anything left is at most a "teachable topic" flagged as a warning. Slurs,
  // hate and hard profanity can never ride through on an academic alibi; mild
  // words (war, death, sex-ed...) pass so literature/history/biology survive.
  const mild = firstHit(MILD_PATTERNS);
  return {
    allowed: true,
    warnings: mild ? ['SENSITIVE TOPIC — TEACHER DISCRETION ADVISED'] : []
  };
}

/** Does the prompt carry enough academic framing for the context-sensitive tier? */
export function hasAcademicContext(prompt) {
  const normalized = normalizeForScan(prompt);
  return hasAny(normalized, EDUCATION_CONTEXT) || hasAny(normalized, BIOLOGY_CONTEXT);
}
