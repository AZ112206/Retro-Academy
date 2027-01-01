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

// ---------------------------------------------------------------------------
// 25. Unit 5 — Scramble for Africa Map (~1914)
// ---------------------------------------------------------------------------
function renderAfricaScrambleMap() {
  // Schematic Africa continent (~1914) in x: 24..236, y: 34..208
  const africaBase = 'M68 42 L134 38 L174 44 L196 76 L226 98 L206 130 L186 168 L158 204 L132 206 L116 172 L106 136 L76 118 L44 96 L48 64 Z';

  const claims = [
    // French West & Equatorial Africa + Algeria/Tunisia + Madagascar
    { d: 'M48 64 L68 42 L124 40 L122 86 L104 114 L76 118 L44 96 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
    { d: 'M106 114 L132 108 L134 138 L112 136 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
    { d: 'M206 154 L218 148 L214 182 L202 184 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 }, // Madagascar
    // British (Egypt, Sudan, Nigeria, East Africa, Rhodesia, South Africa)
    { d: 'M148 42 L174 44 L182 88 L150 92 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 }, // Egypt & Sudan
    { d: 'M78 102 L102 102 L102 118 L78 118 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 }, // Nigeria
    { d: 'M168 108 L198 112 L192 132 L166 126 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 }, // British East Africa
    { d: 'M132 158 L168 158 L166 202 L134 204 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 }, // Rhodesia & South Africa
    // Belgian Congo
    { d: 'M122 116 L158 116 L156 148 L120 146 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.28 },
    // German (Kamerun, German East Africa, German SW Africa)
    { d: 'M106 110 L122 110 L122 126 L106 126 Z', fill: CRT.green, stroke: CRT.green, op: 0.24 }, // Kamerun
    { d: 'M162 128 L190 132 L184 152 L158 148 Z', fill: CRT.green, stroke: CRT.green, op: 0.24 }, // German E. Africa
    { d: 'M116 164 L134 164 L134 192 L120 190 Z', fill: CRT.green, stroke: CRT.green, op: 0.24 }, // German SW Africa
    // Portuguese (Angola & Mozambique)
    { d: 'M116 146 L140 148 L138 166 L116 164 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.28 }, // Angola
    { d: 'M170 152 L190 150 L180 180 L166 178 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.28 }, // Mozambique
    // Italian (Libya, Eritrea, Somalia)
    { d: 'M122 40 L150 42 L148 66 L122 66 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.14, dash: true }, // Libya
    { d: 'M196 84 L224 98 L206 116 L194 106 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.16, dash: true }, // Somalia/Eritrea
    // Independent Ethiopia (highlighted)
    { d: 'M172 86 L202 88 L200 112 L172 110 Z', fill: CRT.green, stroke: CRT.green, op: 0.44, width: 1.8 }
  ];

  const resistance = [
    { x: 64, y: 112, tag: '1', name: 'ASANTE', color: CRT.amber },
    { x: 164, y: 78, tag: '2', name: 'MAHDIST SUDAN', color: CRT.red },
    { x: 186, y: 98, tag: '★', name: 'ADWA 1896', color: CRT.green },
    { x: 174, y: 140, tag: '3', name: 'MAJI MAJI', color: CRT.cyan },
    { x: 158, y: 188, tag: '4', name: 'ZULU', color: CRT.amber }
  ];

  const markers = resistance.map((r) => [
    `<circle cx="${r.x}" cy="${r.y}" r="5.5" fill="${CRT.bg}" stroke="${r.color}" stroke-width="1.3"/>`,
    label(r.x, r.y + 2, r.tag, { fill: r.color, size: 5.5, anchor: 'middle' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'THE SCRAMBLE FOR AFRICA · PARTITION & RESISTANCE (~1914)', { fill: CRT.green, size: 8.6 }),
    label(446, 18, 'POST-BERLIN CONF.', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),

    // Continent outline + colonial claims
    `<path d="${africaBase}" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    claims.map((c) => `<path d="${c.d}" fill="${c.fill}" fill-opacity="${c.op}" stroke="${c.stroke}" stroke-width="${c.width || 1}"${c.dash ? ' stroke-dasharray="3 2"' : ''}/>`).join(''),

    // Key region labels on map
    label(82, 74, 'FRENCH', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(82, 82, 'W. AFRICA', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(162, 58, 'EGYPT', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(140, 134, 'BELGIAN', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(140, 141, 'CONGO', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(148, 176, 'BRITISH', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(148, 183, 'S. AFRICA', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    markers,

    // Right panel 1: Colonial Powers Legend
    `<rect x="248" y="30" width="198" height="82" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(256, 42, 'COLONIAL CLAIMS (~1914)', { fill: CRT.green, size: 5.6 }),
    `<rect x="256" y="49" width="8" height="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(268, 54.5, 'BRITISH (CAIRO–CAPE)', { fill: CRT.red, size: 4.6, weight: 'normal' }),
    `<rect x="352" y="49" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(364, 54.5, 'FRENCH (W. AFRICA)', { fill: CRT.cyan, size: 4.6, weight: 'normal' }),
    `<rect x="256" y="61" width="8" height="6" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(268, 66.5, 'BELGIAN CONGO', { fill: CRT.amber, size: 4.6, weight: 'normal' }),
    `<rect x="352" y="61" width="8" height="6" fill="${CRT.green}" fill-opacity="0.3" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(364, 66.5, 'GERMAN COLONIES', { fill: CRT.green, size: 4.6, weight: 'normal' }),
    `<rect x="256" y="73" width="8" height="6" fill="${CRT.muted}" fill-opacity="0.35" stroke="${CRT.muted}" stroke-width="0.9"/>`,
    label(268, 78.5, 'PORTUGUESE', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    `<rect x="352" y="73" width="8" height="6" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="0.9" stroke-dasharray="2 1"/>`,
    label(364, 78.5, 'ITALIAN (DASHED)', { fill: CRT.amber, size: 4.6, weight: 'normal' }),
    `<rect x="256" y="88" width="182" height="17" rx="2.5" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1"/>`,
    label(262, 99, '★ ETHIOPIA: INDEPENDENT (DEFEATED ITALY 1896)', { fill: CRT.green, size: 4.7 }),

    // Right panel 2: Key Resistance Sites
    `<rect x="248" y="118" width="198" height="88" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(256, 130, 'ARMED & SPIRITUAL RESISTANCE', { fill: CRT.amber, size: 5.5 }),
    label(256, 143, '1. ASANTE (1874–1900): Yaa Asantewaa vs. Britain', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(256, 155, '2. MAHDIST SUDAN (1881–98): Omdurman vs. Britain', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(256, 167, '3. MAJI MAJI (1905–07): Anti-cotton revolt vs. Germany', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(256, 179, '4. ZULU (1879): Isandlwana victory vs. British', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(256, 194, '★ ADWA (1896): Menelik II preserved sovereignty', { fill: CRT.green, size: 4.5 }),

    // Footer
    `<rect x="14" y="214" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 229, 'BERLIN CONFERENCE (1884–85) CARVED ~90% OF AFRICA BY 1914; ONLY ETHIOPIA & LIBERIA STAYED FREE.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Map of the Partition of Africa around 1914 showing British, French, Belgian Congo, German, Portuguese, and Italian colonial claims alongside independent Ethiopia and Zulu, Asante, Mahdist Sudan, and Maji Maji resistance sites', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 26. Unit 5 — Imperialism in Asia & the Pacific Map (~1900–1914)
// ---------------------------------------------------------------------------
function renderAsiaPacificMap() {
  const regions = [
    // British Raj (India + Burma)
    { d: 'M52 74 L98 70 L118 88 L114 114 L92 110 L78 136 L58 106 Z', fill: CRT.red, stroke: CRT.red, op: 0.28 },
    // Qing China (with spheres of influence)
    { d: 'M116 42 L222 38 L244 68 L228 96 L168 102 L120 84 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.16, dash: true },
    // Siam (Independent Buffer State)
    { d: 'M118 110 L140 108 L142 134 L122 136 Z', fill: CRT.green, stroke: CRT.green, op: 0.42, width: 1.6 },
    // French Indochina
    { d: 'M142 104 L168 106 L168 136 L144 134 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.26 },
    // Meiji Japan (+ Korea/Taiwan)
    { d: 'M252 46 L278 44 L286 78 L262 84 Z', fill: CRT.green, stroke: CRT.green, op: 0.34 },
    // Philippines (U.S. 1898)
    { d: 'M222 108 L244 108 L246 136 L224 136 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22, dash: true },
    // Dutch East Indies
    { d: 'M126 148 L226 148 L228 168 L126 168 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.26 },
    // Oceania: Australia & New Zealand
    { d: 'M208 176 L264 172 L274 200 L220 204 L202 192 Z', fill: CRT.red, stroke: CRT.red, op: 0.22 },
    { d: 'M284 188 L298 184 L296 206 L282 204 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 }
  ];

  const body = [
    label(14, 18, 'IMPERIALISM IN ASIA & THE PACIFIC · COLONIES, SPHERES & BUFFERS', { fill: CRT.green, size: 8.2 }),
    label(446, 18, '~1900–1914', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

    // Map frame
    `<rect x="14" y="28" width="292" height="182" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="${r.width || 1.1}"${r.dash ? ' stroke-dasharray="3 2"' : ''}/>`).join(''),

    // Qing coastal spheres markers
    `<line x1="214" y1="54" x2="240" y2="54" stroke="${CRT.red}" stroke-width="1.2"/>`,
    `<line x1="218" y1="68" x2="244" y2="68" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<line x1="204" y1="84" x2="232" y2="84" stroke="${CRT.green}" stroke-width="1.2"/>`,

    // Map Labels
    label(78, 96, 'BRITISH RAJ', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(78, 104, '(INDIA / BURMA)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(176, 62, 'QING CHINA', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(176, 72, 'SPHERES OF INFLUENCE', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(130, 124, 'SIAM', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    label(157, 120, 'FRENCH', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    label(157, 127, 'INDOCHINA', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    label(268, 62, 'MEIJI', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(268, 70, 'JAPAN', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(234, 121, 'PHILIP-', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    label(234, 128, 'PINES', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    label(177, 160, 'DUTCH EAST INDIES (SPICE / RUBBER)', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(238, 190, 'AUSTRALIA', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(291, 198, 'NZ', { fill: CRT.red, size: 4.6, anchor: 'middle' }),

    // Right Sidebar Breakdown
    `<rect x="314" y="28" width="132" height="182" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(322, 42, 'MODES OF CONTROL', { fill: CRT.green, size: 5.6 }),

    `<rect x="322" y="50" width="116" height="34" rx="2.5" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(328, 61, 'FORMAL COLONIES', { fill: CRT.red, size: 4.9 }),
    label(328, 70, 'British Raj, French Indochina,', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(328, 78, 'Dutch E. Indies, U.S. Philippines', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    `<rect x="322" y="89" width="116" height="34" rx="2.5" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(328, 100, 'QING SPHERES', { fill: CRT.amber, size: 4.9 }),
    label(328, 109, 'Opium Wars & unequal treaties', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(328, 117, 'gave foreign trade/rail zones', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    `<rect x="322" y="128" width="116" height="38" rx="2.5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(328, 139, 'SOVEREIGNTY & EXPANSION', { fill: CRT.green, size: 4.8 }),
    label(328, 148, 'Siam: kept independence as buffer', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(328, 156, 'Meiji Japan: modernized &', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(328, 163, 'annexed Taiwan/Korea', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    `<rect x="322" y="171" width="116" height="31" rx="2.5" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="0.8"/>`,
    label(328, 182, 'OCEANIA DOMINIONS', { fill: CRT.red, size: 4.8 }),
    label(328, 191, 'Australia & NZ: British settler', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(328, 198, 'colonies; wool, gold & wheat', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    // Footer
    `<rect x="14" y="216" width="432" height="22" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 230, 'ASIA-PACIFIC COMBINED DIRECT COLONIAL RULE, QING SPHERES OF INFLUENCE, SETTLER DOMINIONS & SIAM’S BUFFER.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Map of imperialism in Asia and the Pacific showing British Raj, French Indochina, Dutch East Indies, Siam buffer state, Qing spheres of influence, Meiji Japan, Philippines, and Oceania', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 27. Unit 5 — Global 19th-Century Migration Flows Map
// ---------------------------------------------------------------------------
function renderMigrationFlowsMap() {
  const body = [
    label(14, 18, 'GLOBAL 19TH-CENTURY MIGRATION FLOWS · FREE & INDENTURED LABOR', { fill: CRT.green, size: 8.2 }),
    label(446, 18, '~1840–1914', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

    `<g transform="translate(4 6)">${worldLand(CRT.green, 0.08)}</g>`,

    // Europe -> North America & South America (Cyan: Free European migrants ~50M+)
    arrow(220, 74, 134, 88, CRT.cyan, 2.4),
    arrow(224, 84, 166, 164, CRT.cyan, 2),
    arrow(242, 86, 386, 178, CRT.cyan, 1.4, true), // Europe -> Oceania

    // India -> East/South Africa, Caribbean, SE Asia (Amber: Indentured & Kangani labor)
    arrow(318, 126, 266, 148, CRT.amber, 1.9), // India -> E/S Africa
    arrow(318, 122, 132, 126, CRT.amber, 1.7, true), // India -> Caribbean
    arrow(334, 126, 366, 142, CRT.amber, 2), // India -> SE Asia

    // China -> SE Asia, Americas (U.S./Peru), Pacific (Green: Contract & free migration)
    arrow(386, 108, 376, 140, CRT.green, 2.1), // China -> SE Asia
    arrow(404, 102, 448, 92, CRT.green, 1.9), // China -> Pacific / Americas (eastbound)
    arrow(10, 92, 68, 92, CRT.green, 1.9), // wrap-around into U.S. West Coast

    // Origin & Destination tags
    label(234, 62, 'EUROPE (~50M+)', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(106, 76, 'N. AMERICA', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    label(162, 184, 'S. AMERICA', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(326, 114, 'INDIA', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(384, 96, 'CHINA', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(372, 156, 'SE ASIA', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(264, 162, 'E./S. AFRICA', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(402, 192, 'OCEANIA', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),

    // Legend & Context Bar
    `<rect x="12" y="210" width="436" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="20" y1="221" x2="34" y2="221" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(38, 223.5, 'EUROPE → AMERICAS / OCEANIA (FREE)', { fill: CRT.cyan, size: 4.6, weight: 'normal' }),
    `<line x1="176" y1="221" x2="190" y2="221" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(194, 223.5, 'INDIA → CARIBBEAN / AFRICA / SE ASIA', { fill: CRT.amber, size: 4.6, weight: 'normal' }),
    `<line x1="336" y1="221" x2="350" y2="221" stroke="${CRT.green}" stroke-width="2.2"/>`,
    label(354, 223.5, 'CHINA → SE ASIA / AMERICAS', { fill: CRT.green, size: 4.6, weight: 'normal' }),
    label(20, 236, 'STEAMSHIPS, RAILROADS & POST-ABOLITION PLANTATION DEMAND DROVE MASSIVE GLOBAL LABOR SHIFTS.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Global flow map of major 19th-century migration routes from Europe to the Americas and Oceania and from India and China to Southeast Asia, the Caribbean, Africa, and the Pacific and Americas', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 28. Unit 5 — Political Cartoon Analysis: "Carving Up China" (1898)
// ---------------------------------------------------------------------------
function renderUnit5PoliticalCartoon() {
  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · "CARVING UP CHINA" (1898)', { fill: CRT.green, size: 8.6 }),
    label(446, 18, 'IMPERIALISM SATIRE', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),

    // Central "China Pie"
    `<ellipse cx="230" cy="130" rx="52" ry="26" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    // Pie slice lines
    `<line x1="230" y1="130" x2="188" y2="114" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<line x1="230" y1="130" x2="226" y2="104" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<line x1="230" y1="130" x2="268" y2="112" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<line x1="230" y1="130" x2="264" y2="148" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<line x1="230" y1="130" x2="196" y2="148" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(230, 132, 'QING CHINA', { fill: CRT.amber, size: 5.5, anchor: 'middle' }),
    label(230, 141, '(SPHERES)', { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' }),

    // Imperial powers carving around the pie
    // Left figure: Britain / Germany
    `<rect x="158" y="84" width="22" height="30" rx="3" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.3"/>`,
    `<circle cx="169" cy="75" r="7" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(169, 101, 'UK/DE', { fill: CRT.red, size: 4.5, anchor: 'middle' }),
    `<line x1="180" y1="98" x2="196" y2="116" stroke="${CRT.red}" stroke-width="1.6"/>`,

    // Top-right figure: Russia / France
    `<rect x="278" y="84" width="22" height="30" rx="3" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    `<circle cx="289" cy="75" r="7" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(289, 101, 'RU/FR', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    `<line x1="278" y1="98" x2="262" y2="116" stroke="${CRT.cyan}" stroke-width="1.6"/>`,

    // Far-right figure: Meiji Japan
    `<rect x="284" y="132" width="20" height="26" rx="3" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.3"/>`,
    `<circle cx="294" cy="124" r="6" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(294, 148, 'JP', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    `<line x1="284" y1="142" x2="270" y2="136" stroke="${CRT.green}" stroke-width="1.5"/>`,

    // Background protesting Qing / Boxer figure
    `<circle cx="230" cy="64" r="7" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    `<path d="M220 72 L240 72 L244 96 L216 96 Z" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<line x1="216" y1="74" x2="206" y2="62" stroke="${CRT.green}" stroke-width="1.5"/>`,
    `<line x1="244" y1="74" x2="254" y2="62" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(230, 86, 'RESIST', { fill: CRT.green, size: 4.4, anchor: 'middle' }),

    // Callout 1: Spheres of Influence (Top Left)
    `<rect x="14" y="34" width="134" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(20, 46, 'SPHERES OF INFLUENCE', { fill: CRT.red, size: 5.1 }),
    label(20, 56, 'EXCLUSIVE TRADE, RAIL &', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(20, 64, 'PORT RIGHTS (1890s)', { fill: CRT.red, size: 4.3 }),
    `<line x1="148" y1="54" x2="188" y2="112" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 2: Resource Extraction (Bottom Left)
    `<rect x="14" y="114" width="134" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(20, 126, 'RESOURCE EXTRACTION', { fill: CRT.amber, size: 5.1 }),
    label(20, 136, 'TEA, SILK, COAL & SILVER;', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(20, 144, 'UNEQUAL TREATIES & PORTS', { fill: CRT.amber, size: 4.3 }),
    `<line x1="148" y1="132" x2="182" y2="132" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 3: Inter-Imperial Rivalry (Top Right)
    `<rect x="312" y="34" width="134" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(318, 46, 'IMPERIAL RIVALRY', { fill: CRT.cyan, size: 5.1 }),
    label(318, 56, 'BRITAIN, GERMANY, RUSSIA,', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(318, 64, 'FRANCE & JAPAN COMPETE', { fill: CRT.cyan, size: 4.3 }),
    `<line x1="312" y1="54" x2="294" y2="74" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Callout 4: Resistance (Bottom Right)
    `<rect x="312" y="114" width="134" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(318, 126, 'RESISTANCE & BACKLASH', { fill: CRT.green, size: 5.1 }),
    label(318, 136, 'TAIPING, SELF-STRENGTHENING', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(318, 144, '& BOXER UPRISING (1899–1901)', { fill: CRT.green, size: 4.2 }),
    `<line x1="312" y1="120" x2="244" y2="84" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="3 2"/>`,

    // Footer
    `<rect x="14" y="180" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 192, 'SATIRE MESSAGE: INDUSTRIAL EMPIRES CARVED QING CHINA INTO ECONOMIC SPHERES WITHOUT FORMAL PARTITION.', { fill: CRT.amber, size: 4.7 }),
    label(24, 202, 'FOREIGN EXTRACTION & MISSIONARY PRIVILEGE SPARKED THE ANTI-IMPERIAL BOXER REBELLION (1899–1901).', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Retro-OS SVG political cartoon analysis of Carving Up China showing spheres of influence, resource extraction, imperial rivalry, and local resistance', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 29. Unit 5 — Colonization vs. Economic Imperialism vs. Modernization Matrix
// ---------------------------------------------------------------------------
function renderColonizationMatrix() {
  const cols = [
    { name: 'FORMAL COLONIZATION', sub: 'India / Africa', color: CRT.red },
    { name: 'ECONOMIC IMPERIALISM', sub: 'Qing China / Latin America', color: CRT.amber },
    { name: 'STATE MODERNIZATION', sub: 'Meiji Japan / Siam', color: CRT.green }
  ];

  const rows = [
    [
      'SOVEREIGNTY',
      ['Direct or indirect', 'European colonial rule'],
      ['Nominal independence;', 'foreign leverage & debt'],
      ['Retained sovereignty via', 'reform & diplomacy']
    ],
    [
      'MECHANISM',
      ['Conquest, Berlin Conf.,', 'British Raj viceroys'],
      ['Unequal treaties, spheres,', 'rail/banana monopolies'],
      ['Meiji Constitution, rail,', 'Siam buffer diplomacy']
    ],
    [
      'ECONOMIC ROLE',
      ['Raw exports (cotton,', 'rubber, ivory) & markets'],
      ['Treaty ports, opium/tea,', 'guano, copper & beef'],
      ['State-backed industry,', 'zaibatsu & modern army']
    ],
    [
      'OUTCOME',
      ['Sepoy (1857), Adwa (1896),', 'anti-colonial nationalism'],
      ['Boxer Rebellion (1900),', 'Mexican Rev. (1910)'],
      ['Japan became imperial;', 'Siam stayed independent']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 96 + i * 126;
    return [
      `<rect x="${x}" y="28" width="122" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 61, 38.5, c.name, { fill: c.color, size: 5.1, anchor: 'middle' }),
      label(x + 61, 47.5, c.sub, { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' })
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
      label(52, y + 17.5, row[0], { fill: CRT.cyan, size: 4.9, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'IMPERIAL ENCOUNTERS · FORMAL vs. ECONOMIC vs. MODERNIZATION', { fill: CRT.green, size: 8.6 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="458" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'SOCIETIES FACED FORMAL CONQUEST, INFORMAL ECONOMIC CONTROL, OR DEFENSIVE STATE MODERNIZATION.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Formal Colonization (India and Africa), Economic Imperialism (Qing China and Latin America), and State-Led Modernization (Meiji Japan and Siam)', body, '0 0 484 232');
}

// ---------------------------------------------------------------------------
// 30. Unit 5 — Horizontal Timeline (1839 → 1905)
// ---------------------------------------------------------------------------
function renderUnit5Timeline() {
  const events = [
    { x: 38, date: '1839', title: 'OPIUM', sub: 'WAR', color: CRT.red, up: true },
    { x: 102, date: '1857', title: 'SEPOY', sub: 'REBELLION', color: CRT.amber, up: false },
    { x: 166, date: '1868', title: 'MEIJI', sub: 'RESTORATION', color: CRT.green, up: true },
    { x: 230, date: '1882', title: 'CHINESE', sub: 'EXCLUSION ACT', color: CRT.cyan, up: false },
    { x: 294, date: '1884–85', title: 'BERLIN', sub: 'CONFERENCE', color: CRT.red, up: true },
    { x: 358, date: '1896', title: 'BATTLE OF', sub: 'ADWA', color: CRT.green, up: false },
    { x: 422, date: '1905', title: 'RUSSO-', sub: 'JAPANESE WAR', color: CRT.amber, up: true }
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
    label(14, 18, 'NEW IMPERIALISM, RESISTANCE & GLOBAL MIGRATION · 1839 → 1905', { fill: CRT.green, size: 8.4 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'FROM THE 1839 OPIUM WAR & 1857 SEPOY REBELLION TO THE 1884–85 SCRAMBLE FOR AFRICA & EXCLUSION LAWS.', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(24, 204, 'ETHIOPIA (1896) & MEIJI JAPAN (1905) SHATTERED CLAIMS OF EUROPEAN INVINCIBILITY.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline from 1839 Opium War through 1857 Sepoy Rebellion, 1868 Meiji Restoration, 1882 Chinese Exclusion Act, 1884-85 Berlin Conference, and 1896 Battle of Adwa to 1905 Russo-Japanese War', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 31. Unit 5 — Migration Volume (1840–1910) & Raw-Material Export Share
// ---------------------------------------------------------------------------
function renderExportMigrationChart() {
  // Left panel: Free European vs. Asian/Indentured Migration (millions per period)
  const periods = [
    { label: '1840–60', euro: 6.5, asian: 3.2 },
    { label: '1861–85', euro: 14.5, asian: 8.5 },
    { label: '1886–1910', euro: 29.0, asian: 16.0 }
  ];

  const baseY = 160;
  const maxH = 98;
  const maxVal = 32;

  const migBars = periods.map((p, i) => {
    const gx = 36 + i * 62;
    const eH = (p.euro / maxVal) * maxH;
    const aH = (p.asian / maxVal) * maxH;
    return [
      `<rect x="${gx}" y="${(baseY - eH).toFixed(1)}" width="18" height="${eH.toFixed(1)}" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.34" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
      label(gx + 9, baseY - eH - 3, `${p.euro}M`, { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
      `<rect x="${gx + 20}" y="${(baseY - aH).toFixed(1)}" width="18" height="${aH.toFixed(1)}" rx="1.5" fill="${CRT.amber}" fill-opacity="0.32" stroke="${CRT.amber}" stroke-width="1.1"/>`,
      label(gx + 29, baseY - aH - 3, `${p.asian}M`, { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
      label(gx + 19, baseY + 11, p.label, { fill: CRT.green, size: 4.8, anchor: 'middle' })
    ].join('');
  }).join('');

  // Right panel: Primary / Raw-Material Share of Exports (~1900)
  const regions = [
    { name: 'SUB-SAHARAN AFRICA', sub: 'Rubber, gold, palm oil', pct: 92, color: CRT.red },
    { name: 'LATIN AMERICA', sub: 'Coffee, copper, nitrates', pct: 88, color: CRT.amber },
    { name: 'INDIA & SE ASIA', sub: 'Cotton, jute, tin, tea', pct: 82, color: CRT.cyan },
    { name: 'MEIJI JAPAN', sub: 'Silk → manufactures', pct: 52, color: CRT.green }
  ];

  const exportBars = regions.map((r, i) => {
    const y = 58 + i * 29;
    const w = (r.pct / 100) * 180;
    return [
      label(250, y, r.name, { fill: r.color, size: 4.8 }),
      label(430, y, `${r.pct}%`, { fill: r.color, size: 5, anchor: 'end' }),
      `<rect x="250" y="${y + 3}" width="180" height="9" rx="1.5" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`,
      `<rect x="250" y="${y + 3}" width="${w.toFixed(1)}" height="9" rx="1.5" fill="${r.color}" fill-opacity="0.32" stroke="${r.color}" stroke-width="1"/>`,
      label(250, y + 19.5, r.sub.toUpperCase(), { fill: CRT.muted, size: 4, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'GLOBAL MIGRATION (1840–1910) & RAW-MATERIAL EXPORT DEPENDENCE', { fill: CRT.green, size: 8.2 }),

    // Left Panel
    `<rect x="14" y="28" width="214" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(121, 41, 'MIGRATION VOLUME BY PERIOD (MILLIONS)', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    `<line x1="26" y1="160" x2="218" y2="160" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    migBars,
    `<rect x="28" y="175" width="7" height="5" fill="${CRT.cyan}" fill-opacity="0.4" stroke="${CRT.cyan}" stroke-width="0.8"/>`,
    label(38, 179.5, 'FREE EUROPEAN', { fill: CRT.cyan, size: 4.3, weight: 'normal' }),
    `<rect x="114" y="175" width="7" height="5" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="0.8"/>`,
    label(124, 179.5, 'ASIAN / INDENTURED', { fill: CRT.amber, size: 4.3, weight: 'normal' }),

    // Right Panel
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(341, 41, 'RAW-MATERIAL SHARE OF EXPORTS (~1900)', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    exportBars,

    // Footer
    `<rect x="14" y="190" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 202, 'STEAMSHIPS & ABOLITION DROVE SURGING FREE + INDENTURED MIGRATION ACROSS EMPIRES (1840–1910).', { fill: CRT.cyan, size: 4.6 }),
    label(24, 212, 'COLONIES SPECIALIZED >80% IN RAW EXPORTS WHILE INDUSTRIALIZING JAPAN SHIFTED TO MANUFACTURES.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Data chart pairing 1840 to 1910 free and indentured migration volume with raw-material export share across imperial regions', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 32. Unit 6 — WWI Alliances, Fronts & Global Theaters (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderWw1FrontsMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();
  const isHonors = tier === 'honors' || tier === 'advanced';
  const isAdvanced = tier === 'advanced';

  if (isAdvanced) {
    // Global theater map: European fronts + Middle East / Arab Revolt + East Africa + colonial routes
    const regions = [
      // Allied Europe (Britain, France, Italy)
      { d: 'M212 62 L236 58 L242 84 L214 84 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.28 },
      // Central Powers (Germany, Austria-Hungary, Ottoman)
      { d: 'M238 60 L262 60 L272 88 L244 88 Z', fill: CRT.red, stroke: CRT.red, op: 0.3 },
      // Russian Empire (Eastern Front)
      { d: 'M262 52 L322 50 L328 78 L264 78 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.2 },
      // Canada
      { d: 'M72 56 L132 52 L138 78 L78 82 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.18 },
      // India (Raj)
      { d: 'M312 104 L338 102 L342 134 L326 148 L312 126 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
      // ANZAC (Australia)
      { d: 'M378 168 L412 162 L422 186 L390 194 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
      // East Africa Theater
      { d: 'M258 128 L276 130 L272 152 L254 148 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.28 },
      // Middle East / Arab Revolt
      { d: 'M266 94 L296 94 L298 116 L268 116 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.28 }
    ];

    const body = [
      label(14, 18, 'WWI GLOBAL THEATERS & COLONIAL MOBILIZATION · 1914–1918', { fill: CRT.green, size: 8.3 }),
      label(446, 18, 'ADVANCED · GLOBAL', { fill: CRT.amber, size: 5.8, anchor: 'end' }),
      `<g transform="translate(4 6)">${worldLand(CRT.green, 0.07)}</g>`,
      `<g transform="translate(4 6)">${regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join('')}</g>`,

      // Colonial troop mobilization routes -> Europe / Middle East
      arrow(132, 74, 212, 74, CRT.cyan, 1.7), // Canada -> Western Front
      arrow(238, 124, 224, 88, CRT.cyan, 1.5, true), // West/North Africa -> France
      arrow(318, 124, 286, 108, CRT.cyan, 1.7), // India -> Mesopotamia / Middle East
      arrow(384, 172, 288, 114, CRT.cyan, 1.5, true), // ANZAC -> Gallipoli / Egypt

      // Turning point & theater markers
      `<circle cx="228" cy="74" r="3" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.8"/>`,
      `<circle cx="268" cy="88" r="3" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.8"/>`,
      `<circle cx="282" cy="108" r="3.4" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.8"/>`,
      `<circle cx="266" cy="144" r="3.4" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.8"/>`,

      // Labels
      label(106, 68, 'CANADA (~620K)', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
      label(228, 55, 'W. FRONT: MARNE, VERDUN, SOMME', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
      label(284, 48, 'E. FRONT', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
      label(336, 98, 'INDIA (~1.5M)', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
      label(400, 158, 'ANZAC (~400K)', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),

      // Theater callout boxes
      `<rect x="14" y="138" width="152" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
      label(20, 150, 'MIDDLE EAST & ARAB REVOLT', { fill: CRT.amber, size: 4.7 }),
      label(20, 160, 'Gallipoli (1915), Mesopotamia &', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
      label(20, 167, 'Sharif Hussein revolt vs. Ottomans', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

      `<rect x="14" y="175" width="152" height="28" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
      label(20, 187, 'EAST AFRICA & COLONIAL LABOR', { fill: CRT.amber, size: 4.7 }),
      label(20, 197, '1M+ African troops & porters; Askari campaigns', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

      // Legend bar
      `<rect x="14" y="210" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      label(24, 222, 'ALLIED POWERS (CYAN) vs. CENTRAL POWERS (RED) · GLOBAL THEATERS & COLONIAL ROUTES (ARROWS).', { fill: CRT.cyan, size: 4.6 }),
      label(24, 232, 'TOTAL WAR DREW MILLIONS FROM INDIA, AFRICA, CANADA & ANZAC INTO EUROPE, THE MIDDLE EAST & AFRICA.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
    ].join('');

    return frame('Global WWI map showing Allied and Central Powers, Western and Eastern Fronts, key turning points, Middle East Arab Revolt, East Africa theater, and colonial troop mobilization routes from India, Africa, ANZAC, and Canada', body, '0 0 460 246');
  }

  // Standard and Honors: Schematic Europe WWI Map
  const europePowers = [
    // Britain (Allied)
    { d: 'M46 42 L76 38 L82 78 L44 82 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    // France (Allied)
    { d: 'M90 84 L152 80 L156 134 L92 134 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    // Italy (Allied from 1915)
    { d: 'M158 134 L196 134 L212 178 L182 178 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.18 },
    // Germany (Central Power)
    { d: 'M156 56 L242 54 L246 106 L156 106 Z', fill: CRT.red, stroke: CRT.red, op: 0.28 },
    // Austria-Hungary (Central Power)
    { d: 'M188 106 L274 106 L276 142 L190 142 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 },
    // Ottoman Empire (Central Power)
    { d: 'M274 148 L368 148 L368 182 L274 182 Z', fill: CRT.red, stroke: CRT.red, op: 0.22 },
    // Russian Empire (Allied)
    { d: 'M262 34 L434 34 L434 136 L262 136 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.18 }
  ];

  const turningPoints = isHonors ? [
    // Marne (1914)
    `<circle cx="136" cy="100" r="4.2" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(116, 114, 'MARNE (1914)', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    // Verdun (1916)
    `<circle cx="148" cy="96" r="4.2" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(144, 76, 'VERDUN (1916)', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    // Somme (1916)
    `<circle cx="128" cy="88" r="4.2" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(100, 76, 'SOMME (1916)', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    // Gallipoli (1915)
    `<circle cx="282" cy="154" r="4.4" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(282, 169, 'GALLIPOLI (1915)', { fill: CRT.amber, size: 4.7, anchor: 'middle' })
  ] : [];

  const body = [
    label(14, 18, isHonors ? 'WWI EUROPE · ALLIANCES, FRONTS & TURNING POINTS' : 'WWI EUROPE · ALLIED vs. CENTRAL POWERS & FRONTS', { fill: CRT.green, size: 8.4 }),
    label(446, 18, isHonors ? 'HONORS · 1914–1918' : 'STANDARD · 1914–1918', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),

    // Map frame
    `<rect x="14" y="28" width="432" height="160" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    europePowers.map((p) => `<path d="${p.d}" fill="${p.fill}" fill-opacity="${p.op}" stroke="${p.stroke}" stroke-width="1.1"/>`).join(''),

    // Western Front Line (Belgium/NE France)
    `<path d="M142 74 L152 104 L156 124" fill="none" stroke="${CRT.green}" stroke-width="2.4" stroke-dasharray="4 2"/>`,
    label(166, 95, 'WESTERN', { fill: CRT.green, size: 4.6 }),
    label(166, 102, 'FRONT', { fill: CRT.green, size: 4.6 }),

    // Eastern Front Line (Baltic to Galicia)
    `<path d="M254 48 L260 92 L272 130" fill="none" stroke="${CRT.green}" stroke-width="2.4" stroke-dasharray="4 2"/>`,
    label(268, 86, 'EASTERN', { fill: CRT.green, size: 4.6 }),
    label(268, 93, 'FRONT', { fill: CRT.green, size: 4.6 }),

    // Country labels
    label(62, 62, 'BRITAIN', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    label(118, 125, 'FRANCE', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(190, 158, 'ITALY', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(204, 82, 'GERMANY', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(232, 124, 'AUSTRIA-HUNGARY', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(328, 166, 'OTTOMAN EMPIRE', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(354, 84, 'RUSSIAN EMPIRE', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),

    ...turningPoints,

    // Footer & Legend
    `<rect x="14" y="194" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="22" y="202" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(34, 207, 'ALLIED POWERS (UK, FRANCE, RUSSIA, ITALY)', { fill: CRT.cyan, size: 4.6, weight: 'normal' }),
    `<rect x="206" y="202" width="8" height="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(218, 207, 'CENTRAL POWERS (GERMANY, AUSTRIA-HUNGARY, OTTOMAN)', { fill: CRT.red, size: 4.6, weight: 'normal' }),
    label(22, 219, isHonors
      ? 'TURNING POINTS: MARNE (STALEMATE), GALLIPOLI (1915), VERDUN & SOMME (1916 INDUSTRIAL ATTRITION).'
      : 'TRENCH WARFARE LOCKED THE WESTERN FRONT WHILE MOBILE BATTLES FOUGHT ON THE EASTERN FRONT.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame(
    isHonors
      ? 'WWI Europe map showing Allied vs Central Powers, Western and Eastern Fronts, and Marne, Verdun, Somme, and Gallipoli turning points'
      : 'WWI Europe map showing Allied vs Central Powers and the Western and Eastern Fronts',
    body,
    '0 0 460 232'
  );
}

// ---------------------------------------------------------------------------
// 33. Unit 6 — Europe 1914 vs. 1920 (Before & After Empires Map)
// ---------------------------------------------------------------------------
function renderEurope1914Vs1920() {
  const body = [
    label(14, 18, 'EUROPE REDRAWN · FOUR EMPIRES (1914) vs. NEW STATES (1920)', { fill: CRT.green, size: 8.3 }),
    label(446, 18, 'POST-WWI TREATIES', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),

    // Left Panel: 1914 Pre-War Empires
    `<rect x="14" y="28" width="210" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(119, 41, '1914 · PRE-WAR IMPERIAL EUROPE', { fill: CRT.red, size: 6, anchor: 'middle' }),
    // German Empire
    `<path d="M46 56 L108 54 L112 104 L48 104 Z" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(79, 80, 'GERMAN', { fill: CRT.red, size: 5.1, anchor: 'middle' }),
    label(79, 89, 'EMPIRE', { fill: CRT.red, size: 5.1, anchor: 'middle' }),
    // Austro-Hungarian Empire
    `<path d="M64 104 L132 104 L134 146 L66 146 Z" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(99, 124, 'AUSTRO-HUNGARIAN', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(99, 133, 'EMPIRE', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    // Russian Empire
    `<path d="M112 48 L214 48 L214 134 L132 134 L132 104 L112 104 Z" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(172, 90, 'RUSSIAN', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    label(172, 99, 'EMPIRE', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    // Ottoman Empire
    `<path d="M126 150 L214 150 L214 182 L126 182 Z" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(170, 169, 'OTTOMAN EMPIRE', { fill: CRT.green, size: 4.9, anchor: 'middle' }),

    // Right Panel: 1920 Post-Treaty Map
    `<rect x="236" y="28" width="210" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(341, 41, '1920 · NATION-STATES & USSR', { fill: CRT.cyan, size: 6, anchor: 'middle' }),
    // Weimar Germany
    `<path d="M254 58 L296 58 L296 100 L254 100 Z" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(275, 78, 'WEIMAR', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(275, 86, 'GERMANY', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    // Baltic States
    `<rect x="330" y="50" width="24" height="26" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(342, 65, 'BALTICS', { fill: CRT.green, size: 3.9, anchor: 'middle' }),
    // Poland
    `<path d="M298 68 L334 68 L334 102 L298 102 Z" fill="${CRT.cyan}" fill-opacity="0.26" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(316, 87, 'POLAND', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    // Czechoslovakia
    `<rect x="278" y="104" width="44" height="16" fill="${CRT.green}" fill-opacity="0.24" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(300, 114, 'CZECHOSLOVAKIA', { fill: CRT.green, size: 3.8, anchor: 'middle' }),
    // Austria / Hungary
    `<rect x="278" y="122" width="20" height="13" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="0.8"/>`,
    `<rect x="300" y="122" width="22" height="13" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="0.8"/>`,
    label(300, 130.5, 'AUS | HUN', { fill: CRT.muted, size: 3.7, anchor: 'middle' }),
    // Yugoslavia
    `<rect x="284" y="137" width="38" height="16" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(303, 147, 'YUGOSLAVIA', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
    // USSR
    `<path d="M356 48 L438 48 L438 134 L340 134 L340 78 L356 78 Z" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(396, 92, 'USSR', { fill: CRT.red, size: 5.8, anchor: 'middle' }),
    label(396, 102, '(SOVIET UNION)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    // Republic of Turkey
    `<path d="M342 152 L434 152 L434 182 L342 182 Z" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(388, 169, 'REP. OF TURKEY', { fill: CRT.green, size: 4.9, anchor: 'middle' }),

    // Footer
    `<rect x="14" y="196" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'FOUR EMPIRES COLLAPSED: GERMAN, AUSTRO-HUNGARIAN, RUSSIAN & OTTOMAN.', { fill: CRT.cyan, size: 4.7 }),
    label(24, 218, 'VERSAILLES & POST-WAR TREATIES CREATED POLAND, CZECHOSLOVAKIA, YUGOSLAVIA, BALTICS, USSR & TURKEY.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Before and after map of Europe comparing the 1914 German, Austro-Hungarian, Russian, and Ottoman Empires with 1920 Poland, Czechoslovakia, Yugoslavia, Baltic states, Weimar Germany, USSR, and Turkey', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 34. Unit 6 — WWI Military & Civilian Casualties Bar Chart
// ---------------------------------------------------------------------------
function renderWwiCasualtiesChart() {
  const countries = [
    { name: 'RUSSIA', mil: 1.81, civ: 1.50, note: '' },
    { name: 'OTTOMAN EMPIRE', mil: 0.77, civ: 2.15, note: 'Armenian genocide & famine' },
    { name: 'GERMANY', mil: 2.04, civ: 0.43, note: '' },
    { name: 'FRANCE', mil: 1.40, civ: 0.30, note: 'Incl. colonial troops' },
    { name: 'AUSTRIA-HUNGARY', mil: 1.10, civ: 0.47, note: '' },
    { name: 'ITALY', mil: 0.65, civ: 0.59, note: '' },
    { name: 'BRITAIN & EMPIRE', mil: 0.89, civ: 0.11, note: 'UK, India, ANZAC, Canada, Africa' },
    { name: 'UNITED STATES', mil: 0.12, civ: 0.00, note: 'Entered Apr 1917' }
  ];

  const maxTotal = 3.5;
  const barX = 128;
  const barMaxW = 194;

  const bars = countries.map((c, i) => {
    const y = 44 + i * 20;
    const total = c.mil + c.civ;
    const mW = (c.mil / maxTotal) * barMaxW;
    const cW = (c.civ / maxTotal) * barMaxW;
    return [
      label(122, y + 8.5, c.name, { fill: CRT.green, size: 4.8, anchor: 'end' }),
      `<rect x="${barX}" y="${y}" width="${barMaxW}" height="11" rx="1.5" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="0.6"/>`,
      `<rect x="${barX}" y="${y}" width="${mW.toFixed(1)}" height="11" rx="1" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="0.9"/>`,
      c.civ > 0 ? `<rect x="${(barX + mW).toFixed(1)}" y="${y}" width="${cW.toFixed(1)}" height="11" rx="1" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>` : '',
      label(barX + mW + cW + 5, y + 8.5, `${total.toFixed(2)}M`, { fill: CRT.cyan, size: 4.7 }),
      c.note ? label(364, y + 8.5, c.note, { fill: CRT.muted, size: 3.9, weight: 'normal' }) : ''
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'WWI MILITARY & CIVILIAN DEATHS BY COUNTRY (MILLIONS)', { fill: CRT.green, size: 8.5 }),
    label(446, 18, '~20M TOTAL DEAD', { fill: CRT.red, size: 6, anchor: 'end' }),

    // Legend
    `<rect x="14" y="26" width="8" height="6" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(26, 31.5, 'MILITARY DEAD', { fill: CRT.red, size: 4.6, weight: 'normal' }),
    `<rect x="108" y="26" width="8" height="6" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(120, 31.5, 'CIVILIAN DEAD (BLOCKADE, FAMINE, GENOCIDE)', { fill: CRT.amber, size: 4.6, weight: 'normal' }),

    bars,

    // Global & colonial callout footer
    `<rect x="14" y="208" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 220, 'GLOBAL & COLONIAL SCALE: BRITAIN & FRANCE MOBILIZED MILLIONS FROM INDIA, AFRICA, ANZAC & CANADA.', { fill: CRT.cyan, size: 4.6 }),
    label(24, 230, 'OVER 4M COLONIAL SOLDIERS & LABORERS SERVED; TOTAL WAR BLURRED MILITARY & CIVILIAN FRONTS.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Bar chart of WWI military and civilian casualties across Russia, Ottoman Empire, Germany, France, Austria-Hungary, Italy, Britain and Empire colonial forces, and the United States', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 35. Unit 6 — Interwar Totalitarian Regimes Comparison Matrix
// ---------------------------------------------------------------------------
function renderTotalitarianMatrix() {
  const cols = [
    { name: 'FASCISM (ITALY)', sub: 'Mussolini · 1922', color: CRT.amber },
    { name: 'NAZISM (GERMANY)', sub: 'Hitler · 1933', color: CRT.red },
    { name: 'STALINISM (USSR)', sub: 'Stalin · 1928–53', color: CRT.cyan },
    { name: 'JAPANESE MILITARISM', sub: 'Military / Hirohito · 1930s', color: CRT.green }
  ];

  const rows = [
    [
      'LEADER / STATE',
      ['Il Duce; one-party', 'corporate fascist state'],
      ['Führerprinzip; total', 'Nazi party dictatorship'],
      ['General Secretary;', 'Communist Party state'],
      ['Military cabinet;', 'emperor as divine symbol']
    ],
    [
      'ECONOMY',
      ['Private capital kept;', 'state-guided syndicates'],
      ['Private firms + state', 'rearmament & autarky'],
      ['Command economy;', '5-Year Plans, collectives'],
      ['Zaibatsu conglomerates', 'allied with military']
    ],
    [
      'IDEOLOGY / TARGET',
      ['Ultranationalism;', 'anti-communist; empire'],
      ['Aryan racial supremacy;', 'antisemitism, Lebensraum'],
      ['Marxism-Leninism;', 'purge "class enemies"'],
      ['Pan-Asian empire;', 'anti-Western expansion']
    ],
    [
      'CONTROL METHODS',
      ['Blackshirts, OVRA', 'secret police, censorship'],
      ['SS, Gestapo, camps,', 'Nuremberg Laws, rallies'],
      ['NKVD, Gulag camps,', 'Great Purge, show trials'],
      ['Kempeitai police,', 'Thought Control, Bushido']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 88 + i * 110;
    return [
      `<rect x="${x}" y="28" width="106" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 53, 38.5, c.name, { fill: c.color, size: 4.7, anchor: 'middle' }),
      label(x + 53, 47.5, c.sub, { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 57 + r * 35;
    const cells = row.slice(1).map((lines, i) => {
      const x = 88 + i * 110;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="106" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 5, y + 12, lines[0], { fill: color, size: 4.5 }),
        label(x + 5, y + 22.5, lines[1], { fill: CRT.muted, size: 4.3, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="72" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(48, y + 17.5, row[0], { fill: CRT.green, size: 4.5, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'INTERWAR AUTHORITARIANISM · FASCISM vs. NAZISM vs. STALINISM vs. JAPAN', { fill: CRT.green, size: 8.5 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="514" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'ALL FOUR REGIMES USED PROPAGANDA, SECRET POLICE & MILITARIZED MOBILIZATION DESPITE COMPETING IDEOLOGIES.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Italian Fascism, German Nazism, Soviet Stalinism, and Japanese Militarism across leader and state, economy, ideology and targets, and methods of control', body, '0 0 538 232');
}

// ---------------------------------------------------------------------------
// 36. Unit 6 — Post-Ottoman Middle East Mandate System Map (~1920–1923)
// ---------------------------------------------------------------------------
function renderMiddleEastMandatesMap() {
  const body = [
    label(14, 18, 'POST-OTTOMAN MANDATE SYSTEM · SYKES-PICOT & TURKEY (~1920–1923)', { fill: CRT.green, size: 8.1 }),
    label(446, 18, 'LEAGUE MANDATES', { fill: CRT.muted, size: 5.8, anchor: 'end', weight: 'normal' }),

    // Map frame
    `<rect x="14" y="28" width="280" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,

    // Republic of Turkey (Anatolia - Independent 1923)
    `<path d="M38 44 L176 44 L176 80 L38 80 Z" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(107, 61, 'REPUBLIC OF TURKEY', { fill: CRT.green, size: 5.5, anchor: 'middle' }),
    label(107, 71, '(INDEPENDENT 1923 · ATATÜRK)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    // French Mandate: Syria & Lebanon
    `<path d="M104 82 L172 82 L162 118 L104 118 Z" fill="${CRT.cyan}" fill-opacity="0.26" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<rect x="94" y="92" width="14" height="24" fill="${CRT.cyan}" fill-opacity="0.34" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(138, 99, 'SYRIA', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(138, 108, '(FRENCH)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(82, 105, 'LEBANON', { fill: CRT.cyan, size: 4.1, anchor: 'end' }),

    // British Mandate: Palestine & Transjordan
    `<path d="M90 118 L110 118 L108 152 L90 152 Z" fill="${CRT.red}" fill-opacity="0.32" stroke="${CRT.red}" stroke-width="1.1"/>`,
    `<path d="M110 118 L156 118 L148 164 L110 152 Z" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(84, 136, 'PALESTINE', { fill: CRT.red, size: 4.2, anchor: 'end' }),
    label(132, 138, 'TRANSJORDAN', { fill: CRT.red, size: 4.3, anchor: 'middle' }),

    // British Mandate: Iraq (Mesopotamia)
    `<path d="M162 88 L228 96 L246 146 L176 148 L156 118 Z" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(202, 118, 'IRAQ', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(202, 128, '(BRITISH MANDATE)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    // Arabian Peninsula (Hejaz / Nejd -> Saudi Arabia)
    `<path d="M118 162 L248 162 L268 192 L126 192 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(190, 180, 'ARABIAN PENINSULA (HEJAZ / NEJD)', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),

    // Sidebar: Key Agreements & Impacts
    `<rect x="302" y="28" width="144" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(310, 42, 'MANDATE PARTITION', { fill: CRT.green, size: 5.5 }),

    `<rect x="310" y="50" width="128" height="36" rx="2.5" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(316, 61, 'BRITISH MANDATES', { fill: CRT.red, size: 4.8 }),
    label(316, 70, 'Iraq, Transjordan & Palestine', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(316, 78, '(1917 Balfour Decl. tensions)', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    `<rect x="310" y="92" width="128" height="34" rx="2.5" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(316, 103, 'FRENCH MANDATES', { fill: CRT.cyan, size: 4.8 }),
    label(316, 112, 'Syria & Lebanon carved via', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(316, 120, 'Sykes-Picot (1916) & San Remo', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    `<rect x="310" y="132" width="128" height="38" rx="2.5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(316, 143, 'TURKISH INDEPENDENCE', { fill: CRT.green, size: 4.8 }),
    label(316, 152, 'Mustafa Kemal (Atatürk) led', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(316, 160, 'resistance; Treaty of Lausanne', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    label(310, 184, 'BROKEN WARTIME PROMISES:', { fill: CRT.amber, size: 4.4 }),
    label(310, 193, 'McMahon-Hussein vs. Sykes-Picot', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    // Footer
    `<rect x="14" y="206" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 221, 'LEAGUE OF NATIONS MANDATES REPLACED OTTOMAN RULE WITH BRITISH & FRENCH CONTROL, IGNITING ARAB NATIONALISM.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Map of the post-Ottoman Middle East Mandate System showing British mandates in Palestine, Transjordan, and Iraq, French mandates in Syria and Lebanon, and the independent Republic of Turkey', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 37. Unit 6 — Great Depression Unemployment & Industrial Drop (1929–1939)
// ---------------------------------------------------------------------------
function renderDepressionUnemploymentChart() {
  const years = ['1929', '1932', '1935', '1939'];
  const xPosL = [38, 92, 146, 200];
  const xPosR = [262, 316, 370, 424];

  // Left panel: Unemployment Rate % (0%..35% mapped to y: 162..54)
  const yUnemp = (pct) => 162 - (pct / 35) * 108;
  const unempSeries = [
    { name: 'GERMANY', color: CRT.red, vals: [8, 30, 12, 2] },
    { name: 'U.S.', color: CRT.cyan, vals: [3, 24, 20, 17] },
    { name: 'BRITAIN', color: CRT.amber, vals: [10, 22, 15, 9] },
    { name: 'JAPAN', color: CRT.green, vals: [4, 7, 4, 3] }
  ];

  // Right panel: Industrial Production Index (1929 = 100; 40..180 mapped to y: 162..54)
  const yProd = (idx) => 162 - ((idx - 40) / 140) * 108;
  const prodSeries = [
    { name: 'JAPAN', color: CRT.green, vals: [100, 98, 138, 165] },
    { name: 'GERMANY', color: CRT.red, vals: [100, 58, 95, 125] },
    { name: 'BRITAIN', color: CRT.amber, vals: [100, 84, 108, 120] },
    { name: 'U.S.', color: CRT.cyan, vals: [100, 54, 76, 102] }
  ];

  const drawLines = (series, xArr, yFn) => series.map((s) => {
    const pts = s.vals.map((v, i) => `${xArr[i]},${yFn(v).toFixed(1)}`).join(' ');
    const dots = s.vals.map((v, i) => `<circle cx="${xArr[i]}" cy="${yFn(v).toFixed(1)}" r="2.6" fill="${s.color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="1.8"/>${dots}`;
  }).join('');

  const body = [
    label(14, 18, 'THE GREAT DEPRESSION · UNEMPLOYMENT & INDUSTRIAL OUTPUT (1929–1939)', { fill: CRT.green, size: 8.1 }),

    // Left Panel: Unemployment %
    `<rect x="14" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(119, 41, 'UNEMPLOYMENT RATE (%)', { fill: CRT.cyan, size: 5.5, anchor: 'middle' }),
    `<line x1="28" y1="162" x2="212" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="28" y1="${yUnemp(30).toFixed(1)}" x2="212" y2="${yUnemp(30).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.6" stroke-dasharray="2 2"/>`,
    label(26, yUnemp(30) + 2, '30%', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    `<line x1="28" y1="${yUnemp(15).toFixed(1)}" x2="212" y2="${yUnemp(15).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.6" stroke-dasharray="2 2"/>`,
    label(26, yUnemp(15) + 2, '15%', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    drawLines(unempSeries, xPosL, yUnemp),
    years.map((yr, i) => label(xPosL[i], 173, yr, { fill: CRT.green, size: 4.8, anchor: 'middle' })).join(''),

    // Right Panel: Industrial Production Index
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(341, 41, 'INDUSTRIAL PRODUCTION (1929 = 100)', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    `<line x1="250" y1="162" x2="434" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="250" y1="${yProd(100).toFixed(1)}" x2="434" y2="${yProd(100).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.8" stroke-dasharray="3 2"/>`,
    label(248, yProd(100) + 2, '100', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    label(248, yProd(160) + 2, '160', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    drawLines(prodSeries, xPosR, yProd),
    years.map((yr, i) => label(xPosR[i], 173, yr, { fill: CRT.green, size: 4.8, anchor: 'middle' })).join(''),

    // Legend & Footer
    `<rect x="14" y="190" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="24" y1="201" x2="38" y2="201" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(42, 203.5, 'U.S. (NEW DEAL)', { fill: CRT.cyan, size: 4.5, weight: 'normal' }),
    `<line x1="122" y1="201" x2="136" y2="201" stroke="${CRT.red}" stroke-width="2"/>`,
    label(140, 203.5, 'GERMANY (REARMAMENT)', { fill: CRT.red, size: 4.5, weight: 'normal' }),
    `<line x1="244" y1="201" x2="258" y2="201" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(262, 203.5, 'BRITAIN', { fill: CRT.amber, size: 4.5, weight: 'normal' }),
    `<line x1="318" y1="201" x2="332" y2="201" stroke="${CRT.green}" stroke-width="2"/>`,
    label(336, 203.5, 'JAPAN (STIMULUS & EXPANSION)', { fill: CRT.green, size: 4.5, weight: 'normal' }),
    label(24, 217, '1932 COLLAPSE HIT U.S. & GERMANY HARDEST; REARMAMENT & STATE SPENDING DROVE UNEVEN 1930s RECOVERY.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Line chart of Great Depression unemployment rates and industrial production index from 1929 to 1939 across the United States, Germany, Britain, and Japan', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 38. Unit 6 — Road to WWII: Aggression & Appeasement Timeline (1931 → 1939)
// ---------------------------------------------------------------------------
function renderAppeasementTimeline() {
  const events = [
    { x: 42, date: '1931', title: 'MANCHURIA', sub: 'JAPAN INVADES', color: CRT.amber, up: true },
    { x: 118, date: '1933', title: 'HITLER NAMED', sub: 'CHANCELLOR', color: CRT.red, up: false },
    { x: 194, date: '1935', title: 'ETHIOPIA', sub: 'ITALY INVADES', color: CRT.amber, up: true },
    { x: 270, date: '1937', title: 'NANJING', sub: 'TOTAL WAR IN ASIA', color: CRT.red, up: false },
    { x: 346, date: '1938', title: 'MUNICH', sub: 'APPEASEMENT PACT', color: CRT.cyan, up: true },
    { x: 422, date: '1939', title: 'POLAND', sub: 'WWII BEGINS', color: CRT.red, up: false }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.9, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ROAD TO WWII · AGGRESSION & APPEASEMENT TIMELINE (1931 → 1939)', { fill: CRT.green, size: 8.4 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'LEAGUE OF NATIONS FAILED TO HALT JAPAN IN MANCHURIA (1931) & ITALY IN ETHIOPIA (1935).', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(24, 204, 'MUNICH APPEASEMENT (1938) FAILED TO STOP HITLER; THE SEPT 1939 INVASION OF POLAND LAUNCHED WWII.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of aggression and appeasement from 1931 Manchuria through 1933 Hitler Chancellor, 1935 Ethiopia, 1937 Nanjing, and 1938 Munich Agreement to the 1939 Invasion of Poland', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 39. Unit 7 — WWII Europe & North Africa Theater (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderWw2EuropeNorthAfricaMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();
  const isHonors = tier === 'honors' || tier === 'advanced';
  const isAdvanced = tier === 'advanced';

  const titleText = isAdvanced
    ? 'WWII EUROPE & N. AFRICA · BARBAROSSA, TURNING POINTS & YALTA/POTSDAM'
    : isHonors
      ? 'WWII EUROPE & N. AFRICA · AXIS PEAK (1942) & TURNING POINTS'
      : 'WWII EUROPE & N. AFRICA · AXIS EXPANSION (1942) & LIBERATION';
  const tierTag = isAdvanced
    ? 'ADVANCED · 1941–1945'
    : isHonors
      ? 'HONORS · 1942–1945'
      : 'STANDARD · 1942–1945';

  // Schematic Europe & North Africa in map box x: 14..446, y: 28..194
  const regions = [
    // Britain (Allied)
    { d: 'M36 44 L64 40 L68 78 L34 82 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.28 },
    // Neutral Spain / Portugal
    { d: 'M32 108 L76 108 L72 144 L30 142 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.14 },
    // Neutral Sweden
    { d: 'M148 32 L176 32 L172 60 L146 58 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.14 },
    // Axis-Occupied / Axis Europe (1942 Peak: France, Germany, Italy, Poland, Balkans, W. USSR)
    { d: 'M80 80 L142 74 L196 66 L262 60 L292 84 L268 122 L222 134 L188 124 L178 158 L154 156 L142 128 L82 124 Z', fill: CRT.red, stroke: CRT.red, op: 0.24 },
    // Axis North Africa (Libya / Tunisia / Algeria 1942)
    { d: 'M82 154 L196 158 L202 184 L82 182 Z', fill: CRT.red, stroke: CRT.red, op: 0.20 },
    // Allied Egypt / Middle East
    { d: 'M206 160 L276 160 L278 186 L206 186 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    // Neutral Turkey
    { d: 'M256 130 L322 130 L322 152 L256 152 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.14 },
    // USSR (Allied, east of 1942 front)
    { d: 'M262 34 L434 34 L434 128 L272 128 L292 84 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.20 }
  ];

  // Honors & Advanced: 4 key turning points
  const turningPoints = isHonors ? [
    // D-Day / Normandy (June 1944)
    `<circle cx="92" cy="86" r="4.2" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(92, 77, 'D-DAY (NORMANDY 1944)', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // Sicily / Italy (1943)
    `<circle cx="168" cy="152" r="4.2" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(168, 166, 'SICILY / ITALY (1943)', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // El Alamein (1942)
    `<circle cx="222" cy="172" r="4.2" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(238, 181, 'EL ALAMEIN (1942)', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // Stalingrad (1942–43)
    `<circle cx="312" cy="96" r="4.4" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(344, 102, 'STALINGRAD (1942–43)', { fill: CRT.amber, size: 4.4, anchor: 'middle' })
  ] : [];

  // Advanced: Operation Barbarossa advance lines (1941) & Yalta/Potsdam post-war division zones (1945)
  const advancedLayer = isAdvanced ? [
    // Operation Barbarossa (1941) dashed red advance lines toward Leningrad, Moscow, Stalingrad
    arrow(218, 72, 272, 50, CRT.red, 1.5, true), // Toward Leningrad
    arrow(224, 82, 286, 74, CRT.red, 1.5, true), // Toward Moscow
    arrow(226, 94, 304, 96, CRT.red, 1.5, true), // Toward Stalingrad
    label(254, 44, 'BARBAROSSA (1941)', { fill: CRT.red, size: 4.2, anchor: 'middle' }),

    // Yalta / Potsdam Post-War Division Zones (Iron Curtain line & Western/Soviet zones)
    `<rect x="136" y="72" width="38" height="34" rx="2" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="2 2"/>`,
    `<rect x="174" y="72" width="54" height="34" rx="2" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="2 2"/>`,
    `<line x1="174" y1="62" x2="174" y2="132" stroke="${CRT.green}" stroke-width="1.8" stroke-dasharray="3 2"/>`,
    label(155, 67, 'WEST ZONE', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
    label(202, 67, 'SOVIET ZONE', { fill: CRT.red, size: 3.9, anchor: 'middle' }),
    label(174, 139, 'YALTA / POTSDAM LINE (1945)', { fill: CRT.green, size: 4.1, anchor: 'middle' })
  ] : [];

  const body = [
    label(14, 18, titleText, { fill: CRT.green, size: isAdvanced ? 7.8 : 8.2 }),
    label(446, 18, tierTag, { fill: isAdvanced ? CRT.amber : CRT.muted, size: 5.6, anchor: 'end', weight: isAdvanced ? 'bold' : 'normal' }),

    // Map frame
    `<rect x="14" y="28" width="432" height="166" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join(''),

    // Allied liberation arrows
    arrow(56, 76, 88, 90, CRT.cyan, 2), // UK -> France
    arrow(212, 168, 174, 168, CRT.cyan, 1.8), // Egypt -> N. Africa
    arrow(152, 166, 166, 148, CRT.cyan, 1.8), // N. Africa -> Sicily/Italy
    arrow(318, 86, 236, 86, CRT.cyan, 2), // USSR -> Eastern Europe

    // Base map labels
    label(50, 62, 'BRITAIN', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(112, 108, 'FRANCE', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(170, 94, 'GERMANY', { fill: CRT.red, size: 5, anchor: 'middle' }),
    label(164, 138, 'ITALY', { fill: CRT.red, size: 4.5, anchor: 'middle' }),
    label(122, 172, 'AXIS N. AFRICA', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    label(248, 172, 'EGYPT', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    label(368, 72, 'USSR', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(284, 143, 'TURKEY', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    ...turningPoints,
    ...advancedLayer,

    // Footer & Legend
    `<rect x="14" y="200" width="432" height="36" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="22" y="208" width="8" height="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(34, 213, 'AXIS PEAK CONTROL (1942)', { fill: CRT.red, size: 4.5, weight: 'normal' }),
    `<rect x="150" y="208" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(162, 213, 'ALLIED LIBERATION ARROWS', { fill: CRT.cyan, size: 4.5, weight: 'normal' }),
    isHonors ? `<circle cx="282" cy="211" r="3" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>` : '',
    isHonors ? label(290, 213, 'TURNING POINTS', { fill: CRT.amber, size: 4.5, weight: 'normal' }) : '',
    label(22, 227, isAdvanced
      ? 'BARBAROSSA (1941) STALLED AT STALINGRAD; YALTA & POTSDAM (1945) DIVIDED GERMANY & EASTERN EUROPE.'
      : isHonors
        ? 'EL ALAMEIN (1942), STALINGRAD (1942–43), SICILY (1943) & D-DAY (1944) REVERSED AXIS EXPANSION.'
        : 'ALLIED COUNTEROFFENSIVES FROM BRITAIN, NORTH AFRICA & THE USSR LIBERATED AXIS-OCCUPIED EUROPE.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Tiered map of WWII Europe and North Africa showing Axis peak expansion in 1942, Allied liberation arrows, and optional turning points, Operation Barbarossa, and Yalta-Potsdam post-war division zones', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 40. Unit 7 — WWII Pacific & Asia Theater (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderWw2PacificAsiaMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();
  const isHonors = tier === 'honors' || tier === 'advanced';
  const isAdvanced = tier === 'advanced';

  const titleText = isAdvanced
    ? 'WWII PACIFIC & ASIA · ISLAND-HOPPING, CBI THEATER & SUPPLY LINES'
    : isHonors
      ? 'WWII PACIFIC & ASIA · JAPANESE PEAK (1942) & TURNING POINTS'
      : 'WWII PACIFIC & ASIA · JAPANESE EXPANSION (1942) & ISLAND-HOPPING';
  const tierTag = isAdvanced
    ? 'ADVANCED · 1941–1945'
    : isHonors
      ? 'HONORS · 1941–1945'
      : 'STANDARD · 1941–1945';

  // Schematic Asia-Pacific in map box x: 14..446, y: 28..194
  const regions = [
    // India (British / Allied)
    { d: 'M32 76 L76 74 L88 104 L62 138 L36 108 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
    // Interior China (Nationalist / Communist resistance)
    { d: 'M88 46 L158 46 L158 96 L90 96 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.16 },
    // Japan's 1942 Peak Expansion (Manchuria, Coastal China, Japan, Indochina, Burma, Malaya, Philippines, Dutch E. Indies, W. Pacific)
    { d: 'M158 44 L232 44 L244 74 L214 96 L282 118 L272 152 L176 156 L104 146 L94 102 L158 96 Z', fill: CRT.red, stroke: CRT.red, op: 0.22 },
    // Home Islands of Japan
    { d: 'M218 56 L236 52 L242 74 L222 80 Z', fill: CRT.red, stroke: CRT.red, op: 0.36 },
    // Australia (Allied base)
    { d: 'M198 164 L258 162 L268 188 L206 190 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 }
  ];

  // Honors & Advanced: Pearl Harbor, Midway, Iwo Jima/Okinawa, Hiroshima/Nagasaki
  const turningPoints = isHonors ? [
    // Pearl Harbor (Dec 1941)
    `<circle cx="412" cy="96" r="4.4" fill="${CRT.red}" fill-opacity="0.4" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(408, 86, 'PEARL HARBOR (1941)', { fill: CRT.red, size: 4.3, anchor: 'end' }),
    // Midway (June 1942)
    `<circle cx="348" cy="86" r="4.2" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(348, 76, 'MIDWAY (1942)', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // Iwo Jima / Okinawa (1945)
    `<circle cx="256" cy="92" r="4.2" fill="${CRT.amber}" fill-opacity="0.38" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(292, 95, 'IWO JIMA / OKINAWA', { fill: CRT.amber, size: 4.2 }),
    // Hiroshima / Nagasaki (Aug 1945)
    `<circle cx="222" cy="70" r="4.4" fill="${CRT.amber}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(246, 56, 'HIROSHIMA / NAGASAKI (1945)', { fill: CRT.amber, size: 4.3 })
  ] : [];

  // Advanced: China-Burma-India (CBI) theater & Allied supply lines (Burma Road / Hump)
  const advancedLayer = isAdvanced ? [
    `<rect x="68" y="84" width="52" height="32" rx="3" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    label(94, 125, 'CBI THEATER', { fill: CRT.green, size: 4.2, anchor: 'middle' }),
    // The Hump (airlift from NE India over Himalayas into SW China)
    arrow(68, 92, 114, 78, CRT.green, 1.7, true),
    label(88, 72, 'THE HUMP (AIRLIFT)', { fill: CRT.green, size: 4.0, anchor: 'middle' }),
    // Burma / Ledo Road
    arrow(72, 108, 112, 92, CRT.amber, 1.7),
    label(116, 105, 'BURMA ROAD', { fill: CRT.amber, size: 4.0 })
  ] : [];

  const body = [
    label(14, 18, titleText, { fill: CRT.green, size: isAdvanced ? 7.7 : 8.0 }),
    label(446, 18, tierTag, { fill: isAdvanced ? CRT.amber : CRT.muted, size: 5.6, anchor: 'end', weight: isAdvanced ? 'bold' : 'normal' }),

    // Map frame
    `<rect x="14" y="28" width="432" height="166" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join(''),

    // Allied Island-Hopping Arrows
    arrow(404, 102, 266, 98, CRT.cyan, 2), // Central Pacific drive
    arrow(248, 166, 248, 116, CRT.cyan, 2), // SW Pacific drive (MacArthur)
    arrow(252, 98, 234, 78, CRT.cyan, 1.8), // Approach to Japan

    // Base labels
    label(56, 104, 'INDIA', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(126, 66, 'CHINA', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    label(194, 68, 'JAPAN', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(192, 128, '1942 JAPANESE PEAK', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(232, 180, 'AUSTRALIA', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(346, 122, 'ISLAND-HOPPING', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),

    ...turningPoints,
    ...advancedLayer,

    // Footer & Legend
    `<rect x="14" y="200" width="432" height="36" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="22" y="208" width="8" height="6" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(34, 213, 'JAPANESE EXPANSION (1942)', { fill: CRT.red, size: 4.5, weight: 'normal' }),
    `<rect x="158" y="208" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(170, 213, 'ALLIED ISLAND-HOPPING', { fill: CRT.cyan, size: 4.5, weight: 'normal' }),
    isHonors ? `<circle cx="282" cy="211" r="3" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>` : '',
    isHonors ? label(290, 213, 'KEY BATTLES & 1945', { fill: CRT.amber, size: 4.5, weight: 'normal' }) : '',
    label(22, 227, isAdvanced
      ? 'CBI THEATER KEPT CHINA IN THE WAR VIA THE BURMA ROAD & HIMALAYAN "HUMP" AIRLIFT.'
      : isHonors
        ? 'MIDWAY (1942) HALTED JAPAN; IWO JIMA, OKINAWA & ATOMIC BOMBS (1945) ENDED THE PACIFIC WAR.'
        : 'ALLIED TWO-PRONGED ISLAND-HOPPING CAMPAIGN PUSHED BACK JAPAN’S 1942 PACIFIC PERIMETER.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Tiered map of the WWII Pacific and Asia theater showing Japan peak expansion in 1942, Allied island-hopping arrows, and optional Pearl Harbor, Midway, Iwo Jima, Okinawa, Hiroshima, Nagasaki, and China-Burma-India supply lines', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 41. Unit 7 — Holocaust: Nazi Ghettos, Concentration & Extermination Camps Map
// ---------------------------------------------------------------------------
function renderHolocaustCampsMap() {
  const ghettos = [
    { x: 212, y: 86, name: 'ŁÓDŹ' },
    { x: 234, y: 82, name: 'WARSAW' }
  ];

  const concCamps = [
    { x: 96, y: 84, name: 'BERGEN-BELSEN', dx: -4, dy: -8, anchor: 'middle' },
    { x: 118, y: 106, name: 'BUCHENWALD', dx: -8, dy: 3, anchor: 'end' },
    { x: 116, y: 138, name: 'DACHAU', dx: -8, dy: 3, anchor: 'end' }
  ];

  const extermCamps = [
    { x: 256, y: 74, name: 'TREBLINKA', dx: 7, dy: -3, anchor: 'start' },
    { x: 268, y: 90, name: 'SOBIBOR', dx: 7, dy: 3, anchor: 'start' },
    { x: 254, y: 104, name: 'MAJDANEK', dx: 7, dy: 4, anchor: 'start' },
    { x: 214, y: 118, name: 'AUSCHWITZ-BIRKENAU', dx: 0, dy: 12, anchor: 'middle' }
  ];

  const body = [
    label(14, 18, 'THE HOLOCAUST · GHETTOS, CONCENTRATION & EXTERMINATION CAMPS', { fill: CRT.green, size: 8.1 }),
    label(446, 18, '1933–1945', { fill: CRT.red, size: 6, anchor: 'end' }),

    // Map frame
    `<rect x="14" y="28" width="296" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,

    // Schematic Nazi Germany & Occupied Poland / Central Europe
    `<path d="M56 56 L168 54 L178 156 L66 156 L54 114 Z" fill="${CRT.cyan}" fill-opacity="0.10" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(112, 68, 'GERMANY', { fill: CRT.muted, size: 5.0, anchor: 'middle' }),
    `<path d="M168 54 L276 54 L282 138 L178 138 Z" fill="${CRT.red}" fill-opacity="0.12" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(224, 64, 'OCCUPIED POLAND', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(134, 168, 'AUSTRIA / PROTECTORATE', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    // Ghettos (Amber squares)
    ghettos.map((g) => [
      `<rect x="${g.x - 3.5}" y="${g.y - 3.5}" width="7" height="7" fill="${CRT.amber}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.1"/>`,
      label(g.x, g.y - 7, g.name, { fill: CRT.amber, size: 4.3, anchor: 'middle' })
    ].join('')).join(''),

    // Concentration / Transit Camps (Cyan circles)
    concCamps.map((c) => [
      `<circle cx="${c.x}" cy="${c.y}" r="3.8" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
      label(c.x + c.dx, c.y + c.dy, c.name, { fill: CRT.cyan, size: 4.3, anchor: c.anchor })
    ].join('')).join(''),

    // Extermination Camps (Red diamonds)
    extermCamps.map((e) => [
      `<polygon points="${e.x},${e.y - 5} ${e.x + 5},${e.y} ${e.x},${e.y + 5} ${e.x - 5},${e.y}" fill="${CRT.red}" fill-opacity="0.5" stroke="${CRT.red}" stroke-width="1.2"/>`,
      label(e.x + e.dx, e.y + e.dy, e.name, { fill: CRT.red, size: 4.4, anchor: e.anchor })
    ].join('')).join(''),

    // Right Sidebar Legend & Key Facts
    `<rect x="318" y="28" width="128" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(326, 42, 'SYSTEM OF GENOCIDE', { fill: CRT.green, size: 5.4 }),

    `<rect x="326" y="52" width="7" height="7" fill="${CRT.amber}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(337, 57.5, 'MAJOR GHETTOS', { fill: CRT.amber, size: 4.6 }),
    label(326, 68, 'Warsaw, Łódź: walled', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    label(326, 75, 'zones, starvation & disease', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    `<circle cx="329.5" cy="90" r="3.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(337, 92, 'CONCENTRATION CAMPS', { fill: CRT.cyan, size: 4.6 }),
    label(326, 102, 'Dachau, Buchenwald,', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    label(326, 109, 'Bergen-Belsen: forced labor', { fill: CRT.muted, size: 4.0, weight: 'normal' }),

    `<polygon points="329.5,119 333.5,123 329.5,127 325.5,123" fill="${CRT.red}" fill-opacity="0.5" stroke="${CRT.red}" stroke-width="1"/>`,
    label(337, 125, 'EXTERMINATION CAMPS', { fill: CRT.red, size: 4.6 }),
    label(326, 135, 'Auschwitz-Birkenau, Treblinka,', { fill: CRT.muted, size: 3.9, weight: 'normal' }),
    label(326, 142, 'Sobibor, Majdanek: gas chambers', { fill: CRT.muted, size: 3.9, weight: 'normal' }),

    `<rect x="326" y="152" width="112" height="40" rx="2.5" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(332, 163, 'WANNSEE (1942):', { fill: CRT.red, size: 4.5 }),
    label(332, 172, '~6M European Jews &', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(332, 180, 'millions of Roma, Poles,', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(332, 188, 'Soviet POWs murdered', { fill: CRT.muted, size: 4.1, weight: 'normal' }),

    // Footer
    `<rect x="14" y="206" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 221, 'NAZI PERSECUTION ESCALATED FROM NUREMBERG LAWS (1935) TO GHETTOS & INDUSTRIALIZED EXTERMINATION CAMPS.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Map of the Holocaust across Nazi-occupied Europe showing Warsaw and Lodz ghettos, Dachau, Buchenwald, and Bergen-Belsen concentration camps, and Auschwitz-Birkenau, Treblinka, Sobibor, and Majdanek extermination camps', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 42. Unit 7 — WWII Military & Civilian Casualties Bar Chart
// ---------------------------------------------------------------------------
function renderWw2CasualtiesChart() {
  const countries = [
    { name: 'USSR', mil: 10.0, civ: 14.0, note: 'Highest total (~24M+)' },
    { name: 'CHINA', mil: 3.5, civ: 11.5, note: '1937–45 Sino-Japanese War' },
    { name: 'GERMANY', mil: 5.3, civ: 2.0, note: '' },
    { name: 'POLAND', mil: 0.24, civ: 5.6, note: '~95% civilian (Holocaust)' },
    { name: 'JAPAN', mil: 2.1, civ: 0.8, note: 'Inc. firebombing & A-bombs' },
    { name: 'BRITAIN', mil: 0.38, civ: 0.07, note: 'Excl. Commonwealth' },
    { name: 'UNITED STATES', mil: 0.41, civ: 0.01, note: 'Two-ocean war' }
  ];

  const maxTotal = 26;
  const barX = 112;
  const barMaxW = 196;

  const bars = countries.map((c, i) => {
    const y = 46 + i * 21;
    const total = c.mil + c.civ;
    const mW = Math.max(1.5, (c.mil / maxTotal) * barMaxW);
    const cW = c.civ > 0 ? Math.max(0.8, (c.civ / maxTotal) * barMaxW) : 0;
    return [
      label(106, y + 8.5, c.name, { fill: CRT.green, size: 4.9, anchor: 'end' }),
      `<rect x="${barX}" y="${y}" width="${barMaxW}" height="11" rx="1.5" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="0.6"/>`,
      `<rect x="${barX}" y="${y}" width="${mW.toFixed(1)}" height="11" rx="1" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="0.9"/>`,
      c.civ > 0 ? `<rect x="${(barX + mW).toFixed(1)}" y="${y}" width="${cW.toFixed(1)}" height="11" rx="1" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>` : '',
      label(barX + mW + cW + 5, y + 8.5, `${total.toFixed(1)}M`, { fill: CRT.cyan, size: 4.7 }),
      c.note ? label(344, y + 8.5, c.note, { fill: CRT.muted, size: 4.0, weight: 'normal' }) : ''
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'WWII MILITARY & CIVILIAN DEATHS BY COUNTRY (MILLIONS)', { fill: CRT.green, size: 8.4 }),
    label(446, 18, '~70–85M GLOBAL DEAD', { fill: CRT.red, size: 5.8, anchor: 'end' }),

    // Legend
    `<rect x="14" y="26" width="8" height="6" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(26, 31.5, 'MILITARY DEAD', { fill: CRT.red, size: 4.6, weight: 'normal' }),
    `<rect x="108" y="26" width="8" height="6" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(120, 31.5, 'CIVILIAN DEAD (GENOCIDE, SIEGE, FAMINE, BOMBING)', { fill: CRT.amber, size: 4.6, weight: 'normal' }),

    bars,

    // Footer
    `<rect x="14" y="200" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'UNLIKE WWI, CIVILIAN DEATHS EXCEEDED MILITARY LOSSES IN THE USSR, CHINA & POLAND.', { fill: CRT.cyan, size: 4.6 }),
    label(24, 222, 'TOTAL WAR TARGETED CITIES, INDUSTRY & CIVILIANS VIA AERIAL BOMBING, SIEGES & GENOCIDE.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Bar chart of WWII military and civilian deaths across the USSR, China, Germany, Poland, Japan, Britain, and the United States', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 43. Unit 7 — Postwar Order Matrix: League of Nations vs. United Nations
// ---------------------------------------------------------------------------
function renderPostwarOrderMatrix() {
  const cols = [
    { name: 'LEAGUE OF NATIONS (1919)', sub: 'Post-WWI · Geneva', color: CRT.amber },
    { name: 'UNITED NATIONS (1945)', sub: 'Post-WWII · San Francisco', color: CRT.cyan }
  ];

  const rows = [
    [
      'STRUCTURE',
      ['Assembly + Council requiring', 'unanimous votes to act'],
      ['General Assembly + 15-member', 'Security Council (5 permanent veto)']
    ],
    [
      'ENFORCEMENT',
      ['No standing military force;', 'weak economic sanctions only'],
      ['UN Peacekeeping forces &', 'binding Chapter VII sanctions']
    ],
    [
      'HUMAN RIGHTS',
      ['Minority treaties; no universal', 'human rights charter'],
      ['1948 Universal Declaration of', 'Human Rights (UDHR) & tribunals']
    ],
    [
      'SUPERPOWERS',
      ['U.S. never joined; USSR &', 'Germany excluded or exited'],
      ['U.S., USSR, UK, France & China', 'all founding Security Council']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 104 + i * 174;
    return [
      `<rect x="${x}" y="28" width="168" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 84, 38.5, c.name, { fill: c.color, size: 5.2, anchor: 'middle' }),
      label(x + 84, 47.5, c.sub, { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 57 + r * 35;
    const cells = row.slice(1).map((lines, i) => {
      const x = 104 + i * 174;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="168" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 7, y + 12, lines[0], { fill: color, size: 4.9 }),
        label(x + 7, y + 22.5, lines[1], { fill: CRT.muted, size: 4.6, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="88" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(56, y + 17.5, row[0], { fill: CRT.green, size: 4.9, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'POSTWAR INTERNATIONAL ORDER · LEAGUE OF NATIONS vs. UNITED NATIONS', { fill: CRT.green, size: 8.3 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="434" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'THE UN ADDRESSED THE LEAGUE’S WEAKNESSES WITH SUPERPOWER PARTICIPATION, PEACEKEEPING & THE 1948 UDHR.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of the League of Nations (1919) and United Nations (1945) across structure, enforcement, human rights, and superpower participation', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 44. Unit 7 — WWII & Postwar Order Horizontal Timeline (1939 → 1948)
// ---------------------------------------------------------------------------
function renderUnit7Timeline() {
  const events = [
    { x: 40, date: '1939', title: 'POLAND', sub: 'WWII BEGINS', color: CRT.red, up: true },
    { x: 116, date: '1941', title: 'BARBAROSSA /', sub: 'PEARL HARBOR', color: CRT.red, up: false },
    { x: 192, date: '1942–43', title: 'STALINGRAD /', sub: 'MIDWAY', color: CRT.amber, up: true },
    { x: 268, date: '1944', title: 'D-DAY', sub: 'NORMANDY', color: CRT.cyan, up: false },
    { x: 344, date: '1945', title: 'UN CHARTER /', sub: 'ATOMIC BOMBS', color: CRT.amber, up: true },
    { x: 420, date: '1948', title: 'UDHR', sub: 'HUMAN RIGHTS', color: CRT.green, up: false }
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
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'WORLD WAR II & THE POSTWAR ORDER · 1939 → 1948', { fill: CRT.green, size: 8.6 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1941 GLOBALIZED THE WAR; 1942–43 TURNING POINTS AT STALINGRAD & MIDWAY SHIFTED MOMENTUM TO THE ALLIES.', { fill: CRT.muted, size: 4.5, weight: 'normal' }),
    label(24, 204, '1945 BROUGHT ATOMIC WEAPONS & THE UNITED NATIONS, FOLLOWED BY THE 1948 UNIVERSAL DECLARATION OF HUMAN RIGHTS.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of World War II and the postwar order from 1939 Poland through 1941 Barbarossa and Pearl Harbor, 1942-43 Stalingrad and Midway, 1944 D-Day, and 1945 UN and Atomic Bombs to the 1948 Universal Declaration of Human Rights', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 45. Unit 8 — Cold War World Map: Blocs, Proxies & Bandung (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderColdWarWorldMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();
  const isHonors = tier === 'honors' || tier === 'advanced';
  const isAdvanced = tier === 'advanced';

  const titleText = isAdvanced
    ? 'COLD WAR WORLD · BLOCS, PROXIES & BANDUNG HUB (1949–1991)'
    : isHonors
      ? 'COLD WAR WORLD · BLOCS & PROXY FLASHPOINTS (1949–1991)'
      : 'COLD WAR WORLD · NATO vs. WARSAW PACT vs. NON-ALIGNED';
  const tierTag = isAdvanced
    ? 'ADVANCED · 1949–1991'
    : isHonors
      ? 'HONORS · 1949–1991'
      : 'STANDARD · 1949–1991';

  const regions = [
    // NATO / Western Bloc (North America, Western Europe, Australia)
    { d: 'M48 64 L148 56 L150 94 L112 114 L64 106 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    { d: 'M212 64 L240 58 L244 92 L212 90 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.26 },
    { d: 'M374 162 L420 162 L416 196 L372 194 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.20 },
    // Warsaw Pact / Soviet & Communist Bloc (USSR, Eastern Europe, PRC)
    { d: 'M242 58 L330 44 L408 56 L422 76 L396 86 L326 84 L264 88 L242 90 Z', fill: CRT.red, stroke: CRT.red, op: 0.25 },
    { d: 'M336 86 L402 84 L404 114 L356 120 L336 110 Z', fill: CRT.red, stroke: CRT.red, op: 0.20 },
    // Non-Aligned Movement (India, Egypt/Africa, Indonesia)
    { d: 'M308 106 L336 106 L340 132 L326 148 L312 126 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.24 },
    { d: 'M226 96 L272 96 L276 138 L256 184 L236 168 L224 122 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.20 },
    { d: 'M352 140 L404 142 L404 156 L352 154 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.24 }
  ];

  // Honors & Advanced: Proxy flashpoints (Korea, Vietnam, Cuba, Afghanistan)
  const honorsLayer = isHonors ? [
    // Cuba (1962)
    `<circle cx="130" cy="120" r="3.8" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(130, 131, 'CUBA (1962)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    // Afghanistan (1979–89)
    `<circle cx="304" cy="98" r="3.8" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(292, 92, 'AFGHANISTAN', { fill: CRT.amber, size: 4.0, anchor: 'middle' }),
    // Korea (1950–53)
    `<circle cx="408" cy="94" r="3.8" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(426, 96, 'KOREA', { fill: CRT.amber, size: 4.1, anchor: 'start' }),
    // Vietnam (1955–75)
    `<circle cx="364" cy="128" r="3.8" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(372, 130, 'VIETNAM', { fill: CRT.amber, size: 4.1, anchor: 'start' })
  ] : [];

  // Advanced: Angola, Nicaragua, and Bandung Conference (1955) hub
  const advancedLayer = isAdvanced ? [
    // Nicaragua (1979)
    `<circle cx="108" cy="130" r="3.4" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(92, 140, 'NICARAGUA', { fill: CRT.green, size: 4.0, anchor: 'middle' }),
    // Angola (1975)
    `<circle cx="248" cy="166" r="3.4" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(248, 177, 'ANGOLA', { fill: CRT.green, size: 4.0, anchor: 'middle' }),
    // Bandung Conference (1955) Hub in Indonesia + NAM diplomatic links
    `<line x1="372" y1="150" x2="328" y2="128" stroke="${CRT.amber}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    `<line x1="372" y1="150" x2="262" y2="112" stroke="${CRT.amber}" stroke-width="1.1" stroke-dasharray="3 2"/>`,
    `<circle cx="372" cy="150" r="5.2" fill="${CRT.amber}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1.3"/>`,
    `<circle cx="372" cy="150" r="2.1" fill="${CRT.green}"/>`,
    label(372, 162, 'BANDUNG (1955) HUB', { fill: CRT.green, size: 4.2, anchor: 'middle' })
  ] : [];

  const body = [
    label(14, 18, titleText, { fill: CRT.green, size: isAdvanced ? 7.9 : 8.2 }),
    label(446, 18, tierTag, { fill: isAdvanced ? CRT.amber : CRT.muted, size: 5.6, anchor: 'end', weight: isAdvanced ? 'bold' : 'normal' }),
    `<g transform="translate(4 4)">${worldLand(CRT.green, 0.06)}</g>`,
    `<g transform="translate(4 4)">${regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join('')}</g>`,

    // Core bloc labels
    label(100, 90, 'NATO (U.S.)', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(230, 80, 'W. EUROPE', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    label(334, 68, 'WARSAW PACT / USSR', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(374, 106, 'PRC', { fill: CRT.red, size: 4.5, anchor: 'middle' }),
    label(328, 128, 'INDIA', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(254, 134, 'NON-ALIGNED', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(254, 142, 'AFRICA / EGYPT', { fill: CRT.amber, size: 4.1, anchor: 'middle', weight: 'normal' }),

    ...honorsLayer,
    ...advancedLayer,

    // Legend & Footer
    `<rect x="12" y="210" width="436" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="20" y="217" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.32" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(32, 222.5, 'NATO / WESTERN BLOC', { fill: CRT.cyan, size: 4.4, weight: 'normal' }),
    `<rect x="132" y="217" width="8" height="6" fill="${CRT.red}" fill-opacity="0.32" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(144, 222.5, 'WARSAW PACT / SOVIET BLOC', { fill: CRT.red, size: 4.4, weight: 'normal' }),
    `<rect x="272" y="217" width="8" height="6" fill="${CRT.amber}" fill-opacity="0.32" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(284, 222.5, 'NON-ALIGNED MOVEMENT', { fill: CRT.amber, size: 4.4, weight: 'normal' }),
    isHonors ? `<circle cx="394" cy="220" r="2.6" fill="${CRT.red}" stroke="${CRT.amber}" stroke-width="0.9"/>` : '',
    isHonors ? label(400, 222.5, 'PROXY', { fill: CRT.amber, size: 4.3, weight: 'normal' }) : '',
    label(20, 235, isAdvanced
      ? 'THIRD WORLD PROXIES (KOREA, VIETNAM, CUBA, AFGHANISTAN, ANGOLA, NICARAGUA) & 1955 BANDUNG NON-ALIGNED SUMMIT.'
      : isHonors
        ? 'SUPERPOWERS AVOIDED DIRECT WAR IN EUROPE WHILE FIGHTING PROXY CONFLICTS IN KOREA, VIETNAM, CUBA & AFGHANISTAN.'
        : 'BIPOLAR COLD WAR DIVIDED EUROPE INTO NATO & WARSAW PACT WHILE NEWLY INDEPENDENT STATES FORMED THE NON-ALIGNED BLOC.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Tiered Cold War world map showing NATO, Warsaw Pact, and Non-Aligned Movement, plus optional proxy flashpoints and the 1955 Bandung Conference hub', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 46. Unit 8 — Paired Political Cartoons: U.S. vs. Soviet Cold War Propaganda
// ---------------------------------------------------------------------------
function renderUnit8PairedCartoons() {
  const body = [
    label(14, 18, 'PAIRED POLITICAL CARTOONS · COLD WAR PROPAGANDA COMPARISON', { fill: CRT.green, size: 8.3 }),
    label(446, 18, 'UNBIASED SOURCE ANALYSIS', { fill: CRT.muted, size: 5.5, anchor: 'end', weight: 'normal' }),

    // Left Panel: U.S. / Western Cartoon View
    `<rect x="12" y="28" width="212" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(118, 41, 'U.S. / WESTERN VIEW (c. 1948)', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    // Soviet Bear figure reaching across Iron Curtain
    `<ellipse cx="76" cy="96" rx="26" ry="22" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<circle cx="62" cy="70" r="11" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.4"/>`,
    `<circle cx="53" cy="60" r="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    `<circle cx="71" cy="60" r="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(76, 95, 'SOVIET', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(76, 103, 'BEAR', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    // Bear paw reaching right
    arrow(100, 88, 138, 88, CRT.red, 2.2),
    // Iron Curtain wall
    `<line x1="126" y1="54" x2="126" y2="132" stroke="${CRT.amber}" stroke-width="2.2" stroke-dasharray="4 2"/>`,
    label(126, 141, 'IRON CURTAIN', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // Western Europe + Marshall Plan shield
    `<rect x="148" y="72" width="58" height="40" rx="3" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(177, 87, 'W. EUROPE', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(177, 97, 'MARSHALL', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    label(177, 105, 'SHIELD', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    label(20, 158, 'MESSAGE: COMMUNISM AS AGGRESSIVE', { fill: CRT.cyan, size: 4.4 }),
    label(20, 168, 'EXPANSION REQUIRING CONTAINMENT.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(20, 178, 'OMITS: SOVIET WWII SECURITY FEARS.', { fill: CRT.amber, size: 4.2, weight: 'normal' }),

    // Right Panel: Soviet / Eastern Cartoon View
    `<rect x="236" y="28" width="212" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(342, 41, 'SOVIET VIEW (c. 1950)', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    // "Fat Cat" Capitalist / Uncle Sam figure with top hat & $ bags
    `<rect x="278" y="55" width="22" height="13" rx="1.5" fill="${CRT.amber}" fill-opacity="0.24" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<line x1="272" y1="68" x2="306" y2="68" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(289, 64, '$', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    `<circle cx="289" cy="77" r="8" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<ellipse cx="289" cy="103" rx="22" ry="18" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(289, 101, 'DOLLAR', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(289, 109, 'TYCOON', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    // Dollar imperialism arrows/chains toward Europe & Global South
    arrow(312, 92, 356, 82, CRT.amber, 1.8, true),
    arrow(312, 106, 356, 114, CRT.amber, 1.8, true),
    `<rect x="358" y="68" width="76" height="24" rx="2.5" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(396, 82, 'NATO / $ DEBT', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    `<rect x="358" y="102" width="76" height="24" rx="2.5" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1"/>`,
    label(396, 116, 'GLOBAL SOUTH', { fill: CRT.green, size: 4.5, anchor: 'middle' }),
    label(244, 158, 'MESSAGE: U.S. AID & BASES AS', { fill: CRT.red, size: 4.4 }),
    label(244, 168, 'CAPITALIST DOLLAR IMPERIALISM.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 178, 'OMITS: SOVIET CONTROL IN E. EUROPE.', { fill: CRT.amber, size: 4.2, weight: 'normal' }),

    // Comparative Footer
    `<rect x="12" y="190" width="436" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 203, 'HISTORICAL THINKING · BOTH CARTOONS USE CARICATURE & FEAR TO FRAME THE RIVAL AS AN AGGRESSOR', { fill: CRT.green, size: 4.6 }),
    label(22, 215, 'WHILE PORTRAYING THEIR OWN BLOC AS DEFENSIVE — REQUIRING SOURCING & CORROBORATION.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Side-by-side Cold War political cartoon analysis comparing the U.S. view of the Soviet bear and Iron Curtain with the Soviet view of capitalist dollar imperialism', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 47. Unit 8 — Decolonization Map: Asia & Africa (1947–1975)
// ---------------------------------------------------------------------------
function renderDecolonizationMap() {
  const land = [
    // Africa
    { d: 'M36 52 L134 48 L156 88 L142 132 L118 186 L92 186 L74 142 L34 116 L28 78 Z', fill: CRT.green, stroke: CRT.greenDim, op: 0.08 },
    // Middle East / Arabian Peninsula
    { d: 'M158 56 L216 56 L222 98 L178 108 L156 84 Z', fill: CRT.green, stroke: CRT.greenDim, op: 0.08 },
    // South Asia (India / Pakistan)
    { d: 'M246 60 L312 60 L318 98 L286 138 L264 108 L244 88 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
    // Southeast Asia mainland (Vietnam / Indochina)
    { d: 'M340 72 L386 72 L392 114 L364 128 L344 104 Z', fill: CRT.red, stroke: CRT.red, op: 0.22 },
    // Indonesia / Maritime SE Asia
    { d: 'M346 144 L424 144 L424 162 L346 162 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.16 },
    // Highlighted African colonies:
    // Algeria (Armed 1954–62)
    { d: 'M56 52 L92 52 L92 78 L56 78 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 },
    // Ghana (Negotiated 1957)
    { d: 'M52 104 L72 104 L72 122 L52 122 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.30 },
    // Angola (Armed 1975)
    { d: 'M84 142 L106 142 L106 164 L84 164 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 },
    // Mozambique (Armed 1975)
    { d: 'M122 142 L140 142 L134 170 L118 170 Z', fill: CRT.red, stroke: CRT.red, op: 0.26 }
  ];

  const body = [
    label(14, 18, 'DECOLONIZATION IN ASIA & AFRICA · NEGOTIATED vs. ARMED (1947–1975)', { fill: CRT.green, size: 7.9 }),
    label(446, 18, 'WAVES OF INDEPENDENCE', { fill: CRT.muted, size: 5.5, anchor: 'end', weight: 'normal' }),
    `<rect x="14" y="28" width="432" height="168" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    land.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join(''),

    // Labels & Dates
    label(74, 64, 'ALGERIA', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(74, 72, '(1962)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    label(62, 114, 'GHANA', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
    label(62, 129, '1957', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),

    label(95, 155, 'ANGOLA', { fill: CRT.red, size: 4.1, anchor: 'middle' }),
    label(131, 158, 'MOZAM-', { fill: CRT.red, size: 3.9, anchor: 'middle' }),
    label(131, 165, 'BIQUE', { fill: CRT.red, size: 3.9, anchor: 'middle' }),
    label(112, 178, '(PORTUGAL · 1975)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    label(282, 92, 'INDIA &', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(282, 100, 'PAKISTAN', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(282, 110, '(1947 PARTITION)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    label(368, 94, 'VIETNAM', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(368, 103, '(1945–75)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    label(385, 155, 'INDONESIA (1949)', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),

    // Wave arrows
    arrow(282, 50, 122, 46, CRT.amber, 1.5, true),
    label(204, 43, '1947 ASIA → 1950s–75 AFRICA WAVE', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),

    // Legend & Footer
    `<rect x="14" y="202" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="22" y="209" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.32" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(34, 214.5, 'NEGOTIATED TRANSITION (INDIA 1947, GHANA 1957)', { fill: CRT.cyan, size: 4.4, weight: 'normal' }),
    `<rect x="236" y="209" width="8" height="6" fill="${CRT.red}" fill-opacity="0.32" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(248, 214.5, 'ARMED STRUGGLE (ALGERIA 1962, VIETNAM, ANGOLA 1975)', { fill: CRT.red, size: 4.4, weight: 'normal' }),
    label(22, 228, 'WWII WEAKENED EUROPEAN EMPIRES, ACCELERATING NATIONALIST MOVEMENTS ACROSS ASIA & AFRICA.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Map of decolonization waves in Asia and Africa from 1947 to 1975 distinguishing negotiated transitions like India and Ghana from armed struggles like Algeria, Vietnam, Angola, and Mozambique', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 48. Unit 8 — Nuclear Stockpile Line Chart (1945–1991)
// ---------------------------------------------------------------------------
function renderNuclearStockpileChart() {
  const years = ['1945', '1955', '1965', '1972', '1980', '1986', '1991'];
  const xPos = [56, 114, 172, 230, 288, 346, 412];
  // Warheads (0..45,000) mapped to y: 164..44
  const yWar = (n) => 164 - (n / 45000) * 120;

  const usVals = [2, 2400, 31100, 27000, 24100, 23300, 19000];
  const ussrVals = [0, 200, 6100, 14500, 30000, 40150, 32000];

  const drawSeries = (vals, color) => {
    const pts = vals.map((v, i) => `${xPos[i]},${yWar(v).toFixed(1)}`).join(' ');
    const dots = vals.map((v, i) => `<circle cx="${xPos[i]}" cy="${yWar(v).toFixed(1)}" r="2.7" fill="${color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>${dots}`;
  };

  const body = [
    label(14, 18, 'COLD WAR NUCLEAR ARMS RACE · WARHEAD STOCKPILES (1945–1991)', { fill: CRT.green, size: 8.1 }),
    `<rect x="14" y="28" width="432" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,

    // Y-axis gridlines
    ...[10000, 20000, 30000, 40000].map((v) => {
      const y = yWar(v).toFixed(1);
      return `<line x1="46" y1="${y}" x2="430" y2="${y}" stroke="${CRT.greenDim}" stroke-width="0.6" stroke-dasharray="2 2"/>${label(42, Number(y) + 2, `${v / 1000}k`, { fill: CRT.muted, size: 4.3, anchor: 'end', weight: 'normal' })}`;
    }),
    `<line x1="46" y1="164" x2="430" y2="164" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(42, 166, '0', { fill: CRT.muted, size: 4.3, anchor: 'end', weight: 'normal' }),

    // Treaty / Peak markers
    `<line x1="230" y1="36" x2="230" y2="164" stroke="${CRT.amber}" stroke-width="0.9" stroke-dasharray="3 2"/>`,
    label(230, 35, 'SALT I (1972)', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    `<line x1="346" y1="36" x2="346" y2="164" stroke="${CRT.amber}" stroke-width="0.9" stroke-dasharray="3 2"/>`,
    label(346, 35, 'PEAK ~1986 · INF (1987)', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    `<line x1="412" y1="46" x2="412" y2="164" stroke="${CRT.green}" stroke-width="0.9" stroke-dasharray="3 2"/>`,
    label(412, 44, 'START I (1991)', { fill: CRT.green, size: 4.1, anchor: 'middle' }),

    // Series
    drawSeries(usVals, CRT.cyan),
    drawSeries(ussrVals, CRT.red),

    // X-axis year labels
    years.map((yr, i) => label(xPos[i], 175, yr, { fill: CRT.green, size: 4.8, anchor: 'middle' })).join(''),

    // Legend & Footer
    `<rect x="14" y="190" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="24" y1="201" x2="40" y2="201" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(44, 203.5, 'U.S. WARHEADS (PEAK ~31K IN 1967)', { fill: CRT.cyan, size: 4.5, weight: 'normal' }),
    `<line x1="206" y1="201" x2="222" y2="201" stroke="${CRT.red}" stroke-width="2.2"/>`,
    label(226, 203.5, 'USSR WARHEADS (PEAK ~40K IN 1986)', { fill: CRT.red, size: 4.5, weight: 'normal' }),
    label(24, 217, 'MAD (MUTUAL ASSURED DESTRUCTION) DROVE BUILDUP; SALT, INF (1987) & START I (1991) BEGAN REDUCTIONS.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Line chart of U.S. and Soviet nuclear warhead stockpiles from 1945 to 1991 showing Cold War buildup, 1986 peak, and SALT, INF, and START treaty reductions', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 49. Unit 8 — Independence & Liberation Comparison Matrix
// ---------------------------------------------------------------------------
function renderIndependenceMatrix() {
  const cols = [
    { name: 'INDIA', sub: 'Gandhi / Nehru', color: CRT.cyan },
    { name: 'GHANA', sub: 'Kwame Nkrumah', color: CRT.green },
    { name: 'ALGERIA', sub: 'FLN', color: CRT.red },
    { name: 'SOUTH AFRICA', sub: 'Mandela / ANC', color: CRT.amber }
  ];

  const rows = [
    [
      'STRATEGY',
      ['Nonviolent civil', 'disobedience'],
      ['Strikes, boycotts', '& Positive Action'],
      ['Armed guerrilla', 'war & resistance'],
      ['Defiance, strikes', '& global boycotts']
    ],
    [
      'COLONIAL',
      ['British Empire', '(British Raj)'],
      ['British Empire', '(Gold Coast)'],
      ['France', '(Settler colony)'],
      ['White-minority', 'Apartheid state']
    ],
    [
      'TURNING PT',
      ['1947 Independence', '& Partition'],
      ['1957 First Sub-', 'Saharan indep.'],
      ['1962 Évian', 'Accords (8-yr war)'],
      ['1990–94 Release', '& free elections']
    ],
    [
      'CHALLENGE',
      ['Partition strife', '& Kashmir dispute'],
      ['Debt, 1-party', 'rule & 1966 coup'],
      ['Oil dependence', '& civil unrest'],
      ['Racial wealth gap', '& reconciliation']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 86 + i * 91;
    return [
      `<rect x="${x}" y="28" width="87" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 43.5, 38.5, c.name, { fill: c.color, size: 4.9, anchor: 'middle' }),
      label(x + 43.5, 47.5, c.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 57 + r * 35;
    const cells = row.slice(1).map((lines, i) => {
      const x = 86 + i * 91;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="87" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 5, y + 12, lines[0], { fill: color, size: 4.4 }),
        label(x + 5, y + 22.5, lines[1], { fill: CRT.muted, size: 4.2, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="70" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(47, y + 17.5, row[0], { fill: CRT.green, size: 4.6, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'INDEPENDENCE & ANTI-APARTHEID MATRIX · PATHS TO SELF-RULE', { fill: CRT.green, size: 8.2 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="434" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'STRATEGIES VARIED FROM MASS CIVIL DISOBEDIENCE TO ARMED STRUGGLE DEPENDING ON SETTLER & IMPERIAL RESISTANCE.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of India, Ghana, Algeria, and South Africa across strategy, colonial power, turning point, and post-independence challenge', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 50. Unit 8 — Cold War & Decolonization Horizontal Timeline (1947 → 1994)
// ---------------------------------------------------------------------------
function renderUnit8Timeline() {
  const events = [
    { x: 38, date: '1947', title: 'PARTITION', sub: 'INDIA / PAKISTAN', color: CRT.amber, up: true },
    { x: 102, date: '1949', title: 'NATO / PRC', sub: 'BLOCS & CHINA', color: CRT.cyan, up: false },
    { x: 166, date: '1955', title: 'BANDUNG', sub: 'NON-ALIGNED', color: CRT.green, up: true },
    { x: 230, date: '1962', title: 'CUBA', sub: 'MISSILE CRISIS', color: CRT.red, up: false },
    { x: 294, date: '1989', title: 'BERLIN WALL', sub: 'FALLS', color: CRT.cyan, up: true },
    { x: 358, date: '1991', title: 'USSR', sub: 'DISSOLVES', color: CRT.red, up: false },
    { x: 422, date: '1994', title: 'APARTHEID', sub: 'ENDS (S. AFRICA)', color: CRT.amber, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.3, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.5, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'COLD WAR & DECOLONIZATION TIMELINE · 1947 → 1994', { fill: CRT.green, size: 8.5 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'POST-1945 DECOLONIZATION (1947 PARTITION, 1955 BANDUNG) UNFOLDED ALONGSIDE COLD WAR CONFRONTATION (1949, 1962).', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '1989–91 ENDED THE SOVIET BLOC, FOLLOWED BY SOUTH AFRICA’S 1994 MULTIRACIAL DEMOCRATIC TRANSITION.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of the Cold War and decolonization from 1947 Partition and 1949 NATO and PRC through 1955 Bandung and 1962 Cuba to 1989 Berlin Wall, 1991 USSR dissolution, and 1994 end of Apartheid', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 51. Unit 8 — China's Economy Chart: Great Leap Forward vs. Deng's SEZ Reforms
// ---------------------------------------------------------------------------
function renderChinaEconomyChart() {
  // Left panel: Great Leap Forward (1957–1962) GDP/Output Index (1957 = 100)
  const glfYears = ['1957', '1958', '1959', '1960', '1961', '1962'];
  const xPosL = [36, 70, 104, 138, 172, 206];
  const yGlf = (idx) => 162 - ((idx - 50) / 100) * 108;
  const glfVals = [100, 121, 130, 114, 78, 74];

  // Right panel: Deng Xiaoping SEZ Reforms (1978–1991) Real GDP Index (1978 = 100)
  const dengYears = ['1978', '1981', '1984', '1988', '1991'];
  const xPosR = [262, 304, 346, 388, 428];
  const yDeng = (idx) => 162 - ((idx - 80) / 250) * 108;
  const dengVals = [100, 123, 170, 255, 310];

  const drawLine = (xArr, vals, yFn, color) => {
    const pts = vals.map((v, i) => `${xArr[i]},${yFn(v).toFixed(1)}`).join(' ');
    const dots = vals.map((v, i) => `<circle cx="${xArr[i]}" cy="${yFn(v).toFixed(1)}" r="2.6" fill="${color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>${dots}`;
  };

  const body = [
    label(14, 18, 'CHINA’S ECONOMIC SHIFT · GREAT LEAP FORWARD vs. DENG’S SEZ REFORMS', { fill: CRT.green, size: 7.9 }),

    // Left Panel: Great Leap Forward (1958–62)
    `<rect x="14" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(119, 41, 'GREAT LEAP FORWARD (1957 = 100)', { fill: CRT.red, size: 5.1, anchor: 'middle' }),
    `<line x1="28" y1="162" x2="214" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="28" y1="${yGlf(100).toFixed(1)}" x2="214" y2="${yGlf(100).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.8" stroke-dasharray="3 2"/>`,
    label(26, yGlf(100) + 2, '100', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    label(26, yGlf(70) + 2, '70', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    drawLine(xPosL, glfVals, yGlf, CRT.red),
    label(104, 65, 'BACKYARD STEEL SURGE', { fill: CRT.amber, size: 4.0, anchor: 'middle' }),
    label(182, 150, '1960–62 COLLAPSE', { fill: CRT.red, size: 4.1, anchor: 'middle' }),
    glfYears.map((yr, i) => label(xPosL[i], 173, yr, { fill: CRT.green, size: 4.5, anchor: 'middle' })).join(''),

    // Right Panel: Deng Xiaoping's SEZ Reforms (1978–91)
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(341, 41, 'DENG’S SEZ REFORMS (1978 = 100)', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),
    `<line x1="250" y1="162" x2="436" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="250" y1="${yDeng(100).toFixed(1)}" x2="436" y2="${yDeng(100).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.8" stroke-dasharray="3 2"/>`,
    label(248, yDeng(100) + 2, '100', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    label(248, yDeng(300) + 2, '300', { fill: CRT.muted, size: 4.1, anchor: 'end', weight: 'normal' }),
    drawLine(xPosR, dengVals, yDeng, CRT.cyan),
    label(318, 126, 'SHENZHEN SEZ (1980)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    label(392, 56, '3.1x GDP BY 1991', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    dengYears.map((yr, i) => label(xPosR[i], 173, yr, { fill: CRT.green, size: 4.5, anchor: 'middle' })).join(''),

    // Footer
    `<rect x="14" y="190" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'MAO’S COMMAND-ECONOMY COLLECTIVIZATION (1958–62) TRIGGERED FAMINE & OUTPUT COLLAPSE.', { fill: CRT.red, size: 4.5 }),
    label(24, 215, 'DENG’S 1978 REFORMS (HOUSEHOLD PLOTS & COASTAL SPECIAL ECONOMIC ZONES) DROVE SUSTAINED INDUSTRIAL GROWTH.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Dual-panel data chart comparing China GDP and industrial output during the Great Leap Forward (1958-1962) and Deng Xiaoping Special Economic Zone reforms (1978-1991)', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 52. Unit 9 — Global Trade & GDP Share Shift Chart (1991–Present)
// ---------------------------------------------------------------------------
function renderGlobalGdpTradeChart() {
  const years = ['1991', '1998', '2001', '2008', '2015', '2020', '2024'];
  const xPos = [54, 114, 174, 234, 294, 354, 414];
  // Share of World GDP (PPP %) mapped 0..26% -> y: 164..44
  const yShare = (pct) => 164 - (pct / 26) * 120;

  const usVals = [20.8, 20.6, 20.1, 18.2, 16.0, 15.6, 15.5];
  const euVals = [21.8, 20.2, 19.4, 17.5, 15.4, 14.5, 14.1];
  const chinaVals = [4.1, 6.8, 8.0, 12.1, 17.1, 18.4, 19.0];
  const indiaVals = [3.2, 4.0, 4.4, 5.4, 6.8, 7.1, 8.0];

  const drawSeries = (vals, color) => {
    const pts = vals.map((v, i) => `${xPos[i]},${yShare(v).toFixed(1)}`).join(' ');
    const dots = vals.map((v, i) => `<circle cx="${xPos[i]}" cy="${yShare(v).toFixed(1)}" r="2.6" fill="${color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>${dots}`;
  };

  const body = [
    label(14, 18, 'GLOBAL TRADE & GDP SHARE SHIFT · MULTIPOLAR ECONOMY (1991–PRESENT)', { fill: CRT.green, size: 7.7 }),
    `<rect x="14" y="28" width="432" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,

    ...[5, 10, 15, 20, 25].map((v) => {
      const y = yShare(v).toFixed(1);
      return `<line x1="44" y1="${y}" x2="432" y2="${y}" stroke="${CRT.greenDim}" stroke-width="0.6" stroke-dasharray="2 2"/>${label(40, Number(y) + 2, `${v}%`, { fill: CRT.muted, size: 4.3, anchor: 'end', weight: 'normal' })}`;
    }),
    `<line x1="44" y1="164" x2="432" y2="164" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(40, 166, '0%', { fill: CRT.muted, size: 4.3, anchor: 'end', weight: 'normal' }),

    // Milestone markers
    `<line x1="174" y1="38" x2="174" y2="164" stroke="${CRT.amber}" stroke-width="0.9" stroke-dasharray="3 2"/>`,
    label(174, 36, '2001 CHINA JOINS WTO', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    `<line x1="234" y1="38" x2="234" y2="164" stroke="${CRT.muted}" stroke-width="0.8" stroke-dasharray="3 2"/>`,
    label(234, 46, '2008 CRISIS', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    drawSeries(usVals, CRT.cyan),
    drawSeries(euVals, CRT.muted),
    drawSeries(chinaVals, CRT.red),
    drawSeries(indiaVals, CRT.amber),

    // Direct end labels
    label(420, yShare(19.0) + 1.5, 'CHINA ~19%', { fill: CRT.red, size: 4.1 }),
    label(420, yShare(15.5) + 1.5, 'U.S. ~15.5%', { fill: CRT.cyan, size: 4.1 }),
    label(420, yShare(14.1) + 3.5, 'EU ~14%', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(420, yShare(8.0) + 1.5, 'INDIA ~8%', { fill: CRT.amber, size: 4.1 }),

    years.map((yr, i) => label(xPos[i], 175, yr, { fill: CRT.green, size: 4.8, anchor: 'middle' })).join(''),

    // Legend & Footer
    `<rect x="14" y="190" width="432" height="36" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="24" y1="201" x2="38" y2="201" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(42, 203.5, 'U.S.', { fill: CRT.cyan, size: 4.4, weight: 'normal' }),
    `<line x1="74" y1="201" x2="88" y2="201" stroke="${CRT.muted}" stroke-width="2.2"/>`,
    label(92, 203.5, 'EU (27)', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<line x1="140" y1="201" x2="154" y2="201" stroke="${CRT.red}" stroke-width="2.2"/>`,
    label(158, 203.5, 'CHINA', { fill: CRT.red, size: 4.4, weight: 'normal' }),
    `<line x1="198" y1="201" x2="212" y2="201" stroke="${CRT.amber}" stroke-width="2.2"/>`,
    label(216, 203.5, 'INDIA', { fill: CRT.amber, size: 4.4, weight: 'normal' }),
    label(260, 203.5, 'WORLD TRADE VOL. ~3.5x (1991–2024)', { fill: CRT.green, size: 4.3 }),
    label(24, 218, 'GLOBAL SUPPLY CHAINS & WTO INTEGRATION SHIFTED MANUFACTURING & GDP SHARE FROM ATLANTIC ECONOMIES TO ASIA.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Line chart of global GDP PPP share and trade shift from 1991 to present comparing the United States, European Union, China, and India', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 53. Unit 9 — Middle East, North Africa & Afghanistan Map (Tiered Complexity)
// ---------------------------------------------------------------------------
function renderUnit9MiddleEastMap(track = 'standard') {
  const tier = String(track || 'standard').toLowerCase();
  const isHonors = tier === 'honors' || tier === 'advanced';
  const isAdvanced = tier === 'advanced';

  const titleText = isAdvanced
    ? 'MIDDLE EAST & S. ASIA · WARS, ARAB SPRING, RIVALRIES & KURDS'
    : isHonors
      ? 'MIDDLE EAST & S. ASIA · WARS, ARAB SPRING & REFUGEES'
      : 'POST-1991 CONFLICTS & ARAB SPRING HUBS';
  const tierTag = isAdvanced
    ? 'ADVANCED · 1991–PRESENT'
    : isHonors
      ? 'HONORS · 1991–PRESENT'
      : 'STANDARD · 1991–PRESENT';

  // Regional landmasses in 460 x 250 frame (Tunisia -> Afghanistan)
  const lands = [
    // North Africa (Tunisia, Libya, Egypt)
    'M20 76 L58 68 L108 84 L152 86 L158 148 L20 148 Z',
    // Anatolia / Turkey
    'M162 42 L236 40 L242 62 L166 64 Z',
    // Levant & Iraq
    'M184 66 L248 64 L264 98 L224 108 L184 94 Z',
    // Arabian Peninsula (Saudi Arabia, Yemen, Oman, Gulf)
    'M186 102 L262 104 L298 148 L272 184 L208 188 L178 140 Z',
    // Iran & Afghanistan
    'M250 56 L342 52 L396 64 L402 104 L350 116 L278 106 L252 80 Z'
  ];

  // Standard: Persian Gulf War (Kuwait/Iraq), Iraq & Afghanistan, Arab Spring hubs (Tunisia, Egypt, Syria, Yemen)
  const standardHotspots = [
    { x: 46, y: 78, r: 4.0, name: 'TUNISIA', sub: '2010–11', color: CRT.cyan, lx: 46, ly: 64 },
    { x: 138, y: 96, r: 4.2, name: 'EGYPT', sub: '2011', color: CRT.cyan, lx: 138, ly: 112 },
    { x: 196, y: 76, r: 4.0, name: 'SYRIA', sub: '2011–', color: CRT.cyan, lx: 178, ly: 74 },
    { x: 234, y: 84, r: 4.5, name: 'IRAQ', sub: '1991 / 2003', color: CRT.red, lx: 234, ly: 72 },
    { x: 256, y: 102, r: 3.6, name: 'KUWAIT', sub: 'GULF WAR ’91', color: CRT.amber, lx: 266, ly: 116 },
    { x: 222, y: 174, r: 4.0, name: 'YEMEN', sub: '2011 / WAR', color: CRT.cyan, lx: 222, ly: 192 },
    { x: 374, y: 78, r: 4.5, name: 'AFGHANISTAN', sub: '2001–2021', color: CRT.red, lx: 374, ly: 62 }
  ];

  // Honors & Advanced: Syria/Yemen refugee flow arrows & Israel/Palestine
  const honorsLayer = isHonors ? [
    // Israel / Palestine marker
    `<rect x="176" y="84" width="12" height="14" rx="2" fill="${CRT.amber}" fill-opacity="0.32" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(162, 102, 'ISRAEL / PALESTINE', { fill: CRT.amber, size: 4.1, anchor: 'end' }),
    // Syria refugee flows (to Turkey, Jordan/Lebanon, Europe)
    arrow(194, 72, 174, 54, CRT.amber, 1.5, true),
    arrow(192, 72, 130, 52, CRT.amber, 1.5, true),
    label(138, 46, 'SYRIAN REFUGEES', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),
    // Yemen displacement / refugee flow
    arrow(218, 172, 190, 162, CRT.amber, 1.4, true),
    label(178, 164, 'YEMEN DISPLACED', { fill: CRT.amber, size: 3.8, anchor: 'end' })
  ] : [];

  // Advanced: Iran-Saudi regional rivalry callouts & Kurdish regions
  const advancedLayer = isAdvanced ? [
    // Kurdish regions (spanning SE Turkey, N Syria, N Iraq, NW Iran)
    `<path d="M210 56 Q230 50 250 62 Q246 72 224 70 Z" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1.1" stroke-dasharray="2 2"/>`,
    label(232, 48, 'KURDISH REGIONS', { fill: CRT.green, size: 4.1, anchor: 'middle' }),
    // Iran-Saudi rivalry callouts & proxy arc
    `<circle cx="300" cy="82" r="4.0" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(300, 72, 'IRAN', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    `<circle cx="228" cy="136" r="4.0" fill="${CRT.green}" fill-opacity="0.25" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(228, 149, 'SAUDI ARABIA', { fill: CRT.green, size: 4.2, anchor: 'middle' }),
    arrow(294, 86, 236, 130, CRT.red, 1.4, true),
    arrow(236, 130, 294, 86, CRT.green, 1.2, true),
    label(318, 128, 'IRAN–SAUDI RIVALRY', { fill: CRT.red, size: 4.2, anchor: 'start' }),
    label(318, 136, '(IRAQ, SYRIA, YEMEN)', { fill: CRT.muted, size: 3.8, anchor: 'start', weight: 'normal' })
  ] : [];

  const body = [
    label(14, 18, titleText, { fill: CRT.green, size: isAdvanced ? 7.5 : 8.0 }),
    label(446, 18, tierTag, { fill: isAdvanced ? CRT.amber : CRT.muted, size: 5.4, anchor: 'end', weight: isAdvanced ? 'bold' : 'normal' }),

    // Sea backdrop & Landmasses
    `<rect x="14" y="28" width="432" height="174" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    lands.map((d) => `<path d="${d}" fill="${CRT.green}" fill-opacity="0.10" stroke="${CRT.greenDim}" stroke-width="1.1"/>`).join(''),
    label(96, 62, 'MEDITERRANEAN SEA', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal', opacity: 0.7 }),
    label(274, 122, 'PERSIAN GULF', { fill: CRT.muted, size: 3.8, anchor: 'start', weight: 'normal', opacity: 0.7 }),

    ...honorsLayer,
    ...advancedLayer,

    // Standard hotspots
    standardHotspots.map((h) => [
      `<circle cx="${h.x}" cy="${h.y}" r="${h.r}" fill="${h.color}" fill-opacity="0.38" stroke="${h.color}" stroke-width="1.2"/>`,
      `<circle cx="${h.x}" cy="${h.y}" r="1.5" fill="${h.color}"/>`,
      label(h.lx, h.ly, h.name, { fill: h.color, size: 4.3, anchor: 'middle' }),
      label(h.lx, h.ly + 7.5, h.sub, { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' })
    ].join('')).join(''),

    // Legend & Footer
    `<rect x="14" y="208" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<circle cx="24" cy="219" r="2.8" fill="${CRT.red}" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(31, 221.5, 'U.S. / COALITION WARS', { fill: CRT.red, size: 4.2, weight: 'normal' }),
    `<circle cx="132" cy="219" r="2.8" fill="${CRT.cyan}" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(139, 221.5, 'ARAB SPRING HUBS (2010–11)', { fill: CRT.cyan, size: 4.2, weight: 'normal' }),
    isHonors ? `<line x1="258" y1="219" x2="274" y2="219" stroke="${CRT.amber}" stroke-width="1.5" stroke-dasharray="3 2"/>` : '',
    isHonors ? label(278, 221.5, 'REFUGEE FLOWS / ISRAEL-PALESTINE', { fill: CRT.amber, size: 4.1, weight: 'normal' }) : '',
    label(22, 234, isAdvanced
      ? 'POST-1991 INTERVENTIONS & 2011 UPRISINGS INTERSECTED WITH KURDISH AUTONOMY & IRAN–SAUDI PROXY RIVALRY.'
      : isHonors
        ? 'CONFLICTS IN IRAQ, AFGHANISTAN, SYRIA & YEMEN GENERATED MASS DISPLACEMENT ALONGSIDE THE ISRAEL–PALESTINE CONFLICT.'
        : 'PERSIAN GULF WAR (1991), POST-9/11 WARS IN AFGHANISTAN & IRAQ, AND 2011 ARAB SPRING PROTESTS RESHAPED THE REGION.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Tiered map of the Middle East, North Africa, and Afghanistan showing post-1991 wars, Arab Spring hubs, refugee flows, Israel and Palestine, Kurdish regions, and Iran-Saudi rivalry', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 54. Unit 9 — Post-1991 Regimes: Democratic Transitions vs. Hotspots
// ---------------------------------------------------------------------------
function renderAuthoritarianDemocracyMap() {
  const democraticZones = [
    // Eastern Europe (Post-Soviet / Warsaw Pact transitions)
    { d: 'M242 56 L278 52 L282 84 L244 88 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.25 },
    // Latin America transitions (1980s–90s consolidation)
    { d: 'M132 140 L174 146 L168 202 L146 214 L134 166 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.22 },
    // Sub-Saharan Africa transitions (South Africa 1994, Ghana, Kenya, etc.)
    { d: 'M228 134 L268 134 L260 190 L246 214 L232 178 Z', fill: CRT.green, stroke: CRT.green, op: 0.22 }
  ];

  const hotspots = [
    { x: 130, y: 120, name: 'CUBA', sub: '1-PARTY STATE', lx: 118, ly: 116, anchor: 'end' },
    { x: 108, y: 130, name: 'NICARAGUA', sub: 'AUTHORITARIAN', lx: 94, ly: 138, anchor: 'end' },
    { x: 264, y: 126, name: 'SUDAN / DARFUR', sub: 'CONFLICT / GENOCIDE', lx: 274, ly: 124, anchor: 'start' },
    { x: 258, y: 148, name: 'RWANDA (1994)', sub: 'GENOCIDE', lx: 270, ly: 150, anchor: 'start' },
    { x: 408, y: 90, name: 'NORTH KOREA', sub: 'TOTALITARIAN / NUKES', lx: 400, ly: 82, anchor: 'end' }
  ];

  const body = [
    label(14, 18, 'POST-1991 REGIMES · DEMOCRATIC TRANSITIONS vs. HOTSPOTS', { fill: CRT.green, size: 7.9 }),
    `<g transform="translate(4 4)">${worldLand(CRT.green, 0.07)}</g>`,
    `<g transform="translate(4 4)">${democraticZones.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`).join('')}</g>`,

    label(264, 72, 'E. EUROPE', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    label(264, 79, '1990s TRANSITIONS', { fill: CRT.cyan, size: 3.7, anchor: 'middle', weight: 'normal' }),
    label(156, 174, 'LATIN AMERICA', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    label(250, 198, 'S. AFRICA (1994)', { fill: CRT.green, size: 4.1, anchor: 'middle' }),

    hotspots.map((h) => [
      `<circle cx="${h.x}" cy="${h.y}" r="4.0" fill="${CRT.red}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
      `<circle cx="${h.x}" cy="${h.y}" r="1.4" fill="${CRT.amber}"/>`,
      label(h.lx, h.ly, h.name, { fill: CRT.red, size: 4.2, anchor: h.anchor }),
      label(h.lx, h.ly + 7, h.sub, { fill: CRT.amber, size: 3.6, anchor: h.anchor, weight: 'normal' })
    ].join('')).join(''),

    // Legend & Footer
    `<rect x="12" y="210" width="436" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="20" y="217" width="8" height="6" fill="${CRT.cyan}" fill-opacity="0.32" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(32, 222.5, '1990s DEMOCRATIC TRANSITIONS', { fill: CRT.cyan, size: 4.3, weight: 'normal' }),
    `<rect x="174" y="217" width="8" height="6" fill="${CRT.green}" fill-opacity="0.32" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(186, 222.5, 'SUB-SAHARAN REFORMS', { fill: CRT.green, size: 4.3, weight: 'normal' }),
    `<circle cx="298" cy="220" r="2.8" fill="${CRT.red}" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    label(305, 222.5, 'AUTHORITARIAN / CONFLICT HOTSPOT', { fill: CRT.red, size: 4.3, weight: 'normal' }),
    label(20, 235, 'POST-COLD WAR DEMOCRATIZATION IN E. EUROPE, LATIN AMERICA & AFRICA CONTRASTED WITH PERSISTENT AUTOCRACIES & GENOCIDES.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('World map of post-1991 political regimes comparing 1990s democratic transitions in Eastern Europe, Latin America, and Sub-Saharan Africa with authoritarian and conflict hotspots in North Korea, Cuba, Nicaragua, Sudan/Darfur, and Rwanda', body, '0 0 460 248');
}

// ---------------------------------------------------------------------------
// 55. Unit 9 — Climate Change: CO2 Emissions, Temp Anomaly & Renewables
// ---------------------------------------------------------------------------
function renderClimateEmissionsChart() {
  // Left panel: Global CO2 Emissions (Gt) & Temp Anomaly (°C) 1950–2024
  const yearsL = ['1950', '1970', '1990', '2010', '2024'];
  const xPosL = [38, 80, 122, 164, 206];
  // CO2 Gt (0..42 Gt) -> y: 162..54
  const yCo2 = (gt) => 162 - (gt / 42) * 108;
  // Temp Anomaly (-0.1..+1.5 °C) -> y: 162..54
  const yTemp = (c) => 162 - ((c + 0.1) / 1.6) * 108;

  const co2Vals = [6.0, 14.9, 22.7, 33.4, 37.4];
  const tempVals = [-0.05, 0.03, 0.45, 0.72, 1.35];

  // Right panel: Global Renewable Electricity Capacity (GW) 2000–2024
  const yearsR = ['2000', '2008', '2015', '2020', '2024'];
  const xPosR = [262, 304, 346, 388, 428];
  const gwVals = [750, 1100, 1850, 2800, 4200];
  const barH = (gw) => (gw / 4500) * 102;

  const drawLine = (xArr, vals, yFn, color) => {
    const pts = vals.map((v, i) => `${xArr[i]},${yFn(v).toFixed(1)}`).join(' ');
    const dots = vals.map((v, i) => `<circle cx="${xArr[i]}" cy="${yFn(v).toFixed(1)}" r="2.4" fill="${color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>${dots}`;
  };

  const body = [
    label(14, 18, 'ANTHROPOCENE CLIMATE · CO₂, WARMING & RENEWABLE GROWTH', { fill: CRT.green, size: 7.9 }),

    // Left Panel: CO2 & Temp Anomaly
    `<rect x="14" y="28" width="212" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(120, 41, 'CO₂ (Gt) & TEMP ANOMALY (°C, 1950–2024)', { fill: CRT.red, size: 4.9, anchor: 'middle' }),
    `<line x1="28" y1="162" x2="216" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    drawLine(xPosL, co2Vals, yCo2, CRT.amber),
    drawLine(xPosL, tempVals, yTemp, CRT.red),
    label(206, yCo2(37.4) - 6, '37.4 Gt', { fill: CRT.amber, size: 4.0, anchor: 'end' }),
    label(206, yTemp(1.35) + 9, '+1.35°C', { fill: CRT.red, size: 4.0, anchor: 'end' }),
    yearsL.map((yr, i) => label(xPosL[i], 173, yr, { fill: CRT.green, size: 4.4, anchor: 'middle' })).join(''),

    // Right Panel: Renewable Capacity Growth
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(341, 41, 'GLOBAL RENEWABLE CAPACITY (GW)', { fill: CRT.cyan, size: 5.0, anchor: 'middle' }),
    `<line x1="248" y1="162" x2="436" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    gwVals.map((gw, i) => {
      const h = barH(gw);
      const y = 162 - h;
      return [
        `<rect x="${xPosR[i] - 11}" y="${y.toFixed(1)}" width="22" height="${h.toFixed(1)}" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.32" stroke="${CRT.cyan}" stroke-width="1"/>`,
        label(xPosR[i], y - 4, `${(gw / 1000).toFixed(1)}k`, { fill: CRT.green, size: 4.0, anchor: 'middle' }),
        label(xPosR[i], 173, yearsR[i], { fill: CRT.green, size: 4.4, anchor: 'middle' })
      ].join('');
    }).join(''),
    label(346, 54, '2015 PARIS', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),

    // Footer
    `<rect x="14" y="190" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'FOSSIL-FUEL EMISSIONS & GLOBAL TEMPERATURES SURGED POST-1950 (AMBER = CO₂ Gt, RED = °C ANOMALY).', { fill: CRT.amber, size: 4.3 }),
    label(24, 215, 'SOLAR & WIND DEPLOYMENT ACCELERATED AFTER THE 2015 PARIS AGREEMENT, REACHING >4,200 GW BY 2024.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Dual data chart showing global CO2 emissions and temperature anomaly from 1950 to present paired with global renewable energy capacity growth from 2000 to 2024', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 56. Unit 9 — Global Health & Digital Revolution Dual Chart
// ---------------------------------------------------------------------------
function renderHealthDigitalChart() {
  // Left panel: Global Internet Adoption (%) & Life Expectancy (yrs) 1995–2024
  const years = ['1995', '2005', '2015', '2020', '2024'];
  const xPosL = [38, 80, 122, 164, 206];
  const yPct = (p) => 162 - (p / 100) * 106;
  const inetVals = [1, 16, 41, 60, 68];
  const vaxVals = [70, 78, 85, 83, 84]; // Global DTP3 vaccine coverage %

  // Right panel: Regional Digital & Health Gaps (2024)
  const regions = [
    { name: 'HIGH INCOME', inet: 92, life: 81, y: 60 },
    { name: 'E. ASIA / PAC.', inet: 76, life: 77, y: 88 },
    { name: 'LATIN AMER.', inet: 78, life: 75, y: 116 },
    { name: 'SUB-SAH. AFR.', inet: 37, life: 62, y: 144 }
  ];

  const drawLine = (xArr, vals, yFn, color) => {
    const pts = vals.map((v, i) => `${xArr[i]},${yFn(v).toFixed(1)}`).join(' ');
    const dots = vals.map((v, i) => `<circle cx="${xArr[i]}" cy="${yFn(v).toFixed(1)}" r="2.4" fill="${color}" stroke="${CRT.bg}" stroke-width="0.7"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2"/>${dots}`;
  };

  const body = [
    label(14, 18, 'GLOBAL HEALTH & DIGITAL REVOLUTION · GAINS vs. REGIONAL GAPS', { fill: CRT.green, size: 7.8 }),

    // Left Panel: Global Adoption & Vaccine Gains
    `<rect x="14" y="28" width="212" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(120, 41, 'GLOBAL INTERNET & VACCINE COVERAGE (%)', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    `<line x1="28" y1="162" x2="216" y2="162" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    drawLine(xPosL, vaxVals, yPct, CRT.green),
    drawLine(xPosL, inetVals, yPct, CRT.cyan),
    label(206, yPct(84) - 6, 'VACCINES 84%', { fill: CRT.green, size: 3.9, anchor: 'end' }),
    label(206, yPct(68) + 10, 'INTERNET 68%', { fill: CRT.cyan, size: 3.9, anchor: 'end' }),
    label(38, 154, '1%', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
    years.map((yr, i) => label(xPosL[i], 173, yr, { fill: CRT.green, size: 4.4, anchor: 'middle' })).join(''),

    // Right Panel: Regional Digital & Health Gaps
    `<rect x="236" y="28" width="210" height="156" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(341, 41, 'REGIONAL DIGITAL & LIFE EXPECTANCY GAPS', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    regions.map((r) => {
      const inetW = (r.inet / 100) * 116;
      const lifeW = (r.life / 100) * 116;
      return [
        label(244, r.y + 4, r.name, { fill: CRT.green, size: 4.1 }),
        `<rect x="308" y="${r.y - 3}" width="${inetW.toFixed(1)}" height="5.5" rx="1" fill="${CRT.cyan}" fill-opacity="0.75"/>`,
        label(308 + inetW + 4, r.y + 2, `${r.inet}%`, { fill: CRT.cyan, size: 3.8 }),
        `<rect x="308" y="${r.y + 5}" width="${lifeW.toFixed(1)}" height="5.5" rx="1" fill="${CRT.amber}" fill-opacity="0.75"/>`,
        label(308 + lifeW + 4, r.y + 10, `${r.life}y`, { fill: CRT.amber, size: 3.8 })
      ].join('');
    }).join(''),
    label(308, 174, 'CYAN = INTERNET %   AMBER = LIFE EXP. (YRS)', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    // Footer
    `<rect x="14" y="190" width="432" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'GLOBAL LIFE EXPECTANCY ROSE FROM ~64 (1990) TO ~73 YRS (2024) ALONGSIDE RAPID INTERNET EXPANSION.', { fill: CRT.green, size: 4.3 }),
    label(24, 215, 'PERSISTENT DIGITAL & HEALTHCARE DIVIDES LEAVE SUB-SAHARAN AFRICA AT ~37% INTERNET & ~62 YRS LIFE EXPECTANCY.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Dual data chart comparing global internet adoption and vaccine/life-expectancy gains against regional digital and health gaps', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 57. Unit 9 — Contemporary World Horizontal Timeline (1991 → 2020)
// ---------------------------------------------------------------------------
function renderUnit9Timeline() {
  const events = [
    { x: 38, date: '1991', title: 'USSR ENDS', sub: 'POST-COLD WAR', color: CRT.cyan, up: true },
    { x: 102, date: '1994', title: 'RWANDA', sub: 'GENOCIDE', color: CRT.red, up: false },
    { x: 166, date: '2001', title: '9/11 ATTACKS', sub: 'WAR ON TERROR', color: CRT.red, up: true },
    { x: 230, date: '2006', title: 'DPRK TEST', sub: 'NUCLEAR WEAPON', color: CRT.amber, up: false },
    { x: 294, date: '2011', title: 'ARAB SPRING', sub: '& SOUTH SUDAN', color: CRT.cyan, up: true },
    { x: 358, date: '2015', title: 'PARIS', sub: 'CLIMATE ACCORD', color: CRT.green, up: false },
    { x: 422, date: '2020', title: 'COVID-19', sub: 'GLOBAL PANDEMIC', color: CRT.amber, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.3, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.4, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'CONTEMPORARY GLOBALIZATION & CRISES TIMELINE · 1991 → 2020', { fill: CRT.green, size: 8.2 }),
    `<line x1="18" y1="104" x2="436" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="446,104 435,99 435,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, 'FROM 1991 POST-COLD WAR INTEGRATION THROUGH 1994 RWANDA, 2001 9/11 & 2006 DPRK NUCLEAR PROLIFERATION.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '2011 UPRISINGS, THE 2015 PARIS ACCORD & THE 2020 COVID-19 PANDEMIC TESTED GLOBAL GOVERNANCE.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of the contemporary world from 1991 USSR dissolution through 1994 Rwanda, 2001 9/11, 2006 DPRK nuclear test, 2011 Arab Spring and South Sudan, and 2015 Paris Agreement to 2020 COVID-19', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 58. Unit 9 — Tech Waves Comparison Matrix (1st Ind. Rev → AI Era)
// ---------------------------------------------------------------------------
function renderTechWavesMatrix() {
  const cols = [
    { name: '1ST INDUSTRIAL REV', sub: '~1750–1830 · Britain', color: CRT.amber },
    { name: '2ND INDUSTRIAL REV', sub: '~1870–1914 · US/Germany', color: CRT.cyan },
    { name: 'DOT-COM ERA', sub: '~1995–2002+ · Web 1.0', color: CRT.green },
    { name: 'AI ERA', sub: 'Present · GenAI & Cloud', color: CRT.red }
  ];

  const rows = [
    [
      'POWER / TECH',
      ['Coal & steam engines;', 'mechanized textile mills'],
      ['Electricity, Bessemer', 'steel, rail & telegraph'],
      ['Fiber internet, PCs,', 'browsers & e-commerce'],
      ['Generative AI, GPUs,', 'hyperscale data centers']
    ],
    [
      'ORG / SCALE',
      ['Family-owned mills &', 'local factory towns'],
      ['Giant corporations,', 'trusts & R&D labs'],
      ['VC-backed startups &', 'asset-light platforms'],
      ['Big Tech oligopolies &', 'multi-GW compute clusters']
    ],
    [
      'GLOBAL IMPACT',
      ['Urbanization & British', '"Workshop of the World"'],
      ['Global supply chains,', 'imperialism & mass prod.'],
      ['Borderless info flow,', 'outsourcing & dot-com bust'],
      ['Automated knowledge', 'work & chip geopolitics']
    ],
    [
      'ENERGY/LABOR',
      ['Coal soot & 14-hr', 'factory / child labor'],
      ['Oil/coal emissions &', 'assembly-line deskilling'],
      ['Low grid load vs.', 'gig/precarious tech work'],
      ['Surging grid/water use', '& white-collar disruption']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 92 + i * 96;
    return [
      `<rect x="${x}" y="28" width="92" height="23" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 46, 38.5, c.name, { fill: c.color, size: 4.7, anchor: 'middle' }),
      label(x + 46, 47.5, c.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 57 + r * 35;
    const cells = row.slice(1).map((lines, i) => {
      const x = 92 + i * 96;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="92" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 5, y + 12, lines[0], { fill: color, size: 4.3 }),
        label(x + 5, y + 22.5, lines[1], { fill: CRT.muted, size: 4.1, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="76" height="30" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(50, y + 17.5, row[0], { fill: CRT.green, size: 4.5, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'TECH WAVES COMPARISON · INDUSTRIAL REVOLUTIONS TO THE AI ERA', { fill: CRT.green, size: 8.2 }),
    colHead,
    bodyRows,
    `<rect x="12" y="200" width="460" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 214, 'EACH WAVE TRANSFORMED ENERGY, CORPORATE SCALE & LABOR—FROM STEAM MILLS TO POWER-HUNGRY AI CLUSTERS.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of the 1st Industrial Revolution, 2nd Industrial Revolution, Dot-Com Era, and AI Era across core power and technology, organization and scale, global impact, and energy and labor tradeoffs', body, '0 0 484 232');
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
  },
  'hist-g10-u5-africa-scramble-map': {
    id: 'hist-g10-u5-africa-scramble-map',
    title: 'The Scramble for Africa: Partition & Resistance (~1914)',
    caption: 'Map of Africa around 1914 highlighting British, French, Belgian Congo, German, Portuguese, and Italian colonial claims alongside independent Ethiopia (Battle of Adwa 1896) and Zulu, Asante, Mahdist Sudan, and Maji Maji resistance sites.',
    render: renderAfricaScrambleMap
  },
  'hist-g10-u5-asia-pacific-map': {
    id: 'hist-g10-u5-asia-pacific-map',
    title: 'Imperialism in Asia & the Pacific (~1900–1914)',
    caption: 'Map of the British Raj, French Indochina, Dutch East Indies, Siam (independent buffer state), Qing spheres of influence, Meiji Japan, the Philippines, and Oceania (Australia/New Zealand).',
    render: renderAsiaPacificMap
  },
  'hist-g10-u5-migration-flows-map': {
    id: 'hist-g10-u5-migration-flows-map',
    title: 'Global 19th-Century Migration Flows (~1840–1914)',
    caption: 'Global flow map tracing major 19th-century migration routes from Europe to the Americas and Oceania, and from India and China to Southeast Asia, the Caribbean, Africa, and the Pacific/Americas.',
    render: renderMigrationFlowsMap
  },
  'hist-g10-u5-political-cartoon': {
    id: 'hist-g10-u5-political-cartoon',
    title: 'Political Cartoon Analysis: "Carving Up China" (1898)',
    caption: 'Retro-OS CRT political cartoon analyzing imperial spheres of influence, resource extraction, inter-imperial rivalry, and local resistance (Boxer Uprising).',
    render: renderUnit5PoliticalCartoon
  },
  'hist-g10-u5-colonization-matrix': {
    id: 'hist-g10-u5-colonization-matrix',
    title: 'Imperial Encounters: Formal Colonization vs. Economic Imperialism vs. Modernization',
    caption: 'Comparison matrix contrasting Formal Colonization (India/Africa), Economic Imperialism (Qing China/Latin America), and State-Led Modernization (Meiji Japan/Siam).',
    render: renderColonizationMatrix
  },
  'hist-g10-u5-timeline': {
    id: 'hist-g10-u5-timeline',
    title: 'New Imperialism, Resistance & Migration Timeline (1839–1905)',
    caption: 'Horizontal timeline from the 1839 Opium War through the 1857 Sepoy Rebellion, 1868 Meiji Restoration, 1882 Chinese Exclusion Act, 1884–85 Berlin Conference, and 1896 Battle of Adwa to the 1905 Russo-Japanese War.',
    render: renderUnit5Timeline
  },
  'hist-g10-u5-export-migration-chart': {
    id: 'hist-g10-u5-export-migration-chart',
    title: 'Global Migration Volume (1840–1910) & Raw-Material Export Share',
    caption: 'Data chart pairing free European and Asian/indentured migration volume (1840–1910) with raw-material export shares across Sub-Saharan Africa, Latin America, India & SE Asia, and Meiji Japan.',
    render: renderExportMigrationChart
  },
  'hist-g10-u6-ww1-fronts-map': {
    id: 'hist-g10-u6-ww1-fronts-map',
    title: 'WWI Alliances, Fronts & Global Theaters (1914–1918)',
    caption: 'Tiered WWI map: Allied vs. Central Powers and European fronts (Standard), key turning points Marne/Verdun/Somme/Gallipoli (Honors), and Middle East, East Africa & colonial mobilization routes (Advanced).',
    render: renderWw1FrontsMap
  },
  'hist-g10-u6-europe-1914-vs-1920': {
    id: 'hist-g10-u6-europe-1914-vs-1920',
    title: 'Europe Redrawn: 1914 Empires vs. 1920 Nation-States',
    caption: 'Before-and-after map comparing Europe in 1914 (German, Austro-Hungarian, Russian, Ottoman Empires) with 1920 (Poland, Czechoslovakia, Yugoslavia, Baltic states, Weimar Germany, USSR, Turkey).',
    render: renderEurope1914Vs1920
  },
  'hist-g10-u6-casualties-chart': {
    id: 'hist-g10-u6-casualties-chart',
    title: 'WWI Military & Civilian Casualties by Country',
    caption: 'Data bar chart of WWI military and civilian deaths across Russia, Ottoman Empire, Germany, France, Austria-Hungary, Italy, Britain & Empire/colonial forces, and the U.S.',
    render: renderWwiCasualtiesChart
  },
  'hist-g10-u6-totalitarian-matrix': {
    id: 'hist-g10-u6-totalitarian-matrix',
    title: 'Interwar Totalitarianism: Fascism vs. Nazism vs. Stalinism vs. Japanese Militarism',
    caption: 'Ideology comparison matrix contrasting Mussolini’s Fascism, Hitler’s Nazism, Stalinism, and Japanese Militarism across leader/state, economy, ideology/target, and methods of control.',
    render: renderTotalitarianMatrix
  },
  'hist-g10-u6-middle-east-mandates': {
    id: 'hist-g10-u6-middle-east-mandates',
    title: 'Post-Ottoman Middle East Mandate System (~1920–1923)',
    caption: 'Map of British mandates (Palestine, Transjordan, Iraq), French mandates (Syria, Lebanon) under Sykes-Picot, and the independent Republic of Turkey.',
    render: renderMiddleEastMandatesMap
  },
  'hist-g10-u6-depression-unemployment': {
    id: 'hist-g10-u6-depression-unemployment',
    title: 'The Great Depression: Unemployment & Industrial Production (1929–1939)',
    caption: 'Data line chart tracking unemployment rates and industrial production (1929 = 100) across the U.S., Germany, Britain, and Japan.',
    render: renderDepressionUnemploymentChart
  },
  'hist-g10-u6-appeasement-timeline': {
    id: 'hist-g10-u6-appeasement-timeline',
    title: 'Road to WWII: Aggression & Appeasement Timeline (1931–1939)',
    caption: 'Horizontal timeline from 1931 Manchuria through 1933 Hitler Chancellor, 1935 Ethiopia, 1937 Nanjing, and 1938 Munich Agreement to the 1939 Invasion of Poland.',
    render: renderAppeasementTimeline
  },
  'hist-g10-u7-europe-north-africa-map': {
    id: 'hist-g10-u7-europe-north-africa-map',
    title: 'WWII Europe & North Africa Theater (1941–1945)',
    caption: 'Tiered WWII map: Axis peak expansion (1942) & Allied liberation arrows (Standard), Stalingrad, El Alamein, Sicily/Italy & D-Day turning points (Honors), and Operation Barbarossa advance lines & Yalta/Potsdam division zones (Advanced).',
    render: renderWw2EuropeNorthAfricaMap
  },
  'hist-g10-u7-pacific-asia-map': {
    id: 'hist-g10-u7-pacific-asia-map',
    title: 'WWII Pacific & Asia Theater (1941–1945)',
    caption: 'Tiered WWII map: Japan peak expansion (1942) & Allied island-hopping arrows (Standard), Pearl Harbor, Midway, Iwo Jima/Okinawa & Hiroshima/Nagasaki (Honors), and China-Burma-India theater & Burma Road / Hump supply lines (Advanced).',
    render: renderWw2PacificAsiaMap
  },
  'hist-g10-u7-holocaust-camps-map': {
    id: 'hist-g10-u7-holocaust-camps-map',
    title: 'The Holocaust: Ghettos, Concentration & Extermination Camps',
    caption: 'Map of Nazi-occupied Europe showing Warsaw and Łódź ghettos, Dachau, Buchenwald, and Bergen-Belsen concentration camps, and Auschwitz-Birkenau, Treblinka, Sobibor, and Majdanek extermination camps.',
    render: renderHolocaustCampsMap
  },
  'hist-g10-u7-ww2-casualties-chart': {
    id: 'hist-g10-u7-ww2-casualties-chart',
    title: 'WWII Military & Civilian Casualties by Country',
    caption: 'Data bar chart of WWII military and civilian deaths across the USSR, China, Germany, Poland, Japan, Britain, and the United States.',
    render: renderWw2CasualtiesChart
  },
  'hist-g10-u7-postwar-order-matrix': {
    id: 'hist-g10-u7-postwar-order-matrix',
    title: 'Postwar International Order: League of Nations vs. United Nations',
    caption: 'Comparison matrix contrasting the League of Nations (1919) and the United Nations (1945) across structure, enforcement, human rights, and superpower participation.',
    render: renderPostwarOrderMatrix
  },
  'hist-g10-u7-timeline': {
    id: 'hist-g10-u7-timeline',
    title: 'World War II & Postwar Order Timeline (1939–1948)',
    caption: 'Horizontal timeline from 1939 Poland through 1941 Barbarossa/Pearl Harbor, 1942–43 Stalingrad/Midway, 1944 D-Day, and 1945 UN/Atomic Bombs to the 1948 UDHR.',
    render: renderUnit7Timeline
  },
  'hist-g10-u8-cold-war-world-map': {
    id: 'hist-g10-u8-cold-war-world-map',
    title: 'Cold War World: Blocs, Proxies & Bandung (1949–1991)',
    caption: 'Tiered Cold War map: NATO vs. Warsaw Pact vs. Non-Aligned Movement (Standard), Korea/Vietnam/Cuba/Afghanistan proxy flashpoints (Honors), and Angola, Nicaragua & 1955 Bandung Conference hub (Advanced).',
    render: renderColdWarWorldMap
  },
  'hist-g10-u8-paired-cartoons': {
    id: 'hist-g10-u8-paired-cartoons',
    title: 'Paired Political Cartoons: U.S. vs. Soviet Cold War Propaganda',
    caption: 'Side-by-side Cold War cartoon comparison contrasting the U.S. view of the Soviet bear and Iron Curtain with the Soviet view of capitalist dollar imperialism.',
    render: renderUnit8PairedCartoons
  },
  'hist-g10-u8-decolonization-map': {
    id: 'hist-g10-u8-decolonization-map',
    title: 'Waves of Decolonization in Asia & Africa (1947–1975)',
    caption: 'Map distinguishing negotiated transitions (India 1947, Ghana 1957) from armed liberation struggles (Vietnam, Algeria 1962, Angola & Mozambique 1975).',
    render: renderDecolonizationMap
  },
  'hist-g10-u8-nuclear-stockpile-chart': {
    id: 'hist-g10-u8-nuclear-stockpile-chart',
    title: 'Cold War Nuclear Warhead Stockpiles (1945–1991)',
    caption: 'Data line chart of U.S. vs. Soviet nuclear warhead stockpiles showing buildup, ~1986 peak, and SALT, INF, and START treaty reductions.',
    render: renderNuclearStockpileChart
  },
  'hist-g10-u8-independence-matrix': {
    id: 'hist-g10-u8-independence-matrix',
    title: 'Independence & Anti-Apartheid Comparison Matrix',
    caption: 'Comparison matrix of India (Gandhi/Nehru), Ghana (Nkrumah), Algeria (FLN), and South Africa (Mandela/ANC) across strategy, colonial power, turning point, and post-independence challenge.',
    render: renderIndependenceMatrix
  },
  'hist-g10-u8-cold-war-timeline': {
    id: 'hist-g10-u8-cold-war-timeline',
    title: 'Cold War & Decolonization Timeline (1947–1994)',
    caption: 'Horizontal timeline from 1947 Partition and 1949 NATO/PRC through 1955 Bandung and 1962 Cuba to 1989 Berlin Wall, 1991 USSR dissolution, and 1994 End of Apartheid.',
    render: renderUnit8Timeline
  },
  'hist-g10-u8-china-economy-chart': {
    id: 'hist-g10-u8-china-economy-chart',
    title: "China's Economic Shift: Great Leap Forward vs. Deng's SEZ Reforms",
    caption: "Dual-panel data chart contrasting China's output collapse during the Great Leap Forward (1958–1962) with rapid GDP growth under Deng Xiaoping's SEZ reforms (1978–1991).",
    render: renderChinaEconomyChart
  },
  'hist-g10-u9-global-gdp-trade-chart': {
    id: 'hist-g10-u9-global-gdp-trade-chart',
    title: 'Global Trade & GDP Share Shift (1991–Present)',
    caption: 'Data line chart tracking global GDP (PPP) share and trade shifts from 1991 to the present across the United States, European Union, China, and India.',
    render: renderGlobalGdpTradeChart
  },
  'hist-g10-u9-middle-east-map': {
    id: 'hist-g10-u9-middle-east-map',
    title: 'Post-1991 Middle East, North Africa & Afghanistan (1991–Present)',
    caption: 'Tiered regional map: Persian Gulf War, Iraq & Afghanistan wars, and Arab Spring hubs (Standard); Syria/Yemen refugee flows & Israel/Palestine (Honors); Iran–Saudi regional rivalry & Kurdish regions (Advanced).',
    render: renderUnit9MiddleEastMap
  },
  'hist-g10-u9-authoritarian-democracy-map': {
    id: 'hist-g10-u9-authoritarian-democracy-map',
    title: 'Post-1991 Regimes: Democratic Transitions vs. Conflict Hotspots',
    caption: 'World map contrasting 1990s democratic transitions in Eastern Europe, Latin America, and Sub-Saharan Africa with persistent authoritarian and conflict hotspots in North Korea, Cuba, Nicaragua, Sudan/Darfur, and Rwanda.',
    render: renderAuthoritarianDemocracyMap
  },
  'hist-g10-u9-climate-emissions-chart': {
    id: 'hist-g10-u9-climate-emissions-chart',
    title: 'Anthropocene Climate: CO₂ Emissions, Warming & Renewable Growth',
    caption: 'Dual-panel data chart pairing global CO₂ emissions and temperature anomaly curves (1950–Present) with global renewable electricity capacity growth (2000–2024).',
    render: renderClimateEmissionsChart
  },
  'hist-g10-u9-health-digital-chart': {
    id: 'hist-g10-u9-health-digital-chart',
    title: 'Global Health & Digital Revolution: Gains vs. Regional Gaps',
    caption: 'Dual data chart comparing global internet adoption and vaccine/life-expectancy gains against persistent regional digital and healthcare divides.',
    render: renderHealthDigitalChart
  },
  'hist-g10-u9-contemporary-timeline': {
    id: 'hist-g10-u9-contemporary-timeline',
    title: 'Contemporary Globalization & Crises Timeline (1991–2020)',
    caption: 'Horizontal timeline from 1991 USSR dissolution through 1994 Rwanda, 2001 9/11, 2006 DPRK nuclear test, 2011 Arab Spring & South Sudan, and 2015 Paris Agreement to 2020 COVID-19.',
    render: renderUnit9Timeline
  },
  'hist-g10-u9-tech-waves-matrix': {
    id: 'hist-g10-u9-tech-waves-matrix',
    title: 'Tech Waves Comparison: Industrial Revolutions to the AI Era',
    caption: '4-column comparison matrix connecting the 1st Industrial Revolution, 2nd Industrial Revolution, Dot-Com Era, and AI Era across core power/tech, organization/scale, global impact, and energy/labor tradeoffs.',
    render: renderTechWavesMatrix
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'standard') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
