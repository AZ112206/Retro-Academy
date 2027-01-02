// figures.js — Programmatic RETRO-OS CRT neon-green (#39ff14) SVG figures
// for Grade 12 Civics, Government & Law (Standard, Honors, Advanced).
// Pure string builders (no React, no DOM) matching the History figures modules.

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

function frame(title, body, viewBox = '0 0 460 230') {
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

// ---------------------------------------------------------------------------
// UNIT 1 — FOUNDATIONS OF DEMOCRACY & THE U.S. CONSTITUTION
// ---------------------------------------------------------------------------

function renderDemocracyModelsMatrix() {
  const cols = [
    {
      x: 14,
      title: 'PARTICIPATORY',
      sub: 'BROAD CITIZEN ACTION',
      color: CRT.cyan,
      bullets: [
        'Direct citizen involvement',
        'in policymaking',
        'Town halls, initiatives,',
        'referendums & protests',
        'Echoes Brutus No. 1:',
        'local self-rule'
      ]
    },
    {
      x: 160,
      title: 'PLURALIST',
      sub: 'COMPETING GROUPS',
      color: CRT.green,
      bullets: [
        'Organized groups & PACs',
        'compete to shape policy',
        'No single faction',
        'dominates all issues',
        'Echoes Federalist No. 10:',
        'large-republic factions'
      ]
    },
    {
      x: 306,
      title: 'ELITE',
      sub: 'FILTERED LEADERSHIP',
      color: CRT.amber,
      bullets: [
        'Small educated or wealthy',
        'tier holds key power',
        'Electoral College &',
        'original Senate selection',
        'Insulates policy from',
        'sudden majority shifts'
      ]
    }
  ];

  const panels = cols.map((c) => {
    const lines = c.bullets.map((line, idx) =>
      label(c.x + 8, 76 + idx * 14, line, { fill: idx >= 4 ? CRT.muted : CRT.green, size: 6.2, weight: idx >= 4 ? 'normal' : 'bold' })
    ).join('');
    return [
      `<rect x="${c.x}" y="30" width="140" height="148" rx="4" fill="${CRT.panel}" stroke="${c.color}" stroke-width="1.3"/>`,
      `<line x1="${c.x}" y1="58" x2="${c.x + 140}" y2="58" stroke="${c.color}" stroke-opacity="0.45" stroke-width="1"/>`,
      label(c.x + 70, 44, c.title, { fill: c.color, size: 8.2, anchor: 'middle' }),
      label(c.x + 70, 54, c.sub, { fill: CRT.muted, size: 5.5, anchor: 'middle', weight: 'normal' }),
      lines
    ].join('');
  }).join('');

  const body = [
    label(14, 19, 'MODELS OF DEMOCRACY · PARTICIPATORY VS. PLURALIST VS. ELITE', { fill: CRT.green, size: 8.2 }),
    panels,
    `<rect x="14" y="186" width="432" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 199, 'U.S. CONSTITUTION BLENDS ALL THREE: HOUSE ELECTIONS (PARTICIPATORY), INTEREST GROUPS', { fill: CRT.muted, size: 5.6, weight: 'normal' }),
    label(24, 211, '(PLURALIST), AND THE ELECTORAL COLLEGE + APPOINTED JUDICIARY (ELITE).', { fill: CRT.muted, size: 5.6, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of Participatory, Pluralist, and Elite models of democracy', body, '0 0 460 230');
}

function renderArticlesVsConstitution() {
  const rows = [
    ['LEGISLATURE', 'Unicameral (1 vote/state)', 'Bicameral (House + Senate)'],
    ['EXECUTIVE', 'No independent president', 'President enforces federal law'],
    ['JUDICIARY', 'No national court system', 'Supreme Court + federal courts'],
    ['TAXATION', 'Could only request funds', 'Congress levies & collects taxes'],
    ['COMMERCE', 'No interstate trade power', 'Regulates interstate/foreign trade'],
    ['AMENDMENTS', 'Unanimous (13 of 13 states)', '2/3 Congress + 3/4 states']
  ];

  const rowSvg = rows.map((r, i) => {
    const y = 64 + i * 21;
    return [
      `<line x1="14" y1="${y + 6}" x2="446" y2="${y + 6}" stroke="${CRT.greenDim}" stroke-opacity="0.5" stroke-width="0.8"/>`,
      label(22, y, r[0], { fill: CRT.amber, size: 6.4 }),
      label(118, y, r[1], { fill: CRT.red, size: 6.2, weight: 'normal' }),
      label(284, y, r[2], { fill: CRT.cyan, size: 6.2, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 19, 'ARTICLES OF CONFEDERATION VS. U.S. CONSTITUTION (1781 → 1787)', { fill: CRT.green, size: 8.1 }),
    `<rect x="14" y="28" width="432" height="162" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<line x1="110" y1="28" x2="110" y2="190" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="276" y1="28" x2="276" y2="190" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="14" y1="47" x2="446" y2="47" stroke="${CRT.green}" stroke-opacity="0.5" stroke-width="1"/>`,
    label(62, 41, 'FEATURE', { fill: CRT.green, size: 7.0, anchor: 'middle' }),
    label(193, 41, 'ARTICLES (1781–1789)', { fill: CRT.red, size: 7.0, anchor: 'middle' }),
    label(361, 41, 'CONSTITUTION (1787)', { fill: CRT.cyan, size: 7.0, anchor: 'middle' }),
    rowSvg,
    `<rect x="14" y="196" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 211, 'SHAYS’S REBELLION (1786–87) EXPOSED THE ARTICLES’ FISCAL AND SECURITY WEAKNESSES.', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Side-by-side comparison of the Articles of Confederation and the U.S. Constitution', body, '0 0 460 230');
}

function renderCompromisesDiagram() {
  const body = [
    label(14, 19, 'CONSTITUTIONAL CONVENTION COMPROMISES (PHILADELPHIA, 1787)', { fill: CRT.green, size: 8.1 }),

    // Top row: Virginia + New Jersey -> Great Compromise
    `<rect x="14" y="30" width="128" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(78, 44, 'VIRGINIA PLAN', { fill: CRT.cyan, size: 7.2, anchor: 'middle' }),
    label(78, 56, 'Bicameral; representation', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(78, 66, 'based on state population', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="82" width="128" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(78, 96, 'NEW JERSEY PLAN', { fill: CRT.amber, size: 7.2, anchor: 'middle' }),
    label(78, 108, 'Unicameral; equal 1-vote', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(78, 118, 'representation per state', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),

    arrow(144, 52, 176, 72, CRT.cyan, 1.8),
    arrow(144, 104, 176, 84, CRT.amber, 1.8),

    `<rect x="178" y="38" width="268" height="80" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(312, 54, 'GREAT (CONNECTICUT) COMPROMISE', { fill: CRT.green, size: 7.6, anchor: 'middle' }),
    label(312, 69, '• HOUSE OF REPRESENTATIVES: apportioned by population', { fill: CRT.green, size: 6.1, anchor: 'middle', weight: 'normal' }),
    label(312, 82, '• SENATE: equal 2 senators per state (originally state legislatures)', { fill: CRT.green, size: 6.1, anchor: 'middle', weight: 'normal' }),
    label(312, 96, '• Revenue bills originate in House; Senate confirms treaties/judges', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' }),
    label(312, 109, 'Resolved large-state vs. small-state deadlock', { fill: CRT.cyan, size: 5.6, anchor: 'middle' }),

    // Bottom row: Three-Fifths, Electoral College, Commerce & Slave Trade
    `<rect x="14" y="136" width="140" height="80" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.2"/>`,
    label(84, 151, 'THREE-FIFTHS', { fill: CRT.red, size: 7.0, anchor: 'middle' }),
    label(84, 162, 'COMPROMISE', { fill: CRT.red, size: 7.0, anchor: 'middle' }),
    label(84, 177, 'Counted 3/5 of enslaved', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(84, 188, 'people for House seats', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(84, 199, '& direct taxes, boosting', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(84, 210, 'Southern political power', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),

    `<rect x="162" y="136" width="138" height="80" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(231, 151, 'ELECTORAL COLLEGE', { fill: CRT.amber, size: 7.0, anchor: 'middle' }),
    label(231, 166, 'Indirect presidential', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(231, 177, 'election via state', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(231, 188, 'electors = House + Senate', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(231, 199, 'seats; balanced big vs.', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(231, 210, 'small states & popular vote', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),

    `<rect x="308" y="136" width="138" height="80" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(377, 151, 'COMMERCE & SLAVE', { fill: CRT.cyan, size: 6.9, anchor: 'middle' }),
    label(377, 162, 'TRADE COMPROMISE', { fill: CRT.cyan, size: 6.9, anchor: 'middle' }),
    label(377, 177, 'Congress regulates trade', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(377, 188, '& tariffs, but barred', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(377, 199, 'export taxes and slave', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' }),
    label(377, 210, 'import bans until 1808', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Diagram of Constitutional Convention Compromises including Great Compromise, Three-Fifths Compromise, Electoral College, and Commerce and Slave Trade Compromise', body, '0 0 460 230');
}

function renderChecksBalancesCycle() {
  const body = [
    label(14, 19, 'SEPARATION OF POWERS & CHECKS AND BALANCES (FEDERALIST NO. 51)', { fill: CRT.green, size: 7.9 }),

    // Top node: Legislative (Congress)
    `<rect x="145" y="28" width="170" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
    label(230, 44, 'LEGISLATIVE (CONGRESS)', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(230, 56, 'Makes laws · Power of the purse', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' }),
    label(230, 66, 'Article I', { fill: CRT.cyan, size: 5.5, anchor: 'middle' }),

    // Bottom-left node: Executive (President)
    `<rect x="16" y="142" width="176" height="48" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(104, 158, 'EXECUTIVE (PRESIDENT)', { fill: CRT.amber, size: 7.4, anchor: 'middle' }),
    label(104, 170, 'Enforces laws · Commander-in-chief', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' }),
    label(104, 181, 'Article II', { fill: CRT.amber, size: 5.5, anchor: 'middle' }),

    // Bottom-right node: Judicial (Supreme Court)
    `<rect x="268" y="142" width="176" height="48" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(356, 158, 'JUDICIAL (SUPREME COURT)', { fill: CRT.green, size: 7.4, anchor: 'middle' }),
    label(356, 170, 'Interprets laws & Constitution', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' }),
    label(356, 181, 'Article III', { fill: CRT.green, size: 5.5, anchor: 'middle' }),

    // Congress <-> President arrows
    arrow(175, 74, 120, 140, CRT.cyan, 1.6),
    label(102, 102, 'Overrides veto (2/3)', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    label(98, 111, 'Impeaches · Confirms', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),

    arrow(138, 140, 192, 74, CRT.amber, 1.6),
    label(184, 120, 'Vetoes bills', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),

    // Congress <-> Judicial arrows
    arrow(285, 74, 340, 140, CRT.cyan, 1.6),
    label(360, 102, 'Confirms/impeaches', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    label(362, 111, 'judges · Sets court size', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),

    arrow(322, 140, 268, 74, CRT.green, 1.6),
    label(275, 120, 'Judicial review', { fill: CRT.green, size: 5.3, anchor: 'middle' }),

    // President <-> Judicial arrows
    arrow(194, 160, 266, 160, CRT.amber, 1.6),
    label(230, 155, 'Appoints judges', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),

    arrow(266, 174, 194, 174, CRT.green, 1.6),
    label(230, 185, 'Reviews exec. acts', { fill: CRT.green, size: 5.2, anchor: 'middle' }),

    `<rect x="14" y="198" width="432" height="22" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 212, '"AMBITION MUST BE MADE TO COUNTERACT AMBITION." — JAMES MADISON, FEDERALIST NO. 51', { fill: CRT.muted, size: 5.7, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Flow diagram of separation of powers and checks and balances among Congress, President, and Supreme Court', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// UNIT 2 — FEDERALISM & INTERGOVERNMENTAL RELATIONS
// ---------------------------------------------------------------------------

function renderPowersVennDiagram() {
  const body = [
    label(14, 19, 'CONSTITUTIONAL DIVISION OF POWERS · FEDERAL VS. STATE', { fill: CRT.green, size: 8.1 }),

    // Left circle: Exclusive / Enumerated Federal Powers
    `<circle cx="152" cy="110" r="76" fill="${CRT.cyan}" fill-opacity="0.07" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
    label(106, 48, 'EXCLUSIVE / ENUMERATED', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(106, 58, 'FEDERAL POWERS (ART. I)', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(88, 82, '• Coin money', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(88, 95, '• Declare war', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(88, 108, '• Foreign treaties', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(88, 121, '• Interstate commerce', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(88, 134, '• Maintain military', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(88, 147, '• Postal system', { fill: CRT.green, size: 5.9, weight: 'normal' }),

    // Right circle: Reserved State Powers
    `<circle cx="308" cy="110" r="76" fill="${CRT.amber}" fill-opacity="0.07" stroke="${CRT.amber}" stroke-width="1.5"/>`,
    label(354, 48, 'RESERVED STATE POWERS', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    label(354, 58, '(10TH AMENDMENT)', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(300, 82, '• Public schools', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(300, 95, '• Police & safety', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(300, 108, '• Driver & prof. licenses', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(300, 121, '• Intrastate trade', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(300, 134, '• Run elections', { fill: CRT.green, size: 5.9, weight: 'normal' }),
    label(300, 147, '• Local governments', { fill: CRT.green, size: 5.9, weight: 'normal' }),

    // Overlap: Concurrent Powers
    label(230, 78, 'CONCURRENT', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    label(230, 88, 'POWERS', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    label(230, 104, '• Levy taxes', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),
    label(230, 116, '• Borrow money', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),
    label(230, 128, '• Establish courts', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),
    label(230, 140, '• Enforce laws', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),
    label(230, 152, '• Build roads', { fill: CRT.cyan, size: 5.8, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="194" width="432" height="26" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 210, 'SUPREMACY CLAUSE (ART. VI): VALID FEDERAL LAW PREVAILS WHEN FEDERAL & STATE LAWS CONFLICT.', { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Venn diagram comparing Exclusive Federal Powers, Concurrent Powers, and Reserved State Powers', body, '0 0 460 230');
}

function renderFiscalFederalismScale() {
  const nodes = [
    {
      x: 14,
      title: 'UNFUNDED',
      sub: 'MANDATES',
      color: CRT.red,
      lines: ['Strict federal rules', 'with no new funding', '(e.g., ADA / Clean Air)', 'Highest federal control']
    },
    {
      x: 124,
      title: 'CATEGORICAL',
      sub: 'GRANTS',
      color: CRT.amber,
      lines: ['Narrowly targeted', 'funds + "strings', 'attached" (Medicaid,', '1984 Drinking Age Act)']
    },
    {
      x: 234,
      title: 'BLOCK',
      sub: 'GRANTS',
      color: CRT.green,
      lines: ['Broad policy funds', '(welfare, policing)', 'States choose specific', 'local implementation']
    },
    {
      x: 344,
      title: 'REVENUE',
      sub: 'SHARING',
      color: CRT.cyan,
      lines: ['General federal tax', 'transfers to states', 'Fewest conditions;', 'highest state autonomy']
    }
  ];

  const cards = nodes.map((n) => {
    const ls = n.lines.map((ln, idx) =>
      label(n.x + 51, 96 + idx * 14, ln, { fill: CRT.muted, size: 5.6, anchor: 'middle', weight: 'normal' })
    ).join('');
    return [
      `<rect x="${n.x}" y="58" width="102" height="96" rx="4" fill="${CRT.panel}" stroke="${n.color}" stroke-width="1.3"/>`,
      `<line x1="${n.x}" y1="84" x2="${n.x + 102}" y2="84" stroke="${n.color}" stroke-opacity="0.45" stroke-width="1"/>`,
      label(n.x + 51, 71, n.title, { fill: n.color, size: 6.7, anchor: 'middle' }),
      label(n.x + 51, 80, n.sub, { fill: n.color, size: 6.2, anchor: 'middle' }),
      ls
    ].join('');
  }).join('');

  const body = [
    label(14, 19, 'FISCAL FEDERALISM SPECTRUM · FEDERAL CONTROL VS. STATE AUTONOMY', { fill: CRT.green, size: 8.0 }),
    arrow(430, 38, 30, 38, CRT.red, 1.8),
    arrow(30, 48, 430, 48, CRT.cyan, 1.8),
    label(32, 33, '← MORE FEDERAL CONTROL', { fill: CRT.red, size: 5.8 }),
    label(428, 33, 'MORE STATE FLEXIBILITY →', { fill: CRT.cyan, size: 5.8, anchor: 'end' }),
    cards,
    `<rect x="14" y="164" width="432" height="54" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 180, 'CONDITIONAL GRANTS IN PRACTICE:', { fill: CRT.green, size: 6.6 }),
    label(24, 194, '• SOUTH DAKOTA v. DOLE (1987): UPHELD 1984 DRINKING AGE ACT HIGHWAY-FUND CONDITIONS.', { fill: CRT.muted, size: 5.7, weight: 'normal' }),
    label(24, 207, '• UNFUNDED MANDATES REFORM ACT (1995): CURBED UNPAID FEDERAL RULES ON STATES.', { fill: CRT.muted, size: 5.7, weight: 'normal' })
  ].join('');

  return frame('Spectrum diagram of fiscal federalism from Unfunded Mandates and Categorical Grants to Block Grants and Revenue Sharing', body, '0 0 460 230');
}

function renderScotusBalanceChart() {
  const body = [
    label(14, 19, 'SUPREME COURT & FEDERALISM · SHIFTING NATIONAL VS. STATE BALANCE', { fill: CRT.green, size: 7.9 }),

    // Left: McCulloch v. Maryland (1819) -> National Power
    `<rect x="14" y="32" width="206" height="134" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(117, 48, 'McCULLOCH v. MARYLAND (1819)', { fill: CRT.cyan, size: 7.2, anchor: 'middle' }),
    label(117, 60, '↗ EXPANDED FEDERAL POWER', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    `<line x1="24" y1="68" x2="210" y2="68" stroke="${CRT.cyan}" stroke-opacity="0.4" stroke-width="1"/>`,
    label(24, 83, '• Issue: Could Congress charter a', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(30, 94, 'national bank & could MD tax it?', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(24, 110, '• Necessary & Proper Clause:', { fill: CRT.cyan, size: 5.8 }),
    label(30, 121, 'Confirmed broad implied powers', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(24, 137, '• Supremacy Clause (Art. VI):', { fill: CRT.cyan, size: 5.8 }),
    label(30, 148, '"The power to tax involves the', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(30, 158, 'power to destroy" → MD tax void', { fill: CRT.muted, size: 5.8, weight: 'normal' }),

    // Right: U.S. v. Lopez (1995) -> State Power
    `<rect x="240" y="32" width="206" height="134" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(343, 48, 'UNITED STATES v. LOPEZ (1995)', { fill: CRT.amber, size: 7.2, anchor: 'middle' }),
    label(343, 60, '↙ RESTORED STATE LIMITS', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    `<line x1="250" y1="68" x2="436" y2="68" stroke="${CRT.amber}" stroke-opacity="0.4" stroke-width="1"/>`,
    label(250, 83, '• Issue: Gun-Free School Zones Act', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(256, 94, 'under the Commerce Clause', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(250, 110, '• Commerce Clause Limit:', { fill: CRT.amber, size: 5.8 }),
    label(256, 121, 'Carrying guns near schools is not', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(256, 132, 'an economic activity', { fill: CRT.muted, size: 5.8, weight: 'normal' }),
    label(250, 148, '• 10th Amendment Revival:', { fill: CRT.amber, size: 5.8 }),
    label(256, 158, 'Policing & schools remain state', { fill: CRT.muted, size: 5.8, weight: 'normal' }),

    // Bottom timeline bar
    `<rect x="14" y="176" width="432" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 192, 'KEY SHIFTING BENCHMARKS:', { fill: CRT.green, size: 6.3 }),
    label(24, 206, '1819 McCULLOCH (↗ FED)  →  1930s NEW DEAL / COMMERCE (↗ FED)  →  1995 LOPEZ (↙ STATE)', { fill: CRT.muted, size: 5.7, weight: 'normal' })
  ].join('');

  return frame('Comparison of McCulloch v. Maryland (1819) expanding federal implied power and United States v. Lopez (1995) limiting Commerce Clause reach', body, '0 0 460 230');
}

// ---------------------------------------------------------------------------
// UNIT 3 — THE THREE BRANCHES & BUREAUCRACY
// ---------------------------------------------------------------------------

function renderBillToLawFlowchart() {
  const body = [
    label(14, 18, 'HOW A BILL BECOMES A LAW · HOUSE & SENATE PATHWAYS', { fill: CRT.green, size: 8.1 }),

    // House path (top)
    `<rect x="14" y="28" width="96" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(62, 42, 'HOUSE BILL', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(62, 54, 'Introduced in House', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),
    arrow(112, 45, 130, 45, CRT.cyan, 1.5),

    `<rect x="132" y="28" width="102" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(183, 42, 'STANDING COMM.', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
    label(183, 54, 'Hearings & markup', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),
    arrow(236, 45, 254, 45, CRT.cyan, 1.5),

    `<rect x="256" y="28" width="96" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(304, 42, 'RULES COMM.', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),
    label(304, 54, 'Sets debate rules', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),
    arrow(354, 45, 372, 45, CRT.cyan, 1.5),

    `<rect x="374" y="28" width="72" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(410, 42, 'HOUSE VOTE', { fill: CRT.cyan, size: 6.2, anchor: 'middle' }),
    label(410, 54, 'Simple majority', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    // Senate path (middle)
    `<rect x="14" y="76" width="96" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(62, 90, 'SENATE BILL', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    label(62, 102, 'Introduced in Senate', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),
    arrow(112, 93, 130, 93, CRT.amber, 1.5),

    `<rect x="132" y="76" width="102" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(183, 90, 'STANDING COMM.', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    label(183, 102, 'Hearings & markup', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),
    arrow(236, 93, 254, 93, CRT.amber, 1.5),

    `<rect x="256" y="76" width="96" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(304, 90, 'FLOOR DEBATE', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    label(304, 102, 'Filibuster / 60 Cloture', { fill: CRT.muted, size: 5.2, anchor: 'middle', weight: 'normal' }),
    arrow(354, 93, 372, 93, CRT.amber, 1.5),

    `<rect x="374" y="76" width="72" height="34" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(410, 90, 'SENATE VOTE', { fill: CRT.amber, size: 6.1, anchor: 'middle' }),
    label(410, 102, 'Simple majority', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    // Merge into Conference Committee
    arrow(410, 64, 342, 128, CRT.cyan, 1.5),
    arrow(410, 112, 342, 128, CRT.amber, 1.5),

    `<rect x="190" y="124" width="150" height="36" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(265, 139, 'CONFERENCE COMMITTEE', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    label(265, 151, 'Resolves House–Senate differences', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    arrow(188, 142, 156, 142, CRT.green, 1.6),

    // Presidential Action
    `<rect x="14" y="124" width="140" height="36" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(84, 139, 'PRESIDENTIAL ACTION', { fill: CRT.green, size: 6.5, anchor: 'middle' }),
    label(84, 151, 'Sign · Veto · Pocket Veto', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="172" width="432" height="46" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 187, 'CONGRESSIONAL OVERRIDE & VETO POINTS:', { fill: CRT.green, size: 6.2 }),
    label(24, 200, '• Most bills die in standing committees; a discharge petition can force floor action in the House.', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 211, '• If the president vetoes a bill, Congress can override with a 2/3 vote in BOTH House and Senate.', { fill: CRT.muted, size: 5.4, weight: 'normal' })
  ].join('');

  return frame('Flowchart of how a bill becomes a law through House and Senate committees, floor votes, conference committee, and presidential action', body, '0 0 460 230');
}

function renderGerrymanderingGrid() {
  // 25-voter 5x5 block: 15 Cyan (60%), 10 Amber (40%)
  const drawGrid = (ox, oy, title, sub, borderCol, districts) => {
    const cells = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const isAmber = c < 2; // 10 Amber in left 2 cols, 15 Cyan in right 3 cols
        const fill = isAmber ? CRT.amber : CRT.cyan;
        const x = ox + c * 18;
        const y = oy + r * 18;
        cells.push(`<rect x="${x + 2}" y="${y + 2}" width="14" height="14" rx="2" fill="${fill}" fill-opacity="0.35" stroke="${fill}" stroke-width="1"/>`);
      }
    }
    const lines = districts.map((d) => `<path d="${d}" fill="none" stroke="${CRT.green}" stroke-width="1.8"/>`).join('');
    return [
      `<rect x="${ox - 6}" y="${oy - 28}" width="102" height="130" rx="4" fill="${CRT.panel}" stroke="${borderCol}" stroke-width="1.2"/>`,
      label(ox + 45, oy - 16, title, { fill: borderCol, size: 6.1, anchor: 'middle' }),
      label(ox + 45, oy - 6, sub, { fill: CRT.muted, size: 5.1, anchor: 'middle', weight: 'normal' }),
      cells.join(''),
      lines
    ].join('');
  };

  // Map 1: Fair/Proportional (vertical strips: 2 Amber, 3 Cyan)
  const map1 = drawGrid(26, 62, 'PROPORTIONAL', '3 CYAN · 2 AMBER', CRT.cyan, [
    'M 44 62 L 44 152', 'M 62 62 L 62 152', 'M 80 62 L 80 152', 'M 98 62 L 98 152'
  ]);
  // Map 2: Cracking (horizontal strips: each row is 3 Cyan + 2 Amber -> 5 Cyan, 0 Amber!)
  const map2 = drawGrid(179, 62, 'CRACKING', '5 CYAN · 0 AMBER', CRT.green, [
    'M 179 80 L 269 80', 'M 179 98 L 269 98', 'M 179 116 L 269 116', 'M 179 134 L 269 134'
  ]);
  // Map 3: Packing + Asymmetric split (pack 10 Amber? 2 districts of 5 Amber -> 2 Amber, 3 Cyan, or pack 5 Amber + split -> 3 Amber, 2 Cyan)
  const map3 = drawGrid(332, 62, 'PACK + CRACK', '3 AMBER · 2 CYAN', CRT.amber, [
    'M 350 62 L 350 152', 'M 368 62 L 368 152', 'M 386 62 L 386 152', 'M 404 62 L 404 152',
    'M 332 116 L 386 116', 'M 386 98 L 422 98'
  ]);

  const body = [
    label(14, 18, 'GERRYMANDERING · PACKING VS. CRACKING (SAME 25 VOTERS)', { fill: CRT.green, size: 8.1 }),
    label(14, 29, 'POPULATION: 15 CYAN (60%) · 10 AMBER (40%) → 5 DISTRICTS OF 5 VOTERS EACH', { fill: CRT.muted, size: 5.5, weight: 'normal' }),
    map1,
    map2,
    map3,
    `<rect x="14" y="172" width="432" height="46" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 187, 'PACKING: CONCENTRATING OPPOSITION VOTERS INTO FEW DISTRICTS SO THEY WIN BIG THERE.', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 199, 'CRACKING: SPLITTING OPPOSITION VOTERS ACROSS MANY DISTRICTS TO DILUTE THEIR VOTE.', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 211, 'SCOTUS: BAKER v. CARR (1962) "ONE PERSON, ONE VOTE" · SHAW v. RENO (1993) RACIAL LIMITS.', { fill: CRT.cyan, size: 5.3 })
  ].join('');

  return frame('Visual grid demonstrating how packing and cracking produce different district outcomes from the same 25 voters', body, '0 0 460 230');
}

function renderPresidentialPowersMatrix() {
  const rows = [
    ['LAWMAKING', 'Veto / Pocket veto · State of Union', 'Executive orders · Bully pulpit · Signing stmts'],
    ['MILITARY', 'Commander in Chief (Art. II)', 'War Powers Resolution (1973) · Drones/deployments'],
    ['DIPLOMACY', 'Treaties (2/3 Senate) · Ambassadors', 'Executive agreements (no Senate vote)'],
    ['PERSONNEL', 'Cabinet & judges (Senate confirm)', 'White House staff (EOP) · Executive privilege']
  ];
  const rSvg = rows.map((r, i) => {
    const y = 66 + i * 27;
    return [
      `<line x1="14" y1="${y + 12}" x2="446" y2="${y + 12}" stroke="${CRT.greenDim}" stroke-opacity="0.5" stroke-width="0.8"/>`,
      label(22, y, r[0], { fill: CRT.amber, size: 6.2 }),
      label(100, y, r[1], { fill: CRT.cyan, size: 5.6, weight: 'normal' }),
      label(272, y, r[2], { fill: CRT.green, size: 5.6, weight: 'normal' })
    ].join('');
  }).join('');

  const body = [
    label(14, 18, 'THE PRESIDENCY · FORMAL VS. INFORMAL POWERS & CHECKS', { fill: CRT.green, size: 8.1 }),
    `<rect x="14" y="28" width="432" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1.2"/>`,
    `<line x1="92" y1="28" x2="92" y2="170" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="264" y1="28" x2="264" y2="170" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    `<line x1="14" y1="48" x2="446" y2="48" stroke="${CRT.green}" stroke-opacity="0.5" stroke-width="1"/>`,
    label(53, 41, 'DOMAIN', { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
    label(178, 41, 'FORMAL (ART. II)', { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
    label(355, 41, 'INFORMAL / MODERN', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    rSvg,
    `<rect x="14" y="178" width="432" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 193, 'CONSTITUTIONAL CHECKS: Senate confirmation · 2/3 veto override · Power of the purse ·', { fill: CRT.muted, size: 5.5, weight: 'normal' }),
    label(24, 206, 'Impeachment · Judicial review · 22nd Amendment (2-term limit) · Federalist No. 70 debate.', { fill: CRT.muted, size: 5.5, weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of formal Article II presidential powers, informal modern powers, and constitutional checks', body, '0 0 460 230');
}

function renderFederalCourtPyramid() {
  const body = [
    label(14, 18, 'THE FEDERAL JUDICIARY · THREE-TIER COURT HIERARCHY', { fill: CRT.green, size: 8.1 }),

    // Top Tier: Supreme Court
    `<polygon points="230,28 156,74 304,74" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.5"/>`,
    label(230, 52, 'U.S. SUPREME COURT', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    label(230, 63, '9 Justices · Final Word', { fill: CRT.muted, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(318, 46, '• Writ of certiorari (Rule of 4)', { fill: CRT.cyan, size: 5.4, weight: 'normal' }),
    label(318, 57, '• Original & appellate jurisd.', { fill: CRT.cyan, size: 5.4, weight: 'normal' }),
    label(318, 68, '• Judicial review (Marbury)', { fill: CRT.cyan, size: 5.4, weight: 'normal' }),

    // Middle Tier: Courts of Appeals
    `<polygon points="148,82 312,82 356,124 104,124" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(230, 99, 'U.S. COURTS OF APPEALS (13 CIRCUITS)', { fill: CRT.green, size: 6.7, anchor: 'middle' }),
    label(230, 112, 'Appellate jurisdiction · 3-judge panels · No juries', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    // Bottom Tier: District Courts
    `<polygon points="96,132 364,132 412,174 48,174" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(230, 149, 'U.S. DISTRICT COURTS (94 TRIAL COURTS)', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
    label(230, 162, 'Original jurisdiction · Witnesses, evidence & juries', { fill: CRT.muted, size: 5.3, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="182" width="432" height="38" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 197, 'INDEPENDENCE & CHECKS: Article III life tenure ("good behavior") & stare decisis vs.', { fill: CRT.muted, size: 5.4, weight: 'normal' }),
    label(24, 210, 'presidential nomination, Senate confirmation, jurisdiction limits & constitutional amendments.', { fill: CRT.muted, size: 5.4, weight: 'normal' })
  ].join('');

  return frame('Three-tier pyramid of the federal court system from U.S. District Courts and Courts of Appeals to the U.S. Supreme Court', body, '0 0 460 230');
}

function renderIronTriangleDiagram() {
  const body = [
    label(14, 18, 'IRON TRIANGLES & ISSUE NETWORKS · BUREAUCRATIC POLICYMAKING', { fill: CRT.green, size: 8.0 }),

    // Top: Congressional Committee
    `<rect x="145" y="28" width="170" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(230, 44, 'CONGRESSIONAL COMMITTEES', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    label(230, 56, 'Appropriations · Oversight hearings', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),

    // Bottom Left: Bureaucratic Agency
    `<rect x="14" y="138" width="176" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(102, 155, 'BUREAUCRATIC AGENCY', { fill: CRT.green, size: 6.8, anchor: 'middle' }),
    label(102, 168, 'Rule-making · Enforcement', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),

    // Bottom Right: Interest Group
    `<rect x="270" y="138" width="176" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(358, 155, 'INTEREST GROUPS', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
    label(358, 168, 'Lobbying · PACs · Testimony', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' }),

    // Committee <-> Agency
    arrow(172, 70, 120, 136, CRT.cyan, 1.5),
    label(96, 98, 'Funding &', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    label(96, 107, 'jurisdiction', { fill: CRT.cyan, size: 5.3, anchor: 'middle' }),
    arrow(138, 136, 190, 70, CRT.green, 1.5),
    label(184, 114, 'Policy execution', { fill: CRT.green, size: 5.2, anchor: 'middle' }),

    // Committee <-> Interest Group
    arrow(288, 70, 340, 136, CRT.cyan, 1.5),
    label(278, 114, 'Friendly laws', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    arrow(322, 136, 270, 70, CRT.amber, 1.5),
    label(366, 98, 'Campaign support', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),
    label(366, 107, '& policy data', { fill: CRT.amber, size: 5.3, anchor: 'middle' }),

    // Agency <-> Interest Group
    arrow(192, 154, 268, 154, CRT.green, 1.5),
    label(230, 148, 'Favorable rules', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    arrow(268, 168, 192, 168, CRT.amber, 1.5),
    label(230, 179, 'Lobbying & data', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),

    `<rect x="14" y="190" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 208, 'ISSUE NETWORKS WIDEN THIS TRIANGLE TO MEDIA, ACADEMICS, THINK TANKS & COURTS.', { fill: CRT.muted, size: 5.5, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Iron triangle diagram showing mutual exchanges among congressional committees, bureaucratic agencies, and interest groups', body, '0 0 460 230');
}

function renderIncorporationBridge() {
  const body = [
    label(14, 18, 'SELECTIVE INCORPORATION · 14TH AMENDMENT DUE PROCESS BRIDGE', { fill: CRT.green, size: 8.0 }),

    // Left: Bill of Rights (1791)
    `<rect x="14" y="34" width="128" height="104" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(78, 52, 'BILL OF RIGHTS (1791)', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(78, 68, 'Originally limited ONLY', { fill: CRT.text, size: 5.5, anchor: 'middle', weight: 'normal' }),
    label(78, 79, 'the federal government', { fill: CRT.text, size: 5.5, anchor: 'middle', weight: 'normal' }),
    label(78, 93, '(Barron v. Baltimore, 1833)', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(78, 112, '1st · 2nd · 4th · 5th · 6th · 8th', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),
    label(78, 125, 'Fundamental liberties', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),

    // Arrow 1
    arrow(144, 86, 166, 86, CRT.amber, 1.8),

    // Center Bridge: 14th Amendment
    `<rect x="168" y="34" width="124" height="104" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.6"/>`,
    label(230, 52, '14TH AMENDMENT (1868)', { fill: CRT.amber, size: 6.4, anchor: 'middle' }),
    label(230, 67, 'DUE PROCESS CLAUSE', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(230, 82, '"...nor shall any State', { fill: CRT.text, size: 5.3, anchor: 'middle', weight: 'normal' }),
    label(230, 93, 'deprive any person of', { fill: CRT.text, size: 5.3, anchor: 'middle', weight: 'normal' }),
    label(230, 104, 'life, liberty, or property', { fill: CRT.text, size: 5.3, anchor: 'middle', weight: 'normal' }),
    label(230, 115, 'without due process..."', { fill: CRT.text, size: 5.3, anchor: 'middle', weight: 'normal' }),
    label(230, 129, 'Case-by-case SCOTUS bridge', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    // Arrow 2
    arrow(294, 86, 316, 86, CRT.green, 1.8),

    // Right: State & Local Governments
    `<rect x="318" y="34" width="128" height="104" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(382, 52, 'STATE & LOCAL LAWS', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(382, 68, 'Bound by fundamental', { fill: CRT.text, size: 5.5, anchor: 'middle', weight: 'normal' }),
    label(382, 79, 'Bill of Rights guarantees', { fill: CRT.text, size: 5.5, anchor: 'middle', weight: 'normal' }),
    label(382, 95, 'Gitlow (1925): 1st Amend.', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(382, 107, 'Gideon (1963): 6th Counsel', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(382, 119, 'McDonald (2010): 2nd Amend.', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),

    // Bottom Summary Box
    `<rect x="14" y="150" width="432" height="58" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(24, 166, 'SELECTIVE (NOT TOTAL) INCORPORATION:', { fill: CRT.cyan, size: 5.8 }),
    label(24, 180, '• Fundamental rights applied gradually through Supreme Court rulings (e.g., speech, press, religion, counsel, arms).', { fill: CRT.text, size: 5.3, weight: 'normal' }),
    label(24, 194, '• Not yet incorporated: 3rd Amendment (quartering) & 5th Amendment grand jury indictment in state courts.', { fill: CRT.muted, size: 5.3, weight: 'normal' })
  ].join('');

  return frame('Diagram of selective incorporation showing the 14th Amendment Due Process Clause applying the Bill of Rights to state and local governments', body, '0 0 460 220');
}

function renderFirstAmendmentClauses() {
  const body = [
    label(14, 18, 'FIRST AMENDMENT · RELIGION CLAUSES & SPEECH BOUNDARIES', { fill: CRT.green, size: 8.0 }),

    // Left panel: Religion Clauses
    `<rect x="14" y="30" width="210" height="178" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(119, 46, 'RELIGION: TWO DISTINCT CLAUSES', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),

    `<rect x="22" y="55" width="194" height="66" rx="3" fill="#08131b" stroke="${CRT.cyan}" stroke-width="0.9"/>`,
    label(30, 69, 'ESTABLISHMENT CLAUSE', { fill: CRT.cyan, size: 5.8 }),
    label(30, 81, 'Bars government from establishing or', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(30, 92, 'endorsing an official religion.', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(30, 106, 'Case: Engel v. Vitale (1962) — school prayer', { fill: CRT.amber, size: 5.0, weight: 'normal' }),

    `<rect x="22" y="129" width="194" height="68" rx="3" fill="#08131b" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(30, 143, 'FREE EXERCISE CLAUSE', { fill: CRT.green, size: 5.8 }),
    label(30, 155, 'Protects individuals\' right to practice', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(30, 166, 'faith unless outweighed by compelling interest.', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(30, 180, 'Case: Wisconsin v. Yoder (1972) — Amish schooling', { fill: CRT.amber, size: 5.0, weight: 'normal' }),

    // Right panel: Speech Boundaries
    `<rect x="236" y="30" width="210" height="178" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(341, 46, 'SPEECH: PROTECTED VS. LIMITED', { fill: CRT.amber, size: 6.3, anchor: 'middle' }),

    `<rect x="244" y="55" width="194" height="66" rx="3" fill="#08131b" stroke="${CRT.green}" stroke-width="0.9"/>`,
    label(252, 69, 'STRONGLY PROTECTED', { fill: CRT.green, size: 5.8 }),
    label(252, 81, '• Political dissent & symbolic speech', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(252, 92, '  (Tinker v. Des Moines, 1969)', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(252, 106, '• Press vs. prior restraint (NYT v. U.S., 1971)', { fill: CRT.text, size: 5.1, weight: 'normal' }),

    `<rect x="244" y="129" width="194" height="68" rx="3" fill="#08131b" stroke="${CRT.red}" stroke-width="0.9"/>`,
    label(252, 143, 'NARROWLY UNPROTECTED / LIMITED', { fill: CRT.red, size: 5.7 }),
    label(252, 155, '• Incitement to imminent lawless action', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(252, 166, '• True threats, defamation, obscenity', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(252, 180, '• Time, place & manner rules (content-neutral)', { fill: CRT.muted, size: 5.0, weight: 'normal' })
  ].join('');

  return frame('Comparison chart of First Amendment Establishment vs. Free Exercise Clauses and protected vs. unprotected speech', body, '0 0 460 220');
}

function renderAccusedRightsTimeline() {
  const body = [
    label(14, 18, 'RIGHTS OF THE ACCUSED · DUE PROCESS FROM SEARCH TO SENTENCING', { fill: CRT.green, size: 8.0 }),

    // Step 1: 4th Amendment
    `<rect x="14" y="34" width="98" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(63, 50, '1. SEARCH', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),
    label(63, 63, '4TH AMENDMENT', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(63, 80, 'Probable cause &', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(63, 91, 'warrant requirement', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(63, 108, 'Exclusionary rule', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(63, 120, 'bars illegally', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(63, 131, 'seized evidence', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(63, 145, '(Mapp v. Ohio)', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),

    arrow(114, 95, 126, 95, CRT.green, 1.5),

    // Step 2: 5th Amendment
    `<rect x="128" y="34" width="98" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(177, 50, '2. ARREST', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),
    label(177, 63, '5TH AMENDMENT', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(177, 80, 'No compelled', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(177, 91, 'self-incrimination', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(177, 108, 'Miranda warnings', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(177, 120, '+ no double', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(177, 131, 'jeopardy', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(177, 145, '(Miranda v. AZ)', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),

    arrow(228, 95, 240, 95, CRT.green, 1.5),

    // Step 3: 6th Amendment Counsel
    `<rect x="242" y="34" width="98" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(291, 50, '3. ATTORNEY', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),
    label(291, 63, '6TH AMENDMENT', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(291, 80, 'Right to legal', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(291, 91, 'counsel in felony', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(291, 108, 'State must provide', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(291, 120, 'public defender', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(291, 131, 'if indigent', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(291, 145, '(Gideon, 1963)', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),

    arrow(342, 95, 354, 95, CRT.green, 1.5),

    // Step 4: 6th & 8th Trial & Sentencing
    `<rect x="356" y="34" width="90" height="122" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(401, 50, '4. TRIAL', { fill: CRT.cyan, size: 6.3, anchor: 'middle' }),
    label(401, 63, '6TH & 8TH', { fill: CRT.amber, size: 5.4, anchor: 'middle' }),
    label(401, 80, 'Speedy, public', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(401, 91, 'jury trial (6th)', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(401, 108, 'No excessive bail', { fill: CRT.green, size: 5.2, anchor: 'middle' }),
    label(401, 120, 'or cruel & unusual', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(401, 131, 'punishment (8th)', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(401, 145, 'Due Process balance', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="168" width="432" height="38" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 184, 'CONSTITUTIONAL TENSION: PROTECTING INDIVIDUAL DUE PROCESS RIGHTS', { fill: CRT.amber, size: 5.7, anchor: 'middle' }),
    label(230, 197, 'VS. EMPOWERING POLICE & PROSECUTORS TO MAINTAIN PUBLIC SAFETY AND ORDER.', { fill: CRT.muted, size: 5.4, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Process timeline of rights of the accused across the 4th, 5th, 6th, and 8th Amendments', body, '0 0 460 218');
}

function renderLibertiesVsRightsMatrix() {
  const body = [
    label(14, 18, 'CIVIL LIBERTIES VS. CIVIL RIGHTS · CONSTITUTIONAL DISTINCTION', { fill: CRT.green, size: 8.0 }),

    // Left Column: Civil Liberties
    `<rect x="14" y="30" width="210" height="178" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(119, 48, 'CIVIL LIBERTIES', { fill: CRT.cyan, size: 7.0, anchor: 'middle' }),
    label(119, 61, 'FREEDOMS FROM GOVERNMENT', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(24, 80, '• Core Anchor: Bill of Rights + 14th', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(32, 92, 'Amendment Due Process Clause', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(24, 110, '• Question Asked: What may the', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(32, 122, 'government NOT do to individuals?', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(24, 140, '• Examples: Free speech, religion,', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(32, 152, 'press, bearing arms, privacy,', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(32, 164, 'unreasonable searches & counsel', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(24, 184, '• Cases: Tinker, Engel, Gideon, McDonald', { fill: CRT.cyan, size: 5.1 }),

    // Right Column: Civil Rights
    `<rect x="236" y="30" width="210" height="178" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(341, 48, 'CIVIL RIGHTS', { fill: CRT.green, size: 7.0, anchor: 'middle' }),
    label(341, 61, 'EQUAL PROTECTION BY GOVERNMENT', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(246, 80, '• Core Anchor: 14th Amendment Equal', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(254, 92, 'Protection Clause + Federal Statutes', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(246, 110, '• Question Asked: Must the government', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(254, 122, 'treat groups equally under law?', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(246, 140, '• Examples: School desegregation,', { fill: CRT.text, size: 5.4, weight: 'normal' }),
    label(254, 152, 'voting access, Title IX, ADA,', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(254, 164, 'marriage equality, admissions', { fill: CRT.muted, size: 5.1, weight: 'normal' }),
    label(246, 184, '• Laws/Cases: Brown, CRA 1964, VRA 1965', { fill: CRT.green, size: 5.1 })
  ].join('');

  return frame('Side-by-side matrix contrasting civil liberties as freedoms from government with civil rights as equal protection by government', body, '0 0 460 220');
}

function renderLinkageInstitutionsHub() {
  const body = [
    label(14, 18, 'LINKAGE INSTITUTIONS · CONNECTING CITIZENS TO POLICYMAKERS', { fill: CRT.green, size: 8.0 }),

    // Left: Citizens
    `<rect x="14" y="64" width="102" height="92" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(65, 86, 'CITIZENS &', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(65, 98, 'VOTERS', { fill: CRT.cyan, size: 6.4, anchor: 'middle' }),
    label(65, 116, 'Public opinion', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(65, 128, 'Protests & ballots', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(65, 140, 'Contributions', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),

    // Arrows Left <-> Center
    arrow(118, 96, 152, 60, CRT.cyan, 1.4),
    arrow(118, 106, 152, 92, CRT.green, 1.4),
    arrow(118, 114, 152, 128, CRT.amber, 1.4),
    arrow(118, 124, 152, 160, CRT.cyan, 1.4),

    // Center: 4 Linkage Institutions
    `<rect x="154" y="34" width="152" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(230, 48, '1. POLITICAL PARTIES', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(230, 59, 'Platforms · Candidates · Coalitions', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    `<rect x="154" y="72" width="152" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.2"/>`,
    label(230, 86, '2. INTEREST GROUPS', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(230, 97, 'Lobbying · PACs · Amicus briefs', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    `<rect x="154" y="110" width="152" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.2"/>`,
    label(230, 124, '3. ELECTIONS', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(230, 135, 'Primaries · General · Accountability', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    `<rect x="154" y="148" width="152" height="32" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.2"/>`,
    label(230, 162, '4. MASS & DIGITAL MEDIA', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(230, 173, 'Agenda setting · Watchdog role', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    // Arrows Center <-> Right
    arrow(308, 60, 342, 96, CRT.cyan, 1.4),
    arrow(308, 92, 342, 106, CRT.green, 1.4),
    arrow(308, 128, 342, 114, CRT.amber, 1.4),
    arrow(308, 160, 342, 124, CRT.cyan, 1.4),

    // Right: Government Policymakers
    `<rect x="344" y="64" width="102" height="92" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(395, 84, 'GOVERNMENT', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(395, 96, 'POLICYMAKERS', { fill: CRT.green, size: 6.4, anchor: 'middle' }),
    label(395, 114, 'Congress & Laws', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(395, 126, 'President & Agencies', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(395, 138, 'Federal Courts', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="190" width="432" height="24" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 205, 'TWO-WAY FLOW: CITIZEN DEMANDS SHAPE POLICY; GOVERNMENT OUTPUTS SHAPE PUBLIC OPINION.', { fill: CRT.muted, size: 5.2, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Hub diagram showing citizens connected to government policymakers through political parties, interest groups, elections, and media', body, '0 0 460 222');
}

function renderVotingModelsGrid() {
  const body = [
    label(14, 18, 'MODELS OF VOTING BEHAVIOR · HOW CITIZENS CHOOSE CANDIDATES', { fill: CRT.green, size: 8.0 }),

    // Top-Left: Rational Choice
    `<rect x="14" y="30" width="210" height="84" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(24, 46, '1. RATIONAL-CHOICE VOTING', { fill: CRT.cyan, size: 6.1 }),
    label(24, 61, '• Weighs personal & economic self-interest', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(24, 73, '• Compares candidate policies vs. own views', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(24, 86, '• Question: "Which platform benefits me', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(32, 97, 'and my household most?"', { fill: CRT.muted, size: 5.0, weight: 'normal' }),

    // Top-Right: Retrospective
    `<rect x="236" y="30" width="210" height="84" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(246, 46, '2. RETROSPECTIVE VOTING', { fill: CRT.amber, size: 6.1 }),
    label(246, 61, '• Looks backward at incumbent track record', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(246, 73, '• Rewards prosperity; punishes inflation/war', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(246, 86, '• Question: "Are we better off today than', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(254, 97, 'we were four years ago?"', { fill: CRT.muted, size: 5.0, weight: 'normal' }),

    // Bottom-Left: Prospective
    `<rect x="14" y="124" width="210" height="84" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(24, 140, '3. PROSPECTIVE VOTING', { fill: CRT.green, size: 6.1 }),
    label(24, 155, '• Looks forward at campaign promises & plans', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(24, 167, '• Predicts how candidates will govern ahead', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(24, 180, '• Question: "Whose vision and proposals', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(32, 191, 'will solve future problems?"', { fill: CRT.muted, size: 5.0, weight: 'normal' }),

    // Bottom-Right: Party-Line
    `<rect x="236" y="124" width="210" height="84" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(246, 140, '4. PARTY-LINE VOTING', { fill: CRT.cyan, size: 6.1 }),
    label(246, 155, '• Relies on party ID as an informational cue', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(246, 167, '• Straight-ticket vs. split-ticket ballots', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(246, 180, '• Question: "Which party\'s core values align', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(254, 191, 'with my long-term political identity?"', { fill: CRT.muted, size: 5.0, weight: 'normal' })
  ].join('');

  return frame('Four-quadrant comparison grid of rational-choice, retrospective, prospective, and party-line voting models', body, '0 0 460 220');
}

function renderElectoralCollegeFlow() {
  const body = [
    label(14, 18, 'PRESIDENTIAL ELECTION PATH · PRIMARIES TO 270 ELECTORAL VOTES', { fill: CRT.green, size: 8.0 }),

    // Stage 1: Primaries & Caucuses
    `<rect x="14" y="34" width="98" height="118" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(63, 50, '1. PRIMARIES', { fill: CRT.cyan, size: 6.1, anchor: 'middle' }),
    label(63, 62, '& CAUCUSES', { fill: CRT.cyan, size: 6.1, anchor: 'middle' }),
    label(63, 79, 'Open vs. closed', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(63, 90, 'state contests', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(63, 106, 'Front-loading &', { fill: CRT.amber, size: 5.1, anchor: 'middle' }),
    label(63, 117, 'Super Tuesday', { fill: CRT.amber, size: 5.1, anchor: 'middle' }),
    label(63, 134, 'Win pledged', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(63, 144, 'delegates', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(114, 93, 126, 93, CRT.green, 1.5),

    // Stage 2: National Convention
    `<rect x="128" y="34" width="98" height="118" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(177, 50, '2. NATIONAL', { fill: CRT.cyan, size: 6.1, anchor: 'middle' }),
    label(177, 62, 'CONVENTIONS', { fill: CRT.cyan, size: 6.1, anchor: 'middle' }),
    label(177, 79, 'Delegates formally', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(177, 90, 'nominate ticket', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(177, 106, 'Approve official', { fill: CRT.green, size: 5.1, anchor: 'middle' }),
    label(177, 117, 'party platform', { fill: CRT.green, size: 5.1, anchor: 'middle' }),
    label(177, 134, 'Launch fall', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(177, 144, 'general campaign', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(228, 93, 240, 93, CRT.green, 1.5),

    // Stage 3: General Election
    `<rect x="242" y="34" width="98" height="118" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(291, 50, '3. GENERAL', { fill: CRT.amber, size: 6.1, anchor: 'middle' }),
    label(291, 62, 'ELECTION', { fill: CRT.amber, size: 6.1, anchor: 'middle' }),
    label(291, 79, 'November popular', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(291, 90, 'vote by state', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(291, 106, '48 states:', { fill: CRT.amber, size: 5.1, anchor: 'middle' }),
    label(291, 117, 'winner-take-all', { fill: CRT.amber, size: 5.1, anchor: 'middle' }),
    label(291, 134, 'ME & NE split', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(291, 144, 'by district', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(342, 93, 354, 93, CRT.green, 1.5),

    // Stage 4: Electoral College
    `<rect x="356" y="34" width="90" height="118" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.5"/>`,
    label(401, 50, '4. ELECTORAL', { fill: CRT.green, size: 6.1, anchor: 'middle' }),
    label(401, 62, 'COLLEGE', { fill: CRT.green, size: 6.1, anchor: 'middle' }),
    label(401, 80, '538 TOTAL', { fill: CRT.text, size: 5.8, anchor: 'middle' }),
    label(401, 92, '(435 + 100 + 3 DC)', { fill: CRT.muted, size: 4.7, anchor: 'middle', weight: 'normal' }),
    label(401, 110, '270 TO WIN', { fill: CRT.amber, size: 6.2, anchor: 'middle' }),
    label(401, 126, 'No 270? House', { fill: CRT.muted, size: 4.8, anchor: 'middle', weight: 'normal' }),
    label(401, 137, 'decides (1 vote/state)', { fill: CRT.muted, size: 4.6, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="164" width="432" height="40" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 180, 'SWING-STATE EFFECT: WINNER-TAKE-ALL RULES CONCENTRATE CAMPAIGNS IN BATTLEGROUND STATES;', { fill: CRT.cyan, size: 5.1, anchor: 'middle' }),
    label(230, 193, 'POPULAR-VOTE WINNER CAN STILL LOSE ELECTORAL MAJORITY (1824, 1876, 1888, 2000, 2016).', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Flow graphic tracing presidential nominations from primaries and caucuses through national conventions and the general election to 270 Electoral College votes', body, '0 0 460 216');
}

function renderCampaignFinanceChart() {
  const body = [
    label(14, 18, 'CAMPAIGN FINANCE · CONTRIBUTIONS VS. INDEPENDENT SPENDING', { fill: CRT.green, size: 8.0 }),

    // Header Row
    `<rect x="14" y="28" width="432" height="22" rx="3" fill="#08131b" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(22, 42, 'CHANNEL', { fill: CRT.cyan, size: 5.6 }),
    label(138, 42, 'SPENDING LIMIT', { fill: CRT.cyan, size: 5.6 }),
    label(248, 42, 'COORDINATION', { fill: CRT.cyan, size: 5.6 }),
    label(346, 42, 'DONOR DISCLOSURE', { fill: CRT.cyan, size: 5.6 }),

    // Row 1: Direct Candidate
    `<rect x="14" y="54" width="432" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1"/>`,
    label(22, 69, 'DIRECT CANDIDATE', { fill: CRT.cyan, size: 5.5 }),
    label(22, 80, 'Individuals → Campaign', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(138, 72, 'Strictly capped', { fill: CRT.green, size: 5.3 }),
    label(248, 72, 'Given directly', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(346, 72, 'Full FEC disclosure', { fill: CRT.green, size: 5.2 }),

    // Row 2: Traditional PACs
    `<rect x="14" y="92" width="432" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1"/>`,
    label(22, 107, 'TRADITIONAL PACs', { fill: CRT.green, size: 5.5 }),
    label(22, 118, 'Hard-money committees', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(138, 110, 'Capped per race', { fill: CRT.green, size: 5.3 }),
    label(248, 110, 'Direct to candidates', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(346, 110, 'Full FEC disclosure', { fill: CRT.green, size: 5.2 }),

    // Row 3: Super PACs
    `<rect x="14" y="130" width="432" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1"/>`,
    label(22, 145, 'SUPER PACs (2010+)', { fill: CRT.amber, size: 5.5 }),
    label(22, 156, 'Citizens United / SpeechNow', { fill: CRT.muted, size: 4.7, weight: 'normal' }),
    label(138, 148, 'UNLIMITED', { fill: CRT.amber, size: 5.4 }),
    label(248, 148, 'Barred (independent)', { fill: CRT.amber, size: 5.2 }),
    label(346, 148, 'Disclosed to FEC', { fill: CRT.text, size: 5.2, weight: 'normal' }),

    // Row 4: Dark Money
    `<rect x="14" y="168" width="432" height="34" rx="3" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1"/>`,
    label(22, 183, 'DARK MONEY (501c4)', { fill: CRT.red, size: 5.5 }),
    label(22, 194, 'Issue advocacy nonprofits', { fill: CRT.muted, size: 4.8, weight: 'normal' }),
    label(138, 186, 'UNLIMITED', { fill: CRT.red, size: 5.4 }),
    label(248, 186, 'Barred (independent)', { fill: CRT.amber, size: 5.2 }),
    label(346, 186, 'Donors NOT public', { fill: CRT.red, size: 5.2 })
  ].join('');

  return frame('Comparison matrix of direct candidate contributions, traditional PACs, Super PACs, and dark money under Citizens United', body, '0 0 460 214');
}

function renderStateLocalHierarchy() {
  const body = [
    label(14, 18, 'STATE & LOCAL GOVERNMENT · TIERED AUTHORITY & SERVICES', { fill: CRT.green, size: 8.0 }),

    // Tier 1: State Government
    `<rect x="14" y="28" width="432" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(230, 44, 'STATE GOVERNMENT (STATE CONSTITUTIONS)', { fill: CRT.cyan, size: 6.5, anchor: 'middle' }),
    label(230, 57, 'Governor (Veto / Line-item veto) · State Legislature · State Supreme Court', { fill: CRT.text, size: 5.3, anchor: 'middle', weight: 'normal' }),
    label(230, 70, 'Grants local charters & home rule · Funds state aid, highways & universities', { fill: CRT.muted, size: 5.0, anchor: 'middle', weight: 'normal' }),

    arrow(140, 82, 140, 96, CRT.cyan, 1.4),
    arrow(320, 82, 320, 96, CRT.cyan, 1.4),

    // Tier 2: County Government
    `<rect x="14" y="98" width="432" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(230, 114, 'COUNTY GOVERNMENT (REGIONAL ADMINISTRATION)', { fill: CRT.amber, size: 6.3, anchor: 'middle' }),
    label(230, 127, 'County Commissioners · Sheriff · Courts · Public Health · Property Tax Assessment', { fill: CRT.text, size: 5.2, anchor: 'middle', weight: 'normal' }),
    label(230, 137, 'Serves rural areas & coordinates regional elections and records', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(110, 144, 110, 158, CRT.green, 1.4),
    arrow(350, 144, 350, 158, CRT.green, 1.4),

    // Tier 3 Left: Municipal Government
    `<rect x="14" y="160" width="210" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(119, 176, 'CITIES & TOWNS (MUNICIPAL)', { fill: CRT.green, size: 6.0, anchor: 'middle' }),
    label(119, 189, 'Mayor-Council vs. Council-Manager', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(119, 201, 'Zoning · Police · Fire · Water · Transit', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    // Tier 3 Right: School Boards & Special Districts
    `<rect x="236" y="160" width="210" height="52" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(341, 176, 'SCHOOL BOARDS & SPECIAL DISTRICTS', { fill: CRT.green, size: 6.0, anchor: 'middle' }),
    label(341, 189, 'Local K-12 budgets & curricula', { fill: CRT.text, size: 5.1, anchor: 'middle', weight: 'normal' }),
    label(341, 201, 'Property taxes vs. state equity aid', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Tiered diagram showing state government, county government, municipal cities and towns, and school boards/special districts', body, '0 0 460 222');
}

function renderDirectDemocracyTools() {
  const body = [
    label(14, 18, 'DIRECT DEMOCRACY IN THE STATES · CITIZEN LAWMAKING TOOLS', { fill: CRT.green, size: 8.0 }),

    // Col 1: Initiative
    `<rect x="14" y="32" width="138" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    label(83, 50, '1. INITIATIVE', { fill: CRT.cyan, size: 6.6, anchor: 'middle' }),
    label(83, 64, 'CITIZENS PROPOSE LAW', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(22, 82, '• Voters collect petition', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(28, 93, 'signatures to place a', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(28, 104, 'new bill or amendment', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(28, 115, 'directly on the ballot.', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(22, 134, '• Bypassess state', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(28, 145, 'legislature gridlock.', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(22, 162, '• Available in ~24 states', { fill: CRT.cyan, size: 5.0 }),

    // Col 2: Referendum
    `<rect x="161" y="32" width="138" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.4"/>`,
    label(230, 50, '2. REFERENDUM', { fill: CRT.green, size: 6.6, anchor: 'middle' }),
    label(230, 64, 'VOTERS APPROVE/REJECT', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(169, 82, '• Legislature refers a', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(175, 93, 'statute, bond, or', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(175, 104, 'amendment—or citizens', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(175, 115, 'petition to veto a law.', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(169, 134, '• Required in 49 states', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(175, 145, 'for state amendments.', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(169, 162, '• Direct voter check', { fill: CRT.green, size: 5.0 }),

    // Col 3: Recall
    `<rect x="308" y="32" width="138" height="142" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(377, 50, '3. RECALL', { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
    label(377, 64, 'VOTERS REMOVE OFFICIAL', { fill: CRT.amber, size: 5.2, anchor: 'middle' }),
    label(316, 82, '• Petition triggers a', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(322, 93, 'special election to', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(322, 104, 'remove an elected', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(322, 115, 'official mid-term.', { fill: CRT.text, size: 5.2, weight: 'normal' }),
    label(316, 134, '• Distinct from', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(322, 145, 'legislative impeachment.', { fill: CRT.muted, size: 5.0, weight: 'normal' }),
    label(316, 162, '• State & local only', { fill: CRT.amber, size: 5.0 }),

    `<rect x="14" y="182" width="432" height="30" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 200, 'DEBATE: EMPOWERS VOTERS DIRECTLY VS. WEAKENS REPRESENTATIVE FILTERING & MINORITY RIGHTS.', { fill: CRT.muted, size: 5.1, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Comparison matrix of state direct-democracy tools: initiative, referendum, and recall', body, '0 0 460 220');
}

function renderForeignPolicyToolkit() {
  const body = [
    label(14, 18, 'U.S. FOREIGN POLICY TOOLKIT · SOFT POWER TO HARD POWER', { fill: CRT.green, size: 8.0 }),

    // Spectrum Bar
    `<rect x="14" y="30" width="432" height="18" rx="3" fill="#08131b" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(30, 42, '◄ SOFT POWER (PERSUASION & ATTRACTION)', { fill: CRT.cyan, size: 5.4 }),
    label(430, 42, 'HARD POWER (COERCION & FORCE) ►', { fill: CRT.red, size: 5.4, anchor: 'end' }),

    // Card 1: Diplomacy & Aid
    `<rect x="14" y="56" width="102" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(65, 72, '1. DIPLOMACY', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(65, 83, '& FOREIGN AID', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(65, 100, 'State Dept. envoys', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(65, 111, 'Treaties & exec.', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(65, 122, 'agreements', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(65, 139, 'Humanitarian &', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(65, 150, 'development aid', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(118, 112, 126, 112, CRT.green, 1.3),

    // Card 2: Economic Sanctions
    `<rect x="128" y="56" width="102" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(179, 72, '2. ECONOMIC', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(179, 83, 'SANCTIONS', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(179, 100, 'Tariffs, asset freezes', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(179, 111, '& trade embargoes', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(179, 128, 'Pressures rivals', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(179, 139, 'without deploying', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(179, 150, 'U.S. troops', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(232, 112, 240, 112, CRT.amber, 1.3),

    // Card 3: Alliances & Intel
    `<rect x="242" y="56" width="102" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(293, 72, '3. ALLIANCES', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(293, 83, '& INTELLIGENCE', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(293, 100, 'NATO collective', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(293, 111, 'defense (Article 5)', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(293, 128, 'CIA & NSA', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(293, 139, 'intelligence &', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(293, 150, 'deterrence', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(346, 112, 354, 112, CRT.red, 1.3),

    // Card 4: Military Force
    `<rect x="356" y="56" width="90" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.red}" stroke-width="1.3"/>`,
    label(401, 72, '4. MILITARY', { fill: CRT.red, size: 5.8, anchor: 'middle' }),
    label(401, 83, 'FORCE', { fill: CRT.red, size: 5.8, anchor: 'middle' }),
    label(401, 100, 'Dept. of Defense', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(401, 111, 'armed forces', { fill: CRT.text, size: 5.0, anchor: 'middle', weight: 'normal' }),
    label(401, 128, 'President vs.', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(401, 139, 'War Powers', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(401, 150, 'oversight', { fill: CRT.muted, size: 4.9, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="178" width="432" height="32" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 197, 'STRATEGY DEBATES: INTERNATIONALISM & MULTILATERALISM VS. RESTRAINT & UNILATERALISM.', { fill: CRT.muted, size: 5.1, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Spectrum diagram of U.S. foreign policy tools from soft power diplomacy and aid to sanctions, alliances, and military force', body, '0 0 460 218');
}

function renderPublicPolicyCycle() {
  const body = [
    label(14, 18, 'THE PUBLIC POLICY CYCLE · HOW IDEAS BECOME GOVERNMENT ACTION', { fill: CRT.green, size: 8.0 }),

    // Step 1
    `<rect x="14" y="34" width="80" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(54, 52, '1. IDENTIFY', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(54, 63, 'PROBLEM', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(54, 82, 'Citizens, media,', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(54, 93, 'town halls &', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(54, 104, 'protests flag', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(54, 115, 'public issues', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(96, 91, 104, 91, CRT.green, 1.3),

    // Step 2
    `<rect x="106" y="34" width="80" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.cyan}" stroke-width="1.3"/>`,
    label(146, 52, '2. SET', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(146, 63, 'AGENDA', { fill: CRT.cyan, size: 5.8, anchor: 'middle' }),
    label(146, 82, 'Parties, groups &', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(146, 93, 'officials prioritize', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(146, 104, 'which issues get', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(146, 115, 'action first', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(188, 91, 196, 91, CRT.green, 1.3),

    // Step 3
    `<rect x="198" y="34" width="80" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.amber}" stroke-width="1.3"/>`,
    label(238, 52, '3. FORMULATE', { fill: CRT.amber, size: 5.6, anchor: 'middle' }),
    label(238, 63, '& ADOPT', { fill: CRT.amber, size: 5.8, anchor: 'middle' }),
    label(238, 82, 'Cost-benefit', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(238, 93, 'analysis; laws,', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(238, 104, 'budgets or', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(238, 115, 'initiatives pass', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(280, 91, 288, 91, CRT.green, 1.3),

    // Step 4
    `<rect x="290" y="34" width="80" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(330, 52, '4. IMPLEMENT', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    label(330, 63, 'POLICY', { fill: CRT.green, size: 5.8, anchor: 'middle' }),
    label(330, 82, 'Agencies write', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(330, 93, 'rules, invite', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(330, 104, 'public comment', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(330, 115, '& enforce law', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),

    arrow(372, 91, 380, 91, CRT.green, 1.3),

    // Step 5
    `<rect x="382" y="34" width="64" height="114" rx="4" fill="${CRT.panel}" stroke="${CRT.green}" stroke-width="1.3"/>`,
    label(414, 52, '5. EVALUATE', { fill: CRT.green, size: 5.4, anchor: 'middle' }),
    label(414, 63, '& REVISE', { fill: CRT.green, size: 5.6, anchor: 'middle' }),
    label(414, 82, 'Oversight,', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(414, 93, 'courts &', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(414, 104, 'voters judge', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),
    label(414, 115, 'outcomes', { fill: CRT.text, size: 4.9, anchor: 'middle', weight: 'normal' }),

    `<rect x="14" y="160" width="432" height="44" rx="4" fill="${CRT.panel}" stroke="${CRT.greenDim}" stroke-width="1"/>`,
    label(230, 177, 'FEEDBACK LOOP: EVALUATION FEEDS BACK INTO STEP 1 AS CITIZENS USE', { fill: CRT.cyan, size: 5.2, anchor: 'middle' }),
    label(230, 191, 'VOTING, PETITIONING, PUBLIC COMMENT, AND CIVIL DISOBEDIENCE TO REFORM POLICY.', { fill: CRT.muted, size: 5.1, anchor: 'middle', weight: 'normal' })
  ].join('');

  return frame('Five-stage public policy cycle diagram from problem identification and agenda setting to adoption, implementation, and evaluation', body, '0 0 460 214');
}

export const FIGURES = {
  'civ-g12-u1-democracy-models-matrix': {
    id: 'civ-g12-u1-democracy-models-matrix',
    title: 'Participatory vs. Pluralist vs. Elite Democracy',
    caption: 'Comparison matrix of the three models of representative democracy reflected in the U.S. Constitution and founding debates.',
    render: renderDemocracyModelsMatrix
  },
  'civ-g12-u1-articles-vs-constitution': {
    id: 'civ-g12-u1-articles-vs-constitution',
    title: 'Articles of Confederation vs. U.S. Constitution',
    caption: 'Side-by-side comparison of legislative, executive, judicial, taxing, commerce, and amendment powers under the 1781 Articles and 1787 Constitution.',
    render: renderArticlesVsConstitution
  },
  'civ-g12-u1-compromises-diagram': {
    id: 'civ-g12-u1-compromises-diagram',
    title: 'Constitutional Convention Compromises (1787)',
    caption: 'Flow diagram of the Great (Connecticut) Compromise, Three-Fifths Compromise, Electoral College, and Commerce & Slave Trade Compromise.',
    render: renderCompromisesDiagram
  },
  'civ-g12-u1-checks-balances-cycle': {
    id: 'civ-g12-u1-checks-balances-cycle',
    title: 'Checks & Balances Triangle',
    caption: 'Institutional checks connecting Congress (Article I), the President (Article II), and the Supreme Court (Article III).',
    render: renderChecksBalancesCycle
  },
  'civ-g12-u2-powers-venn-diagram': {
    id: 'civ-g12-u2-powers-venn-diagram',
    title: 'Exclusive, Concurrent & Reserved Powers',
    caption: 'Venn diagram distinguishing delegated federal powers, shared concurrent powers, and state powers reserved under the Tenth Amendment.',
    render: renderPowersVennDiagram
  },
  'civ-g12-u2-fiscal-federalism-scale': {
    id: 'civ-g12-u2-fiscal-federalism-scale',
    title: 'Fiscal Federalism Spectrum',
    caption: 'Spectrum from Unfunded Mandates and Categorical Grants (high federal control) to Block Grants and Revenue Sharing (high state flexibility).',
    render: renderFiscalFederalismScale
  },
  'civ-g12-u2-scotus-balance-chart': {
    id: 'civ-g12-u2-scotus-balance-chart',
    title: 'Supreme Court & Federal–State Balance',
    caption: 'Comparison of McCulloch v. Maryland (1819) expanding implied federal powers and United States v. Lopez (1995) checking Commerce Clause reach.',
    render: renderScotusBalanceChart
  },
  'civ-g12-u3-bill-to-law-flowchart': {
    id: 'civ-g12-u3-bill-to-law-flowchart',
    title: 'How a Bill Becomes a Law',
    caption: 'Flowchart tracing House and Senate committees, House Rules Committee, Senate filibuster/cloture, conference committee, and presidential veto/override.',
    render: renderBillToLawFlowchart
  },
  'civ-g12-u3-gerrymandering-grid': {
    id: 'civ-g12-u3-gerrymandering-grid',
    title: 'Gerrymandering: Packing vs. Cracking',
    caption: 'Visual grid showing how the same 25 voters can yield 3–2 proportional, 5–0 cracked, or 3–2 packed district outcomes.',
    render: renderGerrymanderingGrid
  },
  'civ-g12-u3-presidential-powers-matrix': {
    id: 'civ-g12-u3-presidential-powers-matrix',
    title: 'Presidential Powers: Formal vs. Informal',
    caption: 'Matrix comparing Article II formal powers, informal modern tools (executive orders, bully pulpit), and legislative/judicial checks.',
    render: renderPresidentialPowersMatrix
  },
  'civ-g12-u3-federal-court-pyramid': {
    id: 'civ-g12-u3-federal-court-pyramid',
    title: 'Federal Court Hierarchy',
    caption: 'Three-tier structure of U.S. District Courts (94), U.S. Courts of Appeals (13 circuits), and the U.S. Supreme Court.',
    render: renderFederalCourtPyramid
  },
  'civ-g12-u3-iron-triangle-diagram': {
    id: 'civ-g12-u3-iron-triangle-diagram',
    title: 'Iron Triangles & Issue Networks',
    caption: 'Diagram of mutual exchanges among bureaucratic agencies, congressional committees, and interest groups.',
    render: renderIronTriangleDiagram
  },
  'civ-g12-u4-incorporation-bridge': {
    id: 'civ-g12-u4-incorporation-bridge',
    title: 'Selective Incorporation Bridge (14th Amendment)',
    caption: 'Diagram showing how the Fourteenth Amendment Due Process Clause applied fundamental Bill of Rights protections to state and local governments.',
    render: renderIncorporationBridge
  },
  'civ-g12-u4-first-amendment-clauses': {
    id: 'civ-g12-u4-first-amendment-clauses',
    title: 'First Amendment: Religion Clauses & Speech Limits',
    caption: 'Comparison of the Establishment and Free Exercise Clauses alongside protected vs. narrowly unprotected speech.',
    render: renderFirstAmendmentClauses
  },
  'civ-g12-u4-accused-rights-timeline': {
    id: 'civ-g12-u4-accused-rights-timeline',
    title: 'Rights of the Accused Process Timeline',
    caption: 'Four-stage timeline tracing Fourth Amendment searches, Fifth Amendment Miranda rights, Sixth Amendment counsel, and Sixth/Eighth Amendment trial and sentencing protections.',
    render: renderAccusedRightsTimeline
  },
  'civ-g12-u4-liberties-vs-rights-matrix': {
    id: 'civ-g12-u4-liberties-vs-rights-matrix',
    title: 'Civil Liberties vs. Civil Rights Matrix',
    caption: 'Side-by-side comparison contrasting civil liberties (freedoms from government under the Bill of Rights) with civil rights (equal protection by government under the Fourteenth Amendment and federal statutes).',
    render: renderLibertiesVsRightsMatrix
  },
  'civ-g12-u5-linkage-institutions-hub': {
    id: 'civ-g12-u5-linkage-institutions-hub',
    title: 'Linkage Institutions Hub',
    caption: 'Diagram showing how political parties, interest groups, elections, and mass/digital media connect citizens to government policymakers.',
    render: renderLinkageInstitutionsHub
  },
  'civ-g12-u5-voting-models-grid': {
    id: 'civ-g12-u5-voting-models-grid',
    title: 'Models of Voting Behavior',
    caption: 'Four-quadrant grid comparing rational-choice, retrospective, prospective, and party-line voting.',
    render: renderVotingModelsGrid
  },
  'civ-g12-u5-electoral-college-flow': {
    id: 'civ-g12-u5-electoral-college-flow',
    title: 'From Primaries to 270 Electoral Votes',
    caption: 'Flowchart tracing primaries and caucuses, national conventions, general election winner-take-all rules, and the 538-member Electoral College.',
    render: renderElectoralCollegeFlow
  },
  'civ-g12-u5-campaign-finance-chart': {
    id: 'civ-g12-u5-campaign-finance-chart',
    title: 'Campaign Finance Channels',
    caption: 'Comparison matrix of capped direct candidate contributions, traditional PACs, unlimited Super PACs, and dark money nonprofits.',
    render: renderCampaignFinanceChart
  },
  'civ-g12-u6-state-local-hierarchy': {
    id: 'civ-g12-u6-state-local-hierarchy',
    title: 'State & Local Government Hierarchy',
    caption: 'Tiered diagram connecting state constitutions, governors, legislatures, and courts to county, municipal, and school-board governments.',
    render: renderStateLocalHierarchy
  },
  'civ-g12-u6-direct-democracy-tools': {
    id: 'civ-g12-u6-direct-democracy-tools',
    title: 'Direct Democracy in the States',
    caption: 'Comparison of initiative, referendum, and recall mechanisms used by voters in state and local governance.',
    render: renderDirectDemocracyTools
  },
  'civ-g12-u6-foreign-policy-toolkit': {
    id: 'civ-g12-u6-foreign-policy-toolkit',
    title: 'U.S. Foreign Policy Toolkit',
    caption: 'Spectrum from soft power (diplomacy, treaties, foreign aid) to hard power (sanctions, alliances, intelligence, and military force).',
    render: renderForeignPolicyToolkit
  },
  'civ-g12-u6-public-policy-cycle': {
    id: 'civ-g12-u6-public-policy-cycle',
    title: 'The Public Policy Cycle',
    caption: 'Five-stage cycle showing how citizens and institutions identify problems, set agendas, adopt laws, implement rules, and evaluate outcomes.',
    render: renderPublicPolicyCycle
  }
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function renderFigure(figureId, track = 'honors') {
  const figure = FIGURES[figureId];
  return figure ? figure.render(track) : '';
}

export default FIGURES;
