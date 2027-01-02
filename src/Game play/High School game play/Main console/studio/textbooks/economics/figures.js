// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// for Grade 12 Economics (Micro & Macro: Standard, Honors, Advanced).
// Pure string builders (no React, no DOM) matching the History/Civics figures modules.

export const CRT = {
  green: '#39ff14',
  greenDim: '#1f6f1f',
  cyan: '#00ffff',
  amber: '#f6d365',
  red: '#ff5a5a',
  text: '#d9ffd9',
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

function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.0, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 7;
  const half = 3.2;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const pts = [
    `${x2.toFixed(1)},${y2.toFixed(1)}`,
    `${(bx + px * half).toFixed(1)},${(by + py * half).toFixed(1)}`,
    `${(bx - px * half).toFixed(1)},${(by - py * half).toFixed(1)}`
  ].join(' ');
  const dash = dashed ? ' stroke-dasharray="4 3"' : '';
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"${dash}/><polygon points="${pts}" fill="${color}"/>`;
}

function frame(title, body, viewBox = '0 0 460 220') {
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
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${esc(title)}" style="width:100%;height:auto;display:block;background:${CRT.bg};border:1px solid ${CRT.greenDim};border-radius:6px">`,
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="5" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    grid.join(''),
    body,
    scan.join(''),
    '</svg>'
  ].join('');
}

