// advFigures1.js — Advanced Chemistry figures 1–12.
import { CRT, label, arrow, frame, axes, advBox, advCard, advDots, advLine, advPath } from './advFigureKit.js';

function renderAdvUncertaintyProp() {
  const body = [
    label(14, 18, 'UNCERTAINTY PROPAGATION', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 32, 150, 50, 'MEASURED LENGTHS', ['L = 2.00 ± 0.02 cm', 'W = 3.00 ± 0.03 cm'], CRT.amber),
    label(180, 62, '×', { fill: CRT.cyan, size: 16, anchor: 'middle' }),
    advCard(196, 32, 150, 50, 'RESULT', ['A = LW = 6.00 ± 0.12 cm²'], CRT.green),
    advBox(24, 94, 312, 54, CRT.cyan, 0.05),
    label(36, 112, 'Products / quotients: ΔA/A = ΔL/L + ΔW/W', { fill: CRT.cyan, size: 8 }),
    label(36, 128, '0.02/2.00 + 0.03/3.00 = 0.02 → ΔA = 6.00 × 0.02 = 0.12', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 168, 'Sums / differences: Δ(A ± B) = ΔA + ΔB (add absolute uncertainties).', { fill: CRT.muted, size: 7.2, weight: 'normal' }),
    label(14, 186, 'Report the value to the same decimal place as its absolute uncertainty.', { fill: CRT.muted, size: 7.2, weight: 'normal' })
  ].join('');
  return frame('Uncertainty propagation for sums, products, and measured values', body);
}

function renderAdvCalibrationCurve() {
  const body = [
    label(14, 18, 'UNITS, DENSITY & CALIBRATION', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 30, 158, 50, 'DIMENSIONAL ANALYSIS', ['2.70 g/cm³ × (1 kg/1000 g)', '× (10⁶ cm³/1 m³) = 2700 kg/m³'], CRT.amber),
    advCard(188, 30, 158, 50, 'THERMAL SCALES', ['K = °C + 273.15', '°C = (5/9)(°F − 32)'], CRT.cyan),
    label(14, 102, 'DENSITY: D = m / V', { fill: CRT.green, size: 8 }),
    axes(44, 162, 332, 114, 'concentration', 'signal'),
    advLine(56, 156, 304, 120, CRT.cyan, 2),
    advLine(56, 120, 304, 156, CRT.amber, 1.4, '4 3'),
    advDots(5, 78, 148, 5, 44, -7, 3, CRT.green),
    label(190, 132, 'calibration: signal = m × concentration + b', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 188, 'Density bridges mass and volume; calibration curves convert signal into concentration.', { fill: CRT.muted, size: 7.1, weight: 'normal' })
  ].join('');
  return frame('Dimensional analysis, density, thermal scales, and calibration curve', body);
}

