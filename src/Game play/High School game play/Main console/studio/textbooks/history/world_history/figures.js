// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// for the Grade 9 World History textbook (Standard, Honors, Advanced).
// Pure string builders (no React, no DOM) matching the Science figures module.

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

// Schematic world landmasses shared by the migration and hearth maps.
// Coordinates are drawn in a 460 x 230 world box.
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
// 1. Out of Africa migration map
// ---------------------------------------------------------------------------
function renderMigrationsMap() {
  const body = [
    label(14, 18, 'OUT OF AFRICA · EARLY HUMAN MIGRATIONS', { fill: CRT.green, size: 10.5 }),
    label(446, 18, 'SCHEMATIC MAP', { fill: CRT.muted, size: 7, anchor: 'end', weight: 'normal' }),
    `<g transform="translate(4 6)">${worldLand(CRT.green, 0.09)}</g>`,
    label(232, 158, 'AFRICA', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(96, 92, 'N. AMERICA', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(154, 186, 'S. AMERICA', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(242, 78, 'EUROPE', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(348, 88, 'ASIA', { fill: CRT.cyan, size: 8, anchor: 'middle' }),
    label(395, 186, 'AUSTRALIA', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
    // Origin marker in East Africa
    `<circle cx="252" cy="126" r="5" fill="${CRT.red}" fill-opacity="0.55" stroke="${CRT.red}" stroke-width="1.6"/>`,
    label(252, 144, 'HOMO SAPIENS ORIGIN', { fill: CRT.red, size: 6.8, anchor: 'middle' }),
    // Migration arrows
    arrow(262, 116, 292, 104, CRT.green, 2.2),
    label(300, 100, 'c. 70,000 BCE', { fill: CRT.green, size: 7 }),
    arrow(300, 118, 332, 136, CRT.green, 2),
    label(306, 148, 'c. 60,000 BCE', { fill: CRT.green, size: 6.8 }),
    arrow(338, 140, 384, 172, CRT.amber, 2),
    label(340, 190, 'c. 50,000 BCE', { fill: CRT.amber, size: 6.8 }),
    arrow(282, 96, 252, 80, CRT.cyan, 1.8),
    label(284, 78, 'c. 45,000 BCE', { fill: CRT.cyan, size: 6.8 }),
    // Beringia route
    arrow(412, 64, 160, 60, CRT.amber, 2, true),
    label(286, 52, 'BERINGIA LAND BRIDGE · c. 20,000 BCE', { fill: CRT.amber, size: 7.2, anchor: 'middle' }),
    arrow(124, 112, 152, 152, CRT.cyan, 1.8),
    label(100, 144, 'c. 15,000 BCE', { fill: CRT.cyan, size: 6.8 }),
    // Legend
    `<rect x="12" y="202" width="436" height="22" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(20, 217, 'ARROWS = MIGRATION ROUTES', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(196, 217, 'DASHED = ICE-AGE LAND BRIDGE', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(388, 217, 'DATES = APPROXIMATE', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(12, 238, 'FORAGING BANDS FOLLOWED HERDS, WATERWAYS, AND COASTLINES ACROSS CONTINENTS', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Out of Africa early human migrations map', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 2. Independent agricultural hearths
// ---------------------------------------------------------------------------
function renderNeolithicHearths() {
  const hearths = [
    { x: 54, y: 124, name: 'FERTILE CRESCENT', date: 'c. 10,000 BCE', crops: 'WHEAT · BARLEY', animals: 'SHEEP · GOATS' },
    { x: 86, y: 146, name: 'CHINA', date: 'c. 8000 BCE', crops: 'MILLET · RICE', animals: 'PIGS · CHICKENS' },
    { x: 372, y: 128, name: 'NEW GUINEA', date: 'c. 8000 BCE', crops: 'TARO · BANANA', animals: 'PIGS' },
    { x: 230, y: 160, name: 'MESOAMERICA', date: 'c. 7000 BCE', crops: 'MAIZE · BEANS · SQUASH', animals: 'TURKEYS' },
    { x: 248, y: 192, name: 'ANDES', date: 'c. 8000 BCE', crops: 'POTATO · QUINOA', animals: 'LLAMAS · ALPACAS' }
  ];
  const map = [
    `<g transform="translate(8 22) scale(0.56)">${worldLand(CRT.green, 0.1)}</g>`,
    ...hearths.map((h) => [
      `<circle cx="${h.x}" cy="${h.y}" r="4.6" fill="${CRT.amber}" fill-opacity="0.45" stroke="${CRT.amber}" stroke-width="1.6"/>`,
      `<circle cx="${h.x}" cy="${h.y}" r="9" fill="none" stroke="${CRT.amber}" stroke-width="0.8" stroke-opacity="0.5"/>`
    ].join(''))
  ].join('');
  const list = hearths.map((h, i) => {
    const y = 34 + i * 34;
    return [
      `<rect x="282" y="${y}" width="170" height="29" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      label(288, y + 10, `${i + 1}. ${h.name}`, { fill: CRT.amber, size: 7.6 }),
      label(448, y + 10, h.date, { fill: CRT.muted, size: 6.6, anchor: 'end', weight: 'normal' }),
      label(288, y + 20, h.crops, { fill: CRT.cyan, size: 6.7, weight: 'normal' }),
      label(288, y + 27, `ANIMALS: ${h.animals}`, { fill: CRT.green, size: 6.3, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(12, 16, 'INDEPENDENT AGRICULTURAL HEARTHS', { fill: CRT.green, size: 10.5 }),
    label(270, 16, 'SCHEMATIC MAP', { fill: CRT.muted, size: 7, anchor: 'end', weight: 'normal' }),
    map,
    label(12, 178, 'FARMING AND HERDING AROSE SEPARATELY IN', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(12, 188, 'SEVERAL REGIONS, EACH WITH ITS OWN', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(12, 198, 'DOMESTICATED PLANTS AND ANIMALS.', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(12, 214, 'NUMBERED POINTS MATCH THE LIST AT RIGHT.', { fill: CRT.muted, size: 6.6, weight: 'normal' }),
    list
  ].join('');
  return frame('Independent agricultural hearths map', body, '0 0 460 212');
}

// ---------------------------------------------------------------------------
// 3. Fertile Crescent + cuneiform evolution strip
// ---------------------------------------------------------------------------
function renderFertileCrescent() {
  // Stylized Tigris and Euphrates rivers.
  const tigris = 'M150 42 C166 68 178 92 190 116 C198 132 204 146 214 160';
  const euphrates = 'M122 50 C136 78 148 104 162 128 C172 146 184 162 194 174';
  const cities = [
    [176, 62, 'NINEVEH'],
    [186, 110, 'BABYLON'],
    [206, 142, 'URUK'],
    [214, 158, 'UR']
  ];
  const map = [
    `<path d="M18 24 L16 186 L252 186 L252 24 Z" fill="${CRT.green}" fill-opacity="0.04" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Mediterranean coast on the left
    `<path d="M18 44 C42 58 46 84 40 112 C34 138 48 164 60 186" fill="none" stroke="${CRT.cyan}" stroke-width="2" stroke-opacity="0.8"/>`,
    // Persian Gulf
    `<path d="M206 186 C214 174 232 164 252 168 L252 186 Z" fill="${CRT.cyan}" fill-opacity="0.25" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(30, 40, 'MEDITERRANEAN SEA', { fill: CRT.cyan, size: 6.6, opacity: 0.85 }),
    label(22, 176, 'LEVANT', { fill: CRT.muted, size: 6.6, weight: 'normal' }),
    `<path d="${tigris}" fill="none" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    `<path d="${euphrates}" fill="none" stroke="${CRT.cyan}" stroke-width="2.2"/>`,
    label(196, 96, 'TIGRIS', { fill: CRT.cyan, size: 7 }),
    label(132, 118, 'EUPHRATES', { fill: CRT.cyan, size: 7 }),
    // Fertile Crescent arc highlight
    `<path d="M34 168 C64 74 148 36 236 46" fill="none" stroke="${CRT.amber}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
    label(132, 30, 'FERTILE CRESCENT', { fill: CRT.amber, size: 8 }),
    ...cities.map(([x, y, name]) => [
      `<circle cx="${x}" cy="${y}" r="3.4" fill="${CRT.red}"/>`,
      label(x + 6, y + 3, name, { fill: CRT.green, size: 7 })
    ].join('')),
    label(120, 178, 'SUMER', { fill: CRT.green, size: 7.5 }),
    label(58, 128, 'MESOPOTAMIA', { fill: CRT.muted, size: 7.4, weight: 'normal' }),
    label(170, 34, 'c. 3500–539 BCE', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');

  // Cuneiform evolution strip (right side).
  const strip = [
    label(276, 32, 'CUNEIFORM EVOLUTION', { fill: CRT.cyan, size: 9 }),
    `<rect x="272" y="42" width="174" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(278, 54, '1. PICTOGRAPH · c. 3300 BCE', { fill: CRT.amber, size: 6.6 }),
    // grain / head pictograph
    `<circle cx="300" cy="68" r="7" fill="none" stroke="${CRT.green}" stroke-width="1.4"/><line x1="300" y1="61" x2="300" y2="58" stroke="${CRT.green}" stroke-width="1.2"/><path d="M293 68 L307 68" stroke="${CRT.green}" stroke-width="1"/>`,
    label(316, 72, '= GRAIN', { fill: CRT.muted, size: 6.6, weight: 'normal'}),
    `<rect x="272" y="88" width="174" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(278, 100, '2. WEDGE SIGNS · c. 2800 BCE', { fill: CRT.amber, size: 6.6 }),
    // wedges
    `<polygon points="288,112 310,108 304,114" fill="${CRT.green}"/><line x1="296" y1="116" x2="308" y2="124" stroke="${CRT.green}" stroke-width="1.6"/><polygon points="300,124 314,118 312,126" fill="${CRT.green}"/>`,
    label(330, 122, 'PRESSED IN CLAY', { fill: CRT.muted, size: 6.4, weight: 'normal'}),
    `<rect x="272" y="134" width="174" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(278, 146, '3. PHONETIC / SYLLABLE SIGN', { fill: CRT.amber, size: 6.6 }),
    label(280, 164, 'AN = SKY  ·  DUMU = SON', { fill: CRT.green, size: 7.2 }),
    `<rect x="272" y="180" width="174" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(278, 195, 'USED FOR TAXES, LAWS, TRADE & STORIES', { fill: CRT.muted, size: 6.4, weight: 'normal' })
  ].join('');

  const body = [
    label(12, 16, 'MESOPOTAMIA · LAND BETWEEN THE RIVERS', { fill: CRT.green, size: 10 }),
    `<g>${map}</g>`,
    strip,
    label(12, 204, 'RIVERS FLOODED IRREGULARLY; IRRIGATION AND TRADE BUILT CITY-STATES', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Fertile Crescent rivers map and cuneiform evolution strip', body, '0 0 460 214');
}

// ---------------------------------------------------------------------------
// 4. Mesopotamian social pyramid
// ---------------------------------------------------------------------------
function renderSocialPyramid() {
  const tiers = [
    { w: 86, name: 'KING / RULER', sub: 'power from the gods · lawgiver', color: CRT.red },
    { w: 140, name: 'PRIESTS & SCRIBES', sub: 'temples, records, education', color: CRT.amber },
    { w: 196, name: 'MERCHANTS · ARTISANS · TRADERS', sub: 'crafts, trade, long-distance goods', color: CRT.cyan },
    { w: 252, name: 'FARMERS & LABORERS', sub: 'free workers · irrigation · food supply', color: CRT.green },
    { w: 308, name: 'ENSLAVED PEOPLE & PRISONERS', sub: 'debt and war captives · lowest status', color: CRT.muted }
  ];
  const topY = 36;
  const rowH = 32;
  const cx = 180;
  const shapes = tiers.map((tier, i) => {
    const y = topY + i * rowH;
    const x = cx - tier.w / 2;
    return [
      `<rect x="${x}" y="${y}" width="${tier.w}" height="${rowH - 4}" rx="4" fill="${tier.color}" fill-opacity="0.1" stroke="${tier.color}" stroke-width="1.6"/>`,
      label(cx, y + 12, tier.name, { fill: tier.color, size: tier.w < 100 ? 7 : 7.8, anchor: 'middle' }),
      label(cx, y + 22, tier.sub, { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(180, 22, 'MESOPOTAMIAN SOCIAL STRATIFICATION', { fill: CRT.green, size: 10.5, anchor: 'middle' }),
    shapes,
    // Side annotations
    label(18, 48, 'MORE POWER', { fill: CRT.red, size: 6.8 }),
    label(18, 58, 'MORE WEALTH', { fill: CRT.red, size: 6.8 }),
    arrow(28, 62, 28, 166, CRT.red, 1.4),
    label(342, 48, 'Fewer people', { fill: CRT.muted, size: 6.8, anchor: 'end', weight: 'normal' }),
    label(342, 164, 'More people', { fill: CRT.muted, size: 6.8, anchor: 'end', weight: 'normal' }),
    label(180, 206, 'LAW, LAND, AND SURPLUS CREATED RANKED CLASSES', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' })
  ].join('');
  return frame('Mesopotamian social stratification pyramid', body, '0 0 360 214');
}

// ---------------------------------------------------------------------------
// 5. Nile River Valley and Kingdom of Kush
// ---------------------------------------------------------------------------
function renderNileCivilizations() {
  const body = [
    label(12, 18, 'NILE RIVER VALLEY & THE KINGDOM OF KUSH', { fill: CRT.green, size: 10.2 }),
    label(408, 18, 'N = NORTH / SOUTH', { fill: CRT.muted, size: 6.6, anchor: 'end', weight: 'normal' }),
    `<rect x="20" y="26" width="386" height="228" rx="4" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Mediterranean Sea
    `<path d="M20 26 L406 26 L406 46 C340 56 280 46 220 50 C170 54 110 44 20 54 Z" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(70, 42, 'MEDITERRANEAN SEA', { fill: CRT.cyan, size: 7 }),
    // Red Sea
    `<path d="M300 120 C330 140 356 172 372 232 L340 232 C328 184 306 154 282 132 Z" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(346, 178, 'RED SEA', { fill: CRT.cyan, size: 6.8 }),
    // Nile river path: south (bottom) to north (top)
    `<path d="M214 250 C206 220 196 192 196 168 C196 144 208 128 206 108 C204 88 188 78 184 64 C180 56 170 50 150 48" fill="none" stroke="${CRT.cyan}" stroke-width="3.4" stroke-linecap="round"/>`,
    // Delta fan
    `<path d="M150 48 L128 40 M150 48 L152 36 M150 48 L176 40 M150 48 L192 46" stroke="${CRT.cyan}" stroke-width="2" stroke-linecap="round"/>`,
    `<path d="M120 34 L196 34 L192 50 L150 54 L124 48 Z" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(158, 72, 'LOWER EGYPT', { fill: CRT.green, size: 7.6, anchor: 'middle' }),
    label(158, 81, '(NILE DELTA)', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
    label(136, 132, 'UPPER EGYPT', { fill: CRT.green, size: 7.6, anchor: 'middle' }),
    label(120, 196, 'KUSH / NUBIA', { fill: CRT.amber, size: 8, anchor: 'middle' }),
    // Cities and cataracts
    ...[
      [150, 48, "PE (BUTO)", 'start'],
      [180, 60, 'MEMPHIS', 'start'],
      [206, 112, 'THEBES', 'start'],
      [196, 170, '1st CATARACT', 'start'],
      [196, 200, 'KERMA', 'start'],
      [214, 238, 'MEROË', 'start']
    ].map(([x, y, name]) => [
      `<circle cx="${x}" cy="${y}" r="2.8" fill="${CRT.red}"/>`,
      label(x + 6, y + 3, name, { fill: CRT.green, size: 6.6 })
    ].join('')),
    // Nubian pyramids hint near Meroe
    `<polygon points="232,236 238,224 244,236" fill="none" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<polygon points="246,238 251,228 256,238" fill="none" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    // Direction arrow
    arrow(376, 236, 376, 84, CRT.amber, 1.6),
    label(384, 160, 'NORTH', { fill: CRT.amber, size: 6.8 }),
    // Legend box
    `<rect x="24" y="210" width="150" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(30, 222, 'YEARLY FLOOD = SILT = HARVEST', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    label(30, 233, 'PHARAOH = GOD-KING / MA\'AT', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    label(30, 244, 'KUSH = TRADE + CONQUEST c. 728 BCE', { fill: CRT.amber, size: 6.2 })
  ].join('');
  return frame('Nile River Valley and Kingdom of Kush map', body, '0 0 420 262');
}

// ---------------------------------------------------------------------------
// 6. Near Eastern empires, Royal Road, Phoenician trade, timeline
// ---------------------------------------------------------------------------
function renderNearEastEmpires() {
  // Empire area (stylized).
  const empire = 'M60 78 C92 52 156 44 214 52 C266 58 318 62 356 82 C372 104 350 124 320 132 C290 142 258 136 234 150 C210 162 192 152 172 138 C148 122 126 146 108 148 C86 150 72 132 56 114 Z';
  const map = [
    `<rect x="16" y="22" width="366" height="162" rx="4" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Mediterranean
    `<path d="M16 72 C44 64 68 72 92 88 C110 102 118 122 106 142 C92 152 60 144 38 156 L16 150 Z" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(40, 112, 'MEDITERRANEAN', { fill: CRT.cyan, size: 6.8 }),
    label(48, 122, 'SEA', { fill: CRT.cyan, size: 6.8 }),
    // Persian empire blob
    `<path d="${empire}" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.8" stroke-dasharray="5 3"/>`,
    label(290, 74, 'PERSIAN EMPIRE', { fill: CRT.amber, size: 8.6 }),
    label(290, 84, 'c. 550–330 BCE', { fill: CRT.muted, size: 6.4, weight: 'normal' }),
    // Royal road: Sardis -> Susa
    `<path d="M108 84 C150 72 190 86 230 90 C268 94 292 106 318 106" fill="none" stroke="${CRT.red}" stroke-width="2.4" stroke-dasharray="2 3"/>`,
    `<circle cx="108" cy="84" r="3.4" fill="${CRT.red}"/>`,
    label(82, 76, 'SARDIS', { fill: CRT.red, size: 6.6, anchor: 'end' }),
    `<circle cx="318" cy="106" r="3.4" fill="${CRT.red}"/>`,
    label(322, 118, 'SUSA', { fill: CRT.red, size: 6.6 }),
    label(198, 104, 'ROYAL ROAD', { fill: CRT.red, size: 7 }),
    // Mesopotamia / Babylon
    `<circle cx="206" cy="92" r="2.8" fill="${CRT.green}"/>`,
    label(194, 120, 'BABYLON', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(170, 150, 'TIGRIS & EUPHRATES', { fill: CRT.muted, size: 6, weight: 'normal' }),
    // Phoenicia and trade routes
    `<circle cx="102" cy="86" r="2.8" fill="${CRT.cyan}"/>`,
    label(118, 160, 'PHOENICIA', { fill: CRT.cyan, size: 6.6 }),
    arrow(96, 92, 58, 128, CRT.cyan, 1.8),
    arrow(60, 132, 36, 100, CRT.cyan, 1.6),
    label(22, 156, 'PHOENICIAN', { fill: CRT.cyan, size: 6.2 }),
    label(22, 165, 'TRADE ROUTES', { fill: CRT.cyan, size: 6.2 }),
    // Assyria / Nineveh
    `<circle cx="212" cy="64" r="2.8" fill="${CRT.red}"/>`,
    label(218, 60, 'NINEVEH', { fill: CRT.red, size: 6.4 }),
    label(212, 36, 'NEO-ASSYRIAN EMPIRE c. 911–609 BCE', { fill: CRT.muted, size: 6.4, weight: 'normal' }),
    // Egypt
    `<circle cx="72" cy="136" r="2.8" fill="${CRT.green}"/>`,
    label(78, 132, 'EGYPT', { fill: CRT.green, size: 6.4 })
  ].join('');

  const timeline = [
    label(18, 206, 'TIMELINE', { fill: CRT.green, size: 8.6 }),
    `<line x1="80" y1="203" x2="384" y2="203" stroke="${CRT.greenDim}" stroke-width="1.6"/>`,
    ...[
      [102, 'c. 911 BCE', 'NEO-ASSYRIA'],
      [186, '626 BCE', 'NEO-BABYLONIA'],
      [268, '550 BCE', 'PERSIA FOUNDED'],
      [346, '539 BCE', 'CYRUS TAKES BABYLON']
    ].map(([x, date, name]) => [
      `<circle cx="${x}" cy="203" r="3.4" fill="${CRT.amber}"/>`,
      label(x, 194, date, { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
      label(x, 218, name, { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' })
    ].join('')),
    label(18, 240, 'ASSYRIAN ANNALS = RULE BY TERROR  ·  CYRUS CYLINDER = TOLERANT RULE', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');

  const body = [
    label(16, 16, 'EMPIRES OF THE ANCIENT NEAR EAST', { fill: CRT.green, size: 10.2 }),
    map,
    timeline
  ].join('');
  return frame('Near Eastern empires map with Royal Road, Phoenician trade and timeline', body, '0 0 398 248');
}

// ---------------------------------------------------------------------------
// 7. Prehistory to early empires timeline
// ---------------------------------------------------------------------------
function renderTimeline() {
  const events = [
    [34, 'c. 300,000 BCE', 'HOMO SAPIENS APPEAR', true],
    [86, 'c. 75,000 BCE', 'BLOMBOS OCHRE', false],
    [138, 'c. 15,000 BCE', 'AMERICAS SETTLED', true],
    [190, 'c. 10,000 BCE', 'NEOLITHIC REVOLUTION', false],
    [244, 'c. 3500 BCE', 'SUMER · WRITING', true],
    [296, 'c. 3100 BCE', 'EGYPT UNIFIED', false],
    [346, 'c. 1754 BCE', 'HAMMURABI CODE', true],
    [392, 'c. 728 BCE', 'KUSH RULES EGYPT', false],
    [430, 'c. 539 BCE', 'CYRUS TAKES BABYLON', true]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
      label(x, ny, name, { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'PREHISTORY TO EARLY EMPIRES · TIMELINE', { fill: CRT.green, size: 10.4 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.6, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="156" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 169, 'MIGRATION → FARMING → CITIES → WRITING → LAW → EMPIRES', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(438, 169, 'UNIT 1 SPAN', { fill: CRT.amber, size: 6.4, anchor: 'end' })
  ].join('');
  return frame('Prehistory to early empires timeline', body, '0 0 460 186');
}

// ---------------------------------------------------------------------------
// 8. Population growth after farming
// ---------------------------------------------------------------------------
function renderPopGrowthChart() {
  const left = 50;
  const right = 372;
  const top = 36;
  const bottom = 158;
  const yFor = (pop) => bottom - (pop / 100) * (bottom - top);
  const points = [
    [64, 4, 'c. 10,000 BCE', '4M'],
    [126, 8, 'c. 5000 BCE', '8M'],
    [196, 14, 'c. 3000 BCE', '14M'],
    [250, 27, 'c. 2000 BCE', '27M'],
    [304, 50, 'c. 1000 BCE', '50M'],
    [360, 100, 'c. 500 BCE', '100M']
  ];
  const coords = points.map(([x, pop]) => `${x},${yFor(pop).toFixed(1)}`);
  const area = `M64 ${bottom} L${coords.join(' L')} L360 ${bottom} Z`;
  const line = `<polyline points="${coords.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const dots = points.map(([x, pop, , value]) => [
    `<circle cx="${x}" cy="${yFor(pop).toFixed(1)}" r="3" fill="${CRT.amber}"/>`,
    label(x, yFor(pop) - 8, value, { fill: CRT.amber, size: 6.6, anchor: 'middle' })
  ].join('')).join('');
  const yTicks = [0, 25, 50, 75, 100].map((v) => [
    `<line x1="${left}" y1="${yFor(v)}" x2="${right}" y2="${yFor(v)}" stroke="${CRT.green}" stroke-opacity="0.08" stroke-width="1"/>`,
    label(left - 6, yFor(v) + 2, `${v}M`, { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' })
  ].join('')).join('');
  const xTicks = points.map(([x, , date]) => [
    `<line x1="${x}" y1="${bottom}" x2="${x}" y2="${bottom + 4}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(x, bottom + 14, date, { fill: CRT.muted, size: 5.8, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const body = [
    label(14, 18, 'WORLD POPULATION AFTER FARMING', { fill: CRT.green, size: 10.2 }),
    label(386, 18, 'APPROX. ESTIMATES', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    `<rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    yTicks,
    `<path d="${area}" fill="${CRT.green}" fill-opacity="0.14"/>`,
    line,
    dots,
    `<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    xTicks,
    label(14, 198, 'FARMING + SURPLUS → MORE FOOD → GROWING VILLAGES AND CITIES', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');
  return frame('Chart of world population growth after the Neolithic Revolution', body, '0 0 400 210');
}

// ---------------------------------------------------------------------------
// 9. Writing evolution
// ---------------------------------------------------------------------------
function renderWritingEvolution() {
  const cards = [
    { date: 'c. 3300 BCE', name: 'PICTOGRAPHS', note: 'PICTURE = OBJECT', where: 'SUMER' },
    { date: 'c. 3100 BCE', name: 'HIEROGLYPHICS', note: 'PICTURES + SOUNDS', where: 'EGYPT' },
    { date: 'c. 2800 BCE', name: 'CUNEIFORM', note: 'WEDGES IN CLAY', where: 'SUMER' },
    { date: 'c. 1050 BCE', name: 'PHOENICIAN', note: '22 SOUND SIGNS', where: 'LEVANT' },
    { date: 'c. 800 BCE', name: 'GREEK ALPHABET', note: 'VOWELS ADDED', where: 'GREECE' }
  ];
  const cardW = 82;
  const cardY = 34;
  const cardH = 118;
  const glyphs = [
    // pictograph: grain stalk and bowl
    `<circle cx="%X%" cy="${cardY + 48}" r="10" fill="none" stroke="${CRT.green}" stroke-width="1.6"/><line x1="%X%" y1="${cardY + 38}" x2="%X%" y2="${cardY + 32}" stroke="${CRT.green}" stroke-width="1.4"/><path d="M%X0% ${cardY + 48} L%X1% ${cardY + 48}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    // hieroglyph: eye and reed
    `<ellipse cx="%X%" cy="${cardY + 46}" rx="13" ry="7" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/><circle cx="%X%" cy="${cardY + 46}" r="2.6" fill="${CRT.amber}"/><path d="M%X0% ${cardY + 64} C%X1% ${cardY + 58} %X2% ${cardY + 64} %X3% ${cardY + 76}" fill="none" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    // cuneiform wedges
    `<polygon points="%X0% ${cardY + 40} %X1% ${cardY + 36} %X2% ${cardY + 42}" fill="${CRT.cyan}"/><line x1="%X0%" y1="${cardY + 46}" x2="%X1%" y2="${cardY + 54}" stroke="${CRT.cyan}" stroke-width="1.8"/><polygon points="%X0% ${cardY + 60} %X1% ${cardY + 54} %X2% ${cardY + 62}" fill="${CRT.cyan}"/><polygon points="%X0% ${cardY + 72} %X1% ${cardY + 66} %X2% ${cardY + 74}" fill="${CRT.cyan}"/>`,
    // phoenician letters
    `<text x="%X%" y="${cardY + 64}" fill="${CRT.red}" font-family="${FONT}" font-size="20" font-weight="bold" text-anchor="middle">𐤀 𐤁 𐤂</text>`,
    // greek letters
    `<text x="%X%" y="${cardY + 64}" fill="${CRT.green}" font-family="${FONT}" font-size="20" font-weight="bold" text-anchor="middle">Α Β Γ</text>`
  ];
  const cardsSvg = cards.map((card, i) => {
    const x = 13 + i * (cardW + 6);
    const cx = x + cardW / 2;
    const glyph = glyphs[i]
      .replaceAll('%X0%', String(x + 24))
      .replaceAll('%X1%', String(x + 58))
      .replaceAll('%X2%', String(x + 62))
      .replaceAll('%X3%', String(x + 78))
      .replaceAll('%X%', String(cx));
    return [
      `<rect x="${x}" y="${cardY}" width="${cardW}" height="${cardH}" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      label(cx, cardY + 13, card.date, { fill: CRT.amber, size: 6, anchor: 'middle' }),
      label(cx, cardY + 24, card.name, { fill: CRT.green, size: 6.4, anchor: 'middle' }),
      glyph,
      label(cx, cardY + 92, card.note, { fill: CRT.cyan, size: 5.6, anchor: 'middle', weight: 'normal' }),
      label(cx, cardY + 104, card.where, { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
      i < cards.length - 1 ? arrow(x + cardW + 0.5, cardY + cardH / 2, x + cardW + 5.5, cardY + cardH / 2, CRT.muted, 1.4) : ''
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'FROM PICTURES TO ALPHABET · WRITING SYSTEMS', { fill: CRT.green, size: 10.2 }),
    cardsSvg,
    `<rect x="13" y="164" width="438" height="26" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 181, 'EACH SYSTEM MADE TAXES, LAWS, TRADE AND ADMINISTRATION EASIER TO RECORD', { fill: CRT.muted, size: 6.4, weight: 'normal' })
  ].join('');
  return frame('Evolution of writing from pictographs to the alphabet', body, '0 0 460 202');
}

// ---------------------------------------------------------------------------
// 10. Tigris-Euphrates vs Nile comparison
// ---------------------------------------------------------------------------
function renderRiverComparison() {
  const rows = [
    ['FLOODS', 'IRREGULAR · RISKY', 'PREDICTABLE · YEARLY'],
    ['LAND', 'OPEN PLAIN · INVASION', 'DESERT BARRIERS'],
    ['WRITING', 'CUNEIFORM ON CLAY', 'HIEROGLYPHICS ON PAPYRUS'],
    ['RULE', 'CITY-STATES → EMPIRES', 'UNIFIED GOD-KING'],
    ['ORDER', 'LAW CODE OF HAMMURABI', "MA'AT · COSMIC ORDER"]
  ];
  const panel = (x, title, color, col) => {
    const y = 32;
    const w = 214;
    const h = 152;
    const parts = [
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${CRT.panel}" stroke="${color}" stroke-width="1.4"/>`,
      label(x + w / 2, y + 16, title, { fill: color, size: 8.6, anchor: 'middle' }),
      `<line x1="${x + 10}" y1="${y + 24}" x2="${x + w - 10}" y2="${y + 24}" stroke="${color}" stroke-opacity="0.5" stroke-width="1"/>`
    ];
    rows.forEach((row, i) => {
      const ry = y + 40 + i * 23;
      parts.push(label(x + 12, ry, row[0], { fill: CRT.muted, size: 5.8, weight: 'normal' }));
      parts.push(label(x + 12, ry + 9, row[col], { fill: color, size: 6.6 }));
    });
    return parts.join('');
  };
  const body = [
    label(14, 18, 'TWO RIVER VALLEYS · MESOPOTAMIA VS EGYPT', { fill: CRT.green, size: 10.2 }),
    panel(13, 'MESOPOTAMIA · TIGRIS & EUPHRATES', CRT.amber, 1),
    panel(233, 'EGYPT · THE NILE', CRT.green, 2),
    `<rect x="13" y="194" width="434" height="28" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 207, 'THE NILE\'S REGULAR FLOOD FAVORED UNIFIED RULE.', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    label(24, 216, 'MESOPOTAMIA\'S OPEN PLAINS AND UNPREDICTABLE RIVERS FAVORED COMPETING CITY-STATES.', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('Comparison of Mesopotamian and Egyptian river valley geography and rule', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 11. Indus Valley map + planned city grid
// ---------------------------------------------------------------------------
function renderIndusMap() {
  const cities = [
    [168, 82, 'HARAPPA', 6],
    [122, 136, 'MOHENJO-DARO', 6],
    [116, 190, 'LOTHAL', 6]
  ];
  const map = [
    `<rect x="14" y="26" width="286" height="188" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Arabian Sea
    `<path d="M14 152 C66 156 96 170 120 198 L120 214 L14 214 Z" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(32, 182, 'ARABIAN SEA', { fill: CRT.cyan, size: 6.6 }),
    // Himalayas
    ...[[196, 40], [216, 34], [238, 38], [258, 44]].map(([x, y]) => `<polygon points="${x - 9},${y + 10} ${x},${y - 6} ${x + 9},${y + 10}" fill="none" stroke="${CRT.greenDim}" stroke-width="1.2"/>`).join(''),
    label(228, 26, 'HIMALAYAS', { fill: CRT.muted, size: 6, anchor: 'middle', weight: 'normal' }),
    // Indus River and tributary
    `<path d="M216 48 C200 66 184 80 170 98 C154 118 140 136 130 154 C122 170 118 184 120 200" fill="none" stroke="${CRT.cyan}" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="M244 74 C220 84 196 88 172 86" fill="none" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="3 3"/>`,
    label(206, 128, 'INDUS RIVER', { fill: CRT.cyan, size: 6.4 }),
    // Schematic coast of India to the southeast
    `<path d="M300 96 C296 128 280 166 254 202" fill="none" stroke="${CRT.muted}" stroke-width="1.2" stroke-dasharray="4 4"/>`,
    label(278, 170, 'INDIA', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    ...cities.map(([x, y, name, dx]) => [
      `<circle cx="${x}" cy="${y}" r="3.4" fill="${CRT.red}"/>`,
      label(x + dx, y + 2, name, { fill: CRT.green, size: 6.2 })
    ].join('')),
    label(22, 38, 'INDUS VALLEY CIVILIZATION · c. 2600–1900 BCE', { fill: CRT.green, size: 8.6 })
  ].join('');

  const grid = [];
  grid.push(`<rect x="310" y="26" width="136" height="188" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`);
  grid.push(label(378, 42, 'PLANNED CITY GRID', { fill: CRT.cyan, size: 8.2, anchor: 'middle' }));
  grid.push(`<rect x="342" y="52" width="72" height="34" rx="3" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.2"/>`);
  grid.push(label(378, 66, 'CITADEL', { fill: CRT.amber, size: 7, anchor: 'middle' }));
  grid.push(label(378, 78, 'RAISED AREA', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }));
  for (const x of [326, 356, 386, 414]) {
    grid.push(`<line x1="${x}" y1="96" x2="${x}" y2="188" stroke="${CRT.greenDim}" stroke-width="1.2"/>`);
  }
  for (const y of [96, 126, 156, 188]) {
    grid.push(`<line x1="320" y1="${y}" x2="436" y2="${y}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`);
  }
  grid.push(label(378, 200, 'GRID STREETS · BRICK HOUSES', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }));
  grid.push(label(378, 209, 'COVERED DRAINS · PUBLIC WELLS', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }));

  const body = [
    map,
    grid.join(''),
    label(14, 232, 'SCRIPT UNDECIPHERED · HISTORIANS RELY ON ARCHAEOLOGY, SEALS, AND TRADE GOODS', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');
  return frame('Indus Valley cities map and planned city grid', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 12. Hinduism vs Buddhism vs Jainism comparison chart
// ---------------------------------------------------------------------------
function renderReligionsChart() {
  const cols = [
    { title: 'HINDUISM', color: CRT.amber, rows: [
      ['ORIGIN', ['VEDIC AGE c. 1500 BCE', 'DEVELOPS IN INDIA']],
      ['TEXTS', ['VEDAS · UPANISHADS', 'BHAGAVAD GITA']],
      ['BELIEFS', ['DHARMA · KARMA', 'REINCARNATION · VARNAS']],
      ['GOAL', ['MOKSHA — RELEASE', 'FROM REBIRTH']],
      ['SPREAD', ['SOUTH ASIA', 'AND SOUTHEAST ASIA']]
    ] },
    { title: 'BUDDHISM', color: CRT.green, rows: [
      ['ORIGIN', ['SIDDHARTHA GAUTAMA', 'c. 528 BCE · NEPAL/INDIA']],
      ['TEXTS', ['TRIPITAKA · SUTRAS', 'WRITTEN IN PALI & SANSKRIT']],
      ['BELIEFS', ['FOUR NOBLE TRUTHS', 'EIGHTFOLD PATH · AHIMSA']],
      ['GOAL', ['NIRVANA — END OF', 'SUFFERING & REBIRTH']],
      ['SPREAD', ['SRI LANKA · SE ASIA', 'EAST ASIA']]
    ] },
    { title: 'JAINISM', color: CRT.cyan, rows: [
      ['ORIGIN', ['MAHAVIRA', 'c. 500 BCE · INDIA']],
      ['TEXTS', ['AGAMAS', 'ACHARANGA SUTRA']],
      ['BELIEFS', ['AHIMSA · SELF-CONTROL', 'NON-POSSESSION']],
      ['GOAL', ['RELEASE FROM', 'KARMA & REBIRTH']],
      ['SPREAD', ['MOSTLY INDIA', 'SMALL COMMUNITIES']]
    ] }
  ];
  const cards = cols.map((col, ci) => {
    const x = 12 + ci * 148;
    const parts = [
      `<rect x="${x}" y="24" width="140" height="186" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      `<rect x="${x}" y="24" width="140" height="22" rx="5" fill="${col.color}" fill-opacity="0.14"/>`,
      label(x + 70, 39, col.title, { fill: col.color, size: 8.6, anchor: 'middle' })
    ];
    col.rows.forEach((row, ri) => {
      const ry = 58 + ri * 30;
      parts.push(label(x + 8, ry, row[0], { fill: CRT.muted, size: 5.6, weight: 'normal' }));
      parts.push(label(x + 8, ry + 10, row[1][0], { fill: col.color, size: 6.2 }));
      parts.push(label(x + 8, ry + 19, row[1][1], { fill: CRT.muted, size: 5.8, weight: 'normal' }));
    });
    return parts.join('');
  }).join('');
  const body = [
    label(14, 16, 'HINDUISM · BUDDHISM · JAINISM', { fill: CRT.green, size: 10.2 }),
    label(448, 16, 'COMPARISON CHART', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    cards,
    label(14, 228, 'ALL THREE SHARE KARMA AND REBIRTH · THEY DIFFER ON AUTHORITY, RITUAL, AND AHIMSA', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');
  return frame('Comparison chart of Hinduism, Buddhism, and Jainism', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 13. Mauryan vs Gupta extent + Ashokan edict sites
// ---------------------------------------------------------------------------
function renderMauryaGuptaMap() {
  const body = [
    label(14, 16, 'MAURYAN & GUPTA EMPIRES · ASHOKAN EDICT SITES', { fill: CRT.green, size: 9.8 }),
    `<rect x="14" y="24" width="432" height="170" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(50, 118, 'ARABIAN SEA', { fill: CRT.cyan, size: 6.4 }),
    label(394, 134, 'BAY OF BENGAL', { fill: CRT.cyan, size: 6.4 }),
    // Indian subcontinent
    `<path d="M182 38 C224 30 292 32 348 42 L372 66 C380 86 360 104 342 116 C324 134 306 160 282 180 C258 190 232 182 214 164 C194 142 178 118 164 94 C150 76 152 54 182 38 Z" fill="${CRT.green}" fill-opacity="0.06" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    // Mauryan extent
    `<path d="M184 40 C230 32 296 34 348 44 C368 62 364 86 340 102 C314 120 300 148 274 176 C248 190 220 180 202 158 C182 134 164 108 154 84 C146 62 160 48 184 40 Z" fill="${CRT.amber}" fill-opacity="0.05" stroke="${CRT.amber}" stroke-width="1.8" stroke-dasharray="5 3"/>`,
    // Gupta extent
    `<path d="M204 54 C242 44 298 46 336 56 C350 70 340 86 316 94 C292 102 276 120 252 118 C228 116 204 102 192 82 C184 68 190 58 204 54 Z" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(286, 158, 'MAURYAN · c. 250 BCE', { fill: CRT.amber, size: 7.2, anchor: 'middle' }),
    label(232, 66, 'GUPTA · c. 400 CE', { fill: CRT.green, size: 7, anchor: 'middle' }),
    // Sites
    ...[].concat(
      [[292, 76, 'SARNATH', 6, 2], [304, 94, 'PATALIPUTRA', 6, 2], [244, 110, 'SANCHI', -6, -4, 'end'], [192, 116, 'GIRNAR', -6, 2, 'end']]
        .map(([x, y, name, dx, dy, anchor = 'start']) => [
          `<circle cx="${x}" cy="${y}" r="2.8" fill="${CRT.red}"/>`,
          label(x + dx, y + dy, name, { fill: CRT.cyan, size: 5.8, anchor })
        ].join(''))
    ),
    // Legend
    `<line x1="20" y1="209" x2="46" y2="209" stroke="${CRT.amber}" stroke-width="2" stroke-dasharray="5 3"/>`,
    label(52, 212, 'MAURYAN EMPIRE', { fill: CRT.amber, size: 6.2 }),
    `<line x1="164" y1="209" x2="190" y2="209" stroke="${CRT.green}" stroke-width="2"/>`,
    label(196, 212, 'GUPTA EMPIRE', { fill: CRT.green, size: 6.2 }),
    `<circle cx="312" cy="209" r="2.8" fill="${CRT.red}"/>`,
    label(320, 212, 'ASHOKAN EDICT / PILLAR SITE', { fill: CRT.cyan, size: 6.2 }),
    label(20, 228, 'MAURYAN POWER REACHED MOST OF THE SUBCONTINENT; GUPTA RULE WAS SMALLER BUT A GOLDEN AGE', { fill: CRT.muted, size: 6.4, weight: 'normal' })
  ].join('');
  return frame('Map of Mauryan and Gupta empires with Ashokan edict sites', body, '0 0 460 244');
}

// ---------------------------------------------------------------------------
// 14. Indian Ocean trade and monsoon winds
// ---------------------------------------------------------------------------
function renderIndianOceanTrade() {
  const body = [
    label(14, 16, 'INDIAN OCEAN TRADE & MONSOON WINDS', { fill: CRT.green, size: 10.2 }),
    `<rect x="14" y="24" width="432" height="170" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Africa / Arabia
    `<path d="M24 186 L24 74 L48 48 L92 56 L104 80 L84 104 L72 144 L58 186 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(40, 70, 'ARABIA', { fill: CRT.cyan, size: 6.8 }),
    label(40, 82, '& E. AFRICA', { fill: CRT.cyan, size: 6, weight: 'normal' }),
    `<circle cx="70" cy="102" r="2.8" fill="${CRT.red}"/>`,
    label(76, 100, 'ADEN', { fill: CRT.red, size: 5.8 }),
    // India
    `<path d="M196 56 L230 44 L268 60 L262 92 L240 118 L222 148 L204 118 L186 86 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(224, 88, 'INDIA', { fill: CRT.cyan, size: 7 }),
    // Bengal
    label(256, 46, 'BENGAL', { fill: CRT.amber, size: 6 }),
    `<circle cx="262" cy="70" r="2.8" fill="${CRT.red}"/>`,
    label(268, 68, 'TAMRALIPTI', { fill: CRT.red, size: 5.6 }),
    // Sri Lanka
    `<ellipse cx="232" cy="162" rx="10" ry="13" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(248, 162, 'SRI LANKA', { fill: CRT.amber, size: 6.2 }),
    label(248, 172, 'ANURADHAPURA', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    // SE Asia
    `<path d="M372 70 L420 58 L440 78 L432 104 L410 112 L392 150 L372 140 L362 104 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    label(396, 92, 'SE ASIA', { fill: CRT.cyan, size: 7 }),
    label(398, 104, 'CHINA', { fill: CRT.muted, size: 6, weight: 'normal' }),
    // Indian ports
    `<circle cx="206" cy="134" r="2.8" fill="${CRT.red}"/>`,
    label(200, 132, 'MUZIRIS', { fill: CRT.red, size: 5.8, anchor: 'end' }),
    `<circle cx="248" cy="106" r="2.8" fill="${CRT.red}"/>`,
    label(254, 104, 'CHOLA PORTS', { fill: CRT.red, size: 5.8 }),
    // Monsoon arrows
    arrow(108, 184, 300, 150, CRT.cyan, 2.2),
    label(108, 178, 'SW MONSOON · APR–SEP', { fill: CRT.cyan, size: 6.2 }),
    arrow(344, 142, 128, 176, CRT.amber, 2, true),
    label(196, 190, 'NE MONSOON · OCT–MAR', { fill: CRT.amber, size: 6.2 }),
    // Legend / footer
    label(20, 210, 'GOODS: SPICES · PEPPER · COTTON · GEMS   PEOPLE: MERCHANTS · BUDDHIST MONKS · PILGRIMS', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    label(20, 226, 'MONSOON WINDS SET THE SAILING SEASONS AND LINKED ARABIA, INDIA, SRI LANKA, BENGAL, AND SE ASIA', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('Indian Ocean trade routes with monsoon wind arrows', body, '0 0 460 242');
}

// ---------------------------------------------------------------------------
// 15. Four varnas and the dharma / karma cycle
// ---------------------------------------------------------------------------
function renderSocialVarna() {
  const tiers = [
    { w: 96, name: 'BRAHMINS', sub: 'priests · teachers', color: CRT.amber },
    { w: 144, name: 'KSHATRIYAS', sub: 'warriors · rulers', color: CRT.red },
    { w: 192, name: 'VAISHYAS', sub: 'farmers · merchants', color: CRT.cyan },
    { w: 240, name: 'SHUDRAS', sub: 'workers · servants', color: CRT.green }
  ];
  const cx = 124;
  const topY = 36;
  const rowH = 36;
  const pyramid = tiers.map((tier, i) => {
    const y = topY + i * rowH;
    return [
      `<rect x="${cx - tier.w / 2}" y="${y}" width="${tier.w}" height="${rowH - 4}" rx="4" fill="${tier.color}" fill-opacity="0.1" stroke="${tier.color}" stroke-width="1.6"/>`,
      label(cx, y + 13, tier.name, { fill: tier.color, size: tier.w < 110 ? 6.8 : 7.6, anchor: 'middle' }),
      label(cx, y + 24, tier.sub, { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const cycle = [
    `<rect x="258" y="32" width="130" height="154" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(323, 46, 'DHARMA & KARMA', { fill: CRT.cyan, size: 7.6, anchor: 'middle' }),
    `<rect x="272" y="56" width="102" height="24" rx="4" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(323, 71, 'DHARMA = DUTY', { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
    arrow(323, 82, 323, 96, CRT.muted, 1.4),
    `<rect x="272" y="98" width="102" height="24" rx="4" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(323, 113, 'KARMA = ACTIONS', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    arrow(323, 124, 323, 138, CRT.muted, 1.4),
    `<rect x="272" y="140" width="102" height="24" rx="4" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(323, 155, 'REBIRTH', { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
    label(323, 178, 'GOOD KARMA = BETTER REBIRTH', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  const body = [
    label(14, 16, 'VARNA · DHARMA · KARMA', { fill: CRT.green, size: 10.2 }),
    label(126, 214, 'MORE POWER & STATUS', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    pyramid,
    cycle,
    label(14, 214, 'FEWER PEOPLE', { fill: CRT.muted, size: 6, weight: 'normal' }),
    label(14, 226, 'MOKSHA = RELEASE FROM THE CYCLE OF REBIRTH', { fill: CRT.muted, size: 6.6, weight: 'normal' }),
    label(250, 226, 'VARNA = RANKED GROUPS', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' })
  ].join('');
  return frame('Four varna social groups with dharma and karma cycle', body, '0 0 400 236');
}

// ---------------------------------------------------------------------------
// 16. South Asia neighbors: Sri Lanka, Bengal, Nepal
// ---------------------------------------------------------------------------
function renderSouthAsiaNeighbors() {
  const notes = [
    { title: 'ANURADHAPURA · SRI LANKA', color: CRT.amber, lines: ['Buddhist capital', '4th c. BCE – 10th c. CE', 'Ashoka sends Mahinda'] },
    { title: 'PALA EMPIRE · BENGAL', color: CRT.green, lines: ['Buddhist learning', '8th – 12th century CE', 'Monks sent to Tibet'] },
    { title: 'LICHHAVI · NEPAL', color: CRT.cyan, lines: ['Kathmandu Valley', '4th – 8th century CE', 'Trade with India & Tibet'] }
  ];
  const noteSvg = notes.map((note, i) => {
    const y = 34 + i * 54;
    return [
      `<rect x="288" y="${y}" width="118" height="46" rx="4" fill="${CRT.panel}" stroke="${note.color}" stroke-width="1.1"/>`,
      label(294, y + 12, note.title, { fill: note.color, size: 5.8 }),
      ...note.lines.map((line, li) => label(294, y + 23 + li * 9, line, { fill: CRT.muted, size: 5.5, weight: 'normal' }))
    ].join('');
  }).join('');
  const body = [
    label(14, 16, 'SRI LANKA · BENGAL · NEPAL & THE HIMALAYAS', { fill: CRT.green, size: 9.6 }),
    `<rect x="14" y="24" width="266" height="170" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    // Himalayas
    ...[[104, 38], [124, 32], [146, 36], [168, 30], [190, 36]].map(([x, y]) => `<polygon points="${x - 9},${y + 9} ${x},${y - 6} ${x + 9},${y + 9}" fill="none" stroke="${CRT.greenDim}" stroke-width="1.2"/>`).join(''),
    label(214, 34, 'HIMALAYAS', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    // India
    `<path d="M96 50 L152 42 L206 54 L228 78 L216 100 L196 122 L180 154 L160 180 L142 152 L126 122 L104 96 L86 72 Z" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.greenDim}" stroke-width="1.3"/>`,
    label(156, 112, 'INDIA', { fill: CRT.cyan, size: 7.2, anchor: 'middle' }),
    // Nepal
    `<path d="M116 46 L176 42 L182 54 L122 58 Z" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<circle cx="150" cy="50" r="2.6" fill="${CRT.red}"/>`,
    label(150, 68, 'NEPAL', { fill: CRT.cyan, size: 6 }),
    // Bengal
    `<path d="M204 70 L238 72 L234 96 L204 92 Z" fill="${CRT.green}" fill-opacity="0.22" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<circle cx="220" cy="82" r="2.6" fill="${CRT.red}"/>`,
    label(240, 86, 'BENGAL', { fill: CRT.green, size: 6 }),
    // Sri Lanka
    `<ellipse cx="166" cy="176" rx="10" ry="12" fill="${CRT.amber}" fill-opacity="0.22" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(182, 180, 'SRI LANKA', { fill: CRT.amber, size: 6 }),
    // Connections
    `<line x1="160" y1="60" x2="150" y2="54" stroke="${CRT.cyan}" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    `<line x1="190" y1="84" x2="210" y2="84" stroke="${CRT.green}" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    `<line x1="170" y1="120" x2="166" y2="158" stroke="${CRT.amber}" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    noteSvg,
    label(14, 212, 'TRADE ROUTES, BUDDHIST MISSIONS, AND PILGRIMAGE LINKED INDIA WITH SRI LANKA, BENGAL, AND NEPAL', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('Map of South Asian neighbors: Sri Lanka, Bengal, and Nepal', body, '0 0 420 224');
}

// ---------------------------------------------------------------------------
// 17. Gupta golden age innovations
// ---------------------------------------------------------------------------
function renderGuptaInnovations() {
  const cards = [
    { x: 14, y: 28, title: 'DECIMAL SYSTEM & ZERO', color: CRT.amber, lines: ['PLACE VALUE: 1, 10, 100', 'ZERO AS A PLACE HOLDER', 'SPREAD TO ARAB & EUROPE'], kind: 'zero' },
    { x: 224, y: 28, title: 'ASTRONOMY · ARYABHATA', color: CRT.cyan, lines: ['c. 476–550 CE', 'EARTH ROTATES ON ITS AXIS', 'EXPLAINED ECLIPSES · PI'], kind: 'orbit' },
    { x: 14, y: 124, title: 'MEDICINE', color: CRT.green, lines: ['AYURVEDA TEXTS', 'SURGERY & SETTING BONES', 'CARE FOR THE SICK'], kind: 'plus' },
    { x: 224, y: 124, title: 'IRON PILLAR OF DELHI', color: CRT.red, lines: ['c. 400 CE', 'RUST-RESISTANT IRON', 'ADVANCED METALLURGY'], kind: 'pillar' }
  ];
  const icon = (card) => {
    const ix = card.x + 160;
    const iy = card.y + 48;
    if (card.kind === 'zero') {
      return `<text x="${ix}" y="${iy + 8}" fill="${CRT.amber}" font-family="${FONT}" font-size="24" font-weight="bold" text-anchor="middle">0</text>`;
    }
    if (card.kind === 'orbit') {
      return `<circle cx="${ix}" cy="${iy}" r="15" fill="none" stroke="${CRT.cyan}" stroke-width="1.2"/><circle cx="${ix}" cy="${iy}" r="5" fill="${CRT.amber}" fill-opacity="0.5" stroke="${CRT.amber}" stroke-width="1.2"/><circle cx="${ix + 15}" cy="${iy - 6}" r="2" fill="${CRT.green}"/>`;
    }
    if (card.kind === 'plus') {
      return `<rect x="${ix - 3}" y="${iy - 13}" width="6" height="26" fill="${CRT.green}" fill-opacity="0.5" stroke="${CRT.green}" stroke-width="1"/><rect x="${ix - 13}" y="${iy - 3}" width="26" height="6" fill="${CRT.green}" fill-opacity="0.5" stroke="${CRT.green}" stroke-width="1"/>`;
    }
    return `<rect x="${ix - 4}" y="${iy - 18}" width="8" height="40" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1.2"/><rect x="${ix - 10}" y="${iy - 22}" width="20" height="5" fill="${CRT.red}" fill-opacity="0.3" stroke="${CRT.red}" stroke-width="1"/>`;
  };
  const cardsSvg = cards.map((card) => [
    `<rect x="${card.x}" y="${card.y}" width="200" height="88" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(card.x + 10, card.y + 16, card.title, { fill: card.color, size: 7.6 }),
    `<line x1="${card.x + 10}" y1="${card.y + 22}" x2="${card.x + 190}" y2="${card.y + 22}" stroke="${card.color}" stroke-opacity="0.4" stroke-width="1"/>`,
    ...card.lines.map((line, li) => label(card.x + 10, card.y + 38 + li * 12, line, { fill: CRT.muted, size: 6.2, weight: 'normal' })),
    icon(card)
  ].join('')).join('');
  const body = [
    label(14, 16, 'GUPTA GOLDEN AGE · SCIENCE & TECHNOLOGY', { fill: CRT.green, size: 10 }),
    cardsSvg,
    label(14, 226, 'GUPTA ACHIEVEMENTS IN MATH, ASTRONOMY, MEDICINE, AND METALWORK SPREAD ALONG TRADE ROUTES', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('Gupta golden age innovations: decimal, zero, astronomy, medicine, Iron Pillar', body, '0 0 438 236');
}

// ---------------------------------------------------------------------------
// 18. South Asia timeline, c. 2500 BCE to c. 1500 CE
// ---------------------------------------------------------------------------
function renderSouthAsiaTimeline() {
  const events = [
    [30, 'c. 2500 BCE', 'INDUS CITIES', true],
    [88, 'c. 1500 BCE', 'VEDAS', false],
    [146, 'c. 528 BCE', 'BUDDHA', true],
    [204, 'c. 261 BCE', 'ASHOKA', false],
    [262, 'c. 320 CE', 'GUPTA EMPIRE', true],
    [318, 'c. 800 CE', 'PALA · CHOLA', false],
    [374, 'c. 1206 CE', 'DELHI SULTANATE', true],
    [432, 'c. 1500 CE', 'UNIT END', false]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    const anchor = x < 54 ? 'start' : x > 406 ? 'end' : 'middle';
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 6, anchor }),
      label(x, ny, name, { fill: CRT.muted, size: 5.5, anchor, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'SOUTH ASIA TIMELINE · c. 2500 BCE TO c. 1500 CE', { fill: CRT.green, size: 10 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="156" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 169, 'INDUS → VEDIC → BUDDHIST → MAURYAN → GUPTA → REGIONAL KINGDOMS & SULTANATES', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('South Asia timeline from the Indus Valley to 1500 CE', body, '0 0 460 186');
}

// ---------------------------------------------------------------------------
// 21. Unit 3 — Dynastic cycle & Mandate of Heaven
// ---------------------------------------------------------------------------
function renderDynasticCycle() {
  const w = 116;
  const h = 56;
  const boxes = [
    [24, 36, 'MANDATE OF HEAVEN', 'heaven grants rule to a just king', CRT.cyan],
    [172, 36, 'STRONG DYNASTY', 'peace, order, and prosperity', CRT.green],
    [320, 36, 'DECLINE', 'corruption and weak rulers', CRT.amber],
    [320, 134, 'LOSS OF MANDATE', 'disasters show heaven\'s anger', CRT.amber],
    [172, 134, 'REBELLION', 'uprisings overthrow the dynasty', CRT.red],
    [24, 134, 'NEW DYNASTY', 'claims the Mandate; cycle restarts', CRT.green]
  ];
  const boxesSvg = boxes.map(([x, y, title, sub, color]) => [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${CRT.panel}" stroke="${color}" stroke-width="1.4"/>`,
    label(x + w / 2, y + 22, title, { fill: color, size: 6.8, anchor: 'middle' }),
    label(x + w / 2, y + 36, sub, { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const arrows = [
    arrow(140, 64, 172, 64, CRT.green, 1.8),
    arrow(288, 64, 320, 64, CRT.green, 1.8),
    arrow(378, 92, 378, 134, CRT.amber, 1.8),
    arrow(320, 162, 288, 162, CRT.amber, 1.8),
    arrow(172, 162, 140, 162, CRT.red, 1.8),
    arrow(82, 134, 82, 92, CRT.green, 1.8)
  ].join('');
  const body = [
    label(14, 18, 'DYNASTIC CYCLE & THE MANDATE OF HEAVEN', { fill: CRT.green, size: 10.2 }),
    boxesSvg,
    arrows,
    `<rect x="14" y="208" width="432" height="38" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 223, 'A DYNASTY KEEPS POWER ONLY WHILE HEAVEN APPROVES ITS RULE.', { fill: CRT.muted, size: 6.2, weight: 'normal' }),
    label(24, 235, 'WAR, FAMINE, AND CORRUPTION ARE READ AS SIGNS THAT THE MANDATE HAS BEEN LOST.', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('Dynastic cycle and the Mandate of Heaven flowchart', body, '0 0 460 256');
}

// ---------------------------------------------------------------------------
// 22. Unit 3 — Shang/Zhou core, Qin/Han expansion & early Silk Road
// ---------------------------------------------------------------------------
function renderQinHanMap() {
  const map = [
    `<rect x="14" y="30" width="318" height="198" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M118 74 L160 54 L230 48 L282 62 L306 96 L298 132 L310 172 L286 208 L220 216 L160 202 L126 172 L112 128 Z" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="4 3"/>`,
    `<rect x="168" y="78" width="118" height="46" rx="10" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<path d="M150 70 C186 66 206 86 232 84 C262 82 284 96 298 116" fill="none" stroke="${CRT.cyan}" stroke-width="2.2" stroke-linecap="round"/>`,
    label(206, 64, 'YELLOW RIVER', { fill: CRT.cyan, size: 5.8 }),
    `<path d="M134 176 C176 164 214 172 250 168 C276 166 292 172 304 182" fill="none" stroke="${CRT.cyan}" stroke-width="2" stroke-linecap="round"/>`,
    label(196, 190, 'YANGTZE RIVER', { fill: CRT.cyan, size: 5.8 }),
    `<path d="M136 58 L160 48 L184 56 L208 46 L232 54 L256 46" fill="none" stroke="${CRT.red}" stroke-width="1.8"/>`,
    label(258, 42, 'GREAT WALL', { fill: CRT.red, size: 5.6 }),
    arrow(174, 102, 34, 58, CRT.amber, 1.8, true),
    label(36, 46, 'SILK ROAD', { fill: CRT.amber, size: 6 }),
    label(36, 70, 'TO CENTRAL ASIA', { fill: CRT.amber, size: 5, weight: 'normal' }),
    `<circle cx="214" cy="102" r="3" fill="${CRT.red}"/>`,
    label(220, 104, 'ANYANG', { fill: CRT.green, size: 5.4 }),
    `<circle cx="186" cy="112" r="3" fill="${CRT.red}"/>`,
    label(192, 114, 'HAO / LATER CHANG\'AN', { fill: CRT.green, size: 5.4 }),
    label(226, 88, 'SHANG / ZHOU CORE', { fill: CRT.amber, size: 6, anchor: 'middle' }),
    label(140, 198, 'QIN–HAN EXPANSION', { fill: CRT.green, size: 6 }),
    `<path d="M318 74 C322 110 312 150 300 190" fill="none" stroke="${CRT.muted}" stroke-width="1.2" stroke-dasharray="3 3"/>`,
    label(326, 86, 'EAST', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(326, 96, 'CHINA', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(326, 106, 'SEA', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(24, 44, 'c. 1600 BCE – 220 CE', { fill: CRT.amber, size: 5.6 })
  ].join('');
  const legend = [
    `<rect x="342" y="30" width="104" height="198" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(352, 46, 'LEGEND', { fill: CRT.green, size: 7 }),
    `<rect x="352" y="56" width="14" height="10" fill="${CRT.amber}" fill-opacity="0.25" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(372, 65, 'SHANG / ZHOU', { fill: CRT.green, size: 5.4 }),
    label(372, 75, 'CORE', { fill: CRT.green, size: 5.4 }),
    `<rect x="352" y="90" width="14" height="10" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1" stroke-dasharray="3 2"/>`,
    label(372, 99, 'QIN–HAN', { fill: CRT.green, size: 5.4 }),
    label(372, 109, 'EXPANSION', { fill: CRT.green, size: 5.4 }),
    `<line x1="352" y1="128" x2="366" y2="124" stroke="${CRT.amber}" stroke-width="1.8" stroke-dasharray="3 2"/>`,
    label(372, 129, 'SILK ROAD', { fill: CRT.green, size: 5.4 }),
    `<line x1="352" y1="146" x2="366" y2="146" stroke="${CRT.red}" stroke-width="1.8"/>`,
    label(372, 149, 'GREAT WALL', { fill: CRT.green, size: 5.4 }),
    `<line x1="352" y1="166" x2="366" y2="166" stroke="${CRT.cyan}" stroke-width="1.8"/>`,
    label(372, 169, 'RIVERS', { fill: CRT.green, size: 5.4 }),
    label(352, 194, 'CORE → EXPANSION', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(352, 204, 'QIN 221 BCE', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(352, 214, 'HAN 206 BCE–220 CE', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'SHANG–ZHOU CORE, QIN–HAN EXPANSION & THE SILK ROAD', { fill: CRT.green, size: 9.6 }),
    map,
    legend
  ].join('');
  return frame('Map of Shang and Zhou core, Qin and Han expansion, and the early Silk Road', body, '0 0 460 240');
}

// ---------------------------------------------------------------------------
// 23. Unit 3 — Song dynasty innovations
// ---------------------------------------------------------------------------
function renderSongInnovations() {
  const cards = [
    {
      name: 'GUNPOWDER',
      note: ['FIREWORKS · WEAPONS', 'BOMBS · ROCKETS'],
      glyph: (cx, cy) => [
        ...Array.from({ length: 8 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 8;
          return `<line x1="${(cx + Math.cos(a) * 6).toFixed(1)}" y1="${(cy + Math.sin(a) * 6).toFixed(1)}" x2="${(cx + Math.cos(a) * 16).toFixed(1)}" y2="${(cy + Math.sin(a) * 16).toFixed(1)}" stroke="${CRT.amber}" stroke-width="1.6"/>`;
        }).join(''),
        `<circle cx="${cx}" cy="${cy}" r="4" fill="${CRT.red}"/>`
      ].join('')
    },
    {
      name: 'MAGNETIC COMPASS',
      note: ['NEEDLE POINTS NORTH', 'SONG SAILORS AT SEA'],
      glyph: (cx, cy) => [
        `<circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
        `<line x1="${cx}" y1="${cy - 12}" x2="${cx}" y2="${cy + 12}" stroke="${CRT.red}" stroke-width="1.8"/>`,
        `<polygon points="${cx},${cy - 14} ${cx - 4},${cy - 4} ${cx + 4},${cy - 4}" fill="${CRT.red}"/>`,
        label(cx, cy - 20, 'N', { fill: CRT.amber, size: 6, anchor: 'middle' })
      ].join('')
    },
    {
      name: 'MOVABLE TYPE',
      note: ['BI SHENG c. 1040', 'REUSABLE CHARACTERS'],
      glyph: (cx, cy) => {
        const cells = [];
        for (let r = 0; r < 3; r += 1) {
          for (let c = 0; c < 3; c += 1) {
            const x = cx - 18 + c * 13;
            const y = cy - 18 + r * 13;
            cells.push(`<rect x="${x}" y="${y}" width="10" height="10" rx="1.5" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1"/>`);
            cells.push(label(x + 5, y + 8, 'A', { fill: CRT.green, size: 6, anchor: 'middle' }));
          }
        }
        return cells.join('');
      }
    },
    {
      name: 'PAPER MONEY',
      note: ['JIAOZI · SONG NOTES', 'LIGHTER THAN COINS'],
      glyph: (cx, cy) => [
        `<rect x="${cx - 22}" y="${cy - 13}" width="44" height="26" rx="2" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.4"/>`,
        `<rect x="${cx - 16}" y="${cy - 8}" width="32" height="16" rx="1" fill="none" stroke="${CRT.amber}" stroke-width="1" stroke-dasharray="3 2"/>`,
        label(cx, cy + 2, '100', { fill: CRT.amber, size: 8, anchor: 'middle' })
      ].join('')
    }
  ];
  const cardW = 104;
  const gap = 6;
  const top = 34;
  const cardH = 118;
  const cardsSvg = cards.map((card, i) => {
    const x = 14 + i * (cardW + gap);
    const cx = x + cardW / 2;
    return [
      `<rect x="${x}" y="${top}" width="${cardW}" height="${cardH}" rx="5" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
      label(cx, top + 16, card.name, { fill: CRT.green, size: 6.8, anchor: 'middle' }),
      card.glyph(cx, top + 56),
      label(cx, top + 90, card.note[0], { fill: CRT.cyan, size: 5.3, anchor: 'middle', weight: 'normal' }),
      label(cx, top + 101, card.note[1], { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'SONG DYNASTY INNOVATIONS · TECHNOLOGY & TRADE', { fill: CRT.green, size: 10 }),
    cardsSvg,
    `<rect x="14" y="164" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 177, 'GUNPOWDER, COMPASS, PRINTING & PAPER MONEY CHANGED WAR, TRAVEL, LEARNING AND TRADE', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(24, 188, 'PRINTING SPREAD TEXTS · COMPASS OPENED SEA ROUTES · PAPER MONEY GREW MARKETS', { fill: CRT.muted, size: 5.8, weight: 'normal' })
  ].join('');
  return frame('Song dynasty innovations in gunpowder, compass, movable type, and paper money', body, '0 0 460 202');
}

// ---------------------------------------------------------------------------
// 24. Unit 3 — Zheng He's treasure voyages map
// ---------------------------------------------------------------------------
function renderZhengHeMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="196" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M446 38 L386 44 L352 62 L338 92 L356 118 L392 130 L430 142 L446 136 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(408, 62, 'MING CHINA', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    label(408, 74, 'BEIJING', { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }),
    `<path d="M356 134 L384 146 L376 172 L350 186 L326 178 L318 158 L334 142 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    label(350, 162, 'S. E. ASIA', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    `<path d="M232 118 L268 128 L274 158 L254 190 L236 166 L226 140 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    label(250, 140, 'INDIA', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    `<path d="M148 96 L184 104 L190 128 L166 144 L144 128 L138 108 Z" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(164, 112, 'ARABIA', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    `<path d="M112 160 L150 158 L160 188 L146 216 L114 212 L100 186 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(130, 184, 'EAST', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    label(130, 194, 'AFRICA', { fill: CRT.cyan, size: 5.4, anchor: 'middle' }),
    label(238, 214, 'INDIAN OCEAN', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' }),
    `<path d="M402 118 C380 140 360 164 336 176 C306 190 280 178 254 162 C232 148 208 136 186 126 C172 120 160 116 154 112" fill="none" stroke="${CRT.cyan}" stroke-width="1.8" stroke-dasharray="5 3"/>`,
    `<path d="M336 176 C306 190 280 190 258 196 C210 206 168 208 140 202" fill="none" stroke="${CRT.cyan}" stroke-width="1.6" stroke-dasharray="5 3"/>`,
    `<circle cx="402" cy="118" r="3.4" fill="${CRT.red}"/>`,
    label(408, 124, 'CHANGLE', { fill: CRT.green, size: 5.2 }),
    `<circle cx="332" cy="174" r="3.2" fill="${CRT.red}"/>`,
    label(302, 192, 'MALACCA', { fill: CRT.green, size: 5.2 }),
    `<circle cx="248" cy="160" r="3.4" fill="${CRT.red}"/>`,
    label(234, 176, 'CALICUT', { fill: CRT.green, size: 5.2 }),
    `<circle cx="158" cy="118" r="3.2" fill="${CRT.red}"/>`,
    label(162, 106, 'HORMUZ', { fill: CRT.green, size: 5.2 }),
    `<circle cx="136" cy="200" r="3.2" fill="${CRT.red}"/>`,
    label(146, 212, 'MOGADISHU', { fill: CRT.green, size: 5.2 }),
    label(24, 46, 'CHINA', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 58, 'TO AFRICA', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 72, '1405–1433', { fill: CRT.amber, size: 6 }),
    label(24, 84, 'SEVEN VOYAGES', { fill: CRT.amber, size: 5.4, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'ZHENG HE\'S TREASURE VOYAGES · INDIAN OCEAN, 1405–1433', { fill: CRT.green, size: 9.8 }),
    map,
    label(14, 238, 'ROUTES LINKED MING CHINA WITH SOUTHEAST ASIA, INDIA, ARABIA, AND EAST AFRICA', { fill: CRT.muted, size: 6, weight: 'normal' })
  ].join('');
  return frame('Map of Zheng He\'s treasure voyages across Southeast Asia, India, Arabia, and East Africa', body, '0 0 460 246');
}

// ---------------------------------------------------------------------------
// 25. Unit 3 — Confucianism vs Daoism vs Legalism comparison matrix
// ---------------------------------------------------------------------------
function renderPhilosophiesChart() {
  const cols = [
    { title: 'CONFUCIANISM', color: CRT.amber, rows: [
      ['FOUNDER', ['Confucius', 'c. 551–479 BCE']],
      ['KEY TEXT', ['Analects', 'compiled by followers']],
      ['GOAL', ['Harmony through', 'virtue and ritual']],
      ['HUMAN NATURE', ['Can improve through', 'example and study']],
      ['ROLE OF RULER', ['Lead by moral', 'example']]
    ] },
    { title: 'DAOISM', color: CRT.green, rows: [
      ['FOUNDER', ['Laozi', '(semi-legendary)']],
      ['KEY TEXT', ['Dao De Jing', 'poetry and paradox']],
      ['GOAL', ['Harmony with', 'the Dao (the Way)']],
      ['HUMAN NATURE', ['Naturally simple;', 'forcing causes harm']],
      ['ROLE OF RULER', ['Rule lightly;', 'practice wu wei']]
    ] },
    { title: 'LEGALISM', color: CRT.cyan, rows: [
      ['FOUNDER', ['Han Feizi', 'c. 280–233 BCE']],
      ['KEY TEXT', ['Han Feizi', 'law and statecraft']],
      ['GOAL', ['Order through', 'strict law']],
      ['HUMAN NATURE', ['Self-interested;', 'needs control']],
      ['ROLE OF RULER', ['Rule by clear law', 'and punishment']]
    ] }
  ];
  const colX = [14, 160, 306];
  const colW = 140;
  const headerY = 30;
  const rowStart = 50;
  const rowH = 26;
  const header = cols.map((col, i) => [
    `<rect x="${colX[i]}" y="${headerY}" width="${colW}" height="18" rx="3" fill="${col.color}" fill-opacity="0.14" stroke="${col.color}" stroke-width="1.2"/>`,
    label(colX[i] + colW / 2, headerY + 12, col.title, { fill: col.color, size: 7.2, anchor: 'middle' })
  ].join('')).join('');
  const rows = cols.map((col, i) => col.rows.map((row, r) => {
    const y = rowStart + r * rowH;
    const x = colX[i];
    return [
      `<rect x="${x}" y="${y}" width="${colW}" height="${rowH - 2}" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(x + 6, y + 9, row[0], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
      label(x + 6, y + 16, row[1][0], { fill: col.color, size: 5.6 }),
      label(x + 6, y + 23, row[1][1], { fill: CRT.muted, size: 5.2, weight: 'normal' })
    ].join('');
  }).join('')).join('');
  const body = [
    label(14, 18, 'THREE SCHOOLS OF THOUGHT · CONFUCIANISM VS DAOISM VS LEGALISM', { fill: CRT.green, size: 9.2 }),
    header,
    rows,
    `<rect x="14" y="190" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 203, 'ALL THREE SOUGHT ORDER IN A TIME OF WAR, BUT THEY DISAGREED ON HUMAN NATURE AND STATE POWER.', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(24, 214, 'CONFUCIANISM TRUSTED MORAL EXAMPLE · DAOISM TRUSTED NATURAL HARMONY · LEGALISM TRUSTED LAW AND FORCE.', { fill: CRT.muted, size: 5.6, weight: 'normal' })
  ].join('');
  return frame('Comparison matrix of Confucianism, Daoism, and Legalism', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 26. Unit 3 — China timeline, Shang to early Qing
// ---------------------------------------------------------------------------
function renderChinaTimeline() {
  const events = [
    [30, 'c. 1600 BCE', 'SHANG DYNASTY', true],
    [86, 'c. 1046 BCE', 'ZHOU · MANDATE', false],
    [142, '221 BCE', 'QIN UNIFIES', true],
    [198, 'c. 130 BCE', 'SILK ROAD', false],
    [254, '618 CE', 'TANG DYNASTY', true],
    [310, '960 CE', 'SONG DYNASTY', false],
    [366, '1271 CE', 'YUAN · MONGOLS', true],
    [426, '1644 CE', 'QING DYNASTY', false]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    const anchor = x < 54 ? 'start' : x > 406 ? 'end' : 'middle';
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 6, anchor }),
      label(x, ny, name, { fill: CRT.muted, size: 5.5, anchor, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'CHINA TIMELINE · c. 1600 BCE TO c. 1750 CE', { fill: CRT.green, size: 10 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="156" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 169, 'SHANG → ZHOU → QIN → HAN → TANG → SONG → YUAN → MING → QING', { fill: CRT.muted, size: 6.2, weight: 'normal' })
  ].join('');
  return frame('China timeline from the Shang dynasty to the early Qing', body, '0 0 460 186');
}

// ---------------------------------------------------------------------------
// 27. Unit 3 — Song population boom from Champa rice & urbanization
// ---------------------------------------------------------------------------
function renderPopChampaChart() {
  const left = 50;
  const right = 372;
  const top = 36;
  const bottom = 158;
  const max = 150;
  const yFor = (pop) => bottom - (pop / max) * (bottom - top);
  const points = [
    [64, 60, 'c. 960 CE', '60M'],
    [120, 65, 'c. 1000 CE', '65M'],
    [180, 85, 'c. 1050 CE', '85M'],
    [240, 105, 'c. 1100 CE', '105M'],
    [300, 120, 'c. 1150 CE', '120M'],
    [360, 125, 'c. 1200 CE', '125M']
  ];
  const coords = points.map(([x, pop]) => `${x},${yFor(pop).toFixed(1)}`);
  const area = `M64 ${bottom} L${coords.join(' L')} L360 ${bottom} Z`;
  const line = `<polyline points="${coords.join(' ')}" fill="none" stroke="${CRT.green}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const dots = points.map(([x, pop, , value]) => [
    `<circle cx="${x}" cy="${yFor(pop).toFixed(1)}" r="3" fill="${CRT.amber}"/>`,
    label(x, yFor(pop) - 8, value, { fill: CRT.amber, size: 6.4, anchor: 'middle' })
  ].join('')).join('');
  const yTicks = [0, 30, 60, 90, 120, 150].map((v) => [
    `<line x1="${left}" y1="${yFor(v)}" x2="${right}" y2="${yFor(v)}" stroke="${CRT.green}" stroke-opacity="0.08" stroke-width="1"/>`,
    label(left - 6, yFor(v) + 2, `${v}M`, { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' })
  ].join('')).join('');
  const xTicks = points.map(([x, , date]) => [
    `<line x1="${x}" y1="${bottom}" x2="${x}" y2="${bottom + 4}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(x, bottom + 14, date, { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const body = [
    label(14, 18, 'SONG POPULATION BOOM · CHAMPA RICE & URBANIZATION', { fill: CRT.green, size: 9.6 }),
    label(386, 18, 'APPROX. ESTIMATES', { fill: CRT.muted, size: 6, anchor: 'end', weight: 'normal' }),
    `<rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    yTicks,
    `<path d="${area}" fill="${CRT.green}" fill-opacity="0.14"/>`,
    line,
    dots,
    `<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${CRT.greenDim}" stroke-width="1.4"/>`,
    xTicks,
    `<rect x="14" y="182" width="372" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 193, 'FAST-RIPENING CHAMPA RICE + PAPER MONEY + URBAN MARKETS', { fill: CRT.cyan, size: 5.8, weight: 'normal' }),
    label(24, 202, 'MORE HARVESTS → MORE FOOD → GROWING TOWNS AND CITIES', { fill: CRT.muted, size: 5.8, weight: 'normal' })
  ].join('');
  return frame('Line graph of Song dynasty population growth linked to Champa rice and urbanization', body, '0 0 400 216');
}

// ---------------------------------------------------------------------------
// 28. Unit 3 — Global silver trade flow diagram
// ---------------------------------------------------------------------------
function renderSilverTrade() {
  const box = (x, y, w, h, title, sub, color) => [
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${CRT.panel}" stroke="${color}" stroke-width="1.4"/>`,
    label(x + w / 2, y + 20, title, { fill: color, size: 7, anchor: 'middle' }),
    ...sub.map((line, i) => label(x + w / 2, y + 34 + i * 11, line, { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }))
  ].join('');
  const body = [
    label(14, 18, 'GLOBAL SILVER TRADE · AMERICAS, JAPAN, MANILA & CHINA', { fill: CRT.green, size: 9.6 }),
    box(14, 44, 122, 52, 'AMERICAS', ['POTOSI SILVER MINES', 'MEXICO · PERU'], CRT.amber),
    box(14, 132, 122, 44, 'JAPAN', ['SILVER MINES'], CRT.cyan),
    box(178, 70, 118, 66, 'MANILA', ['SPANISH GALLEON PORT', 'ENTREPOT FOR SILVER'], CRT.green),
    box(328, 52, 118, 62, 'MING / QING CHINA', ['SILK · TEA · PORCELAIN', 'SILVER-BASED TAXES & TRADE'], CRT.green),
    box(328, 156, 118, 50, 'EXPORTS TO WORLD', ['SILK · TEA · PORCELAIN', 'CRAFTS & GOODS'], CRT.amber),
    arrow(136, 64, 178, 90, CRT.amber, 1.8),
    label(140, 58, 'MANILA GALLEONS', { fill: CRT.amber, size: 5, weight: 'normal' }),
    arrow(136, 150, 178, 120, CRT.cyan, 1.8),
    label(140, 146, 'SILVER', { fill: CRT.cyan, size: 5.2, weight: 'normal' }),
    arrow(296, 100, 328, 84, CRT.amber, 2),
    label(298, 112, 'SILVER IN', { fill: CRT.amber, size: 5.4 }),
    arrow(387, 114, 387, 156, CRT.green, 1.8),
    label(394, 138, 'GOODS OUT', { fill: CRT.green, size: 5.2 }),
    `<rect x="14" y="214" width="432" height="26" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 230, 'SILVER FLOWED TO CHINA; CHINESE GOODS FLOWED TO THE WORLD · EARLY GLOBAL ECONOMY', { fill: CRT.muted, size: 5.8, weight: 'normal' })
  ].join('');
  return frame('Flow diagram of global silver trade from the Americas and Japan through Manila to Ming and Qing China', body, '0 0 460 252');
}

// ---------------------------------------------------------------------------
// Public figure library
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// 28. Unit 4 — Korean Peninsula & Japan map
// ---------------------------------------------------------------------------
function renderKoreaJapanMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="184" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M14 44 L116 38 L138 62 L134 98 L108 128 L78 166 L42 178 L14 164 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(44, 68, 'CHINA', { fill: CRT.amber, size: 7 }),
    label(44, 80, 'TANG / SONG', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    `<path d="M152 78 L190 70 L208 92 L204 124 L188 150 L172 136 L158 108 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(176, 122, 'KOREA', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    `<circle cx="180" cy="84" r="2.4" fill="${CRT.red}"/>`,
    label(185, 86, 'PYONGYANG', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="188" cy="100" r="2.4" fill="${CRT.red}"/>`,
    label(193, 102, 'KAESONG', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="192" cy="116" r="2.4" fill="${CRT.red}"/>`,
    label(197, 118, 'HANYANG', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<path d="M286 86 L318 74 L352 82 L386 106 L408 132 L400 154 L370 150 L344 128 L316 114 L292 102 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M266 128 L288 124 L296 146 L284 164 L268 150 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M306 150 L332 146 L338 160 L310 166 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M406 56 L436 54 L444 72 L422 86 L402 74 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(360, 108, 'JAPAN', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    `<circle cx="322" cy="120" r="2.4" fill="${CRT.red}"/>`,
    label(300, 140, 'NARA', { fill: CRT.muted, size: 4.8, anchor: 'end', weight: 'normal' }),
    `<circle cx="338" cy="110" r="2.4" fill="${CRT.red}"/>`,
    label(334, 98, 'HEIAN', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    `<circle cx="374" cy="128" r="2.4" fill="${CRT.red}"/>`,
    label(376, 148, 'KAMAKURA', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    `<circle cx="396" cy="122" r="2.4" fill="${CRT.red}"/>`,
    label(402, 114, 'EDO', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(240, 78, 'YELLOW SEA', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),
    label(248, 150, 'SEA OF JAPAN', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),
    label(392, 180, 'PACIFIC OCEAN', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),
    arrow(132, 92, 160, 94, CRT.cyan, 1.4, true),
    arrow(210, 104, 274, 106, CRT.cyan, 1.4, true),
    `<rect x="24" y="182" width="212" height="22" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(32, 196, 'ARROWS: BORROWED RELIGION, WRITING & GOVERNMENT', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'KOREAN PENINSULA & JAPAN · c. 500 BCE – c. 1750 CE', { fill: CRT.green, size: 9.8 }),
    map,
    label(14, 228, 'KOREA AND JAPAN BORROWED FROM CHINA BUT KEPT THEIR OWN KINGS, GODS, AND WRITING.', { fill: CRT.muted, size: 6, weight: 'normal' })
  ].join('');
  return frame('Map of the Korean Peninsula and Japan showing Chinese cultural influence and major historical capitals', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 29. Unit 4 — Japanese feudal hierarchy pyramid
// ---------------------------------------------------------------------------
function renderJapanFeudalPyramid() {
  const tiers = [
    { w: 108, name: 'EMPEROR', sub: 'sacred symbol · ceremonial ruler', color: CRT.red },
    { w: 158, name: 'SHOGUN', sub: 'real military power · bakufu', color: CRT.amber },
    { w: 210, name: 'DAIMYO', sub: 'lords · domains · land income', color: CRT.cyan },
    { w: 264, name: 'SAMURAI', sub: 'warriors · vassals · bushido', color: CRT.green },
    { w: 318, name: 'FARMERS & FISHERS', sub: 'rice and taxes · most people', color: CRT.muted }
  ];
  const topY = 34;
  const rowH = 30;
  const cx = 180;
  const shapes = tiers.map((tier, i) => {
    const y = topY + i * rowH;
    const x = cx - tier.w / 2;
    return [
      `<rect x="${x}" y="${y}" width="${tier.w}" height="${rowH - 4}" rx="4" fill="${tier.color}" fill-opacity="0.1" stroke="${tier.color}" stroke-width="1.6"/>`,
      label(cx, y + 12, tier.name, { fill: tier.color, size: tier.w < 120 ? 7 : 7.6, anchor: 'middle' }),
      label(cx, y + 22, tier.sub, { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(180, 22, 'JAPANESE FEUDAL HIERARCHY (TOKUGAWA)', { fill: CRT.green, size: 10, anchor: 'middle' }),
    shapes,
    `<rect x="20" y="188" width="320" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(30, 198, 'EMPEROR: HIGHEST HONOR, LITTLE POWER · SHOGUN: REAL RULER', { fill: CRT.muted, size: 5.3, weight: 'normal' }),
    label(30, 207, 'MERCHANTS & ARTISANS: LOW RANK, GROWING WEALTH IN EDO TOWNS', { fill: CRT.muted, size: 5.3, weight: 'normal' }),
    label(30, 216, 'FARMERS PAID TAXES IN RICE AND SUPPORTED THE WARRIOR CLASS', { fill: CRT.muted, size: 5.3, weight: 'normal' })
  ].join('');
  return frame('Japanese feudal hierarchy pyramid from the emperor and shogun down to farmers', body, '0 0 360 230');
}

// ---------------------------------------------------------------------------
// 30. Unit 4 — Southeast Asian kingdoms map
// ---------------------------------------------------------------------------
function renderSeaKingdomsMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="184" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M24 44 L132 38 L188 56 L204 92 L192 124 L172 164 L154 196 L134 192 L124 160 L100 128 L64 104 L34 76 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M142 168 L162 164 L170 190 L156 208 L140 194 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M106 194 L148 180 L164 190 L168 204 L146 212 L112 210 Z" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<path d="M190 200 L236 196 L246 208 L202 212 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M212 150 L246 144 L258 166 L238 182 L214 174 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M276 160 L294 154 L302 170 L286 182 L270 176 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<circle cx="314" cy="196" r="3" fill="${CRT.amber}"/>`,
    `<circle cx="324" cy="204" r="2.4" fill="${CRT.amber}"/>`,
    label(56, 62, 'MAINLAND SOUTHEAST ASIA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="152" cy="74" r="2.6" fill="${CRT.red}"/>`,
    label(112, 68, 'DAI VIET', { fill: CRT.amber, size: 5.8 }),
    label(146, 86, 'THANG LONG', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    `<circle cx="76" cy="96" r="2.4" fill="${CRT.red}"/>`,
    label(44, 94, 'SUKHOTHAI', { fill: CRT.cyan, size: 5.4 }),
    `<circle cx="94" cy="120" r="2.8" fill="${CRT.red}"/>`,
    label(58, 112, 'KHMER EMPIRE', { fill: CRT.amber, size: 5.6 }),
    label(98, 122, 'ANGKOR', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="170" cy="128" r="2.4" fill="${CRT.red}"/>`,
    label(174, 132, 'CHAMPA', { fill: CRT.cyan, size: 5.2 }),
    `<circle cx="156" cy="180" r="2.8" fill="${CRT.red}"/>`,
    label(176, 186, 'STRAIT OF', { fill: CRT.red, size: 5.2 }),
    label(176, 195, 'MALACCA', { fill: CRT.red, size: 5.2 }),
    `<circle cx="128" cy="198" r="2.6" fill="${CRT.red}"/>`,
    label(84, 206, 'SRIVIJAYA · PALEMBANG', { fill: CRT.green, size: 5 }),
    `<circle cx="216" cy="203" r="2.6" fill="${CRT.red}"/>`,
    label(198, 194, 'MAJAPAHIT', { fill: CRT.amber, size: 5.2 }),
    label(224, 164, 'BORNEO', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(286, 194, 'SPICE', { fill: CRT.amber, size: 4.8 }),
    label(286, 201, 'ISLANDS', { fill: CRT.amber, size: 4.8 }),
    label(132, 152, 'SUMATRA', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(204, 144, 'SOUTH CHINA SEA', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),
    label(48, 166, 'INDIAN OCEAN', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    `<rect x="318" y="40" width="120" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(326, 51, 'MONSOON WINDS', { fill: CRT.green, size: 5.4 }),
    label(326, 62, 'SUMMER: SW → NE', { fill: CRT.amber, size: 5 }),
    label(326, 73, 'WINTER: NE → SW', { fill: CRT.cyan, size: 5 })
  ].join('');
  const body = [
    label(14, 18, 'SOUTHEAST ASIAN KINGDOMS · MONSOONS, RICE & SEA TRADE', { fill: CRT.green, size: 9.6 }),
    map,
    label(14, 228, 'MONSOONS, RICE, AND SEA TRADE LINKED THE MAINLAND KINGDOMS WITH THE ISLAND EMPIRES.', { fill: CRT.muted, size: 6, weight: 'normal' })
  ].join('');
  return frame('Map of Southeast Asian kingdoms including Khmer, Dai Viet, Champa, Srivijaya, and Majapahit', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 31. Unit 4 — Chinese characters to Hangul and Kana strip
// ---------------------------------------------------------------------------
function renderHangulKanaStrip() {
  const cjk = (x, y, text, fill) => `<text x="${x}" y="${y}" fill="${fill}" font-family="'Noto Sans CJK JP', 'Microsoft YaHei', 'Yu Gothic', ${FONT}" font-size="20" font-weight="bold" text-anchor="middle">${esc(text)}</text>`;
  const cols = [
    { x: 14, title: 'CHINESE HANZI', sub: 'MEANING + SOUND', color: CRT.amber },
    { x: 162, title: 'KOREAN HANGUL', sub: 'ALPHABET · 1446', color: CRT.green },
    { x: 310, title: 'JAPANESE KANA', sub: 'SYLLABARY · HEIAN', color: CRT.cyan }
  ];
  const rows = [
    ['山', 'shan', 'mountain', '산', 'san', 'mountain', 'やま', 'yama', 'mountain'],
    ['水', 'shui', 'water', '물', 'mul', 'water', 'みず', 'mizu', 'water'],
    ['人', 'ren', 'person', '사람', 'saram', 'person', 'ひと', 'hito', 'person']
  ];
  const headers = cols.map((col) => [
    `<rect x="${col.x}" y="30" width="136" height="22" rx="3" fill="${col.color}" fill-opacity="0.14" stroke="${col.color}" stroke-width="1.1"/>`,
    label(col.x + 68, 39, col.title, { fill: col.color, size: 6.4, anchor: 'middle' }),
    label(col.x + 68, 48, col.sub, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const cells = cols.map((col, ci) => rows.map((row, ri) => {
    const y = 60 + ri * 42;
    const glyph = row[ci * 3];
    const reading = row[ci * 3 + 1];
    const meaning = row[ci * 3 + 2];
    return [
      `<rect x="${col.x}" y="${y}" width="136" height="36" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      cjk(col.x + 28, y + 25, glyph, col.color),
      label(col.x + 54, y + 14, reading, { fill: col.color, size: 8.4 }),
      label(col.x + 54, y + 25, meaning, { fill: CRT.muted, size: 5.6, weight: 'normal' })
    ].join('');
  }).join('')).join('');
  const body = [
    label(14, 18, 'CHINESE CHARACTERS → KOREAN HANGUL & JAPANESE KANA', { fill: CRT.green, size: 9.8 }),
    headers,
    cells,
    `<rect x="14" y="190" width="432" height="26" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 201, 'KOREA: KING SEJONG BUILT AN ALPHABET SO COMMON PEOPLE COULD READ (1446).', { fill: CRT.muted, size: 5.5, weight: 'normal' }),
    label(24, 211, 'JAPAN: COURT POETS SIMPLIFIED CHARACTERS INTO KANA SYLLABLES (HEIAN PERIOD).', { fill: CRT.muted, size: 5.5, weight: 'normal' })
  ].join('');
  return frame('Writing systems strip showing Chinese characters, Korean Hangul, and Japanese kana for mountain, water, and person', body, '0 0 460 226');
}

// ---------------------------------------------------------------------------
// 32. Unit 4 — Selective borrowing matrix (Korea vs Japan vs Dai Viet)
// ---------------------------------------------------------------------------
function renderCulturalBorrowing() {
  const cols = [
    { x: 14, title: 'KOREA', color: CRT.green, rows: [
      ['WRITING', ['Chinese characters,', 'then Hangul (1446)']],
      ['RELIGION', ['Buddhism, then', 'Confucianism (Joseon)']],
      ['GOVERNMENT', ['Chinese-style exams;', 'yangban; own kings']],
      ['IDENTITY', ['Celadon, Hangul,', 'seonbi, Silhak']]
    ] },
    { x: 160, title: 'JAPAN', color: CRT.amber, rows: [
      ['WRITING', ['Chinese characters,', 'then kana syllables']],
      ['RELIGION', ['Shinto + Buddhism', 'blended together']],
      ['GOVERNMENT', ['Chinese-style reforms,', 'then shogun & daimyo']],
      ['IDENTITY', ['Emperor, samurai,', 'bushido, sakoku']]
    ] },
    { x: 306, title: 'DAI VIET', color: CRT.cyan, rows: [
      ['WRITING', ['Chinese characters;', 'later chu nom script']],
      ['RELIGION', ['Buddhism, Confucianism,', 'local spirits']],
      ['GOVERNMENT', ['Chinese-style emperor', '& exams after 900s']],
      ['IDENTITY', ['Village life, women\'s', 'roles, Champa rice']]
    ] }
  ];
  const header = cols.map((col) => [
    `<rect x="${col.x}" y="30" width="140" height="18" rx="3" fill="${col.color}" fill-opacity="0.14" stroke="${col.color}" stroke-width="1.2"/>`,
    label(col.x + 70, 42, col.title, { fill: col.color, size: 7.2, anchor: 'middle' })
  ].join('')).join('');
  const rows = cols.map((col) => col.rows.map((row, r) => {
    const y = 52 + r * 38;
    return [
      `<rect x="${col.x}" y="${y}" width="140" height="36" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(col.x + 6, y + 9, row[0], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
      label(col.x + 6, y + 20, row[1][0], { fill: col.color, size: 5.6 }),
      label(col.x + 6, y + 30, row[1][1], { fill: col.color, size: 5.6 })
    ].join('');
  }).join('')).join('');
  const body = [
    label(14, 18, 'SELECTIVE BORROWING · KOREA vs JAPAN vs DAI VIET', { fill: CRT.green, size: 9.8 }),
    header,
    rows,
    `<rect x="14" y="206" width="432" height="26" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 217, 'EACH SOCIETY TOOK WHAT SUITED ITS NEEDS AND ADAPTED THE REST.', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(24, 227, 'CHINA WAS A MODEL, NOT A MASTER: LOCAL KINGS, FAITHS, AND LANGUAGES REMAINED.', { fill: CRT.muted, size: 5.8, weight: 'normal' })
  ].join('');
  return frame('Comparison matrix of selective cultural borrowing in Korea, Japan, and Dai Viet', body, '0 0 460 242');
}

// ---------------------------------------------------------------------------
// 33. Unit 4 — Korea, Japan & Southeast Asia timeline
// ---------------------------------------------------------------------------
function renderUnit4Timeline() {
  const events = [
    [30, 'c. 500 BCE', 'EARLY KINGDOMS', true],
    [86, '668 CE', 'SILLA UNIFIES KOREA', false],
    [142, '794 CE', 'HEIAN JAPAN', true],
    [198, 'c. 1150 CE', 'ANGKOR WAT', false],
    [254, '1293 CE', 'MAJAPAHIT', true],
    [306, '1392 CE', 'JOSEON DYNASTY', false],
    [358, '1446 CE', 'HANGUL CREATED', true],
    [424, '1603 CE', 'TOKUGAWA SHOGUNATE', false]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    const anchor = x < 54 ? 'start' : x > 406 ? 'end' : 'middle';
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 6, anchor }),
      label(x, ny, name, { fill: CRT.muted, size: 5.2, anchor, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'KOREA, JAPAN & SOUTHEAST ASIA TIMELINE · c. 500 BCE – c. 1750 CE', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="156" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 169, 'EARLY KINGDOMS → SILLA → HEIAN → ANGKOR → MAJAPAHIT → JOSEON → HANGUL → TOKUGAWA', { fill: CRT.muted, size: 5.6, weight: 'normal' })
  ].join('');
  return frame('Timeline of Korea, Japan, and Southeast Asia from early kingdoms to the Tokugawa shogunate', body, '0 0 460 186');
}

// ---------------------------------------------------------------------------
// 34. Unit 4 — Sacred monuments diagram
// ---------------------------------------------------------------------------
function renderMonumentsDiagram() {
  const cards = [
    { x: 14, title: 'SEOKGURAM GROTTO', sub: 'Korea · Unified Silla, 8th c.', color: CRT.green, lines: ['GRANITE CAVE TEMPLE', 'STONE BUDDHA + RELIEFS', 'SILLA BUDDHIST ART'] },
    { x: 166, title: 'ANGKOR WAT', sub: 'Khmer Empire · 12th c.', color: CRT.amber, lines: ['HINDU TEMPLE TO VISHNU', 'TOWERS + MASSIVE MOAT', 'LATER BUDDHIST USE'] },
    { x: 318, title: 'BOROBUDUR', sub: 'Java · 9th c.', color: CRT.cyan, lines: ['STEPPED STUPA TEMPLE', 'BUDDHIST RELIEFS + PILGRIMAGE', 'LARGEST BUDDHIST MONUMENT'] }
  ];
  const bodies = cards.map((card) => {
    const x = card.x;
    return [
      `<rect x="${x}" y="28" width="128" height="138" rx="4" fill="${CRT.panel}" stroke="${card.color}" stroke-width="1.1"/>`,
      label(x + 64, 42, card.title, { fill: card.color, size: 6.8, anchor: 'middle' }),
      label(x + 64, 52, card.sub, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
      label(x + 64, 134, card.lines[0], { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }),
      label(x + 64, 144, card.lines[1], { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }),
      label(x + 64, 154, card.lines[2], { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' })
    ].join('');
  }).join('');
  const x1 = 14;
  const x2 = 166;
  const x3 = 318;
  const drawings = [
    `<path d="M${x1 + 34} 118 L${x1 + 34} 90 Q${x1 + 64} 62 ${x1 + 94} 90 L${x1 + 94} 118 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<circle cx="${x1 + 64}" cy="88" r="7" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<path d="M${x1 + 50} 114 Q${x1 + 64} 96 ${x1 + 78} 114 Z" fill="${CRT.amber}" fill-opacity="0.25" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<line x1="${x1 + 44}" y1="118" x2="${x1 + 84}" y2="118" stroke="${CRT.greenDim}" stroke-width="1.6"/>`,
    `<rect x="${x2 + 24}" y="106" width="80" height="10" fill="${CRT.amber}" fill-opacity="0.18" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<path d="M${x2 + 54} 106 L${x2 + 64} 74 L${x2 + 74} 106 Z" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<path d="M${x2 + 36} 106 L${x2 + 44} 88 L${x2 + 52} 106 Z" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M${x2 + 76} 106 L${x2 + 84} 88 L${x2 + 92} 106 Z" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<line x1="${x2 + 20}" y1="121" x2="${x2 + 108}" y2="121" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    `<rect x="${x3 + 20}" y="106" width="88" height="10" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<rect x="${x3 + 30}" y="96" width="68" height="10" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<rect x="${x3 + 40}" y="86" width="48" height="10" fill="${CRT.cyan}" fill-opacity="0.16" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<circle cx="${x3 + 64}" cy="78" r="8" fill="${CRT.amber}" fill-opacity="0.25" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<circle cx="${x3 + 16}" cy="118" r="3" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<circle cx="${x3 + 112}" cy="118" r="3" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}" stroke-width="1"/>`
  ].join('');
  const body = [
    label(14, 18, 'SACRED MONUMENTS · KOREA, CAMBODIA & JAVA', { fill: CRT.green, size: 9.8 }),
    bodies,
    drawings,
    `<rect x="14" y="174" width="432" height="14" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 184, 'INDIAN RELIGIONS, LOCAL RULERS, AND STONE ARCHITECTURE MIXED ACROSS ASIA.', { fill: CRT.muted, size: 5.6, weight: 'normal' })
  ].join('');
  return frame('Diagram of Seokguram Grotto, Angkor Wat, and Borobudur showing their shared Indian religious roots and local styles', body, '0 0 460 194');
}

// ---------------------------------------------------------------------------
// 35. Unit 4 — Strait of Malacca choke-point map
// ---------------------------------------------------------------------------
function renderMalaccaChokePoint() {
  const map = [
    `<rect x="14" y="30" width="432" height="184" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M148 38 L210 44 L236 74 L224 108 L198 144 L176 138 L158 100 L142 70 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M104 160 L160 140 L190 152 L202 176 L180 204 L132 208 L102 184 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M216 188 L276 182 L288 196 L230 204 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M268 104 L312 94 L330 118 L304 144 L268 132 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M342 160 L362 154 L370 172 L352 184 L336 176 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<circle cx="386" cy="186" r="3" fill="${CRT.amber}"/>`,
    `<circle cx="398" cy="194" r="2.4" fill="${CRT.amber}"/>`,
    `<circle cx="392" cy="170" r="2.4" fill="${CRT.amber}"/>`,
    label(168, 84, 'MALAY', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(160, 92, 'PENINSULA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(226, 122, 'BORNEO', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="196" cy="126" r="2.8" fill="${CRT.red}"/>`,
    label(190, 118, 'MALACCA', { fill: CRT.green, size: 5.4, anchor: 'end' }),
    `<circle cx="132" cy="172" r="2.8" fill="${CRT.red}"/>`,
    label(100, 196, 'SRIVIJAYA', { fill: CRT.green, size: 5.2 }),
    label(100, 204, 'PALEMBANG', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(130, 146, 'SUMATRA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(236, 192, 'JAVA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<circle cx="250" cy="194" r="2.6" fill="${CRT.red}"/>`,
    label(254, 208, 'MAJAPAHIT', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(356, 204, 'SPICE ISLANDS', { fill: CRT.amber, size: 5 }),
    label(34, 70, 'INDIAN OCEAN', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(340, 52, 'SOUTH CHINA SEA', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    `<path d="M30 150 C70 162 100 160 128 156 C146 152 162 148 178 140 C202 128 232 112 262 96 C300 76 350 66 404 62" fill="none" stroke="${CRT.cyan}" stroke-width="2" stroke-dasharray="5 3"/>`,
    arrow(388, 66, 420, 62, CRT.cyan, 1.8),
    `<circle cx="178" cy="148" r="10" fill="none" stroke="${CRT.red}" stroke-width="1.6"/>`,
    `<line x1="190" y1="152" x2="224" y2="160" stroke="${CRT.red}" stroke-width="1"/>`,
    label(228, 158, 'STRAIT OF MALACCA', { fill: CRT.red, size: 5.8 }),
    label(228, 168, 'CHOKE POINT', { fill: CRT.red, size: 5.4, weight: 'normal' }),
    label(34, 104, 'CLOVES · NUTMEG', { fill: CRT.amber, size: 5 }),
    label(34, 114, 'TIN · SANDALWOOD', { fill: CRT.amber, size: 5 }),
    label(352, 86, 'SILK · TEA', { fill: CRT.green, size: 5, anchor: 'end' }),
    label(352, 96, 'PORCELAIN', { fill: CRT.green, size: 5, anchor: 'end' })
  ].join('');
  const body = [
    label(14, 18, 'STRAIT OF MALACCA · MARITIME TRADE CHOKE POINT', { fill: CRT.green, size: 9.8 }),
    label(446, 18, 'c. 700–1600 CE', { fill: CRT.muted, size: 6.4, anchor: 'end', weight: 'normal' }),
    map,
    label(14, 228, 'WHOEVER HELD THE STRAIT TAXED TRADE BETWEEN INDIA, CHINA, AND THE SPICE ISLANDS.', { fill: CRT.muted, size: 6, weight: 'normal' })
  ].join('');
  return frame('Map of the Strait of Malacca showing Srivijaya, Malacca, Majapahit, and the sea trade route between the Indian Ocean and South China Sea', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 36. Unit 5 — Classical Greece & the Hellenistic world map
// ---------------------------------------------------------------------------
function renderGreeceHellenisticMap() {
  const sea = [
    `<rect x="14" y="30" width="432" height="186" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M14 56 L150 46 L178 76 L150 112 L84 104 L14 84 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M78 92 L104 84 L118 102 L110 118 L88 120 L74 106 Z" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M176 68 L312 58 L384 94 L330 132 L226 130 L186 104 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M14 142 L108 128 L148 156 L132 210 L40 212 L18 180 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M352 136 L392 126 L416 158 L396 200 L362 194 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(40, 70, 'EUROPE', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(52, 190, 'AFRICA', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(264, 80, 'PERSIAN EMPIRE', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(374, 170, 'INDUS', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(204, 156, 'MEDITERRANEAN SEA', { fill: CRT.cyan, size: 5.6, weight: 'normal' }),
    `<circle cx="104" cy="96" r="3" fill="${CRT.red}"/>`,
    label(108, 90, 'MACEDON', { fill: CRT.amber, size: 5.4 }),
    `<circle cx="96" cy="110" r="2.4" fill="${CRT.green}"/>`,
    label(88, 116, 'ATHENS', { fill: CRT.green, size: 5, anchor: 'end' }),
    `<circle cx="108" cy="112" r="2.4" fill="${CRT.cyan}"/>`,
    label(124, 120, 'SPARTA', { fill: CRT.cyan, size: 5 }),
    `<circle cx="98" cy="162" r="2.6" fill="${CRT.red}"/>`,
    label(102, 174, 'ALEXANDRIA', { fill: CRT.red, size: 5.2 }),
    `<circle cx="292" cy="100" r="2.6" fill="${CRT.amber}"/>`,
    label(284, 94, 'PERSIA', { fill: CRT.amber, size: 5.2, anchor: 'end' }),
    arrow(110, 100, 100, 146, CRT.amber, 2),
    arrow(108, 156, 176, 108, CRT.amber, 2),
    label(128, 140, 'EGYPT', { fill: CRT.amber, size: 5, weight: 'normal' }),
    arrow(176, 104, 286, 98, CRT.amber, 2),
    label(214, 116, '334 BCE', { fill: CRT.amber, size: 5, weight: 'normal' }),
    arrow(292, 102, 382, 164, CRT.amber, 2),
    label(314, 148, '326 BCE', { fill: CRT.amber, size: 5, weight: 'normal' }),
    `<circle cx="300" cy="72" r="2" fill="${CRT.green}"/>`,
    label(298, 66, 'INFLUENCE SPREAD', { fill: CRT.green, size: 4.8, anchor: 'end', weight: 'normal' }),
    label(30, 58, 'GREEK CITY-STATES: SEPARATE POLIS', { fill: CRT.green, size: 5.6 }),
    label(30, 222, 'ALEXANDER: MACEDON → EGYPT → PERSIA → INDUS; HELLENISTIC CULTURE BLENDS', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'GREEK CITY-STATES & ALEXANDER\'S HELLENISTIC WORLD', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 800–323 BCE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    sea
  ].join('');
  return frame('Map of Greek city-states and Alexander the Great\'s empire from Egypt and Persia to the Indus', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 37. Unit 5 — Roman Empire map with roads and Mediterranean trade
// ---------------------------------------------------------------------------
function renderRomanEmpireMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="184" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M30 60 L118 50 L160 70 L146 100 L96 108 L44 96 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M150 82 L182 78 L204 110 L188 148 L162 140 L150 116 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M108 144 L190 136 L246 152 L236 196 L160 202 L106 184 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M206 62 L312 54 L372 86 L330 122 L246 122 L210 100 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M330 122 L360 114 L382 142 L362 166 L336 152 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(52, 80, 'GAUL', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(150, 130, 'ITALY', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(150, 188, 'NORTH AFRICA', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(252, 86, 'ASIA MINOR', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(336, 140, 'EGYPT', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(200, 160, 'MARE NOSTRUM', { fill: CRT.cyan, size: 5.4, weight: 'normal' }),
    `<circle cx="170" cy="120" r="3.2" fill="${CRT.red}"/>`,
    label(174, 114, 'ROME', { fill: CRT.red, size: 5.6 }),
    `<circle cx="186" cy="150" r="2.4" fill="${CRT.amber}"/>`,
    label(190, 158, 'CARTHAGE', { fill: CRT.amber, size: 5, weight: 'normal' }),
    `<circle cx="344" cy="150" r="2.4" fill="${CRT.amber}"/>`,
    label(340, 164, 'ALEXANDRIA', { fill: CRT.amber, size: 5, anchor: 'end' }),
    arrow(168, 118, 84, 82, CRT.amber, 1.6),
    arrow(168, 118, 110, 170, CRT.amber, 1.6),
    arrow(172, 116, 256, 96, CRT.amber, 1.6),
    arrow(172, 118, 340, 146, CRT.amber, 1.6),
    `<path d="M168 124 C210 144 260 150 336 152" fill="none" stroke="${CRT.cyan}" stroke-width="1.7" stroke-dasharray="4 3"/>`,
    `<path d="M174 128 C150 156 140 168 128 182" fill="none" stroke="${CRT.cyan}" stroke-width="1.7" stroke-dasharray="4 3"/>`,
    arrow(246, 104, 290, 90, CRT.cyan, 1.5),
    label(30, 48, 'ROADS: SOLID · SEA TRADE: DASHED', { fill: CRT.green, size: 5.4 }),
    label(30, 220, 'ROADS, AQUEDUCTS, ROMAN LAW, AND SEA LANES TIED THE MEDITERRANEAN TOGETHER UNDER PAX ROMANA.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'ROMAN EMPIRE · ROADS, SEA TRADE & EXPANSION', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 27 BCE–180 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of the Roman Empire showing expansion, roads from Rome, and Mediterranean sea trade routes', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 38. Unit 5 — Fall of Rome multi-cause diagram
// ---------------------------------------------------------------------------
function renderFallOfRomeDiagram() {
  const cards = [
    { x: 14, y: 34, color: CRT.amber, title: 'POLITICAL', lines: ['WEAK EMPERORS', 'CIVIL WARS', 'EAST/WEST SPLIT'] },
    { x: 236, y: 34, color: CRT.cyan, title: 'ECONOMIC', lines: ['INFLATION + TAXES', 'LATIFUNDIA', 'LESS TRADE'] },
    { x: 14, y: 128, color: CRT.red, title: 'MILITARY', lines: ['GERMANIC INVASIONS', 'HUNS (ATTILA)', 'HIRED ARMIES'] },
    { x: 236, y: 128, color: CRT.green, title: 'SOCIAL', lines: ['WEAK CIVIC SPIRIT', 'PLAGUE + POVERTY', 'CHRISTIANITY GROWS'] }
  ];
  const cardHtml = cards.map((c) => [
    `<rect x="${c.x}" y="${c.y}" width="116" height="84" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.1"/>`,
    label(c.x + 8, c.y + 13, c.title, { fill: c.color, size: 6.4 }),
    label(c.x + 8, c.y + 32, c.lines[0], { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(c.x + 8, c.y + 46, c.lines[1], { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(c.x + 8, c.y + 60, c.lines[2], { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('')).join('');
  const body = [
    label(14, 18, 'FALL OF THE WESTERN ROMAN EMPIRE · MULTI-CAUSE CHART', { fill: CRT.green, size: 9.4 }),
    label(446, 18, '476 CE', { fill: CRT.muted, size: 6.6, anchor: 'end', weight: 'normal' }),
    cardHtml,
    `<rect x="150" y="86" width="160" height="56" rx="5" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.5"/>`,
    label(230, 104, 'WESTERN ROME', { fill: CRT.red, size: 8, anchor: 'middle' }),
    label(230, 118, 'FALLS (476 CE)', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(230, 132, 'EAST SURVIVES', { fill: CRT.green, size: 6, anchor: 'middle' }),
    arrow(130, 76, 152, 92, CRT.amber, 1.6),
    arrow(330, 76, 308, 92, CRT.cyan, 1.6),
    arrow(130, 170, 152, 142, CRT.red, 1.6),
    arrow(330, 170, 308, 142, CRT.green, 1.6),
    label(150, 130, 'WHOLE EMPIRE?', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(14, 228, 'NO SINGLE CAUSE: POLITICAL, ECONOMIC, MILITARY, AND SOCIAL PROBLEMS INTERACTED.', { fill: CRT.muted, size: 5.4, weight: 'normal' })
  ].join('');
  return frame('Diagram of the four causes of the fall of the Western Roman Empire: political, economic, military, and social', body, '0 0 460 238');
}

// ---------------------------------------------------------------------------
// 39. Unit 5 — Byzantine Empire recomquests and the Great Schism map
// ---------------------------------------------------------------------------
function renderByzantineSchismMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="186" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M28 62 L120 52 L162 74 L146 102 L94 110 L42 96 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M148 82 L180 78 L200 108 L186 146 L160 138 L148 114 Z" fill="${CRT.amber}" fill-opacity="0.16" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(52, 82, 'WEST: CATHOLIC', { fill: CRT.amber, size: 5.4 }),
    `<circle cx="104" cy="94" r="2.8" fill="${CRT.amber}"/>`,
    label(108, 100, 'ROME', { fill: CRT.amber, size: 5.2 }),
    `<path d="M206 62 L312 54 L370 86 L328 122 L246 122 L210 100 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M110 146 L190 138 L244 154 L234 198 L160 204 L108 186 Z" fill="${CRT.amber}" fill-opacity="0.13" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M326 124 L358 116 L380 144 L360 168 L334 154 Z" fill="${CRT.amber}" fill-opacity="0.13" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<circle cx="252" cy="96" r="3.2" fill="${CRT.red}"/>`,
    label(256, 90, 'CONSTANTINOPLE', { fill: CRT.red, size: 5.6 }),
    label(240, 110, 'EAST: ORTHODOX', { fill: CRT.green, size: 5.4 }),
    label(140, 192, 'N. AFRICA RECONQUERED', { fill: CRT.amber, size: 4.8, weight: 'normal' }),
    label(52, 50, 'JUSTINIAN\'S RECONQUESTS: AMBER', { fill: CRT.green, size: 5 }),
    label(190, 158, 'MEDITERRANEAN', { fill: CRT.cyan, size: 5.2, weight: 'normal' }),
    `<line x1="230" y1="42" x2="230" y2="210" stroke="${CRT.red}" stroke-width="1.4" stroke-dasharray="5 4"/>`,
    label(226, 50, '1054 SCHISM', { fill: CRT.red, size: 5.4, anchor: 'end' }),
    label(234, 50, 'SPLIT LINE', { fill: CRT.red, size: 5.4 }),
    `<path d="M246 100 C220 80 180 76 116 92" fill="none" stroke="${CRT.cyan}" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    label(150, 64, '1054 DIVIDE', { fill: CRT.cyan, size: 4.8, weight: 'normal' }),
    label(30, 222, 'RECONQUEST TIED WEST TO CONSTANTINOPLE, BUT PAPAL VS. IMPERIAL AUTHORITY SPLIT THE CHURCH IN 1054.', { fill: CRT.muted, size: 4.9, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'BYZANTIUM · JUSTINIAN\'S RECONQUESTS & THE GREAT SCHISM', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'c. 527–1054 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of Justinian\'s reconquests around the Mediterranean and the 1054 Catholic and Eastern Orthodox split', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// 40. Unit 5 — Feudal hierarchy pyramid and medieval manor cross-section
// ---------------------------------------------------------------------------
function renderFeudalManorDiagram() {
  const layers = [
    { y: 42, w: 120, c: CRT.amber, label: 'KING' },
    { y: 74, w: 154, c: CRT.cyan, label: 'LORDS / NOBLES' },
    { y: 106, w: 188, c: CRT.green, label: 'KNIGHTS / VASSALS' },
    { y: 138, w: 222, c: CRT.red, label: 'SERFS / PEASANTS' }
  ];
  const cx = 104;
  const pyramid = layers.map((l) => [
    `<rect x="${cx - l.w / 2}" y="${l.y}" width="${l.w}" height="24" rx="2" fill="${l.c}" fill-opacity="0.14" stroke="${l.c}" stroke-width="1.1"/>`,
    label(cx, l.y + 16, l.label, { fill: l.c, size: 6, anchor: 'middle' })
  ].join('')).join('');
  const manor = [
    `<rect x="232" y="36" width="208" height="176" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.1"/>`,
    `<rect x="246" y="50" width="60" height="34" rx="2" fill="${CRT.amber}" fill-opacity="0.15" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(276, 66, 'MANOR', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(276, 76, 'HOUSE', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    `<path d="M322 84 L322 62 L346 62 L346 84 Z" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<path d="M322 62 L334 48 L346 62 Z" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(334, 96, 'CHURCH', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    `<rect x="360" y="52" width="54" height="30" rx="2" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    label(387, 70, 'MILL + OVEN', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    `<rect x="246" y="112" width="56" height="44" rx="2" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1"/>`,
    label(274, 130, 'THREE-FIELD', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(274, 140, 'CROPS', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    `<rect x="314" y="112" width="46" height="44" rx="2" fill="${CRT.muted}" fill-opacity="0.08" stroke="${CRT.muted}" stroke-width="1"/>`,
    label(337, 130, 'SERF', { fill: CRT.muted, size: 4.8, anchor: 'middle' }),
    label(337, 140, 'VILLAGE', { fill: CRT.muted, size: 4.6, anchor: 'middle' }),
    `<rect x="372" y="112" width="42" height="44" rx="2" fill="${CRT.amber}" fill-opacity="0.08" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(393, 130, 'LORD\'S', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(393, 140, 'DEMESNE', { fill: CRT.amber, size: 4.8, anchor: 'middle' }),
    label(336, 178, 'SERFS OWE LABOR, DUES, AND MILL/OVEN FEES', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(336, 190, 'MANOR = SELF-SUFFICIENT LAND + VILLAGE + CHURCH', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'FEUDAL PYRAMID & MEDIEVAL MANOR', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 800–1300 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    pyramid,
    manor,
    label(cx, 182, 'LAND FOR LOYALTY', { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }),
    label(cx, 192, 'VASSALS → FIEFS', { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }),
    label(14, 226, 'FEUDALISM ORGANIZED LOYALTY AND LAND; MANORIALISM ORGANIZED FARMING AND LABOR.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Diagram of the feudal hierarchy pyramid beside a cross-section of a medieval manor with fields, church, mill, and serf village', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 41. Unit 5 — Crusade routes and Black Death spread map
// ---------------------------------------------------------------------------
function renderCrusadesPlagueMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="184" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M24 56 L128 48 L170 70 L150 100 L92 108 L36 94 Z" fill="${CRT.green}" fill-opacity="0.11" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M112 146 L188 138 L238 154 L228 194 L158 200 L110 182 Z" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M180 62 L316 52 L390 84 L336 116 L226 112 L190 92 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M336 114 L366 108 L390 134 L368 158 L340 144 Z" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(44, 76, 'EUROPE', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(190, 84, 'BYZANTIUM / ASIA MINOR', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(246, 132, 'MEDITERRANEAN', { fill: CRT.cyan, size: 5.2, weight: 'normal' }),
    `<circle cx="300" cy="112" r="3" fill="${CRT.amber}"/>`,
    label(298, 104, 'JERUSALEM', { fill: CRT.amber, size: 5.4, anchor: 'end' }),
    `<circle cx="250" cy="94" r="2.6" fill="${CRT.red}"/>`,
    label(252, 88, 'CONSTANTINOPLE', { fill: CRT.red, size: 5 }),
    label(406, 130, 'CENTRAL ASIA', { fill: CRT.red, size: 4.8, anchor: 'end' }),
    arrow(120, 76, 246, 90, CRT.amber, 2),
    arrow(246, 94, 296, 108, CRT.amber, 2),
    label(168, 74, 'CRUSADE ROUTES', { fill: CRT.amber, size: 5 }),
    `<path d="M404 140 C360 150 310 136 252 104 C180 104 130 120 108 108 C84 98 70 86 58 78" fill="none" stroke="${CRT.red}" stroke-width="2" stroke-dasharray="5 3"/>`,
    arrow(88, 98, 56, 76, CRT.red, 1.8),
    label(286, 158, 'BLACK DEATH', { fill: CRT.red, size: 5.4 }),
    label(286, 168, 'ALONG TRADE ROUTES', { fill: CRT.red, size: 4.8, weight: 'normal' }),
    `<circle cx="58" cy="76" r="3" fill="${CRT.red}"/>`,
    label(42, 68, '1347', { fill: CRT.red, size: 4.8 }),
    label(30, 50, 'CRUSADES: SOLID AMBER · PLAGUE: DASHED RED', { fill: CRT.green, size: 5 }),
    label(30, 220, 'ARM armies AND PLAGUE BOTH MOVED ALONG THE SAME CONNECTED TRADE WORLD.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'CRUSADE ROUTES & THE SPREAD OF THE BLACK DEATH', { fill: CRT.green, size: 9.4 }),
    label(446, 18, '1095–1351 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map showing Crusade routes from Europe to Jerusalem and the spread of the Black Death along Eurasian trade routes', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 42. Unit 5 — Reformation Europe religious map (~1600)
// ---------------------------------------------------------------------------
function renderReformationMap() {
  const regions = [
    { d: 'M70 66 L108 58 L122 84 L104 106 L74 96 Z', c: CRT.cyan, name: 'ENGLAND', sub: 'ANGLICAN' },
    { d: 'M150 40 L210 34 L226 58 L196 76 L154 68 Z', c: CRT.green, name: 'SCANDINAVIA', sub: 'LUTHERAN' },
    { d: 'M160 84 L232 80 L242 118 L206 136 L164 122 Z', c: CRT.green, name: 'GERMANY', sub: 'LUTHERAN' },
    { d: 'M112 108 L148 106 L158 128 L134 142 L108 128 Z', c: CRT.amber, name: 'NETHERLANDS', sub: 'CALVINIST' },
    { d: 'M166 136 L194 134 L200 156 L180 164 L164 152 Z', c: CRT.amber, name: 'SWITZERLAND', sub: 'CALVINIST' }
  ];
  const catholic = [
    { d: 'M118 150 L178 146 L206 170 L186 200 L134 196 L112 172 Z', c: CRT.amber, name: 'SPAIN', sub: 'CATHOLIC' },
    { d: 'M196 148 L236 144 L244 176 L214 188 L194 170 Z', c: CRT.amber, name: 'FRANCE', sub: 'CATHOLIC' },
    { d: 'M238 112 L262 108 L272 138 L250 150 L234 136 Z', c: CRT.amber, name: 'ITALY', sub: 'CATHOLIC' }
  ];
  const blobs = regions.concat(catholic).map((r) => `<path d="${r.d}" fill="${r.c}" fill-opacity="0.16" stroke="${r.c}" stroke-width="1.1"/>`).join('');
  const tags = [
    label(92, 92, 'ENGLAND', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(92, 101, 'ANGLICAN', { fill: CRT.cyan, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(188, 56, 'SCANDINAVIA', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(188, 65, 'LUTHERAN', { fill: CRT.green, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(200, 106, 'GERMANY', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    label(200, 115, 'LUTHERAN', { fill: CRT.green, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(132, 124, 'NETH.', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(182, 150, 'SWISS', { fill: CRT.amber, size: 4.4, anchor: 'middle' }),
    label(152, 174, 'SPAIN', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(152, 183, 'CATHOLIC', { fill: CRT.amber, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(218, 164, 'FRANCE', { fill: CRT.amber, size: 5, anchor: 'middle' }),
    label(218, 173, 'CATHOLIC', { fill: CRT.amber, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(254, 130, 'ITALY', { fill: CRT.amber, size: 5, anchor: 'middle' }),
    label(254, 139, 'CATHOLIC', { fill: CRT.amber, size: 4.4, anchor: 'middle', weight: 'normal' })
  ].join('');
  const legend = [
    `<rect x="296" y="44" width="142" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(306, 58, 'RELIGION IN EUROPE ~1600', { fill: CRT.green, size: 5.8 }),
    `<rect x="306" y="66" width="12" height="8" fill="${CRT.green}" fill-opacity="0.3" stroke="${CRT.green}"/>`,
    label(324, 73, 'LUTHERAN', { fill: CRT.green, size: 5 }),
    `<rect x="306" y="82" width="12" height="8" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}"/>`,
    label(324, 89, 'CALVINIST', { fill: CRT.amber, size: 5 }),
    `<rect x="306" y="98" width="12" height="8" fill="${CRT.cyan}" fill-opacity="0.3" stroke="${CRT.cyan}"/>`,
    label(324, 105, 'ANGLICAN', { fill: CRT.cyan, size: 5 }),
    `<rect x="306" y="114" width="12" height="8" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}"/>`,
    label(324, 121, 'CATHOLIC', { fill: CRT.amber, size: 5 }),
    label(306, 140, 'PEACE OF AUGSBURG (1555):', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(306, 150, 'RULERS CHOOSE CATHOLIC', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(306, 160, 'OR LUTHERAN WORSHIP', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'REFORMATION EUROPE · CATHOLIC, LUTHERAN, CALVINIST & ANGLICAN', { fill: CRT.green, size: 9 }),
    label(446, 18, 'c. 1600 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    `<rect x="20" y="34" width="266" height="176" rx="5" fill="${CRT.green}" fill-opacity="0.02" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    blobs,
    tags,
    legend,
    label(24, 224, 'THE REFORMATION DIVIDED EUROPE BY FAITH, BUT RULERS CONTROLLED WHICH CHURCH THEIR LANDS FOLLOWED.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Map of religious divisions in Europe around 1600 showing Catholic, Lutheran, Calvinist, and Anglican regions', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 43. Unit 5 — Mediterranean & Europe timeline
// ---------------------------------------------------------------------------
function renderUnit5Timeline() {
  const events = [
    [28, 'c. 800 BCE', 'CLASSICAL GREECE', true],
    [76, '509 BCE', 'ROMAN REPUBLIC', false],
    [124, '336 BCE', 'ALEXANDER', true],
    [172, '27 BCE', 'AUGUSTUS', false],
    [220, '476 CE', 'FALL OF WEST', true],
    [268, '1054 CE', 'GREAT SCHISM', false],
    [316, '1215 CE', 'MAGNA CARTA', true],
    [364, '1453 CE', 'BYZANTIUM FALLS', false],
    [410, '1517 CE', 'REFORMATION', true],
    [442, '1688 CE', 'GLORIOUS REV.', false]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    const anchor = x < 54 ? 'start' : x > 406 ? 'end' : 'middle';
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 5.6, anchor }),
      label(x, ny, name, { fill: CRT.muted, size: 4.8, anchor, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'MEDITERRANEAN & EUROPE TIMELINE · c. 800 BCE – c. 1750 CE', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="160" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 173, 'GREECE → ROME → BYZANTIUM → MEDIEVAL EUROPE → RENAISSANCE → REFORMATION → CONSTITUTIONAL MONARCHY', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Timeline of the Mediterranean and Europe from classical Greece to the Glorious Revolution and early Enlightenment', body, '0 0 460 190');
}

// ---------------------------------------------------------------------------
// 44. Unit 6 — Islamic expansion map
// ---------------------------------------------------------------------------
function renderIslamExpansionMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="186" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M28 62 L110 54 L146 78 L132 106 L86 116 L40 98 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M36 126 L120 120 L164 144 L152 190 L84 202 L38 172 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M150 82 L232 74 L268 104 L248 146 L190 150 L154 122 Z" fill="${CRT.amber}" fill-opacity="0.13" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M256 60 L372 52 L430 86 L396 122 L310 124 L266 98 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M408 126 L438 118 L448 146 L430 166 L410 152 Z" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(40, 82, 'SPAIN', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(56, 158, 'NORTH AFRICA', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(186, 100, 'ARABIA', { fill: CRT.amber, size: 5.4, weight: 'normal' }),
    label(280, 92, 'PERSIA', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    label(418, 142, 'INDUS', { fill: CRT.cyan, size: 4.8, weight: 'normal' }),
    `<circle cx="222" cy="132" r="3" fill="${CRT.red}"/>`,
    label(226, 128, 'MECCA', { fill: CRT.red, size: 5 }),
    `<circle cx="212" cy="118" r="2.4" fill="${CRT.green}"/>`,
    label(208, 112, 'MEDINA', { fill: CRT.green, size: 4.6, anchor: 'end' }),
    `<circle cx="164" cy="96" r="2.4" fill="${CRT.amber}"/>`,
    label(160, 92, 'DAMASCUS', { fill: CRT.amber, size: 4.6, anchor: 'end' }),
    `<circle cx="248" cy="102" r="2.4" fill="${CRT.green}"/>`,
    label(252, 98, 'BAGHDAD', { fill: CRT.green, size: 4.6 }),
    `<circle cx="76" cy="90" r="2.4" fill="${CRT.cyan}"/>`,
    label(80, 96, 'CORDOBA', { fill: CRT.cyan, size: 4.6 }),
    arrow(214, 122, 206, 112, CRT.green, 1.8),
    arrow(216, 134, 170, 100, CRT.amber, 2),
    arrow(164, 98, 92, 86, CRT.cyan, 1.8),
    arrow(166, 104, 132, 146, CRT.amber, 1.8),
    arrow(250, 104, 400, 136, CRT.amber, 1.8),
    label(260, 150, 'UMAYYAD → SPAIN & INDUS', { fill: CRT.cyan, size: 4.8, weight: 'normal' }),
    label(30, 50, 'EXPANSION: MUHAMMAD → RASHIDUN → UMAYYAD → ABBASID', { fill: CRT.green, size: 5 }),
    label(30, 220, 'TRADE ROUTES AND ARAB CONQUESTS LINKED ARABIA, AFRICA, PERSIA, AND SPAIN.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'EXPANSION OF ISLAM & THE EARLY CALIPHATES', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 610–1258 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of the expansion of Islam under Muhammad, the Rashidun, Umayyad, and Abbasid caliphates', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 45. Unit 6 — Islamic Golden Age innovations
// ---------------------------------------------------------------------------
function renderGoldenAgeInnovations() {
  const cards = [
    { x: 14, y: 34, c: CRT.green, title: 'ALGEBRA', lines: ['AL-KHWARIZMI', 'EQUATIONS + SYMBOLS', 'HOUSE OF WISDOM'] },
    { x: 150, y: 34, c: CRT.cyan, title: 'MEDICINE', lines: ['IBN SINA (AVICENNA)', 'CANON OF MEDICINE', 'HOSPITALS + CLINICS'] },
    { x: 286, y: 34, c: CRT.amber, title: 'ASTROLABE', lines: ['STAR POSITIONS', 'TIME + PRAYER', 'NAVIGATION'] },
    { x: 14, y: 124, c: CRT.amber, title: 'OPTICS', lines: ['IBN AL-HAYTHAM', 'VISION + LIGHT', 'EXPERIMENTATION'] },
    { x: 150, y: 124, c: CRT.green, title: 'PAPER MILLS', lines: ['PAPER FROM CHINA', 'BOOK PRODUCTION', 'SCHOLARSHIP GROWS'] },
    { x: 286, y: 124, c: CRT.cyan, title: 'TRANSLATION', lines: ['GREEK + PERSIAN', 'INDIAN TEXTS', 'ARABIC LEARNING'] }
  ];
  const cardHtml = cards.map((k) => [
    `<rect x="${k.x}" y="${k.y}" width="124" height="78" rx="4" fill="${CRT.panel}" stroke="${k.c}" stroke-width="1.1"/>`,
    label(k.x + 8, k.y + 15, k.title, { fill: k.c, size: 6.2 }),
    label(k.x + 8, k.y + 34, k.lines[0], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(k.x + 8, k.y + 48, k.lines[1], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(k.x + 8, k.y + 62, k.lines[2], { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('')).join('');
  const body = [
    label(14, 18, 'ISLAMIC GOLDEN AGE · SCIENCE, MEDICINE & LEARNING', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'c. 750–1258 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    cardHtml,
    `<rect x="14" y="210" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 223, 'BAGHDAD\'S HOUSE OF WISDOM JOINED GREEK, PERSIAN, INDIAN, AND ARAB KNOWLEDGE.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Cards on Islamic Golden Age innovations: algebra, medicine, astrolabe, optics, paper mills, and translation', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 46. Unit 6 — Gunpowder empires map
// ---------------------------------------------------------------------------
function renderGunpowderEmpiresMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="186" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M40 68 L132 58 L166 88 L146 122 L88 128 L46 104 Z" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M44 148 L122 140 L152 168 L132 198 L72 202 L42 182 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M166 82 L236 76 L258 108 L236 132 L180 128 L162 108 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<path d="M270 82 L360 76 L396 106 L374 136 L296 138 L266 112 Z" fill="${CRT.cyan}" fill-opacity="0.13" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<path d="M372 128 L404 124 L412 152 L392 168 L370 148 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(54, 92, 'OTTOMAN', { fill: CRT.green, size: 5.6 }),
    label(54, 101, 'EMPIRE', { fill: CRT.green, size: 5.2 }),
    label(176, 100, 'SAFAVID', { fill: CRT.amber, size: 5.6 }),
    label(176, 109, 'PERSIA', { fill: CRT.amber, size: 5.2 }),
    label(286, 100, 'MUGHAL', { fill: CRT.cyan, size: 5.6 }),
    label(286, 109, 'INDIA', { fill: CRT.cyan, size: 5.2 }),
    `<circle cx="104" cy="116" r="2.8" fill="${CRT.red}"/>`,
    label(108, 122, 'ISTANBUL', { fill: CRT.red, size: 4.8 }),
    `<circle cx="200" cy="104" r="2.6" fill="${CRT.amber}"/>`,
    label(204, 100, 'ISFAHAN', { fill: CRT.amber, size: 4.8 }),
    `<circle cx="330" cy="112" r="2.6" fill="${CRT.cyan}"/>`,
    label(334, 118, 'AGRA', { fill: CRT.cyan, size: 4.8 }),
    `<circle cx="72" cy="72" r="2.4" fill="${CRT.red}"/>`,
    label(76, 68, 'VIENNA 1683', { fill: CRT.red, size: 4.4 }),
    `<circle cx="190" cy="90" r="2.2" fill="${CRT.green}"/>`,
    label(186, 84, 'CHALDIRAN 1514', { fill: CRT.green, size: 4.2, anchor: 'end' }),
    `<circle cx="292" cy="90" r="2.2" fill="${CRT.cyan}"/>`,
    label(296, 86, 'PANIPAT 1526', { fill: CRT.cyan, size: 4.2 }),
    arrow(108, 120, 186, 106, CRT.amber, 1.6),
    arrow(200, 108, 326, 110, CRT.amber, 1.6),
    label(244, 154, 'GUNPOWDER + CENTRALIZED BUREAUCRACIES', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(30, 50, 'THREE GUNPOWDER EMPIRES: OTTOMAN · SAFAVID · MUGHAL', { fill: CRT.green, size: 5 }),
    label(30, 220, 'THEY RULED FROM ISTANBUL, ISFAHAN, AND AGRA, AND FOUGHT OVER BORDERS AND TRADE.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'THE GUNPOWDER EMPIRES · OTTOMAN, SAFAVID & MUGHAL', { fill: CRT.green, size: 9.4 }),
    label(446, 18, 'c. 1450–1750 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of the Ottoman, Safavid, and Mughal empires with Istanbul, Isfahan, Agra, Vienna, Chaldiran, and Panipat', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 47. Unit 6 — Gunpowder empires comparison matrix
// ---------------------------------------------------------------------------
function renderGunpowderComparison() {
  const cols = [
    { x: 54, title: 'OTTOMAN', c: CRT.green },
    { x: 192, title: 'SAFAVID', c: CRT.amber },
    { x: 330, title: 'MUGHAL', c: CRT.cyan }
  ];
  const rows = [
    ['RELIGION', ['SUNNI ISLAM', 'MUSLIM SULTAN', 'MILLET SYSTEM'], ['SHIA ISLAM', 'STATE FAITH', 'QIZILBASH + GHULAMS'], ['SUNNI ISLAM', 'HINDU MAJORITY', 'SULH-I-KUL UNDER AKBAR']],
    ['MILITARY', ['JANISSARIES', 'GUNPOWDER + CANNONS', 'DEVSIRME RECRUITS'], ['QIZILBASH CAVALRY', 'GHULAM SOLDIERS', 'GUNPOWDER CORPS'], ['MANSABDAR OFFICERS', 'CAVALRY + ARTILLERY', 'ZAMINDAR ALLIANCES']],
    ['BUREAUCRACY', ['GRAND VIZIER', 'TAX FARMING', 'IMPERIAL COUNCIL'], ['SHAH + VIZIERS', 'PROVINCIAL GOVERNORS', 'ROYAL WORKSHOPS'], ['CENTRAL DIWAN', 'MANSABDAR RANKS', 'REVENUE OFFICIALS']],
    ['ARCHITECTURE', ['HAGIA SOPHIA', 'BLUE MOSQUE', 'MIMAR SINAN'], ['ISFAHAN ROYAL SQ.', 'MOSQUES + PALACES', 'BLUE TILEWORK'], ['TAJ MAHAL', 'RED FORT', 'GARDENS + TOMBS']]
  ];
  const header = cols.map((col) => [
    `<rect x="${col.x}" y="32" width="128" height="18" rx="3" fill="${col.c}" fill-opacity="0.15" stroke="${col.c}" stroke-width="1.1"/>`,
    label(col.x + 64, 44, col.title, { fill: col.c, size: 6.4, anchor: 'middle' })
  ].join('')).join('');
  const rowHtml = rows.map((row, r) => {
    const y = 54 + r * 42;
    return [
      `<rect x="14" y="${y}" width="38" height="38" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(33, y + 22, row[0], { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
      ...cols.map((col, ci) => {
        const lines = row[ci + 1];
        return [
          `<rect x="${col.x}" y="${y}" width="128" height="38" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
          label(col.x + 6, y + 12, lines[0], { fill: col.c, size: 4.8 }),
          label(col.x + 6, y + 22, lines[1], { fill: CRT.muted, size: 4.4, weight: 'normal' }),
          label(col.x + 6, y + 32, lines[2], { fill: CRT.muted, size: 4.4, weight: 'normal' })
        ].join('');
      })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'GUNPOWDER EMPIRES COMPARISON · OTTOMAN vs. SAFAVID vs. MUGHAL', { fill: CRT.green, size: 9 }),
    header,
    rowHtml,
    `<rect x="14" y="228" width="432" height="18" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 240, 'ALL THREE COMBINED GUNPOWDER ARMIES, TAXATION, AND RELIGIOUS POLICY TO RULE DIVERSE LANDS.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Comparison matrix of the Ottoman, Safavid, and Mughal empires across religion, military, bureaucracy, and architecture', body, '0 0 460 252');
}

// ---------------------------------------------------------------------------
// 48. Unit 6 — Sunni-Shia split diagram
// ---------------------------------------------------------------------------
function renderSunniShiaDiagram() {
  const body = [
    label(14, 18, 'SUCCESSION AFTER 632 CE & THE SUNNI-SHIA SPLIT', { fill: CRT.green, size: 9.4 }),
    label(230, 44, 'MUHAMMAD DIES (632 CE)', { fill: CRT.amber, size: 7.4, anchor: 'middle' }),
    `<rect x="120" y="30" width="220" height="22" rx="4" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    arrow(230, 54, 130, 84, CRT.green, 2),
    arrow(230, 54, 330, 84, CRT.cyan, 2),
    `<rect x="20" y="84" width="220" height="24" rx="4" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.1"/>`,
    label(130, 99, 'SUNNI: ELECTED CALIPHS', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    `<rect x="252" y="84" width="188" height="24" rx="4" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(346, 99, 'SHIA: ALI & MUHAMMAD\'S FAMILY', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),
    `<rect x="20" y="120" width="220" height="74" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(30, 136, 'RIGHTLY GUIDED (RASHIDUN) CALIPHS', { fill: CRT.green, size: 5.2 }),
    label(30, 152, 'ABU BAKR · UMAR · UTHMAN · ALI', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(30, 168, 'LEADERS CHOSEN BY THE COMMUNITY', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(30, 184, 'UMAYYAD + ABBASID CALIPHATES', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    `<rect x="252" y="120" width="188" height="74" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(262, 136, 'ALI, SON-IN-LAW OF MUHAMMAD', { fill: CRT.cyan, size: 5.2 }),
    label(262, 152, 'LEADERSHIP STAYS IN THE FAMILY', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(262, 168, 'IMAMS GUIDE THE COMMUNITY', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(262, 184, 'SAFAVID PERSIA LATER MAKES IT STATE FAITH', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<rect x="14" y="208" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(24, 221, 'BOTH GROUPS SHARE THE QURAN AND FIVE PILLARS, BUT DISAGREE ON LEADERSHIP.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Flowchart showing the Sunni-Shia split after the death of Muhammad in 632 CE', body, '0 0 460 236');
}

// ---------------------------------------------------------------------------
// 49. Unit 6 — Islamic world timeline
// ---------------------------------------------------------------------------
function renderUnit6Timeline() {
  const events = [
    [30, '610 CE', 'REVELATIONS', true],
    [86, '622 CE', 'HIJRA TO MEDINA', false],
    [142, '632 CE', 'MUHAMMAD DIES', true],
    [198, '661 CE', 'UMAYYAD CALIPHATE', false],
    [252, '750 CE', 'ABBASID CALIPHATE', true],
    [306, '1258 CE', 'BAGHDAD SACKED', false],
    [356, '1453 CE', 'ISTANBUL', true],
    [400, '1526 CE', 'MUGHAL EMPIRE', false],
    [442, '1683 CE', 'VIENNA SIEGE', true]
  ];
  const axisY = 96;
  const marks = events.map(([x, date, name, above]) => {
    const ty = above ? axisY - 34 : axisY + 24;
    const ny = above ? axisY - 24 : axisY + 34;
    const anchor = x < 54 ? 'start' : x > 406 ? 'end' : 'middle';
    return [
      `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${axisY + 5}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
      `<circle cx="${x}" cy="${axisY}" r="3" fill="${CRT.amber}"/>`,
      label(x, ty, date, { fill: CRT.amber, size: 5.4, anchor }),
      label(x, ny, name, { fill: CRT.muted, size: 4.6, anchor, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'ISLAMIC WORLD TIMELINE · c. 600 CE – c. 1750 CE', { fill: CRT.green, size: 9.2 }),
    label(446, 18, 'NOT TO SCALE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    `<line x1="18" y1="${axisY}" x2="446" y2="${axisY}" stroke="${CRT.greenDim}" stroke-width="2"/>`,
    marks,
    `<rect x="14" y="160" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 173, 'REVELATION → HIJRA → CALIPHATES → GOLDEN AGE → GUNPOWDER EMPIRES', { fill: CRT.muted, size: 5.4, weight: 'normal' })
  ].join('');
  return frame('Timeline of the Islamic world from the revelations to Muhammad through the caliphates and gunpowder empires', body, '0 0 460 190');
}

// ---------------------------------------------------------------------------
// 50. Unit 6 — Devshirme vs. Ghulams vs. Mansabdars diagram
// ---------------------------------------------------------------------------
function renderDevshirmeMansabdar() {
  const cols = [
    { x: 14, c: CRT.green, title: 'OTTOMAN', sub: 'DEVSIRME → JANISSARIES', lines: ['TAKE CHRISTIAN BOYS', 'CONVERT + TRAIN', 'ELITE INFANTRY', 'LOYAL TO SULTAN', 'OR TRAIN AS OFFICIALS'] },
    { x: 158, c: CRT.amber, title: 'SAFAVID', sub: 'GHULAMS + QIZILBASH', lines: ['GHULAMS: SLAVE SOLDIERS', 'RECRUITED AS BOYS', 'TRAINED FOR ARMY/GOVT', 'QIZILBASH: TURKMEN', 'SHIA WARRIORS'] },
    { x: 302, c: CRT.cyan, title: 'MUGHAL', sub: 'MANSABDAR SYSTEM', lines: ['RANKED OFFICIALS', 'MANSAB SETS PAY', 'COMMAND CAVALRY', 'COLLECT REVENUE', 'SERVE THE EMPEROR'] }
  ];
  const cards = cols.map((col) => [
    `<rect x="${col.x}" y="32" width="132" height="164" rx="4" fill="${CRT.panel}" stroke="${col.c}" stroke-width="1.2"/>`,
    label(col.x + 66, 50, col.title, { fill: col.c, size: 7, anchor: 'middle' }),
    label(col.x + 66, 62, col.sub, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    ...col.lines.map((line, i) => [
      `<circle cx="${col.x + 14}" cy="${80 + i * 20}" r="2" fill="${col.c}"/>`,
      label(col.x + 22, 83 + i * 20, line, { fill: CRT.muted, size: 5.2, weight: 'normal' })
    ].join(''))
  ].join('')).join('');
  const body = [
    label(14, 18, 'RECRUITMENT & SERVICE · JANISSARIES vs. GHULAMS vs. MANSABDARS', { fill: CRT.green, size: 9 }),
    cards,
    `<rect x="14" y="204" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 217, 'EACH EMPIRE BUILT A LOYAL MILITARY AND BUREAUCRATIC ELITE TO SERVE THE RULER.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Diagram comparing Ottoman devshirme and Janissaries, Safavid ghulams and Qizilbash, and Mughal mansabdars', body, '0 0 460 234');
}

// ---------------------------------------------------------------------------
// 51. Unit 6 — Gunpowder empires architecture card
// ---------------------------------------------------------------------------
function renderArchitectureCard() {
  const cards = [
    { x: 14, c: CRT.green, title: 'HAGIA SOPHIA /', title2: 'BLUE MOSQUE', sub: 'ISTANBUL · OTTOMAN', lines: ['GREAT DOME + MINARETS', 'BYZANTINE → OTTOMAN', 'MIMAR SINAN'] },
    { x: 158, c: CRT.amber, title: 'ISFAHAN', title2: 'ROYAL SQUARE', sub: 'SAFAVID PERSIA', lines: ['VAST PUBLIC SQUARE', 'BLUE TILE MOSQUES', 'SHAH ABBAS I'] },
    { x: 302, c: CRT.cyan, title: 'TAJ MAHAL', title2: 'AGRA · INDIA', sub: 'MUGHAL EMPIRE', lines: ['WHITE MARBLE TOMB', 'DOME + FOUR MINARETS', 'SHAH JAHAN'] }
  ];
  const cardHtml = cards.map((k) => [
    `<rect x="${k.x}" y="30" width="132" height="164" rx="4" fill="${CRT.panel}" stroke="${k.c}" stroke-width="1.2"/>`,
    label(k.x + 66, 44, k.title, { fill: k.c, size: 6, anchor: 'middle' }),
    label(k.x + 66, 54, k.title2, { fill: k.c, size: 6, anchor: 'middle' }),
    label(k.x + 66, 64, k.sub, { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(k.x + 66, 164, k.lines[0], { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(k.x + 66, 174, k.lines[1], { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(k.x + 66, 184, k.lines[2], { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const x1 = 14;
  const x2 = 158;
  const x3 = 302;
  const drawings = [
    `<rect x="${x1 + 26}" y="112" width="80" height="38" rx="3" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M${x1 + 36} 112 Q${x1 + 66} 78 ${x1 + 96} 112 Z" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<rect x="${x1 + 20}" y="88" width="7" height="62" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<rect x="${x1 + 105}" y="88" width="7" height="62" fill="${CRT.amber}" fill-opacity="0.2" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<rect x="${x2 + 22}" y="112" width="88" height="38" rx="2" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M${x2 + 34} 122 L${x2 + 34} 100 Q${x2 + 44} 88 ${x2 + 54} 100 L${x2 + 54} 122 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M${x2 + 78} 122 L${x2 + 78} 100 Q${x2 + 88} 88 ${x2 + 98} 100 L${x2 + 98} 122 Z" fill="${CRT.amber}" fill-opacity="0.14" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<rect x="${x3 + 42}" y="126" width="48" height="26" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<path d="M${x3 + 46} 126 Q${x3 + 66} 84 ${x3 + 86} 126 Z" fill="${CRT.cyan}" fill-opacity="0.18" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<line x1="${x3 + 24}" y1="152" x2="${x3 + 24}" y2="104" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="${x3 + 108}" y1="152" x2="${x3 + 108}" y2="104" stroke="${CRT.cyan}" stroke-width="2"/>`,
    `<line x1="${x3 + 34}" y1="152" x2="${x3 + 98}" y2="152" stroke="${CRT.cyan}" stroke-width="1.4"/>`
  ].join('');
  const body = [
    label(14, 18, 'ARCHITECTURE OF THE GUNPOWDER EMPIRES', { fill: CRT.green, size: 9.6 }),
    cardHtml,
    drawings,
    `<rect x="14" y="202" width="432" height="18" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 213, 'DOMES, TILES, AND TOMBS SHOWED RELIGIOUS FAITH, ROYAL POWER, AND LOCAL STYLES.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Architecture cards for Hagia Sophia and the Blue Mosque in Istanbul, Isfahan Royal Square in Persia, and the Taj Mahal in Agra', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 52. Unit 7 — African kingdoms map
// ---------------------------------------------------------------------------
function renderAfricaKingdomsMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="186" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M150 38 L250 36 L304 58 L334 94 L330 134 L296 166 L272 204 L236 214 L208 188 L182 158 L154 128 L134 90 L132 58 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M330 164 L346 162 L350 178 L336 184 Z" fill="${CRT.amber}" fill-opacity="0.15" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(232, 60, 'SAHARA', { fill: CRT.muted, size: 5.2, weight: 'normal' }),
    `<circle cx="166" cy="104" r="2.6" fill="${CRT.red}"/>`,
    label(170, 100, 'NOK', { fill: CRT.red, size: 5 }),
    `<circle cx="286" cy="82" r="2.6" fill="${CRT.cyan}"/>`,
    label(290, 78, 'KUSH / MEROE', { fill: CRT.cyan, size: 4.8 }),
    `<circle cx="310" cy="112" r="2.6" fill="${CRT.amber}"/>`,
    label(306, 108, 'AKSUM', { fill: CRT.amber, size: 5, anchor: 'end' }),
    label(336, 110, 'ADULIS', { fill: CRT.amber, size: 4.2 }),
    `<circle cx="176" cy="128" r="2.6" fill="${CRT.green}"/>`,
    label(180, 124, 'GHANA', { fill: CRT.green, size: 4.8 }),
    `<circle cx="186" cy="146" r="2.6" fill="${CRT.green}"/>`,
    label(190, 142, 'MALI', { fill: CRT.green, size: 4.8 }),
    `<circle cx="198" cy="162" r="2.6" fill="${CRT.green}"/>`,
    label(202, 158, 'SONGHAI', { fill: CRT.green, size: 4.8 }),
    `<circle cx="216" cy="172" r="2.4" fill="${CRT.cyan}"/>`,
    label(220, 170, 'TIMBUKTU', { fill: CRT.cyan, size: 4.4 }),
    `<circle cx="256" cy="188" r="2.6" fill="${CRT.red}"/>`,
    label(260, 186, 'GREAT ZIMBABWE', { fill: CRT.red, size: 4.4 }),
    `<circle cx="300" cy="176" r="2.4" fill="${CRT.amber}"/>`,
    label(304, 174, 'SOFALA', { fill: CRT.amber, size: 4.2 }),
    arrow(162, 120, 206, 166, CRT.green, 1.8),
    arrow(292, 88, 162, 108, CRT.amber, 1.6),
    label(96, 60, 'TRANS-SAHARAN', { fill: CRT.amber, size: 4.8 }),
    label(96, 68, 'GOLD-SALT TRADE', { fill: CRT.amber, size: 4.8 }),
    label(36, 184, 'INDIAN OCEAN', { fill: CRT.cyan, size: 5.2, weight: 'normal' }),
    label(24, 50, 'NILE · RED SEA · SAHARA TRADE ROUTES', { fill: CRT.green, size: 5 }),
    label(30, 220, 'IRON, GOLD, SALT, AND FAITH LINKED AFRICAN STATES TO THE WIDER WORLD.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'AFRICAN KINGDOMS & TRADE ROUTES', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 1000 BCE–1750 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of African kingdoms and trade routes from Nok, Kush, and Aksum to Ghana, Mali, Songhai, and Great Zimbabwe', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 53. Unit 7 — Bantu migrations map
// ---------------------------------------------------------------------------
function renderBantuMigrationMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="168" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M150 42 L248 40 L300 60 L328 92 L324 130 L292 158 L270 188 L234 190 L206 166 L182 138 L154 112 L134 78 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<circle cx="162" cy="104" r="4" fill="${CRT.amber}" fill-opacity="0.4" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(130, 92, 'ORIGIN', { fill: CRT.amber, size: 4.8, anchor: 'end' }),
    arrow(170, 100, 226, 86, CRT.green, 2),
    arrow(176, 108, 240, 140, CRT.green, 2),
    arrow(190, 116, 282, 168, CRT.green, 2),
    label(216, 72, 'CENTRAL AFRICA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(244, 154, 'EAST AFRICA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(250, 182, 'SOUTHERN AFRICA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(36, 52, 'FARMING + IRONWORKING SPREAD WITH BANTU PEOPLES', { fill: CRT.green, size: 5.2 }),
    label(36, 66, 'c. 3000 BCE → c. 1000 CE', { fill: CRT.amber, size: 5.2 }),
    label(36, 120, 'LANGUAGES', { fill: CRT.cyan, size: 5.2 }),
    label(36, 132, 'IRON TOOLS', { fill: CRT.cyan, size: 5.2 }),
    label(36, 144, 'FARMING + HERDING', { fill: CRT.cyan, size: 5.2 }),
    label(30, 212, 'BANTU MIGRATIONS CONNECTED MUCH OF SUB-SAHARAN AFRICA.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'BANTU MIGRATIONS ACROSS AFRICA', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 3000 BCE–1000 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of Bantu migrations spreading farming, ironworking, and languages from West-Central Africa to East and Southern Africa', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 54. Unit 7 — West African kingdoms diagram
// ---------------------------------------------------------------------------
function renderWestAfricanKingdoms() {
  const cards = [
    { x: 14, c: CRT.cyan, title: 'GHANA', dates: 'c. 700–1200s', lines: ['TAXED GOLD + SALT', 'BERBER TRADE', 'CONTROLLED ROUTES'] },
    { x: 158, c: CRT.green, title: 'MALI', dates: 'c. 1235–1600', lines: ['SUNDIATA FOUNDS', 'GOLD + MANSA MUSA', 'HAJJ 1324 · TIMBUKTU'] },
    { x: 302, c: CRT.amber, title: 'SONGHAI', dates: 'c. 1464–1591', lines: ['SONNI ALI EXPANDS', 'ASKIA MUHAMMAD', 'GOVERNMENT + ISLAM'] }
  ];
  const cardHtml = cards.map((k) => [
    `<rect x="${k.x}" y="32" width="132" height="126" rx="4" fill="${CRT.panel}" stroke="${k.c}" stroke-width="1.2"/>`,
    label(k.x + 66, 50, k.title, { fill: k.c, size: 7.4, anchor: 'middle' }),
    label(k.x + 66, 62, k.dates, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    ...k.lines.map((line, i) => label(k.x + 66, 84 + i * 20, line, { fill: CRT.muted, size: 5, anchor: 'middle', weight: 'normal' }))
  ].join('')).join('');
  const body = [
    label(14, 18, 'WEST AFRICAN EMPIRES · GHANA → MALI → SONGHAI', { fill: CRT.green, size: 9.4 }),
    cardHtml,
    arrow(146, 96, 158, 96, CRT.green, 1.8),
    arrow(290, 96, 302, 96, CRT.amber, 1.8),
    `<rect x="14" y="168" width="432" height="38" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 182, 'GOLD FROM THE SOUTH · SALT FROM THE SAHARA · ISLAM FROM NORTH AFRICA', { fill: CRT.muted, size: 5, weight: 'normal' }),
    label(24, 195, 'TRADE WEALTH PAID FOR ARMIES, CITIES, LIBRARIES, AND SCHOLARS.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Diagram comparing the West African empires of Ghana, Mali, and Songhai and their sources of wealth', body, '0 0 460 216');
}

// ---------------------------------------------------------------------------
// 55. Unit 7 — Swahili Coast map
// ---------------------------------------------------------------------------
function renderSwahiliCoastMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="176" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M40 34 L118 34 L132 76 L126 120 L110 160 L84 206 L54 206 L40 168 Z" fill="${CRT.green}" fill-opacity="0.13" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(60, 110, 'EAST', { fill: CRT.muted, size: 4.8 }),
    label(60, 120, 'AFRICA', { fill: CRT.muted, size: 4.8 }),
    label(214, 150, 'INDIAN OCEAN', { fill: CRT.cyan, size: 5.6, weight: 'normal' }),
    `<circle cx="112" cy="66" r="2.6" fill="${CRT.red}"/>`,
    label(116, 62, 'MOGADISHU', { fill: CRT.red, size: 4.6 }),
    `<circle cx="126" cy="94" r="2.6" fill="${CRT.amber}"/>`,
    label(130, 92, 'MOMBASA', { fill: CRT.amber, size: 4.6 }),
    `<circle cx="122" cy="114" r="2.4" fill="${CRT.amber}"/>`,
    label(126, 116, 'ZANZIBAR', { fill: CRT.amber, size: 4.6 }),
    `<circle cx="118" cy="140" r="2.8" fill="${CRT.red}"/>`,
    label(122, 142, 'KILWA', { fill: CRT.red, size: 5 }),
    `<circle cx="104" cy="170" r="2.4" fill="${CRT.amber}"/>`,
    label(108, 172, 'SOFALA', { fill: CRT.amber, size: 4.6 }),
    `<circle cx="80" cy="192" r="2.4" fill="${CRT.cyan}"/>`,
    label(84, 196, 'GREAT ZIMBABWE', { fill: CRT.cyan, size: 4.4 }),
    arrow(420, 80, 140, 96, CRT.cyan, 1.8),
    arrow(150, 130, 420, 150, CRT.cyan, 1.8),
    label(250, 58, 'MONSOON WINDS', { fill: CRT.cyan, size: 5 }),
    label(250, 68, 'SAILING SEASONS', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(330, 90, 'ARABIA', { fill: CRT.muted, size: 4.8 }),
    label(360, 120, 'INDIA', { fill: CRT.muted, size: 4.8 }),
    label(380, 146, 'CHINA', { fill: CRT.muted, size: 4.8 }),
    `<rect x="330" y="166" width="110" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(338, 178, 'EXPORT: GOLD, IVORY', { fill: CRT.amber, size: 4.4, weight: 'normal' }),
    label(338, 190, 'IMPORT: CLOTH, BEADS', { fill: CRT.amber, size: 4.4, weight: 'normal' }),
    label(30, 220, 'DHOWS AND MONSOON WINDS BUILT A COSMOPOLITAN SWAHILI COAST.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'SWAHILI COAST & INDIAN OCEAN TRADE', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 1000–1750 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of the Swahili Coast showing Mogadishu, Mombasa, Zanzibar, Kilwa, Sofala, monsoon winds, and Indian Ocean trade', body, '0 0 460 228');
}

// ---------------------------------------------------------------------------
// 56. Unit 7 — Great Zimbabwe and Kongo card
// ---------------------------------------------------------------------------
function renderGreatZimbabweCard() {
  const walls = [
    `<rect x="34" y="96" width="160" height="86" rx="3" fill="${CRT.green}" fill-opacity="0.08" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M46 174 L46 112 Q62 96 78 112 L78 174" fill="none" stroke="${CRT.muted}" stroke-width="1.6"/>`,
    `<path d="M86 174 L86 112 Q102 96 118 112 L118 174" fill="none" stroke="${CRT.muted}" stroke-width="1.6"/>`,
    `<path d="M126 174 L126 112 Q142 96 158 112 L158 174" fill="none" stroke="${CRT.muted}" stroke-width="1.6"/>`,
    `<line x1="52" y1="90" x2="52" y2="104" stroke="${CRT.amber}" stroke-width="2"/>`,
    label(114, 84, 'DRY-STONE WALLS', { fill: CRT.green, size: 5, anchor: 'middle' }),
    label(114, 198, 'GREAT ZIMBABWE c. 1100–1450', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' })
  ].join('');
  const card = [
    `<rect x="216" y="34" width="230" height="158" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(230, 52, 'GREAT ZIMBABWE', { fill: CRT.cyan, size: 6.6 }),
    label(230, 68, 'GOLD · IVORY · CATTLE', { fill: CRT.amber, size: 5 }),
    label(230, 86, 'SHONA ANCESTORS BUILT THE CITY', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(230, 102, 'ROYAL ENCLOSURE + SOAPSTONE BIRDS', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(230, 118, 'TRADE LINKED TO SOFALA AND KILWA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(230, 142, 'KINGDOM OF KONGO', { fill: CRT.cyan, size: 6.6 }),
    label(230, 158, 'AFONSO I · CHRISTIANITY · SLAVE TRADE', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(230, 174, 'PORTUGUESE CONTACT CHANGED KONGO', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'GREAT ZIMBABWE & THE KINGDOM OF KONGO', { fill: CRT.green, size: 9.6 }),
    walls,
    card,
    `<rect x="14" y="206" width="432" height="20" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 219, 'AFRICAN STATES BUILT WEALTH FROM LOCAL RESOURCES AND LONG-DISTANCE TRADE.', { fill: CRT.muted, size: 5.2, weight: 'normal' })
  ].join('');
  return frame('Card on Great Zimbabwe and the Kingdom of Kongo showing stone walls, gold trade, Afonso I, and Portuguese contact', body, '0 0 460 232');
}

// ---------------------------------------------------------------------------
// 57. Unit 8 — Mesoamerica map
// ---------------------------------------------------------------------------
function renderMesoamericaMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="164" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M60 44 L190 40 L240 62 L262 96 L240 140 L196 170 L150 180 L112 158 L78 120 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<path d="M262 96 L306 88 L336 108 L322 140 L288 146 L262 128 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M336 146 L364 140 L390 164 L378 194 L346 190 Z" fill="${CRT.cyan}" fill-opacity="0.12" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(84, 68, 'MESOAMERICA', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    `<circle cx="104" cy="86" r="2.6" fill="${CRT.red}"/>`,
    label(108, 82, 'OLMEC', { fill: CRT.red, size: 4.8 }),
    `<circle cx="152" cy="108" r="2.6" fill="${CRT.cyan}"/>`,
    label(156, 104, 'TEOTIHUACAN', { fill: CRT.cyan, size: 4.6 }),
    `<circle cx="208" cy="138" r="2.8" fill="${CRT.amber}"/>`,
    label(212, 136, 'TENOCHTITLAN', { fill: CRT.amber, size: 4.4 }),
    `<circle cx="248" cy="112" r="2.4" fill="${CRT.green}"/>`,
    label(252, 108, 'CHICHEN ITZA', { fill: CRT.green, size: 4.4 }),
    `<circle cx="218" cy="160" r="2.4" fill="${CRT.green}"/>`,
    label(222, 164, 'PALENQUE', { fill: CRT.green, size: 4.4 }),
    `<circle cx="134" cy="140" r="2.4" fill="${CRT.amber}"/>`,
    label(138, 144, 'MONTE ALBAN', { fill: CRT.amber, size: 4.2 }),
    label(282, 112, 'YUCATAN', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(346, 170, 'ANDES', { fill: CRT.cyan, size: 4.8, weight: 'normal' }),
    `<circle cx="360" cy="160" r="2.4" fill="${CRT.cyan}"/>`,
    label(358, 152, 'CUSCO', { fill: CRT.cyan, size: 4.2, anchor: 'end' }),
    label(34, 52, 'MAIZE FARMING → CITIES → TEMPLES & CALENDARS', { fill: CRT.green, size: 5.2 }),
    label(30, 210, 'OLMEC → MAYA & TEOTIHUACAN → AZTEC; INCA RULE THE ANDES ALONG THE WEST COAST.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'MESOAMERICA & THE ANDES · EARLY AMERICAN CIVILIZATIONS', { fill: CRT.green, size: 9.4 }),
    label(446, 18, 'c. 1200 BCE–1550 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of Mesoamerica showing Olmec, Teotihuacan, Maya, Aztec, and Inca civilizations', body, '0 0 460 218');
}

// ---------------------------------------------------------------------------
// 58. Unit 8 — Maya calendar diagram
// ---------------------------------------------------------------------------
function renderMayaCalendarDiagram() {
  const rings = [
    `<circle cx="120" cy="112" r="62" fill="none" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<circle cx="120" cy="112" r="46" fill="none" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    `<circle cx="120" cy="112" r="30" fill="none" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    `<circle cx="120" cy="112" r="14" fill="${CRT.red}" fill-opacity="0.25" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(120, 116, '0', { fill: CRT.amber, size: 7, anchor: 'middle' })
  ].join('');
  const grid = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const x = 120 + Math.cos(a) * 62;
    const y = 112 + Math.sin(a) * 62;
    grid.push(`<line x1="120" y1="112" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`);
  }
  const cards = [
    label(214, 48, 'MAYA CALENDAR SYSTEM', { fill: CRT.green, size: 7 }),
    label(214, 66, '260-DAY SACRED CYCLE', { fill: CRT.amber, size: 5.2 }),
    label(214, 80, '365-DAY SOLAR YEAR', { fill: CRT.cyan, size: 5.2 }),
    label(214, 94, 'LONG COUNT FOR HISTORY', { fill: CRT.green, size: 5.2 }),
    label(214, 114, 'USED FOR FARMING, RELIGION,', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(214, 126, 'RITUALS, AND KINGLY DATES', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(214, 144, 'MAIZE + ASTRONOMY', { fill: CRT.amber, size: 5.2 }),
    label(214, 156, 'PRIESTS READ THE SKY', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'MAYA CALENDAR & LEARNING', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 250–1500 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    rings,
    grid,
    cards,
    label(30, 202, 'MAYA CALENDARS COMBINED RELIGIOUS CYCLES WITH ASTRONOMY AND FARMING.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Diagram of the Maya calendar system with sacred and solar cycles used for farming and religion', body, '0 0 460 212');
}

// ---------------------------------------------------------------------------
// 59. Unit 8 — Aztec and Inca comparison
// ---------------------------------------------------------------------------
function renderAztecIncaComparison() {
  const rows = [
    ['ENVIRONMENT', ['LAKE TEXCOCO', 'ISLAND CAPITAL'], ['ANDES MOUNTAINS', 'ROAD NETWORKS']],
    ['FARMING', ['CHINAMPAS', 'MAIZE + BEANS'], ['TERRACES', 'MAIZE + POTATOES']],
    ['GOVERNMENT', ['TRIPLE ALLIANCE', 'TRIBUTE EMPIRE'], ['SAPA INCA', 'TAHUANTINSUYU']],
    ['RECORDS', ['GLYPH WRITING', 'TRIBUTE LISTS'], ['QUIPU', 'QUIPUCAMAYOC']],
    ['RELIGION', ['HUITZILOPOCHTLI', 'TEMPLO MAYOR'], ['SUN GOD', 'INTI TEMPLES']]
  ];
  const colHead = [
    `<rect x="154" y="32" width="140" height="18" rx="3" fill="${CRT.amber}" fill-opacity="0.15" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(224, 44, 'AZTEC', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    `<rect x="302" y="32" width="140" height="18" rx="3" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(372, 44, 'INCA', { fill: CRT.cyan, size: 6.4, anchor: 'middle' })
  ].join('');
  const bodyRows = rows.map((row, r) => {
    const y = 54 + r * 28;
    return [
      label(20, y + 17, row[0], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
      `<rect x="154" y="${y}" width="140" height="24" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(162, y + 10, row[1][0], { fill: CRT.amber, size: 4.8 }),
      label(162, y + 20, row[1][1], { fill: CRT.muted, size: 4.4, weight: 'normal' }),
      `<rect x="302" y="${y}" width="140" height="24" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(310, y + 10, row[2][0], { fill: CRT.cyan, size: 4.8 }),
      label(310, y + 20, row[2][1], { fill: CRT.muted, size: 4.4, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'AZTEC vs. INCA · EMPIRES OF MESOAMERICA & THE ANDES', { fill: CRT.green, size: 9 }),
    colHead,
    bodyRows,
    `<rect x="14" y="200" width="432" height="18" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 212, 'BOTH BUILT LARGE EMPIRES FROM FARMING SURPLUSES, RELIGION, AND ORGANIZED LABOR.', { fill: CRT.muted, size: 5, weight: 'normal' })
  ].join('');
  return frame('Comparison matrix of the Aztec and Inca empires across environment, farming, government, records, and religion', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// 60. Unit 8 — North American cultures map
// ---------------------------------------------------------------------------
function renderNorthAmericaCulturesMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="166" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M52 46 L128 42 L162 68 L150 96 L112 108 L70 92 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M128 52 L210 46 L258 70 L250 112 L206 126 L160 112 L132 86 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M160 118 L222 126 L252 150 L234 184 L180 184 L156 152 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M236 86 L282 80 L300 108 L272 128 L236 116 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M78 118 L130 114 L144 148 L120 178 L82 168 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<circle cx="228" cy="120" r="2.8" fill="${CRT.red}"/>`,
    label(232, 116, 'CAHOKIA', { fill: CRT.red, size: 4.8 }),
    label(190, 70, 'MISSISSIPPIAN', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(176, 150, 'GREAT PLAINS', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(88, 142, 'ANCESTRAL PUEBLO', { fill: CRT.amber, size: 4.4 }),
    label(246, 104, 'IROQUOIS', { fill: CRT.green, size: 4.8 }),
    label(250, 112, 'CONFEDERACY', { fill: CRT.green, size: 4.2 }),
    label(56, 62, 'PACIFIC NW POTLATCH', { fill: CRT.cyan, size: 4.2 }),
    label(160, 100, 'HOPEWELL MOUNDS', { fill: CRT.green, size: 4.2 }),
    label(30, 210, 'TRADE NETWORKS LINKED COASTS, FORESTS, DESERTS, AND PLAINS BEFORE CONTACT.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'NORTH AMERICAN CULTURES & TRADE NETWORKS', { fill: CRT.green, size: 9.6 }),
    label(446, 18, 'c. 1000–1750 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('Map of North American cultures showing Mississippian, Hopewell, Ancestral Pueblo, Great Plains, Pacific Northwest, and Iroquois societies', body, '0 0 460 218');
}

// ---------------------------------------------------------------------------
// 61. Unit 8 — Columbian Exchange diagram
// ---------------------------------------------------------------------------
function renderColumbianExchangeDiagram() {
  const zones = [
    { x: 24, title: 'AMERICAS', c: CRT.amber, items: ['MAIZE, POTATOES', 'TOMATOES, CACAO', 'COTTON, TOBACCO'] },
    { x: 322, title: 'EUROPE, AFRICA, ASIA', c: CRT.cyan, items: ['WHEAT, SUGAR', 'HORSES, CATTLE', 'SMALLPOX, FLU'] }
  ];
  const zoneHtml = zones.map((z) => [
    `<rect x="${z.x}" y="40" width="114" height="86" rx="4" fill="${CRT.panel}" stroke="${z.c}" stroke-width="1.2"/>`,
    label(z.x + 57, 56, z.title, { fill: z.c, size: 5.8, anchor: 'middle' }),
    ...z.items.map((it, i) => label(z.x + 8, 76 + i * 16, it, { fill: CRT.muted, size: 4.8, weight: 'normal' }))
  ].join('')).join('');
  const body = [
    label(14, 18, 'THE COLUMBIAN EXCHANGE AFTER 1492', { fill: CRT.green, size: 9.6 }),
    zoneHtml,
    arrow(140, 70, 320, 70, CRT.green, 2),
    arrow(320, 102, 140, 102, CRT.red, 2),
    label(230, 62, 'CROPS + ANIMALS', { fill: CRT.green, size: 4.8, anchor: 'middle' }),
    label(230, 116, 'DISEASES + PEOPLE', { fill: CRT.red, size: 4.8, anchor: 'middle' }),
    label(230, 132, 'SLAVES FORCED FROM AFRICA', { fill: CRT.red, size: 4.2, anchor: 'middle', weight: 'normal' }),
    `<rect x="24" y="144" width="412" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(34, 158, 'COLUMBIAN EXCHANGE: PLANTS, ANIMALS, PEOPLE, AND DISEASES MOVED ACROSS THE ATLANTIC.', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(34, 170, 'SMALLPOX KILLED MILLIONS; AMERICAN CROPS SUPPORTED GROWING POPULATIONS IN OTHER CONTINENTS.', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(30, 198, 'RESULT: NEW SPAIN, PLANTATIONS, THE TRANSATLANTIC SLAVE TRADE, AND A CONNECTED ATLANTIC WORLD.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Flow diagram of the Columbian Exchange showing crops, animals, diseases, and enslaved people moving between the Americas and Europe, Africa, and Asia', body, '0 0 460 206');
}

// ---------------------------------------------------------------------------
// 62. Unit 9 — Exploration routes map
// ---------------------------------------------------------------------------
function renderExplorationRoutesMap() {
  const map = [
    `<rect x="14" y="30" width="432" height="164" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M28 62 L94 54 L126 78 L110 100 L64 108 L36 94 Z" fill="${CRT.green}" fill-opacity="0.11" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M40 130 L104 126 L132 152 L118 184 L62 190 L36 164 Z" fill="${CRT.green}" fill-opacity="0.09" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M118 64 L226 54 L286 80 L262 116 L190 112 L130 92 Z" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M230 120 L258 114 L272 140 L250 164 L228 146 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M298 86 L360 80 L392 106 L368 132 L306 132 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<path d="M64 44 L116 40 L132 58 L108 72 L66 64 Z" fill="${CRT.green}" fill-opacity="0.13" stroke="${CRT.green}" stroke-width="1"/>`,
    label(84, 58, 'EUROPE', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(56, 152, 'AFRICA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(178, 88, 'ASIA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(240, 142, 'INDIA', { fill: CRT.amber, size: 4.6 }),
    `<circle cx="104" cy="62" r="2.4" fill="${CRT.red}"/>`,
    label(108, 58, 'LISBON', { fill: CRT.red, size: 4.2 }),
    `<circle cx="246" cy="134" r="2.4" fill="${CRT.amber}"/>`,
    label(250, 132, 'CALICUT', { fill: CRT.amber, size: 4.2 }),
    `<circle cx="342" cy="106" r="2.4" fill="${CRT.cyan}"/>`,
    label(346, 104, 'MALACCA', { fill: CRT.cyan, size: 4.2 }),
    `<circle cx="124" cy="102" r="2.2" fill="${CRT.green}"/>`,
    label(128, 100, 'CAPE OF GOOD HOPE', { fill: CRT.green, size: 4.2 }),
    `<circle cx="52" cy="112" r="2.4" fill="${CRT.red}"/>`,
    label(56, 112, 'CARIBBEAN 1492', { fill: CRT.red, size: 4.2 }),
    arrow(110, 68, 122, 100, CRT.green, 1.8),
    arrow(126, 102, 242, 132, CRT.green, 1.8),
    label(150, 130, 'DA GAMA 1498', { fill: CRT.green, size: 4.4 }),
    arrow(104, 66, 58, 108, CRT.red, 1.8),
    label(40, 122, 'COLUMBUS 1492', { fill: CRT.red, size: 4.2 }),
    arrow(58, 116, 112, 68, CRT.cyan, 1.6, true),
    arrow(110, 62, 420, 62, CRT.cyan, 1.6),
    label(230, 58, 'MAGELLAN 1519–1522', { fill: CRT.cyan, size: 4.4 }),
    label(30, 50, 'SEA ROUTES: SOLID · CIRCUMNAVIGATION: DASHED', { fill: CRT.green, size: 4.8 }),
    label(30, 210, 'NEW SEA ROUTES LINKED EUROPE, AFRICA, ASIA, AND THE AMERICAS.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'EXPLORATION ROUTES · PORTUGAL, SPAIN & THE WORLD', { fill: CRT.green, size: 9.4 }),
    label(446, 18, 'c. 1488–1522 CE', { fill: CRT.muted, size: 6.2, anchor: 'end', weight: 'normal' }),
    map
  ].join('');
  return frame('World map of exploration routes showing Vasco da Gama, Columbus, and Magellan, with Lisbon, Calicut, Malacca, and the Cape of Good Hope', body, '0 0 460 218');
}

// ---------------------------------------------------------------------------
// 63. Unit 9 — Atlantic trade triangle
// ---------------------------------------------------------------------------
function renderAtlanticTradeTriangle() {
  const body = [
    label(14, 18, 'TRIANGULAR TRADE & THE ATLANTIC SLAVE TRADE', { fill: CRT.green, size: 9.4 }),
    `<rect x="34" y="40" width="116" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(92, 58, 'EUROPE', { fill: CRT.green, size: 7, anchor: 'middle' }),
    label(92, 74, 'GOODS: CLOTH, GUNS', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(92, 86, 'RUM, IRON BARS', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    `<rect x="300" y="40" width="130" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(365, 58, 'AFRICA', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(365, 74, 'TRADERS SELL CAPTIVES', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(365, 86, 'GOLD, IVORY, GOODS', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    `<rect x="172" y="140" width="120" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(232, 158, 'AMERICAS', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
    label(232, 174, 'PLANTATIONS: SUGAR', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(232, 186, 'TOBACCO, COTTON', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    arrow(152, 58, 298, 58, CRT.green, 2),
    label(226, 50, 'MANUFACTURED GOODS →', { fill: CRT.green, size: 4.2, anchor: 'middle' }),
    arrow(360, 96, 274, 138, CRT.red, 2),
    label(348, 122, 'MIDDLE PASSAGE', { fill: CRT.red, size: 4.8 }),
    label(348, 132, 'ENSLAVED AFRICANS', { fill: CRT.red, size: 4.2, weight: 'normal' }),
    arrow(170, 162, 96, 96, CRT.cyan, 2),
    label(60, 132, 'SUGAR, COTTON,', { fill: CRT.cyan, size: 4.2 }),
    label(60, 142, 'TOBACCO → EUROPE', { fill: CRT.cyan, size: 4.2 }),
    label(30, 212, 'ABOUT 12 MILLION AFRICANS WERE FORCED ACROSS THE ATLANTIC; PLANTATIONS ENRICHED EMPIRES.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Diagram of triangular trade linking Europe, Africa, and the Americas with manufactured goods, enslaved Africans, and plantation crops', body, '0 0 460 220');
}

// ---------------------------------------------------------------------------
// 64. Unit 9 — Silver flow map
// ---------------------------------------------------------------------------
function renderSilverFlowMap() {
  const body = [
    label(14, 18, 'GLOBAL SILVER FLOW · POTOSÍ, MANILA & EUROPE', { fill: CRT.green, size: 9.4 }),
    `<rect x="18" y="40" width="112" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(74, 56, 'POTOSÍ / MEXICO', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(74, 72, 'SILVER MINES', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    label(74, 84, 'AMERICAS', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),
    `<rect x="182" y="40" width="106" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(235, 56, 'EUROPE', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(235, 72, 'SPAIN / ATLANTIC', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(235, 84, 'TRADE & WAR', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    `<rect x="330" y="40" width="112" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(386, 56, 'CHINA / INDIA', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(386, 72, 'SILK, TEA, SPICES', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(386, 84, 'MANUFACTURED GOODS', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    arrow(130, 60, 180, 60, CRT.amber, 2),
    arrow(288, 60, 328, 60, CRT.green, 2),
    arrow(72, 94, 250, 150, CRT.red, 2),
    label(120, 132, 'MANILA GALLEONS', { fill: CRT.red, size: 5 }),
    label(120, 144, 'ACAPULCO ↔ MANILA', { fill: CRT.red, size: 4.4, weight: 'normal' }),
    `<rect x="18" y="162" width="424" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(28, 176, 'SILVER MOVED WEST TO EAST, WHILE SILK, TEA, SPICES, AND PORCELAIN MOVED EAST TO WEST.', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 188, 'SPANISH AMERICA, EUROPE, AFRICA, AND ASIA BECAME PART OF ONE TRADE SYSTEM.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Diagram of global silver flows from Potosi and Mexico through Europe and Manila galleons to China and India', body, '0 0 460 210');
}

// ---------------------------------------------------------------------------
// 65. Unit 9 — Enlightenment thinkers diagram
// ---------------------------------------------------------------------------
function renderEnlightenmentThinkersDiagram() {
  const cards = [
    { x: 14, c: CRT.green, name: 'JOHN LOCKE', book: 'Two Treatises (1689)', lines: ['NATURAL RIGHTS', 'LIFE, LIBERTY, PROPERTY', 'CONSENT OF GOVERNED'] },
    { x: 150, c: CRT.amber, name: 'ROUSSEAU', book: 'The Social Contract (1762)', lines: ['GENERAL WILL', 'PEOPLE ARE SOVEREIGN', 'LAWS FROM THE PEOPLE'] },
    { x: 286, c: CRT.cyan, name: 'MONTESQUIEU', book: 'Spirit of the Laws (1748)', lines: ['SEPARATION OF POWERS', 'CHECKS ON TYRANNY', 'MODERATE GOVERNMENT'] },
    { x: 14, y: 128, c: CRT.cyan, name: 'VOLTAIRE', book: 'Letters & Essays', lines: ['TOLERATION', 'FREE THOUGHT', 'ATTACKED CENSORSHIP'] },
    { x: 150, y: 128, c: CRT.green, name: 'DIDEROT', book: 'Encyclopédie (1751–1772)', lines: ['SPREAD KNOWLEDGE', 'COLLECTED IDEAS', 'CHALLENGED TRADITION'] },
    { x: 286, y: 128, c: CRT.amber, name: 'ADAM SMITH', book: 'Wealth of Nations (1776)', lines: ['FREE MARKETS', 'DIVISION OF LABOR', 'LIMITED STATE ROLE'] }
  ];
  const cardsHtml = cards.map((k) => {
    const y = k.y || 34;
    return [
      `<rect x="${k.x}" y="${y}" width="124" height="80" rx="4" fill="${CRT.panel}" stroke="${k.c}" stroke-width="1.1"/>`,
      label(k.x + 8, y + 14, k.name, { fill: k.c, size: 5.8 }),
      label(k.x + 8, y + 26, k.book, { fill: CRT.muted, size: 4.2, weight: 'normal' }),
      ...k.lines.map((line, i) => label(k.x + 8, y + 42 + i * 13, line, { fill: CRT.muted, size: 4.6, weight: 'normal' }))
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'ENLIGHTENMENT THINKERS · REASON, RIGHTS & GOVERNMENT', { fill: CRT.green, size: 9.2 }),
    cardsHtml,
    `<rect x="14" y="216" width="432" height="18" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 228, 'REASON AND NATURAL RIGHTS CHALLENGED ABSOLUTE MONARCHY AND TRADITIONAL AUTHORITY.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Cards on Enlightenment thinkers Locke, Rousseau, Montesquieu, Voltaire, Diderot, and Adam Smith and their main ideas', body, '0 0 460 240');
}

// ---------------------------------------------------------------------------
// 66. Unit 9 — Enlightened rulers map
// ---------------------------------------------------------------------------
function renderEnlightenedRulersMap() {
  const cards = [
    { x: 14, c: CRT.green, name: 'FREDERICK THE GREAT', place: 'PRUSSIA · 1740–1786', lines: ['STRONG ARMY', 'EFFICIENT BUREAUCRACY', 'RELIGIOUS TOLERATION'] },
    { x: 158, c: CRT.amber, name: 'MARIA THERESA / JOSEPH II', place: 'HABSBURG AUSTRIA', lines: ['ADMINISTRATIVE REFORM', 'ENDED SOME FEUDAL DUTIES', 'TOLERATION EDICT'] },
    { x: 302, c: CRT.cyan, name: 'CATHERINE THE GREAT', place: 'RUSSIA · 1762–1796', lines: ['EXPANDED EMPIRE', 'NAKAZ LAW REFORM', 'KEPT SERFDOM'] }
  ];
  const cardHtml = cards.map((k) => [
    `<rect x="${k.x}" y="36" width="132" height="126" rx="4" fill="${CRT.panel}" stroke="${k.c}" stroke-width="1.2"/>`,
    label(k.x + 66, 52, k.name, { fill: k.c, size: 4.8, anchor: 'middle' }),
    label(k.x + 66, 64, k.place, { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    ...k.lines.map((line, i) => label(k.x + 66, 88 + i * 20, line, { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }))
  ].join('')).join('');
  const body = [
    label(14, 18, 'ENLIGHTENED RULERS · REFORM AND ABSOLUTE POWER', { fill: CRT.green, size: 9.4 }),
    cardHtml,
    `<rect x="14" y="176" width="432" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 190, 'SEVEN YEARS WAR (1756–1763): EUROPE, INDIA, AND NORTH AMERICA', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(24, 204, 'PARTITIONS OF POLAND (1772–1795): RUSSIA, PRUSSIA, AUSTRIA DIVIDE POLAND', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Cards on enlightened rulers Frederick the Great, Maria Theresa and Joseph II, and Catherine the Great showing reform and absolute power', body, '0 0 460 224');
}

// ---------------------------------------------------------------------------
// Blueprint Unit 8 figures
// ---------------------------------------------------------------------------
function renderU8AmericasMigrationMap() {
  const body = [
    label(14, 18, 'PEOPLING OF THE AMERICAS · MIGRATION & EARLY CENTERS', { fill: CRT.green, size: 9.2 }),
    `<rect x="14" y="30" width="432" height="160" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M28 62 L88 52 L122 74 L108 102 L58 106 L32 88 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M90 44 L118 38 L126 56 L104 64 Z" fill="${CRT.green}" fill-opacity="0.16" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M104 112 L150 108 L166 132 L150 164 L112 166 L96 140 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M156 146 L186 138 L206 162 L192 192 L162 190 L150 168 Z" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    arrow(128, 56, 96, 68, CRT.red, 2),
    label(70, 34, 'BERINGIA LAND BRIDGE', { fill: CRT.red, size: 5 }),
    `<circle cx="104" cy="82" r="2.4" fill="${CRT.red}"/>`,
    label(108, 80, 'CLOVIS (c. 13,000 BP)', { fill: CRT.red, size: 4.4 }),
    `<circle cx="128" cy="160" r="2.4" fill="${CRT.cyan}"/>`,
    label(132, 158, 'NORTE CHICO / CARAL', { fill: CRT.cyan, size: 4.4 }),
    label(132, 170, 'c. 3000–1800 BCE', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    `<circle cx="112" cy="138" r="2.4" fill="${CRT.amber}"/>`,
    label(74, 144, 'POVERTY POINT', { fill: CRT.amber, size: 4.4 }),
    label(76, 154, 'c. 1700–1100 BCE', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    label(168, 112, 'MAIZE DOMESTICATION', { fill: CRT.amber, size: 4.4 }),
    label(168, 122, 'MESOAMERICA', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(216, 58, 'HUNTERS FOLLOWED HERDS', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(216, 70, 'SOUTH ACROSS THE LAND BRIDGE', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(216, 88, 'FARMING VILLAGES → TOWNS → CITIES', { fill: CRT.green, size: 4.8 }),
    label(30, 212, 'MIGRATION FROM ASIA + AGRICULTURE = COMPLEX SOCIETIES IN NORTH, CENTRAL, AND SOUTH AMERICA.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Americas migration map showing Beringia, Clovis, Poverty Point, and Norte Chico', body, '0 0 460 220');
}

function renderU8MesoamericaAndesMap() {
  const body = [
    label(14, 18, 'MESOAMERICA & THE ANDES · OLMEC TO INCA', { fill: CRT.green, size: 9.4 }),
    `<rect x="14" y="30" width="432" height="160" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M42 48 L142 42 L188 66 L174 102 L124 116 L64 104 L40 76 Z" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.1"/>`,
    `<path d="M150 82 L182 78 L194 98 L174 112 L150 100 Z" fill="${CRT.amber}" fill-opacity="0.13" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M188 128 L214 120 L232 146 L222 190 L198 188 L184 160 Z" fill="${CRT.cyan}" fill-opacity="0.14" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    label(62, 66, 'MESOAMERICA', { fill: CRT.muted, size: 5, weight: 'normal' }),
    `<circle cx="78" cy="82" r="2.4" fill="${CRT.red}"/>`,
    label(82, 80, 'OLMEC', { fill: CRT.red, size: 4.8 }),
    `<circle cx="118" cy="84" r="2.4" fill="${CRT.amber}"/>`,
    label(122, 82, 'TEOTIHUACAN', { fill: CRT.amber, size: 4.4 }),
    `<circle cx="142" cy="88" r="2.4" fill="${CRT.green}"/>`,
    label(146, 86, 'AZTEC: TENOCHTITLAN', { fill: CRT.green, size: 4.4 }),
    `<circle cx="158" cy="96" r="2.2" fill="${CRT.green}"/>`,
    label(162, 100, 'MAYA', { fill: CRT.green, size: 4.4 }),
    `<circle cx="172" cy="104" r="2.2" fill="${CRT.green}"/>`,
    label(166, 114, 'TIKAL / CALAKMUL', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    `<circle cx="198" cy="144" r="2.4" fill="${CRT.cyan}"/>`,
    label(202, 142, 'INCA: CUSCO', { fill: CRT.cyan, size: 4.6 }),
    `<circle cx="208" cy="162" r="2.2" fill="${CRT.cyan}"/>`,
    label(212, 166, 'MACHU PICCHU', { fill: CRT.cyan, size: 4.2 }),
    `<path d="M196 134 L202 150 L206 168 L202 186" fill="none" stroke="${CRT.amber}" stroke-width="1.6" stroke-dasharray="3 2"/>`,
    label(252, 140, 'QHAPAQ ÑAN', { fill: CRT.amber, size: 4.8 }),
    label(252, 150, 'INCA ROAD SYSTEM', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(252, 62, 'ANDEAN TERRACES + QUIPU', { fill: CRT.cyan, size: 4.8 }),
    label(252, 74, 'MIT\'A LABOR TAX', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(252, 92, 'CHINAMPAS + TRIBUTE', { fill: CRT.amber, size: 4.8 }),
    label(30, 212, 'FARMING SURPLUSES + TRIBUTE OR LABOR SYSTEMS SUPPORTED LARGE STATES IN BOTH REGIONS.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Map of Mesoamerica and the Andes showing Olmec, Maya, Aztec, and Inca civilizations and the Qhapaq Nan road system', body, '0 0 460 220');
}

function renderU8ChinampaTerraceDiagram() {
  const left = [
    `<rect x="16" y="36" width="200" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(26, 52, 'AZTEC CHINAMPAS', { fill: CRT.amber, size: 6.4 }),
    `<rect x="28" y="62" width="176" height="54" rx="2" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<rect x="40" y="68" width="44" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    `<rect x="96" y="68" width="44" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    `<rect x="152" y="68" width="40" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    `<rect x="52" y="92" width="44" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    `<rect x="108" y="92" width="44" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    `<rect x="164" y="92" width="28" height="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1"/>`,
    label(64, 81, 'MAIZE', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(120, 81, 'MAIZE', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(74, 105, 'VEG', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(130, 105, 'BEANS', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(26, 132, 'RAISED PLOTS IN LAKE TEXCOCO', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(26, 146, 'MUD + CROPS + CANALS = FOOD FOR TENOCHTITLAN', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');
  const right = [
    `<rect x="244" y="36" width="200" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(254, 52, 'INCA TERRACE FARMING', { fill: CRT.cyan, size: 6.4 }),
    [0, 1, 2, 3].map((i) => {
      const y = 62 + i * 16;
      const x = 262 + i * 10;
      return `<rect x="${x}" y="${y}" width="${164 - i * 12}" height="13" fill="${CRT.green}" fill-opacity="0.14" stroke="${CRT.green}" stroke-width="1"/>`;
    }).join(''),
    label(330, 71, 'POTATOES', { fill: CRT.green, size: 4.4, anchor: 'middle' }),
    label(330, 87, 'MAIZE', { fill: CRT.green, size: 4.4, anchor: 'middle' }),
    label(330, 103, 'QUINOA', { fill: CRT.green, size: 4.4, anchor: 'middle' }),
    label(330, 119, 'CHUÑO (FREEZE-DRIED)', { fill: CRT.green, size: 4.0, anchor: 'middle' }),
    label(254, 140, 'STEPS CUT INTO ANDES SLOPES', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(254, 152, 'RETAINS WATER + SOIL ON STEEP LAND', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'FARMING BY DESIGN · CHINAMPAS vs. TERRACES', { fill: CRT.green, size: 9.4 }),
    left, right,
    label(30, 182, 'BOTH SYSTEMS TURNED DIFFICULT LAND AND WATER INTO RELIABLE FOOD SUPPLIES.', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(30, 196, 'SURPLUSES SUPPORTED CITIES, ARMIES, PRIESTS, AND STATE LABOR.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Diagram comparing Aztec chinampa farming on lake water with Inca terrace farming in the Andes', body, '0 0 460 204');
}

function renderU8MayaAztecIncaChart() {
  const rows = [
    ['ENVIRONMENT', ['YUCATAN + GUATEMALA', 'FOREST LOWLANDS'], ['LAKE TEXCOCO', 'CENTRAL MEXICO'], ['ANDES MOUNTAINS', 'PERU + CHILE']],
    ['FARMING', ['MILPA PLOTS', 'MAIZE + BEANS'], ['CHINAMPAS', 'MAIZE + BEANS + SQUASH'], ['TERRACES', 'POTATOES + MAIZE + QUINOA']],
    ['GOVERNMENT', ['CITY-STATES', 'KING + COUNCIL'], ['TRIPLE ALLIANCE', 'TRIBUTE EMPIRE'], ['SAPA INCA', 'TAHUANTINSUYU']],
    ['RELIGION', ['CALENDARS', 'PYRAMIDS + BALL GAME'], ['HUITZILOPOCHTLI', 'TEMPLO MAYOR'], ['SUN GOD INTI', 'MACHU PICCHU']],
    ['RECORDS', ['HIEROGLYPHS', 'ZERO + CALENDARS'], ['GLYPH WRITING', 'TRIBUTE LISTS'], ['QUIPU', 'KNOTTED CORDS']]
  ];
  const head = [
    `<rect x="122" y="32" width="104" height="18" rx="3" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.green}" stroke-width="1"/>`,
    label(174, 44, 'MAYA', { fill: CRT.green, size: 6, anchor: 'middle' }),
    `<rect x="232" y="32" width="100" height="18" rx="3" fill="${CRT.amber}" fill-opacity="0.15" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(282, 44, 'AZTEC', { fill: CRT.amber, size: 6, anchor: 'middle' }),
    `<rect x="338" y="32" width="104" height="18" rx="3" fill="${CRT.cyan}" fill-opacity="0.15" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(390, 44, 'INCA', { fill: CRT.cyan, size: 6, anchor: 'middle' })
  ].join('');
  const cells = rows.map((row, r) => {
    const y = 54 + r * 28;
    return [
      label(18, y + 16, row[0], { fill: CRT.muted, size: 4.8, weight: 'normal' }),
      `<rect x="122" y="${y}" width="104" height="24" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(128, y + 10, row[1][0], { fill: CRT.green, size: 4.4 }),
      label(128, y + 20, row[1][1], { fill: CRT.muted, size: 4.0, weight: 'normal' }),
      `<rect x="232" y="${y}" width="100" height="24" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(238, y + 10, row[2][0], { fill: CRT.amber, size: 4.4 }),
      label(238, y + 20, row[2][1], { fill: CRT.muted, size: 4.0, weight: 'normal' }),
      `<rect x="338" y="${y}" width="104" height="24" rx="2" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="0.8"/>`,
      label(344, y + 10, row[3][0], { fill: CRT.cyan, size: 4.4 }),
      label(344, y + 20, row[3][1], { fill: CRT.muted, size: 4.0, weight: 'normal' })
    ].join('');
  }).join('');
  const body = [
    label(14, 18, 'MAYA vs. AZTEC vs. INCA · COMPARISON MATRIX', { fill: CRT.green, size: 9.4 }),
    head, cells,
    `<rect x="14" y="200" width="432" height="22" rx="3" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 214, 'ALL THREE BUILT POWER ON FARMING SURPLUSES, STATE RELIGION, AND ORGANIZED LABOR.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Comparison matrix of Maya, Aztec, and Inca civilizations across environment, farming, government, religion, and records', body, '0 0 460 228');
}

function renderU8NorthAmericaRegions() {
  const body = [
    label(14, 18, 'NORTH AMERICA · REGIONS & CULTURAL CENTERS', { fill: CRT.green, size: 9.4 }),
    `<rect x="14" y="30" width="432" height="164" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M56 62 L130 54 L176 78 L168 114 L120 122 L74 108 L50 84 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M120 116 L180 110 L214 132 L206 166 L164 176 L126 156 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<path d="M184 76 L244 70 L268 96 L246 122 L194 114 Z" fill="${CRT.green}" fill-opacity="0.1" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M250 70 L310 64 L336 90 L310 112 L258 106 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1.1"/>`,
    `<circle cx="218" cy="104" r="2.6" fill="${CRT.red}"/>`,
    label(222, 102, 'CAHOKIA', { fill: CRT.red, size: 4.8 }),
    `<circle cx="164" cy="140" r="2.4" fill="${CRT.amber}"/>`,
    label(168, 138, 'POVERTY POINT', { fill: CRT.amber, size: 4.4 }),
    label(142, 124, 'MISSISSIPPIAN', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<circle cx="128" cy="132" r="2.4" fill="${CRT.amber}"/>`,
    label(80, 140, 'CHACO CANYON', { fill: CRT.amber, size: 4.4 }),
    `<circle cx="142" cy="150" r="2.4" fill="${CRT.amber}"/>`,
    label(78, 156, 'MESA VERDE', { fill: CRT.amber, size: 4.4 }),
    label(92, 92, 'ANCESTRAL PUEBLO', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    label(168, 92, 'GREAT PLAINS', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    `<circle cx="232" cy="86" r="2.4" fill="${CRT.green}"/>`,
    label(236, 84, 'HAUDENOSAUNEE', { fill: CRT.green, size: 4.4 }),
    label(202, 118, 'EASTERN WOODLANDS', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    `<circle cx="286" cy="84" r="2.4" fill="${CRT.cyan}"/>`,
    label(290, 82, 'CHINOOK / TLINGIT', { fill: CRT.cyan, size: 4.4 }),
    label(268, 100, 'PACIFIC NORTHWEST', { fill: CRT.muted, size: 4.0, weight: 'normal' }),
    label(30, 212, 'ENVIRONMENT SHAPED FOOD, HOUSES, TRADE, AND GOVERNMENT IN EACH REGION.', { fill: CRT.muted, size: 4.8, weight: 'normal' })
  ].join('');
  return frame('Map of North American regions showing Cahokia, Poverty Point, Chaco Canyon, Mesa Verde, Haudenosaunee, and Pacific Northwest peoples', body, '0 0 460 220');
}

function renderU8Timeline() {
  const events = [
    [58, 'c. 1700 BCE', 'POVERTY POINT', CRT.amber],
    [108, 'c. 1200 BCE', 'OLMEC', CRT.red],
    [154, 'c. 250 CE', 'CLASSIC MAYA', CRT.green],
    [202, 'c. 1050 CE', 'CAHOKIA', CRT.amber],
    [246, 'c. 1325 CE', 'AZTEC', CRT.green],
    [290, 'c. 1438 CE', 'INCA', CRT.cyan],
    [332, '1680 CE', 'PUEBLO REVOLT', CRT.red],
    [382, 'c. 1750 CE', 'COLONIAL NORTH AMERICA', CRT.muted]
  ];
  const marks = events.map(([x, date, name, color]) => [
    `<line x1="${x}" y1="104" x2="${x}" y2="70" stroke="${color}" stroke-width="1.2"/>`,
    `<circle cx="${x}" cy="104" r="3" fill="${color}"/>`,
    label(x, 64, date, { fill: color, size: 4.8, anchor: 'middle' }),
    label(x, 122, name, { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' })
  ].join('')).join('');
  const body = [
    label(14, 18, 'NORTH & MESOAMERICAN TIMELINE · ~1200 BCE → ~1750 CE', { fill: CRT.green, size: 9 }),
    `<line x1="24" y1="104" x2="430" y2="104" stroke="${CRT.green}" stroke-width="2"/>`,
    `<polygon points="438,104 428,99 428,109" fill="${CRT.green}"/>`,
    marks,
    label(24, 156, 'MOUND BUILDING', { fill: CRT.amber, size: 4.8 }),
    label(24, 168, 'POVERTY POINT → ADENA → HOPEWELL → MISSISSIPPIAN → CAHOKIA', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 184, 'SOUTHWEST', { fill: CRT.amber, size: 4.8 }),
    label(24, 196, 'CHACO CANYON + MESA VERDE → DROUGHT & DISPERSAL (~1275–1300 CE)', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(24, 212, 'MESOAMERICA & ANDES', { fill: CRT.green, size: 4.8 }),
    label(24, 224, 'OLMEC → MAYA → AZTEC; NORTE CHICO → CHAVIN → MOCHE → INCA → SPANISH CONQUEST', { fill: CRT.muted, size: 4.4, weight: 'normal' })
  ].join('');
  return frame('Horizontal timeline of North American, Mesoamerican, and Andean civilizations from 1200 BCE to 1750 CE', body, '0 0 460 234');
}

function renderU8CahokiaLayout() {
  const body = [
    label(14, 18, 'CAHOKIA & MONKS MOUND · SITE PLAN', { fill: CRT.green, size: 9.4 }),
    `<rect x="18" y="32" width="424" height="168" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="392" y1="32" x2="392" y2="200" stroke="${CRT.cyan}" stroke-width="5" stroke-opacity="0.4"/>`,
    label(408, 116, 'MISSISSIPPI', { fill: CRT.cyan, size: 4.8, anchor: 'middle' }),
    `<rect x="86" y="56" width="150" height="110" rx="4" fill="none" stroke="${CRT.amber}" stroke-width="1.6" stroke-dasharray="4 3"/>`,
    `<rect x="144" y="60" width="84" height="56" rx="3" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.4"/>`,
    `<rect x="154" y="68" width="64" height="24" rx="2" fill="${CRT.green}" fill-opacity="0.25" stroke="${CRT.green}" stroke-width="1"/>`,
    label(186, 84, 'MONKS MOUND', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    `<rect x="140" y="128" width="68" height="44" rx="2" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    label(174, 146, 'GRAND PLAZA', { fill: CRT.amber, size: 4.6, anchor: 'middle' }),
    `<circle cx="102" cy="82" r="7" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1"/>`,
    `<circle cx="102" cy="142" r="7" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1"/>`,
    `<circle cx="222" cy="142" r="7" fill="${CRT.green}" fill-opacity="0.18" stroke="${CRT.green}" stroke-width="1"/>`,
    label(102, 102, 'MOUNDS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    `<rect x="248" y="58" width="118" height="108" rx="3" fill="none" stroke="${CRT.muted}" stroke-width="1" stroke-dasharray="2 2"/>`,
    label(306, 74, 'RESIDENTIAL NEIGHBORHOODS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    [`<rect x="260" y="86" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`, `<rect x="288" y="86" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`, `<rect x="316" y="86" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`, `<rect x="260" y="112" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`, `<rect x="288" y="112" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`, `<rect x="316" y="112" width="18" height="12" fill="${CRT.green}" fill-opacity="0.15" stroke="${CRT.greenDim}" stroke-width="0.8"/>`].join(''),
    label(54, 192, 'PLAZAS, MOUNDS, AND STOCKADES SHOW PLANNED PUBLIC SPACE AND CHIEFLY POWER.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Site plan of Cahokia showing Monks Mound, the Grand Plaza, surrounding mounds, residential neighborhoods, and the Mississippi River', body, '0 0 460 210');
}

function renderU8QuipuCalendarCard() {
  const cords = [
    [58, 58, 2], [78, 72, 3], [98, 50, 4], [118, 64, 2], [138, 44, 3]
  ].map(([x, y, n]) => {
    const knots = [];
    for (let i = 0; i < n; i++) knots.push(`<circle cx="${x}" cy="${y + 22 + i * 14}" r="3" fill="${CRT.amber}" fill-opacity="0.8"/>`);
    return `<line x1="${x}" y1="48" x2="${x}" y2="${y + 22 + n * 14}" stroke="${CRT.amber}" stroke-width="1.2"/>${knots.join('')}`;
  }).join('');
  const left = [
    `<rect x="16" y="36" width="200" height="146" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(26, 52, 'INCA QUIPU · KNOTTED CORDS', { fill: CRT.amber, size: 6.2 }),
    `<line x1="28" y1="48" x2="170" y2="48" stroke="${CRT.amber}" stroke-width="2"/>`,
    cords,
    label(26, 140, 'NUMBER OF KNOTS + POSITION + COLOR', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(26, 152, 'RECORDED TRIBUTE, LABOR, AND STORES', { fill: CRT.muted, size: 4.4, weight: 'normal' }),
    label(26, 168, 'NO WRITTEN ALPHABET NEEDED', { fill: CRT.green, size: 4.6 })
  ].join('');
  const glyphs = [
    `<rect x="232" y="36" width="212" height="146" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(242, 52, 'MAYA CALENDARS & GLYPHS', { fill: CRT.green, size: 6.2 }),
    `<circle cx="282" cy="98" r="38" fill="none" stroke="${CRT.green}" stroke-width="1.2"/>`,
    `<circle cx="282" cy="98" r="26" fill="none" stroke="${CRT.amber}" stroke-width="1.1"/>`,
    `<circle cx="282" cy="98" r="12" fill="${CRT.red}" fill-opacity="0.2" stroke="${CRT.red}" stroke-width="1"/>`,
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const a = (i * Math.PI) / 4;
      return `<line x1="282" y1="98" x2="${(282 + Math.cos(a) * 38).toFixed(1)}" y2="${(98 + Math.sin(a) * 38).toFixed(1)}" stroke="${CRT.greenDim}" stroke-width="0.7"/>`;
    }).join(''),
    label(334, 78, '260-DAY SACRED', { fill: CRT.amber, size: 4.8 }),
    label(334, 90, '365-DAY SOLAR', { fill: CRT.green, size: 4.8 }),
    label(334, 106, 'HIEROGLYPHS RECORD', { fill: CRT.cyan, size: 4.6 }),
    label(334, 118, 'KINGS, WAR, RITUAL', { fill: CRT.cyan, size: 4.6 }),
    label(334, 134, 'CONCEPT OF ZERO', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(242, 158, 'CALENDARS LINKED MAIZE FARMING + RELIGION', { fill: CRT.muted, size: 4.2, weight: 'normal' }),
    label(242, 170, 'PRIESTS READ THE SKY FOR THE STATE', { fill: CRT.muted, size: 4.2, weight: 'normal' })
  ].join('');
  const body = [
    label(14, 18, 'RECORDING THE STATE · QUIPU vs. MAYA CALENDARS', { fill: CRT.green, size: 9.4 }),
    left, glyphs,
    label(30, 198, 'INCAS RECORDED LABOR AND TRIBUTE WITH CORDS; MAYA RECORDED TIME AND HISTORY WITH GLYPHS.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Card comparing the Inca quipu knot-recording system with Maya calendars and hieroglyphs', body, '0 0 460 206');
}

// ---------------------------------------------------------------------------
// Blueprint Unit 9 figures
// ---------------------------------------------------------------------------
function renderU9ColumbianExchangeDiagram() {
  const left = [
    `<rect x="18" y="40" width="142" height="104" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(89, 56, 'NEW WORLD (AMERICAS)', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(28, 74, 'CROPS OUT:', { fill: CRT.amber, size: 4.8 }),
    label(28, 88, 'MAIZE, POTATOES,', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 100, 'TOMATOES, CACAO,', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 112, 'TOBACCO, COTTON', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 130, 'PEOPLES: MILLIONS DIE', { fill: CRT.red, size: 4.6 })
  ].join('');
  const right = [
    `<rect x="300" y="40" width="142" height="104" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(371, 56, 'OLD WORLD (EUR/AFR/ASIA)', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(310, 74, 'GOODS OUT:', { fill: CRT.cyan, size: 4.8 }),
    label(310, 88, 'WHEAT, SUGAR, HORSES,', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(310, 100, 'CATTLE, PIGS, SHEEP,', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(310, 112, 'SMALLPOX, INFLUENZA,', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(310, 130, 'SLAVES FORCED TO AMERICAS', { fill: CRT.red, size: 4.4 })
  ].join('');
  const body = [
    label(14, 18, 'COLUMBIAN EXCHANGE · OLD WORLD ↔ NEW WORLD', { fill: CRT.green, size: 9.4 }),
    left, right,
    arrow(162, 74, 298, 74, CRT.green, 2),
    arrow(298, 112, 162, 112, CRT.red, 2),
    label(230, 66, 'CROPS → OLD WORLD', { fill: CRT.green, size: 4.6, anchor: 'middle' }),
    label(230, 104, 'DISEASE + ANIMALS → NEW', { fill: CRT.red, size: 4.4, anchor: 'middle' }),
    `<rect x="18" y="156" width="424" height="48" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(28, 170, 'POTATOES & MAIZE BOOSTED POPULATIONS IN EUROPE, AFRICA, AND ASIA.', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 182, 'SMALLPOX + OTHER DISEASES CAUSED DEMOGRAPHIC COLLAPSE AND THE GREAT DYING IN THE AMERICAS.', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 194, 'RESULT: COLONIAL EMPIRES, PLANTATIONS, THE SLAVE TRADE, AND A CONNECTED WORLD ECONOMY.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Diagram of the Columbian Exchange showing crops, animals, diseases, and population impact between the Old World and New World', body, '0 0 460 212');
}

function renderU9ExplorationRoutesMap() {
  const body = [
    label(14, 18, 'EXPLORATION ROUTES · DIAS, DA GAMA, COLUMBUS, MAGELLAN', { fill: CRT.green, size: 9 }),
    `<rect x="14" y="30" width="432" height="164" rx="5" fill="${CRT.green}" fill-opacity="0.03" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<path d="M28 62 L94 54 L126 78 L110 100 L64 108 L36 94 Z" fill="${CRT.green}" fill-opacity="0.11" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M40 130 L104 126 L132 152 L118 184 L62 190 L36 164 Z" fill="${CRT.green}" fill-opacity="0.09" stroke="${CRT.green}" stroke-width="1"/>`,
    `<path d="M118 64 L226 54 L286 80 L262 116 L190 112 L130 92 Z" fill="${CRT.amber}" fill-opacity="0.1" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M230 120 L258 114 L272 140 L250 164 L228 146 Z" fill="${CRT.amber}" fill-opacity="0.12" stroke="${CRT.amber}" stroke-width="1"/>`,
    `<path d="M298 86 L360 80 L392 106 L368 132 L306 132 Z" fill="${CRT.cyan}" fill-opacity="0.1" stroke="${CRT.cyan}" stroke-width="1"/>`,
    `<line x1="230" y1="34" x2="230" y2="190" stroke="${CRT.red}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    label(234, 44, 'TORDESILLAS LINE (1494)', { fill: CRT.red, size: 4.4 }),
    `<circle cx="104" cy="62" r="2.4" fill="${CRT.cyan}"/>`,
    label(108, 58, 'LISBON', { fill: CRT.cyan, size: 4.2 }),
    `<circle cx="124" cy="102" r="2.2" fill="${CRT.green}"/>`,
    label(128, 100, 'CAPE OF GOOD HOPE (DIAS 1488)', { fill: CRT.green, size: 4.0 }),
    `<circle cx="246" cy="134" r="2.4" fill="${CRT.amber}"/>`,
    label(250, 132, 'CALICUT (DA GAMA 1498)', { fill: CRT.amber, size: 4.0 }),
    `<circle cx="52" cy="112" r="2.4" fill="${CRT.red}"/>`,
    label(56, 112, 'CARIBBEAN (COLUMBUS 1492)', { fill: CRT.red, size: 4.0 }),
    arrow(108, 68, 122, 100, CRT.green, 1.8),
    arrow(126, 104, 242, 132, CRT.green, 1.8),
    label(150, 130, 'DIAS → DA GAMA', { fill: CRT.green, size: 4.2 }),
    arrow(104, 66, 58, 108, CRT.red, 1.8),
    label(40, 122, 'COLUMBUS', { fill: CRT.red, size: 4.2 }),
    arrow(58, 116, 112, 68, CRT.cyan, 1.6, true),
    arrow(110, 62, 420, 62, CRT.cyan, 1.6, true),
    label(300, 58, 'MAGELLAN 1519–1522', { fill: CRT.cyan, size: 4.2 }),
    label(30, 210, 'PORTUGAL BUILT COASTAL TRADING POSTS; SPAIN CLAIMED TERRITORY IN THE AMERICAS. QING, MUGHALS & OTTOMANS STAYED STRONG IN ASIA.', { fill: CRT.muted, size: 4.0, weight: 'normal' })
  ].join('');
  return frame('Exploration routes map showing Dias, da Gama, Columbus, Magellan, and the Treaty of Tordesillas line', body, '0 0 460 218');
}

function renderU9TriangularTradeMap() {
  const body = [
    label(14, 18, 'ATLANTIC TRIANGULAR TRADE & THE MIDDLE PASSAGE', { fill: CRT.green, size: 9.2 }),
    `<rect x="34" y="40" width="116" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(92, 58, 'EUROPE', { fill: CRT.green, size: 7, anchor: 'middle' }),
    label(92, 74, 'CLOTH, GUNS, RUM', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(92, 85, 'MANUFACTURED GOODS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    `<rect x="300" y="40" width="130" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(365, 58, 'AFRICA', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(365, 74, 'TRADERS SELL CAPTIVES', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(365, 85, 'FOR GOODS & WEAPONS', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    `<rect x="172" y="140" width="124" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(234, 158, 'AMERICAS', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
    label(234, 174, 'PLANTATIONS: SUGAR', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(234, 185, 'TOBACCO, COTTON, SILVER', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    arrow(152, 58, 298, 58, CRT.green, 2),
    label(226, 50, 'GOODS TO AFRICA →', { fill: CRT.green, size: 4.2, anchor: 'middle' }),
    arrow(360, 94, 274, 138, CRT.red, 2),
    label(348, 120, 'MIDDLE PASSAGE', { fill: CRT.red, size: 4.8 }),
    label(348, 130, 'ENSLAVED AFRICANS', { fill: CRT.red, size: 4.2, weight: 'normal' }),
    arrow(170, 162, 96, 94, CRT.cyan, 2),
    label(56, 130, 'SUGAR, TOBACCO,', { fill: CRT.cyan, size: 4.2 }),
    label(56, 140, 'COTTON, SILVER →', { fill: CRT.cyan, size: 4.2 }),
    label(30, 210, 'ABOUT 12 MILLION AFRICANS WERE FORCED ACROSS THE ATLANTIC TO WORK ON PLANTATIONS.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Map diagram of the Atlantic Triangular Trade linking Europe, Africa, and the Americas with the Middle Passage', body, '0 0 460 218');
}

function renderU9SilverGlobalFlow() {
  const body = [
    label(14, 18, 'GLOBAL SILVER FLOW · POTOSÍ / MEXICO → EUROPE & MANILA → CHINA', { fill: CRT.green, size: 8.6 }),
    `<rect x="18" y="40" width="122" height="56" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(79, 56, 'POTOSÍ / MEXICO', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(79, 72, 'SILVER MINES', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    label(79, 84, 'FORCED LABOR', { fill: CRT.muted, size: 4.4, anchor: 'middle', weight: 'normal' }),
    `<rect x="174" y="40" width="106" height="56" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(227, 56, 'EUROPE', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(227, 72, 'SPAIN & ATLANTIC', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(227, 84, 'TRADE & WAR', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    `<rect x="322" y="40" width="120" height="56" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(382, 56, 'MING / QING CHINA', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    label(382, 72, 'SILK, TEA, PORCELAIN', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    label(382, 84, 'SILVER AS MONEY', { fill: CRT.muted, size: 4.2, anchor: 'middle', weight: 'normal' }),
    arrow(140, 58, 172, 58, CRT.amber, 2),
    arrow(280, 58, 320, 58, CRT.green, 2),
    `<rect x="150" y="116" width="160" height="42" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.1"/>`,
    label(230, 132, 'MANILA GALLEONS', { fill: CRT.red, size: 5.2, anchor: 'middle' }),
    label(230, 146, 'ACAPULCO ↔ MANILA', { fill: CRT.red, size: 4.4, anchor: 'middle', weight: 'normal' }),
    arrow(80, 96, 176, 116, CRT.red, 1.8),
    arrow(300, 124, 380, 98, CRT.green, 1.8),
    label(104, 120, 'SILVER', { fill: CRT.red, size: 4.4 }),
    label(326, 126, 'SILVER', { fill: CRT.green, size: 4.4 }),
    `<rect x="18" y="170" width="424" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(28, 184, 'AMERICAN SILVER PAID FOR ASIAN GOODS AND LINKED THE AMERICAS, EUROPE, AFRICA, AND ASIA.', { fill: CRT.muted, size: 4.6, weight: 'normal' }),
    label(28, 196, 'THE RESULT WAS AN EARLY GLOBAL ECONOMY AND THE RISE OF COLONIAL EMPIRES.', { fill: CRT.muted, size: 4.6, weight: 'normal' })
  ].join('');
  return frame('Diagram of global silver flow from Potosi and Mexico through Europe and Manila galleons to Ming and Qing China', body, '0 0 460 212');
}

export const FIGURES = {
  'hist-g9-u1-migrations-map': {
    id: 'hist-g9-u1-migrations-map',
    title: 'Out of Africa: Early Human Migrations',
    caption: 'Schematic world map with dated arrows for Homo sapiens migrations from Africa into Europe, Asia, Australia, and the Americas.',
    render: renderMigrationsMap
  },
  'hist-g9-u1-neolithic-hearths': {
    id: 'hist-g9-u1-neolithic-hearths',
    title: 'Independent Agricultural Hearths',
    caption: 'Centers where farming and herding arose independently, with the main domesticated crops and animals of each region.',
    render: renderNeolithicHearths
  },
  'hist-g9-u1-fertile-crescent': {
    id: 'hist-g9-u1-fertile-crescent',
    title: 'Mesopotamia: Tigris, Euphrates & Cuneiform',
    caption: 'Map of the Fertile Crescent cities of Sumer beside a strip showing the evolution of cuneiform from pictographs to wedge signs.',
    render: renderFertileCrescent
  },
  'hist-g9-u1-social-pyramid': {
    id: 'hist-g9-u1-social-pyramid',
    title: 'Mesopotamian Social Pyramid',
    caption: 'Ranked social classes from the king and priests at the top to farmers and enslaved people at the base.',
    render: renderSocialPyramid
  },
  'hist-g9-u1-nile-civilizations': {
    id: 'hist-g9-u1-nile-civilizations',
    title: 'Nile River Valley & the Kingdom of Kush',
    caption: 'Map of Lower Egypt, Upper Egypt, and Kush/Nubia along the Nile from the Mediterranean to Meroë.',
    render: renderNileCivilizations
  },
  'hist-g9-u1-near-east-empires': {
    id: 'hist-g9-u1-near-east-empires',
    title: 'Near Eastern Empires, Royal Road & Phoenician Trade',
    caption: 'Map and timeline of the Neo-Assyrian, Neo-Babylonian, and Persian empires, with Persian Royal Road and Phoenician sea routes.',
    render: renderNearEastEmpires
  },
  'hist-g9-u1-timeline': {
    id: 'hist-g9-u1-timeline',
    title: 'Prehistory to Early Empires Timeline',
    caption: 'Timeline from the first Homo sapiens through the Neolithic Revolution, early writing, law codes, and Near Eastern empires.',
    render: renderTimeline
  },
  'hist-g9-u1-pop-growth-chart': {
    id: 'hist-g9-u1-pop-growth-chart',
    title: 'World Population Growth After Farming',
    caption: 'Line chart showing estimated world population rising from about 4 million in 10,000 BCE to about 100 million by 500 BCE.',
    render: renderPopGrowthChart
  },
  'hist-g9-u1-writing-evolution': {
    id: 'hist-g9-u1-writing-evolution',
    title: 'Evolution of Writing Systems',
    caption: 'Five stages from Sumerian pictographs and Egyptian hieroglyphics to cuneiform, the Phoenician alphabet, and the Greek alphabet.',
    render: renderWritingEvolution
  },
  'hist-g9-u1-river-comparison': {
    id: 'hist-g9-u1-river-comparison',
    title: 'Mesopotamia vs. Egypt: River Valley Comparison',
    caption: 'Side-by-side comparison of floods, land, writing, rule, and order in the Tigris–Euphrates and Nile valleys.',
    render: renderRiverComparison
  },
  'hist-g9-u2-indus-map': {
    id: 'hist-g9-u2-indus-map',
    title: 'Indus Valley Cities & Planned City Grid',
    caption: 'Schematic map of Harappa, Mohenjo-Daro, and Lothal beside a diagram of the citadel and grid streets of an Indus city.',
    render: renderIndusMap
  },
  'hist-g9-u2-religions-chart': {
    id: 'hist-g9-u2-religions-chart',
    title: 'Hinduism, Buddhism & Jainism Comparison Chart',
    caption: 'Comparison of origin, texts, beliefs, goal, and spread for Hinduism, Buddhism, and Jainism.',
    render: renderReligionsChart
  },
  'hist-g9-u2-maurya-gupta-map': {
    id: 'hist-g9-u2-maurya-gupta-map',
    title: 'Mauryan & Gupta Empires with Ashokan Edict Sites',
    caption: 'Map comparing the extent of the Mauryan and Gupta empires and marking Ashokan pillar and rock edict sites.',
    render: renderMauryaGuptaMap
  },
  'hist-g9-u2-indian-ocean-trade': {
    id: 'hist-g9-u2-indian-ocean-trade',
    title: 'Indian Ocean Trade & Monsoon Winds',
    caption: 'Map of Indian Ocean trade routes linking Arabia, India, Sri Lanka, Bengal, and Southeast Asia, with southwest and northeast monsoon arrows.',
    render: renderIndianOceanTrade
  },
  'hist-g9-u2-social-varna': {
    id: 'hist-g9-u2-social-varna',
    title: 'The Four Varnas and the Dharma–Karma Cycle',
    caption: 'Pyramid of the four varnas (Brahmins, Kshatriyas, Vaishyas, Shudras) beside a diagram of dharma, karma, and rebirth.',
    render: renderSocialVarna
  },
  'hist-g9-u2-south-asia-neighbors': {
    id: 'hist-g9-u2-south-asia-neighbors',
    title: 'Sri Lanka, Bengal & Nepal: South Asian Neighbors',
    caption: 'Map showing Anuradhapura in Sri Lanka, the Pala Empire in Bengal, and the Lichhavi Kingdom in Nepal and their links to India.',
    render: renderSouthAsiaNeighbors
  },
  'hist-g9-u2-gupta-innovations': {
    id: 'hist-g9-u2-gupta-innovations',
    title: 'Gupta Golden Age: Science & Technology',
    caption: 'Four cards on Gupta achievements: the decimal system and zero, Aryabhata\'s astronomy, medicine, and the Iron Pillar of Delhi.',
    render: renderGuptaInnovations
  },
  'hist-g9-u2-timeline': {
    id: 'hist-g9-u2-timeline',
    title: 'South Asia Timeline, c. 2500 BCE – c. 1500 CE',
    caption: 'Horizontal timeline from the Indus Valley cities through the Vedas, Buddha, Ashoka, Guptas, regional kingdoms, and the Delhi Sultanate.',
    render: renderSouthAsiaTimeline
  },
  'hist-g9-u3-dynastic-cycle': {
    id: 'hist-g9-u3-dynastic-cycle',
    title: 'The Dynastic Cycle & the Mandate of Heaven',
    caption: 'Flowchart showing how a dynasty gains the Mandate of Heaven, declines, loses heaven\'s favor, and is replaced in a repeating cycle.',
    render: renderDynasticCycle
  },
  'hist-g9-u3-qin-han-map': {
    id: 'hist-g9-u3-qin-han-map',
    title: 'Shang/Zhou Core, Qin–Han Expansion & the Silk Road',
    caption: 'Schematic map of China showing the Shang and Zhou core in the Yellow River valley, Qin and Han expansion, the Great Wall, and the early Silk Road.',
    render: renderQinHanMap
  },
  'hist-g9-u3-song-innovations': {
    id: 'hist-g9-u3-song-innovations',
    title: 'Song Dynasty Innovations: Technology & Trade',
    caption: 'Four cards on Song achievements: gunpowder, the magnetic compass, movable type, and paper money.',
    render: renderSongInnovations
  },
  'hist-g9-u3-zheng-he-map': {
    id: 'hist-g9-u3-zheng-he-map',
    title: 'Zheng He\'s Treasure Voyages, 1405–1433',
    caption: 'Map of Zheng He\'s Indian Ocean routes linking Ming China with Southeast Asia, India, Arabia, and East Africa.',
    render: renderZhengHeMap
  },
  'hist-g9-u3-philosophies-chart': {
    id: 'hist-g9-u3-philosophies-chart',
    title: 'Confucianism vs. Daoism vs. Legalism',
    caption: 'Comparison matrix of founder, key text, goal, view of human nature, and role of the ruler for the three Chinese schools of thought.',
    render: renderPhilosophiesChart
  },
  'hist-g9-u3-timeline': {
    id: 'hist-g9-u3-timeline',
    title: 'China Timeline, c. 1600 BCE – c. 1750 CE',
    caption: 'Horizontal timeline from the Shang dynasty through the Zhou, Qin, Han, Tang, Song, Yuan, and Qing dynasties.',
    render: renderChinaTimeline
  },
  'hist-g9-u3-pop-champa-chart': {
    id: 'hist-g9-u3-pop-champa-chart',
    title: 'Song Population Boom: Champa Rice & Urbanization',
    caption: 'Line graph showing Song dynasty population growth from about 60 million in 960 CE to about 125 million by 1200 CE, linked to Champa rice and cities.',
    render: renderPopChampaChart
  },
  'hist-g9-u3-silver-trade': {
    id: 'hist-g9-u3-silver-trade',
    title: 'Global Silver Trade: Americas & Japan to Ming/Qing China',
    caption: 'Flow diagram showing silver moving from the Americas and Japan through Manila to Ming and Qing China, while silk, tea, and porcelain leave China.',
    render: renderSilverTrade
  },
  'hist-g9-u4-korea-japan-map': {
    id: 'hist-g9-u4-korea-japan-map',
    title: 'Korean Peninsula & Japan: Borrowing from China',
    caption: 'Schematic map of China, the Korean Peninsula, and Japan showing pyramids of Chinese cultural influence and major historical capitals.',
    render: renderKoreaJapanMap
  },
  'hist-g9-u4-japan-feudal-pyramid': {
    id: 'hist-g9-u4-japan-feudal-pyramid',
    title: 'Japanese Feudal Hierarchy (Tokugawa)',
    caption: 'Ranked pyramid from the ceremonial emperor and ruling shogun down through daimyo and samurai to farmers, with notes on merchants and artisans.',
    render: renderJapanFeudalPyramid
  },
  'hist-g9-u4-sea-kingdoms-map': {
    id: 'hist-g9-u4-sea-kingdoms-map',
    title: 'Southeast Asian Kingdoms: Khmer, Dai Viet, Champa, Srivijaya & Majapahit',
    caption: 'Schematic map of mainland and island Southeast Asia showing the major kingdoms, the Strait of Malacca, and monsoon wind directions.',
    render: renderSeaKingdomsMap
  },
  'hist-g9-u4-hangul-kana-strip': {
    id: 'hist-g9-u4-hangul-kana-strip',
    title: 'Chinese Characters to Hangul and Kana',
    caption: 'Three-column strip comparing Chinese hanzi, Korean Hangul, and Japanese kana for mountain, water, and person.',
    render: renderHangulKanaStrip
  },
  'hist-g9-u4-cultural-borrowing': {
    id: 'hist-g9-u4-cultural-borrowing',
    title: 'Selective Borrowing: Korea vs. Japan vs. Dai Viet',
    caption: 'Comparison matrix of writing, religion, government, and local identity in Korea, Japan, and Dai Viet.',
    render: renderCulturalBorrowing
  },
  'hist-g9-u4-timeline': {
    id: 'hist-g9-u4-timeline',
    title: 'Korea, Japan & Southeast Asia Timeline, c. 500 BCE – c. 1750 CE',
    caption: 'Horizontal timeline from early Korean and Japanese kingdoms through Silla, Heian Japan, Angkor Wat, Majapahit, Joseon, Hangul, and the Tokugawa Shogunate.',
    render: renderUnit4Timeline
  },
  'hist-g9-u4-monuments-diagram': {
    id: 'hist-g9-u4-monuments-diagram',
    title: 'Sacred Monuments: Seokguram Grotto, Angkor Wat & Borobudur',
    caption: 'Three architectural cards comparing the Seokguram Grotto in Korea, Angkor Wat in Cambodia, and Borobudur in Java.',
    render: renderMonumentsDiagram
  },
  'hist-g9-u4-malacca-choke-point': {
    id: 'hist-g9-u4-malacca-choke-point',
    title: 'Strait of Malacca: Maritime Trade Choke Point',
    caption: 'Map of the Strait of Malacca between the Malay Peninsula and Sumatra showing Srivijaya, Malacca, Majapahit, and the sea route linking the Indian Ocean to the South China Sea.',
    render: renderMalaccaChokePoint
  },
  'hist-g9-u5-greece-hellenistic-map': {
    id: 'hist-g9-u5-greece-hellenistic-map',
    title: 'Greek City-States & Alexander\'s Hellenistic World',
    caption: 'Map of the Greek city-states and Alexander the Great\'s conquests from Macedon through Egypt and Persia to the Indus.',
    render: renderGreeceHellenisticMap
  },
  'hist-g9-u5-roman-empire-map': {
    id: 'hist-g9-u5-roman-empire-map',
    title: 'Roman Empire: Expansion, Roads & Mediterranean Sea Trade',
    caption: 'Map of the Roman Empire showing expansion, road routes from Rome, and Mediterranean sea trade lanes.',
    render: renderRomanEmpireMap
  },
  'hist-g9-u5-fall-of-rome-diagram': {
    id: 'hist-g9-u5-fall-of-rome-diagram',
    title: 'Fall of the Western Roman Empire: Multi-Cause Chart',
    caption: 'Four cause cards (political, economic, military, social) pointing to the fall of the Western Roman Empire in 476 CE and the survival of the East.',
    render: renderFallOfRomeDiagram
  },
  'hist-g9-u5-byzantine-schism-map': {
    id: 'hist-g9-u5-byzantine-schism-map',
    title: 'Byzantium: Justinian\'s Reconquests & the Great Schism (1054)',
    caption: 'Map of Justinian\'s reconquests around the Mediterranean and the 1054 split between the Catholic West and the Orthodox East.',
    render: renderByzantineSchismMap
  },
  'hist-g9-u5-feudal-manor-diagram': {
    id: 'hist-g9-u5-feudal-manor-diagram',
    title: 'Feudal Hierarchy Pyramid & Medieval Manor',
    caption: 'Feudal pyramid from king to serfs beside a cross-section of a medieval manor with manor house, church, mill, fields, and serf village.',
    render: renderFeudalManorDiagram
  },
  'hist-g9-u5-crusades-plague-map': {
    id: 'hist-g9-u5-crusades-plague-map',
    title: 'Crusade Routes & the Spread of the Black Death',
    caption: 'Map showing Crusade routes from Europe to Jerusalem and the spread of the Black Death along Eurasian trade routes.',
    render: renderCrusadesPlagueMap
  },
  'hist-g9-u5-reformation-map': {
    id: 'hist-g9-u5-reformation-map',
    title: 'Reformation Europe: Catholic, Lutheran, Calvinist & Anglican',
    caption: 'Map of religious divisions in Europe around 1600 with a legend for Catholic, Lutheran, Calvinist, and Anglican regions.',
    render: renderReformationMap
  },
  'hist-g9-u5-timeline': {
    id: 'hist-g9-u5-timeline',
    title: 'Mediterranean & Europe Timeline, c. 800 BCE – c. 1750 CE',
    caption: 'Horizontal timeline from classical Greece and Rome through the fall of the West, the Great Schism, Magna Carta, the fall of Constantinople, the Reformation, and the Glorious Revolution.',
    render: renderUnit5Timeline
  },
  'hist-g9-u6-islam-expansion-map': {
    id: 'hist-g9-u6-islam-expansion-map',
    title: 'Expansion of Islam & the Early Caliphates',
    caption: 'Map of the expansion of Islam under Muhammad, the Rashidun, Umayyad, and Abbasid caliphates from Arabia to Spain and the Indus.',
    render: renderIslamExpansionMap
  },
  'hist-g9-u6-golden-age-innovations': {
    id: 'hist-g9-u6-golden-age-innovations',
    title: 'Islamic Golden Age Innovations',
    caption: 'Six cards on Golden Age advances: algebra, medicine, the astrolabe, optics, paper mills, and translation in the House of Wisdom.',
    render: renderGoldenAgeInnovations
  },
  'hist-g9-u6-gunpowder-empires-map': {
    id: 'hist-g9-u6-gunpowder-empires-map',
    title: 'The Gunpowder Empires: Ottoman, Safavid & Mughal',
    caption: 'Map of the Ottoman, Safavid, and Mughal empires with Istanbul, Isfahan, Agra, Vienna, Chaldiran, and Panipat.',
    render: renderGunpowderEmpiresMap
  },
  'hist-g9-u6-gunpowder-comparison': {
    id: 'hist-g9-u6-gunpowder-comparison',
    title: 'Gunpowder Empires Comparison Matrix',
    caption: 'Comparison matrix of the Ottoman, Safavid, and Mughal empires across religion, military, bureaucracy, and architecture.',
    render: renderGunpowderComparison
  },
  'hist-g9-u6-sunni-shia-diagram': {
    id: 'hist-g9-u6-sunni-shia-diagram',
    title: 'Succession After 632 CE & the Sunni-Shia Split',
    caption: 'Flowchart showing how the dispute over leadership after Muhammad\'s death in 632 CE produced the Sunni and Shia branches of Islam.',
    render: renderSunniShiaDiagram
  },
  'hist-g9-u6-timeline': {
    id: 'hist-g9-u6-timeline',
    title: 'Islamic World Timeline, c. 600 CE – c. 1750 CE',
    caption: 'Horizontal timeline from the revelations to Muhammad through the Hijra, caliphates, Baghdad, Istanbul, the Mughal Empire, and the Siege of Vienna.',
    render: renderUnit6Timeline
  },
  'hist-g9-u6-devshirme-mansabdar': {
    id: 'hist-g9-u6-devshirme-mansabdar',
    title: 'Recruitment & Service: Janissaries vs. Ghulams vs. Mansabdars',
    caption: 'Diagram comparing Ottoman devshirme and Janissaries, Safavid ghulams and Qizilbash, and the Mughal mansabdar system.',
    render: renderDevshirmeMansabdar
  },
  'hist-g9-u6-architecture-card': {
    id: 'hist-g9-u6-architecture-card',
    title: 'Architecture of the Gunpowder Empires',
    caption: 'Architecture cards for Hagia Sophia and the Blue Mosque in Istanbul, Isfahan Royal Square in Persia, and the Taj Mahal in Agra.',
    render: renderArchitectureCard
  },
  'hist-g9-u7-africa-kingdoms-map': {
    id: 'hist-g9-u7-africa-kingdoms-map',
    title: 'African Kingdoms & Trade Routes',
    caption: 'Map of African kingdoms and trade routes from Nok, Kush, and Aksum to Ghana, Mali, Songhai, and Great Zimbabwe.',
    render: renderAfricaKingdomsMap
  },
  'hist-g9-u7-bantu-migration-map': {
    id: 'hist-g9-u7-bantu-migration-map',
    title: 'Bantu Migrations Across Africa',
    caption: 'Map of Bantu migrations spreading farming, ironworking, and languages from West-Central Africa to East and Southern Africa.',
    render: renderBantuMigrationMap
  },
  'hist-g9-u7-west-african-kingdoms-diagram': {
    id: 'hist-g9-u7-west-african-kingdoms-diagram',
    title: 'West African Empires: Ghana, Mali & Songhai',
    caption: 'Diagram comparing the West African empires of Ghana, Mali, and Songhai and their sources of wealth.',
    render: renderWestAfricanKingdoms
  },
  'hist-g9-u7-swahili-coast-map': {
    id: 'hist-g9-u7-swahili-coast-map',
    title: 'Swahili Coast & Indian Ocean Trade',
    caption: 'Map of the Swahili Coast showing Mogadishu, Mombasa, Zanzibar, Kilwa, Sofala, monsoon winds, and Indian Ocean trade.',
    render: renderSwahiliCoastMap
  },
  'hist-g9-u7-great-zimbabwe-card': {
    id: 'hist-g9-u7-great-zimbabwe-card',
    title: 'Great Zimbabwe & the Kingdom of Kongo',
    caption: 'Card on Great Zimbabwe and the Kingdom of Kongo showing stone walls, gold trade, Afonso I, and Portuguese contact.',
    render: renderGreatZimbabweCard
  },
  'hist-g9-u8-mesoamerica-map': {
    id: 'hist-g9-u8-mesoamerica-map',
    title: 'Mesoamerica & the Andes: Early American Civilizations',
    caption: 'Map of Mesoamerica and the Andes showing the Olmec, Teotihuacan, Maya, Aztec, and Inca civilizations.',
    render: renderMesoamericaMap
  },
  'hist-g9-u8-maya-calendar-diagram': {
    id: 'hist-g9-u8-maya-calendar-diagram',
    title: 'Maya Calendar & Learning',
    caption: 'Diagram of the Maya calendar system with sacred and solar cycles used for farming and religion.',
    render: renderMayaCalendarDiagram
  },
  'hist-g9-u8-aztec-inca-comparison': {
    id: 'hist-g9-u8-aztec-inca-comparison',
    title: 'Aztec vs. Inca: Empires of Mesoamerica & the Andes',
    caption: 'Comparison matrix of the Aztec and Inca empires across environment, farming, government, records, and religion.',
    render: renderAztecIncaComparison
  },
  'hist-g9-u8-north-america-cultures-map': {
    id: 'hist-g9-u8-north-america-cultures-map',
    title: 'North American Cultures & Trade Networks',
    caption: 'Map of North American cultures showing Mississippian, Hopewell, Ancestral Pueblo, Great Plains, Pacific Northwest, and Iroquois societies.',
    render: renderNorthAmericaCulturesMap
  },
  'hist-g9-u8-columbian-exchange-diagram': {
    id: 'hist-g9-u8-columbian-exchange-diagram',
    title: 'The Columbian Exchange After 1492',
    caption: 'Flow diagram of the Columbian Exchange showing crops, animals, diseases, and enslaved people moving between the Americas and the wider world.',
    render: renderColumbianExchangeDiagram
  },
  'hist-g9-u9-exploration-routes-map': {
    id: 'hist-g9-u9-exploration-routes-map',
    title: 'Exploration Routes: Dias, da Gama, Columbus, Magellan',
    caption: 'Exploration routes map showing Dias, da Gama, Columbus, Magellan, and the Treaty of Tordesillas line.',
    render: renderU9ExplorationRoutesMap
  },
  'hist-g9-u9-atlantic-trade-triangle': {
    id: 'hist-g9-u9-atlantic-trade-triangle',
    title: 'Triangular Trade & the Atlantic Slave Trade',
    caption: 'Diagram of triangular trade linking Europe, Africa, and the Americas with manufactured goods, enslaved Africans, and plantation crops.',
    render: renderAtlanticTradeTriangle
  },
  'hist-g9-u9-silver-flow-map': {
    id: 'hist-g9-u9-silver-flow-map',
    title: 'Global Silver Flow: Potosí, Manila & Europe',
    caption: 'Diagram of global silver flows from Potosí and Mexico through Europe and Manila galleons to China and India.',
    render: renderSilverFlowMap
  },
  'hist-g9-u9-enlightenment-thinkers-diagram': {
    id: 'hist-g9-u9-enlightenment-thinkers-diagram',
    title: 'Enlightenment Thinkers: Reason, Rights & Government',
    caption: 'Cards on Enlightenment thinkers Locke, Rousseau, Montesquieu, Voltaire, Diderot, and Adam Smith and their main ideas.',
    render: renderEnlightenmentThinkersDiagram
  },
  'hist-g9-u9-enlightened-rulers-map': {
    id: 'hist-g9-u9-enlightened-rulers-map',
    title: 'Enlightened Rulers: Reform and Absolute Power',
    caption: 'Cards on enlightened rulers Frederick the Great, Maria Theresa and Joseph II, and Catherine the Great showing reform and absolute power.',
    render: renderEnlightenedRulersMap
  },
  'hist-g9-u8-americas-migration-map': {
    id: 'hist-g9-u8-americas-migration-map',
    title: 'Peopling of the Americas: Migration & Early Centers',
    caption: 'Map of the Americas showing the Beringia land bridge, Clovis culture, Poverty Point, and Norte Chico (Caral).',
    render: renderU8AmericasMigrationMap
  },
  'hist-g9-u8-mesoamerica-andes-map': {
    id: 'hist-g9-u8-mesoamerica-andes-map',
    title: 'Mesoamerica & the Andes: Olmec to Inca',
    caption: 'Map showing the Olmec, Maya, Aztec, and Inca civilizations and the Qhapaq Ñan road system.',
    render: renderU8MesoamericaAndesMap
  },
  'hist-g9-u8-chinampa-terrace-diagram': {
    id: 'hist-g9-u8-chinampa-terrace-diagram',
    title: 'Farming by Design: Chinampas vs. Terraces',
    caption: 'Diagram comparing Aztec chinampa farming on lake water with Inca terrace farming in the Andes.',
    render: renderU8ChinampaTerraceDiagram
  },
  'hist-g9-u8-maya-aztec-inca-chart': {
    id: 'hist-g9-u8-maya-aztec-inca-chart',
    title: 'Maya vs. Aztec vs. Inca: Comparison Matrix',
    caption: 'Comparison matrix of Maya, Aztec, and Inca civilizations across environment, farming, government, religion, and records.',
    render: renderU8MayaAztecIncaChart
  },
  'hist-g9-u8-north-america-regions': {
    id: 'hist-g9-u8-north-america-regions',
    title: 'North America: Regions & Cultural Centers',
    caption: 'Map of North American regions showing Cahokia, Poverty Point, Chaco Canyon, Mesa Verde, Haudenosaunee, and Pacific Northwest peoples.',
    render: renderU8NorthAmericaRegions
  },
  'hist-g9-u8-timeline': {
    id: 'hist-g9-u8-timeline',
    title: 'North & Mesoamerican Timeline: ~1200 BCE to ~1750 CE',
    caption: 'Horizontal timeline of North American, Mesoamerican, and Andean civilizations from 1200 BCE to 1750 CE.',
    render: renderU8Timeline
  },
  'hist-g9-u8-cahokia-layout': {
    id: 'hist-g9-u8-cahokia-layout',
    title: 'Cahokia & Monks Mound: Site Plan',
    caption: 'Site plan of Cahokia showing Monks Mound, the Grand Plaza, surrounding mounds, residential neighborhoods, and the Mississippi River.',
    render: renderU8CahokiaLayout
  },
  'hist-g9-u8-quipu-calendar-card': {
    id: 'hist-g9-u8-quipu-calendar-card',
    title: 'Recording the State: Quipu vs. Maya Calendars',
    caption: 'Card comparing the Inca quipu knot-recording system with Maya calendars and hieroglyphs.',
    render: renderU8QuipuCalendarCard
  },
  'hist-g9-u9-columbian-exchange-diagram': {
    id: 'hist-g9-u9-columbian-exchange-diagram',
    title: 'Columbian Exchange: Old World ↔ New World',
    caption: 'Diagram of the Columbian Exchange showing crops, animals, diseases, and population impact between the Old World and New World.',
    render: renderU9ColumbianExchangeDiagram
  },
  'hist-g9-u9-triangular-trade-map': {
    id: 'hist-g9-u9-triangular-trade-map',
    title: 'Atlantic Triangular Trade & the Middle Passage',
    caption: 'Map diagram of the Atlantic Triangular Trade linking Europe, Africa, and the Americas with the Middle Passage.',
    render: renderU9TriangularTradeMap
  },
  'hist-g9-u9-silver-global-flow': {
    id: 'hist-g9-u9-silver-global-flow',
    title: 'Global Silver Flow: Potosí/Mexico, Europe & Manila to China',
    caption: 'Diagram of global silver flow from Potosí and Mexico through Europe and Manila galleons to Ming and Qing China.',
    render: renderU9SilverGlobalFlow
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId) {
  const figure = FIGURES[figureId];
  return figure ? figure.render() : '';
}

export default FIGURES;
