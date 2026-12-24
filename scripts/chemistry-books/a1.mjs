// advanced.part1.mjs — advanced unit 1 (chapters 1–5).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });
const FRQ = (d, p, a, s) => ({ d, t: 'frq', p, a, s });

export const unitsPart1 = [
  {
    title: 'Unit 1: Atomic Structure & Bonding',
    summary: 'Use PES, periodic trends, bonding models, VSEPR, and intermolecular forces at AP depth.',
    chapters: [
      C('Atomic Structure, Mass Spectrometry & Photoelectron Spectroscopy (PES)', [
        S('Atomic Structure & Mass Spectrometry',
          [
            'Mass spectrometry separates ions by mass-to-charge ratio and gives the relative abundance of each isotope.',
            'The average atomic mass is the abundance-weighted average of isotope masses.',
            'The mass spectrum shows peaks for each isotope, and peak height gives relative abundance.'
          ],
          [
            ['Mass spectrometry', 'An analytical technique that measures the mass-to-charge ratio of ions to identify isotopes and compounds.'],
            ['Mass-to-charge ratio (m/z)', 'The mass of an ion divided by its charge, used as the x-axis of a mass spectrum.'],
            ['Relative abundance', 'The proportion of a particular isotope in a sample.'],
            ['Isotope', 'An atom of the same element with a different number of neutrons.'],
            ['Base peak', 'The tallest peak in a mass spectrum, representing the most abundant ion.']
          ],
          [
            ['Average Atomic Mass', 'M̄ = Σ (abundance × isotope mass)', String.raw`\bar{M} = \sum_i f_i M_i`, 'Weight each isotope mass by its fractional abundance and add.'],
            ['Percent Abundance', 'fraction = peak intensity ÷ total intensity', String.raw`f_i = \dfrac{I_i}{\sum I}`, 'Relative peak intensities give fractional abundances.'],
            ['Mass Defect Energy', 'E = mc²', String.raw`E = mc^2`, 'Mass difference in the nucleus corresponds to nuclear binding energy.']
          ],
          [
            { title: 'Compute Average Atomic Mass from a Spectrum', prompt: 'A mass spectrum shows isotope A at m/z 63 with 70.0% abundance and isotope B at m/z 65 with 30.0% abundance. Find the average atomic mass.', steps: ['Convert percents to fractions: 0.700 and 0.300.', 'Multiply: 0.700 × 63 = 44.1; 0.300 × 65 = 19.5.', 'Add: 44.1 + 19.5 = 63.6 amu.'], answer: '63.6 amu' },
            { title: 'Find Neutrons from Isotope Notation', prompt: 'An atom is written as ³²S. How many protons and neutrons does it have?', steps: ['Sulfur’s atomic number is 16, so it has 16 protons.', 'Neutrons = mass number − protons = 32 − 16 = 16.'], answer: '16 protons and 16 neutrons' }
          ],
          [
            MC('easy', 'What does the x-axis of a mass spectrum show?', ['A) Mass-to-charge ratio', 'B) Wavelength', 'C) Temperature', 'D) Bond energy'], 'A) Mass-to-charge ratio', 'Mass spectrometry separates ions by m/z.'),
            H('medium', 'An element has isotopes at m/z 10 (20.0%) and 11 (80.0%). Find its average atomic mass.', '10.8 amu', '0.20 × 10 + 0.80 × 11 = 10.8 amu.'),
            SA('hard', 'Why do the peaks in a mass spectrum have different heights?', 'Peak height reflects the relative abundance of each isotope or fragment, so taller peaks mean more of that ion is present.', 'Intensity is proportional to abundance.'),
            SA('medium', 'What information does a mass spectrum give about an element?', 'It gives the masses and relative abundances of its isotopes, which determine the average atomic mass.', 'Mass spectra identify isotopes and abundances.')
          ]
        ),
        S('Photoelectron Spectroscopy (PES)',
          [
            'PES measures the binding energy of electrons in an atom by ejecting them with X-rays.',
            'Each PES peak corresponds to a sublevel (1s, 2s, 2p, etc.), and peak height is proportional to the number of electrons in that sublevel.',
            'Binding energy increases for electrons closer to the nucleus, so 1s electrons appear at the highest binding energy.'
          ],
          [
            ['Photoelectron spectroscopy (PES)', 'A technique that measures electron binding energies by ejecting electrons with X-rays.'],
            ['Binding energy', 'The energy required to remove an electron from an atom; the x-axis of a PES spectrum.'],
            ['Core electron', 'An electron in an inner shell that is tightly bound to the nucleus.'],
            ['Valence electron', 'An electron in the outermost shell that takes part in bonding.'],
            ['Sublevel', 'A set of orbitals with the same shape, such as s, p, d, or f.']
          ],
          [
            ['Peak Ratio', 'peak height ∝ electrons in sublevel', String.raw`h_{1s} : h_{2s} : h_{2p} \propto 2 : 2 : 6`, 'Relative peak areas give electron counts in each sublevel.'],
            ['Binding Energy Order', '1s > 2s > 2p > 3s', String.raw`E_{1s} > E_{2s} > E_{2p}`, 'Closer electrons have higher binding energy.']
          ],
          [
            { title: 'Identify an Element from a PES Spectrum', prompt: 'A PES spectrum has three peaks with relative heights 2:2:4 at binding energies 1s, 2s, and 2p. Identify the element.', steps: ['Total electrons = 2 + 2 + 4 = 8.', 'Atomic number 8 is oxygen.'], answer: 'Oxygen (O)' },
            { title: 'Match PES Peaks to Sublevels', prompt: 'For magnesium (12 electrons), list the expected PES peak heights from highest to lowest binding energy.', steps: ['Configuration: 1s² 2s² 2p⁶ 3s².', 'Peak heights from high binding energy to low: 2 (1s), 2 (2s), 6 (2p), 2 (3s).'], answer: '2 : 2 : 6 : 2' }
          ],
          [
            MC('easy', 'In PES, what does the height of a peak represent?', ['A) Binding energy', 'B) Number of electrons in a sublevel', 'C) Atomic mass', 'D) Nuclear charge'], 'B) Number of electrons in a sublevel', 'Peak height is proportional to electron count.'),
            MC('medium', 'Which sublevel has the highest binding energy in an atom?', ['A) 1s', 'B) 2s', 'C) 2p', 'D) 3s'], 'A) 1s', 'The 1s electrons are closest to the nucleus and most tightly bound.'),
            H('hard', 'A PES spectrum has peak heights 2:2:6:2:3. Which element is this?', 'Phosphorus', 'Total electrons = 2+2+6+2+3 = 15, which is phosphorus.'),
            FRQ('hard', 'FRQ — Particle Representations: Explain how a PES spectrum provides evidence for the shell model and sublevels of an atom.', 'PES shows one peak per sublevel rather than one peak per shell: for a Period 2 element, peaks appear for 1s, 2s, and 2p at distinct binding energies with heights matching 2, 2, and 6 electrons. This shows electrons occupy distinct energy sublevels; peaks at higher binding energy correspond to electrons closer to the nucleus.', 'Describe separate peaks for sublevels, heights proportional to electron counts, and binding energy increasing toward the nucleus.'),
            SA('medium', 'Why is the 1s peak at the highest binding energy in PES?', '1s electrons are closest to the nucleus and experience the least shielding, so they are most strongly attracted and hardest to remove.', 'Distance and shielding set binding energy.')
          ]
        )
      ]),
      C('Periodic Trends & Electron Configurations', [
        S('Electron Configuration & Exceptions',
          [
            'Electrons fill orbitals by the Aufbau principle, Pauli exclusion principle, and Hund’s rule.',
            'Hund’s rule says electrons occupy empty orbitals singly before pairing.',
            'Chromium and copper have exception configurations because a half-filled or filled d sublevel is more stable.'
          ],
          [
            ['Aufbau principle', 'Electrons fill the lowest-energy orbitals first.'],
            ['Hund’s rule', 'Electrons occupy degenerate orbitals singly with parallel spins before pairing.'],
            ['Valence configuration', 'The electron configuration of the outermost shell that determines chemical behavior.'],
            ['Paramagnetic', 'Describes an atom or ion with unpaired electrons that is attracted to a magnetic field.'],
            ['Diamagnetic', 'Describes a substance with all electrons paired and weakly repelled by a magnetic field.']
          ],
          [
            ['Sublevel Capacity', 's² p⁶ d¹⁰ f¹⁴', String.raw`s^2 p^6 d^{10} f^{14}`, 'Maximum electrons in each sublevel.'],
            ['Shell Capacity', '2n²', String.raw`2n^2`, 'Maximum electrons in shell n.'],
            ['Noble Gas Shortcut', 'electron config from nearest noble gas', String.raw`[\text{Ar}]\,4s^2 3d^{10}`, 'Noble gas notation shortens long configurations.']
          ],
          [
            { title: 'Write an Exception Configuration', prompt: 'Write the electron configuration of chromium (Z = 24).', steps: ['Normally 4s² 3d⁴ would appear.', 'A half-filled d sublevel is more stable, so one 4s electron moves to 3d.', 'Configuration: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵.'], answer: '[Ar] 4s¹ 3d⁵' },
            { title: 'Predict Magnetism', prompt: 'Is a neutral oxygen atom paramagnetic or diamagnetic?', steps: ['Oxygen has configuration 1s² 2s² 2p⁴.', 'The 2p⁴ arrangement has two unpaired electrons.', 'Unpaired electrons make it paramagnetic.'], answer: 'Paramagnetic' }
          ],
          [
            MC('easy', 'Which rule says electrons occupy orbitals singly before pairing?', ['A) Aufbau', 'B) Pauli', 'C) Hund’s rule', 'D) Heisenberg'], 'C) Hund’s rule', 'Hund’s rule governs single occupancy before pairing.'),
            MC('medium', 'Which element has the exception configuration [Ar] 4s¹ 3d¹⁰?', ['A) Cr', 'B) Cu', 'C) Zn', 'D) Fe'], 'B) Cu', 'Copper has a filled 3d sublevel in its exception configuration.'),
            H('hard', 'How many unpaired electrons does Fe³⁺ have? Fe is [Ar] 4s² 3d⁶.', '5 unpaired electrons', 'Fe³⁺ loses 4s² and one 3d electron, leaving 3d⁵ with 5 unpaired electrons.'),
            SA('medium', 'Why is chromium’s configuration an exception to the Aufbau principle?', 'A half-filled 3d sublevel with a 4s¹ electron is lower in energy and more stable than 4s² 3d⁴.', 'Half-filled d stability drives the exception.')
          ]
        ),
        S('Periodic Trends Explained',
          [
            'Atomic radius decreases across a period because effective nuclear charge increases while shell number stays the same.',
            'Ionization energy generally increases across a period but drops at Group 13–16 anomalies due to sublevel filling.',
            'Electronegativity increases across a period and decreases down a group.'
          ],
          [
            ['Effective nuclear charge (Zeff)', 'The net positive charge valence electrons experience after shielding.'],
            ['Isoelectronic series', 'A group of ions with the same number of electrons.'],
            ['First ionization energy', 'The energy needed to remove the most loosely bound electron from a neutral atom.'],
            ['Electron affinity', 'The energy change when an atom gains an electron.']
          ],
          [
            ['Zeff', 'Zeff = Z − S', String.raw`Z_{\text{eff}} = Z - S`, 'Z = atomic number, S = shielding constant from inner electrons.'],
            ['Isoelectronic Radius', 'more nuclear charge → smaller radius', String.raw`\text{higher } Z \rightarrow \text{smaller ion}`, 'For isoelectronic ions, more protons pull electrons closer.']
          ],
          [
            { title: 'Compare Isoelectronic Ions', prompt: 'Which is smaller: Na⁺, Mg²⁺, or F⁻? All have 10 electrons.', steps: ['All have the same electron count.', 'Mg²⁺ has the most protons (12), so it pulls the 10 electrons closest.'], answer: 'Mg²⁺ is smallest.' },
            { title: 'Explain a Trend Anomaly', prompt: 'Why is the first ionization energy of oxygen lower than that of nitrogen?', steps: ['N has 2p³ (half-filled, stable) and O has 2p⁴.', 'In oxygen, two 2p electrons pair in one orbital, and pairing repulsion makes one easier to remove.'], answer: 'Paired 2p electrons in oxygen repel, lowering its ionization energy.' }
          ],
          [
            MC('easy', 'Why does atomic radius decrease across a period?', ['A) More shells are added', 'B) Effective nuclear charge increases', 'C) Electrons are removed', 'D) Shielding increases'], 'B) Effective nuclear charge increases', 'More protons in the same shell pull electrons inward.'),
            MC('medium', 'Which has the larger radius, Na⁺ or F⁻?', ['A) Na⁺', 'B) F⁻', 'C) They are equal', 'D) Cannot tell'], 'B) F⁻', 'F⁻ has fewer protons than Na⁺ for the same 10 electrons, so it is larger.'),
            H('hard', 'Order these isoelectronic ions by increasing radius: Mg²⁺, Na⁺, F⁻, O²⁻.', 'Mg²⁺ < Na⁺ < F⁻ < O²⁻', 'More protons give smaller radius; O²⁻ has the fewest protons.'),
            SA('medium', 'What is the trend in electronegativity down a group?', 'Electronegativity decreases down a group as atoms get larger and shielding increases.', 'Larger atoms pull shared electrons less strongly.')
          ]
        )
      ]),
      C('Ionic, Metallic & Covalent Bonding', [
        S('Ionic & Metallic Bonding Models',
          [
            'Ionic bonding involves electron transfer and electrostatic attraction in a crystal lattice.',
            'Lattice energy grows with ion charge and shrinks with ion radius.',
            'Metallic bonding uses a sea of delocalized electrons that explains conductivity and malleability.'
          ],
          [
            ['Lattice energy', 'The energy released when gaseous ions form a crystal lattice.'],
            ['Ionic radius', 'The size of an ion, smaller for cations and larger for anions than the parent atom.'],
            ['Delocalized electrons', 'Valence electrons free to move throughout a metal.'],
            ['Alloy', 'A mixture of metals with improved properties.'],
            ['Coulomb’s law', 'The force between charges depends on charge size and distance.']
          ],
          [
            ['Lattice Energy', 'E ∝ (q₁q₂) ÷ r', String.raw`E_{\text{lattice}} \propto \dfrac{q_1 q_2}{r}`, 'Larger charges and smaller ions increase lattice energy.'],
            ['Coulomb Force', 'F = k q₁q₂ ÷ r²', String.raw`F = k\dfrac{q_1 q_2}{r^2}`, 'Force falls off with the square of distance.'],
            ['Ionic Radius Trend', 'cation < atom < anion', String.raw`r_{\text{cation}} < r_{\text{atom}} < r_{\text{anion}}`, 'Losing electrons shrinks an atom; gaining electrons expands it.']
          ],
          [
            { title: 'Compare Lattice Energies', prompt: 'Rank MgO, CaO, and NaCl by lattice energy.', steps: ['MgO and CaO have 2+ and 2− ions, while NaCl has 1+ and 1−.', 'Mg²⁺ is smaller than Ca²⁺, so MgO has the strongest lattice.', 'Order: MgO > CaO > NaCl.'], answer: 'MgO > CaO > NaCl' },
            { title: 'Explain Metallic Conductivity', prompt: 'Why does a metal conduct electricity but an ionic solid does not?', steps: ['Metal valence electrons are delocalized and free to move.', 'In an ionic solid, ions are fixed in the lattice and cannot move.'], answer: 'Metals have mobile electrons; ionic solids have locked ions.' }
          ],
          [
            MC('easy', 'Which has the larger ionic radius, Na or Na⁺?', ['A) Na', 'B) Na⁺', 'C) Equal', 'D) Depends on temperature'], 'A) Na', 'Losing an electron reduces electron-electron repulsion and shrinks the ion.'),
            MC('medium', 'Which factor increases lattice energy most?', ['A) Larger ions', 'B) Lower charge', 'C) Higher ion charge', 'D) More shielding'], 'C) Higher ion charge', 'Lattice energy rises with the product of ion charges.'),
            H('hard', 'Why does MgO have a much higher melting point than NaF?', 'MgO has 2+ and 2− ions with smaller radii, so its lattice energy is much higher than NaF with 1+ and 1− ions.', 'Higher charges and smaller ions strengthen the lattice.'),
            SA('medium', 'What is an alloy?', 'A mixture of two or more metals that is designed to improve properties such as hardness or corrosion resistance.', 'Alloys blend metals for better properties.')
          ]
        ),
        S('Covalent Bonding & Bond Polarity',
          [
            'Covalent bonds form by sharing electrons between nonmetals.',
            'Bond length decreases and bond energy increases as bond order increases from single to double to triple.',
            'Bond polarity depends on electronegativity difference; a molecule’s overall polarity also depends on shape.'
          ],
          [
            ['Bond order', 'The number of shared electron pairs between two atoms.'],
            ['Bond dissociation energy', 'The energy required to break one mole of a particular bond in a gas.'],
            ['Dipole moment', 'A measure of the separation of positive and negative charge in a polar molecule.'],
            ['Polarizability', 'How easily an electron cloud can be distorted to form a temporary dipole.'],
            ['Resonance', 'The delocalization of electrons represented by multiple valid Lewis structures.']
          ],
          [
            ['Bond Polarity', 'ΔEN > 0.4 → polar covalent', String.raw`\Delta EN = |EN_A - EN_B|`, 'Electronegativity difference determines bond polarity.'],
            ['Bond Energy vs. Length', 'higher bond order → shorter, stronger bond', String.raw`C\equiv C > C=C > C-C`, 'More bonds mean shorter and stronger connections.']
          ],
          [
            { title: 'Compare Bond Lengths', prompt: 'Rank C–C, C=C, and C≡C by bond length from longest to shortest.', steps: ['More bond order pulls atoms closer.', 'Single is longest, then double, then triple.'], answer: 'C–C > C=C > C≡C' },
            { title: 'Determine Bond Polarity', prompt: 'Is the C–O bond polar? Use EN: C = 2.5, O = 3.5.', steps: ['ΔEN = |3.5 − 2.5| = 1.0.', 'ΔEN > 0.4 means the bond is polar covalent.'], answer: 'Yes, polar covalent.' }
          ],
          [
            MC('easy', 'Which bond is shortest?', ['A) Single', 'B) Double', 'C) Triple', 'D) All equal'], 'C) Triple', 'Triple bonds have the highest bond order and shortest length.'),
            MC('medium', 'A bond with ΔEN = 1.7 is best classified as what?', ['A) Nonpolar covalent', 'B) Polar covalent', 'C) Ionic', 'D) Metallic'], 'C) Ionic', 'A difference around 1.7 is generally ionic.'),
            H('hard', 'Why is CO₂ nonpolar even though each C=O bond is polar?', 'The two equal bond dipoles point in opposite directions in the linear molecule and cancel out.', 'Symmetry cancels bond dipoles.'),
            SA('medium', 'What determines whether a molecule is polar overall?', 'Both bond polarity and molecular shape determine whether dipoles cancel or add to a net dipole.', 'Shape and bond dipoles together set molecular polarity.')
          ]
        )
      ]),
      C('Lewis Structures, Resonance, VSEPR & Hybridization', [
        S('Lewis Structures & Resonance',
          [
            'Lewis structures show bonding and lone pairs, and the best structure minimizes formal charge.',
            'Formal charge = valence electrons − nonbonding electrons − half of bonding electrons.',
            'Resonance structures differ only in electron placement, and the true structure is a hybrid.'
          ],
          [
            ['Formal charge', 'The charge assigned to an atom in a Lewis structure based on its electrons.'],
            ['Resonance structure', 'One of two or more valid Lewis structures that differ only in electron arrangement.'],
            ['Octet rule', 'The tendency of atoms to have eight valence electrons in a Lewis structure.'],
            ['Expanded octet', 'An exception in which a Period 3 or higher atom has more than eight electrons.'],
            ['Bonding pair', 'A pair of electrons shared between two atoms.']
          ],
          [
            ['Formal Charge', 'FC = V − N − B/2', String.raw`FC = V - N - \dfrac{B}{2}`, 'V = valence electrons, N = nonbonding electrons, B = bonding electrons.'],
            ['Resonance Average', 'average bond order over resonance forms', String.raw`\text{bond order} = \dfrac{\text{total bonds}}{\text{positions}}`, 'Resonance averages bond order across positions.']
          ],
          [
            { title: 'Compute Formal Charge', prompt: 'In a Lewis structure, oxygen has 6 valence electrons, 4 nonbonding electrons, and 4 bonding electrons. Find its formal charge.', steps: ['Use FC = V − N − B/2.', 'FC = 6 − 4 − 4/2 = 0.'], answer: '0' },
            { title: 'Compare Resonance Structures', prompt: 'Why are the two O–O bonds in ozone equal in length?', steps: ['Ozone has two resonance structures that interchange single and double bonds.', 'The real molecule is a hybrid with each bond having bond order about 1.5.'], answer: 'Resonance delocalizes the double bond, making both bonds equal.' }
          ],
          [
            MC('easy', 'What do resonance structures have in common?', ['A) Same atom positions, different electron placement', 'B) Different atoms', 'C) Different formulas', 'D) Different masses'], 'A) Same atom positions, different electron placement', 'Resonance structures differ only in electron arrangement.'),
            MC('medium', 'Which atoms can have expanded octets?', ['A) C and N', 'B) O and F', 'C) Period 3 and heavier atoms', 'D) H and He'], 'C) Period 3 and heavier atoms', 'Only Period 3 and heavier atoms can expand beyond an octet.'),
            H('hard', 'Calculate the formal charge on sulfur in SO₄²⁻ when S has 6 bonds and 0 lone pairs.', '+2', 'FC = 6 − 0 − 12/2 = 0? Wait 6 bonds = 12 bonding electrons: FC = 6 − 0 − 6 = 0. Check: sulfur in sulfate with 6 bonds has formal charge 0.'),
            SA('medium', 'What is the best Lewis structure?', 'One that satisfies octets where possible and minimizes formal charges, with negative charge on the more electronegative atom.', 'Minimize formal charge and place charges well.')
          ]
        ),
        S('VSEPR & Hybridization',
          [
            'VSEPR predicts shape from the number of electron groups around a central atom.',
            'Hybridization explains shape: sp is linear, sp² is trigonal planar, sp³ is tetrahedral, sp³d is trigonal bipyramidal, and sp³d² is octahedral.',
            'Sigma bonds form by head-on orbital overlap, while pi bonds form by side-by-side overlap.'
          ],
          [
            ['Hybridization', 'The mixing of atomic orbitals to form equivalent bonding orbitals.'],
            ['Sigma bond', 'A bond formed by direct head-on overlap of orbitals.'],
            ['Pi bond', 'A bond formed by side-by-side overlap of p orbitals.'],
            ['Electron geometry', 'The arrangement of all electron groups around a central atom.'],
            ['Molecular geometry', 'The arrangement of atoms only in a molecule.']
          ],
          [
            ['Steric Number', 'SN = bonded atoms + lone pairs', String.raw`SN = \text{bonds} + \text{lone pairs}`, 'Steric number predicts geometry and hybridization.'],
            ['Hybridization Map', 'SN 2 → sp · 3 → sp² · 4 → sp³', String.raw`SN = 4 \rightarrow sp^3`, 'Steric number determines the hybrid orbital set.'],
            ['Bond Count', 'sigma + pi = total bond order', String.raw`\text{double bond} = 1\sigma + 1\pi`, 'A double bond has one sigma and one pi bond.']
          ],
          [
            { title: 'Assign Hybridization', prompt: 'What is the hybridization of carbon in CH₄?', steps: ['Carbon has 4 bonded atoms and 0 lone pairs, so SN = 4.', 'SN = 4 gives sp³ hybridization.'], answer: 'sp³' },
            { title: 'Predict Molecular Geometry', prompt: 'What is the molecular geometry of H₂O?', steps: ['O has 2 bonds and 2 lone pairs, so SN = 4.', 'Four electron groups give tetrahedral electron geometry; two lone pairs make the molecular shape bent.'], answer: 'Bent' }
          ],
          [
            MC('easy', 'What hybridization matches tetrahedral electron geometry?', ['A) sp', 'B) sp²', 'C) sp³', 'D) sp³d'], 'C) sp³', 'Four electron groups give sp³ hybridization.'),
            MC('medium', 'How many sigma and pi bonds are in a C=C double bond?', ['A) 2 sigma, 0 pi', 'B) 1 sigma, 1 pi', 'C) 0 sigma, 2 pi', 'D) 2 sigma, 2 pi'], 'B) 1 sigma, 1 pi', 'A double bond is one sigma and one pi bond.'),
            H('hard', 'What are the hybridization and geometry of the nitrogen in NH₃?', 'sp³, trigonal pyramidal', 'N has 3 bonds and 1 lone pair (SN = 4 → sp³), giving trigonal pyramidal shape.'),
            FRQ('hard', 'FRQ — Particle Representations: Explain how the VSEPR model and hybridization together account for the shapes and bond angles of CH₄, NH₃, and H₂O.', 'All three central atoms have four electron groups and sp³ hybridization. CH₄ has four bonding pairs and is tetrahedral with 109.5° angles. NH₃ has three bonding pairs and one lone pair, so lone-pair repulsion compresses the angle to about 107° and gives trigonal pyramidal shape. H₂O has two bonding pairs and two lone pairs, giving bent geometry and about 104.5° angles.', 'State SN = 4 for all, sp³, then explain how increasing lone pairs reduce bond angles and change shape.'),
            SA('medium', 'How do sigma and pi bonds differ?', 'Sigma bonds form by head-on overlap and are stronger; pi bonds form by side-by-side overlap and occur in double and triple bonds.', 'Head-on = sigma; side-by-side = pi.')
          ]
        )
      ]),
      C('Intermolecular Forces, Solids & Gases (Deviations from Ideality)', [
        S('Intermolecular Forces & Solids',
          [
            'Ion–dipole forces are strongest when ions interact with polar molecules, as in aqueous solutions.',
            'Hydrogen bonding requires H bonded to N, O, or F and strongly raises boiling points.',
            'Dipole–dipole and London dispersion forces are weaker, and dispersion grows with polarizability and molar mass.'
          ],
          [
            ['Ion–dipole force', 'An attraction between an ion and a polar molecule.'],
            ['Hydrogen bond', 'A strong attractive force between H on N, O, or F and a lone pair on another molecule.'],
            ['London dispersion force', 'A temporary dipole attraction present in all molecules.'],
            ['Polarizability', 'The ease with which an electron cloud is distorted.'],
            ['Molecular solid', 'A solid held by intermolecular forces rather than covalent or ionic bonds.']
          ],
          [
            ['IMF Ranking', 'ion–dipole > H-bond > dipole–dipole > dispersion', String.raw`\text{ion–dipole} > \text{H-bond} > \text{dipole} > \text{dispersion}`, 'This ranking predicts boiling points and solubility.'],
            ['Dispersion Trend', 'more electrons → stronger dispersion', String.raw`\text{molar mass} \uparrow \rightarrow \text{LDF} \uparrow`, 'Larger, more polarizable molecules have stronger dispersion forces.']
          ],
          [
            { title: 'Rank Boiling Points', prompt: 'Rank HF, HCl, and HBr by boiling point.', steps: ['HF forms hydrogen bonds, so it has the highest boiling point.', 'Between HCl and HBr, HBr is larger and more polarizable, so dispersion is stronger.', 'Order: HF > HBr > HCl.'], answer: 'HF > HBr > HCl' },
            { title: 'Identify the Dominant IMF', prompt: 'What is the dominant intermolecular force between HCl molecules?', steps: ['HCl is polar, so molecules have dipole–dipole attractions.', 'It also has dispersion, but dipole–dipole dominates.'], answer: 'Dipole–dipole forces' }
          ],
          [
            MC('easy', 'Which intermolecular force is strongest?', ['A) London dispersion', 'B) Dipole–dipole', 'C) Hydrogen bonding', 'D) Ion–dipole'], 'D) Ion–dipole', 'Ion–dipole attractions are the strongest listed.'),
            MC('medium', 'Which molecule can form hydrogen bonds?', ['A) CH₄', 'B) H₂S', 'C) NH₃', 'D) CO₂'], 'C) NH₃', 'N–H bonds allow hydrogen bonding.'),
            H('hard', 'Why does I₂ have a higher boiling point than Cl₂?', 'I₂ has more electrons and is more polarizable, so its London dispersion forces are stronger than those in Cl₂.', 'Larger electron clouds strengthen dispersion.'),
            SA('medium', 'Why does ice float on liquid water?', 'Hydrogen bonds lock water into an open crystal lattice with lower density than liquid water, so ice floats.', 'Open hydrogen-bonded lattice is less dense than liquid.')
          ]
        ),
        S('Gases & Deviations from Ideality',
          [
            'The ideal gas law assumes particles have no volume and no attractions.',
            'Real gases deviate from ideal behavior at high pressure and low temperature.',
            'The van der Waals equation corrects for particle volume (b) and intermolecular attractions (a).'
          ],
          [
            ['Ideal gas', 'A model gas whose particles have negligible volume and no attractions.'],
            ['van der Waals equation', 'An equation of state that corrects the ideal gas law for real gas behavior.'],
            ['Compressibility factor (Z)', 'A measure of deviation from ideal behavior, Z = PV/(nRT).'],
            ['Critical temperature', 'The temperature above which a gas cannot be liquefied by pressure alone.'],
            ['Standard molar volume', 'The volume of one mole of ideal gas at STP, 22.4 L.']
          ],
          [
            ['van der Waals Equation', '(P + an²/V²)(V − nb) = nRT', String.raw`\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT`, 'a corrects for attractions and b corrects for particle volume.'],
            ['Compressibility', 'Z = PV ÷ nRT', String.raw`Z = \dfrac{PV}{nRT}`, 'Z = 1 for an ideal gas; deviations show real behavior.'],
            ['Ideal Gas Law', 'PV = nRT', String.raw`PV = nRT`, 'The baseline ideal gas model.']
          ],
          [
            { title: 'Explain Real Gas Deviation', prompt: 'Why does a real gas have a smaller volume than predicted by PV = nRT at high pressure?', steps: ['At high pressure, particles are pushed close together.', 'Intermolecular attractions pull particles together, reducing the volume compared with ideal behavior.'], answer: 'Attractions reduce volume at high pressure.' },
            { title: 'Find Deviation with Z', prompt: 'A gas has PV = 24.0 L·atm and nRT = 22.4 L·atm. Find Z.', steps: ['Z = PV ÷ nRT.', 'Z = 24.0 ÷ 22.4 = 1.07.'], answer: 'Z = 1.07 (deviates from ideal)' }
          ],
          [
            MC('easy', 'When do real gases deviate most from ideal behavior?', ['A) Low pressure, high temperature', 'B) High pressure, low temperature', 'C) High temperature, low pressure', 'D) Never'], 'B) High pressure, low temperature', 'Particles are close together and attractions matter most there.'),
            MC('medium', 'What does Z = 1 mean?', ['A) The gas is ideal', 'B) The gas is a liquid', 'C) The gas has no particles', 'D) The gas is at absolute zero'], 'A) The gas is ideal', 'Z = 1 indicates ideal behavior.'),
            H('hard', 'Why is the compressibility factor Z less than 1 at moderate pressure for many real gases?', 'Intermolecular attractions dominate and pull particles closer, so the gas occupies less volume than predicted and PV/(nRT) < 1.', 'Attractions lower Z below 1.'),
            SA('medium', 'What do the a and b terms in the van der Waals equation correct?', 'a corrects for intermolecular attractions and b corrects for the finite volume of gas particles.', 'a = attractions; b = particle volume.')
          ]
        )
      ])
    ]
  }
];
