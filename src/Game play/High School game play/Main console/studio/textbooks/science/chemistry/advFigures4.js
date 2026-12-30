// advFigures4.js — Advanced Chemistry figures 37–48.
import { CRT, label, arrow, frame, axes, advBox, advCard, advDots, advLine, advPath } from './advFigureKit.js';

function renderAdvKpKc() {
  const body = [
    label(14, 18, 'K_c, K_p & MANIPULATING K', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 34, 160, 56, CRT.cyan, 0.06),
    label(24, 52, 'K_p = K_c (RT)^Δn', { fill: CRT.cyan, size: 9 }),
    label(24, 68, 'Δn = mol gas products − reactants', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(24, 82, 'R = 0.0821 L·atm/(mol·K)', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    advCard(188, 34, 156, 56, 'Q vs K', ['Q < K shifts right', 'Q > K shifts left', 'Q = K at equilibrium'], CRT.green),
    advCard(14, 104, 160, 56, 'REVERSE REACTION', ['K_reverse = 1 / K_forward', 'flip the equilibrium expression'], CRT.amber),
    advCard(188, 104, 156, 56, 'ADD REACTIONS', ['K_overall = K₁ × K₂', 'multiply by n → K^n'], CRT.red),
    label(14, 184, 'Heterogeneous equilibria omit pure solids and pure liquids.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 196, 'Le Châtelier predicts how Q moves back toward K.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Equilibrium constant conversions and rules for manipulating K values', body);
}

function renderAdvIceTable() {
  const rows = [
    ['I', '0.10', '0', '0'],
    ['C', '−x', '+x', '+x'],
    ['E', '0.10 − x', 'x', 'x']
  ];
  const body = [
    label(14, 18, 'ICE TABLE: HA ⇌ H⁺ + A⁻', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 30, 202, 18, CRT.cyan, 0.1),
    label(24, 43, '', { fill: CRT.cyan, size: 7 }),
    label(68, 43, 'HA', { fill: CRT.cyan, size: 7.4 }),
    label(132, 43, 'H⁺', { fill: CRT.cyan, size: 7.4 }),
    label(184, 43, 'A⁻', { fill: CRT.cyan, size: 7.4 }),
    ...rows.map((r, i) => {
      const y = 52 + i * 30;
      const color = i === 1 ? CRT.amber : i === 2 ? CRT.green : CRT.greenDim;
      return advBox(14, y, 202, 26, color, 0.06)
        + label(26, y + 17, r[0], { fill: color, size: 8 })
        + label(78, y + 17, r[1], { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' })
        + label(138, y + 17, r[2], { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' })
        + label(188, y + 17, r[3], { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' });
    }),
    advCard(230, 30, 116, 54, 'K EXPRESSION', ['K_a = x² / (0.10 − x)', '≈ x² / 0.10'], CRT.cyan),
    advCard(230, 94, 116, 54, '5% CHECK', ['x < 5% of 0.10', 'else use quadratic'], CRT.amber),
    label(14, 162, 'Change row follows stoichiometry; equilibrium row adds initial and change.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 186, 'If the 5% approximation fails, solve the full quadratic equation.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('ICE table for a weak acid equilibrium with approximation check', body);
}

function renderAdvKspPrecip() {
  const body = [
    label(14, 18, 'K_sp & PRECIPITATION PREDICTION', { fill: CRT.cyan, size: 9.5 }),
    advPath('M 26 62 L 26 146 L 132 146 L 132 62', CRT.cyan, 1.8),
    advDots(5, 44, 86, 3, 24, 18, 4, CRT.cyan),
    advDots(6, 48, 128, 4, 16, 8, 4, CRT.green),
    label(78, 162, 'AgCl(s) ⇌ Ag⁺ + Cl⁻', { fill: CRT.green, size: 7, anchor: 'middle' }),
    advCard(158, 34, 186, 50, 'K_sp', ['K_sp = [Ag⁺][Cl⁻]', 's = √K_sp for 1:1 salt'], CRT.cyan),
    advCard(158, 92, 186, 50, 'Q_sp vs K_sp', ['Q > K: precipitate forms', 'Q < K: solid dissolves; Q = K: saturated'], CRT.amber),
    label(14, 184, 'Ion product Q_sp uses current concentrations; compare it with K_sp to predict precipitation.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Solubility product equilibrium and precipitation prediction using Q and Ksp', body);
}

function renderAdvCommonIon() {
  const body = [
    label(14, 18, 'COMMON ION EFFECT', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 34, 156, 112, CRT.cyan, 0.04),
    advBox(190, 34, 156, 112, CRT.green, 0.04),
    label(92, 52, 'PURE WATER', { fill: CRT.cyan, size: 7.6, anchor: 'middle' }),
    label(268, 52, '0.10 M NaCl', { fill: CRT.green, size: 7.6, anchor: 'middle' }),
    advDots(4, 56, 94, 2, 30, 24, 5, CRT.cyan),
    advDots(8, 214, 88, 3, 20, 18, 4, CRT.green),
    label(92, 126, 's = √K_sp', { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' }),
    label(268, 126, 's ≈ K_sp / 0.10', { fill: CRT.muted, size: 7, anchor: 'middle', weight: 'normal' }),
    label(92, 140, 'higher solubility', { fill: CRT.cyan, size: 6.6, anchor: 'middle', weight: 'normal' }),
    label(268, 140, 'much lower solubility', { fill: CRT.green, size: 6.6, anchor: 'middle', weight: 'normal' }),
    label(14, 164, 'Added Cl⁻ shifts AgCl(s) ⇌ Ag⁺ + Cl⁻ to the left, lowering [Ag⁺].', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 186, 'Basic anions become more soluble in acid because H⁺ removes the anion.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Common ion effect comparing silver chloride solubility in water and sodium chloride solution', body);
}

function renderAdvAutoionizationIce() {
  const body = [
    label(14, 18, 'AUTOIONIZATION & WEAK ACID pH', { fill: CRT.cyan, size: 9.2 }),
    advBox(14, 32, 154, 58, CRT.cyan, 0.06),
    label(24, 50, 'H₂O ⇌ H⁺ + OH⁻', { fill: CRT.cyan, size: 8 }),
    label(24, 66, 'K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴', { fill: CRT.muted, size: 6.7, weight: 'normal' }),
    label(24, 80, 'at 25 °C', { fill: CRT.muted, size: 6.7, weight: 'normal' }),
    advBox(184, 32, 160, 58, CRT.green, 0.06),
    label(194, 50, 'HA ⇌ H⁺ + A⁻', { fill: CRT.green, size: 8 }),
    label(194, 66, 'K_a = [H⁺][A⁻] / [HA]', { fill: CRT.muted, size: 6.7, weight: 'normal' }),
    label(194, 80, 'pH = −log[H⁺]', { fill: CRT.muted, size: 6.7, weight: 'normal' }),
    advBox(14, 100, 330, 44, CRT.amber, 0.05),
    label(24, 118, 'Weak acid ICE: x = [H⁺] = √(K_a × [HA]₀)', { fill: CRT.amber, size: 7.8 }),
    label(24, 134, 'Strong acid: [H⁺] = [acid]₀; strong base: [OH⁻] = [base]₀', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 166, 'K_a × K_b = K_w and pK_a + pK_b = 14 for a conjugate pair.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 186, 'Percent ionization = [H⁺]_eq / [HA]₀ × 100%.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Water autoionization, weak acid ICE setup, and pH relationships', body);
}

function renderAdvAcidStrength() {
  const body = [
    label(14, 18, 'SALT HYDROLYSIS & ACID STRENGTH', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 32, 104, 50, 'NH₄Cl', ['cation weak acid', 'solution acidic'], CRT.red),
    advCard(126, 32, 104, 50, 'NaF', ['anion weak base', 'solution basic'], CRT.cyan),
    advCard(238, 32, 106, 50, 'NaCl', ['strong + strong', 'neutral'], CRT.green),
    advBox(14, 96, 330, 48, CRT.amber, 0.05),
    label(24, 114, 'OXYACID STRENGTH rises with more O atoms:', { fill: CRT.amber, size: 7.4 }),
    label(24, 132, 'HClO < HClO₂ < HClO₃ < HClO₄ (more electron-withdrawing O weakens O–H)', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    advBox(14, 150, 330, 24, CRT.green, 0.05),
    label(24, 166, 'Polyprotic acid: H₂SO₄ → H⁺ + HSO₄⁻ → 2H⁺ + SO₄²⁻ (K_a1 > K_a2)', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 190, 'Strong acid/base ions do not hydrolyze; weak conjugate ions do.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Salt hydrolysis rules and trends in oxyacid and polyprotic acid strength', body);
}

function renderAdvBufferZone() {
  const body = [
    label(14, 18, 'BUFFERS & HENDERSON-HASSELBALCH', { fill: CRT.cyan, size: 9.2 }),
    axes(44, 158, 332, 34, 'volume of base', 'pH'),
    advPath('M 54 132 C 86 128, 112 122, 136 112 C 164 100, 188 72, 204 52 C 222 40, 276 42, 314 42', CRT.green, 2.2),
    advBox(82, 104, 86, 22, CRT.cyan, 0.18),
    label(125, 100, 'buffer region', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    advLine(172, 36, 172, 158, CRT.amber, 1.2, '4 3'),
    `<circle cx="172" cy="84" r="3.4" fill="${CRT.amber}"/>`,
    label(176, 78, 'half-eq: pH = pK_a', { fill: CRT.amber, size: 6.8 }),
    advCard(14, 166, 332, 22, '', [], CRT.green),
    label(22, 181, 'pH = pK_a + log([A⁻]/[HA]); max buffer capacity when [A⁻] ≈ [HA].', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 196, 'Buffer resists pH change by neutralizing added acid or base.', { fill: CRT.muted, size: 6.7, weight: 'normal' })
  ].join('');
  return frame('Buffer region on a titration curve and Henderson-Hasselbalch equation', body);
}

function renderAdvWeakTitration() {
  const body = [
    label(14, 18, 'WEAK ACID–STRONG BASE TITRATION', { fill: CRT.cyan, size: 9.2 }),
    axes(44, 158, 332, 34, 'volume of NaOH', 'pH'),
    advPath('M 54 136 C 92 132, 128 126, 156 116 C 176 104, 188 58, 210 48 C 242 38, 286 40, 316 38', CRT.green, 2.2),
    advLine(156, 38, 156, 158, CRT.amber, 1.2, '4 3'),
    `<circle cx="156" cy="116" r="3.2" fill="${CRT.amber}"/>`,
    label(160, 120, 'half-eq pH = pK_a', { fill: CRT.amber, size: 6.6 }),
    advLine(207, 38, 207, 158, CRT.red, 1.2, '4 3'),
    label(211, 56, 'equivalence (pH > 7)', { fill: CRT.red, size: 6.6 }),
    label(64, 120, 'buffer region', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 184, 'Weak acid curve starts higher than strong acid and has a buffer region before the steep rise.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Weak acid-strong base titration curve with half-equivalence and equivalence points', body);
}

function renderAdvCellNotation() {
  const body = [
    label(14, 18, 'CELL NOTATION & STANDARD POTENTIAL', { fill: CRT.cyan, size: 9.2 }),
    advBox(14, 34, 332, 32, CRT.amber, 0.06),
    label(180, 54, 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', { fill: CRT.amber, size: 9.5, anchor: 'middle' }),
    advBox(26, 78, 134, 62, CRT.cyan, 0.05),
    advBox(200, 78, 134, 62, CRT.green, 0.05),
    label(34, 94, 'ANODE (−)', { fill: CRT.cyan, size: 7.4 }),
    label(34, 110, 'Zn → Zn²⁺ + 2e⁻', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(34, 126, 'oxidation', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(208, 94, 'CATHODE (+)', { fill: CRT.green, size: 7.4 }),
    label(208, 110, 'Cu²⁺ + 2e⁻ → Cu', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(208, 126, 'reduction', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    arrow(160, 108, 200, 108, CRT.amber, 2),
    label(180, 100, 'e⁻', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(14, 162, 'E°_cell = E°_cathode − E°_anode; ΔG° = −nFE°_cell; ΔG = −nFE_cell.', { fill: CRT.green, size: 7.2 }),
    label(14, 176, 'E°_cell = (RT/nF) ln K links standard potential to equilibrium.', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 192, 'Nernst: E_cell = E°_cell − (0.0592 V/n) log Q at 25 °C.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Galvanic cell line notation with anode, cathode, and standard potential equations', body);
}

function renderAdvElectrolysis() {
  const body = [
    label(14, 18, 'ELECTROLYTIC CELL & FARADAY’S LAW', { fill: CRT.cyan, size: 9.2 }),
    advBox(24, 50, 92, 96, CRT.cyan, 0.05),
    advBox(244, 50, 92, 96, CRT.green, 0.05),
    advBox(56, 62, 16, 62, CRT.red, 0.3),
    advBox(288, 62, 16, 62, CRT.cyan, 0.3),
    label(70, 46, 'ANODE (+)', { fill: CRT.red, size: 7, anchor: 'middle' }),
    label(300, 46, 'CATHODE (−)', { fill: CRT.cyan, size: 7, anchor: 'middle' }),
    label(70, 140, 'oxidation', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
    label(300, 140, 'reduction', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
    advPath('M 70 62 L 70 28 L 286 28 L 286 62', CRT.amber, 1.8),
    `<rect x="168" y="20" width="28" height="16" rx="2" fill="${CRT.amber}" fill-opacity="0.3" stroke="${CRT.amber}" stroke-width="1.4"/>`,
    label(182, 32, 'DC', { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
    label(180, 168, 'external power forces nonspontaneous reaction', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' }),
    advCard(14, 176, 332, 22, '', [], CRT.green),
    label(22, 191, 'q = I t; mol e⁻ = q / F; mass deposited uses half-reaction mole ratio (F = 96,485 C/mol e⁻).', { fill: CRT.green, size: 6.7 })
  ].join('');
  return frame('Electrolytic cell with DC source, anode, cathode, and Faraday electrolysis equations', body);
}

function renderAdvBandStability() {
  const body = [
    label(14, 18, 'BAND OF STABILITY & NUCLEAR DECAY', { fill: CRT.cyan, size: 9.2 }),
    axes(50, 156, 196, 34, 'Z (protons)', 'N (neutrons)'),
    advPath('M 58 148 C 88 128, 126 82, 184 44', CRT.green, 2.2),
    advPath('M 58 148 C 96 140, 140 108, 184 70', CRT.cyan, 2.2),
    label(142, 42, 'stable band', { fill: CRT.green, size: 6.8 }),
    label(146, 86, 'beta⁻ decay', { fill: CRT.cyan, size: 6.6 }),
    label(58, 128, 'alpha / heavy', { fill: CRT.red, size: 6.6 }),
    advCard(212, 34, 134, 52, 'DECAY MODES', ['alpha: ⁴He loss', 'beta⁻: n → p + e⁻', 'positron / EC for proton-rich'], CRT.amber),
    advCard(212, 96, 134, 52, 'FIRST-ORDER DECAY', ['N = N₀ e^(−kt)', 't₁/₂ = 0.693 / k'], CRT.green),
    label(14, 186, 'Nuclei outside the band are unstable and decay toward it.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Band of nuclear stability with decay modes and first-order half-life equations', body);
}

function renderAdvNuclearBinding() {
  const body = [
    label(14, 18, 'MASS DEFECT & BINDING ENERGY', { fill: CRT.cyan, size: 9.2 }),
    axes(50, 156, 330, 38, 'mass number A', 'BE per nucleon'),
    advPath('M 58 142 C 92 80, 128 48, 176 44 C 230 40, 286 72, 318 96', CRT.green, 2.2),
    advLine(176, 44, 176, 156, CRT.amber, 1.2, '4 3'),
    `<circle cx="176" cy="44" r="3.6" fill="${CRT.amber}"/>`,
    label(182, 36, 'Fe-56 peak', { fill: CRT.amber, size: 6.8 }),
    label(70, 120, 'fusion', { fill: CRT.cyan, size: 6.8 }),
    label(266, 112, 'fission', { fill: CRT.red, size: 6.8 }),
    arrow(98, 92, 148, 60, CRT.cyan, 1.6),
    arrow(292, 92, 224, 58, CRT.red, 1.6),
    advCard(14, 166, 332, 30, '', [], CRT.green),
    label(22, 179, 'E = Δmc²; 1 amu ≈ 931.5 MeV; BE per nucleon = BE / A', { fill: CRT.green, size: 7 }),
    label(14, 196, 'More binding energy per nucleon means a more stable nucleus.', { fill: CRT.muted, size: 6.7, weight: 'normal' })
  ].join('');
  return frame('Binding energy per nucleon curve peaking at iron-56 with fission and fusion arrows', body);
}

export default {
  'chem-adv-kp-kc': { title: 'K_c, K_p & K Rules', caption: 'Convert Kc to Kp with Δn and apply rules for reversing or adding reactions.', render: renderAdvKpKc },
  'chem-adv-ice-table': { title: 'ICE Table', caption: 'ICE table for weak acid equilibrium with K expression and 5% check.', render: renderAdvIceTable },
  'chem-adv-ksp-precip': { title: 'K_sp & Precipitation', caption: 'Compare ion product Qsp with Ksp to predict precipitation.', render: renderAdvKspPrecip },
  'chem-adv-common-ion': { title: 'Common Ion Effect', caption: 'Added common ion shifts solubility equilibrium left and lowers solubility.', render: renderAdvCommonIon },
  'chem-adv-autoionization-ice': { title: 'Autoionization & Weak Acid', caption: 'Water autoionization, weak acid ICE setup, and pH relationships.', render: renderAdvAutoionizationIce },
  'chem-adv-acid-strength': { title: 'Acid Strength & Hydrolysis', caption: 'Salt hydrolysis rules plus oxyacid and polyprotic acid strength trends.', render: renderAdvAcidStrength },
  'chem-adv-buffer-zone': { title: 'Buffer Zone', caption: 'Titration buffer region and Henderson-Hasselbalch equation.', render: renderAdvBufferZone },
  'chem-adv-weak-titration': { title: 'Weak Titration', caption: 'Weak acid-strong base titration curve with half-equivalence and equivalence points.', render: renderAdvWeakTitration },
  'chem-adv-cell-notation': { title: 'Cell Notation', caption: 'Galvanic cell line notation with anode, cathode, and standard potential relations.', render: renderAdvCellNotation },
  'chem-adv-electrolysis': { title: 'Electrolysis', caption: 'Electrolytic cell with DC source, anode, cathode, and Faraday law equations.', render: renderAdvElectrolysis },
  'chem-adv-band-stability': { title: 'Band Stability', caption: 'Band of nuclear stability with decay modes and first-order decay equations.', render: renderAdvBandStability },
  'chem-adv-nuclear-binding': { title: 'Nuclear Binding', caption: 'Binding energy per nucleon curve peaks at iron-56; mass defect converts to energy.', render: renderAdvNuclearBinding }
};
