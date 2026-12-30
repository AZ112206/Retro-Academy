// advanced.part2.mjs — Advanced Chemistry Units 4–6 (chapters 7–12).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart2 = [
  {
    title: 'Unit 4: Intermolecular Forces, Phase Behavior & Solid Types',
    summary: 'Explain IMF trends, phase diagrams, and solid structures with quantitative reasoning.',
    chapters: [
      C('Intermolecular Forces & Surface Properties', [
        S('Polarizability, London Dispersion, Dipole-Dipole & H-Bonding',
          [
            'Ion–dipole forces are the strongest intermolecular force, followed by hydrogen bonding, dipole–dipole, and London dispersion.',
            'Hydrogen bonding requires H bonded to N, O, or F and strongly raises boiling points.',
            'London dispersion forces are present in all molecules and grow with polarizability and molar mass.',
            'Larger, more polarizable electron clouds produce stronger temporary dipoles.',
            'IMF strength predicts boiling point, vapor pressure, viscosity, and surface tension.'
          ],
          [
            ['Ion–dipole force', 'An attraction between an ion and a polar molecule.'],
            ['Hydrogen bond', 'A strong attractive force between H on N, O, or F and a lone pair on another molecule.'],
            ['London dispersion force', 'A temporary dipole attraction present in all molecules.'],
            ['Polarizability', 'The ease with which an electron cloud is distorted to form a temporary dipole.'],
            ['Dipole–dipole force', 'An attraction between the positive end of one polar molecule and the negative end of another.'],
            ['Induced dipole', 'A temporary dipole created when an electric field or nearby dipole distorts an electron cloud.'],
            ['Dispersion polarizability', 'The ease of distorting an electron cloud that sets the strength of London dispersion forces.'],
            ['van der Waals forces', 'The weak intermolecular attractions, including dispersion, dipole–dipole, and induction forces.'],
            ['Surface tension', 'The energy needed to increase the surface area of a liquid, caused by unbalanced attractive forces at the surface.']
          ],
          [],
          [
            { title: 'Rank Boiling Points', prompt: 'Rank HF, HCl, and HBr by boiling point.', steps: ['Given: HF, HCl, HBr.', 'Formula: IMF ranking ion–dipole > H-bond > dipole–dipole > dispersion.', 'Symbolic solve: HF forms hydrogen bonds, so it has the highest boiling point.', 'Substitute: HBr is larger and more polarizable than HCl, so dispersion is stronger in HBr.', 'Solve with units: HF > HBr > HCl.', 'Sanity check: hydrogen bonding dominates over dispersion.'], answer: 'HF > HBr > HCl' },
            { title: 'Identify the Dominant IMF', prompt: 'What is the dominant intermolecular force between HCl molecules?', steps: ['Given: HCl is polar.', 'Formula: IMF ranking.', 'Symbolic solve: HCl has dipole–dipole attractions.', 'Substitute: dispersion is also present but weaker.', 'Solve with units: dipole–dipole forces dominate.', 'Sanity check: H is not bonded to N, O, or F, so no hydrogen bonding.'], answer: 'Dipole–dipole forces' }
          ],
          [
            MC('easy', 'Which intermolecular force is strongest?', ['A) London dispersion', 'B) Dipole–dipole', 'C) Hydrogen bonding', 'D) Ion–dipole'], 'D) Ion–dipole', 'Ion–dipole attractions are the strongest listed.'),
            MC('medium', 'Which molecule can form hydrogen bonds?', ['A) CH₄', 'B) H₂S', 'C) NH₃', 'D) CO₂'], 'C) NH₃', 'N–H bonds allow hydrogen bonding.'),
            H('hard', 'Why does I₂ have a higher boiling point than Cl₂?', 'I₂ has more electrons and is more polarizable, so its London dispersion forces are stronger than those in Cl₂.', 'Larger electron clouds strengthen dispersion.'),
            SA('medium', 'Why does ice float on liquid water?', 'Hydrogen bonds lock water into an open crystal lattice with lower density than liquid water, so ice floats.', 'Open hydrogen-bonded lattice is less dense than liquid.'),
            MC('medium', 'Which substance has the highest surface tension?', ['A) Hexane', 'B) Ethanol', 'C) Water', 'D) Diethyl ether'], 'C) Water', 'Water has strong hydrogen bonding, giving it high surface tension.')
          ],
          ['chem-adv-imf-boiling']
        ),
        S('Vapor Pressure, Clausius-Clapeyron (Concept) & Capillary Action',
          [
            'Vapor pressure is the pressure of a gas in equilibrium with its liquid at a given temperature.',
            'Vapor pressure rises with temperature because more molecules have enough energy to escape.',
            'The normal boiling point occurs when vapor pressure equals 1 atm.',
            'Stronger intermolecular forces give lower vapor pressure and a higher boiling point.',
            'Capillary action comes from the balance between adhesion to the walls and cohesion between liquid molecules.'
          ],
          [
            ['Vapor pressure', 'The pressure exerted by a vapor in equilibrium with its liquid.'],
            ['Normal boiling point', 'The temperature at which vapor pressure equals 1 atm.'],
            ['Adhesion', 'The attraction between a liquid and a solid surface.'],
            ['Cohesion', 'The attraction between molecules of the same liquid.'],
            ['Clausius-Clapeyron equation', 'A relation between vapor pressure and temperature.'],
            ['Heat of vaporization', 'The enthalpy change when one mole of a liquid vaporizes at constant pressure.'],
            ['Capillary action', 'The rise or fall of a liquid in a narrow tube caused by adhesion and cohesion.']
          ],
          [
            ['Clausius-Clapeyron (2-Point)', 'ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁)', String.raw`\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta H_{\text{vap}}}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`, 'P₁, P₂ = vapor pressures; ΔH_vap = enthalpy of vaporization; R = 8.314 J/(mol·K); T₁, T₂ = absolute temperatures.']
          ],
          [
            { title: 'Read a Vapor Pressure Curve', prompt: 'At what temperature does a liquid boil if its vapor pressure reaches 760 mmHg at 82 °C?', steps: ['Given: vapor pressure = 760 mmHg at 82 °C.', 'Formula: normal boiling point occurs at P_vap = 1 atm = 760 mmHg.', 'Symbolic solve: the boiling point is the temperature where P_vap = 760 mmHg.', 'Substitute: 82 °C.', 'Solve with units: T_b = 82 °C.', 'Sanity check: 760 mmHg is standard atmospheric pressure.'], answer: '82 °C' },
            { title: 'Explain Capillary Rise', prompt: 'Why does water rise in a glass capillary tube?', steps: ['Given: water in a glass tube.', 'Formula: adhesion vs. cohesion.', 'Symbolic solve: water molecules adhere to glass more strongly than they cohere to each other.', 'Substitute: adhesion > cohesion.', 'Solve with units: the liquid rises until gravity balances the capillary force.', 'Sanity check: mercury, with cohesion > adhesion, is depressed instead.'], answer: 'Adhesion exceeds cohesion, so water rises.' }
          ],
          [
            MC('easy', 'What is the normal boiling point defined by?', ['A) P_vap = 0', 'B) P_vap = 1 atm', 'C) P_vap = 2 atm', 'D) T = 0 °C'], 'B) P_vap = 1 atm', 'Normal boiling point occurs at 1 atm.'),
            MC('medium', 'Which liquid has the highest vapor pressure at a given temperature?', ['A) Water', 'B) Ethanol', 'C) Diethyl ether', 'D) Glycerol'], 'C) Diethyl ether', 'Weaker intermolecular forces give higher vapor pressure.'),
            H('hard', 'Why does a stronger intermolecular force lower vapor pressure?', 'Stronger attractions hold molecules in the liquid, so fewer molecules escape into the vapor phase, lowering P_vap.', 'Stronger IMFs reduce evaporation.'),
            SA('medium', 'What does a vapor pressure curve crossing 760 mmHg indicate?', 'It indicates the normal boiling point, the temperature at which the liquid boils at 1 atm.', 'The curve crossing 760 mmHg gives T_b.'),
            MC('medium', 'Capillary depression occurs when cohesion is greater than adhesion.', ['A) True', 'B) False', 'C) Only for water', 'D) Only for mercury'], 'A) True', 'When cohesion exceeds adhesion, the liquid is depressed, as with mercury in glass.')
          ],
          ['chem-adv-vapor-pressure']
        )
      ]),
      C('Phase Diagrams & Classification of Solids', [
        S('Phase Diagrams (H₂O vs CO₂) & Supercritical Fluids',
          [
            'A phase diagram shows which phase is stable at each pressure and temperature.',
            'The triple point is where solid, liquid, and gas coexist; the critical point ends the liquid-gas line.',
            'Water has a negative melting slope because ice is less dense than liquid water.',
            'Carbon dioxide has a positive melting slope and sublimes at 1 atm.',
            'Above the critical point, a substance becomes a supercritical fluid with properties of both liquid and gas.'
          ],
          [
            ['Triple point', 'The P and T where solid, liquid, and gas coexist in equilibrium.'],
            ['Critical point', 'The end of the liquid-gas curve; above it the phases merge.'],
            ['Supercritical fluid', 'A state above the critical point with no distinct liquid or gas phase.'],
            ['Sublimation', 'A phase change directly from solid to gas.'],
            ['Melting slope', 'The slope of the solid-liquid line; negative for water, positive for most substances.'],
            ['Phase boundary', 'A line on a phase diagram where two phases coexist in equilibrium.']
          ],
          [],
          [
            { title: 'Compare H₂O and CO₂ Phase Diagrams', prompt: 'How does the solid-liquid line slope differ between H₂O and CO₂?', steps: ['Given: H₂O and CO₂ phase diagrams.', 'Formula: slope = ΔP/ΔT along the solid-liquid line.', 'Symbolic solve: water’s slope is negative; CO₂’s slope is positive.', 'Substitute: ice melts under pressure, so water’s slope is negative.', 'Solve with units: H₂O slope < 0; CO₂ slope > 0.', 'Sanity check: most substances, including CO₂, have positive slopes.'], answer: 'H₂O has a negative slope; CO₂ has a positive slope.' },
            { title: 'Identify the Triple Point', prompt: 'What phases coexist at the triple point?', steps: ['Given: the triple point on a phase diagram.', 'Formula: triple point = solid + liquid + gas.', 'Symbolic solve: all three phases have equal chemical potential.', 'Substitute: solid, liquid, and gas.', 'Solve with units: three phases coexist.', 'Sanity check: the triple point is a single (P, T) point.'], answer: 'Solid, liquid, and gas' }
          ],
          [
            MC('easy', 'What is the triple point?', ['A) Where solid and liquid meet', 'B) Where solid, liquid, and gas coexist', 'C) Where liquid and gas merge', 'D) Absolute zero'], 'B) Where solid, liquid, and gas coexist', 'The triple point has all three phases in equilibrium.'),
            MC('medium', 'Why does ice float on water?', ['A) Ice is denser', 'B) Liquid water is denser than ice', 'C) Ice has no hydrogen bonds', 'D) Ice is warmer'], 'B) Liquid water is denser than ice', 'Water’s density anomaly gives a negative melting slope.'),
            H('hard', 'Why does CO₂ sublime at 1 atm?', 'At 1 atm, CO₂ is below its triple point pressure, so heating solid CO₂ turns it directly into gas.', 'CO₂’s triple point is above 1 atm, so it sublimes.'),
            SA('medium', 'What is a supercritical fluid?', 'A state above the critical temperature and pressure that has no distinct liquid or gas phase.', 'Above the critical point, phases merge.'),
            MC('medium', 'Which substance has a negative solid-liquid slope?', ['A) CO₂', 'B) Water', 'C) Iron', 'D) NaCl'], 'B) Water', 'Water is the common exception with a negative melting slope.')
          ],
          ['chem-adv-phase-compare']
        ),
        S('Ionic, Molecular, Metallic & Covalent-Network Solids',
          [
            'Ionic solids have high melting points, are hard and brittle, and conduct only when molten or dissolved.',
            'Molecular solids are held by intermolecular forces and have low melting points.',
            'Metallic solids conduct electricity and heat because of delocalized electrons.',
            'Covalent-network solids such as diamond and SiO₂ are very hard with very high melting points.',
            'Graphite conducts electricity because of delocalized π electrons between layers.'
          ],
          [
            ['Ionic solid', 'A solid held by electrostatic forces between ions in a lattice.'],
            ['Molecular solid', 'A solid held by intermolecular forces between molecules.'],
            ['Metallic solid', 'A solid with delocalized electrons that conducts electricity and heat.'],
            ['Covalent-network solid', 'A solid with atoms linked by covalent bonds throughout the crystal.'],
            ['Allotrope', 'A different structural form of the same element, such as diamond and graphite.'],
            ['Interstitial alloy', 'An alloy in which small atoms occupy holes between larger metal atoms.'],
            ['Substitutional alloy', 'An alloy in which atoms of one metal replace atoms of another in the lattice.'],
            ['Semiconductor', 'A solid that conducts electricity only partly, with conductivity rising as temperature increases.'],
            ['Unit cell', 'The smallest repeating unit that builds the crystal lattice of a solid.'],
            ['Amorphous solid', 'A solid with no long-range order, such as glass.']
          ],
          [
            ['Unit Cell Density', 'ρ = (Z × M) ÷ (N_A × a³)', String.raw`\rho = \dfrac{Z \times M}{N_A \times a^3}`, 'Z = atoms per unit cell; M = molar mass; a = edge length; N_A = Avogadro’s number.']
          ],
          [
            { title: 'Classify Four Solids', prompt: 'Classify NaCl, ice, copper, and diamond by solid type.', steps: ['Given: NaCl, ice, copper, diamond.', 'Formula: match bonding to solid type.', 'Symbolic solve: NaCl = ionic; ice = molecular; copper = metallic; diamond = covalent-network.', 'Substitute: each into its category.', 'Solve with units: four classifications.', 'Sanity check: melting points and conductivity match the types.'], answer: 'NaCl = ionic; ice = molecular; Cu = metallic; diamond = covalent-network' },
            { title: 'Explain Graphite Conductivity', prompt: 'Why does graphite conduct electricity while diamond does not?', steps: ['Given: graphite and diamond are carbon allotropes.', 'Formula: conductivity needs mobile charge carriers.', 'Symbolic solve: graphite has delocalized π electrons between layers.', 'Substitute: diamond has all electrons locked in σ bonds.', 'Solve with units: graphite conducts; diamond does not.', 'Sanity check: the structures differ in bonding, not composition.'], answer: 'Graphite has delocalized π electrons; diamond does not.' }
          ],
          [
            MC('easy', 'Which solid type conducts electricity in the solid state?', ['A) Ionic', 'B) Molecular', 'C) Metallic', 'D) Covalent-network'], 'C) Metallic', 'Metallic solids have mobile delocalized electrons.'),
            MC('medium', 'Which solid has the highest melting point?', ['A) NaCl', 'B) Ice', 'C) Diamond', 'D) Copper'], 'C) Diamond', 'Covalent-network solids have very high melting points.'),
            H('hard', 'Why is NaCl brittle?', 'When layers shift, like charges align and repel, causing the crystal to shatter.', 'Like-charge repulsion when layers slip.'),
            SA('medium', 'What makes a covalent-network solid hard?', 'Strong covalent bonds extend throughout the crystal, so breaking it requires breaking many strong bonds.', 'Continuous covalent bonding gives hardness.'),
            MC('medium', 'Which is an allotrope of carbon?', ['A) CO₂', 'B) Graphite', 'C) CaCO₃', 'D) C₆H₁₂O₆'], 'B) Graphite', 'Graphite is a structural form of carbon.')
          ],
          ['chem-adv-solid-types']
        )
      ])
    ]
  },
  {
    title: 'Unit 5: Advanced Stoichiometry & Redox/Net Ionic Reactions',
    summary: 'Balance complex reactions, track ions, and solve multi-step stoichiometry including combustion and hydrates.',
    chapters: [
      C('Complex Reactions, Net Ionic & Oxidation States', [
        S('Solubility Rules, Precipitation & Net Ionic Equations',
          [
            'Law of Conservation of Mass: total mass of reactants equals total mass of products, so atoms are rearranged, not created or destroyed.',
            'Balance an equation by changing coefficients only—never subscripts—and include state symbols (s), (l), (g), and (aq).',
            'The five reaction types are synthesis, decomposition, combustion, single replacement, and double replacement.',
            'The mole-ratio bridge converts grams to moles, uses coefficients to switch moles, then converts moles back to grams: g A → mol A → mol B → g B.',
            'A net ionic equation keeps only the ions that react and removes spectators; solubility rules predict precipitates and gas evolution.'
          ],
          [
            ['Net ionic equation', 'An equation that shows only the ions that participate in a reaction.'],
            ['Spectator ion', 'An ion that appears unchanged on both sides and is canceled.'],
            ['Precipitate', 'An insoluble solid that forms when two solutions mix.'],
            ['Strong electrolyte', 'A substance that fully dissociates into ions in water.'],
            ['Gas-evolution reaction', 'A reaction that produces a gas such as CO₂ or H₂S.'],
            ['Balanced equation', 'An equation with correct coefficients so atoms and charge balance on both sides.'],
            ['Coefficient', 'A number placed in front of a formula to balance an equation; it changes only the amount, not the substance.'],
            ['Subscript', 'A small number in a formula that shows atoms in one unit and must not be changed during balancing.'],
            ['Law of Conservation of Mass', 'The total mass of reactants equals the total mass of products in a chemical reaction.'],
            ['Combustion', 'A reaction of a fuel with oxygen that produces oxides and releases heat.']
          ],
          [
            ['Conservation of Mass', 'm_reactants = m_products', String.raw`m_{\text{reactants}} = m_{\text{products}}`, 'Total mass of reactants equals total mass of products.'],
            ['Mole Ratio Conversion', 'mol B = mol A × (coeff B ÷ coeff A)', String.raw`n_B = n_A \times \dfrac{\text{coeff } B}{\text{coeff } A}`, 'Use coefficients from the balanced equation to convert moles of A to moles of B.'],
            ['Avogadro\'s Number', 'N = n × N_A (N_A = 6.022 × 10²³ mol⁻¹)', String.raw`N = n \times N_A`, 'N = number of particles; n = moles; N_A = 6.022 × 10²³ mol⁻¹.']
          ],
          [
            { title: 'Write a Net Ionic Equation', prompt: 'Write the net ionic equation for AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).', steps: ['Given: the molecular equation.', 'Formula: cancel spectator ions.', 'Symbolic solve: complete ionic is Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻.', 'Substitute: remove Na⁺ and NO₃⁻.', 'Solve with units: Ag⁺ + Cl⁻ → AgCl(s).', 'Sanity check: atoms and charge balance.'], answer: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)' },
            { title: 'Identify Gas Evolution', prompt: 'Write the net ionic equation for HCl + Na₂CO₃ → NaCl + H₂O + CO₂.', steps: ['Given: the molecular equation.', 'Formula: cancel spectators and split the unstable acid.', 'Symbolic solve: 2H⁺ + CO₃²⁻ → H₂O + CO₂.', 'Substitute: H₂CO₃ decomposes.', 'Solve with units: 2H⁺ + CO₃²⁻ → H₂O + CO₂.', 'Sanity check: atoms and charge balance.'], answer: '2H⁺(aq) + CO₃²⁻(aq) → H₂O(l) + CO₂(g)' }
          ],
          [
            MC('easy', 'What is a spectator ion?', ['A) An ion that reacts', 'B) An ion that does not change and is canceled', 'C) A solid precipitate', 'D) A neutral molecule'], 'B) An ion that does not change and is canceled', 'Spectator ions appear unchanged on both sides.'),
            MC('medium', 'Which is the net ionic equation for HCl + NaOH → NaCl + H₂O?', ['A) H⁺ + OH⁻ → H₂O', 'B) Na⁺ + Cl⁻ → NaCl', 'C) HCl → H⁺ + Cl⁻', 'D) NaOH → Na⁺ + OH⁻'], 'A) H⁺ + OH⁻ → H₂O', 'Na⁺ and Cl⁻ are spectators; H⁺ and OH⁻ form water.'),
            H('hard', 'Write the net ionic equation for Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s) + 2KNO₃(aq).', 'Pb²⁺(aq) + 2I⁻(aq) → PbI₂(s)', 'K⁺ and NO₃⁻ are spectators; Pb²⁺ and I⁻ form the precipitate.'),
            SA('medium', 'Why are solids, liquids, and gases written as whole formulas in net ionic equations?', 'They do not dissociate into separate ions, so they stay together as neutral or ionic compounds.', 'Only soluble strong electrolytes split into ions.'),
            MC('medium', 'Which compound is insoluble in water?', ['A) NaNO₃', 'B) KCl', 'C) PbI₂', 'D) (NH₄)₂SO₄'], 'C) PbI₂', 'Most lead halides are insoluble.')
          ],
          ['chem-adv-solubility-net-ionic']
        ),
        S('Activity Series & Half-Reaction Balancing (Acidic Solution)',
          [
            'The activity series ranks metals by their ability to displace other metals from solution.',
            'A more active metal reduces the ion of a less active metal, so the more active metal is oxidized.',
            'Redox equations split into oxidation and reduction half-reactions.',
            'In acidic solution, balance O with H₂O, balance H with H⁺, and balance charge with e⁻.',
            'The electrons lost in oxidation must equal the electrons gained in reduction.'
          ],
          [
            ['Activity series', 'A ranked list of metals by their tendency to be oxidized.'],
            ['Half-reaction', 'A reaction showing either oxidation or reduction alone.'],
            ['Oxidizing agent', 'The species that gains electrons and is reduced.'],
            ['Reducing agent', 'The species that loses electrons and is oxidized.'],
            ['Oxidation number', 'A bookkeeping number that tracks electron loss and gain.'],
            ['Synthesis', 'A reaction in which two or more substances combine to form one product.'],
            ['Decomposition', 'A reaction in which one compound breaks down into two or more simpler substances.'],
            ['Single replacement', 'A reaction in which an element replaces another element in a compound.'],
            ['Double replacement', 'A reaction in which the ions of two compounds exchange partners.']
          ],
          [
            ['Electron Balance (Redox)', 'mol e⁻ lost = mol e⁻ gained', String.raw`\text{mol } e^-\text{ lost} = \text{mol } e^-\text{ gained}`, 'Total electrons lost in oxidation must equal total electrons gained in reduction.']
          ],
          [
            { title: 'Predict a Single Replacement', prompt: 'Will zinc metal displace copper from CuSO₄ solution?', steps: ['Given: Zn and Cu²⁺.', 'Formula: activity series (Zn is more active than Cu).', 'Symbolic solve: Zn is oxidized, Cu²⁺ is reduced.', 'Substitute: Zn + Cu²⁺ → Zn²⁺ + Cu.', 'Solve with units: yes, the reaction occurs.', 'Sanity check: zinc is above copper in the activity series.'], answer: 'Yes; Zn + Cu²⁺ → Zn²⁺ + Cu' },
            { title: 'Balance a Half-Reaction in Acid', prompt: 'Balance the reduction half-reaction MnO₄⁻ → Mn²⁺ in acidic solution.', steps: ['Given: MnO₄⁻ → Mn²⁺.', 'Formula: balance O with H₂O, H with H⁺, charge with e⁻.', 'Symbolic solve: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.', 'Substitute: check atoms: Mn 1, O 4, H 8.', 'Solve with units: charge: −1 + 8 − 5 = +2; right: +2.', 'Sanity check: both mass and charge balance.'], answer: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' }
          ],
          [
            MC('easy', 'Where does oxidation occur?', ['A) Anode', 'B) Cathode', 'C) Salt bridge', 'D) Voltmeter'], 'A) Anode', 'Oxidation occurs at the anode.'),
            MC('medium', 'In Zn + Cu²⁺ → Zn²⁺ + Cu, which species is oxidized?', ['A) Cu²⁺', 'B) Zn', 'C) Cu', 'D) Zn²⁺'], 'B) Zn', 'Zinc loses electrons and is oxidized.'),
            H('hard', 'How many electrons are transferred when 2 mol of Al react to form Al³⁺?', '6 mol e⁻', 'Each Al loses 3 electrons; 2 × 3 = 6 mol e⁻.'),
            SA('medium', 'Why must half-reactions be multiplied to balance electrons?', 'Multiplying makes the electron count lost equal to the count gained so electrons cancel in the overall reaction.', 'Equal electrons cancel in the combined reaction.'),
            MC('medium', 'A metal above hydrogen in the activity series can displace H⁺ from acid.', ['A) True', 'B) False', 'C) Only for copper', 'D) Only for gold'], 'A) True', 'Active metals reduce H⁺ to H₂ gas.')
          ],
          ['chem-adv-half-rxn']
        )
      ]),
      C('Combustion Analysis, Hydrates & Multi-Step Stoichiometry', [
        S('Empirical/Molecular Formulas, Hydrates & Combustion Analysis',
          [
            'Combustion analysis burns a sample in O₂ and collects the CO₂ and H₂O produced.',
            'The masses of CO₂ and H₂O give the masses of C and H in the original sample.',
            'Hydrates contain a fixed number of water molecules per formula unit, written with a dot.',
            'Heating a hydrate drives off water and leaves the anhydrous salt.',
            'The empirical formula is the simplest whole-number ratio of atoms.'
          ],
          [
            ['Combustion analysis', 'A method that burns a sample to find its C and H content from CO₂ and H₂O.'],
            ['Hydrate', 'A compound that contains water molecules in a fixed ratio.'],
            ['Anhydrous salt', 'The salt remaining after water is removed from a hydrate.'],
            ['Empirical formula', 'The simplest whole-number ratio of atoms in a compound.'],
            ['Molecular formula', 'The actual number of atoms of each element in a molecule.'],
            ['Combustion train', 'A series of absorbers used to measure the CO₂ and H₂O produced by burning a sample.'],
            ['Mole ratio', 'The ratio of coefficients in a balanced equation used to convert moles of one substance to moles of another.']
          ],
          [
            ['Moles', 'n = m/M', String.raw`n = \dfrac{m}{M}`, 'Moles equal mass divided by molar mass.'],
            ['Scale Factor', 'Scale Factor = M_molecular / M_empirical', String.raw`\text{Scale Factor} = \dfrac{M_{\text{molecular}}}{M_{\text{empirical}}}`, 'Ratio of molecular to empirical molar mass.'],
            ['Hydrocarbon Combustion', 'C_xH_y + (x + y/4) O₂ → x CO₂ + (y/2) H₂O', String.raw`\text{C}_x\text{H}_y + \left(x + \dfrac{y}{4}\right)\text{O}_2 \rightarrow x\,\text{CO}_2 + \dfrac{y}{2}\,\text{H}_2\text{O}`, 'C_xH_y = hydrocarbon; x, y = numbers of C and H atoms.'],
            ['Mass from Moles', 'm = n × M', String.raw`m = n \times M`, 'Mass equals moles times molar mass.']
          ],
          [
            { title: 'Find x in MgSO₄·xH₂O', prompt: 'A 2.46 g hydrate leaves 1.20 g of anhydrous MgSO₄ after heating. Find x.', steps: ['Given: mass hydrate = 2.46 g, mass anhydrous = 1.20 g.', 'Formula: moles water = (2.46 − 1.20)/18.0; moles MgSO₄ = 1.20/120.4.', 'Symbolic solve: n_water = 1.26/18.0 = 0.0700 mol; n_salt = 1.20/120.4 = 0.00997 mol.', 'Substitute: ratio = 0.0700/0.00997 ≈ 7.', 'Solve with units: x ≈ 7.', 'Sanity check: MgSO₄·7H₂O is Epsom salt.'], answer: 'x ≈ 7 (MgSO₄·7H₂O)' },
            { title: 'Empirical Formula from Combustion', prompt: 'A 1.00 g sample gives 2.20 g CO₂ and 0.90 g H₂O. Find the empirical formula if the sample contains C, H, and O.', steps: ['Given: masses of CO₂ and H₂O.', 'Formula: mass C = 2.20 × (12.0/44.0); mass H = 0.90 × (2.0/18.0).', 'Symbolic solve: mass C = 0.600 g; mass H = 0.100 g; mass O = 1.00 − 0.600 − 0.100 = 0.300 g.', 'Substitute: moles C = 0.600/12.0 = 0.0500; H = 0.100/1.00 = 0.100; O = 0.300/16.0 = 0.01875.', 'Solve with units: divide by 0.01875 → C₂.₆₇H₅.₃₃O₁; multiply by 3 → C₈H₁₆O₃.', 'Sanity check: the ratio is a simple whole number.'], answer: 'C₈H₁₆O₃ (after rounding)' }
          ],
          [
            MC('easy', 'What does combustion analysis measure?', ['A) Mass of a precipitate', 'B) C and H content from CO₂ and H₂O', 'C) pH', 'D) Absorbance'], 'B) C and H content from CO₂ and H₂O', 'Combustion converts C to CO₂ and H to H₂O.'),
            MC('medium', 'A hydrate loses water when heated and leaves an anhydrous salt.', ['A) True', 'B) False', 'C) Only for ionic compounds', 'D) Only for metals'], 'A) True', 'Heating drives off the water of hydration.'),
            H('hard', 'Find the mass of water in a 5.00 g hydrate that is 36.0% water by mass.', '1.80 g', 'Mass water = 5.00 × 0.360 = 1.80 g.'),
            SA('medium', 'Why is the empirical formula not always the molecular formula?', 'The empirical formula is the simplest ratio; the molecular formula is a whole-number multiple of it found from molar mass.', 'Empirical is simplest; molecular is actual.'),
            MC('medium', 'Which formula connects empirical and molecular formulas?', ['A) M_molecular / M_empirical', 'B) M_empirical / M_molecular', 'C) M_molecular − M_empirical', 'D) M_molecular + M_empirical'], 'A) M_molecular / M_empirical', 'The scale factor is the ratio of molar masses.')
          ],
          ['chem-adv-combustion-train']
        ),
        S('Multi-Step Limiting Reactant, Excess & Percent Yield',
          [
            'The limiting reactant is the one that produces the smaller amount of product.',
            'Excess reactant remains after the reaction; its remaining mass equals initial mass minus consumed mass.',
            'Percent yield compares actual yield with theoretical yield and reflects losses and side reactions.',
            'Back-titration finds an unknown by reacting it with excess reagent, then titrating the leftover reagent.',
            'Consecutive reactions require carrying the product of one step into the next.'
          ],
          [
            ['Limiting reactant', 'The reactant consumed first that limits the amount of product.'],
            ['Excess reactant', 'The reactant that remains after the limiting reactant is used up.'],
            ['Theoretical yield', 'The maximum product mass predicted by stoichiometry.'],
            ['Actual yield', 'The measured product mass from an experiment.'],
            ['Back-titration', 'A method that reacts an analyte with excess reagent, then titrates the leftover.']
          ],
          [
            ['Excess Remaining', 'Excess Remaining = m_initial − m_consumed', String.raw`\text{Excess Remaining} = m_{\text{initial}} - m_{\text{consumed}}`, 'Subtract the mass consumed from the initial mass of excess reagent.'],
            ['Percent Yield', '% Yield = Actual/Theoretical × 100%', String.raw`\%\text{ Yield} = \dfrac{\text{Actual}}{\text{Theoretical}} \times 100\%`, 'Compare measured product with the predicted maximum.'],
            ['Percent by Mass', '% by Mass = (m_solute ÷ m_solution) × 100%', String.raw`\%\text{ by mass} = \dfrac{m_{\text{solute}}}{m_{\text{solution}}} \times 100\%`, 'Mass of solute divided by total mass of solution, times 100%.'],
            ['Parts per Million', 'ppm = (m_solute ÷ m_solution) × 10⁶', String.raw`\text{ppm} = \dfrac{m_{\text{solute}}}{m_{\text{solution}}} \times 10^6`, 'Mass of solute divided by total mass of solution, times one million.']
          ],
          [
            { title: 'Find Percent Yield', prompt: 'Theoretical yield is 50.0 g and actual yield is 42.5 g. Find percent yield.', steps: ['Given: theoretical = 50.0 g, actual = 42.5 g.', 'Formula: % yield = actual/theoretical × 100%.', 'Symbolic solve: substitute directly.', 'Substitute: 42.5/50.0 × 100%.', 'Solve with units: 85.0%.', 'Sanity check: actual < theoretical, so yield < 100%.'], answer: '85.0%' },
            { title: 'Find Excess Remaining', prompt: 'For 2H₂ + O₂ → 2H₂O, 4.0 mol H₂ reacts with 1.0 mol O₂. How many mol H₂ remain?', steps: ['Given: 4.0 mol H₂, 1.0 mol O₂.', 'Formula: limiting test; excess remaining = initial − consumed.', 'Symbolic solve: 1.0 mol O₂ consumes 2.0 mol H₂.', 'Substitute: consumed H₂ = 2.0 mol.', 'Solve with units: remaining = 4.0 − 2.0 = 2.0 mol H₂.', 'Sanity check: O₂ is limiting and H₂ is in excess.'], answer: '2.0 mol H₂ remain' }
          ],
          [
            MC('easy', 'What is the theoretical yield based on?', ['A) The limiting reactant', 'B) The excess reactant', 'C) The catalyst', 'D) The container size'], 'A) The limiting reactant', 'The limiting reactant sets the maximum product.'),
            MC('medium', 'A reaction gives 18.0 g product with theoretical yield 20.0 g. What is percent yield?', ['A) 90.0%', 'B) 10.0%', 'C) 111%', 'D) 2.0%'], 'A) 90.0%', '(18.0/20.0) × 100 = 90.0%.'),
            H('hard', 'For N₂ + 3H₂ → 2NH₃, how many grams of NH₃ form from 14.0 g N₂ (M = 28.0) with excess H₂?', '17.0 g NH₃', '14.0 g N₂ = 0.500 mol; gives 1.00 mol NH₃; 1.00 × 17.0 = 17.0 g.'),
            SA('medium', 'Why is actual yield often less than theoretical yield?', 'Product can be lost during transfer, side reactions can occur, and reactions may not go to completion.', 'Losses and side reactions lower yield.'),
            MC('medium', 'Which reagent is limiting if 0.40 mol A reacts with 0.50 mol B in A + 2B → products?', ['A) A', 'B) B', 'C) Both', 'D) Neither'], 'B) B', '0.40 mol A needs 0.80 mol B, but only 0.50 mol B is present, so B is limiting.')
          ],
          ['chem-adv-limiting-excess']
        )
      ])
    ]
  },
  {
    title: 'Unit 6: Ideal/Real Gases, Kinetic Theory & Effusion',
    summary: 'Apply gas laws, partial pressures, kinetic theory, and real-gas corrections.',
    chapters: [
      C('Gas Laws, Partial Pressures & Gas Stoichiometry', [
        S('Ideal Gas Law, Gas Density & Molar Mass Derivations',
          [
            'The ideal gas law PV = nRT relates pressure, volume, moles, and temperature.',
            'Gas density follows from rearranging the ideal gas law: D = PM/RT.',
            'Molar mass can be found from M = mRT/PV.',
            'The combined gas law relates two states: P₁V₁/T₁ = P₂V₂/T₂.',
            'Gas stoichiometry converts between moles of gas and volume at non-STP conditions.'
          ],
          [
            ['Ideal gas law', 'The equation PV = nRT relating pressure, volume, moles, and temperature.'],
            ['Gas density', 'Mass per unit volume of a gas, D = PM/RT.'],
            ['Molar mass from gas data', 'M = mRT/PV, derived from the ideal gas law.'],
            ['Combined gas law', 'P₁V₁/T₁ = P₂V₂/T₂ for a fixed amount of gas.'],
            ['Universal gas constant (R)', 'R = 0.08206 L·atm/(mol·K) for pressure in atm and volume in L.'],
            ['STP (standard temperature and pressure)', 'The reference condition of 0 °C (273.15 K) and 1 atm, where one mole of ideal gas occupies 22.4 L.']
          ],
          [
            ['Ideal Gas Law', 'PV = nRT', String.raw`PV = nRT`, 'R = 0.08206 L·atm/(mol·K); T in Kelvin.'],
            ['Gas Density', 'D = PM/RT', String.raw`D = \dfrac{PM}{RT}`, 'Density of a gas from its molar mass.'],
            ['Molar Mass from Gas Data', 'M = mRT/PV', String.raw`M = \dfrac{mRT}{PV}`, 'Molar mass from mass, pressure, volume, and temperature.'],
            ['Boyle’s Law', 'P₁ V₁ = P₂ V₂', String.raw`P_1 V_1 = P_2 V_2`, 'At constant temperature and moles, pressure and volume are inversely related.'],
            ['Charles’s Law', 'V₁/T₁ = V₂/T₂', String.raw`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`, 'At constant pressure and moles, volume is directly proportional to Kelvin temperature.'],
            ['Gay-Lussac’s Law', 'P₁/T₁ = P₂/T₂', String.raw`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}`, 'At constant volume and moles, pressure is directly proportional to Kelvin temperature.'],
            ['Avogadro’s Law', 'V₁/n₁ = V₂/n₂', String.raw`\dfrac{V_1}{n_1} = \dfrac{V_2}{n_2}`, 'At constant temperature and pressure, volume is directly proportional to moles.'],
            ['Molar Volume at STP', 'V_STP = n × 22.4 L/mol', String.raw`V_{\text{STP}} = n \times 22.4\,\text{L/mol}`, 'One mole of ideal gas occupies 22.4 L at STP.']
          ],
          [
            { title: 'Find the Molar Mass of a Gas', prompt: 'A 2.50 g gas sample occupies 1.50 L at 1.00 atm and 298 K. Find its molar mass.', steps: ['Given: m = 2.50 g, P = 1.00 atm, V = 1.50 L, T = 298 K.', 'Formula: M = mRT/PV.', 'Symbolic solve: substitute directly.', 'Substitute: M = (2.50)(0.08206)(298)/(1.00 × 1.50).', 'Solve with units: M = 40.8 g/mol.', 'Sanity check: the value is close to argon (39.9 g/mol).'], answer: '40.8 g/mol' },
            { title: 'Find Gas Density at STP', prompt: 'Find the density of N₂ at STP.', steps: ['Given: M = 28.0 g/mol, P = 1.00 atm, T = 273 K.', 'Formula: D = PM/RT.', 'Symbolic solve: substitute directly.', 'Substitute: D = (1.00)(28.0)/(0.08206 × 273).', 'Solve with units: D = 1.25 g/L.', 'Sanity check: gases at STP have densities near 1 g/L.'], answer: '1.25 g/L' }
          ],
          [
            MC('easy', 'What is the value of R in L·atm/(mol·K)?', ['A) 0.08206', 'B) 8.314', 'C) 0.08314', 'D) 8.206'], 'A) 0.08206', 'R = 0.08206 L·atm/(mol·K).'),
            H('medium', 'Find the volume of 0.500 mol of gas at 2.00 atm and 300 K.', '6.15 L', 'V = nRT/P = (0.500)(0.08206)(300)/2.00 = 6.15 L.'),
            H('hard', 'A gas has density 1.96 g/L at 1.00 atm and 273 K. Find its molar mass.', '43.9 g/mol', 'M = DRT/P = (1.96)(0.08206)(273)/1.00 = 43.9 g/mol.'),
            SA('medium', 'Why must temperature be in Kelvin in the ideal gas law?', 'The gas law uses absolute temperature, and Kelvin is the absolute scale where zero means no molecular motion.', 'Kelvin is the absolute temperature scale.'),
            MC('medium', 'Which variable stays constant in the combined gas law?', ['A) Moles', 'B) Pressure', 'C) Volume', 'D) Temperature'], 'A) Moles', 'The combined gas law applies to a fixed amount of gas.')
          ],
          ['chem-adv-ideal-gas']
        ),
        S('Dalton’s Partial Pressures & Mole Fractions',
          [
            'In a mixture of gases, each gas exerts a partial pressure independent of the others.',
            'Total pressure equals the sum of partial pressures: P_total = ΣP_i.',
            'Partial pressure equals mole fraction times total pressure: P_i = X_i P_total.',
            'Mole fraction is moles of one component divided by total moles: X_i = n_i/n_total.',
            'Gas collected over water must be corrected: P_gas = P_atm − P_H₂O.'
          ],
          [
            ['Partial pressure', 'The pressure a gas would exert if it alone occupied the container.'],
            ['Mole fraction (X_i)', 'The ratio of moles of one component to total moles in a mixture.'],
            ['Dalton’s law', 'The total pressure of a gas mixture equals the sum of partial pressures.'],
            ['Water displacement', 'Collecting a gas over water so the gas is mixed with water vapor.'],
            ['Vapor pressure of water', 'The pressure of water vapor at a given temperature.']
          ],
          [
            ['Total Pressure', 'P_total = ΣP_i', String.raw`P_{\text{total}} = \sum P_i`, 'Sum of all partial pressures.'],
            ['Partial Pressure', 'P_i = X_i P_total', String.raw`P_i = X_i P_{\text{total}}`, 'Partial pressure from mole fraction and total pressure.'],
            ['Mole Fraction', 'X_i = n_i/n_total', String.raw`X_i = \dfrac{n_i}{n_{\text{total}}}`, 'Moles of component i divided by total moles.'],
            ['Dry Gas Pressure (Over Water)', 'P_gas = P_atm − P_H₂O', String.raw`P_{\text{gas}} = P_{\text{atm}} - P_{\text{H}_2\text{O}}`, 'Subtract water vapor pressure from total atmospheric pressure.']
          ],
          [
            { title: 'Find Partial Pressures', prompt: 'A mixture contains 2.0 mol N₂ and 3.0 mol O₂ at 2.5 atm total. Find P_N₂.', steps: ['Given: n_N₂ = 2.0 mol, n_O₂ = 3.0 mol, P_total = 2.5 atm.', 'Formula: X_i = n_i/n_total; P_i = X_i P_total.', 'Symbolic solve: n_total = 5.0 mol; X_N₂ = 2.0/5.0 = 0.40.', 'Substitute: P_N₂ = 0.40 × 2.5 atm.', 'Solve with units: P_N₂ = 1.0 atm.', 'Sanity check: partial pressures sum to 2.5 atm.'], answer: '1.0 atm' },
            { title: 'Collect Gas Over Water', prompt: 'A gas is collected over water at 25 °C. P_atm = 745 mmHg and P_H₂O = 23.8 mmHg. Find P_gas.', steps: ['Given: P_atm = 745 mmHg, P_H₂O = 23.8 mmHg.', 'Formula: P_gas = P_atm − P_H₂O.', 'Symbolic solve: substitute directly.', 'Substitute: 745 − 23.8.', 'Solve with units: P_gas = 721.2 mmHg.', 'Sanity check: the dry gas pressure is less than atmospheric pressure.'], answer: '721 mmHg' }
          ],
          [
            MC('easy', 'What is the total pressure of a gas mixture?', ['A) The largest partial pressure', 'B) The sum of partial pressures', 'C) The average partial pressure', 'D) The product of partial pressures'], 'B) The sum of partial pressures', 'Dalton’s law: P_total = ΣP_i.'),
            H('medium', 'A mixture has mole fractions 0.25 and 0.75 at 4.0 atm. Find the partial pressures.', '1.0 atm and 3.0 atm', 'P₁ = 0.25 × 4.0 = 1.0 atm; P₂ = 0.75 × 4.0 = 3.0 atm.'),
            H('hard', 'A gas mixture has 0.80 mol He and 0.20 mol Ne at 3.00 atm. Find P_He.', '2.40 atm', 'X_He = 0.80/1.00 = 0.80; P_He = 0.80 × 3.00 = 2.40 atm.'),
            SA('medium', 'Why must gas collected over water be corrected for water vapor?', 'The collected gas is mixed with water vapor, so the water vapor pressure must be subtracted to get the dry gas pressure.', 'Water vapor contributes to the total pressure.'),
            MC('medium', 'What does a mole fraction represent?', ['A) Mass of one component', 'B) Moles of one component divided by total moles', 'C) Volume of one component', 'D) Pressure of one component'], 'B) Moles of one component divided by total moles', 'Mole fraction is a mole ratio.')
          ],
          ['chem-adv-water-displacement']
        )
      ]),
      C('Kinetic Molecular Theory, Effusion & Real Gases', [
        S('Maxwell-Boltzmann Distributions & v_rms Speed',
          [
            'The Maxwell-Boltzmann distribution shows the range of molecular speeds at a given temperature.',
            'Higher temperature shifts the distribution to higher speeds and broadens it.',
            'Heavier gases have slower average speeds than lighter gases at the same temperature.',
            'The root-mean-square speed is v_rms = √(3RT/M), with M in kg/mol.',
            'Graham’s law says lighter gases effuse faster: Rate₁/Rate₂ = √(M₂/M₁).'
          ],
          [
            ['Maxwell-Boltzmann distribution', 'A curve showing the distribution of molecular speeds at a given temperature.'],
            ['Root-mean-square speed (v_rms)', 'A measure of average molecular speed, v_rms = √(3RT/M).'],
            ['Effusion', 'The escape of gas through a tiny hole into a vacuum.'],
            ['Diffusion', 'The spreading of gas molecules through space.'],
            ['Graham’s law', 'The ratio of effusion rates is inversely proportional to the square root of molar mass.']
          ],
          [
            ['Root-Mean-Square Speed', 'v_rms = √(3RT/M)', String.raw`v_{\text{rms}} = \sqrt{\dfrac{3RT}{M}}`, 'R = 8.314 J/(mol·K), M in kg/mol.'],
            ['Graham’s Law', 'Rate₁/Rate₂ = √(M₂/M₁)', String.raw`\dfrac{\text{Rate}_1}{\text{Rate}_2} = \sqrt{\dfrac{M_2}{M_1}}`, 'Lighter gases effuse faster.'],
            ['Molecular Kinetic Energy', 'KE = ½ m v²', String.raw`KE = \dfrac{1}{2} m v^2`, 'm = molecular mass; v = molecular speed.'],
            ['Average Kinetic Energy', 'KE_avg = (3/2) k_B T', String.raw`KE_{\text{avg}} = \dfrac{3}{2} k_B T`, 'Average kinetic energy per molecule depends only on Kelvin temperature.']
          ],
          [
            { title: 'Compare v_rms for Two Gases', prompt: 'At 300 K, compare v_rms for He (M = 4.00 g/mol) and N₂ (M = 28.0 g/mol).', steps: ['Given: T = 300 K, M_He = 0.00400 kg/mol, M_N₂ = 0.0280 kg/mol.', 'Formula: v_rms = √(3RT/M).', 'Symbolic solve: ratio v_rms(He)/v_rms(N₂) = √(M_N₂/M_He).', 'Substitute: √(28.0/4.00) = √7 = 2.65.', 'Solve with units: He molecules move 2.65 times faster on average.', 'Sanity check: lighter gases move faster at the same temperature.'], answer: 'He moves 2.65 times faster than N₂' },
            { title: 'Apply Graham’s Law', prompt: 'How much faster does He effuse than O₂?', steps: ['Given: M_He = 4.00 g/mol, M_O₂ = 32.0 g/mol.', 'Formula: Rate_He/Rate_O₂ = √(M_O₂/M_He).', 'Symbolic solve: substitute directly.', 'Substitute: √(32.0/4.00) = √8 = 2.83.', 'Solve with units: He effuses 2.83 times faster.', 'Sanity check: helium is much lighter than oxygen.'], answer: '2.83 times faster' }
          ],
          [
            MC('easy', 'Which gas has the highest average speed at the same temperature?', ['A) O₂', 'B) N₂', 'C) He', 'D) CO₂'], 'C) He', 'Lighter gases have higher average speeds.'),
            MC('medium', 'What happens to the Maxwell-Boltzmann curve when temperature increases?', ['A) Shifts to lower speeds', 'B) Shifts to higher speeds and broadens', 'C) Becomes a straight line', 'D) Does not change'], 'B) Shifts to higher speeds and broadens', 'Higher T means faster, more spread-out speeds.'),
            H('hard', 'Find v_rms for N₂ at 300 K (M = 0.0280 kg/mol).', '515 m/s', 'v_rms = √(3 × 8.314 × 300 / 0.0280) = √267,200 ≈ 517 m/s.'),
            SA('medium', 'Why do heavier gases diffuse more slowly?', 'At the same temperature, all gases have the same average kinetic energy, so heavier molecules move more slowly.', 'Same KE means heavier molecules are slower.'),
            MC('medium', 'Which gas effuses fastest?', ['A) N₂', 'B) O₂', 'C) H₂', 'D) CO₂'], 'C) H₂', 'Hydrogen is the lightest and effuses fastest.')
          ],
          ['chem-adv-maxwell-molar']
        ),
        S('Deviations from Ideality & van der Waals Equation (Intro)',
          [
            'The ideal gas law assumes particles have no volume and no attractions.',
            'Real gases deviate most at high pressure and low temperature.',
            'The van der Waals equation corrects for particle volume (b) and intermolecular attractions (a).',
            'The compressibility factor Z = PV/nRT measures deviation from ideality; Z = 1 for an ideal gas.',
            'Attractions make Z < 1 at moderate pressure; excluded volume makes Z > 1 at very high pressure.'
          ],
          [
            ['Ideal gas', 'A model gas whose particles have negligible volume and no attractions.'],
            ['van der Waals equation', 'An equation of state that corrects the ideal gas law for real gas behavior.'],
            ['Compressibility factor (Z)', 'A measure of deviation from ideal behavior, Z = PV/(nRT).'],
            ['Critical temperature', 'The temperature above which a gas cannot be liquefied by pressure alone.'],
            ['Standard molar volume', 'The volume of one mole of ideal gas at STP, 22.4 L.'],
            ['Compressibility factor', 'The ratio Z = PV/nRT that shows how far a real gas deviates from ideal behavior.']
          ],
          [
            ['van der Waals Equation', '(P + an²/V²)(V − nb) = nRT', String.raw`\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT`, 'a corrects for attractions and b corrects for particle volume.'],
            ['Compressibility', 'Z = PV/nRT', String.raw`Z = \dfrac{PV}{nRT}`, 'Z = 1 for an ideal gas; deviations show real behavior.']
          ],
          [
            { title: 'Explain Real Gas Deviation', prompt: 'Why does a real gas have a smaller volume than predicted by PV = nRT at high pressure?', steps: ['Given: high pressure.', 'Formula: van der Waals corrections.', 'Symbolic solve: intermolecular attractions pull particles together.', 'Substitute: attractions dominate at high pressure.', 'Solve with units: the volume is smaller than ideal.', 'Sanity check: Z < 1 indicates attractions dominate.'], answer: 'Attractions reduce volume at high pressure.' },
            { title: 'Find Deviation with Z', prompt: 'A gas has PV = 24.0 L·atm and nRT = 22.4 L·atm. Find Z.', steps: ['Given: PV = 24.0 L·atm, nRT = 22.4 L·atm.', 'Formula: Z = PV/nRT.', 'Symbolic solve: substitute directly.', 'Substitute: 24.0/22.4.', 'Solve with units: Z = 1.07.', 'Sanity check: Z > 1 indicates excluded volume dominates.'], answer: 'Z = 1.07' }
          ],
          [
            MC('easy', 'When do real gases deviate most from ideal behavior?', ['A) Low pressure, high temperature', 'B) High pressure, low temperature', 'C) High temperature, low pressure', 'D) Never'], 'B) High pressure, low temperature', 'Particles are close together and attractions matter most there.'),
            MC('medium', 'What does Z = 1 mean?', ['A) The gas is ideal', 'B) The gas is a liquid', 'C) The gas has no particles', 'D) The gas is at absolute zero'], 'A) The gas is ideal', 'Z = 1 indicates ideal behavior.'),
            H('hard', 'Why is Z < 1 at moderate pressure for many real gases?', 'Intermolecular attractions dominate and pull particles closer, so the gas occupies less volume than predicted and PV/(nRT) < 1.', 'Attractions lower Z below 1.'),
            SA('medium', 'What do the a and b terms in the van der Waals equation correct?', 'a corrects for intermolecular attractions and b corrects for the finite volume of gas particles.', 'a = attractions; b = particle volume.'),
            MC('medium', 'Which gas deviates most from ideal behavior at high pressure?', ['A) H₂', 'B) He', 'C) N₂', 'D) All equally'], 'C) N₂', 'N₂ has stronger intermolecular attractions than H₂ or He.')
          ],
          ['chem-adv-vdw-curves']
        )
      ])
    ]
  }
];
