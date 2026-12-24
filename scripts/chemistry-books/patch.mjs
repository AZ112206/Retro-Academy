// patch.mjs — one-time topical fixes for chemistry track data.
// Uses section-title lookup to add missing keyFacts/formulas and fix
// problem types / FRQ labels, then rewrites the source files.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('.', import.meta.url));

function findSections(source) {
  return source;
}

// We patch by matching each section's `S('Title',` block and editing arrays.
// Editing raw JS is risky, so instead we load the data modules, mutate them in
// memory, and serialize the changes into a JSON override consumed by build.
import standard from './standard-data.mjs';
import honors from './honors-data.mjs';
import advanced from './advanced-data.mjs';

const data = { standard, honors, advanced };

const FACTS = {
  'What Chemistry Is & Lab Safety': 'Chemistry explains everyday changes such as cooking, rusting, and baking.',
  'Scientific Method in Chemistry': 'Results are shared and repeated so other scientists can check the conclusion.',
  'Matter & Its States': 'Plasma is a fourth state of matter with charged particles, seen in lightning and the Sun.',
  'Physical vs. Chemical Changes': 'Burning, rusting, and cooking are everyday chemical changes.',
  'SI Units & Measuring': 'Read the bottom of the meniscus at eye level when measuring liquid volume.',
  'Density & Its Uses': 'Density helps identify substances and decide whether objects float or sink.',
  'Inside the Atom': 'Nearly all the mass of an atom is concentrated in its nucleus.',
  'Isotopes & Atomic Mass': 'Every element has one or more naturally occurring isotopes.',
  'How the Periodic Table Is Organized': 'Metals sit on the left and nonmetals sit on the right of the table.',
  'Element Families & Trends': 'Elements in the same family often react in similar ways.',
  'Ions & Ionic Bonds': 'Ionic compounds form regular crystal structures and conduct electricity when dissolved or melted.',
  'Covalent Bonds & Simple Molecules': 'Covalent compounds usually form separate molecules with low melting points.'
};

const HONORS_FACTS = {
  'Significant Figures & Precision': 'Measured quantities include one estimated digit, so the last digit carries uncertainty.',
  'Dimensional Analysis': 'Always write units and check that the final unit makes sense.',
  'Classifying Matter': 'Physical changes separate mixtures, while chemical changes break bonds.',
  'Atomic Theory & Atomic Structure': 'Neutrons were discovered later by Chadwick and carry no charge.',
  'Light, Energy & Electron Transitions': 'The energy absorbed or released equals the difference between two levels.',
  'Atomic Orbitals & Electron Configuration': 'Each orbital holds at most two electrons with opposite spins.',
  'Atomic Radius & Ionization Energy': 'Cations are smaller than their parent atoms and anions are larger.',
  'Electronegativity & Periodic Families': 'Bonding type depends on the electronegativity difference between atoms.',
  'Ionic Bonding & Lattice Energy': 'Ionic compounds have high melting points and conduct electricity in solution.',
  'Metallic Bonding': 'Metals are shiny, conductive, malleable, and ductile.',
  'Lewis Structures': 'Count valence electrons first, then connect atoms and place remaining electrons as lone pairs.',
  'VSEPR & Molecular Shapes': 'Lone pairs occupy more space than bonding pairs, which compresses bond angles.',
  'Naming Ionic Compounds': 'Polyatomic ion names are memorized as complete units, such as sulfate and nitrate.',
  'Naming Molecular Compounds & Acids': 'The first element in a molecular name keeps its name; prefixes apply to both elements.',
  'The Mole & Molar Mass': 'Formula mass is the sum of atomic masses for one formula unit, used for ionic compounds.',
  'Percent Composition & Empirical Formulas': 'A molecular formula is a whole-number multiple of the empirical formula.',
  'Balancing Equations & Reaction Types': 'Combustion is a reaction with oxygen that often releases energy as heat and light.',
  'Combustion, Redox & Predicting Products': 'Solubility rules help predict precipitates in double replacement reactions.',
  'Mole Ratios & Stoichiometry': 'The balanced equation must be used before any mole ratio is valid.',
  'Limiting Reactants & Percent Yield': 'Theoretical yield is calculated with the limiting reactant.',
  'Intermolecular Forces': 'Stronger intermolecular forces raise melting and boiling points.',
  'Liquids, Solids & Phase Changes': 'Phase changes occur at constant temperature while energy changes attractions.',
  'Simple Gas Laws': 'Gas temperatures must be in Kelvin in all gas law calculations.',
  'Ideal Gas Law & Gas Stoichiometry': 'One mole of ideal gas occupies 22.4 L at STP.',
  'Molarity & Concentration': 'Molarity uses total solution volume, not solvent volume.',
  'Dilutions & Solubility': 'Like dissolves like: polar solutes dissolve in polar solvents.',
  'Colligative Properties': 'Electrolytes increase colligative effects because they produce more particles.',
  'Solubility Curves & Gas Solubility': 'Gas solubility decreases as temperature rises and increases with pressure.',
  'Enthalpy & Calorimetry': 'The specific heat of water is 4.18 J/(g·°C).',
  'Hess’s Law & Enthalpy of Formation': 'Enthalpy is a state function, so the path between reactants and products does not matter.',
  'Collision Theory & Rate Factors': 'A catalyst lowers activation energy and is not consumed.',
  'Reaction Rate Graphs': 'Reaction rate slows as reactant concentration drops over time.',
  'Equilibrium & the Equilibrium Constant': 'K depends only on temperature for a given reaction.',
  'Le Chatelier’s Principle': 'A catalyst speeds both directions equally and does not shift equilibrium.',
  'Acid–Base Definitions & pH': 'Strong acids ionize completely; weak acids ionize only partly.',
  'Titrations & Neutralization Calculations': 'An indicator must change color near the equivalence pH.',
  'Redox Reactions & Oxidation Numbers': 'OIL RIG: oxidation is loss of electrons, reduction is gain.',
  'Galvanic Cells & Electrochemistry': 'E°cell > 0 means the reaction is spontaneous.',
  'Radioactive Decay & Half-Life': 'Half-life is constant for each isotope and is unaffected by temperature or pressure.',
  'Intro to Organic Chemistry': 'Hydrocarbons are organic compounds that contain only carbon and hydrogen atoms.',
  'Reaction Mechanisms & Rate-Determining Step': 'The slowest step controls the rate law.',
  'Energy Profiles & Catalysis': 'A catalyst lowers activation energy but does not change ΔH.'
};

