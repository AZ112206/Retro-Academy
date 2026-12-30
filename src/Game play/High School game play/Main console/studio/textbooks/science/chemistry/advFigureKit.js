// advFigureKit.js — shared CRT SVG helpers for Advanced Chemistry figures.

export const CRT = {
  green: '#39ff14',
  greenDim: '#1f6f1f',
  cyan: '#00ffff',
  amber: '#f6d365',
  red: '#ff5a5a',
  bg: '#050b05',
  panel: '#0a140a',
  muted: '#7f9f7f'
};

const FONT = 'Courier New, Courier, monospace';

export const esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export const label = (x, y, text, {
  fill = CRT.green,
  size = 9,
  anchor = 'start',
  weight = 'bold',
  opacity = 1
} = {}) => `<text x="${x}" y="${y}" fill="${fill}" fill-opacity="${opacity}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(text)}</text>`;

export function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 8;
  const half = 3.5;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const pts = [
    `${x2.toFixed(1)},${y2.toFixed(1)}`,
    `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
    `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
  ].join(' ');
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${pts}" fill="${color}"/>`;
}

export function frame(title, body, viewBox = '0 0 360 200') {
  const [, , w, h] = viewBox.split(' ').map(Number);
  const grid = [];
  for (let x = 20; x < w; x += 20) grid.push(`<line x1="${x}" y1="6" x2="${x}" y2="${h - 6}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  for (let y = 20; y < h; y += 20) grid.push(`<line x1="6" y1="${y}" x2="${w - 6}" y2="${y}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  const scan = [];
  for (let y = 3; y < h; y += 4) scan.push(`<line x1="2" y1="${y}" x2="${w - 2}" y2="${y}" stroke="#000" stroke-opacity="0.12" stroke-width="1"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(title)}" style="width:100%;height:auto;display:block;background:${CRT.bg};border-radius:6px"><title>${esc(title)}</title><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="7" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>${grid.join('')}${body}${scan.join('')}</svg>`;
}

export function axes(x0, y0, x1, y1, xLabel, yLabel) {
  let yTop = y1;
  if (Math.abs(y1 - y0) < 5) yTop = y0 - 90;
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${yTop}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 2, (yTop - 10 < 8 ? 8 : yTop - 10), yLabel, { size: 8.2 }),
    label(x1, y0 + 14, xLabel, { size: 8.2, anchor: 'end' })
  ].join('');
}

export const advBox = (x, y, w, h, color = CRT.green, op = 0.07) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${color}" fill-opacity="${op}" stroke="${color}" stroke-width="1.3"/>`;

export const advCard = (x, y, w, h, title, lines, color = CRT.green) => [
  advBox(x, y, w, h, color, 0.06),
  label(x + 6, y + 14, title, { fill: color, size: 7.8 }),
  ...lines.map((t, i) => label(x + 6, y + 27 + i * 11, t, { fill: CRT.muted, size: 6.6, weight: 'normal' }))
].join('');

export const advDots = (n, x, y, cols, dx, dy, r, color, op = 0.8) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % cols) * dx}" cy="${y + Math.floor(i / cols) * dy}" r="${r}" fill="${color}" fill-opacity="${op}"/>`).join('');

export const advLine = (x1, y1, x2, y2, color = CRT.green, w = 1.8, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const advPath = (d, color = CRT.green, w = 2.2, dash = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
