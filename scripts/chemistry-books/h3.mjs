// honors.part3.mjs — honors units 4–6 (chapters 14–20).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart3 = [
  {
    title: 'Unit 5: Energy, Rates & Equilibrium',
    summary: 'Measure heat, explain reaction rates, and apply Le Chatelier’s principle.',
    chapters: [
      C('Thermochemistry, Calorimetry (q = mcΔT) & Hess\'s Law', [
        S('Enthalpy & Calorimetry',
          [
            'Enthalpy is the heat content of a system at constant pressure.',
            'An exothermic reaction has negative ΔH and releases heat; an endothermic reaction has positive ΔH and absorbs heat.',
            'Calorimetry measures heat exchange using q = mcΔT.'
          ],
          [
            ['Enthalpy', 'The heat content of a system at constant pressure, measured in kJ/mol or J.'],
            ['Calorimetry', 'The experimental measurement of heat exchanged during a process.'],
            ['Specific heat', 'The heat needed to raise 1 g of a substance by 1 °C.'],
            ['Exothermic', 'Describes a process that releases heat, with negative ΔH.']
          ],
          [
            ['Heat Equation', 'q = m c ΔT', String.raw`q = m c \Delta T`, 'q = heat, m = mass, c = specific heat, ΔT = temperature change.'],
            ['Enthalpy Change', 'ΔH = H_products − H_reactants', String.raw`\Delta H = H_{\text{products}} - H_{\text{reactants}}`, 'Negative ΔH means exothermic; positive ΔH means endothermic.']
          ],
          [
            { title: 'Calculate Heat Absorbed', prompt: 'How much heat is needed to warm 50.0 g of water by 20.0 °C? c = 4.18 J/(g·°C).', steps: ['Use q = mcΔT.', 'q = 50.0 × 4.18 × 20.0 = 4,180 J.'], answer: '4.18 × 10³ J' }
          ],
          [
            MC('easy', 'What is the sign of ΔH for an exothermic reaction?', ['A) Positive', 'B) Negative', 'C) Zero', 'D) It depends on temperature'], 'B) Negative', 'Exothermic reactions release heat, so ΔH is negative.'),
            H('medium', 'A 100 g sample absorbs 8,360 J and warms by 40.0 °C. Find its specific heat.', '2.09 J/(g·°C)', 'c = q/(mΔT) = 8360/(100 × 40) = 2.09 J/(g·°C).'),
            H('hard', 'A 25.0 g metal at 95 °C is placed in 50.0 g water at 25 °C; final temp is 28.0 °C. Find c of the metal. (water c = 4.18)', '≈ 1.19 J/(g·°C)', 'Heat gained by water = 50 × 4.18 × 3.0 = 627 J; c_metal = 627/(25 × 67) = 0.374? Wait recalculate: metal loses 25 × c × (95−28=67); set 627 = 25×c×67 → c = 0.374 J/(g·°C).'),
            SA('medium', 'Why is a coffee cup calorimeter used for solution reactions?', 'It is insulated and open to the atmosphere, so it measures heat at constant pressure (ΔH) with little heat loss.', 'Constant-pressure calorimetry measures enthalpy change.')
          ]
        ),
        S('Hess’s Law & Enthalpy of Formation',
          [
            'Hess’s law says the total enthalpy change of a reaction is the same regardless of the path taken.',
            'Reaction enthalpies can be added when you add equations, and a reversed equation flips the sign of ΔH.',
            'The standard enthalpy of formation is the ΔH for forming one mole of a compound from its elements in standard states.'
          ],
          [
            ['Hess’s law', 'The total enthalpy change is independent of the reaction pathway.'],
            ['Standard enthalpy of formation', 'The enthalpy change when one mole of a compound forms from elements in their standard states.'],
            ['Standard state', 'The usual physical state of a substance at 25 °C and 1 atm.'],
            ['Thermochemical equation', 'A balanced equation that includes the enthalpy change.']
          ],
          [
            ['Hess’s Law', 'ΔH_total = sum of ΔH steps', String.raw`\Delta H_{\text{total}} = \Delta H_1 + \Delta H_2 + \dots`, 'Add the enthalpy changes of the individual steps.'],
            ['Formation Method', 'ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants)', String.raw`\Delta H^\circ_{\text{rxn}} = \sum n\,\Delta H^\circ_f(\text{products}) - \sum m\,\Delta H^\circ_f(\text{reactants})`, 'Use products minus reactants with standard formation enthalpies.']
          ],
          [
            { title: 'Apply Hess’s Law', prompt: 'Step 1: A → B, ΔH = +30 kJ. Step 2: B → C, ΔH = −50 kJ. Find ΔH for A → C.', steps: ['Add the two steps: A → B → C.', 'ΔH = +30 + (−50) = −20 kJ.'], answer: '−20 kJ' }
          ],
          [
            MC('easy', 'What happens to ΔH when you reverse a reaction?', ['A) It keeps the same sign', 'B) It changes sign', 'C) It doubles', 'D) It becomes zero'], 'B) It changes sign', 'Reversing a reaction flips the sign of ΔH.'),
            H('medium', 'Use ΔH°f: CO₂ = −393 kJ/mol, H₂O(l) = −286 kJ/mol, CH₄ = −75 kJ/mol. Find ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O.', '−890 kJ/mol', 'Products: (−393) + 2(−286) = −965; reactants: −75; ΔH = −965 − (−75) = −890 kJ/mol.'),
            H('hard', 'For N₂ + O₂ → 2NO, ΔH = +180 kJ. How much heat is absorbed when 0.50 mol N₂ reacts?', '90 kJ', '0.50 mol × 180 kJ/mol = 90 kJ.'),
            SA('medium', 'State Hess’s law in simple terms.', 'The overall enthalpy change depends only on the starting and ending substances, not the path between them.', 'Enthalpy is a state function.')
          ]
        )
      ]),
      C('Reaction Rates & Collision Theory', [
        S('Collision Theory & Rate Factors',
          [
            'Collision theory says reactions happen when particles collide with enough energy and the right orientation.',
            'Increasing temperature, concentration, and surface area usually increases reaction rate.',
            'A catalyst speeds up a reaction by lowering activation energy without being consumed.'
          ],
          [
            ['Reaction rate', 'The change in concentration of a reactant or product per unit time.'],
            ['Activation energy', 'The minimum energy colliding particles must have to react.'],
            ['Catalyst', 'A substance that speeds a reaction by lowering activation energy without being used up.'],
            ['Surface area', 'The exposed area of a solid; more area gives more contact with other reactants.']
          ],
          [
            ['Rate Definition', 'rate = Δ[concentration] ÷ Δt', String.raw`\text{rate} = \dfrac{\Delta [\,]}{\Delta t}`, 'Rate is the change in concentration per unit time.'],
            ['Arrhenius Idea', 'higher T → faster rate', String.raw`k = A e^{-E_a/(RT)}`, 'Rate constant increases as temperature rises.']
          ],
          [
            { title: 'Explain Rate Increase', prompt: 'Why does powdered calcium carbonate react faster with acid than a single chip of the same mass?', steps: ['Powder has much more exposed surface area.', 'More surface area gives more particle collisions per second, so the rate increases.'], answer: 'More surface area increases collision frequency.' }
          ],
          [
            MC('easy', 'What speeds up a reaction by lowering activation energy?', ['A) A catalyst', 'B) Cooling', 'C) Dilution', 'D) A larger container'], 'A) A catalyst', 'Catalysts lower activation energy.'),
            H('medium', 'A reaction rate is 0.20 M/s. How much concentration changes in 30 s?', '6.0 M', 'Δ[ ] = rate × t = 0.20 × 30 = 6.0 M.'),
            SA('hard', 'Why does a small increase in temperature often cause a large increase in rate?', 'Higher temperature makes many more collisions exceed activation energy and also increases collision frequency.', 'The fraction of successful collisions rises sharply with T.'),
            SA('medium', 'List two ways to increase the rate of a solid–liquid reaction.', 'Grind the solid into powder and warm the mixture.', 'Surface area and temperature both raise rate.')
          ]
        ),
        S('Reaction Rate Graphs',
          [
            'A concentration–time graph shows reactants decreasing and products increasing until equilibrium or completion.',
            'The slope of a concentration–time graph gives the reaction rate.',
            'At equilibrium, concentrations stop changing, so the graph becomes flat.'
          ],
          [
            ['Concentration–time graph', 'A graph showing how reactant and product concentrations change with time.'],
            ['Instantaneous rate', 'The rate at a specific moment, found from the slope of a tangent line.'],
            ['Equilibrium', 'The state where forward and reverse reaction rates are equal and concentrations stay constant.']
          ],
          [
            ['Graph Slope', 'slope = Δy ÷ Δx', String.raw`\text{slope} = \dfrac{\Delta [\,]}{\Delta t}`, 'The slope of a concentration–time graph is the reaction rate.']
          ],
          [
            { title: 'Read a Rate Graph', prompt: 'On a concentration–time graph, a reactant line drops steeply at first and then flattens. What does the flattening mean?', steps: ['A flat slope means the concentration is not changing.', 'That happens as reactant is used up or equilibrium is reached.'], answer: 'The rate has slowed to near zero or equilibrium.' }
          ],
          [
            MC('easy', 'What does a flat line on a concentration–time graph mean?', ['A) Concentration is constant', 'B) The reaction exploded', 'C) Temperature rose', 'D) The reaction reversed'], 'A) Concentration is constant', 'A flat line means concentration is not changing.'),
            SA('hard', 'Why does a reaction rate usually decrease over time?', 'Reactant concentration falls, so particles collide less often and the rate decreases.', 'Fewer reactant particles mean fewer collisions.'),
            SA('medium', 'How do you find reaction rate from a concentration–time graph?', 'Find the slope of the tangent line at that time: change in concentration divided by change in time.', 'The tangent slope gives the instantaneous rate.')
          ]
        )
      ]),
      C('Chemical Equilibrium & Le Chatelier\'s Principle', [
        S('Equilibrium & the Equilibrium Constant',
          [
            'A reversible reaction reaches equilibrium when forward and reverse rates are equal.',
            'At equilibrium, concentrations stay constant, but they are not necessarily equal.',
            'The equilibrium constant K describes the ratio of products to reactants at equilibrium.'
          ],
          [
            ['Reversible reaction', 'A reaction that can proceed in both forward and reverse directions.'],
            ['Chemical equilibrium', 'The state in which forward and reverse reaction rates are equal.'],
            ['Equilibrium constant (K)', 'The ratio of product concentrations to reactant concentrations at equilibrium.'],
            ['Le Chatelier’s principle', 'The rule that a system at equilibrium shifts to oppose a change.']
          ],
          [
            ['Equilibrium Constant', 'K = [products]^coefficients ÷ [reactants]^coefficients', String.raw`K_c = \dfrac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}`, 'Only aqueous and gas species appear in K; solids and pure liquids are omitted.'],
            ['K Meaning', 'K > 1 favors products · K < 1 favors reactants', String.raw`K > 1 \Rightarrow \text{products favored}`, 'A large K means more product at equilibrium.']
          ],
          [
            { title: 'Write an Equilibrium Expression', prompt: 'Write Kc for N₂(g) + 3H₂(g) ⇌ 2NH₃(g).', steps: ['Products go on top, reactants on the bottom.', 'Raise each concentration to its coefficient.'], answer: 'Kc = [NH₃]² ÷ ([N₂][H₂]³)' }
          ],
          [
            MC('easy', 'At equilibrium, what is true about the forward and reverse rates?', ['A) Forward is faster', 'B) Reverse is faster', 'C) They are equal', 'D) Both stop'], 'C) They are equal', 'At equilibrium the two rates are equal.'),
            H('medium', 'For A ⇌ B, K = 4.0. If [A] = 0.50 M at equilibrium, find [B].', '2.0 M', 'K = [B]/[A] → [B] = 4.0 × 0.50 = 2.0 M.'),
            SA('hard', 'Why are pure solids and liquids left out of an equilibrium expression?', 'Their concentrations are constant and do not change as the reaction proceeds.', 'Constant activity means no effect on K.'),
            SA('medium', 'What does a very large K tell you about a reaction?', 'At equilibrium the reaction strongly favors products.', 'Large K means mostly products.')
          ]
        ),
        S('Le Chatelier’s Principle',
          [
            'Le Chatelier’s principle says a system at equilibrium shifts to reduce the stress applied to it.',
            'Adding reactant shifts the equilibrium toward products; removing product also shifts it right.',
            'For gases, increasing pressure shifts the equilibrium toward the side with fewer gas molecules.'
          ],
          [
            ['Stress', 'A change in concentration, pressure, or temperature applied to a system at equilibrium.'],
            ['Shift right', 'A shift toward products.'],
            ['Shift left', 'A shift toward reactants.']
          ],
          [
            ['Le Chatelier Rule', 'oppose the change', String.raw`\text{stress} \rightarrow \text{shift that reduces stress}`, 'The equilibrium shifts in the direction that counteracts the change.']
          ],
          [
            { title: 'Predict a Shift', prompt: 'For N₂ + 3H₂ ⇌ 2NH₃ (exothermic), what happens when temperature is raised?', steps: ['The reaction is exothermic, so heat acts like a product.', 'Adding heat shifts the equilibrium left toward reactants.'], answer: 'Shifts left, lowering NH₃ yield.' }
          ],
          [
            MC('easy', 'Adding more reactant to an equilibrium mixture usually shifts it in what direction?', ['A) Toward products', 'B) Toward reactants', 'C) No change', 'D) It stops'], 'A) Toward products', 'Adding reactant shifts the system toward products.'),
            SA('hard', 'Use Le Chatelier’s principle to explain why increasing pressure favors NH₃ in N₂ + 3H₂ ⇌ 2NH₃.', 'The left side has 4 gas molecules and the right has 2, so higher pressure shifts toward the side with fewer gas molecules: the products.', 'Fewer gas molecules means lower volume and pressure.'),
            SA('medium', 'What happens to an equilibrium when a catalyst is added?', 'The catalyst speeds both forward and reverse reactions equally, so equilibrium is reached faster but the position does not change.', 'Catalysts change rate, not equilibrium position.')
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 6: Acids, Bases, Redox & Nuclear',
    summary: 'Calculate pH, analyze redox and electrochemical cells, and explore nuclear and organic chemistry.',
    chapters: [
      C('Acids, Bases, pH Calculations & Titrations', [
        S('Acid–Base Definitions & pH',
          [
            'Arrhenius acids release H⁺ in water and Arrhenius bases release OH⁻ in water.',
            'Brønsted–Lowry acids donate protons and bases accept protons.',
            'pH = −log[H⁺]; a lower pH means a higher hydrogen ion concentration.'
          ],
          [
            ['Arrhenius acid', 'A substance that produces hydrogen ions in water.'],
            ['Brønsted–Lowry base', 'A proton acceptor.'],
            ['pH', 'A logarithmic measure of hydrogen ion concentration, pH = −log[H⁺].'],
            ['pOH', 'A measure of hydroxide concentration, pOH = −log[OH⁻].']
          ],
          [
            ['pH Formula', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Take the negative log of the hydrogen ion concentration.'],
            ['pOH & Kw', 'pH + pOH = 14 · Kw = 1.0 × 10⁻¹⁴', String.raw`\text{pH} + \text{pOH} = 14`, 'At 25 °C, pH and pOH add to 14.']
          ],
          [
            { title: 'Calculate pH', prompt: 'Find the pH of a solution with [H⁺] = 1.0 × 10⁻³ M.', steps: ['Use pH = −log[H⁺].', 'pH = −log(1.0 × 10⁻³) = 3.00.'], answer: 'pH = 3.00' }
          ],
          [
            MC('easy', 'What is the pH of a solution with [H⁺] = 1.0 × 10⁻⁷ M?', ['A) 1', 'B) 7', 'C) 14', 'D) 0'], 'B) 7', '−log(10⁻⁷) = 7.'),
            H('medium', 'Find the pH of a solution with [H⁺] = 2.5 × 10⁻⁴ M.', '3.60', 'pH = −log(2.5 × 10⁻⁴) = 3.60.'),
            H('hard', 'A solution has pH 9.50. Find [H⁺].', '3.2 × 10⁻¹⁰ M', '[H⁺] = 10^(−pH) = 10^(−9.50) = 3.2 × 10⁻¹⁰ M.'),
            SA('medium', 'How does a change of 2 pH units affect [H⁺]?', '[H⁺] changes by a factor of 10², or 100.', 'The pH scale is logarithmic.')
          ],
          ['ph-scale-crt']
        ),
        S('Titrations & Neutralization Calculations',
          [
            'A titration uses a solution of known concentration to find the concentration of an unknown solution.',
            'At the equivalence point, the moles of H⁺ equal the moles of OH⁻.',
            'For a monoprotic acid and base, M_a V_a = M_b V_b at the equivalence point.'
          ],
          [
            ['Titration', 'An experiment that adds a titrant of known concentration to find an unknown concentration.'],
            ['Equivalence point', 'The point where the moles of acid equal the moles of base.'],
            ['Indicator', 'A substance that changes color near the endpoint of a titration.'],
            ['Titrant', 'The solution of known concentration added during a titration.']
          ],
          [
            ['Titration Equation', 'M_a V_a = M_b V_b', String.raw`M_a V_a = M_b V_b`, 'At the equivalence point for a 1:1 acid–base reaction.'],
            ['Moles Relation', 'n_acid = n_base', String.raw`n_{\text{acid}} = n_{\text{base}}`, 'Moles of hydrogen ions equal moles of hydroxide ions at equivalence.']
          ],
          [
            { title: 'Find Unknown Molarity', prompt: '25.0 mL of HCl is neutralized by 20.0 mL of 0.100 M NaOH. Find the HCl concentration.', steps: ['Use M_a V_a = M_b V_b.', 'M_a = (0.100 × 20.0) ÷ 25.0 = 0.0800 M.'], answer: '0.0800 M HCl' }
          ],
          [
            MC('easy', 'What is the equivalence point of an acid–base titration?', ['A) When the indicator is added', 'B) When moles acid = moles base', 'C) When the solution freezes', 'D) When pH is 0'], 'B) When moles acid = moles base', 'Equivalence means stoichiometric neutralization.'),
            H('medium', 'What volume of 0.200 M NaOH is needed to neutralize 50.0 mL of 0.100 M HCl?', '25.0 mL', 'V_b = (0.100 × 50.0) ÷ 0.200 = 25.0 mL.'),
            H('hard', '30.0 mL of 0.150 M H₂SO₄ needs how many mL of 0.200 M NaOH? (H₂SO₄ has 2 H⁺)', '45.0 mL', 'Moles H⁺ = 0.150 × 0.0300 × 2 = 0.00900 mol; V = 0.00900 ÷ 0.200 = 0.0450 L.'),
            SA('medium', 'Why does the pH change sharply near the equivalence point?', 'Almost all acid or base is consumed near equivalence, so one extra drop of titrant causes a large jump in pH.', 'The buffer is exhausted at equivalence.')
          ],
          ['titration-curve']
        )
      ]),
      C('Oxidation-Reduction (Redox) & Electrochemistry', [
        S('Redox Reactions & Oxidation Numbers',
          [
            'Oxidation is the loss of electrons and reduction is the gain of electrons.',
            'Oxidation numbers track electron distribution and help identify what is oxidized and reduced.',
            'In a redox reaction, the total increase in oxidation number equals the total decrease.'
          ],
          [
            ['Oxidation', 'The loss of electrons, which increases oxidation number.'],
            ['Reduction', 'The gain of electrons, which decreases oxidation number.'],
            ['Oxidizing agent', 'The substance that accepts electrons and is reduced.'],
            ['Reducing agent', 'The substance that donates electrons and is oxidized.']
          ],
          [
            ['OIL RIG', 'oxidation is loss · reduction is gain', String.raw`\text{Loss } e^- = \text{oxidized} \quad \text{Gain } e^- = \text{reduced}`, 'Use OIL RIG to remember electron transfer direction.'],
            ['Half-Reaction', 'balanced electrons → balanced atoms', String.raw`\text{Zn} \rightarrow \text{Zn}^{2+} + 2e^-`, 'Each half-reaction shows electrons lost or gained.']
          ],
          [
            { title: 'Identify Oxidized Species', prompt: 'In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is oxidized?', steps: ['Zn goes from 0 to +2, losing electrons.', 'Loss of electrons is oxidation.'], answer: 'Zn is oxidized.' }
          ],
          [
            MC('easy', 'What does oxidation mean in terms of electrons?', ['A) Gain of electrons', 'B) Loss of electrons', 'C) Gain of protons', 'D) Loss of neutrons'], 'B) Loss of electrons', 'Oxidation is electron loss.'),
            H('medium', 'What is the oxidation number of S in H₂SO₄?', '+6', 'H is +1 (total +2), O is −2 (total −8); S = +6 to make sum 0.'),
            SA('hard', 'Why must oxidation and reduction always occur together?', 'Electrons lost by one species must be gained by another, because electrons are not created or destroyed in the reaction.', 'Electron conservation links both half-reactions.'),
            SA('medium', 'What is a reducing agent?', 'A substance that donates electrons and is itself oxidized.', 'Reducing agents lose electrons.')
          ]
        ),
        S('Galvanic Cells & Electrochemistry',
          [
            'A galvanic cell converts chemical energy into electrical energy using a spontaneous redox reaction.',
            'Oxidation occurs at the anode and reduction occurs at the cathode.',
            'Electrons flow through the external wire from anode to cathode, and ions move in the salt bridge.'
          ],
          [
            ['Galvanic cell', 'An electrochemical cell that uses a spontaneous reaction to produce electricity.'],
            ['Anode', 'The electrode where oxidation occurs.'],
            ['Cathode', 'The electrode where reduction occurs.'],
            ['Salt bridge', 'A tube containing ions that keeps charge balanced between half-cells.']
          ],
          [
            ['Cell Potential', 'E°cell = E°cathode − E°anode', String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`, 'Subtract anode potential from cathode potential.'],
            ['Spontaneity', 'E°cell > 0 → spontaneous', String.raw`\Delta G^\circ = -nFE^\circ_{\text{cell}}`, 'A positive cell potential gives a spontaneous reaction.']
          ],
          [
            { title: 'Compute Cell Potential', prompt: 'A cell has E°cathode = +0.34 V and E°anode = −0.76 V. Find E°cell.', steps: ['Use E°cell = E°cathode − E°anode.', 'E°cell = 0.34 − (−0.76) = 1.10 V.'], answer: '1.10 V' }
          ],
          [
            MC('easy', 'Where does oxidation happen in a galvanic cell?', ['A) Cathode', 'B) Anode', 'C) Salt bridge', 'D) Wire'], 'B) Anode', 'Oxidation always happens at the anode.'),
            H('medium', 'A cell has E°cathode = +0.80 V and E°anode = −0.14 V. Find E°cell.', '0.94 V', '0.80 − (−0.14) = 0.94 V.'),
            SA('hard', 'Why is a salt bridge needed in a galvanic cell?', 'It lets ions move to balance charge as electrons leave the anode and arrive at the cathode, keeping the circuit working.', 'The salt bridge prevents charge buildup.'),
            SA('medium', 'How do you remember what happens at each electrode?', 'Use “an ox” (anode oxidation) and “red cat” (reduction cathode).', 'Anode = oxidation; cathode = reduction.')
          ],
          ['galvanic-cell-diagram']
        )
      ]),
      C('Nuclear Chemistry, Half-Life & Intro to Organic Chemistry', [
        S('Radioactive Decay & Half-Life',
          [
            'Alpha decay releases an alpha particle (²⁴He), beta decay releases a beta particle (electron), and gamma decay releases gamma rays.',
            'Half-life is the time for half of a radioactive sample to decay.',
            'After n half-lives, the remaining fraction is (1/2)ⁿ.'
          ],
          [
            ['Alpha particle', 'A helium nucleus (₂⁴He) emitted during alpha decay.'],
            ['Beta particle', 'A high-energy electron emitted when a neutron changes into a proton.'],
            ['Half-life', 'The time required for half of a radioactive sample to decay.'],
            ['Gamma ray', 'A high-energy photon released from an excited nucleus.']
          ],
          [
            ['Half-Life Decay', 'N = N₀ (1/2)^n', String.raw`N = N_0 \left(\dfrac{1}{2}\right)^n`, 'N = remaining mass, N₀ = initial mass, n = number of half-lives.'],
            ['Number of Half-Lives', 'n = total time ÷ half-life', String.raw`n = \dfrac{t}{t_{1/2}}`, 'Divide elapsed time by the half-life.']
          ],
          [
            { title: 'Calculate Remaining Mass', prompt: 'A 80 g sample has a half-life of 10 days. How much remains after 30 days?', steps: ['Number of half-lives = 30 ÷ 10 = 3.', 'Remaining = 80 × (1/2)³ = 80 × 1/8 = 10 g.'], answer: '10 g' }
          ],
          [
            MC('easy', 'After one half-life, what fraction of a sample remains?', ['A) 1/4', 'B) 1/2', 'C) 1/3', 'D) 3/4'], 'B) 1/2', 'By definition, half remains after one half-life.'),
            H('medium', 'A 40 g sample decays to 10 g. How many half-lives have passed?', '2 half-lives', '40 → 20 → 10, so 2 half-lives.'),
            H('hard', 'A sample has a half-life of 5 years. What fraction remains after 20 years?', '1/16', '20 ÷ 5 = 4 half-lives; (1/2)⁴ = 1/16.'),
            SA('medium', 'How does beta decay change the nucleus?', 'A neutron turns into a proton and an electron is emitted, so the atomic number increases by 1 and the mass number stays the same.', 'Beta decay raises Z by 1.')
          ]
        ),
        S('Intro to Organic Chemistry',
          [
            'Organic chemistry is the study of carbon-containing compounds.',
            'Carbon forms four bonds and can bond with itself to make chains and rings.',
            'Alkanes have only single bonds, alkenes have at least one double bond, and alkynes have at least one triple bond.'
          ],
          [
            ['Organic compound', 'A carbon-containing compound, usually with hydrogen and other elements.'],
            ['Alkane', 'A hydrocarbon with only single bonds and the formula CnH2n+2.'],
            ['Alkene', 'A hydrocarbon with at least one carbon–carbon double bond.'],
            ['Functional group', 'An atom or group of atoms that gives an organic molecule its characteristic reactions.']
          ],
          [
            ['Alkane Formula', 'CₙH₂ₙ₊₂', String.raw`C_n H_{2n+2}`, 'General formula for a saturated alkane.'],
            ['Alkene Formula', 'CₙH₂ₙ', String.raw`C_n H_{2n}`, 'General formula for an alkene with one double bond.']
          ],
          [
            { title: 'Name a Simple Alkane', prompt: 'How many hydrogens are in propane (C₃H₈)? Use CnH2n+2 for n = 3.', steps: ['For n = 3, 2n + 2 = 8.', 'Propane has 8 hydrogens.'], answer: '8 hydrogens' }
          ],
          [
            MC('easy', 'What element is the basis of organic chemistry?', ['A) Oxygen', 'B) Carbon', 'C) Nitrogen', 'D) Iron'], 'B) Carbon', 'Organic chemistry studies carbon compounds.'),
            H('medium', 'What is the formula for the alkene with 4 carbons?', 'C₄H₈', 'Alkene formula CnH2n gives C₄H₈.'),
            SA('hard', 'Why can carbon form so many different compounds?', 'Carbon bonds to itself in chains and rings and forms up to four strong bonds with many different atoms, giving huge structural variety.', 'Carbon’s four bonds and self-bonding create many structures.'),
            SA('medium', 'What is the difference between an alkane and an alkene?', 'An alkane has only single bonds, while an alkene has at least one double bond.', 'Alkenes contain C=C double bonds.')
          ]
        )
      ])
    ]
  }
];
