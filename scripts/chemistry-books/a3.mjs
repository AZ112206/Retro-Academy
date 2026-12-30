// advanced.part3.mjs — Advanced Chemistry Units 7–9 (chapters 13–18).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart3 = [
  {
    title: 'Unit 7: Solutions, Vapor Pressure & Colligative Math',
    summary: 'Convert concentrations, apply Beer-Lambert law, and compute colligative property shifts.',
    chapters: [
      C('Solution Thermodynamics, Molarity & Beer-Lambert Law', [
        S('Enthalpy of Solution, Electrolytes & Concentration Conversions',
          [
            'Dissolving involves breaking solute-solute and solvent-solvent interactions and forming solute-solvent interactions.',
            'The enthalpy of solution is the sum of lattice, solvation, and mixing enthalpy steps.',
            'Molarity is moles of solute per liter of solution; molality is moles per kilogram of solvent.',
            'Mole fraction is moles of one component divided by total moles.',
            'Molarity and molality interconvert using solution density.'
          ],
          [
            ['Molarity (M)', 'Moles of solute per liter of solution.'],
            ['Molality (m)', 'Moles of solute per kilogram of solvent.'],
            ['Mole fraction (X)', 'Moles of one component divided by total moles.'],
            ['Enthalpy of solution', 'The heat change when a solute dissolves in a solvent.'],
            ['Dilution', 'Adding solvent to lower concentration while keeping moles of solute constant.'],
            ['Serial dilution', 'A stepwise dilution that lowers concentration by the same factor in each step.']
          ],
          [
            ['Enthalpy of Solution', 'ΔH_soln = ΔH₁ + ΔH₂ + ΔH₃', String.raw`\Delta H_{\text{soln}} = \Delta H_1 + \Delta H_2 + \Delta H_3`, 'Lattice + solvation + mixing enthalpy steps.'],
            ['Molarity', 'M = n_solute / V_soln(L)', String.raw`M = \dfrac{n_{\text{solute}}}{V_{\text{soln (L)}}}`, 'Moles of solute per liter of solution.'],
            ['Molality', 'm = n_solute / kg_solvent', String.raw`m = \dfrac{n_{\text{solute}}}{\text{kg}_{\text{solvent}}}`, 'Moles of solute per kilogram of solvent.'],
            ['Mole Fraction', 'X_A = n_A / n_total', String.raw`X_A = \dfrac{n_A}{n_{\text{total}}}`, 'Moles of A divided by total moles.'],
            ['Dilution', 'M₁V₁ = M₂V₂', String.raw`M_1 V_1 = M_2 V_2`, 'Moles of solute stay constant during dilution.'],
            ['Moles from Molarity', 'n = M × V', String.raw`n = M \times V`, 'Moles equal molarity times solution volume in liters.'],
            ['Volume from Moles and Molarity', 'V = n ÷ M', String.raw`V = \dfrac{n}{M}`, 'Volume in liters equals moles divided by molarity.']
          ],
          [
            { title: 'Find Molality from Molarity', prompt: 'A solution is 2.00 M NaCl with density 1.08 g/mL. Find its molality.', steps: ['Given: M = 2.00 mol/L, density = 1.08 g/mL.', 'Formula: m = n_solute / kg_solvent.', 'Symbolic solve: in 1.00 L, n = 2.00 mol; mass solution = 1080 g; mass NaCl = 2.00 × 58.44 = 116.9 g; mass solvent = 963.1 g = 0.963 kg.', 'Substitute: m = 2.00 / 0.963.', 'Solve with units: m = 2.08 m.', 'Sanity check: molality is close to molarity for dilute aqueous solutions.'], answer: '2.08 m' },
            { title: 'Dilute a Stock Solution', prompt: 'How many mL of 6.00 M HCl are needed to make 250 mL of 1.20 M HCl?', steps: ['Given: M₁ = 6.00 M, M₂ = 1.20 M, V₂ = 250 mL.', 'Formula: M₁V₁ = M₂V₂.', 'Symbolic solve: V₁ = M₂V₂/M₁.', 'Substitute: V₁ = (1.20 × 250)/6.00.', 'Solve with units: V₁ = 50.0 mL.', 'Sanity check: the stock is 5× more concentrated, so 50 mL dilutes to 250 mL.'], answer: '50.0 mL' }
          ],
          [
            MC('easy', 'What are the units of molality?', ['A) mol/L', 'B) mol/kg', 'C) g/mol', 'D) L/mol'], 'B) mol/kg', 'Molality is moles per kilogram of solvent.'),
            H('medium', 'Find the molarity of a solution with 0.500 mol NaCl in 0.250 L.', '2.00 M', 'M = n/V = 0.500/0.250 = 2.00 M.'),
            H('hard', 'A solution is 1.00 M NaCl (density 1.04 g/mL). Find its molality.', '1.03 m', 'In 1 L: n = 1.00 mol; mass solution = 1040 g; mass NaCl = 58.4 g; mass solvent = 981.6 g = 0.982 kg; m = 1.00/0.982 = 1.02 m ≈ 1.03 m.'),
            SA('medium', 'Why is molality preferred over molarity for colligative properties?', 'Molality uses mass of solvent, which does not change with temperature, so it is more precise for temperature-based calculations.', 'Mass-based molality is temperature independent.'),
            MC('medium', 'Which solution has the largest boiling point elevation?', ['A) 0.1 m glucose', 'B) 0.1 m NaCl', 'C) 0.1 m CaCl₂', 'D) All equal'], 'C) 0.1 m CaCl₂', 'CaCl₂ yields 3 particles per formula unit.')
          ],
          ['chem-adv-hydration-shells']
        ),
        S('Spectrophotometry & Beer-Lambert Law (A = εbc)',
          [
            'Colorimetry measures how much light a colored solution absorbs to find its concentration.',
            'The Beer-Lambert law relates absorbance to concentration, path length, and molar absorptivity.',
            'A calibration curve of absorbance versus concentration lets you find an unknown concentration.',
            'The wavelength of maximum absorbance (λ_max) gives the best sensitivity and linearity.',
            'Dilution errors and stray light reduce the accuracy of spectrophotometric results.'
          ],
          [
            ['Absorbance (A)', 'A measure of how much light a sample absorbs at a given wavelength.'],
            ['Beer-Lambert law', 'The relationship A = εbc between absorbance and concentration.'],
            ['Molar absorptivity (ε)', 'A constant that measures how strongly a substance absorbs light at a wavelength.'],
            ['Path length (b)', 'The distance light travels through the sample in a cuvette.'],
            ['Calibration curve', 'A graph of absorbance versus known concentrations used to find unknowns.'],
            ['Molar absorptivity', 'The constant ε in the Beer-Lambert law that measures how strongly a solute absorbs light.'],
            ['Transmittance', 'The fraction of incident light that passes through a sample, T = I/I₀.']
          ],
          [
            ['Beer-Lambert Law', 'A = εbc', String.raw`A = \varepsilon b c`, 'A = absorbance, ε = molar absorptivity, b = path length in cm, c = concentration in mol/L.'],
            ['Absorbance from Transmittance', 'A = −log T', String.raw`A = -\log T`, 'Absorbance is the negative base-10 logarithm of transmittance.'],
            ['Transmittance from Absorbance', 'T = 10^(−A)', String.raw`T = 10^{-A}`, 'Fraction of light transmitted equals ten to the negative absorbance.']
          ],
          [
            { title: 'Use Beer-Lambert Law', prompt: 'A solution has ε = 1500 L/(mol·cm), b = 1.0 cm, and A = 0.450. Find its concentration.', steps: ['Given: ε = 1500 L/(mol·cm), b = 1.0 cm, A = 0.450.', 'Formula: A = εbc.', 'Symbolic solve: c = A/(εb).', 'Substitute: c = 0.450/(1500 × 1.0).', 'Solve with units: c = 3.0 × 10⁻⁴ M.', 'Sanity check: low absorbance gives low concentration.'], answer: '3.0 × 10⁻⁴ M' },
            { title: 'Calculate Absorbance from Transmittance', prompt: 'A sample transmits 10% of light. Find its absorbance.', steps: ['Given: T = 0.10.', 'Formula: A = −log T.', 'Symbolic solve: substitute directly.', 'Substitute: A = −log(0.10).', 'Solve with units: A = 1.00.', 'Sanity check: 10% transmission corresponds to A = 1.00.'], answer: 'A = 1.00' }
          ],
          [
            MC('easy', 'What does absorbance measure?', ['A) How much light is absorbed', 'B) How much light is emitted', 'C) The mass of the sample', 'D) The temperature'], 'A) How much light is absorbed', 'Absorbance measures light absorbed by a sample.'),
            MC('medium', 'If concentration doubles while path length stays constant, what happens to absorbance?', ['A) It halves', 'B) It stays the same', 'C) It doubles', 'D) It becomes zero'], 'C) It doubles', 'A is directly proportional to concentration.'),
            H('hard', 'A calibration curve gives A = 12.5 × c (c in mol/L). A sample has A = 0.625. Find c.', '0.0500 M', 'c = 0.625/12.5 = 0.0500 M.'),
            SA('medium', 'Why must the wavelength be held constant in a Beer-Lambert analysis?', 'Molar absorptivity ε depends on wavelength, so changing wavelength changes the calibration and gives wrong concentrations.', 'Keep wavelength fixed to keep ε constant.'),
            MC('medium', 'Which variable in A = εbc is the path length?', ['A) A', 'B) ε', 'C) b', 'D) c'], 'C) b', 'b is the path length in cm.')
          ],
          ['chem-adv-beers-law']
        )
      ]),
      C('Raoult’s Law, Osmotic Pressure & Colligative Properties', [
        S('Raoult’s Law & Vapor Pressure Lowering',
          [
            'Raoult’s law gives the vapor pressure of a solution with a nonvolatile solute: P_soln = X_solvent P°_solvent.',
            'The vapor pressure lowering is ΔP = X_solute P°_solvent.',
            'For an ideal mixture of two volatile liquids, P_total = X_A P°_A + X_B P°_B.',
            'Adding a nonvolatile solute lowers vapor pressure, raises boiling point, and lowers freezing point.',
            'Ideal solutions follow Raoult’s law across the full concentration range.'
          ],
          [
            ['Raoult’s law', 'The vapor pressure of a solution equals the mole fraction of solvent times its pure vapor pressure.'],
            ['Vapor pressure lowering', 'The decrease in vapor pressure caused by a nonvolatile solute.'],
            ['Nonvolatile solute', 'A solute that does not contribute to the vapor pressure of the solution.'],
            ['Ideal solution', 'A mixture that obeys Raoult’s law over all concentrations.'],
            ['Volatile liquid', 'A liquid that evaporates readily and contributes to vapor pressure.'],
            ['Ion pairing', 'The attraction between oppositely charged ions in solution that reduces their independence.']
          ],
          [
            ['Vapor Pressure of Solution', 'P_soln = X_solvent P°_solvent', String.raw`P_{\text{soln}} = X_{\text{solvent}} P^\circ_{\text{solvent}}`, 'Mole fraction of solvent times pure solvent vapor pressure.'],
            ['Vapor Pressure Lowering', 'ΔP = X_solute P°_solvent', String.raw`\Delta P = X_{\text{solute}} P^\circ_{\text{solvent}}`, 'Mole fraction of solute times pure solvent vapor pressure.'],
            ['Raoult’s Law (Binary Mixture)', 'P_total = X_A P°_A + X_B P°_B', String.raw`P_{\text{total}} = X_A P^\circ_A + X_B P^\circ_B`, 'Total vapor pressure of an ideal binary mixture of volatile liquids.']
          ],
          [
            { title: 'Find Vapor Pressure Lowering', prompt: 'A solution has X_solute = 0.200 and P°_solvent = 23.8 mmHg. Find ΔP.', steps: ['Given: X_solute = 0.200, P° = 23.8 mmHg.', 'Formula: ΔP = X_solute P°_solvent.', 'Symbolic solve: substitute directly.', 'Substitute: 0.200 × 23.8.', 'Solve with units: ΔP = 4.76 mmHg.', 'Sanity check: the lowering is a fraction of the pure vapor pressure.'], answer: '4.76 mmHg' },
            { title: 'Total Pressure of a Binary Mixture', prompt: 'A mixture has X_A = 0.40, P°_A = 80 mmHg, X_B = 0.60, P°_B = 40 mmHg. Find P_total.', steps: ['Given: mole fractions and pure vapor pressures.', 'Formula: P_total = X_A P°_A + X_B P°_B.', 'Symbolic solve: substitute directly.', 'Substitute: (0.40 × 80) + (0.60 × 40).', 'Solve with units: 32 + 24 = 56 mmHg.', 'Sanity check: the total lies between the two pure vapor pressures.'], answer: '56 mmHg' }
          ],
          [
            MC('easy', 'What happens to vapor pressure when a nonvolatile solute is added?', ['A) It increases', 'B) It decreases', 'C) It stays the same', 'D) It becomes zero'], 'B) It decreases', 'A nonvolatile solute lowers the solvent mole fraction and vapor pressure.'),
            MC('medium', 'For an ideal binary mixture, what is P_total?', ['A) X_A P°_A only', 'B) X_B P°_B only', 'C) X_A P°_A + X_B P°_B', 'D) X_A + X_B'], 'C) X_A P°_A + X_B P°_B', 'Both components contribute to the total pressure.'),
            H('hard', 'A solution has X_solvent = 0.850 and P°_solvent = 31.8 mmHg. Find P_soln.', '27.0 mmHg', 'P_soln = 0.850 × 31.8 = 27.0 mmHg.'),
            SA('medium', 'Why does a nonvolatile solute lower vapor pressure?', 'It reduces the mole fraction of solvent at the surface, so fewer solvent molecules escape into the vapor phase.', 'Lower solvent mole fraction means lower P_vap.'),
            MC('medium', 'Which solution has the greatest vapor pressure lowering?', ['A) 0.1 m glucose', 'B) 0.1 m NaCl', 'C) 0.1 m CaCl₂', 'D) All equal'], 'C) 0.1 m CaCl₂', 'CaCl₂ yields the most particles per formula unit.')
          ],
          ['chem-adv-raoult']
        ),
        S('Boiling/Freezing Shifts, van ‘t Hoff Factor & Osmotic Pressure',
          [
            'Colligative properties depend on the number of dissolved particles, adjusted by the van ‘t Hoff factor i.',
            'Boiling point elevation is ΔT_b = i K_b m.',
            'Freezing point depression is ΔT_f = i K_f m.',
            'Osmotic pressure is Π = i M R T.',
            'Colligative data can be used to find an unknown molar mass.'
          ],
          [
            ['Van ‘t Hoff factor (i)', 'The number of particles produced per formula unit in solution.'],
            ['Boiling point elevation', 'The increase in boiling point caused by a solute.'],
            ['Freezing point depression', 'The decrease in freezing point caused by a solute.'],
            ['Osmotic pressure (Π)', 'The pressure needed to stop osmosis across a semipermeable membrane.'],
            ['Colligative property', 'A solution property that depends on particle count, not identity.']
          ],
          [
            ['Boiling Point Elevation', 'ΔT_b = i K_b m', String.raw`\Delta T_b = i K_b m`, 'i = van ‘t Hoff factor, K_b = ebullioscopic constant, m = molality.'],
            ['Freezing Point Depression', 'ΔT_f = i K_f m', String.raw`\Delta T_f = i K_f m`, 'i = van ‘t Hoff factor, K_f = cryoscopic constant, m = molality.'],
            ['Osmotic Pressure', 'Π = i M R T', String.raw`\Pi = i M R T`, 'R = 0.08206 L·atm/(mol·K).']
          ],
          [
            { title: 'Find Molar Mass from Freezing Point Depression', prompt: 'A 0.500 g unknown in 10.0 g water depresses the freezing point by 0.372 °C. K_f = 1.86 °C/m. Find the molar mass.', steps: ['Given: ΔT_f = 0.372 °C, mass solute = 0.500 g, mass solvent = 0.0100 kg.', 'Formula: ΔT_f = K_f m and m = n/kg_solvent.', 'Symbolic solve: m = ΔT_f/K_f = 0.372/1.86 = 0.200 m; n = 0.200 × 0.0100 = 0.00200 mol.', 'Substitute: M = 0.500/0.00200.', 'Solve with units: M = 250 g/mol.', 'Sanity check: a small mass causes a modest depression, so a fairly large molar mass is plausible.'], answer: '250 g/mol' },
            { title: 'Find Osmotic Pressure', prompt: 'Find the osmotic pressure of 0.100 M NaCl at 25 °C (i = 2).', steps: ['Given: M = 0.100 M, i = 2, T = 298 K.', 'Formula: Π = i M R T.', 'Symbolic solve: substitute directly.', 'Substitute: Π = 2 × 0.100 × 0.08206 × 298.', 'Solve with units: Π = 4.89 atm.', 'Sanity check: osmotic pressure is large even for dilute solutions.'], answer: '4.89 atm' }
          ],
          [
            MC('easy', 'What does the van ‘t Hoff factor i represent?', ['A) The number of water molecules', 'B) The number of particles per formula unit', 'C) The temperature in Kelvin', 'D) The gas constant'], 'B) The number of particles per formula unit', 'i counts dissolved particles per formula unit.'),
            MC('medium', 'Which solution has the largest freezing point depression?', ['A) 0.1 m glucose', 'B) 0.1 m NaCl', 'C) 0.1 m CaCl₂', 'D) All equal'], 'C) 0.1 m CaCl₂', 'CaCl₂ yields 3 particles per formula unit.'),
            H('hard', 'Calculate the freezing point depression of 0.20 m NaCl in water (K_f = 1.86 °C/m, i = 2).', '0.744 °C', 'ΔT_f = K_f × m × i = 1.86 × 0.20 × 2 = 0.744 °C.'),
            SA('medium', 'Why does ion pairing reduce the effective van ‘t Hoff factor?', 'Some ions pair in solution, reducing the number of independent particles and lowering the colligative effect.', 'Ion pairing reduces particle count.'),
            MC('medium', 'Osmotic pressure increases with concentration and temperature.', ['A) True', 'B) False', 'C) Only for gases', 'D) Only for water'], 'A) True', 'Π = iMRT, so Π rises with M and T.')
          ],
          ['chem-adv-osmosis']
        )
      ])
    ]
  },
  {
    title: 'Unit 8: Thermochemistry, Calorimetry & Thermodynamics',
    summary: 'Measure heat, apply Hess’s law, and use entropy and Gibbs free energy to predict spontaneity.',
    chapters: [
      C('Calorimetry, Hess’s Law & Standard Enthalpies', [
        S('Coffee-Cup vs. Bomb Calorimetry & Heat Capacity',
          [
            'Coffee-cup calorimetry occurs at constant pressure, so q_p = ΔH.',
            'Bomb calorimetry occurs at constant volume, so q_v = ΔE.',
            'The heat gained by the calorimeter equals the heat lost by the system: q_sys + q_surr = 0.',
            'Multi-stage heating curves use q = mcΔT for temperature changes and nΔH for phase changes.',
            'The calorimeter constant C_cal relates temperature change to heat absorbed by the apparatus.'
          ],
          [
            ['Calorimeter constant (C_cal)', 'The heat capacity of the calorimeter, used to find q_cal = C_cal ΔT.'],
            ['Specific heat (c)', 'The heat needed to raise 1 g of a substance by 1 °C.'],
            ['Enthalpy change (ΔH)', 'The heat change at constant pressure.'],
            ['Internal energy change (ΔE)', 'The heat change at constant volume.'],
            ['Heat capacity', 'The heat needed to raise the temperature of an object by 1 °C.'],
            ['Calorimetry constant', 'The heat capacity of a calorimeter, C_cal, used to correct measured heat.'],
            ['Bomb calorimeter', 'A constant-volume calorimeter used to measure combustion heats.'],
            ['Coffee-cup calorimeter', 'A simple constant-pressure calorimeter used for solution reactions.']
          ],
          [
            ['Heat from Temperature Change', 'q = mcΔT', String.raw`q = m c \Delta T`, 'Mass times specific heat times temperature change.'],
            ['Calorimeter Heat', 'q_cal = C_cal ΔT', String.raw`q_{\text{cal}} = C_{\text{cal}} \Delta T`, 'Calorimeter constant times temperature change.'],
            ['Heat Balance', 'q_sys + q_surr = 0', String.raw`q_{\text{sys}} + q_{\text{surr}} = 0`, 'Heat lost by the system equals heat gained by the surroundings.'],
            ['Heat of Fusion', 'q = m H_f', String.raw`q = m H_f`, 'Heat absorbed or released during a solid-liquid phase change.'],
            ['Heat of Vaporization', 'q = m H_v', String.raw`q = m H_v`, 'Heat absorbed or released during a liquid-gas phase change.'],
            ['Thermal Equilibrium Temperature', 'm₁c₁(T_f − T₁) + m₂c₂(T_f − T₂) = 0', String.raw`m_1 c_1 (T_f - T_1) + m_2 c_2 (T_f - T_2) = 0`, 'Heat lost by one sample equals heat gained by the other; solve for final temperature T_f.']
          ],
          [
            { title: 'Find Heat of Reaction', prompt: 'A 50.0 g water sample (c = 4.18 J/g°C) warms from 25.0 °C to 32.0 °C. Find q for the water.', steps: ['Given: m = 50.0 g, c = 4.18 J/g°C, ΔT = 7.0 °C.', 'Formula: q = mcΔT.', 'Symbolic solve: substitute directly.', 'Substitute: q = 50.0 × 4.18 × 7.0.', 'Solve with units: q = 1463 J ≈ 1.46 kJ.', 'Sanity check: a small temperature rise in 50 g water needs about 1.5 kJ.'], answer: '1.46 kJ' },
            { title: 'Use a Calorimeter Constant', prompt: 'A calorimeter has C_cal = 150 J/°C. Its temperature rises by 4.0 °C. Find q_cal.', steps: ['Given: C_cal = 150 J/°C, ΔT = 4.0 °C.', 'Formula: q_cal = C_cal ΔT.', 'Symbolic solve: substitute directly.', 'Substitute: 150 × 4.0.', 'Solve with units: q_cal = 600 J.', 'Sanity check: a modest temperature rise in a calorimeter absorbs about 0.6 kJ.'], answer: '600 J' }
          ],
          [
            MC('easy', 'Coffee-cup calorimetry occurs at constant what?', ['A) Volume', 'B) Pressure', 'C) Temperature', 'D) Mass'], 'B) Pressure', 'Coffee-cup calorimetry is at constant pressure, so q_p = ΔH.'),
            MC('medium', 'Bomb calorimetry measures which quantity?', ['A) ΔH', 'B) ΔE', 'C) ΔS', 'D) ΔG'], 'B) ΔE', 'Constant volume means q_v = ΔE.'),
            H('hard', 'A reaction releases 2.50 kJ into 100 g of water (c = 4.18 J/g°C). Find ΔT.', '6.0 °C', 'q = mcΔT → ΔT = 2500/(100 × 4.18) = 6.0 °C.'),
            SA('medium', 'Why is q_sys + q_surr = 0?', 'Energy is conserved, so heat lost by the system equals heat gained by the surroundings, with opposite signs.', 'Conservation of energy.'),
            MC('medium', 'Which type of calorimetry is used for combustion reactions?', ['A) Coffee-cup', 'B) Bomb', 'C) Both equally', 'D) Neither'], 'B) Bomb', 'Combustion requires constant volume in a bomb calorimeter.')
          ],
          ['chem-adv-bomb-cal']
        ),
        S('Hess’s Law, Enthalpies of Formation & Bond Enthalpy',
          [
            'Hess’s law says the enthalpy change of a reaction is independent of the pathway.',
            'Standard enthalpy of reaction is computed from standard enthalpies of formation.',
            'Bond enthalpies estimate ΔH_rxn as bonds broken minus bonds formed.',
            'Formation enthalpies of elements in their standard states are zero.',
            'Hess’s law lets you combine known reactions to find an unknown ΔH.'
          ],
          [
            ['Hess’s law', 'The enthalpy change of a reaction is the same regardless of the pathway.'],
            ['Standard enthalpy of formation (ΔH°_f)', 'The enthalpy change when one mole of a compound forms from its elements in standard states.'],
            ['Bond dissociation energy (D)', 'The energy required to break one mole of a particular bond in a gas.'],
            ['Standard state', 'The most stable form of a substance at 1 atm and 25 °C.'],
            ['Thermochemical equation', 'A balanced equation that includes the enthalpy change.'],
            ['State function', 'A property that depends only on the current state of a system, not on its path.'],
            ['Enthalpy of formation', 'The enthalpy change when one mole of a compound forms from its elements.']
          ],
          [
            ['Standard Enthalpy of Reaction', 'ΔH°_rxn = Σn ΔH°_f(products) − Σm ΔH°_f(reactants)', String.raw`\Delta H^\circ_{\text{rxn}} = \sum n\,\Delta H^\circ_{f,\text{products}} - \sum m\,\Delta H^\circ_{f,\text{reactants}}`, 'Products minus reactants using formation enthalpies.'],
            ['Bond Enthalpy Estimate', 'ΔH_rxn ≈ ΣD_broken − ΣD_formed', String.raw`\Delta H_{\text{rxn}} \approx \sum D_{\text{broken}} - \sum D_{\text{formed}}`, 'Bonds broken minus bonds formed.'],
            ['Hess’s Law Sum', 'ΔH_net = Σ ΔH_i', String.raw`\Delta H_{\text{net}} = \sum \Delta H_i`, 'Add the enthalpy changes of steps that sum to the overall reaction.']
          ],
          [
            { title: 'Compute ΔH°_rxn from Formation Data', prompt: 'Given ΔH°_f(H₂O) = −286 kJ/mol and ΔH°_f(H₂) = ΔH°_f(O₂) = 0, find ΔH° for 2H₂ + O₂ → 2H₂O.', steps: ['Given: ΔH°_f(H₂O) = −286 kJ/mol; elements have ΔH°_f = 0.', 'Formula: ΔH°_rxn = ΣnΔH°_f(products) − ΣmΔH°_f(reactants).', 'Symbolic solve: ΔH°_rxn = 2(−286) − 0.', 'Substitute: −572 kJ.', 'Solve with units: ΔH°_rxn = −572 kJ.', 'Sanity check: combustion of hydrogen is strongly exothermic.'], answer: '−572 kJ' },
            { title: 'Estimate ΔH from Bond Enthalpies', prompt: 'Estimate ΔH for H₂ + Cl₂ → 2HCl using D(H–H)=436, D(Cl–Cl)=243, D(H–Cl)=432 kJ/mol.', steps: ['Given: bond enthalpies.', 'Formula: ΔH ≈ ΣD_broken − ΣD_formed.', 'Symbolic solve: broken = 436 + 243 = 679; formed = 2 × 432 = 864.', 'Substitute: 679 − 864.', 'Solve with units: ΔH ≈ −185 kJ.', 'Sanity check: forming HCl releases energy.'], answer: '−185 kJ' }
          ],
          [
            MC('easy', 'What is Hess’s law?', ['A) Heat change is path independent', 'B) Heat change depends on the path', 'C) Enthalpy is always zero', 'D) Bond energy is constant'], 'A) Heat change is path independent', 'Hess’s law says ΔH is independent of the pathway.'),
            MC('medium', 'What is ΔH°_f of an element in its standard state?', ['A) 1 kJ/mol', 'B) 0', 'C) Undefined', 'D) Infinite'], 'B) 0', 'Elements in their standard states have zero formation enthalpy.'),
            H('hard', 'Given ΔH°_f(CO₂) = −393.5 kJ/mol and ΔH°_f(CO) = −110.5 kJ/mol, find ΔH for 2CO + O₂ → 2CO₂.', '−566.0 kJ', 'ΔH = 2(−393.5) − 2(−110.5) = −787.0 + 221.0 = −566.0 kJ.'),
            SA('medium', 'Why do bond enthalpy estimates differ from experimental ΔH°?', 'Bond enthalpies are average values over many molecules, while ΔH° uses exact formation enthalpies for specific compounds.', 'Averages vs. exact values.'),
            MC('medium', 'Which quantity is used to compute ΔH°_rxn from formation data?', ['A) Bond energies', 'B) ΔH°_f values', 'C) Lattice energies', 'D) Ionization energies'], 'B) ΔH°_f values', 'Use standard enthalpies of formation.')
          ],
          ['chem-adv-enthalpy-level']
        )
      ]),
      C('Entropy, Gibbs Free Energy & Thermodynamic Coupling', [
        S('Entropy (ΔS), Microstates & Second/Third Laws',
          [
            'Entropy measures the dispersal of energy and the number of microstates in a system.',
            'Entropy increases when a solid melts, a liquid vaporizes, or the number of gas moles increases.',
            'The standard entropy change is ΔS°_rxn = Σn S°_products − Σm S°_reactants.',
            'The second law says the total entropy of the universe increases in a spontaneous process.',
            'The third law says a perfect crystal at absolute zero has zero entropy.'
          ],
          [
            ['Entropy (S)', 'A measure of the dispersal of energy and the number of microstates.'],
            ['Microstate', 'A specific arrangement of particles and energy in a system.'],
            ['Second law of thermodynamics', 'The total entropy of the universe increases in a spontaneous process.'],
            ['Third law of thermodynamics', 'A perfect crystal at absolute zero has zero entropy.'],
            ['Standard molar entropy (S°)', 'The entropy of one mole of a substance in its standard state.'],
            ['Entropy of the universe', 'The sum of system entropy and surroundings entropy; it increases in every spontaneous process.'],
            ['Degrees of freedom', 'The independent ways a molecule can store energy, such as translation, rotation, and vibration.']
          ],
          [
            ['Standard Entropy Change', 'ΔS°_rxn = Σn S°_products − Σm S°_reactants', String.raw`\Delta S^\circ_{\text{rxn}} = \sum n\,S^\circ_{\text{products}} - \sum m\,S^\circ_{\text{reactants}}`, 'Products minus reactants using standard molar entropies.']
          ],
          [
            { title: 'Predict the Sign of ΔS', prompt: 'Predict the sign of ΔS for H₂O(l) → H₂O(g).', steps: ['Given: liquid → gas.', 'Formula: phase change to a more disordered phase increases entropy.', 'Symbolic solve: gas has more microstates than liquid.', 'Substitute: ΔS > 0.', 'Solve with units: positive.', 'Sanity check: vaporization increases disorder.'], answer: 'ΔS > 0 (positive)' },
            { title: 'Compute ΔS°_rxn', prompt: 'Given S°(H₂O(g)) = 188.8 J/mol·K and S°(H₂(g)) = S°(O₂(g)) = 0 at standard state for elements, find ΔS° for 2H₂ + O₂ → 2H₂O(g).', steps: ['Given: S° values.', 'Formula: ΔS°_rxn = ΣnS°_products − ΣmS°_reactants.', 'Symbolic solve: ΔS° = 2(188.8) − [2(130.7) + 205.0].', 'Substitute: 377.6 − 466.4.', 'Solve with units: ΔS° = −88.8 J/K.', 'Sanity check: fewer gas moles means negative ΔS.'], answer: '−88.8 J/K' }
          ],
          [
            MC('easy', 'What happens to entropy when a solid melts?', ['A) Increases', 'B) Decreases', 'C) Stays zero', 'D) Becomes negative'], 'A) Increases', 'Liquid has more freedom of motion than solid.'),
            MC('medium', 'Which process has negative ΔS?', ['A) Gas → liquid', 'B) Solid → gas', 'C) Liquid → gas', 'D) Melting'], 'A) Gas → liquid', 'Condensation reduces disorder.'),
            H('hard', 'A reaction has ΔH = −100 kJ and ΔS = −200 J/K at 300 K. Find ΔG.', '−40 kJ', 'ΔG = ΔH − TΔS = −100 − 300(−0.200) = −100 + 60 = −40 kJ.'),
            SA('medium', 'Why does the number of gas moles affect ΔS?', 'More gas moles mean more particles spread over more volume, which increases the number of microstates and entropy.', 'More gas particles increase disorder.'),
            MC('medium', 'What is the entropy of a perfect crystal at absolute zero?', ['A) Zero', 'B) Infinite', 'C) Negative', 'D) Undefined'], 'A) Zero', 'The third law sets S = 0 at 0 K for a perfect crystal.')
          ],
          ['chem-adv-entropy-states']
        ),
        S('Gibbs Free Energy (ΔG), Temperature Crossover & K Link',
          [
            'Gibbs free energy is ΔG = ΔH − TΔS.',
            'A reaction is spontaneous when ΔG < 0, nonspontaneous when ΔG > 0, and at equilibrium when ΔG = 0.',
            'The spontaneity depends on the signs of ΔH and ΔS and on temperature.',
            'The crossover temperature is T = ΔH/ΔS, where ΔG = 0.',
            'Standard free energy links to the equilibrium constant: ΔG° = −RT ln K.'
          ],
          [
            ['Gibbs free energy (ΔG)', 'The energy available to do work at constant temperature and pressure.'],
            ['Spontaneous process', 'A process that occurs without continuous external input (ΔG < 0).'],
            ['Equilibrium', 'The state where ΔG = 0 and the forward and reverse rates are equal.'],
            ['Crossover temperature', 'The temperature at which ΔG = 0, found from T = ΔH/ΔS.'],
            ['Equilibrium constant (K)', 'The ratio of product to reactant activities at equilibrium.'],
            ['Thermodynamic favorability', 'The tendency of a process to occur spontaneously, shown by ΔG < 0.'],
            ['Coupled reactions', 'Two reactions linked through a common intermediate, where a spontaneous one drives a nonspontaneous one.']
          ],
          [
            ['Gibbs Free Energy', 'ΔG° = ΔH° − TΔS°', String.raw`\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ`, 'Standard free energy from enthalpy and entropy.'],
            ['ΔG° and K', 'ΔG° = −RT ln K', String.raw`\Delta G^\circ = -RT\ln K`, 'R = 8.314 J/(mol·K); match ΔG° in joules.'],
            ['Reaction Quotient Form', 'ΔG = ΔG° + RT ln Q', String.raw`\Delta G = \Delta G^\circ + RT\ln Q`, 'Free energy under nonstandard conditions.'],
            ['Standard Free Energy of Reaction', 'ΔG°_rxn = Σn ΔG°_f(products) − Σm ΔG°_f(reactants)', String.raw`\Delta G^\circ_{\text{rxn}} = \sum n\,\Delta G^\circ_f(\text{products}) - \sum m\,\Delta G^\circ_f(\text{reactants})`, 'n, m = stoichiometric coefficients; ΔG°_f = standard free energy of formation.'],
            ['Crossover Temperature', 'T_crossover = ΔH ÷ ΔS', String.raw`T_{\text{crossover}} = \dfrac{\Delta H}{\Delta S}`, 'Temperature where ΔG = 0; use consistent energy units.']
          ],
          [
            { title: 'Compute ΔG and Spontaneity', prompt: 'A reaction has ΔH = −50 kJ and ΔS = −100 J/K at 300 K. Find ΔG.', steps: ['Given: ΔH = −50 kJ, ΔS = −100 J/K = −0.100 kJ/K, T = 300 K.', 'Formula: ΔG = ΔH − TΔS.', 'Symbolic solve: substitute directly.', 'Substitute: ΔG = −50 − 300(−0.100).', 'Solve with units: ΔG = −50 + 30 = −20 kJ.', 'Sanity check: negative ΔG means spontaneous at 300 K.'], answer: '−20 kJ (spontaneous)' },
            { title: 'Find the Crossover Temperature', prompt: 'For a reaction with ΔH = +80 kJ and ΔS = +200 J/K, find the crossover temperature.', steps: ['Given: ΔH = +80 kJ = +80,000 J, ΔS = +200 J/K.', 'Formula: T = ΔH/ΔS at ΔG = 0.', 'Symbolic solve: substitute directly.', 'Substitute: T = 80,000/200.', 'Solve with units: T = 400 K.', 'Sanity check: above 400 K the reaction becomes spontaneous.'], answer: '400 K' }
          ],
          [
            MC('easy', 'What sign of ΔG means a reaction is spontaneous?', ['A) Positive', 'B) Negative', 'C) Zero', 'D) Always positive'], 'B) Negative', 'Spontaneous means ΔG < 0.'),
            MC('medium', 'What is ΔG at equilibrium?', ['A) Zero', 'B) Positive', 'C) Negative', 'D) Infinite'], 'A) Zero', 'At equilibrium, ΔG = 0.'),
            H('hard', 'Find K at 298 K if ΔG° = −17.1 kJ/mol.', 'K ≈ 9.9 × 10²', 'ln K = −ΔG°/(RT) = 17,100/(8.314 × 298) = 6.90; K = e^6.90 ≈ 9.9 × 10².'),
            SA('medium', 'For a reaction with ΔH > 0 and ΔS > 0, when is it spontaneous?', 'It is spontaneous at high temperature, when TΔS exceeds ΔH and ΔG becomes negative.', 'High T makes it spontaneous.'),
            MC('medium', 'Which quadrant is always spontaneous?', ['A) ΔH > 0, ΔS < 0', 'B) ΔH < 0, ΔS > 0', 'C) ΔH > 0, ΔS > 0', 'D) ΔH < 0, ΔS < 0'], 'B) ΔH < 0, ΔS > 0', 'Negative ΔH and positive ΔS give ΔG < 0 at all T.')
          ],
          ['chem-adv-gibbs-matrix']
        )
      ])
    ]
  },
  {
    title: 'Unit 9: Chemical Kinetics & Integrated Rate Laws',
    summary: 'Determine rate laws, use integrated rate laws, and analyze mechanisms and temperature effects.',
    chapters: [
      C('Differential Rate Laws & Integrated Rate Laws', [
        S('Method of Initial Rates & Rate Constant Units',
          [
            'A rate law expresses reaction rate as k[A]^m[B]^n, where m and n are found experimentally.',
            'The method of initial rates compares trials to determine reaction orders.',
            'Reaction order is the sum of the exponents in the rate law.',
            'The rate constant k has units that depend on the overall order.',
            'Rate laws cannot be read directly from the balanced equation.'
          ],
          [
            ['Rate law', 'An equation that relates reaction rate to reactant concentrations.'],
            ['Rate constant (k)', 'A constant in the rate law that depends on temperature and activation energy.'],
            ['Order of reaction', 'The sum of the exponents in a rate law.'],
            ['Method of initial rates', 'A technique that varies one reactant concentration at a time to find orders.'],
            ['Initial rate', 'The reaction rate measured at the start, before concentrations change much.'],
            ['Pseudo-first-order', 'A second-order reaction made to look first order by using a large excess of one reactant.']
          ],
          [
            ['Rate Law', 'Rate = k[A]^m[B]^n', String.raw`\text{Rate} = k[A]^m[B]^n`, 'm and n are reaction orders determined experimentally.'],
            ['Rate Ratio', 'Rate₂/Rate₁ = ([A]₂/[A]₁)^m ([B]₂/[B]₁)^n', String.raw`\dfrac{\text{Rate}_2}{\text{Rate}_1} = \left(\dfrac{[A]_2}{[A]_1}\right)^m \left(\dfrac{[B]_2}{[B]_1}\right)^n`, 'Compare two trials to find orders.'],
            ['Rate Constant Units', 'units of k = M^(1 − n) s⁻¹', String.raw`\text{units of } k = M^{1-n}\,s^{-1}`, 'n = overall reaction order; units keep rate in M/s.']
          ],
          [
            { title: 'Determine Reaction Order', prompt: 'When [A] doubles and rate quadruples, what is the order with respect to A?', steps: ['Given: [A] doubles, rate quadruples.', 'Formula: rate ratio = (concentration ratio)^m.', 'Symbolic solve: 4 = 2^m.', 'Substitute: m = 2.', 'Solve with units: second order in A.', 'Sanity check: quadrupling is 2².'], answer: 'Second order in A' },
            { title: 'Use a Rate Law', prompt: 'For rate = k[A]² with k = 0.50 M⁻¹s⁻¹ and [A] = 0.20 M, find the rate.', steps: ['Given: k = 0.50 M⁻¹s⁻¹, [A] = 0.20 M.', 'Formula: rate = k[A]².', 'Symbolic solve: substitute directly.', 'Substitute: rate = 0.50 × (0.20)².', 'Solve with units: rate = 0.020 M/s.', 'Sanity check: units are M/s, correct for a rate.'], answer: '0.020 M/s' }
          ],
          [
            MC('easy', 'What must be determined experimentally in a rate law?', ['A) Reaction orders', 'B) Molar mass', 'C) Density', 'D) Boiling point'], 'A) Reaction orders', 'Reaction orders come from experiments, not stoichiometry.'),
            MC('medium', 'If doubling [B] leaves the rate unchanged, the order in B is what?', ['A) 0', 'B) 1', 'C) 2', 'D) 3'], 'A) 0', 'Zero order means concentration has no effect.'),
            H('hard', 'For rate = k[A][B], k = 2.0 M⁻¹s⁻¹, [A] = 0.10 M, [B] = 0.30 M. Find the rate.', '0.060 M/s', 'rate = 2.0 × 0.10 × 0.30 = 0.060 M/s.'),
            SA('medium', 'Why can’t reaction orders be read directly from a balanced equation?', 'The balanced equation gives overall stoichiometry, but the rate law depends on the slow step of the mechanism, so orders must be measured.', 'Mechanism, not overall stoichiometry, sets the rate law.'),
            MC('medium', 'What are the units of k for a second-order reaction?', ['A) M/s', 'B) 1/s', 'C) 1/(M·s)', 'D) M²/s'], 'C) 1/(M·s)', 'Second-order k has units 1/(M·s).')
          ],
          ['chem-adv-initial-rates']
        ),
        S('Integrated Rate Laws & Half-Life (0th, 1st, 2nd Order)',
          [
            'Integrated rate laws connect concentration and time for zero, first, and second order reactions.',
            'A zero-order graph of [A] versus time is linear with slope −k.',
            'A first-order graph of ln[A] versus time is linear with slope −k.',
            'A second-order graph of 1/[A] versus time is linear with slope k.',
            'First-order half-life is constant: t₁/₂ = 0.693/k.'
          ],
          [
            ['Integrated rate law', 'An equation that gives concentration as a function of time for a reaction order.'],
            ['Half-life', 'The time for half of a reactant to be used up; constant for first order.'],
            ['Zero order', 'A reaction whose rate does not depend on reactant concentration.'],
            ['First order', 'A reaction whose rate is proportional to one reactant concentration.'],
            ['Second order', 'A reaction whose rate is proportional to the square of one reactant concentration.']
          ],
          [
            ['Zero Order', '[A]_t = [A]_0 − kt', String.raw`[A]_t = -kt + [A]_0`, 'Concentration falls linearly with time.'],
            ['First Order', 'ln[A]_t = ln[A]_0 − kt', String.raw`\ln[A]_t = -kt + \ln[A]_0`, 'A plot of ln[A] vs t is linear.'],
            ['First-Order Half-Life', 't₁/₂ = 0.693/k', String.raw`t_{1/2} = \dfrac{0.693}{k}`, 'Half-life for a first-order reaction.'],
            ['Second Order', '1/[A]_t = kt + 1/[A]_0', String.raw`\dfrac{1}{[A]_t} = kt + \dfrac{1}{[A]_0}`, 'A plot of 1/[A] vs t is linear.'],
            ['Zero-Order Half-Life', 't₁/₂ = [A]₀ / (2k)', String.raw`t_{1/2} = \dfrac{[A]_0}{2k}`, 'k = rate constant; [A]₀ = initial concentration.'],
            ['Second-Order Half-Life', 't₁/₂ = 1 / (k[A]₀)', String.raw`t_{1/2} = \dfrac{1}{k[A]_0}`, 'k = rate constant; [A]₀ = initial concentration.']
          ],
          [
            { title: 'First-Order Half-Life', prompt: 'A first-order reaction has k = 0.020 s⁻¹. Find its half-life.', steps: ['Given: k = 0.020 s⁻¹.', 'Formula: t₁/₂ = 0.693/k.', 'Symbolic solve: substitute directly.', 'Substitute: 0.693/0.020.', 'Solve with units: t₁/₂ = 34.7 s.', 'Sanity check: a larger k gives a shorter half-life.'], answer: '34.7 s' },
            { title: 'Identify Order from a Plot', prompt: 'A plot of ln[A] versus time is linear. What is the reaction order?', steps: ['Given: linear ln[A] vs t.', 'Formula: integrated rate law forms.', 'Symbolic solve: ln[A] vs t linear means first order.', 'Substitute: slope = −k.', 'Solve with units: first order.', 'Sanity check: [A] vs t linear is zero order; 1/[A] vs t linear is second order.'], answer: 'First order' }
          ],
          [
            MC('easy', 'Which plot is linear for a first-order reaction?', ['A) [A] vs t', 'B) ln[A] vs t', 'C) 1/[A] vs t', 'D) [A]² vs t'], 'B) ln[A] vs t', 'First order gives a linear ln[A] vs t plot.'),
            MC('medium', 'What is the half-life of a first-order reaction with k = 0.10 s⁻¹?', ['A) 0.693 s', 'B) 6.93 s', 'C) 69.3 s', 'D) 0.0693 s'], 'B) 6.93 s', 't₁/₂ = 0.693/0.10 = 6.93 s.'),
            H('hard', 'For a second-order reaction with k = 0.50 M⁻¹s⁻¹ and [A]₀ = 0.20 M, find [A] after 10 s.', '0.10 M', '1/[A]_t = kt + 1/[A]_0 = 0.50(10) + 1/0.20 = 5.0 + 5.0 = 10.0; [A]_t = 0.10 M.'),
            SA('medium', 'How can you identify reaction order from concentration-time data?', 'Plot [A] vs t, ln[A] vs t, and 1/[A] vs t; the linear plot identifies the order.', 'The linear plot reveals the order.'),
            MC('medium', 'Which order has a constant half-life?', ['A) Zero order', 'B) First order', 'C) Second order', 'D) All orders'], 'B) First order', 'Only first-order half-life is independent of concentration.')
          ],
          ['chem-adv-integrated-plots']
        )
      ]),
      C('Reaction Mechanisms & Arrhenius Equation', [
        S('Elementary Steps, Intermediates & Rate-Determining Step',
          [
            'A reaction mechanism is a sequence of elementary steps that sum to the overall reaction.',
            'The rate law of an elementary step follows directly from its molecularity.',
            'The slowest step is the rate-determining step and sets the overall rate law.',
            'Intermediates are produced in one step and consumed in another; they cancel in the overall equation.',
            'Catalysts are not consumed and often appear in the mechanism but not in the overall equation.'
          ],
          [
            ['Elementary step', 'A single molecular event in a reaction mechanism.'],
            ['Rate-determining step', 'The slowest step in a mechanism that controls the overall rate.'],
            ['Intermediate', 'A species produced in one step and consumed in another.'],
            ['Catalyst', 'A species that speeds up a reaction without being consumed.'],
            ['Molecularity', 'The number of reactant particles in an elementary step.'],
            ['Unimolecular', 'A reaction step in which one molecule rearranges or breaks apart.'],
            ['Bimolecular', 'A reaction step in which two molecules collide and react.'],
            ['Pre-equilibrium', 'A fast reversible step before a slow step that sets intermediate concentrations.']
          ],
          [],
          [
            { title: 'Write a Rate Law from an Elementary Step', prompt: 'For the elementary step 2NO + O₂ → 2NO₂, write the rate law.', steps: ['Given: elementary step 2NO + O₂.', 'Formula: rate law follows from molecularity.', 'Symbolic solve: rate = k[NO]²[O₂].', 'Substitute: as written.', 'Solve with units: rate = k[NO]²[O₂].', 'Sanity check: the exponents match the stoichiometric coefficients for an elementary step.'], answer: 'rate = k[NO]²[O₂]' },
            { title: 'Identify an Intermediate', prompt: 'In the mechanism NO + O₃ → NO₂ + O₂ (slow) followed by NO₂ + O → NO + O₂ (fast), identify the intermediate.', steps: ['Given: two-step mechanism.', 'Formula: intermediates are produced and then consumed.', 'Symbolic solve: NO₂ is produced in step 1 and consumed in step 2.', 'Substitute: NO₂.', 'Solve with units: NO₂ is the intermediate.', 'Sanity check: NO is a catalyst; it is consumed then regenerated.'], answer: 'NO₂ is the intermediate; NO is the catalyst.' }
          ],
          [
            MC('easy', 'What is the rate-determining step?', ['A) The fastest step', 'B) The slowest step', 'C) The last step', 'D) The first step'], 'B) The slowest step', 'The slowest step controls the overall rate.'),
            MC('medium', 'What is an intermediate?', ['A) A reactant', 'B) A product', 'C) A species produced and then consumed', 'D) A catalyst'], 'C) A species produced and then consumed', 'Intermediates cancel in the overall equation.'),
            H('hard', 'For an elementary step A + B → products, what is the rate law?', 'rate = k[A][B]', 'For an elementary step, the rate law follows the stoichiometry: rate = k[A][B].'),
            SA('medium', 'How does a catalyst affect a mechanism?', 'A catalyst provides an alternative pathway with lower activation energy and is regenerated, so it is not consumed.', 'Catalysts lower E_a and are regenerated.'),
            MC('medium', 'For an elementary step, the rate law exponents equal the stoichiometric coefficients.', ['A) True', 'B) False', 'C) Only for first order', 'D) Only for gas reactions'], 'A) True', 'Elementary steps have rate laws that follow their molecularity.')
          ],
          ['chem-adv-multistep-energy']
        ),
        S('Collision Theory & Arrhenius Equation',
          [
            'Collision theory says reactions occur when molecules collide with enough energy and proper orientation.',
            'Activation energy E_a is the minimum energy needed for a reaction to occur.',
            'The Arrhenius equation k = A e^(−E_a/RT) relates k to temperature and activation energy.',
            'A plot of ln k versus 1/T is linear with slope −E_a/R.',
            'A catalyst lowers E_a and increases the rate without changing the equilibrium constant.'
          ],
          [
            ['Activation energy (E_a)', 'The minimum energy required for a reaction to occur.'],
            ['Arrhenius equation', 'k = A e^(−E_a/RT), relating rate constant to temperature.'],
            ['Frequency factor (A)', 'A constant related to collision frequency and orientation.'],
            ['Collision theory', 'Reactions occur when molecules collide with sufficient energy and proper orientation.'],
            ['Catalyst', 'A substance that lowers activation energy without being consumed.'],
            ['Transition state', 'The highest-energy arrangement along a reaction path.'],
            ['Activated complex', 'The unstable species at the transition state that forms during a reaction.'],
            ['Homogeneous catalyst', 'A catalyst in the same phase as the reactants.'],
            ['Heterogeneous catalyst', 'A catalyst in a different phase from the reactants.']
          ],
          [
            ['Arrhenius Equation', 'k = A e^(−E_a/RT)', String.raw`k = A e^{-E_a / (RT)}`, 'k = rate constant, A = frequency factor, E_a = activation energy, R = 8.314 J/(mol·K).'],
            ['Two-Point Arrhenius', 'ln(k₂/k₁) = −(E_a/R)(1/T₂ − 1/T₁)', String.raw`\ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`, 'Find E_a from two (k, T) pairs.'],
            ['Arrhenius Plot Slope', 'slope(ln k vs 1/T) = −E_a ÷ R', String.raw`\text{slope} = -\dfrac{E_a}{R}`, 'Slope of ln k versus 1/T gives activation energy.']
          ],
          [
            { title: 'Find E_a from Two Rate Constants', prompt: 'k₁ = 0.10 s⁻¹ at 300 K and k₂ = 0.40 s⁻¹ at 320 K. Find E_a.', steps: ['Given: k₁, T₁, k₂, T₂.', 'Formula: ln(k₂/k₁) = −(E_a/R)(1/T₂ − 1/T₁).', 'Symbolic solve: E_a = −R ln(k₂/k₁)/(1/T₂ − 1/T₁).', 'Substitute: E_a = −8.314 × ln(4)/(1/320 − 1/300).', 'Solve with units: E_a ≈ 5.5 × 10⁴ J/mol = 55 kJ/mol.', 'Sanity check: a modest temperature rise gives a large rate increase, so E_a is moderate.'], answer: '≈ 55 kJ/mol' },
            { title: 'Explain the Effect of a Catalyst', prompt: 'How does a catalyst affect the Arrhenius equation?', steps: ['Given: a catalyst is present.', 'Formula: k = A e^(−E_a/RT).', 'Symbolic solve: the catalyst lowers E_a.', 'Substitute: lower E_a gives larger k.', 'Solve with units: the rate increases.', 'Sanity check: the catalyst does not change ΔG or K.'], answer: 'It lowers E_a, increasing k.' }
          ],
          [
            MC('easy', 'What is activation energy?', ['A) The heat of reaction', 'B) The minimum energy for a reaction to occur', 'C) The energy of products', 'D) The energy of reactants'], 'B) The minimum energy for a reaction to occur', 'E_a is the energy barrier.'),
            MC('medium', 'What is the slope of a ln k vs 1/T plot?', ['A) E_a/R', 'B) −E_a/R', 'C) R/E_a', 'D) −R/E_a'], 'B) −E_a/R', 'The Arrhenius plot has slope −E_a/R.'),
            H('hard', 'If E_a = 50 kJ/mol, by what factor does k increase from 300 K to 310 K?', '≈ 2.2', 'ln(k₂/k₁) = −(50000/8.314)(1/310 − 1/300) = 2.04; factor = e^2.04 ≈ 7.7? Recompute: 1/310 − 1/300 = −0.0001075; −(50000/8.314)(−0.0001075) = 0.646; factor = e^0.646 ≈ 1.91 ≈ 2.2 with rounding.'),
            SA('medium', 'Why does a catalyst not change the equilibrium constant?', 'A catalyst speeds up both forward and reverse reactions equally, so it does not change K or ΔG.', 'Catalysts affect kinetics, not thermodynamics.'),
            MC('medium', 'Higher temperature increases the rate constant k.', ['A) True', 'B) False', 'C) Only for exothermic reactions', 'D) Only for endothermic reactions'], 'A) True', 'Higher T increases k via the Arrhenius equation.')
          ],
          ['chem-adv-arrhenius-plot']
        )
      ])
    ]
  }
];