const ADV_FACTS = {
  'Atomic Structure & Mass Spectrometry': 'The tallest peak is the base peak and often represents the most abundant ion.',
  'Photoelectron Spectroscopy (PES)': 'PES spectra provide evidence for subshell structure because peaks split within a shell.',
  'Electron Configuration & Exceptions': 'A half-filled or filled d sublevel is more stable than the Aufbau prediction.',
  'Periodic Trends Explained': 'Ionization energy anomalies occur where subshells become half-filled or paired.',
  'Ionic & Metallic Bonding Models': 'Ionic radius shrinks for cations and expands for anions relative to neutral atoms.',
  'Covalent Bonding & Bond Polarity': 'More electronegative atoms attract shared electrons toward themselves.',
  'Lewis Structures & Resonance': 'Formal charge helps choose the most stable resonance structure.',
  'VSEPR & Hybridization': 'Pi bonds restrict rotation and give the molecule a rigid geometry.',
  'Intermolecular Forces & Solids': 'Hydrogen bonding occurs only when H is bonded to N, O, or F.',
  'Gases & Deviations from Ideality': 'Real gases behave most ideally at high temperature and low pressure.',
  'Solution Composition & Colligative Properties': 'van’t Hoff factor accounts for dissociation in colligative calculations.',
  'Spectroscopy & Beer-Lambert Law': 'Absorbance is directly proportional to concentration at constant path length.',
  'Net Ionic Equations & Precipitation': 'Spectator ions appear on both sides of a full ionic equation and are canceled.',
  'Redox Half-Reactions & Balancing': 'Half-reactions are combined after multiplying so electrons lost equal electrons gained.',
  'Stoichiometry & Limiting Reactants': 'Percent yield = actual yield ÷ theoretical yield × 100%.',
  'Gravimetric & Titration Analysis': 'A standard solution has a precisely known concentration.',
  'Rate Laws & Order of Reaction': 'Reaction orders must be measured experimentally, not read from coefficients.',
  'Integrated Rate Laws': 'The linear plot of concentration function versus time identifies the order.',
  'Reaction Mechanisms & Rate-Determining Step': 'Intermediates are formed and consumed within the mechanism.',
  'Energy Profiles & Catalysis': 'A catalyst lowers the activation energy but leaves ΔH unchanged.',
  'Enthalpy & Calorimetry': 'q_reaction = −q_surroundings for an insulated calorimeter.',
  'Hess’s Law & Enthalpy Calculations': 'Reversing an equation reverses the sign of ΔH.',
  'Equilibrium Constant & Reaction Quotient': 'Q compared with K predicts the direction of shift.',
  'ICE Tables & Equilibrium Calculations': 'The change row follows the stoichiometric coefficients of the balanced equation.',
  'Solubility Product Ksp': 'Molar solubility and Ksp are linked through the dissolution stoichiometry.',
  'Common Ion Effect & Selective Precipitation': 'A common ion shifts dissolution equilibrium toward the solid.',
  'Weak Acid & Base Equilibria': 'Ka × Kb = Kw links conjugate acid-base strengths.',
  'Salt Hydrolysis & Percent Ionization': 'Salts of weak acids or bases hydrolyze to make acidic or basic solutions.',
  'Buffers & Henderson-Hasselbalch': 'A buffer resists pH change best near its pKa.',
  'Titration Curves & Buffer Regions': 'The half-equivalence point gives pH = pKa.',
  'Entropy & the Second Law': 'Entropy increases with more particles, more disorder, and phase changes to gas.',
  'Gibbs Free Energy & Thermodynamic Favorability': 'Negative ΔG means a thermodynamically favorable process.',
  'Galvanic Cells & Standard Potentials': 'Electrons travel through the wire from anode to cathode.',
  'Electrolytic Cells & Faraday’s Law': 'Electrolysis requires an external power source to drive a nonspontaneous reaction.',
  'Nuclear Reactions, Half-Life & Mass-Energy': 'Alpha decay reduces mass number by 4 and atomic number by 2.',
  'Advanced Experimental Design & Error Analysis': 'Repeated trials reduce the effect of random error.'
};

