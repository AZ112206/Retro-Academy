import fs from 'node:fs';

const path = 'src/Game play/High School game play/Main console/studio/textbooks/science/chemistry/advanced/textbook.json';
const t = JSON.parse(fs.readFileSync(path, 'utf8'));

const apFormulas = [
  { name: 'Moles from mass', equation: 'n = m/M', latex: 'n = \\frac{m}{M}', variables: 'n=moles, m=mass, M=molar mass' },
  { name: 'Particles from moles', equation: 'N = n * N_A', latex: 'N = n N_A', variables: 'N=particles, N_A=6.022e23' },
  { name: 'Molarity', equation: 'M = n/V', latex: 'M = \\frac{n}{V}', variables: 'M=molarity, V=volume (L)' },
  { name: 'Ideal gas law', equation: 'PV = nRT', latex: 'PV = nRT', variables: 'P=pressure, V=volume, T=temperature (K)' },
  { name: 'Combined gas law', equation: 'P1 V1 / T1 = P2 V2 / T2', latex: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}', variables: 'changing conditions' },
  { name: 'Partial pressure', equation: 'P_A = X_A P_total', latex: 'P_A = X_A P_{total}', variables: 'X_A=mole fraction' },
  { name: 'Dalton total pressure', equation: 'P_total = P_A + P_B + ...', latex: 'P_{total} = P_A + P_B + \\cdots', variables: 'sum of partial pressures' },
  { name: 'Density', equation: 'D = m/V', latex: 'D = \\frac{m}{V}', variables: 'D=density' },
  { name: 'Kinetic energy', equation: 'KE = 1/2 m v^2', latex: 'KE = \\frac{1}{2}mv^2', variables: 'm=mass, v=velocity' },
  { name: 'Specific heat', equation: 'q = m c ΔT', latex: 'q = mc\\Delta T', variables: 'q=heat, c=specific heat' },
  { name: 'Enthalpy reaction', equation: 'ΔH° = Σ ΔH°f(products) - Σ ΔH°f(reactants)', latex: '\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants})', variables: 'standard enthalpy' },
  { name: 'Entropy reaction', equation: 'ΔS° = Σ S°(products) - Σ S°(reactants)', latex: '\\Delta S^\\circ = \\sum S^\\circ(\\text{products}) - \\sum S^\\circ(\\text{reactants})', variables: 'standard entropy' },
  { name: 'Gibbs free energy', equation: 'ΔG° = ΔH° - T ΔS°', latex: '\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ', variables: 'T=temperature (K)' },
  { name: 'Gibbs and K', equation: 'ΔG° = -RT ln K', latex: '\\Delta G^\\circ = -RT \\ln K', variables: 'R=gas constant' },
  { name: 'Gibbs reaction', equation: 'ΔG° = -n F E°', latex: '\\Delta G^\\circ = -nFE^\\circ', variables: 'n=moles e-, F=96485 C' },
  { name: 'Nernst equation', equation: 'E = E° - (RT/nF) ln Q', latex: 'E = E^\\circ - \\frac{RT}{nF}\\ln Q', variables: 'Q=reaction quotient' },
  { name: 'Rate constant first order', equation: 'ln[A]_t - ln[A]_0 = -k t', latex: '\\ln[A]_t - \\ln[A]_0 = -kt', variables: 'first-order integrated' },
  { name: 'Half life first order', equation: 't_1/2 = 0.693/k', latex: 't_{1/2} = \\frac{0.693}{k}', variables: 'first-order' },
  { name: 'Second order integrated', equation: '1/[A]_t - 1/[A]_0 = k t', latex: '\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt', variables: 'second-order' },
  { name: 'Zero order integrated', equation: '[A]_t - [A]_0 = -k t', latex: '[A]_t - [A]_0 = -kt', variables: 'zero-order' },
  { name: 'Equilibrium constant Kc', equation: 'Kc = [C]^c[D]^d / [A]^a[B]^b', latex: 'K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}', variables: 'for aA+bB<->cC+dD' },
  { name: 'Kp from Kc', equation: 'Kp = Kc (RT)^Δn', latex: 'K_p = K_c(RT)^{\\Delta n}', variables: 'Δn=change in moles gas' },
  { name: 'Water autoionization', equation: 'Kw = [H3O+][OH-] = 1.0e-14', latex: 'K_w = [H_3O^+][OH^-] = 1.0\\times10^{-14}', variables: 'at 25 C' },
  { name: 'pH', equation: 'pH = -log[H3O+]', latex: 'pH = -\\log[H_3O^+]', variables: 'hydronium concentration' },
  { name: 'pOH', equation: 'pOH = -log[OH-]', latex: 'pOH = -\\log[OH^-]', variables: 'hydroxide concentration' },
  { name: 'pH + pOH', equation: 'pH + pOH = 14', latex: 'pH + pOH = 14', variables: 'at 25 C' },
  { name: 'Henderson-Hasselbalch', equation: 'pH = pKa + log([A-]/[HA])', latex: 'pH = pK_a + \\log\\frac{[A^-]}{[HA]}', variables: 'buffer' },
  { name: 'Ka', equation: 'Ka = [H3O+][A-]/[HA]', latex: 'K_a = \\frac{[H_3O^+][A^-]}{[HA]}', variables: 'acid dissociation' },
  { name: 'Kb', equation: 'Kb = [OH-][HB+]/[B]', latex: 'K_b = \\frac{[OH^-][HB^+]}{[B]}', variables: 'base dissociation' },
  { name: 'Ka*Kb = Kw', equation: 'Ka * Kb = Kw', latex: 'K_a K_b = K_w', variables: 'conjugate pair' },
  { name: 'Beer-Lambert', equation: 'A = ε b c', latex: 'A = \\varepsilon b c', variables: 'absorbance' },
  { name: 'Coulomb law', equation: 'F ∝ q1 q2 / r^2', latex: 'F \\propto \\frac{q_1 q_2}{r^2}', variables: 'electrostatic force' },
  { name: 'Photon energy', equation: 'E = h ν', latex: 'E = h\\nu', variables: 'h=6.626e-34 J s' },
  { name: 'Wave speed', equation: 'c = λ ν', latex: 'c = \\lambda \\nu', variables: 'c=2.998e8 m/s' },
  { name: 'Mass defect energy', equation: 'E = m c^2', latex: 'E = mc^2', variables: 'mass-energy' },
  { name: 'Formal charge', equation: 'FC = V - N - B/2', latex: 'FC = V - N - \\frac{B}{2}', variables: 'V=valence, N=nonbonding, B=bonding' },
  { name: 'Mole fraction', equation: 'X_A = n_A / n_total', latex: 'X_A = \\frac{n_A}{n_{total}}', variables: 'mole fraction' },
  { name: 'Heat capacity', equation: 'q = C ΔT', latex: 'q = C\\Delta T', variables: 'C=heat capacity' },
  { name: 'Gibbs and E', equation: 'ΔG = -n F E_cell', latex: '\\Delta G = -nFE_{cell}', variables: 'electrochemistry' },
];

let idCounter = 1000;
const sections = [];
t.units.forEach((u) => u.chapters.forEach((c) => c.sections.forEach((s) => sections.push(s))));

// find zero-formula sections first
const zeroSections = sections.filter((s) => !(s.formulas && s.formulas.length));
const targetSections = zeroSections.length ? zeroSections : sections;

let idx = 0;
for (const f of apFormulas) {
  const sec = targetSections[idx % targetSections.length];
  if (!sec.formulas) sec.formulas = [];
  sec.formulas.push({
    id: `form-chem-adv-ap-${idCounter++}`,
    name: f.name,
    equation: f.equation,
    latex: f.latex,
    variables: f.variables,
  });
  idx++;
}

fs.writeFileSync(path, JSON.stringify(t, null, 2));
console.log('added', apFormulas.length, 'formulas to advanced chemistry');
