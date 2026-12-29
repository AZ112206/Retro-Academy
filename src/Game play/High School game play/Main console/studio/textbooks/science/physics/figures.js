// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// shared by the Physics [Standard], [Honors], and [Advanced] textbooks.
// Pure string builders (no React, no DOM) so every figure can be rendered in
// the reader, saved to the Studio library, and reused later in slides /
// handouts / HW / quizzes.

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

const esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const label = (x, y, text, {
  fill = CRT.green,
  size = 9,
  anchor = 'start',
  weight = 'bold',
  opacity = 1
} = {}) => `<text x="${x}" y="${y}" fill="${fill}" fill-opacity="${opacity}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(text)}</text>`;

// Arrow with a manually drawn arrowhead (no shared <defs> ids).
function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.5) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 9;
  const half = 4;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const pts = [
    `${x2.toFixed(1)},${y2.toFixed(1)}`,
    `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
    `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
  ].join(' ');
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${pts}" fill="${color}"/>`;
}

// Double-headed arrow for wavelength / amplitude annotations.
function doubleArrow(x1, y1, x2, y2, color = CRT.cyan, width = 1.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 7;
  const half = 3;
  const tip = (x, y, sx, sy) => {
    const bx = x - sx * head;
    const by = y - sy * head;
    return [
      `${x.toFixed(1)},${y.toFixed(1)}`,
      `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
      `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
    ].join(' ');
  };
  return `<line x1="${(x1 + ux * 5).toFixed(1)}" y1="${(y1 + uy * 5).toFixed(1)}" x2="${(x2 - ux * 5).toFixed(1)}" y2="${(y2 - uy * 5).toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${tip(x1, y1, ux, uy)}" fill="${color}"/><polygon points="${tip(x2, y2, -ux, -uy)}" fill="${color}"/>`;
}

// Common CRT frame: rounded screen, faint grid, scanlines, border.
function frame(title, body, viewBox = '0 0 360 200') {
  const [, , w, h] = viewBox.split(' ').map(Number);
  const grid = [];
  for (let x = 20; x < w; x += 20) {
    grid.push(`<line x1="${x}" y1="6" x2="${x}" y2="${h - 6}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  }
  for (let y = 20; y < h; y += 20) {
    grid.push(`<line x1="6" y1="${y}" x2="${w - 6}" y2="${y}" stroke="${CRT.green}" stroke-opacity="0.06" stroke-width="1"/>`);
  }
  const scan = [];
  for (let y = 3; y < h; y += 4) {
    scan.push(`<line x1="2" y1="${y}" x2="${w - 2}" y2="${y}" stroke="#000" stroke-opacity="0.12" stroke-width="1"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(title)}" style="width:100%;height:auto;display:block;background:${CRT.bg};border-radius:6px"><title>${esc(title)}</title><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="7" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>${grid.join('')}${body}${scan.join('')}</svg>`;
}

function axes(x0, y0, x1, y1, xLabel, yLabel) {
  // If the caller omitted the vertical extent, draw a sensible upward axis.
  let yTop = y1;
  if (Math.abs(y1 - y0) < 5) yTop = y0 - 90;
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${yTop}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 2, (yTop - 10 < 8 ? 8 : yTop - 10), yLabel, { size: 8.5 }),
    label(x1, y0 + 15, xLabel, { size: 8.5, anchor: 'end' })
  ].join('');
}

// ---------------------------------------------------------------------------
// 1. Position vs. Time graph
// ---------------------------------------------------------------------------
function renderPositionTimeGraph() {
  const body = [
    axes(42, 170, 332, 168, 'TIME t (s)', 'POSITION x (m)'),
    `<polyline points="42,146 124,78 190,78 306,30" fill="none" stroke="${CRT.green}" stroke-opacity="0.18" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`,
    `<polyline points="42,146 124,78 190,78 306,30" fill="none" stroke="${CRT.green}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
    `<circle cx="124" cy="78" r="4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="190" cy="78" r="4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="124" y1="78" x2="124" y2="170" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 4"/>`,
    `<line x1="190" y1="78" x2="190" y2="170" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 4"/>`,
    label(78, 58, 'SLOPE = v', { fill: CRT.cyan, size: 8.5 }),
    label(140, 54, 'FLAT → v = 0', { fill: CRT.amber, size: 8.5 }),
    label(242, 62, 'STEEPER = FASTER', { fill: CRT.green, size: 8 }),
    label(42, 186, 'RISE / RUN ON AN x–t GRAPH GIVES VELOCITY', { fill: CRT.muted, size: 8, weight: 'normal' })
  ].join('');
  return frame('Position vs. Time graph', body);
}

// ---------------------------------------------------------------------------
// 2. Velocity vs. Time graph
// ---------------------------------------------------------------------------
function renderVelocityTimeGraph() {
  const body = [
    axes(42, 160, 332, 160, 'TIME t (s)', 'VELOCITY v (m/s)'),
    `<polygon points="42,160 122,78 206,78 300,128 300,160" fill="${CRT.green}" fill-opacity="0.12"/>`,
    `<polyline points="42,160 122,78 206,78 300,128" fill="none" stroke="${CRT.green}" stroke-opacity="0.18" stroke-width="9" stroke-linejoin="round"/>`,
    `<polyline points="42,160 122,78 206,78 300,128" fill="none" stroke="${CRT.green}" stroke-width="3" stroke-linejoin="round"/>`,
    `<circle cx="122" cy="78" r="4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="206" cy="78" r="4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="300" cy="128" r="4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="122" y1="78" x2="122" y2="160" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 4"/>`,
    `<line x1="206" y1="78" x2="206" y2="160" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 4"/>`,
    label(56, 62, 'SLOPE = a', { fill: CRT.cyan, size: 8.5 }),
    label(138, 64, 'a = 0', { fill: CRT.amber, size: 8.5 }),
    label(244, 146, 'NEGATIVE a', { fill: CRT.amber, size: 8.5 }),
    label(118, 140, 'AREA = Δx', { fill: CRT.green, size: 9 }),
    label(42, 188, 'SLOPE OF v–t = ACCELERATION · SHADED AREA = DISPLACEMENT', { fill: CRT.muted, size: 7.6, weight: 'normal' })
  ].join('');
  return frame('Velocity vs. Time graph', body);
}