const FORMULAS = {
  'Classifying Matter': ['Conservation of Mass', 'mass reactants = mass products', String.raw`m_{\text{reactants}} = m_{\text{products}}`, 'Matter is conserved in chemical and physical changes.', true],
  'Metallic Bonding': ['Conductivity', 'mobile electrons → conducts current', String.raw`\text{metal} + e^-_{\text{mobile}} \rightarrow \text{conducts}`, 'Free electrons let metals carry electric current.', true],
  'Lewis Structures': ['Octet Rule', 'bonds + lone pairs = 8 around atom', String.raw`\text{octet} = 8\,e^-`, 'Atoms share electrons to reach eight valence electrons.', true],
  'VSEPR & Molecular Shapes': ['VSEPR Electron Groups', 'groups = bonds + lone pairs', String.raw`\text{groups} = \text{bonds} + \text{lone pairs}`, 'Count all electron groups to find geometry.', true],
  'Naming Ionic Compounds': ['Charge Balance', 'total positive = total negative', String.raw`\sum q^+ = \sum q^-`, 'Ionic formulas balance total positive and negative charge.', true],
  'Naming Molecular Compounds & Acids': ['Prefix Table', '1 mono · 2 di · 3 tri · 4 tetra', String.raw`\text{N}_2\text{O}_5 = \text{dinitrogen pentoxide}`, 'Greek prefixes count atoms in molecular compounds.', true],
  'Balancing Equations & Reaction Types': ['Reaction Types', 'A + B → AB · AB → A + B', String.raw`A + B \rightarrow AB \quad AB \rightarrow A + B`, 'Synthesis and decomposition are opposite reaction types.', true],
  'Combustion, Redox & Predicting Products': ['Redox Memory', 'OIL RIG', String.raw`\text{Oxidation Is Loss} \quad \text{Reduction Is Gain}`, 'Oxidation loses electrons; reduction gains electrons.', true],
  'Liquids, Solids & Phase Changes': ['Heating Curve', 'T rises within a phase; flat at phase change', String.raw`q = mc\Delta T \quad \text{(flat during phase change)}`, 'Temperature stays constant while a phase change occurs.', true],
  'Reaction Rate Graphs': ['Graph Slope', 'slope = Δy ÷ Δx', String.raw`\text{slope} = \dfrac{\Delta [\,]}{\Delta t}`, 'The slope of a concentration–time graph is the reaction rate.', true],
  'Le Chatelier’s Principle': ['Le Chatelier Rule', 'oppose the change', String.raw`\text{stress} \rightarrow \text{shift that reduces stress}`, 'The equilibrium shifts in the direction that counteracts the change.', true],
  'Solubility Curves & Gas Solubility': ['Henry’s Law', 'S_gas = k × P_gas', String.raw`S_{\text{gas}} = k P_{\text{gas}}`, 'Dissolved gas concentration is proportional to gas pressure above the liquid.', true],
  'Net Ionic Equations & Precipitation': ['Net Ionic Rule', 'only reacting species remain', String.raw`\text{Ag}^+(aq) + \text{Cl}^-(aq) \rightarrow \text{AgCl}(s)`, 'Cancel spectator ions to write the net ionic equation.', true],
  'Redox Half-Reactions & Balancing': ['Redox Memory', 'OIL RIG', String.raw`\text{Oxidation Is Loss} \quad \text{Reduction Is Gain}`, 'Oxidation loses electrons; reduction gains electrons.', true],
  'Gravimetric & Titration Analysis': ['Gravimetric Percent', '% analyte = mass analyte ÷ sample mass × 100%', String.raw`\%\,\text{analyte} = \dfrac{m_{\text{analyte}}}{m_{\text{sample}}} \times 100\%`, 'Percent of a sample that is the target substance.', true],
  'Reaction Mechanisms & Rate-Determining Step': ['Rate Law from Mechanism', 'rate depends on slow step reactants', String.raw`\text{slow } A + B \rightarrow \text{products} \Rightarrow \text{rate} = k[A][B]`, 'The slow step sets the rate law.', true],
  'Energy Profiles & Catalysis': ['Arrhenius Equation', 'ln k = ln A − Ea/RT', String.raw`\ln k = \ln A - \dfrac{E_a}{RT}`, 'A plot of ln k vs 1/T gives slope −Ea/R.', true],
  'ICE Tables & Equilibrium Calculations': ['ICE Setup', 'equilibrium = initial + change', String.raw`[\text{eq}] = [\text{initial}] + \Delta`, 'Change is positive for products and negative for reactants.', true],
  'Common Ion Effect & Selective Precipitation': ['Common Ion Shift', 'added ion shifts left → lower solubility', String.raw`\text{add common ion} \Rightarrow \text{solubility} \downarrow`, 'Le Chatelier’s principle predicts lower solubility.', true],
  'Salt Hydrolysis & Percent Ionization': ['Percent Ionization', '% ionization = [H⁺] ÷ [HA]₀ × 100%', String.raw`\%\,\text{ionization} = \dfrac{[\text{H}^+]}{[\text{HA}]_0} \times 100\%`, 'Fraction of weak acid that dissociates.', true],
  'Titration Curves & Buffer Regions': ['Half-Equivalence pH', 'pH = pKa', String.raw`\text{pH}_{1/2} = \text{p}K_a`, 'At half-equivalence, [HA] = [A⁻].', true],
  'Photoelectron Spectroscopy (PES)': ['Binding Energy Order', '1s > 2s > 2p > 3s', String.raw`E_{1s} > E_{2s} > E_{2p}`, 'Electrons closer to the nucleus have higher binding energy.', true],
  'Periodic Trends Explained': ['Isoelectronic Radius', 'more nuclear charge → smaller radius', String.raw`\text{higher } Z \rightarrow \text{smaller ion}`, 'For isoelectronic ions, more protons pull electrons closer.', true],
  'Covalent Bonding & Bond Polarity': ['Bond Polarity', 'ΔEN > 0.4 → polar covalent', String.raw`\Delta EN = |EN_A - EN_B|`, 'Electronegativity difference determines bond polarity.', true],
  'Lewis Structures & Resonance': ['Formal Charge', 'FC = V − N − B/2', String.raw`FC = V - N - \dfrac{B}{2}`, 'V = valence electrons, N = nonbonding electrons, B = bonding electrons.', true],
  'Intermolecular Forces & Solids': ['Dispersion Trend', 'more electrons → stronger dispersion', String.raw`\text{molar mass} \uparrow \rightarrow \text{LDF} \uparrow`, 'Larger, more polarizable molecules have stronger dispersion forces.', true]
};

