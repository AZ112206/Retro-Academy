// advanced.part1.mjs — advanced unit 1 (chapters 1–3).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: Foundations & Cell Biology',
    summary: 'Use statistics and sound controls, apply chemistry to life, and model enzyme kinetics and cell structure.',
    chapters: [
      C('Experimental Design, Controls & Chi-Square Analysis', [
        S('Experimental Design, Controls & Uncertainty',
          [
            'A strong experiment tests one independent variable, keeps control variables constant, includes a control group, and repeats trials.',
            'Random assignment and adequate sample size reduce bias and the effect of chance variation.',
            'Reliable measurements are precise and accurate; uncertainty can be reported as a margin or percent.',
            'Data tables should include units, repeated trials, and calculated means before graphing.',
            'A hypothesis is supported when predictions match data, but data never prove a hypothesis absolutely.'
          ],
          [
            ['Independent variable', 'The factor changed on purpose by the experimenter.'],
            ['Dependent variable', 'The measured outcome that responds to the independent variable.'],
            ['Control group', 'A baseline group used to compare against the experimental treatment.'],
            ['Standard deviation', 'A measure of how spread out data values are around the mean.'],
            ['Null hypothesis', 'A statement that there is no real difference or effect.']
          ],
          [
            ['Mean', 'x̄ = Σx ÷ n', String.raw`\bar{x} = \dfrac{\sum x}{n}`, 'Sum of values divided by the number of measurements.'],
            ['Percent Error', '% error = |measured − accepted| ÷ accepted × 100%', String.raw`\%\,\text{error} = \dfrac{|\text{measured} - \text{accepted}|}{\text{accepted}} \times 100\%`, 'Compares a measurement with a known value.'],
            ['Range', 'range = max − min', String.raw`\text{range} = x_{\max} - x_{\min}`, 'The spread from the lowest to the highest value.']
          ],
          [
            { title: 'Design a Controlled Enzyme Experiment', prompt: 'Design an experiment to test how pH affects catalase activity. Identify variables and a control.', steps: ['Independent variable: pH of the solution. Dependent variable: rate of oxygen gas production from H₂O₂.', 'Control variables: temperature, H₂O₂ concentration, enzyme amount, and reaction time.', 'Control group or baseline: run the reaction at a standard pH (such as pH 7) for comparison; repeat trials and measure gas volume over time.'], answer: 'Change pH, measure O₂ production, keep temperature/enzyme/substrate constant, compare with pH 7 baseline and repeat trials.' },
            { title: 'Calculate Percent Error', prompt: 'A student measures a plant’s transpiration rate as 4.2 mL/h, but the accepted value is 4.0 mL/h. Find the percent error.', steps: ['Difference = |4.2 − 4.0| = 0.2 mL/h.', 'Percent error = (0.2 ÷ 4.0) × 100% = 5%.'], answer: '5% error' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Why should an experiment include repeated trials?', c: ['A) To increase bias', 'B) To reduce the effect of random error', 'C) To change the hypothesis', 'D) To remove the control'], a: 'B) To reduce the effect of random error', s: 'Repeated trials improve reliability by averaging out chance variation.' },
            { d: 'medium', t: 'calculation', p: 'A student measures a reaction rate three times: 12, 14, and 16 mL/min. Find the mean.', a: '14 mL/min', s: '(12 + 14 + 16) ÷ 3 = 42 ÷ 3 = 14.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Experimental Design: Design an experiment to test whether light intensity affects the rate of photosynthesis in Elodea. Describe your setup, variables, data collection, and how you will analyze the results.', a: 'Place Elodea in water with sodium bicarbonate and count oxygen bubbles at several light intensities (distances), keeping temperature and plant mass constant; repeat each trial, plot bubble rate vs. light intensity, and identify any saturation plateau.', s: 'A full design names the independent and dependent variables, controlled variables, repeated trials, a data table, and a graph showing the expected rise and plateau.' },
            { d: 'medium', t: 'short_answer', p: 'Why is a null hypothesis useful in statistical testing?', a: 'It gives a clear “no effect” baseline that a statistical test can support or reject.', s: 'Statistical tests measure the probability of observing the data if the null hypothesis were true.' }
          ]
        ),
        S('Chi-Square Goodness-of-Fit Analysis',
          [
            'A chi-square goodness-of-fit test compares observed counts with expected counts from a hypothesis.',
            'The chi-square statistic sums (O − E)²/E across all categories.',
            'Degrees of freedom equal the number of categories minus one for a goodness-of-fit test.',
            'If chi-square is larger than the critical value at the chosen significance level, the null hypothesis is rejected.'
          ],
          [
            ['Chi-square statistic', 'A value that measures how far observed counts differ from expected counts.'],
            ['Observed (O)', 'The actual count recorded in an experiment.'],
            ['Expected (E)', 'The count predicted by the hypothesis or model.'],
            ['Null hypothesis', 'The hypothesis that observed results match the expected model.'],
            ['Significance level', 'The probability threshold (often 0.05) used to decide whether to reject the null hypothesis.']
          ],
          [
            ['Chi-Square', 'χ² = Σ(O − E)² ÷ E', String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}`, 'O = observed count, E = expected count.'],
            ['Degrees of Freedom', 'df = n − 1', String.raw`df = n - 1`, 'For goodness of fit, n = number of categories.'],
            ['Expected Counts', 'E = total × expected proportion', String.raw`E = N \times p`, 'Expected count equals total number of trials times the predicted probability.']
          ],
          [
            { title: 'Run a Chi-Square Test', prompt: 'A monohybrid cross predicts 75 purple and 25 white offspring out of 100. Observed: 82 purple, 18 white. Calculate χ².', steps: ['For purple: (82 − 75)² ÷ 75 = 49 ÷ 75 = 0.653.', 'For white: (18 − 25)² ÷ 25 = 49 ÷ 25 = 1.96.', 'χ² = 0.653 + 1.96 = 2.61.'], answer: 'χ² ≈ 2.61' },
            { title: 'Decide to Reject or Fail to Reject', prompt: 'With df = 1 and critical value 3.84 at p = 0.05, your χ² = 2.61. What conclusion do you draw?', steps: ['Compare χ² with the critical value: 2.61 < 3.84.', 'Since the calculated value is below the critical value, fail to reject the null hypothesis.'], answer: 'Fail to reject the null hypothesis; observed data are consistent with the 3:1 prediction.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does the chi-square statistic measure?', c: ['A) The average of the data', 'B) The difference between observed and expected counts', 'C) The range of the data', 'D) The slope of a graph'], a: 'B) The difference between observed and expected counts', s: 'Chi-square sums the squared deviations from expected counts.' },
            { d: 'medium', t: 'calculation', p: 'Observed: 45 dominant, 15 recessive. Expected: 45 dominant, 15 recessive. Compute χ².', a: 'χ² = 0', s: 'Each (O − E) = 0, so χ² = 0.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A cross of two heterozygous pea plants gives 268 tall and 92 short offspring. Test whether these data fit the expected 3:1 ratio using chi-square.', a: 'Total = 360; expected tall = 270, short = 90; χ² = (2²/270) + (2²/90) = 0.0148 + 0.0444 = 0.059; df = 1; critical value at p = 0.05 is 3.84; 0.059 < 3.84 so fail to reject the 3:1 model.', s: 'Show expected counts, χ² calculation, df = 1, compare with 3.84, and conclude the data fit the 3:1 ratio.' },
            { d: 'medium', t: 'short_answer', p: 'How many degrees of freedom are used in a chi-square goodness-of-fit test with 4 categories?', a: 'df = 3', s: 'df = n − 1 = 4 − 1 = 3.' }
          ]
        )
      ]),
      C('Chemistry of Life & Properties of Water', [
        S('Atoms, Bonds & Polar Molecules',
          [
            'Atoms bond by sharing electrons (covalent bonds) or by transferring electrons (ionic bonds).',
            'Polar covalent bonds form when electrons are shared unequally because atoms differ in electronegativity.',
            'Hydrogen bonds form between a slightly positive hydrogen atom and a slightly negative atom such as oxygen or nitrogen.',
            'The structure of a molecule determines its chemical properties and its interactions in water.'
          ],
          [
            ['Electronegativity', 'The tendency of an atom to pull shared electrons toward itself.'],
            ['Covalent bond', 'A bond formed when two atoms share electrons.'],
            ['Ionic bond', 'A bond formed by the attraction between oppositely charged ions.'],
            ['Polar molecule', 'A molecule with an uneven electron distribution that gives it partial charges.'],
            ['Van der Waals forces', 'Weak attractions between molecules that are close together.']
          ],
          [
            ['Covalent Bond', 'shared electrons between atoms', String.raw`\text{atoms share electron pairs}`, 'Covalent bonds form when atoms share electrons.'],
            ['Hydrogen Bond', 'Hδ⁺ ··· Oδ⁻ / Nδ⁻', String.raw`H^{\delta+} \cdots O^{\delta-}`, 'A weak attraction between a slightly positive H and a slightly negative O or N.'],
            ['Polarity', 'unequal sharing → partial charges', String.raw`\Delta\text{EN} > 0.4 \rightarrow \text{polar bond}`, 'A bond is polar when the electronegativity difference is large enough.']
          ],
          [
            { title: 'Predict Molecular Polarity', prompt: 'Carbon dioxide is linear and symmetrical with polar bonds. Why is CO₂ overall nonpolar, while water is polar?', steps: ['In CO₂ the two bond dipoles point in opposite directions and cancel.', 'Water is bent, so its bond dipoles do not cancel and the molecule has a net dipole.'], answer: 'CO₂ is nonpolar because its dipoles cancel; bent water has a net dipole and is polar.' },
            { title: 'Compare Bond Strength', prompt: 'Which is stronger, a covalent O–H bond or a hydrogen bond between water molecules?', steps: ['Covalent bonds share electron pairs and are very strong.', 'Hydrogen bonds are weak attractions between molecules, so they break more easily.'], answer: 'The covalent O–H bond is much stronger.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which type of bond forms when electrons are shared unequally?', c: ['A) Nonpolar covalent', 'B) Polar covalent', 'C) Ionic', 'D) Hydrogen'], a: 'B) Polar covalent', s: 'Unequal sharing creates a polar covalent bond.' },
            { d: 'medium', t: 'calculation', p: 'An O–H bond has an electronegativity difference of 1.4. Is it nonpolar, polar, or ionic if polar bonds have ΔEN > 0.4 and < 1.7?', a: 'Polar covalent', s: 'ΔEN = 1.4 is between 0.4 and 1.7, so the bond is polar covalent.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the polar nature of water produces cohesion, adhesion, and a high specific heat capacity, and why each property matters to living things.', a: 'Polar water molecules form hydrogen bonds with each other (cohesion) and with other surfaces (adhesion); cohesion gives surface tension and allows transpiration in plants; adhesion helps water climb xylem; hydrogen bonds absorb heat when broken, giving high specific heat that buffers organisms and habitats from temperature change.', s: 'Connect polarity → hydrogen bonding → each property → biological consequence.' },
            { d: 'medium', t: 'short_answer', p: 'Why does ice float on liquid water?', a: 'Hydrogen bonds hold water molecules in a crystal lattice in ice with more space between them, so ice is less dense than liquid water.', s: 'Ice is less dense because of its open hydrogen-bonded lattice.' }
          ]
        ),
        S('Water Potential & Aqueous Solutions',
          [
            'Water potential (Ψ) measures the tendency of water to move; water moves from higher to lower water potential.',
            'Water potential has a pressure potential (Ψp) and a solute potential (Ψs): Ψ = Ψs + Ψp.',
            'Pure water at standard pressure has Ψ = 0, and adding solutes makes Ψs negative.',
            'Turgor pressure in plant cells is a positive pressure potential that pushes water potential up.'
          ],
          [
            ['Water potential', 'The combined effect of solute concentration and pressure on the movement of water.'],
            ['Solute potential', 'The part of water potential caused by dissolved particles; always zero or negative.'],
            ['Pressure potential', 'The part of water potential caused by physical pressure on a solution.'],
            ['Turgor pressure', 'The outward pressure of the central vacuole against the plant cell wall.'],
            ['Plasmolysis', 'The shrinking of the cytoplasm away from the cell wall when a plant cell loses water.']
          ],
          [
            ['Water Potential', 'Ψ = Ψs + Ψp', String.raw`\Psi = \Psi_s + \Psi_p`, 'Ψ = water potential, Ψs = solute potential, Ψp = pressure potential.'],
            ['Solute Potential', 'Ψs = −iCRT', String.raw`\Psi_s = -iCRT`, 'i = ionization constant, C = molarity, R = pressure constant, T = temperature in kelvin.'],
            ['Pressure Constant', 'R = 0.0831 L·bar/(mol·K)', String.raw`R = 0.0831\,\text{L}\cdot\text{bar}/(\text{mol}\cdot\text{K})`, 'Used when solute concentration is in mol/L and temperature is in kelvin.']
          ],
          [
            { title: 'Calculate Solute Potential', prompt: 'A 0.2 M solution of a non-ionizing sugar is at 27 °C (300 K). Calculate Ψs. (Use i = 1, R = 0.0831 L·bar/mol·K)', steps: ['Write Ψs = −iCRT.', 'Ψs = −(1)(0.2)(0.0831)(300) = −4.986 bar.'], answer: 'Ψs ≈ −4.99 bar' },
            { title: 'Predict Water Movement Between Cells', prompt: 'Cell A has Ψ = −2.0 bar and Cell B has Ψ = −5.0 bar. Which way does water move?', steps: ['Water moves from higher (less negative) to lower (more negative) water potential.', '−2.0 bar is higher than −5.0 bar, so water moves from Cell A to Cell B.'], answer: 'From Cell A to Cell B' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Water moves from a region of ____ water potential to a region of ____ water potential.', c: ['A) lower; higher', 'B) higher; lower', 'C) zero; zero', 'D) negative; positive'], a: 'B) higher; lower', s: 'Water moves down the water potential gradient.' },
            { d: 'medium', t: 'calculation', p: 'A cell has Ψs = −6.0 bar and Ψp = 2.0 bar. Calculate its water potential Ψ.', a: 'Ψ = −4.0 bar', s: 'Ψ = Ψs + Ψp = −6.0 + 2.0 = −4.0 bar.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A student places potato cylinders in 0.0, 0.2, 0.4, 0.6, and 0.8 M sucrose solutions for 30 minutes and measures mass change. Explain how to determine the solution concentration equal to the potato cells’ water potential and describe what happens at that point.', a: 'Plot percent mass change vs. sucrose concentration; the x-intercept where mass change is 0% is the isotonic concentration, where net water movement is zero and Ψ inside cells equals Ψ of the solution; at higher concentrations cells lose water and shrink; at lower concentrations they gain water and become turgid.', s: 'The isotonic point (zero mass change) equals the potato water potential; graph the data and interpolate.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plant cells not burst in pure water?', a: 'The cell wall resists expansion and creates turgor pressure that stops further water entry.', s: 'Turgor pressure balances the osmotic gain of water.' }
          ]
        )
      ]),
      C('Macromolecules & Enzyme Kinetics', [
        S('Macromolecule Structure & Function',
          [
            'Carbohydrates are built from monosaccharides joined by glycosidic bonds and function in energy storage and structure.',
            'Lipids are mostly hydrocarbon chains; saturated fats have no double bonds, while unsaturated fats have C=C double bonds that create kinks.',
            'Proteins are polymers of amino acids joined by peptide bonds; their shape is stabilized by hydrogen bonds, ionic interactions, hydrophobic effects, and disulfide bridges.',
            'Nucleic acids are polymers of nucleotides held together by phosphodiester bonds.'
          ],
          [
            ['Glycosidic bond', 'The covalent bond joining two monosaccharides in a carbohydrate.'],
            ['Saturated fatty acid', 'A fatty acid with only single bonds between carbons, making it straight and solid at room temperature.'],
            ['Disulfide bridge', 'A strong covalent bond between cysteine side chains that stabilizes protein shape.'],
            ['Phosphodiester bond', 'The covalent bond linking nucleotides in a nucleic acid strand.'],
            ['Denaturation', 'The loss of a protein’s shape and function due to heat or pH change.']
          ],
          [
            ['Dehydration Synthesis', 'monomer − H₂O → polymer', String.raw`\text{monomer} - \text{H}_2\text{O} \rightarrow \text{polymer}`, 'Joining monomers removes water; hydrolysis adds water to break bonds.'],
            ['Protein Levels', 'primary → secondary → tertiary → quaternary', String.raw`1^\circ \rightarrow 2^\circ \rightarrow 3^\circ \rightarrow 4^\circ`, 'Protein structure builds from amino acid sequence to multi-subunit complexes.'],
            ['Peptide Bonds', 'bonds = amino acids − chains', String.raw`\text{bonds} = n - \text{chains}`, 'A linear chain of n amino acids has n − 1 peptide bonds.']
          ],
          [
            { title: 'Explain Protein Denaturation', prompt: 'Why does boiling an egg turn egg white firm and opaque?', steps: ['Egg white proteins are normally folded in a clear, soluble shape.', 'Heat breaks weak bonds that hold the folded shape, so proteins unfold and clump together, scattering light.'], answer: 'Heat denatures the proteins, causing them to unfold and clump.' },
            { title: 'Calculate Peptide Bonds in a Dimer', prompt: 'A protein has 2 polypeptides, each with 40 amino acids. How many peptide bonds are in the whole protein?', steps: ['Each chain has 40 − 1 = 39 peptide bonds.', 'Two chains: 2 × 39 = 78 peptide bonds.'], answer: '78 peptide bonds' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which bond joins amino acids in a protein?', c: ['A) Glycosidic bond', 'B) Peptide bond', 'C) Hydrogen bond', 'D) Ionic bond'], a: 'B) Peptide bond', s: 'Peptide bonds link amino acids in proteins.' },
            { d: 'medium', t: 'calculation', p: 'A single polypeptide has 250 amino acids. How many peptide bonds does it contain?', a: '249 peptide bonds', s: '250 − 1 = 249.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the sequence of amino acids in a protein ultimately determines its three-dimensional shape and function.', a: 'The primary sequence places R groups with different properties along the chain; hydrogen bonds form secondary structures, R-group interactions drive folding into tertiary shape, and subunits assemble into quaternary structure; the final shape creates active sites or binding sites that determine function.', s: 'Trace sequence → R-group interactions → folding levels → shape → function.' },
            { d: 'medium', t: 'short_answer', p: 'Why do unsaturated fats stay liquid at room temperature?', a: 'Double bonds create kinks that keep the fatty acid chains from packing tightly together.', s: 'Kinks prevent tight packing, lowering the melting point.' }
          ]
        ),
        S('Enzyme Kinetics & Regulation',
          [
            'Enzymes speed reactions by lowering activation energy and stabilizing the transition state.',
            'The Michaelis-Menten constant (Km) is the substrate concentration at which reaction rate is half of Vmax.',
            'Vmax is reached when all enzyme active sites are saturated with substrate.',
            'Competitive inhibitors raise Km, while noncompetitive inhibitors lower Vmax; allosteric regulation changes enzyme shape at a site away from the active site.'
          ],
          [
            ['Vmax', 'The maximum reaction rate when all enzyme active sites are occupied.'],
            ['Km', 'The substrate concentration at half of Vmax; a lower Km means higher affinity.'],
            ['Competitive inhibitor', 'A molecule that competes with the substrate for the active site.'],
            ['Allosteric site', 'A regulatory site on an enzyme separate from the active site.'],
            ['Feedback inhibition', 'A product of a pathway inhibits an earlier enzyme in the same pathway.']
          ],
          [
            ['Michaelis-Menten', 'v = Vmax[S] ÷ (Km + [S])', String.raw`v = \dfrac{V_{\max}[S]}{K_m + [S]}`, 'v = reaction rate, [S] = substrate concentration.'],
            ['Lineweaver-Burk', '1/v = (Km/Vmax)(1/[S]) + 1/Vmax', String.raw`\dfrac{1}{v} = \dfrac{K_m}{V_{\max}}\dfrac{1}{[S]} + \dfrac{1}{V_{\max}}`, 'A double-reciprocal line used to find Km and Vmax.'],
            ['Turnover Number', 'kcat = Vmax ÷ [E]total', String.raw`k_{\text{cat}} = \dfrac{V_{\max}}{[E]_{\text{total}}}`, 'The number of substrate molecules converted per enzyme active site per unit time.']
          ],
          [
            { title: 'Find Km From Half-Maximal Rate', prompt: 'An enzyme has Vmax = 100 µmol/min. At what substrate concentration does the rate reach 50 µmol/min?', steps: ['The rate is half of Vmax when [S] = Km.', 'So the substrate concentration must equal Km.'], answer: 'At [S] = Km' },
            { title: 'Distinguish Inhibitor Types', prompt: 'Adding a competitive inhibitor doubles Km but leaves Vmax unchanged. Explain why.', steps: ['The inhibitor binds the active site reversibly and can be outcompeted by higher substrate concentrations.', 'At saturating substrate the enzyme still reaches the same Vmax, but more substrate is needed to get half-maximal rate, so Km rises.'], answer: 'The inhibitor competes for active sites, so Km rises, but high substrate restores Vmax.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does a low Km value indicate about an enzyme?', c: ['A) Low affinity for substrate', 'B) High affinity for substrate', 'C) No activity', 'D) Denaturation'], a: 'B) High affinity for substrate', s: 'A small Km means the enzyme reaches half-maximal rate at low substrate concentration.' },
            { d: 'medium', t: 'calculation', p: 'An enzyme has Vmax = 60 µmol/min and Km = 2 mM. Calculate v at [S] = 4 mM.', a: '40 µmol/min', s: 'v = 60 × 4 ÷ (2 + 4) = 240 ÷ 6 = 40 µmol/min.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how a graph of reaction rate vs. substrate concentration changes when a noncompetitive inhibitor is added.', a: 'The curve still rises toward saturation but levels off at a lower Vmax because fewer active enzymes are available; Km may stay the same because substrate binding affinity of remaining active enzymes is unchanged; the maximum rate cannot be restored by adding more substrate.', s: 'Noncompetitive inhibitor lowers Vmax but does not raise Km; label both curves and explain.' },
            { d: 'medium', t: 'short_answer', p: 'Why is feedback inhibition useful in metabolic pathways?', a: 'When enough product builds up, it shuts down its own production, saving energy and preventing waste.', s: 'Feedback inhibition balances supply with demand.' }
          ]
        )
      ])
    ]
  }
];