function renderEconomicSystemsSpectrum() {
  const body = [
    label(14, 18, 'ECONOMIC SYSTEMS SPECTRUM · WHO ANSWERS THE 3 QUESTIONS?', { fill: CRT.green, size: 8.0 }),

    // Spectrum Bar
    `<defs><linearGradient id="econSpec" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${CRT.red}"/><stop offset="50%" stop-color="${CRT.amber}"/><stop offset="100%" stop-color="${CRT.cyan}"/></linearGradient></defs>`,
    `<rect x="24" y="34" width="412" height="10" rx="4" fill="url(#econSpec)" fill-opacity="0.35" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 30, '◄ CENTRAL PLANNING', { fill: CRT.red, size: 5.2 }),
    label(230, 30, 'BLENDED PUBLIC + PRIVATE', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(436, 30, 'PRICE SIGNALS & PRIVATE PROPERTY ►', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),

    // Command Economy
    `<rect x="14" y="54" width="136" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(82, 70, 'COMMAND ECONOMY', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
    label(82, 82, '(State-Directed)', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(22, 98, '• State owns land & capital', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(22, 110, '• Central planners set', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(28, 120, 'quotas & prices', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(22, 134, '• Goal: equity & security', { fill: CRT.amber, size: 5.0, weight: 'normal' }),
    label(22, 146, '• Risk: shortages & low', { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    label(28, 156, 'work incentives', { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    label(82, 169, 'Ex: N. Korea / USSR', { fill: CRT.red, size: 4.9, anchor: 'middle' }),

    // Mixed Economy
    `<rect x="162" y="54" width="136" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(230, 70, 'MIXED ECONOMY', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    label(230, 82, '(Most Modern Nations)', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(170, 98, '• Private markets drive', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(176, 108, 'most production', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(170, 122, '• Gov\'t regulates safety,', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(176, 132, 'antitrust & public goods', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(170, 146, '• Social safety nets', { fill: CRT.green, size: 5.0, weight: 'normal' }),
    label(230, 169, 'Ex: U.S., Germany, Japan', { fill: CRT.amber, size: 4.9, anchor: 'middle' }),

    // Market Economy
    `<rect x="310" y="54" width="136" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(378, 70, 'MARKET ECONOMY', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
    label(378, 82, '(Laissez-Faire Model)', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(318, 98, '• Private property & profit', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(318, 110, '• Adam Smith\'s "invisible', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(324, 120, 'hand" via price signals', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(318, 134, '• Goal: efficiency & growth', { fill: CRT.green, size: 5.0, weight: 'normal' }),
    label(318, 146, '• Risk: inequality &', { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    label(324, 156, 'externalities', { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    label(378, 169, 'Theoretical benchmark', { fill: CRT.cyan, size: 4.9, anchor: 'middle' }),

    `<rect x="14" y="184" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 201, 'THREE QUESTIONS: (1) WHAT TO PRODUCE?  (2) HOW TO PRODUCE?  (3) FOR WHOM TO PRODUCE?', { fill: CRT.muted, size: 5.1, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Spectrum diagram comparing Command, Mixed, and Market economies on how societies answer the three basic economic questions', body, '0 0 460 220');
}

function renderPpcCurve() {
  const body = [
    label(14, 18, 'PRODUCTION POSSIBILITIES CURVE (PPC) · EFFICIENCY & GROWTH', { fill: CRT.green, size: 8.0 }),

    // Axes
    arrow(52, 182, 52, 34, CRT.green, 1.6),
    arrow(52, 182, 260, 182, CRT.green, 1.6),
    label(46, 38, 'CAPITAL', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(46, 47, 'GOODS (Y)', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(256, 195, 'CONSUMER GOODS (X)', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),

    // Bowed-Out PPC1 (Efficient frontier)
    `<path d="M 52 54 Q 178 60 202 182" fill="none" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(158, 88, 'PPC₁', { fill: CRT.green, size: 6.4 }),

    // Outward Shift PPC2 (Economic Growth)
    `<path d="M 52 38 Q 212 46 238 182" fill="none" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="5 3"/>`,
    label(210, 74, 'PPC₂ (GROWTH)', { fill: CRT.cyan, size: 5.6 }),
    arrow(158, 102, 185, 86, CRT.cyan, 1.3),

    // Points A, B (Efficient), I (Inefficient), U (Unattainable)
    `<circle cx="105" cy="64" r="3.6" fill="${CRT.green}"/>`,
    label(100, 58, 'A (Efficient)', { fill: CRT.green, size: 5.1, anchor: 'end' }),

    `<circle cx="176" cy="118" r="3.6" fill="${CRT.green}"/>`,
    label(182, 117, 'B (Efficient)', { fill: CRT.green, size: 5.1 }),

    `<circle cx="110" cy="142" r="3.6" fill="${CRT.amber}"/>`,
    label(116, 144, 'I (Inefficient:', { fill: CRT.amber, size: 5.1 }),
    label(116, 154, 'unemployment)', { fill: CRT.muted, size: 4.8, weight: 'normal' }),

    `<circle cx="218" cy="98" r="3.6" fill="${CRT.red}"/>`,
    label(224, 98, 'U (Unattainable', { fill: CRT.red, size: 5.1 }),
    label(224, 108, 'on PPC₁)', { fill: CRT.muted, size: 4.8, weight: 'normal' }),

    // Right Legend Box
    `<rect x="278" y="34" width="168" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(288, 50, 'KEY PPC CONCEPTS', { fill: CRT.cyan, size: 6.0 }),
    label(288, 66, '• On Curve (A, B):', { fill: CRT.green, size: 5.3 }),
    label(294, 77, 'Full employment &', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(294, 87, 'productive efficiency', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(288, 103, '• Inside Curve (I):', { fill: CRT.amber, size: 5.3 }),
    label(294, 114, 'Idle resources / recession', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(288, 130, '• Bowed-Out Shape:', { fill: CRT.cyan, size: 5.3 }),
    label(294, 141, 'Increasing opportunity cost', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(294, 151, '(non-identical resources)', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(288, 167, '• Outward Shift (PPC₂):', { fill: CRT.green, size: 5.3 }),
    label(294, 178, 'More capital, labor,', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(294, 188, 'or better technology', { fill: CRT.text, size: 5.0, weight: 'normal' })
  ].join('');

  return frame('Production Possibilities Curve graph showing efficient points on the curve, inefficient inside point, unattainable outside point, bowed-out shape, and outward growth shift', body, '0 0 460 214');
}

function renderComparativeAdvantageTable() {
  const body = [
    label(14, 18, 'COMPARATIVE ADVANTAGE · OUTPUT (OOO) VS. INPUT (IOU)', { fill: CRT.green, size: 8.0 }),

    // Output Table
    `<rect x="14" y="30" width="212" height="96" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(120, 44, 'OUTPUT TABLE (Units / Day)', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    `<line x1="20" y1="50" x2="220" y2="50" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 62, 'NATION', { fill: CRT.amber, size: 5.1 }),
    label(92, 62, 'WHEAT (W)', { fill: CRT.amber, size: 5.1 }),
    label(158, 62, 'CHIPS (C)', { fill: CRT.amber, size: 5.1 }),
    label(24, 78, 'Country A', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(92, 78, '30  (OC=1/3 C)', { fill: CRT.green, size: 5.0 }),
    label(158, 78, '10  (OC=3 W)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(24, 94, 'Country B', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(92, 94, '10  (OC=1/2 C)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(158, 94, '5   (OC=2 W)', { fill: CRT.green, size: 5.0 }),
    label(24, 114, 'OOO: Other Over (OC_X = Y / X)', { fill: CRT.cyan, size: 4.9 }),

    // Input Table
    `<rect x="234" y="30" width="212" height="96" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(340, 44, 'INPUT TABLE (Hours / Unit)', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    `<line x1="240" y1="50" x2="440" y2="50" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(244, 62, 'NATION', { fill: CRT.cyan, size: 5.1 }),
    label(312, 62, '1 CAR', { fill: CRT.cyan, size: 5.1 }),
    label(378, 62, '1 TRUCK', { fill: CRT.cyan, size: 5.1 }),
    label(244, 78, 'Alpha', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(312, 78, '4h (OC=1/2 T)', { fill: CRT.green, size: 5.0 }),
    label(378, 78, '8h (OC=2 C)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(244, 94, 'Beta', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(312, 94, '6h (OC=1 T)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(378, 94, '6h (OC=1 C)', { fill: CRT.green, size: 5.0 }),
    label(244, 114, 'IOU: Other Under (OC_X = X / Y)', { fill: CRT.amber, size: 4.9 }),

    // Bottom Terms of Trade & Gains Box
    `<rect x="14" y="134" width="432" height="72" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(24, 150, 'SPECIALIZATION & ACCEPTABLE TERMS OF TRADE (OUTPUT EXAMPLE ABOVE):', { fill: CRT.green, size: 5.6 }),
    label(24, 165, '• Country A has ABSOLUTE advantage in both (30>10, 10>5), but COMPARATIVE advantage in Wheat (1/3 < 1/2).', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(24, 178, '• Country B has COMPARATIVE advantage in Chips (2 W < 3 W). Mutually beneficial price: 1 Chip for 2.5 Wheat', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(24, 191, '  (strictly between 2 W and 3 W) -> BOTH nations consume BEYOND their individual PPCs!', { fill: CRT.cyan, size: 5.0 })
  ].join('');

  return frame('Worked output and input tables illustrating absolute advantage, comparative advantage, OOO vs. IOU formulas, and mutually beneficial terms of trade', body, '0 0 460 216');
}

function renderMbMcIntersection() {
  const body = [
    label(14, 18, 'MARGINAL ANALYSIS · OPTIMAL QUANTITY WHERE MB = MC', { fill: CRT.green, size: 8.0 }),

    // Axes
    arrow(52, 180, 52, 34, CRT.green, 1.6),
    arrow(52, 180, 266, 180, CRT.green, 1.6),
    label(46, 40, '$ /', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(46, 50, 'UTILS', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(262, 194, 'QUANTITY (Q)', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),

    // MB downward sloping
    `<line x1="66" y1="54" x2="238" y2="162" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(224, 146, 'MB', { fill: CRT.cyan, size: 6.4 }),

    // MC upward sloping
    `<line x1="66" y1="162" x2="238" y2="54" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(224, 68, 'MC', { fill: CRT.amber, size: 6.4 }),

    // Optimal Q* intersection at (152, 108)
    `<line x1="152" y1="108" x2="152" y2="180" stroke="${CRT.green}" stroke-width="1.3" stroke-dasharray="4 3"/>`,
    `<circle cx="152" cy="108" r="4.2" fill="${CRT.green}"/>`,
    label(152, 192, 'Q* (MB = MC)', { fill: CRT.green, size: 5.5, anchor: 'middle' }),
    label(152, 97, 'OPTIMAL', { fill: CRT.green, size: 5.4, anchor: 'middle' }),

    // Left / Right shading hints
    label(100, 174, 'MB > MC (Do more)', { fill: CRT.cyan, size: 4.9, anchor: 'middle' }),
    label(208, 174, 'MC > MB (Stop)', { fill: CRT.red, size: 4.9, anchor: 'middle' }),

    // Right Decision Rules Panel
    `<rect x="282" y="34" width="164" height="158" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(292, 50, 'RATIONAL DECISION RULES', { fill: CRT.green, size: 5.9 }),
    label(292, 68, '1. Marginal Rule:', { fill: CRT.cyan, size: 5.4 }),
    label(298, 80, 'Continue while MB >= MC;', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(298, 91, 'stop at MB = MC (Q*).', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(292, 109, '2. Diminishing Utility:', { fill: CRT.amber, size: 5.4 }),
    label(298, 121, 'Each extra unit adds less', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(298, 132, 'satisfaction -> MB slopes down.', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(292, 150, '3. Ignore Sunk Costs:', { fill: CRT.red, size: 5.4 }),
    label(298, 162, 'Past unrecoverable costs', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(298, 173, 'do not affect MC or MB.', { fill: CRT.text, size: 5.0, weight: 'normal' })
  ].join('');

  return frame('Graph showing downward-sloping Marginal Benefit and upward-sloping Marginal Cost intersecting at optimal quantity Q* where MB equals MC', body, '0 0 460 212');
}

function renderSupplyDemandShifts() {
  const body = [
    label(14, 18, 'SUPPLY, DEMAND & EQUILIBRIUM · SURPLUS, SHORTAGE & SHIFTS', { fill: CRT.green, size: 8.0 }),

    // Axes
    arrow(48, 184, 48, 32, CRT.green, 1.6),
    arrow(48, 184, 256, 184, CRT.green, 1.6),
    label(42, 40, 'PRICE', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(252, 197, 'QUANTITY (Q)', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),

    // Original Demand D1 and Supply S1
    `<line x1="66" y1="54" x2="216" y2="164" stroke="${CRT.cyan}" stroke-width="2.1"/>`,
    label(218, 166, 'D₁', { fill: CRT.cyan, size: 6.0 }),
    `<line x1="66" y1="164" x2="216" y2="54" stroke="${CRT.amber}" stroke-width="2.1"/>`,
    label(218, 56, 'S₁', { fill: CRT.amber, size: 6.0 }),

    // Shifted Demand D2 (Rightward shift)
    `<line x1="94" y1="42" x2="242" y2="150" stroke="${CRT.green}" stroke-width="1.6" stroke-dasharray="5 3"/>`,
    label(244, 152, 'D₂', { fill: CRT.green, size: 5.8 }),
    arrow(110, 74, 130, 62, CRT.green, 1.2),

    // E1 (141, 109) and E2 (155, 99)
    `<line x1="48" y1="109" x2="141" y2="109" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 3"/>`,
    `<line x1="141" y1="109" x2="141" y2="184" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 3"/>`,
    `<circle cx="141" cy="109" r="3.6" fill="${CRT.text}"/>`,
    label(44, 112, 'P*', { fill: CRT.text, size: 5.3, anchor: 'end' }),
    label(141, 195, 'Q*', { fill: CRT.text, size: 5.3, anchor: 'middle' }),

    `<circle cx="155" cy="99" r="3.6" fill="${CRT.green}"/>`,
    label(162, 96, 'E₂', { fill: CRT.green, size: 5.4 }),

    // Surplus / Shortage markers
    `<line x1="90" y1="72" x2="192" y2="72" stroke="${CRT.red}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    label(141, 68, 'SURPLUS (Qs > Qd)', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    `<line x1="90" y1="146" x2="192" y2="146" stroke="${CRT.amber}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    label(141, 142, 'SHORTAGE (Qd > Qs)', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),

    // Right Key Rules Panel
    `<rect x="274" y="34" width="172" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(284, 50, 'EQUILIBRIUM & SHIFTERS', { fill: CRT.green, size: 5.9 }),
    label(284, 66, '• Price Change:', { fill: CRT.cyan, size: 5.2 }),
    label(290, 77, 'Moves ALONG curve (Qd / Qs).', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(284, 93, '• Non-Price Shifter:', { fill: CRT.green, size: 5.2 }),
    label(290, 104, 'Shifts entire curve (D₁ -> D₂).', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(284, 120, '• Surplus (P > P*):', { fill: CRT.red, size: 5.2 }),
    label(290, 131, 'Price falls toward P*.', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(284, 147, '• Shortage (P < P*):', { fill: CRT.amber, size: 5.2 }),
    label(290, 158, 'Price rises toward P*.', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(284, 174, '• Double Shift:', { fill: CRT.cyan, size: 5.2 }),
    label(290, 185, 'Either P or Q is indeterminate.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Supply and demand graph illustrating equilibrium, surplus, shortage, and curve shifts', body, '0 0 460 214');
}

function renderElasticityTotalRevenue() {
  const body = [
    label(14, 16, 'ELASTICITY ALONG LINEAR DEMAND & TOTAL REVENUE ARCH', { fill: CRT.green, size: 7.8 }),

    // Top Panel: Linear Demand Curve
    arrow(48, 104, 48, 28, CRT.green, 1.4),
    arrow(48, 104, 248, 104, CRT.green, 1.4),
    label(42, 34, 'P', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    `<line x1="60" y1="34" x2="232" y2="100" stroke="${CRT.cyan}" stroke-width="2.1"/>`,
    `<circle cx="146" cy="67" r="3.4" fill="${CRT.amber}"/>`,
    `<line x1="146" y1="67" x2="146" y2="192" stroke="${CRT.amber}" stroke-width="1.1" stroke-dasharray="3 3"/>`,
    label(96, 44, 'ELASTIC (|Ed| > 1)', { fill: CRT.green, size: 5.0 }),
    label(150, 62, 'UNIT (|Ed| = 1)', { fill: CRT.amber, size: 5.0 }),
    label(182, 80, 'INELASTIC (|Ed| < 1)', { fill: CRT.red, size: 5.0 }),

    // Bottom Panel: Total Revenue Arch
    arrow(48, 192, 48, 118, CRT.green, 1.4),
    arrow(48, 192, 248, 192, CRT.green, 1.4),
    label(42, 126, 'TR', { fill: CRT.amber, size: 5.5, anchor: 'end' }),
    label(246, 203, 'Q', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    `<path d="M 60 190 Q 146 106 232 190" fill="none" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    `<circle cx="146" cy="148" r="3.4" fill="${CRT.green}"/>`,
    label(146, 138, 'MAX TR', { fill: CRT.green, size: 5.3, anchor: 'middle' }),

    // Right Total Revenue Test Box
    `<rect x="268" y="30" width="178" height="168" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(278, 46, 'TOTAL REVENUE TEST (TR = P × Q)', { fill: CRT.cyan, size: 5.6 }),
    label(278, 64, '1. ELASTIC (|Ed| > 1):', { fill: CRT.green, size: 5.3 }),
    label(284, 75, '• P ↑ -> TR ↓  (inverse)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(284, 86, '• P ↓ -> TR ↑', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(278, 105, '2. UNIT ELASTIC (|Ed| = 1):', { fill: CRT.amber, size: 5.3 }),
    label(284, 116, '• TR is at its MAXIMUM.', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(278, 135, '3. INELASTIC (|Ed| < 1):', { fill: CRT.red, size: 5.3 }),
    label(284, 146, '• P ↑ -> TR ↑  (same dir.)', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(284, 157, '• P ↓ -> TR ↓', { fill: CRT.text, size: 5.0, weight: 'normal' }),
    label(278, 177, '4. KEY SHIFTERS:', { fill: CRT.cyan, size: 5.2 }),
    label(284, 188, 'Substitutes, necessity, time.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Stacked graph showing linear demand curve with elastic, unit-elastic, and inelastic regions above the Total Revenue arch', body, '0 0 460 212');
}

function renderPriceControlsCsPs() {
  const body = [
    label(14, 18, 'BINDING PRICE CONTROLS · SURPLUS, SHORTAGE & DEADWEIGHT LOSS', { fill: CRT.green, size: 7.8 }),

    // Left Panel: Price Ceiling (Rent Control)
    `<rect x="14" y="28" width="210" height="174" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(119, 42, 'PRICE CEILING (e.g., Rent Control)', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),
    arrow(42, 166, 42, 54, CRT.green, 1.3),
    arrow(42, 166, 206, 166, CRT.green, 1.3),
    `<line x1="52" y1="64" x2="188" y2="154" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    `<line x1="52" y1="154" x2="188" y2="64" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    // DWL triangle between Q_s=92 and Q*=120
    `<polygon points="92,90 92,128 120,109" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="1"/>`,
    // Ceiling line below P*=109 -> y=128
    `<line x1="42" y1="128" x2="196" y2="128" stroke="${CRT.red}" stroke-width="1.5" stroke-dasharray="4 2"/>`,
    label(194, 124, 'P_ceil', { fill: CRT.red, size: 4.9, anchor: 'end' }),
    label(120, 178, 'SHORTAGE (Qd > Qs) + DWL', { fill: CRT.red, size: 4.9, anchor: 'middle' }),
    label(119, 191, 'Binding ONLY when set BELOW P*', { fill: CRT.muted, size: 4.7, anchor: 'middle', weight: 'normal' }),

    // Right Panel: Price Floor (Min Wage)
    `<rect x="236" y="28" width="210" height="174" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(341, 42, 'PRICE FLOOR (e.g., Min. Wage)', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    arrow(264, 166, 264, 54, CRT.green, 1.3),
    arrow(264, 166, 428, 166, CRT.green, 1.3),
    `<line x1="274" y1="64" x2="410" y2="154" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    `<line x1="274" y1="154" x2="410" y2="64" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    // DWL triangle between Q_d=314 and Q*=342
    `<polygon points="314,90 314,128 342,109" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="1"/>`,
    // Floor line above P*=109 -> y=90
    `<line x1="264" y1="90" x2="418" y2="90" stroke="${CRT.red}" stroke-width="1.5" stroke-dasharray="4 2"/>`,
    label(416, 86, 'P_floor', { fill: CRT.red, size: 4.9, anchor: 'end' }),
    label(342, 178, 'SURPLUS (Qs > Qd) + DWL', { fill: CRT.amber, size: 4.9, anchor: 'middle' }),
    label(341, 191, 'Binding ONLY when set ABOVE P*', { fill: CRT.muted, size: 4.7, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Dual panel graph comparing a binding price ceiling creating a shortage and deadweight loss with a binding price floor creating a surplus and deadweight loss', body, '0 0 460 212');
}

function renderExciseTaxIncidence() {
  const body = [
    label(14, 18, 'EXCISE TAX WEDGE · TAX INCIDENCE, REVENUE & DEADWEIGHT LOSS', { fill: CRT.green, size: 7.8 }),

    // Axes
    arrow(50, 184, 50, 32, CRT.green, 1.6),
    arrow(50, 184, 256, 184, CRT.green, 1.6),
    label(44, 40, 'PRICE', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),
    label(252, 196, 'QUANTITY', { fill: CRT.cyan, size: 5.5, anchor: 'end' }),

    // Demand (steeper) & Supply
    `<line x1="66" y1="42" x2="210" y2="174" stroke="${CRT.cyan}" stroke-width="2.1"/>`,
    label(212, 176, 'D', { fill: CRT.cyan, size: 6.0 }),
    `<line x1="66" y1="164" x2="224" y2="54" stroke="${CRT.amber}" stroke-width="2.1"/>`,
    label(226, 56, 'S', { fill: CRT.amber, size: 6.0 }),

    // S + Tax shifted up
    `<line x1="66" y1="130" x2="196" y2="40" stroke="${CRT.green}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
    label(198, 42, 'S + Tax', { fill: CRT.green, size: 5.4 }),

    // Pre-tax equilibrium (142, 112), Tax quantity Q_t = 122 -> Pc on D (~94), Pp on S (~126)
    `<rect x="50" y="94" width="72" height="18" fill="${CRT.cyan}" fill-opacity="0.22"/>`,
    `<rect x="50" y="112" width="72" height="14" fill="${CRT.amber}" fill-opacity="0.22"/>`,
    `<polygon points="122,94 122,126 142,112" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="1"/>`,

    `<line x1="50" y1="94" x2="122" y2="94" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<line x1="50" y1="112" x2="142" y2="112" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 2"/>`,
    `<line x1="50" y1="126" x2="122" y2="126" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<line x1="122" y1="94" x2="122" y2="184" stroke="${CRT.green}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    `<line x1="142" y1="112" x2="142" y2="184" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 2"/>`,

    label(46, 97, 'Pc', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),
    label(46, 114, 'P*', { fill: CRT.text, size: 5.2, anchor: 'end' }),
    label(46, 129, 'Pp', { fill: CRT.amber, size: 5.2, anchor: 'end' }),
    label(122, 195, 'Qt', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(142, 195, 'Q*', { fill: CRT.muted, size: 5.2, anchor: 'middle' }),
    label(146, 110, 'DWL', { fill: CRT.red, size: 5.2 }),

    // Right Panel: Incidence Rules
    `<rect x="272" y="34" width="174" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(282, 50, 'TAX INCIDENCE & WELFARE', { fill: CRT.green, size: 5.9 }),
    label(282, 68, '• Consumer Burden:', { fill: CRT.cyan, size: 5.2 }),
    label(288, 79, '(Pc - P*) × Qt (top box)', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(282, 96, '• Producer Burden:', { fill: CRT.amber, size: 5.2 }),
    label(288, 107, '(P* - Pp) × Qt (bottom box)', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(282, 124, '• Total Tax Revenue:', { fill: CRT.green, size: 5.2 }),
    label(288, 135, '(Pc - Pp) × Qt = Tax × Qt', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(282, 152, '• Deadweight Loss:', { fill: CRT.red, size: 5.2 }),
    label(288, 163, 'Lost trades from Qt to Q*.', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(282, 180, '• More INELASTIC side bears', { fill: CRT.cyan, size: 5.0 }),
    label(288, 190, 'the LARGER share of the tax.', { fill: CRT.cyan, size: 5.0 })
  ].join('');

  return frame('Excise tax wedge graph showing consumer burden, producer burden, total tax revenue, and deadweight loss triangle', body, '0 0 460 214');
}

function renderCostCurvesSet() {
  const body = [
    label(14, 18, 'SHORT-RUN COST CURVES · MC, ATC, AVC & AFC', { fill: CRT.green, size: 7.8 }),

    // Axes
    arrow(50, 184, 50, 32, CRT.green, 1.6),
    arrow(50, 184, 268, 184, CRT.green, 1.6),
    label(44, 40, 'COST / $', { fill: CRT.cyan, size: 5.3, anchor: 'end' }),
    label(264, 196, 'OUTPUT (Q)', { fill: CRT.cyan, size: 5.3, anchor: 'end' }),

    // AFC: downward hyperbola
    `<path d="M 62 46 Q 100 130 248 172" fill="none" stroke="${CRT.muted}" stroke-width="1.6" stroke-dasharray="4 2"/>`,
    label(250, 174, 'AFC', { fill: CRT.muted, size: 5.4 }),

    // AVC: U-shaped, minimum around x=142, y=132
    `<path d="M 68 124 Q 116 140 142 132 Q 186 120 236 74" fill="none" stroke="${CRT.amber}" stroke-width="2.0"/>`,
    label(239, 74, 'AVC', { fill: CRT.amber, size: 5.6 }),

    // ATC: U-shaped above AVC, converging, minimum around x=176, y=94
    `<path d="M 74 52 Q 130 104 176 94 Q 214 86 244 48" fill="none" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(246, 50, 'ATC', { fill: CRT.cyan, size: 5.8 }),

    // MC: Nike swoosh cutting AVC min (142,132) and ATC min (176,94)
    `<path d="M 66 144 Q 98 164 142 132 Q 162 114 176 94 Q 194 66 212 36" fill="none" stroke="${CRT.red}" stroke-width="2.2"/>`,
    label(215, 38, 'MC', { fill: CRT.red, size: 5.8 }),

    // Minimum intersection dots
    `<circle cx="142" cy="132" r="2.8" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="1"/>`,
    `<circle cx="176" cy="94" r="2.8" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(142, 146, 'min AVC', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(182, 104, 'min ATC', { fill: CRT.cyan, size: 4.8 }),

    // Vertical gap note: ATC - AVC = AFC
    `<line x1="112" y1="78" x2="112" y2="134" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="2 2"/>`,
    label(116, 108, 'AFC = ATC - AVC', { fill: CRT.green, size: 4.6, weight: 'normal' }),

    // Right Panel: Key Rules
    `<rect x="280" y="34" width="166" height="160" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(290, 50, 'COST CURVE RULES', { fill: CRT.green, size: 5.8 }),
    label(290, 68, '• Diminishing Returns:', { fill: CRT.red, size: 5.1 }),
    label(296, 79, 'As MP falls, MC rises.', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(290, 96, '• MC Cuts Minimums:', { fill: CRT.cyan, size: 5.1 }),
    label(296, 107, 'MC < ATC pulls ATC down;', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(296, 117, 'MC > ATC pulls ATC up.', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(290, 134, '• Converging Gap:', { fill: CRT.amber, size: 5.1 }),
    label(296, 145, 'AFC = FC/Q shrinks as Q', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(296, 155, 'rises, so AVC nears ATC.', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(290, 173, '• Shutdown vs. Exit:', { fill: CRT.green, size: 5.1 }),
    label(296, 184, 'SR: P < AVC | LR: P < ATC', { fill: CRT.text, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Short-run cost curves graph showing MC intersecting AVC and ATC at their minimums while AFC declines', body, '0 0 460 212');
}

function renderPerfectCompSideBySide() {
  const body = [
    label(14, 18, 'PERFECT COMPETITION · MARKET ↔ PRICE-TAKING FIRM (LONG RUN)', { fill: CRT.green, size: 7.5 }),

    // Left Panel: Market
    label(115, 34, 'INDUSTRY MARKET', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    arrow(38, 178, 38, 44, CRT.green, 1.5),
    arrow(38, 178, 206, 178, CRT.green, 1.5),
    label(34, 50, 'P', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),
    label(204, 190, 'Q_mkt', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),

    `<line x1="56" y1="54" x2="188" y2="164" stroke="${CRT.cyan}" stroke-width="2.0"/>`,
    label(190, 166, 'D', { fill: CRT.cyan, size: 5.8 }),
    `<line x1="56" y1="164" x2="188" y2="54" stroke="${CRT.amber}" stroke-width="2.0"/>`,
    label(190, 56, 'S', { fill: CRT.amber, size: 5.8 }),
    `<circle cx="122" cy="109" r="3.0" fill="${CRT.green}" stroke="${CRT.bg}" stroke-width="1"/>`,
    `<line x1="122" y1="109" x2="122" y2="178" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(122, 190, 'Q*', { fill: CRT.text, size: 5.2, anchor: 'middle' }),

    // Connecting price line P* across both panels
    `<line x1="38" y1="109" x2="434" y2="109" stroke="${CRT.green}" stroke-width="1.6" stroke-dasharray="4 2"/>`,
    label(34, 112, 'P*', { fill: CRT.green, size: 5.4, anchor: 'end' }),

    // Right Panel: Individual Firm
    label(345, 34, 'REPRESENTATIVE FIRM', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    arrow(256, 178, 256, 44, CRT.green, 1.5),
    arrow(256, 178, 440, 178, CRT.green, 1.5),
    label(252, 50, '$/unit', { fill: CRT.cyan, size: 5.0, anchor: 'end' }),
    label(438, 190, 'q_firm', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),

    // Firm horizontal demand line MR = D = AR = P
    `<line x1="256" y1="109" x2="424" y2="109" stroke="${CRT.green}" stroke-width="2.1"/>`,
    label(426, 105, 'MR=D=AR=P', { fill: CRT.green, size: 4.9, anchor: 'end' }),

    // Firm ATC tangent at (342, 109)
    `<path d="M 274 64 Q 312 114 342 109 Q 378 104 410 62" fill="none" stroke="${CRT.cyan}" stroke-width="2.0"/>`,
    label(412, 64, 'ATC', { fill: CRT.cyan, size: 5.5 }),

    // Firm MC cutting (342, 109)
    `<path d="M 272 150 Q 302 158 342 109 Q 368 78 388 46" fill="none" stroke="${CRT.red}" stroke-width="2.0"/>`,
    label(391, 48, 'MC', { fill: CRT.red, size: 5.5 }),

    `<circle cx="342" cy="109" r="3.0" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="1"/>`,
    `<line x1="342" y1="109" x2="342" y2="178" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(342, 190, 'q*', { fill: CRT.text, size: 5.2, anchor: 'middle' }),

    // Bottom status bar
    `<rect x="38" y="198" width="402" height="14" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(239, 207, 'LONG-RUN EQUILIBRIUM: P = MR = MC = min ATC (Zero Economic Profit, Allocative & Productive Efficiency)', { fill: CRT.amber, size: 4.7, anchor: 'middle' })
  ].join('');

  return frame('Side-by-side graphs of a perfectly competitive market setting price P* and a price-taking firm in long-run zero economic profit equilibrium', body, '0 0 460 218');
}

function renderMonopolyGraph() {
  const body = [
    label(14, 18, 'SINGLE-PRICE MONOPOLY · MR = MC, PROFIT & DEADWEIGHT LOSS', { fill: CRT.green, size: 7.7 }),

    // Axes
    arrow(50, 186, 50, 32, CRT.green, 1.6),
    arrow(50, 186, 266, 186, CRT.green, 1.6),
    label(44, 40, 'PRICE', { fill: CRT.cyan, size: 5.4, anchor: 'end' }),
    label(262, 198, 'Q', { fill: CRT.cyan, size: 5.4, anchor: 'end' }),

    // Demand: (50, 42) -> (242, 174)
    `<line x1="50" y1="42" x2="242" y2="174" stroke="${CRT.cyan}" stroke-width="2.1"/>`,
    label(245, 174, 'D', { fill: CRT.cyan, size: 5.8 }),

    // MR (twice as steep): (50, 42) -> (146, 174)
    `<line x1="50" y1="42" x2="146" y2="174" stroke="${CRT.amber}" stroke-width="1.9"/>`,
    label(148, 176, 'MR', { fill: CRT.amber, size: 5.6 }),

    // MC: rising curve cutting MR at Q_M = 110 (y=124) and D at Q_soc = 148 (y=109)
    `<path d="M 62 152 Q 92 140 110 124 Q 134 104 172 64" fill="none" stroke="${CRT.red}" stroke-width="2.1"/>`,
    label(175, 65, 'MC', { fill: CRT.red, size: 5.8 }),

    // ATC: U-shaped passing below P_M at Q_M=110 (ATC at x=110 is y=106, P_M at x=110 on D is y=83)
    `<path d="M 66 94 Q 100 108 128 104 Q 162 98 198 70" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`,
    label(201, 72, 'ATC', { fill: CRT.green, size: 5.5 }),

    // Profit rectangle: x=50..110, y=83..106
    `<rect x="50" y="83" width="60" height="23" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1"/>`,
    label(80, 97, 'PROFIT', { fill: CRT.green, size: 5.0, anchor: 'middle' }),

    // Deadweight loss triangle: (110,83), (110,124), (144,107)
    `<polygon points="110,83 110,124 144,107" fill="${CRT.red}" fill-opacity="0.42" stroke="${CRT.red}" stroke-width="1"/>`,
    label(122, 107, 'DWL', { fill: CRT.red, size: 4.8, anchor: 'middle' }),

    // Drop lines & labels
    `<line x1="110" y1="83" x2="110" y2="186" stroke="${CRT.muted}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    `<line x1="50" y1="83" x2="110" y2="83" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<line x1="50" y1="106" x2="110" y2="106" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="3 2"/>`,
    `<line x1="144" y1="107" x2="144" y2="186" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="3 2"/>`,
    `<circle cx="110" cy="124" r="2.8" fill="${CRT.amber}"/>`,
    `<circle cx="110" cy="83" r="2.8" fill="${CRT.cyan}"/>`,

    label(46, 86, 'P_M', { fill: CRT.cyan, size: 5.2, anchor: 'end' }),
    label(46, 109, 'ATC', { fill: CRT.green, size: 5.0, anchor: 'end' }),
    label(110, 197, 'Q_M', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(144, 197, 'Q_soc', { fill: CRT.muted, size: 5.0, anchor: 'middle' }),

    // Right Panel: 3-Step Rule
    `<rect x="278" y="34" width="168" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(288, 50, 'HOW A MONOPOLY PRICES', { fill: CRT.green, size: 5.7 }),
    label(288, 68, '1. Set MR = MC -> find Q_M.', { fill: CRT.amber, size: 5.0 }),
    label(288, 84, '2. Go UP to Demand -> P_M.', { fill: CRT.cyan, size: 5.0 }),
    label(288, 100, '3. Compare P_M vs. ATC:', { fill: CRT.green, size: 5.0 }),
    label(294, 111, 'π = (P_M - ATC) × Q_M', { fill: CRT.text, size: 4.9, weight: 'normal' }),
    label(288, 130, '• Allocative Inefficiency:', { fill: CRT.red, size: 5.0 }),
    label(294, 141, 'P_M > MC and Q_M < Q_soc,', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(294, 151, 'creating Deadweight Loss.', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(288, 169, '• Regulation Targets:', { fill: CRT.cyan, size: 5.0 }),
    label(294, 180, 'P = MC (socially optimal) vs.', { fill: CRT.text, size: 4.8, weight: 'normal' }),
    label(294, 190, 'P = ATC (fair return).', { fill: CRT.text, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Single-price monopoly graph showing MR below Demand, profit-maximizing quantity at MR=MC, monopoly price on Demand, profit rectangle, and deadweight loss triangle', body, '0 0 460 212');
}

function renderPrisonersDilemmaMatrix() {
  const body = [
    label(14, 18, 'OLIGOPOLY GAME THEORY · PAYOFF MATRIX & NASH EQUILIBRIUM', { fill: CRT.green, size: 7.5 }),

    // Player headers
    label(250, 38, 'FIRM B (PRICING STRATEGY)', { fill: CRT.cyan, size: 6.0, anchor: 'middle' }),
    label(188, 54, 'High Price (Cooperate)', { fill: CRT.text, size: 5.2, anchor: 'middle' }),
    label(322, 54, 'Low Price (Cheat)', { fill: CRT.text, size: 5.2, anchor: 'middle' }),

    // Firm A vertical-ish header
    label(60, 102, 'FIRM A', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(60, 114, 'High Price', { fill: CRT.text, size: 5.0, anchor: 'middle' }),
    label(60, 124, '(Cooperate)', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(60, 158, 'Low Price', { fill: CRT.text, size: 5.0, anchor: 'middle' }),
    label(60, 168, '(Cheat)', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // 2x2 Matrix Grid: x=120..388, y=64..186
    `<rect x="120" y="64" width="134" height="60" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<rect x="254" y="64" width="134" height="60" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<rect x="120" y="124" width="134" height="60" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<rect x="254" y="124" width="134" height="60" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.8"/>`,

    // Cell (1,1): ($10M, $10M) - Mutual Cooperation
    label(187, 88, '$10M  ,  $10M', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(187, 104, 'Cartel Best Joint Outcome', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // Cell (1,2): ($3M, $14M) - B cheats
    label(321, 88, '$3M  ,  $14M', { fill: CRT.text, size: 6.4, anchor: 'middle' }),
    label(321, 104, 'Firm B cheats & gains share', { fill: CRT.cyan, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // Cell (2,1): ($14M, $3M) - A cheats
    label(187, 148, '$14M  ,  $3M', { fill: CRT.text, size: 6.4, anchor: 'middle' }),
    label(187, 164, 'Firm A cheats & gains share', { fill: CRT.amber, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // Cell (2,2): ($5M, $5M) - Nash Equilibrium
    label(321, 148, '$5M  ,  $5M', { fill: CRT.red, size: 6.6, anchor: 'middle' }),
    label(321, 164, 'NASH EQUILIBRIUM', { fill: CRT.red, size: 5.0, anchor: 'middle' }),
    label(321, 175, '(Both Dominant: Low Price)', { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' }),

    // Bottom takeaway
    label(230, 200, 'Both firms earn $5M instead of $10M because Low Price is each firm\'s DOMINANT STRATEGY.', { fill: CRT.amber, size: 5.0, anchor: 'middle' })
  ].join('');

  return frame('Two-by-two oligopoly prisoners dilemma payoff matrix showing dominant strategies leading to the mutual-cheat Nash equilibrium', body, '0 0 460 212');
}

export const FIGURES = {
  'econ-g12-u1-economic-systems-spectrum': {
    id: 'econ-g12-u1-economic-systems-spectrum',
    title: 'Economic Systems Spectrum',
    caption: 'Spectrum comparing Command, Mixed, and Market economies on how societies answer what, how, and for whom to produce.',
    render: renderEconomicSystemsSpectrum
  },
  'econ-g12-u1-ppc-curve': {
    id: 'econ-g12-u1-ppc-curve',
    title: 'Production Possibilities Curve (PPC)',
    caption: 'Bowed-out PPC illustrating efficient, inefficient, and unattainable combinations, increasing opportunity cost, and outward economic growth.',
    render: renderPpcCurve
  },
  'econ-g12-u1-comparative-advantage-table': {
    id: 'econ-g12-u1-comparative-advantage-table',
    title: 'Absolute vs. Comparative Advantage & Terms of Trade',
    caption: 'Worked output (OOO) and input (IOU) tables showing specialization, terms of trade, and consuming beyond the PPC.',
    render: renderComparativeAdvantageTable
  },
  'econ-g12-u1-mb-mc-intersection': {
    id: 'econ-g12-u1-mb-mc-intersection',
    title: 'Marginal Benefit vs. Marginal Cost (MB = MC)',
    caption: 'Marginal analysis graph identifying the optimal quantity Q* where marginal benefit equals marginal cost.',
    render: renderMbMcIntersection
  },
  'econ-g12-u2-supply-demand-shifts': {
    id: 'econ-g12-u2-supply-demand-shifts',
    title: 'Supply, Demand & Market Equilibrium',
    caption: 'Graph showing equilibrium price and quantity, surplus above equilibrium, shortage below equilibrium, and curve shifts.',
    render: renderSupplyDemandShifts
  },
  'econ-g12-u2-elasticity-total-revenue': {
    id: 'econ-g12-u2-elasticity-total-revenue',
    title: 'Demand Elasticity & Total Revenue Arch',
    caption: 'Stacked graph linking elastic, unit-elastic, and inelastic demand segments to the Total Revenue arch.',
    render: renderElasticityTotalRevenue
  },
  'econ-g12-u2-price-controls-cs-ps': {
    id: 'econ-g12-u2-price-controls-cs-ps',
    title: 'Binding Price Ceilings & Price Floors',
    caption: 'Dual-panel comparison of a binding price ceiling (shortage + DWL) and a binding price floor (surplus + DWL).',
    render: renderPriceControlsCsPs
  },
  'econ-g12-u2-excise-tax-incidence': {
    id: 'econ-g12-u2-excise-tax-incidence',
    title: 'Excise Tax Wedge & Tax Incidence',
    caption: 'Graph illustrating consumer vs. producer tax burden, total tax revenue, and deadweight loss.',
    render: renderExciseTaxIncidence
  },
  'econ-g12-u3-cost-curves-set': {
    id: 'econ-g12-u3-cost-curves-set',
    title: 'Short-Run Cost Curves (MC, ATC, AVC & AFC)',
    caption: 'Graph showing marginal cost intersecting average variable and average total cost at their minimums as average fixed cost declines.',
    render: renderCostCurvesSet
  },
  'econ-g12-u3-perfect-comp-side-by-side': {
    id: 'econ-g12-u3-perfect-comp-side-by-side',
    title: 'Perfect Competition: Market & Firm Long-Run Equilibrium',
    caption: 'Side-by-side graphs illustrating market-determined price P* and a price-taking firm earning zero economic profit at min ATC.',
    render: renderPerfectCompSideBySide
  },
  'econ-g12-u3-monopoly-graph': {
    id: 'econ-g12-u3-monopoly-graph',
    title: 'Single-Price Monopoly Equilibrium',
    caption: 'Monopoly graph locating profit-maximizing output at MR = MC, price on Demand, economic profit, and deadweight loss.',
    render: renderMonopolyGraph
  },
  'econ-g12-u3-prisoners-dilemma-matrix': {
    id: 'econ-g12-u3-prisoners-dilemma-matrix',
    title: 'Oligopoly Game Theory & Nash Equilibrium',
    caption: '2x2 payoff matrix showing dominant pricing strategies and why cartels face an incentive to cheat.',
    render: renderPrisonersDilemmaMatrix
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'honors') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