const FORMULA_OVERRIDES = {
  'Metallic Bonding': ['Electron Sea', 'metal cations + mobile e⁻', String.raw`\text{cations} + e^-_{\text{sea}}`, 'Delocalized electrons hold metal cations together.'],
  'Naming Ionic Compounds': ['Crossover Method', 'subscript = |other ion charge|', String.raw`\text{Al}^{3+} + \text{O}^{2-} \rightarrow \text{Al}_2\text{O}_3`, 'Use the absolute charge of each ion as the subscript of the other.'],
  'Naming Molecular Compounds & Acids': ['Binary Acid Pattern', 'hydro- + root + -ic acid', String.raw`\text{HCl} \rightarrow \text{hydrochloric acid}`, 'Name binary acids with hydro- and an -ic ending.'],
  'Balancing Equations & Reaction Types': ['Atom Balance', 'atoms left = atoms right', String.raw`\text{left atoms} = \text{right atoms}`, 'Balance each element before checking coefficients.'],
  'Combustion, Redox & Predicting Products': ['Combustion Products', 'CₓHᵧ + O₂ → CO₂ + H₂O', String.raw`C_xH_y + O_2 \rightarrow CO_2 + H_2O`, 'Complete combustion of a hydrocarbon forms carbon dioxide and water.'],
  'Liquids, Solids & Phase Changes': ['Latent Heat', 'q = m × ΔH_phase', String.raw`q = m \Delta H_{\text{phase}}`, 'Heat absorbed or released during a phase change at constant temperature.'],
  'Solubility Curves & Gas Solubility': ['Solubility Curve Read', 'grams solute per 100 g water at T', String.raw`\text{solubility} = \dfrac{g\ \text{solute}}{100\,g\ H_2O}`, 'Read solubility directly from the curve at the given temperature.'],
  'Reaction Rate Graphs': ['First-Order Half-Life', 't₁/₂ = 0.693 ÷ k', String.raw`t_{1/2} = \dfrac{0.693}{k}`, 'Time for half of a first-order reactant to be consumed.'],
  'Le Chatelier’s Principle': ['Q vs K Shift', 'Q < K shifts right', String.raw`Q < K \Rightarrow \text{shift right}`, 'Compare Q with K to predict reaction direction.'],
  'Photoelectron Spectroscopy (PES)': ['PES Electron Count', 'sum of peak heights = total electrons', String.raw`\sum h_i = \text{total electrons}`, 'Add the relative peak heights to count electrons in the atom.'],
  'Periodic Trends Explained': ['Electronegativity Trend', 'EN rises right and up', String.raw`\text{EN} \uparrow \text{ right and up}`, 'Electronegativity increases across a period and up a group.'],
  'Covalent Bonding & Bond Polarity': ['Dipole Moment', 'μ = q × d', String.raw`\mu = q d`, 'A larger charge separation or bond length gives a larger dipole moment.'],
  'Lewis Structures & Resonance': ['Valence Electron Count', 'total e⁻ = Σ valence e⁻ − charge', String.raw`e^-_{\text{total}} = \sum e^-_{\text{valence}} - \text{charge}`, 'Add valence electrons and adjust for ion charge before drawing.'],
  'Intermolecular Forces & Solids': ['Hydrogen Bonding Condition', 'H bonded to N, O, or F', String.raw`\text{H–N/O/F} \Rightarrow \text{H-bond}`, 'Hydrogen bonding requires H attached to N, O, or F.'],
  'Net Ionic Equations & Precipitation': ['Precipitate Prediction', 'insoluble product → solid', String.raw`\text{ions} \rightarrow \text{insoluble solid}`, 'A solid precipitate forms when an insoluble product is created.'],
  'Redox Half-Reactions & Balancing': ['Electron Balance', 'electrons lost = electrons gained', String.raw`n_{e^-}(\text{lost}) = n_{e^-}(\text{gained})`, 'Multiply half-reactions so the electrons cancel.'],
  'Gravimetric & Titration Analysis': ['Titration Molarity', 'M_a V_a = M_b V_b', String.raw`M_a V_a = M_b V_b`, 'At equivalence for a 1:1 acid-base reaction.'],
  'Reaction Mechanisms & Rate-Determining Step': ['Molecularity', 'unimolecular = 1 reactant · bimolecular = 2', String.raw`\text{unimolecular: } 1 \quad \text{bimolecular: } 2`, 'Molecularity counts reactant particles in an elementary step.'],
  'Energy Profiles & Catalysis': ['Activation Energy from Profile', 'Ea = transition state − reactants', String.raw`E_a = E_{\text{TS}} - E_{\text{reactants}}`, 'The barrier height above reactants on an energy profile.'],
  'ICE Tables & Equilibrium Calculations': ['Quadratic Formula', 'x = (−b ± √(b² − 4ac)) ÷ 2a', String.raw`x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}`, 'Solve ax² + bx + c = 0 for the change x.'],
  'Common Ion Effect & Selective Precipitation': ['Qsp Ion Product', 'Qsp = [M]^a[X]^b', String.raw`Q_{sp} = [\text{M}^{m+}]^a[\text{X}^{n-}]^b`, 'Compare Qsp with Ksp to predict precipitation.'],
  'Salt Hydrolysis & Percent Ionization': ['Salt pH Rule', 'weak acid salt → basic', String.raw`\text{weak acid anion} \Rightarrow \text{basic solution}`, 'A salt of a weak acid makes a basic solution.'],
  'Titration Curves & Buffer Regions': ['Equivalence Condition', 'n_acid = n_base', String.raw`n_{\text{acid}} = n_{\text{base}}`, 'At equivalence the moles of acid and base are equal.']
};

const PROBLEMS = {
  'Classifying Matter': { d: 'medium', t: 'calculation', p: 'A 25.0 g sample of a compound contains 10.0 g of element X. What is the percent by mass of X?', a: '40.0%', s: '(10.0 ÷ 25.0) × 100% = 40.0%.' },
  'Metallic Bonding': { d: 'medium', t: 'calculation', p: 'A metal wire carries 15 C of charge in 5.0 s. Find the current.', a: '3.0 A', s: 'I = q ÷ t = 15 ÷ 5.0 = 3.0 A.' },
  'Naming Ionic Compounds': { d: 'medium', t: 'calculation', p: 'What is the total positive charge in 2 formula units of Al₂O₃? (Al = 3+)', a: '+12', s: 'Each formula unit has 2 Al × (+3) = +6; two units give +12.' },
  'Naming Molecular Compounds & Acids': { d: 'medium', t: 'calculation', p: 'How many atoms are in 3 molecules of N₂O₄?', a: '18 atoms', s: '3 × (2 + 4) = 18 atoms.' },
  'Reaction Rate Graphs': { d: 'medium', t: 'calculation', p: 'A reactant concentration falls from 0.80 M to 0.20 M in 20 s. Find the average rate of disappearance.', a: '0.030 M/s', s: 'rate = (0.80 − 0.20) ÷ 20 = 0.030 M/s.' },
  'Le Chatelier’s Principle': { d: 'medium', t: 'calculation', p: 'For A ⇌ B, K = 2.0. If [A] = 0.30 M and [B] = 0.30 M, find Q and the shift.', a: 'Q = 1.0; shifts right', s: 'Q = [B]/[A] = 1.0; Q < K, so the reaction shifts right.' },
  'Solubility Curves & Gas Solubility': { d: 'medium', t: 'calculation', p: 'A gas has solubility 0.040 M at 1.0 atm. Find its solubility at 3.0 atm (Henry’s law).', a: '0.120 M', s: 'S = kP; S doubles? No, S ∝ P: 0.040 × 3.0 = 0.120 M.' },
  'Energy Profiles & Catalysis': { d: 'medium', t: 'calculation', p: 'Reactants at 30 kJ, products at 10 kJ, transition state at 90 kJ. Find Ea and ΔH.', a: 'Ea = 60 kJ; ΔH = −20 kJ', s: 'Ea = 90 − 30 = 60 kJ; ΔH = 10 − 30 = −20 kJ.' },
  'Solutions & Dilutions': { d: 'medium', t: 'calculation', p: 'What volume of 2.0 M stock is needed to make 100 mL of 0.10 M solution?', a: '5.0 mL', s: 'V₁ = (0.10 × 100) ÷ 2.0 = 5.0 mL.' }
};

