// advFigures3.js — Advanced Chemistry figures 25–36.
import { CRT, label, arrow, frame, axes, advBox, advCard, advDots, advLine, advPath } from './advFigureKit.js';

function renderAdvHydrationShells() {
  const water = (cx, cy, angle) => {
    const rad = (angle * Math.PI) / 180;
    const x = cx + Math.cos(rad) * 14;
    const y = cy + Math.sin(rad) * 14;
    return `<circle cx="${cx}" cy="${cy}" r="3" fill="${CRT.red}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${CRT.cyan}"/>`;
  };
  const body = [
    label(14, 18, 'DISSOLVING & HYDRATION SHELLS', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 34, 150, 104, CRT.cyan, 0.04),
    advBox(196, 34, 150, 104, CRT.green, 0.04),
    `<circle cx="88" cy="84" r="16" fill="${CRT.cyan}" fill-opacity="0.2" stroke="${CRT.cyan}" stroke-width="1.6"/>`,
    label(88, 88, 'Na⁺', { fill: CRT.cyan, size: 9, anchor: 'middle' }),
    ...Array.from({ length: 4 }, (_, i) => water(88 + Math.cos(i * 1.57) * 30, 84 + Math.sin(i * 1.57) * 30, i * 90 + 90)).join(''),
    label(88, 152, 'cation shell', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    `<circle cx="270" cy="84" r="18" fill="${CRT.green}" fill-opacity="0.2" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(270, 88, 'Cl⁻', { fill: CRT.green, size: 9, anchor: 'middle' }),
    ...Array.from({ length: 4 }, (_, i) => water(270 + Math.cos(i * 1.57) * 32, 84 + Math.sin(i * 1.57) * 32, i * 90)).join(''),
    label(270, 152, 'anion shell', { fill: CRT.green, size: 6.8, anchor: 'middle' }),
    label(14, 164, 'ΔH_soln = ΔH_lattice (endothermic) + ΔH_hydration (exothermic)', { fill: CRT.green, size: 7.4 }),
    label(14, 184, 'Like dissolves like; ion-dipole attractions stabilize ions in water.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Dissolving sodium chloride and forming hydration shells around ions', body);
}

function renderAdvBeersLaw() {
  const body = [
    label(14, 18, 'BEER-LAMBERT LAW: A = εbc', { fill: CRT.cyan, size: 9.5 }),
    advBox(24, 44, 122, 54, CRT.panel, 0.3),
    advBox(34, 52, 102, 38, CRT.cyan, 0.08),
    advLine(14, 72, 34, 72, CRT.amber, 2),
    advLine(136, 72, 158, 72, CRT.amber, 2),
    arrow(14, 72, 46, 72, CRT.amber, 2),
    label(62, 72, 'I₀ → I', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    label(52, 116, 'path length b (cm)', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    axes(44, 158, 190, 100, 'concentration c', 'A'),
    advLine(54, 152, 184, 106, CRT.green, 2.2),
    advDots(5, 66, 146, 5, 26, -9, 3, CRT.green),
    label(112, 132, 'slope = εb', { fill: CRT.green, size: 7, anchor: 'middle', weight: 'normal' }),
    advCard(204, 40, 142, 50, 'ABSORBANCE', ['A = ε b c', 'A = −log T'], CRT.cyan),
    advCard(204, 98, 142, 50, 'VARIABLES', ['ε molar absorptivity', 'b path length, c concentration'], CRT.amber),
    label(14, 188, 'Higher concentration or longer path absorbs more light; calibration line stays linear.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Beer-Lambert law with cuvette light path and absorbance calibration line', body);
}

function renderAdvRaoult() {
  const body = [
    label(14, 18, 'RAOULT’S LAW & VAPOR PRESSURE LOWERING', { fill: CRT.cyan, size: 9.2 }),
    axes(48, 158, 322, 38, 'X_solvent', 'P_soln'),
    advLine(60, 52, 304, 148, CRT.green, 2.2),
    advLine(60, 52, 60, 148, CRT.muted, 1, '2 3'),
    advLine(304, 52, 304, 148, CRT.muted, 1, '2 3'),
    label(66, 48, 'P°_solvent', { fill: CRT.green, size: 7 }),
    label(306, 162, 'X = 1', { fill: CRT.muted, size: 6.8, anchor: 'end', weight: 'normal' }),
    advLine(190, 100, 190, 148, CRT.amber, 1.4, '3 3'),
    label(194, 120, 'ΔP = X_solute P°', { fill: CRT.amber, size: 7 }),
    label(14, 182, 'P_soln = X_solvent P°_solvent; adding nonvolatile solute lowers vapor pressure.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Raoult law linear vapor pressure plot showing vapor pressure lowering', body);
}

function renderAdvOsmosis() {
  const body = [
    label(14, 18, 'OSMOSIS & OSMOTIC PRESSURE', { fill: CRT.cyan, size: 9.5 }),
    advPath('M 44 56 L 44 148 L 150 148 L 150 120 L 150 56', CRT.cyan, 1.8),
    advPath('M 150 56 L 150 88 L 300 88 L 300 56', CRT.cyan, 1.8),
    advLine(150, 56, 150, 148, CRT.amber, 2),
    advLine(150, 88, 150, 148, CRT.amber, 2),
    label(150, 154, 'semipermeable membrane', { fill: CRT.amber, size: 6.6, anchor: 'middle' }),
    advDots(6, 68, 78, 2, 18, 22, 4, CRT.green),
    advDots(2, 178, 112, 2, 16, 0, 3, CRT.cyan),
    advDots(4, 236, 60, 2, 20, 14, 3, CRT.cyan),
    arrow(126, 116, 174, 116, CRT.green, 2),
    label(150, 108, 'solvent flow', { fill: CRT.green, size: 6.5, anchor: 'middle', weight: 'normal' }),
    advCard(212, 36, 134, 44, 'OSMOTIC PRESSURE', ['Π = i M R T'], CRT.cyan),
    advCard(212, 92, 134, 44, 'COLLIGATIVE', ['particles lower vapor P', 'raise bp, lower fp'], CRT.amber),
    label(14, 184, 'Solvent moves to the concentrated side until pressure stops it; i counts dissolved particles.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('U-tube osmosis with semipermeable membrane and osmotic pressure formula', body);
}

function renderAdvBombCal() {
  const body = [
    label(14, 18, 'BOMB CALORIMETRY vs COFFEE CUP', { fill: CRT.cyan, size: 9.5 }),
    advBox(26, 44, 166, 110, CRT.cyan, 0.05),
    advBox(50, 70, 118, 66, CRT.green, 0.07),
    advBox(78, 98, 62, 28, CRT.amber, 0.18),
    label(109, 116, 'sample', { fill: CRT.amber, size: 7, anchor: 'middle' }),
    advLine(109, 56, 109, 98, CRT.red, 1.8),
    label(150, 64, 'O₂', { fill: CRT.cyan, size: 7 }),
    advLine(36, 154, 174, 154, CRT.muted, 1.4),
    label(104, 168, 'water jacket + stirrer', { fill: CRT.muted, size: 6.6, anchor: 'middle' }),
    advCard(208, 34, 138, 48, 'BOMB (constant V)', ['q_v = ΔE', 'q_cal = C_cal ΔT'], CRT.green),
    advCard(208, 90, 138, 48, 'COFFEE CUP (constant P)', ['q_p = ΔH', 'q = mcΔT'], CRT.amber),
    label(14, 188, 'Bomb calorimetry measures internal energy change; coffee-cup measures enthalpy change.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Bomb calorimeter cross-section compared with coffee-cup calorimetry', body);
}

function renderAdvEnthalpyLevel() {
  const body = [
    label(14, 18, 'HESS’S LAW & ENTHALPY LEVELS', { fill: CRT.cyan, size: 9.5 }),
    advLine(44, 132, 130, 132, CRT.cyan, 2.2),
    advLine(230, 72, 322, 72, CRT.green, 2.2),
    arrow(134, 132, 144, 72, CRT.amber, 2),
    arrow(222, 132, 226, 72, CRT.red, 2),
    label(54, 146, 'reactants', { fill: CRT.cyan, size: 7.4 }),
    label(238, 62, 'products', { fill: CRT.green, size: 7.4 }),
    label(152, 106, 'ΔH_reaction < 0', { fill: CRT.amber, size: 7 }),
    label(54, 170, 'ΔH°_rxn = Σn ΔH°_f(products) − Σm ΔH°_f(reactants)', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(54, 184, 'Path independent: ΔH equals bonds broken minus bonds formed.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Hess law enthalpy level diagram from reactants to products', body);
}

function renderAdvEntropyStates() {
  const panel = (x, title, color, dots) => [
    advBox(x, 32, 100, 96, color, 0.05),
    label(x + 50, 46, title, { fill: color, size: 7.8, anchor: 'middle' }),
    dots,
    label(x + 50, 142, '', { fill: CRT.muted, size: 6.6, anchor: 'middle' })
  ].join('');
  const body = [
    label(14, 18, 'ENTROPY & MICROSTATES', { fill: CRT.cyan, size: 9.5 }),
    panel(14, 'SOLID (ordered)', CRT.cyan, advDots(12, 24, 60, 4, 20, 14, 4, CRT.cyan)),
    panel(126, 'LIQUID (mobile)', CRT.amber, advDots(12, 138, 60, 4, 22, 14, 4, CRT.amber)),
    panel(238, 'GAS (dispersed)', CRT.green, advDots(10, 248, 58, 3, 24, 20, 3.6, CRT.green)),
    label(64, 160, 'low S', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(176, 160, 'higher S', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(288, 160, 'highest S', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(14, 178, 'Entropy rises with more microstates: melting, vaporizing, and more gas moles.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 192, 'Second law: ΔS_universe = ΔS_system + ΔS_surroundings > 0 for spontaneous change.', { fill: CRT.muted, size: 6.6, weight: 'normal' })
  ].join('');
  return frame('Solid, liquid, and gas particle models showing increasing entropy', body);
}

function renderAdvGibbsMatrix() {
  const cell = (x, y, title, lines, color) => advBox(x, y, 104, 58, color, 0.06) + label(x + 6, y + 14, title, { fill: color, size: 7.4 }) + label(x + 6, y + 30, lines[0], { fill: CRT.muted, size: 6.6, weight: 'normal' }) + label(x + 6, y + 44, lines[1], { fill: CRT.muted, size: 6.6, weight: 'normal' });
  const body = [
    label(14, 18, 'GIBBS FREE ENERGY & SPONTANEITY', { fill: CRT.cyan, size: 9.5 }),
    label(20, 41, 'ΔH < 0', { fill: CRT.amber, size: 7.4 }),
    label(20, 100, 'ΔH > 0', { fill: CRT.amber, size: 7.4 }),
    label(128, 34, 'ΔS > 0', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(236, 34, 'ΔS < 0', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    cell(76, 46, 'always spontaneous', ['ΔG < 0 at all T', 'ΔH<0, ΔS>0'], CRT.green),
    cell(184, 46, 'spontaneous at low T', ['ΔG<0 when T small', 'ΔH<0, ΔS<0'], CRT.amber),
    cell(76, 106, 'spontaneous at high T', ['ΔG<0 when T large', 'ΔH>0, ΔS>0'], CRT.cyan),
    cell(184, 106, 'never spontaneous', ['ΔG > 0 at all T', 'ΔH>0, ΔS<0'], CRT.red),
    label(14, 184, 'ΔG = ΔH − TΔS; equilibrium at ΔG = 0 and T = ΔH/ΔS.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 196, 'ΔG° = −RT ln K links standard free energy to the equilibrium constant.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Gibbs free energy spontaneity matrix by enthalpy and entropy signs', body);
}

function renderAdvInitialRates() {
  const trials = [
    ['1', '0.10', '0.10', '2.0 × 10⁻³'],
    ['2', '0.20', '0.10', '8.0 × 10⁻³'],
    ['3', '0.20', '0.20', '1.6 × 10⁻²']
  ];
  const body = [
    label(14, 18, 'METHOD OF INITIAL RATES', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 30, 200, 18, CRT.cyan, 0.1),
    label(22, 43, 'trial', { fill: CRT.cyan, size: 7 }),
    label(62, 43, '[A] (M)', { fill: CRT.cyan, size: 7 }),
    label(108, 43, '[B] (M)', { fill: CRT.cyan, size: 7 }),
    label(152, 43, 'initial rate', { fill: CRT.cyan, size: 7 }),
    ...trials.map((r, i) => {
      const y = 52 + i * 22;
      return advBox(14, y, 200, 18, i % 2 ? CRT.green : CRT.greenDim, 0.05)
        + label(28, y + 13, r[0], { fill: CRT.green, size: 7.4 })
        + label(70, y + 13, r[1], { fill: CRT.muted, size: 6.8, weight: 'normal' })
        + label(116, y + 13, r[2], { fill: CRT.muted, size: 6.8, weight: 'normal' })
        + label(166, y + 13, r[3], { fill: CRT.muted, size: 6.5, weight: 'normal' });
    }),
    advCard(230, 30, 116, 56, 'FIND ORDERS', ['double [A] → rate ×4', 'so order in A = 2', 'double [B] → rate ×2'], CRT.amber),
    advCard(230, 94, 116, 56, 'RATE LAW', ['rate = k[A]²[B]', 'k units M⁻²s⁻¹'], CRT.green),
    label(14, 144, 'Compare trials where one concentration changes; the rate ratio gives the exponent.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 184, 'Rate laws come from experiments, not from balanced coefficients.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Initial rates table for finding reaction orders and rate constant units', body);
}

function renderAdvIntegratedPlots() {
  const mini = (x, title, yLabel, path, color) => [
    advBox(x, 30, 102, 126, color, 0.04),
    label(x + 51, 44, title, { fill: color, size: 7.6, anchor: 'middle' }),
    axes(x + 16, 146, x + 92, 56, 't', yLabel),
    advPath(path, color, 2)
  ].join('');
  const body = [
    label(14, 18, 'INTEGRATED RATE LAW PLOTS', { fill: CRT.cyan, size: 9.5 }),
    mini(12, 'ZERO ORDER', '[A]', 'M 30 84 L 90 132', CRT.cyan),
    mini(128, 'FIRST ORDER', 'ln[A]', 'M 146 84 L 206 132', CRT.amber),
    mini(244, 'SECOND ORDER', '1/[A]', 'M 262 132 L 322 84', CRT.green),
    label(63, 166, 'slope = −k', { fill: CRT.cyan, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(179, 166, 'slope = −k', { fill: CRT.amber, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(295, 166, 'slope = k', { fill: CRT.green, size: 6.8, anchor: 'middle', weight: 'normal' }),
    label(14, 186, 'Zero: t₁/₂ = [A]₀/2k. First: t₁/₂ = 0.693/k. Second: t₁/₂ = 1/(k[A]₀).', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Integrated rate law plots for zero, first, and second order reactions', body);
}

function renderAdvMultistepEnergy() {
  const body = [
    label(14, 18, 'MULTI-STEP REACTION COORDINATE', { fill: CRT.cyan, size: 9.5 }),
    axes(44, 158, 330, 34, 'reaction progress', 'energy'),
    advPath('M 56 128 C 86 122, 104 68, 132 68 C 154 68, 170 104, 190 104 C 210 104, 220 48, 244 48 C 270 48, 288 90, 314 90', CRT.green, 2.2),
    advLine(56, 128, 314, 90, CRT.amber, 1.2, '4 3'),
    `<circle cx="132" cy="68" r="3.4" fill="${CRT.cyan}"/>`,
    `<circle cx="244" cy="48" r="3.4" fill="${CRT.red}"/>`,
    label(100, 58, 'TS1', { fill: CRT.cyan, size: 7 }),
    label(220, 38, 'TS2', { fill: CRT.red, size: 7 }),
    label(188, 120, 'intermediate', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
    label(14, 178, 'Highest peak is the rate-determining step; intermediate sits in the valley.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 192, 'Catalyst lowers activation barriers, not ΔH or K.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Two-step reaction energy profile with intermediate and transition states', body);
}

function renderAdvArrheniusPlot() {
  const body = [
    label(14, 18, 'ARRHENIUS EQUATION & PLOT', { fill: CRT.cyan, size: 9.5 }),
    axes(48, 156, 322, 38, '1/T (K⁻¹)', 'ln k'),
    advLine(60, 144, 308, 58, CRT.green, 2.2),
    advDots(5, 74, 134, 5, 52, -16, 3, CRT.cyan),
    label(238, 96, 'slope = −E_a/R', { fill: CRT.amber, size: 7.4 }),
    label(66, 48, 'ln k = ln A − E_a/RT', { fill: CRT.cyan, size: 7.2 }),
    advCard(14, 166, 332, 24, '', [], CRT.green),
    label(22, 182, 'k = A e^(−E_a/RT); two-point: ln(k₂/k₁) = −(E_a/R)(1/T₂ − 1/T₁)', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 196, 'Higher T and lower E_a both increase k.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Arrhenius plot of natural log of rate constant against inverse temperature', body);
}

export default {
  'chem-adv-hydration-shells': { title: 'Hydration Shells', caption: 'Dissolving salt forms hydration shells around cations and anions, balancing lattice and hydration enthalpy.', render: renderAdvHydrationShells },
  'chem-adv-beers-law': { title: 'Beer-Lambert Law', caption: 'Absorbance is linear in concentration; slope depends on molar absorptivity and path length.', render: renderAdvBeersLaw },
  'chem-adv-raoult': { title: 'Raoult Law', caption: 'Vapor pressure falls linearly as solvent mole fraction falls in an ideal solution.', render: renderAdvRaoult },
  'chem-adv-osmosis': { title: 'Osmosis', caption: 'Solvent crosses a semipermeable membrane toward the concentrated solution; osmotic pressure is Π = iMRT.', render: renderAdvOsmosis },
  'chem-adv-bomb-cal': { title: 'Bomb Calorimeter', caption: 'Bomb calorimetry measures constant-volume internal energy change with a water jacket and sample cup.', render: renderAdvBombCal },
  'chem-adv-enthalpy-level': { title: 'Enthalpy Level', caption: 'Hess law enthalpy level diagram shows reaction enthalpy from formation enthalpies.', render: renderAdvEnthalpyLevel },
  'chem-adv-entropy-states': { title: 'Entropy States', caption: 'Particle order falls from solid to liquid to gas as entropy rises.', render: renderAdvEntropyStates },
  'chem-adv-gibbs-matrix': { title: 'Gibbs Matrix', caption: 'Gibbs free energy sign matrix predicts spontaneity from enthalpy and entropy signs.', render: renderAdvGibbsMatrix },
  'chem-adv-initial-rates': { title: 'Initial Rates', caption: 'Initial rate trials reveal reaction orders and rate law exponents.', render: renderAdvInitialRates },
  'chem-adv-integrated-plots': { title: 'Integrated Rate Plots', caption: 'Zero, first, and second order reactions give linear plots with different axes and slopes.', render: renderAdvIntegratedPlots },
  'chem-adv-multistep-energy': { title: 'Multistep Energy', caption: 'A two-step reaction coordinate shows an intermediate valley and the highest activation barrier.', render: renderAdvMultistepEnergy },
  'chem-adv-arrhenius-plot': { title: 'Arrhenius Plot', caption: 'Arrhenius plot of ln k versus 1/T has slope −E_a/R and intercept ln A.', render: renderAdvArrheniusPlot }
};
