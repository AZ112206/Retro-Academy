// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// for the Grade 11 U.S. History textbook (Standard, Honors, Advanced).
// Pure string builders (no React, no DOM) matching the Modern World History figures module.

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

// ---------------------------------------------------------------------------
// 1. Unit 1 — Pre-1491 Indigenous North America Culture Regions
// ---------------------------------------------------------------------------
function renderNativeRegionsMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · ECOLOGY & POLITY' : tier === 'standard' ? 'STANDARD · CULTURE REGIONS' : 'HONORS · PRE-1491 REGIONS';

  // Schematic North America continent outline
  const continent = 'M72 34 L138 30 L218 32 L302 36 L364 52 L396 44 L406 58 L382 82 L364 114 L344 148 L334 174 L322 174 L314 156 L290 154 L268 166 L246 184 L228 194 L204 176 L176 164 L148 178 L128 158 L108 124 L84 82 Z';

  // Culture region polygons
  const regions = [
    // Pacific Northwest (coastal strip)
    { d: 'M78 46 L104 42 L114 94 L92 104 L76 74 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    // Great Basin (arid interior west)
    { d: 'M116 86 L160 82 L166 128 L124 130 Z', fill: CRT.muted, stroke: CRT.muted, op: 0.2 },
    // Southwest (irrigation, pueblos)
    { d: 'M126 132 L182 130 L190 166 L150 172 L126 156 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.25 },
    // Great Plains (central grasslands)
    { d: 'M164 56 L238 56 L244 148 L186 148 L166 126 Z', fill: CRT.red, stroke: CRT.red, op: 0.22 },
    // Mississippi River Valley / Cahokia
    { d: 'M242 84 L296 84 L300 152 L246 152 Z', fill: CRT.green, stroke: CRT.green, op: 0.24 },
    // Northeast / Iroquois Confederacy
    { d: 'M286 50 L368 54 L362 94 L296 92 Z', fill: CRT.cyan, stroke: CRT.cyan, op: 0.24 },
    // Atlantic Seaboard
    { d: 'M302 96 L358 96 L342 152 L302 152 Z', fill: CRT.amber, stroke: CRT.amber, op: 0.22 }
  ];

  // Mississippi River schematic line & Cahokia node
  const mississippi = `<path d="M266 64 Q274 96 268 122 Q262 142 268 164" fill="none" stroke="${CRT.cyan}" stroke-width="1.4" stroke-opacity="0.7" stroke-dasharray="3 2"/>`;

  const body = [
    label(14, 18, 'PRE-1491 INDIGENOUS NORTH AMERICA · CULTURE REGIONS', { fill: CRT.green, size: 8.6 }),
    label(446, 18, tierLabel, { fill: CRT.muted, size: 5.4, anchor: 'end', weight: 'normal' }),

    // Continent base + regions
    `<path d="${continent}" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
    ...regions.map((r) => `<path d="${r.d}" fill="${r.fill}" fill-opacity="${r.op}" stroke="${r.stroke}" stroke-width="1.1"/>`),
    mississippi,

    // Cahokia marker
    `<circle cx="268" cy="112" r="3" fill="${CRT.green}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(270, 108, 'CAHOKIA', { fill: CRT.green, size: 4.8 }),

    // Region callout labels inside/adjacent to regions
    label(52, 66, 'PACIFIC', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(52, 74, 'NORTHWEST', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(52, 82, 'SALMON & CEDAR', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    label(141, 104, 'GREAT', { fill: CRT.muted, size: 5, anchor: 'middle' }),
    label(141, 112, 'BASIN', { fill: CRT.muted, size: 5, anchor: 'middle' }),
    label(141, 120, 'MOBILE BANDS', { fill: CRT.muted, size: 4, anchor: 'middle', weight: 'normal' }),

    label(157, 146, 'SOUTHWEST', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(157, 155, 'IRRIGATION &', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(157, 162, 'PUEBLOS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    label(205, 86, 'GREAT PLAINS', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(205, 96, 'BISON &', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(205, 104, 'GRASSLANDS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    label(271, 126, 'MISSISSIPPI', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(271, 134, 'VALLEY', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(271, 143, 'MOUND CITIES', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    label(330, 68, 'NORTHEAST /', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    label(330, 76, 'HAUDENOSAUNEE', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(330, 85, 'THREE SISTERS', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),

    label(384, 120, 'ATLANTIC', { fill: CRT.amber, size: 5, anchor: 'start' }),
    label(384, 128, 'SEABOARD', { fill: CRT.amber, size: 5, anchor: 'start' }),
    label(384, 137, 'ALGONQUIAN', { fill: CRT.muted, size: 4.1, anchor: 'start', weight: 'normal' }),
    arrow(382, 124, 344, 124, CRT.amber, 1.4),

    // Legend / Synthesis bar
    `<rect x="12" y="206" width="436" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 219, 'ENVIRONMENT SHAPED DIVERSE SOCIETIES: MAIZE IRRIGATION (SW), URBAN MOUNDS (CAHOKIA),', { fill: CRT.green, size: 4.7 }),
    label(22, 231, 'IROQUOIS CONFEDERACY (NE), COASTAL FISHING (PNW/ATLANTIC) & MOBILE FORAGING (BASIN/PLAINS).', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Map of Pre-1491 Indigenous North America culture regions including Pacific Northwest, Great Basin, Southwest irrigation, Great Plains, Mississippi River Valley and Cahokia, Northeast Iroquois Confederacy, and Atlantic Seaboard', body, '0 0 460 250');
}

// ---------------------------------------------------------------------------
// 2. Unit 1 — British Colonial Regions & Triangular Trade / Middle Passage
// ---------------------------------------------------------------------------
function renderColoniesTriangleMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierTag = tier === 'advanced' ? 'MERCANTILISM & SLAVERY' : 'DUAL ATLANTIC SYSTEM';

  const body = [
    label(14, 18, 'BRITISH COLONIAL REGIONS & TRIANGULAR TRADE (c. 1650–1750)', { fill: CRT.green, size: 8.6 }),
    label(466, 18, tierTag, { fill: CRT.muted, size: 5.4, anchor: 'end', weight: 'normal' }),

    // LEFT PANEL: 3 British Colonial Regions
    `<rect x="12" y="28" width="194" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    label(109, 41, '3 BRITISH COLONIAL REGIONS', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),

    // Schematic Atlantic coastline + 3 stacked region boxes
    `<rect x="22" y="49" width="174" height="44" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(30, 61, 'NEW ENGLAND (MA, CT, RI, NH)', { fill: CRT.cyan, size: 5.1 }),
    label(30, 72, 'SHIPBUILDING · FISHING · TIMBER', { fill: CRT.green, size: 4.5, weight: 'normal' }),
    label(30, 82, 'PURITAN TOWNS · MIXED FAMILY FARMS', { fill: CRT.muted, size: 4.3, weight: 'normal' }),

    `<rect x="22" y="99" width="174" height="44" rx="3" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(30, 111, 'MIDDLE COLONIES (NY, PA, NJ, DE)', { fill: CRT.amber, size: 5.1 }),
    label(30, 122, '"BREADBASKET" GRAIN · PORT TRADE', { fill: CRT.green, size: 4.5, weight: 'normal' }),
    label(30, 132, 'DIVERSE RELIGIOUS & ETHNIC POP.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),

    `<rect x="22" y="149" width="174" height="44" rx="3" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(30, 161, 'SOUTHERN / CHESAPEAKE (VA, MD, NC, SC, GA)', { fill: CRT.red, size: 4.7 }),
    label(30, 172, 'TOBACCO · RICE · INDIGO EXPORTS', { fill: CRT.green, size: 4.5, weight: 'normal' }),
    label(30, 182, 'PLANTATION CHATTEL SLAVERY', { fill: CRT.muted, size: 4.3, weight: 'normal' }),

    // RIGHT PANEL: Triangular Trade & Middle Passage
    `<rect x="216" y="28" width="252" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    label(342, 41, 'TRIANGULAR TRADE & MIDDLE PASSAGE', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),

    // 4 Atlantic Nodes
    // British North America (top-left of right panel)
    `<rect x="226" y="54" width="84" height="32" rx="3" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(268, 68, 'BRITISH N.', { fill: CRT.cyan, size: 5, anchor: 'middle' }),
    label(268, 78, 'AMERICA', { fill: CRT.cyan, size: 5, anchor: 'middle' }),

    // Europe / Britain (top-right of right panel)
    `<rect x="374" y="54" width="84" height="32" rx="3" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(416, 68, 'BRITAIN /', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(416, 78, 'EUROPE', { fill: CRT.green, size: 5, anchor: 'middle' }),

    // Caribbean / West Indies (bottom-left of right panel)
    `<rect x="226" y="152" width="84" height="32" rx="3" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(268, 166, 'CARIBBEAN', { fill: CRT.amber, size: 5, anchor: 'middle' }),
    label(268, 176, 'SUGAR ISLANDS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    // West Africa (bottom-right of right panel)
    `<rect x="374" y="152" width="84" height="32" rx="3" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(416, 166, 'WEST AFRICA', { fill: CRT.red, size: 5, anchor: 'middle' }),
    label(416, 176, 'SLAVE PORTS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),

    // Flow Arrows
    // 1. Europe -> West Africa (Manufactured goods, guns)
    arrow(416, 86, 416, 150, CRT.green, 1.9),
    label(421, 114, 'GUNS,', { fill: CRT.green, size: 4.2 }),
    label(421, 122, 'CLOTH,', { fill: CRT.green, size: 4.2 }),
    label(421, 130, 'GOODS', { fill: CRT.green, size: 4.2 }),

    // 2. West Africa -> Caribbean / N. America (Middle Passage)
    arrow(374, 168, 312, 168, CRT.red, 2.3),
    label(343, 161, 'MIDDLE PASSAGE', { fill: CRT.red, size: 4.3, anchor: 'middle' }),
    label(343, 179, 'ENSLAVED AFRICANS', { fill: CRT.red, size: 4.1, anchor: 'middle', weight: 'normal' }),

    // Diagonal Middle Passage branch to British North America
    arrow(376, 154, 304, 88, CRT.red, 1.5, true),

    // 3. Caribbean -> British N. America (Sugar, molasses, enslaved people)
    arrow(268, 150, 268, 88, CRT.amber, 1.8),
    label(228, 116, 'SUGAR &', { fill: CRT.amber, size: 4.1 }),
    label(228, 124, 'MOLASSES', { fill: CRT.amber, size: 4.1 }),

    // 4. British N. America -> Europe (Tobacco, timber, rice, fish)
    arrow(312, 68, 372, 68, CRT.cyan, 1.9),
    label(342, 61, 'RAW MATERIALS', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    label(342, 79, 'TOBACCO · TIMBER', { fill: CRT.muted, size: 4, anchor: 'middle', weight: 'normal' }),

    // Footer bar
    `<rect x="12" y="208" width="456" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 221, 'NAVIGATION ACTS TIED REGIONAL COLONIAL ECONOMIES INTO AN ATLANTIC MERCANTILIST SYSTEM', { fill: CRT.green, size: 4.7 }),
    label(22, 232, 'DRIVEN BY PLANTATION CASH CROPS, MARITIME TRADE, AND THE FORCED LABOR OF THE MIDDLE PASSAGE.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Dual map of the 3 British Colonial Regions (New England, Middle, Southern) and the Triangular Trade and Middle Passage across Europe, West Africa, the Caribbean, and British North America', body, '0 0 480 250');
}

// ---------------------------------------------------------------------------
// 3. Unit 1 — "Join, or Die" (1754) CRT Political Cartoon Analysis
// ---------------------------------------------------------------------------
function renderJoinOrDieCartoon() {
  // 8 severed snake segments from left (tail: SC) to right (head: NE), matching Franklin's 1754 woodcut orientation
  const segments = [
    { code: 'SC', x: 34, y: 74, w: 30, h: 16, tail: true },
    { code: 'NC', x: 74, y: 66, w: 30, h: 17 },
    { code: 'VA', x: 114, y: 74, w: 32, h: 18 },
    { code: 'MD', x: 156, y: 64, w: 30, h: 18 },
    { code: 'PA', x: 196, y: 72, w: 32, h: 18 },
    { code: 'NJ', x: 238, y: 63, w: 30, h: 18 },
    { code: 'NY', x: 278, y: 72, w: 32, h: 18 },
    { code: 'NE', x: 322, y: 64, w: 46, h: 22, head: true }
  ];

  const snakeSvg = segments.map((s) => {
    const cx = s.x + s.w / 2;
    const cy = s.y + s.h / 2;
    if (s.head) {
      return [
        // Snake head facing right with forked tongue
        `<path d="M${s.x} ${s.y + 4} Q${s.x + 26} ${s.y - 4} ${s.x + s.w} ${s.y + 9} Q${s.x + 26} ${s.y + s.h + 2} ${s.x} ${s.y + s.h - 3} Z" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.5"/>`,
        `<circle cx="${s.x + 32}" cy="${s.y + 7}" r="1.8" fill="${CRT.red}"/>`,
        // Forked tongue
        `<path d="M${s.x + s.w} ${s.y + 9} L${s.x + s.w + 11} ${s.y + 9} L${s.x + s.w + 16} ${s.y + 5} M${s.x + s.w + 11} ${s.y + 9} L${s.x + s.w + 16} ${s.y + 13}" fill="none" stroke="${CRT.red}" stroke-width="1.3"/>`,
        label(s.x + 15, cy + 3, s.code, { fill: CRT.amber, size: 6.2, anchor: 'middle' })
      ].join('');
    }
    if (s.tail) {
      return [
        `<path d="M${s.x} ${s.y + 8} Q${s.x + 12} ${s.y} ${s.x + s.w} ${s.y + 2} L${s.x + s.w} ${s.y + s.h - 2} Q${s.x + 12} ${s.y + s.h} ${s.x} ${s.y + 8} Z" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
        label(cx + 3, cy + 3, s.code, { fill: CRT.green, size: 5.8, anchor: 'middle' })
      ].join('');
    }
    return [
      `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="5" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1.4"/>`,
      label(cx, cy + 3, s.code, { fill: CRT.green, size: 5.8, anchor: 'middle' })
    ].join('');
  }).join('');

  // Cut/separation lines between segments
  const cuts = [69, 109, 151, 191, 233, 273, 316].map((x) =>
    `<line x1="${x}" y1="58" x2="${x}" y2="96" stroke="${CRT.red}" stroke-width="1" stroke-dasharray="2 2" stroke-opacity="0.65"/>`
  ).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · "JOIN, OR DIE" (BENJAMIN FRANKLIN, 1754)', { fill: CRT.green, size: 8.2 }),
    label(446, 18, 'PRIMARY SOURCE', { fill: CRT.muted, size: 5.4, anchor: 'end', weight: 'normal' }),

    // Woodcut CRT Frame
    `<rect x="14" y="28" width="432" height="94" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(24, 41, 'PENNSYLVANIA GAZETTE · MAY 9, 1754 (8 SEVERED COLONIAL SEGMENTS)', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    cuts,
    snakeSvg,
    label(230, 113, 'JOIN, or DIE.', { fill: CRT.amber, size: 10.5, anchor: 'middle' }),

    // Two Context Callout Boxes (1754 Original vs. Revolutionary Reuse)
    // Left Box: 1754 Original Context
    `<rect x="14" y="130" width="211" height="72" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(24, 144, '1. ORIGINAL 1754 CONTEXT', { fill: CRT.cyan, size: 5.8 }),
    label(24, 156, 'EVENT: FRENCH & INDIAN WAR /', { fill: CRT.green, size: 4.7 }),
    label(24, 165, 'ALBANY PLAN OF UNION (1754)', { fill: CRT.green, size: 4.7 }),
    label(24, 177, 'MEANING: URGED COLONIAL UNITY FOR', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 186, 'COMMON DEFENSE UNDER THE CROWN.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 195, 'OUTCOME: REJECTED BY COLONIES & KING.', { fill: CRT.amber, size: 4.4 }),

    // Right Box: Revolutionary Reuse
    `<rect x="235" y="130" width="211" height="72" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(245, 144, '2. REVOLUTIONARY REUSE (1765–76)', { fill: CRT.red, size: 5.8 }),
    label(245, 156, 'EVENT: STAMP ACT & AMERICAN', { fill: CRT.green, size: 4.7 }),
    label(245, 165, 'REVOLUTIONARY MOBILIZATION', { fill: CRT.green, size: 4.7 }),
    label(245, 177, 'MEANING: REPURPOSED AS A PATRIOT', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(245, 186, 'EMBLEM OF UNITY AGAINST BRITAIN.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(245, 195, 'NOTE: OMITS GA, DE & NOVA SCOTIA.', { fill: CRT.amber, size: 4.4 }),

    // Footer
    `<rect x="14" y="209" width="432" height="25" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 224, 'HISTORICAL SKILL: DISTINGUISH 1754 IMPERIAL DEFENSE CONTEXT FROM 1770s ANTI-BRITISH REINTERPRETATION.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT political cartoon analysis of Benjamin Franklin Join or Die 1754 severed snake woodcut (NE, NY, NJ, PA, MD, VA, NC, SC) with callouts for both its 1754 Albany Plan context and its later Revolutionary reuse', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 4. Unit 1 — Colonial Empires & Regions Comparison Matrix
// ---------------------------------------------------------------------------
function renderColonialComparisonMatrix() {
  const cols = [
    { name: 'SPANISH', color: CRT.amber },
    { name: 'FRENCH', color: CRT.cyan },
    { name: 'NEW ENGLAND', color: CRT.green },
    { name: 'CHESAPEAKE / SOUTH', color: CRT.red }
  ];
  const rows = [
    [
      'ECONOMY',
      ['Silver, sugar,', 'ranching'],
      ['Fur trade', '(beaver pelts)'],
      ['Mixed farming,', 'timber & ships'],
      ['Tobacco, rice,', 'indigo exports']
    ],
    [
      'LABOR',
      ['Encomienda &', 'repartimiento'],
      ['Coureurs de bois,', 'few settlers'],
      ['Family labor,', 'few enslaved'],
      ['Indentured →', 'chattel slavery']
    ],
    [
      'INDIGENOUS',
      ['Missions, casta,', 'Pueblo Revolt'],
      ['Trade alliances,', 'intermarriage'],
      ['Pequot & King', "Philip's Wars"],
      ['Powhatan wars,', "Bacon's 1676"]
    ],
    [
      'SOCIETY',
      ['Catholic rule,', 'racial hierarchy'],
      ['Jesuit missions,', 'sparse posts'],
      ['Puritan towns,', 'town meetings'],
      ['Planter elite,', 'Stono 1739']
    ]
  ];

  const colHead = cols.map((c, i) => {
    const x = 82 + i * 98;
    return [
      `<rect x="${x}" y="30" width="94" height="20" rx="3" fill="${c.color}" fill-opacity="0.14" stroke="${c.color}" stroke-width="1.1"/>`,
      label(x + 47, 43, c.name, { fill: c.color, size: 5.5, anchor: 'middle' })
    ].join('');
  }).join('');

  const bodyRows = rows.map((row, r) => {
    const y = 56 + r * 36;
    const cells = row.slice(1).map((lines, i) => {
      const x = 82 + i * 98;
      const color = cols[i].color;
      return [
        `<rect x="${x}" y="${y}" width="94" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
        label(x + 6, y + 12, lines[0], { fill: color, size: 5 }),
        label(x + 6, y + 23, lines[1], { fill: CRT.muted, size: 4.8, weight: 'normal' })
      ].join('');
    }).join('');
    return [
      `<rect x="12" y="${y}" width="66" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(45, y + 18, row[0], { fill: CRT.green, size: 5, anchor: 'middle' }),
      cells
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'COLONIAL COMPARISON · SPANISH vs. FRENCH vs. NEW ENGLAND vs. CHESAPEAKE', { fill: CRT.green, size: 8.6 }),
    colHead,
    bodyRows,
    `<rect x="12" y="204" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 217, 'LABOR NEEDS, DEMOGRAPHICS & IMPERIAL GOALS SHAPED DISTINCT COLONIAL SOCIETIES & INDIGENOUS RELATIONS.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Spanish, French, New England, and Chesapeake/Southern colonies across economy, labor, Indigenous relations, and society', body, '0 0 484 234');
}

// ---------------------------------------------------------------------------
// 5. Unit 1 — Horizontal Timeline (1492 → 1754)
// ---------------------------------------------------------------------------
function renderUnit1Timeline() {
  const events = [
    { x: 36, date: '1492', title: 'CONTACT', sub: 'COLUMBIAN EXCH.', color: CRT.amber, up: true },
    { x: 100, date: '1607', title: 'JAMESTOWN', sub: '1ST ENG. COLONY', color: CRT.cyan, up: false },
    { x: 164, date: '1620', title: 'PLYMOUTH', sub: 'MAYFLOWER COMP.', color: CRT.green, up: true },
    { x: 228, date: '1676', title: "BACON'S", sub: 'REBELLION (VA)', color: CRT.red, up: false },
    { x: 292, date: '1680', title: 'PUEBLO', sub: 'REVOLT (NM)', color: CRT.amber, up: true },
    { x: 356, date: '1739', title: 'STONO', sub: 'REBELLION (SC)', color: CRT.red, up: false },
    { x: 420, date: '1754', title: 'ALBANY', sub: 'PLAN OF UNION', color: CRT.cyan, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.7, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 1 TIMELINE · CONTACT, COLONIZATION & RESISTANCE (1492 → 1754)', { fill: CRT.green, size: 8.4 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1676 & 1739 REBELLIONS ACCELERATED RACIALIZED CHATTEL SLAVERY; 1680 CHECKED SPANISH RULE IN NEW MEXICO.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 204, 'BY 1754, IMPERIAL RIVALRY WITH FRANCE PROMPTED THE FIRST FORMAL PROPOSAL FOR INTERCOLONIAL UNION.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 1 from 1492 Contact through 1607 Jamestown, 1620 Plymouth, 1676 Bacons Rebellion, 1680 Pueblo Revolt, and 1739 Stono Rebellion to the 1754 Albany Plan', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 6. Unit 2 — North America 1754 vs. 1763 (Before & After Map)
// ---------------------------------------------------------------------------
function render1763BorderMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · IMPERIAL REALIGNMENT' : tier === 'standard' ? 'STANDARD · 1754 vs. 1763' : 'HONORS · SEVEN YEARS’ WAR';

  // Left panel: 1754 (x: 12..234), Right panel: 1763 (x: 248..470)
  const body = [
    label(14, 18, 'NORTH AMERICA · 1754 vs. 1763 TREATY OF PARIS & PROCLAMATION LINE', { fill: CRT.green, size: 8.2 }),
    label(470, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Left panel frame (1754)
    `<rect x="12" y="26" width="222" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, '1754 · BEFORE SEVEN YEARS’ WAR', { fill: CRT.cyan, size: 6 }),

    // 1754 schematic regions
    // New France (Canada + Great Lakes + Mississippi/Louisiana)
    `<path d="M24 52 L160 48 L190 66 L154 88 L120 112 L106 168 L54 168 L36 120 Z" fill="${CRT.cyan}" fill-opacity="0.20" stroke="${CRT.cyan}" stroke-width="1"/>`,
    // Disputed Ohio River Valley
    `<path d="M126 88 L162 84 L164 114 L132 118 Z" fill="${CRT.amber}" fill-opacity="0.28" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
    // British 13 Colonies
    `<path d="M164 78 L214 66 L202 104 L182 148 L156 154 L164 114 Z" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1.1"/>`,
    // Spanish Florida & New Spain
    `<path d="M156 156 L180 152 L176 178 L162 178 Z" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M24 140 L56 144 L58 182 L24 182 Z" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="0.9"/>`,
    // Mississippi River line
    `<path d="M112 66 Q118 106 108 168" fill="none" stroke="${CRT.cyan}" stroke-width="1.1" stroke-dasharray="2 2"/>`,

    label(74, 72, 'NEW FRANCE', { fill: CRT.cyan, size: 5.5, anchor: 'middle' }),
    label(74, 81, '(CANADA & LA)', { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(144, 102, 'OHIO', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(144, 110, 'DISPUTED', { fill: CRT.amber, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(188, 110, '13', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    label(188, 119, 'COLONIES', { fill: CRT.red, size: 4.5, anchor: 'middle' }),
    label(194, 168, 'SP. FL', { fill: CRT.amber, size: 4.4 }),
    label(40, 174, 'NEW SPAIN', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),

    // Transition arrow between panels
    arrow(235, 112, 247, 112, CRT.green, 2),

    // Right panel frame (1763)
    `<rect x="248" y="26" width="222" height="172" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(258, 39, '1763 · PARIS TREATY & PROCLAMATION', { fill: CRT.green, size: 6 }),

    // 1763 schematic regions
    // Spanish Louisiana (west of Mississippi)
    `<path d="M260 56 L346 66 L342 168 L260 168 Z" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1"/>`,
    // British Canada + Ohio/Trans-Appalachian Reserve
    `<path d="M260 52 L426 48 L414 82 L386 92 L364 152 L344 166 L348 66 Z" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1"/>`,
    // British 13 Colonies + Florida (east of Proclamation Line)
    `<path d="M398 78 L450 66 L438 104 L418 148 L412 178 L398 178 L390 154 L394 114 Z" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1.1"/>`,
    // Mississippi River border
    `<path d="M348 66 Q354 106 344 168" fill="none" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    // Proclamation Line of 1763 (Appalachian crest)
    `<path d="M402 74 Q394 108 386 148" fill="none" stroke="${CRT.amber}" stroke-width="2.1" stroke-dasharray="4 2.5"/>`,

    label(300, 108, 'SPANISH', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(300, 117, 'LOUISIANA', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(300, 126, '(CEDED 1762)', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(372, 66, 'BRITISH CANADA', { fill: CRT.green, size: 4.9, anchor: 'middle' }),
    label(372, 106, 'INDIGENOUS', { fill: CRT.green, size: 4.7, anchor: 'middle' }),
    label(372, 115, 'RESERVE', { fill: CRT.green, size: 4.7, anchor: 'middle' }),
    label(426, 108, '13 COL.', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(424, 168, 'BR. FL', { fill: CRT.red, size: 4.4 }),
    label(392, 188, 'PROCLAMATION LINE (1763)', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(320, 188, 'FRANCE: 0 MAINLAND', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),

    // Footer
    `<rect x="12" y="204" width="458" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 218, 'BRITAIN GAINED CANADA & OHIO VALLEY BUT BANNED WESTWARD SETTLEMENT (1763) & TAXED COLONIES FOR WAR DEBT.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Before and after map of North America in 1754 versus 1763 showing French loss of Canada and the Ohio River Valley, Spanish Louisiana, and the Proclamation Line of 1763', body, '0 0 484 234');
}

// ---------------------------------------------------------------------------
// 7. Unit 2 — War Map 1: Northern & Mid-Atlantic Theaters (1775–1778)
// ---------------------------------------------------------------------------
function renderRevNorthMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · STRATEGY & DIPLOMACY' : tier === 'standard' ? 'STANDARD · NORTHERN THEATER' : 'HONORS · 1775–1778 CAMPAIGNS';

  // Re-anchor map nodes cleanly inside x: 16..328
  const mapNodes = [
    { x: 294, y: 74, name: 'LEXINGTON & CONCORD', date: 'APR 1775', color: CRT.green, lx: 286, ly: 66, anchor: 'end' },
    { x: 306, y: 86, name: 'BUNKER HILL', date: 'JUN 1775', color: CRT.red, lx: 296, ly: 94, anchor: 'end' },
    { x: 220, y: 48, name: 'SARATOGA', date: 'OCT 1777 · TURNING PT', color: CRT.cyan, lx: 210, ly: 44, anchor: 'end' },
    { x: 232, y: 122, name: 'LONG ISLAND (NY)', date: 'AUG 1776', color: CRT.red, lx: 240, ly: 122, anchor: 'start' },
    { x: 174, y: 142, name: 'TRENTON & PRINCETON', date: 'DEC 1776–JAN 1777', color: CRT.green, lx: 164, ly: 138, anchor: 'end' },
    { x: 152, y: 172, name: 'BRANDYWINE', date: 'SEP 1777', color: CRT.red, lx: 160, ly: 180, anchor: 'start' },
    { x: 138, y: 154, name: 'VALLEY FORGE', date: 'WINTER 1777–78', color: CRT.amber, lx: 128, ly: 154, anchor: 'end' }
  ];

  const cleanBody = [
    label(14, 18, 'REVOLUTIONARY WAR MAP 1 · NORTHERN & MID-ATLANTIC (1775–1778)', { fill: CRT.green, size: 8.2 }),
    label(470, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Map panel
    `<rect x="12" y="26" width="318" height="184" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'NORTHEAST & MID-ATLANTIC THEATER', { fill: CRT.muted, size: 5.1, weight: 'normal' }),

    // Coastline & rivers inside 12..330
    `<path d="M118 198 L146 184 L166 168 L184 148 L212 132 L236 122 L266 106 L292 92 L310 76 L320 56" fill="none" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
    // Hudson River
    `<path d="M232 122 Q226 86 220 48" fill="none" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    // Delaware River
    `<path d="M162 172 Q168 156 174 136" fill="none" stroke="${CRT.cyan}" stroke-width="1.1" stroke-dasharray="2 2"/>`,

    // Burgoyne advance arrow -> Saratoga
    arrow(220, 32, 220, 44, CRT.red, 1.5, true),

    // Plot nodes
    ...mapNodes.map((b) => [
      `<circle cx="${b.x}" cy="${b.y}" r="3.8" fill="${b.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
      label(b.lx, b.ly, b.name, { fill: b.color, size: 4.8, anchor: b.anchor }),
      label(b.lx, b.ly + 8, b.date, { fill: CRT.muted, size: 4.0, anchor: b.anchor, weight: 'normal' })
    ].join('')),

    // Right legend & strategic summary
    `<rect x="338" y="26" width="132" height="184" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(348, 41, 'THEATER KEY', { fill: CRT.green, size: 6 }),
    `<circle cx="352" cy="56" r="3.2" fill="${CRT.green}"/>`,
    label(360, 59, 'PATRIOT VICTORY', { fill: CRT.green, size: 4.8 }),
    `<circle cx="352" cy="70" r="3.2" fill="${CRT.red}"/>`,
    label(360, 73, 'BRITISH VICTORY', { fill: CRT.red, size: 4.8 }),
    `<circle cx="352" cy="84" r="3.2" fill="${CRT.cyan}"/>`,
    label(360, 87, 'TURNING POINT', { fill: CRT.cyan, size: 4.8 }),
    `<circle cx="352" cy="98" r="3.2" fill="${CRT.amber}"/>`,
    label(360, 101, 'WINTER CAMP', { fill: CRT.amber, size: 4.8 }),

    `<line x1="346" y1="112" x2="462" y2="112" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(348, 125, 'STRATEGIC ARC:', { fill: CRT.cyan, size: 5 }),
    label(348, 137, '• 1776: NY LOST; TRENTON', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(354, 146, 'SAVED ARMY MORALE.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(348, 159, '• 1777: SARATOGA WON', { fill: CRT.cyan, size: 4.3, weight: 'normal' }),
    label(354, 168, 'FRENCH ALLIANCE (1778).', { fill: CRT.cyan, size: 4.3, weight: 'normal' }),
    label(348, 181, '• 1777–78: VALLEY FORGE', { fill: CRT.amber, size: 4.3, weight: 'normal' }),
    label(354, 190, 'FORGED DISCIPLINED FORCE.', { fill: CRT.amber, size: 4.3, weight: 'normal' }),

    // Footer
    `<rect x="12" y="216" width="458" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 229, 'BRITAIN HELD PORTS (NY, PHILA.) BUT FAILED TO DESTROY WASHINGTON’S ARMY OR SPLIT NEW ENGLAND AT SARATOGA.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Revolutionary War Map 1 of the Northern and Mid-Atlantic theaters (1775 to 1778) showing Lexington and Concord, Bunker Hill, Long Island, Trenton and Princeton, Saratoga, Brandywine, and Valley Forge', cleanBody, '0 0 484 244');
}

// ---------------------------------------------------------------------------
// 8. Unit 2 — War Map 2: Southern, Western & Naval Theaters (1778–1781)
// ---------------------------------------------------------------------------
function renderRevSouthWestMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · GLOBAL & FRONTIER WAR' : tier === 'standard' ? 'STANDARD · SOUTH & WEST' : 'HONORS · 1778–1781 CAMPAIGNS';

  const nodes = [
    { x: 294, y: 74, name: 'YORKTOWN', date: 'OCT 1781 · SURRENDER', color: CRT.green, lx: 286, ly: 66, anchor: 'end' },
    { x: 312, y: 84, name: 'BATTLE OF THE CAPES', date: 'SEP 1781 · FR. FLEET', color: CRT.cyan, lx: 318, ly: 78, anchor: 'start' },
    { x: 254, y: 108, name: 'GUILFORD C.H.', date: 'MAR 1781', color: CRT.amber, lx: 246, ly: 102, anchor: 'end' },
    { x: 222, y: 120, name: 'KINGS MTN.', date: 'OCT 1780', color: CRT.green, lx: 214, ly: 114, anchor: 'end' },
    { x: 210, y: 134, name: 'COWPENS', date: 'JAN 1781', color: CRT.green, lx: 200, ly: 134, anchor: 'end' },
    { x: 236, y: 144, name: 'CAMDEN', date: 'AUG 1780', color: CRT.red, lx: 244, ly: 144, anchor: 'start' },
    { x: 246, y: 168, name: 'CHARLESTON', date: 'MAY 1780', color: CRT.red, lx: 254, ly: 170, anchor: 'start' },
    { x: 104, y: 76, name: 'G.R. CLARK', date: '1778–79 WEST', color: CRT.cyan, lx: 96, ly: 68, anchor: 'end' },
    { x: 118, y: 184, name: 'MOBILE & PENSACOLA', date: '1780–81 · SPAIN', color: CRT.amber, lx: 126, ly: 186, anchor: 'start' }
  ];

  const body = [
    label(14, 18, 'REVOLUTIONARY WAR MAP 2 · SOUTHERN, WESTERN & NAVAL (1778–1781)', { fill: CRT.green, size: 8.2 }),
    label(470, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Map canvas
    `<rect x="12" y="26" width="328" height="184" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'WESTERN FRONTIER, GULF COAST, SOUTH & CHESAPEAKE', { fill: CRT.muted, size: 4.9, weight: 'normal' }),

    // Schematic Southeast + Gulf Coastline + Chesapeake
    `<path d="M56 188 L118 184 L166 190 L206 198 L224 184 L248 168 L272 144 L298 116 L306 86 L294 70 L306 54" fill="none" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
    // Mississippi / Ohio River schematic for Clark
    `<path d="M62 54 Q66 116 56 186" fill="none" stroke="${CRT.cyan}" stroke-width="1.1" stroke-dasharray="2 2"/>`,
    `<path d="M64 88 Q106 82 152 68" fill="none" stroke="${CRT.cyan}" stroke-width="1.1" stroke-dasharray="2 2"/>`,

    // Strategic arrows: Clark in West, Cornwallis north to Yorktown, French fleet at Capes
    arrow(68, 92, 100, 78, CRT.cyan, 1.6, true),
    arrow(254, 108, 290, 78, CRT.red, 1.5, true),
    arrow(334, 96, 316, 86, CRT.cyan, 1.8, false),

    // Plot nodes
    ...nodes.map((n) => [
      `<circle cx="${n.x}" cy="${n.y}" r="3.6" fill="${n.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
      label(n.lx, n.ly, n.name, { fill: n.color, size: 4.6, anchor: n.anchor }),
      label(n.lx, n.ly + 7.5, n.date, { fill: CRT.muted, size: 3.8, anchor: n.anchor, weight: 'normal' })
    ].join('')),

    // Right summary box
    `<rect x="348" y="26" width="122" height="184" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(358, 41, 'GLOBAL & SOUTHERN', { fill: CRT.green, size: 5.6 }),
    label(358, 56, '• WEST (1778–79):', { fill: CRT.cyan, size: 4.7 }),
    label(362, 66, 'CLARK SECURED OHIO', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(362, 75, 'VALLEY FORTS.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),

    label(358, 90, '• GULF (1780–81):', { fill: CRT.amber, size: 4.7 }),
    label(362, 100, 'SPAIN (GALVEZ) TOOK', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(362, 109, 'MOBILE & PENSACOLA.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),

    label(358, 124, '• SOUTH (1780–81):', { fill: CRT.red, size: 4.7 }),
    label(362, 134, 'GUERRILLA & REGULAR', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(362, 143, 'WARS BLED BRITAIN.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),

    label(358, 158, '• CHESAPEAKE (1781):', { fill: CRT.green, size: 4.7 }),
    label(362, 168, 'FRENCH FLEET SEALED', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(362, 177, 'BAY; CORNWALLIS', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(362, 186, 'SURRENDERED OCT 19.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),

    // Footer
    `<rect x="12" y="216" width="458" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 229, 'VICTORY REQUIRED JOINT US–FRENCH LAND/NAVAL COORDINATION AT YORKTOWN PLUS SPANISH & FRONTIER PRESSURE.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Revolutionary War Map 2 of the Southern, Western, and naval theaters (1778 to 1781) showing Charleston, Camden, Kings Mountain, Cowpens, Guilford Courthouse, Yorktown, Battle of the Capes, George Rogers Clark in the West, and Spanish Mobile and Pensacola', body, '0 0 484 244');
}

// ---------------------------------------------------------------------------
// 9. Unit 2 — Articles of Confederation vs. U.S. Constitution Matrix
// ---------------------------------------------------------------------------
function renderConstCompromiseMatrix() {
  const rows = [
    ['TAXATION', 'No power to tax; relied on voluntary state requisitions', 'Congress can levy taxes, tariffs & borrow credit'],
    ['EXECUTIVE', 'No separate president or national enforcement arm', 'Single President (4-yr term, veto, commander-in-chief)'],
    ['COURTS', 'No national judiciary to settle interstate disputes', 'Supreme Court + federal courts created by Congress'],
    ['AMENDMENTS', 'Required unanimous 13/13 state approval (nearly impossible)', '2/3 Congress + 3/4 states (flexible yet durable)']
  ];

  const rowBlocks = rows.map((r, i) => {
    const y = 54 + i * 28;
    return [
      `<rect x="12" y="${y}" width="84" height="24" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
      label(54, y + 15, r[0], { fill: CRT.green, size: 5.1, anchor: 'middle' }),
      `<rect x="100" y="${y}" width="182" height="24" rx="2.5" fill="${CRT.panel}" stroke="${CRT.red}" stroke-opacity="0.45" stroke-width="0.9"/>`,
      label(107, y + 15, r[1], { fill: CRT.muted, size: 4.6, weight: 'normal' }),
      `<rect x="286" y="${y}" width="184" height="24" rx="2.5" fill="${CRT.panel}" stroke="${CRT.green}" stroke-opacity="0.45" stroke-width="0.9"/>`,
      label(293, y + 15, r[2], { fill: CRT.cyan, size: 4.6, weight: 'normal' })
    ].join('');
  }).join('');

  const compromises = [
    { x: 12, title: 'GREAT COMPROMISE', line1: 'Bicameral Congress:', line2: 'House (pop.) + Senate (2/state)', color: CRT.cyan },
    { x: 166, title: 'THREE-FIFTHS (3/5)', line1: 'Enslaved people counted as', line2: '3/5 for House seats & direct tax', color: CRT.amber },
    { x: 320, title: 'FUGITIVE SLAVE CLAUSE', line1: 'Required return of escaped', line2: 'enslaved people across state lines', color: CRT.red }
  ];

  const compCards = compromises.map((c) => [
    `<rect x="${c.x}" y="176" width="150" height="44" rx="3" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 8, 190, c.title, { fill: c.color, size: 5.2 }),
    label(c.x + 8, 202, c.line1, { fill: CRT.muted, size: 4.5, weight: 'normal' }),
    label(c.x + 8, 212, c.line2, { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'ARTICLES OF CONFEDERATION vs. U.S. CONSTITUTION & KEY COMPROMISES', { fill: CRT.green, size: 8.2 }),

    // Column headers
    `<rect x="12" y="28" width="84" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(54, 41, 'FEATURE', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    `<rect x="100" y="28" width="182" height="20" rx="3" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(191, 41, 'ARTICLES OF CONFEDERATION (1781)', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    `<rect x="286" y="28" width="184" height="20" rx="3" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(378, 41, 'U.S. CONSTITUTION (1787)', { fill: CRT.green, size: 5.4, anchor: 'middle' }),

    rowBlocks,

    label(14, 171, '1787 CONSTITUTIONAL CONVENTION COMPROMISES (REPRESENTATION & SLAVERY)', { fill: CRT.amber, size: 5.1 }),
    compCards,

    `<rect x="12" y="226" width="458" height="18" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 238, 'FEDERALISM BALANCED STRONGER NATIONAL AUTHORITY WITH STATE POWER & EMBEDDED SLAVERY PROTECTIONS.', { fill: CRT.muted, size: 4.7, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of the Articles of Confederation versus the U.S. Constitution across taxation, executive, courts, and amendments, plus the Great Compromise, Three-Fifths Compromise, and Fugitive Slave Clause', body, '0 0 484 252');
}

// ---------------------------------------------------------------------------
// 10. Unit 2 — First Party System Comparison Matrix (1790s)
// ---------------------------------------------------------------------------
function renderPartyMatrix() {
  const rows = [
    [
      'NATIONAL BANK',
      ['SUPPORTED BUS (1791)', 'Stabilize credit & fund debt'],
      ['OPPOSED BUS', 'Unconstitutional; favors elites']
    ],
    [
      'TARIFFS / ECON.',
      ['MANUFACTURING & TRADE', 'Protective tariffs + excise tax'],
      ['AGRARIAN REPUBLIC', 'Low tariffs; yeomen farmers']
    ],
    [
      'CONSTITUTION',
      ['LOOSE INTERPRETATION', 'Elastic / Necessary & Proper'],
      ['STRICT INTERPRETATION', '10th Amendment states’ rights']
    ],
    [
      'FOREIGN POLICY',
      ['PRO-BRITISH / STABILITY', 'Jay’s Treaty (1794); commerce'],
      ['PRO-FRENCH / REPUBLICAN', 'Opposed Britain; 1793 tension']
    ]
  ];

  const rowBlocks = rows.map((r, i) => {
    const y = 56 + i * 36;
    return [
      `<rect x="12" y="${y}" width="92" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
      label(58, y + 18, r[0], { fill: CRT.green, size: 5.1, anchor: 'middle' }),

      `<rect x="108" y="${y}" width="178" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-opacity="0.45" stroke-width="0.9"/>`,
      label(116, y + 12, r[1][0], { fill: CRT.cyan, size: 5.1 }),
      label(116, y + 23, r[1][1], { fill: CRT.muted, size: 4.7, weight: 'normal' }),

      `<rect x="290" y="${y}" width="180" height="31" rx="2.5" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-opacity="0.45" stroke-width="0.9"/>`,
      label(298, y + 12, r[2][0], { fill: CRT.amber, size: 5.1 }),
      label(298, y + 23, r[2][1], { fill: CRT.muted, size: 4.7, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'FIRST PARTY SYSTEM · FEDERALISTS (HAMILTON) vs. DEMOCRATIC-REPUBLICANS (JEFFERSON)', { fill: CRT.green, size: 7.9 }),

    `<rect x="12" y="28" width="92" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(58, 42, 'ISSUE', { fill: CRT.green, size: 5.5, anchor: 'middle' }),

    `<rect x="108" y="28" width="178" height="22" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(197, 42, 'FEDERALISTS (HAMILTON)', { fill: CRT.cyan, size: 5.5, anchor: 'middle' }),

    `<rect x="290" y="28" width="180" height="22" rx="3" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(380, 42, 'DEMOCRATIC-REPUBLICANS (JEFFERSON)', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),

    rowBlocks,

    `<rect x="12" y="204" width="458" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 218, 'CLASHES OVER DEBT, BANKING, ALIEN & SEDITION ACTS (1798) CULMINATED IN THE 1800 PEACEFUL TRANSFER OF POWER.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Federalists led by Alexander Hamilton versus Democratic-Republicans led by Thomas Jefferson across the National Bank, tariffs and economy, loose versus strict constitutional interpretation, and foreign policy', body, '0 0 484 236');
}

// ---------------------------------------------------------------------------
// 11. Unit 2 — Horizontal Timeline (1754 → 1800)
// ---------------------------------------------------------------------------
function renderUnit2Timeline() {
  const events = [
    { x: 36, date: '1754', title: 'ALBANY', sub: 'PLAN OF UNION', color: CRT.cyan, up: true },
    { x: 100, date: '1763', title: 'PROCLAMATION', sub: '& PARIS TREATY', color: CRT.amber, up: false },
    { x: 164, date: '1776', title: 'DECLARATION', sub: 'INDEPENDENCE', color: CRT.green, up: true },
    { x: 228, date: '1777', title: 'SARATOGA', sub: 'FRENCH ALLIANCE', color: CRT.cyan, up: false },
    { x: 292, date: '1781', title: 'YORKTOWN', sub: '& ARTICLES', color: CRT.green, up: true },
    { x: 356, date: '1787', title: 'CONSTITUTION', sub: 'PHILA. CONV.', color: CRT.amber, up: false },
    { x: 420, date: '1800', title: 'ELECTION', sub: '1ST TRANSFER', color: CRT.red, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.7, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 2 TIMELINE · IMPERIAL CRISIS, REVOLUTION & CONSTITUTION (1754 → 1800)', { fill: CRT.green, size: 8.2 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1754–1776 SHIFTED COLONIAL RESISTANCE FROM IMPERIAL REFORM TO NATURAL-RIGHTS INDEPENDENCE.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 204, '1781–1800 FORGED FEDERALISM, COMPROMISE & THE FIRST PEACEFUL PARTISAN TRANSFER OF EXECUTIVE POWER.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 2 from 1754 Albany Plan through 1763 Proclamation, 1776 Declaration, 1777 Saratoga, 1781 Yorktown, and 1787 Constitution to the 1800 Election', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 12. Unit 3 — Territorial Expansion & Compromise Map (1803–1823)
// ---------------------------------------------------------------------------
function renderExpansion1803To1823Map(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · EMPIRE & SECTIONALISM' : tier === 'standard' ? 'STANDARD · EXPANSION 1803–1823' : 'HONORS · EXPANSION & 1820 COMP.';

  const body = [
    label(14, 18, 'U.S. EXPANSION & SECTIONAL COMPROMISE (1803–1823)', { fill: CRT.green, size: 8.2 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Main map canvas
    `<rect x="12" y="26" width="328" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'TERRITORIAL ACQUISITIONS, EXPLORATION & THE 36°30′ LINE', { fill: CRT.muted, size: 4.8, weight: 'normal' }),

    // Oregon Country (1818 US-UK Joint Occupation, north of 42°N)
    `<path d="M26 50 L102 50 L102 96 L26 96 Z" fill="${CRT.cyan}" fill-opacity="0.10" stroke="${CRT.cyan}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(64, 62, 'OREGON COUNTRY', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(64, 70, '(US–UK JOINT 1818)', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),

    // Spanish / Mexican Southwest (south of Adams-Onis 1819 line)
    `<path d="M26 96 L102 96 L124 128 L152 138 L164 178 L52 182 L26 146 Z" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(84, 150, 'NEW SPAIN / MEXICO', { fill: CRT.muted, size: 4.6, anchor: 'middle' }),
    label(84, 159, '(INDEP. 1821)', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    // Louisiana Purchase (1803)
    `<path d="M102 50 L198 54 L202 174 L164 178 L152 138 L124 128 L102 96 Z" fill="${CRT.green}" fill-opacity="0.20" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(148, 86, 'LOUISIANA', { fill: CRT.green, size: 5.3, anchor: 'middle' }),
    label(148, 95, 'PURCHASE (1803)', { fill: CRT.green, size: 4.9, anchor: 'middle' }),
    label(148, 104, '$15M · DOUBLED U.S.', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    // Northern Free States & Old Northwest (east of Mississippi, north of Ohio/Mason-Dixon)
    `<path d="M198 54 L302 56 L306 94 L282 114 L200 118 Z" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(250, 82, 'FREE STATES', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(250, 91, '& TERRITORIES', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    // Maine (Admitted Free, 1820)
    `<path d="M304 44 L328 42 L326 68 L304 68 Z" fill="${CRT.cyan}" fill-opacity="0.34" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(316, 55, 'ME', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),
    label(316, 63, 'FREE', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),

    // Southern Slave States (east of Mississippi, south of Ohio/Mason-Dixon)
    `<path d="M200 118 L282 114 L292 146 L276 168 L202 174 Z" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(246, 145, 'SLAVE STATES', { fill: CRT.red, size: 4.8, anchor: 'middle' }),

    // Missouri (Admitted Slave, 1821 — north of 36°30′ exception)
    `<rect x="176" y="106" width="26" height="22" rx="2" fill="${CRT.red}" fill-opacity="0.36" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(189, 116, 'MO', { fill: CRT.red, size: 5.0, anchor: 'middle' }),
    label(189, 124, 'SLAVE', { fill: CRT.red, size: 3.7, anchor: 'middle' }),

    // Florida (Adams-Onis Treaty, 1819)
    `<path d="M250 170 L282 168 L296 198 L282 200 L268 180 L250 178 Z" fill="${CRT.amber}" fill-opacity="0.30" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(264, 193, 'FLORIDA (1819)', { fill: CRT.amber, size: 4.5, anchor: 'end' }),

    // Mississippi River spine
    `<path d="M198 54 Q204 114 202 176" fill="none" stroke="${CRT.cyan}" stroke-width="1.3" stroke-opacity="0.75"/>`,

    // Adams-Onis Treaty 1819 Transcontinental Stepped Boundary (42°N Pacific to Sabine River)
    `<path d="M26 96 L102 96 L124 128 L152 138 L164 178" fill="none" stroke="${CRT.amber}" stroke-width="1.8" stroke-dasharray="4 2"/>`,
    label(76, 106, 'ADAMS-ONÍS LINE (1819 · 42°N)', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),

    // Missouri Compromise 36°30′ Line (1820)
    `<line x1="124" y1="128" x2="202" y2="128" stroke="${CRT.amber}" stroke-width="2.1" stroke-dasharray="3 2"/>`,
    label(158, 138, '36°30′ COMPROMISE LINE', { fill: CRT.amber, size: 4.1 }),
    label(160, 146, 'CLOSED TO SLAVERY NORTH', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    // Lewis & Clark Expedition Route (1804–1806): St. Louis -> Mandan -> Rockies -> Pacific
    `<circle cx="202" cy="115" r="2.6" fill="${CRT.cyan}"/>`,
    label(206, 113, 'ST. LOUIS', { fill: CRT.cyan, size: 3.9 }),
    `<path d="M202 115 Q176 82 146 66 Q94 64 38 78" fill="none" stroke="${CRT.cyan}" stroke-width="1.7" stroke-dasharray="3 2"/>`,
    arrow(52, 74, 34, 79, CRT.cyan, 1.6),
    label(138, 60, 'LEWIS & CLARK (1804–06)', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),

    // Right legend & geopolitical summary
    `<rect x="348" y="26" width="124" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(356, 40, 'EXPANSION KEY', { fill: CRT.green, size: 5.6 }),

    `<rect x="356" y="48" width="8" height="8" rx="1.5" fill="${CRT.green}" fill-opacity="0.35" stroke="${CRT.green}" stroke-width="1"/>`,
    label(368, 55, '1803 LOUISIANA PURCH.', { fill: CRT.green, size: 4.4 }),
    label(368, 63, 'Jefferson bought from France', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<line x1="356" y1="74" x2="365" y2="74" stroke="${CRT.cyan}" stroke-width="1.7" stroke-dasharray="2 1.5"/>`,
    label(368, 77, '1804–06 LEWIS & CLARK', { fill: CRT.cyan, size: 4.4 }),
    label(368, 85, 'Mapped route to Pacific', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<rect x="356" y="93" width="8" height="8" rx="1.5" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(368, 100, '1819 ADAMS-ONÍS TREATY', { fill: CRT.amber, size: 4.4 }),
    label(368, 108, 'Spain ceded FL & 42°N claim', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<line x1="348" y1="117" x2="472" y2="117" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 129, '1820 MISSOURI COMP.:', { fill: CRT.amber, size: 4.8 }),
    label(356, 140, '• MAINE ADMITTED FREE', { fill: CRT.cyan, size: 4.2 }),
    label(356, 150, '• MISSOURI ADMITTED SLAVE', { fill: CRT.red, size: 4.2 }),
    label(356, 160, '• 36°30′ BANNED SLAVERY', { fill: CRT.amber, size: 4.2 }),
    label(362, 168, 'IN REST OF LA PURCHASE', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<line x1="348" y1="177" x2="472" y2="177" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 189, '1823 MONROE DOCTRINE:', { fill: CRT.green, size: 4.5 }),
    label(356, 198, 'Warned Europe off Americas', { fill: CRT.muted, size: 3.9, weight: 'normal' }),

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'WESTWARD GROWTH DOUBLED U.S. TERRITORY BUT SPARKED THE 1820 SECTIONAL CRISIS OVER SLAVERY’S EXPANSION.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Map of U.S. expansion from 1803 to 1823 showing the Louisiana Purchase, Lewis and Clark expedition route, Adams-Onis Treaty of 1819 acquiring Florida and setting the 42nd parallel Pacific boundary, and the 1820 Missouri Compromise admitting Maine free, Missouri slave, and drawing the 36 30 line', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 13. Unit 3 — Market Revolution Transportation & Regional Economy Map
// ---------------------------------------------------------------------------
function renderMarketRevMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CAPITAL & SECTIONAL LINKS' : tier === 'standard' ? 'STANDARD · MARKET REVOLUTION' : 'HONORS · TRANSPORT & ECONOMY';

  const body = [
    label(14, 18, 'MARKET REVOLUTION · CANALS, ROADS, RAILS & REGIONAL ECONOMIES', { fill: CRT.green, size: 8.1 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Left map panel
    `<rect x="12" y="26" width="328" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'NORTH–MIDWEST INDUSTRIAL/FARM NETWORK vs. SOUTHERN COTTON BELT', { fill: CRT.muted, size: 4.7, weight: 'normal' }),

    // Schematic Great Lakes
    `<ellipse cx="152" cy="60" rx="22" ry="9" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    `<ellipse cx="198" cy="66" rx="24" ry="8" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(176, 51, 'GREAT LAKES', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),

    // Midwest / Old Northwest agricultural zone
    `<rect x="92" y="76" width="128" height="48" rx="4" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(156, 91, 'MIDWEST COMMERCIAL FARMS', { fill: CRT.green, size: 4.5, anchor: 'middle' }),
    label(156, 100, '(GRAIN · PORK · REAPER/PLOW)', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),

    // Northeast industrial & port hub
    `<rect x="232" y="54" width="96" height="68" rx="4" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(278, 117, 'NORTHEAST FACTORIES', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),

    // Southern Cotton Belt
    `<path d="M92 140 L296 138 L280 190 L92 192 Z" fill="${CRT.red}" fill-opacity="0.18" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(194, 160, 'SOUTHERN COTTON BELT ("KING COTTON")', { fill: CRT.red, size: 4.9, anchor: 'middle' }),
    label(194, 170, 'COTTON GIN (1793) · PLANTATIONS · ENSLAVED LABOR', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    // Steamboat Rivers: Mississippi & Ohio
    `<path d="M96 58 Q102 124 96 196" fill="none" stroke="${CRT.cyan}" stroke-width="1.8" stroke-dasharray="3 2"/>`,
    `<path d="M236 104 Q168 122 100 128" fill="none" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="3 2"/>`,
    label(60, 134, 'MISSISSIPPI', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    label(60, 142, 'STEAMBOATS', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    label(178, 129, 'OHIO RIVER', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),

    // Erie Canal (1825): Lake Erie (Buffalo) -> Albany -> Hudson -> NYC
    `<path d="M220 68 L288 68 L290 92" fill="none" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(254, 63, 'ERIE CANAL (1825)', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),

    // National Road (Cumberland MD -> Vandalia IL)
    `<line x1="258" y1="106" x2="128" y2="106" stroke="${CRT.amber}" stroke-width="2.1"/>`,
    label(186, 114, 'NATIONAL ROAD (1811–39)', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    // Early Railroads (Boston/Lowell -> NYC -> Phila -> Baltimore & westward B&O)
    `<path d="M312 64 L290 92 L266 106 L214 96" fill="none" stroke="${CRT.green}" stroke-width="1.7" stroke-dasharray="5 2"/>`,
    label(306, 102, 'EARLY RAILS', { fill: CRT.green, size: 4.0, anchor: 'middle' }),

    // Key nodes: Lowell, NYC, Baltimore, New Orleans
    `<circle cx="312" cy="64" r="3.5" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(308, 56, 'LOWELL (TEXTILES)', { fill: CRT.cyan, size: 4.3, anchor: 'end' }),

    `<circle cx="290" cy="92" r="3.3" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(296, 92, 'NYC', { fill: CRT.amber, size: 4.3 }),

    `<circle cx="266" cy="106" r="2.8" fill="${CRT.green}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(268, 103, 'BALT.', { fill: CRT.green, size: 3.8 }),

    `<circle cx="96" cy="194" r="3.3" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(104, 202, 'NEW ORLEANS (COTTON EXPORT)', { fill: CRT.amber, size: 4.0 }),

    // Raw cotton supply arrow from South to Northern textile mills & Atlantic export
    arrow(284, 146, 312, 74, CRT.red, 1.5, true),
    label(316, 128, 'RAW', { fill: CRT.red, size: 3.9, anchor: 'middle' }),
    label(316, 135, 'COTTON', { fill: CRT.red, size: 3.9, anchor: 'middle' }),

    // Right legend & economic synthesis
    `<rect x="348" y="26" width="124" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(356, 40, 'INFRASTRUCTURE', { fill: CRT.green, size: 5.4 }),

    `<line x1="356" y1="51" x2="368" y2="51" stroke="${CRT.cyan}" stroke-width="2.4"/>`,
    label(372, 54, 'ERIE CANAL (1825)', { fill: CRT.cyan, size: 4.4 }),
    label(356, 62, 'Cut freight cost ~90%; NYC boom', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="356" y1="72" x2="368" y2="72" stroke="${CRT.amber}" stroke-width="2.1"/>`,
    label(372, 75, 'NATIONAL ROAD', { fill: CRT.amber, size: 4.4 }),
    label(356, 83, 'Federal highway MD to IL', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="356" y1="93" x2="368" y2="93" stroke="${CRT.green}" stroke-width="1.7" stroke-dasharray="4 2"/>`,
    label(372, 96, 'EARLY RAILROADS', { fill: CRT.green, size: 4.4 }),
    label(356, 104, 'Year-round inland speed', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="356" y1="114" x2="368" y2="114" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="2.5 2"/>`,
    label(372, 117, 'STEAMBOAT RIVERS', { fill: CRT.cyan, size: 4.4 }),
    label(356, 125, 'Fulton (1807); 2-way river trade', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="348" y1="133" x2="472" y2="133" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 145, 'REGIONAL DIVERGENCE:', { fill: CRT.amber, size: 4.6 }),
    label(356, 156, '• NORTH + MIDWEST:', { fill: CRT.cyan, size: 4.2 }),
    label(360, 164, 'Linked wage mills (Lowell)', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 172, '& commercial grain farms.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(356, 183, '• COTTON SOUTH:', { fill: CRT.red, size: 4.2 }),
    label(360, 191, 'Fewer rails/canals; deepened', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 199, 'enslaved cotton exports.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'CANALS & RAILS FUSED NORTHEAST INDUSTRY WITH MIDWEST FARMS WHILE BINDING SOUTHERN COTTON TO GLOBAL MILLS.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Transportation and economy map of the Market Revolution showing the Erie Canal (1825), National Road, early railroads, steamboat rivers, Lowell textile hub, and the Southern Cotton Belt', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 14. Unit 3 — "King Andrew the First" (1832) CRT Political Cartoon Analysis
// ---------------------------------------------------------------------------
function renderKingAndrewCartoon() {
  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · "KING ANDREW THE FIRST" (c. 1832–1833)', { fill: CRT.green, size: 8.1 }),
    label(466, 18, 'PRIMARY SOURCE', { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Left Lithograph CRT Frame
    `<rect x="14" y="28" width="206" height="182" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(117, 40, 'ANTI-JACKSON WHIG LITHOGRAPH', { fill: CRT.muted, size: 4.5, anchor: 'middle', weight: 'normal' }),

    // Royal Crown
    `<polygon points="99,60 103,48 110,55 117,46 124,55 131,48 135,60" fill="${CRT.amber}" fill-opacity="0.32" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    // Head
    `<circle cx="117" cy="69" r="9" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    // Royal Ermine Mantle & Robes
    `<path d="M88 82 Q117 76 146 82 L156 148 L78 148 Z" fill="${CRT.red}" fill-opacity="0.20" stroke="${CRT.red}" stroke-width="1.3"/>`,
    `<rect x="108" y="80" width="18" height="68" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(117, 116, 'ROYAL', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(117, 124, 'ROBES', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),

    // Right hand (viewer left) holding Royal Scepter
    `<line x1="72" y1="70" x2="84" y2="114" stroke="${CRT.amber}" stroke-width="2"/>`,
    `<circle cx="71" cy="67" r="4" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(50, 88, 'SCEPTER', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),

    // Left hand (viewer right) holding "VETO" Scroll
    `<rect x="148" y="88" width="54" height="20" rx="3" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(175, 101, 'VETO', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),

    // Boots trampling documents
    `<rect x="96" y="148" width="14" height="16" fill="${CRT.greenDim}" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<rect x="124" y="148" width="14" height="16" fill="${CRT.greenDim}" stroke="${CRT.green}" stroke-width="1.1"/>`,

    // Trampled Document 1: U.S. Constitution (torn)
    `<path d="M26 164 L114 164 L110 172 L116 182 L26 182 Z" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(69, 176, 'CONSTITUTION', { fill: CRT.red, size: 4.9, anchor: 'middle' }),

    // Trampled Document 2: U.S. Bank & Internal Improvements (torn)
    `<path d="M120 164 L208 164 L208 182 L122 182 L126 173 Z" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(165, 175, 'U.S. BANK (BUS)', { fill: CRT.amber, size: 4.7, anchor: 'middle' }),

    // Caption Banner
    label(117, 199, '"KING ANDREW THE FIRST"', { fill: CRT.amber, size: 6.1, anchor: 'middle' }),

    // Top-Right Callout Box: Whig Criticism
    `<rect x="228" y="28" width="238" height="87" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(238, 42, '1. WHIG CRITICISM · EXECUTIVE OVERREACH', { fill: CRT.red, size: 5.5 }),
    label(238, 54, '• VETO POWER: Jackson issued 12 vetoes (more than', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(244, 63, 'all 6 prior presidents combined) on policy grounds.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(238, 74, '• BANK WAR (1832): Vetoed Second Bank of the U.S.', { fill: CRT.amber, size: 4.4 }),
    label(244, 83, 'recharter & shifted federal funds to "pet banks."', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(238, 94, '• CONSTITUTIONAL ALARM: Opponents took the name', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(244, 103, '"WHIGS" (British anti-monarchists) against "King Andrew."', { fill: CRT.red, size: 4.3 }),

    // Bottom-Right Callout Box: Jacksonian Democratic Defense
    `<rect x="228" y="123" width="238" height="87" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(238, 137, '2. JACKSONIAN DEFENSE · "COMMON MAN"', { fill: CRT.cyan, size: 5.5 }),
    label(238, 149, '• POPULAR MANDATE: Expanded white male suffrage;', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(244, 158, 'cast the President as tribune of the whole people.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(238, 169, '• ANTI-MONOPOLY: Attacked Nicholas Biddle’s BUS as', { fill: CRT.green, size: 4.4 }),
    label(244, 178, 'an unaccountable "monster" favoring wealthy elites.', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(238, 189, '• SPOILS & UNION: Defended rotation in office while', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(244, 198, 'rejecting SC nullification (Force Bill, 1833).', { fill: CRT.cyan, size: 4.3 }),

    // Footer
    `<rect x="14" y="218" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 231, 'CLASHES OVER THE BANK WAR & EXECUTIVE VETO FORGED THE SECOND PARTY SYSTEM (DEMOCRATS vs. WHIGS).', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT political cartoon analysis of King Andrew the First (1832) showing Andrew Jackson in royal robes holding a VETO scroll and trampling the Constitution and Bank of the United States, contrasting Whig criticism with Jacksonian democratic claims', body, '0 0 480 248');
}

// ---------------------------------------------------------------------------
// 15. Unit 3 — Indian Removal Act (1830) & Trail of Tears Map
// ---------------------------------------------------------------------------
function renderIndianRemovalMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · SOVEREIGNTY & EXPULSION' : tier === 'standard' ? 'STANDARD · TRAIL OF TEARS' : 'HONORS · INDIAN REMOVAL (1830s)';

  const nations = [
    { x: 256, y: 88, name: 'CHEROKEE', sub: '(GA/NC/TN)', color: CRT.red, lx: 264, ly: 86 },
    { x: 248, y: 126, name: 'MUSCOGEE (CREEK)', sub: '(AL / GA)', color: CRT.amber, lx: 256, ly: 125 },
    { x: 196, y: 102, name: 'CHICKASAW', sub: '(N. MS/TN)', color: CRT.cyan, lx: 204, ly: 102 },
    { x: 194, y: 138, name: 'CHOCTAW', sub: '(MS / AL)', color: CRT.green, lx: 202, ly: 138 },
    { x: 286, y: 178, name: 'SEMINOLE', sub: '(FLORIDA)', color: CRT.amber, lx: 278, ly: 176, anchor: 'end' }
  ];

  const body = [
    label(14, 18, 'INDIAN REMOVAL ACT (1830) & TRAIL OF TEARS FORCED RELOCATIONS', { fill: CRT.green, size: 8.1 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Left map panel
    `<rect x="12" y="26" width="328" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'FORCED EXPULSION OF FIVE SOUTHEASTERN NATIONS TO INDIAN TERRITORY', { fill: CRT.muted, size: 4.6, weight: 'normal' }),

    // Schematic Gulf & Atlantic Southeast Coastline
    `<path d="M126 196 L176 190 L236 186 L268 184 L286 202 L298 198 L286 168 L314 126 L326 84" fill="none" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,

    // Mississippi River
    `<path d="M174 48 Q180 118 174 192" fill="none" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="3 2"/>`,
    label(168, 56, 'MISSISSIPPI R.', { fill: CRT.cyan, size: 3.9, anchor: 'end' }),

    // Destination: Indian Territory (Present-Day Oklahoma)
    `<rect x="30" y="78" width="94" height="62" rx="4" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(77, 98, 'INDIAN', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(77, 108, 'TERRITORY', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(77, 118, '(PRESENT-DAY', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(77, 126, 'OKLAHOMA)', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),

    // 1. Cherokee Northern Overland Trail of Tears (1838–39)
    `<path d="M256 88 Q204 50 132 82" fill="none" stroke="${CRT.red}" stroke-width="2"/>`,
    arrow(140, 78, 126, 85, CRT.red, 1.8),
    label(202, 58, 'CHEROKEE TRAIL (1838–39)', { fill: CRT.red, size: 4.1, anchor: 'middle' }),

    // 2. Chickasaw Route (1837–38)
    `<path d="M196 102 Q160 98 130 100" fill="none" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
    arrow(138, 100, 126, 100, CRT.cyan, 1.5),

    // 3. Muscogee / Creek Route (1834–37)
    `<path d="M248 126 Q186 116 130 112" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    arrow(138, 113, 126, 112, CRT.amber, 1.5),

    // 4. Choctaw Route (1831–33)
    `<path d="M194 138 Q160 134 130 126" fill="none" stroke="${CRT.green}" stroke-width="1.6"/>`,
    arrow(138, 128, 126, 125, CRT.green, 1.5),

    // 5. Seminole Gulf & River Route (1835–42)
    `<path d="M286 178 Q226 202 174 186 Q152 158 128 136" fill="none" stroke="${CRT.amber}" stroke-width="1.5" stroke-dasharray="4 2"/>`,
    arrow(135, 142, 125, 134, CRT.amber, 1.5),
    label(220, 202, 'SEMINOLE SEA/RIVER ROUTE (1835–42)', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),

    // Ancestral Homeland Nodes
    ...nations.map((n) => [
      `<circle cx="${n.x}" cy="${n.y}" r="4" fill="${n.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
      label(n.lx, n.ly, n.name, { fill: n.color, size: 4.5, anchor: n.anchor || 'start' }),
      label(n.lx, n.ly + 8, n.sub, { fill: CRT.muted, size: 3.8, anchor: n.anchor || 'start', weight: 'normal' })
    ].join('')),

    // Right Historical & Legal Context Box
    `<rect x="348" y="26" width="124" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(356, 40, 'LAW & RESISTANCE', { fill: CRT.green, size: 5.3 }),
    label(356, 52, '• REMOVAL ACT (1830):', { fill: CRT.amber, size: 4.4 }),
    label(360, 60, 'Backed by Jackson to open', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 68, 'SE cotton lands to planters.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    label(356, 80, '• WORCESTER v. GA (1832):', { fill: CRT.cyan, size: 4.4 }),
    label(360, 88, 'Supreme Court upheld', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 96, 'Cherokee sovereignty; GA &', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 104, 'Jackson refused to enforce.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<line x1="348" y1="112" x2="472" y2="112" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 124, 'FORCED REMOVALS:', { fill: CRT.red, size: 4.6 }),
    label(356, 135, '• CHOCTAW (1831–33)', { fill: CRT.green, size: 4.1 }),
    label(356, 146, '• MUSCOGEE/CREEK (1834–37)', { fill: CRT.amber, size: 4.1 }),
    label(356, 157, '• CHICKASAW (1837–38)', { fill: CRT.cyan, size: 4.1 }),
    label(356, 168, '• CHEROKEE (1838–39):', { fill: CRT.red, size: 4.1 }),
    label(360, 176, '~4,000 of 16,000 died.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(356, 187, '• SEMINOLE (1835–42):', { fill: CRT.amber, size: 4.1 }),
    label(360, 195, 'Armed war in Everglades.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'U.S. TROOPS UPROOTED ~100,000 INDIGENOUS PEOPLE WESTWARD, EXPANDING DEEP SOUTH PLANTATION SLAVERY.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Map of the Indian Removal Act of 1830 and Trail of Tears forced relocation routes of the Cherokee, Muscogee (Creek), Choctaw, Chickasaw, and Seminole nations from the Southeast to Indian Territory (present-day Oklahoma)', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 16. Unit 3 — Antebellum Reform Movements Comparison Matrix
// ---------------------------------------------------------------------------
function renderReformMatrix() {
  const rows = [
    {
      movement: 'ABOLITION',
      color: CRT.red,
      leaders: ['W.L. Garrison, Frederick', 'Douglass, Sojourner Truth'],
      goals: ['Immediate emancipation;', 'moral suasion & antislavery press'],
      landmark: ['The Liberator (1831), North', 'Star, Underground Railroad']
    },
    {
      movement: "WOMEN'S RIGHTS",
      color: CRT.cyan,
      leaders: ['Elizabeth Cady Stanton,', 'Lucretia Mott, S.B. Anthony'],
      goals: ['Legal equality, married property', 'rights & women’s suffrage'],
      landmark: ['Seneca Falls Conv. (1848),', 'Declaration of Sentiments']
    },
    {
      movement: 'TEMPERANCE',
      color: CRT.amber,
      leaders: ['Lyman Beecher, American', 'Temperance Society, women'],
      goals: ['Curb alcohol consumption to', 'protect families & wage labor'],
      landmark: ['1M+ abstinence pledges;', 'Maine Prohibition Law (1851)']
    },
    {
      movement: 'PUBLIC EDUCATION',
      color: CRT.green,
      leaders: ['Horace Mann (MA Board),', 'Catharine Beecher'],
      goals: ['Tax-funded common schools,', 'trained teachers & civic virtue'],
      landmark: ['MA Common School model', 'adopted across Northern states']
    },
    {
      movement: 'ASYLUM & PRISON',
      color: CRT.cyan,
      leaders: ['Dorothea Dix', '& penitentiary reformers'],
      goals: ['Separate mentally ill from', 'jails; humane rehabilitation'],
      landmark: ['1843 MA Legislature Report;', 'state mental hospitals built']
    }
  ];

  const rowBlocks = rows.map((r, i) => {
    const y = 52 + i * 33;
    return [
      `<rect x="12" y="${y}" width="88" height="29" rx="2.5" fill="${CRT.panel}" stroke="${r.color}" stroke-opacity="0.65" stroke-width="1"/>`,
      label(56, y + 17, r.movement, { fill: r.color, size: 4.8, anchor: 'middle' }),

      `<rect x="104" y="${y}" width="114" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
      label(110, y + 12, r.leaders[0], { fill: CRT.green, size: 4.4 }),
      label(110, y + 22, r.leaders[1], { fill: CRT.muted, size: 4.2, weight: 'normal' }),

      `<rect x="222" y="${y}" width="128" height="29" rx="2.5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
      label(228, y + 12, r.goals[0], { fill: CRT.muted, size: 4.3, weight: 'normal' }),
      label(228, y + 22, r.goals[1], { fill: CRT.muted, size: 4.2, weight: 'normal' }),

      `<rect x="354" y="${y}" width="118" height="29" rx="2.5" fill="${CRT.panel}" stroke="${r.color}" stroke-opacity="0.45" stroke-width="0.9"/>`,
      label(360, y + 12, r.landmark[0], { fill: r.color, size: 4.3 }),
      label(360, y + 22, r.landmark[1], { fill: CRT.muted, size: 4.2, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ANTEBELLUM REFORM MOVEMENTS · LEADERS, GOALS & LANDMARKS (1820s–1848)', { fill: CRT.green, size: 8.0 }),

    // Column headers
    `<rect x="12" y="28" width="88" height="19" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(56, 40, 'MOVEMENT', { fill: CRT.green, size: 5.1, anchor: 'middle' }),

    `<rect x="104" y="28" width="114" height="19" rx="3" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1"/>`,
    label(161, 40, 'KEY LEADERS', { fill: CRT.green, size: 5.1, anchor: 'middle' }),

    `<rect x="222" y="28" width="128" height="19" rx="3" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(286, 40, 'CORE GOALS & METHODS', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),

    `<rect x="354" y="28" width="118" height="19" rx="3" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(413, 40, 'LANDMARK / IMPACT', { fill: CRT.amber, size: 5.1, anchor: 'middle' }),

    rowBlocks,

    `<rect x="12" y="220" width="460" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 234, 'SECOND GREAT AWAKENING MORAL PERFECTIONISM & MIDDLE-CLASS WOMEN DROVE NORTHERN SOCIAL REFORM.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Antebellum Reform Movements covering Abolition (Garrison, Douglass, Truth), Womens Rights (Seneca Falls, Stanton, Mott), Temperance, Public Education (Horace Mann), and Asylum and Prison Reform (Dorothea Dix)', body, '0 0 484 252');
}

// ---------------------------------------------------------------------------
// 17. Unit 3 — Horizontal Timeline (1803 → 1848)
// ---------------------------------------------------------------------------
function renderUnit3Timeline() {
  const events = [
    { x: 36, date: '1803', title: 'LOUISIANA', sub: 'PURCHASE ($15M)', color: CRT.green, up: true },
    { x: 100, date: '1812', title: 'WAR OF 1812', sub: 'U.S. SOVEREIGNTY', color: CRT.cyan, up: false },
    { x: 164, date: '1820', title: 'MISSOURI', sub: 'COMP. (36°30′)', color: CRT.amber, up: true },
    { x: 228, date: '1825', title: 'ERIE CANAL', sub: 'MARKET REV.', color: CRT.cyan, up: false },
    { x: 292, date: '1830', title: 'INDIAN REMOVAL', sub: 'TRAIL OF TEARS', color: CRT.red, up: true },
    { x: 356, date: '1831', title: 'NAT TURNER', sub: '& THE LIBERATOR', color: CRT.red, up: false },
    { x: 420, date: '1848', title: 'SENECA FALLS', sub: "WOMEN'S RIGHTS", color: CRT.amber, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.7, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 3 TIMELINE · EXPANSION, MARKET REV., JACKSON & REFORM (1803 → 1848)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1803–1830 EXPANDED BORDERS & COMMERCE WHILE DEEPENING SECTIONALISM AND INDIGENOUS DISPOSSESSION.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '1831–1848 INTENSIFIED ABOLITIONIST, ENSLAVED RESISTANCE, AND WOMEN’S EQUALITY MOVEMENTS.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 3 from 1803 Louisiana Purchase through 1812 War of 1812, 1820 Missouri Compromise, 1825 Erie Canal, 1830 Indian Removal Act, and 1831 Nat Turner and The Liberator to the 1848 Seneca Falls Convention', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 18. Unit 4 — Territorial Expansion & Compromise Breakdown Map (1848–1860)
// ---------------------------------------------------------------------------
function render1848To1860Map(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · POPULAR SOVEREIGNTY CRISIS' : tier === 'standard' ? 'STANDARD · COMPROMISE BREAKDOWN' : 'HONORS · EXPANSION & CRISIS (1848–60)';

  const body = [
    label(14, 18, 'WESTWARD EXPANSION & COMPROMISE BREAKDOWN (1848–1860)', { fill: CRT.green, size: 8.1 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.1, anchor: 'end', weight: 'normal' }),

    // Left map panel
    `<rect x="12" y="26" width="328" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 39, 'MEXICAN CESSION (1848), COMPROMISE OF 1850 & KANSAS–NEBRASKA (1854)', { fill: CRT.muted, size: 4.6, weight: 'normal' }),

    // Oregon Territory (Free, 1846 treaty)
    `<rect x="24" y="48" width="96" height="22" rx="2" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(72, 61, 'OREGON TERR. (FREE · 1846)', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),

    // California (Admitted Free in Compromise of 1850 — Mexican Cession west)
    `<path d="M24 73 L58 73 L66 154 L46 160 L24 122 Z" fill="${CRT.cyan}" fill-opacity="0.28" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(43, 106, 'CA', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    label(43, 115, 'FREE', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    label(43, 123, '(1850)', { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),

    // Utah Territory (Mexican Cession 1848 -> Popular Sovereignty 1850)
    `<rect x="62" y="73" width="60" height="40" rx="2" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(92, 89, 'UTAH TERR.', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(92, 98, 'POP. SOV. (1850)', { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),
    label(92, 106, 'MEX. CESSION', { fill: CRT.amber, size: 3.6, anchor: 'middle', weight: 'normal' }),

    // New Mexico Territory (Mexican Cession 1848 + Gadsden 1853 -> Popular Sovereignty 1850)
    `<rect x="68" y="116" width="64" height="44" rx="2" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(100, 132, 'NEW MEXICO', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(100, 141, 'POP. SOV. (1850)', { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),
    `<rect x="68" y="162" width="64" height="11" rx="1.5" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="0.8" stroke-dasharray="2 1.5"/>`,
    label(100, 169.5, 'GADSDEN (1853)', { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' }),

    // Nebraska Territory (Kansas-Nebraska Act, 1854)
    `<rect x="126" y="48" width="76" height="42" rx="2" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(164, 65, 'NEBRASKA TERR.', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(164, 74, 'POP. SOV. (1854)', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),

    // Kansas Territory ("Bleeding Kansas", 1854)
    `<rect x="126" y="93" width="76" height="30" rx="2" fill="${CRT.red}" fill-opacity="0.26" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(164, 106, 'KANSAS TERR. (1854)', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(164, 115, '"BLEEDING KANSAS"', { fill: CRT.red, size: 4.1, anchor: 'middle' }),

    // Texas (Slave State, 1845; 1850 boundary adjusted)
    `<path d="M136 134 L198 134 L198 192 L156 196 L136 168 Z" fill="${CRT.red}" fill-opacity="0.20" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(168, 160, 'TEXAS', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(168, 169, 'SLAVE (1845)', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),

    // Indian Territory (between KS and TX)
    `<rect x="136" y="125" width="62" height="8" rx="1" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="0.7"/>`,

    // Northern Free States (east)
    `<rect x="206" y="48" width="124" height="72" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(268, 72, 'NORTHERN FREE STATES', { fill: CRT.cyan, size: 4.7, anchor: 'middle' }),
    label(268, 82, 'FUGITIVE SLAVE ACT (1850)', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),
    label(268, 91, 'PROVOKED NORTHERN RESISTANCE', { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),
    label(268, 102, 'REPUBLICAN PARTY BORN (1854)', { fill: CRT.green, size: 3.9, anchor: 'middle' }),

    // Southern Slave States (east)
    `<rect x="206" y="128" width="124" height="68" rx="3" fill="${CRT.red}" fill-opacity="0.18" stroke="${CRT.red}" stroke-width="1"/>`,
    label(268, 154, 'SOUTHERN SLAVE STATES', { fill: CRT.red, size: 4.7, anchor: 'middle' }),
    label(268, 164, 'DRED SCOTT (1857): RULED', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),
    label(268, 173, 'CONGRESS CANNOT BAN SLAVERY', { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),
    label(268, 182, 'IN ANY FEDERAL TERRITORY', { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),

    // Repealed 36°30′ Missouri Compromise Line
    `<line x1="62" y1="124" x2="206" y2="124" stroke="${CRT.red}" stroke-width="2.2" stroke-dasharray="4 2.5"/>`,
    label(134, 203, '✕ 36°30′ MISSOURI COMPROMISE LINE REPEALED BY 1854 ACT', { fill: CRT.red, size: 4.1, anchor: 'middle' }),
    arrow(126, 196, 126, 128, CRT.red, 1.3, true),

    // Right legend & crisis escalation panel
    `<rect x="348" y="26" width="124" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(356, 40, 'CRISIS ESCALATION', { fill: CRT.green, size: 5.3 }),

    label(356, 52, '1. MEXICAN CESSION (1848)', { fill: CRT.amber, size: 4.3 }),
    label(360, 60, 'Guadalupe Hidalgo added SW;', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 68, 'reignited Wilmot Proviso fight.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    label(356, 81, '2. COMPROMISE OF 1850', { fill: CRT.cyan, size: 4.3 }),
    label(360, 89, '• California admitted FREE', { fill: CRT.cyan, size: 3.8 }),
    label(360, 97, '• UT & NM: Popular Sovereignty', { fill: CRT.amber, size: 3.8 }),
    label(360, 105, '• Strict Fugitive Slave Law', { fill: CRT.red, size: 3.8 }),
    label(360, 113, '• D.C. slave trade ended', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="348" y1="121" x2="472" y2="121" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 133, '3. KANSAS–NEBRASKA (1854)', { fill: CRT.amber, size: 4.3 }),
    label(360, 141, 'Stephen Douglas repealed the', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 149, '1820 36°30′ ban for pop. sov.;', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 157, 'sparked armed Kansas guerrilla', { fill: CRT.red, size: 3.7 }),
    label(360, 165, 'war & destroyed Whig Party.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="348" y1="173" x2="472" y2="173" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(356, 185, '4. DRED SCOTT (1857)', { fill: CRT.red, size: 4.3 }),
    label(360, 193, 'Voided 36°30′ & denied Black', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 201, 'U.S. citizenship nationwide.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'REPEALING THE 36°30′ LINE SHATTERED THE WHIGS, BIRTHED THE REPUBLICANS & SPARKED "BLEEDING KANSAS."', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Map of westward expansion and sectional compromise breakdown from 1848 to 1860 showing the Mexican Cession, Compromise of 1850 (California free, Utah and New Mexico popular sovereignty), Kansas-Nebraska Act of 1854, and repeal of the 36 30 Missouri Compromise line', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 19. Unit 4 — Multi-Theater Civil War Map (Eastern, Western & Anaconda Plan)
// ---------------------------------------------------------------------------
function renderCivilWarEastWestMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · GRAND STRATEGY & ATTRITION' : tier === 'standard' ? 'STANDARD · CIVIL WAR THEATERS' : 'HONORS · EAST, WEST & ANACONDA PLAN';

  const body = [
    label(14, 18, 'THE CIVIL WAR · ANACONDA PLAN, EASTERN & WESTERN THEATERS (1861–1865)', { fill: CRT.green, size: 7.9 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.1, anchor: 'end', weight: 'normal' }),

    // Left map panel
    `<rect x="12" y="26" width="332" height="190" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 38, 'UNION BLOCKADE, MISSISSIPPI RIVER SPLIT & DECISIVE CAMPAIGNS', { fill: CRT.muted, size: 4.6, weight: 'normal' }),

    // Union Free States (North)
    `<rect x="22" y="44" width="286" height="32" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(122, 62, 'UNION FREE STATES', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),

    // Loyal Border Slave States (MO, KY, WV, MD, DE)
    `<rect x="70" y="79" width="226" height="18" rx="2" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="0.9" stroke-dasharray="3 2"/>`,
    label(150, 90, 'BORDER STATES (MO · KY · WV · MD · DE)', { fill: CRT.green, size: 3.9, anchor: 'middle' }),

    // Trans-Mississippi Confederacy (cut off after Vicksburg)
    `<rect x="22" y="101" width="52" height="82" rx="3" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(48, 136, 'TX / AR / LA', { fill: CRT.red, size: 4.0, anchor: 'middle' }),
    label(48, 145, '(ISOLATED', { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),
    label(48, 153, 'JULY 1863)', { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),

    // Western Theater Confederacy (TN, MS, AL, GA)
    `<rect x="86" y="101" width="124" height="82" rx="3" fill="${CRT.red}" fill-opacity="0.18" stroke="${CRT.red}" stroke-width="1"/>`,
    label(146, 112, 'WESTERN THEATER', { fill: CRT.muted, size: 3.9, anchor: 'middle' }),

    // Eastern Theater Confederacy (VA, NC, SC)
    `<path d="M214 101 L306 101 L288 183 L214 183 Z" fill="${CRT.red}" fill-opacity="0.20" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(256, 177, 'EASTERN THEATER', { fill: CRT.muted, size: 3.8, anchor: 'middle' }),

    // Mississippi River Corridor (Union split, 1862-63)
    `<line x1="80" y1="44" x2="80" y2="188" stroke="${CRT.cyan}" stroke-width="2.6"/>`,
    arrow(80, 174, 80, 192, CRT.cyan, 2.0),
    label(80, 208, 'MISSISSIPPI SPLIT', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),

    // Anaconda Plan Naval Blockade Arc (Atlantic -> Florida -> Gulf)
    `<path d="M324 94 Q332 146 300 192 Q210 206 104 198" fill="none" stroke="${CRT.cyan}" stroke-width="2.0" stroke-dasharray="5 3"/>`,
    label(226, 209, 'ANACONDA PLAN UNION NAVAL BLOCKADE', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),

    // Western Campaign Arrows: Shiloh -> Vicksburg & Shiloh -> Atlanta -> Savannah (Sherman's March)
    arrow(114, 122, 86, 148, CRT.cyan, 1.5, true),
    `<path d="M114 122 L174 148 L266 160" fill="none" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    arrow(242, 157, 266, 160, CRT.amber, 1.7),
    label(214, 146, "SHERMAN'S MARCH ('64)", { fill: CRT.amber, size: 3.9, anchor: 'middle' }),

    // Western Battles
    // Shiloh (Apr 1862)
    `<circle cx="114" cy="122" r="3.2" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(120, 124, "SHILOH ('62)", { fill: CRT.amber, size: 4.0 }),

    // Vicksburg (July 1863)
    `<circle cx="80" cy="152" r="4.0" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(87, 155, "VICKSBURG (JULY '63)", { fill: CRT.cyan, size: 4.1 }),

    // New Orleans (Apr 1862)
    `<circle cx="80" cy="186" r="2.8" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(86, 189, "NEW ORLEANS ('62)", { fill: CRT.muted, size: 3.7 }),

    // Atlanta (Sept 1864)
    `<circle cx="174" cy="148" r="3.4" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(174, 160, "ATLANTA ('64)", { fill: CRT.amber, size: 4.0, anchor: 'middle' }),

    // Savannah (Dec 1864)
    `<circle cx="270" cy="160" r="3.0" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(276, 163, 'SAVANNAH', { fill: CRT.amber, size: 3.8 }),

    // Eastern Battles
    // Gettysburg (July 1863 — in PA)
    `<circle cx="264" cy="66" r="3.8" fill="${CRT.cyan}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(258, 63, "GETTYSBURG (JULY '63)", { fill: CRT.cyan, size: 4.1, anchor: 'end' }),

    // Antietam (Sept 1862 — in MD)
    `<circle cx="256" cy="86" r="3.3" fill="${CRT.amber}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(262, 89, "ANTIETAM ('62)", { fill: CRT.amber, size: 4.0 }),

    // Bull Run (1861 / 1862 — N. VA)
    `<circle cx="270" cy="108" r="3.1" fill="${CRT.red}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(276, 110, "BULL RUN ('61)", { fill: CRT.red, size: 3.9 }),

    // Richmond (CSA Capital)
    `<circle cx="276" cy="123" r="2.8" fill="${CRT.red}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
    label(282, 125, 'RICHMOND', { fill: CRT.muted, size: 3.7 }),

    // Appomattox Court House (Apr 1865)
    `<circle cx="238" cy="130" r="3.8" fill="${CRT.green}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(238, 122, "APPOMATTOX ('65)", { fill: CRT.green, size: 4.0, anchor: 'middle' }),

    // Right Strategic Summary Panel
    `<rect x="350" y="26" width="122" height="190" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(358, 40, 'GRAND STRATEGY', { fill: CRT.green, size: 5.2 }),

    label(358, 52, 'ANACONDA PLAN (1861):', { fill: CRT.cyan, size: 4.3 }),
    label(360, 60, '1. Strangle CSA cotton trade', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 68, '   via naval blockade.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 76, '2. Seize Mississippi River', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(360, 84, '   to split CSA in two.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="350" y1="92" x2="472" y2="92" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(358, 103, 'EASTERN THEATER:', { fill: CRT.red, size: 4.3 }),
    label(358, 112, '• Bull Run (1861): Ended', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(362, 120, 'hopes of a short war.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(358, 129, '• Antietam (1862): Enabled', { fill: CRT.amber, size: 3.7 }),
    label(362, 137, 'Emancipation Proclamation.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(358, 146, '• Gettysburg (July 1863):', { fill: CRT.cyan, size: 3.8 }),
    label(362, 154, "Halted Lee's North invasion.", { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(358, 163, '• Appomattox (Apr 1865):', { fill: CRT.green, size: 3.8 }),
    label(362, 171, 'Lee surrendered to Grant.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    `<line x1="350" y1="178" x2="472" y2="178" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(358, 189, 'WESTERN THEATER:', { fill: CRT.amber, size: 4.3 }),
    label(358, 198, '• Shiloh & Vicksburg (river)', { fill: CRT.cyan, size: 3.7 }),
    label(358, 207, "• Atlanta & Sherman's March", { fill: CRT.amber, size: 3.7 }),

    // Footer
    `<rect x="12" y="222" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 235, 'TWIN UNION VICTORIES AT GETTYSBURG & VICKSBURG (JULY 1863) BROKE CONFEDERATE MOMENTUM EAST AND WEST.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Multi-theater Civil War campaign map showing the Anaconda Plan naval blockade and Mississippi River split, Eastern Theater (Bull Run, Antietam, Gettysburg, Appomattox), and Western Theater (Shiloh, Vicksburg, Atlanta, and Shermans March to the Sea)', body, '0 0 484 250');
}

// ---------------------------------------------------------------------------
// 20. Unit 4 — Union vs. Confederacy Resources Data Bar Chart (1861)
// ---------------------------------------------------------------------------
function renderResourcesChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · INDUSTRIAL WAR CAPACITY' : tier === 'standard' ? 'STANDARD · 1861 RESOURCE BALANCE' : 'HONORS · UNION vs. CONFEDERACY (1861)';

  const metrics = [
    {
      title: 'POPULATION',
      sub: '22M Union vs. 9M CSA (3.5M enslaved)',
      unionPct: 71,
      csaPct: 29,
      uLabel: '71%',
      cLabel: '29%',
      csaColor: CRT.red
    },
    {
      title: 'RAILROAD MILES',
      sub: '~22,000 mi vs. ~9,000 mi',
      unionPct: 71,
      csaPct: 29,
      uLabel: '71%',
      cLabel: '29%',
      csaColor: CRT.red
    },
    {
      title: 'MANUFACTURING',
      sub: '110k factories / 97% firearms',
      unionPct: 91,
      csaPct: 9,
      uLabel: '91%',
      cLabel: '9%',
      csaColor: CRT.red
    },
    {
      title: 'FOOD & GRAIN',
      sub: 'Wheat, corn & farm acreage',
      unionPct: 69,
      csaPct: 31,
      uLabel: '69%',
      cLabel: '31%',
      csaColor: CRT.red
    },
    {
      title: 'RAW COTTON',
      sub: 'Export cash crop ("King Cotton")',
      unionPct: 2,
      csaPct: 98,
      uLabel: '<2%',
      cLabel: '98%+',
      csaColor: CRT.amber
    }
  ];

  const barX = 128;
  const barW = 208;

  const rows = metrics.map((m, idx) => {
    const y = 52 + idx * 32;
    const uW = Math.max(6, Math.round((m.unionPct / 100) * barW));
    const cW = barW - uW;
    return [
      label(20, y + 8, m.title, { fill: CRT.green, size: 4.8 }),
      label(20, y + 17, m.sub, { fill: CRT.muted, size: 3.7, weight: 'normal' }),

      // Union segment
      `<rect x="${barX}" y="${y}" width="${uW}" height="18" rx="2" fill="${CRT.cyan}" fill-opacity="0.30" stroke="${CRT.cyan}" stroke-width="1"/>`,
      uW >= 26 ? label(barX + uW / 2, y + 12, `UNION ${m.uLabel}`, { fill: CRT.cyan, size: 4.3, anchor: 'middle' }) : '',

      // Confederacy segment
      `<rect x="${barX + uW + 2}" y="${y}" width="${Math.max(6, cW - 2)}" height="18" rx="2" fill="${m.csaColor}" fill-opacity="0.30" stroke="${m.csaColor}" stroke-width="1"/>`,
      cW >= 26
        ? label(barX + uW + 2 + (cW - 2) / 2, y + 12, `CSA ${m.cLabel}`, { fill: m.csaColor, size: 4.3, anchor: 'middle' })
        : label(barX + barW - 4, y - 3, `CSA ${m.cLabel}`, { fill: m.csaColor, size: 3.8, anchor: 'end' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNION vs. CONFEDERACY · SHARE OF NATIONAL RESOURCES (1861)', { fill: CRT.green, size: 8.0 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.1, anchor: 'end', weight: 'normal' }),

    // Left chart panel
    `<rect x="12" y="26" width="332" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<rect x="20" y="34" width="8" height="8" rx="1.5" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(32, 41, 'UNION (NORTH & WEST)', { fill: CRT.cyan, size: 4.3 }),
    `<rect x="148" y="34" width="8" height="8" rx="1.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1"/>`,
    label(160, 41, 'CONFEDERACY (11 SECEDED STATES)', { fill: CRT.red, size: 4.3 }),

    rows,

    // Right analysis panel
    `<rect x="352" y="26" width="120" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(360, 40, 'STRATEGIC IMPACT', { fill: CRT.green, size: 5.2 }),

    label(360, 53, 'UNION ADVANTAGES:', { fill: CRT.cyan, size: 4.4 }),
    label(360, 62, '• 10:1 industrial value &', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(364, 70, '32:1 firearms output.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 79, '• Standardized rail grid', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(364, 87, 'moved troops & grain.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 96, '• Navy built ironclads &', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(364, 104, 'enforced coastal blockade.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    `<line x1="352" y1="113" x2="472" y2="113" stroke="${CRT.greenDim}" stroke-width="0.9"/>`,
    label(360, 125, 'CSA OFFSETS & LIMITS:', { fill: CRT.amber, size: 4.3 }),
    label(360, 134, '• Defensive war on home', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(364, 142, 'terrain + veteran officers.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(360, 152, '• "KING COTTON" FAILED:', { fill: CRT.red, size: 4.1 }),
    label(364, 160, 'Britain held cotton surpluses,', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(364, 168, 'tapped Egypt/India, needed', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(364, 176, 'Northern wheat & backed', { fill: CRT.muted, size: 3.7, weight: 'normal' }),
    label(364, 184, 'away after Emancipation.', { fill: CRT.muted, size: 3.7, weight: 'normal' }),

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'NORTHERN FACTORIES, RAILS & FOOD SUSTAINED A WAR OF ATTRITION WHILE "KING COTTON DIPLOMACY" COLLAPSED.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Data bar chart comparing Union versus Confederacy resources in 1861 across Population (71 percent vs 29 percent), Railroad Miles (71 percent vs 29 percent), Industrial Manufactured Output (91 percent vs 9 percent), Food and Grain Acreage (69 percent vs 31 percent), and Raw Cotton production', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 21. Unit 4 — Civil War Casualties: Disease vs. Combat & U.S. Wars Comparison
// ---------------------------------------------------------------------------
function renderCasualtiesChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · DEMOGRAPHY & ATTRITION' : tier === 'standard' ? 'STANDARD · HUMAN COST OF WAR' : 'HONORS · CASUALTIES & DISEASE RATIO';

  const wars = [
    { name: 'CIVIL WAR (1861–65)', val: 620, hi: 750, label: '620k–750k', color: CRT.red },
    { name: 'WORLD WAR II (1941–45)', val: 405, hi: 0, label: '~405,000', color: CRT.cyan },
    { name: 'WORLD WAR I (1917–18)', val: 117, hi: 0, label: '~116,500', color: CRT.cyan },
    { name: 'REVOLUTION (1775–83)', val: 25, hi: 0, label: '~25,000', color: CRT.green },
    { name: 'WAR OF 1812 (1812–15)', val: 15, hi: 0, label: '~15,000', color: CRT.amber },
    { name: 'MEXICAN–AMER. (1846–48)', val: 13.3, hi: 0, label: '~13,280', color: CRT.amber }
  ];

  const maxScale = 760;
  const maxBarW = 104;
  const barStartX = 326;

  const warBars = wars.map((w, i) => {
    const y = 60 + i * 24;
    const baseW = Math.max(4, Math.round((w.val / maxScale) * maxBarW));
    const hiW = w.hi ? Math.round((w.hi / maxScale) * maxBarW) : 0;
    return [
      label(238, y + 10, w.name, { fill: i === 0 ? CRT.red : CRT.muted, size: 4.1, weight: i === 0 ? 'bold' : 'normal' }),
      `<rect x="${barStartX}" y="${y}" width="${baseW}" height="13" rx="2" fill="${w.color}" fill-opacity="0.32" stroke="${w.color}" stroke-width="1"/>`,
      hiW > baseW
        ? `<rect x="${barStartX + baseW}" y="${y}" width="${hiW - baseW}" height="13" rx="1.5" fill="${w.color}" fill-opacity="0.14" stroke="${w.color}" stroke-width="0.9" stroke-dasharray="2 1.5"/>`
        : '',
      label(barStartX + (hiW || baseW) + 5, y + 10, w.label, { fill: w.color, size: 4.1 })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'THE HUMAN COST · CIVIL WAR DEATHS, DISEASE RATIO & U.S. WARS', { fill: CRT.green, size: 8.0 }),
    label(472, 18, tierLabel, { fill: CRT.muted, size: 5.1, anchor: 'end', weight: 'normal' }),

    // Left Panel: Combat vs. Disease (~2:1 ratio) + Union/CSA toll
    `<rect x="12" y="26" width="210" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(20, 40, '1. CIVIL WAR DEATHS (~620k–750k)', { fill: CRT.red, size: 5.0 }),
    label(20, 50, 'UNION ~360,000 · CONFEDERATE ~260,000+', { fill: CRT.muted, size: 3.9, weight: 'normal' }),

    // Disease vs. Combat (~2:1 Ratio)
    label(20, 68, 'CAUSE OF DEATH (~2:1 DISEASE-TO-BATTLE):', { fill: CRT.green, size: 4.3 }),

    // Disease Bar (~66%)
    `<rect x="20" y="76" width="132" height="22" rx="2.5" fill="${CRT.amber}" fill-opacity="0.28" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(26, 89, 'DISEASE & INFECTION (~66%)', { fill: CRT.amber, size: 4.4 }),
    label(158, 89, '~2 OF 3', { fill: CRT.amber, size: 4.5 }),
    label(20, 108, 'Dysentery, typhoid, malaria, pneumonia &', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(20, 116, 'crowded camp water prior to germ theory.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    // Combat Bar (~34%)
    `<rect x="20" y="126" width="68" height="22" rx="2.5" fill="${CRT.red}" fill-opacity="0.30" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(26, 139, 'COMBAT (~34%)', { fill: CRT.red, size: 4.3 }),
    label(94, 139, '~1 OF 3 (BATTLE / WOUNDS)', { fill: CRT.red, size: 4.1 }),
    label(20, 158, 'Rifled muskets + Minié ball (3x effective range)', { fill: CRT.muted, size: 3.8, weight: 'normal' }),
    label(20, 166, 'against Napoleonic linear infantry assaults.', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    // Demographic impact box
    `<rect x="20" y="176" width="194" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-opacity="0.6" stroke-width="0.9"/>`,
    label(117, 188, '~2% OF ENTIRE 1860 U.S. POPULATION DIED', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    label(117, 198, '(EQUIVALENT TO ~7 MILLION AMERICANS TODAY)', { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),

    // Right Panel: Civil War vs. Other Major U.S. Wars
    `<rect x="230" y="26" width="242" height="186" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(238, 40, '2. U.S. MILITARY DEATHS ACROSS MAJOR WARS', { fill: CRT.cyan, size: 4.9 }),
    label(238, 50, 'TRADITIONAL 620K COUNT + 750K CENSUS RE-ESTIMATE', { fill: CRT.muted, size: 3.8, weight: 'normal' }),

    warBars,

    // Footer
    `<rect x="12" y="218" width="460" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 231, 'CIVIL WAR DEATHS (~620K–750K) RIVALED ALL OTHER U.S. WARS FROM 1775 THROUGH WORLD WAR II COMBINED.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Data chart of Civil War casualties (620,000 to 750,000 deaths) breaking down the 2-to-1 disease-versus-combat death ratio alongside a bar chart comparing Civil War deaths against the Revolution, War of 1812, Mexican-American War, World War I, and World War II', body, '0 0 484 246');
}

// ---------------------------------------------------------------------------
// 22. Unit 4 — Thomas Nast "Compromise with the South" (1864) Cartoon Analysis
// ---------------------------------------------------------------------------
function renderCivilWarPoliticalCartoon() {
  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS · "COMPROMISE WITH THE SOUTH" (SEPT. 1864)', { fill: CRT.green, size: 7.9 }),
    label(466, 18, 'PRIMARY SOURCE', { fill: CRT.muted, size: 5.2, anchor: 'end', weight: 'normal' }),

    // Left Lithograph CRT Frame
    `<rect x="14" y="28" width="206" height="182" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(117, 40, "THOMAS NAST · HARPER'S WEEKLY (1864)", { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),

    // Center Union Soldiers' Tombstone
    `<path d="M92 98 Q117 82 142 98 L142 158 L92 158 Z" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
    label(117, 111, 'IN MEMORY', { fill: CRT.muted, size: 4.1, anchor: 'middle' }),
    label(117, 120, 'OF UNION', { fill: CRT.muted, size: 4.1, anchor: 'middle' }),
    label(117, 129, 'HEROES IN A', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(117, 138, '"USELESS WAR"', { fill: CRT.red, size: 4.0, anchor: 'middle' }),

    // Left figure: Defiant Confederate Officer trampling Union grave / Northern scroll
    `<circle cx="58" cy="68" r="8" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    `<path d="M42 80 L74 80 L78 134 L40 134 Z" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(58, 104, 'CSA', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(58, 113, 'VICTOR', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    // Confederate boot on tombstone base & drawn sword
    `<line x1="34" y1="98" x2="24" y2="128" stroke="${CRT.amber}" stroke-width="1.8"/>`,
    label(34, 92, 'SWORD', { fill: CRT.amber, size: 3.7, anchor: 'middle' }),
    `<rect x="64" y="134" width="26" height="10" rx="1.5" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1"/>`,

    // Right figure: Bowed, wounded Union soldier forced to shake hands over grave
    `<circle cx="176" cy="76" r="8" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    `<path d="M160 88 L190 88 L188 138 L162 138 Z" fill="${CRT.cyan}" fill-opacity="0.20" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(175, 109, 'UNION', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    label(175, 118, 'VETERAN', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
    // Crutch (amputee)
    `<line x1="194" y1="96" x2="200" y2="156" stroke="${CRT.amber}" stroke-width="1.6"/>`,

    // Forced Handshake Clasp over the Tombstone
    `<line x1="74" y1="94" x2="112" y2="94" stroke="${CRT.red}" stroke-width="2.0"/>`,
    `<line x1="160" y1="96" x2="122" y2="94" stroke="${CRT.cyan}" stroke-width="2.0"/>`,
    `<circle cx="117" cy="94" r="4.5" fill="${CRT.amber}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(117, 79, 'FORCED HANDSHAKE', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    // Trampled Scrolls & Weeping Columbia / Re-enslavement warning at base
    `<rect x="24" y="162" width="88" height="17" rx="2" fill="${CRT.red}" fill-opacity="0.20" stroke="${CRT.red}" stroke-width="1"/>`,
    label(68, 173, 'UNION & FLAG TRAMPLED', { fill: CRT.red, size: 4.0, anchor: 'middle' }),

    `<rect x="118" y="162" width="90" height="17" rx="2" fill="${CRT.amber}" fill-opacity="0.20" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(163, 173, 'SLAVERY RESTORED', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),

    // Caption Banner
    label(117, 199, '"COMPROMISE WITH THE SOUTH"', { fill: CRT.amber, size: 5.7, anchor: 'middle' }),

    // Top-Right Callout Box: Critique of Copperhead Peace Platform
    `<rect x="228" y="28" width="238" height="87" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(238, 42, '1. TARGET · 1864 "COPPERHEAD" PEACE PLANK', { fill: CRT.red, size: 5.3 }),
    label(238, 54, '• AUGUST 1864 DEMOCRATIC CONVENTION: Peace', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 63, 'Democrats ("Copperheads") declared the war a', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 72, '"failure" and demanded an immediate armistice.', { fill: CRT.amber, size: 4.3 }),
    label(238, 83, '• NAST’S SATIRE: Warned a negotiated truce would', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 92, 'dishonor fallen Union troops, legitimize secession,', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 101, 'and abandon 4M Black Americans + USCT soldiers.', { fill: CRT.red, size: 4.2 }),

    // Bottom-Right Callout Box: Defense of Union Victory & Emancipation
    `<rect x="228" y="123" width="238" height="87" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(238, 137, '2. IMPACT · 1864 ELECTION & EMANCIPATION', { fill: CRT.cyan, size: 5.3 }),
    label(238, 149, '• REPUBLICAN CAMPAIGN PRINT: Circulated in', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 158, 'millions of copies alongside news of Sherman’s', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 167, 'capture of Atlanta (Sept. 2, 1864).', { fill: CRT.amber, size: 4.3 }),
    label(238, 178, '• MANDATE FOR ABOLITION: ~78% of Union soldiers', { fill: CRT.green, size: 4.3 }),
    label(244, 187, 'voted for Lincoln over McClellan, securing total', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(244, 196, 'Union victory and the 13th Amendment (1865).', { fill: CRT.cyan, size: 4.3 }),

    // Footer
    `<rect x="14" y="218" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 231, 'NAST’S 1864 CARTOON RALLIED NORTHERN VOTERS AGAINST APPEASEMENT TO DEFEND UNION VICTORY & FREEDOM.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT political cartoon analysis of Thomas Nasts September 1864 Harpers Weekly print Compromise with the South critiquing Copperhead peace proposals and defending unconditional Union victory and emancipation', body, '0 0 480 248');
}

// ---------------------------------------------------------------------------
// 23. Unit 4 — Horizontal Timeline (1848 → 1865)
// ---------------------------------------------------------------------------
function renderUnit4Timeline() {
  const events = [
    { x: 46, date: '1848', title: 'GUADALUPE HIDALGO', sub: 'MEXICAN CESSION', color: CRT.amber, up: true },
    { x: 118, date: '1854', title: 'KANSAS–NEBRASKA', sub: '36°30′ REPEALED', color: CRT.amber, up: false },
    { x: 190, date: '1857', title: 'DRED SCOTT', sub: 'TERRITORIES OPENED', color: CRT.red, up: true },
    { x: 262, date: '1860', title: 'LINCOLN ELECTED', sub: 'DEEP SOUTH SECEDES', color: CRT.red, up: false },
    { x: 334, date: '1863', title: 'EMANCIPATION', sub: 'GETTYSBURG & VICKS.', color: CRT.cyan, up: true },
    { x: 408, date: '1865', title: 'APPOMATTOX', sub: '& 13TH AMENDMENT', color: CRT.green, up: false }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.5, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 4 TIMELINE · SECTIONAL CRISIS, CIVIL WAR & EMANCIPATION (1848 → 1865)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1848–1860 TERRITORIAL CONQUEST & SLAVERY RULINGS COLLAPSED COMPROMISE AND REALIGNED U.S. PARTIES.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '1861–1865 TRANSFORMED A WAR TO PRESERVE THE UNION INTO CONSTITUTIONAL ABOLITION OF SLAVERY.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 4 from 1848 Treaty of Guadalupe Hidalgo through 1854 Kansas-Nebraska Act, 1857 Dred Scott v. Sandford, 1860 Lincoln Elected and Secession, and 1863 Emancipation Proclamation, Gettysburg, and Vicksburg to 1865 Appomattox and the 13th Amendment', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 24. Unit 5 — 5 Military Reconstruction Districts Map (1867)
// ---------------------------------------------------------------------------
function renderReconDistrictsMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CONSTITUTIONAL & READMISSION' : tier === 'standard' ? 'STANDARD · 5 MILITARY DISTRICTS' : 'HONORS · RECONSTRUCTION ACTS (1867)';

  // Schematic former Confederacy states grouped by Military District (1867)
  const states = [
    { name: 'VA', d: 'D1', x: 320, y: 50, w: 66, h: 32, yr: '1870', color: CRT.cyan },
    { name: 'NC', d: 'D2', x: 326, y: 84, w: 72, h: 28, yr: '1868', color: CRT.green },
    { name: 'SC', d: 'D2', x: 334, y: 114, w: 54, h: 28, yr: '1868', color: CRT.green },
    { name: 'GA', d: 'D3', x: 286, y: 114, w: 46, h: 48, yr: '1870', color: CRT.amber },
    { name: 'FL', d: 'D3', x: 300, y: 164, w: 56, h: 34, yr: '1868', color: CRT.amber },
    { name: 'AL', d: 'D3', x: 242, y: 114, w: 42, h: 48, yr: '1868', color: CRT.amber },
    { name: 'MS', d: 'D4', x: 198, y: 114, w: 42, h: 48, yr: '1870', color: CRT.cyan },
    { name: 'AR', d: 'D4', x: 152, y: 88, w: 44, h: 38, yr: '1868', color: CRT.cyan },
    { name: 'LA', d: 'D5', x: 152, y: 128, w: 44, h: 40, yr: '1868', color: CRT.red },
    { name: 'TX', d: 'D5', x: 46, y: 96, w: 102, h: 78, yr: '1870', color: CRT.red },
    { name: 'TN', d: 'EX', x: 214, y: 74, w: 104, h: 26, yr: '1866', color: CRT.muted }
  ];

  const stateRects = states.map((s) => {
    const isExempt = s.d === 'EX';
    return [
      `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="3" fill="${s.color}" fill-opacity="${isExempt ? '0.07' : '0.14'}" stroke="${s.color}" stroke-width="${isExempt ? '1' : '1.4'}"${isExempt ? ' stroke-dasharray="3 2"' : ''}/>`,
      label(s.x + s.w / 2, s.y + s.h / 2 - 2, `${s.name}${isExempt ? '' : ' · ' + s.d}`, { fill: s.color, size: 5.5, anchor: 'middle' }),
      label(s.x + s.w / 2, s.y + s.h / 2 + 8, isExempt ? 'READMIT 1866' : `READMIT ${s.yr}`, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const legend = [
    { code: 'DIST 1', desc: 'VA (Gen. Schofield) · 1870', color: CRT.cyan, y: 54 },
    { code: 'DIST 2', desc: 'NC, SC (Gen. Sickles) · 1868', color: CRT.green, y: 72 },
    { code: 'DIST 3', desc: 'GA, AL, FL (Gen. Pope) · 68/70', color: CRT.amber, y: 90 },
    { code: 'DIST 4', desc: 'MS, AR (Gen. Ord) · 1868/70', color: CRT.cyan, y: 108 },
    { code: 'DIST 5', desc: 'TX, LA (Gen. Sheridan) · 68/70', color: CRT.red, y: 126 },
    { code: 'EXEMPT', desc: 'TN (Ratified 14th in 1866)', color: CRT.muted, y: 144 }
  ].map((item) => [
    `<rect x="16" y="${item.y - 7}" width="7" height="7" rx="1" fill="${item.color}" fill-opacity="0.35" stroke="${item.color}" stroke-width="1"/>`,
    label(27, item.y - 1, item.code, { fill: item.color, size: 4.5 }),
    label(60, item.y - 1, item.desc, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'MILITARY RECONSTRUCTION DISTRICTS (RECONSTRUCTION ACTS, 1867)', { fill: CRT.green, size: 8.2 }),
    label(14, 30, `${tierLabel} · READMISSION REQUIRED NEW CONSTITUTIONS, BLACK MALE SUFFRAGE & 14TH AMEND.`, { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    `<rect x="12" y="40" width="146" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    legend,
    stateRects,
    `<rect x="12" y="204" width="436" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 218, 'CONGRESS DIVIDED 10 UNRECONSTRUCTED STATES INTO 5 MILITARY DISTRICTS; TENNESSEE WAS EXEMPT AFTER RATIFYING THE 14TH.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Map of the 5 Military Reconstruction Districts established by the Reconstruction Acts of 1867 showing state assignments, Tennessee exemption (1866), and state readmission dates (1868-1870)', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 25. Unit 5 — Sharecropping Cycle of Debt Diagram
// ---------------------------------------------------------------------------
function renderSharecroppingDiagram(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CROP-LIEN & PEONAGE' : tier === 'standard' ? 'STANDARD · CYCLE OF DEBT' : 'HONORS · SHARECROPPING SYSTEM';

  const nodes = [
    { x: 18, y: 46, w: 128, h: 48, step: '1. LAND & CABIN', sub: 'Landowner leases plot', sub2: 'for 1/3 to 1/2 of crop', color: CRT.cyan },
    { x: 166, y: 46, w: 128, h: 48, step: '2. CROP-LIEN CREDIT', sub: 'Merchant/planter fronts', sub2: 'tools, seed & food at high %', color: CRT.amber },
    { x: 314, y: 46, w: 128, h: 48, step: '3. HARVEST & SALE', sub: 'Cotton prices fall;', sub2: 'books kept by owner', color: CRT.green },
    { x: 240, y: 126, w: 146, h: 48, step: '4. DEFICIT & DEBT', sub: 'Crop proceeds fail to', sub2: 'cover store & rent debt', color: CRT.red },
    { x: 74, y: 126, w: 146, h: 48, step: '5. BOUND TO LAND', sub: 'Law bars leaving while', sub2: 'owing balance — repeat', color: CRT.red }
  ];

  const boxes = nodes.map((n) => [
    `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="4" fill="${CRT.panel}" stroke="${n.color}" stroke-width="1.3"/>`,
    label(n.x + n.w / 2, n.y + 15, n.step, { fill: n.color, size: 5.5, anchor: 'middle' }),
    label(n.x + n.w / 2, n.y + 28, n.sub, { fill: CRT.green, size: 4.5, anchor: 'middle', weight: 'normal' }),
    label(n.x + n.w / 2, n.y + 39, n.sub2, { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const arrows = [
    arrow(148, 70, 164, 70, CRT.cyan, 1.8),
    arrow(296, 70, 312, 70, CRT.amber, 1.8),
    arrow(378, 96, 336, 124, CRT.red, 1.8),
    arrow(238, 150, 222, 150, CRT.red, 1.8),
    arrow(96, 124, 72, 96, CRT.red, 1.8, true)
  ].join('');

  const body = [
    label(14, 18, 'THE CYCLE OF DEBT IN POSTBELLUM SHARECROPPING', { fill: CRT.green, size: 8.5 }),
    label(14, 30, `${tierLabel} · ECONOMIC DEPENDENCY REPLACED PLANTATION SLAVERY WITHOUT LAND REFORM`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    boxes,
    arrows,
    `<rect x="14" y="188" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 202, 'WITHOUT "40 ACRES AND A MULE," FREEDPEOPLE & POOR WHITES WERE TRAPPED IN PERPETUAL CROP-LIEN DEBT.', { fill: CRT.muted, size: 4.5, weight: 'normal' })
  ].join('');

  return frame('Flow diagram illustrating the cycle of debt in post-Civil War sharecropping from land lease and crop-lien credit to falling cotton prices, deficit settlement, and legal debt bondage', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 26. Unit 5 — Thomas Nast, "The Union as It Was" (1874) Cartoon Analysis
// ---------------------------------------------------------------------------
function renderNastUnionCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · HARPER’S WEEKLY ICONOGRAPHY' : tier === 'standard' ? 'STANDARD · CARTOON ANALYSIS' : 'HONORS · RECONSTRUCTION BACKLASH';

  const callouts = [
    { x: 256, y: 48, title: '1. PARAMILITARY ALLIANCE', line1: 'KKK figure & White League', line2: 'shake hands over a shield', color: CRT.red },
    { x: 256, y: 96, title: '2. "WORSE THAN SLAVERY"', line1: 'Black family beneath skull;', line2: 'schoolhouse burned behind', color: CRT.amber },
    { x: 256, y: 144, title: '3. IRONIC TITLE', line1: '"The Union as It Was" mocks', line2: 'Redeemers’ return to terror', color: CRT.cyan }
  ].map((c) => [
    `<rect x="${c.x}" y="${c.y}" width="210" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(c.x + 8, c.y + 13, c.title, { fill: c.color, size: 5.2 }),
    label(c.x + 8, c.y + 24, c.line1, { fill: CRT.green, size: 4.5, weight: 'normal' }),
    label(c.x + 8, c.y + 34, c.line2, { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON ANALYSIS: THOMAS NAST, "THE UNION AS IT WAS" (1874)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · HARPER’S WEEKLY (OCT. 24, 1874)`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Left CRT frame representing the 1874 print composition
    `<rect x="14" y="42" width="228" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(128, 57, '"THE UNION AS IT WAS"', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    // Shield in center
    `<path d="M98 70 L158 70 L158 122 L128 144 L98 122 Z" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(128, 86, 'LOST CAUSE', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    label(128, 96, 'WORSE THAN', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(128, 106, 'SLAVERY', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    // Left & right figures (KKK / White League handshake)
    `<rect x="26" y="72" width="60" height="52" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(56, 94, 'KKK', { fill: CRT.red, size: 6.5, anchor: 'middle' }),
    label(56, 106, 'TERROR', { fill: CRT.muted, size: 4.3, anchor: 'middle', weight: 'normal' }),
    `<rect x="170" y="72" width="60" height="52" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(200, 94, 'WHITE', { fill: CRT.red, size: 5.5, anchor: 'middle' }),
    label(200, 104, 'LEAGUE', { fill: CRT.red, size: 5.5, anchor: 'middle' }),
    arrow(88, 82, 106, 82, CRT.red, 1.5),
    arrow(168, 82, 150, 82, CRT.red, 1.5),
    // Bottom vignette inside print: family + burned schoolhouse
    `<rect x="26" y="152" width="204" height="42" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(128, 166, 'FREED FAMILY UNDER THREAT', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(128, 178, 'BURNED SCHOOLHOUSE · LYNCHING · VOTER SUPPRESSION', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(128, 189, '[1874 CONGRESSIONAL ELECTIONS]', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    // Right callout cards
    callouts,
    arrow(242, 68, 254, 68, CRT.red, 1.3),
    arrow(242, 116, 254, 116, CRT.amber, 1.3),
    arrow(242, 164, 254, 164, CRT.cyan, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'NAST WARNED NORTHERNERS THAT RETREATING FROM RECONSTRUCTION MEANT ABANDONING BLACK CITIZENS TO PARAMILITARY RULE.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of Thomas Nasts October 1874 Harpers Weekly political cartoon The Union as It Was depicting the KKK and White League shaking hands above a threatened freed family and burned schoolhouse', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 27. Unit 5 — Mississippi Black Male Voter Registration Drop Chart
// ---------------------------------------------------------------------------
function renderVoterDropChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · MISSISSIPPI PLAN & WILLIAMS (1898)' : 'HONORS · DISENFRANCHISEMENT IMPACT';

  const bars = [
    { label: '1867–1875', sub: 'RECONSTRUCTION', pct: 90, note: '~90% REGISTERED', color: CRT.green, x: 54 },
    { label: '1880s', sub: 'INTIMIDATION & FRAUD', pct: 45, note: 'SHARP DECLINE', color: CRT.amber, x: 186 },
    { label: '1892', sub: 'POST-1890 CONST.', pct: 6, note: '~6% REGISTERED', color: CRT.red, x: 318 }
  ];

  const baseY = 166;
  const maxH = 112;
  const barEls = bars.map((b) => {
    const h = Math.max(6, Math.round((b.pct / 100) * maxH));
    const y = baseY - h;
    return [
      `<rect x="${b.x}" y="${y}" width="84" height="${h}" rx="2" fill="${b.color}" fill-opacity="0.28" stroke="${b.color}" stroke-width="1.5"/>`,
      label(b.x + 42, y - 6, b.note, { fill: b.color, size: 5.4, anchor: 'middle' }),
      label(b.x + 42, baseY + 13, b.label, { fill: CRT.green, size: 5.5, anchor: 'middle' }),
      label(b.x + 42, baseY + 23, b.sub, { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'BLACK MALE VOTER REGISTRATION IN MISSISSIPPI (1867–1892)', { fill: CRT.green, size: 8.3 }),
    label(14, 30, `${tierLabel} · POLL TAXES, LITERACY TESTS & UNDERSTANDING CLAUSES`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<line x1="36" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="36" y1="46" x2="36" y2="${baseY}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    ...[0, 25, 50, 75, 100].map((tick) => {
      const ty = baseY - Math.round((tick / 100) * maxH);
      return [
        `<line x1="36" y1="${ty}" x2="438" y2="${ty}" stroke="${CRT.green}" stroke-opacity="0.12" stroke-width="0.9"/>`,
        label(32, ty + 3, `${tick}%`, { fill: CRT.muted, size: 4.5, anchor: 'end', weight: 'normal' })
      ].join('');
    }),
    barEls,
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'MISSISSIPPI’S 1890 CONSTITUTION EVADED THE 15TH AMENDMENT VIA RACE-NEUTRAL TESTS — LATER UPHELD IN WILLIAMS (1898).', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Bar chart showing Black male voter registration in Mississippi dropping from roughly 90 percent during Reconstruction (1867-1875) to roughly 6 percent by 1892 following the Mississippi Plan of 1890', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 28. Unit 5 — Reconstruction Plans Comparison Matrix
// ---------------------------------------------------------------------------
function renderReconPlansMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CONSTITUTIONAL & SUFFRAGE STAKES' : 'HONORS · THREE RECONSTRUCTION VISIONS';

  const cols = [
    {
      title: 'LINCOLN (10% PLAN)',
      color: CRT.cyan,
      x: 14,
      rows: [
        '• 10% of 1860 voters swear',
        '  loyalty + accept 13th Amend.',
        '• Rapid pardon for most',
        '  Confederates (not leaders)',
        '• No broad Black suffrage',
        '  mandated (limited to few)'
      ]
    },
    {
      title: 'JOHNSON (PRESIDENTIAL)',
      color: CRT.amber,
      x: 162,
      rows: [
        '• Pardoned planter elite',
        '  personally by petition',
        '• Required 13th Amend. &',
        '  repudiation of CSA debt',
        '• Permitted Black Codes;',
        '  vetoed Freedmen’s Bureau'
      ]
    },
    {
      title: 'RADICAL REPUBLICANS',
      color: CRT.green,
      x: 310,
      rows: [
        '• 1867 Reconstruction Acts:',
        '  5 military districts',
        '• Required 14th & 15th',
        '  Amendments + new state',
        '  constitutions',
        '• Impeached Johnson (1868)'
      ]
    }
  ];

  const colBlocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="136" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="136" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 68, 56, c.title, { fill: c.color, size: 5.2, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 8, 80 + i * 16, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.3, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'COMPARING RECONSTRUCTION PLANS (1863–1868)', { fill: CRT.green, size: 8.5 }),
    label(14, 30, `${tierLabel} · EXECUTIVE LENIENCY VS. CONGRESSIONAL TRANSFORMATION`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    colBlocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'CONGRESS OVERRODE JOHNSON’S VETOES TO ENACT THE 14TH & 15TH AMENDMENTS AND ENFORCE MULTIRACIAL DEMOCRACY.', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Lincolns 10 Percent Plan, Andrew Johnsons Presidential Reconstruction, and Radical Republicans Congressional Reconstruction Plan', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 29. Unit 5 — Horizontal Timeline (1865 → 1896)
// ---------------------------------------------------------------------------
function renderUnit5Timeline() {
  const events = [
    { x: 54, date: '1865', title: '13TH AMENDMENT', sub: 'SLAVERY ABOLISHED', color: CRT.green, up: true },
    { x: 142, date: '1868', title: '14TH AMENDMENT', sub: 'BIRTHRIGHT CITIZENSHIP', color: CRT.cyan, up: false },
    { x: 230, date: '1870', title: '15TH AMENDMENT', sub: 'BLACK MALE SUFFRAGE', color: CRT.cyan, up: true },
    { x: 318, date: '1877', title: 'COMPROMISE 1877', sub: 'TROOPS WITHDRAWN', color: CRT.amber, up: false },
    { x: 406, date: '1896', title: 'PLESSY V. FERGUSON', sub: '"SEPARATE BUT EQUAL"', color: CRT.red, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.5, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 5 TIMELINE · RECONSTRUCTION & THE RISE OF JIM CROW (1865 → 1896)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1865–1870 RECONSTRUCTION AMENDMENTS EXPANDED CONSTITUTIONAL FREEDOM AND MULTIRACIAL VOTING.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '1877–1896 REDEMPTION, VIOLENCE & SUPREME COURT RULINGS ENTRENCHED DISENFRANCHISEMENT AND JIM CROW.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 5 from the 1865 13th Amendment, 1868 14th Amendment, and 1870 15th Amendment through the 1877 Compromise of 1877 to 1896 Plessy v. Ferguson', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 30. Unit 6 — Joseph Keppler, "The Bosses of the Senate" (1889) Cartoon
// ---------------------------------------------------------------------------
function renderMonopolyCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CORPORATE CONSOLIDATION & PUCK SATIRE' : tier === 'standard' ? 'STANDARD · MONOPOLIES & POLITICS' : 'HONORS · THE BOSSES OF THE SENATE (1889)';

  const trusts = [
    { x: 24, w: 38, title: 'STEEL', sub: 'TRUST', color: CRT.amber },
    { x: 68, w: 42, title: 'OIL', sub: 'TRUST', color: CRT.red },
    { x: 116, w: 40, title: 'SUGAR', sub: 'TRUST', color: CRT.amber },
    { x: 162, w: 42, title: 'COAL', sub: 'TRUST', color: CRT.red },
    { x: 210, w: 38, title: 'R.R.', sub: 'TRUST', color: CRT.amber }
  ].map((t) => [
    `<rect x="${t.x}" y="54" width="${t.w}" height="62" rx="8" fill="${t.color}" fill-opacity="0.18" stroke="${t.color}" stroke-width="1.4"/>`,
    `<circle cx="${t.x + t.w / 2}" cy="64" r="7" fill="${CRT.bg}" stroke="${t.color}" stroke-width="1.2"/>`,
    label(t.x + t.w / 2, 84, t.title, { fill: t.color, size: 5.5, anchor: 'middle' }),
    label(t.x + t.w / 2, 95, t.sub, { fill: CRT.green, size: 4.5, anchor: 'middle' }),
    label(t.x + t.w / 2, 108, '$$$', { fill: CRT.amber, size: 5.0, anchor: 'middle' })
  ].join('')).join('');

  const senators = [36, 72, 108, 144, 180, 216].map((sx) => [
    `<rect x="${sx}" y="142" width="22" height="22" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(sx + 11, 155, 'SEN', { fill: CRT.cyan, size: 4.1, anchor: 'middle' })
  ].join('')).join('');

  const callouts = [
    { y: 46, title: '1. GIANT MONEYBAG TRUSTS', line1: 'Oversized monopolies loom', line2: 'over the Senate floor', color: CRT.red },
    { y: 94, title: '2. TINY SENATORS', line1: 'Lawmakers look back toward', line2: 'the trusts for approval', color: CRT.cyan },
    { y: 142, title: '3. CLOSED PEOPLE’S DOOR', line1: '"People’s Entrance" is', line2: 'bolted shut (vs. Monopolists)', color: CRT.amber }
  ].map((c) => [
    `<rect x="266" y="${c.y}" width="200" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(274, c.y + 13, c.title, { fill: c.color, size: 5.1 }),
    label(274, c.y + 24, c.line1, { fill: CRT.green, size: 4.4, weight: 'normal' }),
    label(274, c.y + 34, c.line2, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON: JOSEPH KEPPLER, "THE BOSSES OF THE SENATE" (1889)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · PUCK MAGAZINE (JAN. 23, 1889)`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="242" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(135, 50, 'ENTRANCE FOR MONOPOLISTS: OPEN', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    trusts,
    `<line x1="22" y1="126" x2="248" y2="126" stroke="${CRT.greenDim}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(135, 136, 'U.S. SENATE CHAMBER', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    senators,
    `<rect x="28" y="174" width="214" height="22" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(135, 188, 'PEOPLE’S ENTRANCE: CLOSED & LOCKED', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    callouts,
    arrow(256, 68, 264, 68, CRT.red, 1.3),
    arrow(256, 114, 264, 114, CRT.cyan, 1.3),
    arrow(256, 162, 264, 162, CRT.amber, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'KEPPLER SATIRIZED HOW CORPORATE TRUSTS BOUGHT SENATE INFLUENCE, FUELING DEMANDS FOR THE SHERMAN ANTITRUST ACT (1890).', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of Joseph Kepplers 1889 Puck political cartoon The Bosses of the Senate showing oversized trust figures looming over tiny senators while the Peoples Entrance is closed', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 31. Unit 6 — "Old" vs. "New" Immigration Waves Chart (1860–1900)
// ---------------------------------------------------------------------------
function renderImmigrationChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · PUSH-PULL FACTORS & EXCLUSION' : tier === 'standard' ? 'STANDARD · IMMIGRATION SHIFT' : 'HONORS · "OLD" VS. "NEW" IMMIGRATION';

  const decades = [
    { x: 58, yr: '1860s', oldPct: 92, newPct: 8 },
    { x: 152, yr: '1870s', oldPct: 84, newPct: 16 },
    { x: 246, yr: '1880s', oldPct: 72, newPct: 28 },
    { x: 340, yr: '1890s', oldPct: 45, newPct: 55 }
  ];

  const baseY = 166;
  const maxH = 108;
  const bars = decades.map((d) => {
    const hOld = Math.round((d.oldPct / 100) * maxH);
    const hNew = Math.round((d.newPct / 100) * maxH);
    return [
      `<rect x="${d.x}" y="${baseY - hOld}" width="28" height="${hOld}" rx="2" fill="${CRT.cyan}" fill-opacity="0.28" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
      label(d.x + 14, baseY - hOld - 4, `${d.oldPct}%`, { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
      `<rect x="${d.x + 32}" y="${baseY - hNew}" width="28" height="${hNew}" rx="2" fill="${CRT.amber}" fill-opacity="0.28" stroke="${CRT.amber}" stroke-width="1.3"/>`,
      label(d.x + 46, baseY - hNew - 4, `${d.newPct}%`, { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
      label(d.x + 30, baseY + 13, d.yr, { fill: CRT.green, size: 5.5, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, '"OLD" VS. "NEW" IMMIGRATION WAVES TO THE UNITED STATES (1860–1900)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel} · ELLIS ISLAND (1892) & ANGEL ISLAND · CHINESE EXCLUSION ACT (1882)`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    // Legend
    `<rect x="196" y="40" width="8" height="8" rx="1" fill="${CRT.cyan}" fill-opacity="0.35" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(208, 47, '"OLD" (N. & W. EUROPE)', { fill: CRT.cyan, size: 4.6 }),
    `<rect x="316" y="40" width="8" height="8" rx="1" fill="${CRT.amber}" fill-opacity="0.35" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(328, 47, '"NEW" (S. & E. EUROPE / ASIA)', { fill: CRT.amber, size: 4.6 }),
    `<line x1="36" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="36" y1="54" x2="36" y2="${baseY}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    ...[0, 25, 50, 75, 100].map((tick) => {
      const ty = baseY - Math.round((tick / 100) * maxH);
      return [
        `<line x1="36" y1="${ty}" x2="438" y2="${ty}" stroke="${CRT.green}" stroke-opacity="0.12" stroke-width="0.9"/>`,
        label(32, ty + 3, `${tick}%`, { fill: CRT.muted, size: 4.4, anchor: 'end', weight: 'normal' })
      ].join('');
    }),
    bars,
    `<rect x="14" y="192" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 207, 'BY THE 1890S, "NEW" IMMIGRANTS FROM SOUTHERN & EASTERN EUROPE SURPASSED "OLD" IMMIGRATION, FUELING NATIVISM & REFORM.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart comparing Old Immigration from Northern and Western Europe with New Immigration from Southern and Eastern Europe and Asia from the 1860s through the 1890s', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 32. Unit 6 — The American West, Railroads & Indigenous Resistance Map
// ---------------------------------------------------------------------------
function renderWestReservationsMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · FRONTIER THESIS & RESERVATION SHRINKAGE' : tier === 'standard' ? 'STANDARD · RAILROADS & CONFLICTS' : 'HONORS · WESTWARD EXPANSION & RESISTANCE';

  const body = [
    label(14, 18, 'THE AMERICAN WEST: RAILROADS, RESERVATIONS & INDIGENOUS RESISTANCE', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · 1862–1890`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Schematic Western US frame
    `<rect x="14" y="42" width="432" height="148" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Transcontinental Railroads
    `<path d="M28 118 Q130 112 214 114 T430 108" fill="none" stroke="${CRT.cyan}" stroke-width="2"/>`,
    label(214, 108, 'PROMONTORY POINT (1869) · FIRST TRANSCONTINENTAL RR', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    `<path d="M28 66 Q160 64 290 70 T430 74" fill="none" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    label(360, 64, 'NORTHERN PACIFIC RR', { fill: CRT.cyan, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<path d="M36 164 Q180 166 320 156 T430 148" fill="none" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    label(355, 168, 'SOUTHERN PACIFIC RR', { fill: CRT.cyan, size: 4.0, anchor: 'middle', weight: 'normal' }),
    // Reservation zones
    `<rect x="186" y="76" width="76" height="24" rx="3" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(224, 91, 'GREAT SIOUX RES.', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    `<rect x="276" y="128" width="76" height="24" rx="3" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(314, 143, 'INDIAN TERRITORY', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    // Nez Perce route
    arrow(62, 68, 164, 60, CRT.green, 1.5, true),
    label(112, 56, 'NEZ PERCE FLIGHT (1877)', { fill: CRT.green, size: 4.1, anchor: 'middle' }),
    // Major battle/massacre markers
    `<circle cx="192" cy="70" r="4" fill="${CRT.red}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(192, 62, 'LITTLE BIGHORN (1876)', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    `<circle cx="268" cy="96" r="4" fill="${CRT.red}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(320, 98, 'WOUNDED KNEE (1890)', { fill: CRT.red, size: 4.4, anchor: 'start' }),
    `<circle cx="42" cy="118" r="3.5" fill="${CRT.cyan}"/>`,
    label(44, 130, 'SACRAMENTO', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    `<circle cx="422" cy="108" r="3.5" fill="${CRT.cyan}"/>`,
    label(420, 120, 'OMAHA / EAST', { fill: CRT.muted, size: 4.0, anchor: 'end', weight: 'normal' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'RAILROADS, BISON DESTRUCTION, THE DAWES ACT (1887) & CARLISLE SCHOOLS DISPOSSESSED PLAINS & WESTERN NATIONS.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Map of the American West showing transcontinental railroads, Native American reservations, the Nez Perce flight (1877), Battle of Little Bighorn (1876), and Wounded Knee Massacre (1890)', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 33. Unit 6 — Knights of Labor vs. AFL & Major Strikes Matrix
// ---------------------------------------------------------------------------
function renderUnionStrikesMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CRAFT VS. INDUSTRIAL UNIONISM' : 'HONORS · LABOR UNIONS & MAJOR STRIKES';

  const topCards = [
    {
      x: 14,
      title: 'KNIGHTS OF LABOR (1869)',
      color: CRT.amber,
      lines: [
        '• Leader: Terence Powderly',
        '• All workers (skilled/unskilled, women, Black)',
        '• Goal: 8-hr day, end child labor, cooperatives',
        '• Declined after 1886 Haymarket backlash'
      ]
    },
    {
      x: 236,
      title: 'AMERICAN FEDERATION OF LABOR (1886)',
      color: CRT.green,
      lines: [
        '• Leader: Samuel Gompers',
        '• Craft unionism (skilled trade workers only)',
        '• "Bread-and-butter": wages, hours, conditions',
        '• Survived via collective bargaining & strikes'
      ]
    }
  ].map((c) => [
    `<rect x="${c.x}" y="40" width="210" height="72" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.2"/>`,
    label(c.x + 10, 54, c.title, { fill: c.color, size: 5.2 }),
    ...c.lines.map((ln, idx) => label(c.x + 10, 68 + idx * 11, ln, { fill: idx % 2 === 0 ? CRT.green : CRT.muted, size: 4.2, weight: 'normal' }))
  ].join('')).join('');

  const strikes = [
    { x: 14, yr: '1877', name: 'GREAT RR STRIKE', note: 'Federal troops sent', color: CRT.red },
    { x: 124, yr: '1886', name: 'HAYMARKET AFFAIR', note: 'Bombing; anti-union wave', color: CRT.red },
    { x: 234, yr: '1892', name: 'HOMESTEAD STRIKE', note: 'Carnegie Steel; Pinkertons', color: CRT.amber },
    { x: 344, yr: '1894', name: 'PULLMAN STRIKE', note: 'Debs jailed; court injunction', color: CRT.red }
  ].map((s) => [
    `<rect x="${s.x}" y="124" width="102" height="58" rx="4" fill="${CRT.panel}" stroke="${s.color}" stroke-width="1.1"/>`,
    label(s.x + 51, 138, s.yr, { fill: s.color, size: 5.8, anchor: 'middle' }),
    label(s.x + 51, 152, s.name, { fill: CRT.green, size: 4.4, anchor: 'middle' }),
    label(s.x + 51, 166, s.note, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'GILDED AGE LABOR UNIONS & MAJOR STRIKES (1877–1894)', { fill: CRT.green, size: 8.3 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    topCards,
    strikes,
    `<rect x="14" y="192" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 206, 'FEDERAL TROOPS, PINKERTONS & COURT INJUNCTIONS REPEATEDLY SIDED WITH EMPLOYERS AGAINST STRIKING WORKERS.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of the Knights of Labor and American Federation of Labor alongside four major Gilded Age strikes: 1877 Great Railroad Strike, 1886 Haymarket Affair, 1892 Homestead Strike, and 1894 Pullman Strike', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 34. Unit 6 — Election of 1896 Electoral Map
// ---------------------------------------------------------------------------
function render1896ElectionMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · REALIGNMENT & COALITIONS' : 'HONORS · INDUSTRIAL NORTH VS. AGRARIAN SOUTH/WEST';

  const body = [
    label(14, 18, 'PRESIDENTIAL ELECTION OF 1896: McKINLEY (271) VS. BRYAN (176)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · GOLD STANDARD VS. FREE SILVER`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Schematic US split into West, Plains/South, Midwest/Northeast
    `<rect x="14" y="44" width="290" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Bryan West + South
    `<rect x="24" y="54" width="136" height="80" rx="3" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(92, 86, 'WEST & ROCKIES', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(92, 98, 'SILVER MINERS + FARMERS', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(92, 110, 'BRYAN (DEM / POP)', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    `<rect x="166" y="122" width="128" height="54" rx="3" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(230, 144, 'SOLID SOUTH', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(230, 156, 'AGRARIAN COTTON BELT', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(230, 168, 'BRYAN (DEM / POP)', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    // McKinley North & East + Pacific Coast
    `<rect x="166" y="54" width="128" height="62" rx="3" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(230, 78, 'MIDWEST & NORTHEAST', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    label(230, 90, 'CITIES, FACTORIES & BANKS', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(230, 102, 'McKINLEY (REP · GOLD)', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    `<rect x="24" y="140" width="136" height="36" rx="3" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(92, 156, 'CA & OR · McKINLEY', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(92, 168, 'PORT & RAIL HUBS', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Right tally panel
    `<rect x="314" y="44" width="132" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(380, 62, 'ELECTORAL TALLY', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    label(324, 84, 'McKINLEY (R): 271 EV', { fill: CRT.cyan, size: 5.2 }),
    label(324, 96, '51.0% Popular Vote', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(324, 118, 'BRYAN (D/P): 176 EV', { fill: CRT.amber, size: 5.2 }),
    label(324, 130, '46.7% Popular Vote', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(324, 154, 'TURNOUT: ~79%', { fill: CRT.green, size: 4.8 }),
    label(324, 166, 'Urban-Industrial GOP', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(324, 176, 'dominance until 1932', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'McKINLEY’S VICTORY LOCKED IN THE GOLD STANDARD AND REPUBLICAN REALIGNMENT; POPULISM FADED AS A THIRD PARTY.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Schematic electoral map of the 1896 presidential election contrasting William McKinleys industrial North, Midwest, and Pacific Coast victory (271 electoral votes) with William Jennings Bryans agrarian South and Rockies coalition (176 electoral votes)', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 35. Unit 6 — Horizontal Timeline (1869 → 1896)
// ---------------------------------------------------------------------------
function renderUnit6Timeline() {
  const events = [
    { x: 40, date: '1869', title: 'TRANSCONT. RR', sub: 'PROMONTORY PT.', color: CRT.cyan, up: true },
    { x: 102, date: '1877', title: 'GREAT RR STRIKE', sub: 'LABOR CLASH', color: CRT.red, up: false },
    { x: 164, date: '1882', title: 'CHINESE EXCL.', sub: 'IMMIGRATION BAN', color: CRT.amber, up: true },
    { x: 226, date: '1886', title: 'HAYMARKET / AFL', sub: 'UNION SHIFT', color: CRT.red, up: false },
    { x: 288, date: '1887', title: 'DAWES & ICA', sub: 'WEST & RAILWAYS', color: CRT.amber, up: true },
    { x: 350, date: '1890', title: 'SHERMAN / KNEE', sub: 'TRUSTS & PLAINS', color: CRT.red, up: false },
    { x: 414, date: '1896', title: 'CROSS OF GOLD', sub: '1896 ELECTION', color: CRT.green, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.2, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 6 TIMELINE · THE GILDED AGE & INDUSTRIAL AMERICA (1869 → 1896)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1869–1890 RAPID INDUSTRIALIZATION & RAILROADS DROVE URBAN GROWTH, LABOR STRIKES & INDIGENOUS DISPOSSESSION.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1887–1896 EARLY FEDERAL REGULATION & THE POPULIST REVOLT TESTED CORPORATE POWER THROUGH THE 1896 REALIGNMENT.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 6 from the 1869 Transcontinental Railroad through 1877 Great Railroad Strike, 1882 Chinese Exclusion Act, 1886 Haymarket Affair, 1887 Dawes Act and Interstate Commerce Act, and 1890 Sherman Antitrust Act and Wounded Knee to 1896 Cross of Gold', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 36. Unit 7 — U.S. Imperialism: Pacific & Caribbean Map (1898–1914)
// ---------------------------------------------------------------------------
function renderImperialismMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · INSULAR CASES & SEA POWER' : tier === 'standard' ? 'STANDARD · OVERSEAS EXPANSION' : 'HONORS · PACIFIC & CARIBBEAN EMPIRE';

  const nodes = [
    { x: 56, y: 84, w: 68, h: 34, title: 'CHINA', sub: 'OPEN DOOR (1899)', color: CRT.amber },
    { x: 74, y: 136, w: 72, h: 34, title: 'PHILIPPINES', sub: '1898 · WAR 1899–02', color: CRT.red },
    { x: 162, y: 122, w: 54, h: 30, title: 'GUAM', sub: '1898 CESSION', color: CRT.cyan },
    { x: 224, y: 94, w: 64, h: 32, title: 'HAWAII', sub: 'ANNEXED 1898', color: CRT.cyan },
    { x: 324, y: 112, w: 56, h: 30, title: 'CUBA', sub: 'PLATT AMEND.', color: CRT.amber },
    { x: 388, y: 112, w: 56, h: 30, title: 'PUERTO RICO', sub: '1898 CESSION', color: CRT.cyan },
    { x: 344, y: 156, w: 86, h: 30, title: 'PANAMA CANAL', sub: 'OPENED 1914', color: CRT.green }
  ];

  const boxes = nodes.map((n) => [
    `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="3" fill="${CRT.bg}" stroke="${n.color}" stroke-width="1.2"/>`,
    label(n.x + n.w / 2, n.y + 14, n.title, { fill: n.color, size: 5.0, anchor: 'middle' }),
    label(n.x + n.w / 2, n.y + 25, n.sub, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'U.S. IMPERIALISM: PACIFIC & CARIBBEAN EXPANSION (1898–1914)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · COALING STATIONS, TRADE & STRATEGIC CANALS`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="152" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // US Mainland anchor
    `<rect x="304" y="54" width="128" height="38" rx="3" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(368, 70, 'UNITED STATES', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    label(368, 82, 'MAHAN SEA POWER & TRADE', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    // Shipping / strategic arrows
    arrow(304, 76, 290, 102, CRT.cyan, 1.4),
    arrow(224, 110, 218, 130, CRT.cyan, 1.4),
    arrow(162, 138, 148, 148, CRT.red, 1.4),
    arrow(146, 136, 126, 102, CRT.amber, 1.4, true),
    arrow(352, 94, 352, 110, CRT.amber, 1.4),
    arrow(388, 94, 412, 110, CRT.cyan, 1.4),
    arrow(388, 144, 388, 154, CRT.green, 1.4),
    boxes,
    label(134, 62, 'PACIFIC OCEAN', { fill: CRT.muted, size: 5.0, anchor: 'middle', opacity: 0.7 }),
    label(416, 178, 'CARIBBEAN', { fill: CRT.muted, size: 4.4, anchor: 'middle', opacity: 0.7 }),
    `<rect x="14" y="200" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 214, '1898–1914 TURNED THE U.S. INTO A TWO-OCEAN EMPIRE, SPARKING DEBATES OVER SOVEREIGNTY & SELF-DETERMINATION.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of U.S. overseas expansion in the Pacific and Caribbean from 1898 to 1914 showing Hawaii, Guam, the Philippines, Open Door spheres in China, Cuba under the Platt Amendment, Puerto Rico, and the Panama Canal', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 37. Unit 7 — Progressive Era Amendments Matrix (16th–19th)
// ---------------------------------------------------------------------------
function renderProgressiveAmendmentsMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CONSTITUTIONAL EXPANSION & LIMITS' : tier === 'standard' ? 'STANDARD · 4 PROGRESSIVE AMENDMENTS' : 'HONORS · 16TH–19TH AMENDMENTS';

  const cards = [
    {
      x: 14, y: 42, num: '16TH (1913)', title: 'FEDERAL INCOME TAX', color: CRT.cyan,
      lines: ['• Graduated tax on incomes', '• Offset lower Underwood Tariff', '• Expanded federal revenue']
    },
    {
      x: 236, y: 42, num: '17TH (1913)', title: 'DIRECT SENATOR ELECTIONS', color: CRT.green,
      lines: ['• Voters elect U.S. Senators', '• Replaced state legislatures', '• Curbed party boss/trust deals']
    },
    {
      x: 14, y: 120, num: '18TH (1919)', title: 'PROHIBITION OF ALCOHOL', color: CRT.amber,
      lines: ['• Banned manufacture & sale', '• Backed by WCTU & Anti-Saloon', '• Later repealed by 21st (1933)']
    },
    {
      x: 236, y: 120, num: '19TH (1920)', title: 'WOMEN’S SUFFRAGE', color: CRT.green,
      lines: ['• Barred sex-based vote denial', '• NAWSA + NWP Silent Sentinels', '• Black women still barred in South']
    }
  ];

  const els = cards.map((c) => [
    `<rect x="${c.x}" y="${c.y}" width="210" height="68" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    label(c.x + 10, c.y + 15, `${c.num} · ${c.title}`, { fill: c.color, size: 5.0 }),
    ...c.lines.map((ln, idx) => label(c.x + 10, c.y + 31 + idx * 12, ln, { fill: idx === 2 ? CRT.muted : CRT.green, size: 4.3, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'PROGRESSIVE ERA CONSTITUTIONAL AMENDMENTS (1913–1920)', { fill: CRT.green, size: 8.2 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    els,
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'FOUR AMENDMENTS IN SEVEN YEARS EXPANDED TAXATION, DEMOCRACY & MORAL REFORM—YET JIM CROW DISENFRANCHISEMENT PERSISTED.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Four-quadrant matrix of the Progressive Era constitutional amendments: 16th Amendment (1913 income tax), 17th Amendment (1913 direct election of senators), 18th Amendment (1919 Prohibition), and 19th Amendment (1920 womens suffrage)', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 38. Unit 7 — Big Stick Cartoon: "The World's Constable" (1905)
// ---------------------------------------------------------------------------
function renderBigStickCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · ROOSEVELT COROLLARY & GUNBOAT DIPLOMACY' : tier === 'standard' ? 'STANDARD · BIG STICK DIPLOMACY' : 'HONORS · "THE WORLD’S CONSTABLE" (1905)';

  const callouts = [
    { y: 46, title: '1. GIANT "BIG STICK"', line1: 'Roosevelt wields a club', line2: 'labeled "The New Diplomacy"', color: CRT.red },
    { y: 94, title: '2. POLICEMAN UNIFORM', line1: 'U.S. acts as "international', line2: 'police power" in Caribbean', color: CRT.amber },
    { y: 142, title: '3. SUPPLICANT NATIONS', line1: 'Latin American & European', line2: 'states crowd around him', color: CRT.cyan }
  ].map((c) => [
    `<rect x="266" y="${c.y}" width="200" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(274, c.y + 13, c.title, { fill: c.color, size: 5.1 }),
    label(274, c.y + 24, c.line1, { fill: CRT.green, size: 4.4, weight: 'normal' }),
    label(274, c.y + 34, c.line2, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON: LOUIS DALRYMPLE, "THE WORLD’S CONSTABLE" (1905)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · JUDGE MAGAZINE (JAN. 1905)`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="242" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(135, 56, 'ROOSEVELT COROLLARY (1904)', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),
    // Central TR Constable figure
    `<rect x="96" y="68" width="78" height="78" rx="4" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(135, 90, 'TEDDY', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    label(135, 104, 'CONSTABLE', { fill: CRT.green, size: 5.0, anchor: 'middle' }),
    label(135, 118, '"SPEAK SOFTLY"', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(135, 132, 'BIG STICK', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    // Left & right regions
    `<rect x="24" y="88" width="62" height="48" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(55, 108, 'EUROPE', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(55, 120, 'DEBT CLAIMS', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="184" y="88" width="62" height="48" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(215, 108, 'LATIN AM.', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(215, 120, 'SOVEREIGNTY', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="28" y="158" width="214" height="36" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(135, 173, 'MONROE DOCTRINE EXTENDED:', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    label(135, 185, 'U.S. INTERVENES TO KEEP EUROPE OUT', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    callouts,
    arrow(256, 68, 264, 68, CRT.red, 1.3),
    arrow(256, 114, 264, 114, CRT.amber, 1.3),
    arrow(256, 162, 264, 162, CRT.cyan, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'THE ROOSEVELT COROLLARY JUSTIFIED REPEATED U.S. INTERVENTIONS IN CUBA, PANAMA, DOMINICAN REPUBLIC & HAITI.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of Louis Dalrymples 1905 political cartoon The Worlds Constable depicting Theodore Roosevelt as an international policeman wielding a Big Stick between Europe and Latin America', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 39. Unit 7 — Election of 1912 Four-Way Split Chart
// ---------------------------------------------------------------------------
function render1912ElectionChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · GOP SPLIT & PROGRESSIVE PEAK' : 'HONORS · FOUR-WAY ELECTION OF 1912';

  const candidates = [
    { x: 40, name: 'WILSON (D)', pop: 41.8, ev: 435, evPct: 81.9, color: CRT.cyan },
    { x: 145, name: 'ROOSEVELT (P)', pop: 27.4, ev: 88, evPct: 16.6, color: CRT.green },
    { x: 250, name: 'TAFT (R)', pop: 23.2, ev: 8, evPct: 1.5, color: CRT.amber },
    { x: 355, name: 'DEBS (SOC)', pop: 6.0, ev: 0, evPct: 0, color: CRT.red }
  ];

  const baseY = 166;
  const maxH = 108;
  const bars = candidates.map((c) => {
    const hPop = Math.max(6, Math.round((c.pop / 100) * maxH));
    const hEv = c.evPct > 0 ? Math.max(4, Math.round((c.evPct / 100) * maxH)) : 2;
    return [
      `<rect x="${c.x}" y="${baseY - hPop}" width="26" height="${hPop}" rx="2" fill="${c.color}" fill-opacity="0.28" stroke="${c.color}" stroke-width="1.3"/>`,
      label(c.x + 13, baseY - hPop - 5, `${c.pop}%`, { fill: c.color, size: 4.3, anchor: 'middle' }),
      `<rect x="${c.x + 30}" y="${baseY - hEv}" width="26" height="${hEv}" rx="2" fill="${c.color}" fill-opacity="0.55" stroke="${c.color}" stroke-width="1.3"/>`,
      label(c.x + 43, baseY - hEv - 5, `${c.ev} EV`, { fill: c.color, size: 4.3, anchor: 'middle' }),
      label(c.x + 28, baseY + 13, c.name, { fill: CRT.green, size: 4.7, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'ELECTION OF 1912: POPULAR VOTE % VS. ELECTORAL VOTES (531 TOTAL)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · NEW FREEDOM VS. NEW NATIONALISM`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="196" y="40" width="8" height="8" rx="1" fill="${CRT.green}" fill-opacity="0.25" stroke="${CRT.green}" stroke-width="1"/>`,
    label(208, 47, 'POPULAR VOTE %', { fill: CRT.green, size: 4.5 }),
    `<rect x="298" y="40" width="8" height="8" rx="1" fill="${CRT.green}" fill-opacity="0.55" stroke="${CRT.green}" stroke-width="1"/>`,
    label(310, 47, 'ELECTORAL VOTE (EV)', { fill: CRT.green, size: 4.5 }),
    `<line x1="36" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<line x1="36" y1="54" x2="36" y2="${baseY}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    ...[0, 25, 50, 75, 100].map((tick) => {
      const ty = baseY - Math.round((tick / 100) * maxH);
      return [
        `<line x1="36" y1="${ty}" x2="438" y2="${ty}" stroke="${CRT.green}" stroke-opacity="0.12" stroke-width="0.9"/>`,
        label(32, ty + 3, `${tick}%`, { fill: CRT.muted, size: 4.4, anchor: 'end', weight: 'normal' })
      ].join('');
    }),
    bars,
    `<rect x="14" y="192" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 207, 'TAFT–ROOSEVELT SPLIT GAVE WILSON AN ELECTORAL LANDSLIDE WITH 41.8% OF THE VOTE; DEBS WON NEARLY 1 MILLION VOTES.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart of the four-way 1912 presidential election comparing popular vote percentages and electoral votes for Woodrow Wilson, Theodore Roosevelt, William Howard Taft, and Eugene V. Debs', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 40. Unit 7 — Progressive Presidents Comparison Matrix
// ---------------------------------------------------------------------------
function renderPresidentsMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · REGULATORY PHILOSOPHY & RACE LIMITS' : 'HONORS · ROOSEVELT, TAFT & WILSON';

  const cols = [
    {
      title: 'ROOSEVELT (SQUARE DEAL)',
      color: CRT.green,
      x: 14,
      rows: [
        '• "Good" vs. "bad" trusts',
        '  (Northern Securities)',
        '• Mediated 1902 Coal Strike',
        '• Meat Inspection & Pure Food',
        '• Conservation & Natl. Parks',
        '• Invited Booker T. Washington'
      ]
    },
    {
      title: 'TAFT (1909–1913)',
      color: CRT.amber,
      x: 162,
      rows: [
        '• Busted ~90 trusts (more',
        '  than Roosevelt, incl. U.S. Steel)',
        '• Payne-Aldrich Tariff split GOP',
        '• Ballinger-Pinchot dispute',
        '• Dollar Diplomacy abroad',
        '• Backed 16th & 17th Amends.'
      ]
    },
    {
      title: 'WILSON (NEW FREEDOM)',
      color: CRT.cyan,
      x: 310,
      rows: [
        '• Attack all monopolies',
        '• Clayton Antitrust & FTC',
        '• Federal Reserve Act (1913)',
        '• Underwood Tariff & 16th Tax',
        '• Keating-Owen Child Labor',
        '• Segregated federal offices'
      ]
    }
  ];

  const colBlocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="136" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="136" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 68, 56, c.title, { fill: c.color, size: 4.9, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 8, 80 + i * 16, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.2, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'PROGRESSIVE PRESIDENTS COMPARISON MATRIX (1901–1917)', { fill: CRT.green, size: 8.3 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    colBlocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'ALL THREE EXPANDED FEDERAL ECONOMIC REGULATION—YET PROGRESSIVE PRESIDENTS LARGELY IGNORED OR EXPANDED SEGREGATION.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Progressive Era presidents Theodore Roosevelt (Square Deal), William Howard Taft, and Woodrow Wilson (New Freedom) across trusts, tariffs, banking, conservation, and civil rights', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 41. Unit 7 — Horizontal Timeline (1898 → 1920)
// ---------------------------------------------------------------------------
function renderUnit7Timeline() {
  const events = [
    { x: 44, date: '1898', title: 'SPAN.-AM. WAR', sub: '& HAWAII ANNEX.', color: CRT.red, up: true },
    { x: 116, date: '1906', title: 'MEAT INSP. ACT', sub: '& PURE FOOD ACT', color: CRT.cyan, up: false },
    { x: 190, date: '1911', title: 'TRIANGLE FIRE', sub: 'LABOR SAFETY LAWS', color: CRT.amber, up: true },
    { x: 264, date: '1913', title: 'FED / 16TH / 17TH', sub: 'TAX & BANKING', color: CRT.green, up: false },
    { x: 338, date: '1914', title: 'PANAMA CANAL', sub: '& CLAYTON / FTC', color: CRT.cyan, up: true },
    { x: 412, date: '1920', title: '19TH AMENDMENT', sub: 'WOMEN’S SUFFRAGE', color: CRT.green, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.4, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.3, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 7 TIMELINE · PROGRESSIVE ERA & U.S. IMPERIALISM (1898 → 1920)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1898–1914 PROPELLED THE U.S. INTO OVERSEAS EMPIRE IN THE PACIFIC AND CARIBBEAN.', { fill: CRT.muted, size: 4.3, weight: 'normal' }),
    label(24, 204, '1906–1920 EXPANDED FEDERAL REGULATION, TAXATION, BANKING, AND WOMEN’S VOTING RIGHTS AT HOME.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 7 from 1898 Hawaii annexation and Spanish-American War through 1906 Meat Inspection Act, 1911 Triangle Shirtwaist Fire, 1913 Federal Reserve and 16th and 17th Amendments, and 1914 Panama Canal to 1920 19th Amendment', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 42. Unit 8 — Western Front & AEF Offensives Map (1917–1918)
// ---------------------------------------------------------------------------
function renderWw1AefMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · AEF BREAKTHROUGH & STALEMATE' : tier === 'standard' ? 'STANDARD · WESTERN FRONT OFFENSIVES' : 'HONORS · AEF IN FRANCE (1917–1918)';

  const battles = [
    { x: 162, y: 112, name: 'CHÂTEAU-THIERRY', sub: 'BELLEAU WOOD (JUNE 1918)', color: CRT.cyan },
    { x: 288, y: 124, name: 'ST. MIHIEL', sub: 'SEPT. 1918', color: CRT.amber },
    { x: 242, y: 84, name: 'MEUSE–ARGONNE', sub: 'SEPT.–NOV. 1918', color: CRT.red }
  ];

  const battleMarkers = battles.map((b) => [
    `<circle cx="${b.x}" cy="${b.y}" r="4.5" fill="${b.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(b.x, b.y - 8, b.name, { fill: b.color, size: 4.5, anchor: 'middle' }),
    label(b.x, b.y + 12, b.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'WESTERN FRONT & AEF OFFENSIVES IN FRANCE (1917–1918)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel} · GEN. JOHN J. PERSHING & HARLEM HELLFIGHTERS (369TH)`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Regions
    label(46, 62, 'BELGIUM', { fill: CRT.muted, size: 4.8 }),
    label(384, 64, 'GERMANY', { fill: CRT.red, size: 5.4 }),
    label(68, 168, 'PARIS', { fill: CRT.green, size: 5.2 }),
    `<circle cx="96" cy="164" r="4" fill="${CRT.green}"/>`,
    // Trench stalemate line (1914-1918)
    `<path d="M98 50 L118 76 L154 92 L220 96 L296 116 L326 156" fill="none" stroke="${CRT.amber}" stroke-width="2" stroke-dasharray="5 3"/>`,
    label(122, 62, 'WESTERN FRONT TRENCH LINE', { fill: CRT.amber, size: 4.2 }),
    // AEF advance arrows
    arrow(104, 158, 156, 118, CRT.cyan, 1.6),
    arrow(170, 112, 236, 90, CRT.red, 1.8),
    arrow(288, 146, 288, 130, CRT.amber, 1.6),
    battleMarkers,
    // Armistice box
    `<rect x="318" y="84" width="116" height="44" rx="3" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(376, 100, 'ARMISTICE DAY', { fill: CRT.green, size: 4.9, anchor: 'middle' }),
    label(376, 112, 'NOV. 11, 1918 (11:00 AM)', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(376, 122, '2M+ AEF IN FRANCE', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'FRESH U.S. TROOPS & CONVOY ESCORTS BROKE THE 4-YEAR STALEMATE, CULMINATING IN THE MEUSE–ARGONNE OFFENSIVE.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('War map of the Western Front in northeastern France showing the trench stalemate line, Paris, Belleau Wood and Chateau-Thierry, St. Mihiel, the Meuse-Argonne Offensive, and Armistice Day on November 11, 1918', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 43. Unit 8 — The Great Migration Map (1916–1930)
// ---------------------------------------------------------------------------
function renderGreatMigrationMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · PUSH-PULL FACTORS & RED SUMMER' : tier === 'standard' ? 'STANDARD · SOUTH TO NORTH & WEST' : 'HONORS · THE GREAT MIGRATION (1916–1930)';

  const hubs = [
    { x: 224, y: 68, name: 'CHICAGO', color: CRT.cyan },
    { x: 274, y: 66, name: 'DETROIT', color: CRT.cyan },
    { x: 316, y: 78, name: 'CLEVELAND', color: CRT.cyan },
    { x: 374, y: 84, name: 'PHILADELPHIA', color: CRT.green },
    { x: 392, y: 64, name: 'NEW YORK / HARLEM', color: CRT.green },
    { x: 58, y: 122, name: 'LOS ANGELES / OAKLAND', color: CRT.amber }
  ];

  const hubEls = hubs.map((h) => [
    `<circle cx="${h.x}" cy="${h.y}" r="4.2" fill="${h.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(h.x, h.y - 8, h.name, { fill: h.color, size: 4.3, anchor: 'middle' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'THE GREAT MIGRATION: SOUTH-TO-NORTH & WEST ROUTES (1916–1930)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · 1.5M+ BLACK SOUTHERNERS RELOCATED`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Southern origin zone
    `<rect x="174" y="132" width="212" height="46" rx="4" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(280, 152, 'SOUTHERN ORIGIN STATES (JIM CROW & SHARECROPPING)', { fill: CRT.amber, size: 4.7, anchor: 'middle' }),
    label(280, 166, 'MS · AL · GA · SC · NC · VA · LA · TX', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    // Migration arrows
    arrow(224, 132, 224, 74, CRT.cyan, 1.8),
    arrow(258, 132, 274, 72, CRT.cyan, 1.6),
    arrow(294, 132, 316, 84, CRT.cyan, 1.6),
    arrow(342, 132, 372, 90, CRT.green, 1.8),
    arrow(364, 132, 390, 70, CRT.green, 1.8),
    arrow(174, 150, 66, 126, CRT.amber, 1.5, true),
    hubEls,
    // Callout box on push/pull
    `<rect x="24" y="54" width="136" height="52" rx="3" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(32, 68, 'PUSH: JIM CROW & BOLL WEEVIL', { fill: CRT.red, size: 4.1 }),
    label(32, 81, 'PULL: WWI FACTORY JOBS & VOTE', { fill: CRT.green, size: 4.1 }),
    label(32, 94, 'RESULT: HARLEM RENAISSANCE', { fill: CRT.cyan, size: 4.1 }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'MIGRATION BUILT VIBRANT URBAN COMMUNITIES YET MET RED SUMMER (1919) VIOLENCE & HOUSING SEGREGATION.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of the Great Migration (1916-1930) tracing routes from Southern states to Chicago, Detroit, Cleveland, Philadelphia, New York Harlem, and California cities alongside push and pull factors', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 44. Unit 8 — 1920s Consumer Boom vs. Inequality Chart
// ---------------------------------------------------------------------------
function render1920sBoomChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · SPECULATION & FARM DEPRESSION' : tier === 'standard' ? 'STANDARD · 1920S CONSUMER BOOM' : 'HONORS · PROSPERITY VS. UNEVEN GROWTH';

  const metrics = [
    { x: 40, title: 'AUTO REG.', start: '8M (1920)', end: '23M (1929)', pct: 86, color: CRT.cyan },
    { x: 145, title: 'RADIO HOMES', start: '0.1M (1922)', end: '10M+ (1929)', pct: 78, color: CRT.green },
    { x: 250, title: 'DOW JONES', start: '72 (1921)', end: '381 (1929)', pct: 95, color: CRT.amber },
    { x: 355, title: 'FARM INCOME', start: 'FLAT / FALLING', end: 'DEBT CRISIS', pct: 22, color: CRT.red }
  ];

  const baseY = 164;
  const maxH = 104;
  const bars = metrics.map((m) => {
    const h = Math.round((m.pct / 100) * maxH);
    const y = baseY - h;
    return [
      `<rect x="${m.x}" y="${y}" width="66" height="${h}" rx="2" fill="${m.color}" fill-opacity="0.28" stroke="${m.color}" stroke-width="1.4"/>`,
      label(m.x + 33, y - 14, m.end, { fill: m.color, size: 4.5, anchor: 'middle' }),
      label(m.x + 33, y - 5, m.start, { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
      label(m.x + 33, baseY + 13, m.title, { fill: CRT.green, size: 4.9, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, '1920S CONSUMER BOOM VS. FARM STAGNATION (1920–1929)', { fill: CRT.green, size: 8.2 }),
    label(14, 30, `${tierLabel} · INSTALLMENT CREDIT & MARGIN BUYING`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<line x1="32" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    ...[25, 50, 75, 100].map((t) => {
      const ty = baseY - Math.round((t / 100) * maxH);
      return `<line x1="32" y1="${ty}" x2="438" y2="${ty}" stroke="${CRT.green}" stroke-opacity="0.12" stroke-width="0.9"/>`;
    }),
    bars,
    `<rect x="14" y="188" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'WHILE AUTOS, RADIOS & STOCKS SOARED ON CREDIT, FARMERS & TEXTILE WORKERS FACED DEPRESSION BEFORE 1929.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Bar chart comparing 1920s economic indicators showing surging automobile ownership, radio adoption, and Dow Jones stock prices contrasted with stagnant and falling farm income', body, '0 0 460 222');
}

// ---------------------------------------------------------------------------
// 45. Unit 8 — Political Cartoon: "The Gap in the Bridge" (1919)
// ---------------------------------------------------------------------------
function renderRedScareLeagueCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · COLLECTIVE SECURITY VS. UNILATERALISM' : 'HONORS · "THE GAP IN THE BRIDGE" (PUNCH, 1919)';

  const callouts = [
    { y: 46, title: '1. LEAGUE OF NATIONS BRIDGE', line1: 'Britain, France & Italy form', line2: 'the stone arch of peace', color: CRT.cyan },
    { y: 94, title: '2. MISSING KEYSTONE (U.S.A.)', line1: 'Gap in center weakens the', line2: 'entire postwar security arch', color: CRT.red },
    { y: 142, title: '3. UNCLE SAM RECLINING', line1: 'Leaning on the U.S.A. block,', line2: 'refusing Senate ratification', color: CRT.amber }
  ].map((c) => [
    `<rect x="266" y="${c.y}" width="200" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(274, c.y + 13, c.title, { fill: c.color, size: 5.1 }),
    label(274, c.y + 24, c.line1, { fill: CRT.green, size: 4.4, weight: 'normal' }),
    label(274, c.y + 34, c.line2, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON: LEONARD RAVEN-HILL, "THE GAP IN THE BRIDGE" (1919)', { fill: CRT.green, size: 7.7 }),
    label(14, 30, `${tierLabel} · PUNCH MAGAZINE (DEC. 10, 1919)`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="242" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(135, 56, 'LEAGUE OF NATIONS ARCH', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    // Left and right bridge stones
    `<rect x="24" y="72" width="44" height="32" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(46, 91, 'BELGIUM', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    `<rect x="72" y="66" width="44" height="32" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(94, 85, 'FRANCE', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    // Missing keystone gap
    `<rect x="120" y="62" width="32" height="32" rx="2" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.4" stroke-dasharray="3 2"/>`,
    label(136, 81, 'GAP', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    `<rect x="156" y="66" width="44" height="32" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(178, 85, 'ENGLAND', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    `<rect x="204" y="72" width="42" height="32" rx="2" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(225, 91, 'ITALY', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    // Uncle Sam + unused keystone below
    `<rect x="64" y="138" width="142" height="52" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(135, 156, 'KEYSTONE: "U.S.A."', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(135, 170, 'UNCLE SAM REFUSES TO PLACE IT', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(135, 182, '(SENATE REJECTION · ARTICLE X)', { fill: CRT.red, size: 4.0, anchor: 'middle' }),
    callouts,
    arrow(256, 68, 264, 68, CRT.cyan, 1.3),
    arrow(256, 114, 264, 114, CRT.red, 1.3),
    arrow(256, 162, 264, 162, CRT.amber, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'WITHOUT U.S. MEMBERSHIP, THE LEAGUE OF NATIONS LACKED CREDIBLE DETERRENCE AGAINST AGGRESSION IN THE 1930S.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of Leonard Raven-Hills December 1919 Punch cartoon The Gap in the Bridge showing the League of Nations arch missing its central U.S.A. keystone', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 46. Unit 8 — 1920s Modernism vs. Traditionalism Matrix
// ---------------------------------------------------------------------------
function renderCultureClashesMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · URBAN-RURAL DIVIDE & EUGENICS' : 'HONORS · 1920S CULTURE CLASHES';

  const cols = [
    {
      title: 'URBAN MODERNISM & RENAISSANCE',
      color: CRT.cyan,
      x: 14,
      rows: [
        '• Harlem Renaissance (Hughes, Hurston)',
        '• Jazz Age (Ellington, Armstrong)',
        '• Flappers & women’s 19th Amend. vote',
        '• Scopes Trial: Clarence Darrow',
        '• Speakeasies & urban bootlegging',
        '• Lost Generation (Fitzgerald/Hemingway)'
      ]
    },
    {
      title: 'TRADITIONALISM & BACKLASH',
      color: CRT.amber,
      x: 236,
      rows: [
        '• Second KKK (anti-Black, Catholic, Jewish)',
        '• Immigration Act of 1924 (National Origins)',
        '• Sacco & Vanzetti trial (nativist fear)',
        '• Scopes Trial: William Jennings Bryan',
        '• Prohibition (18th Amend. / Volstead Act)',
        '• Eugenics & fundamentalist revival'
      ]
    }
  ];

  const blocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="210" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="210" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 105, 56, c.title, { fill: c.color, size: 5.0, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 10, 80 + i * 17, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.3, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, '1920S CULTURE WARS: MODERNISM VS. TRADITIONALISM', { fill: CRT.green, size: 8.3 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    blocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'THE 1920 CENSUS MARKED THE FIRST URBAN MAJORITY—IGNITING CLASHES OVER RACE, RELIGION, GENDER & IMMIGRATION.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Two-column comparison matrix contrasting 1920s urban modernism (Harlem Renaissance, Jazz Age, flappers, Clarence Darrow) with traditionalist backlash (Second KKK, 1924 Immigration Act, Sacco and Vanzetti, William Jennings Bryan, Prohibition)', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 47. Unit 8 — Horizontal Timeline (1915 → 1929)
// ---------------------------------------------------------------------------
function renderUnit8Timeline() {
  const events = [
    { x: 40, date: '1915', title: 'LUSITANIA SUNK', sub: 'SUBMARINE CRISIS', color: CRT.red, up: true },
    { x: 102, date: '1917', title: 'U.S. ENTRY / ESP.', sub: 'MOBILIZATION', color: CRT.amber, up: false },
    { x: 164, date: '1919', title: 'VERSAILLES / RED', sub: 'SCHENCK & SCARE', color: CRT.red, up: true },
    { x: 226, date: '1920', title: '19TH AMENDMENT', sub: 'WOMEN’S VOTE', color: CRT.green, up: false },
    { x: 288, date: '1924', title: 'QUOTA ACT', sub: 'NATIVIST LIMITS', color: CRT.amber, up: true },
    { x: 350, date: '1925', title: 'SCOPES TRIAL', sub: 'CULTURE CLASH', color: CRT.cyan, up: false },
    { x: 414, date: '1929', title: 'BOOM PEAK', sub: 'CRASH EVE', color: CRT.green, up: true }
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
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.2, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 8 TIMELINE · WORLD WAR I & THE ROARING TWENTIES (1915 → 1929)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1915–1919 WWI MOBILIZATION EXPANDED FEDERAL POWER, CURBED SPEECH & TRIGGERED POSTWAR RED SCARE.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1920–1929 CONSUMER BOOM & HARLEM RENAISSANCE COEXISTED WITH NATIVISM, KLAN REVIVAL & FARM DEBT.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 8 from 1915 Lusitania sinking through 1917 U.S. WWI entry and Espionage Act, 1919 Versailles Treaty and Red Scare, 1920 19th Amendment, 1924 Immigration Act, and 1925 Scopes Trial to 1929 crash eve', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 48. Unit 9 — Great Depression Unemployment & Dow Jones Chart (1929–1941)
// ---------------------------------------------------------------------------
function renderDepressionChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · ROOSEVELT RECESSION & WWII RECOVERY' : tier === 'standard' ? 'STANDARD · UNEMPLOYMENT & CRASH' : 'HONORS · UNEMPLOYMENT & DOW JONES (1929–1941)';

  const years = [
    { x: 42, yr: '1929', unemp: 3.2, dow: 381, color: CRT.green },
    { x: 108, yr: '1931', unemp: 15.9, dow: 78, color: CRT.amber },
    { x: 174, yr: '1933', unemp: 24.9, dow: 60, color: CRT.red },
    { x: 240, yr: '1936', unemp: 16.9, dow: 180, color: CRT.cyan },
    { x: 306, yr: '1938', unemp: 19.0, dow: 154, color: CRT.amber },
    { x: 372, yr: '1941', unemp: 9.9, dow: 111, color: CRT.green }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = years.map((y) => {
    const hUnemp = Math.max(5, Math.round((y.unemp / 30) * maxH));
    const hDow = Math.max(5, Math.round((y.dow / 400) * maxH));
    return [
      `<rect x="${y.x}" y="${baseY - hUnemp}" width="22" height="${hUnemp}" rx="2" fill="${y.color}" fill-opacity="0.32" stroke="${y.color}" stroke-width="1.3"/>`,
      label(y.x + 11, baseY - hUnemp - 4, `${y.unemp}%`, { fill: y.color, size: 4.1, anchor: 'middle' }),
      `<rect x="${y.x + 25}" y="${baseY - hDow}" width="22" height="${hDow}" rx="2" fill="${CRT.cyan}" fill-opacity="0.20" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
      label(y.x + 36, baseY - hDow - 4, `${y.dow}`, { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
      label(y.x + 23, baseY + 13, y.yr, { fill: CRT.green, size: 4.9, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'U.S. UNEMPLOYMENT RATE & DOW JONES PEAK/TROUGH (1929–1941)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · ~25% PEAK UNEMPLOYMENT IN 1933`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="176" y="40" width="8" height="8" rx="1" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1"/>`,
    label(188, 47, 'UNEMPLOYMENT %', { fill: CRT.red, size: 4.5 }),
    `<rect x="284" y="40" width="8" height="8" rx="1" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(296, 47, 'DOW JONES INDEX', { fill: CRT.cyan, size: 4.5 }),
    `<line x1="30" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    ...[25, 50, 75, 100].map((t) => {
      const ty = baseY - Math.round((t / 100) * maxH);
      return `<line x1="30" y1="${ty}" x2="438" y2="${ty}" stroke="${CRT.green}" stroke-opacity="0.12" stroke-width="0.9"/>`;
    }),
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, 'UNEMPLOYMENT HIT ~25% IN 1933, DIPPED UNDER THE NEW DEAL, SPIKED IN 1938, AND FELL SHARPLY ONLY WITH WWII MOBILIZATION.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Dual data chart showing U.S. unemployment peaking at nearly 25 percent in 1933 and rebounding during the 1937-1938 Roosevelt Recession alongside the 1929 Dow Jones crash and slow recovery through 1941', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 49. Unit 9 — The Dust Bowl & Okie Migration Map (1930s)
// ---------------------------------------------------------------------------
function renderDustBowlMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · ECOLOGICAL MISMANAGEMENT & ROUTE 66' : tier === 'standard' ? 'STANDARD · DUST BOWL & OKIE MIGRATION' : 'HONORS · GREAT PLAINS DROUGHT & MIGRATION';

  const body = [
    label(14, 18, 'THE DUST BOWL & OKIE MIGRATION ROUTES (1931–1939)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel} · BLACK BLIZZARDS & CALIFORNIA CENTRAL VALLEY`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Severe Dust Bowl core
    `<ellipse cx="294" cy="110" rx="54" ry="38" fill="${CRT.red}" fill-opacity="0.18" stroke="${CRT.red}" stroke-width="1.4"/>`,
    label(294, 98, 'DUST BOWL CORE', { fill: CRT.red, size: 5.1, anchor: 'middle' }),
    label(294, 110, 'OK · TX PANHANDLE', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    label(294, 122, 'KS · CO · NM', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    // California Central Valley destination
    `<rect x="34" y="76" width="84" height="62" rx="4" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(76, 98, 'CALIFORNIA', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(76, 110, 'CENTRAL VALLEY', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    label(76, 124, 'BAKERSFIELD /', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(76, 133, 'SALINAS', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Route 66 arrow
    `<path d="M242 124 Q180 144 120 118" fill="none" stroke="${CRT.amber}" stroke-width="2"/>`,
    arrow(132, 124, 120, 118, CRT.amber, 2.0),
    label(182, 146, 'U.S. ROUTE 66 ("MOTHER ROAD")', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    // Context notes
    `<rect x="24" y="156" width="412" height="26" rx="3" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(34, 172, '300,000+ "OKIES" FLED DROUGHT & FORECLOSURE; MEXICAN REPATRIATION ALSO FORCED ~1M+ OUT OF THE SOUTHWEST.', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'DEEP PLOWING STRIPPED NATIVE PRAIRIE GRASSES BEFORE MULTI-YEAR DROUGHT TURNED TOPSOIL INTO DUST STORMS.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of the 1930s Dust Bowl centered on the Oklahoma and Texas Panhandles, Kansas, Colorado, and New Mexico, tracing Okie migration along Route 66 to California Central Valley', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 50. Unit 9 — New Deal "Alphabet Soup" 3 R's Matrix
// ---------------------------------------------------------------------------
function renderAlphabetSoupMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · FIRST & SECOND NEW DEALS' : tier === 'standard' ? 'STANDARD · RELIEF, RECOVERY, REFORM' : 'HONORS · NEW DEAL "ALPHABET SOUP"';

  const cols = [
    {
      title: 'RELIEF (IMMEDIATE AID)',
      color: CRT.red,
      x: 14,
      rows: [
        '• Bank Holiday (1933):',
        '  Halted bank runs',
        '• CCC: Conservation jobs for',
        '  young men (segregated camps)',
        '• WPA: 8.5M jobs in roads,',
        '  schools, murals & theater'
      ]
    },
    {
      title: 'RECOVERY (RESTART ECONOMY)',
      color: CRT.amber,
      x: 162,
      rows: [
        '• AAA: Paid farmers to cut',
        '  surplus crops (hurt tenants)',
        '• NRA: Industry wage/price',
        '  codes (struck in Schechter)',
        '• PWA & TVA: Dams, flood',
        '  control & rural electricity'
      ]
    },
    {
      title: 'REFORM (PREVENT CRASHES)',
      color: CRT.green,
      x: 310,
      rows: [
        '• FDIC & SEC: Insured bank',
        '  deposits & policed Wall St.',
        '• Social Security Act (1935):',
        '  Pensions (excluded farm/dom.)',
        '• Wagner Act & FLSA: Union',
        '  rights & minimum wage'
      ]
    }
  ];

  const colBlocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="136" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="136" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 68, 56, c.title, { fill: c.color, size: 4.8, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 8, 80 + i * 16, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.1, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'NEW DEAL "ALPHABET SOUP": RELIEF, RECOVERY & REFORM (1933–1938)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    colBlocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'THE NEW DEAL BUILT A LASTING FEDERAL SAFETY NET WHILE REFLECTING CONGRESSIONAL COMPROMISES ON RACE & LABOR.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Three-column matrix sorting New Deal Alphabet Soup agencies into Relief (Bank Holiday, CCC, WPA), Recovery (AAA, NRA, PWA, TVA), and Reform (FDIC, SEC, Social Security Act, Wagner Act, FLSA)', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 51. Unit 9 — Court-Packing Cartoon Analysis (1937)
// ---------------------------------------------------------------------------
function renderCourtPackingCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CHECKS & BALANCES CRISIS' : 'HONORS · FDR COURT-PACKING PLAN (1937)';

  const callouts = [
    { y: 46, title: '1. FDR AS QUARTERBACK', line1: 'Roosevelt changes the rules', line2: 'after losing Schechter & Butler', color: CRT.amber },
    { y: 94, title: '2. ADDING 6 NEW JUSTICES', line1: 'Plan to expand Court from 9', line2: 'to 15 for justices over age 70', color: CRT.red },
    { y: 142, title: '3. BIPARTISAN BACKLASH', line1: 'Even New Deal allies defend', line2: 'judicial independence & checks', color: CRT.cyan }
  ].map((c) => [
    `<rect x="266" y="${c.y}" width="200" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(274, c.y + 13, c.title, { fill: c.color, size: 5.1 }),
    label(274, c.y + 24, c.line1, { fill: CRT.green, size: 4.4, weight: 'normal' }),
    label(274, c.y + 34, c.line2, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON: "THE INGENIOUS QUARTERBACK" — COURT-PACKING (1937)', { fill: CRT.green, size: 7.7 }),
    label(14, 30, `${tierLabel} · EXECUTIVE OVERREACH DEBATE`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="242" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(135, 56, 'SUPREME COURT BENCH', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    // 9 existing justices
    `<rect x="26" y="68" width="128" height="36" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(90, 84, '9 EXISTING JUSTICES', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(90, 96, 'STRUCK NRA & AAA', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    // +6 proposed justices
    `<rect x="162" y="68" width="82" height="36" rx="3" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.3" stroke-dasharray="3 2"/>`,
    label(203, 84, '+6 FDR', { fill: CRT.red, size: 5.0, anchor: 'middle' }),
    label(203, 96, 'APPOINTEES', { fill: CRT.red, size: 4.1, anchor: 'middle' }),
    // FDR quarterback box
    `<rect x="44" y="122" width="182" height="68" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(135, 138, 'FDR: "PUT IN 6 MORE PLAYERS!"', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(135, 152, 'CONGRESS REJECTS BILL (JULY 1937)', { fill: CRT.red, size: 4.3, anchor: 'middle' }),
    label(135, 166, '"SWITCH IN TIME THAT SAVED NINE":', { fill: CRT.green, size: 4.1, anchor: 'middle' }),
    label(135, 178, 'COURT LATER UPHOLDS WAGNER & SSA', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    callouts,
    arrow(256, 68, 264, 68, CRT.amber, 1.3),
    arrow(256, 114, 264, 114, CRT.red, 1.3),
    arrow(256, 162, 264, 162, CRT.cyan, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'THE COURT-PACKING DEFEAT COST FDR POLITICAL CAPITAL AND FUELED A CONSERVATIVE COALITION IN CONGRESS.', { fill: CRT.muted, size: 4.3, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of 1937 political cartoon critiquing FDRs Court-Packing Plan to add up to six new Supreme Court justices after Schechter and Butler', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 52. Unit 9 — Critics of the New Deal Matrix (Left vs. Right)
// ---------------------------------------------------------------------------
function renderCriticsMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · POPULIST LEFT VS. CONSERVATIVE RIGHT' : 'HONORS · CRITICS OF THE NEW DEAL';

  const cols = [
    {
      title: 'CRITICS FROM THE LEFT (NOT ENOUGH)',
      color: CRT.amber,
      x: 14,
      rows: [
        '• Huey Long ("Share Our Wealth"):',
        '  Tax fortunes to guarantee $5,000/home',
        '• Francis Townsend: $200/month',
        '  pensions for seniors over age 60',
        '• Father Charles Coughlin: Radio',
        '  attacks on banks (later antisemitic)'
      ]
    },
    {
      title: 'CRITICS FROM THE RIGHT (TOO MUCH)',
      color: CRT.red,
      x: 236,
      rows: [
        '• American Liberty League: Business',
        '  leaders warning of "socialism"',
        '• Supreme Court: Struck down NRA',
        '  (Schechter) & AAA (U.S. v. Butler)',
        '• Conservative Coalition: Blocked',
        '  new reforms after 1937–1938'
      ]
    }
  ];

  const blocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="210" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="210" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 105, 56, c.title, { fill: c.color, size: 4.8, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 10, 80 + i * 17, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.2, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'CRITICS OF THE NEW DEAL: LEFT-WING POPULISTS VS. CONSERVATIVE RIGHT', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    blocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'CHALLENGES FROM LONG & TOWNSEND HELPED PUSH FDR TOWARD THE SECOND NEW DEAL (SOCIAL SECURITY & WAGNER ACT).', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Two-column comparison matrix contrasting New Deal critics from the Left (Huey Long Share Our Wealth, Francis Townsend, Father Coughlin) with critics from the Right (American Liberty League, Supreme Court, conservative coalition)', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 53. Unit 9 — Horizontal Timeline (1929 → 1941)
// ---------------------------------------------------------------------------
function renderUnit9Timeline() {
  const events = [
    { x: 44, date: '1929', title: 'BLACK TUESDAY', sub: 'MARKET CRASHES', color: CRT.red, up: true },
    { x: 116, date: '1932', title: 'BONUS ARMY', sub: '& FDR ELECTED', color: CRT.amber, up: false },
    { x: 190, date: '1933', title: 'HUNDRED DAYS', sub: 'FDIC / CCC / TVA', color: CRT.cyan, up: true },
    { x: 264, date: '1935', title: 'SOCIAL SECURITY', sub: '& WAGNER ACT', color: CRT.green, up: false },
    { x: 338, date: '1937', title: 'COURT-PACKING', sub: '& CIO SIT-DOWNS', color: CRT.amber, up: true },
    { x: 412, date: '1941', title: 'WWII ECONOMY', sub: 'DEPRESSION ENDS', color: CRT.green, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.4, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.3, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 9 TIMELINE · THE GREAT DEPRESSION & THE NEW DEAL (1929 → 1941)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1929–1933 COLLAPSE OF BANKS, FARMS & JOBS LED TO A REALIGNING MANDATE FOR FEDERAL INTERVENTION.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1933–1941 CREATED THE MODERN LIBERAL WELFARE STATE; FULL EMPLOYMENT ARRIVED WITH WWII DEFENSE PRODUCTION.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 9 from 1929 Black Tuesday through 1932 Bonus Army and FDR election, 1933 Hundred Days, 1935 Social Security and Wagner Act, and 1937 Court-Packing to 1941 WWII mobilization', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 54. Unit 10 — European & North African Theater Map (1942–1945)
// ---------------------------------------------------------------------------
function renderEuropeTheaterMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · BIG THREE & SECOND FRONT' : tier === 'standard' ? 'STANDARD · "EUROPE FIRST" CAMPAIGNS' : 'HONORS · EUROPEAN & N. AFRICAN THEATER';

  const nodes = [
    { x: 64, y: 58, title: 'BRITAIN', sub: 'D-DAY STAGING', color: CRT.cyan },
    { x: 126, y: 92, title: 'NORMANDY (1944)', sub: 'JUNE 6 D-DAY', color: CRT.green },
    { x: 204, y: 84, title: 'BULGE (1944)', sub: 'ARDENNES', color: CRT.amber },
    { x: 274, y: 76, title: 'BERLIN (1945)', sub: 'V-E DAY MAY 8', color: CRT.red },
    { x: 382, y: 82, title: 'STALINGRAD', sub: '1942–43 TURNING PT.', color: CRT.red },
    { x: 108, y: 156, title: 'OP. TORCH (1942)', sub: 'N. AFRICA / EL ALAMEIN', color: CRT.amber },
    { x: 230, y: 146, title: 'SICILY & ITALY', sub: '1943–44 CAMPAIGN', color: CRT.cyan }
  ];

  const markers = nodes.map((n) => [
    `<circle cx="${n.x}" cy="${n.y}" r="4.2" fill="${n.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(n.x, n.y - 8, n.title, { fill: n.color, size: 4.4, anchor: 'middle' }),
    label(n.x, n.y + 12, n.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'WWII WAR MAP 1: EUROPEAN & NORTH AFRICAN THEATER (1942–1945)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · EISENHOWER, TWO-FRONT ALLIED ADVANCE`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    arrow(68, 64, 120, 88, CRT.green, 1.8),
    arrow(132, 92, 198, 84, CRT.amber, 1.6),
    arrow(210, 84, 268, 76, CRT.red, 1.8),
    arrow(376, 82, 282, 76, CRT.red, 1.8),
    arrow(114, 154, 224, 146, CRT.cyan, 1.6),
    arrow(230, 140, 266, 84, CRT.cyan, 1.2, true),
    markers,
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'OPERATION TORCH, ITALY, D-DAY & SOVIET ADVANCES FROM STALINGRAD CRUSHED NAZI GERMANY BY MAY 8, 1945.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('War map of the European and North African theater from 1942 to 1945 showing Operation Torch, Sicily and Italy, D-Day at Normandy, Battle of the Bulge, Stalingrad, and Berlin', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 55. Unit 10 — Pacific Island-Hopping Theater Map (1942–1945)
// ---------------------------------------------------------------------------
function renderPacificTheaterMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · COMBINED AMPHIBIOUS DOCTRINE' : tier === 'standard' ? 'STANDARD · ISLAND-HOPPING' : 'HONORS · PACIFIC THEATER (1942–1945)';

  const stops = [
    { x: 392, y: 92, title: 'PEARL HARBOR', sub: 'DEC. 7, 1941', color: CRT.red },
    { x: 304, y: 74, title: 'MIDWAY (1942)', sub: 'TURNING POINT', color: CRT.cyan },
    { x: 288, y: 156, title: 'GUADALCANAL', sub: '1942–43', color: CRT.amber },
    { x: 184, y: 132, title: 'LEYTE GULF (1944)', sub: 'PHILIPPINES', color: CRT.green },
    { x: 152, y: 88, title: 'IWO JIMA (1945)', sub: 'AIRFIELD', color: CRT.amber },
    { x: 112, y: 108, title: 'OKINAWA (1945)', sub: 'KAMIKAZES', color: CRT.red },
    { x: 64, y: 76, title: 'HIROSHIMA / NAGASAKI', sub: 'AUG. 1945 · V-J DAY', color: CRT.red }
  ];

  const stopEls = stops.map((s) => [
    `<circle cx="${s.x}" cy="${s.y}" r="4.1" fill="${s.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(s.x, s.y - 8, s.title, { fill: s.color, size: 4.2, anchor: 'middle' }),
    label(s.x, s.y + 11, s.sub, { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'WWII WAR MAP 2: PACIFIC ISLAND-HOPPING THEATER (1941–1945)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · MACARTHUR & NIMITZ DUAL ADVANCE`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    arrow(386, 90, 310, 76, CRT.cyan, 1.5),
    arrow(300, 80, 158, 88, CRT.amber, 1.6),
    arrow(386, 96, 294, 152, CRT.amber, 1.5),
    arrow(282, 154, 190, 134, CRT.green, 1.6),
    arrow(178, 128, 118, 110, CRT.red, 1.6),
    arrow(146, 88, 72, 78, CRT.red, 1.6),
    stopEls,
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'ISLAND-HOPPING BYPASSED HEAVILY FORTIFIED BASES TO SEIZE AIRFIELDS WITHIN B-29 RANGE OF MAINLAND JAPAN.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('War map of the Pacific Theater from Pearl Harbor and Midway through Guadalcanal, Leyte Gulf, Iwo Jima, and Okinawa to Hiroshima and Nagasaki in August 1945', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 56. Unit 10 — Executive Order 9066 & WRA Incarceration Camps Map
// ---------------------------------------------------------------------------
function renderInternmentMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · KOREMATSU & CIVIL LIBERTIES ACT (1988)' : tier === 'standard' ? 'STANDARD · EO 9066 & WRA CAMPS' : 'HONORS · JAPANESE AMERICAN INCARCERATION';

  const camps = [
    { x: 108, y: 74, name: 'TULE LAKE (CA)' },
    { x: 104, y: 112, name: 'MANZANAR (CA)' },
    { x: 162, y: 58, name: 'MINIDOKA (ID)' },
    { x: 170, y: 94, name: 'TOPAZ (UT)' },
    { x: 166, y: 136, name: 'POSTON / GILA (AZ)' },
    { x: 248, y: 66, name: 'HEART MTN (WY)' },
    { x: 256, y: 104, name: 'AMACHE (CO)' },
    { x: 342, y: 122, name: 'ROHWER / JEROME (AR)' }
  ];

  const campEls = camps.map((c) => [
    `<rect x="${c.x - 4}" y="${c.y - 4}" width="8" height="8" rx="1" fill="${CRT.red}" fill-opacity="0.35" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(c.x + 8, c.y + 3, c.name, { fill: CRT.amber, size: 4.1 })
  ].join('')).join('');

  const body = [
    label(14, 18, 'EXECUTIVE ORDER 9066: EXCLUSION ZONE & WRA CAMPS (1942–1945)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · ~120,000 INCARCERATED (2/3 U.S. CITIZENS)`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Exclusion zone strip along West Coast
    `<path d="M28 50 L82 50 L82 162 L44 162 L28 112 Z" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(54, 96, 'WEST', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(54, 107, 'COAST', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(54, 118, 'EXCLUSION', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    label(54, 128, 'ZONE', { fill: CRT.red, size: 4.2, anchor: 'middle' }),
    arrow(84, 96, 100, 78, CRT.amber, 1.3),
    arrow(84, 112, 98, 112, CRT.amber, 1.3),
    arrow(84, 124, 156, 134, CRT.amber, 1.3),
    campEls,
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'UPHELD IN KOREMATSU (1944) UNDER "MILITARY NECESSITY"; FORMAL APOLOGY & REPARATIONS ENACTED IN 1988.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of the West Coast military exclusion zone under Executive Order 9066 and the 10 War Relocation Authority incarceration camps including Manzanar, Tule Lake, Topaz, Minidoka, Heart Mountain, Amache, Poston, Gila River, Rohwer, and Jerome', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 57. Unit 10 — U.S. Wartime Industrial Output & Unemployment Chart
// ---------------------------------------------------------------------------
function renderProductionChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · COST-PLUS PARTNERSHIP & SUNBELT BOOM' : 'HONORS · ARSENAL OF DEMOCRACY OUTPUT';

  const items = [
    { x: 42, title: 'AIRCRAFT / YR', v40: '12,800 (1940)', v44: '96,300 (1944)', pct: 95, color: CRT.cyan },
    { x: 146, title: 'TANKS / YR', v40: '~400 (1940)', v44: '29,500 (1943)', pct: 84, color: CRT.green },
    { x: 250, title: 'LIBERTY SHIPS', v40: '53 (1940)', v44: '1,900+ (1943)', pct: 90, color: CRT.amber },
    { x: 354, title: 'UNEMPLOYMENT', v40: '14.6% (1940)', v44: '1.2% (1944)', pct: 16, color: CRT.red }
  ];

  const baseY = 164;
  const maxH = 104;
  const bars = items.map((it) => {
    const h = Math.round((it.pct / 100) * maxH);
    const y = baseY - h;
    return [
      `<rect x="${it.x}" y="${y}" width="66" height="${h}" rx="2" fill="${it.color}" fill-opacity="0.28" stroke="${it.color}" stroke-width="1.4"/>`,
      label(it.x + 33, y - 14, it.v44, { fill: it.color, size: 4.3, anchor: 'middle' }),
      label(it.x + 33, y - 5, `vs ${it.v40}`, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),
      label(it.x + 33, baseY + 13, it.title, { fill: CRT.green, size: 4.8, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'U.S. WARTIME INDUSTRIAL OUTPUT & FULL EMPLOYMENT (1940–1944)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · WAR PRODUCTION BOARD & ROSIE THE RIVETER`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<line x1="32" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="188" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'MASSIVE FEDERAL DEFENSE SPENDING ENDED THE GREAT DEPRESSION, DROPPING JOBLESSNESS FROM 14.6% TO 1.2% BY 1944.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Bar chart illustrating U.S. wartime industrial output from 1940 to 1944 across military aircraft, tanks, and Liberty ships alongside the drop in unemployment from 14.6 percent to 1.2 percent', body, '0 0 460 222');
}

// ---------------------------------------------------------------------------
// 58. Unit 10 — Dr. Seuss WWII Editorial Cartoons Analysis (1941–1942)
// ---------------------------------------------------------------------------
function renderDrSeussCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · PROPAGANDA & RACIAL CONTRADICTIONS' : 'HONORS · DR. SEUSS PM CARTOONS (1941–1942)';

  const body = [
    label(14, 18, 'EDITORIAL CARTOONS: DR. SEUSS IN PM MAGAZINE (1941–1942)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · ANTI-ISOLATIONISM VS. WARTIME STEREOTYPES`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    // Left panel: 1941 anti-America First cartoon
    `<rect x="14" y="42" width="210" height="146" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(119, 58, '1941: ANTI-ISOLATIONISM', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(119, 76, '"ADOLF THE WOLF"', { fill: CRT.amber, size: 5.0, anchor: 'middle' }),
    label(119, 94, '• Satirized America First', { fill: CRT.green, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(119, 108, '  & Charles Lindbergh', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(119, 126, '• Warned Nazi aggression', { fill: CRT.green, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(119, 140, '  threatened U.S. security', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(119, 162, 'Backed Lend-Lease &', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    label(119, 174, 'Allied aid against fascism', { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
    // Right panel: 1942 anti-Japanese stereotype
    `<rect x="236" y="42" width="210" height="146" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(341, 58, '1942: WARTIME STEREOTYPING', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(341, 76, '"WAITING FOR THE SIGNAL"', { fill: CRT.amber, size: 5.0, anchor: 'middle' }),
    label(341, 94, '• Depicted Japanese Americans', { fill: CRT.green, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(341, 108, '  as fifth-column saboteurs', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(341, 126, '• Echoed racial caricatures', { fill: CRT.green, size: 4.3, anchor: 'middle', weight: 'normal' }),
    label(341, 140, '  justifying EO 9066 camps', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(341, 162, 'Later expressed regret for', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(341, 174, 'wartime anti-Japanese bias', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'DR. SEUSS’S CARTOONS REVEAL BOTH SHARP CRITIQUE OF FASCISM AND HOW WARTIME FEAR FUELED RACIAL INJUSTICE.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Two-panel CRT comparison of Dr. Seuss editorial cartoons in PM magazine contrasting his 1941 critique of America First isolationism with his 1942 racialized cartoons supporting Japanese American removal', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 59. Unit 10 — Horizontal Timeline (1939 → 1945)
// ---------------------------------------------------------------------------
function renderUnit10Timeline() {
  const events = [
    { x: 44, date: '1939', title: 'WAR BEGINS', sub: 'NEUTRALITY / ST. LOUIS', color: CRT.amber, up: true },
    { x: 118, date: '1941', title: 'LEND-LEASE', sub: '& PEARL HARBOR', color: CRT.red, up: false },
    { x: 194, date: '1942', title: 'EO 9066 / MIDWAY', sub: 'HOME & PACIFIC', color: CRT.cyan, up: true },
    { x: 270, date: '1944', title: 'D-DAY / KOREMATSU', sub: '& G.I. BILL', color: CRT.green, up: false },
    { x: 346, date: 'MAY 1945', title: 'YALTA & V-E DAY', sub: 'CAMPS LIBERATED', color: CRT.cyan, up: true },
    { x: 416, date: 'AUG 1945', title: 'HIROSHIMA / V-J', sub: '& UNITED NATIONS', color: CRT.red, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.1, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.1, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 10 TIMELINE · WORLD WAR II AT HOME & ABROAD (1939 → 1945)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1939–1942 SHIFTED THE U.S. FROM ISOLATIONISM TO TWO-OCEAN TOTAL WAR & HOME-FRONT MOBILIZATION.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1944–1945 ENDED AXIS RULE, REVEALED THE HOLOCAUST & LAUNCHED THE ATOMIC AGE AND UNITED NATIONS.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 10 from 1939 WWII outbreak through 1941 Lend-Lease and Pearl Harbor, 1942 EO 9066 and Midway, 1944 D-Day and Korematsu, May 1945 Yalta and V-E Day, to August 1945 Hiroshima, V-J Day, and the United Nations', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 60. Unit 11 — Divided Europe: NATO vs. Warsaw Pact Map (1949–1955)
// ---------------------------------------------------------------------------
function renderEuropeColdWarMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CONTAINMENT VS. BUFFER ZONE' : tier === 'standard' ? 'STANDARD · IRON CURTAIN & BERLIN AIRLIFT' : 'HONORS · DIVIDED EUROPE (1949–1955)';

  const body = [
    label(14, 18, 'DIVIDED EUROPE: NATO VS. WARSAW PACT & IRON CURTAIN (1949–1955)', { fill: CRT.green, size: 7.8 }),
    label(14, 30, `${tierLabel} · MARSHALL PLAN & COLLECTIVE DEFENSE`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // NATO West
    `<rect x="26" y="54" width="178" height="124" rx="4" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(115, 72, 'NATO ALLIANCE (1949)', { fill: CRT.cyan, size: 5.5, anchor: 'middle' }),
    label(115, 86, 'UK · FRANCE · W. GERMANY (1955)', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    label(115, 98, 'ITALY · BELGIUM · NETHERLANDS', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(115, 118, 'MARSHALL PLAN ($13B)', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(115, 130, 'ARTICLE 5 COLLECTIVE DEFENSE', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Iron Curtain dividing line
    `<line x1="218" y1="48" x2="218" y2="184" stroke="${CRT.amber}" stroke-width="2.2" stroke-dasharray="5 3"/>`,
    label(218, 174, 'IRON CURTAIN', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    // Warsaw Pact East
    `<rect x="234" y="54" width="200" height="124" rx="4" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(334, 72, 'WARSAW PACT (1955)', { fill: CRT.red, size: 5.5, anchor: 'middle' }),
    label(334, 86, 'USSR & SATELLITE NATIONS', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(334, 98, 'POLAND · E. GERMANY · HUNGARY · CZECH.', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(334, 118, 'SOVIET BUFFER ZONE', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    label(334, 130, 'SECURITY AGAINST INVASION', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Berlin Airlift corridor
    `<rect x="266" y="142" width="126" height="28" rx="3" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(329, 154, 'BERLIN AIRLIFT (1948–49)', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    label(329, 164, '277,000+ FLIGHTS TO W. BERLIN', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
    arrow(194, 156, 264, 156, CRT.green, 1.5),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'EUROPE SPLIT INTO RIVAL MILITARY BLOCS AS TRUMAN’S CONTAINMENT CLASHED WITH SOVIET SPHERES OF INFLUENCE.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of Cold War divided Europe showing NATO (1949), the Warsaw Pact (1955), the Iron Curtain, Marshall Plan aid, and the Berlin Airlift corridor (1948-1949)', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 61. Unit 11 — Korean War Map (1950–1953)
// ---------------------------------------------------------------------------
function renderKoreanWarMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · LIMITED WAR & MACARTHUR DISMISSAL' : tier === 'standard' ? 'STANDARD · 38TH PARALLEL & DMZ' : 'HONORS · KOREAN WAR PHASES (1950–1953)';

  const phases = [
    { x: 34, y: 128, title: '1. JUNE 1950', sub: 'N. Korea crosses 38th', sub2: 'UN pinned at Pusan', color: CRT.red },
    { x: 140, y: 128, title: '2. SEPT. 1950', sub: 'MacArthur Inchon', sub2: 'landing pushes to Yalu', color: CRT.cyan },
    { x: 246, y: 128, title: '3. NOV. 1950', sub: 'China intervenes;', sub2: 'front pushed south', color: CRT.amber },
    { x: 352, y: 128, title: '4. JULY 1953', sub: 'Armistice at DMZ', sub2: 'near 38th parallel', color: CRT.green }
  ];

  const cards = phases.map((p) => [
    `<rect x="${p.x}" y="${p.y}" width="92" height="52" rx="3" fill="${CRT.bg}" stroke="${p.color}" stroke-width="1.2"/>`,
    label(p.x + 46, p.y + 14, p.title, { fill: p.color, size: 4.5, anchor: 'middle' }),
    label(p.x + 46, p.y + 28, p.sub, { fill: CRT.green, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(p.x + 46, p.y + 40, p.sub2, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'KOREAN WAR: PHASES, INCHON LANDING & 1953 DMZ (1950–1953)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · FIRST HOT WAR OF CONTAINMENT`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Peninsula schematic strip across top
    `<rect x="34" y="54" width="110" height="54" rx="3" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(89, 76, 'YALU RIVER (CHINA)', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(89, 90, 'NORTH KOREA', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    `<rect x="148" y="54" width="164" height="54" rx="3" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(230, 74, '38TH PARALLEL / 1953 DMZ', { fill: CRT.amber, size: 5.0, anchor: 'middle' }),
    label(230, 90, 'SEOUL & INCHON LANDING', { fill: CRT.cyan, size: 4.2, anchor: 'middle' }),
    `<rect x="316" y="54" width="128" height="54" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(380, 76, 'PUSAN PERIMETER', { fill: CRT.cyan, size: 4.6, anchor: 'middle' }),
    label(380, 90, 'SOUTH KOREA (UN)', { fill: CRT.green, size: 4.3, anchor: 'middle' }),
    cards,
    arrow(128, 154, 138, 154, CRT.cyan, 1.4),
    arrow(234, 154, 244, 154, CRT.amber, 1.4),
    arrow(340, 154, 350, 154, CRT.green, 1.4),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'TRUMAN FIRED MACARTHUR TO KEEP KOREA A LIMITED WAR; ~36,500 U.S. & MILLIONS OF KOREAN/CHINESE LIVES WERE LOST.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('War map and four-phase diagram of the Korean War (1950-1953) showing North Korea, the Yalu River, the Inchon landing, Pusan Perimeter, and the 1953 Demilitarized Zone near the 38th parallel', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 62. Unit 11 — Postwar Baby Boom & Homeownership Chart (1945–1964)
// ---------------------------------------------------------------------------
function renderBabyBoomChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · G.I. BILL & REDLINING GAP' : tier === 'standard' ? 'STANDARD · BABY BOOM & SUBURBIA' : 'HONORS · BIRTHS & HOMEOWNERSHIP (1945–1964)';

  const periods = [
    { x: 44, yr: '1940', births: '2.5M', homePct: 44, bPct: 58, color: CRT.amber },
    { x: 148, yr: '1946', births: '3.4M', homePct: 53, bPct: 78, color: CRT.cyan },
    { x: 252, yr: '1957 (PEAK)', births: '4.3M', homePct: 60, bPct: 98, color: CRT.green },
    { x: 356, yr: '1964', births: '4.0M', homePct: 63, bPct: 90, color: CRT.cyan }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = periods.map((p) => {
    const hB = Math.round((p.bPct / 100) * maxH);
    const hH = Math.round((p.homePct / 100) * maxH);
    return [
      `<rect x="${p.x}" y="${baseY - hB}" width="26" height="${hB}" rx="2" fill="${p.color}" fill-opacity="0.28" stroke="${p.color}" stroke-width="1.3"/>`,
      label(p.x + 13, baseY - hB - 5, p.births, { fill: p.color, size: 4.4, anchor: 'middle' }),
      `<rect x="${p.x + 30}" y="${baseY - hH}" width="26" height="${hH}" rx="2" fill="${CRT.amber}" fill-opacity="0.24" stroke="${CRT.amber}" stroke-width="1.2"/>`,
      label(p.x + 43, baseY - hH - 5, `${p.homePct}%`, { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
      label(p.x + 28, baseY + 13, p.yr, { fill: CRT.green, size: 4.7, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'POSTWAR BABY BOOM & U.S. HOMEOWNERSHIP GROWTH (1940–1964)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · LEVITTOWN, HIGHWAYS & FHA MORTGAGES`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="196" y="40" width="8" height="8" rx="1" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1"/>`,
    label(208, 47, 'ANNUAL U.S. BIRTHS', { fill: CRT.green, size: 4.5 }),
    `<rect x="310" y="40" width="8" height="8" rx="1" fill="${CRT.amber}" fill-opacity="0.28" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(322, 47, 'HOMEOWNERSHIP %', { fill: CRT.amber, size: 4.5 }),
    `<line x1="32" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, 'G.I. BILL LOANS & LEVITTOWN DROVE HOMEOWNERSHIP TO 63%, YET REDLINING & COVENANTS EXCLUDED BLACK VETERANS.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart tracking annual U.S. births during the Baby Boom (peaking at 4.3 million in 1957) alongside U.S. homeownership rising from 44 percent in 1940 to 63 percent by 1964', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 63. Unit 11 — Herblock, "Fire!" McCarthyism Cartoon Analysis (1950)
// ---------------------------------------------------------------------------
function renderMccarthyCartoon(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CIVIL LIBERTIES & LAVENDER SCARE' : 'HONORS · HERBLOCK "FIRE!" (1950)';

  const callouts = [
    { y: 46, title: '1. FLAMING TORCH', line1: 'McCarthyism & reckless', line2: 'charges fuel public panic', color: CRT.red },
    { y: 94, title: '2. BUCKET OF WATER', line1: 'GOP & Senate leaders try', line2: 'to steady the Statue of Liberty', color: CRT.cyan },
    { y: 142, title: '3. STATUE OF LIBERTY', line1: 'Constitutional freedoms', line2: 'threatened by witch hunts', color: CRT.amber }
  ].map((c) => [
    `<rect x="266" y="${c.y}" width="200" height="40" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(274, c.y + 13, c.title, { fill: c.color, size: 5.1 }),
    label(274, c.y + 24, c.line1, { fill: CRT.green, size: 4.4, weight: 'normal' }),
    label(274, c.y + 34, c.line2, { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'POLITICAL CARTOON: HERBLOCK, "FIRE!" — McCARTHYISM (1950)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · WASHINGTON POST (JUNE 17, 1950)`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="242" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(135, 56, '"HYSTERIA" TORCH', { fill: CRT.red, size: 5.4, anchor: 'middle' }),
    `<rect x="40" y="70" width="190" height="42" rx="3" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(135, 88, 'McCARTHYISM: UNPROVEN LISTS', { fill: CRT.amber, size: 4.7, anchor: 'middle' }),
    label(135, 102, 'BLACKLISTS · LOYALTY OATHS', { fill: CRT.muted, size: 4.1, anchor: 'middle', weight: 'normal' }),
    `<rect x="40" y="124" width="190" height="66" rx="3" fill="${CRT.bg}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(135, 142, '1954: ARMY–McCARTHY HEARINGS', { fill: CRT.cyan, size: 4.7, anchor: 'middle' }),
    label(135, 156, 'MURROW TV BROADCAST & WELCH:', { fill: CRT.green, size: 4.2, anchor: 'middle' }),
    label(135, 169, '"HAVE YOU NO SENSE OF DECENCY?"', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    label(135, 182, 'SENATE CENSURES McCARTHY (1954)', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    callouts,
    arrow(256, 68, 264, 68, CRT.red, 1.3),
    arrow(256, 114, 264, 114, CRT.cyan, 1.3),
    arrow(256, 162, 264, 162, CRT.amber, 1.3),
    `<rect x="14" y="212" width="452" height="20" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 225, 'HERBLOCK COINED "McCARTHYISM" IN 1950 TO WARN THAT ANTICOMMUNIST HYSTERIA ERODED FREE SPEECH & DUE PROCESS.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Retro-OS CRT analysis of Herblocks June 1950 Washington Post cartoon Fire critiquing McCarthyism, loyalty oaths, blacklists, and the 1954 Army-McCarthy Hearings', body, '0 0 480 242');
}

// ---------------------------------------------------------------------------
// 64. Unit 11 — 1950s Civil Rights Milestones Matrix
// ---------------------------------------------------------------------------
function renderCivilRightsMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · NAACP PRECEDENT & COLD WAR PRESSURE' : 'HONORS · 1950S CIVIL RIGHTS BREAKTHROUGHS';

  const rows = [
    { yr: '1948', event: 'EXEC. ORDER 9981', desc: 'Truman desegregates U.S. armed forces (1947: Jackie Robinson)', color: CRT.cyan },
    { yr: '1954', event: 'BROWN V. BOARD', desc: 'Thurgood Marshall wins 9–0 ruling overturning Plessy in schools', color: CRT.green },
    { yr: '1955', event: 'EMMETT TILL', desc: 'Mamie Till-Mobley’s open-casket funeral shocks the nation', color: CRT.red },
    { yr: '1955–56', event: 'MONTGOMERY BOYCOTT', desc: 'Rosa Parks & MLK Jr. win bus desegregation; SCLC forms (1957)', color: CRT.amber },
    { yr: '1957', event: 'LITTLE ROCK NINE', desc: 'Eisenhower sends 101st Airborne to enforce Central High integration', color: CRT.green }
  ];

  const rowEls = rows.map((r, i) => {
    const y = 44 + i * 29;
    return [
      `<rect x="14" y="${y}" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${r.color}" stroke-width="1.1"/>`,
      label(24, y + 15, r.yr, { fill: r.color, size: 5.0 }),
      label(78, y + 15, r.event, { fill: CRT.green, size: 4.8 }),
      label(198, y + 15, r.desc, { fill: CRT.muted, size: 4.3, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, '1950S CIVIL RIGHTS MILESTONES MATRIX (1947–1957)', { fill: CRT.green, size: 8.2 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    rowEls,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'LEGAL VICTORIES & GRASSROOTS BOYCOTTS MET "MASSIVE RESISTANCE," SETTING UP THE 1960S MOVEMENT.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Five-row milestone matrix of 1950s Civil Rights breakthroughs: Executive Order 9981 (1948), Brown v. Board of Education (1954), Emmett Till (1955), Montgomery Bus Boycott (1955-1956), and Little Rock Nine (1957)', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 65. Unit 11 — Horizontal Timeline (1947 → 1957)
// ---------------------------------------------------------------------------
function renderUnit11Timeline() {
  const events = [
    { x: 48, date: '1947', title: 'TRUMAN DOCTRINE', sub: 'CONTAINMENT', color: CRT.cyan, up: true },
    { x: 142, date: '1949', title: 'NATO / CHINA', sub: 'SOVIET A-BOMB', color: CRT.red, up: false },
    { x: 236, date: '1950', title: 'KOREA / McCARTHY', sub: 'WHEELING SPEECH', color: CRT.amber, up: true },
    { x: 326, date: '1954', title: 'BROWN V. BOARD', sub: '& SENATE CENSURE', color: CRT.green, up: false },
    { x: 410, date: '1957', title: 'SPUTNIK / ROCK', sub: 'SPACE & LITTLE ROCK', color: CRT.cyan, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.4, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.3, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 11 TIMELINE · EARLY COLD WAR & 1950S AMERICA (1947 → 1957)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1947–1953 LOCKED IN CONTAINMENT, NUCLEAR RIVALRY, KOREAN STALEMATE & SECOND RED SCARE.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1954–1957 COMBINED SUBURBAN BOOM & SPACE RACE WITH HISTORIC EARLY CIVIL RIGHTS BREAKTHROUGHS.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 11 from 1947 Truman Doctrine through 1949 NATO and China, 1950 Korea and McCarthy, and 1954 Brown v. Board and censure to 1957 Sputnik and Little Rock', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 66. Unit 12 — Vietnam War Map (1964–1975)
// ---------------------------------------------------------------------------
function renderVietnamWarMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · NATIONALIST INSURGENCY & TET' : tier === 'standard' ? 'STANDARD · 17TH PARALLEL & HO CHI MINH TRAIL' : 'HONORS · VIETNAM WAR THEATER (1964–1975)';

  const body = [
    label(14, 18, 'VIETNAM WAR MAP: 17TH PARALLEL, HO CHI MINH TRAIL & TET (1964–1975)', { fill: CRT.green, size: 7.7 }),
    label(14, 30, `${tierLabel} · NORTH VS. SOUTH VIETNAM`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // North & South Vietnam schematic blocks
    `<rect x="234" y="52" width="144" height="52" rx="3" fill="${CRT.red}" fill-opacity="0.14" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(306, 70, 'NORTH VIETNAM (HANOI)', { fill: CRT.red, size: 4.9, anchor: 'middle' }),
    label(306, 84, 'HO CHI MINH · GULF OF TONKIN', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<line x1="220" y1="110" x2="392" y2="110" stroke="${CRT.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>`,
    label(306, 120, '17TH PARALLEL (DMZ)', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    `<rect x="234" y="128" width="144" height="54" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(306, 146, 'SOUTH VIETNAM (SAIGON)', { fill: CRT.cyan, size: 4.9, anchor: 'middle' }),
    label(306, 160, 'TET TARGETS: HUẾ · KHE SANH · SAIGON', { fill: CRT.green, size: 3.9, anchor: 'middle' }),
    label(306, 172, 'FALL OF SAIGON (APRIL 1975)', { fill: CRT.red, size: 3.9, anchor: 'middle' }),
    // Laos & Cambodia + Ho Chi Minh Trail
    `<rect x="44" y="64" width="150" height="108" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(119, 82, 'LAOS & CAMBODIA', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(119, 98, 'HO CHI MINH TRAIL', { fill: CRT.red, size: 4.6, anchor: 'middle' }),
    label(119, 112, 'Supply route bypassing DMZ', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(119, 126, '1970 U.S. Cambodia Incursion', { fill: CRT.cyan, size: 3.9, anchor: 'middle' }),
    label(119, 140, 'sparked Kent State protests', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    arrow(234, 78, 170, 96, CRT.red, 1.5),
    arrow(170, 122, 232, 152, CRT.red, 1.5),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'THE 1968 TET OFFENSIVE SHATTERED U.S. OFFICIAL OPTIMISM, WIDENING THE CREDIBILITY GAP AT HOME.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('War map of the Vietnam War (1964-1975) showing North Vietnam, the 17th parallel DMZ, the Ho Chi Minh Trail through Laos and Cambodia, Tet Offensive targets, and Saigon', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 67. Unit 12 — Cuban Missile Crisis Map (Oct. 1962)
// ---------------------------------------------------------------------------
function renderCubanMissileMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · QUARANTINE & TURKEY BACKCHANNEL' : tier === 'standard' ? 'STANDARD · 13 DAYS ON THE BRINK' : 'HONORS · CUBAN MISSILE CRISIS (OCT. 1962)';

  const body = [
    label(14, 18, 'CUBAN MISSILE CRISIS: 90 MILES & NAVAL QUARANTINE (OCT. 1962)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · JFK, EXCOMM & KHRUSHCHEV`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // US cities range ring
    `<rect x="28" y="54" width="180" height="62" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(118, 72, 'UNITED STATES (90 MI. NORTH)', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(118, 86, 'MRBM RANGE (1,100 MI): DC · ATL · DALLAS', { fill: CRT.amber, size: 4.0, anchor: 'middle' }),
    label(118, 100, 'IRBM RANGE (2,200 MI): MOST OF U.S.', { fill: CRT.red, size: 4.0, anchor: 'middle' }),
    // Cuba missile sites
    `<rect x="52" y="132" width="134" height="44" rx="3" fill="${CRT.red}" fill-opacity="0.18" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(119, 150, 'CUBA (CASTRO)', { fill: CRT.red, size: 5.0, anchor: 'middle' }),
    label(119, 164, 'SOVIET MISSILE SITES (U-2 PHOTOS)', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Naval quarantine arc & Soviet ships
    `<path d="M220 56 Q266 116 220 176" fill="none" stroke="${CRT.green}" stroke-width="2" stroke-dasharray="4 3"/>`,
    label(264, 118, 'U.S. NAVAL QUARANTINE', { fill: CRT.green, size: 4.4 }),
    arrow(364, 116, 260, 116, CRT.red, 1.6, true),
    label(366, 104, 'SOVIET SHIPS', { fill: CRT.red, size: 4.6 }),
    label(366, 116, 'HALTED AT LINE', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    // Resolution box
    `<rect x="258" y="136" width="176" height="42" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(346, 152, 'BACKCHANNEL DEAL:', { fill: CRT.amber, size: 4.5, anchor: 'middle' }),
    label(346, 164, 'USSR removes Cuba missiles;', { fill: CRT.green, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(346, 174, 'U.S. pledges no invasion + removes Turkey Jupiter missiles', { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'AFTER 13 DAYS ON THE NUCLEAR BRINK, BOTH SIDES CREATED A HOTLINE & SIGNED THE 1963 LIMITED TEST BAN TREATY.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Crisis map of the October 1962 Cuban Missile Crisis showing Soviet missile range over U.S. cities, the U.S. naval quarantine line halting Soviet ships, and the diplomatic settlement', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 68. Unit 12 — 1960s Civil Rights Flashpoints Map
// ---------------------------------------------------------------------------
function renderCivilRightsTimelineMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · DE JURE & DE FACTO FLASHPOINTS' : tier === 'standard' ? 'STANDARD · KEY 1960S PROTEST SITES' : 'HONORS · 1960S CIVIL RIGHTS FLASHPOINTS';

  const sites = [
    { x: 356, y: 88, title: 'GREENSBORO (1960)', sub: 'SNCC SIT-INS', color: CRT.cyan },
    { x: 344, y: 60, title: 'WASHINGTON (1963)', sub: 'MARCH ON WASH.', color: CRT.green },
    { x: 250, y: 112, title: 'BIRMINGHAM (1963)', sub: 'MLK JAIL LETTER', color: CRT.amber },
    { x: 244, y: 146, title: 'SELMA (1965)', sub: 'BLOODY SUNDAY', color: CRT.red },
    { x: 184, y: 132, title: 'MISSISSIPPI (1964)', sub: 'FREEDOM SUMMER', color: CRT.cyan },
    { x: 64, y: 120, title: 'WATTS / L.A. (1965)', sub: 'URBAN REBELLION', color: CRT.red }
  ];

  const els = sites.map((s) => [
    `<circle cx="${s.x}" cy="${s.y}" r="4.2" fill="${s.color}" stroke="${CRT.bg}" stroke-width="1"/>`,
    label(s.x, s.y - 8, s.title, { fill: s.color, size: 4.3, anchor: 'middle' }),
    label(s.x, s.y + 11, s.sub, { fill: CRT.muted, size: 3.7, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, '1960S CIVIL RIGHTS FLASHPOINTS: SOUTH TO URBAN NORTH/WEST', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · NONVIOLENT DIRECT ACTION & BLACK POWER`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Freedom Rides route across South
    `<path d="M344 64 L356 88 L250 112 L244 146 L184 132" fill="none" stroke="${CRT.amber}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    label(292, 92, 'FREEDOM RIDES (1961)', { fill: CRT.amber, size: 4.0, anchor: 'middle' }),
    els,
    `<rect x="24" y="160" width="412" height="22" rx="3" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(34, 174, 'GRASSROOTS PROTESTS WON THE 1964 CIVIL RIGHTS ACT & 1965 VOTING RIGHTS ACT; URBAN INEQUALITY SPARKED BLACK POWER.', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'SCLC, SNCC, CORE & NAACP COORDINATED MARCHES, VOTER DRIVES & LITIGATION FROM GREENSBORO TO SELMA.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of 1960s Civil Rights flashpoints showing Greensboro sit-ins (1960), Freedom Rides (1961), Birmingham and March on Washington (1963), Mississippi Freedom Summer (1964), Selma Bloody Sunday (1965), and Watts (1965)', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 69. Unit 12 — U.S. Troop Levels vs. Public Opposition in Vietnam (1964–1973)
// ---------------------------------------------------------------------------
function renderVietnamOpinionChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · CREDIBILITY GAP & TET CROSSOVER' : 'HONORS · TROOPS VS. PUBLIC SUPPORT (1964–1973)';

  const pts = [
    { x: 48, yr: '1964', troops: '23K', tPct: 6, opp: 24, color: CRT.cyan },
    { x: 126, yr: '1966', troops: '385K', tPct: 72, opp: 35, color: CRT.amber },
    { x: 204, yr: '1968 (TET)', troops: '536K', tPct: 98, opp: 54, color: CRT.red },
    { x: 282, yr: '1970', troops: '335K', tPct: 62, opp: 58, color: CRT.amber },
    { x: 360, yr: '1973', troops: '24K', tPct: 6, opp: 62, color: CRT.green }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = pts.map((p) => {
    const hT = Math.max(5, Math.round((p.tPct / 100) * maxH));
    const hO = Math.round((p.opp / 100) * maxH);
    return [
      `<rect x="${p.x}" y="${baseY - hT}" width="24" height="${hT}" rx="2" fill="${p.color}" fill-opacity="0.28" stroke="${p.color}" stroke-width="1.3"/>`,
      label(p.x + 12, baseY - hT - 5, p.troops, { fill: p.color, size: 4.3, anchor: 'middle' }),
      `<rect x="${p.x + 28}" y="${baseY - hO}" width="24" height="${hO}" rx="2" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1.2"/>`,
      label(p.x + 40, baseY - hO - 5, `${p.opp}%`, { fill: CRT.red, size: 4.3, anchor: 'middle' }),
      label(p.x + 26, baseY + 13, p.yr, { fill: CRT.green, size: 4.6, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'U.S. TROOPS IN VIETNAM VS. PUBLIC "MISTAKE" POLLING (1964–1973)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · VIETNAMIZATION & ANTIWAR MOVEMENT`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="176" y="40" width="8" height="8" rx="1" fill="${CRT.cyan}" fill-opacity="0.30" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(188, 47, 'U.S. TROOPS (PEAK 536K)', { fill: CRT.cyan, size: 4.4 }),
    `<rect x="294" y="40" width="8" height="8" rx="1" fill="${CRT.red}" fill-opacity="0.28" stroke="${CRT.red}" stroke-width="1"/>`,
    label(306, 47, '% CALLING WAR A "MISTAKE"', { fill: CRT.red, size: 4.4 }),
    `<line x1="32" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, 'AFTER THE 1968 TET OFFENSIVE, A MAJORITY OF AMERICANS VIEWED THE WAR AS A MISTAKE—DRIVING VIETNAMIZATION.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart comparing U.S. troop deployments in Vietnam (peaking at 536,000 in 1968) with rising public opposition calling the war a mistake from 1964 to 1973', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 70. Unit 12 — LBJ's Great Society Matrix
// ---------------------------------------------------------------------------
function renderGreatSocietyMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · GREAT SOCIETY VS. GUNS & BUTTER' : 'HONORS · LBJ’S GREAT SOCIETY PROGRAMS';

  const rows = [
    { area: 'WAR ON POVERTY', prog: 'Economic Opportunity Act (1964) · Job Corps · VISTA', color: CRT.amber },
    { area: 'HEALTHCARE', prog: 'Medicare (seniors 65+) & Medicaid (low-income families, 1965)', color: CRT.cyan },
    { area: 'EDUCATION', prog: 'Elementary & Secondary Education Act (1965) & Head Start', color: CRT.green },
    { area: 'CIVIL RIGHTS', prog: 'Civil Rights Act (1964), Voting Rights Act (1965), Fair Housing (1968)', color: CRT.green },
    { area: 'IMMIGRATION', prog: 'Immigration Act of 1965 (ended 1924 national-origin quotas)', color: CRT.cyan }
  ];

  const rowEls = rows.map((r, i) => {
    const y = 44 + i * 29;
    return [
      `<rect x="14" y="${y}" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${r.color}" stroke-width="1.1"/>`,
      label(24, y + 15, r.area, { fill: r.color, size: 4.8 }),
      label(138, y + 15, r.prog, { fill: CRT.green, size: 4.4, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'LBJ’S GREAT SOCIETY: EXPANDING THE LIBERAL STATE (1964–1968)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    rowEls,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'GREAT SOCIETY CUT POVERTY SHARPLY BEFORE VIETNAM "GUNS VS. BUTTER" SPENDING SQUEEZED DOMESTIC FUNDING.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Five-row matrix summarizing LBJs Great Society legislation across War on Poverty, Medicare and Medicaid, Education and Head Start, Civil Rights, and the Immigration Act of 1965', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 71. Unit 12 — Horizontal Timeline (1961 → 1973)
// ---------------------------------------------------------------------------
function renderUnit12Timeline() {
  const events = [
    { x: 44, date: '1961', title: 'BAY OF PIGS', sub: '& BERLIN WALL', color: CRT.amber, up: true },
    { x: 118, date: '1962', title: 'MISSILE CRISIS', sub: '13 DAYS BRINK', color: CRT.red, up: false },
    { x: 194, date: '1963', title: 'MARCH ON WASH.', sub: '& JFK ASSASSIN.', color: CRT.cyan, up: true },
    { x: 270, date: '1964–65', title: 'CRA / VRA / TONKIN', sub: 'GREAT SOCIETY', color: CRT.green, up: false },
    { x: 346, date: '1968', title: 'TET / MLK / RFK', sub: 'CHICAGO DNC', color: CRT.red, up: true },
    { x: 416, date: '1973', title: 'PARIS ACCORDS', sub: '& WAR POWERS ACT', color: CRT.cyan, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.0, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.1, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 12 TIMELINE · THE 1960S, CIVIL RIGHTS & VIETNAM (1961 → 1973)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1961–1965 BROUGHT CUBAN BRINKMANSHIP, GREAT SOCIETY REFORMS & LANDMARK CIVIL RIGHTS LAWS.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1968–1973 SAW VIETNAM ESCALATION, EXPANDING RIGHTS MOVEMENTS & EROSION OF TRUST IN GOVERNMENT.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 12 from 1961 Bay of Pigs and Berlin Wall through 1962 Cuban Missile Crisis, 1963 March on Washington and JFK assassination, 1964-1965 CRA/VRA/Tonkin, and 1968 Tet/MLK/RFK to 1973 Paris Accords and War Powers Act', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 72. Unit 13 — The Reagan Coalition Hub Diagram (1980)
// ---------------------------------------------------------------------------
function renderReaganCoalitionDiagram(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · SUN BELT REALIGNMENT & NEOCONSERVATIVES' : tier === 'standard' ? 'STANDARD · CONSERVATIVE RESURGENCE' : 'HONORS · THE 1980 REAGAN COALITION';

  const pillars = [
    { x: 18, y: 46, title: 'FISCAL CONSERVATIVES', sub: 'Tax cuts, deregulation,', sub2: 'supply-side economics', color: CRT.cyan },
    { x: 266, y: 46, title: 'RELIGIOUS RIGHT', sub: 'Moral Majority (Falwell),', sub2: 'traditional family values', color: CRT.amber },
    { x: 18, y: 136, title: 'COLD WAR HAWKS', sub: 'Military buildup, SDI,', sub2: 'rollback & neoconservatives', color: CRT.red },
    { x: 266, y: 136, title: 'REAGAN DEMOCRATS', sub: 'Working-class & Sun Belt', sub2: 'voters leaving liberalism', color: CRT.green }
  ];

  const boxes = pillars.map((p) => [
    `<rect x="${p.x}" y="${p.y}" width="176" height="48" rx="4" fill="${CRT.panel}" stroke="${p.color}" stroke-width="1.3"/>`,
    label(p.x + 88, p.y + 14, p.title, { fill: p.color, size: 5.0, anchor: 'middle' }),
    label(p.x + 88, p.y + 27, p.sub, { fill: CRT.green, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(p.x + 88, p.y + 39, p.sub2, { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'THE REAGAN COALITION: UNITING CONSERVATIVE AMERICA (1980)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    boxes,
    // Center hub
    `<rect x="166" y="96" width="128" height="38" rx="5" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(230, 113, 'REAGAN COALITION', { fill: CRT.green, size: 5.3, anchor: 'middle' }),
    label(230, 125, '1980 & 1984 LANDSLIDES', { fill: CRT.amber, size: 4.0, anchor: 'middle' }),
    arrow(194, 72, 206, 94, CRT.cyan, 1.4),
    arrow(266, 72, 254, 94, CRT.amber, 1.4),
    arrow(194, 156, 206, 136, CRT.red, 1.4),
    arrow(266, 156, 254, 136, CRT.green, 1.4),
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'STAGFLATION, WATERGATE & IRAN HOSTAGE CRISIS HELPED FUSE FOUR CONSERVATIVE STREAMS INTO A GOVERNING MAJORITY.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Hub diagram showing the four pillars of the 1980 Reagan Coalition: Fiscal Conservatives, Religious Right (Moral Majority), Cold War Hawks, and Reagan Democrats', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 73. Unit 13 — U.S. National Debt & Top Tax Rate Chart (1976–1992)
// ---------------------------------------------------------------------------
function renderDebtDeficitChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · SUPPLY-SIDE DEFICIT EXPLOSION' : tier === 'standard' ? 'STANDARD · TAX CUTS & NATIONAL DEBT' : 'HONORS · TOP TAX RATE VS. NATIONAL DEBT (1976–1992)';

  const pts = [
    { x: 48, yr: '1976', tax: '70%', debt: '$0.6T', tPct: 70, dPct: 16, color: CRT.cyan },
    { x: 136, yr: '1980', tax: '70%', debt: '$0.9T', tPct: 70, dPct: 24, color: CRT.amber },
    { x: 224, yr: '1984', tax: '50%', debt: '$1.6T', tPct: 50, dPct: 42, color: CRT.amber },
    { x: 312, yr: '1988', tax: '28%', debt: '$2.6T', tPct: 28, dPct: 68, color: CRT.red },
    { x: 400, yr: '1992', tax: '31%', debt: '$4.0T', tPct: 31, dPct: 98, color: CRT.red }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = pts.map((p) => {
    const hT = Math.round((p.tPct / 100) * maxH);
    const hD = Math.round((p.dPct / 100) * maxH);
    return [
      `<rect x="${p.x - 24}" y="${baseY - hT}" width="22" height="${hT}" rx="2" fill="${CRT.cyan}" fill-opacity="0.24" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
      label(p.x - 13, baseY - hT - 5, p.tax, { fill: CRT.cyan, size: 4.3, anchor: 'middle' }),
      `<rect x="${p.x + 2}" y="${baseY - hD}" width="22" height="${hD}" rx="2" fill="${p.color}" fill-opacity="0.30" stroke="${p.color}" stroke-width="1.3"/>`,
      label(p.x + 13, baseY - hD - 5, p.debt, { fill: p.color, size: 4.3, anchor: 'middle' }),
      label(p.x, baseY + 13, p.yr, { fill: CRT.green, size: 4.9, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'REAGANOMICS: TOP INCOME TAX RATE VS. NATIONAL DEBT (1976–1992)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · ERTA (1981), TAX REFORM (1986) & DEFENSE BUILDUP`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="176" y="40" width="8" height="8" rx="1" fill="${CRT.cyan}" fill-opacity="0.28" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(188, 47, 'TOP MARGINAL TAX RATE %', { fill: CRT.cyan, size: 4.4 }),
    `<rect x="304" y="40" width="8" height="8" rx="1" fill="${CRT.red}" fill-opacity="0.30" stroke="${CRT.red}" stroke-width="1"/>`,
    label(316, 47, 'FEDERAL DEBT ($ TRILLIONS)', { fill: CRT.red, size: 4.4 }),
    `<line x1="24" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, 'TAX CUTS + DEFENSE SPENDING + UNTOUCHED SOCIAL SECURITY/MEDICARE NEARLY TRIPLED THE NATIONAL DEBT UNDER REAGAN.', { fill: CRT.muted, size: 4.0, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart comparing top U.S. marginal income tax rates dropping from 70 percent to 28 percent against the federal national debt rising from 0.9 trillion to 2.6 trillion under Reagan and 4.0 trillion by 1992', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 74. Unit 13 — End of the Cold War in Europe Map (1989–1991)
// ---------------------------------------------------------------------------
function renderColdWarEndMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · HISTORIOGRAPHY OF SOVIET COLLAPSE' : tier === 'standard' ? 'STANDARD · FALL OF BERLIN WALL & USSR' : 'HONORS · END OF THE COLD WAR (1989–1991)';

  const body = [
    label(14, 18, 'END OF THE COLD WAR IN EUROPE (1989–1991)', { fill: CRT.green, size: 8.3 }),
    label(14, 30, `${tierLabel} · GLASNOST, PERESTROIKA & 15 REPUBLICS`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Germany reunified
    `<rect x="28" y="54" width="114" height="70" rx="4" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(85, 74, 'GERMANY REUNIFIED', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    label(85, 88, 'BERLIN WALL FALLS', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(85, 100, '(NOV. 9, 1989)', { fill: CRT.green, size: 4.1, anchor: 'middle' }),
    label(85, 114, 'REAGAN: "TEAR DOWN!"', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
    // Eastern Europe revolutions
    `<rect x="154" y="54" width="128" height="70" rx="4" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(218, 72, '1989 REVOLUTIONS', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    label(218, 86, 'POLAND (SOLIDARITY)', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    label(218, 98, 'HUNGARY · CZECH. · ROM.', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(218, 112, 'WARSAW PACT DISSOLVES', { fill: CRT.amber, size: 3.9, anchor: 'middle' }),
    // USSR dissolves into 15 republics
    `<rect x="294" y="54" width="138" height="70" rx="4" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(363, 72, 'USSR DISSOLVES (1991)', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(363, 86, '15 INDEPENDENT REPUBLICS', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    label(363, 98, 'RUSSIA · UKRAINE · BALTICS', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
    label(363, 112, 'GORBACHEV RESIGNS DEC. 1991', { fill: CRT.green, size: 3.8, anchor: 'middle' }),
    // Bottom comparison strip
    `<rect x="28" y="136" width="404" height="44" rx="3" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 152, 'WHY DID THE COLD WAR END? HISTORIANS WEIGH THREE FACTORS:', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(230, 166, '1) REAGAN ARMS & DIPLOMATIC PRESSURE  |  2) GORBACHEV’S GLASNOST/PERESTROIKA  |  3) INTERNAL SOVIET COLLAPSE', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'THE 1987 INF TREATY & PEACEFUL 1989 REVOLUTIONS ENDED 45 YEARS OF BIPOLAR SUPERPOWER STANDOFF.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Map of the end of the Cold War in Europe (1989-1991) showing the fall of the Berlin Wall, German reunification, 1989 Eastern European revolutions, and dissolution of the USSR into 15 republics', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 75. Unit 13 — Iran–Contra Affair Flow Diagram (1985–1987)
// ---------------------------------------------------------------------------
function renderIranContraFlow(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · BOLAND AMENDMENT & OVERSIGHT' : 'HONORS · THE IRAN–CONTRA AFFAIR (1985–1987)';

  const nodes = [
    { x: 18, y: 54, w: 128, title: '1. SECRET ARMS TO IRAN', sub: 'NSC aides sell missiles to', sub2: 'Iran to free U.S. hostages', color: CRT.amber },
    { x: 166, y: 54, w: 128, title: '2. DIVERTED PROFITS', sub: 'Oliver North & staff channel', sub2: 'millions off-the-books', color: CRT.red },
    { x: 314, y: 54, w: 128, title: '3. NICARAGUAN CONTRAS', sub: 'Funded anti-Sandinista rebels', sub2: 'violating Boland Amendment', color: CRT.cyan }
  ];

  const boxes = nodes.map((n) => [
    `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="56" rx="4" fill="${CRT.panel}" stroke="${n.color}" stroke-width="1.3"/>`,
    label(n.x + n.w / 2, n.y + 16, n.title, { fill: n.color, size: 4.8, anchor: 'middle' }),
    label(n.x + n.w / 2, n.y + 30, n.sub, { fill: CRT.green, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(n.x + n.w / 2, n.y + 42, n.sub2, { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'THE IRAN–CONTRA AFFAIR: COVERT DIVERSION FLOW (1985–1987)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · EXECUTIVE OVERREACH VS. CONGRESS`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    boxes,
    arrow(148, 82, 164, 82, CRT.red, 1.8),
    arrow(296, 82, 312, 82, CRT.cyan, 1.8),
    `<rect x="18" y="126" width="424" height="54" rx="4" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(230, 143, 'CONSTITUTIONAL & POLITICAL FALLOUT (1987)', { fill: CRT.amber, size: 4.9, anchor: 'middle' }),
    label(230, 157, '• Violated U.S. policy against arms-for-hostages & Congress’s Boland Amendment ban on Contra aid', { fill: CRT.green, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(230, 170, '• Televised hearings convicted Oliver North & John Poindexter (later overturned on immunity/pardoned)', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<rect x="14" y="192" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 206, 'LIKE WATERGATE, IRAN–CONTRA REVIVED CONSTITUTIONAL DEBATE OVER CONGRESSIONAL OVERSIGHT OF THE PRESIDENCY.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Flow diagram of the 1985-1987 Iran-Contra affair tracing secret missile sales to Iran, diverted funds managed by Oliver North, and illegal aid to the Nicaraguan Contras violating the Boland Amendment', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 76. Unit 13 — Reagan's 1980 & 1984 Electoral Landslides Map
// ---------------------------------------------------------------------------
function render19801984ElectionMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · SUN BELT & WORKING-CLASS REALIGNMENT' : 'HONORS · 1980 & 1984 ELECTORAL LANDSLIDES';

  const body = [
    label(14, 18, 'REAGAN’S ELECTORAL LANDSLIDES: 1980 (489 EV) & 1984 (525 EV)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · "MORNING IN AMERICA"`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Left: 1980
    `<rect x="14" y="44" width="210" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(119, 62, '1980: REAGAN VS. CARTER', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),
    label(119, 82, 'REAGAN (R): 489 EV (44 STATES)', { fill: CRT.red, size: 4.7, anchor: 'middle' }),
    label(119, 96, 'CARTER (D): 49 EV (6 STATES + DC)', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
    label(119, 118, '• Won South, West & suburbs', { fill: CRT.green, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(119, 132, '• Stagflation + Iran Hostage Crisis', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(119, 146, '• GOP won Senate majority', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(119, 168, '"ARE YOU BETTER OFF?"', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    // Right: 1984
    `<rect x="236" y="44" width="210" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(341, 62, '1984: REAGAN VS. MONDALE', { fill: CRT.red, size: 5.3, anchor: 'middle' }),
    label(341, 82, 'REAGAN (R): 525 EV (49 STATES)', { fill: CRT.red, size: 4.7, anchor: 'middle' }),
    label(341, 96, 'MONDALE (D): 13 EV (MN + DC)', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
    label(341, 118, '• Geraldine Ferraro: 1st woman', { fill: CRT.green, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(341, 132, '  major-party VP nominee', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(341, 146, '• Economic rebound & optimism', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(341, 168, '"MORNING IN AMERICA"', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'REAGAN’S 49-STATE SWEEP IN 1984 CONSOLIDATED A DURABLE CONSERVATIVE REALIGNMENT IN THE SOUTH & WEST.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Two-panel electoral comparison of Ronald Reagans 1980 victory over Jimmy Carter (489 electoral votes) and his 1984 49-state landslide over Walter Mondale and Geraldine Ferraro (525 electoral votes)', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 77. Unit 13 — Horizontal Timeline (1972 → 1991)
// ---------------------------------------------------------------------------
function renderUnit13Timeline() {
  const events = [
    { x: 44, date: '1972–74', title: 'CHINA & WATERGATE', sub: 'NIXON RESIGNS', color: CRT.amber, up: true },
    { x: 118, date: '1979', title: 'IRAN HOSTAGE', sub: '& STAGFLATION', color: CRT.red, up: false },
    { x: 194, date: '1981', title: 'ERTA / PATCO', sub: 'REAGANOMICS', color: CRT.cyan, up: true },
    { x: 270, date: '1987', title: 'INF TREATY', sub: '"TEAR DOWN WALL"', color: CRT.green, up: false },
    { x: 346, date: '1989', title: 'BERLIN WALL', sub: 'FALLS NOV. 9', color: CRT.cyan, up: true },
    { x: 416, date: '1991', title: 'USSR ENDS', sub: '& GULF WAR', color: CRT.green, up: false }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.0, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.1, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 13 TIMELINE · THE 1970S & CONSERVATIVE RESURGENCE (1972 → 1991)', { fill: CRT.green, size: 7.9 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1972–1980 WATERGATE, STAGFLATION & IRAN CRISIS FUELED THE NEW RIGHT & REAGAN’S 1980 VICTORY.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '1981–1991 RESHAPED TAX/REGULATORY POLICY AND ENDED THE COLD WAR WITH THE 1991 SOVIET COLLAPSE.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 13 from 1972 China visit and Watergate through 1979 Iran Hostage Crisis, 1981 ERTA and PATCO strike, 1987 INF Treaty, and 1989 fall of the Berlin Wall to 1991 dissolution of the USSR and Gulf War', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 78. Unit 14 — Post-9/11 Middle East & Central Asia War Map (2001–2008)
// ---------------------------------------------------------------------------
function renderMiddleEastWarMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · ASYMMETRIC WARFARE & WMD DEBATE' : tier === 'standard' ? 'STANDARD · AFGHANISTAN & IRAQ WARS' : 'HONORS · POST-9/11 WAR ON TERROR (2001–2008)';

  const body = [
    label(14, 18, 'POST-9/11 MIDDLE EAST & CENTRAL ASIA WAR MAP (2001–2008)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · ENDURING FREEDOM & IRAQI FREEDOM`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Iraq
    `<rect x="28" y="56" width="122" height="90" rx="4" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(89, 76, 'IRAQ (2003)', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(89, 90, 'OP. IRAQI FREEDOM', { fill: CRT.amber, size: 4.1, anchor: 'middle' }),
    label(89, 104, 'Saddam Hussein ousted', { fill: CRT.green, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(89, 116, 'No WMDs found;', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(89, 128, 'prolonged insurgency', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Kuwait staging
    `<rect x="76" y="154" width="74" height="26" rx="3" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(113, 170, 'KUWAIT STAGING', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    arrow(113, 152, 104, 148, CRT.cyan, 1.5),
    // Iran in middle
    `<rect x="164" y="64" width="104" height="82" rx="4" fill="${CRT.bg}" stroke="${CRT.muted}" stroke-width="1.1"/>`,
    label(216, 100, 'IRAN', { fill: CRT.muted, size: 5.4, anchor: 'middle' }),
    label(216, 116, '(BETWEEN BOTH WARS)', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
    // Afghanistan & Pakistan
    `<rect x="282" y="54" width="148" height="78" rx="4" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(356, 72, 'AFGHANISTAN (2001)', { fill: CRT.amber, size: 5.0, anchor: 'middle' }),
    label(356, 86, 'OP. ENDURING FREEDOM', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    label(356, 100, 'Taliban & al-Qaeda targeted;', { fill: CRT.green, size: 3.9, anchor: 'middle', weight: 'normal' }),
    label(356, 114, 'NATO Art. 5 & N. Alliance', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="282" y="140" width="148" height="40" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(356, 156, 'PAKISTAN BORDER REGION', { fill: CRT.amber, size: 4.2, anchor: 'middle' }),
    label(356, 170, 'Supply routes & militant sanctuaries', { fill: CRT.muted, size: 3.8, anchor: 'middle', weight: 'normal' }),
    arrow(356, 138, 356, 133, CRT.amber, 1.3),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'POST-9/11 OPERATIONS SHIFTED FROM BROAD ALLIED ACTION IN AFGHANISTAN TO UNILATERAL-LED INVASION OF IRAQ.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('War map of the post-9/11 Middle East and Central Asia showing Afghanistan (Operation Enduring Freedom, 2001), Pakistan border, Iran, Kuwait, and Iraq (Operation Iraqi Freedom, 2003)', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 79. Unit 14 — 1990s Dot-Com Boom vs. 2008 Housing Crash Chart
// ---------------------------------------------------------------------------
function renderTechBoomChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · DEREGULATION & SUBPRIME FREEZE' : tier === 'standard' ? 'STANDARD · 1990S SURPLUS VS. 2008 CRASH' : 'HONORS · DOT-COM BOOM VS. 2008 CRASH';

  const pts = [
    { x: 48, yr: '1992', sp: '435', budget: '-$290B', sPct: 30, uPct: 75, color: CRT.amber },
    { x: 136, yr: '2000 (DOT-COM)', sp: '1,469', budget: '+$236B SURPLUS', sPct: 95, uPct: 40, color: CRT.green },
    { x: 224, yr: '2002', sp: '880', budget: '-$158B', sPct: 58, uPct: 58, color: CRT.cyan },
    { x: 312, yr: '2007 (PEAK)', sp: '1,565', budget: '-$161B', sPct: 98, uPct: 46, color: CRT.amber },
    { x: 400, yr: '2008–09 CRASH', sp: '676 LOW', budget: '-$1.4T DEF.', sPct: 44, uPct: 96, color: CRT.red }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = pts.map((p) => {
    const hS = Math.round((p.sPct / 100) * maxH);
    const hU = Math.round((p.uPct / 100) * maxH);
    return [
      `<rect x="${p.x - 24}" y="${baseY - hS}" width="22" height="${hS}" rx="2" fill="${p.color}" fill-opacity="0.28" stroke="${p.color}" stroke-width="1.3"/>`,
      label(p.x - 13, baseY - hS - 5, p.sp, { fill: p.color, size: 4.1, anchor: 'middle' }),
      `<rect x="${p.x + 2}" y="${baseY - hU}" width="22" height="${hU}" rx="2" fill="${CRT.red}" fill-opacity="0.22" stroke="${CRT.red}" stroke-width="1.1"/>`,
      label(p.x + 13, baseY - hU - 5, p.budget, { fill: CRT.muted, size: 3.6, anchor: 'middle', weight: 'normal' }),
      label(p.x, baseY + 13, p.yr, { fill: CRT.green, size: 4.4, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, '1990S DOT-COM BOOM VS. 2008 FINANCIAL CRASH (1992–2009)', { fill: CRT.green, size: 8.0 }),
    label(14, 30, `${tierLabel} · S&P 500 & FEDERAL BUDGET SHIFT`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="176" y="40" width="8" height="8" rx="1" fill="${CRT.green}" fill-opacity="0.28" stroke="${CRT.green}" stroke-width="1"/>`,
    label(188, 47, 'S&P 500 LEVEL', { fill: CRT.green, size: 4.4 }),
    `<rect x="276" y="40" width="8" height="8" rx="1" fill="${CRT.red}" fill-opacity="0.24" stroke="${CRT.red}" stroke-width="1"/>`,
    label(288, 47, 'JOBLESS / BUDGET STRAIN', { fill: CRT.red, size: 4.4 }),
    `<line x1="24" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, '1990S TECH GROWTH & SURPLUS GAVE WAY TO SUBPRIME MORTGAGE COLLAPSE, LEHMAN FAILURE & 2008 TARP BAILOUT.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Grouped bar chart comparing S&P 500 booms and busts with federal budget shifts from 1992 through the 2000 dot-com surplus and the 2008-2009 Great Recession crash', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 80. Unit 14 — Post-9/11 Security vs. Civil Liberties Matrix
// ---------------------------------------------------------------------------
function renderSecurityLibertiesMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · FOURTH AMENDMENT & ABU GHRAIB' : tier === 'standard' ? 'STANDARD · PATRIOT ACT & DHS' : 'HONORS · SECURITY VS. CIVIL LIBERTIES';

  const cols = [
    {
      title: 'NATIONAL SECURITY EXPANSION',
      color: CRT.amber,
      x: 14,
      rows: [
        '• USA PATRIOT Act (2001): Expanded',
        '  wiretaps, roving surveillance & records',
        '• DHS (2002) & TSA: Unified border,',
        '  airport & intelligence screening',
        '• AUMF (2001) & Guantanamo Bay:',
        '  Indefinite detention of detainees'
      ]
    },
    {
      title: 'CIVIL LIBERTIES & CRITICISMS',
      color: CRT.cyan,
      x: 236,
      rows: [
        '• Fourth Amendment: ACLU & critics',
        '  challenged warrantless data collection',
        '• Profiling & Islamophobia: Arab,',
        '  Muslim & Sikh Americans targeted',
        '• Interrogation & Abu Ghraib (2004):',
        '  Torture debates & Supreme Court checks'
      ]
    }
  ];

  const blocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="210" height="142" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="210" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 105, 56, c.title, { fill: c.color, size: 5.0, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 10, 80 + i * 17, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.2, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, 'POST-9/11 SECURITY VS. CIVIL LIBERTIES MATRIX (2001–2008)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    blocks,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'AS IN 1917 & 1942, WARTIME FEAR TESTED CONSTITUTIONAL LIMITS ON SURVEILLANCE, DETENTION & DUE PROCESS.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Two-column comparison matrix contrasting post-9/11 national security measures (USA PATRIOT Act, DHS, TSA, AUMF, Guantanamo Bay) with civil liberties concerns (Fourth Amendment, racial profiling, Islamophobia, and Abu Ghraib)', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 81. Unit 14 — Election of 2000 (Bush v. Gore) Map
// ---------------------------------------------------------------------------
function render2000ElectionMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · EQUAL PROTECTION & POLARIZATION' : 'HONORS · ELECTION OF 2000 (BUSH V. GORE)';

  const body = [
    label(14, 18, 'ELECTION OF 2000: BUSH (271 EV) VS. GORE (266 EV)', { fill: CRT.green, size: 8.1 }),
    label(14, 30, `${tierLabel} · RAZOR-THIN FLORIDA RECOUNT`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Left: Electoral Map blocks
    `<rect x="14" y="44" width="268" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<rect x="24" y="54" width="118" height="72" rx="3" fill="${CRT.red}" fill-opacity="0.16" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(83, 82, 'SOUTH, PLAINS & ROCKIES', { fill: CRT.red, size: 4.5, anchor: 'middle' }),
    label(83, 96, 'GEORGE W. BUSH (R)', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(83, 110, '246 EV BEFORE FLORIDA', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="150" y="54" width="122" height="72" rx="3" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(211, 82, 'NORTHEAST, COAST & GL', { fill: CRT.cyan, size: 4.5, anchor: 'middle' }),
    label(211, 96, 'AL GORE (D)', { fill: CRT.cyan, size: 4.4, anchor: 'middle' }),
    label(211, 110, '48.4% POPULAR VOTE', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    `<rect x="24" y="134" width="248" height="42" rx="3" fill="${CRT.bg}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(148, 150, 'FLORIDA (25 EV) DECIDES THE PRESIDENCY:', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(148, 164, '537-VOTE MARGIN · "HANGING CHADS" · 5–4 BUSH V. GORE', { fill: CRT.green, size: 4.1, anchor: 'middle' }),
    // Right tally panel
    `<rect x="292" y="44" width="154" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(369, 62, 'FINAL RESULT', { fill: CRT.green, size: 5.5, anchor: 'middle' }),
    label(302, 84, 'BUSH (R): 271 EV', { fill: CRT.red, size: 5.0 }),
    label(302, 96, '47.9% Popular Vote', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(302, 116, 'GORE (D): 266 EV', { fill: CRT.cyan, size: 5.0 }),
    label(302, 128, '48.4% Popular Vote', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(302, 148, 'DEC. 12, 2000 RULING:', { fill: CRT.amber, size: 4.4 }),
    label(302, 162, 'Halted FL recount citing', { fill: CRT.green, size: 4.0, weight: 'normal' }),
    label(302, 173, 'Equal Protection Clause', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'THE CLOSEST ELECTORAL FINISH SINCE 1876 DEEPENED PARTISAN POLARIZATION HEADING INTO THE 2000S.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Schematic electoral map of the 2000 presidential election showing Al Gore winning the popular vote (48.4%) and George W. Bush winning 271 electoral votes after the 537-vote Florida recount and Bush v. Gore ruling', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 82. Unit 14 — NAFTA & Global Supply Chains Flow Diagram (1993–2000s)
// ---------------------------------------------------------------------------
function renderNaftaTradeDiagram(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · GLOBALIZATION GAINS VS. RUST BELT LOSSES' : 'HONORS · NAFTA & GLOBALIZATION (1993)';

  const body = [
    label(14, 18, 'NAFTA & GLOBAL SUPPLY CHAINS: TRADE GROWTH VS. JOB SHIFTS', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · CANADA · UNITED STATES · MEXICO`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    // Three nations
    `<rect x="24" y="48" width="122" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(85, 67, 'CANADA', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    label(85, 81, 'ENERGY & AUTO PARTS', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<rect x="169" y="48" width="122" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(230, 67, 'UNITED STATES', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    label(230, 81, 'TECH, FINANCE & AG.', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<rect x="314" y="48" width="122" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(375, 67, 'MEXICO', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(375, 81, 'ASSEMBLY & MAQUILADORAS', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    arrow(148, 70, 167, 70, CRT.cyan, 1.5),
    arrow(293, 70, 312, 70, CRT.amber, 1.5),
    // Two outcomes below
    `<rect x="24" y="112" width="198" height="72" rx="4" fill="${CRT.bg}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(123, 128, 'PROPONENTS (CLINTON / WTO)', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    label(123, 144, '• Tripled trilateral trade volume', { fill: CRT.cyan, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(123, 158, '• Lower consumer prices & exports', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(123, 172, '• Tech & service-sector expansion', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<rect x="238" y="112" width="198" height="72" rx="4" fill="${CRT.bg}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(337, 128, 'CRITICS (UNIONS / PEROT)', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(337, 144, '• Rust Belt factory offshoring', { fill: CRT.amber, size: 4.1, anchor: 'middle', weight: 'normal' }),
    label(337, 158, '• Wage pressure & union decline', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(337, 172, '• Small Mexican farm displacement', { fill: CRT.muted, size: 4.0, anchor: 'middle', weight: 'normal' }),
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'NAFTA (1993) & CHINA’S 2001 WTO ENTRY INTEGRATED SUPPLY CHAINS WHILE RESHAPING WORKING-CLASS POLITICS.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Flow diagram of NAFTA (1993) linking Canada, the United States, and Mexico and contrasting trade/consumer gains against Rust Belt manufacturing job losses and Mexican farm displacement', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 83. Unit 14 — Horizontal Timeline (1993 → 2008)
// ---------------------------------------------------------------------------
function renderUnit14Timeline() {
  const events = [
    { x: 40, date: '1993', title: 'NAFTA SIGNED', sub: 'GLOBALIZATION', color: CRT.cyan, up: true },
    { x: 102, date: '1998', title: 'IMPEACHMENT', sub: 'PARTISAN CLASH', color: CRT.amber, up: false },
    { x: 164, date: '2000', title: 'BUSH V. GORE', sub: 'FL RECOUNT', color: CRT.amber, up: true },
    { x: 226, date: '2001', title: '9/11 & PATRIOT', sub: 'AFGHANISTAN WAR', color: CRT.red, up: false },
    { x: 288, date: '2003', title: 'IRAQ WAR', sub: 'WMD CONTROVERSY', color: CRT.red, up: true },
    { x: 350, date: '2005', title: 'KATRINA', sub: 'NEW ORLEANS', color: CRT.cyan, up: false },
    { x: 414, date: '2008', title: 'GREAT RECESS.', sub: 'BANK BAILOUT', color: CRT.red, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 5.1, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 4.0, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 14 TIMELINE · THE 1990S & EARLY 2000S (1993 → 2008)', { fill: CRT.green, size: 8.0 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '1993–2000 COMBINED TECH BOOM & SURPLUSES WITH PARTISAN IMPEACHMENT & THE 2000 RECOUNT.', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(24, 204, '2001–2008 BROUGHT THE WAR ON TERROR, PATRIOT ACT DEBATES, KATRINA & THE 2008 FINANCIAL CRASH.', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 14 from 1993 NAFTA through 1998 Clinton impeachment, 2000 Bush v. Gore, 2001 9/11 and Patriot Act, 2003 Iraq War, and 2005 Hurricane Katrina to the 2008 Great Recession', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 84. Unit 15 — U.S. Unemployment & Recovery Chart (2008–2024)
// ---------------------------------------------------------------------------
function render2008RecoveryChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · STIMULUS, COVID SHOCK & INFLATION' : tier === 'standard' ? 'STANDARD · RECESSION RECOVERY & COVID SPIKE' : 'HONORS · U.S. UNEMPLOYMENT (2008–2024)';

  const pts = [
    { x: 40, yr: '2009', rate: 9.9, note: 'GREAT RECESS.', color: CRT.red },
    { x: 112, yr: '2012', rate: 8.1, note: 'SLOW RECOVERY', color: CRT.amber },
    { x: 184, yr: '2019', rate: 3.7, note: '50-YR LOW', color: CRT.green },
    { x: 256, yr: 'APR 2020', rate: 14.8, note: 'COVID SPIKE', color: CRT.red },
    { x: 328, yr: '2022', rate: 3.6, note: 'REBOUND / INFL.', color: CRT.cyan },
    { x: 400, yr: '2024', rate: 4.0, note: 'LOW UNEMP.', color: CRT.green }
  ];

  const baseY = 166;
  const maxH = 104;
  const bars = pts.map((p) => {
    const h = Math.max(8, Math.round((p.rate / 16) * maxH));
    const y = baseY - h;
    return [
      `<rect x="${p.x}" y="${y}" width="44" height="${h}" rx="2" fill="${p.color}" fill-opacity="0.28" stroke="${p.color}" stroke-width="1.3"/>`,
      label(p.x + 22, y - 13, `${p.rate}%`, { fill: p.color, size: 4.6, anchor: 'middle' }),
      label(p.x + 22, y - 4, p.note, { fill: CRT.muted, size: 3.5, anchor: 'middle', weight: 'normal' }),
      label(p.x + 22, baseY + 13, p.yr, { fill: CRT.green, size: 4.5, anchor: 'middle' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'U.S. UNEMPLOYMENT RATE: GREAT RECESSION TO COVID-19 (2008–2024)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · 2009 STIMULUS, 2020 CARES ACT & POST-COVID INFLATION`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<line x1="28" y1="${baseY}" x2="442" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="190" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 205, 'UNEMPLOYMENT FELL STEADILY FROM 2009 TO 2019, SPIKED TO 14.8% IN APRIL 2020, AND REBOUNDED AMID INFLATION.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Bar chart tracking U.S. unemployment from the 2009 Great Recession peak (9.9%) down to 3.7% in 2019, spiking to 14.8% during April 2020 COVID lockdowns, and rebounding to 3.6-4.0% in 2022-2024', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 85. Unit 15 — Growing Ideological Polarization Chart (1994–2024)
// ---------------------------------------------------------------------------
function renderPolarizationChart(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · MEDIA FRAGMENTATION & SORTING' : tier === 'standard' ? 'STANDARD · GROWING PARTISAN GAP' : 'HONORS · IDEOLOGICAL POLARIZATION (1994–2024)';

  const pts = [
    { x: 56, yr: '1994', d: 44, r: 56, gap: 'SMALL OVERLAP', color: CRT.green },
    { x: 162, yr: '2004', d: 38, r: 62, gap: 'WIDENING', color: CRT.amber },
    { x: 268, yr: '2014', d: 28, r: 74, gap: 'SHARP SPLIT', color: CRT.amber },
    { x: 374, yr: '2024', d: 22, r: 80, gap: 'DEEP POLARIZATION', color: CRT.red }
  ];

  const baseY = 166;
  const bars = pts.map((p) => [
    `<rect x="${p.x - 24}" y="${baseY - p.d}" width="22" height="${p.d}" rx="2" fill="${CRT.cyan}" fill-opacity="0.28" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(p.x - 13, baseY - p.d - 5, 'DEM', { fill: CRT.cyan, size: 4.1, anchor: 'middle' }),
    `<rect x="${p.x + 2}" y="${baseY - p.r}" width="22" height="${p.r}" rx="2" fill="${CRT.red}" fill-opacity="0.28" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(p.x + 13, baseY - p.r - 5, 'GOP', { fill: CRT.red, size: 4.1, anchor: 'middle' }),
    label(p.x, baseY + 13, p.yr, { fill: CRT.green, size: 4.9, anchor: 'middle' }),
    label(p.x, baseY + 23, p.gap, { fill: p.color, size: 3.7, anchor: 'middle' })
  ].join('')).join('');

  const body = [
    label(14, 18, 'GROWING IDEOLOGICAL POLARIZATION IN U.S. POLITICS (1994–2024)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel} · SMARTPHONES, SOCIAL MEDIA & ALGORITHMIC ECHO CHAMBERS`, { fill: CRT.muted, size: 4.7, weight: 'normal' }),
    `<line x1="28" y1="${baseY}" x2="438" y2="${baseY}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    bars,
    `<rect x="14" y="196" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 210, 'MEDIAN DEMOCRATIC & REPUBLICAN VOTERS DRIFTED FURTHER APART AS PARTISAN MEDIA & SOCIAL PLATFORMS EXPANDED.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Chart illustrating growing ideological polarization between median Democratic and Republican voters from 1994 through 2004, 2014, and 2024', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 86. Unit 15 — 21st-Century Tech Waves Matrix
// ---------------------------------------------------------------------------
function renderTechShiftMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · INFORMATION ECOSYSTEMS & WORKFORCE' : tier === 'standard' ? 'STANDARD · THREE DIGITAL WAVES' : 'HONORS · 21ST-CENTURY TECH WAVES';

  const cols = [
    {
      title: '1990S: DOT-COM & WEB',
      color: CRT.cyan,
      x: 14,
      rows: [
        '• Personal computers & early internet',
        '• E-commerce & tech stock boom',
        '• Globalized supply chains',
        '• Digital divide (access gaps)'
      ]
    },
    {
      title: '2010S: SMARTPHONES & SOCIAL',
      color: CRT.amber,
      x: 162,
      rows: [
        '• Mobile web & app gig economy',
        '• Algorithmic feeds & echo chambers',
        '• Grassroots viral movements',
        '• Disinformation & privacy debates'
      ]
    },
    {
      title: '2020S: GENERATIVE AI BOOM',
      color: CRT.green,
      x: 310,
      rows: [
        '• Large language & media models',
        '• Automation & white-collar shifts',
        '• Massive data-center energy demand',
        '• AI innovation vs. regulation debate'
      ]
    }
  ];

  const blocks = cols.map((c) => [
    `<rect x="${c.x}" y="42" width="136" height="132" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
    `<rect x="${c.x}" y="42" width="136" height="22" rx="4" fill="${c.color}" fill-opacity="0.16" stroke="${c.color}" stroke-width="1"/>`,
    label(c.x + 68, 56, c.title, { fill: c.color, size: 4.8, anchor: 'middle' }),
    ...c.rows.map((r, i) => label(c.x + 8, 82 + i * 21, r, { fill: i % 2 === 0 ? CRT.green : CRT.muted, size: 4.1, weight: 'normal' }))
  ].join('')).join('');

  const body = [
    label(14, 18, '21ST-CENTURY TECH WAVES: WEB TO SOCIAL MEDIA TO GENERATIVE AI', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    blocks,
    `<rect x="14" y="186" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 201, 'EACH DIGITAL WAVE BOOSTED PRODUCTIVITY WHILE SPARKING NEW DEBATES OVER JOBS, ENERGY, PRIVACY & DEMOCRACY.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Three-column comparison matrix of 21st-century technology waves: 1990s Dot-Com Web, 2010s Smartphones and Social Media, and 2020s Generative AI boom', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 87. Unit 15 — Contemporary Policy Debates Matrix (2008–2027)
// ---------------------------------------------------------------------------
function renderContemporaryDebatesMatrix(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · COMPETING 21ST-CENTURY FRAMEWORKS' : tier === 'standard' ? 'STANDARD · KEY POLICY DEBATES' : 'HONORS · CONTEMPORARY U.S. POLICY DEBATES';

  const rows = [
    { topic: 'HEALTHCARE', sideA: 'ACA: Expand coverage & preexisting protections', sideB: 'Critics: Individual mandate & federal costs', color: CRT.cyan },
    { topic: 'TRADE / TARIFFS', sideA: '"America First": Protect domestic factories', sideB: 'Free trade: Lower prices & avoid retaliation', color: CRT.amber },
    { topic: 'PANDEMIC', sideA: 'Lockdowns/mandates: Save lives & curb spread', sideB: 'Reopening: Protect jobs, schools & liberty', color: CRT.red },
    { topic: 'DOGE (2025–26)', sideA: 'Supporters: Cut bureaucracy & federal waste', sideB: 'Critics: Data security, oversight & savings disputes', color: CRT.green },
    { topic: 'AI & FOREIGN POL.', sideA: 'Innovation & peace-through-strength deterrence', sideB: 'AI guardrails, war powers & diplomacy warnings', color: CRT.cyan }
  ];

  const rowEls = rows.map((r, i) => {
    const y = 44 + i * 29;
    return [
      `<rect x="14" y="${y}" width="432" height="24" rx="3" fill="${CRT.panel}" stroke="${r.color}" stroke-width="1.1"/>`,
      label(22, y + 15, r.topic, { fill: r.color, size: 4.4 }),
      label(102, y + 15, r.sideA, { fill: CRT.green, size: 3.9, weight: 'normal' }),
      label(280, y + 15, `|  ${r.sideB}`, { fill: CRT.muted, size: 3.9, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'CONTEMPORARY POLICY DEBATES: COMPETING VIEWPOINTS (2008–2027)', { fill: CRT.green, size: 7.9 }),
    label(14, 30, `${tierLabel}`, { fill: CRT.muted, size: 4.9, weight: 'normal' }),
    rowEls,
    `<rect x="14" y="194" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 208, 'RECENT HISTORY REMAINS ONGOING—CITIZENS WEIGH COMPETING CLAIMS ON GOVERNANCE, LIBERTY & GLOBAL ROLE.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Five-row balanced policy matrix contrasting competing viewpoints on Healthcare (ACA), Trade and Tariffs, COVID-19 Pandemic response, DOGE efficiency vs. oversight, and AI/foreign policy', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 88. Unit 15 — Battleground States Shift Map (2016–2026)
// ---------------------------------------------------------------------------
function render20162024ElectionMap(track = 'honors') {
  const tier = String(track || 'honors').toLowerCase();
  const tierLabel = tier === 'advanced' ? 'ADVANCED · WORKING-CLASS & SUBURBAN REALIGNMENT' : 'HONORS · RUST BELT & SUN BELT BATTLEGROUNDS';

  const body = [
    label(14, 18, 'BATTLEGROUND SHIFTS: RUST BELT & SUN BELT SWINGS (2016–2026)', { fill: CRT.green, size: 7.8 }),
    label(14, 30, `${tierLabel} · AFFORDABILITY & COALITION SHIFTS`, { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="14" y="42" width="432" height="150" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    // Rust Belt Blue Wall
    `<rect x="28" y="56" width="194" height="72" rx="4" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(125, 74, 'RUST BELT "BLUE WALL"', { fill: CRT.cyan, size: 5.0, anchor: 'middle' }),
    label(125, 88, 'PA · MI · WI', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    label(125, 102, '2016: Trump | 2020: Biden', { fill: CRT.green, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(125, 114, '2024: Trump | 2026: Dem Midterms', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Sun Belt Swing States
    `<rect x="238" y="56" width="194" height="72" rx="4" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(335, 74, 'SUN BELT BATTLEGROUNDS', { fill: CRT.amber, size: 5.0, anchor: 'middle' }),
    label(335, 88, 'AZ · GA · NV · NC (+ 2026 TX/SC)', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    label(335, 102, 'Suburban growth vs. inflation', { fill: CRT.green, size: 4.0, anchor: 'middle', weight: 'normal' }),
    label(335, 114, '2026: "Blue Wave" flips House/Senate', { fill: CRT.muted, size: 3.9, anchor: 'middle', weight: 'normal' }),
    // Bottom summary strip
    `<rect x="28" y="140" width="404" height="40" rx="3" fill="${CRT.bg}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 156, 'SWING-VOTER SHIFT: 2016–2024 WORKING-CLASS GOP REALIGNMENT', { fill: CRT.amber, size: 4.3, anchor: 'middle' }),
    label(230, 170, '2026 MIDTERMS: AFFORDABILITY & COST-OF-LIVING CONCERNS PRODUCED DIVIDED GOVERNMENT (2027)', { fill: CRT.cyan, size: 4.0, anchor: 'middle' }),
    `<rect x="14" y="198" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'RAZOR-THIN MARGINS IN BOTH THE RUST BELT AND SUN BELT KEPT NATIONAL POWER CLOSELY CONTESTED THROUGH 2027.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Comparison map of U.S. battleground states from 2016 to 2026 contrasting the Rust Belt Blue Wall (PA, MI, WI) and Sun Belt battlegrounds (AZ, GA, NV, NC, plus 2026 midterm flips)', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 89. Unit 15 — Horizontal Timeline (2008 → 2026/2027)
// ---------------------------------------------------------------------------
function renderUnit15Timeline() {
  const events = [
    { x: 34, date: '2008–10', title: 'CRASH & ACA', sub: 'OBAMA ELECTED', color: CRT.cyan, up: true },
    { x: 96, date: '2016', title: 'TRUMP / MAGA', sub: 'POPULIST SHIFT', color: CRT.amber, up: false },
    { x: 158, date: '2020–21', title: 'COVID & JAN. 6', sub: 'BIDEN TAKES OFF.', color: CRT.red, up: true },
    { x: 220, date: '2022', title: 'DOBBS RULING', sub: '& INFLATION', color: CRT.amber, up: false },
    { x: 284, date: '2024', title: 'AI BOOM / TRUMP ATTEMPTS', sub: '& 2024 ELECTION', color: CRT.green, up: true },
    { x: 348, date: '2025', title: 'DOGE & KIRK', sub: 'OREM ASSASSIN.', color: CRT.red, up: false },
    { x: 414, date: '2026–27', title: 'WHCD / IRAN / 250TH', sub: 'MADURO & BLUE WAVE', color: CRT.cyan, up: true }
  ];

  const marks = events.map((e) => {
    const stemY = e.up ? 72 : 136;
    const dateY = e.up ? 51 : 150;
    const titleY = e.up ? 60 : 159;
    const subY = e.up ? 68 : 167;
    return [
      `<line x1="${e.x}" y1="104" x2="${e.x}" y2="${stemY}" stroke="${e.color}" stroke-width="1.3"/>`,
      `<circle cx="${e.x}" cy="104" r="3.4" fill="${e.color}" stroke="${CRT.bg}" stroke-width="0.9"/>`,
      label(e.x, dateY, e.date, { fill: e.color, size: 4.8, anchor: 'middle' }),
      label(e.x, titleY, e.title, { fill: CRT.green, size: 3.9, anchor: 'middle' }),
      label(e.x, subY, e.sub, { fill: CRT.muted, size: 3.4, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'UNIT 15 TIMELINE · CONTEMPORARY AMERICA (2008 → 2027)', { fill: CRT.green, size: 8.1 }),
    `<line x1="16" y1="104" x2="438" y2="104" stroke="${CRT.green}" stroke-width="2.2"/>`,
    `<polygon points="448,104 437,99 437,109" fill="${CRT.green}"/>`,
    marks,
    `<rect x="14" y="182" width="432" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 194, '2008–2024 SPAN RECESSION RECOVERY, MAGA POPULISM, COVID-19, DOBBS & THE GENERATIVE AI BOOM.', { fill: CRT.muted, size: 4.1, weight: 'normal' }),
    label(24, 204, '2025–2027 FEATURE DOGE, KIRK’S ASSASSINATION, MADURO/IRAN FLASHPOINTS, AMERICA 250 & DIVIDED GOV.', { fill: CRT.muted, size: 4.1, weight: 'normal' })
  ].join('');

  return frame('Horizontal timeline of Unit 15 from 2008 crash and 2010 ACA through 2016 Trump MAGA, 2020 COVID-19 and Jan 6, 2022 Dobbs, 2024 AI boom and Trump return, 2025 DOGE and Kirk assassination, to 2026 Maduro removal, Iran conflict, America 250, and Blue Wave midterms', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// Registry & Export API
// ---------------------------------------------------------------------------
export const FIGURES = {
  'hist-g11-u1-native-regions-map': {
    id: 'hist-g11-u1-native-regions-map',
    title: 'Pre-1491 Indigenous North America Culture Regions',
    caption: 'Map of Pre-1491 Indigenous North America culture regions: Southwest irrigation, Great Plains, Mississippi River Valley / Cahokia, Northeast / Iroquois Confederacy, Pacific Northwest, Great Basin, and Atlantic Seaboard.',
    render: renderNativeRegionsMap
  },
  'hist-g11-u1-colonies-triangle-map': {
    id: 'hist-g11-u1-colonies-triangle-map',
    title: 'British Colonial Regions & Triangular Trade / Middle Passage',
    caption: 'Dual diagram contrasting the 3 British Colonial Regions (New England, Middle, Southern) with Triangular Trade and Middle Passage flows across Europe, West Africa, the Caribbean, and British North America.',
    render: renderColoniesTriangleMap
  },
  'hist-g11-u1-join-or-die-cartoon': {
    id: 'hist-g11-u1-join-or-die-cartoon',
    title: 'Political Cartoon Analysis: "Join, or Die" (1754)',
    caption: 'Retro-OS CRT analysis of Benjamin Franklin’s 1754 severed snake woodcut (NE, NY, NJ, PA, MD, VA, NC, SC), contrasting its original French & Indian War / Albany Plan context with its Revolutionary reuse.',
    render: renderJoinOrDieCartoon
  },
  'hist-g11-u1-colonial-comparison-matrix': {
    id: 'hist-g11-u1-colonial-comparison-matrix',
    title: 'Colonial Empires & Regions Comparison Matrix',
    caption: '4-column comparison matrix contrasting Spanish, French, New England, and Chesapeake/Southern colonies across economy, labor, Indigenous relations, and society.',
    render: renderColonialComparisonMatrix
  },
  'hist-g11-u1-timeline': {
    id: 'hist-g11-u1-timeline',
    title: 'Unit 1 Timeline: Contact, Colonization & Resistance (1492–1754)',
    caption: 'Horizontal timeline from 1492 Contact through 1607 Jamestown, 1620 Plymouth, 1676 Bacon’s Rebellion, 1680 Pueblo Revolt, and 1739 Stono Rebellion to the 1754 Albany Plan.',
    render: renderUnit1Timeline
  },
  'hist-g11-u2-1763-border-map': {
    id: 'hist-g11-u2-1763-border-map',
    title: 'North America 1754 vs. 1763: Treaty of Paris & Proclamation Line',
    caption: 'Before-and-after map comparing 1754 North America with the 1763 Treaty of Paris and Proclamation Line: French loss of Canada and the Ohio River Valley, Spanish Louisiana, and Britain’s ban on westward settlement.',
    render: render1763BorderMap
  },
  'hist-g11-u2-rev-north-map': {
    id: 'hist-g11-u2-rev-north-map',
    title: 'Revolutionary War Map 1: Northern & Mid-Atlantic Theaters (1775–1778)',
    caption: 'Campaign map of Lexington & Concord, Bunker Hill, Long Island (NY), Trenton & Princeton, Saratoga, Brandywine, and Valley Forge.',
    render: renderRevNorthMap
  },
  'hist-g11-u2-rev-south-west-map': {
    id: 'hist-g11-u2-rev-south-west-map',
    title: 'Revolutionary War Map 2: Southern, Western & Naval Theaters (1778–1781)',
    caption: 'Campaign map of Charleston, Camden, Kings Mountain, Cowpens, Guilford Courthouse, Yorktown, Battle of the Capes, George Rogers Clark in the West, and Spanish Mobile/Pensacola.',
    render: renderRevSouthWestMap
  },
  'hist-g11-u2-const-compromise-matrix': {
    id: 'hist-g11-u2-const-compromise-matrix',
    title: 'Articles of Confederation vs. U.S. Constitution & Key Compromises',
    caption: 'Comparison matrix contrasting the Articles of Confederation and U.S. Constitution across taxation, executive, courts, and amendments, alongside the Great Compromise, Three-Fifths Compromise, and Fugitive Slave Clause.',
    render: renderConstCompromiseMatrix
  },
  'hist-g11-u2-party-matrix': {
    id: 'hist-g11-u2-party-matrix',
    title: 'First Party System: Federalists vs. Democratic-Republicans',
    caption: 'Comparison matrix of Federalists (Hamilton) and Democratic-Republicans (Jefferson) across the National Bank, tariffs/economy, loose vs. strict constitutional interpretation, and foreign policy.',
    render: renderPartyMatrix
  },
  'hist-g11-u2-timeline': {
    id: 'hist-g11-u2-timeline',
    title: 'Unit 2 Timeline: Imperial Crisis, Revolution & Constitution (1754–1800)',
    caption: 'Horizontal timeline from 1754 Albany Plan through 1763 Proclamation, 1776 Declaration, 1777 Saratoga, 1781 Yorktown, and 1787 Constitution to the 1800 Election.',
    render: renderUnit2Timeline
  },
  'hist-g11-u3-expansion-1803-1823-map': {
    id: 'hist-g11-u3-expansion-1803-1823-map',
    title: 'U.S. Territorial Expansion & Missouri Compromise (1803–1823)',
    caption: 'Map of the 1803 Louisiana Purchase, Lewis & Clark expedition route (1804–1806), 1819 Adams-Onís Treaty (Florida and 42°N Pacific boundary), and 1820 Missouri Compromise (Maine free, Missouri slave, and 36°30′ line).',
    render: renderExpansion1803To1823Map
  },
  'hist-g11-u3-market-rev-map': {
    id: 'hist-g11-u3-market-rev-map',
    title: 'The Market Revolution: Canals, Roads, Rails & Regional Economies',
    caption: 'Transportation and regional economy map showing the Erie Canal (1825), National Road, early railroads, steamboat rivers, Lowell textile hub, and the Southern Cotton Belt.',
    render: renderMarketRevMap
  },
  'hist-g11-u3-king-andrew-cartoon': {
    id: 'hist-g11-u3-king-andrew-cartoon',
    title: 'Political Cartoon Analysis: "King Andrew the First" (1832)',
    caption: 'Retro-OS CRT analysis of the 1832 Whig lithograph depicting Andrew Jackson in royal regalia holding a VETO scroll atop the trampled Constitution and U.S. Bank, contrasted with Jacksonian democratic defenses.',
    render: renderKingAndrewCartoon
  },
  'hist-g11-u3-indian-removal-map': {
    id: 'hist-g11-u3-indian-removal-map',
    title: 'Indian Removal Act (1830) & Trail of Tears Forced Relocations',
    caption: 'Map of forced relocation routes of the Cherokee, Muscogee (Creek), Choctaw, Chickasaw, and Seminole nations from their Southeastern homelands to Indian Territory (present-day Oklahoma).',
    render: renderIndianRemovalMap
  },
  'hist-g11-u3-reform-matrix': {
    id: 'hist-g11-u3-reform-matrix',
    title: 'Antebellum Reform Movements Comparison Matrix',
    caption: 'Comparison matrix of Abolition (Garrison, Douglass, Truth), Women’s Rights (Seneca Falls, Stanton, Mott), Temperance, Public Education (Horace Mann), and Asylum/Prison Reform (Dorothea Dix).',
    render: renderReformMatrix
  },
  'hist-g11-u3-timeline': {
    id: 'hist-g11-u3-timeline',
    title: 'Unit 3 Timeline: Expansion, Market Revolution, Jackson & Reform (1803–1848)',
    caption: 'Horizontal timeline from the 1803 Louisiana Purchase through the War of 1812, 1820 Missouri Compromise, 1825 Erie Canal, 1830 Indian Removal Act, and 1831 Nat Turner / The Liberator to the 1848 Seneca Falls Convention.',
    render: renderUnit3Timeline
  },
  'hist-g11-u4-1848-1860-map': {
    id: 'hist-g11-u4-1848-1860-map',
    title: 'Westward Expansion & Compromise Breakdown (1848–1860)',
    caption: 'Map of the 1848 Mexican Cession, Compromise of 1850 (California admitted free; Utah and New Mexico opened to popular sovereignty), Kansas–Nebraska Act of 1854 ("Bleeding Kansas"), and repeal of the 36°30′ Missouri Compromise line.',
    render: render1848To1860Map
  },
  'hist-g11-u4-civil-war-east-west-map': {
    id: 'hist-g11-u4-civil-war-east-west-map',
    title: 'The Civil War: Multi-Theater Campaigns & Anaconda Plan (1861–1865)',
    caption: 'Multi-theater Civil War campaign map depicting the Anaconda Plan naval blockade and Mississippi River split alongside the Eastern Theater (Bull Run, Antietam, Gettysburg, Appomattox) and Western Theater (Shiloh, Vicksburg, Atlanta, and Sherman’s March to the Sea).',
    render: renderCivilWarEastWestMap
  },
  'hist-g11-u4-resources-chart': {
    id: 'hist-g11-u4-resources-chart',
    title: 'Union vs. Confederacy: Material Resources Balance (1861)',
    caption: 'Comparative data bar chart contrasting Union and Confederate shares of Population (~71% vs. ~29%), Railroad Mileage (~71% vs. ~29%), Industrial/Manufactured Output (~91% vs. ~9%), Food & Grain Acreage (~69% vs. ~31%), and Raw Cotton (~2% vs. ~98%+).',
    render: renderResourcesChart
  },
  'hist-g11-u4-casualties-chart': {
    id: 'hist-g11-u4-casualties-chart',
    title: 'Civil War Human Cost: Disease vs. Combat & U.S. Wars Comparison',
    caption: 'Dual data chart illustrating total Civil War deaths (~620,000–750,000) with the ~2:1 disease-to-combat mortality ratio alongside a comparison against other major U.S. wars (Revolution, War of 1812, Mexican-American War, World War I, and World War II).',
    render: renderCasualtiesChart
  },
  'hist-g11-u4-political-cartoon': {
    id: 'hist-g11-u4-political-cartoon',
    title: 'Political Cartoon Analysis: Thomas Nast, "Compromise with the South" (1864)',
    caption: 'Retro-OS CRT analysis of Thomas Nast’s September 1864 Harper’s Weekly print critiquing Copperhead peace proposals and defending unconditional Union victory and constitutional emancipation.',
    render: renderCivilWarPoliticalCartoon
  },
  'hist-g11-u4-timeline': {
    id: 'hist-g11-u4-timeline',
    title: 'Unit 4 Timeline: Sectional Crisis, Civil War & Emancipation (1848–1865)',
    caption: 'Horizontal timeline from the 1848 Treaty of Guadalupe Hidalgo through the 1854 Kansas–Nebraska Act, 1857 Dred Scott ruling, 1860 Election of Lincoln & Secession, and 1863 Emancipation / Gettysburg & Vicksburg to 1865 Appomattox & the 13th Amendment.',
    render: renderUnit4Timeline
  },
  'hist-g11-u5-recon-districts-map': {
    id: 'hist-g11-u5-recon-districts-map',
    title: 'The Five Military Reconstruction Districts (1867)',
    caption: 'Map of the five Military Reconstruction Districts created by the Reconstruction Acts of 1867, showing state assignments, Tennessee’s 1866 exemption, and readmission dates (1868–1870).',
    render: renderReconDistrictsMap
  },
  'hist-g11-u5-sharecropping-diagram': {
    id: 'hist-g11-u5-sharecropping-diagram',
    title: 'The Cycle of Debt in Sharecropping',
    caption: 'Flow diagram tracing how land leasing, high-interest crop-lien credit, falling cotton prices, and landlord-kept accounts trapped freedpeople and poor whites in perpetual debt.',
    render: renderSharecroppingDiagram
  },
  'hist-g11-u5-nast-cartoon': {
    id: 'hist-g11-u5-nast-cartoon',
    title: 'Political Cartoon Analysis: Thomas Nast, "The Union as It Was" (1874)',
    caption: 'Retro-OS CRT analysis of Thomas Nast’s October 1874 Harper’s Weekly cartoon depicting the KKK and White League uniting above a threatened freed family and burned schoolhouse.',
    render: renderNastUnionCartoon
  },
  'hist-g11-u5-voter-drop-chart': {
    id: 'hist-g11-u5-voter-drop-chart',
    title: 'Black Male Voter Registration in Mississippi (1867–1892)',
    caption: 'Bar chart contrasting roughly 90% Black male voter registration in Mississippi during Reconstruction (1867–1875) with its collapse to roughly 6% by 1892 after the 1890 Mississippi Plan.',
    render: renderVoterDropChart
  },
  'hist-g11-u5-plans-matrix': {
    id: 'hist-g11-u5-plans-matrix',
    title: 'Reconstruction Plans Comparison Matrix (1863–1868)',
    caption: 'Comparison matrix of Lincoln’s 10% Plan, Andrew Johnson’s Presidential Reconstruction, and Radical Republicans’ Congressional Reconstruction.',
    render: renderReconPlansMatrix
  },
  'hist-g11-u5-timeline': {
    id: 'hist-g11-u5-timeline',
    title: 'Unit 5 Timeline: Reconstruction & the Rise of Jim Crow (1865–1896)',
    caption: 'Horizontal timeline from the 1865 13th Amendment, 1868 14th Amendment, and 1870 15th Amendment through the 1877 Compromise of 1877 to 1896 Plessy v. Ferguson.',
    render: renderUnit5Timeline
  },
  'hist-g11-u6-monopoly-cartoon': {
    id: 'hist-g11-u6-monopoly-cartoon',
    title: 'Political Cartoon Analysis: Joseph Keppler, "The Bosses of the Senate" (1889)',
    caption: 'Retro-OS CRT analysis of Joseph Keppler’s 1889 Puck cartoon showing oversized corporate trusts looming over tiny senators while the People’s Entrance remains bolted shut.',
    render: renderMonopolyCartoon
  },
  'hist-g11-u6-immigration-chart': {
    id: 'hist-g11-u6-immigration-chart',
    title: '"Old" vs. "New" Immigration Waves (1860–1900)',
    caption: 'Grouped bar chart comparing Northern/Western European ("Old") immigration against Southern/Eastern European and Asian ("New") immigration from the 1860s through the 1890s.',
    render: renderImmigrationChart
  },
  'hist-g11-u6-west-reservations-map': {
    id: 'hist-g11-u6-west-reservations-map',
    title: 'The American West: Railroads, Reservations & Resistance (1862–1890)',
    caption: 'Map of transcontinental railroads, Native reservations, the 1877 Nez Perce route, the Battle of Little Bighorn (1876), and the Wounded Knee Massacre (1890).',
    render: renderWestReservationsMap
  },
  'hist-g11-u6-union-strikes-matrix': {
    id: 'hist-g11-u6-union-strikes-matrix',
    title: 'Gilded Age Labor Unions & Major Strikes (1877–1894)',
    caption: 'Comparison matrix of the Knights of Labor and the American Federation of Labor alongside the 1877 Railroad Strike, 1886 Haymarket Affair, 1892 Homestead Strike, and 1894 Pullman Strike.',
    render: renderUnionStrikesMatrix
  },
  'hist-g11-u6-1896-election-map': {
    id: 'hist-g11-u6-1896-election-map',
    title: 'Presidential Election of 1896: McKinley vs. Bryan',
    caption: 'Electoral map contrasting William McKinley’s industrial North, Midwest, and Pacific Coast coalition (271 EV) with William Jennings Bryan’s agrarian South and Rockies coalition (176 EV).',
    render: render1896ElectionMap
  },
  'hist-g11-u6-timeline': {
    id: 'hist-g11-u6-timeline',
    title: 'Unit 6 Timeline: The Gilded Age & Industrial America (1869–1896)',
    caption: 'Horizontal timeline from the 1869 Transcontinental Railroad through 1877 Great Railroad Strike, 1882 Chinese Exclusion Act, 1886 Haymarket Affair, 1887 Dawes Act / ICA, and 1890 Sherman Antitrust / Wounded Knee to 1896 Cross of Gold.',
    render: renderUnit6Timeline
  },
  'hist-g11-u7-imperialism-map': {
    id: 'hist-g11-u7-imperialism-map',
    title: 'U.S. Imperialism: Pacific & Caribbean Expansion (1898–1914)',
    caption: 'Map of U.S. overseas expansion showing Hawaii, Guam, the Philippines, Open Door spheres in China, Cuba (Platt Amendment), Puerto Rico, and the Panama Canal.',
    render: renderImperialismMap
  },
  'hist-g11-u7-progressive-amendments-matrix': {
    id: 'hist-g11-u7-progressive-amendments-matrix',
    title: 'Progressive Era Constitutional Amendments (1913–1920)',
    caption: 'Four-part matrix detailing the 16th Amendment (Income Tax), 17th Amendment (Direct Senators), 18th Amendment (Prohibition), and 19th Amendment (Women’s Suffrage).',
    render: renderProgressiveAmendmentsMatrix
  },
  'hist-g11-u7-big-stick-cartoon': {
    id: 'hist-g11-u7-big-stick-cartoon',
    title: 'Political Cartoon Analysis: "The World’s Constable" (1905)',
    caption: 'Retro-OS CRT analysis of Louis Dalrymple’s 1905 Judge cartoon depicting Theodore Roosevelt wielding a "Big Stick" as international policeman under the Roosevelt Corollary.',
    render: renderBigStickCartoon
  },
  'hist-g11-u7-1912-election-chart': {
    id: 'hist-g11-u7-1912-election-chart',
    title: 'Election of 1912: Four-Way Popular vs. Electoral Vote',
    caption: 'Grouped bar chart comparing popular vote share and electoral votes for Woodrow Wilson, Theodore Roosevelt, William Howard Taft, and Eugene V. Debs.',
    render: render1912ElectionChart
  },
  'hist-g11-u7-presidents-matrix': {
    id: 'hist-g11-u7-presidents-matrix',
    title: 'Progressive Presidents Comparison Matrix (1901–1917)',
    caption: 'Comparison matrix of Theodore Roosevelt (Square Deal), William Howard Taft, and Woodrow Wilson (New Freedom) across trusts, tariffs, banking, conservation, and race.',
    render: renderPresidentsMatrix
  },
  'hist-g11-u7-timeline': {
    id: 'hist-g11-u7-timeline',
    title: 'Unit 7 Timeline: Progressive Era & U.S. Imperialism (1898–1920)',
    caption: 'Horizontal timeline from 1898 Hawaii/Spanish-American War through 1906 Meat Inspection, 1911 Triangle Fire, 1913 Fed/16th/17th Amendments, and 1914 Panama Canal to 1920 19th Amendment.',
    render: renderUnit7Timeline
  },
  'hist-g11-u8-ww1-aef-map': {
    id: 'hist-g11-u8-ww1-aef-map',
    title: 'Western Front & AEF Offensives in France (1917–1918)',
    caption: 'War map of the Western Front showing the trench line, Belleau Wood / Château-Thierry, St. Mihiel, the Meuse–Argonne Offensive, and Armistice Day (Nov. 11, 1918).',
    render: renderWw1AefMap
  },
  'hist-g11-u8-great-migration-map': {
    id: 'hist-g11-u8-great-migration-map',
    title: 'The Great Migration: South-to-North & West Routes (1916–1930)',
    caption: 'Migration map tracing routes from the Jim Crow South to Chicago, Detroit, Cleveland, Philadelphia, New York/Harlem, and California cities.',
    render: renderGreatMigrationMap
  },
  'hist-g11-u8-1920s-boom-chart': {
    id: 'hist-g11-u8-1920s-boom-chart',
    title: '1920s Consumer Boom vs. Farm Stagnation (1920–1929)',
    caption: 'Bar chart contrasting surging automobile ownership, radio adoption, and Dow Jones stock prices with stagnant and falling farm income.',
    render: render1920sBoomChart
  },
  'hist-g11-u8-red-scare-league-cartoon': {
    id: 'hist-g11-u8-red-scare-league-cartoon',
    title: 'Political Cartoon Analysis: "The Gap in the Bridge" (1919)',
    caption: 'Retro-OS CRT analysis of Punch’s December 1919 cartoon depicting the League of Nations arch missing its central U.S.A. keystone.',
    render: renderRedScareLeagueCartoon
  },
  'hist-g11-u8-culture-clashes-matrix': {
    id: 'hist-g11-u8-culture-clashes-matrix',
    title: '1920s Culture Wars: Modernism vs. Traditionalism',
    caption: 'Comparison matrix contrasting Harlem Renaissance, Jazz Age, flappers, and Scopes defense with the Second KKK, 1924 Quota Act, Sacco & Vanzetti, and Prohibition.',
    render: renderCultureClashesMatrix
  },
  'hist-g11-u8-timeline': {
    id: 'hist-g11-u8-timeline',
    title: 'Unit 8 Timeline: World War I & the Roaring Twenties (1915–1929)',
    caption: 'Horizontal timeline from 1915 Lusitania through 1917 U.S. entry, 1919 Versailles/Red Scare, 1920 19th Amendment, 1924 Quota Act, and 1925 Scopes Trial to 1929 crash eve.',
    render: renderUnit8Timeline
  },
  'hist-g11-u9-depression-chart': {
    id: 'hist-g11-u9-depression-chart',
    title: 'U.S. Unemployment Rate & Dow Jones Index (1929–1941)',
    caption: 'Dual data chart showing U.S. unemployment peaking at ~25% in 1933 and rebounding during 1938 alongside the 1929 Dow Jones crash and slow recovery.',
    render: renderDepressionChart
  },
  'hist-g11-u9-dust-bowl-map': {
    id: 'hist-g11-u9-dust-bowl-map',
    title: 'The Dust Bowl & Okie Migration Routes (1931–1939)',
    caption: 'Map of the Dust Bowl core in the Southern Plains tracing migration along Route 66 to California’s Central Valley.',
    render: renderDustBowlMap
  },
  'hist-g11-u9-alphabet-soup-matrix': {
    id: 'hist-g11-u9-alphabet-soup-matrix',
    title: 'New Deal "Alphabet Soup": Relief, Recovery & Reform (1933–1938)',
    caption: 'Three-column matrix sorting New Deal programs into Relief (Bank Holiday, CCC, WPA), Recovery (AAA, NRA, PWA, TVA), and Reform (FDIC, SEC, Social Security, Wagner Act, FLSA).',
    render: renderAlphabetSoupMatrix
  },
  'hist-g11-u9-court-packing-cartoon': {
    id: 'hist-g11-u9-court-packing-cartoon',
    title: 'Political Cartoon Analysis: FDR’s Court-Packing Plan (1937)',
    caption: 'Retro-OS CRT analysis of 1937 cartoon critiquing FDR’s proposal to add up to six Supreme Court justices after Schechter and Butler.',
    render: renderCourtPackingCartoon
  },
  'hist-g11-u9-critics-matrix': {
    id: 'hist-g11-u9-critics-matrix',
    title: 'Critics of the New Deal: Left vs. Right',
    caption: 'Comparison matrix contrasting Huey Long, Francis Townsend, and Father Coughlin with the American Liberty League and Supreme Court.',
    render: renderCriticsMatrix
  },
  'hist-g11-u9-timeline': {
    id: 'hist-g11-u9-timeline',
    title: 'Unit 9 Timeline: The Great Depression & the New Deal (1929–1941)',
    caption: 'Horizontal timeline from 1929 Black Tuesday through 1932 Bonus Army/FDR, 1933 Hundred Days, 1935 Social Security/Wagner Act, and 1937 Court-Packing to 1941 WWII mobilization.',
    render: renderUnit9Timeline
  },
  'hist-g11-u10-europe-theater-map': {
    id: 'hist-g11-u10-europe-theater-map',
    title: 'WWII War Map 1: European & North African Theater (1942–1945)',
    caption: 'War map of Operation Torch, Sicily/Italy, D-Day at Normandy, Battle of the Bulge, Stalingrad context, and the Allied advance to Berlin.',
    render: renderEuropeTheaterMap
  },
  'hist-g11-u10-pacific-theater-map': {
    id: 'hist-g11-u10-pacific-theater-map',
    title: 'WWII War Map 2: Pacific Island-Hopping Theater (1941–1945)',
    caption: 'War map of Pearl Harbor, Midway, Guadalcanal, Leyte Gulf, Iwo Jima, Okinawa, and Hiroshima & Nagasaki.',
    render: renderPacificTheaterMap
  },
  'hist-g11-u10-internment-map': {
    id: 'hist-g11-u10-internment-map',
    title: 'Executive Order 9066: Exclusion Zone & WRA Camps (1942–1945)',
    caption: 'Map of the West Coast exclusion zone and the 10 War Relocation Authority incarceration camps holding roughly 120,000 Japanese Americans.',
    render: renderInternmentMap
  },
  'hist-g11-u10-production-chart': {
    id: 'hist-g11-u10-production-chart',
    title: 'U.S. Wartime Industrial Output & Full Employment (1940–1944)',
    caption: 'Bar chart contrasting 1940 vs. 1944 aircraft, tank, and Liberty ship output alongside the drop in unemployment from 14.6% to 1.2%.',
    render: renderProductionChart
  },
  'hist-g11-u10-dr-seuss-cartoon': {
    id: 'hist-g11-u10-dr-seuss-cartoon',
    title: 'Editorial Cartoons: Dr. Seuss in PM Magazine (1941–1942)',
    caption: 'Two-panel CRT analysis contrasting Dr. Seuss’s 1941 anti-isolationist cartoons with his 1942 anti-Japanese wartime stereotypes.',
    render: renderDrSeussCartoon
  },
  'hist-g11-u10-timeline': {
    id: 'hist-g11-u10-timeline',
    title: 'Unit 10 Timeline: World War II at Home & Abroad (1939–1945)',
    caption: 'Horizontal timeline from 1939 WWII outbreak through 1941 Lend-Lease/Pearl Harbor, 1942 EO 9066/Midway, 1944 D-Day/Korematsu, and 1945 Yalta/V-E/Hiroshima/V-J/UN.',
    render: renderUnit10Timeline
  },
  'hist-g11-u11-europe-cold-war-map': {
    id: 'hist-g11-u11-europe-cold-war-map',
    title: 'Divided Europe: NATO vs. Warsaw Pact & Iron Curtain (1949–1955)',
    caption: 'Map of Cold War Europe showing NATO, the Warsaw Pact, the Iron Curtain, Marshall Plan aid, and the Berlin Airlift corridor.',
    render: renderEuropeColdWarMap
  },
  'hist-g11-u11-korean-war-map': {
    id: 'hist-g11-u11-korean-war-map',
    title: 'Korean War: Phases, Inchon Landing & 1953 DMZ (1950–1953)',
    caption: 'Four-phase war map of Korea showing the 38th parallel, Pusan Perimeter, Inchon landing, Yalu River, and 1953 Demilitarized Zone.',
    render: renderKoreanWarMap
  },
  'hist-g11-u11-baby-boom-chart': {
    id: 'hist-g11-u11-baby-boom-chart',
    title: 'Postwar Baby Boom & U.S. Homeownership Growth (1940–1964)',
    caption: 'Grouped bar chart tracking annual U.S. births (peaking at 4.3M in 1957) alongside homeownership rising from 44% to 63%.',
    render: renderBabyBoomChart
  },
  'hist-g11-u11-mccarthy-cartoon': {
    id: 'hist-g11-u11-mccarthy-cartoon',
    title: 'Political Cartoon Analysis: Herblock, "Fire!" — McCarthyism (1950)',
    caption: 'Retro-OS CRT analysis of Herblock’s 1950 Washington Post cartoon critiquing McCarthyism, blacklists, and the 1954 Army–McCarthy Hearings.',
    render: renderMccarthyCartoon
  },
  'hist-g11-u11-civil-rights-matrix': {
    id: 'hist-g11-u11-civil-rights-matrix',
    title: '1950s Civil Rights Milestones Matrix (1947–1957)',
    caption: 'Five-row milestone matrix covering Executive Order 9981, Brown v. Board, Emmett Till, Montgomery Bus Boycott, and the Little Rock Nine.',
    render: renderCivilRightsMatrix
  },
  'hist-g11-u11-timeline': {
    id: 'hist-g11-u11-timeline',
    title: 'Unit 11 Timeline: Early Cold War & 1950s America (1947–1957)',
    caption: 'Horizontal timeline from 1947 Truman Doctrine through 1949 NATO/China, 1950 Korea/McCarthy, and 1954 Brown v. Board/Censure to 1957 Sputnik/Little Rock.',
    render: renderUnit11Timeline
  },
  'hist-g11-u12-vietnam-war-map': {
    id: 'hist-g11-u12-vietnam-war-map',
    title: 'Vietnam War Map: 17th Parallel, Ho Chi Minh Trail & Tet (1964–1975)',
    caption: 'War map of North vs. South Vietnam, the 17th parallel DMZ, the Ho Chi Minh Trail through Laos and Cambodia, Tet Offensive targets, and Saigon.',
    render: renderVietnamWarMap
  },
  'hist-g11-u12-cuban-missile-map': {
    id: 'hist-g11-u12-cuban-missile-map',
    title: 'Cuban Missile Crisis: 90 Miles & Naval Quarantine (Oct. 1962)',
    caption: 'Crisis map showing Soviet missile range over U.S. cities, the U.S. naval quarantine line, and the backchannel settlement.',
    render: renderCubanMissileMap
  },
  'hist-g11-u12-civil-rights-timeline-map': {
    id: 'hist-g11-u12-civil-rights-timeline-map',
    title: '1960s Civil Rights Flashpoints: South to Urban North/West',
    caption: 'Movement map covering Greensboro sit-ins, Freedom Rides, Birmingham, March on Washington, Freedom Summer, Selma, and Watts.',
    render: renderCivilRightsTimelineMap
  },
  'hist-g11-u12-vietnam-opinion-chart': {
    id: 'hist-g11-u12-vietnam-opinion-chart',
    title: 'U.S. Troops in Vietnam vs. Public Opposition (1964–1973)',
    caption: 'Grouped bar chart comparing troop deployments (peaking at 536K in 1968) with rising public polling calling the war a mistake.',
    render: renderVietnamOpinionChart
  },
  'hist-g11-u12-great-society-matrix': {
    id: 'hist-g11-u12-great-society-matrix',
    title: 'LBJ’s Great Society: Expanding the Liberal State (1964–1968)',
    caption: 'Five-row matrix covering the War on Poverty, Medicare/Medicaid, Education/Head Start, Civil Rights, and the Immigration Act of 1965.',
    render: renderGreatSocietyMatrix
  },
  'hist-g11-u12-timeline': {
    id: 'hist-g11-u12-timeline',
    title: 'Unit 12 Timeline: The 1960s, Civil Rights & Vietnam (1961–1973)',
    caption: 'Horizontal timeline from 1961 Bay of Pigs through 1962 Missile Crisis, 1963 March on Wash./JFK, 1964–65 CRA/VRA/Tonkin, and 1968 Tet/MLK/RFK to 1973 Accords/War Powers.',
    render: renderUnit12Timeline
  },
  'hist-g11-u13-reagan-coalition-diagram': {
    id: 'hist-g11-u13-reagan-coalition-diagram',
    title: 'The Reagan Coalition: Uniting Conservative America (1980)',
    caption: 'Hub diagram uniting Fiscal Conservatives, the Religious Right (Moral Majority), Cold War Hawks, and Reagan Democrats.',
    render: renderReaganCoalitionDiagram
  },
  'hist-g11-u13-debt-deficit-chart': {
    id: 'hist-g11-u13-debt-deficit-chart',
    title: 'Reaganomics: Top Income Tax Rate vs. National Debt (1976–1992)',
    caption: 'Grouped bar chart contrasting top marginal tax rate cuts (70% to 28%) against the tripling of the federal debt under Reagan.',
    render: renderDebtDeficitChart
  },
  'hist-g11-u13-cold-war-end-map': {
    id: 'hist-g11-u13-cold-war-end-map',
    title: 'End of the Cold War in Europe (1989–1991)',
    caption: 'Map of the 1989 fall of the Berlin Wall, German reunification, Eastern European revolutions, and dissolution of the USSR into 15 republics.',
    render: renderColdWarEndMap
  },
  'hist-g11-u13-iran-contra-flow': {
    id: 'hist-g11-u13-iran-contra-flow',
    title: 'The Iran–Contra Affair: Covert Diversion Flow (1985–1987)',
    caption: 'Flow diagram tracing secret arms sales to Iran, diverted funds managed by Oliver North, and illegal aid to Nicaraguan Contras.',
    render: renderIranContraFlow
  },
  'hist-g11-u13-1980-1984-election-map': {
    id: 'hist-g11-u13-1980-1984-election-map',
    title: 'Reagan’s Electoral Landslides: 1980 (489 EV) & 1984 (525 EV)',
    caption: 'Two-panel electoral comparison of 1980 (Reagan vs. Carter) and 1984 (49-state sweep over Mondale & Geraldine Ferraro).',
    render: render19801984ElectionMap
  },
  'hist-g11-u13-timeline': {
    id: 'hist-g11-u13-timeline',
    title: 'Unit 13 Timeline: The 1970s & Conservative Resurgence (1972–1991)',
    caption: 'Horizontal timeline from 1972 China/Watergate through 1979 Iran Hostage, 1981 ERTA/PATCO, 1987 INF Treaty, and 1989 Berlin Wall to 1991 USSR dissolution/Gulf War.',
    render: renderUnit13Timeline
  },
  'hist-g11-u14-middle-east-war-map': {
    id: 'hist-g11-u14-middle-east-war-map',
    title: 'Post-9/11 Middle East & Central Asia War Map (2001–2008)',
    caption: 'War map showing Afghanistan (Operation Enduring Freedom, 2001), Pakistan border, Iran, Kuwait, and Iraq (Operation Iraqi Freedom, 2003).',
    render: renderMiddleEastWarMap
  },
  'hist-g11-u14-tech-boom-chart': {
    id: 'hist-g11-u14-tech-boom-chart',
    title: '1990s Dot-Com Boom vs. 2008 Financial Crash (1992–2009)',
    caption: 'Grouped bar chart comparing S&P 500 levels and federal budget shifts from 1992 through the 2000 surplus and 2008 Great Recession.',
    render: renderTechBoomChart
  },
  'hist-g11-u14-security-liberties-matrix': {
    id: 'hist-g11-u14-security-liberties-matrix',
    title: 'Post-9/11 Security vs. Civil Liberties Matrix (2001–2008)',
    caption: 'Comparison matrix contrasting USA PATRIOT Act, DHS, TSA, and Guantanamo Bay against Fourth Amendment privacy, profiling, and Abu Ghraib debates.',
    render: renderSecurityLibertiesMatrix
  },
  'hist-g11-u14-2000-election-map': {
    id: 'hist-g11-u14-2000-election-map',
    title: 'Election of 2000: Bush (271 EV) vs. Gore (266 EV)',
    caption: 'Electoral map highlighting Al Gore’s popular-vote lead and George W. Bush’s 271 EV victory via the 537-vote Florida recount and Bush v. Gore.',
    render: render2000ElectionMap
  },
  'hist-g11-u14-nafta-trade-diagram': {
    id: 'hist-g11-u14-nafta-trade-diagram',
    title: 'NAFTA & Global Supply Chains (1993–2000s)',
    caption: 'Flow diagram linking Canada, the United States, and Mexico while contrasting trade/consumer gains with Rust Belt job shifts.',
    render: renderNaftaTradeDiagram
  },
  'hist-g11-u14-timeline': {
    id: 'hist-g11-u14-timeline',
    title: 'Unit 14 Timeline: The 1990s & Early 2000s (1993–2008)',
    caption: 'Horizontal timeline from 1993 NAFTA through 1998 Impeachment, 2000 Bush v. Gore, 2001 9/11/Patriot Act, 2003 Iraq War, and 2005 Katrina to 2008 Great Recession.',
    render: renderUnit14Timeline
  },
  'hist-g11-u15-2008-recovery-chart': {
    id: 'hist-g11-u15-2008-recovery-chart',
    title: 'U.S. Unemployment Rate: Great Recession to COVID-19 (2008–2024)',
    caption: 'Bar chart tracking U.S. unemployment from the 2009 Great Recession peak (9.9%) down to 3.7% (2019), spiking to 14.8% (April 2020), and rebounding in 2022–2024.',
    render: render2008RecoveryChart
  },
  'hist-g11-u15-polarization-chart': {
    id: 'hist-g11-u15-polarization-chart',
    title: 'Growing Ideological Polarization in U.S. Politics (1994–2024)',
    caption: 'Chart illustrating the widening ideological gap between median Democratic and Republican voters alongside smartphone and social-media adoption.',
    render: renderPolarizationChart
  },
  'hist-g11-u15-tech-shift-matrix': {
    id: 'hist-g11-u15-tech-shift-matrix',
    title: '21st-Century Tech Waves: Web to Social Media to Generative AI',
    caption: 'Three-column matrix comparing the 1990s Dot-Com Web, 2010s Smartphones/Social Media, and 2020s Generative AI boom.',
    render: renderTechShiftMatrix
  },
  'hist-g11-u15-contemporary-debates-matrix': {
    id: 'hist-g11-u15-contemporary-debates-matrix',
    title: 'Contemporary Policy Debates: Competing Viewpoints (2008–2027)',
    caption: 'Five-row balanced matrix contrasting competing viewpoints on ACA healthcare, tariffs, pandemic response, DOGE, and AI/foreign policy.',
    render: renderContemporaryDebatesMatrix
  },
  'hist-g11-u15-2016-2024-election-map': {
    id: 'hist-g11-u15-2016-2024-election-map',
    title: 'Battleground Shifts: Rust Belt & Sun Belt Swings (2016–2026)',
    caption: 'Comparison map of Rust Belt Blue Wall (PA, MI, WI) and Sun Belt battlegrounds (AZ, GA, NV, NC, plus 2026 midterm flips).',
    render: render20162024ElectionMap
  },
  'hist-g11-u15-timeline': {
    id: 'hist-g11-u15-timeline',
    title: 'Unit 15 Timeline: Contemporary America (2008–2027)',
    caption: 'Horizontal timeline from 2008 Crash/Obama through 2016 Trump/MAGA, 2020 COVID/Jan. 6, 2022 Dobbs, 2024 AI Boom/Trump Attempts/Election, 2025 DOGE/Kirk, and 2026–27 Maduro/Iran War/WHCD Shooting/Graham/America 250/Blue Wave Midterms.',
    render: renderUnit15Timeline
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'honors') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
