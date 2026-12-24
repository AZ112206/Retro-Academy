// standard.part1.mjs — standard units 1–2 (chapters 1–7).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Introduction to Matter',
    summary: 'Learn how chemists work safely, classify matter, and measure density.',
    chapters: [
      C('Introduction to Chemistry, Lab Safety & Scientific Method', [
        S('What Chemistry Is & Lab Safety',
          [
            'Chemistry is the study of matter, its properties, and how matter changes.',
            'Lab safety starts with goggles, closed-toe shoes, and reading every procedure before you begin.',
            'Never taste chemicals, never return unused chemicals to stock bottles, and report spills right away.'
          ],
          [
            ['Chemistry', 'The study of matter and the changes matter undergoes.'],
            ['Matter', 'Anything that has mass and takes up space.'],
            ['Safety goggles', 'Eye protection worn whenever chemicals or glassware are used.']
          ],
          [
            ['Matter Definition', 'matter = has mass + volume', String.raw`\text{matter} = \text{mass} + \text{volume}`, 'Matter is anything with mass that takes up space.']
          ],
          [
            { title: 'Pick the Safe Action', prompt: 'A student notices an unlabeled bottle on the lab bench. What should the student do?', steps: ['Unlabeled chemicals cannot be identified safely.', 'The student should not use the bottle and should tell the teacher right away.'], answer: 'Do not use it; tell the teacher.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which item is basic lab safety equipment for chemistry?', c: ['A) Sandals', 'B) Safety goggles', 'C) Loose sleeves', 'D) Snack'] , a: 'B) Safety goggles', s: 'Safety goggles protect the eyes from splashes and fumes.' },
            { d: 'easy', t: 'short_answer', p: 'Why should you never taste a chemical in the lab?', a: 'Many chemicals are toxic even in small amounts, so tasting can cause serious harm.', s: 'Lab chemicals are not food and may be poisonous or corrosive.' }
          ]
        ),
        S('Scientific Method in Chemistry',
          [
            'The scientific method is a repeated process: observe, ask a question, form a hypothesis, test it, and draw a conclusion.',
            'A hypothesis is a testable prediction, not a guess that cannot be checked.',
            'In an experiment, the independent variable is changed, the dependent variable is measured, and control variables stay the same.'
          ],
          [
            ['Hypothesis', 'A testable prediction about the outcome of an experiment.'],
            ['Independent variable', 'The one factor the experimenter changes on purpose.'],
            ['Control variable', 'A factor kept constant so it does not affect the result.'],
            ['Conclusion', 'A statement that says whether the data support the hypothesis.']
          ],
          [
            ['Scientific Method', 'observe → question → hypothesis → test → conclude', String.raw`\text{observe} \rightarrow \text{question} \rightarrow \text{hypothesis} \rightarrow \text{test} \rightarrow \text{conclude}`, 'A repeated set of steps used to investigate a question.']
          ],
          [
            { title: 'Spot the Variables', prompt: 'A student measures how temperature changes the time for sugar to dissolve. What are the independent and dependent variables?', steps: ['The factor changed on purpose is temperature, so it is the independent variable.', 'The result measured is dissolving time, so it is the dependent variable.'], answer: 'Independent: temperature; dependent: dissolving time' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which statement is a testable hypothesis?', c: ['A) Sugar tastes good', 'B) Warmer water dissolves sugar faster', 'C) Chemistry is fun', 'D) Everyone likes sugar'], a: 'B) Warmer water dissolves sugar faster', s: 'A hypothesis must be testable by measurement.' },
            { d: 'medium', t: 'short_answer', p: 'Why must an experiment change only one independent variable at a time?', a: 'Changing one variable at a time shows which factor caused the result.', s: 'If two factors change, you cannot tell which one caused the effect.' }
          ]
        )
      ]),
      C('Matter, States & Physical vs. Chemical Changes', [
        S('Matter & Its States',
          [
            'Matter exists as a solid, liquid, gas, or plasma.',
            'Solids have a fixed shape and volume; liquids have a fixed volume but take the shape of their container.',
            'Gas particles move freely, spread out to fill their container, and are easy to compress.'
          ],
          [
            ['Solid', 'A state of matter with a fixed shape and a fixed volume.'],
            ['Liquid', 'A state of matter with a fixed volume that takes the shape of its container.'],
            ['Gas', 'A state of matter that fills its container and can be compressed.']
          ],
          [
            ['Particle Spacing', 'solid < liquid < gas', String.raw`\text{solid} < \text{liquid} < \text{gas}`, 'Particles are closest in solids and farthest apart in gases.']
          ],
          [
            { title: 'Describe a Gas', prompt: 'A balloon is squeezed and gets smaller. What does this show about gas particles?', steps: ['Gas particles have large spaces between them.', 'When squeezed, the spaces shrink, so the volume decreases.'], answer: 'Gas particles are far apart and can be compressed.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which state of matter has a fixed volume but no fixed shape?', c: ['A) Solid', 'B) Liquid', 'C) Gas', 'D) Plasma'], a: 'B) Liquid', s: 'A liquid keeps its volume but flows to match its container.' },
            { d: 'medium', t: 'short_answer', p: 'Why is a gas easier to compress than a solid?', a: 'Gas particles have large empty spaces between them, so pushing them closer is easy.', s: 'Solids already have tightly packed particles with little empty space.' }
          ]
        ),
        S('Physical vs. Chemical Changes',
          [
            'A physical change changes the form or appearance of matter without making a new substance.',
            'A chemical change produces a new substance, often shown by color change, gas bubbles, heat, light, or a new smell.',
            'Melting ice and dissolving salt are physical changes; rusting iron and burning wood are chemical changes.'
          ],
          [
            ['Physical change', 'A change in appearance or state that does not make a new substance.'],
            ['Chemical change', 'A change that makes one or more new substances.'],
            ['Precipitate', 'A solid that forms and settles out of a liquid mixture during a chemical reaction.']
          ],
          [
            ['Conservation of Mass', 'mass reactants = mass products', String.raw`m_{\text{reactants}} = m_{\text{products}}`, 'Matter is not created or destroyed in a chemical change.']
          ],
          [
            { title: 'Classify Rusting', prompt: 'Iron nails turn reddish-brown after rain. Is this a physical or chemical change?', steps: ['Rust is a new substance called iron oxide.', 'Forming a new substance means a chemical change.'], answer: 'Chemical change' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is a chemical change?', c: ['A) Ice melting', 'B) Sugar dissolving in water', 'C) Wood burning', 'D) Glass breaking'], a: 'C) Wood burning', s: 'Burning forms new substances such as ash and gases.' },
            { d: 'medium', t: 'short_answer', p: 'Name two signs that a chemical change has happened.', a: 'A color change, gas bubbles, heat or light, or a new smell can signal a chemical change.', s: 'These signs often mean a new substance has formed.' }
          ]
        )
      ]),
      C('Measurements, Units & Density', [
        S('SI Units & Measuring',
          [
            'Scientists use SI units: meters for length, kilograms for mass, seconds for time, and liters for volume.',
            'The volume of a liquid is often measured in milliliters (mL) or liters (L), where 1 L = 1000 mL.',
            'Matter has both mass and weight: mass is the amount of matter, while weight depends on gravity.'
          ],
          [
            ['Mass', 'The amount of matter in an object.'],
            ['Volume', 'The amount of space an object takes up.'],
            ['SI unit', 'The standard measurement unit used by scientists.']
          ],
          [
            ['Liter to Milliliter', '1 L = 1000 mL', String.raw`1\,\text{L} = 1000\,\text{mL}`, 'A liter is 1000 times larger than a milliliter.']
          ],
          [
            { title: 'Convert Liters', prompt: 'A bottle holds 2.5 L of water. How many milliliters is this?', steps: ['Use 1 L = 1000 mL.', '2.5 × 1000 = 2500 mL.'], answer: '2500 mL' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which unit measures mass?', c: ['A) Liter', 'B) Meter', 'C) Kilogram', 'D) Second'], a: 'C) Kilogram', s: 'The kilogram is the SI unit of mass.' },
            { d: 'easy', t: 'short_answer', p: 'How many milliliters are in 0.75 L?', a: '750 mL', s: '0.75 × 1000 = 750.' }
          ]
        ),
        S('Density & Its Uses',
          [
            'Density is the amount of mass in a given volume of matter.',
            'Density equals mass divided by volume: D = m/V.',
            'An object floats in water if its density is less than the density of water, about 1 g/mL.'
          ],
          [
            ['Density', 'The mass of a substance per unit of volume.'],
            ['Dense', 'Having a large mass for a given volume.'],
            ['Float', 'To stay on the surface of a liquid because the object is less dense than the liquid.']
          ],
          [
            ['Density Formula', 'D = m ÷ V', String.raw`D = \dfrac{m}{V}`, 'D = density, m = mass, V = volume.']
          ],
          [
            { title: 'Find Density', prompt: 'A block has a mass of 45 g and a volume of 15 cm³. Find its density.', steps: ['Use D = m/V.', 'D = 45 g ÷ 15 cm³ = 3 g/cm³.'], answer: '3 g/cm³' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the density of a sample with mass 20 g and volume 10 mL?', c: ['A) 2 g/mL', 'B) 10 g/mL', 'C) 200 g/mL', 'D) 0.5 g/mL'], a: 'A) 2 g/mL', s: 'D = 20 ÷ 10 = 2 g/mL.' },
            { d: 'medium', t: 'short_answer', p: 'A cork has a density of 0.24 g/mL. Will it float in water that has a density of 1.0 g/mL? Explain.', a: 'Yes, because 0.24 g/mL is less than 1.0 g/mL.', s: 'Less dense objects float on more dense liquids.' }
          ]
        )
      ])
    ]
  },
  {
    title: 'Atoms, Periodic Table & Bonding',
    summary: 'Explore what atoms are made of, how the periodic table is organized, and how atoms bond.',
    chapters: [
      C('Atoms, Subatomic Particles & Isotopes', [
        S('Inside the Atom',
          [
            'An atom is the smallest building block of matter that keeps the properties of an element.',
            'Protons have a positive charge, neutrons have no charge, and electrons have a negative charge.',
            'Protons and neutrons sit in the nucleus, while electrons move around it in shells.'
          ],
          [
            ['Atom', 'The smallest particle of an element that still has its properties.'],
            ['Proton', 'A positive particle found in the nucleus of an atom.'],
            ['Electron', 'A negative particle that moves around the nucleus.'],
            ['Nucleus', 'The dense center of an atom that holds protons and neutrons.']
          ],
          [
            ['Atomic Number', 'Z = number of protons', String.raw`Z = \#p^+`, 'The atomic number tells the number of protons in an atom.'],
            ['Atom Charge', 'charge = protons − electrons', String.raw`\text{charge} = p^+ - e^-`, 'An atom is neutral when protons equal electrons.']
          ],
          [
            { title: 'Count Protons and Neutrons', prompt: 'A carbon atom has 6 protons and 6 neutrons. What is its mass number?', steps: ['Mass number = protons + neutrons.', '6 + 6 = 12.'], answer: '12' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which particle has a negative charge?', c: ['A) Proton', 'B) Neutron', 'C) Electron', 'D) Nucleus'], a: 'C) Electron', s: 'Electrons carry a negative charge.' },
            { d: 'medium', t: 'short_answer', p: 'What makes an atom neutral?', a: 'The number of protons equals the number of electrons.', s: 'Positive and negative charges cancel when they are equal.' }
          ],
          ['bohr-atom-model']
        ),
        S('Isotopes & Atomic Mass',
          [
            'Isotopes are atoms of the same element with different numbers of neutrons.',
            'Isotopes of an element have the same atomic number but different mass numbers.',
            'The average atomic mass is a weighted average of the masses of all naturally occurring isotopes.'
          ],
          [
            ['Isotope', 'An atom of the same element with a different number of neutrons.'],
            ['Mass number', 'The sum of protons and neutrons in an atom.'],
            ['Average atomic mass', 'The weighted average mass of all isotopes of an element.']
          ],
          [
            ['Mass Number', 'A = protons + neutrons', String.raw`A = \#p^+ + \#n^0`, 'Mass number is the total number of protons and neutrons.']
          ],
          [
            { title: 'Compare Isotopes', prompt: 'Carbon-12 has 6 protons and 6 neutrons. How many neutrons does carbon-14 have?', steps: ['Isotopes of carbon all have 6 protons.', 'For carbon-14, neutrons = 14 − 6 = 8.'], answer: '8 neutrons' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Isotopes of the same element differ in what?', c: ['A) Protons', 'B) Electrons', 'C) Neutrons', 'D) Charge'], a: 'C) Neutrons', s: 'Isotopes have the same protons but different neutrons.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the average atomic mass of chlorine not a whole number?', a: 'Chlorine has isotopes of different masses, so the weighted average can fall between whole numbers.', s: 'The average reflects the mixture of natural isotopes.' }
          ]
        )
      ]),
      C('The Periodic Table & Element Families', [
        S('How the Periodic Table Is Organized',
          [
            'The periodic table arranges elements by increasing atomic number.',
            'A period is a horizontal row, and a group is a vertical column.',
            'Elements in the same group have similar chemical properties because they have the same number of valence electrons.'
          ],
          [
            ['Period', 'A horizontal row in the periodic table.'],
            ['Group', 'A vertical column of elements with similar properties.'],
            ['Valence electrons', 'Electrons in the outermost shell of an atom.']
          ],
          [
            ['Group Number', 'group → valence electrons (main groups)', String.raw`\text{group } 1 \rightarrow 1\ \text{valence } e^-`, 'Main-group elements often have valence electrons equal to their group number.']
          ],
          [
            { title: 'Find the Group', prompt: 'Why do lithium and sodium react in similar ways?', steps: ['Both are in Group 1.', 'Group 1 elements each have one valence electron, so they react similarly.'], answer: 'Both have one valence electron.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a vertical column of the periodic table called?', c: ['A) Period', 'B) Group', 'C) Shell', 'D) Isotope'], a: 'B) Group', s: 'Columns are groups; rows are periods.' },
            { d: 'medium', t: 'short_answer', p: 'Why do elements in the same group behave alike?', a: 'They have the same number of valence electrons, which controls how they bond.', s: 'Similar valence electrons give similar chemical behavior.' }
          ]
        ),
        S('Element Families & Trends',
          [
            'Alkali metals are Group 1 metals that are very reactive, especially with water.',
            'Halogens are Group 17 nonmetals that are reactive and form salts with metals.',
            'Noble gases are Group 18 elements that are mostly unreactive because their outer shells are full.'
          ],
          [
            ['Alkali metal', 'A very reactive metal in Group 1 of the periodic table.'],
            ['Halogen', 'A reactive nonmetal in Group 17 of the periodic table.'],
            ['Noble gas', 'An element in Group 18 that is largely unreactive because its outer shell is full.']
          ],
          [
            ['Valence Shell', 'full shell → unreactive', String.raw`\text{full outer shell} \rightarrow \text{unreactive}`, 'Atoms with full outer shells do not need to gain or lose electrons.']
          ],
          [
            { title: 'Explain Noble Gas Stability', prompt: 'Why does neon rarely form compounds?', steps: ['Neon is in Group 18 and has a full outer shell.', 'A full outer shell makes neon stable, so it rarely bonds.'], answer: 'Neon already has a full outer shell.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which group contains the noble gases?', c: ['A) Group 1', 'B) Group 2', 'C) Group 17', 'D) Group 18'], a: 'D) Group 18', s: 'Noble gases sit in Group 18.' },
            { d: 'medium', t: 'short_answer', p: 'Why are alkali metals stored under oil?', a: 'They react with air and moisture, so oil keeps them away from water and oxygen.', s: 'Alkali metals are very reactive and must be protected.' }
          ],
          ['periodic-table-trends']
        )
      ]),
      C('Chemical Bonding (Ionic vs. Covalent Basics)', [
        S('Ions & Ionic Bonds',
          [
            'An ion is an atom that has gained or lost electrons and now has a charge.',
            'Metals lose electrons to form positive ions, and nonmetals gain electrons to form negative ions.',
            'An ionic bond is the strong attraction between oppositely charged ions.'
          ],
          [
            ['Ion', 'An atom with a positive or negative charge because it gained or lost electrons.'],
            ['Ionic bond', 'A bond formed by the attraction between oppositely charged ions.'],
            ['Cation', 'A positively charged ion formed when an atom loses electrons.']
          ],
          [
            ['Ionic Compound', 'metal + nonmetal → ions', String.raw`\text{metal loses } e^- + \text{nonmetal gains } e^-`, 'Ionic compounds form between metals and nonmetals.']
          ],
          [
            { title: 'Predict Ion Charge', prompt: 'Sodium has 1 valence electron. What charge will its ion have?', steps: ['Sodium loses its one valence electron to reach a full shell.', 'Losing one negative electron leaves a +1 charge.'], answer: '1+' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What kind of bond forms between a metal and a nonmetal?', c: ['A) Ionic', 'B) Covalent', 'C) Metallic', 'D) Hydrogen'], a: 'A) Ionic', s: 'Metals transfer electrons to nonmetals, forming ionic bonds.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a sodium atom become positive when it forms an ion?', a: 'It loses one negatively charged electron, leaving one more proton than electron.', s: 'Losing an electron gives a +1 charge.' }
          ],
          ['ionic-vs-covalent-bond']
        ),
        S('Covalent Bonds & Simple Molecules',
          [
            'A covalent bond forms when two nonmetal atoms share electrons.',
            'A molecule is a group of atoms held together by covalent bonds.',
            'In a covalent bond, each atom shares valence electrons to get a full outer shell.'
          ],
          [
            ['Covalent bond', 'A bond formed when atoms share electrons.'],
            ['Molecule', 'A group of atoms joined by covalent bonds.'],
            ['Shared pair', 'Two electrons shared between atoms in a covalent bond.']
          ],
          [
            ['Covalent Sharing', '2 nonmetals share valence electrons', String.raw`\text{nonmetal} + \text{nonmetal} \rightarrow \text{shared } e^-`, 'Covalent bonds form when nonmetals share electrons.']
          ],
          [
            { title: 'Count Shared Electrons', prompt: 'A water molecule has two O–H single bonds. How many shared electron pairs are there?', steps: ['Each single bond is one shared electron pair.', 'There are two single bonds, so there are two shared pairs.'], answer: 'Two shared pairs' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which pair of elements is most likely to form a covalent bond?', c: ['A) Sodium and chlorine', 'B) Hydrogen and oxygen', 'C) Potassium and fluorine', 'D) Magnesium and oxygen'], a: 'B) Hydrogen and oxygen', s: 'Both hydrogen and oxygen are nonmetals, so they share electrons.' },
            { d: 'medium', t: 'short_answer', p: 'How is an ionic bond different from a covalent bond?', a: 'Ionic bonds transfer electrons and attract ions; covalent bonds share electrons between nonmetal atoms.', s: 'Ionic = electron transfer; covalent = electron sharing.' }
          ]
        )
      ])
    ]
  }
];