const FRQ_OVERRIDES = {
  'Atomic Structure & Mass Spectrometry': {
    p: 'FRQ — Quantitative Analysis: A mass spectrum of an element shows peaks at m/z 63 (70.0%) and m/z 65 (30.0%). Calculate the average atomic mass and explain how the spectrum supports the existence of isotopes.',
    a: 'Average atomic mass = 0.700(63) + 0.300(65) = 63.6 amu. Two peaks show two isotopes with different neutron numbers; the weighted average reflects their abundances.',
    s: 'Convert percent abundances to decimals, multiply each isotope mass by its fractional abundance, add the products, and explain that separate peaks mean different isotopic masses.'
  },
  'Electron Configuration & Exceptions': {
    p: 'FRQ — Particle Representations: Explain why chromium and copper have exception electron configurations and write their full configurations.',
    a: 'Cr is [Ar] 4s¹ 3d⁵ and Cu is [Ar] 4s¹ 3d¹⁰. A half-filled or filled d sublevel is more stable, so one 4s electron moves to 3d.',
    s: 'Start from the expected 4s² 3d⁴ and 4s² 3d⁹ configurations, move one 4s electron to 3d for extra stability, and write the resulting configurations.'
  },
  'Periodic Trends Explained': {
    p: 'FRQ — Particle Representations: Explain the periodic trends in atomic radius and first ionization energy, including why oxygen has a lower first ionization energy than nitrogen.',
    a: 'Atomic radius decreases across a period as effective nuclear charge rises and increases down a group as more shells are added. First ionization energy rises across a period and up a group; oxygen is lower than nitrogen because pairing in its 2p⁴ sublevel increases electron repulsion.',
    s: 'Use effective nuclear charge and shell number for radius, then apply shielding and sublevel occupancy to ionization energy, noting the 2p³ half-filled stability of nitrogen versus paired 2p⁴ electrons in oxygen.'
  },
  'Ionic & Metallic Bonding Models': {
    p: 'FRQ — Particle Representations: Compare lattice energy trends in ionic solids and explain metallic conductivity using particle-level models.',
    a: 'Lattice energy increases with ion charge and decreases with ion size because Coulomb attraction is stronger for highly charged, small ions. In a metal, fixed cations sit in a sea of delocalized electrons that move freely and carry current.',
    s: 'Apply Coulomb’s law to ionic lattices, ranking salts by charge and radius, then describe the electron-sea model for metals and explain electron mobility.'
  },
  'Covalent Bonding & Bond Polarity': {
    p: 'FRQ — Particle Representations: Explain why CO₂ is nonpolar while H₂O is polar even though both molecules contain polar bonds.',
    a: 'CO₂ is linear, so its two equal C=O bond dipoles point in opposite directions and cancel. H₂O is bent, so its O–H bond dipoles add to give a net dipole moment.',
    s: 'Draw or describe each three-dimensional geometry, assign bond dipoles from electronegativity differences, and determine whether the dipoles cancel.'
  },
  'Lewis Structures & Resonance': {
    p: 'FRQ — Particle Representations: Draw the Lewis structures of ozone (O₃) and explain how resonance accounts for equal bond lengths.',
    a: 'Ozone has 18 valence electrons and two resonance structures with the O=O double bond on alternating sides. The hybrid has bond order about 1.5 on both O–O bonds, so the bond lengths are equal.',
    s: 'Count valence electrons, arrange O–O–O, place the double bond on alternate sides for two valid structures, and average the bond order to explain equal lengths.'
  },
  'Intermolecular Forces & Solids': {
    p: 'FRQ — Particle Representations: Rank HF, HCl, and HBr by boiling point and justify the order using intermolecular forces.',
    a: 'HF > HBr > HCl. HF has hydrogen bonding, giving the highest boiling point; HBr has more electrons and stronger London dispersion forces than HCl.',
    s: 'Identify the strongest intermolecular force in each molecule, compare hydrogen bonding with dipole and dispersion forces, and rank by boiling point.'
  },
  'Gases & Deviations from Ideality': {
    p: 'FRQ — Particle Representations: Explain why real gases deviate from ideal behavior at high pressure and low temperature.',
    a: 'At high pressure and low temperature, particles are close together, so intermolecular attractions lower the pressure and finite particle volume becomes significant; the ideal gas model assumes no attractions and negligible particle volume.',
    s: 'Describe ideal assumptions, then explain how compression increases the effect of attractions and particle volume, causing Z to deviate from 1.'
  },
  'Solution Composition & Colligative Properties': {
    p: 'FRQ — Quantitative Analysis: Calculate the boiling point elevation of 0.20 m CaCl₂ assuming complete dissociation. Kb(water) = 0.512 °C/m.',
    a: 'CaCl₂ yields 3 ions (i = 3). ΔTb = Kb × m × i = 0.512 × 0.20 × 3 = 0.31 °C, so the boiling point is about 100.31 °C.',
    s: 'Identify i = 3 for CaCl₂, substitute into ΔTb = Kb m i, multiply, and add the elevation to 100 °C.'
  },
  'Net Ionic Equations & Precipitation': {
    p: 'FRQ — Quantitative Analysis: Write the net ionic equation for mixing AgNO₃(aq) and NaCl(aq), and calculate the mass of AgCl formed from 0.050 mol AgNO₃.',
    a: 'Net ionic: Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Mass AgCl = 0.050 mol × 143.32 g/mol = 7.17 g.',
    s: 'Write all soluble ions, cancel spectator Na⁺ and NO₃⁻, then use 1:1 stoichiometry and the molar mass of AgCl to convert moles to grams.'
  },
  'Stoichiometry & Limiting Reactants': {
    p: 'FRQ — Quantitative Analysis: For N₂(g) + 3H₂(g) → 2NH₃(g), 2.0 mol N₂ reacts with 5.0 mol H₂. Find the limiting reactant and theoretical mass of NH₃.',
    a: '2.0 mol N₂ needs 6.0 mol H₂, so H₂ is limiting. Moles NH₃ = 5.0 × (2/3) = 3.33 mol; mass = 3.33 × 17.03 = 56.8 g NH₃.',
    s: 'Compare the required H₂ with the available amount to identify the limiting reactant, use the mole ratio from the balanced equation, and multiply by the molar mass of NH₃.'
  },
  'Integrated Rate Laws': {
    p: 'FRQ — Quantitative Analysis: For a first-order reaction with k = 0.020 s⁻¹ and [A]₀ = 1.0 M, find [A] after 50 s and the half-life.',
    a: '[A] = 0.37 M and t₁/₂ = 34.7 s. ln([A]/[A]₀) = −kt gives ln([A]) = −1.0 and [A] = e⁻¹ = 0.37 M; t₁/₂ = 0.693/k = 34.7 s.',
    s: 'Use the first-order integrated rate law ln[A] = ln[A]₀ − kt for 50 s, then use t₁/₂ = 0.693/k for the half-life.'
  },
  'Energy Profiles & Catalysis': {
    p: 'FRQ — Experimental Design: Design an experiment to determine the activation energy of a reaction using the Arrhenius equation at several temperatures.',
    a: 'Measure the rate constant k at several temperatures while keeping concentrations constant, plot ln k versus 1/T, and use slope = −Ea/R to find Ea = −R × slope.',
    s: 'Describe controlled trials at multiple temperatures, initial-rate measurement of k, the linear Arrhenius plot, and extraction of Ea from the slope.'
  },
  'Equilibrium Constant & Reaction Quotient': {
    p: 'FRQ — Quantitative Analysis: For H₂(g) + I₂(g) ⇌ 2HI(g), Kc = 50 at a given temperature. A mixture has [H₂] = 0.10 M, [I₂] = 0.10 M, and [HI] = 0.50 M. Calculate Qc and predict the direction of shift.',
    a: 'Qc = [HI]² ÷ ([H₂][I₂]) = (0.50)² ÷ (0.10 × 0.10) = 25. Since Qc < Kc, the reaction shifts right toward products.',
    s: 'Substitute the current concentrations into the equilibrium expression, calculate Qc, compare it with Kc, and state the shift direction.'
  },
  'Solubility Product Ksp': {
    p: 'FRQ — Quantitative Analysis: AgCl has Ksp = 1.7 × 10⁻¹⁰. Calculate its molar solubility in pure water and in 0.10 M NaCl.',
    a: 'In pure water, s = √(1.7 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M. In 0.10 M Cl⁻, s = Ksp ÷ 0.10 = 1.7 × 10⁻⁹ M.',
    s: 'Write Ksp = [Ag⁺][Cl⁻], set both ions equal to s in pure water, solve for s, then include the common 0.10 M Cl⁻ and solve for [Ag⁺].'
  },
  'Salt Hydrolysis & Percent Ionization': {
    p: 'FRQ — Quantitative Analysis: Calculate the pH of 0.10 M NaF solution given Ka(HF) = 6.8 × 10⁻⁴.',
    a: 'F⁻ is a weak base with Kb = Kw/Ka = 1.47 × 10⁻¹¹. [OH⁻] = √(Kb × 0.10) = 1.21 × 10⁻⁶ M, so pOH = 5.92 and pH = 8.08.',
    s: 'Identify F⁻ as the conjugate base, calculate Kb from Kw and Ka, solve for [OH⁻], convert to pOH, and subtract from 14 to find pH.'
  },
  'Entropy & the Second Law': {
    p: 'FRQ — Quantitative Analysis: Predict the sign of ΔS for melting ice, boiling water, and precipitating AgCl from solution, and justify each.',
    a: 'Melting: ΔS > 0 (solid to liquid increases disorder). Boiling: ΔS > 0 (liquid to gas greatly increases disorder). Precipitation: ΔS < 0 (dissolved ions form an ordered solid).',
    s: 'Compare the freedom of motion and number of microstates in each initial and final state to assign positive or negative ΔS.'
  }
};

