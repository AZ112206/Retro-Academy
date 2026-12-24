// standard.part2.mjs — standard units 3–4 (chapters 8–14).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Reactions & Quantities',
    summary: 'Balance equations, use the mole, and describe solutions, acids, and bases.',
    chapters: [
      C('Chemical Formulas & Simple Naming', [
        S('Reading Chemical Formulas',
          [
            'A chemical formula shows which elements are in a compound and how many atoms of each are present.',
            'A subscript tells how many atoms of the element just before it are in one unit of the compound.',
            'A coefficient in front of a formula multiplies every atom in that formula.'
          ],
          [
            ['Chemical formula', 'A group of symbols and numbers that shows the elements and atom counts in a substance.'],
            ['Subscript', 'A small number written after an element symbol that shows how many atoms are present.'],
            ['Coefficient', 'A number written in front of a formula that multiplies the whole formula.']
          ],
          [
            ['Formula Count', 'subscript × coefficient = atoms', String.raw`\text{atoms} = \text{subscript} \times \text{coefficient}`, 'Multiply the subscript by the coefficient to count atoms.']
          ],
          [
            { title: 'Count Atoms in H₂O', prompt: 'How many hydrogen and oxygen atoms are in 2 H₂O?', steps: ['Each H₂O has 2 H and 1 O.', 'Multiply by the coefficient 2: 4 H and 2 O.'], answer: '4 H and 2 O' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'How many oxygen atoms are in CO₂?', c: ['A) 1', 'B) 2', 'C) 3', 'D) 4'], a: 'B) 2', s: 'The subscript 2 after O means two oxygen atoms.' },
            { d: 'easy', t: 'short_answer', p: 'What does the 3 in 3 H₂ mean?', a: 'It means 3 molecules of H₂, for a total of 6 hydrogen atoms.', s: 'The coefficient multiplies the whole molecule.' }
          ]
        ),
        S('Simple Ionic & Molecular Names',
          [
            'An ionic compound is named with the metal name first and the nonmetal name changed to end in -ide.',
            'A molecular compound uses prefixes such as mono-, di-, and tri- to show how many atoms of each nonmetal are present.',
            'A roman numeral in a name shows the charge of a metal that can form more than one ion.'
          ],
          [
            ['Ionic compound', 'A compound made of positive and negative ions held by ionic bonds.'],
            ['Prefix', 'A word part such as mono- or di- that tells how many atoms are in a molecular compound.'],
            ['Roman numeral', 'A symbol such as I or II used in a name to show a metal ion charge.']
          ],
          [
            ['Naming Pattern', 'metal + nonmetal(-ide)', String.raw`\text{NaCl} \rightarrow \text{sodium chloride}`, 'Name the metal first and change the nonmetal ending to -ide.']
          ],
          [
            { title: 'Name an Ionic Compound', prompt: 'Write the name for NaCl.', steps: ['Na is sodium, a metal.', 'Cl is chlorine; change the ending to -ide to get chloride.'], answer: 'Sodium chloride' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the name of MgO?', c: ['A) Magnesium oxide', 'B) Magnesium oxygen', 'C) Monomagnesium oxide', 'D) Magnesium dioxide'], a: 'A) Magnesium oxide', s: 'Mg is magnesium and O becomes oxide.' },
            { d: 'medium', t: 'short_answer', p: 'Why is CO₂ named carbon dioxide instead of carbon oxide?', a: 'The prefix di- shows that there are two oxygen atoms.', s: 'Molecular names use prefixes to count atoms.' }
          ]
        )
      ]),
      C('Chemical Reactions & Balancing Equations', [
        S('Signs & Parts of a Reaction',
          [
            'A chemical equation shows reactants on the left and products on the right, separated by an arrow.',
            'A reaction has occurred if you see gas bubbles, a color change, a precipitate, heat, or light.',
            'The law of conservation of mass says the total mass of reactants equals the total mass of products.'
          ],
          [
            ['Reactant', 'A substance that is used up in a chemical reaction.'],
            ['Product', 'A new substance formed by a chemical reaction.'],
            ['Chemical equation', 'A written statement that uses formulas to show reactants and products.']
          ],
          [
            ['Conservation of Mass', 'mass reactants = mass products', String.raw`m_{\text{reactants}} = m_{\text{products}}`, 'The mass stays the same during a chemical change.']
          ],
          [
            { title: 'Read an Equation', prompt: 'In 2H₂ + O₂ → 2H₂O, what are the reactants?', steps: ['Reactants are written on the left of the arrow.', 'The left side is 2H₂ + O₂.'], answer: 'H₂ and O₂' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In an equation, what is on the right side of the arrow?', c: ['A) Reactants', 'B) Products', 'C) Coefficients', 'D) Subscripts'], a: 'B) Products', s: 'Products are written on the right.' },
            { d: 'medium', t: 'short_answer', p: 'Why must an equation be balanced?', a: 'Balancing makes sure the same number of each type of atom appears on both sides, obeying conservation of mass.', s: 'Atoms are only rearranged, not created or destroyed.' }
          ]
        ),
        S('Balancing Simple Equations',
          [
            'To balance an equation, adjust coefficients until each element has the same number of atoms on both sides.',
            'Never change subscripts when balancing an equation because that changes the substances.',
            'A balanced equation uses the smallest whole-number coefficients possible.'
          ],
          [
            ['Balanced equation', 'An equation with equal numbers of each atom on both sides.'],
            ['Whole-number coefficient', 'A coefficient written as an integer such as 1, 2, or 3.']
          ],
          [
            ['Balanced Form', 'same atoms on both sides', String.raw`\text{left atoms} = \text{right atoms}`, 'Each element must have the same atom count on both sides.']
          ],
          [
            { title: 'Balance a Simple Equation', prompt: 'Balance H₂ + O₂ → H₂O.', steps: ['There are 2 O on the left and 1 O on the right, so put 2 in front of H₂O.', 'Now the right has 4 H, so put 2 in front of H₂.', 'Check: 4 H and 2 O on both sides.'], answer: '2H₂ + O₂ → 2H₂O' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is the balanced form of Mg + O₂ → MgO?', c: ['A) Mg + O₂ → MgO', 'B) 2Mg + O₂ → 2MgO', 'C) Mg₂ + O₂ → Mg₂O', 'D) 2Mg + 2O₂ → 2MgO'], a: 'B) 2Mg + O₂ → 2MgO', s: '2 Mg and 2 O appear on each side.' },
            { d: 'medium', t: 'short_answer', p: 'What is wrong with changing a subscript to balance an equation?', a: 'Changing a subscript changes the chemical substance itself, so the equation no longer describes the same reaction.', s: 'Only coefficients may be changed during balancing.' }
          ]
        )
      ]),
      C('The Mole Concept (Intro)', [
        S('What a Mole Is',
          [
            'A mole is a counting unit used in chemistry to count very large numbers of particles.',
            'One mole contains 6.02 × 10²³ particles, which is Avogadro’s number.',
            'The molar mass of a substance is the mass in grams of one mole of that substance.'
          ],
          [
            ['Mole', 'A counting unit equal to 6.02 × 10²³ particles.'],
            ['Avogadro’s number', 'The number 6.02 × 10²³, the number of particles in one mole.'],
            ['Molar mass', 'The mass in grams of one mole of a substance.']
          ],
          [
            ['Mole Formula', 'moles = mass ÷ molar mass', String.raw`n = \dfrac{m}{M}`, 'n = moles, m = mass in grams, M = molar mass in g/mol.']
          ],
          [
            { title: 'Find Moles of Water', prompt: 'How many moles are in 36 g of water? The molar mass of water is 18 g/mol.', steps: ['Use moles = mass ÷ molar mass.', '36 g ÷ 18 g/mol = 2 mol.'], answer: '2 mol' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'How many particles are in one mole?', c: ['A) 6.02 × 10²³', 'B) 100', 'C) 1,000', 'D) 6.02 × 10²'], a: 'A) 6.02 × 10²³', s: 'One mole is Avogadro’s number of particles.' },
            { d: 'medium', t: 'calculation', p: 'How many moles are in 44 g of CO₂? The molar mass of CO₂ is 44 g/mol.', a: '1 mol', s: '44 ÷ 44 = 1 mol.' }
          ]
        ),
        S('Using Moles in Everyday Chemistry',
          [
            'Chemists use moles to compare amounts of substances in a reaction.',
            'The mass of one mole of an element is its atomic mass in grams.',
            'Molar mass of a compound is the sum of the molar masses of its atoms.'
          ],
          [
            ['Gram', 'A unit of mass used to measure everyday amounts of chemicals.'],
            ['Atomic mass', 'The average mass of an atom of an element in atomic mass units.'],
            ['Amount of substance', 'A quantity measured in moles.']
          ],
          [
            ['Compound Molar Mass', 'M = sum of atomic masses', String.raw`M_{\text{compound}} = \sum M_{\text{atoms}}`, 'Add the molar masses of all atoms in the formula.']
          ],
          [
            { title: 'Find Molar Mass of NaCl', prompt: 'Find the molar mass of NaCl. Na = 23 g/mol, Cl = 35.5 g/mol.', steps: ['Add one Na and one Cl.', '23 + 35.5 = 58.5 g/mol.'], answer: '58.5 g/mol' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the molar mass of O₂ if O = 16 g/mol?', c: ['A) 16 g/mol', 'B) 32 g/mol', 'C) 8 g/mol', 'D) 64 g/mol'], a: 'B) 32 g/mol', s: 'O₂ has 2 × 16 = 32 g/mol.' },
            { d: 'medium', t: 'short_answer', p: 'How many grams are in 3 mol of carbon if carbon is 12 g/mol?', a: '36 g', s: '3 × 12 = 36 g.' }
          ]
        )
      ])
    ]
  },
  {
    title: 'Solutions, Acids & Energy',
    summary: 'Describe mixtures, acids and bases, gases, energy changes, and nuclear applications.',
    chapters: [
      C('Solutions, Solubility & Mixtures', [
        S('Mixtures & Solutions',
          [
            'A mixture is two or more substances mixed without a chemical reaction.',
            'A solution is a mixture where one substance is evenly spread through another.',
            'In a solution, the solvent dissolves the solute; water is the most common solvent.'
          ],
          [
            ['Mixture', 'Two or more substances mixed together without chemically bonding.'],
            ['Solution', 'An evenly mixed mixture of a solvent and a solute.'],
            ['Solute', 'The substance that dissolves in a solution.'],
            ['Solvent', 'The substance that does the dissolving in a solution.']
          ],
          [
            ['Solution Parts', 'solute + solvent → solution', String.raw`\text{solute} + \text{solvent} = \text{solution}`, 'The solute dissolves in the solvent to make a solution.']
          ],
          [
            { title: 'Identify Solute and Solvent', prompt: 'In salt water, which substance is the solute and which is the solvent?', steps: ['Salt is the substance being dissolved.', 'Water is the substance doing the dissolving.'], answer: 'Solute: salt; solvent: water' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In sugar water, what is the solvent?', c: ['A) Sugar', 'B) Water', 'C) Salt', 'D) Air'], a: 'B) Water', s: 'Water does the dissolving, so it is the solvent.' },
            { d: 'medium', t: 'short_answer', p: 'How can you make sugar dissolve faster in water?', a: 'Stir the mixture, heat the water, or use smaller sugar grains.', s: 'Stirring and heating speed up dissolving.' }
          ]
        ),
        S('Solubility & Saturation',
          [
            'Solubility is the maximum amount of a solute that can dissolve in a given amount of solvent at a set temperature.',
            'A saturated solution contains all the solute it can hold at that temperature.',
            'A concentrated solution has a lot of solute, while a dilute solution has very little solute.'
          ],
          [
            ['Solubility', 'The maximum amount of solute that dissolves in a solvent at a given temperature.'],
            ['Saturated solution', 'A solution that cannot dissolve any more solute at that temperature.'],
            ['Dilute solution', 'A solution with a small amount of solute compared with solvent.']
          ],
          [
            ['Solubility Rule', 'more heat → usually more dissolves', String.raw`\text{higher } T \rightarrow \text{higher solubility (most solids)}`, 'Most solid solutes dissolve better in warmer solvent.']
          ],
          [
            { title: 'Explain Saturation', prompt: 'A student keeps stirring salt into water but salt starts settling at the bottom. What has happened?', steps: ['The water can hold only a limited amount of salt at a given temperature.', 'Extra salt settles because the solution has reached saturation.'], answer: 'The solution is saturated.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A solution that cannot dissolve more solute is called what?', c: ['A) Dilute', 'B) Saturated', 'C) Solvent', 'D) Mixture'], a: 'B) Saturated', s: 'A saturated solution is full for that temperature.' },
            { d: 'medium', t: 'short_answer', p: 'How is a dilute solution different from a concentrated solution?', a: 'A dilute solution has little solute for the amount of solvent, while a concentrated solution has a lot of solute.', s: 'The difference is the amount of solute compared with solvent.' }
          ]
        )
      ]),
      C('Acids, Bases & the pH Scale (Qualitative)', [
        S('Acids and Bases',
          [
            'Acids taste sour and can turn blue litmus paper red.',
            'Bases feel slippery and can turn red litmus paper blue.',
            'Acids release hydrogen ions in water, and bases release hydroxide ions in water.'
          ],
          [
            ['Acid', 'A substance that releases hydrogen ions in water and has a pH below 7.'],
            ['Base', 'A substance that releases hydroxide ions in water and has a pH above 7.'],
            ['Litmus paper', 'A test paper that turns red in acid and blue in base.']
          ],
          [
            ['Acid–Base Pair', 'acid → H⁺ · base → OH⁻', String.raw`\text{acid} \rightarrow \text{H}^+ \quad \text{base} \rightarrow \text{OH}^-`, 'Acids produce hydrogen ions and bases produce hydroxide ions in water.']
          ],
          [
            { title: 'Test with Litmus', prompt: 'A clear liquid turns blue litmus paper red. Is it acidic or basic?', steps: ['Acids turn blue litmus paper red.', 'The liquid turned blue litmus red, so it is acidic.'], answer: 'Acidic' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does a base do to red litmus paper?', c: ['A) Turns it blue', 'B) Turns it green', 'C) Turns it yellow', 'D) Does nothing'], a: 'A) Turns it blue', s: 'Bases change red litmus paper to blue.' },
            { d: 'medium', t: 'short_answer', p: 'Why are acids never tasted in the lab?', a: 'Many acids are corrosive or toxic, so tasting them can cause serious injury.', s: 'Never taste any lab chemical.' }
          ]
        ),
        S('The pH Scale & Neutralization',
          [
            'The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral, and above 7 is basic.',
            'A neutralization reaction happens when an acid and a base react to make water and a salt.',
            'Adding a base to an acid raises the pH toward neutral.'
          ],
          [
            ['pH scale', 'A 0–14 scale that measures how acidic or basic a solution is.'],
            ['Neutralization', 'A reaction between an acid and a base that forms water and a salt.'],
            ['Neutral', 'A solution with pH 7, such as pure water.']
          ],
          [
            ['Neutralization', 'acid + base → water + salt', String.raw`\text{acid} + \text{base} \rightarrow \text{water} + \text{salt}`, 'An acid and base react to make water and a salt.']
          ],
          [
            { title: 'Neutralize an Acid Spill', prompt: 'A small acid spill is treated with baking soda until bubbling stops. What reaction occurred?', steps: ['Baking soda is a base and the spill is an acid.', 'Acid and base reacting is neutralization, which forms water and a salt.'], answer: 'Neutralization' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A solution with pH 7 is what?', c: ['A) Acidic', 'B) Neutral', 'C) Basic', 'D) Corrosive'], a: 'B) Neutral', s: 'pH 7 is neutral.' },
            { d: 'medium', t: 'short_answer', p: 'What happens to the pH of an acid when you add a base to it?', a: 'The pH rises toward neutral as the base reacts with the acid.', s: 'A base neutralizes part of the acid.' }
          ],
          ['ph-scale-crt']
        )
      ]),
      C('Gases & Everyday Gas Behavior', [
        S('Gas Pressure & Temperature',
          [
            'Gas particles are in constant motion and collide with the walls of their container, creating pressure.',
            'Heating a gas makes particles move faster and collide harder, so pressure increases if volume stays the same.',
            'Increasing the volume of a gas at constant temperature lowers its pressure.'
          ],
          [
            ['Pressure', 'The force that gas particles push out with when they hit the walls of a container.'],
            ['Volume', 'The amount of space a gas occupies.'],
            ['Collision', 'A hit between moving gas particles or between particles and the container wall.']
          ],
          [
            ['Pressure Change', 'higher T → higher pressure (V constant)', String.raw`T \uparrow \rightarrow P \uparrow`, 'Heating a gas raises pressure when volume stays the same.']
          ],
          [
            { title: 'Predict Pressure', prompt: 'A sealed bottle of air is warmed in sunlight. What happens to the pressure inside?', steps: ['Heating makes the gas particles move faster.', 'Faster particles hit the walls harder, so pressure increases.'], answer: 'Pressure increases.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What causes gas pressure in a container?', c: ['A) Gas particles hitting the walls', 'B) The color of the gas', 'C) The smell of the gas', 'D) The shape of the container'], a: 'A) Gas particles hitting the walls', s: 'Collisions of gas particles with the walls create pressure.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a balloon shrink when it is placed in a cold freezer?', a: 'Cooling slows the gas particles, reducing pressure and volume.', s: 'Cooling a gas lowers its volume at constant pressure.' }
          ]
        ),
        S('Everyday Gas Examples',
          [
            'Air is a mixture of gases, mostly nitrogen and oxygen.',
            'A helium balloon floats because helium is less dense than air.',
            'Aerosol cans warn against heat because rising pressure can burst the can.'
          ],
          [
            ['Air', 'A mixture of gases that surrounds Earth, mostly nitrogen and oxygen.'],
            ['Density of a gas', 'The mass of a gas per unit volume; light gases are less dense than air.'],
            ['Aerosol can', 'A sealed container that uses gas pressure to spray a liquid.']
          ],
          [
            ['Buoyancy', 'less dense gas floats in air', String.raw`\rho_{\text{gas}} < \rho_{\text{air}} \rightarrow \text{float}`, 'A gas less dense than air will float.']
          ],
          [
            { title: 'Explain a Floating Balloon', prompt: 'Why does a helium balloon rise while a breath-filled balloon sinks?', steps: ['Helium has a lower density than air.', 'Breath contains carbon dioxide and water vapor, which are denser than air.'], answer: 'Helium is less dense than air, so the balloon floats.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What gas makes up most of the air we breathe?', c: ['A) Oxygen', 'B) Nitrogen', 'C) Carbon dioxide', 'D) Helium'], a: 'B) Nitrogen', s: 'Air is about 78% nitrogen.' },
            { d: 'medium', t: 'short_answer', p: 'Why should aerosol cans never be placed in a fire?', a: 'Heat raises the pressure inside the can until it can burst.', s: 'Gas pressure rises sharply with temperature.' }
          ]
        )
      ]),
      C('Energy in Reactions (Exothermic vs. Endothermic)', [
        S('Heat in Chemical Reactions',
          [
            'An exothermic reaction releases heat and makes the surroundings warmer.',
            'An endothermic reaction absorbs heat and makes the surroundings cooler.',
            'Every reaction needs some activation energy to get started.'
          ],
          [
            ['Exothermic', 'Describes a reaction that releases heat to its surroundings.'],
            ['Endothermic', 'Describes a reaction that absorbs heat from its surroundings.'],
            ['Activation energy', 'The minimum energy needed to start a chemical reaction.']
          ],
          [
            ['Energy Change', 'exothermic: ΔT > 0 · endothermic: ΔT < 0', String.raw`\Delta T_{\text{surroundings}} > 0 \ (\text{exo})`, 'Exothermic warms surroundings; endothermic cools them.']
          ],
          [
            { title: 'Classify a Cold Pack', prompt: 'A cold pack feels cold when squeezed. Is the reaction exothermic or endothermic?', steps: ['The pack absorbs heat from your hand and the air.', 'Absorbing heat makes the surroundings cooler, so the reaction is endothermic.'], answer: 'Endothermic' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A reaction that releases heat is called what?', c: ['A) Endothermic', 'B) Exothermic', 'C) Neutral', 'D) Physical'], a: 'B) Exothermic', s: 'Exothermic reactions release heat.' },
            { d: 'medium', t: 'short_answer', p: 'Give one everyday example of an exothermic reaction.', a: 'Burning wood or a hot hand warmer releases heat.', s: 'Combustion and hand warmers are exothermic.' }
          ],
          ['reaction-energy-diagram']
        ),
        S('Energy Diagrams & Everyday Changes',
          [
            'An energy diagram shows energy going up to a peak at the activation energy, then down to products.',
            'In an exothermic diagram, products sit lower in energy than reactants.',
            'In an endothermic diagram, products sit higher in energy than reactants.'
          ],
          [
            ['Energy diagram', 'A graph that shows energy changes during a chemical reaction.'],
            ['Reactants', 'The starting substances on an energy diagram.'],
            ['Products', 'The ending substances on an energy diagram.']
          ],
          [
            ['Diagram Rule', 'exo: products lower · endo: products higher', String.raw`E_{\text{products}} < E_{\text{reactants}} \Rightarrow \text{exothermic}`, 'Compare product energy with reactant energy.']
          ],
          [
            { title: 'Read an Energy Diagram', prompt: 'On an energy diagram, products are higher than reactants. Is the reaction exothermic or endothermic?', steps: ['Higher products mean the reaction absorbed energy.', 'Absorbing energy is endothermic.'], answer: 'Endothermic' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'On an energy diagram, what is the top of the curve called?', c: ['A) Products', 'B) Reactants', 'C) Activation energy', 'D) Catalyst'], a: 'C) Activation energy', s: 'The peak shows the activation energy.' },
            { d: 'medium', t: 'short_answer', p: 'Why do exothermic reactions warm the surroundings?', a: 'They release stored chemical energy as heat, raising the temperature of nearby matter.', s: 'Released energy flows into the surroundings.' }
          ]
        )
      ]),
      C('Nuclear Chemistry & Everyday Applications', [
        S('Radioactivity & Isotopes',
          [
            'Some atoms have unstable nuclei that release energy as radiation; this is radioactivity.',
            'Radioactive isotopes are called radioisotopes and are used in medicine, industry, and dating.',
            'Radiation can be useful, but it must be handled with shielding and time limits to keep people safe.'
          ],
          [
            ['Radioactivity', 'The release of radiation from an unstable atomic nucleus.'],
            ['Radioisotope', 'A radioactive form of an element with an unstable nucleus.'],
            ['Radiation', 'Energy given off by unstable nuclei, such as alpha, beta, or gamma rays.']
          ],
          [
            ['Decay Idea', 'unstable nucleus → radiation release', String.raw`\text{unstable nucleus} \rightarrow \text{radiation}`, 'Unstable nuclei release energy and become more stable.']
          ],
          [
            { title: 'Explain a Medical Tracer', prompt: 'Why do doctors use a short-lived radioisotope as a tracer?', steps: ['A tracer must give off radiation that can be detected.', 'A short half-life means it decays quickly, so the patient receives less radiation.'], answer: 'It is detectable and leaves the body quickly.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is released by an unstable atomic nucleus?', c: ['A) Radiation', 'B) Salt', 'C) Water', 'D) Oxygen'], a: 'A) Radiation', s: 'Unstable nuclei emit radiation.' },
            { d: 'medium', t: 'short_answer', p: 'Why must workers wear shielding when handling radioactive materials?', a: 'Shielding absorbs radiation before it reaches the body, reducing exposure.', s: 'Shielding lowers the radiation dose.' }
          ]
        ),
        S('Fission, Fusion & Uses',
          [
            'Nuclear fission splits a large nucleus into smaller nuclei and releases a lot of energy.',
            'Nuclear fusion joins light nuclei and releases energy, as in the Sun.',
            'Nuclear power plants use fission to make electricity, but they create radioactive waste that must be stored safely.'
          ],
          [
            ['Fission', 'The splitting of a heavy nucleus into lighter nuclei with a release of energy.'],
            ['Fusion', 'The joining of light nuclei into a heavier nucleus with a release of energy.'],
            ['Nuclear waste', 'Radioactive material left over after nuclear reactions.']
          ],
          [
            ['Mass–Energy', 'E = mc²', String.raw`E = mc^2`, 'A small amount of mass can become a large amount of energy.']
          ],
          [
            { title: 'Compare Fission and Fusion', prompt: 'Is the Sun powered by fission or fusion?', steps: ['The Sun joins hydrogen nuclei into helium.', 'Joining nuclei is fusion.'], answer: 'Fusion' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process powers the Sun?', c: ['A) Fission', 'B) Fusion', 'C) Burning coal', 'D) Rusting'], a: 'B) Fusion', s: 'The Sun joins light nuclei in fusion reactions.' },
            { d: 'medium', t: 'short_answer', p: 'Give one benefit and one risk of nuclear power.', a: 'Benefit: it makes large amounts of electricity with little greenhouse gas. Risk: it produces radioactive waste.', s: 'Nuclear power has low emissions but creates hazardous waste.' }
          ]
        )
      ])
    ]
  }
];
