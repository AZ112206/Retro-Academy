// honors.part2.mjs — honors units 3–4 (chapters 8–14).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart2 = [
  {
    title: 'Unit 3: Quantitative Chemistry & Reactions',
    summary: 'Use molar mass, balance reactions, and solve stoichiometry and yield problems.',
    chapters: [
      C('The Mole, Molar Mass & Percent Composition', [
        S('The Mole & Molar Mass',
          [
            'One mole is 6.022 × 10²³ representative particles, called Avogadro’s number.',
            'Molar mass is the mass of one mole of a substance in grams per mole.',
            'The mass of one mole of an element in grams equals its atomic mass from the periodic table.'
          ],
          [
            ['Mole', 'The amount of substance that contains 6.022 × 10²³ particles.'],
            ['Avogadro’s number', '6.022 × 10²³ particles per mole.'],
            ['Molar mass', 'The mass of one mole of a substance, in g/mol.'],
            ['Representative particle', 'The atom, molecule, ion, or formula unit being counted.']
          ],
          [
            ['Mole Conversion', 'n = m ÷ M', String.raw`n = \dfrac{m}{M}`, 'n = moles, m = mass in g, M = molar mass in g/mol.'],
            ['Particles to Moles', 'N = n × N_A', String.raw`N = n \times 6.022 \times 10^{23}`, 'Multiply moles by Avogadro’s number to count particles.']
          ],
          [
            { title: 'Find Moles from Mass', prompt: 'How many moles are in 90 g of water? M(H₂O) = 18.0 g/mol.', steps: ['n = m ÷ M.', '90 g ÷ 18.0 g/mol = 5.00 mol.'], answer: '5.00 mol' }
          ],
          [
            MC('easy', 'How many particles are in 2 mol of atoms?', ['A) 6.02 × 10²³', 'B) 1.20 × 10²⁴', 'C) 3.01 × 10²³', 'D) 2.00'], 'B) 1.20 × 10²⁴', '2 × 6.022 × 10²³ = 1.204 × 10²⁴.'),
            H('medium', 'How many grams are in 0.50 mol of NaCl? M(NaCl) = 58.5 g/mol.', '29.3 g', 'm = n × M = 0.50 × 58.5 = 29.3 g.'),
            H('hard', 'A sample contains 3.01 × 10²³ molecules of CO₂. How many moles is this?', '0.500 mol', '3.01 × 10²³ ÷ 6.022 × 10²³ = 0.500 mol.'),
            SA('medium', 'Why do chemists use the mole instead of counting particles one by one?', 'Particles are far too small to count directly, and the mole lets chemists weigh out convenient amounts that map to particle numbers.', 'The mole bridges mass and particle count.')
          ]
        ),
        S('Percent Composition & Empirical Formulas',
          [
            'Percent composition is the mass percent of each element in a compound.',
            'The empirical formula gives the simplest whole-number ratio of atoms in a compound.',
            'The molecular formula is a whole-number multiple of the empirical formula.'
          ],
          [
            ['Percent composition', 'The percent by mass of each element in a compound.'],
            ['Empirical formula', 'The simplest whole-number ratio of elements in a compound.'],
            ['Molecular formula', 'The actual number of atoms of each element in one molecule.'],
            ['Formula mass', 'The sum of atomic masses in a formula unit.']
          ],
          [
            ['Percent Composition', '% element = mass of element ÷ total mass × 100%', String.raw`\%\,\text{element} = \dfrac{\text{mass of element}}{\text{total mass}} \times 100\%`, 'Percent by mass of one element in a compound.'],
            ['Empirical Ratio', 'divide moles by the smallest → whole numbers', String.raw`\text{ratio} = \dfrac{n_{\text{element}}}{n_{\text{smallest}}}`, 'Divide each mole value by the smallest mole value.']
          ],
          [
            { title: 'Find Percent Composition of Water', prompt: 'What is the percent by mass of hydrogen in H₂O? M(H₂O) = 18.0 g/mol.', steps: ['Mass of H in one mole = 2.0 g.', 'Percent H = (2.0 ÷ 18.0) × 100% = 11.1%.'], answer: '11.1% H' }
          ],
          [
            MC('easy', 'What does an empirical formula show?', ['A) The simplest atom ratio', 'B) The molar mass', 'C) The state of matter', 'D) The density'], 'A) The simplest atom ratio', 'An empirical formula is the lowest whole-number ratio.'),
            H('medium', 'A compound is 40.0% C, 6.7% H, and 53.3% O by mass. Find its empirical formula (C = 12, H = 1, O = 16).', 'CH₂O', '40/12 = 3.33, 6.7/1 = 6.7, 53.3/16 = 3.33; divide by 3.33 gives 1:2:1.'),
            H('hard', 'A compound has empirical formula CH₂O and molar mass 180 g/mol. Find its molecular formula.', 'C₆H₁₂O₆', 'Empirical mass = 30; 180 ÷ 30 = 6; multiply CH₂O by 6.'),
            SA('medium', 'How do you calculate percent composition of an element?', 'Divide the mass of that element in one mole of the compound by the molar mass of the compound and multiply by 100%.', 'Percent composition is a mass ratio times 100.')
          ]
        )
      ]),
      C('Chemical Equations & Types of Reactions', [
        S('Balancing Equations & Reaction Types',
          [
            'A balanced chemical equation shows equal numbers of each atom on both sides, obeying conservation of mass.',
            'Synthesis combines two substances into one, while decomposition breaks one substance into two or more.',
            'Single replacement swaps an element in a compound, and double replacement swaps ions between two compounds.'
          ],
          [
            ['Synthesis reaction', 'A reaction in which two or more simple substances combine to form one product.'],
            ['Decomposition reaction', 'A reaction in which one compound breaks into two or more simpler substances.'],
            ['Single replacement', 'A reaction in which an element takes the place of another element in a compound.'],
            ['Double replacement', 'A reaction in which ions from two compounds exchange partners.']
          ],
          [
            ['Reaction Types', 'A + B → AB · AB → A + B', String.raw`A + B \rightarrow AB \quad AB \rightarrow A + B`, 'Synthesis builds one product; decomposition breaks one reactant.']
          ],
          [
            { title: 'Classify a Reaction', prompt: 'Classify 2H₂O → 2H₂ + O₂.', steps: ['One reactant breaks into two simpler products.', 'That is a decomposition reaction.'], answer: 'Decomposition' }
          ],
          [
            MC('easy', 'What type of reaction is A + B → AB?', ['A) Synthesis', 'B) Decomposition', 'C) Combustion', 'D) Single replacement'], 'A) Synthesis', 'Two reactants combine into one product.'),
            H('medium', 'Balance: Al + Cl₂ → AlCl₃.', '2Al + 3Cl₂ → 2AlCl₃', 'Two Al and six Cl atoms balance on each side.'),
            SA('hard', 'Why is balancing an equation required by the law of conservation of mass?', 'Atoms are only rearranged in a reaction, so the number of each kind of atom must be the same before and after.', 'Atoms are conserved in chemical reactions.'),
            SA('medium', 'What happens in a double replacement reaction?', 'Two compounds exchange ions to form two new compounds.', 'Partner swapping creates two new products.')
          ]
        ),
        S('Combustion, Redox & Predicting Products',
          [
            'A combustion reaction burns a hydrocarbon with oxygen to produce carbon dioxide and water.',
            'In a redox reaction, electrons are transferred and oxidation numbers change.',
            'Solubility rules help predict whether a precipitate forms in a double replacement reaction.'
          ],
          [
            ['Combustion', 'A reaction with oxygen that releases energy, often producing CO₂ and H₂O.'],
            ['Oxidation', 'The loss of electrons or an increase in oxidation number.'],
            ['Reduction', 'The gain of electrons or a decrease in oxidation number.'],
            ['Precipitate', 'An insoluble solid that forms from two clear solutions.']
          ],
          [
            ['Redox Memory', 'OIL RIG', String.raw`\text{Oxidation Is Loss} \quad \text{Reduction Is Gain}`, 'Oxidation loses electrons; reduction gains electrons.']
          ],
          [
            { title: 'Complete Combustion', prompt: 'Balance CH₄ + O₂ → CO₂ + H₂O.', steps: ['One C on each side; balance H by putting 2 in front of H₂O.', 'That gives 4 H on the right and 4 O, so put 2 O₂ on the left.', 'CH₄ + 2O₂ → CO₂ + 2H₂O.'], answer: 'CH₄ + 2O₂ → CO₂ + 2H₂O' }
          ],
          [
            MC('easy', 'What are the products of complete combustion of methane?', ['A) CO and H₂', 'B) CO₂ and H₂O', 'C) C and H₂O', 'D) H₂ and O₂'], 'B) CO₂ and H₂O', 'Complete hydrocarbon combustion gives carbon dioxide and water.'),
            H('medium', 'In 2Na + Cl₂ → 2NaCl, which element is oxidized?', 'Sodium', 'Na goes from 0 to +1, so it loses electrons and is oxidized.'),
            SA('hard', 'How can you predict whether a precipitate will form when two solutions are mixed?', 'Check the solubility rules for the possible new combinations; if one product is insoluble, a precipitate forms.', 'Insoluble products leave solution as solids.'),
            SA('medium', 'Why is a redox reaction named that way?', 'Because reduction and oxidation happen together as electrons move from one species to another.', 'Electron transfer always involves both processes.')
          ]
        )
      ]),
      C('Stoichiometry, Limiting Reactants & Percent Yield', [
        S('Mole Ratios & Stoichiometry',
          [
            'A mole ratio from a balanced equation tells how many moles of one substance react with or form another.',
            'Stoichiometry uses mole ratios to convert between amounts of reactants and products.',
            'The molar mass converts grams to moles so you can use the mole ratio.'
          ],
          [
            ['Stoichiometry', 'The calculation of quantities of reactants and products in a chemical reaction.'],
            ['Mole ratio', 'The ratio of moles of two substances from the coefficients of a balanced equation.'],
            ['Theoretical yield', 'The maximum amount of product predicted by stoichiometry.'],
            ['Actual yield', 'The measured amount of product obtained in an experiment.']
          ],
          [
            ['Stoichiometry Path', 'grams A → mol A → mol B → grams B', String.raw`\text{g A} \div M_A \times \text{ratio} \times M_B = \text{g B}`, 'Convert to moles, use the mole ratio, then convert back to grams.'],
            ['Percent Yield', '% yield = actual ÷ theoretical × 100%', String.raw`\%\,\text{yield} = \dfrac{\text{actual}}{\text{theoretical}} \times 100\%`, 'Compares the actual yield with the theoretical yield.']
          ],
          [
            { title: 'Use a Mole Ratio', prompt: 'For 2H₂ + O₂ → 2H₂O, how many moles of H₂O form from 3 mol of H₂?', steps: ['The mole ratio H₂O:H₂ is 2:2 = 1:1.', '3 mol H₂ × (2 mol H₂O / 2 mol H₂) = 3 mol H₂O.'], answer: '3 mol H₂O' }
          ],
          [
            MC('easy', 'Where do the coefficients for a mole ratio come from?', ['A) The periodic table', 'B) The balanced equation', 'C) The density', 'D) The temperature'], 'B) The balanced equation', 'Mole ratios come from coefficients in the balanced equation.'),
            H('medium', 'For 2H₂ + O₂ → 2H₂O, how many grams of H₂O form from 4.0 mol of H₂? M(H₂O) = 18.0 g/mol.', '72 g', '4 mol H₂ gives 4 mol H₂O; 4 × 18 = 72 g.'),
            H('hard', 'In 2Mg + O₂ → 2MgO, how many grams of O₂ are needed to react with 48.6 g of Mg? Mg = 24.3, O₂ = 32.0 g/mol.', '32.0 g O₂', '48.6 g Mg = 2.00 mol; 2.00 mol Mg needs 1.00 mol O₂ = 32.0 g.'),
            SA('medium', 'Why must you convert grams to moles before using a mole ratio?', 'Mole ratios relate moles, not grams, so the mass must first be converted to moles.', 'Mole ratios apply only to mole amounts.')
          ]
        ),
        S('Limiting Reactants & Percent Yield',
          [
            'The limiting reactant is used up first and determines the maximum amount of product.',
            'The excess reactant is left over after the limiting reactant is consumed.',
            'Percent yield is the actual yield divided by the theoretical yield, multiplied by 100%.'
          ],
          [
            ['Limiting reactant', 'The reactant that is completely used up first and limits the product amount.'],
            ['Excess reactant', 'A reactant that remains after the limiting reactant is used up.'],
            ['Percent yield', 'The ratio of actual yield to theoretical yield expressed as a percent.'],
            ['Side reaction', 'A competing reaction that lowers the yield of the desired product.']
          ],
          [
            ['Limiting Reactant Test', 'smallest product amount wins', String.raw`\min(n_{\text{products}})`, 'Calculate the product each reactant can make; the smallest is the theoretical yield.'],
            ['Excess Left', 'initial − amount used', String.raw`n_{\text{excess left}} = n_{\text{initial}} - n_{\text{used}}`, 'Subtract the amount of excess reactant consumed.']
          ],
          [
            { title: 'Find the Limiting Reactant', prompt: 'A reaction uses 2 mol H₂ and 1 mol O₂ to make water. Which is limiting for 2H₂ + O₂ → 2H₂O?', steps: ['2 mol H₂ can make 2 mol H₂O.', '1 mol O₂ can make 2 mol H₂O.', 'Both give the same amount, so both are fully consumed and neither is clearly limiting; they are in exact stoichiometric ratio.'], answer: 'Both are in the exact ratio (neither in excess).' }
          ],
          [
            MC('easy', 'What determines the theoretical yield of a reaction?', ['A) The excess reactant', 'B) The limiting reactant', 'C) The catalyst', 'D) The temperature'], 'B) The limiting reactant', 'The limiting reactant sets the maximum product.'),
            H('medium', 'A reaction has theoretical yield 25.0 g and actual yield 20.0 g. Find percent yield.', '80.0%', '(20.0 ÷ 25.0) × 100 = 80.0%.'),
            H('hard', 'For N₂ + 3H₂ → 2NH₃, 2 mol N₂ react with 5 mol H₂. Find the limiting reactant and moles of NH₃.', 'H₂ is limiting; 3.33 mol NH₃', '2 mol N₂ needs 6 mol H₂, so H₂ is limiting; 5 mol H₂ × (2/3) = 3.33 mol NH₃.'),
            SA('medium', 'Why is percent yield always less than or equal to 100%?', 'The actual yield cannot exceed the theoretical maximum, though losses and side reactions make it lower.', 'The theoretical yield is the maximum possible product.')
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 4: States of Matter, Gases & Solutions',
    summary: 'Explain intermolecular forces, gas laws, molarity, and solution properties.',
    chapters: [
      C('Intermolecular Forces, Liquids & Solids', [
        S('Intermolecular Forces',
          [
            'Intermolecular forces are attractions between molecules, weaker than covalent bonds.',
            'London dispersion forces are weakest and exist in all molecules; dipole–dipole forces occur in polar molecules.',
            'Hydrogen bonding is a strong dipole attraction when H is bonded to O, N, or F.'
          ],
          [
            ['Intermolecular force', 'An attraction between molecules rather than within a molecule.'],
            ['London dispersion force', 'A weak attraction caused by temporary shifts in electron density.'],
            ['Dipole–dipole force', 'An attraction between the partial charges of polar molecules.'],
            ['Hydrogen bond', 'A strong attractive force between H on O, N, or F and a lone pair on another molecule.']
          ],
          [
            ['IMF Strength', 'London < dipole < hydrogen bond', String.raw`\text{dispersion} < \text{dipole} < \text{H-bond}`, 'Stronger intermolecular forces raise boiling points.'],
            ['Ion–Dipole', 'ion + polar molecule attraction', String.raw`\text{ion–dipole}`, 'Ion–dipole forces help ionic solids dissolve in polar solvents.']
          ],
          [
            { title: 'Compare Boiling Points', prompt: 'Why does water boil higher than H₂S?', steps: ['Water forms strong hydrogen bonds between molecules.', 'H₂S has only weaker dipole–dipole and dispersion forces.'], answer: 'Water has stronger hydrogen bonding.' }
          ],
          [
            MC('easy', 'Which intermolecular force is strongest?', ['A) London dispersion', 'B) Dipole–dipole', 'C) Hydrogen bonding', 'D) Ion–dipole'], 'C) Hydrogen bonding', 'Hydrogen bonding is the strongest of these options.'),
            SA('hard', 'Why does NH₃ have a higher boiling point than PH₃?', 'NH₃ forms hydrogen bonds because N is bonded to H, while PH₃ has only weaker dipole and dispersion forces.', 'Hydrogen bonding requires H on N, O, or F.'),
            SA('medium', 'Why do London dispersion forces exist in all molecules?', 'Electrons move and create temporary dipoles that attract neighboring molecules.', 'Temporary dipoles appear in every molecule.')
          ]
        ),
        S('Liquids, Solids & Phase Changes',
          [
            'Melting and boiling require energy to overcome intermolecular forces.',
            'A heating curve has flat plateaus at melting and boiling points, where added heat changes phase instead of temperature.',
            'Crystalline solids have regular repeating particle patterns, while amorphous solids lack long-range order.'
          ],
          [
            ['Vaporization', 'The phase change from liquid to gas.'],
            ['Condensation', 'The phase change from gas to liquid.'],
            ['Sublimation', 'The phase change from solid directly to gas.'],
            ['Crystalline solid', 'A solid whose particles are arranged in an orderly repeating pattern.']
          ],
          [
            ['Heating Curve', 'T rises within a phase; flat at phase change', String.raw`q = m c \Delta T \quad \text{(no } T \text{ change during phase change)}`, 'Temperature stays constant while a phase change occurs.']
          ],
          [
            { title: 'Read a Heating Curve', prompt: 'On a heating curve, why does the temperature stay flat while ice melts?', steps: ['Added heat breaks the attractions holding the solid lattice together.', 'The heat goes into changing phase, not raising temperature.'], answer: 'Energy is used to break intermolecular forces during the phase change.' }
          ],
          [
            MC('easy', 'What is the change from solid directly to gas called?', ['A) Melting', 'B) Boiling', 'C) Sublimation', 'D) Condensation'], 'C) Sublimation', 'Solid to gas directly is sublimation.'),
            SA('hard', 'Why do ionic solids have much higher melting points than molecular solids?', 'Ionic lattices are held by strong electrostatic attractions among all ions, while molecular solids are held only by weaker intermolecular forces.', 'Ionic bonds are much stronger than intermolecular forces.'),
            SA('medium', 'What happens to intermolecular forces when a liquid boils?', 'Most intermolecular attractions are broken, allowing molecules to escape into the gas phase.', 'Boiling overcomes intermolecular attractions.')
          ],
          ['phase-change-heating-curve']
        )
      ]),
      C('Gas Laws & the Ideal Gas Law (PV = nRT)', [
        S('Simple Gas Laws',
          [
            'Boyle’s law says pressure and volume are inversely related at constant temperature (P₁V₁ = P₂V₂).',
            'Charles’s law says volume and absolute temperature are directly related at constant pressure (V₁/T₁ = V₂/T₂).',
            'Gay-Lussac’s law says pressure and absolute temperature are directly related at constant volume (P₁/T₁ = P₂/T₂).'
          ],
          [
            ['Boyle’s law', 'At constant temperature, gas volume is inversely proportional to pressure.'],
            ['Charles’s law', 'At constant pressure, gas volume is directly proportional to Kelvin temperature.'],
            ['Gay-Lussac’s law', 'At constant volume, gas pressure is directly proportional to Kelvin temperature.'],
            ['Kelvin scale', 'An absolute temperature scale that starts at absolute zero, 0 K = −273.15 °C.']
          ],
          [
            ['Boyle’s Law', 'P₁V₁ = P₂V₂', String.raw`P_1 V_1 = P_2 V_2`, 'Pressure times volume stays constant at fixed temperature.'],
            ['Charles’s Law', 'V₁ ÷ T₁ = V₂ ÷ T₂', String.raw`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`, 'Volume divided by Kelvin temperature is constant at fixed pressure.'],
            ['Gay-Lussac’s Law', 'P₁ ÷ T₁ = P₂ ÷ T₂', String.raw`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}`, 'Pressure divided by Kelvin temperature is constant at fixed volume.']
          ],
          [
            { title: 'Use Boyle’s Law', prompt: 'A 2.0 L gas sample at 1.0 atm is compressed to 1.0 L. Find the new pressure at constant temperature.', steps: ['Use P₁V₁ = P₂V₂.', 'P₂ = (1.0 × 2.0) ÷ 1.0 = 2.0 atm.'], answer: '2.0 atm' }
          ],
          [
            MC('easy', 'Which law relates pressure and volume at constant temperature?', ['A) Charles’s law', 'B) Boyle’s law', 'C) Gay-Lussac’s law', 'D) Graham’s law'], 'B) Boyle’s law', 'Boyle’s law links P and V at fixed T.'),
            H('medium', 'A gas at 300 K and 1.0 L is heated to 600 K at constant pressure. Find its new volume.', '2.0 L', 'V₂ = V₁ × T₂/T₁ = 1.0 × 600/300 = 2.0 L.'),
            H('hard', 'A gas at 2.0 atm and 300 K is heated to 450 K at constant volume. Find the new pressure.', '3.0 atm', 'P₂ = P₁ × T₂/T₁ = 2.0 × 450/300 = 3.0 atm.'),
            SA('medium', 'Why must gas temperatures be converted to Kelvin in gas law calculations?', 'Gas laws use absolute temperature, and Kelvin starts at absolute zero, so zero volume or pressure is never reached.', 'Kelvin avoids negative temperatures in ratios.')
          ]
        ),
        S('Ideal Gas Law & Gas Stoichiometry',
          [
            'The ideal gas law relates pressure, volume, moles, and temperature as PV = nRT.',
            'The ideal gas constant is 0.0821 L·atm/(mol·K) when pressure is in atm and volume is in liters.',
            'At standard temperature and pressure (STP), one mole of any ideal gas occupies 22.4 L.'
          ],
          [
            ['Ideal gas law', 'An equation that describes gas behavior as PV = nRT.'],
            ['STP', 'Standard temperature and pressure: 273 K and 1 atm.'],
            ['Molar volume', 'The volume occupied by one mole of a gas at STP, about 22.4 L.'],
            ['Ideal gas', 'A model gas whose particles have no volume and no attractions.']
          ],
          [
            ['Ideal Gas Law', 'PV = nRT', String.raw`PV = nRT`, 'P = pressure, V = volume, n = moles, R = 0.0821, T = Kelvin temperature.'],
            ['Molar Volume at STP', '1 mol = 22.4 L', String.raw`V_m = 22.4\,\text{L/mol at STP}`, 'At STP, one mole of any ideal gas takes up 22.4 L.'],
            ['Gas Density', 'D = PM ÷ RT', String.raw`D = \dfrac{PM}{RT}`, 'Density of an ideal gas from pressure, molar mass, and temperature.']
          ],
          [
            { title: 'Use the Ideal Gas Law', prompt: 'How many moles of gas are in 2.0 L at 1.0 atm and 273 K? R = 0.0821 L·atm/(mol·K).', steps: ['Rearrange PV = nRT to n = PV ÷ RT.', 'n = (1.0 × 2.0) ÷ (0.0821 × 273) = 0.089 mol.'], answer: '0.089 mol' }
          ],
          [
            MC('easy', 'What is the value of R in L·atm/(mol·K)?', ['A) 8.314', 'B) 0.0821', 'C) 1.00', 'D) 22.4'], 'B) 0.0821', 'R = 0.0821 L·atm/(mol·K) when using atm and L.'),
            H('medium', 'What volume does 2.0 mol of gas occupy at STP?', '44.8 L', '2.0 mol × 22.4 L/mol = 44.8 L.'),
            H('hard', 'Find the pressure of 0.50 mol of gas in a 10.0 L container at 300 K.', '1.23 atm', 'P = nRT/V = 0.50 × 0.0821 × 300 / 10.0 = 1.23 atm.'),
            SA('medium', 'When does a real gas behave most like an ideal gas?', 'At high temperature and low pressure, where particles are far apart and attractions are negligible.', 'Real gases approach ideal behavior at high T and low P.')
          ]
        )
      ]),
      C('Solutions, Molarity & Dilutions', [
        S('Molarity & Concentration',
          [
            'Molarity is the number of moles of solute per liter of solution.',
            'A concentrated solution has a large amount of solute per liter, while a dilute solution has less.',
            'To find molarity, convert solute mass to moles and divide by the solution volume in liters.'
          ],
          [
            ['Molarity', 'Moles of solute per liter of solution, written M.'],
            ['Concentration', 'A measure of how much solute is dissolved in a given amount of solution.'],
            ['Stock solution', 'A concentrated solution used to prepare more dilute solutions.']
          ],
          [
            ['Molarity', 'M = n ÷ V', String.raw`M = \dfrac{n}{V}`, 'M = molarity in mol/L, n = moles of solute, V = volume in liters.'],
            ['Moles from Molarity', 'n = M × V', String.raw`n = M \times V`, 'Multiply molarity by liters to find moles.']
          ],
          [
            { title: 'Find Molarity', prompt: 'What is the molarity of a solution made with 0.50 mol NaCl in 2.0 L?', steps: ['Use M = n ÷ V.', 'M = 0.50 mol ÷ 2.0 L = 0.25 M.'], answer: '0.25 M' }
          ],
          [
            MC('easy', 'What are the units of molarity?', ['A) mol/L', 'B) g/L', 'C) L/mol', 'D) mol/kg'], 'A) mol/L', 'Molarity is moles of solute per liter of solution.'),
            H('medium', 'How many moles of solute are in 3.0 L of 0.20 M solution?', '0.60 mol', 'n = M × V = 0.20 × 3.0 = 0.60 mol.'),
            H('hard', 'What is the molarity if 11.7 g of NaCl (M = 58.5 g/mol) dissolves in 500 mL of solution?', '0.400 M', '11.7 ÷ 58.5 = 0.200 mol; 0.200 ÷ 0.500 L = 0.400 M.'),
            SA('medium', 'Describe how to prepare 1.0 L of 0.50 M NaCl solution.', 'Weigh 0.50 mol (29.3 g) NaCl, dissolve it in less than 1 L water, then add water to the 1.0 L mark in a volumetric flask.', 'Use a volumetric flask and bring to final volume.')
          ]
        ),
        S('Dilutions & Solubility',
          [
            'A dilution adds solvent to lower the concentration without changing the moles of solute.',
            'The dilution equation is M₁V₁ = M₂V₂.',
            'Like dissolves like: polar solutes dissolve in polar solvents and nonpolar solutes in nonpolar solvents.'
          ],
          [
            ['Dilution', 'The process of adding solvent to reduce the concentration of a solution.'],
            ['Solubility', 'The maximum amount of solute that dissolves in a given amount of solvent.'],
            ['Saturated solution', 'A solution that contains the maximum solute possible at that temperature.'],
            ['Miscible', 'Two liquids that dissolve completely in each other.']
          ],
          [
            ['Dilution Equation', 'M₁V₁ = M₂V₂', String.raw`M_1 V_1 = M_2 V_2`, 'Moles of solute stay constant during dilution.'],
            ['Dilution Volume', 'V₂ = (M₁V₁) ÷ M₂', String.raw`V_2 = \dfrac{M_1 V_1}{M_2}`, 'Find the final volume after dilution.']
          ],
          [
            { title: 'Dilute a Stock Solution', prompt: 'How much water must be added to 100 mL of 2.0 M HCl to make 0.50 M HCl?', steps: ['Use M₁V₁ = M₂V₂.', 'V₂ = (2.0 × 100) ÷ 0.50 = 400 mL.', 'Add water to bring total volume from 100 mL to 400 mL, so add 300 mL.'], answer: 'Add 300 mL water to reach 400 mL total.' }
          ],
          [
            MC('easy', 'What does the dilution equation M₁V₁ = M₂V₂ assume?', ['A) Moles of solute stay the same', 'B) Moles of solute increase', 'C) Volume is irrelevant', 'D) Solvent is removed'], 'A) Moles of solute stay the same', 'Adding solvent changes volume, not solute moles.'),
            H('medium', 'What is the final concentration when 50 mL of 4.0 M solution is diluted to 200 mL?', '1.0 M', 'M₂ = (4.0 × 50) ÷ 200 = 1.0 M.'),
            H('hard', 'How much 6.0 M stock is needed to make 250 mL of 0.50 M solution?', '20.8 mL', 'V₁ = (0.50 × 250) ÷ 6.0 = 20.8 mL.'),
            SA('medium', 'Why does gasoline not dissolve well in water?', 'Gasoline is nonpolar and water is polar, so like dissolves like prevents strong attractions.', 'Polar solvents do not dissolve nonpolar solutes.')
          ]
        )
      ]),
      C('Colligative Properties & Solubility Curves', [
        S('Colligative Properties',
          [
            'Colligative properties depend on the number of dissolved particles, not their identity.',
            'Dissolving a solute lowers the freezing point and raises the boiling point of a solvent.',
            'Electrolytes produce more particles per mole than nonelectrolytes, so they have a larger effect.'
          ],
          [
            ['Colligative property', 'A solution property that depends on the number of solute particles present.'],
            ['Freezing point depression', 'The lowering of a solvent’s freezing point when a solute is added.'],
            ['Boiling point elevation', 'The raising of a solvent’s boiling point when a solute is added.'],
            ['Electrolyte', 'A substance that dissociates into ions in water and conducts electricity.']
          ],
          [
            ['Freezing Point Depression', 'ΔTf = Kf × m × i', String.raw`\Delta T_f = K_f \times m \times i`, 'ΔTf = freezing point change, Kf = constant, m = molality, i = particles per formula unit.'],
            ['Boiling Point Elevation', 'ΔTb = Kb × m × i', String.raw`\Delta T_b = K_b \times m \times i`, 'ΔTb = boiling point change, Kb = constant, m = molality, i = van’t Hoff factor.']
          ],
          [
            { title: 'Compare Particle Count', prompt: 'Why does 1 M NaCl have a larger boiling point elevation than 1 M glucose?', steps: ['NaCl dissociates into 2 ions per formula unit (Na⁺ and Cl⁻).', 'Glucose stays as 1 particle, so NaCl gives about twice as many particles.'], answer: 'NaCl produces more particles in solution.' }
          ],
          [
            MC('easy', 'What does adding a solute do to the boiling point of water?', ['A) Raises it', 'B) Lowers it', 'C) Leaves it unchanged', 'D) Makes it freeze'], 'A) Raises it', 'Boiling point elevation raises the boiling point.'),
            H('medium', 'If 1 mol of glucose raises the boiling point by 0.51 °C, what rise does 1 mol of NaCl cause in the same solvent (i = 2)?', '1.02 °C', 'ΔT = Kb × m × i; 0.51 × 2 = 1.02 °C.'),
            H('hard', 'A 0.10 m solution of CaCl₂ has i = 3. If Kf = 1.86 °C/m, find the freezing point depression.', '0.558 °C', 'ΔTf = 1.86 × 0.10 × 3 = 0.558 °C.'),
            SA('medium', 'Are colligative properties affected by solute identity? Explain.', 'No, they depend only on the number of solute particles, not what the particles are.', 'Colligative means particle-count dependent.')
          ]
        ),
        S('Solubility Curves & Gas Solubility',
          [
            'A solubility curve shows how much solute dissolves in a given amount of water at different temperatures.',
            'Most solids become more soluble as temperature rises, while gases become less soluble.',
            'A solution above the curve is supersaturated and can crystallize when disturbed.'
          ],
          [
            ['Solubility curve', 'A graph showing solute solubility versus temperature.'],
            ['Unsaturated solution', 'A solution that can still dissolve more solute at that temperature.'],
            ['Supersaturated solution', 'An unstable solution that holds more solute than normally possible at that temperature.'],
            ['Henry’s law', 'The rule that gas solubility increases as pressure increases.']
          ],
          [
            ['Henry’s Law', 'S_gas = k × P_gas', String.raw`S_{\text{gas}} = k P_{\text{gas}}`, 'Dissolved gas concentration is proportional to the gas pressure above the liquid.']
          ],
          [
            { title: 'Predict Solubility', prompt: 'A saturated solution of KNO₃ is cooled from 60 °C to 20 °C. What happens?', steps: ['KNO₃ is less soluble at lower temperature.', 'Excess solute cannot stay dissolved and crystallizes out.'], answer: 'Solid KNO₃ crystallizes out.' }
          ],
          [
            MC('easy', 'As temperature rises, what usually happens to a gas’s solubility in water?', ['A) Increases', 'B) Decreases', 'C) Stays the same', 'D) Doubles'], 'B) Decreases', 'Gas solubility decreases as temperature rises.'),
            SA('hard', 'Why does a warm soda go flat faster than a cold soda?', 'Warming lowers gas solubility, so dissolved CO₂ escapes from the liquid more readily.', 'Gas solubility decreases as temperature rises.'),
            SA('medium', 'What is a supersaturated solution?', 'A solution that contains more solute than it normally should at that temperature and can crystallize when disturbed.', 'It is unstable and holds excess solute.')
          ]
        )
      ])
    ]
  }
];
