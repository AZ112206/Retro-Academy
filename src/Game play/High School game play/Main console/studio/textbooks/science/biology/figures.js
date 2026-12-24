// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// shared by the Biology [Standard], [Honors], and [Advanced] textbooks.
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
  return [
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(x0 - 2, y1 - 10, yLabel, { size: 8.5 }),
    label(x1, y0 + 15, xLabel, { size: 8.5, anchor: 'end' })
  ].join('');
}

function organelle(x, y, r, color = CRT.green, labelText = '') {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${CRT.bg}" stroke="${color}" stroke-width="1.8"/>${labelText ? label(x, y + 3, labelText, { fill: color, size: 7.5, anchor: 'middle' }) : ''}`;
}

// ---------------------------------------------------------------------------
// 1. Plant cell vs. Animal cell
// ---------------------------------------------------------------------------
function renderPlantVsAnimalCell() {
  const body = [
    // Plant cell (left)
    label(18, 20, 'PLANT CELL', { fill: CRT.cyan, size: 10 }),
    `<rect x="22" y="32" width="146" height="128" rx="10" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.green}" stroke-width="2.6"/>`,
    `<rect x="30" y="40" width="130" height="112" rx="8" fill="none" stroke="${CRT.greenDim}" stroke-width="1.4" stroke-dasharray="4 4"/>`,
    `<rect x="44" y="78" width="44" height="58" rx="8" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(66, 111, 'VACUOLE', { fill: CRT.cyan, size: 7.5, anchor: 'middle' }),
    organelle(122, 72, 15, CRT.amber, 'N'),
    organelle(96, 52, 9, CRT.green, 'Chl'),
    organelle(134, 116, 9, CRT.green, 'Chl'),
    organelle(112, 132, 8, CRT.red, 'M'),
    organelle(52, 56, 8, CRT.red, 'M'),
    label(24, 180, 'WALL + CHLOROPLASTS + LARGE VACUOLE', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    // Animal cell (right)
    label(204, 20, 'ANIMAL CELL', { fill: CRT.amber, size: 10 }),
    `<rect x="202" y="34" width="140" height="122" rx="34" fill="${CRT.amber}" fill-opacity="0.04" stroke="${CRT.amber}" stroke-width="2.4"/>`,
    organelle(266, 86, 18, CRT.amber, 'N'),
    organelle(232, 60, 9, CRT.red, 'M'),
    organelle(304, 112, 9, CRT.red, 'M'),
    organelle(240, 124, 7, CRT.green, ' Ly'),
    organelle(300, 62, 7, CRT.cyan, 'C'),
    `<path d="M 276 132 L 290 132 M 283 125 L 283 139" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(204, 180, 'MEMBRANE ONLY · SMALL VACUOLE · CENTRIOLES', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(180, 196, 'N = NUCLEUS · M = MITOCHONDRION · Chl = CHLOROPLAST', { fill: CRT.muted, size: 7.2, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Plant cell vs. animal cell', body, '0 0 360 204');
}

// ---------------------------------------------------------------------------
// 2. Cell membrane phospholipid bilayer
// ---------------------------------------------------------------------------
function renderCellMembraneBilayer() {
  const heads = [];
  const tails = [];
  for (let i = 0; i < 13; i += 1) {
    const x = 28 + i * 23;
    heads.push(`<circle cx="${x}" cy="66" r="6.5" fill="${CRT.green}" fill-opacity="0.75" stroke="${CRT.green}" stroke-width="1.4"/>`);
    tails.push(`<line x1="${x - 3}" y1="73" x2="${x - 3}" y2="96" stroke="${CRT.greenDim}" stroke-width="2"/><line x1="${x + 3}" y1="73" x2="${x + 3}" y2="96" stroke="${CRT.greenDim}" stroke-width="2"/>`);
    heads.push(`<circle cx="${x}" cy="130" r="6.5" fill="${CRT.cyan}" fill-opacity="0.65" stroke="${CRT.cyan}" stroke-width="1.4"/>`);
    tails.push(`<line x1="${x - 3}" y1="123" x2="${x - 3}" y2="100" stroke="${CRT.greenDim}" stroke-width="2"/><line x1="${x + 3}" y1="123" x2="${x + 3}" y2="100" stroke="${CRT.greenDim}" stroke-width="2"/>`);
  }
  // Protein channel on the right, with a transport arrow through it.
  const protein = [
    `<rect x="258" y="48" width="24" height="100" rx="8" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    `<rect x="298" y="48" width="24" height="100" rx="8" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(290, 182, 'TRANSPORT PROTEIN', { fill: CRT.amber, size: 7.6, anchor: 'middle' })
  ].join('');
  const body = [
    label(180, 20, 'PHOSPHOLIPID BILAYER', { fill: CRT.green, size: 10, anchor: 'middle' }),
    label(18, 48, 'OUTSIDE', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    label(18, 156, 'INSIDE', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    ...heads,
    ...tails,
    protein,
    arrow(270, 150, 270, 54, CRT.cyan, 2.6),
    label(180, 112, 'HYDROPHOBIC TAILS INSIDE', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' }),
    label(230, 58, 'HEAD', { fill: CRT.green, size: 7.6 }),
    label(180, 198, 'HYDROPHILIC HEADS FACE WATER · TAILS FACE INWARD · ARROW = TRANSPORT', { fill: CRT.muted, size: 7.1, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Cell membrane phospholipid bilayer', body, '0 0 360 206');
}

// ---------------------------------------------------------------------------
// 3. Mitosis stages (PMAT overview strip)
// ---------------------------------------------------------------------------
function renderMitosisStages() {
  const panel = (x, code, name, draw) => [
    `<rect x="${x}" y="36" width="78" height="112" rx="6" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    label(x + 39, 52, code, { fill: CRT.cyan, size: 10, anchor: 'middle' }),
    label(x + 39, 140, name, { fill: CRT.green, size: 7.8, anchor: 'middle' }),
    draw(x)
  ].join('');
  const xPositions = [14, 102, 190, 278];
  const body = [
    label(180, 22, 'MITOSIS: PMAT OVERVIEW', { fill: CRT.green, size: 10.5, anchor: 'middle' }),
    // Prophase: X-shaped chromosomes scattered inside one circle
    panel(xPositions[0], 'P', 'PROPHASE', (x) => {
      const cx = x + 39;
      const cy = 92;
      return [
        `<circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<path d="M ${cx - 16} ${cy - 8} L ${cx - 6} ${cy + 2} M ${cx - 18} ${cy - 2} L ${cx - 4} ${cy + 8}" stroke="${CRT.amber}" stroke-width="2.2"/>`,
        `<path d="M ${cx + 4} ${cy - 14} L ${cx + 14} ${cy - 4} M ${cx + 8} ${cy - 16} L ${cx + 12} ${cy - 2}" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
        `<path d="M ${cx - 2} ${cy + 10} L ${cx + 8} ${cy + 20} M ${cx - 8} ${cy + 14} L ${cx + 4} ${cy + 24}" stroke="${CRT.red}" stroke-width="2.2"/>`
      ].join('');
    }),
    // Metaphase: chromosomes aligned at plate
    panel(xPositions[1], 'M', 'METAPHASE', (x) => {
      const cx = x + 39;
      const cy = 92;
      return [
        `<circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<line x1="${cx}" y1="56" x2="${cx}" y2="128" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 3"/>`,
        `<line x1="${cx - 12}" y1="72" x2="${cx + 12}" y2="80" stroke="${CRT.amber}" stroke-width="2.4"/>`,
        `<line x1="${cx - 12}" y1="88" x2="${cx + 12}" y2="96" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
        `<line x1="${cx - 12}" y1="104" x2="${cx + 12}" y2="112" stroke="${CRT.red}" stroke-width="2.4"/>`
      ].join('');
    }),
    // Anaphase: chromatids separated toward poles
    panel(xPositions[2], 'A', 'ANAPHASE', (x) => {
      const cx = x + 39;
      return [
        `<ellipse cx="${cx}" cy="92" rx="36" ry="34" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<path d="M ${cx - 22} 76 L ${cx - 12} 84 M ${cx - 22} 94 L ${cx - 12} 102 M ${cx - 20} 112 L ${cx - 10} 116" stroke="${CRT.amber}" stroke-width="2.2"/>`,
        `<path d="M ${cx + 22} 76 L ${cx + 12} 84 M ${cx + 22} 94 L ${cx + 12} 102 M ${cx + 20} 112 L ${cx + 10} 116" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
        `<line x1="${cx}" y1="64" x2="${cx}" y2="120" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="2 3"/>`
      ].join('');
    }),
    // Telophase / cytokinesis: two nuclei pinching
    panel(xPositions[3], 'T', 'TELOPHASE', (x) => {
      const cx = x + 39;
      return [
        `<path d="M ${cx - 36} 92 Q ${cx - 36} 56 ${cx - 8} 56 Q ${cx} 70 ${cx + 8} 56 Q ${cx + 36} 56 ${cx + 36} 92 Q ${cx + 36} 128 ${cx + 8} 128 Q ${cx} 114 ${cx - 8} 128 Q ${cx - 36} 128 ${cx - 36} 92 Z" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
        `<circle cx="${cx - 18}" cy="88" r="11" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
        `<circle cx="${cx + 18}" cy="88" r="11" fill="none" stroke="${CRT.cyan}" stroke-width="1.6"/>`
      ].join('');
    }),
    arrow(90, 166, 100, 166, CRT.green, 1.8),
    arrow(178, 166, 188, 166, CRT.green, 1.8),
    arrow(266, 166, 276, 166, CRT.green, 1.8),
    label(180, 188, 'PROPHASE → METAPHASE → ANAPHASE → TELOPHASE + CYTOKINESIS', { fill: CRT.muted, size: 7.3, anchor: 'middle', weight: 'normal' }),
    label(180, 198, 'RESULT: TWO GENETICALLY IDENTICAL DIPLOID DAUGHTER CELLS', { fill: CRT.muted, size: 7.1, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Mitosis stages PMAT overview', body, '0 0 360 208');
}

// ---------------------------------------------------------------------------
// 4. DNA double helix with base pairs
// ---------------------------------------------------------------------------
function renderDnaDoubleHelix() {
  const top = [];
  const bottom = [];
  const rungs = [];
  const colors = { A: CRT.green, T: CRT.amber, G: CRT.cyan, C: CRT.red };
  const pairs = ['A', 'T', 'G', 'C', 'T', 'A'];
  for (let x = 26; x <= 254; x += 4) {
    const y1 = 78 + 26 * Math.sin((x - 26) / 34);
    const y2 = 78 - 26 * Math.sin((x - 26) / 34);
    top.push(`${x},${y1.toFixed(1)}`);
    bottom.push(`${x},${y2.toFixed(1)}`);
  }
  for (let i = 0; i < 10; i += 1) {
    const x = 38 + i * 22;
    const y1 = 78 + 26 * Math.sin((x - 26) / 34);
    const y2 = 78 - 26 * Math.sin((x - 26) / 34);
    rungs.push(`<line x1="${x}" y1="${y1.toFixed(1)}" x2="${x}" y2="${y2.toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="1.6"/>`);
  }
  const legend = [
    label(286, 44, 'BASE PAIRS', { fill: CRT.cyan, size: 9 }),
    label(286, 66, 'A = ADENINE', { fill: colors.A, size: 8 }),
    label(286, 82, 'T = THYMINE', { fill: colors.T, size: 8 }),
    label(286, 98, 'G = GUANINE', { fill: colors.G, size: 8 }),
    label(286, 114, 'C = CYTOSINE', { fill: colors.C, size: 8 }),
    label(286, 136, 'A–T  TWO H-BONDS', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(286, 148, 'G–C  THREE H-BONDS', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(286, 166, 'SUGAR–PHOSPHATE', { fill: CRT.green, size: 7.6 }),
    label(286, 178, 'BACKBONE ON OUTSIDE', { fill: CRT.green, size: 7.6 })
  ].join('');
  const body = [
    label(140, 20, 'DNA DOUBLE HELIX', { fill: CRT.green, size: 10.5, anchor: 'middle' }),
    `<polyline points="${top.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.8" stroke-linejoin="round"/>`,
    `<polyline points="${bottom.join(' ')}" fill="none" stroke="${CRT.cyan}" stroke-width="2.8" stroke-linejoin="round"/>`,
    ...rungs,
    ...pairs.map((base, i) => {
      const x = 45 + i * 34;
      const y = 78 + Math.sin((x - 26) / 34) * 26;
      const baseColor = i % 2 === 0 ? colors.A : colors.G;
      return label(x, y + 3, base, { fill: baseColor, size: 7.5, anchor: 'middle' });
    }),
    legend,
    label(140, 190, 'A PAIRS WITH T · G PAIRS WITH C · TWISTED LADDER SHAPE', { fill: CRT.muted, size: 7.2, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('DNA double helix with base pairs', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 5. Monohybrid Punnett square (Bb × Bb)
// ---------------------------------------------------------------------------
function renderPunnettSquareMonohybrid() {
  const gridX = 78;
  const gridY = 44;
  const cell = 58;
  const cells = [
    ['BB', 'Bb'],
    ['Bb', 'bb']
  ];
  const cellSvg = cells.map((row, r) => row.map((text, c) => {
    const x = gridX + c * cell;
    const y = gridY + r * cell;
    const fill = text === 'bb' ? CRT.red : text === 'BB' ? CRT.green : CRT.cyan;
    return [
      `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" fill-opacity="0.07" stroke="${CRT.green}" stroke-width="1.8"/>`,
      label(x + cell / 2, y + cell / 2 + 5, text, { fill, size: 18, anchor: 'middle' })
    ].join('');
  }).join('')).join('');
  const body = [
    label(180, 20, 'MONOHYBRID CROSS: Bb × Bb (B = dominant)', { fill: CRT.green, size: 10, anchor: 'middle' }),
    // Parent gametes
    label(gridX + cell / 2, gridY - 16, 'B', { fill: CRT.green, size: 13, anchor: 'middle' }),
    label(gridX + cell * 1.5, gridY - 16, 'b', { fill: CRT.cyan, size: 13, anchor: 'middle' }),
    label(gridX - 22, gridY + cell / 2 + 5, 'B', { fill: CRT.green, size: 13, anchor: 'middle' }),
    label(gridX - 22, gridY + cell * 1.5 + 5, 'b', { fill: CRT.cyan, size: 13, anchor: 'middle' }),
    `<rect x="${gridX}" y="${gridY}" width="${cell * 2}" height="${cell * 2}" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    cellSvg,
    label(222, 68, 'GENOTYPES', { fill: CRT.cyan, size: 9 }),
    label(222, 86, 'BB = 1/4 (25%)', { fill: CRT.green, size: 8 }),
    label(222, 102, 'Bb = 2/4 (50%)', { fill: CRT.cyan, size: 8 }),
    label(222, 118, 'bb = 1/4 (25%)', { fill: CRT.red, size: 8 }),
    label(222, 142, 'PHENOTYPES', { fill: CRT.amber, size: 9 }),
    label(222, 160, 'DOMINANT 3 : 1', { fill: CRT.amber, size: 8 }),
    label(222, 176, 'RECESSIVE 1', { fill: CRT.muted, size: 8 }),
    label(180, 192, 'GENOTYPE RATIO 1 : 2 : 1 · PHENOTYPE RATIO 3 : 1', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Monohybrid Punnett square', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 6. Energy pyramid (10% rule)
// ---------------------------------------------------------------------------
function renderEnergyPyramid() {
  const levels = [
    { label: 'PRODUCERS', pct: '100%', width: 210, color: CRT.green, y: 150 },
    { label: 'PRIMARY CONSUMERS', pct: '10%', width: 162, color: CRT.cyan, y: 116 },
    { label: 'SECONDARY CONSUMERS', pct: '1%', width: 114, color: CRT.amber, y: 82 },
    { label: 'TERTIARY CONSUMERS', pct: '0.1%', width: 68, color: CRT.red, y: 48 }
  ];
  const shapes = levels.map((level) => {
    const x = 180 - level.width / 2;
    return [
      `<rect x="${x}" y="${level.y}" width="${level.width}" height="28" rx="3" fill="${level.color}" fill-opacity="0.13" stroke="${level.color}" stroke-width="1.8"/>`,
      label(180, level.y + 18, `${level.label}  ${level.pct}`, { fill: level.color, size: 8.4, anchor: 'middle' })
    ].join('');
  }).join('');
  const body = [
    label(180, 20, 'ENERGY PYRAMID · ONLY ~10% MOVES UP A LEVEL', { fill: CRT.green, size: 9.5, anchor: 'middle' }),
    shapes,
    arrow(44, 152, 44, 54, CRT.amber, 2.2),
    label(32, 108, 'E', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 120, 'N', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 132, 'E', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 144, 'R', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 156, 'G', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(32, 168, 'Y', { fill: CRT.amber, size: 9, anchor: 'middle' }),
    label(330, 64, '90% LOST AS', { fill: CRT.muted, size: 7.8, anchor: 'end', weight: 'normal' }),
    label(330, 76, 'HEAT AT EACH STEP', { fill: CRT.muted, size: 7.8, anchor: 'end', weight: 'normal' }),
    label(180, 194, 'ENERGY PASSED TO NEXT LEVEL = CURRENT LEVEL × 0.10', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Energy pyramid and 10% rule', body, '0 0 360 204');
}

// ---------------------------------------------------------------------------
// 7. Enzyme activation energy curve
// ---------------------------------------------------------------------------
function renderEnzymeActivationEnergy() {
  const x0 = 48;
  const y0 = 160;
  const x1 = 332;
  const y1 = 34;
  const uncatalyzed = `M ${x0} ${y0 - 18} Q 150 ${y1} 190 ${y1 + 36} Q 236 ${y0 - 34} ${x1} ${y0 - 44}`;
  const catalyzed = `M ${x0} ${y0 - 18} Q 150 ${y0 - 44} 190 ${y0 - 58} Q 236 ${y0 - 54} ${x1} ${y0 - 44}`;
  const body = [
    label(48, 20, 'ENERGY PROFILE OF A REACTION', { fill: CRT.green, size: 10 }),
    axes(x0, y0, x1, y1, 'REACTION PROGRESS', 'FREE ENERGY'),
    `<line x1="${x0}" y1="${y0 - 18}" x2="${x1}" y2="${y0 - 18}" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(52, y0 - 25, 'REACTANTS', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<line x1="${x0}" y1="${y0 - 44}" x2="${x1}" y2="${y0 - 44}" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="4 4"/>`,
    label(276, y0 - 51, 'PRODUCTS', { fill: CRT.muted, size: 7.5, weight: 'normal' }),
    `<path d="${uncatalyzed}" fill="none" stroke="${CRT.amber}" stroke-width="2.8"/>`,
    `<path d="${catalyzed}" fill="none" stroke="${CRT.cyan}" stroke-width="2.8"/>`,
    doubleArrow(128, y0 - 18, 128, 42, CRT.amber, 1.5),
    label(134, 70, 'Ea WITHOUT ENZYME', { fill: CRT.amber, size: 7.8 }),
    doubleArrow(252, y0 - 18, 252, y0 - 50, CRT.cyan, 1.5),
    label(258, y0 - 34, 'Ea WITH ENZYME', { fill: CRT.cyan, size: 7.8 }),
    label(64, 42, '— WITHOUT CATALYST', { fill: CRT.amber, size: 7.8, weight: 'normal' }),
    label(64, 56, '— WITH ENZYME', { fill: CRT.cyan, size: 7.8, weight: 'normal' }),
    label(180, 190, 'ENZYME LOWERS ACTIVATION ENERGY — IT IS NOT CONSUMED', { fill: CRT.muted, size: 7.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Enzyme activation energy diagram', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// 8. Basic cladogram
// ---------------------------------------------------------------------------
function renderCladogramBasic() {
  const tips = [
    { name: 'FISH', y: 44, x: 302 },
    { name: 'AMPHIBIAN', y: 82, x: 302 },
    { name: 'REPTILE', y: 120, x: 302 },
    { name: 'MAMMAL', y: 158, x: 302 }
  ];
  const branches = [
    // root trunk up to first split
    `<path d="M 52 158 L 86 158 L 86 76" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    // fish branch
    `<path d="M 86 76 L 122 76 L 122 44 L 280 44" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    // tetrapod branch
    `<path d="M 86 76 L 150 76" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 150 76 L 150 82 L 280 82" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 150 82 L 184 82 L 184 120 L 280 120" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    `<path d="M 184 120 L 218 120 L 218 158 L 280 158" fill="none" stroke="${CRT.green}" stroke-width="2.4"/>`,
    ...tips.map((tip) => `<circle cx="${tip.x - 22}" cy="${tip.y}" r="4" fill="${CRT.cyan}"/>${label(tip.x, tip.y + 3, tip.name, { fill: CRT.cyan, size: 8.4 })}`)
  ].join('');
  const tick = (x, y, text) => [
    `<circle cx="${x}" cy="${y}" r="3.4" fill="${CRT.amber}"/>`,
    label(x, y - 8, text, { fill: CRT.amber, size: 7.4, anchor: 'middle' })
  ].join('');
  const body = [
    label(12, 20, 'CLADOGRAM: SHARED DERIVED TRAITS', { fill: CRT.green, size: 10 }),
    branches,
    tick(104, 76, 'JAWS'),
    tick(160, 82, 'LUNGS'),
    tick(198, 120, 'AMNIOTIC EGG'),
    tick(234, 158, 'MAMMARY GLANDS'),
    label(12, 174, 'TRAIT APPEARS ONCE → SHARED BY EVERY TIP ABOVE THAT BRANCH', { fill: CRT.muted, size: 7.2, weight: 'normal' }),
    label(12, 188, 'CLOSER BRANCH POINTS = MORE RECENT COMMON ANCESTOR', { fill: CRT.muted, size: 7.2, weight: 'normal' })
  ].join('');
  return frame('Basic cladogram with shared derived traits', body, '0 0 360 200');
}

// ---------------------------------------------------------------------------
// Public figure library
// ---------------------------------------------------------------------------
export const FIGURES = {
  'plant-vs-animal-cell': {
    id: 'plant-vs-animal-cell',
    title: 'Plant Cell vs. Animal Cell',
    caption: 'Plant cells have a cell wall, chloroplasts, and a large central vacuole; animal cells have only a membrane and small vacuoles.',
    render: renderPlantVsAnimalCell
  },
  'cell-membrane-bilayer': {
    id: 'cell-membrane-bilayer',
    title: 'Cell Membrane Phospholipid Bilayer',
    caption: 'Hydrophilic heads face the water inside and outside the cell while hydrophobic tails point inward; transport proteins move substances across.',
    render: renderCellMembraneBilayer
  },
  'mitosis-stages': {
    id: 'mitosis-stages',
    title: 'Mitosis Stages (PMAT)',
    caption: 'Prophase, metaphase, anaphase, and telophase divide one nucleus into two identical daughter cells.',
    render: renderMitosisStages
  },
  'dna-double-helix': {
    id: 'dna-double-helix',
    title: 'DNA Double Helix',
    caption: 'Two sugar-phosphate backbones twist around base pairs: adenine pairs with thymine and guanine pairs with cytosine.',
    render: renderDnaDoubleHelix
  },
  'punnett-square-monohybrid': {
    id: 'punnett-square-monohybrid',
    title: 'Monohybrid Punnett Square',
    caption: 'A Bb × Bb cross gives genotype ratio 1:2:1 (BB:Bb:bb) and phenotype ratio 3:1 dominant to recessive.',
    render: renderPunnettSquareMonohybrid
  },
  'energy-pyramid': {
    id: 'energy-pyramid',
    title: 'Energy Pyramid and 10% Rule',
    caption: 'Only about 10% of the energy at each trophic level passes to the next level; most is lost as heat.',
    render: renderEnergyPyramid
  },
  'enzyme-activation-energy': {
    id: 'enzyme-activation-energy',
    title: 'Enzyme Activation Energy',
    caption: 'An enzyme speeds a reaction by lowering the activation energy barrier without being used up.',
    render: renderEnzymeActivationEnergy
  },
  'cladogram-basic': {
    id: 'cladogram-basic',
    title: 'Basic Cladogram',
    caption: 'Each branch marks a shared derived trait inherited by every organism above it; closer branch points mean a more recent common ancestor.',
    render: renderCladogramBasic
  }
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
