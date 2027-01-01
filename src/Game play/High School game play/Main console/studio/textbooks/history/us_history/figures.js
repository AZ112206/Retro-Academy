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
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'honors') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