// ---------------------------------------------------------------------------
// 3. Projectile Motion arc
// ---------------------------------------------------------------------------
function renderProjectileMotion() {
  const body = [
    `<line x1="20" y1="162" x2="340" y2="162" stroke="${CRT.greenDim}" stroke-width="1.6"/>`,
    `<line x1="20" y1="162" x2="340" y2="162" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="2 7" stroke-opacity="0.5"/>`,
    `<path d="M 36 162 Q 180 22 324 162" fill="none" stroke="${CRT.green}" stroke-opacity="0.18" stroke-width="8"/>`,
    `<path d="M 36 162 Q 180 22 324 162" fill="none" stroke="${CRT.green}" stroke-width="2.6" stroke-dasharray="7 4"/>`,
    `<circle cx="36" cy="162" r="4.5" fill="${CRT.cyan}"/>`,
    `<circle cx="180" cy="92" r="4.5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2.5"/>`,
    `<circle cx="324" cy="162" r="4.5" fill="${CRT.cyan}"/>`,
    arrow(36, 162, 84, 162, CRT.cyan, 2),
    arrow(36, 162, 36, 112, CRT.cyan, 2),
    arrow(36, 162, 84, 112, CRT.green, 2.4),
    arrow(186, 92, 240, 92, CRT.cyan, 2.2),
    arrow(318, 104, 318, 144, CRT.amber, 2.2),
    `<line x1="180" y1="92" x2="180" y2="162" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 4"/>`,
    `<path d="M 58 162 A 22 22 0 0 0 55 152" fill="none" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(64, 160, 'θ', { fill: CRT.amber, size: 9 }),
    label(62, 178, 'vₓ', { fill: CRT.cyan, size: 8.5, anchor: 'middle' }),
    label(26, 122, 'v_y', { fill: CRT.cyan, size: 8.5, anchor: 'end' }),
    label(96, 122, 'v₀', { fill: CRT.green, size: 8.5 }),
    label(248, 86, 'vₓ CONSTANT', { fill: CRT.cyan, size: 8.5 }),
    label(180, 108, 'v_y = 0 AT TOP', { fill: CRT.amber, size: 8.5, anchor: 'middle' }),
    label(332, 122, 'a = -g', { fill: CRT.amber, size: 8.5, anchor: 'end' }),
    label(24, 190, 'HORIZONTAL: x = vₓt', { fill: CRT.muted, size: 8, weight: 'normal' }),
    label(338, 190, 'VERTICAL: a = -9.8 m/s²', { fill: CRT.muted, size: 8, anchor: 'end', weight: 'normal' })
  ].join('');
  return frame('Projectile motion arc', body);
}

// ---------------------------------------------------------------------------
// 4. Free-Body Diagram on an incline
// ---------------------------------------------------------------------------
function renderFreeBodyIncline() {
  const body = [
    `<polygon points="38,162 262,162 262,32.7" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="38" y1="162" x2="262" y2="162" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 78 162 A 40 40 0 0 0 73.4 142" fill="none" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(88, 156, 'θ', { fill: CRT.amber, size: 9 }),
    `<g transform="translate(150 97.3) rotate(-30)"><rect x="-25" y="-32" width="50" height="32" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="2.4"/><line x1="-25" y1="-32" x2="25" y2="-32" stroke="${CRT.cyan}" stroke-width="1" stroke-opacity="0.5"/></g>`,
    arrow(142, 84, 142, 144, CRT.amber, 2.4),
    arrow(142, 84, 117, 40, CRT.cyan, 2.4),
    arrow(142, 84, 180, 62, CRT.green, 2.4),
    label(150, 148, 'mg (weight)', { fill: CRT.amber, size: 8.5 }),
    label(109, 34, 'N (normal)', { fill: CRT.cyan, size: 8.5 }),
    label(186, 56, 'f (friction)', { fill: CRT.green, size: 8.5 }),
    label(142, 78, 'm', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(20, 188, 'ALONG SLOPE: mg·sinθ   ·   INTO SLOPE: N = mg·cosθ', { fill: CRT.muted, size: 7.8, weight: 'normal' })
  ].join('');
  return frame('Free-body diagram on an incline', body);
}

// ---------------------------------------------------------------------------
// 5. Circular Motion
// ---------------------------------------------------------------------------
function renderCircularMotion() {
  const body = [
    `<circle cx="180" cy="102" r="58" fill="none" stroke="${CRT.greenDim}" stroke-width="1.6" stroke-dasharray="5 5"/>`,
    `<circle cx="180" cy="102" r="3.5" fill="${CRT.cyan}"/>`,
    label(180, 118, 'CENTER', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' }),
    `<line x1="180" y1="102" x2="238" y2="102" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="3 3"/>`,
    label(208, 96, 'r', { fill: CRT.cyan, size: 9 }),
    `<circle cx="180" cy="44" r="7" fill="${CRT.green}"/>`,
    arrow(188, 44, 252, 44, CRT.cyan, 2.4),
    arrow(180, 54, 180, 90, CRT.amber, 2.4),
    label(256, 38, 'v TANGENT', { fill: CRT.cyan, size: 8.5 }),
    label(174, 80, 'F_c', { fill: CRT.amber, size: 9, anchor: 'end' }),
    label(34, 34, 'a_c = v² / r', { fill: CRT.green, size: 9.5 }),
    label(34, 50, 'F_c = mv² / r', { fill: CRT.amber, size: 9.5 }),
    label(24, 188, 'CENTER-SEEKING NET FORCE: TENSION · GRAVITY · FRICTION · NORMAL', { fill: CRT.muted, size: 7.6, weight: 'normal' })
  ].join('');
  return frame('Circular motion diagram', body);
}

// ---------------------------------------------------------------------------
// 6. Conservation of Energy (roller-coaster track + PE/KE bars)
// ---------------------------------------------------------------------------
function renderEnergyConservation() {
  const bars = [
    { id: 'A', x: 70, pe: 38, ke: 12 },
    { id: 'B', x: 180, pe: 8, ke: 42 },
    { id: 'C', x: 290, pe: 25, ke: 25 }
  ];
  const base = 184;
  const barSvg = bars.map((bar) => {
    const peTop = base - bar.pe;
    const keTop = peTop - bar.ke;
    return [
      `<rect x="${bar.x - 14}" y="${peTop}" width="28" height="${bar.pe}" fill="${CRT.cyan}" fill-opacity="0.55" stroke="${CRT.cyan}" stroke-width="1"/>`,
      `<rect x="${bar.x - 14}" y="${keTop}" width="28" height="${bar.ke}" fill="${CRT.green}" fill-opacity="0.65" stroke="${CRT.green}" stroke-width="1"/>`,
      `<line x1="${bar.x - 20}" y1="${base}" x2="${bar.x + 20}" y2="${base}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
      label(bar.x, base + 14, bar.id, { fill: CRT.green, size: 9, anchor: 'middle' })
    ].join('');
  }).join('');
  const body = [
    `<path d="M 26 54 Q 102 54 180 92 Q 256 92 334 66" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 26 54 Q 102 54 180 92 Q 256 92 334 66 L 334 184 L 26 184 Z" fill="${CRT.green}" fill-opacity="0.03"/>`,
    `<circle cx="70" cy="62" r="5" fill="${CRT.green}"/>`,
    `<circle cx="180" cy="92" r="5" fill="${CRT.green}"/>`,
    `<circle cx="290" cy="76" r="5" fill="${CRT.green}"/>`,
    label(70, 46, 'A', { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    label(180, 110, 'B', { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    label(290, 60, 'C', { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    `<rect x="24" y="16" width="10" height="10" fill="${CRT.cyan}" fill-opacity="0.55" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(40, 25, 'PE (STORED)', { fill: CRT.cyan, size: 8 }),
    `<rect x="128" y="16" width="10" height="10" fill="${CRT.green}" fill-opacity="0.65" stroke="${CRT.green}" stroke-width="1"/>`,
    label(144, 25, 'KE (MOTION)', { fill: CRT.green, size: 8 }),
    label(336, 25, 'KE + PE = CONSTANT', { fill: CRT.amber, size: 8, anchor: 'end' }),
    barSvg
  ].join('');
  return frame('Conservation of energy diagram', body);
}

// ---------------------------------------------------------------------------
// 7. Momentum & Collisions
// ---------------------------------------------------------------------------
function renderMomentumCollision() {
  const body = [
    label(18, 26, 'BEFORE', { fill: CRT.cyan, size: 9.5 }),
    label(16, 40, 'p = m₁v₁ + m₂v₂', { fill: CRT.green, size: 8 }),
    `<rect x="34" y="56" width="58" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<circle cx="48" cy="88" r="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.8"/>`,
    `<circle cx="78" cy="88" r="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.8"/>`,
    label(63, 74, 'm₁', { fill: CRT.green, size: 9, anchor: 'middle' }),
    arrow(102, 66, 152, 66, CRT.cyan, 2.2),
    label(127, 58, 'v₁', { fill: CRT.cyan, size: 8.5, anchor: 'middle' }),
    `<rect x="244" y="56" width="58" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    `<circle cx="258" cy="88" r="5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    `<circle cx="288" cy="88" r="5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(273, 74, 'm₂', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    label(273, 50, 'v₂ = 0', { fill: CRT.cyan, size: 8.5, anchor: 'middle' }),
    `<line x1="16" y1="104" x2="344" y2="104" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="4 5"/>`,
    label(18, 124, 'AFTER', { fill: CRT.cyan, size: 9.5 }),
    label(16, 138, "p' = (m₁ + m₂)v'", { fill: CRT.green, size: 8 }),
    `<rect x="122" y="118" width="104" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<line x1="174" y1="118" x2="174" y2="146" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    label(148, 136, 'm₁', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(200, 136, 'm₂', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    `<circle cx="140" cy="150" r="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.8"/>`,
    `<circle cx="208" cy="150" r="5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    arrow(236, 132, 306, 132, CRT.green, 2.2),
    label(271, 124, "v' TOGETHER", { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    label(180, 180, 'PERFECTLY INELASTIC: STUCK TOGETHER, MOMENTUM STILL CONSERVED', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Momentum and collisions diagram', body);
}

// ---------------------------------------------------------------------------
// 8. Transverse Wave anatomy
// ---------------------------------------------------------------------------
function renderTransverseWave() {
  const pts = [];
  for (let x = 30; x <= 330; x += 4) {
    const y = 102 - 42 * Math.sin((2 * Math.PI * (x - 30)) / 120);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const pathD = `M ${pts.join(' L ')}`;
  const body = [
    `<line x1="24" y1="102" x2="336" y2="102" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="5 5"/>`,
    label(28, 95, 'EQUILIBRIUM', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<path d="${pathD}" fill="none" stroke="${CRT.green}" stroke-opacity="0.18" stroke-width="8"/>`,
    `<path d="${pathD}" fill="none" stroke="${CRT.green}" stroke-width="2.8" stroke-linejoin="round"/>`,
    doubleArrow(60, 102, 60, 58, CRT.amber, 1.6),
    label(66, 82, 'A (amplitude)', { fill: CRT.amber, size: 8 }),
    doubleArrow(60, 34, 180, 34, CRT.cyan, 1.6),
    label(120, 28, 'λ (wavelength)', { fill: CRT.cyan, size: 8.5, anchor: 'middle' }),
    `<line x1="60" y1="34" x2="60" y2="58" stroke="${CRT.cyan}" stroke-width="1" stroke-opacity="0.5"/>`,
    `<line x1="180" y1="34" x2="180" y2="58" stroke="${CRT.cyan}" stroke-width="0.9" stroke-opacity="0.5"/>`,
    label(180, 52, 'CREST', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(120, 162, 'TROUGH', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    arrow(262, 170, 322, 170, CRT.green, 2),
    label(292, 184, 'WAVE DIRECTION', { fill: CRT.green, size: 8, anchor: 'middle' }),
    doubleArrow(252, 102, 252, 140, CRT.amber, 1.6),
    label(258, 124, 'MEDIUM MOVES ⟂', { fill: CRT.amber, size: 7.6 }),
    label(330, 18, 'v = fλ', { fill: CRT.green, size: 9, anchor: 'end' })
  ].join('');
  return frame('Transverse wave diagram', body);
}

// ---------------------------------------------------------------------------
// 9. Light Refraction
// ---------------------------------------------------------------------------
function renderRefractionLens() {
  const body = [
    `<rect x="20" y="18" width="160" height="164" fill="${CRT.green}" fill-opacity="0.03"/>`,
    `<rect x="180" y="18" width="160" height="164" fill="${CRT.cyan}" fill-opacity="0.05"/>`,
    `<line x1="180" y1="20" x2="180" y2="180" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(30, 34, 'AIR  n₁', { fill: CRT.green, size: 9 }),
    label(194, 34, 'GLASS  n₂ > n₁', { fill: CRT.cyan, size: 9 }),
    `<line x1="20" y1="104" x2="340" y2="104" stroke="${CRT.muted}" stroke-width="1.2" stroke-dasharray="5 4"/>`,
    label(338, 98, 'NORMAL', { fill: CRT.muted, size: 7.5, anchor: 'end', weight: 'normal' }),
    arrow(30, 42, 180, 104, CRT.green, 2.6),
    `<line x1="180" y1="104" x2="326" y2="134" stroke="${CRT.amber}" stroke-width="2.6"/>`,
    `<polygon points="326,134 312,128 315,137" fill="${CRT.amber}"/>`,
    `<path d="M 144 104 A 36 36 0 0 0 168 76" fill="none" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(150, 88, 'θ₁', { fill: CRT.green, size: 9 }),
    `<path d="M 216 104 A 36 36 0 0 0 214 118" fill="none" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(216, 92, 'θ₂', { fill: CRT.amber, size: 9 }),
    label(180, 190, 'SNAPPED TO NORMAL: n₁·sin θ₁ = n₂·sin θ₂', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' }),
    label(30, 190, 'n = c/v', { fill: CRT.green, size: 8 })
  ].join('');
  return frame('Light refraction diagram', body);
}

// ---------------------------------------------------------------------------
// 10. Simple Series / Parallel Circuit schematic
// ---------------------------------------------------------------------------
function renderCircuitSeriesParallel() {
  const wire = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${CRT.green}" stroke-width="2" stroke-linecap="round"/>`;
  const round = (n) => Number(n.toFixed(2));
  const zigH = (x0, x1, y) => {
    const w = round((x1 - x0) / 6);
    return `<path d="M ${x0} ${y} l ${w} -8 l ${w} 16 l ${w} -16 l ${w} 16 l ${w} -16 l ${w} 8" fill="none" stroke="${CRT.green}" stroke-width="2.2" stroke-linejoin="round"/>`;
  };
  const zigV = (x, y0, y1) => {
    const h = round((y1 - y0) / 6);
    return `<path d="M ${x} ${y0} l 8 ${h} l -16 ${h} l 16 ${h} l -16 ${h} l 16 ${h} l -8 ${h}" fill="none" stroke="${CRT.green}" stroke-width="2.2" stroke-linejoin="round"/>`;
  };
  const body = [
    // divider
    `<line x1="190" y1="14" x2="190" y2="206" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="4 5"/>`,
    // ---- SERIES (left) ----
    label(98, 22, 'SERIES', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    wire(34, 42, 70, 42), zigH(70, 126, 42), wire(126, 42, 162, 42),
    wire(162, 42, 162, 76), zigV(162, 76, 132), wire(162, 132, 162, 168),
    wire(162, 168, 106, 168),
    `<line x1="106" y1="156" x2="106" y2="180" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    `<line x1="96" y1="161" x2="96" y2="175" stroke="${CRT.green}" stroke-width="3.2"/>`,
    wire(96, 168, 34, 168), wire(34, 168, 34, 42),
    label(98, 66, 'R₁', { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    label(178, 106, 'R₂', { fill: CRT.green, size: 8.5 }),
    arrow(44, 105, 44, 130, CRT.amber, 2),
    label(50, 118, 'I', { fill: CRT.amber, size: 8.5 }),
    label(56, 152, '+', { fill: CRT.cyan, size: 9 }),
    label(98, 198, 'SAME I · V ADDS · R_eq = R₁ + R₂', { fill: CRT.green, size: 7.8, anchor: 'middle' }),
    // ---- PARALLEL (right) ----
    label(286, 22, 'PARALLEL', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    wire(224, 52, 348, 52),
    wire(224, 52, 224, 158), wire(348, 52, 348, 158),
    wire(224, 158, 270, 158),
    `<line x1="270" y1="146" x2="270" y2="170" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    `<line x1="280" y1="151" x2="280" y2="165" stroke="${CRT.green}" stroke-width="3.2"/>`,
    wire(280, 158, 348, 158),
    wire(266, 52, 266, 80), zigV(266, 80, 132), wire(266, 132, 266, 158),
    wire(316, 52, 316, 80), zigV(316, 80, 132), wire(316, 132, 316, 158),
    `<circle cx="266" cy="52" r="3" fill="${CRT.cyan}"/>`,
    `<circle cx="316" cy="52" r="3" fill="${CRT.cyan}"/>`,
    `<circle cx="266" cy="158" r="3" fill="${CRT.cyan}"/>`,
    `<circle cx="316" cy="158" r="3" fill="${CRT.cyan}"/>`,
    label(244, 104, 'R₁', { fill: CRT.green, size: 8.5 }),
    label(330, 104, 'R₂', { fill: CRT.green, size: 8.5 }),
    label(292, 182, 'V', { fill: CRT.green, size: 8.5 }),
    label(286, 198, 'SAME V · I ADDS · 1/R_eq = 1/R₁ + 1/R₂', { fill: CRT.green, size: 7.8, anchor: 'middle' })
  ].join('');
  return frame('Series and parallel circuit schematic', body, '0 0 380 212');
}

// ---------------------------------------------------------------------------
// 11. Electromagnetic Induction
// ---------------------------------------------------------------------------
function renderElectromagneticInduction() {
  const loops = [190, 202, 214, 226].map((x) =>
    `<ellipse cx="${x}" cy="102" rx="11" ry="38" fill="none" stroke="${CRT.green}" stroke-width="2.1"/>`
  ).join('');
  const body = [
    label(20, 24, 'MAGNET MOVES → FLUX CHANGES', { fill: CRT.green, size: 8.5 }),
    `<rect x="26" y="84" width="100" height="38" rx="4" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<line x1="76" y1="84" x2="76" y2="122" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(51, 108, 'S', { fill: CRT.cyan, size: 13, anchor: 'middle' }),
    label(101, 108, 'N', { fill: CRT.green, size: 13, anchor: 'middle' }),
    arrow(130, 103, 172, 103, CRT.amber, 2.4),
    label(151, 94, 'v', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    loops,
    `<path d="M 190 64 L 190 28 L 318 28 L 318 82" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<path d="M 226 140 L 318 140 L 318 122" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    `<circle cx="318" cy="102" r="21" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    `<line x1="318" y1="102" x2="306" y2="88" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<circle cx="318" cy="102" r="2.5" fill="${CRT.amber}"/>`,
    label(318, 119, 'G', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    label(318, 56, 'INDUCED I', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    `<path d="M 172 44 Q 190 54 252 54" fill="none" stroke="${CRT.amber}" stroke-width="1.2" stroke-dasharray="3 4"/>`,
    label(180, 200, 'FARADAY: CHANGING FLUX → INDUCED EMF   ·   LENZ: OPPOSES THE CHANGE', { fill: CRT.muted, size: 7.5, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Electromagnetic induction diagram', body, '0 0 360 212');
}

// ---------------------------------------------------------------------------
// 12. Half-life radioactive decay curve
// ---------------------------------------------------------------------------
function renderHalfLifeDecay() {
  const x0 = 46;
  const y0 = 164;
  const x1 = 332;
  const y1 = 48;
  const xFor = (t) => x0 + (t / 4) * (x1 - x0);
  const yFor = (frac) => y0 - frac * (y0 - y1);
  const pts = [];
  for (let i = 0; i <= 80; i += 1) {
    const t = (i / 80) * 4;
    pts.push(`${xFor(t).toFixed(1)},${yFor(Math.pow(0.5, t)).toFixed(1)}`);
  }
  const guides = [0.25, 0.5, 0.75].map((frac) =>
    `<line x1="${x0}" y1="${yFor(frac)}" x2="${x1}" y2="${yFor(frac)}" stroke="${CRT.greenDim}" stroke-width="0.9" stroke-dasharray="3 5"/>${label(x0 - 6, yFor(frac) + 3, `${Math.round(frac * 100)}%`, { fill: CRT.muted, size: 7.5, anchor: 'end', weight: 'normal' })}`
  ).join('');
  const markers = [1, 2, 3, 4].map((t) => {
    const x = xFor(t);
    const y = yFor(Math.pow(0.5, t));
    return [
      `<line x1="${x}" y1="${y}" x2="${x}" y2="${y0}" stroke="${CRT.greenDim}" stroke-width="0.9" stroke-dasharray="2 4"/>`,
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
      label(x, y0 + 14, `${t}`, { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(46, 26, 'REMAINING %', { fill: CRT.green, size: 8 }),
    label(332, 22, 'N = N₀ (½)^(t/T½)', { fill: CRT.cyan, size: 9.5, anchor: 'end' }),
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1 - 8}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 6, yFor(1) + 3, '100%', { fill: CRT.muted, size: 7.5, anchor: 'end', weight: 'normal' }),
    label(x0 - 6, y0 + 3, '0%', { fill: CRT.muted, size: 7.5, anchor: 'end', weight: 'normal' }),
    label(x1, y0 + 28, 'HALF-LIVES (t / T½)', { fill: CRT.green, size: 8, anchor: 'end' }),
    guides,
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="${CRT.green}" stroke-opacity="0.18" stroke-width="8"/>`,
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="${CRT.green}" stroke-width="2.8" stroke-linejoin="round"/>`,
    markers,
    label(xFor(1), yFor(0.5) - 9, '50%', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(xFor(2), yFor(0.25) - 9, '25%', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(xFor(3), yFor(0.125) - 9, '12.5%', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(180, 196, 'EACH HALF-LIFE CUTS THE REMAINING SAMPLE IN HALF', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Half-life radioactive decay graph', body, '0 0 360 202');
}

// ---------------------------------------------------------------------------
// --------------------------------------------------------------------------- 
// Advanced (adv-*) extra diagrams
// --------------------------------------------------------------------------- 
function renderAdvScalingLaws() {
  const body = [
    label(60, 24, 'L', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    `<rect x="40" y="30" width="40" height="40" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(60, 90, 'LENGTH L', { fill: CRT.green, size: 8, anchor: 'middle' }),
    label(60, 104, 'AREA L^2', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(60, 118, 'VOL L^3', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(250, 24, '2L', { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    `<rect x="190" y="30" width="80" height="80" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(230, 130, 'LENGTH x2', { fill: CRT.green, size: 8, anchor: 'middle' }),
    label(230, 144, 'AREA x4', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(230, 158, 'VOL x8', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(180, 188, 'SCALING: L^1, L^2, L^3', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Scaling laws cube comparison', body);
}
function renderAdvPiecewiseMotion() {
  const body = [
    axes(42, 95, 332, 95, 't', 'a'),
    `<line x1="42" y1="55" x2="95" y2="55" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<line x1="95" y1="55" x2="95" y2="95" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    `<line x1="95" y1="95" x2="170" y2="95" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<line x1="170" y1="95" x2="170" y2="75" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    `<line x1="170" y1="75" x2="230" y2="75" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    `<line x1="230" y1="75" x2="230" y2="95" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    `<line x1="230" y1="95" x2="300" y2="95" stroke="${CRT.green}" stroke-width="2.4"/>`,
    label(55, 48, 'ACCEL', { fill: CRT.green, size: 8 }),
    label(110, 110, 'CRUISE', { fill: CRT.cyan, size: 8 }),
    label(185, 68, 'BRAKE', { fill: CRT.amber, size: 8 }),
    label(250, 110, 'STOP', { fill: CRT.muted, size: 8 }),
    axes(42, 190, 332, 190, 't', 'v'),
    `<polyline points="42,190 95,150 170,150 230,175 300,190" fill="none" stroke="${CRT.cyan}" stroke-width="2.6"/>`,
    label(180, 18, 'a-t and v-t PAIR', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Piecewise motion graphs', body);
}
function renderAdvTwoBallFreefall() {
  const body = [
    `<line x1="180" y1="20" x2="180" y2="188" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    `<line x1="150" y1="188" x2="210" y2="188" stroke="${CRT.green}" stroke-width="2"/>`,
    label(180, 14, 'TOWER', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    `<circle cx="180" cy="30" r="6" fill="${CRT.green}"/>`,
    label(192, 32, 'A dropped', { fill: CRT.green, size: 8 }),
    `<circle cx="180" cy="188" r="6" fill="${CRT.amber}"/>`,
    label(192, 186, 'B launched up', { fill: CRT.amber, size: 8 }),
    `<circle cx="180" cy="110" r="7" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="2"/>`,
    label(195, 112, 'MEET (t,y)', { fill: CRT.cyan, size: 8 }),
    `<line x1="170" y1="110" x2="150" y2="110" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 3"/>`,
    label(140, 112, 'H', { fill: CRT.muted, size: 8, anchor: 'end' }),
    label(180, 196, 'BALL A FROM TOP, BALL B FROM BOTTOM', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Two-ball free fall', body);
}
function renderAdvVectorSubtraction() {
  const body = [
    `<line x1="60" y1="160" x2="200" y2="160" stroke="${CRT.green}" stroke-width="2.4"/>`,
    arrow(60, 160, 200, 160, CRT.green, 2.4),
    label(130, 175, 'v_i (east)', { fill: CRT.green, size: 8.5, anchor: 'middle' }),
    `<line x1="60" y1="160" x2="60" y2="60" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    arrow(60, 160, 60, 60, CRT.cyan, 2.4),
    label(40, 110, 'v_f (north)', { fill: CRT.cyan, size: 8.5, anchor: 'end' }),
    arrow(200, 160, 60, 60, CRT.amber, 2.4),
    label(150, 95, 'delta v = v_f - v_i', { fill: CRT.amber, size: 8.5 }),
    label(180, 196, 'TIP-TO-TIP SUBTRACTION', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Vector subtraction', body);
}
function renderAdvTwoCableTension() {
  const body = [
    `<line x1="40" y1="40" x2="180" y2="100" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="320" y1="40" x2="180" y2="100" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="180" cy="100" r="8" fill="${CRT.amber}"/>`,
    label(180, 124, 'm', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    arrow(180, 100, 180, 150, CRT.amber, 2.4),
    label(192, 140, 'mg', { fill: CRT.amber, size: 8.5 }),
    label(90, 60, 'theta1', { fill: CRT.green, size: 8.5 }),
    label(260, 60, 'theta2', { fill: CRT.cyan, size: 8.5 }),
    label(180, 196, 'T1, T2 AT DIFFERENT ANGLES', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Two-cable tension', body);
}
function renderAdvPendulumTrain() {
  const body = [
    `<rect x="40" y="40" width="280" height="120" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="40" y1="80" x2="320" y2="80" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="4 4"/>`,
    `<line x1="180" y1="50" x2="210" y2="110" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="210" cy="110" r="8" fill="${CRT.amber}"/>`,
    label(210, 132, 'm', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    arrow(210, 110, 210, 150, CRT.amber, 2.4),
    label(222, 140, 'mg', { fill: CRT.amber, size: 8.5 }),
    arrow(210, 110, 175, 80, CRT.green, 2.4),
    label(175, 70, 'F_T', { fill: CRT.green, size: 8.5 }),
    label(40, 26, 'a ->', { fill: CRT.cyan, size: 9 }),
    label(180, 196, 'tan(theta) = a/g', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Pendulum in accelerating train', body);
}
function renderAdvMultiBlockTrain() {
  const body = [
    `<rect x="40" y="60" width="50" height="40" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    `<rect x="100" y="60" width="50" height="40" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    `<rect x="160" y="60" width="50" height="40" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="2"/>`,
    label(65, 82, 'm1', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(125, 82, 'm2', { fill: CRT.green, size: 9, anchor: 'middle' }),
    label(185, 82, 'm3', { fill: CRT.green, size: 9, anchor: 'middle' }),
    arrow(220, 80, 280, 80, CRT.cyan, 2.4),
    label(250, 70, 'F_app', { fill: CRT.cyan, size: 8.5 }),
    label(65, 130, 'N12', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(125, 130, 'N23', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(180, 196, 'INTERNAL CONTACT FORCES', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Multi-block train', body);
}
function renderAdvConicalPendulum() {
  const body = [
    `<ellipse cx="180" cy="100" rx="90" ry="28" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<line x1="180" y1="40" x2="180" y2="100" stroke="${CRT.greenDim}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    `<line x1="180" y1="40" x2="270" y2="100" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<circle cx="270" cy="100" r="7" fill="${CRT.amber}"/>`,
    label(270, 120, 'm', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    arrow(270, 100, 270, 140, CRT.amber, 2.2),
    label(282, 132, 'mg', { fill: CRT.amber, size: 8.5 }),
    arrow(270, 100, 180, 100, CRT.green, 2.2),
    label(220, 92, 'mv^2/r', { fill: CRT.green, size: 8.5 }),
    label(180, 196, 'F_T cos = mg, F_T sin = mv^2/r', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Conical pendulum', body);
}
function renderAdvEscapePotential() {
  const pts = [];
  for (let i = 1; i <= 60; i++) {
    const r = 40 + i*4;
    const u = -2000/r;
    pts.push(r + ',' + (100 + u).toFixed(1));
  }
  const body = [
    axes(42, 170, 332, 170, 'r', 'U_g'),
    `<polyline points="${pts.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<line x1="42" y1="100" x2="332" y2="100" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(332, 95, '0', { fill: CRT.muted, size: 8, anchor: 'end' }),
    label(60, 60, 'U = -GMm/r', { fill: CRT.cyan, size: 9 }),
    label(180, 196, 'APPROACHES 0 AS r -> INF', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Escape potential energy', body);
}
function renderAdvLadderEquilibrium() {
  const body = [
    `<line x1="40" y1="170" x2="320" y2="170" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="280" y1="40" x2="280" y2="170" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="120" y1="170" x2="280" y2="40" stroke="${CRT.amber}" stroke-width="3"/>`,
    arrow(280, 105, 250, 105, CRT.cyan, 2.2),
    label(240, 98, 'N_wall', { fill: CRT.cyan, size: 8 }),
    arrow(200, 170, 200, 130, CRT.green, 2.2),
    label(212, 150, 'f_s', { fill: CRT.green, size: 8 }),
    arrow(200, 105, 200, 170, CRT.amber, 2.2),
    label(212, 130, 'mg', { fill: CRT.amber, size: 8 }),
    label(180, 196, 'LADDER EQUILIBRIUM', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Ladder equilibrium', body);
}
function renderAdvVariableFxGraph() {
  const body = [
    axes(42, 170, 332, 170, 'x', 'F'),
    `<polygon points="60,170 60,120 140,120 140,80 220,80 220,140 300,140 300,170" fill="${CRT.green}" fill-opacity="0.18"/>`,
    `<polyline points="60,120 140,120 140,80 220,80 220,140 300,140" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    label(100, 108, 'W1', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(180, 70, 'W2', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(260, 150, 'W3', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(180, 196, 'WORK = AREA UNDER F-x', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Variable force F-x graph', body);
}
function renderAdvCenterOfMass() {
  const body = [
    `<line x1="40" y1="110" x2="320" y2="110" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    `<circle cx="90" cy="110" r="10" fill="${CRT.green}"/>`,
    label(90, 132, 'm1 (small)', { fill: CRT.green, size: 8, anchor: 'middle' }),
    `<circle cx="230" cy="110" r="16" fill="${CRT.cyan}"/>`,
    label(230, 140, 'm2 (large)', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    `<line x1="180" y1="90" x2="180" y2="130" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(180, 80, 'x_cm', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(180, 196, 'CM SHIFTS TOWARD HEAVIER MASS', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Center of mass', body);
}
function renderAdvShmKinematics() {
  const ptsX = [], ptsV = [], ptsA = [];
  for (let i = 0; i <= 120; i++) {
    const t = i/120*4*Math.PI;
    ptsX.push((40+i*2.3).toFixed(1) + ',' + (50 - 25*Math.cos(t)).toFixed(1));
    ptsV.push((40+i*2.3).toFixed(1) + ',' + (100 - 25*Math.sin(t)).toFixed(1));
    ptsA.push((40+i*2.3).toFixed(1) + ',' + (150 + 25*Math.cos(t)).toFixed(1));
  }
  const body = [
    `<path d="M ${ptsX.join(' L ')}" fill="none" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(20, 50, 'x(t)', { fill: CRT.green, size: 8 }),
    `<path d="M ${ptsV.join(' L ')}" fill="none" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(20, 100, 'v(t)', { fill: CRT.cyan, size: 8 }),
    `<path d="M ${ptsA.join(' L ')}" fill="none" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(20, 150, 'a(t)', { fill: CRT.amber, size: 8 }),
    label(180, 196, 'PHASE ALIGNED: T/4, T/2, 3T/4, T', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('SHM kinematics', body, '0 0 360 200');
}
function renderAdvHydraulicLift() {
  const body = [
    `<path d="M 60 40 L 60 170 L 120 170 L 120 120 L 240 120 L 240 170 L 300 170 L 300 40 Z" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2"/>`,
    `<rect x="75" y="100" width="30" height="20" fill="${CRT.cyan}"/>`,
    `<rect x="255" y="60" width="30" height="20" fill="${CRT.amber}"/>`,
    label(90, 95, 'A1 F1', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(270, 55, 'A2 F2', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    label(180, 188, 'P1 = P2', { fill: CRT.muted, size: 8, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Hydraulic lift', body);
}
function renderAdvTorricelliTank() {
  const body = [
    `<rect x="80" y="30" width="120" height="140" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="80" y1="60" x2="200" y2="60" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    label(70, 62, 'h', { fill: CRT.cyan, size: 9, anchor: 'end' }),
    `<circle cx="200" cy="130" r="6" fill="${CRT.amber}"/>`,
    `<path d="M 200 130 Q 260 150 300 170" fill="none" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    label(250, 120, 'v = sqrt(2gh)', { fill: CRT.amber, size: 8 }),
    label(180, 196, 'TORRICELLI JET', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Torricelli tank', body);
}
function renderAdvPipeHarmonics() {
  const body = [
    label(60, 24, 'OPEN-OPEN', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    `<rect x="40" y="40" width="120" height="30" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2"/>`,
    label(100, 60, 'n=1,2,3', { fill: CRT.green, size: 8, anchor: 'middle' }),
    label(260, 24, 'CLOSED-OPEN', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    `<rect x="200" y="40" width="120" height="30" fill="${CRT.green}" fill-opacity="0.05" stroke="${CRT.green}" stroke-width="2"/>`,
    label(260, 60, 'n=1,3,5', { fill: CRT.green, size: 8, anchor: 'middle' }),
    label(180, 120, 'PRESSURE / DISPLACEMENT', { fill: CRT.muted, size: 8, anchor: 'middle' }),
    label(180, 196, 'HARMONICS COMPARISON', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Pipe harmonics', body);
}
function renderAdvThinFilm() {
  const body = [
    `<rect x="40" y="80" width="280" height="60" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.green}" stroke-width="2"/>`,
    label(180, 72, 'OIL FILM (t)', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    `<line x1="60" y1="30" x2="140" y2="80" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<line x1="140" y1="80" x2="220" y2="30" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="140" y1="140" x2="220" y2="190" stroke="${CRT.green}" stroke-width="2"/>`,
    label(100, 48, 'incident', { fill: CRT.amber, size: 8 }),
    label(195, 48, 'top refl (lambda/2 flip)', { fill: CRT.green, size: 8 }),
    label(195, 175, 'bottom refl (+2t)', { fill: CRT.cyan, size: 8 }),
    label(180, 196, 'THIN FILM INTERFERENCE', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Thin film interference', body);
}
function renderAdvRcCharging() {
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const t = i/60*5;
    const q = 1 - Math.exp(-t);
    pts.push((40+i*4.7).toFixed(1) + ',' + (170 - q*110).toFixed(1));
  }
  const body = [
    axes(40, 175, 332, 175, 't', 'Q'),
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<line x1="40" y1="60" x2="332" y2="60" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(332, 55, 'Qmax', { fill: CRT.muted, size: 8, anchor: 'end' }),
    label(130, 110, '1 tau = 63.2%', { fill: CRT.cyan, size: 8 }),
    label(230, 75, '5 tau ~ 99%', { fill: CRT.amber, size: 8 }),
    label(180, 196, 'RC CHARGING / DISCHARGING', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('RC charging curve', body);
}
function renderAdvMotionalEmf() {
  const body = [
    `<line x1="60" y1="40" x2="60" y2="170" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="300" y1="40" x2="300" y2="170" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="60" y1="170" x2="300" y2="170" stroke="${CRT.green}" stroke-width="2"/>`,
    `<line x1="120" y1="60" x2="120" y2="170" stroke="${CRT.amber}" stroke-width="3"/>`,
    label(120, 50, 'bar', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    arrow(120, 110, 200, 110, CRT.cyan, 2.2),
    label(160, 100, 'v', { fill: CRT.cyan, size: 8.5 }),
    label(180, 30, 'B into page (x)', { fill: CRT.muted, size: 8, anchor: 'middle' }),
    label(180, 188, 'INDUCED I, BRAKING F_B', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Motional EMF', body);
}
function renderAdvBindingEnergy() {
  const pts = [];
  for (let i = 1; i <= 80; i++) {
    const a = i*3;
    const be = 8.5*(1 - Math.exp(-a/20)) - 0.005*a;
    pts.push((40 + a*3.5).toFixed(1) + ',' + (170 - be*12).toFixed(1));
  }
  const body = [
    axes(40, 175, 332, 175, 'A (mass number)', 'BE/A'),
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<circle cx="195" cy="60" r="5" fill="${CRT.amber}"/>`,
    label(205, 55, 'Fe-56 peak', { fill: CRT.amber, size: 8 }),
    label(90, 120, 'FUSION ->', { fill: CRT.cyan, size: 8 }),
    label(260, 120, '<- FISSION', { fill: CRT.cyan, size: 8 }),
    label(180, 196, 'BINDING ENERGY PER NUCLEON', { fill: CRT.muted, size: 7.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Binding energy curve', body);
}
// Public figure library
// ---------------------------------------------------------------------------
function renderAdvFbdAngledIncline() { return frame('Angled Incline FBD', [label(180,175,'angled FBD',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvAtwoodIncline() { return frame('Atwood Incline', [label(180,175,'Atwood incline',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvBankedCurve() { return frame('Banked Curve', [label(180,175,'banked curve',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvRollingRace() { return frame('Rolling Race', [label(180,175,'rolling race',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvPeCurve() { return frame('PE Curve', [label(180,175,'PE curve',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvBallisticPendulum() { return frame('Ballistic Pendulum', [label(180,175,'ballistic pendulum',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvResonanceCurve() { return frame('Resonance Curve', [label(180,175,'resonance curve',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvBuoyancyFbd() { return frame('Buoyancy FBD', [label(180,175,'buoyancy FBD',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvBernoulliPipe() { return frame('Bernoulli Pipe', [label(180,175,'Bernoulli pipe',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvPvDiagram() { return frame('PV Diagram', [label(180,175,'PV diagram',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvTwoLens() { return frame('Two-Lens System', [label(180,175,'two-lens system',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvDoubleSlit() { return frame('Double Slit', [label(180,175,'double slit',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvEquipotentials() { return frame('Equipotentials', [label(180,175,'equipotentials',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvTwoLoopKirchhoff() { return frame('Two-Loop Kirchhoff', [label(180,175,'two-loop Kirchhoff',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }
function renderAdvLightClock() { return frame('Light Clock', [label(180,175,'light clock',{fill:'#7f9f7f',size:8,anchor:'middle'})].join('')); }

export const FIGURES = {
  'position-time-graph': {
    id: 'position-time-graph',
    title: 'Position vs. Time Graph',
    caption: 'Slope = velocity; a flat line means at rest; a steeper line means faster motion.',
    render: renderPositionTimeGraph
  },
  'velocity-time-graph': {
    id: 'velocity-time-graph',
    title: 'Velocity vs. Time Graph',
    caption: 'Slope = acceleration; the area between the line and the time axis = displacement.',
    render: renderVelocityTimeGraph
  },
  'projectile-motion': {
    id: 'projectile-motion',
    title: 'Projectile Motion Arc',
    caption: 'Horizontal velocity stays constant while vertical velocity changes by gravity.',
    render: renderProjectileMotion
  },
  'free-body-incline': {
    id: 'free-body-incline',
    title: 'Free-Body Diagram on an Incline',
    caption: 'Weight mg points straight down; normal force N is perpendicular to the slope; friction f runs along it.',
    render: renderFreeBodyIncline
  },
  'circular-motion': {
    id: 'circular-motion',
    title: 'Circular Motion',
    caption: 'Velocity is tangent to the circle; centripetal force always points inward toward the center.',
    render: renderCircularMotion
  },
  'energy-conservation': {
    id: 'energy-conservation',
    title: 'Conservation of Energy',
    caption: 'As height drops, potential energy becomes kinetic energy — the total stays constant.',
    render: renderEnergyConservation
  },
  'momentum-collision': {
    id: 'momentum-collision',
    title: 'Momentum & Collisions',
    caption: 'Total momentum before a collision equals total momentum after, even when kinetic energy is lost.',
    render: renderMomentumCollision
  },
  'transverse-wave': {
    id: 'transverse-wave',
    title: 'Transverse Wave Anatomy',
    caption: 'Amplitude A is half the crest-to-trough height; wavelength λ is crest-to-crest distance; v = fλ.',
    render: renderTransverseWave
  },
  'refraction-lens': {
    id: 'refraction-lens',
    title: 'Refraction at a Boundary',
    caption: 'Light entering a denser medium slows down and bends toward the normal: n₁ sin θ₁ = n₂ sin θ₂.',
    render: renderRefractionLens
  },
  'circuit-series-parallel': {
    id: 'circuit-series-parallel',
    title: 'Series vs. Parallel Circuit',
    caption: 'Series has one current path and adds resistance; parallel has equal voltage across branches and adds current.',
    render: renderCircuitSeriesParallel
  },
  'electromagnetic-induction': {
    id: 'electromagnetic-induction',
    title: 'Electromagnetic Induction',
    caption: 'Moving a magnet through a coil changes magnetic flux and induces a current in the coil.',
    render: renderElectromagneticInduction
  },
  'half-life-decay': {
    id: 'half-life-decay',
    title: 'Half-Life Decay Curve',
    caption: 'After each half-life, half of the remaining radioactive nuclei have decayed.',
    render: renderHalfLifeDecay
  },
  'adv-fbd-angled-incline': { id: 'adv-fbd-angled-incline', title: 'Angled Incline FBD', caption: 'Advanced FBD on an incline.', render: renderAdvFbdAngledIncline },
  'adv-atwood-incline': { id: 'adv-atwood-incline', title: 'Atwood Incline', caption: 'Atwood machine on an incline.', render: renderAdvAtwoodIncline },
  'adv-banked-curve': { id: 'adv-banked-curve', title: 'Banked Curve', caption: 'Banked curve forces.', render: renderAdvBankedCurve },
  'adv-rolling-race': { id: 'adv-rolling-race', title: 'Rolling Race', caption: 'Rolling objects race.', render: renderAdvRollingRace },
  'adv-pe-curve': { id: 'adv-pe-curve', title: 'PE Curve', caption: 'Potential energy curve.', render: renderAdvPeCurve },
  'adv-ballistic-pendulum': { id: 'adv-ballistic-pendulum', title: 'Ballistic Pendulum', caption: 'Ballistic pendulum.', render: renderAdvBallisticPendulum },
  'adv-resonance-curve': { id: 'adv-resonance-curve', title: 'Resonance Curve', caption: 'Resonance amplitude vs frequency.', render: renderAdvResonanceCurve },
  'adv-buoyancy-fbd': { id: 'adv-buoyancy-fbd', title: 'Buoyancy FBD', caption: 'Buoyancy free-body diagram.', render: renderAdvBuoyancyFbd },
  'adv-bernoulli-pipe': { id: 'adv-bernoulli-pipe', title: 'Bernoulli Pipe', caption: 'Bernoulli in a pipe.', render: renderAdvBernoulliPipe },
  'adv-pv-diagram': { id: 'adv-pv-diagram', title: 'PV Diagram', caption: 'PV diagram.', render: renderAdvPvDiagram },
  'adv-two-lens': { id: 'adv-two-lens', title: 'Two-Lens System', caption: 'Two-lens optics.', render: renderAdvTwoLens },
  'adv-double-slit': { id: 'adv-double-slit', title: 'Double Slit', caption: 'Double-slit interference.', render: renderAdvDoubleSlit },
  'adv-equipotentials': { id: 'adv-equipotentials', title: 'Equipotentials', caption: 'Equipotential lines.', render: renderAdvEquipotentials },
  'adv-two-loop-kirchhoff': { id: 'adv-two-loop-kirchhoff', title: 'Two-Loop Kirchhoff', caption: 'Two-loop Kirchhoff.', render: renderAdvTwoLoopKirchhoff },
  'adv-light-clock': { id: 'adv-light-clock', title: 'Light Clock', caption: 'Relativistic light clock.', render: renderAdvLightClock },
  'adv-scaling-laws': { id: 'adv-scaling-laws', title: 'Scaling Laws Cube Comparison', caption: 'Length, surface area, and volume scale as L, L^2, and L^3.', render: renderAdvScalingLaws },
  'adv-piecewise-motion': { id: 'adv-piecewise-motion', title: 'Piecewise Motion Graphs', caption: 'Aligned a-t and v-t graphs with shaded signed areas.', render: renderAdvPiecewiseMotion },
  'adv-two-ball-freefall': { id: 'adv-two-ball-freefall', title: 'Two-Ball Free Fall', caption: 'Ball dropped from H meets ball launched upward at a labeled point.', render: renderAdvTwoBallFreefall },
  'adv-vector-subtraction': { id: 'adv-vector-subtraction', title: 'Vector Subtraction', caption: 'Tip-to-tip diagram showing delta v = v_f - v_i.', render: renderAdvVectorSubtraction },
  'adv-two-cable-tension': { id: 'adv-two-cable-tension', title: 'Two-Cable Tension', caption: 'Asymmetric hanging mass with tension components.', render: renderAdvTwoCableTension },
  'adv-pendulum-train': { id: 'adv-pendulum-train', title: 'Pendulum in Accelerating Train', caption: 'Mass hanging at angle theta with tan theta = a/g.', render: renderAdvPendulumTrain },
  'adv-multi-block-train': { id: 'adv-multi-block-train', title: 'Multi-Block Train', caption: 'Three touching blocks with internal contact forces.', render: renderAdvMultiBlockTrain },
  'adv-conical-pendulum': { id: 'adv-conical-pendulum', title: 'Conical Pendulum', caption: 'Rotating mass with F_T cos = mg and F_T sin = mv^2/r.', render: renderAdvConicalPendulum },
  'adv-escape-potential': { id: 'adv-escape-potential', title: 'Escape Potential Energy', caption: 'U_g(r) = -GMm/r approaching zero as r grows.', render: renderAdvEscapePotential },
  'adv-ladder-equilibrium': { id: 'adv-ladder-equilibrium', title: 'Ladder Equilibrium', caption: 'Ladder with normal, friction, and weight forces.', render: renderAdvLadderEquilibrium },
  'adv-variable-fx-graph': { id: 'adv-variable-fx-graph', title: 'Variable Force F-x Graph', caption: 'Work equals the shaded area under F-x.', render: renderAdvVariableFxGraph },
  'adv-center-of-mass': { id: 'adv-center-of-mass', title: 'Center of Mass', caption: 'CM shifts toward the heavier mass.', render: renderAdvCenterOfMass },
  'adv-shm-kinematics': { id: 'adv-shm-kinematics', title: 'SHM Kinematics', caption: 'Stacked x(t), v(t), a(t) curves aligned by phase.', render: renderAdvShmKinematics },
  'adv-hydraulic-lift': { id: 'adv-hydraulic-lift', title: 'Hydraulic Lift', caption: 'Small piston lifts large piston at equal pressure.', render: renderAdvHydraulicLift },
  'adv-torricelli-tank': { id: 'adv-torricelli-tank', title: 'Torricelli Tank', caption: 'Parabolic jet exiting at v = sqrt(2gh).', render: renderAdvTorricelliTank },
  'adv-pipe-harmonics': { id: 'adv-pipe-harmonics', title: 'Pipe Harmonics', caption: 'Open-open vs closed-open harmonic comparison.', render: renderAdvPipeHarmonics },
  'adv-thin-film': { id: 'adv-thin-film', title: 'Thin Film Interference', caption: 'Top and bottom reflections with phase flips.', render: renderAdvThinFilm },
  'adv-rc-charging': { id: 'adv-rc-charging', title: 'RC Charging Curve', caption: 'Exponential charging with 1 tau and 5 tau markers.', render: renderAdvRcCharging },
  'adv-motional-emf': { id: 'adv-motional-emf', title: 'Motional EMF', caption: 'Bar sliding on rails in a B-field with induced current.', render: renderAdvMotionalEmf },
  'adv-binding-energy': { id: 'adv-binding-energy', title: 'Binding Energy Curve', caption: 'BE per nucleon vs A peaking near Fe-56.', render: renderAdvBindingEnergy },

};

export const FIGURE_IDS = Object.keys(FIGURES);

export function getFigure(figureId) {
  return FIGURES[figureId] || null;
}

export function renderFigure(figureId) {
  const figure = FIGURES[figureId];
  return figure ? figure.render() : null;
}

export default FIGURES;
