// advanced.part4.mjs — advanced unit 4 (chapters 15–18).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });
const FRQ = (d, p, a, s) => ({ d, t: 'frq', p, a, s });

export const unitsPart4 = [
  {
    title: 'Unit 4: Buffers, Thermodynamics & Electrochemistry',
    summary: 'Apply buffers, entropy and free energy, electrochemistry, and nuclear chemistry.',
    chapters: [
      C('Buffers, Henderson-Hasselbalch Equation & Titration Curves', [
        S('Buffers & Henderson-Hasselbalch',
          [
            'A buffer is a weak acid and its conjugate base, or a weak base and its conjugate acid, that resists pH change.',
            'The Henderson-Hasselbalch equation estimates buffer pH from pKa and the acid/base ratio.',
            'A buffer works best when the acid and base concentrations are similar and pH is close to pKa.'
          ],
          [
            ['Buffer', 'A solution containing a weak acid and its conjugate base that resists pH change.'],
            ['Buffer capacity', 'The amount of acid or base a buffer can absorb before pH changes significantly.'],
            ['Henderson-Hasselbalch equation', 'An equation that relates pH, pKa, and the conjugate base/acid ratio.'],
            ['pKa', 'The negative log of Ka, equal to the pH at half-neutralization.'],
            ['Titration curve', 'A graph of pH versus added titrant volume.']
          ],
          [
            ['Henderson-Hasselbalch', 'pH = pKa + log([A⁻] ÷ [HA])', String.raw`\text{pH} = \text{p}K_a + \log\dfrac{[\text{A}^-]}{[\text{HA}]}`, 'pH depends on pKa and the base-to-acid ratio.'],
            ['pKa Definition', 'pKa = −log Ka', String.raw`\text{p}K_a = -\log K_a`, 'A smaller pKa means a stronger weak acid.'],
            ['Half-Equivalence', 'pH = pKa at half-neutralization', String.raw`\text{pH} = \text{p}K_a \quad \text{when } [\text{A}^-] = [\text{HA}]`, 'At half-equivalence, acid and base concentrations are equal.']
          ],
          [
            { title: 'Find Buffer pH', prompt: 'A buffer has pKa = 4.74, [A⁻] = 0.20 M, and [HA] = 0.10 M. Find pH.', steps: ['pH = pKa + log([A⁻]/[HA]).', 'pH = 4.74 + log(2.0) = 4.74 + 0.30 = 5.04.'], answer: 'pH = 5.04' },
            { title: 'pH at Half-Equivalence', prompt: 'A weak acid has pKa = 4.20. What is the pH halfway to equivalence in a titration?', steps: ['At half-equivalence, [A⁻] = [HA], so log(1) = 0.', 'pH = pKa = 4.20.'], answer: 'pH = 4.20' }
          ],
          [
            MC('easy', 'What is a buffer made of?', ['A) Strong acid and strong base', 'B) Weak acid and conjugate base', 'C) Two strong acids', 'D) Salt and water only'], 'B) Weak acid and conjugate base', 'Buffers pair a weak acid with its conjugate base.'),
            MC('medium', 'At what pH does a buffer work best?', ['A) pH = pKa', 'B) pH = 0', 'C) pH = 14', 'D) pH = 7 always'], 'A) pH = pKa', 'Buffer capacity peaks near pKa.'),
            H('hard', 'A buffer has pKa = 5.00 and a ratio [A⁻]/[HA] = 10. Find pH.', 'pH = 6.00', 'pH = 5.00 + log(10) = 5.00 + 1.00 = 6.00.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: Calculate the pH of a buffer made from 0.10 M HF (Ka = 6.8 × 10⁻⁴) and 0.20 M NaF.', 'pKa = −log(6.8 × 10⁻⁴) = 3.17. pH = 3.17 + log(0.20/0.10) = 3.17 + 0.30 = 3.47.', 'Compute pKa, then apply Henderson-Hasselbalch with the concentration ratio.'),
            SA('medium', 'What happens to buffer pH if you add a small amount of strong acid?', 'The conjugate base in the buffer neutralizes some added acid, so pH drops only slightly.', 'The buffer absorbs added acid.')
          ]
        ),
        S('Titration Curves & Buffer Regions',
          [
            'A weak acid–strong base titration curve has a buffer region, a steep equivalence rise, and a basic endpoint.',
            'The half-equivalence point gives pKa because the acid and conjugate base are equal.',
            'An indicator should change color near the equivalence pH of the titration.'
          ],
          [
            ['Equivalence point', 'The point where stoichiometric amounts of acid and base have reacted.'],
            ['Buffer region', 'The flat portion of a titration curve where added acid or base is resisted.'],
            ['Endpoint', 'The observed color change of the indicator.'],
            ['Indicator', 'A weak acid or base that changes color over a pH range.'],
            ['Half-equivalence point', 'The point where half of the acid has been neutralized.']
          ],
          [
            ['Half-Equivalence pH', 'pH = pKa', String.raw`\text{pH}_{1/2} = \text{p}K_a`, 'At half-equivalence, [HA] = [A⁻].'],
            ['Titration Moles', 'n = M × V', String.raw`n = M \times V`, 'Moles of titrant equal moles of analyte at equivalence for a 1:1 reaction.']
          ],
          [
            { title: 'Locate the Equivalence Point', prompt: 'On a weak acid titration curve, the steep vertical rise occurs at what point?', steps: ['The steep rise marks the equivalence point.', 'At that point, all weak acid has been neutralized.'], answer: 'The equivalence point.' },
            { title: 'Find pKa from a Curve', prompt: 'A weak acid titration curve has pH 5.3 at half the equivalence volume. What is the pKa?', steps: ['At half-equivalence, pH = pKa.', 'So pKa = 5.3.'], answer: 'pKa = 5.3' }
          ],
          [
            MC('easy', 'What does the half-equivalence point give for a weak acid titration?', ['A) pKa', 'B) Ka only', 'C) the molar mass', 'D) the gas constant'], 'A) pKa', 'At half-equivalence, pH equals pKa.'),
            MC('medium', 'Why does the equivalence point of a weak acid titration occur above pH 7?', ['A) The conjugate base hydrolyzes to make basic solution', 'B) Strong acid remains', 'C) Water is acidic', 'D) Indicator adds base'], 'A) The conjugate base hydrolyzes to make basic solution', 'The conjugate base reacts with water to give OH⁻.'),
            H('hard', 'Why is the buffer region flat?', 'Added acid or base is neutralized by the buffer components, so the conjugate ratio changes only slightly.', 'A stable conjugate ratio resists pH change.'),
            FRQ('hard', 'FRQ — Data Analysis: Describe how you would identify pKa and the equivalence volume from a weak acid titration curve.', 'Plot pH versus added base volume. The equivalence point is the steepest rise in pH. At half of that volume, read the pH; by Henderson-Hasselbalch, pH = pKa. Buffer region is the flatter section before the jump.', 'Locate equivalence from the inflection; half volume pH = pKa.'),
            SA('medium', 'What is the difference between the endpoint and the equivalence point?', 'The endpoint is the indicator color change, while the equivalence point is the true stoichiometric point; indicators are chosen so the two are close.', 'Endpoint is observed; equivalence is stoichiometric.')
          ],
          ['titration-curve']
        )
      ]),
      C('Entropy (ΔS), Gibbs Free Energy (ΔG) & Thermodynamic Favorability', [
        S('Entropy & the Second Law',
          [
            'Entropy is a measure of the dispersal of energy and the number of accessible microstates.',
            'Entropy increases with more particles, more disorder, phase changes to gas, and higher temperature.',
            'The second law says the total entropy of the universe always increases for a spontaneous process.'
          ],
          [
            ['Entropy (S)', 'A measure of the dispersal of energy in a system.'],
            ['Microstate', 'A specific arrangement of particles and energy in a system.'],
            ['Second law of thermodynamics', 'The total entropy of the universe increases in any spontaneous process.'],
            ['Spontaneous process', 'A process that occurs on its own without outside intervention.'],
            ['Entropy change (ΔS)', 'The change in entropy between final and initial states.']
          ],
          [
            ['Entropy Change', 'ΔS = S_final − S_initial', String.raw`\Delta S = S_f - S_i`, 'Positive ΔS means entropy increases.'],
            ['Second Law', 'ΔS_universe = ΔS_system + ΔS_surroundings > 0', String.raw`\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0`, 'Spontaneous processes increase total entropy.'],
            ['Surroundings Entropy', 'ΔS_surroundings = −ΔH ÷ T', String.raw`\Delta S_{\text{surr}} = -\dfrac{\Delta H}{T}`, 'Exothermic reactions increase surroundings entropy.']
          ],
          [
            { title: 'Predict Entropy Sign', prompt: 'Does entropy increase or decrease when liquid water boils to steam?', steps: ['Gas particles spread out and have many more microstates than liquid particles.', 'ΔS is positive (entropy increases).'], answer: 'ΔS > 0 (entropy increases)' },
            { title: 'Evaluate Surroundings Entropy', prompt: 'A reaction has ΔH = −100 kJ at 300 K. Find ΔS_surroundings.', steps: ['ΔS_surr = −ΔH ÷ T.', '= −(−100,000 J) ÷ 300 K = +333 J/K.'], answer: '+333 J/K' }
          ],
          [
            MC('easy', 'What happens to entropy when a solid melts?', ['A) Increases', 'B) Decreases', 'C) Stays zero', 'D) Becomes negative'], 'A) Increases', 'Liquid has more freedom of motion than solid.'),
            MC('medium', 'Which process has negative ΔS?', ['A) Gas → liquid', 'B) Solid → gas', 'C) Liquid → gas', 'D) Melting'], 'A) Gas → liquid', 'Condensation reduces disorder.'),
            H('hard', 'Why can a reaction with positive ΔH still be spontaneous?', 'If ΔS is large and positive, the TΔS term can outweigh ΔH, making ΔG negative.', 'Entropy can drive an endothermic reaction.'),
            SA('medium', 'State the second law of thermodynamics in one sentence.', 'Every spontaneous process increases the total entropy of the universe.', 'The universe’s entropy always increases.')
          ]
        ),
        S('Gibbs Free Energy & Thermodynamic Favorability',
          [
            'Gibbs free energy combines enthalpy and entropy: ΔG = ΔH − TΔS.',
            'A negative ΔG means the reaction is spontaneous (thermodynamically favorable).',
            'At equilibrium, ΔG = 0 and ΔG° = −RT ln K.'
          ],
          [
            ['Gibbs free energy (G)', 'A thermodynamic function that predicts spontaneity at constant T and P.'],
            ['Thermodynamically favorable', 'Describes a process with negative ΔG that occurs spontaneously.'],
            ['Standard free energy (ΔG°)', 'Free energy change under standard conditions.'],
            ['Product-favored', 'Describes an equilibrium with K > 1 and negative ΔG°.'],
            ['Reactant-favored', 'Describes an equilibrium with K < 1 and positive ΔG°.']
          ],
          [
            ['Gibbs Equation', 'ΔG = ΔH − TΔS', String.raw`\Delta G = \Delta H - T\Delta S`, 'Predicts spontaneity from enthalpy, entropy, and temperature.'],
            ['Free Energy and K', 'ΔG° = −RT ln K', String.raw`\Delta G^\circ = -RT \ln K`, 'Relates standard free energy to the equilibrium constant.'],
            ['Spontaneity Rule', 'ΔG < 0 → spontaneous', String.raw`\Delta G < 0 \Rightarrow \text{spontaneous}`, 'Negative free energy change means favorable.']
          ],
          [
            { title: 'Compute ΔG', prompt: 'A reaction has ΔH = −50 kJ and ΔS = −100 J/K at 300 K. Find ΔG.', steps: ['Convert ΔS to kJ/K: −0.100 kJ/K.', 'ΔG = ΔH − TΔS = −50 − (300 × −0.100) = −50 + 30 = −20 kJ.'], answer: '−20 kJ (spontaneous)' },
            { title: 'Predict Temperature Dependence', prompt: 'For a reaction with ΔH > 0 and ΔS > 0, when is it spontaneous?', steps: ['ΔG = ΔH − TΔS.', 'When T is large enough, TΔS exceeds ΔH and ΔG becomes negative.', 'The reaction is spontaneous at high temperature.'], answer: 'At high temperatures.' }
          ],
          [
            MC('easy', 'What sign of ΔG means a reaction is spontaneous?', ['A) Positive', 'B) Negative', 'C) Zero', 'D) Always positive'], 'B) Negative', 'Spontaneous means ΔG < 0.'),
            MC('medium', 'What is ΔG at equilibrium?', ['A) Zero', 'B) Positive', 'C) Negative', 'D) Infinite'], 'A) Zero', 'At equilibrium, ΔG = 0.'),
            H('hard', 'If ΔG° = −5.7 kJ at 298 K, find K. R = 8.314 J/(mol·K).', 'K ≈ 10', 'ln K = −ΔG°/RT = 5700/(8.314 × 298) = 2.30; K = e^2.30 ≈ 10.'),
            FRQ('hard', 'FRQ — Conceptual Analysis: Explain why a reaction with positive ΔH can be spontaneous and give a real example.', 'For a spontaneous process, ΔG = ΔH − TΔS must be negative. An endothermic reaction (ΔH > 0) can be spontaneous if ΔS is large and positive, so TΔS exceeds ΔH at the given temperature. Melting ice above 0 °C or dissolving ammonium nitrate in water are examples where entropy drives the process.', 'Explain the TΔS term overcoming positive ΔH and give an entropy-driven example.'),
            SA('medium', 'What is the relation between ΔG° and K?', 'ΔG° = −RT ln K; negative ΔG° gives K > 1 (product-favored).', 'Free energy and equilibrium constant are linked.')
          ]
        )
      ]),
      C('Electrochemistry, Galvanic/Electrolytic Cells & Faraday\'s Law', [
        S('Galvanic Cells & Standard Potentials',
          [
            'A galvanic cell produces electricity from a spontaneous redox reaction.',
            'Oxidation occurs at the anode and reduction at the cathode.',
            'E°cell = E°cathode − E°anode; a positive value means the reaction is spontaneous.'
          ],
          [
            ['Galvanic cell', 'An electrochemical cell that converts chemical energy into electrical energy.'],
            ['Electrolytic cell', 'An electrochemical cell that uses electrical energy to drive a nonspontaneous reaction.'],
            ['Anode', 'The electrode where oxidation occurs.'],
            ['Cathode', 'The electrode where reduction occurs.'],
            ['Standard reduction potential', 'The voltage of a half-reaction under standard conditions.']
          ],
          [
            ['Cell Potential', 'E°cell = E°cathode − E°anode', String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`, 'Subtract anode potential from cathode potential.'],
            ['Free Energy Link', 'ΔG° = −nFE°cell', String.raw`\Delta G^\circ = -nFE^\circ_{\text{cell}}`, 'n = electrons transferred, F = Faraday constant.'],
            ['Nernst Equation', 'E = E° − (RT/nF) ln Q', String.raw`E = E^\circ - \dfrac{0.0592}{n}\log Q \text{ at } 25^\circ\text{C}`, 'Cell potential changes with concentration.']
          ],
          [
            { title: 'Compute Cell Potential and Spontaneity', prompt: 'A galvanic cell has E°cathode = +0.80 V and E°anode = −0.14 V. Find E°cell and state if it is spontaneous.', steps: ['E°cell = 0.80 − (−0.14) = 0.94 V.', 'Positive E°cell means the reaction is spontaneous.'], answer: 'E°cell = 0.94 V; spontaneous' },
            { title: 'Relate E°cell to ΔG°', prompt: 'For a 2-electron transfer with E°cell = 1.10 V, find ΔG°. F = 96,485 C/mol.', steps: ['ΔG° = −nFE°cell.', '= −(2)(96,485)(1.10) = −212,267 J ≈ −212 kJ.'], answer: '−212 kJ' }
          ],
          [
            MC('easy', 'Where does oxidation occur?', ['A) Anode', 'B) Cathode', 'C) Salt bridge', 'D) Voltmeter'], 'A) Anode', 'Oxidation occurs at the anode.'),
            MC('medium', 'What does a positive E°cell indicate?', ['A) Spontaneous reaction', 'B) Nonspontaneous reaction', 'C) No reaction', 'D) Electrolysis required'], 'A) Spontaneous reaction', 'Positive cell potential means spontaneous.'),
            H('hard', 'Why must electrons flow from anode to cathode through the wire?', 'Oxidation at the anode releases electrons, and reduction at the cathode consumes them, so electrons move from source to sink.', 'Electrons travel from negative anode to positive cathode.'),
            FRQ('hard', 'FRQ — Experimental Design: Describe how to build a galvanic cell and measure its cell potential.', 'Set up two half-cells in separate beakers with metal electrodes in their ion solutions, connect them with a salt bridge, and connect electrodes to a voltmeter. Record the voltage and identify anode/cathode from electrode masses or signs. Standard conditions 1 M, 1 atm, 25 °C.', 'Include half-cells, electrodes, salt bridge, voltmeter, and identification of anode/cathode.'),
            SA('medium', 'What is the role of the salt bridge?', 'It allows ions to move between half-cells to maintain charge balance while keeping the solutions separate.', 'Ions balance charge through the salt bridge.')
          ],
          ['galvanic-cell-diagram']
        ),
        S('Electrolytic Cells & Faraday’s Law',
          [
            'An electrolytic cell uses electrical energy to force a nonspontaneous reaction.',
            'In electrolysis, the anode is positive and the cathode is negative.',
            'Faraday’s law relates moles of electrons to mass deposited: n = It ÷ F.'
          ],
          [
            ['Electrolysis', 'Driving a nonspontaneous chemical reaction with an electric current.'],
            ['Faraday constant (F)', 'The charge of one mole of electrons, 96,485 C/mol.'],
            ['Current (I)', 'The flow of electric charge per second, measured in amperes.'],
            ['Electroplating', 'Coating an object with a metal by electrolysis.'],
            ['Overpotential', 'The extra voltage needed beyond E° to drive electrolysis at a practical rate.']
          ],
          [
            ['Faraday’s Law', 'n_e = I × t ÷ F', String.raw`n_{e^-} = \dfrac{I \times t}{F}`, 'I in A, t in s, F = 96,485 C/mol.'],
            ['Charge', 'q = I × t', String.raw`q = It`, 'Charge in coulombs equals current times time.'],
            ['Mass Deposited', 'm = (M × I × t) ÷ (n × F)', String.raw`m = \dfrac{M I t}{nF}`, 'M = molar mass, n = electrons per ion.']
          ],
          [
            { title: 'Find Charge and Moles of Electrons', prompt: 'A current of 2.0 A flows for 100 s. How many moles of electrons pass?', steps: ['q = I × t = 2.0 × 100 = 200 C.', 'n = q ÷ F = 200 ÷ 96,485 = 2.07 × 10⁻³ mol.'], answer: '2.07 × 10⁻³ mol e⁻' },
            { title: 'Mass Deposited by Electrolysis', prompt: 'How many grams of Cu (M = 63.5, n = 2 e⁻) deposit from 2.0 A for 965 s? F = 96,485 C/mol.', steps: ['q = 2.0 × 965 = 1,930 C.', 'mol e⁻ = 1930 ÷ 96,485 = 0.0200 mol.', 'mol Cu = 0.0200 ÷ 2 = 0.0100 mol; mass = 0.0100 × 63.5 = 0.635 g.'], answer: '0.635 g Cu' }
          ],
          [
            MC('easy', 'What does an electrolytic cell do?', ['A) Uses electricity to drive a nonspontaneous reaction', 'B) Produces electricity spontaneously', 'C) Stores heat', 'D) Measures pH'], 'A) Uses electricity to drive a nonspontaneous reaction', 'Electrolysis uses electrical energy to force a reaction.'),
            MC('medium', 'In an electrolytic cell, what is the sign of the anode?', ['A) Positive', 'B) Negative', 'C) Neutral', 'D) Alternating'], 'A) Positive', 'In electrolysis the anode is positive.'),
            H('hard', 'How many seconds are needed to deposit 1.00 g of Ag (M = 108, n = 1) at 1.50 A?', '596 s', 'mol Ag = 1.00/108 = 9.26e−3; charge = 9.26e−3 × 96,485 = 893 C; t = 893/1.50 = 596 s.'),
            FRQ('hard', 'FRQ — Quantitative Analysis: Calculate the mass of aluminum produced by electrolysis of Al³⁺ with 10.0 A for 1.00 hour.', 'q = 10.0 × 3600 = 36,000 C; mol e⁻ = 36,000/96,485 = 0.373 mol; mol Al = 0.373/3 = 0.124 mol; mass = 0.124 × 27.0 = 3.35 g Al.', 'Convert current × time to coulombs, moles e⁻, then divide by n and multiply by molar mass.'),
            SA('medium', 'Why is electrolysis of water nonspontaneous?', 'Water decomposition has a positive ΔG° and requires a minimum voltage to drive it.', 'It needs external energy to proceed.')
          ]
        )
      ]),
      C('Nuclear Chemistry & Advanced Experimental Design', [
        S('Nuclear Reactions, Half-Life & Mass-Energy',
          [
            'Nuclear reactions change the nucleus, while chemical reactions only rearrange electrons.',
            'Alpha decay lowers mass number by 4 and atomic number by 2; beta decay raises atomic number by 1.',
            'Mass defect converts to nuclear binding energy by E = mc².'
          ],
          [
            ['Nuclear reaction', 'A change in an atom’s nucleus that often releases or absorbs energy.'],
            ['Half-life', 'The time for half of a radioactive sample to decay.'],
            ['Mass defect', 'The difference between the mass of a nucleus and the sum of its nucleon masses.'],
            ['Binding energy', 'The energy needed to separate a nucleus into its nucleons.'],
            ['Strong nuclear force', 'The very short-range attraction that holds nucleons together.']
          ],
          [
            ['Half-Life Decay', 'N = N₀ (1/2)^n', String.raw`N = N_0 \left(\dfrac{1}{2}\right)^n`, 'n = number of half-lives elapsed.'],
            ['Decay Constant', 'k = ln 2 ÷ t₁/₂', String.raw`k = \dfrac{\ln 2}{t_{1/2}}`, 'First-order decay constant from half-life.'],
            ['Mass–Energy', 'E = mc²', String.raw`E = mc^2`, 'Mass defect becomes nuclear binding energy.']
          ],
          [
            { title: 'Alpha Decay Equation', prompt: 'Uranium-238 undergoes alpha decay. Predict the daughter isotope.', steps: ['Alpha decay loses 4 mass units and 2 protons.', 'Mass number: 238 − 4 = 234; atomic number: 92 − 2 = 90.', 'Element 90 is thorium: Th-234.'], answer: '²³⁴₉₀Th + ⁴₂He' },
            { title: 'Half-Life Calculation', prompt: 'A 120 g sample with half-life 8 days decays for 24 days. How much remains?', steps: ['n = 24 ÷ 8 = 3 half-lives.', 'Remaining = 120 × (1/2)³ = 15 g.'], answer: '15 g' }
          ],
          [
            MC('easy', 'What particle is emitted in alpha decay?', ['A) Electron', 'B) Helium nucleus', 'C) Photon', 'D) Proton only'], 'B) Helium nucleus', 'Alpha particles are helium nuclei (⁴₂He).'),
            MC('medium', 'What happens to atomic number in beta decay?', ['A) Increases by 1', 'B) Decreases by 2', 'C) Unchanged', 'D) Decreases by 1'], 'A) Increases by 1', 'A neutron becomes a proton, raising Z by 1.'),
            H('hard', 'A 64 g sample decays to 8 g in 30 years. Find its half-life.', '10 years', '64 → 32 → 16 → 8 is 3 half-lives; 30 ÷ 3 = 10 years.'),
            FRQ('hard', 'FRQ — Data Analysis: A medical isotope has a half-life of 6.0 hours. How long until only 10% of the initial dose remains?', 'N/N₀ = 0.10 = (1/2)^n → n = log(0.10)/log(0.5) = 3.32 half-lives. Time = 3.32 × 6.0 = 19.9 hours ≈ 20 hours.', 'Use the half-life power equation, solve for n, and multiply by the half-life.'),
            SA('medium', 'How are nuclear reactions different from chemical reactions?', 'Nuclear reactions change the nucleus and element identity, while chemical reactions rearrange electrons and keep the elements the same.', 'Nucleus changes vs. electron rearrangement.')
          ]
        ),
        S('Advanced Experimental Design & Error Analysis',
          [
            'A strong AP experiment has a clear independent variable, controlled variables, a control group, and repeated trials.',
            'Error analysis separates systematic error (consistent bias) from random error (unpredictable variation).',
            'Data tables and graphs must include units, correct scales, and clear labels.'
          ],
          [
            ['Independent variable', 'The one factor the experimenter changes on purpose.'],
            ['Dependent variable', 'The measured result that responds to the independent variable.'],
            ['Systematic error', 'A consistent error that shifts all measurements in the same direction.'],
            ['Random error', 'Unpredictable variation that can be reduced by repeated trials.'],
            ['Control group', 'A baseline group used for comparison with treated groups.']
          ],
          [
            ['Percent Error', '% error = |measured − accepted| ÷ accepted × 100%', String.raw`\%\,\text{error} = \dfrac{|\text{measured} - \text{accepted}|}{\text{accepted}} \times 100\%`, 'Measures accuracy against an accepted value.'],
            ['Percent Difference', '% diff = |value1 − value2| ÷ average × 100%', String.raw`\%\,\text{diff} = \dfrac{|x_1 - x_2|}{(x_1 + x_2)/2} \times 100\%`, 'Compares two measured values without an accepted standard.'],
            ['Percent Yield', '% yield = actual ÷ theoretical × 100%', String.raw`\%\,\text{yield} = \dfrac{\text{actual}}{\text{theoretical}} \times 100\%`, 'Measures reaction efficiency.']
          ],
          [
            { title: 'Identify Error Type', prompt: 'A balance reads 0.10 g too high for every sample. Is this random or systematic error?', steps: ['The error is the same direction and size every time.', 'Consistent bias is systematic error.'], answer: 'Systematic error' },
            { title: 'Compute Percent Error', prompt: 'A student finds 0.920 g product but theory predicts 1.00 g. Find percent error if the theoretical value is accepted.', steps: ['Percent error = |0.920 − 1.00| ÷ 1.00 × 100%.', '= 8.0%.'], answer: '8.0% error' }
          ],
          [
            MC('easy', 'What error type is reduced by repeating trials?', ['A) Systematic error', 'B) Random error', 'C) Both always', 'D) Neither'], 'B) Random error', 'Averaging repeated trials reduces random variation.'),
            MC('medium', 'Why must controlled variables be held constant?', ['A) So only the independent variable affects the outcome', 'B) To make the experiment faster', 'C) To avoid using equipment', 'D) To change the data'], 'A) So only the independent variable affects the outcome', 'Controlled variables isolate the independent variable.'),
            H('hard', 'Why does a calibration error in a spectrophotometer affect all absorbance readings?', 'It shifts every reading by a consistent amount or factor, creating systematic error.', 'A calibration bias is systematic.'),
            FRQ('hard', 'FRQ — Experimental Design: Design an experiment to determine the molar enthalpy of combustion of a fuel using a calorimeter.', 'Use a known mass of fuel burned beneath a measured mass of water, record initial and final water temperatures, and keep distance, container, and water mass constant. Calculate q_water = mcΔT, divide by moles of fuel burned to find ΔH per mole, repeat trials, and account for heat loss with a lid and screens.', 'Include variables, setup, temperature measurements, q = mcΔT, moles of fuel, replicates, and heat-loss control.'),
            SA('medium', 'What makes a hypothesis testable in chemistry?', 'It predicts a measurable result that can be compared with data from a controlled experiment.', 'A testable hypothesis links a change to a measurable result.')
          ]
        )
      ])
    ]
  }
];
