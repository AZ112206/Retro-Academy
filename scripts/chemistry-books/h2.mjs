// honors.part2.mjs — Honors Chemistry Units 6–10 (Chapters 11–20, 20 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({ title, facts, vocab, formulas, examples, problems, figures });
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s) => ({ d, t: 'calculation', p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart2 = [
  {
    title: 'Unit 6: Gases & Kinetic Molecular Theory',
    summary: 'Use gas laws, partial pressures, kinetic molecular theory, and effusion to describe and predict gas behavior.',
    chapters: [
      C('Gas Laws & Ideal Gas Behavior', [
        S('Combined Gas Law & Ideal Gas Law (PV = nRT)',
          [
            'The combined gas law relates pressure, volume, and temperature when the amount of gas is constant.',
            'The ideal gas law connects pressure, volume, moles, and temperature through PV = nRT.',
            'Gas law temperatures must always be converted to Kelvin before substitution.',
            'Gas density can be found from D = PM/RT, and molar mass from M = DRT/P.',
            'Unit conversions among atm, kPa, mmHg, L, and K are required before solving gas law problems.'
          ],
          [
            ['Combined gas law', 'Relates P, V, and T for a fixed amount of gas.'],
            ['Ideal gas law', 'PV = nRT connects all four gas variables.'],
            ['Gas constant R', 'R = 0.0821 L·atm/(mol·K) for pressure in atm.'],
            ['Gas density', 'Mass per unit volume of a gas.'],
            ['Molar mass', 'Mass of one mole of a gas.']
          ],
          [
            ['Combined Gas Law', 'P1 V1 / T1 = P2 V2 / T2', String.raw`\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}`, 'P = pressure, V = volume, T = Kelvin', 'relates two gas states'],
            ['Ideal Gas Law', 'PV = nRT', String.raw`PV = nRT`, 'P, V, n, T, R = 0.0821 L·atm/(mol·K)', 'connects all gas variables'],
            ['Gas Density', 'D = PM/RT', String.raw`D = \dfrac{PM}{RT}`, 'D = density, M = molar mass', 'density of an ideal gas'],
            ['Molar Mass from Density', 'M = DRT/P', String.raw`M = \dfrac{DRT}{P}`, 'D, R, T, P', 'find unknown gas molar mass'],
            ['Boyle\'s Law', 'P₁ V₁ = P₂ V₂', String.raw`P_1 V_1 = P_2 V_2`, 'P = pressure, V = volume', 'inverse relationship at constant T', 'form-chem-11-1-boyles-law'],
            ['Charles\'s Law', 'V₁ / T₁ = V₂ / T₂', String.raw`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`, 'V = volume, T = Kelvin', 'direct relationship at constant P', 'form-chem-11-1-charles-law'],
            ['Gay-Lussac\'s Law', 'P₁ / T₁ = P₂ / T₂', String.raw`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}`, 'P = pressure, T = Kelvin', 'direct relationship at constant V', 'form-chem-11-1-gay-lussacs-law'],
            ['Avogadro\'s Law', 'V₁ / n₁ = V₂ / n₂', String.raw`\dfrac{V_1}{n_1} = \dfrac{V_2}{n_2}`, 'V = volume, n = moles', 'direct relationship at constant P and T', 'form-chem-11-1-avogadros-law'],
            ['Volume of Gas at STP', 'V_STP = n × 22.4 L/mol', String.raw`V_{\text{STP}} = n \times 22.4\text{ L/mol}`, 'n = moles, V = liters at STP', 'one mole of gas occupies 22.4 L at STP', 'form-chem-11-1-volume-gas-stp']
          ],
          [
            { title: 'Ideal Gas Molar Mass', prompt: 'A gas has density 1.96 g/L at 1.00 atm and 273 K. Find its molar mass.', steps: ['Given: D = 1.96 g/L, P = 1.00 atm, T = 273 K.', 'Formula: M = DRT/P.', 'Substitute: M = (1.96)(0.0821)(273)/1.00.', 'Solve with units: 44.0 g/mol.', 'Sanity check: 44 g/mol is close to CO2.'], answer: '44.0 g/mol' }
          ],
          [
            MC('easy', 'Which temperature unit must be used in gas laws?', ['A) Celsius', 'B) Fahrenheit', 'C) Kelvin', 'D) Rankine'], 'C) Kelvin', 'Gas laws require absolute temperature in Kelvin.'),
            H('medium', 'A gas occupies 2.00 L at 1.00 atm and 300 K. Find the moles present.', '0.0813 mol', 'n = PV/RT = (1.00)(2.00)/(0.0821)(300) = 0.0813 mol.'),
            H('medium', 'Convert 760 mmHg to atm.', '1.00 atm', '760 mmHg x (1 atm / 760 mmHg) = 1.00 atm.'),
            SA('hard', 'Why must temperature be in Kelvin for gas law calculations?', 'Kelvin is an absolute scale; ratios of temperatures require absolute values.', 'Celsius values would give incorrect ratios.'),
            MC('hard', 'If volume is held constant and temperature rises, pressure:', ['A) decreases', 'B) increases', 'C) stays the same', 'D) becomes zero'], 'B) increases', 'Higher temperature means faster particles and more forceful collisions.')
          ],
          []
        ),
        S('Gas Stoichiometry & Dalton’s Law of Partial Pressures',
          [
            'Dalton’s law states that the total pressure of a gas mixture equals the sum of the partial pressures.',
            'The partial pressure of a gas equals its mole fraction times the total pressure.',
            'Gas stoichiometry can use PV = nRT to convert between gas volume and moles at non-STP conditions.',
            'When collecting a gas over water, subtract the water vapor pressure from the total pressure.',
            'Mole fraction is the ratio of one component’s moles to total moles.'
          ],
          [
            ['Dalton’s law', 'Total pressure is the sum of partial pressures.'],
            ['Partial pressure', 'Pressure a gas would exert alone in the container.'],
            ['Mole fraction', 'Ratio of component moles to total moles.'],
            ['Gas collected over water', 'Total pressure includes water vapor pressure.'],
            ['Gas stoichiometry', 'Relating gas amounts using balanced equations.']
          ],
          [
            ['Dalton’s Law', 'P_total = P1 + P2 + ...', String.raw`P_{\text{total}} = P_1 + P_2 + P_3 + \dots`, 'P_i = partial pressures', 'sum of partial pressures'],
            ['Partial Pressure', 'P_A = X_A P_total', String.raw`P_A = X_A P_{\text{total}}`, 'X_A = mole fraction', 'mole fraction times total'],
            ['Mole Fraction', 'X_A = n_A / n_total', String.raw`X_A = \dfrac{n_A}{n_{\text{total}}}`, 'n_A, n_total = moles', 'component moles over total'],
            ['Water Vapor Correction', 'P_gas = P_total - P_H2O', String.raw`P_{\text{gas}} = P_{\text{total}} - P_{H_2O}`, 'P_H2O = vapor pressure of water', 'subtract water vapor']
          ],
          [
            { title: 'Partial Pressure from Mole Fraction', prompt: 'A mixture contains 2.0 mol N2 and 3.0 mol O2 at 1.0 atm total. Find the partial pressure of N2.', steps: ['Given: n_N2 = 2.0 mol, n_total = 5.0 mol, P_total = 1.0 atm.', 'Formula: X_N2 = n_N2/n_total = 2.0/5.0 = 0.40.', 'Formula: P_N2 = X_N2 P_total = 0.40 x 1.0 atm.', 'Solve with units: 0.40 atm.', 'Sanity check: N2 is 40% of the mixture, so its pressure is 40% of total.'], answer: '0.40 atm' }
          ],
          [
            MC('easy', 'According to Dalton’s law, total pressure equals:', ['A) the largest partial pressure', 'B) the sum of partial pressures', 'C) the average partial pressure', 'D) the product of partial pressures'], 'B) the sum of partial pressures', 'Each gas contributes independently.'),
            H('medium', 'A mixture has partial pressures 0.30 atm, 0.45 atm, and 0.25 atm. Find P_total.', '1.00 atm', '0.30 + 0.45 + 0.25 = 1.00 atm.'),
            H('medium', 'Find the mole fraction of a gas with 0.80 mol in a 2.00 mol mixture.', '0.40', 'X = 0.80 / 2.00 = 0.40.'),
            SA('hard', 'Why must water vapor pressure be subtracted when collecting gas over water?', 'The collected gas is mixed with water vapor, so only part of the total pressure is the desired gas.', 'Dalton’s law applies to the mixture.'),
            MC('hard', 'If a gas is collected over water, increasing the water temperature:', ['A) decreases water vapor pressure', 'B) increases water vapor pressure', 'C) has no effect', 'D) condenses the gas'], 'B) increases water vapor pressure', 'Warmer water evaporates more.')
          ],
          ['chem-hon-dalton']
        )
      ]),
      C('Kinetic Molecular Theory & Diffusion/Effusion', [
        S('KMT, Maxwell-Boltzmann Distributions & Real Gases',
          [
            'Kinetic molecular theory assumes gas particles are in constant random motion with negligible volume.',
            'Temperature is proportional to the average kinetic energy of the gas particles.',
            'The Maxwell-Boltzmann distribution shows how particle speeds spread at a given temperature.',
            'Higher temperature gives a broader, lower distribution shifted toward higher speeds.',
            'Real gases deviate from ideal behavior at high pressure and low temperature.'
          ],
          [
            ['Kinetic molecular theory', 'Model of gas particles in motion.'],
            ['Average kinetic energy', 'Energy proportional to Kelvin temperature.'],
            ['Maxwell-Boltzmann distribution', 'Speed distribution of gas particles.'],
            ['Real gas', 'Gas that deviates from ideal assumptions.'],
            ['Ideal gas', 'Gas with no intermolecular forces and negligible volume.']
          ],
          [
            ['rms Speed', 'v_rms = sqrt(3RT/M)', String.raw`v_{\text{rms}} = \sqrt{\dfrac{3RT}{M}}`, 'R = 8.314 J/(mol·K), M in kg/mol', 'root-mean-square speed'],
            ['Average Kinetic Energy', 'KE_avg = 3/2 k_B T', String.raw`KE_{\text{avg}} = \dfrac{3}{2} k_B T`, 'k_B = Boltzmann constant, T = Kelvin', 'average kinetic energy'],
            ['Real Gas Deviation', 'PV/nRT != 1 at high P, low T', String.raw`\dfrac{PV}{nRT} \neq 1`, 'Z = compressibility factor', 'deviation from ideality'],
            ['Ideal Gas Constant', 'R = 8.314 J/(mol·K)', String.raw`R = 8.314\ \text{J/(mol·K)}`, 'for energy units', 'SI gas constant']
          ],
          [
            { title: 'rms Speed', prompt: 'Find the rms speed of O2 (M = 0.032 kg/mol) at 300 K.', steps: ['Given: M = 0.032 kg/mol, T = 300 K, R = 8.314 J/(mol·K).', 'Formula: v_rms = sqrt(3RT/M).', 'Substitute: sqrt(3 x 8.314 x 300 / 0.032).', 'Solve with units: 484 m/s.', 'Sanity check: lighter gases at room temperature have speeds near hundreds of m/s.'], answer: '484 m/s' }
          ],
          [
            MC('easy', 'What does temperature measure in KMT?', ['A) Total kinetic energy', 'B) Average kinetic energy', 'C) Potential energy', 'D) Particle mass'], 'B) Average kinetic energy', 'Temperature is proportional to average kinetic energy.'),
            H('medium', 'If temperature doubles, how does average kinetic energy change?', 'It doubles.', 'KE_avg is directly proportional to Kelvin temperature.'),
            SA('medium', 'Why do real gases deviate from ideal behavior at high pressure?', 'Particles are close together, so intermolecular forces and particle volume matter.', 'Ideal assumptions fail under compression.'),
            SA('hard', 'Describe how a Maxwell-Boltzmann curve changes when temperature increases.', 'It becomes lower and broader and shifts to higher speeds.', 'More particles have higher speeds at higher T.'),
            MC('hard', 'Which condition makes a real gas behave most ideally?', ['A) high P, low T', 'B) high P, high T', 'C) low P, low T', 'D) low P, high T'], 'D) low P, high T', 'Particles are far apart and moving fast, so forces and volume are negligible.')
          ],
          ['chem-hon-maxwell', 'chem-hon-ideal-real']
        ),
        S('Graham’s Law of Effusion & Diffusion',
          [
            'Effusion is the escape of gas through a tiny opening; diffusion is spreading through space.',
            'Lighter gases move faster than heavier gases at the same temperature.',
            'Graham’s law compares effusion rates using molar masses.',
            'The gas with the smaller molar mass has the larger effusion rate.',
            'Temperature must be the same when comparing two gases with Graham’s law.'
          ],
          [
            ['Effusion', 'Escape of gas through a small hole.'],
            ['Diffusion', 'Spreading of gas through space.'],
            ['Graham’s law', 'Compares gas effusion rates by molar mass.'],
            ['Rate', 'Amount of gas passing per unit time.'],
            ['Molar mass', 'Mass of one mole of a gas.']
          ],
          [
            ['Graham’s Law', 'Rate1/Rate2 = sqrt(M2/M1)', String.raw`\dfrac{\text{Rate}_1}{\text{Rate}_2} = \sqrt{\dfrac{M_2}{M_1}}`, 'M1, M2 = molar masses', 'lighter gas effuses faster'],
            ['Rate Ratio', 'Rate ∝ 1/sqrt(M)', String.raw`\text{Rate} \propto \dfrac{1}{\sqrt{M}}`, 'M = molar mass', 'rate inversely proportional to sqrt mass'],
            ['Molar Mass from Rate', 'M1 = M2 (Rate2/Rate1)^2', String.raw`M_1 = M_2 \left(\dfrac{\text{Rate}_2}{\text{Rate}_1}\right)^2`, 'rates and M2', 'find unknown molar mass'],
            ['Diffusion Distance', 'd1/d2 = Rate1/Rate2', String.raw`\dfrac{d_1}{d_2} = \dfrac{\text{Rate}_1}{\text{Rate}_2}`, 'd = distance traveled', 'compare diffusion distances']
          ],
          [
            { title: 'Graham’s Law Comparison', prompt: 'Compare the effusion rates of H2 (M = 2.0 g/mol) and O2 (M = 32.0 g/mol).', steps: ['Given: M_H2 = 2.0, M_O2 = 32.0.', 'Formula: Rate_H2/Rate_O2 = sqrt(M_O2/M_H2).', 'Substitute: sqrt(32.0/2.0) = sqrt(16).', 'Solve with units: 4.0.', 'Sanity check: hydrogen effuses 4 times faster than oxygen.'], answer: 'Rate_H2 / Rate_O2 = 4.0' }
          ],
          [
            MC('easy', 'Which gas effuses faster at the same temperature?', ['A) Heavier gas', 'B) Lighter gas', 'C) Denser gas', 'D) Colder gas'], 'B) Lighter gas', 'Lighter particles move faster on average.'),
            H('medium', 'If gas A has M = 4.0 g/mol and gas B has M = 16.0 g/mol, find Rate_A/Rate_B.', '2.0', 'sqrt(16.0/4.0) = 2.0.'),
            SA('medium', 'Why do lighter gases have higher average speeds at the same temperature?', 'At the same temperature, kinetic energy is similar, so lower mass means higher speed.', 'KE = 1/2 mv^2.'),
            SA('hard', 'In the NH3/HCl diffusion tube demo, which gas travels farther before meeting?', 'NH3 travels farther because it is lighter than HCl.', 'Lower molar mass means faster diffusion.'),
            MC('hard', 'Graham’s law compares:', ['A) pressures', 'B) volumes', 'C) effusion rates', 'D) temperatures'], 'C) effusion rates', 'It relates rates to molar masses.')
          ],
          []
        )
      ])
    ]
  },
  {
    title: 'Unit 7: Solutions & Colligative Properties',
    summary: 'Quantify solution concentration and use colligative properties to explain boiling point, freezing point, and phase behavior.',
    chapters: [
      C('Solution Stoichiometry & Concentration Units', [
        S('Molarity, Molality, Mole Fraction & Dilutions',
          [
            'Molarity is moles of solute per liter of solution and depends on volume.',
            'Molality is moles of solute per kilogram of solvent and is temperature independent.',
            'Mole fraction is the ratio of solute moles to total moles.',
            'Dilution keeps moles of solute constant while adding solvent.',
            'Serial dilutions prepare a range of concentrations from one stock solution.'
          ],
          [
            ['Molarity (M)', 'Moles of solute per liter of solution.'],
            ['Molality (m)', 'Moles of solute per kilogram of solvent.'],
            ['Mole fraction', 'Ratio of one component to total moles.'],
            ['Dilution', 'Adding solvent lowers concentration.'],
            ['Concentration', 'Amount of solute in a given amount of solution.'],
            ['Stock solution', 'Concentrated solution used to prepare more dilute solutions.'],
            ['Serial dilution', 'Stepwise dilution that lowers concentration by a repeated factor.'],
            ['Parts per million (ppm)', 'Concentration equal to one part solute per million parts solution.']
          ],
          [
            ['Molarity', 'M = n / V_solution(L)', String.raw`M = \dfrac{n_{\text{solute}}}{V_{\text{solution (L)}}}`, 'n = moles, V = liters', 'volume-based concentration'],
            ['Molality', 'm = n / mass_solvent(kg)', String.raw`m = \dfrac{n_{\text{solute}}}{\text{mass}_{\text{solvent (kg)}}}`, 'n = moles, mass = kg solvent', 'temperature-independent concentration'],
            ['Dilution', 'M1 V1 = M2 V2', String.raw`M_1 V_1 = M_2 V_2`, 'M, V before and after', 'moles of solute conserved'],
            ['Moles from Molarity', 'n = M x V', String.raw`n = M \times V`, 'M = molarity, V = liters', 'convert volume to moles'],
            ['Percent by Mass', '% by Mass = (mass of solute ÷ mass of solution) × 100%', String.raw`\%\text{ by Mass} = \dfrac{\text{mass of solute}}{\text{mass of solution}} \times 100\%`, 'masses in same units', 'mass percent concentration', 'form-chem-13-1-percent-by-mass'],
            ['Parts per Million (ppm)', 'ppm = (mass of solute ÷ mass of solution) × 10⁶', String.raw`\text{ppm} = \dfrac{\text{mass of solute}}{\text{mass of solution}} \times 10^6`, 'masses in same units', 'trace concentration in mass units', 'form-chem-13-1-parts-per-million']
          ],
          [
            { title: 'Dilution Calculation', prompt: 'What volume of 2.00 M stock is needed to make 500. mL of 0.200 M solution?', steps: ['Given: M1 = 2.00 M, M2 = 0.200 M, V2 = 0.500 L.', 'Formula: M1 V1 = M2 V2.', 'Rearrange: V1 = M2 V2 / M1 = (0.200)(0.500)/2.00.', 'Solve with units: 0.0500 L = 50.0 mL.', 'Sanity check: the stock is 10x more concentrated, so the volume is 10x smaller.'], answer: '50.0 mL' }
          ],
          [
            MC('easy', 'Which concentration unit uses solvent mass?', ['A) Molarity', 'B) Molality', 'C) Mole fraction', 'D) Percent by volume'], 'B) Molality', 'Molality is moles per kilogram of solvent.'),
            H('medium', 'Find the molarity of a solution with 0.500 mol NaCl in 250. mL.', '2.00 M', 'M = n/V = 0.500/0.250 = 2.00 M.'),
            H('medium', 'Find the molality if 0.500 mol NaCl is dissolved in 0.500 kg water.', '1.00 m', 'm = n/mass = 0.500/0.500 = 1.00 m.'),
            SA('hard', 'Why is molality temperature independent while molarity is not?', 'Molality uses mass of solvent, which does not change with temperature; molarity uses volume, which expands or contracts.', 'Mass is stable, volume is not.'),
            MC('hard', 'During dilution, which quantity stays constant?', ['A) Molarity', 'B) Volume', 'C) Moles of solute', 'D) Mass of solvent'], 'C) Moles of solute', 'Adding solvent changes volume and concentration but not solute amount.')
          ],
          []
        ),
        S('Solution Stoichiometry & Precipitation Calculations',
          [
            'Molarity connects solution volume directly to moles through n = M x V.',
            'Balanced equations give mole ratios for solution reactions.',
            'Precipitate mass can be found from solution stoichiometry.',
            'The minimum volume needed can be found by working backward from required moles.',
            'Spectator ions do not affect the stoichiometric amount of precipitate.'
          ],
          [
            ['Solution stoichiometry', 'Using molarity and volume in reactions.'],
            ['Precipitate', 'Insoluble product of a reaction.'],
            ['Mole ratio', 'Coefficient ratio from a balanced equation.'],
            ['Equivalence', 'Point where reactants are in exact stoichiometric ratio.'],
            ['Spectator ion', 'Ion that does not participate in the reaction.']
          ],
          [
            ['Moles from Solution', 'n = M x V', String.raw`n = M \times V`, 'M = molarity, V = liters', 'solution volume to moles'],
            ['Precipitate Mass', 'mass = n x M_molar', String.raw`\text{mass} = n \times M_{\text{molar}}`, 'n = moles, M = molar mass', 'convert moles to grams'],
            ['Volume Needed', 'V = n / M', String.raw`V = \dfrac{n}{M}`, 'n = required moles', 'find minimum volume'],
            ['Reaction Ratio', 'n_B = n_A x (coeff B/coeff A)', String.raw`n_B = n_A \times \dfrac{\text{coeff}_B}{\text{coeff}_A}`, 'coefficients', 'convert between reactants']
          ],
          [
            { title: 'Precipitate Mass from Molarity', prompt: 'How many grams of AgCl form when 0.0500 L of 0.200 M AgNO3 reacts with excess NaCl?', steps: ['Given: V = 0.0500 L, M = 0.200 M.', 'Formula: n = M x V = 0.200 x 0.0500 = 0.0100 mol AgNO3.', 'Mole ratio AgNO3 to AgCl is 1:1, so n_AgCl = 0.0100 mol.', 'Formula: mass = n x M = 0.0100 x 143.32.', 'Solve with units: 1.43 g AgCl.', 'Sanity check: a small volume of dilute solution gives about a gram of precipitate.'], answer: '1.43 g AgCl' }
          ],
          [
            MC('easy', 'Which equation relates molarity, volume, and moles?', ['A) n = M/V', 'B) n = M x V', 'C) M = n x V', 'D) V = M x n'], 'B) n = M x V', 'Moles equal molarity times volume in liters.'),
            H('medium', 'Find moles in 0.250 L of 0.800 M HCl.', '0.200 mol', 'n = M x V = 0.800 x 0.250 = 0.200 mol.'),
            H('medium', 'What volume of 0.500 M NaOH is needed to provide 0.100 mol NaOH?', '0.200 L', 'V = n/M = 0.100/0.500 = 0.200 L.'),
            SA('hard', 'How does a balanced equation help in solution stoichiometry?', 'It gives the mole ratio needed to convert moles of one solution reactant into moles of another.', 'Coefficients are mole ratios.'),
            MC('hard', 'In a precipitation reaction, spectator ions:', ['A) form the precipitate', 'B) are canceled in the net ionic equation', 'C) change the molar mass', 'D) determine the limiting reactant'], 'B) are canceled in the net ionic equation', 'They appear on both sides unchanged.')
          ],
          ['chem-hon-solution-stoich']
        )
      ]),
      C('Colligative Properties & Vapor Pressure', [
        S('van ’t Hoff Factor (i), Boiling Point Elevation & Freezing Point Depression',
          [
            'Colligative properties depend on the number of solute particles, not their identity.',
            'Electrolytes produce more particles and have larger colligative effects.',
            'The van ’t Hoff factor i counts particles formed per formula unit.',
            'Boiling point elevation and freezing point depression are proportional to molality.',
            'Road salt and antifreeze use these effects to lower freezing points.'
          ],
          [
            ['Colligative property', 'Property depending on particle number.'],
            ['van ’t Hoff factor (i)', 'Particles per formula unit.'],
            ['Boiling point elevation', 'Increase in boiling point due to solute.'],
            ['Freezing point depression', 'Decrease in freezing point due to solute.'],
            ['Electrolyte', 'Substance that dissociates into ions.']
          ],
          [
            ['Boiling Point Elevation', 'ΔTb = i Kb m', String.raw`\Delta T_b = i K_b m`, 'i = van’t Hoff factor, Kb water = 0.512 °C/m, m = molality', 'boiling point rises'],
            ['Freezing Point Depression', 'ΔTf = i Kf m', String.raw`\Delta T_f = i K_f m`, 'Kf water = 1.86 °C/m', 'freezing point falls'],
            ['van ’t Hoff Factor', 'i = particles per formula unit', String.raw`i = \text{particles per formula unit}`, 'NaCl i=2, CaCl2 i=3', 'count dissolved particles'],
            ['New Boiling Point', 'Tb = 100 + ΔTb', String.raw`T_b = 100^\circ\text{C} + \Delta T_b`, 'for water', 'add elevation to 100'],
            ['Osmotic Pressure', 'Π = i M R T', String.raw`\Pi = i M R T`, 'Π = osmotic pressure, i = van’t Hoff factor, M = molarity, R = gas constant, T = Kelvin', 'osmotic pressure of a solution', 'form-chem-14-1-osmotic-pressure']
          ],
          [
            { title: 'Freezing Point Depression', prompt: 'Find the freezing point of a 0.500 m CaCl2 solution (i = 3).', steps: ['Given: m = 0.500 m, i = 3, Kf = 1.86 °C/m.', 'Formula: ΔTf = i Kf m.', 'Substitute: 3 x 1.86 x 0.500 = 2.79 °C.', 'Solve with units: freezing point = 0.00 - 2.79 = -2.79 °C.', 'Sanity check: salt lowers the freezing point below 0 °C.'], answer: '-2.79 °C' }
          ],
          [
            MC('easy', 'Which solute produces the greatest colligative effect per mole?', ['A) Sugar (i=1)', 'B) NaCl (i=2)', 'C) CaCl2 (i=3)', 'D) All equal'], 'C) CaCl2 (i=3)', 'More particles give a larger effect.'),
            H('medium', 'Find ΔTb for 0.200 m NaCl (i = 2).', '0.205 °C', 'ΔTb = 2 x 0.512 x 0.200 = 0.205 °C.'),
            H('medium', 'Find ΔTf for 1.00 m sugar (i = 1).', '1.86 °C', 'ΔTf = 1 x 1.86 x 1.00 = 1.86 °C.'),
            SA('hard', 'Why does an electrolyte have a larger colligative effect than a nonelectrolyte at the same molality?', 'It dissociates into more particles, increasing the total particle count.', 'Colligative effects count particles.'),
            MC('hard', 'Adding solute to water raises the boiling point because:', ['A) solute blocks evaporation', 'B) solute adds heat', 'C) solute lowers vapor pressure', 'D) solute increases pressure'], 'C) solute lowers vapor pressure', 'Lower vapor pressure requires a higher temperature to boil.')
          ],
          ['chem-hon-colligative']
        ),
        S('Phase Diagrams & Triple Point',
          [
            'A phase diagram shows the stable phase at each pressure and temperature.',
            'The triple point is where solid, liquid, and gas coexist.',
            'The critical point is the end of the liquid-gas boundary.',
            'Water has a negative slope for its solid-liquid line.',
            'Phase diagrams can predict melting and boiling at different pressures.'
          ],
          [
            ['Phase diagram', 'Graph of pressure vs temperature showing phases.'],
            ['Triple point', 'Point where three phases coexist.'],
            ['Critical point', 'End of the liquid-gas equilibrium curve.'],
            ['Normal boiling point', 'Boiling point at 1 atm.'],
            ['Sublimation', 'Solid to gas transition.'],
            ['Supercritical fluid', 'State above the critical point where liquid and gas are indistinguishable.'],
            ['Vapor pressure', 'Pressure of vapor in equilibrium with a liquid at a given temperature.']
          ],
          [],
          [
            { title: 'Phase Diagram Reading', prompt: 'What happens to water’s boiling point when pressure is reduced?', steps: ['Given: lower pressure on the phase diagram.', 'Formula: boiling occurs where liquid and gas curves meet.', 'At lower pressure, the liquid-gas boundary occurs at lower temperature.', 'Solve with units: boiling point decreases.', 'Sanity check: water boils below 100 °C at high altitude.'], answer: 'The boiling point decreases.' }
          ],
          [
            MC('easy', 'Where do solid, liquid, and gas coexist?', ['A) Critical point', 'B) Triple point', 'C) Normal boiling point', 'D) Freezing point'], 'B) Triple point', 'All three phases are in equilibrium there.'),
            H('medium', 'If pressure increases, the boiling point of water:', ['A) decreases', 'B) increases', 'C) stays the same', 'D) becomes 0 °C'], 'B) increases', 'Higher pressure raises the boiling point.'),
            SA('medium', 'Why does water’s solid-liquid line have a negative slope?', 'Ice is less dense than liquid water, so increasing pressure favors liquid.', 'Water expands on freezing.'),
            SA('hard', 'What is the critical point?', 'The temperature and pressure above which liquid and gas cannot be distinguished.', 'It ends the liquid-gas boundary.'),
            MC('hard', 'Sublimation is:', ['A) solid to liquid', 'B) liquid to gas', 'C) solid to gas', 'D) gas to solid'], 'C) solid to gas', 'Sublimation skips the liquid phase.')
          ],
          ['chem-hon-phase-diagram']
        )
      ])
    ]
  },
  {
    title: 'Unit 8: Thermochemistry & Heat Transfer',
    summary: 'Measure heat changes, construct heating curves, and apply Hess’s law and formation enthalpies.',
    chapters: [
      C('Calorimetry & Phase-Change Energy', [
        S('Calorimetry, Specific Heat & Thermal Equilibrium',
          [
            'Heat flows from hot to cold until thermal equilibrium is reached.',
            'Specific heat is the heat needed to raise 1 g of a substance by 1 °C.',
            'Coffee-cup calorimetry assumes q_system + q_surroundings = 0.',
            'Final equilibrium temperature can be found by balancing heat lost and gained.',
            'Sign conventions matter: exothermic processes have negative q.'
          ],
          [
            ['Calorimetry', 'Measuring heat changes in reactions.'],
            ['Specific heat (c)', 'Heat per gram per degree.'],
            ['Thermal equilibrium', 'Final shared temperature.'],
            ['Exothermic', 'Releases heat; q < 0.'],
            ['Endothermic', 'Absorbs heat; q > 0.']
          ],
          [
            ['Heat Transfer', 'q = m c ΔT', String.raw`q = m c \Delta T`, 'q = heat, m = mass, c = specific heat, ΔT = temperature change', 'heat from temperature change'],
            ['Heat Balance', 'q_lost + q_gained = 0', String.raw`q_{\text{lost}} + q_{\text{gained}} = 0`, 'system and surroundings', 'energy conservation'],
            ['Specific Heat of Water', 'c_water = 4.18 J/(g·°C)', String.raw`c_{\text{water}} = 4.18\ \text{J/(g·°C)}`, 'for water', 'common constant'],
            ['Final Temperature', 'T_f from heat balance', String.raw`m_1 c_1 (T_f - T_1) + m_2 c_2 (T_f - T_2) = 0`, 'masses, specific heats, initial T', 'solve for T_f']
          ],
          [
            { title: 'Thermal Equilibrium', prompt: 'A 50.0 g metal at 100.0 °C is dropped into 100.0 g water at 20.0 °C. If c_metal = 0.400 J/(g·°C), find T_f.', steps: ['Given: m_metal = 50.0 g, T_metal = 100.0 °C, m_water = 100.0 g, T_water = 20.0 °C.', 'Formula: q_lost + q_gained = 0.', 'Substitute: 50.0(0.400)(T_f-100.0) + 100.0(4.18)(T_f-20.0) = 0.', 'Solve with units: 20.0 T_f - 2000 + 418 T_f - 8360 = 0 → 438 T_f = 10360 → T_f = 23.7 °C.', 'Sanity check: the water temperature rises only slightly.'], answer: '23.7 °C' }
          ],
          [
            MC('easy', 'What is the sign of q for an exothermic reaction?', ['A) positive', 'B) negative', 'C) zero', 'D) undefined'], 'B) negative', 'Exothermic processes release heat.'),
            H('medium', 'Find q when 10.0 g water warms by 5.0 °C.', '209 J', 'q = m c ΔT = 10.0 x 4.18 x 5.0 = 209 J.'),
            H('medium', 'How much heat is needed to raise 25.0 g of water from 20.0 to 30.0 °C?', '1045 J', 'q = 25.0 x 4.18 x 10.0 = 1045 J.'),
            SA('hard', 'Why does q_system = -q_surroundings in a calorimeter?', 'Energy is conserved, so heat lost by one part is gained by the other.', 'No heat escapes to the outside.'),
            MC('hard', 'A metal with low specific heat:', ['A) needs much heat to warm', 'B) needs little heat to warm', 'C) cannot warm', 'D) releases no heat'], 'B) needs little heat to warm', 'Low specific heat means small heat per degree.')
          ],
          ['chem-hon-calorimetry']
        ),
        S('Heating Curves & Multi-Step Enthalpy Changes',
          [
            'A heating curve has sloped regions where temperature changes and flat plateaus during phase changes.',
            'Use q = m c ΔT on slopes and q = n ΔH on plateaus.',
            'Melting and boiling occur at constant temperature while energy breaks attractions.',
            'Total heat is the sum of each segment.',
            'Molar heats of fusion and vaporization are phase-change enthalpies.'
          ],
          [
            ['Heating curve', 'Temperature vs heat added.'],
            ['Heat of fusion', 'Energy to melt one mole.'],
            ['Heat of vaporization', 'Energy to boil one mole.'],
            ['Plateau', 'Constant temperature during phase change.'],
            ['Segment', 'One part of a multi-step heating process.']
          ],
          [
            ['Heat of Fusion', 'q = n ΔH_fus', String.raw`q = n \Delta H_{\text{fus}}`, 'n = moles, ΔH_fus = molar heat of fusion', 'melting/freezing'],
            ['Heat of Vaporization', 'q = n ΔH_vap', String.raw`q = n \Delta H_{\text{vap}}`, 'ΔH_vap = molar heat of vaporization', 'boiling/condensing'],
            ['Sensible Heat', 'q = m c ΔT', String.raw`q = m c \Delta T`, 'm = mass, c = specific heat', 'temperature change'],
            ['Total Heat', 'q_total = q1 + q2 + ...', String.raw`q_{\text{total}} = q_1 + q_2 + \dots`, 'segments', 'sum of all steps']
          ],
          [
            { title: 'Multi-Step Heating', prompt: 'Find the heat needed to turn 18.0 g ice at 0 °C into water at 20 °C. Use ΔH_fus = 6.01 kJ/mol and c_water = 4.18 J/(g·°C).', steps: ['Given: m = 18.0 g, n = 1.00 mol.', 'Melting: q1 = n ΔH_fus = 1.00 x 6.01 = 6.01 kJ = 6010 J.', 'Warming: q2 = m c ΔT = 18.0 x 4.18 x 20.0 = 1505 J.', 'Total: q = 6010 + 1505 = 7515 J.', 'Sanity check: melting requires more energy than warming by 20 °C.'], answer: '7.52 kJ' }
          ],
          [
            MC('easy', 'What happens to temperature during a phase change?', ['A) It increases', 'B) It decreases', 'C) It stays constant', 'D) It becomes zero'], 'C) It stays constant', 'Energy breaks attractions instead of raising temperature.'),
            H('medium', 'Find q to melt 2.00 mol of ice at 0 °C if ΔH_fus = 6.01 kJ/mol.', '12.0 kJ', 'q = n ΔH_fus = 2.00 x 6.01 = 12.0 kJ.'),
            H('medium', 'Find q to warm 50.0 g water by 10.0 °C.', '2090 J', 'q = 50.0 x 4.18 x 10.0 = 2090 J.'),
            SA('hard', 'Why is more heat needed to vaporize water than to melt it?', 'Vaporization breaks all intermolecular attractions, while melting only loosens them.', 'ΔH_vap > ΔH_fus.'),
            MC('hard', 'On a heating curve, the plateaus represent:', ['A) temperature change', 'B) phase change', 'C) heat loss', 'D) cooling'], 'B) phase change', 'Temperature is constant during a phase change.')
          ],
          ['chem-hon-heating-curve']
        )
      ]),
      C('Reaction Enthalpy & Hess’s Law', [
        S('Thermochemical Equations, Stoichiometry & Bond Energies',
          [
            'Thermochemical equations include ΔH for the reaction as written.',
            'Scaling a reaction scales ΔH by the same factor.',
            'Reversing a reaction changes the sign of ΔH.',
            'Bond energies estimate ΔH as bonds broken minus bonds formed.',
            'Breaking bonds requires energy; forming bonds releases energy.'
          ],
          [
            ['Thermochemical equation', 'Balanced equation with ΔH.'],
            ['Enthalpy change (ΔH)', 'Heat at constant pressure.'],
            ['Bond energy', 'Energy to break one mole of bonds.'],
            ['Bonds broken', 'Energy absorbed.'],
            ['Bonds formed', 'Energy released.']
          ],
          [
            ['Reaction Enthalpy from Bonds', 'ΔH_rxn = Σ bonds broken - Σ bonds formed', String.raw`\Delta H_{\text{rxn}} = \sum \text{Bonds Broken} - \sum \text{Bonds Formed}`, 'bond energies', 'estimate ΔH'],
            ['Scaled Enthalpy', 'ΔH_scaled = coefficient × ΔH', String.raw`\Delta H_{\text{scaled}} = \text{coefficient} \times \Delta H`, 'balanced coefficient', 'scale with reaction'],
            ['Reversed Enthalpy', 'ΔH_rev = -ΔH', String.raw`\Delta H_{\text{rev}} = -\Delta H`, 'original ΔH', 'reverse changes sign'],
            ['Enthalpy per Mole', 'ΔH = q/n', String.raw`\Delta H = \dfrac{q}{n}`, 'q = heat, n = moles', 'molar enthalpy']
          ],
          [
            { title: 'Bond Energy Estimate', prompt: 'Estimate ΔH for H2 + Cl2 → 2 HCl using bond energies H-H 436 kJ/mol, Cl-Cl 243 kJ/mol, H-Cl 432 kJ/mol.', steps: ['Given: break 1 H-H and 1 Cl-Cl; form 2 H-Cl.', 'Formula: ΔH = Σ bonds broken - Σ bonds formed.', 'Substitute: (436 + 243) - 2(432).', 'Solve with units: 679 - 864 = -185 kJ.', 'Sanity check: forming strong H-Cl bonds releases energy.'], answer: '-185 kJ' }
          ],
          [
            MC('easy', 'If a reaction is reversed, ΔH:', ['A) stays the same', 'B) changes sign', 'C) doubles', 'D) becomes zero'], 'B) changes sign', 'Reversing swaps reactants and products.'),
            H('medium', 'A reaction has ΔH = -120 kJ. What is ΔH for twice the reaction?', '-240 kJ', 'ΔH_scaled = 2 x (-120) = -240 kJ.'),
            H('medium', 'Estimate ΔH if bonds broken = 500 kJ and bonds formed = 650 kJ.', '-150 kJ', 'ΔH = 500 - 650 = -150 kJ.'),
            SA('hard', 'Why does scaling a reaction scale ΔH?', 'Enthalpy is an extensive property tied to the amounts in the balanced equation.', 'More reactants mean more heat.'),
            MC('hard', 'Bond breaking is:', ['A) exothermic', 'B) endothermic', 'C) neutral', 'D) spontaneous'], 'B) endothermic', 'Energy is required to break bonds.')
          ],
          []
        ),
        S('Hess’s Law & Standard Enthalpies of Formation (ΔH°_f)',
          [
            'Hess’s law states that total enthalpy change is the same regardless of pathway.',
            'Step reactions can be added algebraically to obtain a target reaction.',
            'Intermediates cancel when combining steps.',
            'Standard enthalpy of formation is the enthalpy change forming one mole of compound from elements.',
            'Use ΔH°_rxn = Σ n ΔH°_f(products) - Σ m ΔH°_f(reactants).'
          ],
          [
            ['Hess’s law', 'Enthalpy is path independent.'],
            ['Standard enthalpy of formation', 'ΔH°_f for one mole from elements.'],
            ['Intermediate', 'Species that cancels in a pathway.'],
            ['State function', 'Property independent of path.'],
            ['Target reaction', 'The overall reaction to find.']
          ],
          [
            ['Hess’s Law Sum', 'ΔH_total = ΔH1 + ΔH2 + ...', String.raw`\Delta H_{\text{total}} = \Delta H_1 + \Delta H_2 + \dots`, 'step enthalpies', 'add step enthalpies'],
            ['Formation Enthalpy', 'ΔH°_rxn = Σ n ΔH°_f(products) - Σ m ΔH°_f(reactants)', String.raw`\Delta H^\circ_{\text{rxn}} = \sum n\,\Delta H^\circ_{f,\text{products}} - \sum m\,\Delta H^\circ_{f,\text{reactants}}`, 'n, m = coefficients', 'products minus reactants'],
            ['Elements in Standard State', 'ΔH°_f = 0', String.raw`\Delta H^\circ_{f,\text{element}} = 0`, 'element in standard state', 'reference value'],
            ['Reverse Step', 'ΔH_rev = -ΔH_step', String.raw`\Delta H_{\text{rev}} = -\Delta H_{\text{step}}`, 'step enthalpy', 'reverse changes sign']
          ],
          [
            { title: 'Hess’s Law Pathway', prompt: 'Given step 1: A → B, ΔH1 = -100 kJ and step 2: B → C, ΔH2 = +40 kJ, find ΔH for A → C.', steps: ['Given: ΔH1 = -100 kJ, ΔH2 = +40 kJ.', 'Formula: ΔH_total = ΔH1 + ΔH2.', 'Substitute: -100 + 40.', 'Solve with units: -60 kJ.', 'Sanity check: the overall process is exothermic.'], answer: '-60 kJ' }
          ],
          [
            MC('easy', 'Hess’s law works because enthalpy is:', ['A) a state function', 'B) a catalyst', 'C) a rate constant', 'D) a concentration'], 'A) a state function', 'It depends only on initial and final states.'),
            H('medium', 'If ΔH°_f(CO2) = -393.5 kJ/mol and ΔH°_f(CO) = -110.5 kJ/mol, find ΔH for CO + 1/2 O2 → CO2.', '-283.0 kJ', 'ΔH = -393.5 - (-110.5) = -283.0 kJ.'),
            H('medium', 'Reverse a step with ΔH = +50 kJ. What is the new ΔH?', '-50 kJ', 'Reversing changes the sign.'),
            SA('hard', 'Why do intermediates cancel in Hess’s law?', 'They appear as products in one step and reactants in another, so they do not appear in the net equation.', 'Only target species remain.'),
            MC('hard', 'The standard enthalpy of formation of an element in its standard state is:', ['A) 1', 'B) 0', 'C) -1', 'D) variable'], 'B) 0', 'Elements in standard states are reference points.')
          ],
          ['chem-hon-hess']
        )
      ])
    ]
  },
  {
    title: 'Unit 9: Kinetics & Chemical Equilibrium',
    summary: 'Relate collision theory and activation energy to reaction rates, then use equilibrium constants and Le Châtelier’s principle.',
    chapters: [
      C('Collision Theory, Activation Energy & Reaction Rates', [
        S('Collision Theory, Catalysts & Potential Energy Profiles',
          [
            'Reactant particles must collide with proper orientation and sufficient energy.',
            'Activation energy is the minimum energy needed for a reaction to occur.',
            'Catalysts lower activation energy without being consumed and do not change ΔH.',
            'Temperature, concentration, and surface area increase reaction rate.',
            'A potential energy profile shows Ea and ΔH for a reaction.'
          ],
          [
            ['Collision theory', 'Reactions occur from effective collisions.'],
            ['Activation energy (Ea)', 'Minimum energy barrier.'],
            ['Catalyst', 'Lowers Ea without being consumed.'],
            ['Potential energy profile', 'Graph of energy vs reaction progress.'],
            ['Reaction rate', 'Change in concentration over time.']
          ],
          [
            ['Reaction Rate', 'Rate = -1/a Δ[A]/Δt = +1/b Δ[B]/Δt', String.raw`\text{Rate} = -\dfrac{1}{a}\dfrac{\Delta [A]}{\Delta t} = +\dfrac{1}{b}\dfrac{\Delta [B]}{\Delta t}`, 'a, b = coefficients', 'rate from concentration change'],
            ['Arrhenius Equation', 'k = A e^{-Ea/RT}', String.raw`k = A e^{-E_a/RT}`, 'A = frequency factor, R, T', 'temperature dependence'],
            ['Catalyzed Ea', 'Ea_cat < Ea_uncat', String.raw`E_{a,\text{cat}} < E_{a,\text{uncat}}`, 'catalyzed vs uncatalyzed', 'catalyst lowers barrier'],
            ['Rate Constant Units', 'depends on overall order', String.raw`\text{units of } k \text{ depend on order}`, 'overall reaction order', 'k units']
          ],
          [
            { title: 'Catalyst Effect', prompt: 'Explain how a catalyst changes a reaction coordinate diagram.', steps: ['Given: catalyzed and uncatalyzed pathways.', 'Formula: Ea_cat < Ea_uncat.', 'The catalyst lowers the activation energy hill.', 'ΔH remains unchanged because reactants and products are the same.', 'Sanity check: only the rate changes, not the equilibrium.'], answer: 'Lower Ea with unchanged ΔH' }
          ],
          [
            MC('easy', 'A catalyst increases reaction rate by:', ['A) increasing temperature', 'B) lowering activation energy', 'C) changing ΔH', 'D) adding reactants'], 'B) lowering activation energy', 'Catalysts provide an alternate pathway with lower Ea.'),
            H('medium', 'If Ea = 80 kJ/mol and a catalyst lowers it by 20 kJ/mol, find Ea_cat.', '60 kJ/mol', 'Ea_cat = 80 - 20 = 60 kJ/mol.'),
            SA('medium', 'Why does a catalyst not change ΔH?', 'Reactants and products have the same energy in both pathways.', 'Catalysts affect only the path.'),
            SA('hard', 'Name three factors that increase reaction rate.', 'Higher temperature, higher concentration, greater surface area.', 'They increase collision frequency or energy.'),
            MC('hard', 'On a potential energy profile, Ea is:', ['A) products minus reactants', 'B) peak minus reactants', 'C) reactants minus products', 'D) peak minus products'], 'B) peak minus reactants', 'Ea is the barrier above reactants.')
          ],
          ['chem-hon-catalyst']
        ),
        S('Rate Laws (Intro)',
          [
            'A rate law expresses rate as k times reactant concentrations raised to powers.',
            'Reaction orders are determined experimentally, not from coefficients.',
            'The overall order is the sum of the individual orders.',
            'Initial-rate data can be used to find reaction orders.',
            'Zero-, first-, and second-order reactions have different concentration-time graphs.'
          ],
          [
            ['Rate law', 'Rate = k[A]^m[B]^n.'],
            ['Reaction order', 'Exponent in the rate law.'],
            ['Overall order', 'Sum of exponents.'],
            ['Rate constant (k)', 'Proportionality constant.'],
            ['Initial rate', 'Rate at t = 0.']
          ],
          [
            ['Rate Law', 'Rate = k[A]^m[B]^n', String.raw`\text{Rate} = k[A]^m[B]^n`, 'k, m, n from experiment', 'rate from concentrations'],
            ['Overall Order', 'order = m + n', String.raw`\text{overall order} = m + n`, 'm, n = orders', 'sum of orders'],
            ['Zero Order', 'Rate = k', String.raw`\text{Rate} = k`, 'zero order', 'rate independent of concentration'],
            ['First Order', 'Rate = k[A]', String.raw`\text{Rate} = k[A]`, 'first order', 'rate proportional to [A]']
          ],
          [
            { title: 'Finding Reaction Order', prompt: 'If doubling [A] doubles the rate, what is the order with respect to A?', steps: ['Given: rate ratio = 2 when [A] ratio = 2.', 'Formula: rate ratio = ([A]_new/[A]_old)^m.', 'Substitute: 2 = 2^m.', 'Solve with units: m = 1.', 'Sanity check: first-order behavior.'], answer: 'First order (m = 1)' }
          ],
          [
            MC('easy', 'In Rate = k[A]^m, m is the:', ['A) coefficient', 'B) reaction order', 'C) molar mass', 'D) rate constant'], 'B) reaction order', 'm is the order with respect to A.'),
            H('medium', 'If Rate = k[A]^2 and [A] triples, by what factor does rate change?', '9', 'Rate factor = 3^2 = 9.'),
            H('medium', 'Find the overall order for Rate = k[A]^1[B]^2.', '3', 'Overall order = 1 + 2 = 3.'),
            SA('hard', 'Why can reaction orders not be taken from balanced equation coefficients?', 'Orders are determined by the mechanism and must be found experimentally.', 'Coefficients are stoichiometry, not kinetics.'),
            MC('hard', 'A zero-order reaction has a rate that:', ['A) increases with [A]', 'B) decreases with [A]', 'C) is independent of [A]', 'D) equals k[A]'], 'C) is independent of [A]', 'Zero order means rate = k.')
          ],
          ['chem-hon-rate-orders']
        )
      ]),
      C('Equilibrium Constants & Le Châtelier’s Principle', [
        S('Dynamic Equilibrium & Writing K_eq / K_c Expressions',
          [
            'Dynamic equilibrium occurs when forward and reverse rates are equal.',
            'Concentrations are constant at equilibrium but not necessarily equal.',
            'K_c uses molar concentrations; K_p uses partial pressures.',
            'Pure solids and pure liquids are omitted from equilibrium expressions.',
            'K depends only on temperature for a given reaction.'
          ],
          [
            ['Dynamic equilibrium', 'Forward rate equals reverse rate.'],
            ['Equilibrium constant (K)', 'Ratio of products to reactants at equilibrium.'],
            ['K_c', 'Equilibrium constant using concentrations.'],
            ['K_p', 'Equilibrium constant using partial pressures.'],
            ['Reaction quotient (Q)', 'Same expression using current concentrations.']
          ],
          [
            ['K_c Expression', 'K_c = [C]^c[D]^d / [A]^a[B]^b', String.raw`K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}`, '[ ] = molarity, exponents = coefficients', 'concentration equilibrium constant'],
            ['K_p Expression', 'K_p = (P_C)^c(P_D)^d / (P_A)^a(P_B)^b', String.raw`K_p = \dfrac{(P_C)^c(P_D)^d}{(P_A)^a(P_B)^b}`, 'P = partial pressure', 'pressure equilibrium constant'],
            ['K_p and K_c', 'K_p = K_c(RT)^{Δn}', String.raw`K_p = K_c(RT)^{\Delta n}`, 'Δn = change in moles of gas', 'convert Kc to Kp'],
            ['Omit Pure Phases', 'solids and liquids excluded', String.raw`\text{omit (s) and (l) from } K`, 'only (g) and (aq)', 'pure phases have constant activity']
          ],
          [
            { title: 'Writing K_c', prompt: 'Write K_c for N2(g) + 3 H2(g) ⇌ 2 NH3(g).', steps: ['Given: reactants N2 and H2, product NH3.', 'Formula: K_c = [products]/[reactants] with exponents.', 'Substitute: K_c = [NH3]^2 / ([N2][H2]^3).', 'Solve with units: expression above.', 'Sanity check: products in numerator, reactants in denominator.'], answer: 'K_c = [NH3]^2 / ([N2][H2]^3)' }
          ],
          [
            MC('easy', 'At dynamic equilibrium, forward and reverse rates are:', ['A) zero', 'B) equal', 'C) opposite', 'D) infinite'], 'B) equal', 'Equilibrium is dynamic, not stopped.'),
            H('medium', 'Write K_c for A + B ⇌ C if coefficients are 1.', 'K_c = [C]/([A][B])', 'Products over reactants with coefficients as exponents.'),
            SA('medium', 'Why are pure solids omitted from K expressions?', 'Their concentrations are constant and incorporated into K.', 'Only changing species appear.'),
            SA('hard', 'Does K change if concentration changes?', 'No, K changes only with temperature.', 'Concentration changes shift Q, not K.'),
            MC('hard', 'K_p is used for reactions involving:', ['A) only solids', 'B) only liquids', 'C) gases', 'D) aqueous ions only'], 'C) gases', 'K_p uses partial pressures.')
          ],
          []
        ),
        S('Reaction Quotient (Q) & Le Châtelier’s Principle',
          [
            'Q has the same form as K but uses current concentrations.',
            'If Q < K, the reaction shifts right; if Q > K, it shifts left.',
            'Le Châtelier’s principle says a system at equilibrium opposes a stress.',
            'Changes in concentration, pressure, volume, or temperature can shift equilibrium.',
            'Adding an inert gas at constant volume does not shift equilibrium.'
          ],
          [
            ['Reaction quotient (Q)', 'Current ratio of products to reactants.'],
            ['Le Châtelier’s principle', 'Equilibrium opposes stress.'],
            ['Shift right', 'Toward products.'],
            ['Shift left', 'Toward reactants.'],
            ['Stress', 'Change in concentration, pressure, or temperature.']
          ],
          [
            ['Reaction Quotient', 'Q = [C]^c[D]^d / [A]^a[B]^b', String.raw`Q = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}`, 'current concentrations', 'same form as K'],
            ['Q vs K', 'Q < K shifts right; Q > K shifts left', String.raw`Q < K \Rightarrow \text{shift right}`, 'compare Q and K', 'predict shift direction'],
            ['Temperature Effect', 'heat as reactant or product', String.raw`\text{add heat} \Rightarrow \text{shift away from heat}`, 'endothermic/exothermic', 'temperature shifts equilibrium'],
            ['Pressure Effect', 'fewer gas moles favored at high P', String.raw`\text{high } P \Rightarrow \text{fewer gas moles}`, 'gas-phase reactions', 'pressure shifts equilibrium']
          ],
          [
            { title: 'Q vs K Prediction', prompt: 'For A ⇌ B, K = 4.0. If [A] = 0.50 M and [B] = 1.0 M, find Q and the shift.', steps: ['Given: [A] = 0.50 M, [B] = 1.0 M, K = 4.0.', 'Formula: Q = [B]/[A].', 'Substitute: Q = 1.0/0.50 = 2.0.', 'Compare: Q < K.', 'Conclusion: reaction shifts right toward products.', 'Sanity check: more product is needed to reach K.'], answer: 'Q = 2.0; shifts right' }
          ],
          [
            MC('easy', 'If Q < K, the reaction shifts:', ['A) left', 'B) right', 'C) not at all', 'D) both ways'], 'B) right', 'More product is needed to reach equilibrium.'),
            H('medium', 'Find Q for [B]/[A] if [A] = 0.20 M and [B] = 0.80 M.', '4.0', 'Q = 0.80/0.20 = 4.0.'),
            SA('medium', 'What happens to equilibrium when pressure increases in a gas reaction?', 'It shifts toward the side with fewer moles of gas.', 'Fewer gas particles reduce pressure.'),
            SA('hard', 'Why does adding an inert gas at constant volume not shift equilibrium?', 'Concentrations of reactants and products do not change.', 'Q remains equal to K.'),
            MC('hard', 'Increasing temperature for an exothermic reaction:', ['A) shifts right', 'B) shifts left', 'C) no shift', 'D) stops reaction'], 'B) shifts left', 'Heat is a product, so adding heat shifts left.')
          ],
          ['chem-hon-le-chatelier']
        )
      ])
    ]
  },
  {
    title: 'Unit 10: Acids, Bases & Redox (Intro)',
    summary: 'Calculate pH and pOH, analyze titrations, and introduce oxidation-reduction reactions and galvanic cells.',
    chapters: [
      C('Brønsted-Lowry Acids/Bases, pH Math & Titrations', [
        S('Brønsted-Lowry Theory, Conjugate Pairs & Full pH/pOH Calculations',
          [
            'A Brønsted-Lowry acid donates a proton; a base accepts a proton.',
            'Conjugate acid-base pairs differ by one proton.',
            'Water autoionizes: Kw = [H+][OH-] = 1.0 × 10^-14 at 25 °C.',
            'pH and pOH are logarithmic measures of ion concentrations.',
            'At 25 °C, pH + pOH = 14.'
          ],
          [
            ['Brønsted-Lowry acid', 'Proton donor.'],
            ['Brønsted-Lowry base', 'Proton acceptor.'],
            ['Conjugate pair', 'Acid and base differing by one proton.'],
            ['Autoionization of water', 'Water produces H+ and OH-.'],
            ['pH', 'Negative log of [H+].']
          ],
          [
            ['Water Ion Product', 'Kw = [H+][OH-] = 1.0 × 10^-14', String.raw`K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}`, 'at 25 °C', 'autoionization'],
            ['pH', 'pH = -log[H+]', String.raw`\text{pH} = -\log[\text{H}^+]`, '[H+] in M', 'acidity'],
            ['[H+] from pH', '[H+] = 10^-pH', String.raw`[\text{H}^+] = 10^{-\text{pH}}`, 'pH', 'reverse pH'],
            ['pOH', 'pOH = -log[OH-]', String.raw`\text{pOH} = -\log[\text{OH}^-]`, '[OH-] in M', 'basicity'],
            ['pH + pOH', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'at 25 °C', 'relationship']
          ],
          [
            { title: 'pH from [H+]', prompt: 'Find the pH of a solution with [H+] = 2.0 × 10^-4 M.', steps: ['Given: [H+] = 2.0 × 10^-4 M.', 'Formula: pH = -log[H+].', 'Substitute: pH = -log(2.0 × 10^-4).', 'Solve with units: pH = 3.70.', 'Sanity check: acidic solution has pH < 7.'], answer: '3.70' }
          ],
          [
            MC('easy', 'A Brønsted-Lowry acid:', ['A) accepts protons', 'B) donates protons', 'C) accepts electrons', 'D) donates electrons'], 'B) donates protons', 'Acids donate protons.'),
            H('medium', 'Find [H+] if pH = 5.00.', '1.0 × 10^-5 M', '[H+] = 10^-5.00 = 1.0 × 10^-5 M.'),
            H('medium', 'Find pOH if pH = 9.25.', '4.75', 'pOH = 14 - 9.25 = 4.75.'),
            SA('hard', 'What is a conjugate acid-base pair?', 'Two species differing by one proton.', 'The acid has one more proton.'),
            MC('hard', 'At 25 °C, Kw equals:', ['A) 1.0 × 10^-7', 'B) 1.0 × 10^-14', 'C) 1.0 × 10^-1', 'D) 14'], 'B) 1.0 × 10^-14', 'Kw = [H+][OH-].')
          ],
          []
        ),
        S('Acid-Base Titrations & Equivalence Points',
          [
            'A titration determines an unknown concentration by reacting it with a known solution.',
            'The equivalence point occurs when moles of acid equal moles of base for a 1:1 reaction.',
            'Strong acid-strong base titrations have an equivalence point at pH 7.',
            'Indicators change color near the equivalence point.',
            'Mole-ratio stoichiometry connects volumes and molarities.'
          ],
          [
            ['Titration', 'Technique to find unknown concentration.'],
            ['Equivalence point', 'Moles of acid equal moles of base.'],
            ['Indicator', 'Substance that changes color near equivalence.'],
            ['Strong acid', 'Fully dissociates in water.'],
            ['Strong base', 'Fully dissociates in water.'],
            ['Endpoint', 'Point where the indicator changes color in a titration.'],
            ['Standard solution', 'Solution whose concentration is known accurately.']
          ],
          [
            ['Equivalence (1:1)', 'M_a V_a = M_b V_b', String.raw`M_a V_a = M_b V_b`, 'M = molarity, V = volume', '1:1 monoprotic titration'],
            ['Moles of acid', 'n_a = M_a V_a', String.raw`n_a = M_a V_a`, 'M_a, V_a', 'moles of acid'],
            ['Moles of base', 'n_b = M_b V_b', String.raw`n_b = M_b V_b`, 'M_b, V_b', 'moles of base'],
            ['Mole ratio', 'n_a/n_b from balanced equation', String.raw`\dfrac{n_a}{n_b} = \text{ratio}`, 'balanced coefficients', 'stoichiometric ratio']
          ],
          [
            { title: 'Unknown Molarity', prompt: 'A 25.0 mL HCl sample is titrated with 0.100 M NaOH; 30.0 mL of base is required. Find M_HCl.', steps: ['Given: V_a = 25.0 mL, M_b = 0.100 M, V_b = 30.0 mL.', 'Formula: M_a V_a = M_b V_b.', 'Substitute: M_a × 25.0 = 0.100 × 30.0.', 'Solve with units: M_a = 3.00/25.0 = 0.120 M.', 'Sanity check: slightly more base than acid volume implies higher acid molarity.'], answer: '0.120 M' }
          ],
          [
            MC('easy', 'At the equivalence point of a strong acid-strong base titration:', ['A) pH = 0', 'B) pH = 7', 'C) pH = 14', 'D) pH = 1'], 'B) pH = 7', 'Neutralization of strong acid and strong base.'),
            H('medium', 'Find M_acid if 20.0 mL acid requires 16.0 mL of 0.250 M base (1:1).', '0.200 M', 'M_a = (0.250 × 16.0)/20.0 = 0.200 M.'),
            H('medium', 'Find V_base if 50.0 mL of 0.100 M acid is titrated with 0.200 M base (1:1).', '25.0 mL', 'V_b = (0.100 × 50.0)/0.200 = 25.0 mL.'),
            SA('hard', 'Why is phenolphthalein used in strong acid-strong base titrations?', 'It changes color near pH 7-10, close to the equivalence point.', 'Its transition range brackets the endpoint.'),
            MC('hard', 'The equivalence point is where:', ['A) indicator changes color', 'B) moles acid = moles base', 'C) pH = 1', 'D) volume added is zero'], 'B) moles acid = moles base', 'Stoichiometric equality.')
          ],
          ['chem-hon-titration']
        )
      ]),
      C('Oxidation-Reduction (Redox) Reactions', [
        S('Oxidation Numbers & Identifying Redox Agents',
          [
            'Oxidation numbers track electron transfer in compounds.',
            'The oxidation number of an element in its standard state is zero.',
            'Oxygen is usually -2; hydrogen is usually +1.',
            'Oxidation is loss of electrons; reduction is gain of electrons (OIL RIG).',
            'The oxidizing agent is reduced; the reducing agent is oxidized.'
          ],
          [
            ['Oxidation number', 'Charge an atom would have if electrons were assigned to the more electronegative atom.'],
            ['Oxidation', 'Loss of electrons.'],
            ['Reduction', 'Gain of electrons.'],
            ['Oxidizing agent', 'Species that is reduced.'],
            ['Reducing agent', 'Species that is oxidized.']
          ],
          [
            ['Oxidation Number Sum (Neutral Compound)', 'Σ(oxidation numbers) = 0', String.raw`\sum(\text{oxidation numbers}) = 0`, 'sum over all atoms in the formula', 'neutral compounds have zero total oxidation number', 'form-chem-20-1-oxidation-number-sum-neutral'],
            ['Oxidation Number Sum (Polyatomic Ion)', 'Σ(oxidation numbers) = ion charge', String.raw`\sum(\text{oxidation numbers}) = \text{ion charge}`, 'sum over all atoms in the ion', 'sum equals the charge of the ion', 'form-chem-20-1-oxidation-number-sum-polyatomic']
          ],
          [
            { title: 'Assigning Oxidation States', prompt: 'Assign oxidation numbers in H2O.', steps: ['Given: H2O is neutral.', 'Hydrogen is +1, so two H contribute +2.', 'Oxygen must be -2 to balance.', 'Check: +2 + (-2) = 0.', 'Sanity check: matches standard rules.'], answer: 'H = +1, O = -2' }
          ],
          [
            MC('easy', 'Oxidation is:', ['A) gain of electrons', 'B) loss of electrons', 'C) gain of protons', 'D) loss of protons'], 'B) loss of electrons', 'OIL RIG: Oxidation Is Loss.'),
            H('medium', 'What is the oxidation number of oxygen in H2O2 (peroxide)?', '-1', 'Peroxides are an exception: oxygen is -1.'),
            SA('medium', 'In the reaction Zn + Cu2+ → Zn2+ + Cu, which species is oxidized?', 'Zn', 'Zn loses electrons to become Zn2+.'),
            SA('hard', 'What is the oxidizing agent in the same reaction?', 'Cu2+', 'Cu2+ gains electrons and is reduced.'),
            MC('hard', 'The oxidation number of an element in its standard state is:', ['A) +1', 'B) -1', 'C) 0', 'D) variable'], 'C) 0', 'Elements in standard states have oxidation number 0.')
          ],
          []
        ),
        S('Balancing Simple Redox Half-Reactions & Galvanic Cells (Intro)',
          [
            'Redox reactions can be split into oxidation and reduction half-reactions.',
            'In a galvanic cell, oxidation occurs at the anode and reduction at the cathode.',
            'Electrons flow from anode to cathode through the external wire.',
            'A salt bridge maintains charge balance by allowing ion migration.',
            'Cell potential is calculated as E°_cell = E°_cathode - E°_anode.'
          ],
          [
            ['Half-reaction', 'Oxidation or reduction part of a redox reaction.'],
            ['Anode', 'Electrode where oxidation occurs.'],
            ['Cathode', 'Electrode where reduction occurs.'],
            ['Salt bridge', 'Maintains charge balance between half-cells.'],
            ['Cell potential (E°_cell)', 'Driving force of the cell.']
          ],
          [
            ['Cell Potential', 'E°_cell = E°_cathode - E°_anode', String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`, 'standard reduction potentials', 'cell driving force'],
            ['Oxidation Half-Reaction', 'loss of electrons', String.raw`\text{oxidation: } \text{species} \rightarrow \text{species} + e^-`, 'anode', 'oxidation at anode'],
            ['Reduction Half-Reaction', 'gain of electrons', String.raw`\text{reduction: } \text{species} + e^- \rightarrow \text{species}`, 'cathode', 'reduction at cathode'],
            ['Electron Flow', 'anode → cathode', String.raw`e^- \text{ flow: anode} \rightarrow \text{cathode}`, 'external wire', 'electron movement']
          ],
          [
            { title: 'Galvanic Cell Potential', prompt: 'Given E°_cathode = +0.34 V and E°_anode = -0.76 V, find E°_cell.', steps: ['Given: E°_cathode = +0.34 V, E°_anode = -0.76 V.', 'Formula: E°_cell = E°_cathode - E°_anode.', 'Substitute: 0.34 - (-0.76).', 'Solve with units: 1.10 V.', 'Sanity check: positive potential means spontaneous.'], answer: '1.10 V' }
          ],
          [
            MC('easy', 'Oxidation occurs at the:', ['A) cathode', 'B) anode', 'C) salt bridge', 'D) voltmeter'], 'B) anode', 'Anode is oxidation.'),
            H('medium', 'If E°_cathode = +0.80 V and E°_anode = +0.34 V, find E°_cell.', '0.46 V', 'E°_cell = 0.80 - 0.34 = 0.46 V.'),
            SA('medium', 'What is the role of the salt bridge?', 'It maintains charge balance by allowing ion flow.', 'Without it, charge buildup stops the reaction.'),
            SA('hard', 'Which direction do electrons flow in a galvanic cell?', 'From anode to cathode.', 'Oxidation releases electrons at the anode.'),
            MC('hard', 'A positive E°_cell indicates a reaction that is:', ['A) nonspontaneous', 'B) spontaneous', 'C) at equilibrium', 'D) impossible'], 'B) spontaneous', 'Positive cell potential means spontaneous.')
          ],
          ['chem-hon-galvanic']
        )
      ])
    ]
  }
];

export default unitsPart2;