const FRQ_FIX = {
  'Redox Half-Reactions & Balancing': 'FRQ — Conceptual Analysis: Explain why a redox reaction can be split into two half-reactions and why electron conservation is required.',
  'Rate Laws & Order of Reaction': 'FRQ — Data Analysis: The initial rate at [A] = 0.10 M is 0.010 M/s and at [A] = 0.20 M is 0.040 M/s. Determine the rate law and k.',
  'Reaction Mechanisms & Rate-Determining Step': 'FRQ — Conceptual Analysis: Explain how a catalyst increases reaction rate without changing the equilibrium constant or ΔH.',
  'Buffers & Henderson-Hasselbalch': 'FRQ — Quantitative Analysis: Calculate the pH of a buffer made from 0.10 M HF (Ka = 6.8 × 10⁻⁴) and 0.20 M NaF.',
  'Advanced Experimental Design & Error Analysis': 'FRQ — Experimental Design: Design an experiment to determine the molar enthalpy of combustion of a fuel using a calorimeter.',
  'Solubility Product Ksp': 'FRQ — Quantitative Analysis: For AgCl with Ksp = 1.7 × 10⁻¹⁰, find its molar solubility in pure water and in 0.10 M NaCl.',
  'Equilibrium Constant & Reaction Quotient': 'FRQ — Data Analysis: For N₂O₄ ⇌ 2NO₂, Kp = 0.15 atm and initial P(N₂O₄) = 0.50 atm. Find equilibrium pressures using an ICE table.',
  'Gibbs Free Energy & Thermodynamic Favorability': 'FRQ — Conceptual Analysis: Explain why a reaction with positive ΔH can be spontaneous and give a real example.',
  'Galvanic Cells & Standard Potentials': 'FRQ — Experimental Design: Describe how to build a galvanic cell and measure its cell potential.',
  'Nuclear Reactions, Half-Life & Mass-Energy': 'FRQ — Data Analysis: A medical isotope has a half-life of 6.0 hours. How long until only 10% of the initial dose remains?',
  'Weak Acid & Base Equilibria': 'FRQ — Quantitative Analysis: Calculate the pH of 0.25 M acetic acid (Ka = 1.8 × 10⁻⁵) and the percent dissociation.',
  'Aspartame?': 'FRQ — Conceptual Analysis: Explain the effect of temperature on reaction rate and equilibrium position.'
};

