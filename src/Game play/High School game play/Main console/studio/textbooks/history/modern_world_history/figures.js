// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// for the Grade 10 Modern World History textbook (Standard, Honors, Advanced).
// Pure string builders (no React, no DOM) matching the World History figures module.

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

function arrow(x1, y1, x2, y2, color = CRT.green, width = 2.2, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const head = 8;
  const half = 3.6;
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

// Schematic world landmasses drawn in a 460 x 230 world box.
function worldLand(fill = CRT.green, opacity = 0.12) {
  const land = [
    // North America
    'M45 95 L62 62 L100 50 L142 64 L152 88 L132 112 L116 132 L104 118 L82 124 L64 108 Z',
    // Greenland
    'M150 42 L178 38 L184 54 L162 62 L148 54 Z',
    // South America
    'M132 140 L156 132 L176 156 L170 188 L156 220 L143 196 L134 166 Z',
    // Europe
    'M214 64 L248 54 L266 74 L252 94 L225 92 L212 78 Z',
    // Africa
    'M230 96 L266 92 L278 114 L270 148 L260 188 L247 214 L234 180 L224 146 L222 116 Z',
    // Asia
    'M256 60 L330 44 L398 56 L428 78 L412 104 L386 112 L362 122 L342 120 L326 152 L312 122 L290 128 L278 148 L266 136 L268 104 L252 88 Z',
    // Southeast Asian islands
    'M352 142 L372 140 L378 150 L358 152 Z',
    'M382 146 L402 144 L408 154 L388 156 Z',
    // Australia
    'M376 168 L404 160 L422 176 L410 198 L384 198 L368 182 Z'
  ];
  return land.map((d) => `<path d="${d}" fill="${fill}" fill-opacity="${opacity}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`).join('');
}

// ---------------------------------------------------------------------------
// 1. Unit 1 — World in 1750: Land Empires & Maritime Colonies
// ---------------------------------------------------------------------------
function renderWorld1750Map() {
  const regions = [
    // Russian Empire (Northern Eurasia)
    { d: 'M268 58 L398 58 L412 74 L264 78 Z', fill: CRT.green, stroke: CRT.green, op: 0.2 },
    // Ottoman Empire (Eastern Med, Anatolia, N. Africa)
    { d: 'M246 88 L288 86 L292 106 L272 114 L244 106 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.24 },
    // Mughal Empire (South Asia / India)
    { d: 'M308 104 L336 102 L342 132 L326 150 L312 126 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.22 },
    // Qing Empire (East Asia)
    { d: 'M338 76 L400 76 L406 108 L366 118 L338 112 Z', fill: CRT.green, stroke: CRT.green, op: 0.26 },
    // Tokugawa Japan (island off East Asia)
    { d: 'M414 82 L426 84 L424 102 L412 100 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 },
    // European Maritime Colonies (Americas)
    { d: 'M64 80 L146 74 L140 112 L106 124 L68 108 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.2 },
    { d: 'M134 138 L172 146 L168 196 L154 214 L138 176 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.2 },
    // European Maritime Metropoles
    { d: 'M216 66 L248 60 L254 88 L220 90 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.26 }
  ];

  // Coastal trading posts (Africa, India, SE Asia)
  const posts = [
    [228, 128],
    [248, 206],
    [318, 140],
    [364, 146],
    [392, 150]
  ];

  const body = [
    label(14, 18, 'THE WORLD IN 1750 · LAND EMPIRES & MARITIME COLONIES', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'SCHEMATIC MAP', { fill: CRT.muted, size: 6.8, anchor: 'end', weight: 'normal' }),
    `<g transform="translate(4 6)">${worldLand(CRT.green, 0.06)}</g>`,
    `<g transform="translate(4 6)">${regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.2"/>`).join('')}</g>`,
    ...posts.map(([x, y]) => `<circle cx="${x + 4}" cy="${y + 6}" r="2.6" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="0.8"/>`),
    // Labels
    label(334, 72, 'RUSSIA', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    label(372, 100, 'QING EMPIRE', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(426, 118, 'TOKUGAWA', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(272, 104, 'OTTOMAN', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(328, 128, 'MUGHAL', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(238, 76, 'EUROPE', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),
    label(110, 100, 'COLONIAL', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
    label(110, 110, 'AMERICAS', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
    label(158, 174, 'SPANISH /', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(158, 182, 'PORTUGUESE', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(254, 152, 'AFRICA', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
    label(346, 166, 'TRADING POSTS', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    // Legend bar
    `<rect x="12" y="218" width="436" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="20" y="226" width="8" height="8" rx="1.5" fill="${CRT.green}" fill-opacity="0.35" stroke="${CRT.green}" stroke-width="1"/>`,
    label(32, 233, 'QING & RUSSIA', { fill: CRT.green, size: 5.4, weight: 'normal' }),
    `<rect x="112" y="226" width="8" height="8" rx="1.5" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(124, 233, 'OTTOMAN & MUGHAL', { fill: CRT.amber, size: 5.4, weight: 'normal' }),
    `<rect x="228" y="226" width="8" height="8" rx="1.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1"/>`,
    label(240, 233, 'TOKUGAWA', { fill: CRT.red, size: 5.4, weight: 'normal' }),
    `<rect x="304" y="226" width="8" height="8" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(316, 233, 'EUROPEAN COLONIES & POSTS', { fill: CRT.cyan, size: 5.4, weight: 'normal' })
  ].join('');

  return frame('World map in 1750 showing Qing, Mughal, Ottoman, Russian, and Tokugawa empires alongside European maritime colonies', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 2. Unit 1 — Global Silver Cycle Flow Diagram
// ---------------------------------------------------------------------------
function renderSilverTradeFlow() {
  const body = [
    label(14, 18, 'THE GLOBAL SILVER CYCLE · AMERICAS → EUROPE & MANILA → QING CHINA', { fill: CRT.green, size: 8.6 }),
    // Americas Box (left)
    `<rect x="16" y="42" width="114" height="72" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(73, 58, 'AMERICAS', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(73, 71, 'POTOSÍ & MEXICO', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    label(73, 84, 'SILVER EXTRACTION', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    label(73, 95, "MIT'A & FORCED LABOR", { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(73, 106, '~80% OF WORLD SILVER', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),

    // Europe Box (top center)
    `<rect x="172" y="34" width="116" height="48" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(230, 49, 'EUROPE', { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
    label(230, 61, 'SPAIN · DUTCH · BRITAIN', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(230, 72, 'ATLANTIC & CAPE ROUTE', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // Manila Box (bottom center)
    `<rect x="172" y="102" width="116" height="48" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(230, 117, 'MANILA GALLEONS', { fill: CRT.red, size: 6.2, anchor: 'middle' }),
    label(230, 129, 'ACAPULCO ↔ MANILA', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    label(230, 140, 'TRANSPACIFIC TRADE', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),

    // Qing China Box (right)
    `<rect x="330" y="42" width="114" height="72" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(387, 58, 'QING CHINA', { fill: CRT.green, size: 7, anchor: 'middle' }),
    label(387, 71, 'FINAL SILVER SINK', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(387, 84, 'SILVER TAX & CURRENCY', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(387, 96, 'EXPORTS: SILK,', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(387, 106, 'PORCELAIN & TEA', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),

    // Silver Flow Arrows (solid amber/green)
    arrow(130, 62, 170, 56, CRT.amber, 2),
    label(150, 50, 'SILVER', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    arrow(130, 96, 170, 120, CRT.amber, 2),
    label(144, 120, 'SILVER', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    arrow(288, 56, 328, 62, CRT.amber, 2),
    label(308, 50, 'SILVER', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    arrow(288, 120, 328, 96, CRT.amber, 2),
    label(314, 120, 'SILVER', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),

    // Return Asian Goods Flow (dashed cyan)
    `<path d="M387 114 L387 166 L73 166 L73 120" fill="none" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="4 3"/>`,
    arrow(73, 130, 73, 116, CRT.cyan, 1.8),
    `<rect x="136" y="158" width="188" height="15" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="0.8"/>`,
    label(230, 168, 'RETURN FLOW: ASIAN SILK, PORCELAIN & TEA', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),

    // Summary footer
    `<rect x="16" y="182" width="428" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(26, 194, 'CHINA’S HUGE ECONOMY & SILVER-BASED TAXES CREATED GLOBAL DEMAND FOR AMERICAN SILVER.', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(26, 204, 'ASIAN LUXURY GOODS FLOWED BACK TO MANILA, EUROPE, AND THE AMERICAS IN EXCHANGE.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Flow diagram of the global silver cycle linking Potosí and Mexico, Europe, Manila, and Qing China', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 3. Unit 1 — Empires Comparison Matrix
// ---------------------------------------------------------------------------
function renderEmpiresComparison() {
  const cols = [
    { name: 'QING CHINA', color: CRT.green },
    { name: 'MUGHAL INDIA', color: CRT.amber },
    { name: 'OTTOMAN', color: CRT.red },
    { name: 'MARITIME STATES', color: CRT.cyan }
  ];
  const rows = [
    [
      'GOVERNMENT',
      ['Manchu dynasty,', 'Confucian exams'],
      ['Centralized rule,', 'zamindar taxers'],
      ['Sultan + devshirme', 'bureaucracy'],
      ['Monarchies +', 'chartered cos.']
    ],
    [
      'ECONOMY',
      ['Agrarian base,', 'silk & porcelain'],
      ['Cotton textiles,', 'rich agriculture'],
      ['Agrarian taxes,', 'caravan hubs'],
      ['Mercantilism,', 'plantations']
    ],
    [
      'MILITARY',
      ['Eight Banners,', 'gunpowder armies'],
      ['Gunpowder army,', 'war elephants'],
      ['Janissary corps,', 'siege artillery'],
      ['Armed navies,', 'oceanic forts']
    ],
    [
      'TRADE',
      ['Canton System,', 'silver inflow'],
      ['Indian Ocean hub,', 'European posts'],
      ['Med–Red Sea', 'crossroads'],
      ['Global sea lanes,', 'EIC & VOC']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 82 + i * 98;
    return [
      `<rect x="${x}" y="30" width="94" height="20" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 47, 43, c.name, { fill: c.color, size: 5.8, anchor: 'middle' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 56 + r * 36;
    const cells = row.slice(1).map((lines, i) => {
      const x = 82 + i * 98;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="94" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 6, y + 12, lines[0], { fill: color, size: 5.1 }),
        label(x + 6, y + 23, lines[1], { fill: CRT.muted, size: 4.9, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="66" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(45, y + 18, row[0], { fill: CRT.green, size: 5.2, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'EMPIRES IN 1750 · QING, MUGHAL, OTTOMAN & MARITIME STATES', { fill: CRT.green, size: 9.2 }),
    colHead,
    bodyRows,
    `<rect x="12" y="204" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 217, 'LAND EMPIRES DOMINATED ASIAN PRODUCTION; EUROPEAN STATES EXPANDED VIA OCEANIC TRADE & NAVIES.', { fill: CRT.muted, size: 5.1, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Qing, Mughal, Ottoman, and European Maritime States across government, economy, military, and trade', body, '0 0 484 234');
}

// ---------------------------------------------------------------------------
// 4. Unit 1 — Estimated Share of World Manufacturing Output (~1750)
// ---------------------------------------------------------------------------
function renderGdpShare1750() {
  const data = [
    { name: 'QING CHINA', pct: 32.8, display: '~32.8%', note: 'Silk, porcelain, tea & iron', color: CRT.green },
    { name: 'MUGHAL INDIA', pct: 24.5, display: '~24.5%', note: 'World leader in cotton textiles', color: CRT.amber },
    { name: 'WESTERN EUROPE', pct: 20.5, display: '~18–23%', note: 'Growing maritime & proto-industry', color: CRT.cyan },
    { name: 'REST OF WORLD', pct: 22.2, display: '~19–24%', note: 'Ottoman, Japan, Americas, Africa', color: CRT.muted }
  ];

  const maxBarW = 230;
  const scale = maxBarW / 40; // 40% max axis

  const axis = [
    `<line x1="138" y1="42" x2="138" y2="162" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    ...[0, 10, 20, 30, 40].map((tick) => {
      const tx = 138 + tick * scale;
      return [
        `<line x1="${tx}" y1="42" x2="${tx}" y2="162" stroke="${CRT.green}" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="2 2"/>`,
        label(tx, 172, `${tick}%`, { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' })
      ].join('');
    })
  ].join('');

  const bars = data.map((d, i) => {
    const y = 46 + i * 29;
    const w = d.pct * scale;
    return [
      label(132, y + 10, d.name, { fill: d.color, size: 6.2, anchor: 'end' }),
      label(132, y + 19, d.note, { fill: CRT.muted, size: 4.3, anchor: 'end', weight: 'normal' }),
      `<rect x="138" y="${y}" width="${maxBarW}" height="21" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`,
      `<rect x="138" y="${y}" width="${w.toFixed(1)}" height="21" rx="2" fill="${d.color}" fill-opacity="0.28" stroke="${d.color}" stroke-width="1.2"/>`,
      label(138 + w + 6, y + 13.5, d.display, { fill: d.color, size: 6.4 })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'WORLD MANUFACTURING OUTPUT (~1750) · ESTIMATED SHARE', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'BAIROCH / MADDISON EST.', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),
    axis,
    bars,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(24, 194, 'CHINA & INDIA TOGETHER PRODUCED OVER HALF (~57%) OF WORLD MANUFACTURING IN 1750.', { fill: CRT.amber, size: 5.3 }),
    label(24, 204, 'WESTERN EUROPE TRAILED ASIA UNTIL STEAM POWER AND INDUSTRIALIZATION AFTER 1750.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Bar chart of estimated world manufacturing output in 1750 showing China and India leading Western Europe', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 5. Unit 1 — Horizontal Bridge Timeline (~1450 → ~1750)
// ---------------------------------------------------------------------------
function renderTimelineBridge() {
  const events = [
    { x: 46, date: '1453', title: 'OTTOMAN', sub: 'CONSTANTINOPLE', color: CRT.amber, up: true },
    { x: 118, date: '1492–1521', title: 'AMERICAS', sub: '& SILVER MINES', color: CRT.cyan, up: false },
    { x: 194, date: '1600–1602', title: 'EIC & VOC', sub: 'CHARTERED', color: CRT.cyan, up: true },
    { x: 266, date: '1603', title: 'TOKUGAWA', sub: 'SHOGUNATE', color: CRT.red, up: false },
    { x: 336, date: '1644', title: 'QING DYNASTY', sub: 'FOUNDED', color: CRT.green, up: true },
    { x: 408, date: '1750s', title: 'GLOBAL BALANCE', sub: 'PRE-INDUSTRIAL', color: CRT.amber, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 52 : 150;
    const titleY = e.up ? 61 : 159;
    const subY = e.up ? 69 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.8, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 5.2, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'HISTORICAL BRIDGE · EARLY MODERN SHIFTS (~1450 → ~1750)', { fill: CRT.green, size: 9.2 }),
    `<line x1="20" y1="104" x2="432" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="442,104 431,99 431,109" fill="${CRT.green}"/>`,
    label(436, 94, 'TO ENLIGHTENMENT', { fill: CRT.cyan, size: 4.6, anchor: 'end' }),
    label(436, 118, '& INDUSTRIAL REV. →', { fill: CRT.cyan, size: 4.6, anchor: 'end' }),
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1450–1750 BUILT GUNPOWDER LAND EMPIRES, TRANSOCEANIC SILVER NETWORKS, AND JOINT-STOCK COMPANIES.', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(24, 204, 'THESE GLOBAL CONNECTIONS SET THE STAGE FOR THE ENLIGHTENMENT, REVOLUTIONS, AND INDUSTRIALIZATION.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Horizontal bridge timeline from 1450 to 1750 showing key shifts leading into the Enlightenment and Industrial Revolution', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 6. Unit 2 — Enlightenment Thinkers Matrix
// ---------------------------------------------------------------------------
function renderEnlightenmentMatrix() {
  const cols = [
    { name: 'THINKER', x: 12, w: 86, color: CRT.green },
    { name: 'CORE IDEA', x: 102, w: 124, color: CRT.cyan },
    { name: 'GOV / ECONOMY VIEW', x: 230, w: 124, color: CRT.amber },
    { name: 'LEGACY', x: 358, w: 114, color: CRT.green }
  ];

  const rows = [
    {
      name: 'HOBBES',
      sub: '1651 · Leviathan',
      color: CRT.red,
      idea: ['Selfish human nature;', 'life is "nasty & brutish"'],
      gov: ['Absolute sovereign keeps', 'order via social contract'],
      legacy: ['Early social contract;', 'strong state authority']
    },
    {
      name: 'LOCKE',
      sub: '1689 · Two Treatises',
      color: CRT.cyan,
      idea: ['Natural rights: life,', 'liberty, and property'],
      gov: ['Gov by consent; right', 'to overthrow tyranny'],
      legacy: ['U.S. Declaration &', 'liberal democracy']
    },
    {
      name: 'MONTESQUIEU',
      sub: '1748 · Spirit of Laws',
      color: CRT.amber,
      idea: ['Concentrated power', 'inevitably corrupts'],
      gov: ['Separation of powers:', 'leg., exec., judicial'],
      legacy: ['Checks & balances in', 'modern constitutions']
    },
    {
      name: 'ROUSSEAU',
      sub: '1762 · Social Contract',
      color: CRT.green,
      idea: ['Society corrupts;', 'rule by "general will"'],
      gov: ['Popular sovereignty &', 'direct civic democracy'],
      legacy: ['French Revolution &', 'civic nationalism']
    },
    {
      name: 'VOLTAIRE',
      sub: '1759 · Candide',
      color: CRT.cyan,
      idea: ['Reason over dogma;', 'anti-censorship'],
      gov: ['Free speech, religious', 'toleration, rule of law'],
      legacy: ['First Amendment &', 'secular civil rights']
    },
    {
      name: 'ADAM SMITH',
      sub: '1776 · Wealth of Nations',
      color: CRT.amber,
      idea: ['Division of labor &', '"invisible hand"'],
      gov: ['Laissez-faire markets', 'over mercantilism'],
      legacy: ['Modern capitalism &', 'free-trade economics']
    },
    {
      name: 'WOLLSTONECRAFT',
      sub: '1792 · Rights of Woman',
      color: CRT.red,
      idea: ['Women share equal', 'capacity for reason'],
      gov: ['Equal education &', 'civic rights for women'],
      legacy: ['Foundational text of', 'modern feminism']
    }
  ];

  const colHead = cols.map((c) => [
    `<rect x="${c.x}" y="28" width="${c.w}" height="17" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + c.w / 2, 39.5, c.name, { fill: c.color, size: 5.5, anchor: 'middle' })
  ].join('')).join('');

  const bodyRows = rows.map((r, i) => {
    const y = 49 + i * 28;
    return [
      `<rect x="12" y="${y}" width="86" height="25" rx="2.5" fill="${CRT.panel}" stroke="${r.color}" stroke-width="0.9"/>`,
      label(55, y + 10.5, r.name, { fill: r.color, size: 5.1, anchor: 'middle' }),
      label(55, y + 19.5, r.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
      `<rect x="102" y="${y}" width="124" height="25" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(107, y + 10.5, r.idea[0], { fill: CRT.cyan, size: 4.7 }),
      label(107, y + 19.5, r.idea[1], { fill: CRT.muted, size: 4.6, weight: 'normal' }),
      `<rect x="230" y="${y}" width="124" height="25" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(235, y + 10.5, r.gov[0], { fill: CRT.amber, size: 4.7 }),
      label(235, y + 19.5, r.gov[1], { fill: CRT.muted, size: 4.6, weight: 'normal' }),
      `<rect x="358" y="${y}" width="114" height="25" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(363, y + 10.5, r.legacy[0], { fill: CRT.green, size: 4.7 }),
      label(363, y + 19.5, r.legacy[1], { fill: CRT.muted, size: 4.6, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ENLIGHTENMENT THINKERS · CORE IDEAS, GOV/ECONOMY & LEGACY', { fill: CRT.green, size: 8.8 }),
    colHead,
    bodyRows,
    `<rect x="12" y="248" width="460" height="19" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 260, 'ENLIGHTENMENT DEBATES CHALLENGED DIVINE-RIGHT MONARCHY, MERCANTILISM & LEGAL INEQUALITY.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Enlightenment thinkers Hobbes, Locke, Montesquieu, Rousseau, Voltaire, Adam Smith, and Mary Wollstonecraft', body, '0 0 484 276');
}

// ---------------------------------------------------------------------------
// 7. Unit 2 — France's Three Estates Chart (1789)
// ---------------------------------------------------------------------------
function renderThreeEstatesChart() {
  const estates = [
    {
      name: '1ST ESTATE',
      sub: 'CLERGY (~130K)',
      metrics: [
        { label: '~0.5%', val: 0.5, color: CRT.cyan },
        { label: '~10%', val: 10, color: CRT.amber },
        { label: '~0%', val: 0, color: CRT.red }
      ]
    },
    {
      name: '2ND ESTATE',
      sub: 'NOBILITY (~350K)',
      metrics: [
        { label: '~1.5%', val: 1.5, color: CRT.cyan },
        { label: '~25%', val: 25, color: CRT.amber },
        { label: '~0%', val: 0, color: CRT.red }
      ]
    },
    {
      name: '3RD ESTATE',
      sub: 'COMMONERS (~27M)',
      metrics: [
        { label: '~98%', val: 98, color: CRT.cyan },
        { label: '~65%', val: 65, color: CRT.amber },
        { label: '~100%', val: 100, color: CRT.red }
      ]
    }
  ];

  const x0 = 128;
  const maxW = 280;
  const scale = maxW / 100;

  const grid = [
    `<line x1="${x0}" y1="40" x2="${x0}" y2="176" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    ...[0, 25, 50, 75, 100].map((tick) => {
      const tx = x0 + tick * scale;
      return [
        `<line x1="${tx}" y1="40" x2="${tx}" y2="176" stroke="${CRT.green}" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="2 2"/>`,
        label(tx, 185, `${tick}%`, { fill: CRT.muted, size: 5.2, anchor: 'middle', weight: 'normal' })
      ].join('');
    })
  ].join('');

  const groups = estates.map((e, gi) => {
    const gy = 44 + gi * 45;
    const bars = e.metrics.map((m, mi) => {
      const by = gy + mi * 12;
      const w = Math.max(m.val * scale, m.val > 0 ? 3 : 0);
      return [
        `<rect x="${x0}" y="${by}" width="${maxW}" height="9.5" rx="1.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.6"/>`,
        w > 0 ? `<rect x="${x0}" y="${by}" width="${w.toFixed(1)}" height="9.5" rx="1.5" fill="${m.color}" fill-opacity="0.32" stroke="${m.color}" stroke-width="1.1"/>` : '',
        label(x0 + w + 5, by + 7.5, m.label, { fill: m.color, size: 5.4 })
      ].join('');
    }).join('');
    return [
      label(122, gy + 14, e.name, { fill: CRT.green, size: 6.2, anchor: 'end' }),
      label(122, gy + 24, e.sub, { fill: CRT.muted, size: 4.5, anchor: 'end', weight: 'normal' }),
      bars
    ].join('');
  }).join('');

  const body = [
    label(14, 18, "FRANCE'S THREE ESTATES (1789) · POPULATION, LAND & DIRECT TAXES", { fill: CRT.green, size: 8.6 }),
    // Legend
    `<rect x="14" y="25" width="7" height="7" rx="1" fill="${CRT.cyan}" fill-opacity="0.4" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(24, 31, '% POPULATION', { fill: CRT.cyan, size: 5, weight: 'normal' }),
    `<rect x="114" y="25" width="7" height="7" rx="1" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(124, 31, '% LAND OWNED', { fill: CRT.amber, size: 5, weight: 'normal' }),
    `<rect x="218" y="25" width="7" height="7" rx="1" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1"/>`,
    label(228, 31, '% DIRECT TAXES PAID (TAILLE)', { fill: CRT.red, size: 5, weight: 'normal' }),
    grid,
    groups,
    `<rect x="14" y="194" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(24, 206, 'THE 3RD ESTATE (98% OF PEOPLE) PAID ~100% OF DIRECT TAXES WHILE CLERGY & NOBILITY WERE EXEMPT.', { fill: CRT.red, size: 4.9 }),
    label(24, 216, 'THIS FISCAL & LEGAL INEQUALITY SPARKED THE 1789 ESTATES-GENERAL CRISIS AND REVOLUTION.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame("Grouped bar chart of France's Three Estates in 1789 comparing population, land ownership, and direct taxes paid", body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 8. Unit 2 — Interconnected Atlantic Revolutions Map (1776–1804)
// ---------------------------------------------------------------------------
function renderAtlanticRevsMap() {
  const land = [
    // Eastern North America
    'M22 46 L118 42 L138 66 L110 98 L82 114 L46 112 L24 88 Z',
    // Caribbean / Saint-Domingue
    'M106 128 L138 126 L142 138 L108 140 Z',
    // Northern South America
    'M114 156 L170 152 L182 192 L132 196 L112 174 Z',
    // Western Europe / France
    'M314 48 L384 44 L394 84 L350 96 L316 86 Z',
    // Britain
    'M296 42 L310 42 L312 60 L296 60 Z',
    // West Africa
    'M318 128 L388 124 L396 184 L344 188 L314 158 Z'
  ];

  const body = [
    label(14, 18, 'INTERCONNECTED ATLANTIC REVOLUTIONS · IDEAS, TRADE & TROOPS', { fill: CRT.green, size: 8.6 }),
    label(446, 18, '1776 – 1804', { fill: CRT.cyan, size: 6.4, anchor: 'end' }),
    ...land.map((d) => `<path d="${d}" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.greenDim}" stroke-width="1.2"/>`),

    // Nodes
    `<circle cx="96" cy="82" r="5" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
    label(60, 68, 'U.S. (1776)', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(60, 77, 'DECLARATION', { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' }),

    `<circle cx="348" cy="72" r="5" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(364, 58, 'FRANCE (1789)', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    label(364, 67, 'RIGHTS OF MAN', { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' }),

    `<circle cx="126" cy="133" r="5" fill="${CRT.green}" fill-opacity="0.35" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(72, 134, 'HAITI (1791–1804)', { fill: CRT.green, size: 6.2, anchor: 'middle' }),
    label(72, 143, 'SAINT-DOMINGUE', { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' }),

    `<circle cx="342" cy="154" r="4" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(354, 168, 'WEST AFRICA', { fill: CRT.red, size: 5.5, anchor: 'middle' }),

    // Atlantic Circulation Arrows (Ideas, Troops, Trade)
    // Europe -> US (Enlightenment & French troops)
    `<path d="M336 66 Q220 34 106 76" fill="none" stroke="${CRT.cyan}" stroke-width="1.5" stroke-dasharray="4 3"/>`,
    arrow(116, 72, 102, 77, CRT.cyan, 1.6),
    `<rect x="166" y="40" width="112" height="13" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="0.7"/>`,
    label(222, 49, 'ENLIGHTENMENT IDEAS & TROOPS', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),

    // US -> France (Revolutionary model & French debt)
    `<path d="M104 88 Q220 106 340 78" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    arrow(328, 81, 342, 77, CRT.amber, 1.7),
    `<rect x="166" y="92" width="112" height="13" rx="2" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="0.7"/>`,
    label(222, 101, 'REPUBLICAN MODEL & WAR DEBT', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),

    // France <-> Haiti (Rights of Man & Sugar/Coffee)
    `<path d="M342 82 Q244 126 134 132" fill="none" stroke="${CRT.green}" stroke-width="1.6"/>`,
    arrow(146, 131, 132, 132, CRT.green, 1.7),
    `<rect x="184" y="114" width="114" height="13" rx="2" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="0.7"/>`,
    label(241, 123, '1789 RIGHTS ↔ SUGAR & COFFEE', { fill: CRT.green, size: 4.5, anchor: 'middle' }),

    // West Africa -> Haiti (Slave trade)
    `<path d="M336 154 Q236 168 134 138" fill="none" stroke="${CRT.red}" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    arrow(146, 142, 132, 137, CRT.red, 1.6),
    `<rect x="182" y="154" width="116" height="13" rx="2" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="0.7"/>`,
    label(240, 163, 'TRANSATLANTIC SLAVE TRADE', { fill: CRT.red, size: 4.6, anchor: 'middle' }),

    // Footer
    `<rect x="14" y="204" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 216, 'ATLANTIC REVOLUTIONS WERE LINKED BY PRINTED RIGHTS, COLONIAL TRADE, WAR DEBT & ENSLAVED LABOR.', { fill: CRT.green, size: 4.8 }),
    label(24, 226, 'FRENCH AID TO THE U.S. DEEPENED FRANCE’S DEBT; 1789 IDEALS HELPED IGNITE HAITI’S 1791 REVOLT.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Schematic Atlantic map linking the American (1776), French (1789), and Haitian (1791) revolutions via ideas, trade, and troops', body, '0 0 460 242');
}

// ---------------------------------------------------------------------------
// 9. Unit 2 — Napoleon's Europe & Congress of Vienna (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderNapoleonEuropeMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();

  if (tier === 'standard') {
    // Simple "before & after" territorial map (1812 Peak vs 1815 Congress of Vienna) — NO battlefield arrows
    const drawMiniEurope = (ox, oy) => {
      const shapes = [
        // Britain
        `M${ox + 18} ${oy + 28} L${ox + 32} ${oy + 24} L${ox + 34} ${oy + 46} L${ox + 18} ${oy + 48} Z`,
        // Iberia
        `M${ox + 14} ${oy + 86} L${ox + 44} ${oy + 84} L${ox + 42} ${oy + 114} L${ox + 12} ${oy + 112} Z`,
        // France
        `M${ox + 36} ${oy + 54} L${ox + 70} ${oy + 50} L${ox + 72} ${oy + 86} L${ox + 38} ${oy + 86} Z`,
        // Central Europe (Rhine / Germany / Prussia / Austria)
        `M${ox + 70} ${oy + 42} L${ox + 132} ${oy + 40} L${ox + 136} ${oy + 84} L${ox + 72} ${oy + 84} Z`,
        // Italy
        `M${ox + 74} ${oy + 86} L${ox + 96} ${oy + 86} L${ox + 106} ${oy + 118} L${ox + 88} ${oy + 118} Z`,
        // Russia
        `M${ox + 136} ${oy + 22} L${ox + 196} ${oy + 22} L${ox + 196} ${oy + 98} L${ox + 136} ${oy + 98} Z`
      ];
      return shapes.map((d) => `<path d="${d}" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="1"/>`).join('');
    };

    const body = [
      label(14, 18, "NAPOLEON'S EMPIRE (1812) vs. CONGRESS OF VIENNA (1815)", { fill: CRT.green, size: 8.8 }),
      label(446, 18, 'BEFORE & AFTER', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

      // Left Panel: 1812 Peak Empire
      `<rect x="14" y="28" width="210" height="154" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
      label(119, 41, '1812 · NAPOLEON PEAK EMPIRE', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
      drawMiniEurope(18, 44),
      // French Empire + Satellite states highlight
      `<path d="M54 98 L88 94 L90 130 L56 130 Z" fill="${CRT.amber}" fill-opacity="0.34" stroke="${CRT.amber}" stroke-width="1.3"/>`,
      `<path d="M88 86 L142 84 L144 128 L90 128 Z" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
      `<path d="M32 130 L62 128 L60 158 L30 156 Z" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
      `<path d="M92 130 L114 130 L124 162 L106 162 Z" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1"/>`,
      label(42, 82, 'BRITAIN', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
      label(73, 114, 'FRENCH', { fill: CRT.amber, size: 5, anchor: 'middle' }),
      label(73, 122, 'EMPIRE', { fill: CRT.amber, size: 5, anchor: 'middle' }),
      label(118, 108, 'RHINE /', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
      label(118, 116, 'WARSAW', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
      label(184, 104, 'RUSSIA', { fill: CRT.green, size: 5.2, anchor: 'middle' }),

      // Right Panel: 1815 Congress of Vienna
      `<rect x="236" y="28" width="210" height="154" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
      label(341, 41, '1815 · CONGRESS OF VIENNA', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
      drawMiniEurope(240, 44),
      `<path d="M276 98 L310 94 L312 130 L278 130 Z" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.2"/>`,
      `<path d="M310 86 L346 84 L346 112 L312 112 Z" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1"/>`,
      `<path d="M312 112 L368 112 L368 130 L312 130 Z" fill="${CRT.cyan}" fill-opacity="0.24" stroke="${CRT.cyan}" stroke-width="1"/>`,
      label(295, 116, 'FRANCE', { fill: CRT.green, size: 5, anchor: 'middle' }),
      label(295, 124, '(1790)', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
      label(329, 99, 'PRUSSIA', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
      label(340, 123, 'AUSTRIA', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
      label(406, 104, 'RUSSIA', { fill: CRT.green, size: 5.2, anchor: 'middle' }),

      // Footer
      `<rect x="14" y="190" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      label(24, 202, '1812: NAPOLEON CONTROLLED MOST OF CONTINENTAL EUROPE VIA ANNEXATIONS & SATELLITE STATES.', { fill: CRT.amber, size: 4.8 }),
      label(24, 212, '1815: CONGRESS OF VIENNA RESTORED FRENCH BORDERS & BUILT A CONSERVATIVE BALANCE OF POWER.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
    ].join('');

    return frame('Before and after map comparing Napoleon peak empire in 1812 with the Congress of Vienna redraw in 1815', body, '0 0 460 228');
  }

  // Shared Europe campaign map base for 'honors' and 'advanced'
  const isAdvanced = tier === 'advanced';
  const europeBase = [
    // Britain
    'M48 44 L78 40 L84 78 L46 82 Z',
    // Iberia
    'M34 134 L94 130 L90 176 L32 174 Z',
    // France
    'M94 86 L154 80 L158 134 L96 134 Z',
    // Belgium / Netherlands
    'M130 68 L158 66 L160 84 L132 84 Z',
    // German states / Prussia
    'M158 58 L246 54 L250 106 L158 106 Z',
    // Austrian Empire
    'M192 106 L274 104 L276 136 L194 136 Z',
    // Italy
    'M158 134 L196 134 L214 178 L184 178 Z',
    // Russia
    'M274 34 L434 34 L434 148 L274 148 Z'
  ];

  const turningPoints = [
    // Trafalgar (1805)
    `<circle cx="44" cy="176" r="4.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(44, 190, 'TRAFALGAR (1805)', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    // Austerlitz (1805)
    `<circle cx="228" cy="116" r="4.5" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(228, 130, 'AUSTERLITZ (1805)', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    // Waterloo (1815)
    `<circle cx="144" cy="76" r="4.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(144, 60, 'WATERLOO (1815)', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    // 1812 Russian Campaign (Moscow)
    `<circle cx="378" cy="74" r="4.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(378, 63, 'MOSCOW (1812)', { fill: CRT.red, size: 5.2, anchor: 'middle' })
  ];

  const campaignArrows = [
    // Austerlitz advance
    arrow(156, 108, 222, 115, CRT.amber, 1.8),
    // 1812 Russian campaign advance
    arrow(248, 86, 372, 74, CRT.red, 2),
    label(310, 74, '1812 INVASION', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    // 1812 Retreat
    `<path d="M376 80 L256 96" fill="none" stroke="${CRT.amber}" stroke-width="1.6" stroke-dasharray="4 3"/>`,
    arrow(266, 94, 252, 96, CRT.amber, 1.6)
  ];

  const advancedOverlays = isAdvanced ? [
    // Continental System blockade ring around Britain & coast
    `<ellipse cx="66" cy="62" rx="34" ry="28" fill="none" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    `<path d="M98 62 L134 62 L134 128 L94 128" fill="none" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    `<rect x="14" y="92" width="76" height="22" rx="2.5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="0.8"/>`,
    label(52, 101, 'CONTINENTAL SYSTEM', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
    label(52, 110, 'ANTI-BRITISH BLOCKADE', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    // Alliance shift labels
    `<rect x="180" y="38" width="96" height="21" rx="2.5" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="0.8"/>`,
    label(228, 47, 'ALLIANCE SHIFTS:', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(228, 55, '1807 TILSIT → 1813 COALITION', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    // Grande Armee troop loss callout
    `<rect x="296" y="100" width="132" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(362, 111, 'GRANDE ARMÉE LOSSES (1812)', { fill: CRT.red, size: 4.7, anchor: 'middle' }),
    label(362, 122, '~600,000 → ~100,000 SURVIVORS', { fill: CRT.amber, size: 4.7, anchor: 'middle' })
  ] : [];

  const title = isAdvanced
    ? "NAPOLEON'S CAMPAIGNS · CONTINENTAL SYSTEM, ALLIANCES & 1812 LOSSES"
    : "NAPOLEON'S CAMPAIGNS · 4 KEY TURNING POINTS (1805–1815)";

  const footerText1 = isAdvanced
    ? 'CONTINENTAL SYSTEM STRAINED ALLIANCES; 1812 RUSSIAN RETREAT COST ~500,000 GRANDE ARMÉE TROOPS.'
    : 'TRAFALGAR BLOCKED INVASION OF BRITAIN; AUSTERLITZ SECURED CENTRAL EUROPE UNTIL 1812 & WATERLOO.';
  const footerText2 = isAdvanced
    ? 'PRUSSIA, AUSTRIA & RUSSIA SHIFTED INTO THE 6TH COALITION, ENDING AT WATERLOO & VIENNA (1815).'
    : '1812 OVEREXTENSION IN RUSSIA & THE 1815 COALITION DEFEAT LED TO THE CONGRESS OF VIENNA.';

  const body = [
    label(14, 18, title, { fill: CRT.green, size: 8.4 }),
    label(446, 18, isAdvanced ? 'ADVANCED' : 'HONORS', { fill: CRT.cyan, size: 6, anchor: 'end' }),
    ...europeBase.map((d) => `<path d="${d}" fill="${CRT.green}" fill-opacity="0.09" stroke="${CRT.greenDim}" stroke-width="1.1"/>`),
    label(66, 62, 'BRITAIN', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(125, 112, 'FRANCE', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(204, 82, 'GERMANY / PRUSSIA', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(360, 140, 'RUSSIAN EMPIRE', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),
    ...campaignArrows,
    ...turningPoints,
    ...advancedOverlays,
    `<rect x="14" y="196" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, footerText1, { fill: isAdvanced ? CRT.red : CRT.amber, size: 4.8 }),
    label(24, 218, footerText2, { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame(`Napoleon Europe campaign map (${tier} track)`, body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 10. Unit 2 — Political Cartoon Analysis: "The Three Estates"
// ---------------------------------------------------------------------------
function renderPoliticalCartoon() {
  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · "THE THREE ESTATES" (1789)', { fill: CRT.green, size: 8.8 }),
    label(446, 18, 'PRIMARY SOURCE SATIRE', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

    // Ground line
    `<line x1="24" y1="168" x2="436" y2="168" stroke="${CRT.greenDim}" stroke-width="1.5"/>`,

    // Burdened 3rd Estate peasant (stooped figure on hands/knees)
    `<circle cx="176" cy="126" r="10" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(176, 129, '3RD', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    `<path d="M186 128 L256 128 L264 148 L190 148 Z" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1.6"/>`,
    // Arms & legs supporting weight
    `<line x1="194" y1="148" x2="184" y2="168" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<line x1="254" y1="148" x2="262" y2="168" stroke="${CRT.green}" stroke-width="2.2"/>`,
    // Hoe / tool
    `<line x1="164" y1="138" x2="144" y2="168" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    `<line x1="138" y1="168" x2="152" y2="168" stroke="${CRT.amber}" stroke-width="2"/>`,

    // Saddle platform on peasant's back
    `<rect x="192" y="114" width="66" height="12" rx="2" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(225, 122.5, 'TAX & DUES', { fill: CRT.amber, size: 5, anchor: 'middle' }),

    // 1st Estate (Clergy) sitting on left of saddle
    `<rect x="194" y="76" width="26" height="38" rx="3" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    `<circle cx="207" cy="66" r="8" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    `<polygon points="200,59 207,46 214,59" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(207, 98, '1ST', { fill: CRT.cyan, size: 6, anchor: 'middle' }),

    // 2nd Estate (Nobility) sitting on right of saddle
    `<rect x="228" y="74" width="28" height="40" rx="3" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<circle cx="242" cy="64" r="8" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<path d="M232 57 L254 57 L249 51 L237 51 Z" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(242, 98, '2ND', { fill: CRT.red, size: 6, anchor: 'middle' }),

    // Callout boxes & leader lines
    // Left top: Clergy
    `<rect x="18" y="34" width="144" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(24, 46, '1ST ESTATE (CLERGY)', { fill: CRT.cyan, size: 5.4 }),
    label(24, 56, '0% DIRECT TAX · CHURCH TITHE', { fill: CRT.muted, size: 4.5, weight: 'normal' }),
    label(24, 64, '1 VOTE IN ESTATES-GENERAL', { fill: CRT.cyan, size: 4.4 }),
    `<line x1="162" y1="54" x2="198" y2="64" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Right top: Nobility
    `<rect x="298" y="34" width="144" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(304, 46, '2ND ESTATE (NOBILITY)', { fill: CRT.red, size: 5.4 }),
    label(304, 56, '0% DIRECT TAX · FEUDAL DUES', { fill: CRT.muted, size: 4.5, weight: 'normal' }),
    label(304, 64, '1 VOTE IN ESTATES-GENERAL', { fill: CRT.red, size: 4.4 }),
    `<line x1="298" y1="54" x2="252" y2="64" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Left bottom: Tax burden
    `<rect x="18" y="88" width="134" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(24, 100, 'CRUSHING TAX BURDEN', { fill: CRT.amber, size: 5.3 }),
    label(24, 110, 'TAILLE (LAND), GABELLE (SALT),', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 118, 'CORVÉE (UNPAID ROAD LABOR)', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<line x1="152" y1="110" x2="190" y2="119" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Right bottom: Estates-General imbalance
    `<rect x="298" y="92" width="144" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(304, 104, 'ESTATES-GENERAL IMBALANCE', { fill: CRT.green, size: 5.1 }),
    label(304, 114, '2 VOTES (1ST+2ND) ALWAYS', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(304, 122, 'OUTVOTED 98% (3RD ESTATE)', { fill: CRT.green, size: 4.4 }),
    `<line x1="298" y1="112" x2="262" y2="132" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Footer
    `<rect x="14" y="180" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 192, 'SATIRE MESSAGE: CLERGY & NOBILITY LIVED OFF FEUDAL PRIVILEGES CARRIED BY THE 3RD ESTATE.', { fill: CRT.green, size: 4.9 }),
    label(24, 202, 'WHEN LOUIS XVI CALLED THE ESTATES-GENERAL (1789), THE 3RD ESTATE BROKE AWAY AS THE NATIONAL ASSEMBLY.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Retro-OS SVG political cartoon analysis of the Three Estates showing Clergy and Nobility riding on the burdened Third Estate', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 11. Unit 2 — Horizontal Timeline (1651 → 1815)
// ---------------------------------------------------------------------------
function renderUnit2Timeline() {
  const events = [
    { x: 42, date: '1651', title: 'LEVIATHAN', sub: 'HOBBES', color: CRT.red, up: true },
    { x: 112, date: '1689', title: 'TWO TREATISES', sub: 'LOCKE', color: CRT.cyan, up: false },
    { x: 188, date: '1776', title: 'DECLARATION /', sub: 'WEALTH OF NATIONS', color: CRT.amber, up: true },
    { x: 266, date: '1789', title: 'BASTILLE &', sub: 'RIGHTS OF MAN', color: CRT.green, up: false },
    { x: 344, date: '1791–1804', title: 'HAITIAN', sub: 'REVOLUTION', color: CRT.cyan, up: true },
    { x: 416, date: '1815', title: 'WATERLOO &', sub: 'CONGRESS OF VIENNA', color: CRT.amber, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.7, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 5, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ENLIGHTENMENT & ATLANTIC REVOLUTIONS TIMELINE · 1651 → 1815', { fill: CRT.green, size: 8.8 }),
    `<line x1="20" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'FROM 17TH-CENTURY SOCIAL CONTRACT THEORY TO 18TH-CENTURY REVOLUTIONS IN THE U.S., FRANCE & HAITI.', { fill: CRT.muted, size: 4.7, weight: 'normal' }),
    label(24, 204, 'NAPOLEON’S DEFEAT AT WATERLOO (1815) LED TO THE CONGRESS OF VIENNA’S CONSERVATIVE SETTLEMENT.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline from 1651 Leviathan to 1815 Waterloo and Congress of Vienna', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 12. Unit 2 — Atlantic Revolutions Comparison Matrix
// ---------------------------------------------------------------------------
function renderRevComparison() {
  const cols = [
    { name: 'AMERICAN (1776)', color: CRT.cyan },
    { name: 'FRENCH (1789)', color: CRT.amber },
    { name: 'HAITIAN (1791)', color: CRT.green }
  ];

  const rows = [
    [
      'CAUSES',
      ['Taxation without', 'representation; Locke'],
      ['3rd Estate taxes,', 'debt & food crisis'],
      ['Brutal slavery,', 'racial caste system']
    ],
    [
      'LEADERS / GROUPS',
      ['Colonial elites,', 'Continental Congress'],
      ['Bourgeoisie, urban', 'sans-culottes, Jacobins'],
      ['Toussaint Louverture,', 'enslaved majority']
    ],
    [
      'SOCIAL / SLAVERY',
      ['Kept slavery intact;', 'limited to white men'],
      ['Ended feudalism;', 'abolished slavery (1794)'],
      ['Permanent abolition;', '1st Black republic']
    ],
    [
      'GLOBAL IMPACT',
      ['Inspired constitutional', 'republics worldwide'],
      ['Spread nationalism &', 'human rights ideals'],
      ['Shook slave empires;', 'inspired abolitionists']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 96 + i * 126;
    return [
      `<rect x="${x}" y="30" width="122" height="19" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 61, 42.5, c.name, { fill: c.color, size: 5.8, anchor: 'middle' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 55 + r * 36;
    const cells = row.slice(1).map((lines, i) => {
      const x = 96 + i * 126;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="122" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 6, y + 12, lines[0], { fill: color, size: 5.1 }),
        label(x + 6, y + 23, lines[1], { fill: CRT.muted, size: 4.9, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="80" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(52, y + 18, row[0], { fill: CRT.green, size: 5, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ATLANTIC REVOLUTIONS COMPARISON · AMERICAN vs. FRENCH vs. HAITIAN', { fill: CRT.green, size: 8.8 }),
    colHead,
    bodyRows,
    `<rect x="12" y="202" width="458" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 216, 'ALL THREE APPEALED TO NATURAL RIGHTS, YET ONLY HAITI IMMEDIATELY ENDED SLAVERY & COLONIAL RULE.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of American, French, and Haitian Revolutions across causes, leaders, social and slavery outcomes, and global impact', body, '0 0 484 234');
}

// ---------------------------------------------------------------------------
// 13. Unit 2 — Saint-Domingue (Haiti) 1789 Sugar, Coffee & Demographics
// ---------------------------------------------------------------------------
function renderHaitiSugarStats() {
  const demo = [
    { name: 'ENSLAVED AFRICANS', count: '~500,000', pct: 88, color: CRT.red },
    { name: 'WHITES (PLANTERS/POOR)', count: '~40,000', pct: 7, color: CRT.cyan },
    { name: 'GENS DE COULEUR LIBRES', count: '~28,000', pct: 5, color: CRT.amber }
  ];

  const output = [
    { name: 'COFFEE', pct: 60, display: '~60%', note: "of Europe's supply", color: CRT.amber },
    { name: 'SUGAR', pct: 40, display: '~40%', note: "of Europe's supply", color: CRT.green }
  ];

  const demoBars = demo.map((d, i) => {
    const y = 62 + i * 38;
    const w = (d.pct / 100) * 196;
    return [
      label(24, y, d.name, { fill: d.color, size: 5.2 }),
      label(220, y, `${d.count} (${d.pct}%)`, { fill: d.color, size: 5, anchor: 'end' }),
      `<rect x="24" y="${y + 5}" width="196" height="14" rx="2" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`,
      `<rect x="24" y="${y + 5}" width="${w.toFixed(1)}" height="14" rx="2" fill="${d.color}" fill-opacity="0.32" stroke="${d.color}" stroke-width="1.1"/>`
    ].join('');
  }).join('');

  const outputBars = output.map((o, i) => {
    const y = 64 + i * 52;
    const w = (o.pct / 100) * 176;
    return [
      label(250, y, o.name, { fill: o.color, size: 6 }),
      label(426, y, o.display, { fill: o.color, size: 6.4, anchor: 'end' }),
      `<rect x="250" y="${y + 6}" width="176" height="18" rx="2" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`,
      `<rect x="250" y="${y + 6}" width="${w.toFixed(1)}" height="18" rx="2" fill="${o.color}" fill-opacity="0.32" stroke="${o.color}" stroke-width="1.2"/>`,
      label(250, y + 34, o.note.toUpperCase(), { fill: CRT.muted, size: 4.8, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'SAINT-DOMINGUE (HAITI) IN 1789 · DEMOGRAPHICS & GLOBAL EXPORTS', { fill: CRT.green, size: 8.6 }),
    // Left Panel: Demographics
    `<rect x="14" y="30" width="216" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(122, 44, '1789 POPULATION (~568,000)', { fill: CRT.red, size: 6, anchor: 'middle' }),
    demoBars,
    // Right Panel: Sugar & Coffee Share
    `<rect x="240" y="30" width="206" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(343, 44, 'SHARE OF EUROPEAN IMPORTS', { fill: CRT.amber, size: 6, anchor: 'middle' }),
    outputBars,
    label(343, 170, '"PEARL OF THE ANTILLES"', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    // Footer
    `<rect x="14" y="188" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 200, '88% ENSLAVED POPULATION PRODUCED ~40% OF EUROPE’S SUGAR & ~60% OF ITS COFFEE IN 1789.', { fill: CRT.amber, size: 4.9 }),
    label(24, 210, 'EXTREME PLANTATION VIOLENCE & RACIAL DIVISIONS FUELED THE 1791–1804 HAITIAN REVOLUTION.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame("Data chart of Saint-Domingue's 1789 demographics and share of Europe's sugar and coffee imports", body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 14. Unit 3 — Colonial Latin America Casta Social Hierarchy Pyramid
// ---------------------------------------------------------------------------
function renderCastaPyramid() {
  const tiers = [
    {
      name: 'PENINSULARES',
      sub: 'Spanish-born elites',
      pop: '<1% POP',
      power: 'Top viceroys, bishops & royal judges',
      y: 34,
      h: 32,
      topW: 44,
      botW: 94,
      color: CRT.red
    },
    {
      name: 'CREOLES',
      sub: 'American-born Spanish',
      pop: '~15% POP',
      power: 'Owned land/mines; barred from top offices',
      y: 69,
      h: 34,
      topW: 98,
      botW: 148,
      color: CRT.amber
    },
    {
      name: 'MESTIZOS & MULATTOS',
      sub: 'Mixed ancestry',
      pop: '~28% POP',
      power: 'Artisans, overseers, small merchants, soldiers',
      y: 106,
      h: 34,
      topW: 152,
      botW: 202,
      color: CRT.cyan
    },
    {
      name: 'INDIGENOUS & ENSLAVED',
      sub: 'Natives & Africans',
      pop: '~56% POP',
      power: 'Tribute, mita forced labor & plantation slavery',
      y: 143,
      h: 36,
      topW: 206,
      botW: 258,
      color: CRT.green
    }
  ];

  const cx = 142;
  const shapes = tiers.map((t) => {
    const x1t = cx - t.topW / 2;
    const x2t = cx + t.topW / 2;
    const x1b = cx - t.botW / 2;
    const x2b = cx + t.botW / 2;
    const yb = t.y + t.h;
    const pts = `${x1t},${t.y} ${x2t},${t.y} ${x2b},${yb} ${x1b},${yb}`;
    const midY = t.y + t.h / 2;

    // Right-side callout card
    const cardX = 286;
    const cardW = 160;
    const lineStartX = x2b - (t.botW - t.topW) * 0.25;

    return [
      `<polygon points="${pts}" fill="${t.color}" fill-opacity="0.22" stroke="${t.color}" stroke-width="1.3"/>`,
      label(cx, midY - 1, t.name, { fill: t.color, size: 5.5, anchor: 'middle' }),
      label(cx, midY + 8, t.sub.toUpperCase(), { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' }),
      `<line x1="${lineStartX.toFixed(1)}" y1="${midY}" x2="${cardX}" y2="${midY}" stroke="${t.color}" stroke-width="1" stroke-dasharray="3 2"/>`,
      `<circle cx="${cardX}" cy="${midY}" r="2.2" fill="${t.color}"/>`,
      `<rect x="${cardX}" y="${t.y + 1}" width="${cardW}" height="${t.h - 2}" rx="3" fill="${CRT.panel}" stroke="${t.color}" stroke-width="0.9"/>`,
      label(cardX + 6, t.y + 11, `${t.name} · ${t.pop}`, { fill: t.color, size: 4.8 }),
      label(cardX + 6, t.y + 22, t.power.toUpperCase(), { fill: CRT.muted, size: 4.2, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'COLONIAL CASTA HIERARCHY · POWER vs. POPULATION (~1800)', { fill: CRT.green, size: 8.6 }),
    label(446, 18, 'SOCIAL PYRAMID', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),
    shapes,
    `<rect x="14" y="188" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 200, 'CREOLES RESENTED PENINSULARE MONOPOLY ON ROYAL OFFICE, YET FEARED REVOLTS FROM BELOW.', { fill: CRT.amber, size: 4.8 }),
    label(24, 210, 'NAPOLEON’S 1808 INVASION OF SPAIN SHATTERED IMPERIAL AUTHORITY & TRIGGERED INDEPENDENCE.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Social hierarchy pyramid of colonial Latin America showing Peninsulares, Creoles, Mestizos and Mulattos, and Indigenous and Enslaved Peoples', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 15. Unit 3 — Latin American Independence Campaigns & Splits Map (1810–1824)
// ---------------------------------------------------------------------------
function renderLatamIndependenceMap() {
  const land = [
    // Mexico & Central America
    'M48 36 L102 36 L112 60 L92 78 L114 96 L108 106 L86 92 L68 76 L52 54 Z',
    // South America
    'M114 102 L156 96 L202 114 L228 140 L214 176 L180 202 L162 222 L144 222 L138 186 L124 152 L112 122 Z'
  ];

  const body = [
    label(14, 18, 'LATIN AMERICAN INDEPENDENCE CAMPAIGNS (1810–1824)', { fill: CRT.green, size: 8.8 }),
    label(446, 18, 'LIBERATION ROUTES', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),

    // Landmasses
    ...land.map((d) => `<path d="${d}" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.greenDim}" stroke-width="1.2"/>`),
    // Andes spine
    `<path d="M122 108 L128 142 L136 184 L146 218" fill="none" stroke="${CRT.muted}" stroke-width="1.4" stroke-dasharray="2 3"/>`,

    // Mexico (Hidalgo 1810 / 1821)
    `<circle cx="76" cy="64" r="4.2" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    `<rect x="14" y="34" width="126" height="24" rx="2.5" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(20, 44, 'MEXICO (1810–1821)', { fill: CRT.amber, size: 5 }),
    label(20, 53, 'HIDALGO GRITO 1810 · ITURBIDE 1821', { fill: CRT.muted, size: 4.2, weight: 'normal' }),

    // Central America (United Provinces)
    `<circle cx="102" cy="96" r="3.5" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<rect x="14" y="96" width="84" height="23" rx="2.5" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="0.8"/>`,
    label(20, 106, 'CENTRAL AMERICA', { fill: CRT.cyan, size: 4.7 }),
    label(20, 115, 'UNITED PROVINCES (1823)', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    // Bolivar's Northern Campaign (Gran Colombia)
    `<circle cx="144" cy="108" r="4.2" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    arrow(160, 104, 134, 114, CRT.cyan, 1.8),
    arrow(134, 114, 126, 134, CRT.cyan, 1.8),
    `<rect x="236" y="42" width="210" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(244, 54, 'BOLÍVAR · NORTHERN CAMPAIGN', { fill: CRT.cyan, size: 5.2 }),
    label(244, 65, 'GRAN COLOMBIA (1819–22) · BOYACÁ & CARABOBO', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<line x1="236" y1="58" x2="150" y2="105" stroke="${CRT.cyan}" stroke-width="0.9" stroke-dasharray="3 2"/>`,

    // Guayaquil 1822 + Ayacucho 1824
    `<circle cx="122" cy="128" r="3.6" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    `<circle cx="136" cy="148" r="4.2" fill="${CRT.green}" fill-opacity="0.4" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<rect x="236" y="82" width="210" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(244, 94, 'GUAYAQUIL (1822) → AYACUCHO (1824)', { fill: CRT.amber, size: 5.1 }),
    label(244, 105, 'BOLÍVAR & SAN MARTÍN MEET; FINAL SPANISH DEFEAT', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    `<line x1="236" y1="98" x2="142" y2="146" stroke="${CRT.amber}" stroke-width="0.9" stroke-dasharray="3 2"/>`,

    // Brazil 1822 Split (Dom Pedro I)
    `<circle cx="204" cy="150" r="4.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<rect x="236" y="122" width="210" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(244, 134, 'BRAZIL (1822) · DOM PEDRO I', { fill: CRT.red, size: 5.2 }),
    label(244, 145, 'CONSTITUTIONAL MONARCHY; SLAVERY KEPT', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<line x1="236" y1="138" x2="210" y2="149" stroke="${CRT.red}" stroke-width="0.9" stroke-dasharray="3 2"/>`,

    // San Martin's Andes Crossing (Argentina -> Chile -> Peru)
    `<circle cx="164" cy="186" r="4" fill="${CRT.green}" fill-opacity="0.35" stroke="${CRT.green}" stroke-width="1.3"/>`,
    arrow(162, 184, 142, 178, CRT.green, 1.8),
    arrow(140, 176, 136, 154, CRT.green, 1.8),
    `<rect x="236" y="162" width="210" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(244, 174, 'SAN MARTÍN · ANDES CROSSING', { fill: CRT.green, size: 5.2 }),
    label(244, 185, 'ARGENTINA (1816) → CHILE (1818) → PERU', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<line x1="236" y1="178" x2="169" y2="185" stroke="${CRT.green}" stroke-width="0.9" stroke-dasharray="3 2"/>`,

    // Footer
    `<rect x="14" y="202" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 217, 'BY 1825 SPANISH & PORTUGUESE RULE ON THE MAINLAND ENDED, YIELDING FRAGMENTED REPUBLICS + BRAZIL.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Schematic map of Latin American independence campaigns including Mexico, Central America, Gran Colombia, San Martin Andes crossing, Ayacucho, and Brazil', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 16. Unit 3 — Unification of Italy & Germany (1815 vs. 1861–1871)
// ---------------------------------------------------------------------------
function renderUnificationEuropeMap() {
  const body = [
    label(14, 18, 'EUROPE REDRAWN · FRAGMENTATION (1815) vs. UNIFICATION (1861–1871)', { fill: CRT.green, size: 8.2 }),

    // Left Panel: 1815 Congress of Vienna
    `<rect x="14" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(119, 41, '1815 · CONGRESS OF VIENNA', { fill: CRT.amber, size: 6, anchor: 'middle' }),
    // France (west)
    `<path d="M24 70 L66 66 L68 118 L26 118 Z" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(46, 95, 'FRANCE', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    // 39 German States (fragmented boxes)
    `<rect x="72" y="50" width="70" height="58" rx="2" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
    `<line x1="106" y1="50" x2="106" y2="108" stroke="${CRT.amber}" stroke-width="0.7" stroke-dasharray="2 2"/>`,
    `<line x1="72" y1="78" x2="142" y2="78" stroke="${CRT.amber}" stroke-width="0.7" stroke-dasharray="2 2"/>`,
    label(107, 65, 'PRUSSIA', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(107, 94, '39 GERMAN STATES', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    // Austrian Empire
    `<path d="M144 74 L214 74 L214 118 L144 118 Z" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1"/>`,
    label(179, 98, 'AUSTRIAN EMPIRE', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    // Fragmented Italy
    `<rect x="74" y="122" width="24" height="16" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    `<rect x="98" y="122" width="26" height="16" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="0.9"/>`,
    `<rect x="92" y="138" width="24" height="16" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    `<rect x="102" y="154" width="26" height="18" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(172, 136, 'FRAGMENTED ITALY:', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    label(172, 146, 'PIEDMONT, AUSTRIA,', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(172, 155, 'PAPAL STATES &', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(172, 164, 'TWO SICILIES', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    // Right Panel: 1861–1871 Unified Powers
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(341, 41, '1861–1871 · UNIFIED POWERS', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
    // France
    `<path d="M246 70 L284 66 L286 118 L248 118 Z" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(266, 95, 'FRANCE', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    // German Empire (1871) + Alsace-Lorraine
    `<path d="M286 50 L368 48 L372 108 L292 108 L292 88 L286 88 Z" fill="${CRT.cyan}" fill-opacity="0.24" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    `<rect x="285" y="74" width="11" height="16" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(330, 74, 'GERMAN EMPIRE', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(330, 84, '(1871 · BERLIN)', { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(330, 100, 'ALSACE-LORRAINE', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    // Austria-Hungary
    `<path d="M372 78 L436 78 L436 118 L372 118 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(404, 96, 'AUSTRIA-', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(404, 105, 'HUNGARY', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    // Unified Kingdom of Italy (1861–1870)
    `<path d="M294 122 L338 122 L352 172 L322 172 L310 144 L294 136 Z" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="324" cy="146" r="2.5" fill="${CRT.amber}"/>`,
    label(392, 140, 'KINGDOM OF ITALY', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    label(392, 150, '(1861 · ROME 1870)', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    // Footer
    `<rect x="14" y="192" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 204, '1815 CONSERVATIVE ORDER GAVE WAY TO UNIFIED NATION-STATES IN ITALY (1861–70) & GERMANY (1871).', { fill: CRT.cyan, size: 4.7 }),
    label(24, 214, 'GERMANY’S ANNEXATION OF ALSACE-LORRAINE CREATED LASTING FRANCO-GERMAN RIVALRY BEFORE WWI.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Before and after map comparing fragmented Italy and 39 German states in 1815 with unified Kingdom of Italy and German Empire in 1861 to 1871', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 17. Unit 3 — Italian vs. German Unification Comparison Matrix
// ---------------------------------------------------------------------------
function renderItalyVsGermanyMatrix() {
  const cols = [
    { name: 'ITALIAN UNIFICATION (1859–1870)', color: CRT.green },
    { name: 'GERMAN UNIFICATION (1864–1871)', color: CRT.cyan }
  ];

  const rows = [
    [
      'LEADING STATE',
      ['Piedmont-Sardinia', 'Constitutional monarchy'],
      ['Kingdom of Prussia', 'Military-industrial power']
    ],
    [
      'ARCHITECTS',
      ['Mazzini (ideals), Cavour', '(diplomacy), Garibaldi'],
      ['Otto von Bismarck', '(Realpolitik, "Blood & Iron")']
    ],
    [
      'KEY WARS',
      ['1859 Austria war; 1860', 'Red Shirts; 1866/1870 Rome'],
      ['1864 Denmark, 1866 Austria,', '1870–71 Franco-Prussian War']
    ],
    [
      'ECONOMY',
      ['Northern industry vs.', 'agrarian South divide'],
      ['Zollverein customs union', '(1834) + coal/rail boom']
    ],
    [
      'OUTCOME',
      ['Kingdom of Italy (1861);', 'Rome capital (1870)'],
      ['German Empire (1871);', 'annexed Alsace-Lorraine']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 104 + i * 184;
    return [
      `<rect x="${x}" y="30" width="178" height="19" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 89, 42.5, c.name, { fill: c.color, size: 5.5, anchor: 'middle' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 55 + r * 33;
    const cells = row.slice(1).map((lines, i) => {
      const x = 104 + i * 184;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="178" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 7, y + 11.5, lines[0], { fill: color, size: 5.1 }),
        label(x + 7, y + 22, lines[1], { fill: CRT.muted, size: 4.8, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="88" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(56, y + 17.5, row[0], { fill: CRT.amber, size: 5, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'NATIONALISM IN ACTION · ITALIAN vs. GERMAN UNIFICATION', { fill: CRT.green, size: 8.8 }),
    colHead,
    bodyRows,
    `<rect x="12" y="222" width="454" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 236, 'BOTH USED REALPOLITIK & WARS AGAINST AUSTRIA/FRANCE TO REPLACE FRAGMENTATION WITH NATION-STATES.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Italian Unification and German Unification across leading state, architects, key wars, economy, and outcome', body, '0 0 478 254');
}

// ---------------------------------------------------------------------------
// 18. Unit 3 — Horizontal Timeline (1780 → 1871)
// ---------------------------------------------------------------------------
function renderUnit3Timeline() {
  const events = [
    { x: 38, date: '1780', title: 'TÚPAC', sub: 'AMARU II', color: CRT.red, up: true },
    { x: 102, date: '1808', title: 'NAPOLEON', sub: 'INVADES SPAIN', color: CRT.amber, up: false },
    { x: 166, date: '1810', title: 'GRITO DE', sub: 'DOLORES', color: CRT.cyan, up: true },
    { x: 230, date: '1822', title: 'BRAZIL /', sub: 'GUAYAQUIL', color: CRT.green, up: false },
    { x: 294, date: '1824', title: 'BATTLE OF', sub: 'AYACUCHO', color: CRT.cyan, up: true },
    { x: 358, date: '1848', title: 'EUROPEAN', sub: 'REVOLUTIONS', color: CRT.amber, up: false },
    { x: 422, date: '1861–71', title: 'ITALY &', sub: 'GERMANY UNIFY', color: CRT.green, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.5, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.9, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'LATIN AMERICAN INDEPENDENCE & EUROPEAN NATIONALISM · 1780 → 1871', { fill: CRT.green, size: 8.4 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1780–1824: ANTI-COLONIAL REVOLTS & NAPOLEON’S 1808 INVASION FREED MAINLAND LATIN AMERICA.', { fill: CRT.muted, size: 4.7, weight: 'normal' }),
    label(24, 204, '1848–1871: LIBERAL REVOLUTIONS FAILED AT FIRST, THEN REALPOLITIK UNIFIED ITALY & GERMANY.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline from 1780 Tupac Amaru II through Latin American independence and 1848 revolutions to 1861 to 1871 Italian and German unifications', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 19. Unit 4 — Global Spread of Industrialization Map (~1750–1900)
// ---------------------------------------------------------------------------
function renderGlobalSpreadMap() {
  const regions = [
    // First Wave: Britain
    { d: 'M212 62 L222 58 L224 72 L212 74 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.36 },
    // First Wave: Western Europe
    { d: 'M224 64 L250 58 L256 84 L224 88 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.28 },
    // First Wave: United States (Northeast / Midwest)
    { d: 'M82 74 L144 68 L148 96 L96 102 L78 88 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.28 },
    // State-Led Wave: Russian Empire
    { d: 'M264 56 L388 52 L400 72 L262 78 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.24 },
    // State-Led Wave: Egypt
    { d: 'M256 94 L274 94 L274 110 L256 110 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.34 },
    // State-Led Wave: Meiji Japan
    { d: 'M412 80 L426 82 L424 102 L410 100 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.36 },
    // Deindustrialized / Raw-Material Exporters: India
    { d: 'M308 104 L336 102 L342 132 L326 150 L312 126 Z', fill: CRT.red, stroke: CRT.red, op: 0.28 },
    // Deindustrialized / Raw-Material Exporters: Latin America
    { d: 'M132 138 L174 140 L168 202 L154 216 L136 176 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 }
  ];

  const body = [
    label(14, 18, 'GLOBAL SPREAD OF INDUSTRIALIZATION · WAVES & UNEVEN IMPACT', { fill: CRT.green, size: 8.6 }),
    label(446, 18, '~1750–1900', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    `<g transform="translate(4 6)">${worldLand(CRT.green, 0.06)}</g>`,
    `<g transform="translate(4 6)">${regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.2"/>`).join('')}</g>`,

    // Diffusion arrows
    arrow(222, 74, 148, 84, CRT.cyan, 1.5, true),
    arrow(254, 74, 290, 68, CRT.amber, 1.5, true),
    arrow(390, 74, 412, 88, CRT.amber, 1.5, true),

    // Region labels
    label(114, 90, 'U.S.', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
    label(238, 62, 'BRITAIN &', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(238, 70, 'W. EUROPE', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(332, 70, 'RUSSIA', { fill: CRT.amber, size: 6, anchor: 'middle' }),
    label(268, 122, 'EGYPT', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(420, 118, 'MEIJI JAPAN', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(330, 130, 'INDIA', { fill: CRT.red, size: 5.6, anchor: 'middle' }),
    label(330, 139, '(TEXTILES→COTTON)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(158, 174, 'LATIN', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(158, 182, 'AMERICA', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(158, 191, '(RAW EXPORTS)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    // Legend bar
    `<rect x="12" y="218" width="436" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="20" y="226" width="8" height="8" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(32, 233, 'FIRST WAVE (BRITAIN, W. EUROPE, U.S.)', { fill: CRT.cyan, size: 4.8, weight: 'normal' }),
    `<rect x="168" y="226" width="8" height="8" rx="1.5" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(180, 233, 'STATE-LED (JAPAN, RUSSIA, EGYPT)', { fill: CRT.amber, size: 4.8, weight: 'normal' }),
    `<rect x="310" y="226" width="8" height="8" rx="1.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1"/>`,
    label(322, 233, 'RAW EXPORTS / DEINDUSTRIALIZED', { fill: CRT.red, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('World map showing first-wave industrializers (Britain, Western Europe, U.S.), state-led industrializers (Meiji Japan, Russia, Egypt), and raw-material exporting or deindustrialized regions (India, Latin America)', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 20. Unit 4 — Industrial Ideologies Comparison Matrix
// ---------------------------------------------------------------------------
function renderIdeologiesMatrix() {
  const cols = [
    { name: 'CAPITALISM (ADAM SMITH)', sub: '1776 · Wealth of Nations', color: CRT.cyan },
    { name: 'UTOPIAN SOCIALISM (OWEN)', sub: '1800s · New Lanark Model', color: CRT.amber },
    { name: 'COMMUNISM (MARX & ENGELS)', sub: '1848 · Communist Manifesto', color: CRT.red }
  ];

  const rows = [
    [
      'OWNERSHIP',
      ['Private property &', 'capitalist firms'],
      ['Cooperative / shared', 'community factories'],
      ['Abolish private capital;', 'collective state/public']
    ],
    [
      'ROLE OF GOVT',
      ['Laissez-faire; protect', 'contracts & free trade'],
      ['Model reforms, laws,', 'education & welfare'],
      ['Workers seize state,', 'then state withers away']
    ],
    [
      'LABOR & CLASS',
      ['Wages set by supply,', 'demand & competition'],
      ['Fair wages, 10-hr day,', 'ban child labor'],
      ['Class struggle: workers', '(proletariat) vs. owners']
    ],
    [
      'ULTIMATE GOAL',
      ['Efficiency, profit &', '"invisible hand" growth'],
      ['Harmonious, humane', 'industrial communities'],
      ['Classless, stateless', 'egalitarian society']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 96 + i * 126;
    return [
      `<rect x="${x}" y="28" width="122" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 61, 38.5, c.name, { fill: c.color, size: 5.1, anchor: 'middle' }),
      label(x + 61, 47.5, c.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 57 + r * 35;
    const cells = row.slice(1).map((lines, i) => {
      const x = 96 + i * 126;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="122" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 6, y + 12, lines[0], { fill: color, size: 4.9 }),
        label(x + 6, y + 22.5, lines[1], { fill: CRT.muted, size: 4.7, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="80" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(52, y + 17.5, row[0], { fill: CRT.green, size: 4.9, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'INDUSTRIAL IDEOLOGIES · CAPITALISM vs. SOCIALISM vs. COMMUNISM', { fill: CRT.green, size: 8.6 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="458" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'INDUSTRIAL INEQUALITY SPARKED COMPETING VISIONS OF OWNERSHIP, STATE POWER & WORKER JUSTICE.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Capitalism (Adam Smith), Utopian Socialism (Robert Owen), and Revolutionary Communism (Karl Marx and Friedrich Engels) across ownership, role of government, labor, and goal', body, '0 0 484 232');
}

// ---------------------------------------------------------------------------
// 21. Unit 4 — Urbanization & Industrial Output Shift (~1750 → ~1900)
// ---------------------------------------------------------------------------
function renderUrbanizationChart() {
  // Left panel: Britain / W. Europe Urban vs. Rural %
  const years = [
    { yr: '1750', urban: 15, rural: 85 },
    { yr: '1800', urban: 25, rural: 75 },
    { yr: '1851', urban: 50, rural: 50 },
    { yr: '1900', urban: 77, rural: 23 }
  ];

  const baseY = 160;
  const maxH = 104;

  const urbanBars = years.map((d, i) => {
    const gx = 32 + i * 48;
    const uH = (d.urban / 100) * maxH;
    const rH = (d.rural / 100) * maxH;
    return [
      `<rect x="${gx}" y="${(baseY - uH).toFixed(1)}" width="15" height="${uH.toFixed(1)}" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
      label(gx + 7.5, baseY - uH - 3, `${d.urban}%`, { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
      `<rect x="${gx + 17}" y="${(baseY - rH).toFixed(1)}" width="15" height="${rH.toFixed(1)}" rx="1.5" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1"/>`,
      label(gx + 24.5, baseY - rH - 3, `${d.rural}%`, { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
      label(gx + 16, baseY + 11, d.yr, { fill: CRT.green, size: 5.2, anchor: 'middle' })
    ].join('');
  }).join('');

  // Right panel: Industrial Output Growth Index (Britain / W. Europe, 1750 = 100)
  const pts = [
    { yr: '1750', x: 258, y: 152, val: '1.0x' },
    { yr: '1800', x: 312, y: 136, val: '2.4x' },
    { yr: '1850', x: 366, y: 102, val: '6.5x' },
    { yr: '1900', x: 420, y: 60, val: '18x+' }
  ];

  const polyPts = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPts = `${pts[0].x},160 ${polyPts} ${pts[pts.length - 1].x},160`;

  const lineDots = pts.map((p) => [
    `<line x1="${p.x}" y1="60" x2="${p.x}" y2="160" stroke="${CRT.greenDim}" stroke-width="0.6" stroke-dasharray="2 2"/>`,
    `<circle cx="${p.x}" cy="${p.y}" r="3.4" fill="${CRT.green}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(p.x, p.y - 6, p.val, { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(p.x, 171, p.yr, { fill: CRT.green, size: 5.2, anchor: 'middle' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'URBANIZATION & INDUSTRIAL OUTPUT GROWTH · ~1750 → ~1900', { fill: CRT.green, size: 8.6 }),
    // Left Panel
    `<rect x="14" y="28" width="214" height="154" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(121, 41, 'BRITAIN: URBAN vs. RURAL POP (%)', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),
    `<line x1="26" y1="160" x2="218" y2="160" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="26" y1="${baseY - maxH * 0.5}" x2="218" y2="${baseY - maxH * 0.5}" stroke="${CRT.red}" stroke-width="0.8" stroke-dasharray="3 2"/>`,
    label(216, baseY - maxH * 0.5 - 3, '50% URBAN (1851)', { fill: CRT.red, size: 4.1, anchor: 'end' }),
    urbanBars,
    `<rect x="28" y="174" width="7" height="5" fill="${CRT.cyan}" fill-opacity="0.4" stroke="${CRT.cyan}" stroke-width="0.8"/>`,
    label(38, 178.5, 'URBAN', { fill: CRT.cyan, size: 4.5, weight: 'normal' }),
    `<rect x="84" y="174" width="7" height="5" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="0.8"/>`,
    label(94, 178.5, 'RURAL', { fill: CRT.amber, size: 4.5, weight: 'normal' }),

    // Right Panel
    `<rect x="236" y="28" width="210" height="154" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(341, 41, 'W. EUROPE INDUSTRIAL OUTPUT INDEX', { fill: CRT.green, size: 5.5, anchor: 'middle' }),
    `<line x1="248" y1="160" x2="434" y2="160" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<polygon points="${areaPts}" fill="${CRT.green}" fill-opacity="0.14"/>`,
    `<polyline points="${polyPts}" fill="none" stroke="${CRT.green}" stroke-width="2"/>`,
    lineDots,

    // Footer
    `<rect x="14" y="188" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 200, 'IN 1851 BRITAIN BECAME THE FIRST SOCIETY WITH >50% URBAN POPULATION AS FACTORIES DREW RURAL LABOR.', { fill: CRT.cyan, size: 4.7 }),
    label(24, 210, 'COAL, RAILWAYS & STEAM MULTIPLIED WESTERN EUROPEAN INDUSTRIAL OUTPUT OVER 18-FOLD BY 1900.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Data chart showing Britain and Western Europe urban versus rural population shift and industrial output growth from 1750 to 1900', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 22. Unit 4 — First vs. Second Industrial Revolution Comparison Table
// ---------------------------------------------------------------------------
function renderWave1VsWave2() {
  const cols = [
    { name: 'FIRST INDUSTRIAL REV. (~1750–1830)', color: CRT.amber },
    { name: 'SECOND INDUSTRIAL REV. (~1870–1914)', color: CRT.cyan }
  ];

  const rows = [
    [
      'ENERGY & POWER',
      ['Coal & James Watt', 'steam engine; waterwheels'],
      ['Electricity (dynamo),', 'petroleum / internal comb.']
    ],
    [
      'KEY MATERIALS',
      ['Wrought & cast iron,', 'raw cotton, timber'],
      ['Bessemer steel, synthetic', 'chemicals, dyes & rubber']
    ],
    [
      'CORE INDUSTRIES',
      ['Mechanized textiles,', 'coal mining, ironworks'],
      ['Heavy steel, autos,', 'electricals, pharmaceuticals']
    ],
    [
      'TRANSPORT & COMM.',
      ['Canals, steamships,', 'early steam locomotives'],
      ['Transcontinental rail,', 'telegraph, phone, radio']
    ],
    [
      'LEADERS & ORG.',
      ['Britain ("Workshop of', 'World"); family-owned mills'],
      ['Germany & U.S.; giant', 'corporations, R&D labs']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 104 + i * 184;
    return [
      `<rect x="${x}" y="30" width="178" height="19" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 89, 42.5, c.name, { fill: c.color, size: 5.3, anchor: 'middle' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 55 + r * 33;
    const cells = row.slice(1).map((lines, i) => {
      const x = 104 + i * 184;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="178" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 7, y + 11.5, lines[0], { fill: color, size: 5.1 }),
        label(x + 7, y + 22, lines[1], { fill: CRT.muted, size: 4.8, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="88" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(56, y + 17.5, row[0], { fill: CRT.green, size: 4.9, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'FIRST vs. SECOND INDUSTRIAL REVOLUTION · TECH, POWER & SCALE', { fill: CRT.green, size: 8.6 }),
    colHead,
    bodyRows,
    `<rect x="12" y="222" width="454" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 236, 'WAVE 1 MECHANIZED TEXTILES WITH STEAM; WAVE 2 FUSED SCIENCE, STEEL, OIL & ELECTRICITY AT GLOBAL SCALE.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Comparison table of the First Industrial Revolution (~1750-1830) and Second Industrial Revolution (~1870-1914) across energy, materials, industries, transport, and leaders', body, '0 0 478 254');
}

// ---------------------------------------------------------------------------
// 23. Unit 4 — Political Cartoon Analysis: Industrial Capital vs. Labor
// ---------------------------------------------------------------------------
function renderUnit4PoliticalCartoon() {
  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · INDUSTRIAL CAPITAL vs. LABOR', { fill: CRT.green, size: 8.6 }),
    label(446, 18, '19TH-CENTURY SATIRE', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

    // Factory skyline background
    `<rect x="172" y="108" width="98" height="58" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    `<polygon points="172,108 188,96 204,108 220,96 236,108 252,96 270,108" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Smokestacks + smoke
    `<rect x="184" y="68" width="9" height="32" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    `<rect x="216" y="64" width="10" height="36" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    `<path d="M188 66 Q182 54 196 46 Q208 42 214 34" fill="none" stroke="${CRT.red}" stroke-width="1.6" stroke-dasharray="3 2"/>`,
    `<path d="M221 62 Q216 48 232 42 Q244 38 252 30" fill="none" stroke="${CRT.red}" stroke-width="1.6" stroke-dasharray="3 2"/>`,
    label(221, 122, 'MILL #4', { fill: CRT.muted, size: 4.8, anchor: 'middle' }),

    // Ground line
    `<line x1="20" y1="166" x2="440" y2="166" stroke="${CRT.greenDim}" stroke-width="1.5"/>`,

    // Left foreground: Giant gear & child/wage worker
    `<circle cx="192" cy="144" r="14" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="4 2"/>`,
    `<circle cx="192" cy="144" r="5" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<circle cx="164" cy="134" r="6" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    `<path d="M158 140 L170 140 L174 156 L156 156 Z" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<line x1="170" y1="143" x2="184" y2="144" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    `<line x1="160" y1="156" x2="156" y2="166" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    `<line x1="169" y1="156" x2="173" y2="166" stroke="${CRT.cyan}" stroke-width="1.6"/>`,

    // Right foreground: Industrial Capital / Monopoly sitting on Profit Safe
    `<rect x="242" y="132" width="46" height="34" rx="2" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(265, 151, 'PROFITS', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    `<rect x="251" y="96" width="28" height="36" rx="4" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    `<circle cx="265" cy="86" r="8" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    // Top hat
    `<line x1="253" y1="79" x2="277" y2="79" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    `<rect x="257" y="67" width="16" height="12" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(265, 117, 'TRUST', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),

    // Callout 1: Smokestacks (Top Left)
    `<rect x="16" y="34" width="136" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(22, 46, 'COAL SMOKE & TENEMENTS', { fill: CRT.red, size: 5.2 }),
    label(22, 56, 'SOOT POLLUTION, CHOLERA &', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(22, 64, 'OVERCROWDED MILL TOWNS', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    `<line x1="152" y1="52" x2="184" y2="68" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 2: Child & Wage Labor (Bottom Left)
    `<rect x="16" y="94" width="130" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(22, 106, 'CHILD & WAGE LABOR', { fill: CRT.cyan, size: 5.2 }),
    label(22, 116, '12–16 HR SHIFTS · LOW PAY', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(22, 124, '1832 SADLER REPORT EXPOSÉ', { fill: CRT.cyan, size: 4.3 }),
    `<line x1="146" y1="116" x2="160" y2="130" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 3: Industrial Capital (Top Right)
    `<rect x="300" y="34" width="144" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(306, 46, 'CAPITAL & MONOPOLY POWER', { fill: CRT.amber, size: 5.1 }),
    label(306, 56, 'UNREGULATED LAISSEZ-FAIRE', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(306, 64, 'CONCENTRATED WEALTH & TRUSTS', { fill: CRT.amber, size: 4.3 }),
    `<line x1="300" y1="54" x2="274" y2="76" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 4: Reform & Unions (Bottom Right)
    `<rect x="300" y="94" width="144" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(306, 106, 'REFORM & RESISTANCE', { fill: CRT.green, size: 5.2 }),
    label(306, 116, 'LABOR UNIONS, STRIKES,', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(306, 124, 'FACTORY ACTS & SOCIALISM', { fill: CRT.green, size: 4.3 }),
    `<line x1="300" y1="116" x2="280" y2="122" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Footer
    `<rect x="14" y="180" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 192, 'SATIRE MESSAGE: INDUSTRIAL WEALTH WAS BUILT ON EXHAUSTING FACTORY & CHILD LABOR UNDER SOOTY SKIES.', { fill: CRT.green, size: 4.7 }),
    label(24, 202, 'PUBLIC OUTCRY OVER CONDITIONS DROVE THE 1833 FACTORY ACT, LABOR UNIONS & SOCIALIST MOVEMENTS.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Retro-OS SVG political cartoon analysis showing factory smokestacks, child and wage labor, and industrial capital or monopoly power', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 24. Unit 4 — Horizontal Timeline (1769 → 1900)
// ---------------------------------------------------------------------------
function renderUnit4Timeline() {
  const events = [
    { x: 46, date: '1769', title: "WATT'S", sub: 'STEAM ENGINE', color: CRT.amber, up: true },
    { x: 138, date: '1832', title: 'SADLER REPORT /', sub: 'FACTORY ACTS', color: CRT.red, up: false },
    { x: 230, date: '1848', title: 'COMMUNIST', sub: 'MANIFESTO', color: CRT.cyan, up: true },
    { x: 322, date: '1868', title: 'MEIJI', sub: 'RESTORATION', color: CRT.green, up: false },
    { x: 414, date: '1900', title: 'SECOND IND.', sub: 'REVOLUTION', color: CRT.amber, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.7, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 5, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'INDUSTRIAL REVOLUTION & GLOBAL TRANSFORMATION · 1769 → 1900', { fill: CRT.green, size: 8.6 }),
    `<line x1="20" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'FROM BRITAIN’S STEAM ENGINE (1769) TO LABOR REFORMS (1832–33) & MARX’S CRITIQUE (1848).', { fill: CRT.muted, size: 4.7, weight: 'normal' }),
    label(24, 204, 'BY 1868–1900, STATE-LED MODERNIZATION IN JAPAN & SECOND-WAVE STEEL/ELECTRICITY RESHAPED THE GLOBE.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame("Horizontal timeline from 1769 Watt's Steam Engine through 1832 Sadler Report and Factory Acts, 1848 Communist Manifesto, and 1868 Meiji Restoration to 1900 Second Industrial Revolution", body, '0 0 460 220');
}

export const FIGURES = {
  'hist-g10-u1-world-1750-map': {
    id: 'hist-g10-u1-world-1750-map',
    title: 'The World in 1750: Land Empires & Maritime Colonies',
    caption: 'Schematic world map showing the Qing, Mughal, Ottoman, Russian, and Tokugawa empires alongside European maritime colonies and coastal trading posts.',
    render: renderWorld1750Map
  },
  'hist-g10-u1-silver-trade-flow': {
    id: 'hist-g10-u1-silver-trade-flow',
    title: 'The Global Silver Cycle (~1500–1750)',
    caption: 'Flow diagram tracing American silver from Potosí and Mexico through Europe and Manila galleons to Qing China, with Asian silk, porcelain, and tea returning.',
    render: renderSilverTradeFlow
  },
  'hist-g10-u1-empires-comparison': {
    id: 'hist-g10-u1-empires-comparison',
    title: 'Land Empires vs. Maritime States (~1750)',
    caption: 'Comparison matrix of the Qing, Mughal, Ottoman, and European Maritime States across government, economy, military, and trade.',
    render: renderEmpiresComparison
  },
  'hist-g10-u1-gdp-share-1750': {
    id: 'hist-g10-u1-gdp-share-1750',
    title: 'Estimated Share of World Manufacturing Output (~1750)',
    caption: 'Data bar chart showing Qing China (~32.8%) and Mughal India (~24.5%) leading Western Europe (~18–23%) in global manufacturing output in 1750.',
    render: renderGdpShare1750
  },
  'hist-g10-u1-timeline-bridge': {
    id: 'hist-g10-u1-timeline-bridge',
    title: 'Historical Bridge: ~1450 to ~1750',
    caption: 'Horizontal timeline of key early modern shifts from 1453 to the 1750s leading into the Enlightenment and Industrial Revolution.',
    render: renderTimelineBridge
  },
  'hist-g10-u2-enlightenment-matrix': {
    id: 'hist-g10-u2-enlightenment-matrix',
    title: 'Enlightenment Thinkers: Core Ideas, Gov/Economy & Legacy',
    caption: 'Ideology matrix comparing Hobbes, Locke, Montesquieu, Rousseau, Voltaire, Adam Smith, and Mary Wollstonecraft.',
    render: renderEnlightenmentMatrix
  },
  'hist-g10-u2-three-estates-chart': {
    id: 'hist-g10-u2-three-estates-chart',
    title: "France's Three Estates (1789): Population, Land & Direct Taxes",
    caption: 'Grouped bar chart comparing population share, land ownership, and direct taxes paid across the First, Second, and Third Estates.',
    render: renderThreeEstatesChart
  },
  'hist-g10-u2-atlantic-revs-map': {
    id: 'hist-g10-u2-atlantic-revs-map',
    title: 'Interconnected Atlantic Revolutions (1776–1804)',
    caption: 'Schematic Atlantic map showing the circulation of Enlightenment ideas, colonial trade, war debt, and troops linking the U.S., France, and Haiti.',
    render: renderAtlanticRevsMap
  },
  'hist-g10-u2-napoleon-europe-map': {
    id: 'hist-g10-u2-napoleon-europe-map',
    title: "Napoleon's Europe & the Congress of Vienna (1805–1815)",
    caption: 'Tiered Europe map: before-and-after territorial redraw (Standard), 4 key campaign turning points (Honors), or Continental System, alliance shifts, and Grande Armée losses (Advanced).',
    render: renderNapoleonEuropeMap
  },
  'hist-g10-u2-political-cartoon': {
    id: 'hist-g10-u2-political-cartoon',
    title: 'Political Cartoon Analysis: "The Three Estates" (1789)',
    caption: 'Retro-OS CRT political cartoon showing the Clergy and Nobility riding on the burdened Third Estate, with callouts for feudal dues, taxes, and Estates-General voting.',
    render: renderPoliticalCartoon
  },
  'hist-g10-u2-timeline': {
    id: 'hist-g10-u2-timeline',
    title: 'Enlightenment & Atlantic Revolutions Timeline (1651–1815)',
    caption: 'Horizontal timeline from Hobbes’s Leviathan (1651) and Locke’s Two Treatises (1689) through 1776, 1789, the Haitian Revolution, and 1815.',
    render: renderUnit2Timeline
  },
  'hist-g10-u2-rev-comparison': {
    id: 'hist-g10-u2-rev-comparison',
    title: 'Atlantic Revolutions: American vs. French vs. Haitian',
    caption: 'Comparison matrix of the American, French, and Haitian Revolutions across causes, leaders/groups, social and slavery outcomes, and global impact.',
    render: renderRevComparison
  },
  'hist-g10-u2-haiti-sugar-stats': {
    id: 'hist-g10-u2-haiti-sugar-stats',
    title: 'Saint-Domingue (Haiti) in 1789: Sugar, Coffee & Demographics',
    caption: 'Data chart showing Saint-Domingue’s 1789 population (~500,000 enslaved Africans, ~40,000 whites, ~28,000 gens de couleur libres) and ~40% sugar / ~60% coffee share of European imports.',
    render: renderHaitiSugarStats
  },
  'hist-g10-u3-casta-pyramid': {
    id: 'hist-g10-u3-casta-pyramid',
    title: 'Colonial Latin America: The Casta Social Hierarchy',
    caption: 'Social hierarchy pyramid chart showing Peninsulares, Creoles, Mestizos & Mulattos, and Indigenous & Enslaved Peoples with population and power callouts.',
    render: renderCastaPyramid
  },
  'hist-g10-u3-latam-independence-map': {
    id: 'hist-g10-u3-latam-independence-map',
    title: 'Latin American Independence Campaigns (1810–1824)',
    caption: 'Schematic map of Mexico (Hidalgo 1810 / 1821), Central America (United Provinces), Bolívar’s Gran Colombia campaign, San Martín’s Andes crossing to Ayacucho (1824), and Brazil’s 1822 split.',
    render: renderLatamIndependenceMap
  },
  'hist-g10-u3-unification-europe-map': {
    id: 'hist-g10-u3-unification-europe-map',
    title: 'Europe Redrawn: 1815 vs. Italian & German Unifications (1861–1871)',
    caption: 'Before-and-after map comparing fragmented Italy and the 39 German states in 1815 with the unified Kingdom of Italy (1861–1870) and German Empire (1871, including Alsace-Lorraine).',
    render: renderUnificationEuropeMap
  },
  'hist-g10-u3-italy-vs-germany-matrix': {
    id: 'hist-g10-u3-italy-vs-germany-matrix',
    title: 'Nationalism in Action: Italian vs. German Unification',
    caption: 'Comparison matrix contrasting Italian Unification (Mazzini, Cavour, Garibaldi, Piedmont-Sardinia) and German Unification (Bismarck, Realpolitik, Zollverein, Blood and Iron wars).',
    render: renderItalyVsGermanyMatrix
  },
  'hist-g10-u3-timeline': {
    id: 'hist-g10-u3-timeline',
    title: 'Latin American Independence & European Nationalism Timeline (1780–1871)',
    caption: 'Horizontal timeline from Túpac Amaru II (1780) and Napoleon’s invasion of Spain (1808) through 1810, 1822, 1824, 1848, and the 1861–1871 unifications.',
    render: renderUnit3Timeline
  },
  'hist-g10-u4-global-spread-map': {
    id: 'hist-g10-u4-global-spread-map',
    title: 'Global Spread of Industrialization (~1750–1900)',
    caption: 'World map contrasting first-wave industrializers (Britain, Western Europe, U.S.), state-led waves (Meiji Japan, Russia, Egypt), and raw-material exporting or deindustrialized regions (India, Latin America).',
    render: renderGlobalSpreadMap
  },
  'hist-g10-u4-ideologies-matrix': {
    id: 'hist-g10-u4-ideologies-matrix',
    title: 'Industrial Ideologies: Capitalism vs. Utopian Socialism vs. Communism',
    caption: 'Comparison matrix of Adam Smith, Robert Owen, and Karl Marx & Friedrich Engels across ownership, role of government, labor, and ultimate goal.',
    render: renderIdeologiesMatrix
  },
  'hist-g10-u4-urbanization-chart': {
    id: 'hist-g10-u4-urbanization-chart',
    title: 'Urbanization & Industrial Output Growth (~1750–1900)',
    caption: 'Data chart showing Britain’s urban vs. rural population shift past 50% in 1851 and Western Europe’s 18-fold industrial output growth by 1900.',
    render: renderUrbanizationChart
  },
  'hist-g10-u4-wave1-vs-wave2': {
    id: 'hist-g10-u4-wave1-vs-wave2',
    title: 'First vs. Second Industrial Revolution',
    caption: 'Comparison table contrasting the First Industrial Revolution (coal, steam, textiles, iron; ~1750–1830) and Second Industrial Revolution (steel/Bessemer, electricity, oil, chemicals, telegraph; ~1870–1914).',
    render: renderWave1VsWave2
  },
  'hist-g10-u4-political-cartoon': {
    id: 'hist-g10-u4-political-cartoon',
    title: 'Political Cartoon Analysis: Industrial Capital vs. Labor',
    caption: 'Retro-OS CRT political cartoon critiquing 19th-century factory smokestacks, child and wage labor, and industrial capital or monopoly power.',
    render: renderUnit4PoliticalCartoon
  },
  'hist-g10-u4-timeline': {
    id: 'hist-g10-u4-timeline',
    title: 'Industrial Revolution & Global Transformation Timeline (1769–1900)',
    caption: "Horizontal timeline from 1769 Watt's Steam Engine through the 1832 Sadler Report / Factory Acts, 1848 Communist Manifesto, and 1868 Meiji Restoration to the 1900 Second Industrial Revolution.",
    render: renderUnit4Timeline
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'standard') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
