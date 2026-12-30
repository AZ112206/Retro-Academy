// standard.part2.mjs — Chemistry [Standard] Units 5-8 (Chapters 9-16, 16 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({ title, facts, vocab, formulas, examples, problems, figures });
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 5: The Mole & Stoichiometry',
    summary: 'Count atoms by the mole and convert between grams, moles, and particles; then use balanced equations to relate amounts of reactants and products.',
    chapters: [
      C('The Mole & Molar Mass', [
        S('Avogadro\'s Number & the Mole',
          [
            'Chemists count atoms in bundles called moles, just as bakers count eggs in dozens.',
            'One mole contains Avogadro\'s number of particles: 6.02 x 10^23 atoms, molecules, or ions.',
            'Avogadro\'s number is huge because individual atoms are incredibly small.',
            'To find the number of particles from moles, multiply moles by 6.02 x 10^23.',
            'To find moles from a particle count, divide the count by 6.02 x 10^23.'
          ],
          [
            ['Mole', 'The SI unit for amount of substance; one mole contains 6.02 x 10^23 particles.'],
            ['Avogadro\'s number', '6.02 x 10^23 particles per mole.'],
            ['Particle', 'A single atom, molecule, ion, or formula unit.'],
            ['Molar mass', 'Mass of one mole of a substance in grams per mole (g/mol).']
          ],
          [
            ['Avogadro\'s number', '1 mol = 6.02 x 10^23 particles', String.raw`1\text{ mol} = 6.02 \times 10^{23}\text{ particles}`, 'mol = mole; particles = atoms, molecules, or ions', 'one mole holds Avogadro\'s number of particles'],
            ['Particles from moles', 'Particles = moles x 6.02 x 10^23', String.raw`\text{Particles} = \text{moles} \times (6.02 \times 10^{23})`, 'Particles = count; moles = amount in moles', 'multiply moles by Avogadro\'s number'],
            ['Moles from particles', 'moles = Particles / 6.02 x 10^23', String.raw`\text{moles} = \dfrac{\text{Particles}}{6.02 \times 10^{23}}`, 'moles = amount in moles; Particles = count', 'divide the particle count by Avogadro\'s number']
          ],
          [
            { title: 'Moles to Particles', prompt: 'How many atoms are in 2.00 mol of carbon?', steps: ['Given: n = 2.00 mol C.', 'Formula: Particles = moles x 6.02 x 10^23.', 'Substitute: Particles = 2.00 x 6.02 x 10^23.', 'Solve with units: 1.20 x 10^24 atoms.', 'Sanity check: two moles should be about 1.2 x 10^24 atoms.'], answer: '1.20 x 10^24 atoms' },
            { title: 'Particles to Moles', prompt: 'How many moles are in 3.01 x 10^23 water molecules?', steps: ['Given: 3.01 x 10^23 molecules.', 'Formula: moles = Particles / 6.02 x 10^23.', 'Substitute: moles = 3.01 x 10^23 / 6.02 x 10^23.', 'Solve with units: 0.500 mol.', 'Sanity check: half of Avogadro\'s number is 0.5 mol.'], answer: '0.500 mol' }
          ],
          [
            ['easy', 'multiple_choice', 'One mole of any substance contains about:', ['A) 6.02 x 10^22 particles', 'B) 6.02 x 10^23 particles', 'C) 6.02 x 10^24 particles', 'D) 12 particles'], 'B) 6.02 x 10^23 particles', 'Avogadro\'s number is 6.02 x 10^23.'],
            ['easy', 'short_answer', 'How many particles are in 3.00 mol of CO2?', '1.81 x 10^24 particles', 'Particles = 3.00 x 6.02 x 10^23 = 1.81 x 10^24.'],
            ['medium', 'multiple_choice', 'How many moles are in 1.20 x 10^24 atoms of Mg?', ['A) 0.500 mol', 'B) 1.00 mol', 'C) 2.00 mol', 'D) 12.0 mol'], 'C) 2.00 mol', 'moles = 1.20 x 10^24 / 6.02 x 10^23 = 2.00 mol.'],
            ['medium', 'short_answer', 'A sample has 9.03 x 10^23 formula units of NaCl. How many moles is that?', '1.50 mol', 'moles = 9.03 x 10^23 / 6.02 x 10^23 = 1.50 mol.'],
            ['medium', 'short_answer', 'Why is Avogadro\'s number so large?', 'Atoms are extremely small, so a mole must contain a huge number of them to have a measurable mass.', 'A mole bridges the tiny particle scale and the gram scale.']
          ],
          ['chem-std-mole-map']
        ),
        S('Molar Mass & Mole-Gram Conversions',
          [
            'Molar mass is the mass of one mole of a substance, found by adding atomic masses from the periodic table.',
            'It is expressed in grams per mole (g/mol), so it links grams to moles.',
            'To convert grams to moles, divide the mass by the molar mass.',
            'To convert moles to grams, multiply the moles by the molar mass.',
            'Percent composition tells what percent of a compound\'s mass comes from each element.'
          ],
          [
            ['Molar mass (M)', 'Mass of one mole of a substance in g/mol.'],
            ['Atomic mass', 'Mass of one atom of an element, from the periodic table.'],
            ['Gram (g)', 'Common unit of mass used with moles.'],
            ['Percent composition', 'Mass percent of each element in a compound.'],
            ['Mole (n)', 'Amount of substance; moles connect grams and particles.'],
            ['Empirical formula', 'The simplest whole-number ratio of atoms in a compound.'],
            ['Molecular formula', 'The actual number of atoms of each element in one molecule of a compound.']
          ],
          [
            ['Molar mass', 'M = sum of atomic masses (g/mol)', String.raw`\text{Molar Mass } (M) = \text{sum of atomic masses (g/mol)}`, 'M = molar mass in g/mol', 'add atomic masses from the periodic table'],
            ['Moles from mass', 'n = m / M', String.raw`n = \dfrac{m}{M}`, 'n = moles, m = mass in grams, M = molar mass in g/mol', 'divide mass by molar mass'],
            ['Mass from moles', 'm = n x M', String.raw`m = n \times M`, 'm = mass in grams, n = moles, M = molar mass in g/mol', 'multiply moles by molar mass'],
            ['Percent composition', '% Composition = (mass of element in 1 mol / molar mass) x 100%', String.raw`\%\text{ Composition} = \dfrac{\text{mass of element in 1 mol}}{\text{molar mass of compound}} \times 100\%`, '% Composition = mass percent; masses in grams', 'divide element mass by total molar mass, then x100']
          ],
          [
            { title: 'Molar Mass of Water', prompt: 'Find the molar mass of H2O.', steps: ['Given: H = 1.0 g/mol (x2), O = 16.0 g/mol.', 'Formula: M = sum of atomic masses.', 'Substitute: M = 2(1.0) + 16.0.', 'Solve with units: M = 18.0 g/mol.', 'Sanity check: water is light, about 18 g/mol.'], answer: '18.0 g/mol' },
            { title: 'Grams to Moles', prompt: 'How many moles are in 36.0 g of water?', steps: ['Given: m = 36.0 g, M = 18.0 g/mol.', 'Formula: n = m / M.', 'Substitute: n = 36.0 / 18.0.', 'Solve with units: n = 2.00 mol.', 'Sanity check: 36 g is two moles of water.'], answer: '2.00 mol' }
          ],
          [
            ['easy', 'multiple_choice', 'The molar mass of CO2 is about:', ['A) 28 g/mol', 'B) 44 g/mol', 'C) 18 g/mol', 'D) 64 g/mol'], 'B) 44 g/mol', '12 + 2(16) = 44 g/mol.'],
            ['easy', 'short_answer', 'Find the molar mass of NaCl.', '58.5 g/mol', 'Na = 23.0 + Cl = 35.5 = 58.5 g/mol.'],
            ['medium', 'multiple_choice', 'How many grams are in 2.00 mol of CO2 (M = 44.0 g/mol)?', ['A) 22.0 g', 'B) 44.0 g', 'C) 88.0 g', 'D) 132 g'], 'C) 88.0 g', 'm = 2.00 x 44.0 = 88.0 g.'],
            ['medium', 'short_answer', 'How many moles are in 90.0 g of water (M = 18.0 g/mol)?', '5.00 mol', 'n = 90.0 / 18.0 = 5.00 mol.'],
            ['medium', 'short_answer', 'What percent of water\'s mass is oxygen?', '88.9 %', '16.0 / 18.0 x 100 = 88.9 %.']
          ]
        ),
      ]),
      C('Basic Mole Ratios & Mass-to-Mass Intro', [
        S('Balanced Coefficients as Mole Ratios',
          [
            'In a balanced equation, the coefficients tell how many moles of each substance react.',
            'A balanced equation is like a recipe: 2 H2 + O2 -> 2 H2O means 2 moles H2 make 2 moles H2O.',
            'Coefficients give the mole ratio between any two substances in the reaction.',
            'To convert moles of A to moles of B, multiply by coeff B / coeff A.',
            'Atom counts must balance on both sides before using the ratio.'
          ],
          [
            ['Coefficient', 'Number in front of a formula in a balanced equation.'],
            ['Mole ratio', 'Ratio of moles of two substances from coefficients.'],
            ['Balanced equation', 'Equation with equal atoms on both sides.'],
            ['Reactant', 'Starting substance that undergoes change.'],
            ['Product', 'Substance formed in a reaction.']
          ],
          [
            ['Mole ratio conversion', 'mol B = mol A x (coeff B / coeff A)', String.raw`\text{mol } B = \text{mol } A \times \dfrac{\text{coeff } B}{\text{coeff } A}`, 'mol A/B = moles of substances; coeff = balanced coefficients', 'multiply moles of A by the coefficient ratio']
          ],
          [
            { title: 'Moles of Water from Hydrogen', prompt: 'Given 2 H2 + O2 -> 2 H2O, how many moles of H2O form from 3.0 mol H2?', steps: ['Given: 3.0 mol H2.', 'Formula: mol H2O = mol H2 x (coeff H2O / coeff H2).', 'Substitute: mol H2O = 3.0 x (2/2).', 'Solve with units: 3.0 mol H2O.', 'Sanity check: coefficients are equal, so moles match.'], answer: '3.0 mol H2O' },
            { title: 'Moles of O2 Needed', prompt: 'For the same reaction, how many moles of O2 are needed for 4.0 mol H2?', steps: ['Given: 4.0 mol H2.', 'Formula: mol O2 = mol H2 x (1/2).', 'Substitute: mol O2 = 4.0 x (1/2).', 'Solve with units: 2.0 mol O2.', 'Sanity check: half as much oxygen as hydrogen.'], answer: '2.0 mol O2' }
          ],
          [
            ['easy', 'multiple_choice', 'In 2 H2 + O2 -> 2 H2O, the mole ratio of H2 to H2O is:', ['A) 1:1', 'B) 2:1', 'C) 1:2', 'D) 2:2? same as 1:1'], 'A) 1:1', 'Coefficients 2 and 2 reduce to 1:1.'],
            ['easy', 'short_answer', 'How many moles of H2O form from 5.0 mol H2 in 2 H2 + O2 -> 2 H2O?', '5.0 mol H2O', 'mol H2O = 5.0 x (2/2) = 5.0 mol.'],
            ['medium', 'multiple_choice', 'How many moles of O2 are needed for 6.0 mol H2?', ['A) 1.5 mol', 'B) 3.0 mol', 'C) 6.0 mol', 'D) 12 mol'], 'B) 3.0 mol', 'mol O2 = 6.0 x (1/2) = 3.0 mol.'],
            ['medium', 'short_answer', 'In N2 + 3 H2 -> 2 NH3, moles of NH3 from 6.0 mol H2?', '4.0 mol NH3', 'mol NH3 = 6.0 x (2/3) = 4.0 mol.'],
            ['medium', 'short_answer', 'Why must an equation be balanced before using mole ratios?', 'The coefficients only give correct ratios when atom counts match on both sides.', 'Balancing ensures conservation of mass.']
          ]
        ),
        S('Basic Mass-to-Mass & Percent Yield',
          [
            'Stoichiometry lets you convert from grams of one substance to grams of another using the mole bridge.',
            'The three-step bridge is: grams A -> moles A -> moles B -> grams B.',
            'First divide grams A by its molar mass, then multiply by the mole ratio, then multiply by molar mass B.',
            'Theoretical yield is the maximum product possible from the given reactants.',
            'Percent yield compares the actual lab yield to the theoretical yield.'
          ],
          [
            ['Stoichiometry', 'Calculating amounts of reactants and products from a balanced equation.'],
            ['Theoretical yield', 'Maximum amount of product predicted by stoichiometry.'],
            ['Actual yield', 'Amount of product actually obtained in the lab.'],
            ['Percent yield', 'Actual yield divided by theoretical yield, times 100%.'],
            ['Mole bridge', 'Using moles to connect grams of different substances.'],
            ['Limiting reactant', 'The reactant that runs out first and limits the amount of product that can form.'],
            ['Excess reactant', 'The reactant left over after the limiting reactant is used up.']
          ],
          [
            ['Percent yield', '% Yield = (Actual Yield / Theoretical Yield) x 100%', String.raw`\%\text{ Yield} = \dfrac{\text{Actual Yield}}{\text{Theoretical Yield}} \times 100\%`, 'Actual/Theoretical in same mass units (usually g)', 'compare lab result to the predicted maximum']
          ],
          [
            { title: 'Mass-to-Mass', prompt: 'How many grams of H2O form from 4.0 g H2 in 2 H2 + O2 -> 2 H2O? (M H2 = 2.0 g/mol, M H2O = 18.0 g/mol)', steps: ['Given: 4.0 g H2.', 'Step 1: moles H2 = 4.0 / 2.0 = 2.0 mol.', 'Step 2: moles H2O = 2.0 x (2/2) = 2.0 mol.', 'Step 3: grams H2O = 2.0 x 18.0 = 36.0 g.', 'Sanity check: water mass is larger because oxygen is added.'], answer: '36.0 g H2O' },
            { title: 'Percent Yield', prompt: 'Theoretical yield is 20.0 g; actual yield is 16.0 g. Find percent yield.', steps: ['Given: actual = 16.0 g, theoretical = 20.0 g.', 'Formula: % Yield = actual / theoretical x 100%.', 'Substitute: % Yield = 16.0 / 20.0 x 100%.', 'Solve: 80.0 %.', 'Sanity check: less than 100% is normal in real labs.'], answer: '80.0 %' }
          ],
          [
            ['easy', 'multiple_choice', 'The three-step mass-to-mass bridge starts with:', ['A) grams A -> moles A', 'B) moles A -> grams B', 'C) grams B -> moles B', 'D) moles B -> grams A'], 'A) grams A -> moles A', 'First convert grams of A to moles of A.'],
            ['easy', 'short_answer', 'What is theoretical yield?', 'The maximum product possible from the given reactants.', 'It is the ideal amount predicted by stoichiometry.'],
            ['medium', 'multiple_choice', 'Actual yield 12.0 g, theoretical 15.0 g. Percent yield is:', ['A) 60 %', 'B) 75 %', 'C) 80 %', 'D) 125 %'], 'C) 80 %', '12.0 / 15.0 x 100 = 80 %.'],
            ['medium', 'short_answer', 'Why is actual yield usually less than theoretical?', 'Some product is lost to spills, side reactions, or incomplete reaction.', 'Real labs are not perfect.'],
            ['medium', 'short_answer', 'A reaction has theoretical yield 25.0 g and percent yield 92 %. Find actual yield.', '23.0 g', 'Actual = 25.0 x 0.92 = 23.0 g.']
          ],
          ['chem-std-stoich-bridge']
        )
      ])
    ]
  },
  {
    title: 'Unit 6: States of Matter & Gas Laws',
    summary: 'Explain gas behavior with kinetic molecular theory and solve simple gas-law problems.',
    chapters: [
      C('States, Kinetic Molecular Theory & Phase Changes', [
        S('Kinetic Molecular Theory (KMT) & Gas Pressure',
          [
            'Gas particles are in constant, random motion and collide elastically with each other and the walls.',
            'Pressure is the force of these collisions spread over an area.',
            'Standard pressure can be expressed in atm, kPa, mmHg, or torr.',
            '1 atm = 101.3 kPa = 760 mmHg = 760 torr.',
            'Adding more gas particles or heating them increases pressure.'
          ],
          [
            ['Kinetic molecular theory', 'Model describing gas particles in constant motion.'],
            ['Pressure', 'Force per unit area from particle collisions.'],
            ['Elastic collision', 'Collision with no net loss of kinetic energy.'],
            ['Atmosphere (atm)', 'Unit of pressure; 1 atm is average sea-level pressure.'],
            ['Pascal (Pa)', 'SI unit of pressure; 1 kPa = 1000 Pa.']
          ],
          [
            ['Pressure units', '1 atm = 101.3 kPa = 760 mmHg = 760 torr', String.raw`1\text{ atm} = 101.3\text{ kPa} = 760\text{ mmHg} = 760\text{ torr}`, 'atm, kPa, mmHg, torr = pressure units', 'common conversions for gas problems'],
            ['Pressure', 'P = F / A', String.raw`P = \dfrac{F}{A}`, 'P = pressure, F = force, A = area', 'pressure is force divided by area']
          ],
          [
            { title: 'Convert Pressure Units', prompt: 'Convert 2.00 atm to kPa.', steps: ['Given: 2.00 atm.', 'Formula: 1 atm = 101.3 kPa.', 'Substitute: 2.00 x 101.3 kPa.', 'Solve with units: 202.6 kPa.', 'Sanity check: 2 atm is about 200 kPa.'], answer: '202.6 kPa' },
            { title: 'Pressure from Force and Area', prompt: 'A force of 100 N acts on 0.50 m^2. Find pressure.', steps: ['Given: F = 100 N, A = 0.50 m^2.', 'Formula: P = F / A.', 'Substitute: P = 100 / 0.50.', 'Solve with units: 200 Pa.', 'Sanity check: smaller area gives larger pressure.'], answer: '200 Pa' }
          ],
          [
            ['easy', 'multiple_choice', 'Gas pressure comes from:', ['A) particles at rest', 'B) particles colliding with walls', 'C) chemical bonds breaking', 'D) gravity only'], 'B) particles colliding with walls', 'Moving particles hit the container walls.'],
            ['easy', 'short_answer', 'Convert 1.00 atm to mmHg.', '760 mmHg', '1 atm = 760 mmHg.'],
            ['medium', 'multiple_choice', '1 atm equals about:', ['A) 10.13 kPa', 'B) 101.3 kPa', 'C) 760 kPa', 'D) 1013 kPa'], 'B) 101.3 kPa', 'Standard atmosphere is 101.3 kPa.'],
            ['medium', 'short_answer', 'Convert 380 mmHg to atm.', '0.500 atm', '380 / 760 = 0.500 atm.'],
            ['medium', 'short_answer', 'Why does heating a gas at fixed volume raise pressure?', 'Faster particles hit the walls more often and harder.', 'Temperature reflects average kinetic energy.']
          ]
        ),
        S('Phase Changes & Heating Curves',
          [
            'Phase changes include melting, freezing, vaporization, condensation, sublimation, and deposition.',
            'During a phase change, temperature stays constant while energy breaks or forms intermolecular attractions.',
            'On a heating curve, flat plateaus show melting and boiling.',
            'Energy added during a plateau changes state, not kinetic speed.',
            'Always convert Celsius to Kelvin by adding 273.15 for gas-law work.'
          ],
          [
            ['Melting', 'Solid to liquid phase change.'],
            ['Vaporization', 'Liquid to gas phase change.'],
            ['Sublimation', 'Solid directly to gas.'],
            ['Intermolecular forces', 'Attractions between molecules.'],
            ['Heating curve', 'Graph of temperature vs heat added.']
          ],
          [
            ['Celsius to Kelvin', 'K = C + 273.15', String.raw`K = {}^{\circ}\text{C} + 273.15`, 'K = Kelvin, C = Celsius', 'add 273.15 to Celsius'],
            ['Heat of Fusion', 'q = m × H_f', String.raw`q = m H_f`, 'q = heat (J), m = mass (g), H_f = heat of fusion (J/g)', 'use at melting/freezing point', 'form-chem-11-2-heat-of-fusion'],
            ['Heat of Vaporization', 'q = m × H_v', String.raw`q = m H_v`, 'q = heat (J), m = mass (g), H_v = heat of vaporization (J/g)', 'use at boiling/condensing point', 'form-chem-11-2-heat-of-vaporization']
          ],
          [
            { title: 'Convert to Kelvin', prompt: 'Convert 25.0 C to Kelvin.', steps: ['Given: 25.0 C.', 'Formula: K = C + 273.15.', 'Substitute: K = 25.0 + 273.15.', 'Solve with units: 298.15 K.', 'Sanity check: room temperature is about 298 K.'], answer: '298.15 K' },
            { title: 'Read a Heating Curve', prompt: 'On a heating curve, why is there a flat line at 100 C for water?', steps: ['Given: water boiling at 100 C.', 'Formula: temperature stays constant during phase change.', 'Substitute: heat breaks intermolecular bonds.', 'Solve: temperature remains 100 C.', 'Sanity check: extra heat becomes latent heat, not speed.'], answer: 'Temperature stays at 100 C while water boils.' }
          ],
          [
            ['easy', 'multiple_choice', 'During melting, temperature:', ['A) rises steadily', 'B) stays constant', 'C) drops', 'D) doubles'], 'B) stays constant', 'Phase change energy breaks bonds, not speed.'],
            ['easy', 'short_answer', 'Convert 0.0 C to Kelvin.', '273.15 K', 'K = 0 + 273.15.'],
            ['medium', 'multiple_choice', 'A flat plateau on a heating curve means:', ['A) single phase warming', 'B) phase change', 'C) cooling', 'D) no heat added'], 'B) phase change', 'Plateaus show melting or boiling.'],
            ['medium', 'short_answer', 'Name the phase change solid to gas.', 'Sublimation', 'Solid directly to gas.'],
            ['medium', 'short_answer', 'Why does temperature stay flat during boiling?', 'Added heat breaks intermolecular attractions instead of increasing kinetic energy.', 'Energy goes into phase change.']
          ],
          ['chem-std-heating-curve']
        )
      ]),
      C('Boyle\'s, Charles\'s, Gay-Lussac\'s & Combined Gas Law', [
        S('Boyle\'s, Charles\'s & Gay-Lussac\'s Laws',
          [
            'Boyle\'s law: at constant temperature, pressure and volume are inversely related.',
            'Charles\'s law: at constant pressure, volume and temperature (in Kelvin) are directly related.',
            'Gay-Lussac\'s law: at constant volume, pressure and temperature (in Kelvin) are directly related.',
            'Everyday examples: syringe squeeze, hot-air balloon, aerosol can.',
            'Temperature must always be in Kelvin for Charles and Gay-Lussac.'
          ],
          [
            ['Boyle\'s law', 'P1 V1 = P2 V2 at constant temperature.'],
            ['Charles\'s law', 'V1/T1 = V2/T2 at constant pressure (T in K).'],
            ['Gay-Lussac\'s law', 'P1/T1 = P2/T2 at constant volume (T in K).'],
            ['Inverse relationship', 'When one quantity rises, the other falls.'],
            ['Direct relationship', 'When one quantity rises, the other rises too.']
          ],
          [
            ['Boyle\'s law', 'P1 V1 = P2 V2', String.raw`P_1 V_1 = P_2 V_2`, 'P = pressure, V = volume', 'inverse P vs V at constant T'],
            ['Charles\'s law', 'V1 / T1 = V2 / T2', String.raw`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`, 'V = volume, T = temperature in Kelvin', 'direct V vs T at constant P'],
            ['Gay-Lussac\'s law', 'P1 / T1 = P2 / T2', String.raw`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}`, 'P = pressure, T = temperature in Kelvin', 'direct P vs T at constant V']
          ],
          [
            { title: 'Boyle\'s Law', prompt: 'A gas at 2.0 atm and 4.0 L is compressed to 1.0 L. Find new pressure.', steps: ['Given: P1 = 2.0 atm, V1 = 4.0 L, V2 = 1.0 L.', 'Formula: P1 V1 = P2 V2.', 'Substitute: 2.0 x 4.0 = P2 x 1.0.', 'Solve with units: P2 = 8.0 atm.', 'Sanity check: smaller volume means higher pressure.'], answer: '8.0 atm' },
            { title: 'Charles\'s Law', prompt: 'A balloon has volume 2.0 L at 300 K. What is volume at 600 K (constant P)?', steps: ['Given: V1 = 2.0 L, T1 = 300 K, T2 = 600 K.', 'Formula: V1/T1 = V2/T2.', 'Substitute: 2.0/300 = V2/600.', 'Solve with units: V2 = 4.0 L.', 'Sanity check: hotter gas expands.'], answer: '4.0 L' }
          ],
          [
            ['easy', 'multiple_choice', 'Boyle\'s law relates:', ['A) V and T', 'B) P and V at constant T', 'C) P and T', 'D) n and V'], 'B) P and V at constant T', 'Inverse relationship at constant T.'],
            ['easy', 'short_answer', 'State Charles\'s law equation.', 'V1/T1 = V2/T2 (T in K).', 'Volume over temperature.'],
            ['medium', 'multiple_choice', 'If temperature doubles at constant volume, pressure:', ['A) halves', 'B) doubles', 'C) stays same', 'D) quadruples'], 'B) doubles', 'Gay-Lussac: P directly proportional to T.'],
            ['medium', 'short_answer', 'A gas at 1.0 atm and 300 K is heated to 600 K at constant V. New pressure?', '2.0 atm', 'P2 = P1 x (T2/T1) = 1.0 x 2 = 2.0 atm.'],
            ['medium', 'short_answer', 'Why must temperature be in Kelvin for gas laws?', 'Kelvin starts at absolute zero; ratios need a true zero.', 'Celsius has an offset.']
          ],
          ['chem-std-gas-laws']
        ),
        S('Combined Gas Law & Ideal Gas Law (Intro)',
          [
            'When pressure, volume, and temperature all change, use the combined gas law.',
            'The ideal gas law, PV = nRT, connects all four variables including moles.',
            'R = 0.0821 L·atm/(mol·K) when P is in atm and V in liters.',
            'At STP (0 C, 1 atm), one mole of gas occupies about 22.4 L.',
            'Use Kelvin for every gas-law calculation.'
          ],
          [
            ['Combined gas law', 'P1 V1 / T1 = P2 V2 / T2.'],
            ['Ideal gas law', 'PV = nRT relating P, V, n, and T.'],
            ['STP', 'Standard temperature and pressure: 0 C and 1 atm.'],
            ['Universal gas constant (R)', '0.0821 L·atm/(mol·K).'],
            ['Mole (n)', 'Amount of gas in moles.']
          ],
          [
            ['Combined gas law', 'P1 V1 / T1 = P2 V2 / T2', String.raw`\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}`, 'P = pressure, V = volume, T = temperature in K', 'use when P, V, T all change'],
            ['Ideal gas law', 'PV = nRT', String.raw`PV = nRT`, 'P = atm, V = L, n = mol, R = 0.0821, T = K', 'note R = 0.0821 L·atm/(mol·K)'],
            ['STP volume', 'V_STP = n x 22.4 L/mol', String.raw`V_{\text{STP}} = n \times 22.4\text{ L/mol}`, 'V_STP = volume at STP, n = moles', 'at 0 C and 1 atm']
          ],
          [
            { title: 'Combined Gas Law', prompt: 'A gas has P1 = 1.0 atm, V1 = 2.0 L, T1 = 300 K. Find V2 if P2 = 2.0 atm and T2 = 400 K.', steps: ['Given: P1, V1, T1, P2, T2.', 'Formula: P1 V1 / T1 = P2 V2 / T2.', 'Substitute: (1.0 x 2.0)/300 = (2.0 x V2)/400.', 'Solve with units: V2 = (1.0 x 2.0 x 400)/(300 x 2.0) = 1.33 L.', 'Sanity check: higher pressure shrinks volume.'], answer: '1.33 L' },
            { title: 'Volume at STP', prompt: 'What volume does 2.00 mol of gas occupy at STP?', steps: ['Given: n = 2.00 mol.', 'Formula: V_STP = n x 22.4 L/mol.', 'Substitute: V = 2.00 x 22.4.', 'Solve with units: 44.8 L.', 'Sanity check: two moles at STP is about 45 L.'], answer: '44.8 L' }
          ],
          [
            ['easy', 'multiple_choice', 'At STP, 1 mol of gas occupies about:', ['A) 11.2 L', 'B) 22.4 L', 'C) 44.8 L', 'D) 1.0 L'], 'B) 22.4 L', 'Standard molar volume at STP.'],
            ['easy', 'short_answer', 'Value of R in PV = nRT (L·atm units)?', '0.0821 L·atm/(mol·K)', 'Universal gas constant.'],
            ['medium', 'multiple_choice', 'Combined gas law is used when:', ['A) only P and V change', 'B) P, V, and T all change', 'C) only n changes', 'D) T is constant'], 'B) P, V, and T all change', 'All three variables change.'],
            ['medium', 'short_answer', 'How many liters does 0.500 mol occupy at STP?', '11.2 L', '0.500 x 22.4 = 11.2 L.'],
            ['medium', 'short_answer', 'Why is Kelvin required in gas laws?', 'Kelvin is an absolute scale with a true zero.', 'Ratios and proportions need absolute temperature.']
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 7: Solutions & Solubility',
    summary: 'Describe solutions, read solubility curves, and calculate molarity and dilutions.',
    chapters: [
      C('Solutes, Solvents & Solubility Curves', [
        S('Solutions, "Like Dissolves Like" & Rates of Dissolving',
          [
            'A solution is a homogeneous mixture of solute dissolved in solvent.',
            'Like dissolves like: polar solutes dissolve in polar solvents, nonpolar in nonpolar.',
            'Stirring, smaller pieces, and higher temperature speed up dissolving.',
            'Gases become less soluble as temperature rises, so warm soda goes flat faster.',
            'Water is a polar solvent and dissolves many ionic and polar substances.'
          ],
          [
            ['Solute', 'Substance that gets dissolved.'],
            ['Solvent', 'Substance that does the dissolving.'],
            ['Solution', 'Homogeneous mixture of solute and solvent.'],
            ['Polar', 'Having partial charges that attract water.'],
            ['Solubility', 'Maximum amount of solute that can dissolve.'],
            ['Electrolyte', 'A substance that forms ions in water and lets the solution conduct electricity.'],
            ['Nonelectrolyte', 'A substance that does not form ions in water, so its solution does not conduct electricity.']
          ],
          [],
          [
            { title: 'Will It Dissolve?', prompt: 'Will table salt (ionic) dissolve in water (polar)?', steps: ['Given: salt is ionic, water is polar.', 'Rule: like dissolves like.', 'Substitute: ionic fits polar solvent.', 'Conclusion: yes, salt dissolves.', 'Sanity check: salt water is common.'], answer: 'Yes, salt dissolves in water.' }
          ],
          [
            ['easy', 'multiple_choice', 'In salt water, salt is the:', ['A) solvent', 'B) solute', 'C) solution', 'D) precipitate'], 'B) solute', 'Salt is dissolved.'],
            ['easy', 'short_answer', 'What does "like dissolves like" mean?', 'Polar solutes dissolve in polar solvents; nonpolar in nonpolar.', 'Similar polarity mixes.'],
            ['medium', 'multiple_choice', 'Which factor speeds up dissolving?', ['A) larger chunks', 'B) colder temperature', 'C) stirring', 'D) less surface area'], 'C) stirring', 'Stirring moves fresh solvent to the solute.'],
            ['medium', 'short_answer', 'Why does warm soda go flat faster?', 'Gas solubility drops as temperature rises.', 'CO2 leaves the solution.'],
            ['medium', 'short_answer', 'Is oil (nonpolar) soluble in water (polar)?', 'No, oil is not soluble in water.', 'Unlike polarities do not mix well.']
          ]
        ),
        S('Solubility Curves (Unsaturated, Saturated & Supersaturated)',
          [
            'A solubility curve plots grams of solute per 100 g water versus temperature.',
            'Points below the curve are unsaturated; on the curve saturated; above supersaturated.',
            'Supersaturated solutions hold more solute than normally possible and are unstable.',
            'Excess solute equals mass added minus maximum solubility at that temperature.',
            'Different solutes have different curves; KNO3 rises steeply while NaCl is nearly flat.'
          ],
          [
            ['Solubility curve', 'Graph of solubility vs temperature.'],
            ['Unsaturated', 'Solution holding less than maximum solute.'],
            ['Saturated', 'Solution holding the maximum solute at that temperature.'],
            ['Supersaturated', 'Solution holding more than maximum solute.'],
            ['Excess solute', 'Solute that cannot stay dissolved.'],
            ['Parts per million (ppm)', 'A concentration unit that gives the parts of solute per one million parts of solution.']
          ],
          [
            ['Excess solute', 'Excess Solute = Mass Added - Max Solubility at T', String.raw`\text{Excess Solute} = \text{Mass Added} - \text{Max Solubility at } T`, 'masses in grams per 100 g water', 'subtract solubility from mass added']
          ],
          [
            { title: 'Read the Curve', prompt: 'At 40 C, KNO3 solubility is 60 g/100 g water. A solution has 40 g. Is it saturated?', steps: ['Given: solubility = 60 g, actual = 40 g.', 'Compare: 40 < 60.', 'Conclusion: unsaturated.', 'Sanity check: below the curve means unsaturated.'], answer: 'Unsaturated' },
            { title: 'Find Excess Solute', prompt: 'At 20 C, max solubility is 30 g. You add 50 g. Find excess.', steps: ['Given: mass added = 50 g, max = 30 g.', 'Formula: Excess = Mass Added - Max.', 'Substitute: 50 - 30.', 'Solve with units: 20 g excess.', 'Sanity check: extra solute precipitates.'], answer: '20 g' }
          ],
          [
            ['easy', 'multiple_choice', 'Points below the solubility curve are:', ['A) saturated', 'B) unsaturated', 'C) supersaturated', 'D) insoluble'], 'B) unsaturated', 'Below the curve means more could dissolve.'],
            ['easy', 'short_answer', 'What is a saturated solution?', 'A solution holding the maximum solute at that temperature.', 'On the curve.'],
            ['medium', 'multiple_choice', 'Points above the curve are:', ['A) unsaturated', 'B) saturated', 'C) supersaturated', 'D) empty'], 'C) supersaturated', 'Above the curve is unstable excess.'],
            ['medium', 'short_answer', 'At 50 C max solubility is 80 g. You dissolve 100 g. Excess?', '20 g', '100 - 80 = 20 g.'],
            ['medium', 'short_answer', 'Why is supersaturated solution unstable?', 'It holds more solute than equilibrium allows, so crystals may form.', 'Any disturbance can trigger precipitation.']
          ],
          ['chem-std-solubility-curve']
        )
      ]),
      C('Concentration & Basic Molarity', [
        S('Molarity (M) & Percent Concentration',
          [
            'Molarity measures solution strength in moles of solute per liter of solution.',
            'The unit is mol/L, written as M.',
            'To find moles from molarity, multiply M by volume in liters.',
            'Percent by mass compares solute mass to total solution mass.',
            'To prepare a solution, dissolve the solid solute and add solvent to the final volume.'
          ],
          [
            ['Molarity (M)', 'Moles of solute per liter of solution.'],
            ['Concentration', 'Amount of solute in a given amount of solution.'],
            ['Solute', 'Substance dissolved.'],
            ['Solvent', 'Liquid doing the dissolving.'],
            ['Percent by mass', 'Mass of solute divided by total mass times 100%.']
          ],
          [
            ['Molarity', 'M = n / V', String.raw`M = \dfrac{n}{V}`, 'M = molarity (mol/L), n = moles, V = liters', 'n in moles, V in liters'],
            ['Moles from molarity', 'n = M x V', String.raw`n = M \times V`, 'n = moles, M = molarity, V = liters', 'multiply molarity by volume'],
            ['Percent by mass', '% by Mass = (mass solute / total mass solution) x 100%', String.raw`\%\text{ by Mass} = \dfrac{\text{mass of solute}}{\text{total mass of solution}} \times 100\%`, 'masses in grams', 'divide solute mass by total mass, then x100'],
            ['Parts per Million (ppm)', 'ppm = (mass of solute ÷ mass of solution) × 1,000,000', String.raw`\text{ppm} = \dfrac{\text{mass of solute}}{\text{mass of solution}} \times 10^6`, 'masses in the same units (e.g., grams)', 'used for very dilute solutions', 'form-chem-14-1-ppm']
          ],
          [
            { title: 'Find Molarity', prompt: 'What is the molarity of 0.500 mol NaCl in 2.00 L solution?', steps: ['Given: n = 0.500 mol, V = 2.00 L.', 'Formula: M = n / V.', 'Substitute: M = 0.500 / 2.00.', 'Solve with units: 0.250 M.', 'Sanity check: half a mole in 2 L is 0.25 M.'], answer: '0.250 M' },
            { title: 'Find Moles from Molarity', prompt: 'How many moles are in 0.500 L of 2.00 M HCl?', steps: ['Given: M = 2.00 M, V = 0.500 L.', 'Formula: n = M x V.', 'Substitute: n = 2.00 x 0.500.', 'Solve with units: 1.00 mol.', 'Sanity check: 2 M in half a liter is 1 mol.'], answer: '1.00 mol' }
          ],
          [
            ['easy', 'multiple_choice', 'Molarity units are:', ['A) mol/g', 'B) g/L', 'C) mol/L', 'D) L/mol'], 'C) mol/L', 'Moles per liter.'],
            ['easy', 'short_answer', 'Find molarity of 1.00 mol solute in 1.00 L.', '1.00 M', 'M = 1.00 / 1.00 = 1.00 M.'],
            ['medium', 'multiple_choice', 'Moles in 0.250 L of 4.00 M solution?', ['A) 0.250 mol', 'B) 1.00 mol', 'C) 4.00 mol', 'D) 16.0 mol'], 'B) 1.00 mol', 'n = 4.00 x 0.250 = 1.00 mol.'],
            ['medium', 'short_answer', 'Find molarity of 0.800 mol in 2.00 L.', '0.400 M', 'M = 0.800 / 2.00 = 0.400 M.'],
            ['medium', 'short_answer', 'What is percent by mass of 10 g solute in 90 g total solution?', '11.1 %', '10 / 90 x 100 = 11.1 %.']
          ]
        ),
        S('Simple Dilutions',
          [
            'Dilution adds solvent to a solution, lowering its concentration.',
            'The total moles of solute stay the same before and after dilution.',
            'M1 V1 = M2 V2 relates concentrations and volumes before and after.',
            'Adding water doubles the volume and halves the molarity.',
            'Dilution is common when preparing weaker solutions from stock solutions.'
          ],
          [
            ['Dilution', 'Adding solvent to decrease concentration.'],
            ['Stock solution', 'Concentrated solution used to make weaker ones.'],
            ['Molarity (M)', 'Moles of solute per liter.'],
            ['Volume (V)', 'Amount of solution in liters or milliliters.'],
            ['Concentration', 'Strength of a solution.']
          ],
          [
            ['Dilution equation', 'M1 V1 = M2 V2', String.raw`M_1 V_1 = M_2 V_2`, 'M = molarity, V = volume (same units both sides)', 'moles of solute stay constant']
          ],
          [
            { title: 'Find Final Concentration', prompt: 'A 2.0 M solution (50 mL) is diluted to 100 mL. Find M2.', steps: ['Given: M1 = 2.0 M, V1 = 50 mL, V2 = 100 mL.', 'Formula: M1 V1 = M2 V2.', 'Substitute: 2.0 x 50 = M2 x 100.', 'Solve with units: M2 = 1.0 M.', 'Sanity check: doubling volume halves concentration.'], answer: '1.0 M' },
            { title: 'Find Stock Volume Needed', prompt: 'How much 4.0 M stock is needed to make 200 mL of 1.0 M solution?', steps: ['Given: M1 = 4.0 M, M2 = 1.0 M, V2 = 200 mL.', 'Formula: M1 V1 = M2 V2.', 'Substitute: 4.0 x V1 = 1.0 x 200.', 'Solve with units: V1 = 50 mL.', 'Sanity check: less stock needed because it is stronger.'], answer: '50 mL' }
          ],
          [
            ['easy', 'multiple_choice', 'During dilution, moles of solute:', ['A) increase', 'B) decrease', 'C) stay the same', 'D) double'], 'C) stay the same', 'Only solvent is added.'],
            ['easy', 'short_answer', 'State the dilution equation.', 'M1 V1 = M2 V2', 'Concentration times volume.'],
            ['medium', 'multiple_choice', '2.0 M, 100 mL diluted to 200 mL gives:', ['A) 0.5 M', 'B) 1.0 M', 'C) 2.0 M', 'D) 4.0 M'], 'B) 1.0 M', '2.0 x 100 = M2 x 200 -> M2 = 1.0 M.'],
            ['medium', 'short_answer', 'Find V1 if M1 = 6.0 M, M2 = 2.0 M, V2 = 300 mL.', '100 mL', 'V1 = (2.0 x 300)/6.0 = 100 mL.'],
            ['medium', 'short_answer', 'Why does molarity drop when water is added?', 'Same moles spread over larger volume.', 'Concentration is moles per liter.']
          ],
          ['chem-std-dilution']
        )
      ])
    ]
  },
  {
    title: 'Unit 8: Acids, Bases & Thermochemistry (Intro)',
    summary: 'Identify acids and bases, use the pH scale and neutralization, and distinguish exothermic and endothermic reactions.',
    chapters: [
      C('Acids, Bases, pH Scale & Neutralization', [
        S('Properties of Acids, Bases & the pH Scale',
          [
            'Acids produce H+ ions in water; bases produce OH- ions.',
            'Acids taste sour and turn litmus red; bases taste bitter and feel slippery.',
            'The pH scale runs from 0 (strong acid) to 14 (strong base), with 7 neutral.',
            'Each pH unit represents a tenfold change in hydrogen ion concentration.',
            'Indicators like litmus change color to show acid or base.'
          ],
          [
            ['Acid', 'Substance that produces H+ in water.'],
            ['Base', 'Substance that produces OH- in water.'],
            ['pH', 'Measure of acidity from 0 to 14.'],
            ['Arrhenius', 'Theory defining acids as H+ producers and bases as OH- producers.'],
            ['Indicator', 'Substance that changes color with pH.'],
            ['Neutral', 'Having pH 7; neither acidic nor basic.']
          ],
          [
            ['pH + pOH', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'at 25 C', 'sum is 14 at room temperature'],
            ['pH from [H+]', 'pH = -log[H+]', String.raw`\text{pH} = -\log[\text{H}^+]`, '[H+] = hydrogen ion concentration', 'conceptual for powers of 10'],
            ['pOH from [OH⁻]', 'pOH = −log[OH⁻]', String.raw`\text{pOH} = -\log[\text{OH}^-]`, '[OH⁻] = hydroxide ion concentration (M)', 'conceptual for powers of 10', 'form-chem-15-1-poh-from-oh']
          ],
          [
            { title: 'pH from [H+]', prompt: 'If [H+] = 1.0 x 10^-3 M, find pH.', steps: ['Given: [H+] = 10^-3 M.', 'Formula: pH = -log[H+].', 'Substitute: pH = -log(10^-3).', 'Solve: pH = 3.', 'Sanity check: 10^-3 is acidic, pH 3.'], answer: 'pH = 3' },
            { title: 'pH + pOH', prompt: 'If pH = 5, find pOH.', steps: ['Given: pH = 5.', 'Formula: pH + pOH = 14.', 'Substitute: 5 + pOH = 14.', 'Solve: pOH = 9.', 'Sanity check: acidic pH gives basic pOH.'], answer: 'pOH = 9' }
          ],
          [
            ['easy', 'multiple_choice', 'A pH of 2 is:', ['A) strong base', 'B) neutral', 'C) strong acid', 'D) weak base'], 'C) strong acid', 'Low pH means acid.'],
            ['easy', 'short_answer', 'What pH is neutral?', '7', 'Pure water at 25 C.'],
            ['medium', 'multiple_choice', 'pH + pOH at 25 C equals:', ['A) 7', 'B) 10', 'C) 14', 'D) 100'], 'C) 14', 'Standard at 25 C.'],
            ['medium', 'short_answer', 'If [H+] = 10^-5 M, find pH.', '5', 'pH = -log(10^-5) = 5.'],
            ['medium', 'short_answer', 'Each pH unit change means what factor change in [H+]?', '10x', 'Logarithmic scale.']
          ],
          ['chem-std-ph-scale']
        ),
        S('Neutralization Reactions',
          [
            'Neutralization mixes an acid and a base to produce water and a salt.',
            'Example: HCl + NaOH -> NaCl + H2O.',
            'Antacids neutralize stomach acid; baking soda neutralizes acid spills.',
            'For 1:1 monoprotic reactions, Ma Va = Mb Vb.',
            'Neutralization is a double-replacement reaction.'
          ],
          [
            ['Neutralization', 'Acid + base -> salt + water.'],
            ['Salt', 'Ionic compound formed in neutralization.'],
            ['Antacid', 'Base used to neutralize stomach acid.'],
            ['Monoprotic', 'Acid donating one H+ per molecule.'],
            ['Equivalence', 'Point where acid and base moles match.'],
            ['Titration', 'A controlled process of adding a solution of known concentration to find the concentration of another solution.']
          ],
          [
            ['Neutralization', 'Acid + Base -> Salt + H2O', String.raw`\text{Acid} + \text{Base} \rightarrow \text{Salt} + \text{H}_2\text{O}`, 'acid, base, salt, water', 'acid plus base gives salt and water'],
            ['1:1 check', 'Ma Va = Mb Vb', String.raw`M_a V_a = M_b V_b`, 'M = molarity, V = volume (same units)', 'for 1:1 monoprotic neutralization']
          ],
          [
            { title: 'Write Neutralization', prompt: 'Write the neutralization of HCl and NaOH.', steps: ['Given: acid HCl, base NaOH.', 'Formula: Acid + Base -> Salt + H2O.', 'Substitute: HCl + NaOH -> NaCl + H2O.', 'Products: salt NaCl and water.', 'Sanity check: H and OH form water.'], answer: 'HCl + NaOH -> NaCl + H2O' },
            { title: '1:1 Neutralization Check', prompt: '25.0 mL of 0.100 M HCl neutralizes NaOH. If NaOH is 0.100 M, what volume is needed?', steps: ['Given: Ma = 0.100 M, Va = 25.0 mL, Mb = 0.100 M.', 'Formula: Ma Va = Mb Vb.', 'Substitute: 0.100 x 25.0 = 0.100 x Vb.', 'Solve with units: Vb = 25.0 mL.', 'Sanity check: equal concentrations need equal volumes.'], answer: '25.0 mL' }
          ],
          [
            ['easy', 'multiple_choice', 'Products of neutralization are:', ['A) salt + water', 'B) gas + water', 'C) acid + base', 'D) metal + oxygen'], 'A) salt + water', 'Acid + base -> salt + water.'],
            ['easy', 'short_answer', 'What salt forms from HCl + NaOH?', 'NaCl', 'Swap partners.'],
            ['medium', 'multiple_choice', 'Ma Va = Mb Vb applies to:', ['A) any reaction', 'B) 1:1 monoprotic neutralization', 'C) combustion', 'D) synthesis'], 'B) 1:1 monoprotic neutralization', 'One H+ per acid.'],
            ['medium', 'short_answer', 'Name an everyday neutralization example.', 'Antacid neutralizing stomach acid (or baking soda on acid spill).', 'Acid-base reaction in daily life.'],
            ['medium', 'short_answer', 'If Ma = 0.200 M, Va = 10.0 mL, Mb = 0.100 M, find Vb.', '20.0 mL', 'Vb = (0.200 x 10.0)/0.100 = 20.0 mL.']
          ],
          ['chem-std-neutralization']
        )
      ]),
      C('Endothermic vs. Exothermic Reactions', [
        S('Exothermic vs. Endothermic & Energy Diagrams',
          [
            'Exothermic reactions release heat; enthalpy change ΔH is negative.',
            'Endothermic reactions absorb heat; ΔH is positive.',
            'Examples: campfire/hand warmer (exothermic), instant cold pack/melting ice (endothermic).',
            'Activation energy is the energy hill reactants must climb.',
            'Products lower than reactants means exothermic; products higher means endothermic.'
          ],
          [
            ['Exothermic', 'Reaction that releases heat (ΔH < 0).'],
            ['Endothermic', 'Reaction that absorbs heat (ΔH > 0).'],
            ['Enthalpy (ΔH)', 'Heat change at constant pressure.'],
            ['Activation energy (Ea)', 'Minimum energy to start a reaction.'],
            ['Thermochemistry', 'Study of heat in reactions.']
          ],
          [
            ['Enthalpy change', 'ΔH = H_products - H_reactants', String.raw`\Delta H = H_{\text{products}} - H_{\text{reactants}}`, 'H = enthalpy; negative = exothermic, positive = endothermic', 'products minus reactants']
          ],
          [
            { title: 'Classify Reaction', prompt: 'A reaction feels hot to the touch. Is it exothermic or endothermic?', steps: ['Given: releases heat to surroundings.', 'Rule: heat released means exothermic.', 'ΔH is negative.', 'Conclusion: exothermic.', 'Sanity check: campfire is exothermic.'], answer: 'Exothermic' },
            { title: 'Find ΔH', prompt: 'H_products = 100 kJ, H_reactants = 150 kJ. Find ΔH.', steps: ['Given: H_prod = 100 kJ, H_react = 150 kJ.', 'Formula: ΔH = H_prod - H_react.', 'Substitute: 100 - 150.', 'Solve with units: -50 kJ.', 'Sanity check: negative means exothermic.'], answer: '-50 kJ' }
          ],
          [
            ['easy', 'multiple_choice', 'A reaction that releases heat is:', ['A) endothermic', 'B) exothermic', 'C) neutral', 'D) isothermal'], 'B) exothermic', 'Heat released to surroundings.'],
            ['easy', 'short_answer', 'Sign of ΔH for exothermic?', 'Negative (ΔH < 0).', 'Products lower in energy.'],
            ['medium', 'multiple_choice', 'Which is endothermic?', ['A) burning wood', 'B) hand warmer', 'C) melting ice', 'D) combustion'], 'C) melting ice', 'Absorbs heat.'],
            ['medium', 'short_answer', 'What is activation energy?', 'The energy needed to start a reaction.', 'The hill on an energy diagram.'],
            ['medium', 'short_answer', 'If H_products > H_reactants, sign of ΔH?', 'Positive (endothermic).', 'Products higher means absorbed heat.']
          ],
          ['chem-std-energy-diagram']
        ),
        S('Specific Heat (q = mcΔT) Basics',
          [
            'Specific heat is the energy needed to raise 1 g of a substance by 1 C.',
            'Water has a high specific heat (4.18 J/(g·C)), so it resists temperature change.',
            'Metals have low specific heat and warm up quickly.',
            'q = m c ΔT relates heat, mass, specific heat, and temperature change.',
            'ΔT is final temperature minus initial temperature.'
          ],
          [
            ['Specific heat (c)', 'Heat needed to raise 1 g by 1 C.'],
            ['Heat (q)', 'Energy transferred due to temperature difference.'],
            ['Mass (m)', 'Amount of substance in grams.'],
            ['Temperature change (ΔT)', 'T_final - T_initial.'],
            ['Calorimeter', 'Device measuring heat changes.'],
            ['Heat of fusion', 'Energy needed to melt 1 gram of a substance at its melting point.'],
            ['Heat of vaporization', 'Energy needed to vaporize 1 gram of a substance at its boiling point.']
          ],
          [
            ['Heat transfer', 'q = m c ΔT', String.raw`q = m c \Delta T`, 'q = heat (J), m = mass (g), c = specific heat, ΔT = T_f - T_i', 'water c = 4.18 J/(g·C)'],
            ['Temperature change', 'ΔT = Tf - Ti', String.raw`\Delta T = T_f - T_i`, 'Tf = final temp, Ti = initial temp', 'subtract initial from final']
          ],
          [
            { title: 'Heat to Warm Water', prompt: 'Find heat to warm 100 g water from 20 C to 30 C (c = 4.18).', steps: ['Given: m = 100 g, c = 4.18, ΔT = 30 - 20 = 10 C.', 'Formula: q = m c ΔT.', 'Substitute: q = 100 x 4.18 x 10.', 'Solve with units: 4180 J.', 'Sanity check: water needs lots of energy.'], answer: '4180 J' },
            { title: 'Temperature Change', prompt: 'A metal (c = 0.50) absorbs 500 J. Mass 100 g. Find ΔT.', steps: ['Given: q = 500 J, m = 100 g, c = 0.50.', 'Formula: ΔT = q / (m c).', 'Substitute: ΔT = 500 / (100 x 0.50).', 'Solve with units: 10 C.', 'Sanity check: metal warms quickly.'], answer: '10 C' }
          ],
          [
            ['easy', 'multiple_choice', 'Water has a ____ specific heat.', ['A) very low', 'B) high', 'C) zero', 'D) negative'], 'B) high', 'Water resists temperature change.'],
            ['easy', 'short_answer', 'Specific heat units for water?', 'J/(g·C) (or J/g°C).', 'Energy per gram per degree.'],
            ['medium', 'multiple_choice', 'In q = mcΔT, if mass doubles, heat needed:', ['A) halves', 'B) doubles', 'C) stays same', 'D) quadruples'], 'B) doubles', 'q proportional to m.'],
            ['medium', 'short_answer', 'Find q for 50 g water, c = 4.18, ΔT = 5 C.', '1045 J', 'q = 50 x 4.18 x 5 = 1045 J.'],
            ['medium', 'short_answer', 'Why does metal feel colder than water at same temp?', 'Metal has lower specific heat and draws heat from skin faster.', 'Lower c means faster temperature change.']
          ],
          ['chem-std-calorimeter']
        )
      ])
    ]
  }
];

export default unitsPart2;