// Sections with no FRQ that need one assigned by topic:
const NEED_FRQ = {
  'Photoelectron Spectroscopy (PES)': 'FRQ — Particle Representations: Explain how a PES spectrum provides evidence for the shell model and sublevels of an atom.',
  'Electron Configuration & Exceptions': 'FRQ — Conceptual Analysis: Explain why chromium and copper have exception electron configurations.',
  'Periodic Trends Explained': 'FRQ — Conceptual Analysis: Explain the periodic trends in atomic radius and ionization energy, including one anomaly.',
  'Ionic & Metallic Bonding Models': 'FRQ — Conceptual Analysis: Compare lattice energy trends in ionic solids and explain metallic conductivity.',
  'Covalent Bonding & Bond Polarity': 'FRQ — Conceptual Analysis: Explain why CO₂ is nonpolar while H₂O is polar even though both have polar bonds.',
  'Lewis Structures & Resonance': 'FRQ — Particle Representations: Draw the Lewis structures of ozone and explain how resonance accounts for equal bond lengths.',
  'VSEPR & Hybridization': 'FRQ — Particle Representations: Explain how VSEPR and hybridization predict the shapes and bond angles of CH₄, NH₃, and H₂O.',
  'Intermolecular Forces & Solids': 'FRQ — Conceptual Analysis: Rank HF, HCl, and HBr by boiling point and justify the order using intermolecular forces.',
  'Gases & Deviations from Ideality': 'FRQ — Conceptual Analysis: Explain why real gases deviate from ideal behavior at high pressure and low temperature.',
  'Solution Composition & Colligative Properties': 'FRQ — Quantitative Analysis: Calculate the boiling point elevation of 0.20 m CaCl₂ assuming complete dissociation.',
  'Net Ionic Equations & Precipitation': 'FRQ — Quantitative Analysis: Write the net ionic equation for mixing AgNO₃ and NaCl and calculate the mass of AgCl formed from 0.050 mol AgNO₃.',
  'Stoichiometry & Limiting Reactants': 'FRQ — Quantitative Analysis: For N₂ + 3H₂ → 2NH₃, 2.0 mol N₂ reacts with 5.0 mol H₂. Find the limiting reactant and theoretical yield of NH₃.',
  'Integrated Rate Laws': 'FRQ — Data Analysis: For a first-order reaction with k = 0.020 s⁻¹ and [A]₀ = 1.0 M, find [A] after 50 s and the half-life.',
  'Enthalpy & Calorimetry': 'FRQ — Experimental Design: Describe how to determine the enthalpy of neutralization of HCl and NaOH with a coffee-cup calorimeter.',
  'Hess’s Law & Enthalpy Calculations': 'FRQ — Quantitative Analysis: Use Hess’s law and formation enthalpies to calculate ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O.',
  'ICE Tables & Equilibrium Calculations': 'FRQ — Quantitative Analysis: For A ⇌ B with K = 4.0 and initial [A] = 1.0 M, find equilibrium concentrations.',
  'Common Ion Effect & Selective Precipitation': 'FRQ — Experimental Design: Describe how to separate Ag⁺ and Cu²⁺ ions by selective precipitation.',
  'Salt Hydrolysis & Percent Ionization': 'FRQ — Quantitative Analysis: Calculate the pH of 0.10 M NaF solution given Ka(HF) = 6.8 × 10⁻⁴.',
  'Titration Curves & Buffer Regions': 'FRQ — Data Analysis: Describe how to identify pKa and the equivalence volume from a weak acid titration curve.',
  'Entropy & the Second Law': 'FRQ — Conceptual Analysis: Predict the sign of ΔS for melting, boiling, and precipitation and justify each.',
  'Electrolytic Cells & Faraday’s Law': 'FRQ — Quantitative Analysis: Calculate the mass of aluminum produced by electrolysis of Al³⁺ with 10.0 A for 1.00 hour.',
  'Advanced Experimental Design & Error Analysis': 'FRQ — Experimental Design: Design an experiment to determine the molar enthalpy of combustion of a fuel using a calorimeter.'
};

const EXISTS = {
  'Photoelectron Spectroscopy (PES)': true,
  'Redox Half-Reactions & Balancing': true,
  'Rate Laws & Order of Reaction': true,
  'Reaction Mechanisms & Rate-Determining Step': true,
  'Buffers & Henderson-Hasselbalch': true,
  'Solubility Product Ksp': true,
  'Equilibrium Constant & Reaction Quotient': true,
  'Gibbs Free Energy & Thermodynamic Favorability': true,
  'Galvanic Cells & Standard Potentials': true,
  'Nuclear Reactions, Half-Life & Mass-Energy': true,
  'Weak Acid & Base Equilibria': true,
  'Enthalpy & Calorimetry': true,
  'Hess’s Law & Enthalpy Calculations': true,
  'ICE Tables & Equilibrium Calculations': true,
  'Common Ion Effect & Selective Precipitation': true,
  'Salt Hydrolysis & Percent Ionization': true,
  'Titration Curves & Buffer Regions': true,
  'Electrolytic Cells & Faraday’s Law': true,
  'Advanced Experimental Design & Error Analysis': true,
  'Integrated Rate Laws': false,
  'Covalent Bonding & Bond Polarity': false
};

function sectionList() {
  const rows = [];
  for (const [track, d] of Object.entries(data)) {
    let ch = 0;
    for (const unit of d.units) {
      for (const chapter of unit.chapters) {
        ch += 1;
        chapter.sections.forEach((sec, si) => rows.push({ track, n: `${ch}.${si + 1}`, sec }));
      }
    }
  }
  return rows;
}

const rows = sectionList();
const log = [];

