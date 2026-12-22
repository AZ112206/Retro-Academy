// richBoard.js — the docs-style Interactive Whiteboard's storage layer.
// The teacher writes formatted HTML (bold/italic/underline, lists, headings,
// alignment, dry-erase marker colors); we store it SANITIZED and derive the
// plain text the perception AI reads (a blank plain text = BLANK board).
// Dependency-free: the sanitizer is allowlist/regex based so tests run in node.

export const BOARD_COLORS = [
  { id: 'ink', label: 'INK', color: '#f5f1dd' },
  { id: 'blue', label: 'BLUE', color: '#56B4E9' },
  { id: 'green', label: 'GREEN', color: '#39FF14' },
  { id: 'red', label: 'RED', color: '#FF6F5E' },
  { id: 'amber', label: 'AMBER', color: '#F0E442' }
];

// Only these tags may exist on the board.
const ALLOWED_TAGS = new Set([
  'b', 'strong', 'i', 'em', 'u', 'ul', 'ol', 'li', 'h1', 'h2', 'h3', 'br', 'p', 'div', 'span'
]);

/**
 * Sanitize teacher-entered rich text: drop script/style/iframe content, strip
 * every non-allowlisted tag (and ALL attributes), then keep only a filtered
 * inline style (color / text-align) on the survivors. Event handlers die with
 * the attributes; javascript: URLs die with href/src.
 */
export function sanitizeBoardHtml(html) {
  let text = String(html || '');
  // dangerous containers go entirely, contents included
  text = text.replace(/<\s*(script|style|iframe|object|embed|svg|link|meta)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  // stray standalone voids/comments
  text = text.replace(/<\s*\/?\s*(script|style|iframe)[^>]*>/gi, '');
  text = text.replace(/<!--[\s\S]*?-->/g, '');
  // keep only allowlisted tags; strip attributes down to a filtered style
  text = text.replace(/<\s*(\/?)\s*([a-z0-9]+)([^>]*)>/gi, (match, slash, tag, attrs) => {
    const lower = String(tag).toLowerCase();
    if (!ALLOWED_TAGS.has(lower)) return '';
    if (slash) return `</${lower}>`;
    if (lower === 'br') return '<br>';
    const styleMatch = attrs.match(/style\s*=\s*("([^"]*)"|'([^']*)')/i);
    const rawStyle = styleMatch ? (styleMatch[2] || styleMatch[3]) : '';
    const safe = (rawStyle.match(/(color\s*:[^;"']+|text-align\s*:[^;"']+)/gi) || [])
      .map((rule) => rule.replace(/[^a-z0-9:#%(),.\s-]/gi, '').trim())
      .filter(Boolean)
      .join('; ');
    return safe ? `<${lower} style="${safe}">` : `<${lower}>`;
  });
  // escape stray angle brackets the tokenizer couldn't pair with a tag
  text = text.replace(/<(?![a-zA-Z/])/g, '&lt;');
  return text;
}

/** The plain text the perception AI reads (tags off, entities resolved). */
export function plainTextFromHtml(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Is the board visually blank (no plain text, however fancy the markup)? */
export function isBoardHtmlBlank(html) {
  return !plainTextFromHtml(html);
}
