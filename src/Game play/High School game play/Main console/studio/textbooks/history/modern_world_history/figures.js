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
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId) {
  const figure = FIGURES[figureId];
  return figure ? figure.render() : '';
}

export default FIGURES;