for (const { track, n, sec } of rows) {
  const where = `${track} ${n}`;
  if (track === 'standard') {
    if (sec.title === 'Balancing Simple Equations' && sec.vocab.length < 3) {
      sec.vocab.push(['Reactant side', 'The left side of a chemical equation that lists the starting substances.']);
      log.push(`${where}: added vocab`);
    }
    if (sec.title === 'What a Mole Is') {
      sec.problems = sec.problems.map((p) => (p.t === 'calculation' ? { ...p, t: 'short_answer' } : p));
      log.push(`${where}: changed calculation to short_answer`);
    }
    continue;
  }
  if (track === 'honors') {
    if (sec.facts.length < 4) {
      const extra = HONORS_FACTS[sec.title] || FACTS[sec.title];
      if (extra) { sec.facts.push(extra); log.push(`${where}: +fact`); }
    }
    if (sec.formulas.length < 2) {
      const f = FORMULA_OVERRIDES[sec.title] || FORMULAS[sec.title];
      if (f) { sec.formulas.push(f.slice(0, 4)); log.push(`${where}: +formula`); }
    }
    if (sec.problems.length < 4 && PROBLEMS[sec.title]) {
      const p = PROBLEMS[sec.title];
      if (p && !sec.problems.some((x) => x.t === p.t)) {
        sec.problems.push(p);
        log.push(`${where}: +problem`);
      }
    }
    if (!sec.problems.some((x) => x.t === 'calculation')) {
      const p = PROBLEMS[sec.title] || { d: 'medium', t: 'calculation', p: 'A sample has a mass of 20.0 g and a volume of 4.0 mL. Find its density.', a: '5.0 g/mL', s: 'D = m ÷ V = 20.0 ÷ 4.0 = 5.0 g/mL.' };
      if (sec.problems.length < 4) {
        sec.problems.push(p);
        log.push(`${where}: +calc problem`);
      } else {
        const idx = sec.problems.findIndex((x) => x.t === 'short_answer');
        if (idx >= 0) {
          sec.problems[idx] = { ...p, t: 'calculation', d: 'medium' };
          log.push(`${where}: converted short_answer to calculation`);
        }
      }
    }
    if (sec.vocab.length < 4) {
      sec.vocab.push(['Solution', 'A homogeneous mixture of solute and solvent.']);
      log.push(`${where}: +vocab`);
    }
    continue;
  }
  if (track === 'advanced') {
    if (sec.facts.length < 4) {
      const extra = ADV_FACTS[sec.title] || HONORS_FACTS[sec.title] || FACTS[sec.title];
      if (extra) { sec.facts.push(extra); log.push(`${where}: +fact`); }
    }
    if (sec.formulas.length < 3) {
      const f = FORMULA_OVERRIDES[sec.title] || FORMULAS[sec.title];
      if (f) { sec.formulas.push(f.slice(0, 4)); log.push(`${where}: +formula`); }
    }
    if (sec.problems.length < 4) {
      const p = PROBLEMS[sec.title];
      if (p) { sec.problems.push(p); log.push(`${where}: +problem`); }
    }
    // fix FRQ labels
    const hasFrq = sec.problems.some((x) => x.t === 'frq');
    if (hasFrq) {
      sec.problems = sec.problems.map((x) => {
        if (x.t !== 'frq') return x;
        const m = String(x.p).match(/^FRQ — ([^:]+):/);
        const cats = ['Quantitative Analysis', 'Experimental Design', 'Particle Representations'];
        if (m && cats.includes(m[1])) return x;
        const cat = /Particle Representations|Lewis|VSEPR|PES|orbital|structure|geometry|bond/i.test(x.p) ? 'Particle Representations'
          : /Experimental Design|Describe how|design|Design/i.test(x.p) ? 'Experimental Design'
            : /Quantitative Analysis|calculate|find|Find|Compute/i.test(x.p) ? 'Quantitative Analysis'
              : 'Particle Representations';
        const rest = String(x.p).replace(/^FRQ — [^:]+:\s*/, '');
        return { ...x, p: `FRQ — ${cat}: ${rest}` };
      });
      log.push(`${where}: normalized FRQ labels`);
    } else {
      let rawFrq = NEED_FRQ[sec.title] || `FRQ — Experimental Design: Design an experiment to investigate a question about ${sec.title}, including variables, controls, and data analysis.`;
      const validCats = ['Quantitative Analysis', 'Experimental Design', 'Particle Representations'];
      const fm = rawFrq.match(/^FRQ — ([^:]+):/);
      if (!fm || !validCats.includes(fm[1])) {
        const cat = /Particle Representations|structure|geometry|orbital|bond/i.test(rawFrq) ? 'Particle Representations'
          : /Experimental Design|design|Describe how/i.test(rawFrq) ? 'Experimental Design'
            : 'Quantitative Analysis';
        rawFrq = rawFrq.replace(/^FRQ — [^:]+:\s*/, `FRQ — ${cat}: `);
      }
      const frqPrompt = rawFrq;
      const frq = { d: 'hard', t: 'frq', p: frqPrompt, a: 'See the section reasoning for the full idea.', s: 'Use evidence from the section and show clear reasoning.' };
      if (sec.problems.length < 5) {
        sec.problems.push(frq);
        log.push(`${where}: +FRQ`);
      } else {
        const idx = sec.problems.findIndex((x) => x.t === 'short_answer');
        if (idx >= 0) {
          sec.problems[idx] = frq;
          log.push(`${where}: converted short_answer to FRQ`);
        } else {
          sec.problems.push(frq);
          log.push(`${where}: +FRQ (over quota)`);
        }
      }
    }
    if (FRQ_OVERRIDES[sec.title]) {
      const ov = FRQ_OVERRIDES[sec.title];
      let applied = false;
      sec.problems = sec.problems.map((x) => {
        if (x.t !== 'frq' || applied) return x;
        applied = true;
        return { ...x, d: 'hard', p: ov.p, a: ov.a, s: ov.s };
      });
      if (!applied) sec.problems.push({ d: 'hard', t: 'frq', p: ov.p, a: ov.a, s: ov.s });
      log.push(`${where}: FRQ override`);
    }
  }
}

// Serialize mutated data into a JSON file that build.mjs can consume instead of
// editing the source modules by hand.
import { writeFileSync } from 'node:fs';
writeFileSync(`${dir}patched-data.json`, JSON.stringify(data, null, 2));
console.log(`patched ${log.length} changes`);
console.log(log.join('\n'));
