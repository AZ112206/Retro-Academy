// advFigures2.js — Advanced Chemistry figures 13–24.
import { CRT, label, arrow, frame, axes, advBox, advCard, advDots, advLine, advPath } from './advFigureKit.js';

function renderAdvImfBoiling() {
  const bars = [
    ['HF', 20, 'H-bond', CRT.cyan],
    ['HCl', -85, 'dipole-dipole', CRT.amber],
    ['HBr', -67, 'dipole + dispersion', CRT.amber],
    ['HI', -35, 'dispersion stronger', CRT.green]
  ];
  const body = [
    label(14, 18, 'IMF STRENGTH & BOILING POINT', { fill: CRT.cyan, size: 9.5 }),
    axes(44, 158, 332, 40, 'compound', 'boiling point (°C)'),
    advLine(44, 102, 332, 102, CRT.muted, 1.2, '4 3'),
    label(48, 98, '0 °C', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    ...bars.map((b, i) => {
      const x = 66 + i * 66;
      const top = b[1] > 0 ? 102 - b[1] * 1.8 : 102 + Math.abs(b[1]) * 0.45;
      const y = Math.min(top, 102);
      const h = Math.max(Math.abs(top - 102), 8);
      return advBox(x, y, 36, h, b[3], 0.3)
        + label(x + 18, 152, b[0], { fill: CRT.green, size: 8.5, anchor: 'middle' })
        + label(x + 18, y - 4, `${b[1]}°C`, { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' })
        + label(x + 18, 174, b[2], { fill: b[3], size: 6.2, anchor: 'middle', weight: 'normal' });
    }),
    label(14, 192, 'Higher IMF strength → lower vapor pressure and higher boiling point.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Boiling points of hydrogen halides compared by intermolecular force strength', body);
}

function renderAdvVaporPressure() {
  const body = [
    label(14, 18, 'VAPOR PRESSURE & CLAUSIUS-CLAPEYRON', { fill: CRT.cyan, size: 9.2 }),
    axes(44, 158, 196, 38, 'temperature', 'P_vap'),
    advPath('M 54 150 C 82 142, 108 96, 184 48', CRT.red, 2.2),
    advPath('M 54 154 C 92 150, 130 128, 184 98', CRT.cyan, 2.2),
    advLine(44, 78, 196, 78, CRT.amber, 1.2, '4 3'),
    label(188, 72, '1 atm', { fill: CRT.amber, size: 6.8, anchor: 'end', weight: 'normal' }),
    label(130, 60, 'weak IMF', { fill: CRT.cyan, size: 6.8, weight: 'normal' }),
    label(136, 116, 'strong IMF', { fill: CRT.red, size: 6.8, weight: 'normal' }),
    axes(226, 150, 338, 104, '1/T', 'ln P'),
    advLine(234, 142, 330, 110, CRT.green, 2),
    label(282, 132, 'slope = −ΔH_vap/R', { fill: CRT.green, size: 6.6, anchor: 'middle', weight: 'normal' }),
    label(14, 182, 'Clausius-Clapeyron: ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁)', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Vapor pressure curves and Clausius-Clapeyron linear plot', body);
}

function renderAdvPhaseCompare() {
  const panel = (ox, title, slope, color) => {
    const tri = slope ? 'M 58 100 L 84 62 L 104 130 Z' : 'M 58 100 L 84 62 L 96 130 Z';
    return [
      label(ox, 22, title, { fill: color, size: 7.8 }),
      advPath(tri, color, 1.8),
      `<circle cx="84" cy="62" r="2.6" fill="${CRT.amber}"/>`,
      `<circle cx="96" cy="130" r="2.6" fill="${CRT.red}"/>`,
      label(ox, 150, 'triple point', { fill: CRT.amber, size: 6.4, weight: 'normal' }),
      label(ox + 86, 150, 'critical point', { fill: CRT.red, size: 6.4, weight: 'normal' })
    ].join('');
  };
  const body = [
    label(14, 18, 'PHASE DIAGRAMS: H₂O vs CO₂', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 30, 158, 128, CRT.cyan, 0.04),
    advBox(188, 30, 158, 128, CRT.green, 0.04),
    panel(24, 'H₂O (negative slope)', true, CRT.cyan),
    panel(198, 'CO₂ (positive slope)', false, CRT.green),
    label(30, 42, 'P', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(204, 42, 'P', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(120, 168, 'T →', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(292, 168, 'T →', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 188, 'Water’s solid-liquid line slopes left; CO₂ sublimes at 1 atm because its triple point is above 1 atm.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Phase diagrams of water and carbon dioxide compared', body);
}

function renderAdvSolidTypes() {
  const card = (x, title, color, draw) => [
    advBox(x, 30, 78, 118, color, 0.04),
    label(x + 39, 44, title, { fill: color, size: 7.4, anchor: 'middle' }),
    draw
  ].join('');
  const body = [
    label(14, 18, 'FOUR SOLID TYPES', { fill: CRT.cyan, size: 9.5 }),
    card(12, 'IONIC', CRT.red, [
      `<circle cx="32" cy="70" r="7" fill="${CRT.red}" fill-opacity="0.4"/><circle cx="62" cy="70" r="7" fill="${CRT.cyan}" fill-opacity="0.4"/>`,
      `<circle cx="32" cy="100" r="7" fill="${CRT.cyan}" fill-opacity="0.4"/><circle cx="62" cy="100" r="7" fill="${CRT.red}" fill-opacity="0.4"/>`,
      `<circle cx="47" cy="130" r="7" fill="${CRT.amber}" fill-opacity="0.4"/>`,
      label(51, 142, 'lattice', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('')),
    card(94, 'MOLECULAR', CRT.cyan, [
      advDots(6, 106, 66, 2, 26, 24, 4, CRT.cyan),
      advDots(4, 106, 112, 2, 26, 18, 4, CRT.green),
      label(133, 142, 'weak IMF', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('')),
    card(176, 'METALLIC', CRT.amber, [
      advDots(9, 190, 64, 3, 18, 18, 6, CRT.amber),
      ...Array.from({ length: 5 }, (_, i) => `<circle cx="${194 + i * 9}" cy="${124 + (i % 2) * 6}" r="2" fill="${CRT.cyan}"/>`).join(''),
      label(215, 142, 'e⁻ sea', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('')),
    card(258, 'COVALENT NET', CRT.green, [
      advLine(270, 64, 306, 64, CRT.green, 1.5), advLine(270, 64, 288, 92, CRT.green, 1.5), advLine(306, 64, 288, 92, CRT.green, 1.5),
      advLine(288, 92, 270, 120, CRT.green, 1.5), advLine(288, 92, 306, 120, CRT.green, 1.5),
      advLine(270, 120, 306, 120, CRT.green, 1.5),
      label(297, 142, '3D network', { fill: CRT.muted, size: 6.2, anchor: 'middle', weight: 'normal' })
    ].join('')),
    label(14, 170, 'Ionic: hard/brittle, conducts molten. Molecular: low mp. Metallic: conducts. Network: very hard.', { fill: CRT.muted, size: 6.7, weight: 'normal' }),
    label(14, 188, 'Solid type follows the bonding that holds particles together.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Ionic, molecular, metallic, and covalent-network solid types', body);
}

function renderAdvSolubilityNetIonic() {
  const body = [
    label(14, 18, 'SOLUBILITY RULES & NET IONIC EQUATIONS', { fill: CRT.cyan, size: 9.2 }),
    advPath('M 28 62 L 28 146 L 136 146 L 136 62', CRT.cyan, 1.8),
    advDots(5, 50, 84, 3, 22, 18, 4, CRT.cyan),
    advDots(5, 54, 128, 4, 14, 8, 4, CRT.green),
    label(82, 162, 'AgCl(s) precipitate', { fill: CRT.green, size: 7, anchor: 'middle' }),
    advCard(160, 34, 186, 50, 'SOLUBLE IONS', ['NO₃⁻, CH₃COO⁻, ClO₃⁻', 'Group 1⁺, NH₄⁺; halides (except Ag, Pb, Hg)'], CRT.green),
    advCard(160, 92, 186, 50, 'NET IONIC', ['Ag⁺(aq) + Cl⁻(aq) → AgCl(s)', 'spectator ions cancel'], CRT.amber),
    label(160, 164, 'Solubility rules predict whether a precipitate forms.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 186, 'Only ions that actually form a solid, gas, or water appear in the net ionic equation.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Solubility rules and precipitation forming silver chloride', body);
}

function renderAdvHalfRxn() {
  const body = [
    label(14, 18, 'BALANCING HALF-REACTIONS (ACIDIC)', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 34, 158, 66, 'REDUCTION (cathode)', ['MnO₄⁻ + 8H⁺ + 5e⁻', '→ Mn²⁺ + 4H₂O'], CRT.cyan),
    advCard(188, 34, 158, 66, 'OXIDATION (anode)', ['Fe²⁺ → Fe³⁺ + e⁻', '× 5 to match electrons'], CRT.amber),
    arrow(172, 68, 188, 68, CRT.green, 2),
    advBox(14, 114, 332, 34, CRT.green, 0.05),
    label(24, 134, 'Combine: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O', { fill: CRT.green, size: 7.8 }),
    label(14, 170, '1) Balance atoms other than H, O. 2) Add H₂O for O. 3) Add H⁺ for H.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 186, '4) Add electrons to balance charge. 5) Multiply and add so electrons cancel.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Balancing oxidation and reduction half-reactions in acidic solution', body);
}

function renderAdvCombustionTrain() {
  const body = [
    label(14, 18, 'COMBUSTION ANALYSIS TRAIN', { fill: CRT.cyan, size: 9.5 }),
    advPath('M 24 86 L 72 86 L 72 70 L 118 86 L 166 86 L 190 98 L 190 110', CRT.green, 1.8),
    advBox(54, 68, 30, 22, CRT.amber, 0.13),
    label(69, 106, 'sample + O₂', { fill: CRT.amber, size: 6.8, anchor: 'middle' }),
    advBox(150, 80, 46, 44, CRT.cyan, 0.08),
    label(173, 142, 'H₂O absorber', { fill: CRT.cyan, size: 6.8, anchor: 'middle' }),
    advBox(224, 80, 54, 44, CRT.green, 0.08),
    label(251, 142, 'CO₂ absorber', { fill: CRT.green, size: 6.8, anchor: 'middle' }),
    arrow(90, 126, 130, 126, CRT.amber, 1.8),
    label(110, 138, 'O₂ flow', { fill: CRT.amber, size: 6.4, anchor: 'middle', weight: 'normal' }),
    advBox(14, 158, 332, 24, CRT.cyan, 0.04),
    label(24, 174, 'Mass H₂O → mol H; mass CO₂ → mol C; remaining mass = O → empirical formula.', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 194, 'Hydrates: heating drives off water, leaving the anhydrous salt.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Combustion train with water and carbon dioxide absorbers', body);
}

function renderAdvLimitingExcess() {
  const body = [
    label(14, 18, 'LIMITING REACTANT & PERCENT YIELD', { fill: CRT.cyan, size: 9.5 }),
    advBox(14, 34, 150, 66, CRT.cyan, 0.05),
    label(24, 50, 'BEFORE: 4 H₂ + 2 O₂', { fill: CRT.cyan, size: 7.4 }),
    advDots(4, 36, 68, 4, 14, 0, 5, CRT.cyan),
    advDots(2, 108, 68, 2, 18, 0, 6, CRT.red),
    advBox(196, 34, 150, 66, CRT.green, 0.05),
    label(206, 50, 'AFTER: 2 H₂O + 2 H₂ left', { fill: CRT.green, size: 7.4 }),
    advDots(2, 220, 68, 2, 22, 0, 6, CRT.red),
    advDots(4, 284, 68, 2, 14, 0, 4, CRT.cyan),
    label(14, 122, 'H₂ is limiting (used up first); O₂ is in excess.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    axes(48, 168, 190, 112, 'actual yield', 'percent'),
    advBox(80, 126, 28, 42, CRT.cyan, 0.3),
    advBox(126, 136, 28, 32, CRT.amber, 0.3),
    label(94, 122, 'actual', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
    label(140, 132, 'theory', { fill: CRT.muted, size: 6.4, anchor: 'middle', weight: 'normal' }),
    advCard(214, 104, 132, 58, 'PERCENT YIELD', ['% yield = actual / theoretical × 100%', 'theoretical = max from limiting'], CRT.amber),
    label(14, 190, 'Find moles of product from each reactant; the smaller amount is theoretical yield.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Limiting reactant particle model and percent yield comparison', body);
}

function renderAdvIdealGas() {
  const body = [
    label(14, 18, 'IDEAL GAS LAW: PV = nRT', { fill: CRT.cyan, size: 9.5 }),
    advBox(30, 48, 150, 104, CRT.cyan, 0.05),
    advDots(14, 44, 64, 5, 24, 22, 4, CRT.cyan),
    advBox(52, 38, 106, 12, CRT.amber, 0.25),
    advLine(105, 26, 105, 38, CRT.amber, 2),
    arrow(105, 30, 105, 16, CRT.amber, 1.8),
    label(112, 26, 'P', { fill: CRT.amber, size: 8 }),
    label(36, 166, 'V volume, T temperature, n mol gas', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    advCard(200, 34, 146, 44, 'IDEAL GAS LAW', ['PV = nRT', 'R = 0.0821 L·atm/(mol·K)'], CRT.green),
    advCard(200, 86, 146, 44, 'GAS DENSITY', ['d = PM / RT', 'M = dRT / P'], CRT.amber),
    advCard(200, 138, 146, 44, 'MOLAR MASS', ['M = mRT / PV', 'from mass, P, V, T'], CRT.cyan),
    label(14, 188, 'Gases behave ideally when particles have negligible volume and no attractions.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Ideal gas law, gas density, and molar mass derivation', body);
}

function renderAdvWaterDisplacement() {
  const body = [
    label(14, 18, 'GAS COLLECTION OVER WATER', { fill: CRT.cyan, size: 9.5 }),
    advPath('M 30 128 L 30 166 L 170 166 L 170 128', CRT.cyan, 1.8),
    advBox(78, 48, 38, 118, CRT.green, 0.05),
    advLine(78, 116, 116, 116, CRT.cyan, 1.6),
    advDots(4, 88, 68, 2, 14, 18, 4, CRT.muted),
    label(97, 42, 'gas + H₂O vapor', { fill: CRT.green, size: 6.8, anchor: 'middle' }),
    advCard(190, 34, 156, 56, 'DALTON’S LAW', ['P_total = P_gas + P_H2O', 'P_gas = P_total − P_H2O'], CRT.amber),
    advCard(190, 100, 156, 56, 'MOLE FRACTION', ['X_i = P_i / P_total', 'X_i = n_i / n_total'], CRT.cyan),
    label(14, 188, 'Collected gas is saturated with water vapor; subtract the water vapor pressure.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Collecting gas over water and correcting for water vapor partial pressure', body);
}

function renderAdvMaxwellMolar() {
  const body = [
    label(14, 18, 'MAXWELL-BOLTZMANN SPEEDS', { fill: CRT.cyan, size: 9.5 }),
    axes(44, 154, 332, 34, 'molecular speed', 'fraction'),
    advPath('M 56 152 C 88 146, 110 78, 144 78 C 176 78, 208 136, 308 152', CRT.cyan, 2.2),
    advPath('M 56 154 C 104 152, 136 112, 182 100 C 230 88, 274 136, 330 152', CRT.amber, 2.2),
    label(112, 70, 'low T', { fill: CRT.cyan, size: 7.2 }),
    label(206, 92, 'high T', { fill: CRT.amber, size: 7.2 }),
    advLine(144, 78, 144, 154, CRT.cyan, 1, '2 3'),
    advLine(182, 100, 182, 154, CRT.amber, 1, '2 3'),
    label(144, 166, 'v_rms(low)', { fill: CRT.cyan, size: 6.4, anchor: 'middle', weight: 'normal' }),
    label(182, 178, 'v_rms(high)', { fill: CRT.amber, size: 6.4, anchor: 'middle', weight: 'normal' }),
    advCard(214, 40, 130, 40, 'v_rms', ['v_rms = √(3RT / M)', 'M in kg/mol'], CRT.green),
    label(14, 190, 'Heavier gas has smaller v_rms at the same temperature; higher T shifts the curve right.', { fill: CRT.muted, size: 6.8, weight: 'normal' })
  ].join('');
  return frame('Maxwell-Boltzmann distributions at two temperatures with root-mean-square speed', body);
}

function renderAdvVdwCurves() {
  const body = [
    label(14, 18, 'REAL GASES & COMPRESSIBILITY Z', { fill: CRT.cyan, size: 9.5 }),
    axes(48, 158, 322, 38, 'pressure', 'Z = PV/nRT'),
    advLine(48, 96, 322, 96, CRT.cyan, 1.5, '4 3'),
    label(52, 90, 'ideal Z = 1', { fill: CRT.cyan, size: 6.8, weight: 'normal' }),
    advPath('M 56 120 C 104 132, 150 140, 214 102 C 260 78, 286 58, 308 48', CRT.amber, 2.2),
    advPath('M 56 122 C 112 116, 160 92, 300 66', CRT.green, 2),
    label(88, 142, 'attractions: Z < 1', { fill: CRT.amber, size: 6.8, weight: 'normal' }),
    label(236, 58, 'volume: Z > 1', { fill: CRT.green, size: 6.8, weight: 'normal' }),
    advCard(14, 160, 332, 24, '', ['Z = PV/nRT; Z = 1 ideal'], CRT.green),
    label(24, 176, '(P + an²/V²)(V − nb) = nRT', { fill: CRT.green, size: 7.4 }),
    label(14, 194, 'a corrects attractions; b corrects particle volume.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Compressibility factor curves showing real gas deviations from ideality', body);
}

export default {
  'chem-adv-imf-boiling': { title: 'IMF & Boiling Point', caption: 'Hydrogen bonding raises HF boiling point above the other hydrogen halides; dispersion grows with size.', render: renderAdvImfBoiling },
  'chem-adv-vapor-pressure': { title: 'Vapor Pressure', caption: 'Vapor pressure curves and the linear Clausius-Clapeyron plot connect vapor pressure to enthalpy of vaporization.', render: renderAdvVaporPressure },
  'chem-adv-phase-compare': { title: 'Phase Diagram Comparison', caption: 'Water and carbon dioxide phase diagrams differ at the triple point and in the slope of the solid-liquid line.', render: renderAdvPhaseCompare },
  'chem-adv-solid-types': { title: 'Solid Types', caption: 'Ionic, molecular, metallic, and covalent-network solids differ in bonding and properties.', render: renderAdvSolidTypes },
  'chem-adv-solubility-net-ionic': { title: 'Solubility & Net Ionic', caption: 'Solubility rules and net ionic equations show precipitation of silver chloride.', render: renderAdvSolubilityNetIonic },
  'chem-adv-half-rxn': { title: 'Half-Reaction Balancing', caption: 'Balance reduction and oxidation half-reactions in acidic solution, then combine them.', render: renderAdvHalfRxn },
  'chem-adv-combustion-train': { title: 'Combustion Train', caption: 'Combustion analysis absorbs water and carbon dioxide to find empirical formula.', render: renderAdvCombustionTrain },
  'chem-adv-limiting-excess': { title: 'Limiting Reactant & Yield', caption: 'The limiting reactant is used up first and sets theoretical yield; percent yield compares actual to theoretical.', render: renderAdvLimitingExcess },
  'chem-adv-ideal-gas': { title: 'Ideal Gas Law', caption: 'Piston model for PV = nRT with density and molar mass rearrangements.', render: renderAdvIdealGas },
  'chem-adv-water-displacement': { title: 'Gas Over Water', caption: 'Collected gas over water includes water vapor, so Dalton law subtracts P_H2O.', render: renderAdvWaterDisplacement },
  'chem-adv-maxwell-molar': { title: 'Maxwell-Boltzmann', caption: 'Maxwell-Boltzmann curves shift to higher speeds at higher temperature; v_rms depends on T and molar mass.', render: renderAdvMaxwellMolar },
  'chem-adv-vdw-curves': { title: 'van der Waals Curves', caption: 'Compressibility factor Z shows attractions below 1 and excluded volume above 1.', render: renderAdvVdwCurves }
};
