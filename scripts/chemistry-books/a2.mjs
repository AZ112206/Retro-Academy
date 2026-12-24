// advanced.part2.mjs — advanced unit 2 (chapters 6–9).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });
const FRQ = (d, p, a, s) => ({ d, t: 'frq', p, a, s });

export const unitsPart2 = [
  {
    title: 'Unit 2: Reactions & Stoichiometry',
    summary: 'Analyze solutions, spectroscopy, net ionic reactions, and gravimetric and titration data.',
    chapters: [
      C('Solutions, Spectroscopy & Beer-Lambert Law (A = εbc)', [
        S('Solution Composition & Colligative Properties',
          [
            'Molarity, molality, and mole fraction are different ways to express solution composition.',
            'Molality is moles of solute per kilogram of solvent and is used for colligative property calculations.',
            'Colligative properties depend on the number of dissolved particles, adjusted by the van’t Hoff factor i.'
          ],
          [
            ['Molality', 'Moles of solute per kilogram of solvent.'],
            ['Mole fraction', 'The ratio of moles of one component to the total moles in a mixture.'],
            ['Van’t Hoff factor (i)', 'The number of particles produced per formula unit in solution.'],
            ['Colligative property', 'A solution property that depends on particle count, not identity.'],
            ['Osmotic pressure', 'The pressure needed to stop osmosis across a semipermeable membrane.']
          ],
          [
            ['Molality', 'm = n ÷ kg solvent', String.raw`m = \dfrac{n_{\text{solute}}}{\text{kg solvent}}`, 'Moles of solute divided by kilograms of solvent.'],
            ['Dilution', 'M₁V₁ = M₂V₂', String.raw`M_1 V_1 = M_2 V_2`, 'Moles of solute stay constant during dilution.'],
            ['Titration Relation', 'n_acid = n_base at equivalence', String.raw`M_a V_a = M_b V_b`, 'For a 1:1 reaction at equivalence.']
          ],
          [
            { title: 'Find Molality', prompt: '0.50 mol NaCl is dissolved in 0.25 kg water. Find molality.', steps: ['Use m = n ÷ kg solvent.', 'm = 0.50 ÷ 0.25 = 2.0 mol/kg.'], answer: '2.0 m' },
            { title: 'Account for Dissociation', prompt: 'A 0.10 m CaCl₂ solution has i = 3. What is its effective particle molality?', steps: ['Effective particle amount = m × i.', '0.10 × 3 = 0.30 mol/kg.'], answer: '0.30 mol/kg of particles' }
          ],
          [
            MC('easy', 'What are the units of molality?', ['A) mol/L', 'B) mol/kg', 'C) g/mol', 'D) L/mol'], 'B) mol/kg', 'Molality is moles per kilogram of solvent.'),
            MC('medium', 'Which solution has the largest boiling point elevation?', ['A) 0.1 m glucose', 'B) 0.1 m NaCl', 'C) 0.1 m CaCl₂', 'D) All equal'], 'C) 0.1 m CaCl₂', 'CaCl₂ yields 3 particles per formula unit.'),
            H('hard', 'Calculate the freezing point depression of 0.20 m NaCl in water (Kf = 1.86 °C/m, i = 2).', '0.744 °C', 'ΔTf = Kf × m × i = 1.86 × 0.20 × 2 = 0.744 °C.'),
            SA('medium', 'Why is molality preferred over molarity for colligative properties?', 'Molality uses mass of solvent, which does not change with temperature, so it is more precise for temperature-based calculations.', 'Mass-based molality is temperature independent.')
          ]
        ),
        S('Spectroscopy & Beer-Lambert Law',
          [
            'Colorimetry measures how much light a colored solution absorbs to find its concentration.',
            'The Beer-Lambert law relates absorbance to concentration, path length, and molar absorptivity.',
            'A calibration curve of absorbance versus concentration lets you find an unknown concentration.'
          ],
          [
            ['Absorbance (A)', 'A measure of how much light a sample absorbs at a given wavelength.'],
            ['Beer-Lambert law', 'The relationship A = εbc between absorbance and concentration.'],
            ['Molar absorptivity (ε)', 'A constant that measures how strongly a substance absorbs light at a wavelength.'],
            ['Path length (b)', 'The distance light travels through the sample in a cuvette.'],
            ['Calibration curve', 'A graph of absorbance versus known concentrations used to find unknowns.']
          ],
          [
            ['Beer-Lambert Law', 'A = εbc', String.raw`A = \varepsilon b c`, 'A = absorbance, ε = molar absorptivity, b = path length in cm, c = concentration in mol/L.'],
            ['Transmittance', 'A = −log(T)', String.raw`A = -\log T`, 'Transmittance T is the fraction of light passing through the sample.'],
            ['Percent Transmittance', '%T = T × 100%', String.raw`\%T = T \times 100\%`, 'Percent transmittance is the transmitted fraction times 100.']
          ],
          [
            { title: 'Use Beer-Lambert Law', prompt: 'A solution has ε = 1500 L/(mol·cm), b = 1.0 cm, and A = 0.450. Find its concentration.', steps: ['Rearrange A = εbc to c = A ÷ (εb).', 'c = 0.450 ÷ (1500 × 1.0) = 3.0 × 10⁻⁴ M.'], answer: '3.0 × 10⁻⁴ M' },
            { title: 'Calculate Absorbance from Transmittance', prompt: 'A sample transmits 10% of light. Find its absorbance.', steps: ['T = 0.10, so A = −log(0.10).', 'A = 1.00.'], answer: 'A = 1.00' }
          ],
          [
            MC('easy', 'What does absorbance measure?', ['A) How much light is absorbed', 'B) How much light is emitted', 'C) The mass of the sample', 'D) The temperature'], 'A) How much light is absorbed', 'Absorbance measures light absorbed by a sample.'),
            MC('medium', 'If concentration doubles while path length stays constant, what happens to absorbance?', ['A) It halves', 'B) It stays the same', 'C) It doubles', 'D) It becomes zero'], 'C) It doubles', 'A is directly proportional to concentration.'),
            H('hard', 'A calibration curve gives A = 12.5 × c (c in mol/L). A sample has A = 0.625. Find c.', '0.0500 M', 'c = 0.625 ÷ 12.5 = 0.0500 M.'),
            FRQ('hard', 'FRQ — Experimental Design: Describe how you would use a colorimeter and Beer-Lambert law to determine the concentration of an unknown Cu²⁺ solution.', 'Prepare known concentrations of Cu²⁺ by dilution, measure absorbance at the wavelength of maximum absorption, and plot absorbance versus concentration. Measure the unknown absorbance under the same path length and find its concentration from the calibration curve. Use a blank cuvette and keep path length and wavelength constant.', 'Include serial dilutions, blank, fixed wavelength/path length, calibration curve, and reading the unknown from the line.'),
            SA('medium', 'Why must the wavelength be held constant in a Beer-Lambert analysis?', 'Molar absorptivity ε depends on wavelength, so changing wavelength changes the calibration and gives wrong concentrations.', 'Keep wavelength fixed to keep ε constant.')
          ]
        )
      ]),
      C('Chemical Reactions, Net Ionic Equations & Redox', [
        S('Net Ionic Equations & Precipitation',
          [
            'A complete ionic equation shows all soluble ionic species as separate ions.',
            'A net ionic equation keeps only the ions that actually react and removes spectator ions.',
            'Solubility rules predict whether a precipitate forms when solutions are mixed.'
          ],
          [
            ['Net ionic equation', 'An equation that shows only the ions that participate in a reaction.'],
            ['Spectator ion', 'An ion that appears on both sides of a complete ionic equation and does not react.'],
            ['Precipitate', 'An insoluble solid that forms when two solutions are mixed.'],
            ['Strong electrolyte', 'A substance that fully dissociates into ions in water.'],
            ['Weak electrolyte', 'A substance that only partly dissociates into ions in water.']
          ],
          [
            ['Net Ionic Rule', 'only reacting species remain', String.raw`\text{Ag}^+(aq) + \text{Cl}^-(aq) \rightarrow \text{AgCl}(s)`, 'Cancel spectator ions to write the net ionic equation.'],
            ['Mass Charge Balance', 'atoms + charge balance on each side', String.raw`\sum q_{\text{left}} = \sum q_{\text{right}}`, 'Both atoms and charge must balance.']
          ],
          [
            { title: 'Write a Net Ionic Equation', prompt: 'Write the net ionic equation for AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).', steps: ['Complete ionic: Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻.', 'Cancel spectator ions Na⁺ and NO₃⁻.', 'Net ionic: Ag⁺ + Cl⁻ → AgCl(s).'], answer: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)' },
            { title: 'Identify Spectator Ions', prompt: 'In the reaction above, which ions are spectators?', steps: ['Na⁺ and NO₃⁻ appear unchanged on both sides.', 'They are spectator ions.'], answer: 'Na⁺ and NO₃⁻' }
          ],
          [
            MC('easy', 'What is a spectator ion?', ['A) An ion that reacts', 'B) An ion that does not change and is canceled', 'C) A solid precipitate', 'D) A neutral molecule'], 'B) An ion that does not change and is canceled', 'Spectator ions appear unchanged on both sides.'),
            MC('medium', 'Which is the net ionic equation for HCl + NaOH → NaCl + H₂O?', ['A) H⁺ + OH⁻ → H₂O', 'B) Na⁺ + Cl⁻ → NaCl', 'C) HCl → H⁺ + Cl⁻', 'D) NaOH → Na⁺ + OH⁻'], 'A) H⁺ + OH⁻ → H₂O', 'Na⁺ and Cl⁻ are spectators; H⁺ and OH⁻ form water.'),
            H('hard', 'Write the net ionic equation for Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq).', 'Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)', 'K⁺ and NO₃⁻ are spectators; Pb²⁺ and I⁻ form the precipitate.'),
            SA('medium', 'Why are solids, liquids, and gases written as whole formulas in net ionic equations?', 'They do not dissociate into separate ions, so they stay together as neutral or ionic compounds.', 'Only soluble strong electrolytes split into ions.')
          ]
        ),
        S('Redox Half-Reactions & Balancing',
          [
            'Redox reactions involve electron transfer and are built from oxidation and reduction half-reactions.',
            'Balancing in acid uses H₂O and H⁺; in base, add OH⁻ to neutralize H⁺.',
            'The electrons lost in oxidation must equal the electrons gained in reduction.'
          ],
          [
            ['Half-reaction', 'A reaction that shows either oxidation or reduction alone.'],
            ['Oxidizing agent', 'The species that gains electrons and is reduced.'],
            ['Reducing agent', 'The species that loses electrons and is oxidized.'],
            ['Oxidation number', 'A bookkeeping number that tracks electron loss and gain.'],
            ['Disproportionation', 'A reaction in which the same element is both oxidized and reduced.']
          ],
          [
            ['Redox Memory', 'OIL RIG', String.raw`\text{Oxidation Is Loss} \quad \text{Reduction Is Gain}`, 'Oxidation loses electrons; reduction gains electrons.'],
            ['Charge Balance', 'sum of charges equal on both sides', String.raw`\sum q_{\text{left}} = \sum q_{\text{right}}`, 'Balanced half-reactions balance both mass and charge.']
          ],
          [
            { title: 'Balance a Half-Reaction', prompt: 'Balance the reduction half-reaction Cu²⁺ + 2e⁻ → Cu in acidic solution.', steps: ['Charge: +2 + 2(−1) = 0 on the left, 0 on the right.', 'Atoms: one Cu on each side.', 'The half-reaction is already balanced.'], answer: 'Cu²⁺ + 2e⁻ → Cu' },
            { title: 'Identify the Oxidizing Agent', prompt: 'In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is the oxidizing agent?', steps: ['Cu²⁺ gains electrons and is reduced.', 'The species that is reduced is the oxidizing agent.'], answer: 'Cu²⁺' }
          ],
          [
            MC('easy', 'What is the oxidizing agent?', ['A) The species that is reduced', 'B) The species that is oxidized', 'C) A spectator ion', 'D) A catalyst'], 'A) The species that is reduced', 'The oxidizing agent gains electrons and is reduced.'),
            MC('medium', 'In 2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺, what is oxidized?', ['A) Fe³⁺', 'B) Fe²⁺', 'C) Sn²⁺', 'D) Sn⁴⁺'], 'C) Sn²⁺', 'Sn goes from +2 to +4, so it is oxidized.'),
            H('hard', 'How many electrons are transferred when 2 mol of Al react to form Al³⁺?', '6 mol e⁻', 'Each Al loses 3 electrons; 2 × 3 = 6 mol e⁻.'),
            FRQ('hard', 'FRQ — Conceptual Analysis: Explain why a redox reaction can be split into two half-reactions and why electron conservation is required.', 'Each half-reaction represents either electron loss (oxidation) or electron gain (reduction). In the overall reaction, electrons released by oxidation must equal electrons accepted by reduction because free electrons cannot accumulate; combining equal electron amounts gives the balanced overall equation.', 'State that oxidation loses electrons, reduction gains them, and electron counts must match.'),
            SA('medium', 'Why must half-reactions be multiplied to balance electrons?', 'Multiplying makes the electron count lost equal to the count gained so electrons cancel in the overall reaction.', 'Equal electrons cancel in the combined reaction.')
          ]
        )
      ]),
      C('Stoichiometry, Gravimetric Analysis & Titration Analysis', [
        S('Stoichiometry & Limiting Reactants',
          [
            'Stoichiometric calculations use mole ratios from balanced equations to relate masses of reactants and products.',
            'The limiting reactant sets the theoretical yield, and excess reactant remains after reaction.',
            'Percent yield compares actual and theoretical yields and reveals reaction efficiency.'
          ],
          [
            ['Stoichiometric factor', 'A mole ratio from a balanced equation used as a conversion factor.'],
            ['Limiting reactant', 'The reactant consumed first that limits the amount of product.'],
            ['Theoretical yield', 'The maximum product mass predicted by stoichiometry.'],
            ['Actual yield', 'The measured product mass from an experiment.'],
            ['Percent yield', 'Actual yield divided by theoretical yield times 100%.']
          ],
          [
            ['Percent Yield', '% yield = actual ÷ theoretical × 100%', String.raw`\%\,\text{yield} = \dfrac{\text{actual}}{\text{theoretical}} \times 100\%`, 'Compare measured product with the predicted maximum.'],
            ['Stoichiometry Map', 'g A → mol A → mol B → g B', String.raw`m_B = m_A \div M_A \times \dfrac{b}{a} \times M_B`, 'Use molar mass, mole ratio, then molar mass again.'],
            ['Limiting Test', 'smallest theoretical product', String.raw`\text{theoretical yield} = \min(\text{from each reactant})`, 'The smaller product amount comes from the limiting reactant.']
          ],
          [
            { title: 'Find Percent Yield', prompt: 'Theoretical yield is 50.0 g and actual yield is 42.5 g. Find percent yield.', steps: ['Use % yield = actual ÷ theoretical × 100%.', '(42.5 ÷ 50.0) × 100% = 85.0%.'], answer: '85.0%' },
            { title: 'Find the Limiting Reactant', prompt: 'For 2H₂ + O₂ → 2H₂O, 4.0 mol H₂ reacts with 1.0 mol O₂. Which is limiting and how many mol H₂O form?', steps: ['4.0 mol H₂ can make 4.0 mol H₂O.', '1.0 mol O₂ can make 2.0 mol H₂O.', 'O₂ gives the smaller amount, so O₂ is limiting and 2.0 mol H₂O form.'], answer: 'O₂ is limiting; 2.0 mol H₂O' }
          ],
          [
            MC('easy', 'What is the theoretical yield based on?', ['A) The limiting reactant', 'B) The excess reactant', 'C) The catalyst', 'D) The container size'], 'A) The limiting reactant', 'The limiting reactant sets the maximum product.'),
            MC('medium', 'A reaction gives 18.0 g product with theoretical yield 20.0 g. What is percent yield?', ['A) 90.0%', 'B) 10.0%', 'C) 111%', 'D) 2.0%'], 'A) 90.0%', '(18.0 ÷ 20.0) × 100 = 90.0%.'),
            H('hard', 'For N₂ + 3H₂ → 2NH₃, how many grams of NH₃ form from 14.0 g N₂ (M = 28.0) with excess H₂?', '17.0 g NH₃', '14.0 g N₂ = 0.500 mol; gives 1.00 mol NH₃; 1.00 × 17.0 = 17.0 g.'),
            SA('medium', 'Why is actual yield often less than theoretical yield?', 'Product can be lost during transfer, side reactions can occur, and reactions may not go to completion.', 'Losses and side reactions lower yield.')
          ]
        ),
        S('Gravimetric & Titration Analysis',
          [
            'Gravimetric analysis finds the amount of a substance by converting it to a solid and weighing it.',
            'Titration analysis finds concentration using a measured volume of a standard solution at equivalence.',
            'Analyte is the substance being measured, and titrant is the standard solution added.'
          ],
          [
            ['Gravimetric analysis', 'A method that determines amount by measuring the mass of a precipitate.'],
            ['Titration', 'A volumetric method that adds a standard solution to find an unknown concentration.'],
            ['Analyte', 'The substance whose concentration or amount is being determined.'],
            ['Standard solution', 'A solution whose concentration is known accurately.'],
            ['Endpoint', 'The point where an indicator changes color in a titration.']
          ],
          [
            ['Gravimetric Percent', '% analyte = mass analyte ÷ sample mass × 100%', String.raw`\%\,\text{analyte} = \dfrac{m_{\text{analyte}}}{m_{\text{sample}}} \times 100\%`, 'Percent of a sample that is the target substance.'],
            ['Titration Moles', 'n = M × V', String.raw`n = M \times V`, 'Moles of titrant from molarity and volume in liters.']
          ],
          [
            { title: 'Compute Percent Analyte by Mass', prompt: 'A 2.50 g sample gives 0.500 g of dry precipitate. What is the percent analyte?', steps: ['Use percent = (0.500 ÷ 2.50) × 100%.', '= 20.0%.'], answer: '20.0%' },
            { title: 'Titration Analysis', prompt: '20.0 mL of 0.100 M NaOH neutralizes 25.0 mL of HCl. Find the HCl molarity.', steps: ['n_NaOH = 0.100 M × 0.0200 L = 0.00200 mol.', 'At equivalence, moles HCl = 0.00200 mol.', 'M_HCl = 0.00200 ÷ 0.0250 L = 0.0800 M.'], answer: '0.0800 M HCl' }
          ],
          [
            MC('easy', 'What does a gravimetric analysis measure?', ['A) Mass of a precipitate', 'B) pH', 'C) Absorbance', 'D) Pressure'], 'A) Mass of a precipitate', 'Gravimetric analysis uses the mass of a solid product.'),
            MC('medium', 'At the equivalence point of a 1:1 titration, what is true?', ['A) Moles acid = moles base', 'B) Volume acid = volume base', 'C) pH = 7 always', 'D) Indicator is colorless'], 'A) Moles acid = moles base', 'Equivalence means stoichiometric amounts have reacted.'),
            H('hard', 'A 0.500 g sample contains chloride. The AgCl precipitate has a mass of 0.287 g and AgCl contains 24.7% Cl. Find percent Cl in the sample.', '14.2%', 'Mass Cl = 0.287 × 0.247 = 0.0709 g; percent = (0.0709 ÷ 0.500) × 100 = 14.2%.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: Describe how you would determine the percent calcium carbonate in an antacid tablet by back-titration or by gravimetric analysis.', 'Crush and weigh the tablet, dissolve it in excess HCl, then determine unreacted HCl by titration with standard NaOH; use the difference to find moles of CaCO₃ and its mass percent. Alternatively, precipitate Ca²⁺ as CaC₂O₄, filter, dry, and weigh it. Show balanced equations, moles, and percent calculations.', 'Mention sample mass, excess acid, titration or precipitation, stoichiometry, and percent purity.'),
            SA('medium', 'What is the difference between the endpoint and the equivalence point?', 'The endpoint is the observed color change of the indicator, while the equivalence point is the true stoichiometric point; a good indicator makes them very close.', 'Endpoint is observed; equivalence is theoretical.')
          ]
        )
      ]),
      C('Kinetics, Rate Laws & Integrated Rate Laws', [
        S('Rate Laws & Order of Reaction',
          [
            'A rate law expresses reaction rate as a constant times reactant concentrations raised to powers.',
            'Reaction order is the sum of the exponents in the rate law and must be found experimentally.',
            'The method of initial rates compares trials to find reaction orders.'
          ],
          [
            ['Rate law', 'An equation that relates reaction rate to reactant concentrations.'],
            ['Rate constant (k)', 'A constant in the rate law that depends on temperature and activation energy.'],
            ['Order of reaction', 'The sum of the exponents in a rate law.'],
            ['Method of initial rates', 'A technique that varies one reactant concentration at a time to find reaction orders.'],
            ['Half-life', 'The time needed for half of a reactant to be consumed.']
          ],
          [
            ['Rate Law', 'rate = k[A]^m[B]^n', String.raw`\text{rate} = k[A]^m[B]^n`, 'm and n are reaction orders determined experimentally.'],
            ['Rate Constant Units', 'units depend on overall order', String.raw`\text{zero: M/s · first: 1/s · second: 1/(M\cdot s)}`, 'Rate constant units vary with overall reaction order.'],
            ['Rate Definition', 'rate = −Δ[A] ÷ Δt', String.raw`\text{rate} = -\dfrac{\Delta[A]}{\Delta t}`, 'Rate is the negative change in reactant concentration per time.']
          ],
          [
            { title: 'Determine Reaction Order', prompt: 'When [A] doubles and rate quadruples, what is the order with respect to A?', steps: ['Quadruple is 2², so rate ∝ [A]².', 'The order with respect to A is 2.'], answer: 'Second order in A' },
            { title: 'Use a Rate Law', prompt: 'For rate = k[A]² with k = 0.50 M⁻¹s⁻¹ and [A] = 0.20 M, find the rate.', steps: ['Substitute into rate = k[A]².', 'rate = 0.50 × (0.20)² = 0.020 M/s.'], answer: '0.020 M/s' }
          ],
          [
            MC('easy', 'What must be determined experimentally in a rate law?', ['A) Reaction orders', 'B) Molar mass', 'C) Density', 'D) Boiling point'], 'A) Reaction orders', 'Reaction orders come from experiments, not stoichiometry.'),
            MC('medium', 'If doubling [B] leaves the rate unchanged, the order in B is what?', ['A) 0', 'B) 1', 'C) 2', 'D) 3'], 'A) 0', 'Zero order means concentration has no effect.'),
            H('hard', 'For rate = k[A][B], k = 2.0 M⁻¹s⁻¹, [A] = 0.10 M, [B] = 0.30 M. Find the rate.', '0.060 M/s', 'rate = 2.0 × 0.10 × 0.30 = 0.060 M/s.'),
            FRQ('hard', 'FRQ — Data Analysis: The initial rate at [A] = 0.10 M is 0.010 M/s and at [A] = 0.20 M is 0.040 M/s. Determine the rate law and k.', 'Doubling [A] quadruples the rate, so rate ∝ [A]² and the reaction is second order in A. Use rate = k[A]²: 0.010 = k(0.10)² → k = 1.0 M⁻¹s⁻¹. Check: 1.0 × (0.20)² = 0.040 M/s.', 'Use trial ratios to find order 2, then solve for k with units.'),
            SA('medium', 'Why can’t reaction orders be read directly from a balanced equation?', 'The balanced equation gives overall stoichiometry, but the rate law depends on the slow step of the mechanism, so orders must be measured.', 'Mechanism, not overall stoichiometry, sets the rate law.')
          ]
        ),
        S('Integrated Rate Laws',
          [
            'Integrated rate laws connect concentration and time for zero, first, and second order reactions.',
            'A zero-order graph of [A] versus time is linear with slope −k.',
            'A first-order graph of ln[A] versus time is linear with slope −k, and second order uses 1/[A] versus time.'
          ],
          [
            ['Integrated rate law', 'An equation that gives concentration as a function of time for a reaction order.'],
            ['Half-life', 'The time for half of a reactant to be used up; constant for first order.'],
            ['Zero order', 'A reaction whose rate does not depend on reactant concentration.'],
            ['First order', 'A reaction whose rate is proportional to one reactant concentration.'],
            ['Second order', 'A reaction whose rate is proportional to the square of one reactant concentration.']
          ],
          [
            ['Zero Order', '[A] = [A]₀ − kt', String.raw`[A] = [A]_0 - kt`, 'Concentration falls linearly with time.'],
            ['First Order', 'ln[A] = ln[A]₀ − kt', String.raw`\ln[A] = \ln[A]_0 - kt`, 'A plot of ln[A] vs t is linear.'],
            ['Second Order', '1/[A] = 1/[A]₀ + kt', String.raw`\dfrac{1}{[A]} = \dfrac{1}{[A]_0} + kt`, 'A plot of 1/[A] vs t is linear.']
          ],
          [
            { title: 'Use a First-Order Rate Law', prompt: 'A first-order reaction has k = 0.020 s⁻¹ and [A]₀ = 1.0 M. Find [A] after 50 s.', steps: ['Use ln[A] = ln[A]₀ − kt.', 'ln[A] = ln(1.0) − 0.020 × 50 = −1.0.', '[A] = e⁻¹ = 0.37 M.'], answer: '0.37 M' },
            { title: 'Find a Zero-Order Concentration', prompt: 'For a zero-order reaction with k = 0.050 M/s and [A]₀ = 0.50 M, find [A] after 4.0 s.', steps: ['[A] = [A]₀ − kt.', '[A] = 0.50 − 0.050 × 4.0 = 0.30 M.'], answer: '0.30 M' }
          ],
          [
            MC('easy', 'Which plot is linear for a first-order reaction?', ['A) [A] vs time', 'B) ln[A] vs time', 'C) 1/[A] vs time', 'D) [A]² vs time'], 'B) ln[A] vs time', 'A first-order reaction gives a linear ln[A] vs t plot.'),
            MC('medium', 'What is true about the half-life of a first-order reaction?', ['A) It changes with concentration', 'B) It is constant', 'C) It doubles each time', 'D) It is always zero'], 'B) It is constant', 'First-order half-life depends only on k.'),
            H('hard', 'A first-order reaction has half-life 30 s. What fraction remains after 90 s?', '1/8', '90 ÷ 30 = 3 half-lives; (1/2)³ = 1/8.'),
            SA('medium', 'How do you identify reaction order from a graph?', 'Graph [A] vs t, ln[A] vs t, and 1/[A] vs t; the plot that is most linear identifies zero, first, or second order.', 'The linear plot identifies the order.')
          ]
        )
      ])
    ]
  }
];
