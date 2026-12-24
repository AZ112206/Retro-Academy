// advanced.part3.mjs — advanced units 3–4 (chapters 10–14).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });
const FRQ = (d, p, a, s) => ({ d, t: 'frq', p, a, s });

export const unitsPart3 = [
  {
    title: 'Unit 3: Mechanisms, Energy & Equilibrium',
    summary: 'Use mechanisms, thermodynamics, equilibrium, Ksp, and weak acid-base equilibria.',
    chapters: [
      C('Reaction Mechanisms, Activation Energy & Catalysis', [
        S('Reaction Mechanisms & Rate-Determining Step',
          [
            'A reaction mechanism is the sequence of elementary steps that makes up an overall reaction.',
            'The rate-determining step is the slowest step and controls the overall reaction rate.',
            'Intermediates are produced and consumed within the mechanism, while catalysts are consumed and regenerated.'
          ],
          [
            ['Reaction mechanism', 'The step-by-step sequence of elementary reactions that forms the overall reaction.'],
            ['Elementary step', 'A single step in a reaction mechanism that occurs in one molecular event.'],
            ['Rate-determining step', 'The slowest elementary step that limits the overall reaction rate.'],
            ['Intermediate', 'A species formed and then consumed during a reaction mechanism.'],
            ['Catalyst', 'A substance that speeds a reaction by providing a lower-energy pathway and is regenerated.']
          ],
          [
            ['Rate Law from Mechanism', 'rate depends on slow step reactants', String.raw`\text{slow } A + B \rightarrow \text{products} \Rightarrow \text{rate} = k[A][B]`, 'The slow step sets the rate law.'],
            ['Arrhenius Equation', 'k = A e^(−Ea/RT)', String.raw`k = A e^{-E_a/(RT)}`, 'Rate constant depends on activation energy, temperature, and frequency factor.']
          ],
          [
            { title: 'Find the Rate Law from a Mechanism', prompt: 'Mechanism: NO₂ + CO → NO + CO₂ (slow). What is the rate law?', steps: ['The slow step is the only step, so it controls the rate.', 'Rate law uses its reactants: rate = k[NO₂][CO].'], answer: 'rate = k[NO₂][CO]' },
            { title: 'Identify an Intermediate', prompt: 'Step 1: O₃ → O₂ + O (slow). Step 2: O + O₃ → 2O₂ (fast). Which species is an intermediate?', steps: ['O is produced in step 1 and consumed in step 2.', 'A species formed then consumed is an intermediate.'], answer: 'O' }
          ],
          [
            MC('easy', 'Which step controls the overall rate of a mechanism?', ['A) Fastest step', 'B) Slowest step', 'C) First step always', 'D) Last step always'], 'B) Slowest step', 'The slowest step is rate-determining.'),
            MC('medium', 'How does a catalyst increase reaction rate?', ['A) Raises activation energy', 'B) Lowers activation energy', 'C) Changes products', 'D) Increases temperature'], 'B) Lowers activation energy', 'Catalysts provide a lower-energy pathway.'),
            H('hard', 'Using k = A e^(−Ea/RT), how does doubling temperature affect k if Ea is large?', 'k increases sharply because the exponential term becomes much larger', 'Higher T makes e^(−Ea/RT) much larger, so k rises strongly.'),
            FRQ('hard', 'FRQ — Conceptual Analysis: Explain how a catalyst increases reaction rate without changing the equilibrium constant or ΔH.', 'A catalyst provides an alternative pathway with lower activation energy, so a larger fraction of collisions succeeds and both forward and reverse rates increase. The initial and final states are unchanged, so ΔH and the equilibrium constant do not change; equilibrium is reached faster.', 'Mention lower Ea, faster forward and reverse rates, unchanged ΔH and K.'),
            SA('medium', 'Why does the rate-determining step set the overall rate law?', 'The slowest step acts as a bottleneck, so the overall rate cannot be faster than that step.', 'Slow step limits the whole reaction.')
          ]
        ),
        S('Energy Profiles & Catalysis',
          [
            'An energy profile graph shows reactant energy, transition state, and product energy along the reaction coordinate.',
            'The activation energy is the difference between reactant energy and transition-state energy.',
            'A catalyst lowers the activation energy but does not change the enthalpy change of the reaction.'
          ],
          [
            ['Transition state', 'The highest-energy arrangement of atoms along the reaction pathway.'],
            ['Activation energy (Ea)', 'The energy barrier between reactants and the transition state.'],
            ['Catalytic pathway', 'An alternative reaction path with lower activation energy.'],
            ['Homogeneous catalyst', 'A catalyst in the same phase as the reactants.'],
            ['Heterogeneous catalyst', 'A catalyst in a different phase from the reactants.']
          ],
          [
            ['Arrhenius Equation', 'ln k = ln A − Ea/RT', String.raw`\ln k = \ln A - \dfrac{E_a}{RT}`, 'A plot of ln k vs 1/T gives slope −Ea/R.'],
            ['Enthalpy Change', 'ΔH = H_products − H_reactants', String.raw`\Delta H = H_{\text{products}} - H_{\text{reactants}}`, 'ΔH is independent of the catalyst.']
          ],
          [
            { title: 'Read an Energy Profile', prompt: 'Reactants are at 40 kJ, the transition state is at 120 kJ, and products are at 20 kJ. Find Ea and ΔH.', steps: ['Ea = transition state − reactants = 120 − 40 = 80 kJ.', 'ΔH = products − reactants = 20 − 40 = −20 kJ.'], answer: 'Ea = 80 kJ; ΔH = −20 kJ' },
            { title: 'Explain Catalyst Effect on Ea', prompt: 'A catalyst lowers the transition state from 120 kJ to 90 kJ while reactants are at 40 kJ. Find the new Ea.', steps: ['Activation energy equals the transition-state energy minus the reactant energy.', 'New Ea = 90 − 40 = 50 kJ.'], answer: '50 kJ' }
          ],
          [
            MC('easy', 'What does a catalyst change on an energy profile?', ['A) Reactant energy', 'B) Product energy', 'C) Activation energy', 'D) ΔH'], 'C) Activation energy', 'A catalyst lowers the activation energy barrier.'),
            MC('medium', 'On an energy profile, what is at the peak?', ['A) Products', 'B) Reactants', 'C) Transition state', 'D) Catalyst'], 'C) Transition state', 'The peak is the transition state.'),
            H('hard', 'If Ea decreases from 75 kJ to 50 kJ, does the reaction become more or less exothermic?', 'Neither; ΔH does not change', 'The initial and final energies are the same, so only the barrier changes.'),
            SA('medium', 'What is a heterogeneous catalyst?', 'A catalyst that is in a different phase from the reactants, such as a solid metal surface with gaseous reactants.', 'Different phase = heterogeneous.')
          ]
        )
      ]),
      C('Thermodynamics: Enthalpy, Calorimetry & Hess\'s Law', [
        S('Enthalpy & Calorimetry',
          [
            'Enthalpy change at constant pressure equals the heat absorbed or released: q = ΔH.',
            'Calorimetry uses q = mcΔT for the surroundings and q_reaction = −q_surroundings.',
            'Bomb calorimetry measures heat of combustion at constant volume.'
          ],
          [
            ['Enthalpy', 'The heat content of a system at constant pressure.'],
            ['Calorimetry', 'The measurement of heat exchanged during a chemical or physical process.'],
            ['Bomb calorimeter', 'A constant-volume calorimeter used to measure heats of combustion.'],
            ['Standard enthalpy of formation', 'The enthalpy change when one mole of a compound forms from elements in standard states.'],
            ['Specific heat', 'The heat needed to raise 1 g of a substance by 1 °C.']
          ],
          [
            ['Calorimetry', 'q = m c ΔT', String.raw`q = mc\Delta T`, 'q = heat, m = mass, c = specific heat, ΔT = temperature change.'],
            ['Reaction Heat', 'q_reaction = −q_surroundings', String.raw`q_{\text{rxn}} = -q_{\text{surroundings}}`, 'Heat gained by surroundings is lost by the reaction.'],
            ['Molar Enthalpy', 'ΔH = q ÷ n', String.raw`\Delta H = \dfrac{q}{n}`, 'Divide heat by moles to get molar enthalpy change.']
          ],
          [
            { title: 'Calculate Molar Enthalpy', prompt: 'A reaction releases 4.18 kJ when 0.050 mol reacts. Find ΔH per mole.', steps: ['q = −4.18 kJ (released).', 'ΔH = q ÷ n = −4.18 ÷ 0.050 = −83.6 kJ/mol.'], answer: '−83.6 kJ/mol' },
            { title: 'Calorimeter Temperature Change', prompt: 'A 200 g water sample absorbs 2,090 J. Find ΔT. c = 4.18 J/(g·°C).', steps: ['Use q = mcΔT.', 'ΔT = q ÷ (mc) = 2090 ÷ (200 × 4.18) = 2.50 °C.'], answer: '2.50 °C' }
          ],
          [
            MC('easy', 'What does q equal at constant pressure?', ['A) ΔH', 'B) ΔS', 'C) ΔG', 'D) T'], 'A) ΔH', 'At constant pressure, heat equals enthalpy change.'),
            MC('medium', 'In an exothermic reaction, what happens to the surroundings?', ['A) They cool', 'B) They warm', 'C) They freeze', 'D) They stay the same'], 'B) They warm', 'Released heat warms the surroundings.'),
            H('hard', 'A 5.00 g sample burns and raises 500 g of water by 8.00 °C. Find heat released in kJ. c = 4.18 J/(g·°C).', '16.7 kJ', 'q = 500 × 4.18 × 8.00 = 16,720 J = 16.7 kJ.'),
            FRQ('hard', 'FRQ — Experimental Design: Describe how to determine the enthalpy of neutralization of HCl and NaOH with a coffee-cup calorimeter.', 'Measure equal volumes of known concentrations, record initial temperatures, mix in the insulated calorimeter, and record the maximum temperature. Assume density and specific heat of water, calculate q = mcΔT for the solution, divide by moles of water formed, and account for heat loss by using the maximum temperature or extrapolating.', 'Include temperature measurement, mixing, q = mcΔT, moles, and heat-loss control.'),
            SA('medium', 'Why is q negative for an exothermic reaction?', 'The system loses heat, so its enthalpy change is negative by convention.', 'Heat released gives negative ΔH.')
          ]
        ),
        S('Hess’s Law & Enthalpy Calculations',
          [
            'Hess’s law lets you add known reaction enthalpies to find an unknown one.',
            'Flipping an equation reverses the sign of ΔH, and multiplying an equation multiplies ΔH.',
            'Using standard enthalpies of formation: ΔH°rxn = ΣΔH°f products − ΣΔH°f reactants.'
          ],
          [
            ['Hess’s law', 'The total enthalpy change of a reaction is independent of the pathway.'],
            ['Standard enthalpy of reaction', 'The enthalpy change for a reaction at standard conditions.'],
            ['State function', 'A property that depends only on the current state, not the path taken.'],
            ['Formation reaction', 'A reaction that forms one mole of a compound from its elements in standard states.']
          ],
          [
            ['Hess’s Law', 'ΔH_total = sum of step enthalpies', String.raw`\Delta H_{\text{total}} = \Delta H_1 + \Delta H_2 + \dots`, 'Add step enthalpies with signs adjusted for reversals.'],
            ['Formation Method', 'ΔH°rxn = Σ n ΔH°f(products) − Σ m ΔH°f(reactants)', String.raw`\Delta H^\circ_{\text{rxn}} = \sum n\Delta H^\circ_f(\text{products}) - \sum m\Delta H^\circ_f(\text{reactants})`, 'Use product minus reactant formation enthalpies.'],
            ['Reversal Rule', 'reverse reaction → change sign of ΔH', String.raw`\Delta H_{\text{reverse}} = -\Delta H_{\text{forward}}`, 'Reversing a reaction flips the sign of ΔH.']
          ],
          [
            { title: 'Combine Two Steps', prompt: 'Step 1: C + O₂ → CO₂, ΔH = −393 kJ. Step 2: CO + ½O₂ → CO₂, ΔH = −283 kJ. Find ΔH for C + ½O₂ → CO.', steps: ['Reverse step 2: CO₂ → CO + ½O₂, ΔH = +283 kJ.', 'Add step 1 and reversed step 2: C + ½O₂ → CO.', 'ΔH = −393 + 283 = −110 kJ.'], answer: '−110 kJ' },
            { title: 'Use Formation Enthalpies', prompt: 'Use ΔH°f: CH₄ = −75, CO₂ = −393, H₂O = −286 kJ/mol. Find ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O.', steps: ['Products: −393 + 2(−286) = −965 kJ.', 'Reactants: −75 kJ.', 'ΔH = −965 − (−75) = −890 kJ.'], answer: '−890 kJ/mol' }
          ],
          [
            MC('easy', 'What happens to ΔH when an equation is reversed?', ['A) It stays the same', 'B) Its sign changes', 'C) It doubles', 'D) It becomes zero'], 'B) Its sign changes', 'Reversing flips the sign of ΔH.'),
            MC('medium', 'What is Hess’s law based on?', ['A) Enthalpy is a state function', 'B) Mass is conserved only in gases', 'C) Rate laws', 'D) Entropy is zero'], 'A) Enthalpy is a state function', 'State-function behavior makes path irrelevant.'),
            H('hard', 'Why is ΔH°f of an element in its standard state equal to zero?', 'It is defined as the reference state by convention, so forming an element from itself has zero enthalpy change.', 'Elements in standard states define the zero reference.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: Use Hess’s law to calculate ΔH for 2C(s) + H₂(g) → C₂H₂(g) given combustion data for C₂H₂ and H₂.', 'Use the combustion of C₂H₂ (ΔH = −1300 kJ) and H₂ (ΔH = −286 kJ) plus formation of CO₂ and H₂O; reverse and scale equations so intermediates cancel, then add enthalpies. For C₂H₂: C₂H₂ + 5/2 O₂ → 2CO₂ + H₂O, ΔH = −1300 kJ; reverse it: ΔH = +1300 kJ. For 2C + O₂ → 2CO₂ and H₂ + ½O₂ → H₂O, combine and subtract to isolate 2C + H₂ → C₂H₂, giving ΔH ≈ +227 kJ.', 'Show equation manipulation with signs and the final sum.'),
            SA('medium', 'When using formation enthalpies, why are pure elements omitted?', 'Their standard formation enthalpy is zero by definition.', 'Elements in standard state have ΔH°f = 0.')
          ]
        )
      ]),
      C('Equilibrium Constants (Kc, Kp), Reaction Quotient (Q) & ICE Tables', [
        S('Equilibrium Constant & Reaction Quotient',
          [
            'The equilibrium constant K expresses the ratio of product concentrations to reactant concentrations at equilibrium.',
            'The reaction quotient Q uses the same expression as K but with current, non-equilibrium concentrations.',
            'If Q < K, the reaction shifts right; if Q > K, it shifts left; if Q = K, the system is at equilibrium.'
          ],
          [
            ['Equilibrium constant', 'The ratio of product to reactant concentrations at equilibrium.'],
            ['Reaction quotient (Q)', 'The same ratio as K but calculated at any moment.'],
            ['Kc', 'An equilibrium constant expressed in terms of molar concentrations.'],
            ['Kp', 'An equilibrium constant expressed in terms of partial pressures.'],
            ['Homogeneous equilibrium', 'An equilibrium in which all reactants and products are in the same phase.']
          ],
          [
            ['Kc Expression', 'Kc = [products]^coefficients ÷ [reactants]^coefficients', String.raw`K_c = \dfrac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}`, 'Pure solids and liquids are omitted.'],
            ['Q vs K', 'Q < K shifts right · Q > K shifts left', String.raw`Q < K \Rightarrow \text{forward shift}`, 'Compare Q to K to predict direction.'],
            ['Kp and Kc', 'Kp = Kc(RT)^Δn', String.raw`K_p = K_c(RT)^{\Delta n}`, 'Δn = moles gas products − moles gas reactants.']
          ],
          [
            { title: 'Write K and Q', prompt: 'For N₂O₄(g) ⇌ 2NO₂(g), write Kc and Q.', steps: ['Products go over reactants, raised to coefficients.', 'Kc = [NO₂]² ÷ [N₂O₄]; Q uses the same expression with current concentrations.'], answer: 'K = [NO₂]² / [N₂O₄]' },
            { title: 'Predict Direction from Q', prompt: 'At some moment, Q = 0.50 and K = 2.0. Which way does the reaction shift?', steps: ['Q < K, so the forward reaction is favored.', 'The system shifts right toward products.'], answer: 'Shifts right toward products.' }
          ],
          [
            MC('easy', 'What does Q = K mean?', ['A) The system is at equilibrium', 'B) The reaction went backward', 'C) No reaction can happen', 'D) K is zero'], 'A) The system is at equilibrium', 'Equal Q and K means the system is at equilibrium.'),
            MC('medium', 'What happens when Q > K?', ['A) Shifts right', 'B) Shifts left', 'C) At equilibrium', 'D) K increases'], 'B) Shifts left', 'Too many products cause a reverse shift.'),
            H('hard', 'For H₂ + I₂ ⇌ 2HI, Kc = 50 at a certain temperature. If [H₂] = 0.10 M, [I₂] = 0.10 M, and [HI] = 0.50 M, find Q and the shift.', 'Q = 25; shifts right', 'Q = [HI]²/([H₂][I₂]) = 0.25/0.01 = 25; Q < K, so shifts right.'),
            SA('medium', 'Why are pure solids and liquids omitted from K expressions?', 'Their concentrations remain constant, so they do not affect the equilibrium ratio.', 'Constant concentration = no effect on K.')
          ]
        ),
        S('ICE Tables & Equilibrium Calculations',
          [
            'An ICE table organizes Initial, Change, and Equilibrium amounts for equilibrium calculations.',
            'The change row uses the stoichiometric ratio from the balanced equation.',
            'Substitute equilibrium expressions into K and solve for the unknown change x.'
          ],
          [
            ['ICE table', 'A table that tracks initial, change, and equilibrium concentrations or pressures.'],
            ['Change row', 'The amount each species gains or loses as the reaction shifts to equilibrium.'],
            ['Equilibrium expression', 'The mathematical expression for K in terms of concentrations or pressures.'],
            ['Perfect square shortcut', 'A simplification used when the equilibrium expression factors into a perfect square.']
          ],
          [
            ['ICE Setup', 'equilibrium = initial + change', String.raw`[\text{eq}] = [\text{initial}] + \Delta`, 'Change is positive for products and negative for reactants.'],
            ['K Substitution', 'plug equilibrium row into K', String.raw`K_c = \dfrac{[\text{products}]_{\text{eq}}^c}{[\text{reactants}]_{\text{eq}}^a}`, 'Use equilibrium expressions from the ICE table.']
          ],
          [
            { title: 'Solve a Simple ICE Table', prompt: 'For A ⇌ B, K = 4.0, initial [A] = 1.0 M and [B] = 0. Find equilibrium concentrations.', steps: ['Let change in A be −x and in B be +x.', 'Equilibrium: [A] = 1.0 − x, [B] = x.', 'K = x/(1.0 − x) = 4.0 → x = 0.80 M.', 'Equilibrium: [A] = 0.20 M, [B] = 0.80 M.'], answer: '[A] = 0.20 M, [B] = 0.80 M' },
            { title: 'Set Up an ICE Table', prompt: 'For 2SO₂ + O₂ ⇌ 2SO₃, initial [SO₂] = 0.20 M, [O₂] = 0.10 M. Write the equilibrium row using change x.', steps: ['SO₂ changes by −2x, O₂ by −x, SO₃ by +2x.', 'Equilibrium: [SO₂] = 0.20 − 2x, [O₂] = 0.10 − x, [SO₃] = 2x.'], answer: '[SO₂] = 0.20 − 2x, [O₂] = 0.10 − x, [SO₃] = 2x' }
          ],
          [
            MC('easy', 'What does the I in ICE table stand for?', ['A) Initial', 'B) Ionic', 'C) Ideal', 'D) Indicator'], 'A) Initial', 'I stands for initial concentration.'),
            MC('medium', 'In an ICE table, products that start at zero change by what sign?', ['A) Negative', 'B) Positive', 'C) Zero', 'D) Variable'], 'B) Positive', 'Products increase by +x when the reaction shifts right.'),
            H('hard', 'For A ⇌ 2B, K = 0.25, initial [A] = 0.50 M. Find [B] at equilibrium.', '≈ 0.31 M', 'Let [B] = 2x, [A] = 0.50 − x; 0.25 = (2x)²/(0.50 − x) → 4x² = 0.25(0.50 − x); solving gives x ≈ 0.155 and [B] ≈ 0.31 M.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: For N₂O₄ ⇌ 2NO₂, Kp = 0.15 atm at 298 K and initial P(N₂O₄) = 0.50 atm. Find equilibrium pressures.', 'Let change be −x for N₂O₄ and +2x for NO₂. Kp = (2x)²/(0.50 − x) = 0.15 → 4x² + 0.15x − 0.075 = 0. Solving gives x ≈ 0.120. Equilibrium: P(N₂O₄) ≈ 0.38 atm and P(NO₂) ≈ 0.24 atm.', 'Set up the ICE table, use Kp, solve the quadratic, and report both pressures.'),
            SA('medium', 'Why might a calculated x be rejected?', 'If x would make an equilibrium concentration negative, it is physically impossible and must be rejected.', 'Negative concentrations are not allowed.')
          ]
        )
      ]),
      C('Solubility Equilibria (Ksp) & Common Ion Effect', [
        S('Solubility Product Ksp',
          [
            'Ksp is the equilibrium constant for the dissolution of a slightly soluble ionic solid.',
            'For a salt MₐX_b, Ksp = [M]^a[X]^b at saturation.',
            'Molar solubility is the moles of salt that dissolve per liter of solution.'
          ],
          [
            ['Solubility product (Ksp)', 'The equilibrium constant for dissolving a sparingly soluble ionic compound.'],
            ['Molar solubility', 'Moles of solute that dissolve per liter of saturated solution.'],
            ['Saturated solution', 'A solution in equilibrium with undissolved solid.'],
            ['Precipitation', 'The formation of solid when ions exceed the solubility limit.'],
            ['Common ion', 'An ion already present in solution that reduces the solubility of a salt.']
          ],
          [
            ['Ksp General', 'Ksp = [cation]^a[anion]^b', String.raw`K_{sp} = [\text{M}^{m+}]^a[\text{X}^{n-}]^b`, 'Products of ion concentrations raised to their coefficients.'],
            ['Solubility Relation', 'Ksp = (a s)^a (b s)^b', String.raw`K_{sp} = (as)^a(bs)^b`, 's = molar solubility of the salt.'],
            ['Qsp Test', 'Qsp > Ksp → precipitate', String.raw`Q_{sp} > K_{sp} \Rightarrow \text{precipitate forms}`, 'Compare the ion product to Ksp.'],
          ],
          [
            { title: 'Find Ksp from Solubility', prompt: 'The molar solubility of AgCl is 1.3 × 10⁻⁵ M. Find Ksp.', steps: ['AgCl(s) ⇌ Ag⁺ + Cl⁻, so both ions equal s.', 'Ksp = s² = (1.3 × 10⁻⁵)².', 'Ksp ≈ 1.7 × 10⁻¹⁰.'], answer: 'Ksp ≈ 1.7 × 10⁻¹⁰' },
            { title: 'Find Molar Solubility', prompt: 'For BaSO₄, Ksp = 1.1 × 10⁻¹⁰. Find its molar solubility.', steps: ['Let s = solubility; Ksp = s².', 's = √(1.1 × 10⁻¹⁰) ≈ 1.0 × 10⁻⁵ M.'], answer: '1.0 × 10⁻⁵ M' }
          ],
          [
            MC('easy', 'What does Ksp describe?', ['A) Acid strength', 'B) Solubility of a slightly soluble salt', 'C) Gas pressure', 'D) Reaction rate'], 'B) Solubility of a slightly soluble salt', 'Ksp is the solubility product constant.'),
            MC('medium', 'What happens if Qsp > Ksp?', ['A) Precipitate forms', 'B) Precipitate dissolves', 'C) Nothing', 'D) Ksp changes'], 'A) Precipitate forms', 'Excess ions precipitate until Qsp equals Ksp.'),
            H('hard', 'The Ksp of CaF₂ is 3.9 × 10⁻¹¹. Find its molar solubility.', '2.1 × 10⁻⁴ M', 'Ksp = 4s³ → s = (3.9 × 10⁻¹¹/4)^(1/3) ≈ 2.1 × 10⁻⁴ M.'),
            SA('medium', 'Why does Ksp have no units in many tables?', 'By convention Ksp is treated as a dimensionless ratio of standard concentrations, so units are omitted.', 'Equilibrium constants are often reported dimensionless.')
          ]
        ),
        S('Common Ion Effect & Selective Precipitation',
          [
            'The common ion effect lowers solubility when an ion already present shifts dissolution back toward solid.',
            'Selective precipitation separates ions by adding a reagent that precipitates one ion before another.',
            'Le Chatelier’s principle explains both effects by shifting the dissolution equilibrium.'
          ],
          [
            ['Common ion effect', 'The decrease in solubility caused by adding an ion already in the dissolution equilibrium.'],
            ['Selective precipitation', 'Separating ions by precipitating one while others remain dissolved.'],
            ['Ion product (Qsp)', 'The product of ion concentrations used to test for precipitation.'],
            ['Fractional precipitation', 'A technique that separates ions by stepwise precipitation.']
          ],
          [
            ['Common Ion Shift', 'added ion shifts left → lower solubility', String.raw`\text{add common ion} \Rightarrow \text{solubility} \downarrow`, 'Le Chatelier’s principle predicts lower solubility.'],
            ['Qsp Comparison', 'Qsp < Ksp → unsaturated · Qsp > Ksp → supersaturated', String.raw`Q_{sp} > K_{sp} \Rightarrow \text{solid forms}`, 'Compare Qsp with Ksp to predict precipitation.']
          ],
          [
            { title: 'Calculate Solubility with a Common Ion', prompt: 'AgCl has Ksp = 1.7 × 10⁻¹⁰. Find [Ag⁺] in 0.10 M NaCl.', steps: ['Let [Ag⁺] = s and [Cl⁻] ≈ 0.10 M.', 'Ksp = s(0.10) = 1.7 × 10⁻¹⁰.', 's = 1.7 × 10⁻⁹ M.'], answer: '1.7 × 10⁻⁹ M' },
            { title: 'Predict Precipitation', prompt: 'A solution has [Ag⁺] = 1.0 × 10⁻⁴ M and [Cl⁻] = 1.0 × 10⁻⁴ M. Ksp(AgCl) = 1.7 × 10⁻¹⁰. Will AgCl precipitate?', steps: ['Qsp = (1.0 × 10⁻⁴)(1.0 × 10⁻⁴) = 1.0 × 10⁻⁸.', 'Qsp > Ksp, so AgCl precipitates.'], answer: 'Yes, a precipitate forms.' }
          ],
          [
            MC('easy', 'What does adding a common ion do to solubility?', ['A) Increases it', 'B) Decreases it', 'C) Leaves it unchanged', 'D) Doubles it'], 'B) Decreases it', 'The common ion shifts equilibrium toward solid.'),
            MC('medium', 'What does selective precipitation separate?', ['A) Two ions with different solubilities', 'B) Isotopes', 'C) Gases', 'D) Metals only'], 'A) Two ions with different solubilities', 'Different Ksp values allow one ion to precipitate first.'),
            H('hard', 'Why is BaSO₄ less soluble in 0.10 M Na₂SO₄ than in pure water?', 'The added sulfate ion shifts BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻ left, reducing [Ba²⁺] and lowering solubility.', 'Common ion shift reduces solubility.'),
            FRQ('hard', 'FRQ — Experimental Design: Describe how you would separate a mixture of Ag⁺ and Cu²⁺ ions by selective precipitation.', 'Add chloride ion so AgCl (low Ksp) precipitates while Cu²⁺ remains in solution; filter AgCl, then add a sulfide or hydroxide source to precipitate copper. Choose concentrations and pH so each Qsp crosses its Ksp one at a time and confirm separation by testing the filtrate.', 'Use different Ksp values and stepwise precipitation conditions, with filtration between steps.'),
            SA('medium', 'How do you know whether a precipitate forms when two solutions mix?', 'Calculate Qsp from initial ion concentrations; if Qsp > Ksp, a precipitate forms.', 'Qsp greater than Ksp means supersaturation.')
          ]
        )
      ]),
      C('Acid-Base Equilibria (Ka, Kb, Weak Acids & Bases)', [
        S('Weak Acid & Base Equilibria',
          [
            'Strong acids fully dissociate, while weak acids only partly dissociate.',
            'Ka is the acid dissociation constant and Kb is the base dissociation constant; Ka × Kb = Kw.',
            'Weak acid problems use an ICE table with Ka to find [H⁺] and pH.'
          ],
          [
            ['Weak acid', 'An acid that only partly dissociates in water.'],
            ['Strong acid', 'An acid that completely dissociates in water.'],
            ['Ka', 'The acid dissociation constant, measuring acid strength.'],
            ['Kb', 'The base dissociation constant, measuring base strength.'],
            ['Conjugate pair', 'An acid and the base formed after it loses a proton.']
          ],
          [
            ['Ka Expression', 'Ka = [H⁺][A⁻] ÷ [HA]', String.raw`K_a = \dfrac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}`, 'Products over reactant for HA ⇌ H⁺ + A⁻.'],
            ['Kw Relation', 'Ka × Kb = Kw = 1.0 × 10⁻¹⁴', String.raw`K_a \times K_b = K_w = 1.0 \times 10^{-14}`, 'Conjugate acid-base strengths are linked.'],
            ['pH Definition', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Hydrogen ion concentration sets pH.']
          ],
          [
            { title: 'Find pH of a Weak Acid', prompt: 'For 0.100 M HA with Ka = 1.8 × 10⁻⁵, find pH.', steps: ['Use x ≈ √(Ka × C) = √(1.8 × 10⁻⁵ × 0.100).', 'x = √(1.8 × 10⁻⁶) ≈ 1.34 × 10⁻³ M.', 'pH = −log(1.34 × 10⁻³) ≈ 2.87.'], answer: 'pH ≈ 2.87' },
            { title: 'Relate Ka and Kb', prompt: 'An acid has Ka = 4.0 × 10⁻⁵. Find Kb of its conjugate base.', steps: ['Kb = Kw ÷ Ka.', 'Kb = 1.0 × 10⁻¹⁴ ÷ 4.0 × 10⁻⁵ = 2.5 × 10⁻¹⁰.'], answer: 'Kb = 2.5 × 10⁻¹⁰' }
          ],
          [
            MC('easy', 'What does a large Ka mean?', ['A) Stronger acid', 'B) Weaker acid', 'C) Neutral solution', 'D) Stronger base'], 'A) Stronger acid', 'A larger Ka means more dissociation and a stronger acid.'),
            MC('medium', 'Which pair is a conjugate acid-base pair?', ['A) HCl and Cl⁻', 'B) Na⁺ and Cl⁻', 'C) H₂O and NaCl', 'D) OH⁻ and H₂O only'], 'A) HCl and Cl⁻', 'They differ by one proton.'),
            H('hard', 'Find the pH of 0.020 M weak base with Kb = 1.8 × 10⁻⁵.', 'pH ≈ 10.78', 'OH⁻ = √(1.8e−5 × 0.020) = 6.0e−4 M; pOH = 3.22; pH = 10.78.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: Calculate the pH of 0.25 M acetic acid (Ka = 1.8 × 10⁻⁵) and the percent dissociation.', 'ICE: [CH₃COOH] = 0.25 − x, [H⁺] = x, [CH₃COO⁻] = x. Ka = x²/(0.25 − x) ≈ x²/0.25 → x = √(4.5 × 10⁻⁶) = 2.12 × 10⁻³ M. pH = 2.67. Percent dissociation = (x/0.25) × 100% = 0.85%.', 'Show the ICE table, approximation, pH, and percent dissociation.'),
            SA('medium', 'Why can strong acids be assumed to ionize completely?', 'Their Ka values are very large, so essentially every molecule donates its proton to water.', 'Greatly favored dissociation means complete ionization.')
          ]
        ),
        S('Salt Hydrolysis & Percent Ionization',
          [
            'A salt of a weak acid and strong base forms a basic solution, while a salt of a strong acid and weak base forms an acidic solution.',
            'Percent ionization is the fraction of weak acid molecules that dissociate.',
            'Hydrolysis reactions transfer protons between ions and water.'
          ],
          [
            ['Hydrolysis', 'The reaction of a salt ion with water that changes solution pH.'],
            ['Percent ionization', 'The percent of a weak acid or base that ionizes in solution.'],
            ['Neutral salt', 'A salt whose ions do not react appreciably with water, leaving pH near 7.'],
            ['Conjugate base', 'The base formed when an acid loses a proton.'],
            ['Buffer', 'A solution that resists pH change when small amounts of acid or base are added.']
          ],
          [
            ['Percent Ionization', '% ionization = [H⁺] ÷ [HA]₀ × 100%', String.raw`\%\,\text{ionization} = \dfrac{[\text{H}^+]}{[\text{HA}]_0} \times 100\%`, 'Fraction of weak acid that dissociates.'],
            ['Hydrolysis Kb', 'Kb = Kw ÷ Ka(conjugate)', String.raw`K_b = \dfrac{K_w}{K_a}`, 'Find the conjugate Kb from Ka.']
          ],
          [
            { title: 'Classify a Salt Solution', prompt: 'Is an aqueous solution of NH₄Cl acidic, basic, or neutral?', steps: ['NH₄⁺ is the conjugate acid of weak base NH₃, so it can donate H⁺.', 'Cl⁻ is the conjugate base of strong acid HCl and does not react.', 'The solution is acidic.'], answer: 'Acidic' },
            { title: 'Calculate Percent Ionization', prompt: 'A 0.10 M weak acid has [H⁺] = 1.3 × 10⁻³ M. Find percent ionization.', steps: ['Percent ionization = (1.3 × 10⁻³ ÷ 0.10) × 100%.', '= 1.3%.'], answer: '1.3%' }
          ],
          [
            MC('easy', 'What kind of solution does NaF make in water?', ['A) Acidic', 'B) Basic', 'C) Neutral', 'D) Strong acid'], 'B) Basic', 'F⁻ is the conjugate base of weak acid HF, so it reacts with water to make OH⁻.'),
            MC('medium', 'What determines whether a salt solution is acidic or basic?', ['A) The ions from weak acids or bases hydrolyzing', 'B) The salt color', 'C) The mass of salt', 'D) The container shape'], 'A) The ions from weak acids or bases hydrolyzing', 'Hydrolysis of weak conjugate ions changes pH.'),
            H('hard', 'Find the pH of 0.10 M NaF. Ka(HF) = 6.8 × 10⁻⁴.', 'pH ≈ 8.08', 'Kb = 1.0e−14/6.8e−4 = 1.47e−11; OH⁻ = √(1.47e−11 × 0.10) = 1.21e−6; pOH = 5.92; pH = 8.08.'),
            SA('medium', 'Why does a higher percent ionization occur in a more dilute weak acid?', 'Dilution shifts the dissociation equilibrium toward more ions by Le Chatelier’s principle.', 'Dilution favors dissociation.')
          ]
        )
      ])
    ]
  }
];
