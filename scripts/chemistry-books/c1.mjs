// standard.part1.mjs — Chemistry [Standard] Units 1–4 (Chapters 1–8, 18 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: Introduction to Chemistry & Matter',
    summary: 'Learn how chemists work safely, measure matter, and classify substances and changes.',
    chapters: [
      C('Lab Safety, Measurement & Density', [
        S('Lab Safety, Glassware & the Scientific Method',
          [
            'Chemistry studies matter and the changes it undergoes, so every lab starts with safety.',
            'Always wear safety goggles, closed-toe shoes, and a lab apron; tie back long hair and keep food and drinks out of the lab.',
            'Never taste or smell chemicals directly; waft gently with your hand if a smell is needed.',
            'Acid-to-water rule: always add acid to water slowly, never water to acid, because the heat released can splash.',
            'A beaker is for mixing and pouring, an Erlenmeyer flask is for swirling and heating, and a graduated cylinder is for precise volume.'
          ],
          [
            ['Chemistry', 'The study of matter, its properties, and the changes matter undergoes.'],
            ['Matter', 'Anything that has mass and takes up space (volume).'],
            ['Safety goggles', 'Eye protection worn whenever chemicals or glassware are used.'],
            ['Meniscus', 'The curved surface of a liquid in a narrow container; read the bottom of the curve.'],
            ['Variable', 'A factor that can change in an experiment; independent is changed, dependent is measured.'],
            ['Accuracy', 'How close a measurement is to the true or accepted value.'],
            ['Precision', 'How close repeated measurements are to each other.']
          ],
          [],
          [
            { title: 'Pick the Safe Action', prompt: 'A student finds an unlabeled bottle on the lab bench. What should they do?', steps: ['Unlabeled chemicals cannot be identified safely.', 'The student should not use the bottle and should tell the teacher right away.'], answer: 'Do not use it; tell the teacher.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which item is basic lab safety equipment for chemistry?', ['A) Sandals', 'B) Safety goggles', 'C) Loose sleeves', 'D) Snack'], 'B) Safety goggles', 'Goggles protect the eyes from splashes and fumes.'],
            ['easy', 'short_answer', 'Why should you never taste a chemical in the lab?', 'Many chemicals are toxic even in small amounts, so tasting can cause serious harm.', 'Lab chemicals are not food and may be poisonous or corrosive.'],
            ['medium', 'multiple_choice', 'Which glassware is best for measuring an exact volume of liquid?', ['A) Beaker', 'B) Erlenmeyer flask', 'C) Graduated cylinder', 'D) Funnel'], 'C) Graduated cylinder', 'Graduated cylinders have fine volume markings for accurate measurement.'],
            ['medium', 'short_answer', 'Why is a meniscus read at the bottom of the curve?', 'The bottom of the curve is the true liquid level; reading the top gives a falsely high volume.', 'Curved liquid surfaces must be read at their lowest point for accuracy.'],
            ['medium', 'short_answer', 'Name the independent and dependent variables in an experiment testing how temperature affects dissolving time.', 'Independent: temperature; dependent: dissolving time.', 'The factor changed is independent; the result measured is dependent.']
          ],
          ['chem-std-glassware']
        ),
        S('SI Units, Density & Percent Error',
          [
            'The SI (metric) system uses powers of ten, with prefixes kilo- (1000), centi- (0.01), and milli- (0.001).',
            'Density is mass divided by volume and is an intensive property: a small piece and a large piece of the same material have the same density.',
            'Volume of an irregular object can be found by water displacement: subtract the starting water level from the final level.',
            'Temperature converts between Celsius and Kelvin by adding 273.15; Celsius converts to Fahrenheit with a fraction and an offset.',
            'Percent error compares an experimental value to the accepted value, showing how far off a measurement was.'
          ],
          [
            ['Density', 'Mass per unit volume of a substance, usually in g/cm^3 or g/mL.'],
            ['Mass', 'The amount of matter in an object, measured in grams (g) or kilograms (kg).'],
            ['Volume', 'The space an object occupies, measured in mL, cm^3, or L.'],
            ['Percent error', 'How far an experimental value is from the accepted value, expressed as a percent.'],
            ['Meniscus', 'The curved liquid surface read at its bottom for an accurate volume.'],
            ['Significant figures', 'Measured digits that show the precision of a value.']
          ],
          [
            ['Density', 'D = m / V', String.raw`D = \dfrac{m}{V}`, 'D = density, m = mass, V = volume', 'density is mass divided by volume'],
            ['Mass from density', 'm = D V', String.raw`m = D \times V`, 'm = mass, D = density, V = volume', 'rearrange density to solve for mass'],
            ['Volume from density', 'V = m / D', String.raw`V = \dfrac{m}{D}`, 'V = volume, m = mass, D = density', 'rearrange density to solve for volume'],
            ['Water displacement volume', 'V_obj = V_f - V_i', String.raw`V_{\text{obj}} = V_f - V_i`, 'V_obj = object volume, V_f = final water level, V_i = initial water level', 'subtract the levels to find the object volume'],
            ['Celsius to Kelvin', 'K = C + 273.15', String.raw`K = {}^\circ\text{C} + 273.15`, 'K = Kelvin, C = Celsius', 'add 273.15 to Celsius'],
            ['Fahrenheit to Celsius', 'C = (5/9)(F - 32)', String.raw`{}^\circ\text{C} = \dfrac{5}{9}({}^\circ\text{F} - 32)`, 'C = Celsius, F = Fahrenheit', 'subtract 32 then multiply by 5/9'],
            ['Percent error', '% Error = |Exp - Acc| / Acc x 100%', String.raw`\%\text{ Error} = \left|\dfrac{\text{Exp} - \text{Acc}}{\text{Acc}}\right| \times 100\%`, 'Exp = experimental value, Acc = accepted value', 'compare experiment to the accepted value']
          ],
          [
            { title: 'Find Density of a Metal Block', prompt: 'A block has mass 54.0 g and volume 20.0 cm^3. Find its density.', steps: ['Given: m = 54.0 g, V = 20.0 cm^3.', 'Formula: D = m / V.', 'Substitute: D = 54.0 g / 20.0 cm^3.', 'Solve with units: D = 2.70 g/cm^3.', 'Sanity check: aluminum is about 2.7 g/cm^3, so this is sensible.'], answer: 'D = 2.70 g/cm^3' },
            { title: 'Find Volume by Water Displacement', prompt: 'Water in a cylinder rises from 25.0 mL to 31.5 mL when a stone is added. Find the stone volume.', steps: ['Given: V_i = 25.0 mL, V_f = 31.5 mL.', 'Formula: V_obj = V_f - V_i.', 'Substitute: V_obj = 31.5 mL - 25.0 mL.', 'Solve with units: V_obj = 6.5 mL.', 'Sanity check: a small stone displacing a few milliliters is reasonable.'], answer: 'V_obj = 6.5 mL' }
          ],
          [
            ['easy', 'multiple_choice', 'Which prefix means one-thousandth (0.001)?', ['A) kilo-', 'B) centi-', 'C) milli-', 'D) mega-'], 'C) milli-', 'milli- means 0.001.'],
            ['easy', 'short_answer', 'Convert 25.0 degrees C to Kelvin.', '298.15 K', 'K = 25.0 + 273.15 = 298.15 K.'],
            ['medium', 'multiple_choice', 'A metal sample has mass 40.0 g and volume 5.0 cm^3. Its density is:', ['A) 0.125 g/cm^3', 'B) 8.0 g/cm^3', 'C) 45.0 g/cm^3', 'D) 200 g/cm^3'], 'B) 8.0 g/cm^3', 'D = 40.0 / 5.0 = 8.0 g/cm^3.'],
            ['medium', 'short_answer', 'A liquid has density 0.80 g/mL. What mass is in 25 mL?', '20 g', 'm = D x V = 0.80 x 25 = 20 g.'],
            ['medium', 'short_answer', 'A student measures 48 g; the accepted mass is 50 g. Find the percent error.', '4%', '% Error = |48 - 50| / 50 x 100 = 4%.']
          ]
        )
      ]),
      C('Classification of Matter & Changes', [
        S('Pure Substances vs. Mixtures',
          [
            'Matter is either a pure substance or a mixture.',
            'Pure substances are elements (one kind of atom) or compounds (two or more elements chemically combined).',
            'Mixtures are physical blends: homogeneous mixtures (solutions) look uniform, while heterogeneous mixtures have visible parts.',
            'Separation methods exploit physical differences: filtration for insoluble solids, chromatography for colors, distillation for boiling points.',
            'A compound has a fixed composition; a mixture can vary in composition.'
          ],
          [
            ['Element', 'A pure substance made of only one kind of atom.'],
            ['Compound', 'A pure substance made of two or more elements chemically combined in a fixed ratio.'],
            ['Homogeneous mixture', 'A mixture with uniform composition throughout, such as salt water.'],
            ['Heterogeneous mixture', 'A mixture with visibly different parts, such as sand in water.'],
            ['Solution', 'A homogeneous mixture of a solute dissolved in a solvent.']
          ],
          [],
          [
            { title: 'Classify the Sample', prompt: 'Is air a pure substance or a mixture? Homogeneous or heterogeneous?', steps: ['Air contains nitrogen, oxygen, and other gases physically mixed.', 'It is a homogeneous mixture (solution) because it looks uniform.'], answer: 'Homogeneous mixture (solution).' }
          ],
          [
            ['easy', 'multiple_choice', 'Which is a compound?', ['A) Oxygen gas', 'B) Salt water', 'C) Water, H2O', 'D) Granite'], 'C) Water, H2O', 'Water is two elements chemically combined.'],
            ['easy', 'short_answer', 'What is the difference between an element and a compound?', 'An element has one kind of atom; a compound has two or more kinds chemically combined.', 'Elements are the simplest substances; compounds are built from elements.'],
            ['medium', 'multiple_choice', 'Which separation method uses differences in boiling point?', ['A) Filtration', 'B) Chromatography', 'C) Distillation', 'D) Evaporation'], 'C) Distillation', 'Distillation separates by boiling point.'],
            ['medium', 'short_answer', 'Is a salad homogeneous or heterogeneous?', 'Heterogeneous.', 'You can see the separate ingredients.'],
            ['medium', 'short_answer', 'Why can a mixture be separated by physical means but a compound cannot?', 'In a mixture substances are only mixed, not bonded; in a compound atoms are chemically bonded.', 'Physical methods cannot break chemical bonds.']
          ],
          ['chem-std-matter-tree']
        ),
        S('Physical vs. Chemical Properties & Changes',
          [
            'Physical properties (color, density, melting point) can be observed without changing the substance.',
            'Chemical properties (flammability, reactivity) describe how a substance can change into a new substance.',
            'A physical change alters form but not identity, such as melting or tearing.',
            'A chemical change produces a new substance; clues include gas, precipitate, color change, and heat or light.',
            'The identity of a substance stays the same in a physical change but changes in a chemical change.'
          ],
          [
            ['Physical property', 'A characteristic observed without changing the substance into something new.'],
            ['Chemical property', 'A characteristic describing how a substance can react to form a new substance.'],
            ['Physical change', 'A change in form or appearance without changing the substance itself.'],
            ['Chemical change', 'A change that produces one or more new substances.'],
            ['Precipitate', 'A solid that forms from a solution during a chemical reaction.']
          ],
          [],
          [
            { title: 'Classify the Change', prompt: 'A silver spoon tarnishes and turns black. Is this physical or chemical?', steps: ['Tarnishing forms a new substance (silver sulfide).', 'A new substance means a chemical change.'], answer: 'Chemical change.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which is a chemical property?', ['A) Color', 'B) Density', 'C) Flammability', 'D) Melting point'], 'C) Flammability', 'Flammability describes burning, a chemical change.'],
            ['easy', 'short_answer', 'Is melting ice a physical or chemical change?', 'Physical change.', 'Water is still H2O, only the state changed.'],
            ['medium', 'multiple_choice', 'Which clue best indicates a chemical change?', ['A) Change in shape', 'B) Change in size', 'C) Formation of a gas', 'D) Change in state'], 'C) Formation of a gas', 'Gas formation is a sign of a new substance.'],
            ['medium', 'short_answer', 'Rusting iron is what kind of change?', 'Chemical change.', 'Iron becomes iron oxide, a new substance.'],
            ['medium', 'short_answer', 'Why is breaking glass a physical change?', 'The pieces are still glass; no new substance formed.', 'Only the shape changed.']
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 2: The Atom & Periodic Table',
    summary: 'Explore atomic models, subatomic particles, isotopes, and the organization of the periodic table.',
    chapters: [
      C('Atomic Models, Subatomic Particles & Isotopes', [
        S('History of Atomic Models',
          [
            'Dalton pictured atoms as tiny, indivisible solid spheres.',
            'Thomson discovered the electron using cathode rays and proposed the plum-pudding model.',
            'Rutherford\'s gold foil experiment showed a small, dense, positive nucleus with mostly empty space around it.',
            'Bohr added fixed energy levels (shells) where electrons travel, explaining light emission.',
            'Each model improved on the last as new evidence appeared.'
          ],
          [
            ['Atom', 'The smallest unit of an element that keeps its chemical properties.'],
            ['Electron', 'A negatively charged subatomic particle found outside the nucleus.'],
            ['Nucleus', 'The tiny, dense center of an atom containing protons and neutrons.'],
            ['Energy level (shell)', 'A fixed region around the nucleus where electrons can be found.'],
            ['Gold foil experiment', 'Rutherford\'s experiment that revealed the nucleus.']
          ],
          [],
          [
            { title: 'Match Scientist to Discovery', prompt: 'Which scientist is linked to the nucleus?', steps: ['Thomson found electrons.', 'Rutherford\'s gold foil experiment revealed the nucleus.', 'So Rutherford is linked to the nucleus.'], answer: 'Rutherford.' }
          ],
          [
            ['easy', 'multiple_choice', 'Who discovered the electron?', ['A) Dalton', 'B) Thomson', 'C) Rutherford', 'D) Bohr'], 'B) Thomson', 'Thomson used cathode rays to find electrons.'],
            ['easy', 'short_answer', 'What did Rutherford\'s gold foil experiment reveal?', 'A small, dense, positive nucleus with mostly empty space.', 'Most alpha particles passed through, but some bounced back.'],
            ['medium', 'multiple_choice', 'Bohr\'s model added which feature?', ['A) Indivisible atoms', 'B) Electron shells', 'C) The nucleus', 'D) Cathode rays'], 'B) Electron shells', 'Bohr placed electrons in fixed energy levels.'],
            ['medium', 'short_answer', 'Why was Dalton\'s model replaced?', 'New evidence showed atoms have subatomic parts.', 'Electrons and the nucleus were discovered later.'],
            ['medium', 'short_answer', 'What is the plum-pudding model?', 'A sphere of positive charge with electrons embedded in it.', 'Thomson\'s picture before the nucleus was known.']
          ],
          ['chem-std-atomic-models']
        ),
        S('Protons, Neutrons, Electrons & Simple Ions',
          [
            'The atomic number Z equals the number of protons and identifies the element.',
            'The mass number A equals protons plus neutrons.',
            'Neutrons = A - Z; they add mass but no charge.',
            'In a neutral atom, electrons equal protons.',
            'Ions form when atoms gain or lose electrons; charge = protons - electrons.'
          ],
          [
            ['Atomic number (Z)', 'The number of protons in an atom; it identifies the element.'],
            ['Mass number (A)', 'The total number of protons plus neutrons in an atom.'],
            ['Proton', 'A positively charged particle in the nucleus.'],
            ['Neutron', 'A neutral particle in the nucleus that adds mass.'],
            ['Ion', 'An atom that has gained or lost electrons, giving it a charge.'],
            ['Nuclear notation', 'Symbol showing an element\'s mass number and atomic number, such as carbon-14 or 14/6 C.'],
            ['Valence shell', 'The outermost energy level of an atom; electrons there drive bonding.']
          ],
          [
            ['Mass number', 'A = p+ + n0', String.raw`A = p^+ + n^0`, 'A = mass number, p+ = protons, n0 = neutrons', 'protons plus neutrons'],
            ['Neutrons', 'n0 = A - Z', String.raw`n^0 = A - Z`, 'n0 = neutrons, A = mass number, Z = atomic number', 'subtract protons from mass number'],
            ['Ion charge', 'Charge = p+ - e-', String.raw`\text{Charge} = p^+ - e^-`, 'Charge = ion charge, p+ = protons, e- = electrons', 'protons minus electrons']
          ],
          [
            { title: 'Find Neutrons in Carbon-14', prompt: 'Carbon has Z = 6 and A = 14. How many neutrons?', steps: ['Given: Z = 6, A = 14.', 'Formula: n0 = A - Z.', 'Substitute: n0 = 14 - 6.', 'Solve: n0 = 8 neutrons.', 'Sanity check: carbon-12 has 6 neutrons, so 8 for carbon-14 is right.'], answer: '8 neutrons' }
          ],
          [
            ['easy', 'multiple_choice', 'The atomic number tells you the number of:', ['A) Neutrons', 'B) Protons', 'C) Electrons in an ion', 'D) Mass number'], 'B) Protons', 'Z counts protons.'],
            ['easy', 'short_answer', 'How many neutrons are in an atom with A = 23 and Z = 11?', '12', 'n0 = 23 - 11 = 12.'],
            ['medium', 'multiple_choice', 'An atom has 11 protons and 10 electrons. Its charge is:', ['A) +1', 'B) -1', 'C) 0', 'D) +2'], 'A) +1', 'Charge = 11 - 10 = +1.'],
            ['medium', 'short_answer', 'What is the mass number if there are 6 protons and 6 neutrons?', '12', 'A = 6 + 6 = 12.'],
            ['medium', 'short_answer', 'Why does an ion have a charge?', 'It gained or lost electrons, so protons and electrons no longer balance.', 'Charge = protons - electrons.']
          ],
          ['chem-std-bohr-atom']
        ),
        S('Isotopes & Average Atomic Mass',
          [
            'Isotopes are atoms of the same element (same Z) with different numbers of neutrons (different A).',
            'Isotopes have the same chemical properties because they have the same number of electrons.',
            'Average atomic mass is a weighted average of the isotope masses using their decimal abundances.',
            'Convert percent abundance to a decimal by dividing by 100 (for example, 75% = 0.75).',
            'Do not just average the masses; weight each by how common it is.'
          ],
          [
            ['Isotope', 'Atoms of the same element with different numbers of neutrons.'],
            ['Average atomic mass', 'The weighted average mass of an element\'s isotopes.'],
            ['Abundance', 'How common an isotope is, usually given as a percent.'],
            ['Decimal abundance', 'Percent abundance divided by 100.']
          ],
          [
            ['Average atomic mass', 'Avg Mass = (m1 x f1) + (m2 x f2) + ...', String.raw`\text{Avg. Mass} = (m_1 \times f_1) + (m_2 \times f_2) + \dots`, 'm = isotope mass, f = decimal abundance', 'weighted average; f = % / 100']
          ],
          [
            { title: 'Average Atomic Mass of Chlorine', prompt: 'Chlorine-35 (mass 35) is 75% abundant and chlorine-37 (mass 37) is 25% abundant. Find the average atomic mass.', steps: ['Given: 35 at 75% and 37 at 25%.', 'Convert: 75% = 0.75, 25% = 0.25.', 'Formula: Avg = (35 x 0.75) + (37 x 0.25).', 'Substitute: Avg = 26.25 + 9.25 = 35.5.', 'Sanity check: closer to 35 because that isotope is more common.'], answer: '35.5 amu' }
          ],
          [
            ['easy', 'multiple_choice', 'Isotopes of the same element differ in:', ['A) Protons', 'B) Electrons', 'C) Neutrons', 'D) Charge'], 'C) Neutrons', 'Same protons, different neutrons.'],
            ['easy', 'short_answer', 'What is the decimal abundance of 80%?', '0.80', '80 / 100 = 0.80.'],
            ['medium', 'multiple_choice', 'To find average atomic mass you:', ['A) Average the masses equally', 'B) Use a weighted average with abundances', 'C) Add the mass numbers', 'D) Multiply by 100'], 'B) Use a weighted average with abundances', 'Weight by how common each isotope is.'],
            ['medium', 'short_answer', 'An element has isotopes 10 (90%) and 11 (10%). Find the average mass.', '10.1 amu', '10 x 0.90 + 11 x 0.10 = 10.1.'],
            ['medium', 'short_answer', 'Why do isotopes have the same chemical properties?', 'They have the same number of electrons and protons.', 'Chemistry depends on electrons, which are the same.']
          ]
        )
      ]),
      C('Electron Shells, Families & Periodic Trends', [
        S('Bohr Energy Levels & Light Emission',
          [
            'Electrons fill energy levels (shells) around the nucleus in the order 2, 8, 8 for the first 20 elements.',
            'Valence electrons are the electrons in the outermost shell and determine chemical behavior.',
            'When an electron absorbs energy it jumps up a level; when it falls back it emits light.',
            'Flame tests and fireworks colors come from electrons emitting specific wavelengths of light.',
            'Light speed, wavelength, and frequency are related by c = lambda f.'
          ],
          [
            ['Valence electron', 'An electron in the outermost shell of an atom.'],
            ['Energy level (shell)', 'A fixed region around the nucleus that holds electrons.'],
            ['Photon', 'A particle of light energy.'],
            ['Wavelength (lambda)', 'The distance between wave crests, measured in meters.'],
            ['Frequency (f)', 'The number of waves per second, measured in hertz (Hz).']
          ],
          [
            ['Wave speed of light', 'c = lambda f', String.raw`c = \lambda f`, 'c = 3.00 x 10^8 m/s, lambda = wavelength, f = frequency', 'note: c = 3.00 x 10^8 m/s'],
            ['Photon energy', 'E = h f', String.raw`E = h f`, 'E = energy, h = 6.63 x 10^-34 J s, f = frequency', 'note: h = 6.63 x 10^-34 J s']
          ],
          [
            { title: 'Find the Frequency of Light', prompt: 'A photon has wavelength 6.00 x 10^-7 m. Find its frequency. (c = 3.00 x 10^8 m/s)', steps: ['Given: lambda = 6.00 x 10^-7 m, c = 3.00 x 10^8 m/s.', 'Formula: c = lambda f, so f = c / lambda.', 'Substitute: f = 3.00 x 10^8 / 6.00 x 10^-7.', 'Solve: f = 5.00 x 10^14 Hz.', 'Sanity check: visible light frequencies are around 10^14 Hz.'], answer: 'f = 5.00 x 10^14 Hz' }
          ],
          [
            ['easy', 'multiple_choice', 'How many electrons fill the first shell?', ['A) 2', 'B) 8', 'C) 18', 'D) 32'], 'A) 2', 'The first shell holds 2 electrons.'],
            ['easy', 'short_answer', 'What are valence electrons?', 'Electrons in the outermost shell.', 'They determine chemical behavior.'],
            ['medium', 'multiple_choice', 'Fireworks colors come from:', ['A) Burning fuel only', 'B) Electrons emitting light', 'C) Reflected sunlight', 'D) Nuclear reactions'], 'B) Electrons emitting light', 'Electrons falling to lower levels emit colored photons.'],
            ['medium', 'short_answer', 'An electron absorbs energy and moves up. What happens when it falls back?', 'It emits a photon (light).', 'Energy is released as light.'],
            ['medium', 'short_answer', 'What is the speed of light c?', '3.00 x 10^8 m/s.', 'A universal constant.']
          ],
          ['chem-std-bohr-shells']
        ),
        S('Groups, Periods & Periodic Families',
          [
            'The periodic table arranges elements by increasing atomic number into rows (periods) and columns (groups).',
            'Elements in the same group have the same number of valence electrons and similar properties.',
            'Key families: alkali metals (group 1), alkaline earth metals (group 2), transition metals, metalloids, halogens (group 17), and noble gases (group 18).',
            'Metals are on the left, nonmetals on the upper right, and metalloids form a staircase between them.',
            'Noble gases have full valence shells, making them very unreactive.'
          ],
          [
            ['Period', 'A horizontal row of the periodic table.'],
            ['Group (family)', 'A vertical column of the periodic table.'],
            ['Alkali metal', 'A highly reactive metal in group 1.'],
            ['Halogens', 'Reactive nonmetals in group 17.'],
            ['Noble gas', 'An unreactive element in group 18 with a full valence shell.'],
            ['Metalloid', 'An element with properties between metals and nonmetals.']
          ],
          [],
          [
            { title: 'Identify the Family', prompt: 'Which family does chlorine (Cl) belong to?', steps: ['Chlorine is in group 17.', 'Group 17 elements are halogens.', 'So chlorine is a halogen.'], answer: 'Halogens.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which group contains the noble gases?', ['A) Group 1', 'B) Group 2', 'C) Group 17', 'D) Group 18'], 'D) Group 18', 'Noble gases are in group 18.'],
            ['easy', 'short_answer', 'Why are elements in the same group similar?', 'They have the same number of valence electrons.', 'Valence electrons determine chemical behavior.'],
            ['medium', 'multiple_choice', 'Which family is the most reactive metals?', ['A) Alkali metals', 'B) Alkaline earth metals', 'C) Halogens', 'D) Noble gases'], 'A) Alkali metals', 'Group 1 metals are very reactive.'],
            ['medium', 'short_answer', 'Where are metals found on the table?', 'On the left side and middle.', 'Metals occupy the left and center.'],
            ['medium', 'short_answer', 'Why are noble gases unreactive?', 'They have full valence shells.', 'A full outer shell is stable.']
          ],
          ['chem-std-periodic-families']
        ),
        S('Core Periodic Trends',
          [
            'Atomic radius increases down a group (more shells) and decreases across a period (more pull).',
            'Ionization energy increases across a period and decreases down a group.',
            'Electronegativity increases across a period and up a group; fluorine is the most electronegative.',
            'Metals tend to lose electrons (low ionization energy); nonmetals tend to gain electrons (high electronegativity).',
            'These trends follow from the balance between nuclear charge and electron shells.'
          ],
          [
            ['Atomic radius', 'The size of an atom, roughly half the distance between two bonded nuclei.'],
            ['Ionization energy', 'The energy needed to remove an electron from an atom.'],
            ['Electronegativity', 'An atom\'s ability to attract electrons in a bond.'],
            ['Period', 'A horizontal row of the periodic table.'],
            ['Group', 'A vertical column of the periodic table.']
          ],
          [],
          [
            { title: 'Compare Two Atoms', prompt: 'Which is larger: Na or Cl? Which has higher ionization energy?', steps: ['Na is left of Cl in the same period, so Na is larger.', 'Ionization energy increases across a period, so Cl has higher ionization energy.'], answer: 'Na is larger; Cl has higher ionization energy.' }
          ],
          [
            ['easy', 'multiple_choice', 'Atomic radius increases:', ['A) Across a period left to right', 'B) Down a group', 'C) Up a group', 'D) For nonmetals only'], 'B) Down a group', 'More shells make atoms larger down a group.'],
            ['easy', 'short_answer', 'Which element is the most electronegative?', 'Fluorine.', 'Fluorine has the highest electronegativity.'],
            ['medium', 'multiple_choice', 'Ionization energy generally:', ['A) Increases across a period', 'B) Decreases across a period', 'C) Is constant', 'D) Increases down a group'], 'A) Increases across a period', 'Harder to remove electrons as nuclear charge grows.'],
            ['medium', 'short_answer', 'Why does atomic radius decrease across a period?', 'Nuclear charge increases, pulling electrons closer.', 'More protons pull the same shell inward.'],
            ['medium', 'short_answer', 'Metals have low or high ionization energy?', 'Low.', 'Metals lose electrons easily.']
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 3: Chemical Bonding & Naming',
    summary: 'Learn how atoms bond, how to count charges, and how to name compounds.',
    chapters: [
      C('Ionic & Covalent Bonding Basics', [
        S('Octet Rule & Ionic Bonding',
          [
            'Atoms tend to gain, lose, or share electrons to get 8 valence electrons (the octet rule).',
            'In ionic bonding, a metal transfers valence electrons to a nonmetal, forming positive and negative ions.',
            'The ions attract each other and form a crystal lattice with high melting points.',
            'Ionic compounds conduct electricity when dissolved or melted because ions can move.',
            'The total charge of an ionic compound must be zero.'
          ],
          [
            ['Octet rule', 'Atoms tend to gain, lose, or share electrons to have 8 valence electrons.'],
            ['Ionic bond', 'A bond formed by electron transfer from metal to nonmetal.'],
            ['Cation', 'A positive ion formed when an atom loses electrons.'],
            ['Anion', 'A negative ion formed when an atom gains electrons.'],
            ['Crystal lattice', 'The repeating pattern of ions in a solid ionic compound.'],
            ['Metallic bond', 'Attraction between metal cations and a shared sea of mobile electrons.']
          ],
          [
            ['Total charge balance', 'Total Charge = (Cation Charge x #) + (Anion Charge x #) = 0', String.raw`\text{Total Charge} = (\text{Cation Charge} \times \#) + (\text{Anion Charge} \times \#) = 0`, 'charges and counts of ions', 'an ionic compound must be neutral'],
            ['Electronegativity difference', 'Delta EN = |EN_A - EN_B|', String.raw`\Delta \text{EN} = |\text{EN}_A - \text{EN}_B|`, 'EN_A, EN_B = electronegativities', 'note: > 1.7 generally ionic']
          ],
          [
            { title: 'Check Charge Balance in NaCl', prompt: 'Show that NaCl is neutral.', steps: ['Na forms Na+ (charge +1) and Cl forms Cl- (charge -1).', 'Total charge = (+1 x 1) + (-1 x 1) = 0.', 'So NaCl is neutral.'], answer: 'Total charge = 0.' }
          ],
          [
            ['easy', 'multiple_choice', 'Ionic bonds form by:', ['A) Sharing electrons', 'B) Transferring electrons', 'C) Pooling electrons', 'D) Losing protons'], 'B) Transferring electrons', 'Metal to nonmetal electron transfer.'],
            ['easy', 'short_answer', 'What is a cation?', 'A positive ion formed by losing electrons.', 'Loss of electrons leaves more protons than electrons.'],
            ['medium', 'multiple_choice', 'An ionic compound must have total charge:', ['A) +1', 'B) -1', 'C) 0', 'D) Any value'], 'C) 0', 'Compounds are electrically neutral.'],
            ['medium', 'short_answer', 'Why do ionic compounds have high melting points?', 'Strong attractions between ions in the crystal lattice.', 'Many ion-ion bonds must be broken.'],
            ['medium', 'short_answer', 'Do ionic compounds conduct electricity as solids?', 'No, only when dissolved or melted.', 'Ions must be free to move.']
          ],
          ['chem-std-ionic-transfer']
        ),
        S('Covalent Bonding & Basic Lewis Dot Structures',
          [
            'Covalent bonding occurs between nonmetals that share valence electrons.',
            'A single bond shares one pair, a double bond two pairs, and a triple bond three pairs.',
            'Lewis dot structures show valence electrons as dots and bonds as lines or shared pairs.',
            'Examples: H2O has single bonds, CO2 has double bonds, O2 has a double bond, N2 has a triple bond.',
            'Polarity depends on electronegativity difference and shape; small differences give nonpolar bonds.'
          ],
          [
            ['Covalent bond', 'A bond formed by sharing valence electrons between nonmetals.'],
            ['Lewis dot structure', 'A diagram showing valence electrons as dots and bonds as shared pairs.'],
            ['Single bond', 'A bond sharing one pair of electrons.'],
            ['Double bond', 'A bond sharing two pairs of electrons.'],
            ['Triple bond', 'A bond sharing three pairs of electrons.'],
            ['Resonance', 'When two or more valid Lewis structures show the same bonding with electrons in different positions.']
          ],
          [
            ['Electronegativity difference', 'Delta EN = |EN_A - EN_B|', String.raw`\Delta \text{EN} = |\text{EN}_A - \text{EN}_B|`, 'EN_A, EN_B = electronegativities', 'note: < 0.4 nonpolar covalent; 0.4-1.7 polar covalent']
          ],
          [
            { title: 'Count Shared Pairs', prompt: 'How many shared electron pairs are in CO2?', steps: ['CO2 has two C=O double bonds.', 'Each double bond is 2 shared pairs.', 'Total = 4 shared pairs.'], answer: '4 shared pairs.' }
          ],
          [
            ['easy', 'multiple_choice', 'Covalent bonds form between:', ['A) Metal and nonmetal', 'B) Two nonmetals', 'C) Two metals', 'D) Ions'], 'B) Two nonmetals', 'Nonmetals share electrons.'],
            ['easy', 'short_answer', 'What is a double bond?', 'A bond sharing two pairs of electrons.', 'Two shared pairs.'],
            ['medium', 'multiple_choice', 'N2 has what kind of bond?', ['A) Single', 'B) Double', 'C) Triple', 'D) Ionic'], 'C) Triple', 'Nitrogen shares three pairs.'],
            ['medium', 'short_answer', 'Why is H2O a polar molecule?', 'Oxygen pulls electrons more strongly than hydrogen.', 'Unequal sharing creates polarity.'],
            ['medium', 'short_answer', 'What does a Lewis dot structure show?', 'Valence electrons and bonding pairs.', 'Dots for electrons, lines for bonds.']
          ],
          ['chem-std-lewis-covalent']
        )
      ]),
      C('Chemical Formulas & Naming Compounds', [
        S('Writing & Naming Ionic Compounds',
          [
            'Binary ionic compounds are named metal first, then nonmetal with an -ide ending.',
            'Use the criss-cross method: swap ion charges to become subscripts.',
            'Common polyatomic ions include nitrate NO3-, sulfate SO4^2-, carbonate CO3^2-, hydroxide OH-, and ammonium NH4+.',
            'Transition metals that form multiple ions use Roman numerals, such as iron(II) and iron(III).',
            'The total charge of the formula must be zero.'
          ],
          [
            ['Binary ionic compound', 'A compound of two elements, a metal and a nonmetal.'],
            ['Polyatomic ion', 'A group of atoms bonded together with an overall charge.'],
            ['Criss-cross method', 'Swapping ion charges to get subscripts in a formula.'],
            ['Roman numeral', 'A number in a name showing the metal ion charge.']
          ],
          [
            ['Total charge balance', 'Total Charge = (Cation Charge x #) + (Anion Charge x #) = 0', String.raw`\text{Total Charge} = (\text{Cation Charge} \times \#) + (\text{Anion Charge} \times \#) = 0`, 'charges and counts', 'must equal zero']
          ],
          [
            { title: 'Write the Formula for Magnesium Chloride', prompt: 'Magnesium is Mg^2+ and chlorine is Cl-. Write the formula.', steps: ['Criss-cross charges: Mg^2+ and Cl^- become MgCl2.', 'Check: (+2) + 2(-1) = 0.', 'Formula is MgCl2.'], answer: 'MgCl2' }
          ],
          [
            ['easy', 'multiple_choice', 'What ending is used for the nonmetal in a binary ionic name?', ['A) -ate', 'B) -ite', 'C) -ide', 'D) -ous'], 'C) -ide', 'Nonmetals end in -ide.'],
            ['easy', 'short_answer', 'Name NaCl.', 'Sodium chloride.', 'Metal + nonmetal -ide.'],
            ['medium', 'multiple_choice', 'The formula for calcium oxide is:', ['A) CaO', 'B) Ca2O', 'C) CaO2', 'D) Ca2O2'], 'A) CaO', 'Ca^2+ and O^2- balance 1:1.'],
            ['medium', 'short_answer', 'What does the Roman numeral in iron(II) chloride mean?', 'Iron has a +2 charge.', 'It shows the metal ion charge.'],
            ['medium', 'short_answer', 'Write the formula for ammonium sulfate.', '(NH4)2SO4', 'Two NH4+ balance one SO4^2-.']
          ]
        ),
        S('Naming Covalent (Molecular) Compounds',
          [
            'Covalent compounds use Greek prefixes to show atom counts: mono-, di-, tri-, tetra-, penta-.',
            'The first element keeps its name; the second element gets an -ide ending.',
            'Mono- is never used on the first element.',
            'Prefixes are not used for ionic compounds.',
            'Examples: CO is carbon monoxide, CO2 is carbon dioxide, N2O4 is dinitrogen tetroxide.'
          ],
          [
            ['Covalent compound', 'A compound formed by sharing electrons between nonmetals.'],
            ['Greek prefix', 'A prefix (mono-, di-, tri-...) showing how many atoms are present.'],
            ['Molecular compound', 'Another name for a covalent compound.'],
            ['Subscript', 'A small number showing how many atoms of that element are present.']
          ],
          [],
          [
            { title: 'Name P2O5', prompt: 'Name P2O5 using Greek prefixes.', steps: ['Two P atoms: di- (omit mono- only on first, but here it is 2).', 'Five O atoms: penta- + oxide.', 'Name: diphosphorus pentoxide.'], answer: 'Diphosphorus pentoxide.' }
          ],
          [
            ['easy', 'multiple_choice', 'What is the prefix for 2 atoms?', ['A) mono-', 'B) di-', 'C) tri-', 'D) tetra-'], 'B) di-', 'di- means two.'],
            ['easy', 'short_answer', 'Name CO2.', 'Carbon dioxide.', 'One carbon, two oxygens.'],
            ['medium', 'multiple_choice', 'Which prefix is never used on the first element?', ['A) di-', 'B) tri-', 'C) mono-', 'D) tetra-'], 'C) mono-', 'The first element drops mono-.'],
            ['medium', 'short_answer', 'Name N2O.', 'Dinitrogen monoxide.', 'Two nitrogen, one oxygen.'],
            ['medium', 'short_answer', 'Why are prefixes not used for ionic compounds?', 'Ionic formulas are determined by charge balance, not counts.', 'Charges fix the ratio.']
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 4: Chemical Reactions',
    summary: 'Write and balance equations and recognize the main types of reactions.',
    chapters: [
      C('Writing & Balancing Chemical Equations', [
        S('Law of Conservation of Mass & Equation Symbols',
          [
            'A chemical equation shows reactants on the left and products on the right: reactants -> products.',
            'State symbols show physical state: (s) solid, (l) liquid, (g) gas, (aq) aqueous (dissolved in water).',
            'The law of conservation of mass says mass is conserved; atoms are rearranged, not created or destroyed.',
            'Coefficients multiply whole formulas; subscripts are part of the substance and must not change.',
            'Balancing means equal atom counts on both sides.'
          ],
          [
            ['Reactant', 'A starting substance in a chemical reaction.'],
            ['Product', 'A substance formed by a chemical reaction.'],
            ['Coefficient', 'A number in front of a formula that multiplies all atoms in it.'],
            ['Subscript', 'A small number showing atom count in one molecule.'],
            ['Aqueous (aq)', 'Dissolved in water.']
          ],
          [
            ['Conservation of mass', 'm_reactants = m_products', String.raw`m_{\text{reactants}} = m_{\text{products}}`, 'masses of reactants and products', 'mass is conserved']
          ],
          [
            { title: 'Read an Equation', prompt: 'In 2 H2 + O2 -> 2 H2O, what are reactants and products?', steps: ['Left side (reactants): H2 and O2.', 'Right side (product): H2O.', 'Coefficients: 2, 1, 2.'], answer: 'Reactants: H2 and O2; product: H2O.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which symbol means dissolved in water?', ['A) (s)', 'B) (l)', 'C) (g)', 'D) (aq)'], 'D) (aq)', '(aq) means aqueous.'],
            ['easy', 'short_answer', 'What does the law of conservation of mass say?', 'Mass is not created or destroyed in a reaction.', 'Atoms are only rearranged.'],
            ['medium', 'multiple_choice', 'In an equation, reactants are on the:', ['A) Left', 'B) Right', 'C) Top', 'D) Bottom'], 'A) Left', 'Reactants are written on the left.'],
            ['medium', 'short_answer', 'Why must subscripts never change when balancing?', 'Changing subscripts changes the substance itself.', 'Subscripts define the compound.'],
            ['medium', 'short_answer', 'What does a coefficient do?', 'It multiplies every atom in the formula.', 'A coefficient scales the whole formula.']
          ]
        ),
        S('Balancing Chemical Equations (Coefficients vs. Subscripts)',
          [
            'Balance equations by adjusting coefficients so atom counts match on both sides.',
            'Never change subscripts; that would make a different substance.',
            'Use an atom-count table: list each element and count on left and right.',
            'Balance one element at a time, starting with the most complex molecule.',
            'Check that all coefficients are in the simplest whole-number ratio.'
          ],
          [
            ['Balancing', 'Adjusting coefficients so atom counts are equal on both sides.'],
            ['Atom-count table', 'A table listing each element and its count on each side.'],
            ['Simplest ratio', 'Coefficients reduced to the smallest whole numbers.'],
            ['Coefficient', 'A number in front of a formula that multiplies all atoms in it.']
          ],
          [
            ['Atom balance', 'Total Atoms_left = Total Atoms_right', String.raw`\text{Total Atoms}_{\text{left}} = \text{Total Atoms}_{\text{right}}`, 'atom counts on each side', 'must be equal']
          ],
          [
            { title: 'Balance H2 + O2 -> H2O', prompt: 'Balance H2 + O2 -> H2O.', steps: ['Count: left has 2 H and 2 O; right has 2 H and 1 O.', 'Put 2 in front of H2O: 2 H and 2 O on right.', 'Then put 2 in front of H2: 4 H on left, so put 2 in front of H2O gives 4 H on right.', 'Final: 2 H2 + O2 -> 2 H2O. Check: 4 H and 2 O both sides.'], answer: '2 H2 + O2 -> 2 H2O' }
          ],
          [
            ['easy', 'multiple_choice', 'What may you change to balance an equation?', ['A) Subscripts', 'B) Coefficients', 'C) Element symbols', 'D) States'], 'B) Coefficients', 'Only coefficients may change.'],
            ['easy', 'short_answer', 'Balance H2 + O2 -> H2O.', '2 H2 + O2 -> 2 H2O.', '4 H and 2 O on each side.'],
            ['medium', 'multiple_choice', 'Which equation is balanced?', ['A) H2 + O2 -> H2O', 'B) 2 H2 + O2 -> 2 H2O', 'C) H2 + O2 -> 2 H2O', 'D) 2 H2 + 2 O2 -> 2 H2O'], 'B) 2 H2 + O2 -> 2 H2O', '4 H and 2 O on each side.'],
            ['medium', 'short_answer', 'Balance CH4 + O2 -> CO2 + H2O.', 'CH4 + 2 O2 -> CO2 + 2 H2O.', 'C:1, H:4, O:4 both sides.'],
            ['medium', 'short_answer', 'Why is 2 H2 + 2 O2 -> 2 H2O not simplest?', 'All coefficients can be divided by 2.', 'Simplest ratio is 2 H2 + O2 -> 2 H2O.']
          ],
          ['chem-std-balance-scale']
        )
      ]),
      C('The 5 Types of Chemical Reactions', [
        S('Synthesis, Decomposition & Combustion',
          [
            'Synthesis: two or more substances combine into one (A + B -> AB).',
            'Decomposition: one substance breaks into simpler substances (AB -> A + B).',
            'Combustion: a substance reacts with oxygen, releasing energy as heat and light.',
            'Hydrocarbon combustion produces carbon dioxide and water.',
            'These patterns help predict products without memorizing every reaction.'
          ],
          [
            ['Synthesis', 'A reaction where two or more reactants form one product.'],
            ['Decomposition', 'A reaction where one compound breaks into simpler substances.'],
            ['Combustion', 'A reaction with oxygen that releases energy as heat and light.'],
            ['Hydrocarbon', 'A compound containing only hydrogen and carbon.']
          ],
          [
            ['Synthesis', 'A + B -> AB', String.raw`A + B \rightarrow AB`, 'A, B = reactants, AB = product', 'synthesis pattern'],
            ['Decomposition', 'AB -> A + B', String.raw`AB \rightarrow A + B`, 'AB = reactant, A, B = products', 'decomposition pattern'],
            ['Combustion', 'CxHy + O2 -> CO2 + H2O', String.raw`\text{C}_x\text{H}_y + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}`, 'CxHy = hydrocarbon, O2 = oxygen', 'hydrocarbon combustion']
          ],
          [
            { title: 'Classify the Reaction', prompt: 'Classify: 2 H2 + O2 -> 2 H2O.', steps: ['Two reactants form one product.', 'That fits the synthesis pattern A + B -> AB.', 'So it is synthesis.'], answer: 'Synthesis.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which is a decomposition reaction?', ['A) A + B -> AB', 'B) AB -> A + B', 'C) AB + CD -> AD + CB', 'D) A + BC -> AC + B'], 'B) AB -> A + B', 'One compound breaks apart.'],
            ['easy', 'short_answer', 'What are the products of hydrocarbon combustion?', 'Carbon dioxide and water.', 'CxHy + O2 -> CO2 + H2O.'],
            ['medium', 'multiple_choice', 'Which reaction type releases heat and light?', ['A) Synthesis', 'B) Decomposition', 'C) Combustion', 'D) Single replacement'], 'C) Combustion', 'Combustion releases energy.'],
            ['medium', 'short_answer', 'Write the synthesis of magnesium and oxygen.', '2 Mg + O2 -> 2 MgO.', 'Two reactants form one product.'],
            ['medium', 'short_answer', 'Why is combustion important?', 'It provides energy for heating, engines, and power.', 'Burning fuels releases usable energy.']
          ]
        ),
        S('Single & Double Replacement Reactions',
          [
            'Single replacement: one element replaces another in a compound (A + BC -> AC + B).',
            'Double replacement: two compounds exchange partners (AB + CD -> AD + CB).',
            'A precipitate, gas, or water often signals a double replacement reaction.',
            'Reactivity series helps predict if a single replacement will occur.',
            'Recognizing patterns lets you balance and predict products quickly.'
          ],
          [
            ['Single replacement', 'One element replaces another in a compound.'],
            ['Double replacement', 'Two compounds exchange ions to form new compounds.'],
            ['Precipitate', 'An insoluble solid formed in a reaction.'],
            ['Reactivity series', 'A list ranking how easily metals react.']
          ],
          [
            ['Single replacement', 'A + BC -> AC + B', String.raw`A + BC \rightarrow AC + B`, 'A = element, BC = compound', 'single replacement pattern'],
            ['Double replacement', 'AB + CD -> AD + CB', String.raw`AB + CD \rightarrow AD + CB`, 'AB, CD = compounds', 'double replacement pattern']
          ],
          [
            { title: 'Classify the Reaction', prompt: 'Classify: Zn + 2 HCl -> ZnCl2 + H2.', steps: ['Zinc replaces hydrogen in HCl.', 'Pattern A + BC -> AC + B.', 'So it is single replacement.'], answer: 'Single replacement.' }
          ],
          [
            ['easy', 'multiple_choice', 'Which pattern is single replacement?', ['A) A + B -> AB', 'B) AB -> A + B', 'C) A + BC -> AC + B', 'D) AB + CD -> AD + CB'], 'C) A + BC -> AC + B', 'One element replaces another.'],
            ['easy', 'short_answer', 'What is a precipitate?', 'A solid formed from a solution in a reaction.', 'Insoluble product.'],
            ['medium', 'multiple_choice', 'Which pattern is double replacement?', ['A) A + B -> AB', 'B) AB -> A + B', 'C) A + BC -> AC + B', 'D) AB + CD -> AD + CB'], 'D) AB + CD -> AD + CB', 'Two compounds exchange partners.'],
            ['medium', 'short_answer', 'Predict products: AgNO3 + NaCl -> ?', 'AgCl + NaNO3.', 'Silver and sodium swap partners; AgCl precipitates.'],
            ['medium', 'short_answer', 'How can you tell a reaction happened?', 'Gas, precipitate, color change, or heat/light.', 'These are signs of chemical change.']
          ],
          ['chem-std-reaction-types']
        )
      ])
    ]
  }
];

export default unitsPart1;
