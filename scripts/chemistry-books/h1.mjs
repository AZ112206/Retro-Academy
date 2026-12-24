// honors.part1.mjs — honors units 1–2 (chapters 1–7).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart1 = [
  {
    title: 'Unit 1: Foundations & Matter',
    summary: 'Master measurement, atomic theory, and the quantum model of the atom.',
    chapters: [
      C('Measurements, Significant Figures & Dimensional Analysis', [
        S('Significant Figures & Precision',
          [
            'Significant figures are the measured digits that carry meaningful information about precision.',
            'All nonzero digits are significant, and sandwedged zeros between nonzero digits are significant.',
            'When multiplying or dividing, the answer keeps the same number of significant figures as the measurement with the fewest.'
          ],
          [
            ['Significant figures', 'The digits in a measurement that are known with confidence plus one estimated digit.'],
            ['Precision', 'How close repeated measurements are to each other.'],
            ['Accuracy', 'How close a measurement is to the true accepted value.'],
            ['Scientific notation', 'A way to write large or small numbers as a number times a power of ten.']
          ],
          [
            ['Sig Fig Multiplication', 'result sig figs = fewest in inputs', String.raw`\text{sig figs}_{\text{product}} = \min(\text{sig figs})`, 'In multiplication and division, round to the fewest significant figures.'],
            ['Percent Error', '% error = |measured − accepted| ÷ accepted × 100', String.raw`\%\,\text{error} = \dfrac{|\text{measured} - \text{accepted}|}{\text{accepted}} \times 100\%`, 'Percent error compares the measured value with the accepted value.']
          ],
          [
            { title: 'Multiply with Sig Figs', prompt: 'A rectangle has length 2.50 cm and width 1.2 cm. What is the area with the correct significant figures?', steps: ['Multiply: 2.50 × 1.2 = 3.0 cm².', 'The fewest significant figures is 2 from 1.2, so round to 3.0 cm².'], answer: '3.0 cm²' }
          ],
          [
            MC('easy', 'How many significant figures are in 0.00450?', ['A) 2', 'B) 3', 'C) 4', 'D) 5'], 'B) 3', 'Leading zeros do not count; the 4, 5, and trailing zero count.'),
            H('medium', 'A student measures a block as 12.5 g, but the accepted value is 12.0 g. Find the percent error.', '4.17%', '|12.5 − 12.0| ÷ 12.0 × 100 = 4.17%.'),
            SA('hard', 'Explain why a measurement can be precise but not accurate.', 'Precise measurements cluster together but may still be far from the true value, as when a badly calibrated scale repeats the same wrong number.', 'Accuracy compares with the true value; precision compares repeated values.')
          ]
        ),
        S('Dimensional Analysis',
          [
            'Dimensional analysis uses conversion factors to change units without changing the amount.',
            'A conversion factor is a ratio of equivalent measurements, such as 100 cm = 1 m.',
            'Units that are in the denominator of one factor and the numerator of the next cancel out.'
          ],
          [
            ['Dimensional analysis', 'A method of converting units by multiplying by conversion factors.'],
            ['Conversion factor', 'A fraction that equals 1 because its numerator and denominator are equal amounts.'],
            ['Unit cancellation', 'The process of removing matching units from the top and bottom of a calculation.'],
            ['Derived unit', 'A unit made by combining base units, such as g/cm³ for density.']
          ],
          [
            ['Conversion Factor', '1 m = 100 cm', String.raw`\dfrac{100\,\text{cm}}{1\,\text{m}} = 1`, 'A conversion factor equals one and changes only the units.'],
            ['Density Unit', 'g/cm³ or g/mL', String.raw`\dfrac{\text{g}}{\text{cm}^3}`, 'Density is a derived unit of mass per volume.']
          ],
          [
            { title: 'Convert Meters to Centimeters', prompt: 'Convert 3.5 m to centimeters.', steps: ['Use 100 cm = 1 m.', '3.5 m × (100 cm / 1 m) = 350 cm.'], answer: '350 cm' }
          ],
          [
            MC('easy', 'Which conversion factor equals 1?', ['A) 1 km / 1000 m', 'B) 1000 m / 1 km', 'C) 1 m / 1000 cm', 'D) 100 cm / 1 m'], 'D) 100 cm / 1 m', '100 cm equals 1 m, so the ratio equals 1.'),
            H('medium', 'Convert 0.75 kg to grams.', '750 g', '0.75 kg × (1000 g / 1 kg) = 750 g.'),
            H('hard', 'A solution has a density of 1.20 g/mL. What is the mass of 25.0 mL?', '30.0 g', 'm = D × V = 1.20 g/mL × 25.0 mL = 30.0 g.'),
            SA('medium', 'Why do units cancel in dimensional analysis?', 'When the same unit appears on top and bottom, the ratio removes it, leaving only the desired unit.', 'Unit cancellation keeps track of the final unit.')
          ]
        )
      ]),
      C('Matter, Properties & Atomic Theory', [
        S('Classifying Matter',
          [
            'Matter is either a pure substance or a mixture; pure substances have fixed composition.',
            'Elements contain only one type of atom, while compounds contain two or more elements chemically joined.',
            'Mixtures can be separated by physical methods, but compounds must be separated by chemical methods.'
          ],
          [
            ['Pure substance', 'Matter with a fixed composition that cannot be separated physically.'],
            ['Compound', 'A substance made of two or more elements chemically bonded in fixed ratios.'],
            ['Homogeneous mixture', 'A mixture that has the same composition throughout.'],
            ['Heterogeneous mixture', 'A mixture whose parts are not evenly distributed.']
          ],
          [
            ['Classification Rule', 'pure = element or compound', String.raw`\text{pure substance} \rightarrow \text{element or compound}`, 'Pure substances are either elements or compounds.']
          ],
          [
            { title: 'Classify Salt Water', prompt: 'Is salt water an element, a compound, or a mixture?', steps: ['Salt water contains water and salt in variable amounts.', 'Its composition is not fixed, so it is a mixture.'], answer: 'It is a homogeneous mixture.' }
          ],
          [
            MC('easy', 'Which is a pure substance?', ['A) Air', 'B) Salad', 'C) Pure water', 'D) Salt water'], 'C) Pure water', 'Pure water has a fixed composition, H₂O.'),
            SA('medium', 'What is the difference between a compound and a mixture?', 'A compound has elements chemically bonded in a fixed ratio, while a mixture has substances physically mixed in variable amounts.', 'Compounds are chemically joined; mixtures are not.'),
            SA('hard', 'Why can salt be separated from water by boiling but hydrogen cannot be separated from water by boiling?', 'Boiling evaporates water and leaves salt because salt water is a physical mixture; hydrogen and oxygen are chemically bonded in water, so boiling cannot split them.', 'Physical vs. chemical separation.')
          ]
        ),
        S('Atomic Theory & Atomic Structure',
          [
            'Dalton proposed that matter is made of atoms, but his model treated atoms as indivisible solid spheres.',
            'J.J. Thomson discovered the electron and proposed the plum pudding model with negatively charged particles in a positive sphere.',
            'Rutherford’s gold foil experiment showed a dense positive nucleus, and Bohr placed electrons in fixed shells.'
          ],
          [
            ['Electron', 'A negatively charged subatomic particle outside the nucleus.'],
            ['Nucleus', 'The dense, positively charged center of an atom containing protons and neutrons.'],
            ['Isotope', 'An atom of the same element with a different number of neutrons.'],
            ['Atomic mass', 'The weighted average mass of all isotopes of an element.']
          ],
          [
            ['Mass Number', 'A = protons + neutrons', String.raw`A = \#p^+ + \#n^0`, 'Mass number counts nucleons in the nucleus.'],
            ['Average Atomic Mass', 'weighted average of isotopes', String.raw`\bar{M} = \sum(\text{abundance} \times \text{mass})`, 'Multiply each isotope mass by its fractional abundance, then add.']
          ],
          [
            { title: 'Find Neutrons in an Isotope', prompt: 'A potassium-39 atom has 19 protons. How many neutrons does it have?', steps: ['Use A = protons + neutrons.', 'Neutrons = 39 − 19 = 20.'], answer: '20 neutrons' }
          ],
          [
            MC('easy', 'Which particle did Thomson discover?', ['A) Proton', 'B) Neutron', 'C) Electron', 'D) Nucleus'], 'C) Electron', 'Thomson discovered the electron.'),
            H('medium', 'Chlorine has isotopes of 34.97 amu (75.8%) and 36.97 amu (24.2%). Find its average atomic mass.', '35.45 amu', '0.758 × 34.97 + 0.242 × 36.97 ≈ 35.45 amu.'),
            H('hard', 'An atom has 16 protons and a mass number of 34. How many neutrons and electrons does the neutral atom have?', '18 neutrons and 16 electrons', 'Neutrons = 34 − 16 = 18; neutral atom has electrons = protons = 16.'),
            SA('medium', 'What did Rutherford’s gold foil experiment show?', 'Most alpha particles passed straight through, but some bounced back, showing a small dense positive nucleus.', 'A dense positive nucleus makes a few particles deflect strongly.')
          ]
        )
      ]),
      C('Electrons, Light & Atomic Orbitals', [
        S('Light, Energy & Electron Transitions',
          [
            'Light behaves as a wave and as a particle called a photon.',
            'The energy of a photon increases with frequency, described by E = hν.',
            'Electrons jump to higher energy levels when they absorb light and release light when they fall to lower levels.'
          ],
          [
            ['Photon', 'A particle of light that carries energy.'],
            ['Frequency', 'The number of light waves that pass a point each second, measured in hertz.'],
            ['Emission spectrum', 'The set of light wavelengths an element gives off when its electrons fall to lower energy levels.'],
            ['Ground state', 'The lowest allowed energy state of an electron in an atom.']
          ],
          [
            ['Photon Energy', 'E = hν', String.raw`E = h\nu`, 'E = energy, h = Planck’s constant, ν = frequency.'],
            ['Light Speed', 'c = λν', String.raw`c = \lambda \nu`, 'c = speed of light, λ = wavelength, ν = frequency.'],
            ['Energy and Wavelength', 'E = hc ÷ λ', String.raw`E = \dfrac{hc}{\lambda}`, 'Photon energy is inversely proportional to wavelength.']
          ],
          [
            { title: 'Calculate Photon Energy', prompt: 'A photon has frequency 5.0 × 10¹⁴ Hz. Find its energy using h = 6.63 × 10⁻³⁴ J·s.', steps: ['Use E = hν.', 'E = (6.63 × 10⁻³⁴)(5.0 × 10¹⁴) = 3.32 × 10⁻¹⁹ J.'], answer: '3.32 × 10⁻¹⁹ J' }
          ],
          [
            MC('easy', 'What happens when an electron absorbs a photon?', ['A) It moves to a higher energy level', 'B) It leaves the atom', 'C) It turns into a proton', 'D) It stops moving'], 'A) It moves to a higher energy level', 'Absorbed energy promotes the electron to a higher level.'),
            H('medium', 'A photon has wavelength 600 nm. If h = 6.63 × 10⁻³⁴ J·s and c = 3.0 × 10⁸ m/s, find its energy.', '3.32 × 10⁻¹⁹ J', 'E = hc/λ = (6.63 × 10⁻³⁴)(3.0 × 10⁸) / (600 × 10⁻⁹) = 3.32 × 10⁻¹⁹ J.'),
            SA('hard', 'Why do heated metal salts produce only certain colors of light?', 'Electrons can occupy only fixed energy levels, so falling between specific levels releases fixed energy difference photons of specific wavelengths.', 'Quantized energy levels produce line spectra.'),
            SA('medium', 'What is an emission spectrum?', 'The pattern of light at specific wavelengths emitted when excited electrons fall to lower energy levels.', 'Only certain wavelengths appear because energy levels are quantized.')
          ]
        ),
        S('Atomic Orbitals & Electron Configuration',
          [
            'An orbital is a region of space where an electron is most likely to be found.',
            'The s, p, d, and f sublevels hold 2, 6, 10, and 14 electrons respectively.',
            'Electrons fill orbitals in order of increasing energy, following the Aufbau principle and Pauli exclusion principle.'
          ],
          [
            ['Orbital', 'A region around the nucleus where an electron is most likely found.'],
            ['Sublevel', 'A set of orbitals of the same shape, such as s, p, d, or f.'],
            ['Aufbau principle', 'The rule that electrons fill the lowest energy orbitals first.'],
            ['Pauli exclusion principle', 'The rule that each orbital holds at most two electrons with opposite spins.']
          ],
          [
            ['Orbital Capacity', 's = 2 · p = 6 · d = 10 · f = 14', String.raw`s^2 p^6 d^{10} f^{14}`, 'These are the maximum electron counts for each sublevel.'],
            ['Bohr Shell Capacity', '2n²', String.raw`2n^2`, 'The n-th shell can hold at most 2n² electrons.']
          ],
          [
            { title: 'Write an Electron Configuration', prompt: 'Write the ground-state electron configuration for oxygen (8 electrons).', steps: ['Fill 1s with 2, 2s with 2, then 2p with 4.', 'Configuration: 1s² 2s² 2p⁴.'], answer: '1s² 2s² 2p⁴' }
          ],
          [
            MC('easy', 'How many electrons can a p sublevel hold?', ['A) 2', 'B) 6', 'C) 10', 'D) 14'], 'B) 6', 'A p sublevel has three orbitals and holds 6 electrons.'),
            H('medium', 'How many electrons are in the n = 3 shell at maximum?', '18 electrons', '2n² = 2(3)² = 18.'),
            SA('hard', 'Explain why 4s fills before 3d in the order of electron filling.', 'The 4s orbital is slightly lower in energy than 3d when the 3d sublevel is empty, so electrons fill 4s first.', 'Orbital energies set the filling order.'),
            SA('medium', 'State the Pauli exclusion principle in one sentence.', 'No orbital can hold more than two electrons, and those two must have opposite spins.', 'Each orbital maxes out at two paired electrons.')
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Periodic Table & Bonding',
    summary: 'Predict periodic trends and describe ionic, metallic, covalent, and molecular shapes.',
    chapters: [
      C('Periodic Trends (Radius, Ionization Energy, Electronegativity)', [
        S('Atomic Radius & Ionization Energy',
          [
            'Atomic radius increases down a group as more shells are added and decreases across a period as nuclear charge pulls electrons closer.',
            'Ionization energy is the energy needed to remove an electron from an atom.',
            'Ionization energy rises across a period and falls down a group.'
          ],
          [
            ['Atomic radius', 'The size of an atom, measured from the nucleus to the outer electron cloud.'],
            ['Ionization energy', 'The energy required to remove one electron from an atom.'],
            ['Effective nuclear charge', 'The net positive charge that valence electrons feel from the nucleus.'],
            ['Shielding', 'The blocking of nuclear attraction by inner electron shells.']
          ],
          [
            ['Trend Direction', 'radius ↑ down · ionization ↑ right/up', String.raw`\text{radius} \uparrow \text{ down} \quad IE \uparrow \text{ right/up}`, 'Radius increases down while ionization energy increases up and right.'],
            ['Coulomb Attraction', 'F ∝ (q₁q₂) ÷ r²', String.raw`F \propto \dfrac{q_1 q_2}{r^2}`, 'Attraction between nucleus and electrons depends on charge and distance.']
          ],
          [
            { title: 'Compare Atomic Radii', prompt: 'Which is larger, lithium or fluorine? Explain.', steps: ['Both are in Period 2, so both have 2 shells.', 'Fluorine has a larger nuclear charge that pulls its electrons closer, so lithium is larger.'], answer: 'Lithium is larger.' }
          ],
          [
            MC('easy', 'Which atom has the largest atomic radius?', ['A) F', 'B) O', 'C) N', 'D) Li'], 'D) Li', 'Radius decreases across a period, so lithium on the left is largest.'),
            H('medium', 'List these atoms in order of increasing ionization energy: Na, Mg, Cl.', 'Na < Mg < Cl', 'Ionization energy rises across a period.'),
            SA('hard', 'Why does atomic radius decrease across a period?', 'Across a period, protons increase while the number of shells stays the same, so effective nuclear charge pulls electrons closer.', 'More protons in the same shell shrink the atom.'),
            SA('medium', 'What is ionization energy?', 'The energy needed to remove the most loosely held electron from a neutral atom in the gas phase.', 'It measures how tightly the nucleus holds outer electrons.')
          ]
        ),
        S('Electronegativity & Periodic Families',
          [
            'Electronegativity is the ability of an atom to attract shared electrons in a bond.',
            'Electronegativity increases across a period and decreases down a group, with fluorine the most electronegative element.',
            'Alkali metals are very reactive, halogens are reactive nonmetals, and noble gases are largely unreactive.'
          ],
          [
            ['Electronegativity', 'The tendency of an atom to pull shared electrons toward itself in a bond.'],
            ['Nonmetal', 'An element that tends to gain or share electrons and sits on the right side of the periodic table.'],
            ['Metal', 'An element that tends to lose electrons and sits on the left and center of the periodic table.'],
            ['Metalloid', 'An element with properties between metals and nonmetals, found along the staircase.']
          ],
          [
            ['Bond Polarity', 'ΔEN > 0.4 → polar bond', String.raw`\Delta EN > 0.4 \rightarrow \text{polar bond}`, 'A larger electronegativity difference makes a bond more polar.'],
            ['Trend Summary', 'EN rises → across periods · up groups', String.raw`F = 4.0\ \text{(highest)}`, 'Fluorine has the highest electronegativity.']
          ],
          [
            { title: 'Predict Bond Polarity', prompt: 'Which bond is more polar, H–F or H–Cl?', steps: ['Electronegativity: F > Cl.', 'The larger electronegativity difference with H makes H–F more polar.'], answer: 'H–F' }
          ],
          [
            MC('easy', 'Which element has the highest electronegativity?', ['A) O', 'B) F', 'C) Cl', 'D) N'], 'B) F', 'Fluorine has the highest electronegativity.'),
            H('medium', 'Use electronegativities H = 2.1, Cl = 3.0, Na = 0.9 to rank the bonds Na–Cl and H–Cl by polarity.', 'Na–Cl is more polar', 'ΔEN values: Na–Cl = 2.1; H–Cl = 0.9.'),
            SA('hard', 'Why does electronegativity decrease down a group?', 'Down a group, the outer electrons are farther from the nucleus and shielded by more inner shells, so the atom pulls shared electrons less strongly.', 'Distance and shielding reduce attraction.'),
            SA('medium', 'What property do elements in the same group share?', 'They have the same number of valence electrons, so they have similar chemical behavior.', 'Valence electrons determine group chemistry.')
          ]
        )
      ]),
      C('Ionic & Metallic Bonding', [
        S('Ionic Bonding & Lattice Energy',
          [
            'An ionic bond forms when metals transfer electrons to nonmetals, making oppositely charged ions that attract.',
            'Ionic compounds form a crystal lattice of repeating ions.',
            'Lattice energy is the energy released when ions join into a lattice; higher charges and smaller ions increase it.'
          ],
          [
            ['Ionic bond', 'The electrostatic attraction between oppositely charged ions.'],
            ['Lattice', 'A repeating three-dimensional arrangement of ions in an ionic solid.'],
            ['Lattice energy', 'The energy released when gaseous ions form an ionic crystal lattice.'],
            ['Octet rule', 'Atoms tend to gain, lose, or share electrons to have eight valence electrons.']
          ],
          [
            ['Lattice Trend', 'higher charge + smaller ion → stronger lattice', String.raw`E_{\text{lattice}} \propto \dfrac{q_1 q_2}{r}`, 'Lattice energy rises with ion charge and falls with ion size.'],
            ['Ionic Formula', 'charge balance = 0', String.raw`q_+ + q_- = 0`, 'The total positive and negative charge in a formula must cancel.']
          ],
          [
            { title: 'Write an Ionic Formula', prompt: 'What is the formula for calcium chloride? Ca is 2+, Cl is 1−.', steps: ['Each Ca²⁺ needs two Cl⁻ to balance charge.', 'Formula: CaCl₂.'], answer: 'CaCl₂' }
          ],
          [
            MC('easy', 'Which pair forms an ionic compound?', ['A) Two nonmetals', 'B) A metal and a nonmetal', 'C) Two noble gases', 'D) Two metals'], 'B) A metal and a nonmetal', 'Metals transfer electrons to nonmetals in ionic bonds.'),
            H('medium', 'Which has the higher lattice energy, MgO or NaCl? Explain.', 'MgO', 'MgO has 2+ and 2− ions and smaller ions, so the attraction is stronger.'),
            SA('hard', 'Why do ionic compounds conduct electricity when melted but not as solids?', 'In the solid lattice, ions are locked in place; when melted, ions are free to move and carry charge.', 'Mobile ions carry current in the liquid state.'),
            SA('medium', 'How do ions form from neutral atoms?', 'Metals lose electrons to become positive, and nonmetals gain electrons to become negative.', 'Electron transfer creates oppositely charged ions.')
          ]
        ),
        S('Metallic Bonding',
          [
            'Metallic bonds form when metal atoms release valence electrons into a shared “sea” of mobile electrons.',
            'This model explains why metals conduct electricity and heat, are malleable, and are shiny.',
            'Metal atoms are packed in layers that can slide past one another without breaking bonds.'
          ],
          [
            ['Metallic bond', 'An attraction between metal cations and a sea of delocalized electrons.'],
            ['Delocalized electrons', 'Valence electrons that are free to move through a metal.'],
            ['Malleable', 'Able to be hammered into thin sheets without breaking.'],
            ['Ductile', 'Able to be drawn into wires.']
          ],
          [
            ['Conductivity', 'mobile electrons → conducts current', String.raw`\text{metal} + e^-_{\text{mobile}} \rightarrow \text{conducts}`, 'Free electrons let metals carry electric current.']
          ],
          [
            { title: 'Explain Why Copper Conducts', prompt: 'Why does copper wire carry electricity?', steps: ['Copper has delocalized valence electrons.', 'Those mobile electrons can drift through the metal when a voltage is applied.'], answer: 'Mobile electrons carry the current.' }
          ],
          [
            MC('easy', 'What makes metals good conductors of electricity?', ['A) Locked ions', 'B) Mobile electrons', 'C) Strong covalent bonds', 'D) Full outer shells'], 'B) Mobile electrons', 'Delocalized electrons move freely and carry charge.'),
            SA('medium', 'Why are metals malleable?', 'Layers of metal cations can slide past each other while the electron sea keeps holding them together.', 'Sliding layers do not break the metallic bond.'),
            SA('hard', 'Why does melting point generally increase down a group of transition metals?', 'Larger atoms often release more valence electrons and form stronger metallic bonds, raising the melting point.', 'More delocalized electrons strengthen metallic bonding.')
          ]
        )
      ]),
      C('Covalent Bonding, Lewis Structures & VSEPR Shapes', [
        S('Lewis Structures',
          [
            'A covalent bond is a shared pair of electrons between nonmetal atoms.',
            'A Lewis structure shows valence electrons as dots and bonds as lines around the atoms.',
            'The octet rule says atoms tend to share electrons until each has eight valence electrons, except for hydrogen and helium.'
          ],
          [
            ['Covalent bond', 'A bond formed when two atoms share one or more pairs of electrons.'],
            ['Lewis structure', 'A diagram that shows the bonding and lone pairs of valence electrons in a molecule.'],
            ['Lone pair', 'A pair of valence electrons not involved in bonding.'],
            ['Double bond', 'Two shared electron pairs between two atoms.']
          ],
          [
            ['Bond Order', 'single = 2 e⁻ · double = 4 e⁻ · triple = 6 e⁻', String.raw`\text{single: } 2e^- \quad \text{double: } 4e^-`, 'Each bond line represents two shared electrons of a shared electron pair.']
          ],
          [
            { title: 'Draw a Water Lewis Structure', prompt: 'How many lone pairs are on the oxygen in H₂O?', steps: ['Oxygen has 6 valence electrons and uses 2 in bonds to hydrogen.', 'Four electrons remain as two lone pairs on O.'], answer: 'Two lone pairs' }
          ],
          [
            MC('easy', 'How many electrons are shared in a single covalent bond?', ['A) 1', 'B) 2', 'C) 3', 'D) 4'], 'B) 2', 'A single bond shares one pair, or two electrons.'),
            H('medium', 'How many total valence electrons does CO₂ have? C = 4, O = 6.', '16 valence electrons', '4 + 2(6) = 16.'),
            SA('hard', 'Why does CO₂ have double bonds in its Lewis structure?', 'Carbon needs four bonds to complete its octet, and each oxygen needs a double bond to carbon to reach its octet with the available valence electrons.', 'Carbon forms two double bonds to satisfy octets.'),
            SA('medium', 'What is a lone pair?', 'A pair of valence electrons that is not shared in a bond.', 'Lone pairs sit on one atom and affect molecular shape.')
          ]
        ),
        S('VSEPR & Molecular Shapes',
          [
            'VSEPR theory says electron pairs around a central atom repel each other and spread as far apart as possible.',
            'The number of electron groups around the central atom determines the electron geometry.',
            'Lone pairs push bonds closer together and change the molecular shape from the electron geometry.'
          ],
          [
            ['VSEPR theory', 'The theory that electron pairs repel and take positions that minimize repulsion.'],
            ['Electron geometry', 'The arrangement of all electron groups around a central atom.'],
            ['Molecular shape', 'The arrangement of atoms only, ignoring lone pairs.'],
            ['Tetrahedral', 'A four-group shape with bond angles near 109.5°.']
          ],
          [
            ['VSEPR Steps', 'count groups → pick geometry → adjust for lone pairs', String.raw`\text{groups} = \text{bonds} + \text{lone pairs}`, 'Count all electron groups to find geometry.']
          ],
          [
            { title: 'Predict the Shape of CH₄', prompt: 'CH₄ has four bonding groups and no lone pairs on carbon. What is its shape?', steps: ['Four electron groups give tetrahedral electron geometry.', 'No lone pairs means the molecular shape is also tetrahedral.'], answer: 'Tetrahedral' }
          ],
          [
            MC('easy', 'What shape does a molecule with 2 bonding groups and no lone pairs have?', ['A) Linear', 'B) Bent', 'C) Tetrahedral', 'D) Pyramidal'], 'A) Linear', 'Two groups with no lone pairs form a linear shape.'),
            MC('medium', 'What is the molecular shape of NH₃?', ['A) Linear', 'B) Trigonal planar', 'C) Trigonal pyramidal', 'D) Tetrahedral'], 'C) Trigonal pyramidal', 'Three bonds plus one lone pair on N give a trigonal pyramidal shape.'),
            SA('hard', 'Why is the H–O–H angle in water less than 109.5°?', 'The two lone pairs on oxygen repel the bonding pairs more strongly than bonds repel each other, compressing the angle to about 104.5°.', 'Lone-pair repulsion bends the molecule.'),
            SA('medium', 'State VSEPR theory in your own words.', 'Electron pairs around a central atom repel and arrange themselves as far apart as possible.', 'Repulsion sets the geometry.')
          ]
        )
      ]),
      C('Chemical Nomenclature & Formula Writing', [
        S('Naming Ionic Compounds',
          [
            'In an ionic name, the cation comes first and the anion second with its ending changed to -ide.',
            'For metals that form more than one charge, a Roman numeral in parentheses shows the charge.',
            'The formula of an ionic compound is written in the smallest whole-number ratio that balances charge.'
          ],
          [
            ['Cation', 'A positively charged ion named first in an ionic compound.'],
            ['Anion', 'A negatively charged ion named second with an -ide ending.'],
            ['Polyatomic ion', 'A group of atoms that carries a charge as a unit, such as sulfate SO₄²⁻.'],
            ['Formula unit', 'The smallest whole-number ratio of ions in an ionic compound.']
          ],
          [
            ['Charge Balance', 'total positive charge = total negative charge', String.raw`\sum q^+ = \sum q^-`, 'Ionic formulas balance positive and negative charge.']
          ],
          [
            { title: 'Name FeCl₃', prompt: 'Write the name for FeCl₃. Iron here is Fe³⁺.', steps: ['Cation is iron(III) because the charge is 3+.', 'Anion Cl⁻ is chloride.'], answer: 'Iron(III) chloride' }
          ],
          [
            MC('easy', 'What is the name of K₂S?', ['A) Potassium sulfide', 'B) Dipotassium sulfide', 'C) Potassium sulfur', 'D) Potassium sulfate'], 'A) Potassium sulfide', 'K is potassium and S becomes sulfide.'),
            MC('medium', 'What is the formula for aluminum oxide? Al = 3+, O = 2−.', ['A) AlO', 'B) Al₂O₃', 'C) Al₃O₂', 'D) AlO₂'], 'B) Al₂O₃', 'Two Al³⁺ balance three O²⁻.'),
            SA('hard', 'How do you know when to use a Roman numeral in an ionic name?', 'Use a Roman numeral when the metal can form more than one cation charge, such as iron(II) or iron(III).', 'Roman numerals specify the charge of variable-charge metals.'),
            SA('medium', 'Write the formula for calcium nitrate. Ca = 2+, NO₃ = 1−.', 'Ca(NO₃)₂', 'One Ca²⁺ balances two nitrate ions.')
          ]
        ),
        S('Naming Molecular Compounds & Acids',
          [
            'Molecular compounds use Greek prefixes to show the number of each nonmetal atom.',
            'Acids are named with hydro- and -ic endings when they contain only hydrogen and one other element.',
            'Oxyacids contain hydrogen, oxygen, and another element and are named from their polyatomic ion.'
          ],
          [
            ['Greek prefix', 'A word part such as mono-, di-, tri-, or tetra- used in molecular names.'],
            ['Oxyacid', 'An acid that contains hydrogen, oxygen, and another element.'],
            ['Binary acid', 'An acid made of hydrogen and one other element, named with hydro- and -ic.']
          ],
          [
            ['Prefix Table', '1 mono · 2 di · 3 tri · 4 tetra', String.raw`\text{N}_2\text{O}_5 = \text{dinitrogen pentoxide}`, 'Greek prefixes count atoms in molecular compounds.']
          ],
          [
            { title: 'Name N₂O₄', prompt: 'Write the name for N₂O₄.', steps: ['Two N atoms = dinitrogen.', 'Four O atoms = tetroxide.'], answer: 'Dinitrogen tetroxide' }
          ],
          [
            MC('easy', 'What prefix means three?', ['A) Mono-', 'B) Di-', 'C) Tri-', 'D) Tetra-'], 'C) Tri-', 'Tri- means three.'),
            MC('medium', 'What is the name of HCl in water?', ['A) Hydrochloric acid', 'B) Chloric acid', 'C) Hydrogen chloride acid', 'D) Perchloric acid'], 'A) Hydrochloric acid', 'HCl is a binary acid named hydrochloric acid.'),
            SA('hard', 'How do the names HNO₂ and HNO₃ differ?', 'HNO₂ is nitrous acid from the nitrite ion, while HNO₃ is nitric acid from the nitrate ion.', 'The polyatomic ion ending sets the acid name.'),
            SA('medium', 'What is the formula for dinitrogen monoxide?', 'N₂O', 'Di- means 2 nitrogen and mono- means 1 oxygen.')
          ]
        )
      ])
    ]
  }
];
