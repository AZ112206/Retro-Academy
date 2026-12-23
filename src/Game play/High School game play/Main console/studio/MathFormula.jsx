// MathFormula.jsx — KaTeX-powered math rendering for textbook formulas and
// formula/reference boxes. MathText renders inline $...$ segments inside a
// normal text line so labels stay text while equations render as real math.

import katex from 'katex';

function renderLatex(latex, displayMode) {
  const source = String(latex ?? '').trim();
  if (!source) return '';
  try {
    return katex.renderToString(source, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false
    });
  } catch {
    return '';
  }
}

export default function MathFormula({ latex, displayMode = false, className, style }) {
  const html = renderLatex(latex, displayMode);
  if (!html) {
    return <span className={className} style={style}>{latex}</span>;
  }
  return (
    <span
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Render a text line that may contain inline $...$ math segments. */
export function MathText({ text, className, style }) {
  const parts = String(text ?? '').split(/(\$[^$]+\$)/g).filter(Boolean);
  return (
    <span className={className} style={style}>
      {parts.map((part, index) => {
        if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) {
          return (
            <MathFormula
              key={index}
              latex={part.slice(1, -1)}
              displayMode={false}
            />
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
