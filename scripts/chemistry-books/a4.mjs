// advanced.part4.mjs — Advanced Chemistry Units 10–12 (chapters 19–24).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart4 = [
  {
    title: 'Unit 10: Chemical Equilibrium, ICE Tables & K_sp',
    summary: 'Set up equilibrium expressions, solve ICE tables, and analyze solubility equilibria.',
    chapters: [
      C('Equilibrium Constants, Q & ICE Table Solving', [
        S('K_c, K_p Conversion & Manipulating K Values',
          [
            'The equilibrium constant K_c uses concentrations; K_p uses partial pressures.',
            'K_p = K_c(RT)^Δn_gas converts between them.',
            'Reversing a reaction inverts K; multiplying by n raises K to the nth power.',
            'Adding reactions multiplies their K values.',
            'Q has the same form as K but uses current concentrations to predict direction.'
          ],
          [
            ['Equilibrium constant (K_c)', 'The ratio of product concentrations to reactant concentrations at equilibrium.'],
            ['Equilibrium constant (K_p)', 'The ratio of product partial pressures to reactant partial pressures at equilibrium.'],
            ['Reaction quotient (Q)', 'The same ratio as K but using current, not equilibrium, concentrations.'],
            ['Δn_gas', 'The change in moles of gas from reactants to products.'],
            ['Le Châtelier’s principle', 'A system at equilibrium shifts to counteract a disturbance.']
          ],
          [
            ['K_p from K_c', 'K_p = K_c(RT)^Δn_gas', String.raw`K_p = K_c(RT)^{\Delta n_{\text{gas}}}`, 'Converts K_c to K_p using R = 0.08206 L·atm/(mol·K).'],
            ['Reverse Reaction', 'K_rev = 1/K_fwd', String.raw`K_{\text{rev}} = \dfrac{1}{K_{\text{fwd}}}`, 'Reversing a reaction inverts K.'],
            ['Combined Reactions', 'K_net = K_1 × K_2', String.raw`K_{\text{net}} = K_1 \times K_2`, 'Adding reactions multiplies their K values.'],
            ['Equilibrium Constant K_c', 'K_c = [C]^c[D]^d ÷ ([A]^a[B]^b)', String.raw`K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}`, 'Ratio of equilibrium product concentrations to reactant concentrations, each raised to its coefficient.'],
            ['Equilibrium Constant K_p', 'K_p = (P_C)^c(P_D)^d ÷ ((P_A)^a(P_B)^b)', String.raw`K_p = \dfrac{(P_C)^c(P_D)^d}{(P_A)^a(P_B)^b}`, 'Ratio of equilibrium product partial pressures to reactant partial pressures, each raised to its coefficient.']
          ],
          [
            { title: 'Convert K_c to K_p', prompt: 'For N₂ + 3H₂ ⇌ 2NH₃ at 298 K, K_c = 6.0 × 10⁻². Find K_p.', steps: ['Given: K_c = 6.0 × 10⁻², T = 298 K, Δn = 2 − 4 = −2.', 'Formula: K_p = K_c(RT)^Δn.', 'Symbolic solve: K_p = K_c(RT)^(−2).', 'Substitute: K_p = 6.0 × 10⁻² × (0.08206 × 298)^(−2).', 'Solve with units: K_p = 6.0 × 10⁻² / (24.45)² = 1.0 × 10⁻⁴.', 'Sanity check: fewer gas moles gives a smaller K_p.'], answer: '1.0 × 10⁻⁴' },
            { title: 'Manipulate K', prompt: 'If K = 2.0 for A ⇌ B, find K for 2A ⇌ 2B.', steps: ['Given: K = 2.0 for A ⇌ B.', 'Formula: K_net = K_1 × K_2 or K^n for scaling.', 'Symbolic solve: 2A ⇌ 2B is twice the original, so K_new = K².', 'Substitute: (2.0)².', 'Solve with units: K_new = 4.0.', 'Sanity check: doubling the reaction squares K.'], answer: '4.0' }
          ],
          [
            MC('easy', 'What does Q tell you?', ['A) The equilibrium constant', 'B) Whether the reaction shifts left or right', 'C) The rate of reaction', 'D) The temperature'], 'B) Whether the reaction shifts left or right', 'Comparing Q to K predicts the direction of shift.'),
            MC('medium', 'If Q > K, which way does the reaction shift?', ['A) Toward products', 'B) Toward reactants', 'C) No shift', 'D) Faster'], 'B) Toward reactants', 'Q > K means too many products, so the reaction shifts left.'),
            H('hard', 'Find Δn_gas for 2SO₂ + O₂ ⇌ 2SO₃.', '−1', 'Reactants have 3 mol gas; products have 2 mol gas; Δn = 2 − 3 = −1.'),
            SA('medium', 'Why does reversing a reaction invert K?', 'The numerator and denominator of the equilibrium expression swap, so K becomes 1/K.', 'Swapping products and reactants inverts the ratio.'),
            MC('medium', 'What is K for a reaction that is the sum of two reactions with K₁ = 2 and K₂ = 3?', ['A) 5', 'B) 6', 'C) 1', 'D) 0.67'], 'B) 6', 'Adding reactions multiplies K: 2 × 3 = 6.')
          ],
          ['chem-adv-kp-kc']
        ),
        S('ICE Tables, 5% Approximation Rule & Quadratic Solving',
          [
            'An ICE table tracks Initial, Change, and Equilibrium concentrations.',
            'The change row uses −x for reactants and +x for products, scaled by stoichiometry.',
            'The 5% rule allows ignoring x in (initial − x) if x is less than 5% of the initial value.',
            'If the 5% rule fails, solve the exact quadratic equation.',
            'Le Châtelier’s principle predicts shifts from changes in concentration, pressure, or temperature.'
          ],
          [
            ['ICE table', 'A table of Initial, Change, and Equilibrium concentrations.'],
            ['5% rule', 'An approximation that ignores x if it is less than 5% of the initial concentration.'],
            ['5% approximation', 'A rule that lets x be dropped from K expressions when x is less than 5% of the initial concentration.'],
            ['Quadratic formula', 'A method to solve ax² + bx + c = 0 exactly.'],
            ['Le Châtelier’s principle', 'A system at equilibrium shifts to counteract a disturbance.'],
            ['Equilibrium concentration', 'The concentration of a species at equilibrium.']
          ],
          [
            ['Reaction Quotient', 'Q = [C]^c[D]^d / [A]^a[B]^b', String.raw`Q = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}`, 'Same form as K but with current concentrations.']
          ],
          [
            { title: 'Solve an ICE Table with the 5% Rule', prompt: 'For HA ⇌ H⁺ + A⁻ with K_a = 1.0 × 10⁻⁵ and [HA]_0 = 0.10 M, find [H⁺] at equilibrium.', steps: ['Given: K_a = 1.0 × 10⁻⁵, [HA]_0 = 0.10 M.', 'Formula: ICE table; K_a = x²/(0.10 − x).', 'Symbolic solve: assume x ≪ 0.10, so K_a ≈ x²/0.10.', 'Substitute: x² = 1.0 × 10⁻⁶; x = 1.0 × 10⁻³ M.', 'Solve with units: [H⁺] = 1.0 × 10⁻³ M.', 'Sanity check: x/0.10 = 1% < 5%, so the approximation is valid.'], answer: '1.0 × 10⁻³ M' },
            { title: 'Solve with the Quadratic Formula', prompt: 'For HA ⇌ H⁺ + A⁻ with K_a = 1.0 × 10⁻² and [HA]_0 = 0.10 M, find [H⁺].', steps: ['Given: K_a = 1.0 × 10⁻², [HA]_0 = 0.10 M.', 'Formula: K_a = x²/(0.10 − x) → x² + 0.010x − 0.0010 = 0.', 'Symbolic solve: use the quadratic formula.', 'Substitute: x = [−0.010 + √(0.0001 + 0.0040)]/2.', 'Solve with units: x = [−0.010 + 0.0632]/2 = 0.0266 M.', 'Sanity check: x/0.10 = 27% > 5%, so the approximation would have failed.'], answer: '0.0266 M' }
          ],
          [
            MC('easy', 'What does an ICE table track?', ['A) Initial, Change, Equilibrium', 'B) In, Constant, Exit', 'C) Ion, Charge, Energy', 'D) Initial, Constant, End'], 'A) Initial, Change, Equilibrium', 'ICE stands for Initial, Change, Equilibrium.'),
            MC('medium', 'When is the 5% approximation valid?', ['A) Always', 'B) When x is less than 5% of the initial value', 'C) When K is large', 'D) When K is small'], 'B) When x is less than 5% of the initial value', 'The 5% rule checks that x is negligible.'),
            H('hard', 'For A ⇌ B with K = 4.0 and [A]_0 = 0.50 M, find the equilibrium [A].', '0.10 M', 'K = x/(0.50 − x) = 4.0 → x = 2.0 − 4.0x → 5.0x = 2.0 → x = 0.40; [A]_eq = 0.50 − 0.40 = 0.10 M.'),
            SA('medium', 'What does Le Châtelier’s principle predict when pressure increases?', 'The equilibrium shifts toward the side with fewer moles of gas to reduce the pressure.', 'Fewer gas moles relieve the pressure increase.'),
            MC('medium', 'If Q < K, which way does the reaction shift?', ['A) Toward products', 'B) Toward reactants', 'C) No shift', 'D) Faster'], 'A) Toward products', 'Q < K means too few products, so the reaction shifts right.')
          ],
          ['chem-adv-ice-table']
        )
      ]),
      C('Solubility Equilibria (Ksp) & Common Ion Effect', [
        S('Molar Solubility, K_sp & Precipitation Prediction (Q_sp vs. K_sp)',
          [
            'K_sp is the equilibrium constant for the dissolution of a sparingly soluble salt.',
            'Molar solubility s is the moles of salt that dissolve per liter to reach saturation.',
            'K_sp expressions use the ion concentrations raised to their stoichiometric coefficients.',
            'Q_sp compares current ion concentrations with K_sp to predict precipitation.',
            'If Q_sp > K_sp, a precipitate forms; if Q_sp < K_sp, no precipitate forms.'
          ],
          [
            ['Solubility product (K_sp)', 'The equilibrium constant for the dissolution of a sparingly soluble salt.'],
            ['Molar solubility (s)', 'The moles of salt that dissolve per liter to reach saturation.'],
            ['Precipitation', 'The formation of a solid from ions in solution.'],
            ['Common ion effect', 'A decrease in solubility caused by an ion already present in solution.'],
            ['Ion product (Q_sp)', 'The same product as K_sp but using current ion concentrations.'],
            ['Selective precipitation', 'Separating ions by adding a reagent that precipitates one ion before another.']
          ],
          [
            ['Solubility Product', 'K_sp = [A⁺]^a[B⁻]^b', String.raw`K_{sp} = [A^+]^{a}[B^-]^{b}`, 'Ion concentrations raised to their stoichiometric coefficients.'],
            ['Ion Product Q_sp', 'Q_sp = [A⁺]^a[B⁻]^b', String.raw`Q_{sp} = [A^+]^{a}[B^-]^{b}`, 'Same form as K_sp but uses current ion concentrations to predict precipitation.']
          ],
          [
            { title: 'Find K_sp from Molar Solubility', prompt: 'AgCl has molar solubility s = 1.3 × 10⁻⁵ M. Find K_sp.', steps: ['Given: s = 1.3 × 10⁻⁵ M for AgCl (1:1 salt).', 'Formula: K_sp = [Ag⁺][Cl⁻] = s².', 'Symbolic solve: K_sp = s².', 'Substitute: (1.3 × 10⁻⁵)².', 'Solve with units: K_sp = 1.7 × 10⁻¹⁰.', 'Sanity check: AgCl is sparingly soluble, so K_sp is very small.'], answer: '1.7 × 10⁻¹⁰' },
            { title: 'Predict Precipitation', prompt: 'For AgCl, K_sp = 1.8 × 10⁻¹⁰. If [Ag⁺] = 1.0 × 10⁻⁵ M and [Cl⁻] = 1.0 × 10⁻⁵ M, will a precipitate form?', steps: ['Given: K_sp = 1.8 × 10⁻¹⁰, [Ag⁺] = 1.0 × 10⁻⁵, [Cl⁻] = 1.0 × 10⁻⁵.', 'Formula: Q_sp = [Ag⁺][Cl⁻].', 'Symbolic solve: Q_sp = (1.0 × 10⁻⁵)(1.0 × 10⁻⁵).', 'Substitute: Q_sp = 1.0 × 10⁻¹⁰.', 'Solve with units: Q_sp = 1.0 × 10⁻¹⁰ < K_sp = 1.8 × 10⁻¹⁰.', 'Sanity check: Q_sp < K_sp means no precipitate forms.'], answer: 'No precipitate (Q_sp < K_sp)' }
          ],
          [
            MC('easy', 'What does K_sp describe?', ['A) Solubility of all salts', 'B) Equilibrium for a sparingly soluble salt', 'C) Acid strength', 'D) Base strength'], 'B) Equilibrium for a sparingly soluble salt', 'K_sp is the solubility product.'),
            MC('medium', 'If Q_sp > K_sp, what happens?', ['A) No precipitate', 'B) A precipitate forms', 'C) The salt dissolves more', 'D) Nothing'], 'B) A precipitate forms', 'Q_sp > K_sp means supersaturation and precipitation.'),
            H('hard', 'Find the molar solubility of CaF₂ (K_sp = 3.9 × 10⁻¹¹).', '2.1 × 10⁻⁴ M', 'K_sp = [Ca²⁺][F⁻]² = (s)(2s)² = 4s³; s = ∛(K_sp/4) = ∛(9.75 × 10⁻¹²) ≈ 2.1 × 10⁻⁴ M.'),
            SA('medium', 'Why does a common ion decrease solubility?', 'The added common ion shifts the dissolution equilibrium left by Le Châtelier’s principle, reducing solubility.', 'Common ion shifts equilibrium left.'),
            MC('medium', 'For a 1:2 salt AB₂, K_sp = 4s³.', ['A) True', 'B) False', 'C) Only for 1:1 salts', 'D) Only for 2:1 salts'], 'A) True', 'For AB₂, K_sp = (s)(2s)² = 4s³.')
          ],
          ['chem-adv-ksp-precip']
        ),
        S('Common Ion Effect & pH Effect on Solubility',
          [
            'A common ion reduces the solubility of a salt by shifting its dissolution equilibrium.',
            'The common ion effect is a direct application of Le Châtelier’s principle.',
            'Salts with basic anions become more soluble in acidic solution.',
            'Acid protonates the anion, removing it from solution and shifting dissolution right.',
            'Solubility can be tuned by pH when the anion is a weak base.'
          ],
          [
            ['Common ion effect', 'A decrease in solubility caused by an ion already present in solution.'],
            ['Common ion', 'An ion already present in solution from another source that shifts an equilibrium.'],
            ['Le Châtelier’s principle', 'A system at equilibrium shifts to counteract a disturbance.'],
            ['Basic anion', 'An anion that can accept protons and acts as a weak base.'],
            ['Solubility', 'The amount of solute that dissolves in a given amount of solvent.'],
            ['Equilibrium shift', 'A change in concentrations that restores equilibrium after a disturbance.']
          ],
          [],
          [
            { title: 'Compare Solubility in Pure Water and Common Ion', prompt: 'Compare the molar solubility of AgCl in pure water versus 0.10 M NaCl.', steps: ['Given: K_sp(AgCl) = 1.8 × 10⁻¹⁰.', 'Formula: in pure water, s = √K_sp; in 0.10 M NaCl, K_sp = s(0.10 + s) ≈ 0.10s.', 'Symbolic solve: pure water s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M; with common ion s = 1.8 × 10⁻¹⁰/0.10 = 1.8 × 10⁻⁹ M.', 'Substitute: values above.', 'Solve with units: 1.3 × 10⁻⁵ M vs 1.8 × 10⁻⁹ M.', 'Sanity check: the common ion lowers solubility by about four orders of magnitude.'], answer: 'Pure water: 1.3 × 10⁻⁵ M; 0.10 M NaCl: 1.8 × 10⁻⁹ M' },
            { title: 'Explain pH Effect on Solubility', prompt: 'Why does CaF₂ become more soluble in acid?', steps: ['Given: CaF₂ in acidic solution.', 'Formula: F⁻ is a weak base; acid protonates it.', 'Symbolic solve: F⁻ + H⁺ → HF removes F⁻ from solution.', 'Substitute: dissolution equilibrium shifts right.', 'Solve with units: solubility increases.', 'Sanity check: removing a product ion drives more dissolution.'], answer: 'Acid protonates F⁻, shifting dissolution right.' }
          ],
          [
            MC('easy', 'What is the common ion effect?', ['A) A solubility increase', 'B) A solubility decrease from an added ion', 'C) A pH change', 'D) A temperature change'], 'B) A solubility decrease from an added ion', 'A common ion reduces solubility.'),
            MC('medium', 'Which anion makes a salt more soluble in acid?', ['A) Cl⁻', 'B) NO₃⁻', 'C) F⁻', 'D) Na⁺'], 'C) F⁻', 'F⁻ is a weak base and is protonated in acid.'),
            H('hard', 'Explain why NaCl solubility is unchanged in acid.', 'Cl⁻ is the conjugate base of a strong acid, so it is not protonated and its solubility is unaffected by pH.', 'Cl⁻ is too weak a base to be protonated.'),
            SA('medium', 'How does Le Châtelier’s principle explain the common ion effect?', 'Adding a product ion shifts the dissolution equilibrium toward reactants, reducing solubility.', 'Added product shifts equilibrium left.'),
            MC('medium', 'Which salt becomes more soluble in acidic solution?', ['A) AgCl', 'B) BaSO₄', 'C) CaCO₃', 'D) NaNO₃'], 'C) CaCO₃', 'Carbonate is a basic anion and is protonated in acid.')
          ],
          ['chem-adv-common-ion']
        )
      ])
    ]
  },
  {
    title: 'Unit 11: Acids, Bases, Buffers & Titration Curves',
    summary: 'Compute pH, buffer capacity, and titration behavior for weak acids and bases.',
    chapters: [
      C('Weak Acids/Bases, K_a, K_b & Polyprotic Acids', [
        S('Autoionization, Strong Acids/Bases & Weak-Acid ICE Tables',
          [
            'Water autoionizes: H₂O ⇌ H⁺ + OH⁻ with K_w = 1.0 × 10⁻¹⁴ at 25 °C.',
            'Strong acids and bases fully dissociate; weak acids and bases only partially dissociate.',
            'For a weak acid, K_a = [H⁺][A⁻]/[HA] and pH is found from an ICE table.',
            'K_a × K_b = K_w for a conjugate acid-base pair.',
            'Percent ionization measures how much of a weak acid dissociates.'
          ],
          [
            ['Autoionization', 'The reaction of water with itself to produce H⁺ and OH⁻.'],
            ['Ion product of water (K_w)', 'K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C.'],
            ['Acid ionization constant (K_a)', 'The equilibrium constant for a weak acid dissociating.'],
            ['Base ionization constant (K_b)', 'The equilibrium constant for a weak base reacting with water.'],
            ['Percent ionization', 'The fraction of weak acid that dissociates, times 100%.'],
            ['Amphiprotic', 'A species that can act as both an acid and a base.']
          ],
          [
            ['Ion Product of Water', 'K_w = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴', String.raw`K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}`, 'At 25 °C.'],
            ['Conjugate Pair Relation', 'K_a K_b = K_w', String.raw`K_a K_b = K_w`, 'For a conjugate acid-base pair.'],
            ['pK Sum', 'pK_a + pK_b = 14', String.raw`\text{p}K_a + \text{p}K_b = 14`, 'At 25 °C.'],
            ['Percent Ionization', '% Ionization = [H⁺]_eq/[HA]_0 × 100%', String.raw`\%\text{ Ionization} = \dfrac{[\text{H}^+]_{\text{eq}}}{[\text{HA}]_0} \times 100\%`, 'Fraction of weak acid dissociated.'],
            ['pKa', 'pK_a = −log K_a', String.raw`\text{p}K_a = -\log K_a`, 'K_a = acid ionization constant.'],
            ['pKb', 'pK_b = −log K_b', String.raw`\text{p}K_b = -\log K_b`, 'K_b = base ionization constant.'],
            ['pH Definition', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Negative base-10 logarithm of hydrogen ion molarity.'],
            ['pOH Definition', 'pOH = −log[OH⁻]', String.raw`\text{pOH} = -\log[\text{OH}^-]`, 'Negative base-10 logarithm of hydroxide ion molarity.'],
            ['Hydrogen Ion from pH', '[H⁺] = 10^(−pH)', String.raw`[\text{H}^+] = 10^{-\text{pH}}`, 'Hydrogen ion molarity from pH.'],
            ['Hydroxide Ion from pOH', '[OH⁻] = 10^(−pOH)', String.raw`[\text{OH}^-] = 10^{-\text{pOH}}`, 'Hydroxide ion molarity from pOH.']
          ],
          [
            { title: 'Find pH of a Weak Acid', prompt: 'Find the pH of 0.10 M acetic acid with K_a = 1.8 × 10⁻⁵.', steps: ['Given: [HA]_0 = 0.10 M, K_a = 1.8 × 10⁻⁵.', 'Formula: K_a = x²/(0.10 − x) ≈ x²/0.10.', 'Symbolic solve: x = √(K_a × 0.10).', 'Substitute: x = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M.', 'Solve with units: pH = −log(1.34 × 10⁻³) = 2.87.', 'Sanity check: weak acid pH is between 1 and 7.'], answer: 'pH = 2.87' },
            { title: 'Find K_b from K_a', prompt: 'Acetic acid has K_a = 1.8 × 10⁻⁵. Find K_b for acetate.', steps: ['Given: K_a = 1.8 × 10⁻⁵.', 'Formula: K_a K_b = K_w.', 'Symbolic solve: K_b = K_w/K_a.', 'Substitute: K_b = 1.0 × 10⁻¹⁴ / 1.8 × 10⁻⁵.', 'Solve with units: K_b = 5.6 × 10⁻¹⁰.', 'Sanity check: the conjugate base of a weak acid is a very weak base.'], answer: '5.6 × 10⁻¹⁰' }
          ],
          [
            MC('easy', 'What is K_w at 25 °C?', ['A) 1.0 × 10⁻¹⁴', 'B) 1.0 × 10⁻⁷', 'C) 1.0 × 10⁻¹', 'D) 1.0'], 'A) 1.0 × 10⁻¹⁴', 'K_w = 1.0 × 10⁻¹⁴ at 25 °C.'),
            MC('medium', 'A strong acid fully dissociates in water.', ['A) True', 'B) False', 'C) Only at high concentration', 'D) Only at low temperature'], 'A) True', 'Strong acids dissociate completely.'),
            H('hard', 'Find the pH of 0.10 M NaOH.', '13.00', 'NaOH is strong: [OH⁻] = 0.10 M; pOH = 1.00; pH = 14.00 − 1.00 = 13.00.'),
            SA('medium', 'Why is percent ionization higher in more dilute weak acid solutions?', 'Dilution shifts the dissociation equilibrium toward more ionization to maintain K_a, increasing percent ionization.', 'Dilution increases percent ionization.'),
            MC('medium', 'For a conjugate pair, K_a × K_b equals what?', ['A) 0', 'B) 1', 'C) K_w', 'D) K_sp'], 'C) K_w', 'K_a K_b = K_w for conjugates.')
          ],
          ['chem-adv-autoionization-ice']
        ),
        S('Salt Hydrolysis & Polyprotic Acids (Intro)',
          [
            'Salts can be acidic, basic, or neutral depending on their ions.',
            'NH₄Cl is acidic because NH₄⁺ is the conjugate acid of a weak base.',
            'NaF is basic because F⁻ is the conjugate base of a weak acid.',
            'NaCl is neutral because both ions come from strong acid and strong base.',
            'Polyprotic acids donate protons in steps, each with its own K_a.'
          ],
          [
            ['Salt hydrolysis', 'The reaction of a salt ion with water to produce H⁺ or OH⁻.'],
            ['Conjugate acid', 'The species formed when a base gains a proton.'],
            ['Conjugate base', 'The species formed when an acid loses a proton.'],
            ['Polyprotic acid', 'An acid that can donate more than one proton.'],
            ['Polyprotic', 'A term for an acid that can donate more than one proton.'],
            ['Acid strength', 'The tendency of an acid to donate a proton.']
          ],
          [
            ['K_b from K_a', 'K_b = K_w ÷ K_a', String.raw`K_b = \dfrac{K_w}{K_a}`, 'Find the conjugate base ionization constant from the acid ionization constant at 25 °C.']
          ],
          [
            { title: 'Classify Salt Solutions', prompt: 'Classify NH₄Cl, NaF, and NaCl as acidic, basic, or neutral.', steps: ['Given: three salts.', 'Formula: hydrolysis of each ion.', 'Symbolic solve: NH₄Cl → acidic (NH₄⁺ hydrolyzes); NaF → basic (F⁻ hydrolyzes); NaCl → neutral.', 'Substitute: as above.', 'Solve with units: acidic, basic, neutral.', 'Sanity check: ions from strong acid/base give neutral salts.'], answer: 'NH₄Cl acidic; NaF basic; NaCl neutral' },
            { title: 'Explain Acid Strength Trend', prompt: 'Why does HClO₄ have more acid strength than HClO?', steps: ['Given: HOCl, HClO₂, HClO₃, HClO₄.', 'Formula: more oxygen atoms withdraw electron density from the O–H bond.', 'Symbolic solve: extra oxygens weaken the O–H bond.', 'Substitute: HClO₄ has the most oxygens.', 'Solve with units: HClO₄ is the strongest.', 'Sanity check: acid strength rises with oxygen count.'], answer: 'More electron-withdrawing oxygens weaken the O–H bond.' }
          ],
          [
            MC('easy', 'Which salt produces an acidic solution?', ['A) NaCl', 'B) NaF', 'C) NH₄Cl', 'D) KNO₃'], 'C) NH₄Cl', 'NH₄⁺ hydrolyzes to produce H⁺.'),
            MC('medium', 'Which salt produces a basic solution?', ['A) NaCl', 'B) NH₄Cl', 'C) NaF', 'D) KBr'], 'C) NaF', 'F⁻ hydrolyzes to produce OH⁻.'),
            H('hard', 'Predict whether K₂CO₃ is acidic, basic, or neutral.', 'Basic', 'K⁺ is a spectator; CO₃²⁻ is the conjugate base of a weak acid and hydrolyzes to produce OH⁻.'),
            SA('medium', 'Why is NaCl a neutral salt?', 'Both Na⁺ and Cl⁻ come from a strong base and a strong acid, so neither hydrolyzes.', 'Strong acid/strong base ions do not hydrolyze.'),
            MC('medium', 'Which acid is the strongest: HClO, HClO₂, HClO₃, or HClO₄?', ['A) HClO', 'B) HClO₂', 'C) HClO₃', 'D) HClO₄'], 'D) HClO₄', 'More oxygens give stronger acid.')
          ],
          ['chem-adv-acid-strength']
        )
      ]),
      C('Buffers, Henderson-Hasselbalch & Titration Curves', [
        S('Buffers & Henderson-Hasselbalch Equation',
          [
            'A buffer contains a weak acid and its conjugate base in comparable amounts.',
            'Buffers resist pH change when small amounts of acid or base are added.',
            'The Henderson-Hasselbalch equation is pH = pK_a + log([A⁻]/[HA]).',
            'Buffer capacity is greatest when pH ≈ pK_a.',
            'Added strong acid converts A⁻ to HA; added strong base converts HA to A⁻.'
          ],
          [
            ['Buffer', 'A solution that resists pH change when small amounts of acid or base are added.'],
            ['Henderson-Hasselbalch equation', 'pH = pK_a + log([A⁻]/[HA]).'],
            ['Buffer capacity', 'The amount of acid or base a buffer can absorb before pH changes significantly.'],
            ['Conjugate pair', 'A weak acid and its conjugate base.'],
            ['pK_a', 'The negative logarithm of K_a.']
          ],
          [
            ['Henderson-Hasselbalch', 'pH = pK_a + log([A⁻]/[HA])', String.raw`\text{pH} = \text{p}K_a + \log\!\left(\dfrac{[\text{A}^-]}{[\text{HA}]}\right)`, 'Relates buffer pH to the ratio of conjugate base to acid.'],
            ['pH + pOH Relation', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'At 25 °C in aqueous solution.']
          ],
          [
            { title: 'Design a Buffer', prompt: 'You need a buffer at pH 4.75. Acetic acid has pK_a = 4.75. What [A⁻]/[HA] ratio is needed?', steps: ['Given: target pH = 4.75, pK_a = 4.75.', 'Formula: pH = pK_a + log([A⁻]/[HA]).', 'Symbolic solve: 4.75 = 4.75 + log(ratio); log(ratio) = 0.', 'Substitute: ratio = 10⁰ = 1.', 'Solve with units: [A⁻]/[HA] = 1.', 'Sanity check: equal amounts of acid and conjugate base give pH = pK_a.'], answer: '[A⁻]/[HA] = 1' },
            { title: 'Find pH After Adding Base to a Buffer', prompt: 'A buffer has 0.10 M HA and 0.10 M A⁻. Add 0.010 M OH⁻. Find the new pH (pK_a = 4.75).', steps: ['Given: [HA] = 0.10, [A⁻] = 0.10, add 0.010 M OH⁻.', 'Formula: stoichiometry then Henderson-Hasselbalch.', 'Symbolic solve: OH⁻ converts HA to A⁻: [HA] = 0.090, [A⁻] = 0.110.', 'Substitute: pH = 4.75 + log(0.110/0.090).', 'Solve with units: pH = 4.75 + 0.087 = 4.84.', 'Sanity check: adding base raises pH only slightly.'], answer: 'pH = 4.84' }
          ],
          [
            MC('easy', 'What is a buffer?', ['A) A strong acid solution', 'B) A weak acid plus its conjugate base', 'C) A pure water solution', 'D) A salt solution'], 'B) A weak acid plus its conjugate base', 'Buffers contain a conjugate pair.'),
            MC('medium', 'When is buffer capacity greatest?', ['A) When [A⁻] ≫ [HA]', 'B) When [HA] ≫ [A⁻]', 'C) When pH ≈ pK_a', 'D) When pH = 7'], 'C) When pH ≈ pK_a', 'Buffer capacity peaks near pK_a.'),
            H('hard', 'A buffer has [A⁻]/[HA] = 2.0 and pK_a = 5.00. Find its pH.', '5.30', 'pH = 5.00 + log(2.0) = 5.00 + 0.30 = 5.30.'),
            SA('medium', 'Why does a buffer resist pH change?', 'Added acid or base is consumed by the conjugate pair, so the [A⁻]/[HA] ratio changes only slightly.', 'The conjugate pair neutralizes added acid/base.'),
            MC('medium', 'What happens to a buffer when strong acid is added?', ['A) pH drops sharply', 'B) A⁻ converts to HA', 'C) HA converts to A⁻', 'D) Nothing'], 'B) A⁻ converts to HA', 'Added H⁺ reacts with A⁻ to form HA.')
          ],
          ['chem-adv-buffer-zone']
        ),
        S('Weak Acid–Strong Base Titrations & Half-Equivalence Point',
          [
            'A weak acid–strong base titration curve has four regions: initial, buffer, equivalence, and excess base.',
            'At the half-equivalence point, pH = pK_a.',
            'At the equivalence point, pH > 7 because the conjugate base hydrolyzes.',
            'The buffer region spans roughly pK_a ± 1.',
            'Indicator choice depends on the pH at the equivalence point.'
          ],
          [
            ['Half-equivalence point', 'The point where half the acid has been neutralized and pH = pK_a.'],
            ['Equivalence point', 'The point where moles of acid equal moles of base.'],
            ['Buffer region', 'The part of the titration curve where pH changes slowly.'],
            ['Indicator', 'A substance that changes color over a specific pH range.'],
            ['Titration curve', 'A graph of pH versus volume of titrant added.']
          ],
          [
            ['Half-Equivalence pH', 'pH_half-equiv = pK_a', String.raw`\text{pH}_{\text{half-equiv}} = \text{p}K_a`, 'At half-equivalence, pH equals pK_a.'],
            ['1:1 Neutralization / Titration', 'M_A V_A = M_B V_B', String.raw`M_A V_A = M_B V_B`, 'M_A, V_A = molarity and volume of acid; M_B, V_B = molarity and volume of base.']
          ],
          [
            { title: 'Read a Titration Curve', prompt: 'A weak acid–strong base titration has pK_a = 4.75. What is the pH at the half-equivalence point?', steps: ['Given: pK_a = 4.75.', 'Formula: pH_half-equiv = pK_a.', 'Symbolic solve: substitute directly.', 'Substitute: 4.75.', 'Solve with units: pH = 4.75.', 'Sanity check: half-equivalence occurs at the midpoint of the buffer region.'], answer: '4.75' },
            { title: 'Predict Equivalence pH', prompt: 'Is the equivalence point pH of a weak acid–strong base titration above, below, or equal to 7?', steps: ['Given: weak acid + strong base.', 'Formula: at equivalence, the conjugate base hydrolyzes.', 'Symbolic solve: A⁻ + H₂O ⇌ HA + OH⁻.', 'Substitute: OH⁻ is produced.', 'Solve with units: pH > 7.', 'Sanity check: the conjugate base makes the solution basic.'], answer: 'Above 7 (basic)' }
          ],
          [
            MC('easy', 'What is the pH at the half-equivalence point of a weak acid titration?', ['A) 7', 'B) 0', 'C) pK_a', 'D) 14'], 'C) pK_a', 'At half-equivalence, pH = pK_a.'),
            MC('medium', 'What is the pH at the equivalence point of a weak acid–strong base titration?', ['A) 7', 'B) > 7', 'C) < 7', 'D) 0'], 'B) > 7', 'The conjugate base makes the solution basic.'),
            H('hard', 'A weak acid has pK_a = 5.00. The initial pH of 0.10 M acid is about 3.0. Estimate the pH at the start of the buffer region after adding a little base.', 'About 4.0–4.5', 'The buffer region spans pK_a ± 1, so the pH rises from ~3.0 toward 4.0–5.0.'),
            SA('medium', 'Why is the equivalence point pH not 7 in a weak acid–strong base titration?', 'The conjugate base of the weak acid hydrolyzes to produce OH⁻, making the solution basic.', 'Conjugate base hydrolysis raises pH.'),
            MC('medium', 'Which indicator is best for a weak acid–strong base titration with equivalence pH ≈ 8.7?', ['A) Methyl orange (3.1–4.4)', 'B) Phenolphthalein (8.2–10.0)', 'C) Bromothymol blue (6.0–7.6)', 'D) Litmus (4.5–8.3)'], 'B) Phenolphthalein (8.2–10.0)', 'The indicator range should bracket the equivalence pH.')
          ],
          ['chem-adv-weak-titration']
        )
      ])
    ]
  },
  {
    title: 'Unit 12: Electrochemistry & Nuclear Chemistry',
    summary: 'Relate cell potentials to free energy, use Faraday’s law, and analyze nuclear decay and binding energy.',
    chapters: [
      C('Galvanic/Electrolytic Cells, Nernst & Faraday’s Law', [
        S('Standard Reduction Potentials, ΔG° & Nernst Equation',
          [
            'Standard cell potential is E°_cell = E°_cathode − E°_anode.',
            'A positive E°_cell means the reaction is spontaneous under standard conditions.',
            'Standard free energy relates to cell potential: ΔG° = −nFE°_cell.',
            'The equilibrium constant relates to cell potential: E°_cell = (RT/nF) ln K.',
            'The Nernst equation gives nonstandard cell potential: E_cell = E°_cell − (0.0592 V/n) log Q at 25 °C.'
          ],
          [
            ['Standard reduction potential (E°)', 'The potential for a half-reaction under standard conditions.'],
            ['Cell potential (E_cell)', 'The voltage of an electrochemical cell.'],
            ['Faraday constant (F)', 'F = 96,485 C/mol e⁻.'],
            ['Nernst equation', 'E_cell = E°_cell − (0.0592 V/n) log Q at 25 °C.'],
            ['Line notation', 'A shorthand for a galvanic cell: anode | anode ion || cathode ion | cathode.'],
            ['Galvanic (voltaic) cell', 'An electrochemical cell that uses a spontaneous redox reaction to make electrical energy.'],
            ['Salt bridge', 'A tube of electrolyte that connects two half-cells and keeps charge neutral.'],
            ['Standard reduction potential', 'The reduction potential of a half-reaction at 1 M, 1 atm, and 25 °C.'],
            ['Faraday constant', 'The charge of one mole of electrons, F = 96,485 C/mol e⁻.'],
            ['Anode', 'The electrode where oxidation occurs; electrons leave the cell at the anode.'],
            ['Cathode', 'The electrode where reduction occurs; electrons enter the cell at the cathode.']
          ],
          [
            ['Standard Cell Potential', 'E°_cell = E°_cathode − E°_anode', String.raw`E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}`, 'Cathode reduction potential minus anode reduction potential.'],
            ['ΔG° from E°', 'ΔG° = −n F E°_cell', String.raw`\Delta G^\circ = -n F E^\circ_{\text{cell}}`, 'F = 96,485 C/mol e⁻.'],
            ['Nernst Equation', 'E_cell = E°_cell − (0.0592 V/n) log Q', String.raw`E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{0.0592\text{ V}}{n}\log Q`, 'At 25 °C.'],
            ['Cell Potential and K', 'E°_cell = (RT / nF) ln K', String.raw`E^\circ_{\text{cell}} = \dfrac{RT}{nF}\ln K`, 'R = 8.314 J/(mol·K); T = temperature; n = moles of electrons; F = Faraday constant; K = equilibrium constant.'],
            ['Nonstandard Free Energy', 'ΔG = −n F E_cell', String.raw`\Delta G = -n F E_{\text{cell}}`, 'n = moles of electrons; F = Faraday constant; E_cell = cell potential.']
          ],
          [
            { title: 'Compute Cell Potential and Spontaneity', prompt: 'A galvanic cell has E°_cathode = +0.80 V and E°_anode = −0.14 V. Find E°_cell and state if it is spontaneous.', steps: ['Given: E°_cathode = +0.80 V, E°_anode = −0.14 V.', 'Formula: E°_cell = E°_cathode − E°_anode.', 'Symbolic solve: substitute directly.', 'Substitute: 0.80 − (−0.14).', 'Solve with units: E°_cell = 0.94 V.', 'Sanity check: positive E°_cell means spontaneous.'], answer: 'E°_cell = 0.94 V; spontaneous' },
            { title: 'Relate E°_cell to ΔG°', prompt: 'For a 2-electron transfer with E°_cell = 1.10 V, find ΔG°.', steps: ['Given: n = 2, E°_cell = 1.10 V.', 'Formula: ΔG° = −nFE°_cell.', 'Symbolic solve: substitute directly.', 'Substitute: −(2)(96,485)(1.10).', 'Solve with units: ΔG° = −212,267 J ≈ −212 kJ.', 'Sanity check: positive E°_cell gives negative ΔG°.'], answer: '−212 kJ' }
          ],
          [
            MC('easy', 'Where does oxidation occur?', ['A) Anode', 'B) Cathode', 'C) Salt bridge', 'D) Voltmeter'], 'A) Anode', 'Oxidation occurs at the anode.'),
            MC('medium', 'What does a positive E°_cell indicate?', ['A) Spontaneous reaction', 'B) Nonspontaneous reaction', 'C) No reaction', 'D) Electrolysis required'], 'A) Spontaneous reaction', 'Positive cell potential means spontaneous.'),
            H('hard', 'Find E_cell at 25 °C for a cell with E°_cell = 1.10 V, n = 2, and Q = 0.10.', '1.13 V', 'E_cell = 1.10 − (0.0592/2) log(0.10) = 1.10 − (0.0296)(−1) = 1.13 V.'),
            SA('medium', 'Why does E_cell change as a reaction proceeds?', 'As reactants are consumed and products form, Q changes, so the Nernst equation gives a different E_cell.', 'Changing Q changes E_cell.'),
            MC('medium', 'What is the sign of E°_cell for a nonspontaneous reaction?', ['A) Positive', 'B) Negative', 'C) Zero', 'D) Infinite'], 'B) Negative', 'Nonspontaneous reactions have negative E°_cell.')
          ],
          ['chem-adv-cell-notation']
        ),
        S('Electrolytic Cells & Faraday’s Law of Electrolysis',
          [
            'Electrolytic cells use electrical energy to drive nonspontaneous reactions.',
            'In electrolysis, the anode is positive and the cathode is negative.',
            'Faraday’s law relates charge, current, and time: q = I t.',
            'Moles of electrons equal q/F, where F = 96,485 C/mol e⁻.',
            'The mass deposited or gas evolved depends on the half-reaction stoichiometry.'
          ],
          [
            ['Electrolytic cell', 'A cell that uses electrical energy to drive a nonspontaneous reaction.'],
            ['Faraday’s law', 'The amount of substance produced is proportional to the charge passed.'],
            ['Current (I)', 'The rate of charge flow, measured in amperes (C/s).'],
            ['Charge (q)', 'The total electrical charge passed, q = I t.'],
            ['Electroplating', 'Depositing a metal onto a surface by electrolysis.'],
            ['Overpotential', 'The extra voltage needed beyond the theoretical value to drive an electrolysis reaction.'],
            ['Electrolysis', 'The use of electrical energy to drive a nonspontaneous chemical reaction.']
          ],
          [
            ['Charge', 'q = I t', String.raw`q = I t`, 'Current times time.'],
            ['Moles of Electrons', 'n_e⁻ = I t / F', String.raw`n_{e^-} = \dfrac{I t}{F}`, 'F = 96,485 C/mol e⁻.'],
            ['Moles of Electrons from Charge', 'n_e⁻ = q ÷ F', String.raw`n_{e^-} = \dfrac{q}{F}`, 'Charge divided by the Faraday constant.'],
            ['Mass Deposited by Electrolysis', 'm_deposited = (I t ÷ (n F)) × M', String.raw`m_{\text{deposited}} = \left(\dfrac{I t}{n F}\right) \times M`, 'I = current; t = time; n = electrons per ion; F = Faraday constant; M = molar mass.']
          ],
          [
            { title: 'Find Charge and Moles of Electrons', prompt: 'A current of 2.0 A flows for 100 s. How many moles of electrons pass?', steps: ['Given: I = 2.0 A, t = 100 s.', 'Formula: q = I t; n = q/F.', 'Symbolic solve: q = 2.0 × 100 = 200 C; n = 200/96,485.', 'Substitute: values above.', 'Solve with units: n = 2.07 × 10⁻³ mol e⁻.', 'Sanity check: a small current for 100 s passes a small amount of charge.'], answer: '2.07 × 10⁻³ mol e⁻' },
            { title: 'Mass Deposited by Electrolysis', prompt: 'How many grams of Cu (M = 63.5, n = 2 e⁻) deposit from 2.0 A for 965 s?', steps: ['Given: I = 2.0 A, t = 965 s, n = 2.', 'Formula: q = I t; n_e = q/F; mol Cu = n_e/2.', 'Symbolic solve: q = 2.0 × 965 = 1,930 C; n_e = 1930/96,485 = 0.0200 mol; mol Cu = 0.0100 mol.', 'Substitute: values above.', 'Solve with units: mass = 0.0100 × 63.5 = 0.635 g.', 'Sanity check: about 0.6 g of copper deposits.'], answer: '0.635 g Cu' }
          ],
          [
            MC('easy', 'What does an electrolytic cell do?', ['A) Uses electricity to drive a nonspontaneous reaction', 'B) Produces electricity spontaneously', 'C) Stores heat', 'D) Measures pH'], 'A) Uses electricity to drive a nonspontaneous reaction', 'Electrolysis uses electrical energy to force a reaction.'),
            MC('medium', 'In an electrolytic cell, what is the sign of the anode?', ['A) Positive', 'B) Negative', 'C) Neutral', 'D) Alternating'], 'A) Positive', 'In electrolysis the anode is positive.'),
            H('hard', 'How long must 3.0 A flow to deposit 1.00 g of Ag (M = 107.9, n = 1)?', '3.0 × 10² s (≈ 323 s)', 'mol Ag = 1.00/107.9 = 0.00927 mol; q = 0.00927 × 96,485 = 894 C; t = q/I = 894/3.0 = 298 s ≈ 3.0 × 10² s.'),
            SA('medium', 'Why is the cathode negative in an electrolytic cell?', 'The external power supply pushes electrons to the cathode, making it negative so reduction can occur there.', 'Electrons are forced to the cathode.'),
            MC('medium', 'Which law relates charge to mass deposited?', ['A) Ohm’s law', 'B) Faraday’s law', 'C) Hess’s law', 'D) Raoult’s law'], 'B) Faraday’s law', 'Faraday’s law relates charge to amount of substance.')
          ],
          ['chem-adv-electrolysis']
        )
      ]),
      C('Nuclear Decay, Half-Life & Binding Energy', [
        S('Nuclear Stability, Decay Modes & First-Order Half-Life',
          [
            'Nuclear stability depends on the neutron-to-proton ratio and the band of stability.',
            'Alpha decay emits a helium nucleus (⁴₂He) and lowers Z by 2 and A by 4.',
            'Beta decay (β⁻) converts a neutron to a proton, raising Z by 1 while A stays the same.',
            'Positron emission (β⁺) and electron capture convert a proton to a neutron, lowering Z by 1.',
            'Radioactive decay is first order: ln(N_t/N_0) = −kt and t₁/₂ = 0.693/k.'
          ],
          [
            ['Alpha decay', 'Emission of a helium nucleus (⁴₂He).'],
            ['Beta decay (β⁻)', 'A neutron converts to a proton, emitting an electron.'],
            ['Positron emission (β⁺)', 'A proton converts to a neutron, emitting a positron.'],
            ['Electron capture', 'A proton captures an electron and becomes a neutron.'],
            ['Band of stability', 'The region of stable n/p ratios on a plot of N versus Z.'],
            ['Decay constant', 'The first-order rate constant k that sets how fast a radioactive sample decays.']
          ],
          [
            ['First-Order Decay', 'ln(N_t/N_0) = −kt', String.raw`\ln\!\left(\dfrac{N_t}{N_0}\right) = -kt`, 'N_t and N_0 are amounts at time t and 0.'],
            ['Half-Life', 't₁/₂ = 0.693/k', String.raw`t_{1/2} = \dfrac{0.693}{k}`, 'Half-life for first-order decay.'],
            ['Amount After Decay', 'N_t = N_0 (½)^(t ÷ t₁/₂)', String.raw`N_t = N_0\left(\dfrac{1}{2}\right)^{t/t_{1/2}}`, 'Amount remaining after t equals initial amount times one-half raised to the number of half-lives.']
          ],
          [
            { title: 'Balance an Alpha Decay', prompt: 'Uranium-238 undergoes alpha decay. Predict the daughter isotope.', steps: ['Given: ²³⁸₉₂U undergoes α decay.', 'Formula: alpha decay loses 4 mass units and 2 protons.', 'Symbolic solve: A = 238 − 4 = 234; Z = 92 − 2 = 90.', 'Substitute: element 90 is thorium.', 'Solve with units: ²³⁴₉₀Th + ⁴₂He.', 'Sanity check: mass and charge balance.'], answer: '²³⁴₉₀Th + ⁴₂He' },
            { title: 'Half-Life Calculation', prompt: 'A 120 g sample with half-life 8 days decays for 24 days. How much remains?', steps: ['Given: N_0 = 120 g, t₁/₂ = 8 days, t = 24 days.', 'Formula: N_t = N_0(1/2)^n where n = t/t₁/₂.', 'Symbolic solve: n = 24/8 = 3.', 'Substitute: N_t = 120 × (1/2)³.', 'Solve with units: N_t = 15 g.', 'Sanity check: three half-lives reduce the amount by a factor of 8.'], answer: '15 g' }
          ],
          [
            MC('easy', 'What particle is emitted in alpha decay?', ['A) Electron', 'B) Helium nucleus', 'C) Photon', 'D) Proton only'], 'B) Helium nucleus', 'Alpha particles are helium nuclei (⁴₂He).'),
            MC('medium', 'What happens to atomic number in beta decay?', ['A) Increases by 1', 'B) Decreases by 2', 'C) Unchanged', 'D) Decreases by 1'], 'A) Increases by 1', 'A neutron becomes a proton, raising Z by 1.'),
            H('hard', 'A sample has 80 g remaining after 2 half-lives. What was the original mass?', '320 g', '80 = N_0 × (1/2)² = N_0/4; N_0 = 320 g.'),
            SA('medium', 'Why does a high neutron-to-proton ratio lead to beta decay?', 'Too many neutrons make the nucleus unstable; a neutron converts to a proton, lowering the n/p ratio.', 'Beta decay reduces n/p ratio.'),
            MC('medium', 'Which decay mode increases the atomic number by 1?', ['A) Alpha decay', 'B) Beta decay', 'C) Positron emission', 'D) Electron capture'], 'B) Beta decay', 'β⁻ decay raises Z by 1.')
          ],
          ['chem-adv-band-stability']
        ),
        S('Mass Defect, Binding Energy, Fission & Fusion',
          [
            'Mass defect is the difference between the mass of a nucleus and the sum of its nucleon masses.',
            'Binding energy is the energy released when nucleons combine, found from E = Δmc².',
            '1 amu ≈ 931.5 MeV, so binding energy in MeV equals mass defect in amu times 931.5.',
            'Binding energy per nucleon peaks near iron-56, making it the most stable nucleus.',
            'Fission splits heavy nuclei and fusion combines light nuclei; both release energy.'
          ],
          [
            ['Mass defect (Δm)', 'The difference between a nucleus’s mass and the sum of its nucleon masses.'],
            ['Mass defect', 'The difference between the mass of a nucleus and the total mass of its separate nucleons.'],
            ['Binding energy', 'The energy that holds a nucleus together, E = Δmc².'],
            ['Fission', 'The splitting of a heavy nucleus into smaller nuclei.'],
            ['Fusion', 'The combining of light nuclei into a heavier nucleus.'],
            ['Binding energy per nucleon', 'Binding energy divided by mass number; it peaks near Fe-56.'],
            ['Chain reaction', 'A self-sustaining fission process in which released neutrons trigger more fission events.']
          ],
          [
            ['Mass-Energy Equivalence', 'E = Δmc²', String.raw`E = \Delta m c^2`, 'Mass defect converted to energy; 1 amu ≈ 931.5 MeV.']
          ],
          [
            { title: 'Find Binding Energy from Mass Defect', prompt: 'A nucleus has a mass defect of 0.500 amu. Find its binding energy in MeV.', steps: ['Given: Δm = 0.500 amu.', 'Formula: E = Δm × 931.5 MeV/amu.', 'Symbolic solve: substitute directly.', 'Substitute: 0.500 × 931.5.', 'Solve with units: E = 465.75 MeV.', 'Sanity check: a fraction of an amu gives hundreds of MeV.'], answer: '466 MeV' },
            { title: 'Compare Fission and Fusion', prompt: 'Which process, fission or fusion, releases more energy per unit mass?', steps: ['Given: fission and fusion.', 'Formula: binding energy per nucleon curve.', 'Symbolic solve: fusion of light nuclei releases more energy per unit mass than fission of heavy nuclei.', 'Substitute: compare regions on the binding energy curve.', 'Solve with units: fusion releases more energy per unit mass.', 'Sanity check: the Sun uses fusion for this reason.'], answer: 'Fusion releases more energy per unit mass.' }
          ],
          [
            MC('easy', 'What is mass defect?', ['A) The mass of an electron', 'B) The difference between nuclear mass and nucleon masses', 'C) The mass of a neutron', 'D) The mass of a proton'], 'B) The difference between nuclear mass and nucleon masses', 'Mass defect is the missing mass in a nucleus.'),
            MC('medium', 'Which nucleus is the most stable?', ['A) Hydrogen-1', 'B) Iron-56', 'C) Uranium-238', 'D) Helium-4'], 'B) Iron-56', 'Binding energy per nucleon peaks near Fe-56.'),
            H('hard', 'Convert 0.200 amu to energy in MeV.', '186.3 MeV', 'E = 0.200 × 931.5 = 186.3 MeV.'),
            SA('medium', 'Why does fission release energy?', 'The products have higher binding energy per nucleon than the heavy reactant, so mass converts to energy.', 'Products are more stable, releasing energy.'),
            MC('medium', 'Which process powers the Sun?', ['A) Fission', 'B) Fusion', 'C) Radioactive decay', 'D) Combustion'], 'B) Fusion', 'The Sun fuses hydrogen into helium.')
          ],
          ['chem-adv-nuclear-binding']
        )
      ])
    ]
  }
];