function renderAdvDistillation() {
  const body = [
    label(14, 18, 'SEPARATION: DISTILLATION & CHROMATOGRAPHY', { fill: CRT.cyan, size: 9.2 }),
    advBox(14, 32, 168, 136, CRT.green, 0.04),
    advPath('M 38 142 L 86 142 L 74 116 L 74 84 L 50 84 L 50 116 Z', CRT.green, 1.8),
    advBox(58, 36, 34, 48, CRT.amber, 0.12),
    ...Array.from({ length: 6 }, (_, i) => advLine(60, 42 + i * 7, 90, 42 + i * 7, CRT.amber, 1)).join(''),
    advPath('M 92 58 L 142 58 L 142 88', CRT.cyan, 1.8),
    advLine(142, 88, 142, 128, CRT.cyan, 1.8),
    label(24, 158, 'more volatile', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(68, 74, 'packed', { fill: CRT.muted, size: 6.6, anchor: 'middle', weight: 'normal' }),
    label(68, 162, 'fractionating column', { fill: CRT.muted, size: 6.8, anchor: 'middle', weight: 'normal' }),
    advBox(194, 32, 152, 136, CRT.cyan, 0.04),
    advBox(222, 44, 54, 106, CRT.green, 0.05),
    advLine(222, 62, 276, 62, CRT.amber, 1.2, '3 3'),
    label(284, 64, 'solvent front', { fill: CRT.amber, size: 6.6, weight: 'normal' }),
    `<circle cx="249" cy="94" r="5" fill="${CRT.cyan}"/><circle cx="249" cy="128" r="5" fill="${CRT.red}"/>`,
    label(284, 96, 'solute A', { fill: CRT.cyan, size: 6.6, weight: 'normal' }),
    label(284, 130, 'solute B', { fill: CRT.red, size: 6.6, weight: 'normal' }),
    label(194, 158, 'R_f = distance solute / distance solvent', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 186, 'Distillation separates by boiling point; chromatography separates by partition between phases.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Fractional distillation and chromatography with retention factor', body);
}

function renderAdvMassSpecDetail() {
  const body = [
    label(14, 18, 'MASS SPECTRUM OF COPPER ISOTOPES', { fill: CRT.cyan, size: 9.5 }),
    axes(44, 162, 332, 40, 'm/z', 'abundance (%)'),
    advBox(138, 78, 36, 76, CRT.cyan, 0.35),
    advBox(238, 116, 36, 38, CRT.cyan, 0.35),
    label(156, 72, '⁶³Cu 69.2%', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(256, 110, '⁶⁵Cu 30.8%', { fill: CRT.cyan, size: 7.4, anchor: 'middle' }),
    label(50, 70, '100%', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    advLine(44, 78, 332, 78, CRT.muted, 1, '2 3'),
    advCard(14, 172, 330, 20, '', [], CRT.green),
    label(22, 185, 'Average mass = 63(0.692) + 65(0.308) = 63.6 amu', { fill: CRT.green, size: 7.6 }),
    label(310, 126, 'base peak', { fill: CRT.amber, size: 6.8, anchor: 'end', weight: 'normal' })
  ].join('');
  return frame('Mass spectrum with isotope peaks and weighted average atomic mass', body);
}

function renderAdvRydbergLevels() {
  const levels = [132, 104, 78, 58, 44];
  const body = [
    label(14, 18, 'HYDROGEN ENERGY LEVELS', { fill: CRT.cyan, size: 9.5 }),
    ...levels.map((y, i) => advLine(54, y, 218, y, CRT.greenDim, 1.4) + label(26, y + 3, `n=${i + 1}`, { fill: CRT.muted, size: 7.5, weight: 'normal' })),
    label(30, 30, 'E', { fill: CRT.muted, size: 8 }),
    arrow(96, 58, 96, 104, CRT.amber, 2),
    label(102, 84, 'n=3 → 2', { fill: CRT.amber, size: 7, weight: 'normal' }),
    arrow(152, 104, 152, 132, CRT.cyan, 2),
    label(158, 122, 'n=2 → 1', { fill: CRT.cyan, size: 7, weight: 'normal' }),
    advCard(236, 34, 110, 82, 'PHOTON EMISSION', ['Balmer: 3→2 visible', 'Lyman: 2→1 UV', 'ΔE = hc/λ'], CRT.green),
    label(236, 134, 'Rydberg:', { fill: CRT.cyan, size: 7.6 }),
    label(236, 146, '1/λ = R_H(1/n_i² − 1/n_f²)', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(236, 158, 'E = hν = hc/λ', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 186, 'Electron jumps between quantized levels emit photons at specific wavelengths.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Hydrogen energy levels with Rydberg transitions and emitted photons', body);
}

function renderAdvQuantumBoxes() {
  const up = (x, y) => `<text x="${x}" y="${y}" fill="${CRT.cyan}" font-family="Courier New, monospace" font-size="12" text-anchor="middle">↑</text>`;
  const down = (x, y) => `<text x="${x}" y="${y}" fill="${CRT.amber}" font-family="Courier New, monospace" font-size="12" text-anchor="middle">↓</text>`;
  const row = (labelText, y, boxes, fill) => [
    label(20, y + 12, labelText, { fill, size: 8 }),
    ...Array.from({ length: 5 }, (_, i) => advBox(92 + i * 34, y, 26, 20, fill, 0.08)),
    ...boxes
  ].join('');
  const body = [
    label(14, 18, 'ORBITAL BOXES: CHROMIUM & COPPER', { fill: CRT.cyan, size: 9.5 }),
    row('4s', 32, [up(105, 48)], CRT.amber),
    row('3d', 58, [up(105, 74), up(139, 74), up(173, 74), up(207, 74), up(241, 74)], CRT.green),
    label(260, 48, 'Cr [Ar] 4s¹ 3d⁵', { fill: CRT.amber, size: 7.2 }),
    row('4s', 94, [up(105, 110), down(105, 110)], CRT.amber),
    row('3d', 120, [up(105, 136), down(105, 136), up(139, 136), down(139, 136), up(173, 136), down(173, 136), up(207, 136), down(207, 136), up(241, 136), down(241, 136)], CRT.green),
    label(260, 110, 'Cu [Ar] 4s¹ 3d¹⁰', { fill: CRT.green, size: 7.2 }),
    label(260, 130, 'filled / half-filled', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(260, 142, 'subshells are stable', { fill: CRT.muted, size: 6.8, weight: 'normal' }),
    label(14, 176, 'Hund: fill orbitals singly first. Pauli: no shared quantum numbers.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 190, 'Anomalous configurations trade a 4s electron for extra 3d stability.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Orbital box diagrams for chromium and copper anomalous configurations', body);
}

function renderAdvPesSpectrum() {
  const peaks = [
    { x: 88, h: 92, name: '1s', n: 2 },
    { x: 132, h: 56, name: '2s', n: 2 },
    { x: 164, h: 64, name: '2p', n: 6 },
    { x: 210, h: 34, name: '3s', n: 2 },
    { x: 246, h: 42, name: '3p', n: 3 }
  ];
  const body = [
    label(14, 18, 'PES SPECTRUM OF PHOSPHORUS', { fill: CRT.cyan, size: 9.5 }),
    axes(44, 162, 332, 34, 'binding energy (high → low)', 'electron count'),
    ...peaks.map((p) => advBox(p.x, 162 - p.h, 22, p.h, CRT.cyan, 0.3) + label(p.x + 11, 156 - p.h, `${p.name} (${p.n})`, { fill: CRT.cyan, size: 6.8, anchor: 'middle' })),
    label(50, 46, 'core', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(214, 46, 'valence', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 182, 'Peak height = electrons in that subshell; peak position = binding energy (left = more tightly bound).', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Photoelectron spectrum with subshell peaks proportional to electron count', body);
}

function renderAdvZeffTrends() {
  const cells = [];
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 5; c += 1) cells.push(advBox(40 + c * 32, 44 + r * 28, 28, 24, CRT.greenDim, 0.08));
  const body = [
    label(14, 18, 'PERIODIC TRENDS: Z_eff, IE & SIZE', { fill: CRT.cyan, size: 9.5 }),
    ...cells,
    `<rect x="${40 + 4 * 32}" y="44" width="28" height="24" rx="4" fill="${CRT.cyan}" fill-opacity="0.22" stroke="${CRT.cyan}" stroke-width="1.4"/>`,
    arrow(44, 34, 196, 34, CRT.cyan, 2),
    label(200, 32, 'Z_eff, IE, EN ↑', { fill: CRT.cyan, size: 7.4 }),
    arrow(28, 46, 28, 132, CRT.amber, 2),
    label(14, 144, 'atomic radius ↑', { fill: CRT.amber, size: 7.2, weight: 'normal' }),
    advCard(212, 44, 134, 84, 'ISOELECTRONIC SERIES', ['same electron count', 'more protons = smaller', 'Mg²⁺ < Na⁺ < F⁻ < O²⁻'], CRT.green),
    label(14, 170, 'Ionization jumps when electrons leave a new inner shell.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 186, 'O < N and B < Be drops come from pairing repulsion and subshell energy.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Periodic trends for effective nuclear charge, ionization energy, and radius', body);
}

function renderAdvBornHaber() {
  const body = [
    label(14, 18, 'BORN-HABER CYCLE: NaCl', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 32, 112, 42, 'Na(s) + ½Cl₂(g)', ['elements'], CRT.amber),
    advCard(246, 32, 100, 42, 'Na⁺(g) + Cl⁻(g)', ['separated ions'], CRT.amber),
    advCard(126, 92, 108, 42, 'NaCl(s)', ['lattice solid'], CRT.green),
    arrow(126, 54, 132, 36, CRT.cyan, 1.8),
    arrow(240, 36, 246, 54, CRT.cyan, 1.8),
    arrow(220, 72, 190, 92, CRT.red, 1.8),
    label(130, 54, '+IE', { fill: CRT.red, size: 6.8, weight: 'normal' }),
    label(224, 48, '−EA', { fill: CRT.cyan, size: 6.8, weight: 'normal' }),
    label(198, 86, '−ΔH_lattice', { fill: CRT.red, size: 6.8, weight: 'normal' }),
    label(14, 138, 'Steps: sublimation → ionization → bond break → electron gain → lattice formation', { fill: CRT.muted, size: 6.9, weight: 'normal' }),
    label(14, 154, 'ΔH_f = ΔH_sub + IE + ½D + EA + (−ΔH_lattice)', { fill: CRT.green, size: 7.4 }),
    label(14, 176, 'Lattice energy grows with ion charge and shrinks with ion size.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Born-Haber cycle for sodium chloride lattice energy', body);
}

function renderAdvNomenclature() {
  const body = [
    label(14, 18, 'INORGANIC & ACID NOMENCLATURE', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 32, 156, 52, 'STOCK NOTATION', ['Cu²⁺ → copper(II)', 'Fe³⁺ → iron(III)'], CRT.cyan),
    advCard(188, 32, 156, 52, 'HYDRATES', ['CuSO₄·5H₂O', 'copper(II) sulfate pentahydrate'], CRT.green),
    advCard(14, 96, 156, 52, 'OXYACIDS', ['HClO₄ → perchloric acid', 'HClO → hypochlorous acid'], CRT.amber),
    advCard(188, 96, 156, 52, 'BINARY ACIDS', ['HCl → hydrochloric acid', 'H₂S → hydrosulfuric acid'], CRT.red),
    label(14, 170, 'Stock numbers give metal charge; prefixes count water or ligand units.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 186, 'Oxyacid names depend on the number of oxygen atoms.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Inorganic and acid nomenclature reference: Stock notation, hydrates, oxyacids, binary acids', body);
}

function renderAdvFormalCharge() {
  const body = [
    label(14, 18, 'FORMAL CHARGE & RESONANCE', { fill: CRT.cyan, size: 9.5 }),
    advCard(14, 34, 152, 44, 'FORMAL CHARGE', ['FC = V − N − B/2', 'minimize charges'], CRT.amber),
    advBox(188, 34, 156, 44, CRT.cyan, 0.05),
    label(196, 50, 'BOND ORDER IN NITRATE', { fill: CRT.cyan, size: 7.4 }),
    label(196, 66, '4 bonding pairs / 3 N–O = 1.33', { fill: CRT.muted, size: 7, weight: 'normal' }),
    `<circle cx="180" cy="118" r="22" fill="${CRT.green}" fill-opacity="0.12" stroke="${CRT.green}" stroke-width="1.6"/>`,
    label(180, 122, 'N', { fill: CRT.green, size: 11, anchor: 'middle' }),
    `<circle cx="116" cy="118" r="18" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.5"/>`,
    `<circle cx="180" cy="166" r="18" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.5"/>`,
    `<circle cx="244" cy="118" r="18" fill="${CRT.red}" fill-opacity="0.1" stroke="${CRT.red}" stroke-width="1.5"/>`,
    label(116, 122, 'O', { fill: CRT.red, size: 9, anchor: 'middle' }),
    label(180, 170, 'O', { fill: CRT.red, size: 9, anchor: 'middle' }),
    label(244, 122, 'O', { fill: CRT.red, size: 9, anchor: 'middle' }),
    arrow(136, 110, 158, 114, CRT.amber, 1.6),
    arrow(202, 114, 224, 110, CRT.amber, 1.6),
    arrow(180, 140, 180, 148, CRT.amber, 1.6),
    label(280, 110, 'resonance', { fill: CRT.amber, size: 7, weight: 'normal' }),
    label(280, 122, 'average', { fill: CRT.amber, size: 7, weight: 'normal' }),
    label(280, 134, 'structure', { fill: CRT.amber, size: 7, weight: 'normal' }),
    label(14, 186, 'Resonance spreads bonding electrons; the hybrid is lower in energy than any single form.', { fill: CRT.muted, size: 7, weight: 'normal' })
  ].join('');
  return frame('Formal charge formula and resonance hybrid bond order in nitrate', body);
}

function renderAdvHybridization() {
  const rows = [
    ['sp', '2', 'linear', '2σ'],
    ['sp²', '3', 'trigonal planar', '3σ'],
    ['sp³', '4', 'tetrahedral', '4σ'],
    ['sp³d', '5', 'trig bipyramidal', '5σ'],
    ['sp³d²', '6', 'octahedral', '6σ']
  ];
  const body = [
    label(14, 18, 'VSEPR, HYBRIDIZATION & σ/π BONDS', { fill: CRT.cyan, size: 9.2 }),
    advBox(14, 30, 330, 18, CRT.cyan, 0.08),
    label(24, 43, 'hybrid', { fill: CRT.cyan, size: 7.2 }),
    label(104, 43, 'steric #', { fill: CRT.cyan, size: 7.2 }),
    label(168, 43, 'electron geometry', { fill: CRT.cyan, size: 7.2 }),
    label(300, 43, 'σ bonds', { fill: CRT.cyan, size: 7.2 }),
    ...rows.map((r, i) => {
      const y = 52 + i * 22;
      return advBox(14, y, 330, 18, i % 2 ? CRT.green : CRT.greenDim, 0.05)
        + label(28, y + 13, r[0], { fill: CRT.green, size: 8 })
        + label(126, y + 13, r[1], { fill: CRT.muted, size: 7.4, weight: 'normal' })
        + label(168, y + 13, r[2], { fill: CRT.muted, size: 7.2, weight: 'normal' })
        + label(310, y + 13, r[3], { fill: CRT.amber, size: 7.4, weight: 'normal' });
    }),
    label(14, 174, 'Single bond = 1σ. Double bond = 1σ + 1π. Triple bond = 1σ + 2π.', { fill: CRT.muted, size: 7, weight: 'normal' }),
    label(14, 188, 'Lone pairs compress bond angles: SF₄ seesaw, ClF₃ T-shaped, XeF₄ square planar.', { fill: CRT.muted, size: 6.9, weight: 'normal' })
  ].join('');
  return frame('Hybridization and VSEPR geometry table up to steric number six', body);
}

export default {
  'chem-adv-uncertainty-prop': { title: 'Uncertainty Propagation', caption: 'Absolute uncertainties add for sums and differences; fractional uncertainties add for products and quotients.', render: renderAdvUncertaintyProp },
  'chem-adv-calibration-curve': { title: 'Units, Density & Calibration', caption: 'Dimensional analysis converts units, density links mass and volume, and calibration curves turn signal into concentration.', render: renderAdvCalibrationCurve },
  'chem-adv-distillation': { title: 'Distillation & Chromatography', caption: 'Fractional distillation separates by boiling point; chromatography separates by partition and gives the retention factor R_f.', render: renderAdvDistillation },
  'chem-adv-mass-spec-detail': { title: 'Mass Spectrum Detail', caption: 'Copper isotope peaks at m/z 63 and 65 give the weighted average atomic mass.', render: renderAdvMassSpecDetail },
  'chem-adv-rydberg-levels': { title: 'Rydberg Levels', caption: 'Electron falls between hydrogen energy levels emit photons with energy set by the Rydberg equation.', render: renderAdvRydbergLevels },
  'chem-adv-quantum-boxes': { title: 'Quantum Boxes', caption: 'Orbital box diagrams show the anomalous chromium and copper configurations.', render: renderAdvQuantumBoxes },
  'chem-adv-pes-spectrum': { title: 'PES Spectrum', caption: 'Photoelectron spectrum peaks show subshell binding energy and electron count.', render: renderAdvPesSpectrum },
  'chem-adv-zeff-trends': { title: 'Z_eff Trends', caption: 'Effective nuclear charge, ionization energy, and electronegativity rise across a period while radius increases down a group.', render: renderAdvZeffTrends },
  'chem-adv-born-haber': { title: 'Born-Haber Cycle', caption: 'Born-Haber cycle steps connect formation enthalpy to lattice energy for sodium chloride.', render: renderAdvBornHaber },
  'chem-adv-nomenclature': { title: 'Nomenclature Reference', caption: 'Stock notation, hydrates, oxyacids, and binary acid naming patterns.', render: renderAdvNomenclature },
  'chem-adv-formal-charge': { title: 'Formal Charge', caption: 'Formal charge formula and the resonance hybrid bond order of nitrate.', render: renderAdvFormalCharge },
  'chem-adv-hybridization': { title: 'Hybridization & VSEPR', caption: 'Hybridization and electron geometry table for steric numbers two through six.', render: renderAdvHybridization }
};
