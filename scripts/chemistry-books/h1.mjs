// honors.part1.mjs — Honors Chemistry Units 1–5 (Chapters 1–10, 21 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({ title, facts, vocab, formulas, examples, problems, figures });
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s) => ({ d, t: 'calculation', p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart1 = [
  {
    title: 'Unit 1: Matter, Measurement & Error Analysis',
    summary: 'Master measurement, uncertainty, dimensional analysis, matter classification, and separation techniques with Honors-level rigor.',
    chapters: [
      C('Measurement, Dimensional Analysis & Uncertainty', [
        S('Significant Figures, Scientific Notation & Accuracy vs. Precision',
          [
            'Significant figures are the measured digits that carry meaningful information about precision, including one estimated digit.',
            'All nonzero digits are significant; zeros between nonzero digits are significant; leading zeros are not; trailing zeros are significant only if a decimal point is shown.',
            'For addition and subtraction, round the result to the least number of decimal places; for multiplication and division, round to the fewest significant figures.',
            'Accuracy describes how close a measurement is to the accepted value, while precision describes how close repeated measurements are to each other.',
            'Systematic errors shift all measurements in one direction; random errors scatter measurements around the true value.'
          ],
          [
            ['Significant figures', 'The digits in a measurement known with confidence plus one estimated digit.'],
            ['Accuracy', 'Closeness of a measurement to the true accepted value.'],
            ['Precision', 'Closeness of repeated measurements to each other.'],
            ['Systematic error', 'A consistent bias that shifts measurements in one direction.'],
            ['Random error', 'Unpredictable scatter in repeated measurements.']
          ],
          [
            ['Percent Error', '% Error = |Experimental - Accepted| / Accepted x 100%', String.raw`\%\text{ Error} = \left|\dfrac{\text{Experimental} - \text{Accepted}}{\text{Accepted}}\right| \times 100\%`, 'Experimental, Accepted in same units', 'compares measured value with accepted value'],
            ['Range Uncertainty', 'Delta x = (x_max - x_min)/2', String.raw`\text{Range Uncertainty } \Delta x = \dfrac{x_{\max} - x_{\min}}{2}`, 'x_max, x_min = extreme measurements', 'half the spread of repeated trials']
          ],
          [
            { title: 'Percent Error Calculation', prompt: 'A student measures the density of copper as 8.72 g/cm^3; the accepted value is 8.96 g/cm^3. Find the percent error.', steps: ['Given: Experimental = 8.72 g/cm^3, Accepted = 8.96 g/cm^3.', 'Formula: % Error = |Experimental - Accepted| / Accepted x 100%.', 'Substitute: |8.72 - 8.96| / 8.96 x 100% = 0.24 / 8.96 x 100%.', 'Solve with units: 2.68%.', 'Sanity check: the measured value is slightly low, so a small percent error is expected.'], answer: '2.68%' },
            { title: 'Range Uncertainty', prompt: 'Three trials give masses 12.42 g, 12.51 g, and 12.39 g. Find the range uncertainty.', steps: ['Given: x_max = 12.51 g, x_min = 12.39 g.', 'Formula: Delta x = (x_max - x_min)/2.', 'Substitute: (12.51 - 12.39)/2 = 0.12/2.', 'Solve with units: 0.06 g.', 'Sanity check: the uncertainty is small compared with the measured mass.'], answer: '0.06 g' }
          ],
          [
            MC('easy', 'How many significant figures are in 0.004050?', ['A) 3', 'B) 4', 'C) 5', 'D) 6'], 'B) 4', 'Leading zeros do not count; the 4, the zero between 4 and 5, the 5, and the trailing zero after the decimal count.'),
            H('medium', 'Add 12.34 g + 1.2 g and report with correct significant figures.', '13.5 g', '12.34 + 1.2 = 13.54; round to one decimal place (1.2 has one decimal place) = 13.5 g.'),
            H('medium', 'Multiply 2.50 cm x 1.2 cm and report with correct significant figures.', '3.0 cm^2', '2.50 x 1.2 = 3.00; round to 2 sig figs (1.2 has 2) = 3.0 cm^2.'),
            SA('hard', 'Explain why a measurement can be precise but not accurate.', 'Repeated measurements can cluster tightly around the wrong value if the instrument is miscalibrated.', 'Precision reflects scatter; accuracy reflects closeness to the true value.'),
            MC('hard', 'Which error type is reduced by taking more repeated measurements?', ['A) Systematic error', 'B) Random error', 'C) Calibration error', 'D) Zero error'], 'B) Random error', 'Averaging many trials reduces random scatter but not a consistent systematic bias.')
          ],
          ['chem-hon-sigfigs', 'chem-hon-accuracy-precision']
        ),
        S('Multi-Step Dimensional Analysis, Density & Temperature Scales',
          [
            'Dimensional analysis converts units by multiplying by conversion factors equal to one, canceling unwanted units step by step.',
            'Chained conversions can move through several units, including cubed volume units such as cm^3 to m^3.',
            'Density relates mass and volume, so it can be used as a conversion factor between grams and cubic centimeters.',
            'Temperature scales are related by exact formulas: Kelvin equals Celsius plus 273.15, and Celsius equals five-ninths of (Fahrenheit minus 32).',
            'Always carry units through every step and check that the final unit matches the requested quantity.'
          ],
          [
            ['Dimensional analysis', 'A method of converting units by multiplying by conversion factors.'],
            ['Conversion factor', 'A ratio of equivalent quantities that equals one.'],
            ['Density', 'Mass per unit volume of a substance.'],
            ['Kelvin', 'Absolute temperature scale with the same size degree as Celsius.'],
            ['Celsius', 'Temperature scale based on water freezing at 0 and boiling at 100.']
          ],
          [
            ['Density', 'D = m/V; m = D V; V = m/D', String.raw`D = \dfrac{m}{V},\ m = D V,\ V = \dfrac{m}{D}`, 'D = density, m = mass, V = volume', 'density relates mass and volume'],
            ['Kelvin conversion', 'K = C + 273.15', String.raw`K = ^\circ\text{C} + 273.15`, 'K = Kelvin, C = Celsius', 'add 273.15 to Celsius'],
            ['Celsius from Fahrenheit', 'C = (5/9)(F - 32)', String.raw`^\circ\text{C} = \dfrac{5}{9}(^\circ\text{F} - 32)`, 'C = Celsius, F = Fahrenheit', 'subtract 32 then multiply by 5/9'],
            ['Fahrenheit from Celsius', '°F = (9/5)°C + 32', String.raw`^\circ\text{F} = \dfrac{9}{5}\,^\circ\text{C} + 32`, '°F = Fahrenheit, °C = Celsius', 'multiply Celsius by 9/5 then add 32', 'form-chem-1-2-fahrenheit-from-celsius']
          ],
          [
            { title: 'Chained Volume Conversion', prompt: 'Convert 2.50 x 10^3 cm^3 to m^3.', steps: ['Given: 2.50 x 10^3 cm^3.', 'Formula: use (1 m / 100 cm)^3 = 1.', 'Substitute: 2.50 x 10^3 cm^3 x (1 m / 100 cm)^3.', 'Solve with units: 2.50 x 10^3 / 10^6 = 0.00250 m^3.', 'Sanity check: a cubic meter is much larger than a cubic centimeter, so the number should shrink.'], answer: '0.00250 m^3' },
            { title: 'Density as Conversion Factor', prompt: 'A metal sample has mass 54.0 g and volume 20.0 cm^3. Find its density, then the volume of 108 g of the same metal.', steps: ['Given: m = 54.0 g, V = 20.0 cm^3.', 'Formula: D = m/V = 54.0/20.0 = 2.70 g/cm^3.', 'Rearrange: V = m/D = 108/2.70.', 'Solve with units: 40.0 cm^3.', 'Sanity check: doubling the mass doubles the volume.'], answer: '2.70 g/cm^3 and 40.0 cm^3' }
          ],
          [
            MC('easy', 'Which conversion factor is correct for cm^3 to m^3?', ['A) 1 m^3 / 100 cm^3', 'B) 1 m^3 / 1,000,000 cm^3', 'C) 100 cm^3 / 1 m^3', 'D) 1 cm^3 / 1 m^3'], 'B) 1 m^3 / 1,000,000 cm^3', 'Since 1 m = 100 cm, cubing gives 1 m^3 = 1,000,000 cm^3.'),
            H('medium', 'Convert 98.6 degrees F to Celsius.', '37.0 degrees C', 'C = (5/9)(98.6 - 32) = (5/9)(66.6) = 37.0 degrees C.'),
            H('medium', 'Convert 25.0 degrees C to Kelvin.', '298.15 K', 'K = 25.0 + 273.15 = 298.15 K.'),
            SA('hard', 'Why must units be carried through every step of a conversion?', 'Carrying units reveals whether the chosen conversion factors cancel correctly and prevents inverted factors.', 'Units are a check on the setup.'),
            MC('hard', 'A liquid has density 0.80 g/mL. What is the mass of 25 mL?', ['A) 0.032 g', 'B) 20 g', 'C) 31 g', 'D) 200 g'], 'B) 20 g', 'm = D x V = 0.80 x 25 = 20 g.')
          ],
          []
        ),
        S('Accuracy, Precision & Experimental Error Analysis',
          [
            'Every measurement has uncertainty, and reporting a value without uncertainty overstates its reliability.',
            'Absolute uncertainty is expressed in the same units as the measurement; relative uncertainty is the ratio of uncertainty to the measured value.',
            'When adding or subtracting, absolute uncertainties add; when multiplying or dividing, relative uncertainties combine.',
            'Significant figures are a shorthand for uncertainty: the last reported digit is the uncertain digit.',
            'A sanity check compares the result with physical expectations and known values.'
          ],
          [
            ['Uncertainty', 'The range within which the true value is expected to lie.'],
            ['Absolute uncertainty', 'Uncertainty expressed in the same units as the measurement.'],
            ['Relative uncertainty', 'Uncertainty divided by the measured value, often as a percent.'],
            ['Error propagation', 'How uncertainties combine in calculated results.'],
            ['Sanity check', 'A quick comparison of a result with physical expectations.']
          ],
          [
            ['Absolute Uncertainty', 'delta x = (x_max - x_min)/2', String.raw`\Delta x = \dfrac{x_{\max} - x_{\min}}{2}`, 'x_max, x_min = extreme values', 'half the range of repeated trials'],
            ['Relative Uncertainty', 'relative = delta x / x', String.raw`\text{Relative Uncertainty} = \dfrac{\Delta x}{x}`, 'Delta x = absolute uncertainty, x = measured value', 'fractional uncertainty'],
            ['Percent Uncertainty', '% uncertainty = (delta x / x) x 100%', String.raw`\%\text{ Uncertainty} = \dfrac{\Delta x}{x} \times 100\%`, 'Delta x = absolute uncertainty, x = measured value', 'percent form of relative uncertainty']
          ],
          [
            { title: 'Percent Uncertainty', prompt: 'A length is measured as 25.0 cm with an absolute uncertainty of 0.2 cm. Find the percent uncertainty.', steps: ['Given: x = 25.0 cm, Delta x = 0.2 cm.', 'Formula: % Uncertainty = (Delta x / x) x 100%.', 'Substitute: (0.2 / 25.0) x 100% = 0.8%.', 'Solve with units: 0.8%.', 'Sanity check: a small uncertainty relative to the length gives a small percent.'], answer: '0.8%' }
          ],
          [
            MC('easy', 'Which digit is uncertain in a properly reported measurement?', ['A) The first digit', 'B) The last reported digit', 'C) All digits', 'D) No digits'], 'B) The last reported digit', 'Significant figures imply that the final digit is estimated.'),
            H('medium', 'A mass is 48.0 g with uncertainty 0.3 g. Find the percent uncertainty.', '0.625%', '(0.3 / 48.0) x 100% = 0.625%.'),
            H('medium', 'Two measurements are 10.0 +/- 0.2 cm and 5.0 +/- 0.1 cm. Find the sum and its absolute uncertainty.', '15.0 +/- 0.3 cm', 'Add values: 15.0 cm; add absolute uncertainties: 0.2 + 0.1 = 0.3 cm.'),
            SA('hard', 'Why does multiplying measurements combine relative uncertainties rather than absolute uncertainties?', 'Multiplication scales both value and uncertainty proportionally, so the fractional uncertainty is what carries through.', 'Relative uncertainties add for products and quotients.'),
            MC('hard', 'A calculated density is 2.70 g/cm^3. Which is a good sanity check?', ['A) It should equal the mass.', 'B) It should be positive and comparable to known metal densities.', 'C) It should be zero.', 'D) It should exceed 100 g/cm^3.'], 'B) It should be positive and comparable to known metal densities.', 'A density near 2.7 g/cm^3 is reasonable for aluminum.')
          ],
          []
        )
      ]),
      C('Classification of Matter & Separation Techniques', [
        S('Pure Substances, Mixtures & Phase Separations',
          [
            'Matter is classified as pure substances (elements and compounds) or mixtures (homogeneous and heterogeneous).',
            'Alloys are homogeneous mixtures of metals; suspensions and colloids are heterogeneous mixtures distinguished by the Tyndall effect.',
            'Physical separation methods include filtration, distillation, recrystallization, and paper chromatography.',
            'The retention factor R_f compares how far a solute travels relative to the solvent in chromatography.',
            'Compounds have fixed composition and can only be separated by chemical change.'
          ],
          [
            ['Pure substance', 'Matter with fixed composition that cannot be separated physically.'],
            ['Compound', 'Two or more elements chemically bonded in a fixed ratio.'],
            ['Homogeneous mixture', 'A mixture with uniform composition throughout.'],
            ['Heterogeneous mixture', 'A mixture with nonuniform composition.'],
            ['Tyndall effect', 'Scattering of light by colloidal particles.'],
            ['Retention factor', 'Ratio of solute distance to solvent distance in chromatography.']
          ],
          [
            ['Retention Factor', 'R_f = d_solute / d_solvent', String.raw`R_f = \dfrac{d_{\text{solute}}}{d_{\text{solvent}}}`, 'd_solute, d_solvent = distances traveled', 'solute distance divided by solvent distance'],
            ['R_f Range', '0 <= R_f <= 1', String.raw`0 \le R_f \le 1`, 'R_f = retention factor', 'retention factor is between 0 and 1']
          ],
          [
            { title: 'Chromatography R_f', prompt: 'A pigment spot moves 3.2 cm while the solvent front moves 8.0 cm. Find R_f.', steps: ['Given: d_solute = 3.2 cm, d_solvent = 8.0 cm.', 'Formula: R_f = d_solute / d_solvent.', 'Substitute: 3.2 / 8.0.', 'Solve with units: 0.40.', 'Sanity check: R_f must be between 0 and 1.'], answer: '0.40' }
          ],
          [
            MC('easy', 'Which mixture shows the Tyndall effect?', ['A) Salt water', 'B) Colloid', 'C) True solution', 'D) Pure water'], 'B) Colloid', 'Colloidal particles scatter light, producing a visible beam.'),
            H('medium', 'A solute travels 4.5 cm and the solvent travels 9.0 cm. Find R_f.', '0.50', 'R_f = 4.5 / 9.0 = 0.50.'),
            SA('medium', 'Why can filtration separate sand from water but not salt from water?', 'Sand is insoluble and trapped by the filter, while dissolved salt passes through with the water.', 'Filtration separates insoluble solids from liquids.'),
            SA('hard', 'How does distillation separate two liquids with different boiling points?', 'The lower-boiling component vaporizes first and is condensed and collected separately.', 'Boiling point differences enable separation.'),
            MC('hard', 'An alloy such as brass is best classified as:', ['A) A compound', 'B) A heterogeneous mixture', 'C) A homogeneous mixture', 'D) An element'], 'C) A homogeneous mixture', 'Brass has uniform composition but variable ratio of copper and zinc.')
          ],
          ['chem-hon-chromatography']
        ),
        S('Intensive vs. Extensive Properties & Chemical Evidence',
          [
            'Extensive properties such as mass and volume depend on the amount of substance present.',
            'Intensive properties such as density, melting point, boiling point, and specific heat are independent of amount.',
            'Density is intensive because both mass and volume scale together when the sample size changes.',
            'Chemical evidence of a reaction includes color change, precipitate formation, gas evolution, and temperature change.',
            'Physical changes alter form but not composition; chemical changes produce new substances.'
          ],
          [
            ['Extensive property', 'A property that depends on the amount of substance.'],
            ['Intensive property', 'A property independent of the amount of substance.'],
            ['Density', 'Mass per unit volume; an intensive property.'],
            ['Specific heat', 'Heat needed to raise 1 g of a substance by 1 degree C.'],
            ['Precipitate', 'An insoluble solid formed in a solution during a reaction.']
          ],
          [
            ['Density (intensive)', 'D = m/V', String.raw`D = \dfrac{m}{V}`, 'm = mass, V = volume', 'ratio stays constant when sample size changes'],
            ['Specific Heat (intensive)', 'q = m c Delta T', String.raw`q = m c \Delta T`, 'q = heat, m = mass, c = specific heat, Delta T = temperature change', 'intensive property c determines heat needed']
          ],
          [
            { title: 'Intensive Property Check', prompt: 'A 10.0 g sample of copper has density 8.96 g/cm^3. Predict the density of a 20.0 g sample of the same copper.', steps: ['Given: density is intensive.', 'Formula: density does not depend on amount.', 'Substitute: same material, same density.', 'Solve with units: 8.96 g/cm^3.', 'Sanity check: doubling the sample doubles both mass and volume, so density is unchanged.'], answer: '8.96 g/cm^3' }
          ],
          [
            MC('easy', 'Which property is extensive?', ['A) Density', 'B) Melting point', 'C) Mass', 'D) Boiling point'], 'C) Mass', 'Mass depends on how much substance is present.'),
            H('medium', 'A 50.0 g sample has volume 25.0 cm^3. Find the density.', '2.00 g/cm^3', 'D = m/V = 50.0/25.0 = 2.00 g/cm^3.'),
            H('medium', 'How much heat is needed to raise 10.0 g of water (c = 4.18 J/g degrees C) by 5.0 degrees C?', '209 J', 'q = m c Delta T = 10.0 x 4.18 x 5.0 = 209 J.'),
            SA('hard', 'Why is density intensive even though it is calculated from mass and volume?', 'Both mass and volume are extensive and scale together, so their ratio is constant for a given material.', 'Ratio of two extensive properties can be intensive.'),
            MC('hard', 'Which observation is chemical evidence of a reaction?', ['A) Ice melting', 'B) Salt dissolving', 'C) A precipitate forming', 'D) Water boiling'], 'C) A precipitate forming', 'A precipitate is a new substance, indicating a chemical change.')
          ],
          []
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Atomic Structure & Quantum Theory',
    summary: 'Explore subatomic particles, isotopes, mass spectrometry, light, quantum mechanics, and electron configurations.',
    chapters: [
      C('Atomic Structure, Isotopes & Mass Spectrometry', [
        S('Subatomic Particles, Nuclear Notation & Ions',
          [
            'The atomic theory evolved from Dalton to Thomson, Rutherford, Millikan, and Chadwick.',
            'Atomic number Z equals the number of protons; mass number A equals protons plus neutrons.',
            'Neutrons are found by subtracting Z from A; ions form when atoms gain or lose electrons.',
            'Cations have fewer electrons than protons; anions have more electrons than protons.',
            'Nuclear notation writes the mass number as a superscript and the atomic number as a subscript before the element symbol.'
          ],
          [
            ['Atomic number (Z)', 'Number of protons in an atom.'],
            ['Mass number (A)', 'Total number of protons and neutrons.'],
            ['Neutron', 'Neutral subatomic particle in the nucleus.'],
            ['Cation', 'Positively charged ion formed by losing electrons.'],
            ['Anion', 'Negatively charged ion formed by gaining electrons.'],
            ['Nuclear notation', 'Symbol showing mass number and atomic number beside the element symbol.'],
            ['Ground state', 'Lowest-energy arrangement of electrons in an atom.'],
            ['Excited state', 'Higher-energy arrangement reached when an electron absorbs energy.']
          ],
          [
            ['Mass number', 'A = p+ + n0', String.raw`A = p^+ + n^0`, 'p+ = protons, n0 = neutrons', 'protons plus neutrons'],
            ['Neutrons', 'n0 = A - Z', String.raw`n^0 = A - Z`, 'A = mass number, Z = atomic number', 'subtract protons from mass number'],
            ['Ion charge', 'Charge = p+ - e-', String.raw`\text{Charge} = p^+ - e^-`, 'p+ = protons, e- = electrons', 'protons minus electrons']
          ],
          [
            { title: 'Nuclear Notation', prompt: 'An atom has 17 protons and 18 neutrons. Find Z, A, and the charge if it gains one electron.', steps: ['Given: p+ = 17, n0 = 18.', 'Formula: Z = p+ = 17; A = p+ + n0 = 17 + 18 = 35.', 'Formula: Charge = p+ - e- = 17 - 18 = -1.', 'Solve with units: Z = 17, A = 35, charge = -1.', 'Sanity check: gaining an electron makes a -1 anion.'], answer: 'Z = 17, A = 35, charge = -1' }
          ],
          [
            MC('easy', 'Which particle determines the identity of an element?', ['A) Neutron', 'B) Proton', 'C) Electron', 'D) Nucleus'], 'B) Proton', 'The number of protons defines the atomic number and the element.'),
            H('medium', 'Find the number of neutrons in Fe-56 (Z = 26).', '30 neutrons', 'n0 = A - Z = 56 - 26 = 30.'),
            H('medium', 'A neutral atom has 11 protons. How many electrons does it have?', '11 electrons', 'Neutral means protons equal electrons, so 11 electrons.'),
            SA('hard', 'How did Rutherford change the atomic model?', 'He showed that atoms have a small, dense, positive nucleus surrounded by mostly empty space.', 'The gold foil experiment revealed the nucleus.'),
            MC('hard', 'An ion with 20 protons and 18 electrons has charge:', ['A) -2', 'B) 0', 'C) +2', 'D) +18'], 'C) +2', 'Charge = 20 - 18 = +2.')
          ],
          []
        ),
        S('Isotopes, Average Atomic Mass & Mass Spectrometry',
          [
            'Isotopes are atoms of the same element with different numbers of neutrons and therefore different mass numbers.',
            'Average atomic mass is the weighted average of isotope masses using their fractional abundances.',
            'Mass spectrometry separates ions by mass-to-charge ratio and reports relative abundance as peak heights.',
            'The most abundant isotope produces the tallest peak, but the average mass need not equal any single isotope mass.',
            'Convert percent abundances to fractions by dividing by 100 before using the weighted-average formula.'
          ],
          [
            ['Isotope', 'Atoms of the same element with different numbers of neutrons.'],
            ['Average atomic mass', 'Weighted average of isotope masses.'],
            ['Mass spectrometry', 'Technique that separates ions by mass-to-charge ratio.'],
            ['Relative abundance', 'Percent or fraction of each isotope present.'],
            ['Fractional abundance', 'Abundance expressed as a decimal fraction.'],
            ['Atomic mass unit (amu)', 'Unit of mass equal to one-twelfth the mass of a carbon-12 atom.'],
            ['Nuclide', 'A specific atom with a given number of protons and neutrons.'],
            ['Law of Multiple Proportions', 'When two elements form more than one compound, their mass ratios form small whole-number ratios.']
          ],
          [
            ['Average Atomic Mass', 'Avg. Atomic Mass = sum(m_i x f_i)', String.raw`\text{Avg. Atomic Mass} = \sum (m_i \times f_i)`, 'm_i = isotope mass, f_i = fractional abundance', 'sum of mass times fraction for each isotope'],
            ['Fraction from Percent', 'f_i = %_i / 100', String.raw`f_i = \%\,_i / 100`, 'f_i = fraction, %_i = percent abundance', 'convert percent to decimal']
          ],
          [
            { title: 'Average Atomic Mass from Spectrum', prompt: 'Chlorine has isotopes Cl-35 (mass 34.97, abundance 75.76%) and Cl-37 (mass 36.97, abundance 24.24%). Find the average atomic mass.', steps: ['Given: m1 = 34.97, f1 = 0.7576; m2 = 36.97, f2 = 0.2424.', 'Formula: Avg. Atomic Mass = sum(m_i x f_i).', 'Substitute: 34.97 x 0.7576 + 36.97 x 0.2424.', 'Solve with units: 26.49 + 8.96 = 35.45 amu.', 'Sanity check: the result lies between 34.97 and 36.97 and is closer to Cl-35.'], answer: '35.45 amu' }
          ],
          [
            MC('easy', 'What does the tallest peak in a mass spectrum represent?', ['A) The rarest isotope', 'B) The most abundant isotope', 'C) The lightest isotope', 'D) The heaviest isotope'], 'B) The most abundant isotope', 'Peak height is proportional to relative abundance.'),
            H('medium', 'An element has isotopes of mass 10.0 (20.0%) and 11.0 (80.0%). Find the average atomic mass.', '10.8 amu', '10.0 x 0.200 + 11.0 x 0.800 = 2.00 + 8.80 = 10.8.'),
            H('medium', 'Convert 37.5% abundance to a fractional abundance.', '0.375', '37.5 / 100 = 0.375.'),
            SA('hard', 'Why is the average atomic mass of chlorine not a whole number?', 'It is a weighted average of two isotopes with different masses and abundances.', 'Weighted averages need not equal any single isotope mass.'),
            MC('hard', 'Mass spectrometry separates ions primarily by:', ['A) Color', 'B) Mass-to-charge ratio', 'C) Boiling point', 'D) Solubility'], 'B) Mass-to-charge ratio', 'Ions are deflected according to their m/z value.')
          ],
          ['chem-hon-mass-spec']
        )
      ]),
      C('Light, Quantum Mechanics & Electron Configurations', [
        S('Electromagnetic Radiation, Photoelectric Effect & Atomic Spectra',
          [
            'Light is an electromagnetic wave characterized by wavelength, frequency, and speed c = 3.00 x 10^8 m/s.',
            'Photon energy is directly proportional to frequency and inversely proportional to wavelength.',
            'The photoelectric effect shows that light below a threshold frequency cannot eject electrons, supporting particle-like photons.',
            'Atomic spectra are line spectra produced when electrons transition between quantized energy levels.',
            'Energy can be expressed per photon in joules or per mole in kJ/mol using Avogadro number.'
          ],
          [
            ['Wavelength (lambda)', 'Distance between successive wave peaks.'],
            ['Frequency (f)', 'Number of wave cycles per second.'],
            ['Photon', 'A particle-like packet of electromagnetic energy.'],
            ['Photoelectric effect', 'Ejection of electrons from a metal by light.'],
            ['Line spectrum', 'Discrete wavelengths emitted by excited atoms.']
          ],
          [
            ['Speed of light', 'c = lambda f', String.raw`c = \lambda f`, 'c = 3.00 x 10^8 m/s, lambda = wavelength, f = frequency', 'speed equals wavelength times frequency'],
            ['Photon energy', 'E = h f = h c / lambda', String.raw`E = h f = \dfrac{h c}{\lambda}`, 'h = 6.626 x 10^-34 J s, c = 3.00 x 10^8 m/s', 'energy from frequency or wavelength'],
            ['Energy per mole', 'E_mol = E_photon x N_A', String.raw`E_{\text{mol}} = E_{\text{photon}} \times N_A`, 'N_A = 6.022 x 10^23 mol^-1', 'scale photon energy to one mole']
          ],
          [
            { title: 'Photon Energy', prompt: 'Find the energy of a photon with wavelength 500. nm.', steps: ['Given: lambda = 500. nm = 5.00 x 10^-7 m.', 'Formula: E = h c / lambda.', 'Substitute: (6.626 x 10^-34)(3.00 x 10^8)/(5.00 x 10^-7).', 'Solve with units: 3.98 x 10^-19 J.', 'Sanity check: visible-light photons have energies near 10^-19 J.'], answer: '3.98 x 10^-19 J' }
          ],
          [
            MC('easy', 'Which color of visible light has the highest photon energy?', ['A) Red', 'B) Green', 'C) Blue', 'D) Yellow'], 'C) Blue', 'Blue light has shorter wavelength and higher frequency and energy.'),
            H('medium', 'Find the frequency of light with wavelength 600. nm.', '5.00 x 10^14 Hz', 'f = c/lambda = 3.00 x 10^8 / 6.00 x 10^-7 = 5.00 x 10^14 Hz.'),
            H('medium', 'Convert 3.98 x 10^-19 J per photon to kJ/mol.', '240 kJ/mol', '3.98 x 10^-19 x 6.022 x 10^23 = 2.40 x 10^5 J/mol = 240 kJ/mol.'),
            SA('hard', 'Why does the photoelectric effect support the particle nature of light?', 'Electrons are ejected only when individual photons have enough energy, not when light intensity is high but frequency is low.', 'Energy is quantized into photons.'),
            MC('hard', 'A line spectrum is produced when electrons:', ['A) Move continuously', 'B) Transition between quantized energy levels', 'C) Leave the nucleus', 'D) Stop moving'], 'B) Transition between quantized energy levels', 'Discrete transitions give discrete wavelengths.')
          ],
          ['chem-hon-em-spectrum']
        ),
        S('Orbitals, Quantum Numbers & Aufbau Diagrams',
          [
            'Atomic orbitals are regions of space where electrons can be found; s orbitals are spherical and p orbitals are dumbbell-shaped.',
            'The principal quantum number n determines shell size and energy; azimuthal quantum number l determines orbital shape.',
            'The Pauli Exclusion Principle allows at most two electrons per orbital with opposite spins.',
            'Hund rule fills degenerate orbitals singly before pairing, minimizing electron-electron repulsion.',
            'Aufbau order fills orbitals by increasing energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, and so on; copper and chromium show exceptions.'
          ],
          [
            ['Orbital', 'A region of space that can hold up to two electrons.'],
            ['Aufbau principle', 'Electrons fill the lowest-energy orbitals first.'],
            ['Pauli Exclusion Principle', 'No two electrons in an atom share all four quantum numbers.'],
            ['Hund rule', 'Electrons occupy degenerate orbitals singly before pairing.'],
            ['Noble-gas shorthand', 'Electron configuration written using the nearest noble gas core.']
          ],
          [
            ['Max electrons per shell', 'Max e- = 2n^2', String.raw`\text{Max } e^- \text{ per shell} = 2n^2`, 'n = principal quantum number', 'maximum electrons in a shell'],
            ['Noble-gas shorthand', '[core] valence electrons', String.raw`[\text{core}] \text{ valence electrons}`, 'core = nearest noble gas', 'compact electron configuration']
          ],
          [
            { title: 'Electron Configuration', prompt: 'Write the full and noble-gas shorthand configurations for iron (Z = 26).', steps: ['Given: 26 electrons.', 'Formula: follow Aufbau order 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6.', 'Full: 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6.', 'Noble-gas shorthand: [Ar] 4s^2 3d^6.', 'Sanity check: the configuration accounts for 26 electrons.'], answer: '[Ar] 4s^2 3d^6' }
          ],
          [
            MC('easy', 'What is the maximum number of electrons in the n = 3 shell?', ['A) 6', 'B) 8', 'C) 18', 'D) 32'], 'C) 18', '2n^2 = 2 x 9 = 18.'),
            H('medium', 'How many electrons can the 3d subshell hold?', '10 electrons', 'A d subshell has 5 orbitals x 2 electrons = 10.'),
            SA('medium', 'State Hund rule in your own words.', 'Electrons spread out among equal-energy orbitals before pairing up.', 'This minimizes repulsion.'),
            SA('hard', 'Why is copper an exception to the Aufbau order?', 'A filled 3d subshell is especially stable, so copper is [Ar] 4s¹ 3d¹⁰ instead of [Ar] 4s² 3d⁹.', 'Exceptions occur for extra stability.'),
            MC('hard', 'Which orbital shape is described as dumbbell?', ['A) s', 'B) p', 'C) d', 'D) f'], 'B) p', 'p orbitals have two lobes along an axis.')
          ],
          ['chem-hon-orbitals']
        )
      ])
    ]
  },
  {
    title: 'Unit 3: Periodic Trends & Chemical Bonding',
    summary: 'Explain periodic trends using effective nuclear charge and study ionic, covalent, and metallic bonding.',
    chapters: [
      C('Periodic Trends & Effective Nuclear Charge', [
        S('Shielding & Effective Nuclear Charge (Z_eff)',
          [
            'Effective nuclear charge is the net positive charge experienced by a valence electron after shielding by core electrons.',
            'Across a period, Z_eff increases because protons are added while shielding stays nearly constant.',
            'Down a group, Z_eff increases only slightly because added shells increase shielding.',
            'Coulomb attraction between nucleus and valence electrons strengthens as Z_eff rises and distance shrinks.',
            'Trends in radius, ionization energy, and electronegativity follow from Z_eff and atomic radius.'
          ],
          [
            ['Effective nuclear charge (Z_eff)', 'Net positive charge felt by a valence electron.'],
            ['Shielding (S)', 'Reduction of nuclear charge by inner electrons.'],
            ['Core electrons', 'Inner-shell electrons that shield valence electrons.'],
            ['Valence electrons', 'Outermost electrons involved in bonding.'],
            ['Coulomb attraction', 'Electrostatic attraction between opposite charges.']
          ],
          [
            ['Effective Nuclear Charge', 'Z_eff approx Z - S', String.raw`Z_{\text{eff}} \approx Z - S`, 'Z = atomic number, S = shielding/core electrons', 'subtract shielding from atomic number'],
            ['Coulomb Force', 'F_e = k |q1 q2| / r^2', String.raw`F_e = k\dfrac{|q_1 q_2|}{r^2}`, 'q1, q2 = charges, r = distance', 'attraction between nucleus and valence electrons']
          ],
          [
            { title: 'Z_eff Estimate', prompt: 'Estimate Z_eff for a valence electron in sodium (Z = 11) if 10 core electrons shield it.', steps: ['Given: Z = 11, S = 10.', 'Formula: Z_eff approx Z - S.', 'Substitute: 11 - 10.', 'Solve with units: Z_eff approx 1.', 'Sanity check: sodium has one valence electron loosely held, consistent with low Z_eff.'], answer: 'Z_eff approx 1' }
          ],
          [
            MC('easy', 'What is shielding in an atom?', ['A) Repulsion between valence electrons', 'B) Blocking of nuclear charge by inner electrons', 'C) Loss of protons', 'D) Gain of neutrons'], 'B) Blocking of nuclear charge by inner electrons', 'Core electrons reduce the nuclear charge felt by valence electrons.'),
            H('medium', 'Estimate Z_eff for chlorine (Z = 17) with 10 core electrons.', '7', 'Z_eff = 17 - 10 = 7.'),
            SA('medium', 'Why does Z_eff increase across a period?', 'Protons are added while shielding from the same shell stays nearly constant.', 'More protons with similar shielding increases net charge.'),
            SA('hard', 'How does Coulomb law explain why valence electrons are held more tightly as Z_eff increases?', 'A larger effective charge at a similar distance gives a stronger attractive force.', 'F depends on charge and distance.'),
            MC('hard', 'Which factor most directly increases atomic radius down a group?', ['A) Increasing Z_eff', 'B) Adding electron shells', 'C) Decreasing shielding', 'D) Increasing electronegativity'], 'B) Adding electron shells', 'Additional shells place valence electrons farther from the nucleus.')
          ],
          ['chem-hon-zeff-shielding']
        ),
        S('Atomic/Ionic Radius, Ionization Energy & Electronegativity',
          [
            'Atomic radius decreases across a period and increases down a group due to Z_eff and added shells.',
            'Cations are smaller than their parent atoms; anions are larger because added electrons increase repulsion.',
            'Ionization energy generally increases across a period and decreases down a group.',
            'Successive ionization energies show a large jump when a core electron is removed after valence electrons are gone.',
            'Electronegativity measures an atom ability to attract shared electrons in a bond.'
          ],
          [
            ['Atomic radius', 'Half the distance between nuclei of bonded atoms.'],
            ['Ionic radius', 'Size of an ion in a crystal lattice.'],
            ['Ionization energy', 'Energy required to remove an electron from a gaseous atom.'],
            ['Successive ionization energy', 'Energy to remove a second, third, etc. electron.'],
            ['Electronegativity', 'Ability of an atom to attract bonding electrons.']
          ],
          [
            ['Radius vs Z_eff', 'r proportional to 1/Z_eff', String.raw`r \propto \dfrac{1}{Z_{\text{eff}}}`, 'r = radius, Z_eff = effective nuclear charge', 'radius shrinks as effective charge grows'],
            ['IE vs Z_eff', 'IE proportional to Z_eff / r', String.raw`IE \propto \dfrac{Z_{\text{eff}}}{r}`, 'IE = ionization energy, r = radius', 'higher charge and smaller radius raise IE']
          ],
          [
            { title: 'Successive Ionization Jump', prompt: 'Magnesium has first three ionization energies 738, 1451, and 7733 kJ/mol. Explain where the large jump occurs.', steps: ['Given: IE1 = 738, IE2 = 1451, IE3 = 7733 kJ/mol.', 'Compare increases: IE2/IE1 ~ 2, IE3/IE2 ~ 5.3.', 'The large jump occurs between IE2 and IE3.', 'This indicates the first two electrons are valence electrons and the third is a core electron.', 'Sanity check: Mg has two valence electrons, matching the jump after two removals.'], answer: 'The large jump is between IE2 and IE3.' }
          ],
          [
            MC('easy', 'Which has the larger radius: Na or Cl?', ['A) Na', 'B) Cl', 'C) They are equal', 'D) Cannot tell'], 'A) Na', 'Sodium is farther left in the same period, so its radius is larger.'),
            H('medium', 'Which ion is smaller: Na+ or Na?', 'Na+', 'Removing an electron reduces electron-electron repulsion and leaves the same nuclear charge, shrinking the ion.'),
            SA('medium', 'Why does ionization energy increase across a period?', 'Z_eff increases and radius decreases, so electrons are held more tightly.', 'Stronger attraction requires more energy to remove an electron.'),
            SA('hard', 'What does a large jump in successive ionization energies reveal?', 'It reveals that a core electron is being removed after all valence electrons are gone.', 'Core electrons are much harder to remove.'),
            MC('hard', 'Fluorine has the highest electronegativity because it:', ['A) Has the most protons', 'B) Is smallest with high Z_eff', 'C) Has the most neutrons', 'D) Is a metal'], 'B) Is smallest with high Z_eff', 'Small radius and high effective charge maximize attraction for bonding electrons.')
          ],
          ['chem-hon-ie-graph']
        )
      ]),
      C('Ionic, Covalent & Metallic Bonding', [
        S('Ionic Lattice Energy & Coulombic Strength',
          [
            'Ionic compounds form crystal lattices held together by electrostatic attraction between cations and anions.',
            'Lattice energy increases with ion charge magnitude and decreases with ionic radius.',
            'Compounds with higher lattice energy, such as MgO, have higher melting points than NaCl.',
            'Metallic bonding is described as a sea of delocalized electrons surrounding positive metal ions.',
            'Bond type can be predicted from electronegativity difference and element categories.'
          ],
          [
            ['Lattice energy', 'Energy released when gaseous ions form a solid lattice.'],
            ['Coulomb law', 'Force between charges is proportional to charge product and inversely proportional to distance squared.'],
            ['Metallic bonding', 'Bonding from delocalized electrons among metal cations.'],
            ['Sea of electrons', 'Mobile valence electrons shared throughout a metal.'],
            ['Melting point', 'Temperature at which a solid becomes a liquid.']
          ],
          [
            ['Electronegativity Difference', 'Delta EN = |EN_A - EN_B|', String.raw`\Delta \text{EN} = |\text{EN}_A - \text{EN}_B|`, 'EN_A, EN_B = electronegativities', 'absolute difference predicts bond polarity'],
            ['Lattice Energy Trend', 'E_lattice proportional to q1 q2 / r', String.raw`E_{\text{lattice}} \propto \dfrac{q_1 q_2}{r}`, 'q1, q2 = ion charges, r = ionic distance', 'higher charge and smaller radius raise lattice energy']
          ],
          [
            { title: 'Lattice Energy Comparison', prompt: 'Explain why MgO has a much higher melting point than NaCl using lattice energy.', steps: ['Given: MgO has Mg^2+ and O^2-; NaCl has Na+ and Cl-.', 'Formula: E_lattice proportional to q1 q2 / r.', 'Substitute: MgO charge product = 4; NaCl charge product = 1.', 'Compare: MgO also has smaller ions, so r is smaller.', 'Conclusion: MgO has much larger lattice energy and melting point.', 'Sanity check: MgO melts near 2852 C, NaCl near 801 C.'], answer: 'MgO has higher lattice energy due to greater charges and smaller ions.' }
          ],
          [
            MC('easy', 'Which compound should have the highest lattice energy?', ['A) NaCl', 'B) MgO', 'C) KCl', 'D) LiF'], 'B) MgO', 'MgO has the largest charge product and small ions.'),
            H('medium', 'If EN of H is 2.1 and EN of Cl is 3.0, find Delta EN.', '0.9', '|2.1 - 3.0| = 0.9.'),
            SA('medium', 'Why do metals conduct electricity in the solid state?', 'Delocalized electrons in the sea of electrons can move freely and carry charge.', 'Mobile electrons enable conduction.'),
            SA('hard', 'Why is metallic bonding non-directional?', 'The sea of electrons surrounds cations in all directions, so bonds are not tied to specific atom pairs.', 'Delocalization allows malleability.'),
            MC('hard', 'A large electronegativity difference between a metal and nonmetal suggests:', ['A) Nonpolar covalent bond', 'B) Ionic bond', 'C) Metallic bond', 'D) Hydrogen bond'], 'B) Ionic bond', 'Large Delta EN leads to electron transfer.')
          ],
          ['chem-hon-lattice-energy']
        ),
        S('Naming Ionic, Covalent & Acidic Compounds',
          [
            'Ionic compounds are named cation then anion; transition metals use Roman numerals for their charge.',
            'Polyatomic ions keep their names, such as sulfate, nitrate, and ammonium.',
            'Covalent compounds use Greek prefixes to indicate atom counts.',
            'Binary acids are named hydro-___-ic acid; oxyacids use -ate to -ic and -ite to -ous.',
            'Charge balance requires that total positive charge equals total negative charge in a neutral compound.'
          ],
          [
            ['Binary ionic compound', 'Compound of two elements, usually metal and nonmetal.'],
            ['Polyatomic ion', 'A charged group of covalently bonded atoms.'],
            ['Stock system', 'Roman numeral indicating metal charge.'],
            ['Binary acid', 'Acid containing hydrogen and one other element.'],
            ['Oxyacid', 'Acid containing hydrogen, oxygen, and another element.'],
            ['Diatomic molecule', 'Molecule made of two bonded atoms.'],
            ['Binary compound', 'Compound made of exactly two different elements.'],
            ['Ternary compound', 'Compound made of three different elements.']
          ],
          [
            ['Charge Balance', 'sum(cation charges) + sum(anion charges) = 0', String.raw`\sum (\text{cation charges}) + \sum (\text{anion charges}) = 0`, 'charges in units of elementary charge', 'total charge must be zero'],
            ['Oxidation Sum', 'sum of oxidation numbers = 0', String.raw`\sum \text{oxidation numbers} = 0`, 'oxidation numbers in a neutral compound', 'oxidation states balance to zero']
          ],
          [
            { title: 'Name and Formula', prompt: 'Name Fe2(SO4)3 and verify charge balance.', steps: ['Given: Fe and SO4^2-.', 'Iron must be +3 to balance 3 x (-2) = -6, so two Fe^3+ give +6.', 'Formula: sum charges = 2(+3) + 3(-2) = 0.', 'Name: iron(III) sulfate.', 'Sanity check: total charge is zero.'], answer: 'iron(III) sulfate' }
          ],
          [
            MC('easy', 'What is the correct name for N2O5?', ['A) Nitrogen oxide', 'B) Dinitrogen pentoxide', 'C) Nitrogen(V) oxide', 'D) Nitrous oxide'], 'B) Dinitrogen pentoxide', 'Covalent prefixes: di- and penta-.'),
            H('medium', 'What is the formula for copper(II) chloride?', 'CuCl2', 'Cu^2+ needs two Cl^- to balance charge.'),
            SA('medium', 'How is H2SO4 named as an acid?', 'Sulfuric acid.', 'The -ate ion sulfate becomes -ic acid.'),
            SA('hard', 'How is HCl named as an acid?', 'Hydrochloric acid.', 'Binary acid: hydro- + root + -ic acid.'),
            MC('hard', 'The Roman numeral in iron(III) chloride indicates:', ['A) Number of chlorine atoms', 'B) Charge of iron', 'C) Number of iron atoms', 'D) Oxidation state of chlorine'], 'B) Charge of iron', 'Stock Roman numerals give the metal charge.')
          ],
          []
        )
      ])
    ]
  },
  {
    title: 'Unit 4: Molecular Geometry (VSEPR) & Intermolecular Forces',
    summary: 'Draw Lewis structures, assign formal charge, predict VSEPR shapes, and rank intermolecular forces.',
    chapters: [
      C('Lewis Structures, Formal Charge & VSEPR Theory', [
        S('Lewis Structures, Resonance & Formal Charge',
          [
            'Lewis structures show valence electrons as dots and bonds as shared pairs.',
            'Some molecules have expanded octets (PCl5, SF6) or incomplete octets (BF3).',
            'Resonance structures differ only in electron placement; the actual structure is a hybrid with delocalized bonds.',
            'Formal charge helps choose the best Lewis structure by minimizing charge separation.',
            'Bond order in a resonance hybrid equals total bonding pairs divided by number of resonance positions.'
          ],
          [
            ['Lewis structure', 'Diagram showing valence electrons and bonds.'],
            ['Resonance', 'Multiple valid Lewis structures for one molecule.'],
            ['Formal charge', 'Charge assigned to an atom in a Lewis structure.'],
            ['Expanded octet', 'More than eight valence electrons around an atom.'],
            ['Bond order', 'Number of bonding electron pairs between two atoms.']
          ],
          [
            ['Formal Charge', 'FC = V - N - B/2', String.raw`\text{Formal Charge} = V - N - \dfrac{B}{2}`, 'V = valence e-, N = nonbonding e-, B = bonding e-', 'valence minus nonbonding minus half bonding'],
            ['Bond Order', 'Bond Order = bonding pairs / resonance positions', String.raw`\text{Bond Order} = \dfrac{\text{Total bonding pairs}}{\text{Number of resonance positions}}`, 'bonding pairs, resonance positions', 'average bonding over resonance forms']
          ],
          [
            { title: 'Formal Charge in Ozone', prompt: 'For one resonance form of O3, the central oxygen has 6 valence electrons, 2 nonbonding electrons, and 6 bonding electrons. Find its formal charge.', steps: ['Given: V = 6, N = 2, B = 6.', 'Formula: FC = V - N - B/2.', 'Substitute: 6 - 2 - 6/2.', 'Solve with units: 6 - 2 - 3 = +1.', 'Sanity check: the central oxygen carries +1 in that resonance form, balanced by a -1 on a terminal oxygen.'], answer: '+1' },
            { title: 'Bond Order in Nitrate', prompt: 'NO3^- has one double bond and two single bonds over three resonance positions. Find the bond order.', steps: ['Given: total bonding pairs = 4 (2+1+1), positions = 3.', 'Formula: Bond Order = total bonding pairs / positions.', 'Substitute: 4 / 3.', 'Solve with units: 1.33.', 'Sanity check: each N-O bond is between single and double.'], answer: '1.33' }
          ],
          [
            MC('easy', 'Which molecule has an expanded octet?', ['A) BF3', 'B) H2O', 'C) SF6', 'D) NH3'], 'C) SF6', 'Sulfur can hold more than eight electrons.'),
            H('medium', 'An atom has V = 5, N = 2, B = 6. Find its formal charge.', '0', 'FC = 5 - 2 - 6/2 = 5 - 2 - 3 = 0.'),
            SA('medium', 'Why are resonance structures not separate molecules?', 'They are different electron arrangements for the same atomic skeleton; the real molecule is a hybrid.', 'Resonance is a model, not an equilibrium.'),
            SA('hard', 'How does formal charge help select the best Lewis structure?', 'The best structure usually has formal charges closest to zero and negative charge on the more electronegative atom.', 'Minimize charge separation.'),
            MC('hard', 'Incomplete octets are common for:', ['A) Carbon', 'B) Boron', 'C) Oxygen', 'D) Nitrogen'], 'B) Boron', 'BF3 has only six valence electrons around boron.')
          ],
          ['chem-hon-resonance']
        ),
        S('VSEPR Molecular Geometry, Bond Angles & Hybridization',
          [
            'VSEPR theory predicts molecular shape from the number of electron domains around a central atom.',
            'Electron domains include bonding pairs and lone pairs; lone pairs repel more strongly than bonding pairs.',
            'Common shapes include linear (180), trigonal planar (120), tetrahedral (109.5), trigonal pyramidal (107), and bent (104.5).',
            'Hybridization matches steric number: sp for 2 domains, sp2 for 3, sp3 for 4, sp3d for 5, sp3d2 for 6.',
            'Trigonal bipyramidal and octahedral geometries arise from five and six electron domains.'
          ],
          [
            ['VSEPR', 'Valence Shell Electron Pair Repulsion theory.'],
            ['Electron domain', 'A bonding pair or lone pair around a central atom.'],
            ['Steric number', 'Number of bonded atoms plus lone pairs on the central atom.'],
            ['Hybridization', 'Mixing of atomic orbitals to form equivalent bonding orbitals.'],
            ['Lone pair', 'A nonbonding pair of valence electrons.'],
            ['Electron geometry', 'Arrangement of all electron domains around a central atom.'],
            ['Molecular geometry', 'Arrangement of atoms only around a central atom.'],
            ['Trigonal bipyramidal', 'Five-domain shape with a three-atom equatorial plane and two axial atoms.'],
            ['Octahedral', 'Six-domain shape with four atoms in a plane and two axial atoms.']
          ],
          [
            ['Steric Number', 'SN = bonded atoms + lone pairs', String.raw`\text{Steric Number} = \text{bonded atoms} + \text{lone pairs}`, 'bonded atoms, lone pairs', 'count electron domains'],
            ['Hybridization from SN', 'SN 2=sp, 3=sp2, 4=sp3', String.raw`\text{SN }2 \rightarrow sp,\ 3 \rightarrow sp^2,\ 4 \rightarrow sp^3`, 'SN = steric number', 'map domains to hybrid orbitals']
          ],
          [
            { title: 'Shape Prediction', prompt: 'Predict the shape, bond angle, and hybridization of NH3.', steps: ['Given: N has 3 bonded H atoms and 1 lone pair.', 'Formula: steric number = 3 + 1 = 4.', 'Four domains give tetrahedral electron geometry.', 'One lone pair makes the molecular shape trigonal pyramidal.', 'Bond angle ~107 degrees; hybridization sp3.', 'Sanity check: ammonia is a known trigonal pyramid.'], answer: 'Trigonal pyramidal, ~107 degrees, sp3' }
          ],
          [
            MC('easy', 'What is the bond angle in a tetrahedral molecule?', ['A) 90 degrees', 'B) 109.5 degrees', 'C) 120 degrees', 'D) 180 degrees'], 'B) 109.5 degrees', 'Tetrahedral geometry has 109.5 degree angles.'),
            H('medium', 'A central atom has 2 bonded atoms and 0 lone pairs. What is the steric number?', '2', 'SN = 2 + 0 = 2.'),
            SA('medium', 'Why does a lone pair reduce the bond angle in water compared with methane?', 'Lone pairs repel bonding pairs more strongly, compressing the H-O-H angle to about 104.5 degrees.', 'Lone pair-bond pair repulsion exceeds bond pair-bond pair repulsion.'),
            SA('hard', 'What is the difference between electron geometry and molecular geometry?', 'Electron geometry includes lone pairs; molecular geometry describes only atom positions.', 'Lone pairs affect shape but are not atoms.'),
            MC('hard', 'Which hybridization corresponds to steric number 5?', ['A) sp3', 'B) sp3d', 'C) sp2', 'D) sp3d2'], 'B) sp3d', 'Five domains require one s, three p, and one d orbital.')
          ],
          ['chem-hon-vsepr']
        )
      ]),
      C('Molecular Polarity & Intermolecular Forces (IMFs)', [
        S('Bond Polarity vs. Molecular Polarity',
          [
            'Bond polarity arises from electronegativity differences between bonded atoms.',
            'A molecule is polar only if it has a net dipole moment; symmetric molecules can be nonpolar despite polar bonds.',
            'CO2 and CCl4 are nonpolar because their dipoles cancel; H2O and NH3 are polar because their dipoles do not cancel.',
            'Molecular polarity affects solubility, boiling point, and interaction with electric fields.',
            'Vector addition of bond dipoles determines the overall molecular dipole.'
          ],
          [
            ['Bond polarity', 'Unequal sharing of electrons in a covalent bond.'],
            ['Dipole moment', 'Measure of charge separation in a molecule.'],
            ['Nonpolar molecule', 'Molecule with no net dipole moment.'],
            ['Polar molecule', 'Molecule with a net dipole moment.'],
            ['Symmetry', 'Spatial arrangement that can cancel bond dipoles.']
          ],
          [
            ['Electronegativity Difference', 'Delta EN = |EN_A - EN_B|', String.raw`\Delta \text{EN} = |\text{EN}_A - \text{EN}_B|`, 'EN_A, EN_B = electronegativities', 'determines bond polarity'],
            ['Net Dipole', 'Vector sum of bond dipoles', String.raw`\vec{\mu}_{\text{net}} = \sum \vec{\mu}_{\text{bond}}`, 'mu = dipole moment', 'cancellation determines molecular polarity']
          ],
          [
            { title: 'Polarity of CO2', prompt: 'Explain why CO2 is nonpolar even though C=O bonds are polar.', steps: ['Given: CO2 is linear with two C=O bonds.', 'Each C=O bond has a dipole pointing toward oxygen.', 'The two bond dipoles are equal and opposite.', 'Formula: net dipole = vector sum = 0.', 'Conclusion: CO2 is nonpolar.', 'Sanity check: CO2 does not dissolve in water well.'], answer: 'CO2 is nonpolar because its bond dipoles cancel.' }
          ],
          [
            MC('easy', 'Which molecule is polar?', ['A) CO2', 'B) CCl4', 'C) H2O', 'D) BF3'], 'C) H2O', 'Water has a bent shape with a net dipole.'),
            H('medium', 'If two bond dipoles of 2.0 D point in opposite directions, what is the net dipole?', '0 D', 'Equal and opposite dipoles cancel.'),
            SA('medium', 'Why is CCl4 nonpolar despite polar C-Cl bonds?', 'Its tetrahedral symmetry causes the four bond dipoles to cancel.', 'Symmetry can cancel polar bonds.'),
            SA('hard', 'How does molecular polarity affect boiling point?', 'Polar molecules generally have stronger intermolecular attractions and higher boiling points.', 'Dipole-dipole forces add to dispersion forces.'),
            MC('hard', 'A molecule with polar bonds but high symmetry is most likely:', ['A) Polar', 'B) Nonpolar', 'C) Ionic', 'D) Metallic'], 'B) Nonpolar', 'Symmetry can cancel individual bond dipoles.')
          ],
          []
        ),
        S('London Dispersion, Dipole-Dipole & Hydrogen Bonding',
          [
            'London dispersion forces arise from temporary dipoles and are present in all molecules.',
            'Dipole-dipole forces occur between polar molecules and are stronger than dispersion forces of similar size.',
            'Hydrogen bonding is an especially strong dipole-dipole interaction when H is bonded to N, O, or F.',
            'IMF strength predicts boiling point, vapor pressure, viscosity, and surface tension.',
            'Stronger intermolecular forces raise boiling point and viscosity but lower vapor pressure.'
          ],
          [
            ['London dispersion force', 'Temporary dipole attraction present in all molecules.'],
            ['Dipole-dipole force', 'Attraction between polar molecules.'],
            ['Hydrogen bond', 'Strong dipole-dipole interaction involving H bonded to N, O, or F.'],
            ['Vapor pressure', 'Pressure of vapor in equilibrium with liquid.'],
            ['Surface tension', 'Energy required to increase liquid surface area.']
          ],
          [
            ['IMF Strength Order', 'London < dipole-dipole < hydrogen bonding', String.raw`\text{London} < \text{dipole-dipole} < \text{hydrogen bonding}`, 'relative strengths', 'rank intermolecular forces'],
            ['Boiling Point Trend', 'BP proportional to IMF strength', String.raw`\text{BP} \propto \text{IMF strength}`, 'BP = boiling point', 'stronger forces raise boiling point']
          ],
          [
            { title: 'Ranking Boiling Points', prompt: 'Rank H2O, H2S, and CH4 by boiling point and explain.', steps: ['Given: H2O has hydrogen bonding; H2S has dipole-dipole; CH4 has only London forces.', 'Formula: boiling point increases with IMF strength.', 'Order: CH4 < H2S < H2O.', 'Sanity check: water has the highest boiling point of the three.'], answer: 'CH4 < H2S < H2O' }
          ],
          [
            MC('easy', 'Which substance has hydrogen bonding?', ['A) CH4', 'B) H2S', 'C) NH3', 'D) CO2'], 'C) NH3', 'Nitrogen is one of N, O, F, so N-H bonds support hydrogen bonding.'),
            H('medium', 'Which has stronger IMFs: CH3OH or CH3OCH3?', 'CH3OH', 'CH3OH has an O-H bond and can hydrogen bond; CH3OCH3 cannot.'),
            SA('medium', 'Why does water have a high surface tension?', 'Strong hydrogen bonding pulls surface molecules inward.', 'Hydrogen bonds create a strong cohesive force.'),
            SA('hard', 'How does IMF strength affect vapor pressure?', 'Stronger IMFs make it harder for molecules to escape the liquid, lowering vapor pressure.', 'Fewer molecules enter the gas phase.'),
            MC('hard', 'London dispersion forces are present in:', ['A) Only nonpolar molecules', 'B) Only polar molecules', 'C) All molecules', 'D) Only ionic compounds'], 'C) All molecules', 'Temporary dipoles exist in every substance.')
          ],
          ['chem-hon-imf']
        )
      ])
    ]
  },
  {
    title: 'Unit 5: Chemical Reactions & Full Stoichiometry',
    summary: 'Balance reactions, write net ionic equations, and perform full mass-to-mass stoichiometry with limiting reactants.',
    chapters: [
      C('Chemical Reactions, Activity Series & Net Ionic Equations', [
        S('Balancing Complex Equations & Combustion Analysis',
          [
            'A balanced equation has equal numbers of each atom on both sides, satisfying conservation of mass.',
            'Combustion of a hydrocarbon CxHy produces CO2 and H2O according to a fixed stoichiometric pattern.',
            'Coefficients represent mole ratios and may be fractional during balancing, then cleared to whole numbers.',
            'The five reaction types are synthesis, decomposition, single replacement, double replacement, and combustion.',
            'Products can be predicted from reactant types and the activity series.'
          ],
          [
            ['Balanced equation', 'Equation with equal atoms on both sides.'],
            ['Combustion', 'Reaction of a substance with oxygen, releasing energy.'],
            ['Hydrocarbon', 'Compound containing only carbon and hydrogen.'],
            ['Synthesis', 'Two or more reactants combine into one product.'],
            ['Decomposition', 'One compound breaks into simpler substances.']
          ],
          [
            ['Hydrocarbon Combustion', 'C_x H_y + (x + y/4) O2 -> x CO2 + (y/2) H2O', String.raw`\text{C}_x\text{H}_y + \left(x + \dfrac{y}{4}\right)\text{O}_2 \rightarrow x\,\text{CO}_2 + \dfrac{y}{2}\,\text{H}_2\text{O}`, 'x, y = atom counts in hydrocarbon', 'balanced combustion pattern'],
            ['Conservation of Mass', 'atoms reactants = atoms products', String.raw`\sum \text{atoms}_{\text{reactants}} = \sum \text{atoms}_{\text{products}}`, 'atom counts', 'mass is conserved']
          ],
          [
            { title: 'Combustion of Propane', prompt: 'Balance the combustion of propane: C3H8 + O2 -> CO2 + H2O.', steps: ['Given: C3H8 + O2 -> CO2 + H2O.', 'Formula: C_xH_y + (x + y/4)O2 -> xCO2 + (y/2)H2O.', 'Substitute x = 3, y = 8: C3H8 + (3 + 8/4)O2 -> 3CO2 + (8/2)H2O.', 'Simplify: C3H8 + 5O2 -> 3CO2 + 4H2O.', 'Sanity check: C 3, H 8, O 10 on both sides.'], answer: 'C3H8 + 5 O2 -> 3 CO2 + 4 H2O' }
          ],
          [
            MC('easy', 'Which reaction type is 2 H2 + O2 -> 2 H2O?', ['A) Decomposition', 'B) Synthesis', 'C) Single replacement', 'D) Combustion'], 'B) Synthesis', 'Two reactants combine into one product.'),
            H('medium', 'Balance: CH4 + O2 -> CO2 + H2O.', 'CH4 + 2 O2 -> CO2 + 2 H2O', 'One carbon, four hydrogens, and four oxygens on each side.'),
            SA('medium', 'What does a coefficient in a balanced equation represent?', 'The number of moles of that substance in the reaction.', 'Coefficients give mole ratios.'),
            SA('hard', 'Why can coefficients be fractional during balancing?', 'Fractions can balance atoms temporarily; they are cleared to whole numbers at the end.', 'Mole ratios may be fractional.'),
            MC('hard', 'Which is a single-replacement reaction?', ['A) 2 Na + Cl2 -> 2 NaCl', 'B) Zn + 2 HCl -> ZnCl2 + H2', 'C) AgNO3 + NaCl -> AgCl + NaNO3', 'D) 2 H2O -> 2 H2 + O2'], 'B) Zn + 2 HCl -> ZnCl2 + H2', 'One element replaces another in a compound.')
          ],
          []
        ),
        S('Solubility Rules, Complete & Net Ionic Equations',
          [
            'Solubility rules predict whether ionic compounds dissolve in water or form precipitates.',
            'Strong electrolytes dissociate completely into ions in aqueous solution.',
            'A complete ionic equation shows all dissolved ions; spectator ions appear unchanged on both sides.',
            'The net ionic equation removes spectator ions and shows only the species that change.',
            'The activity series predicts whether a single-replacement reaction will occur.'
          ],
          [
            ['Solubility rules', 'Guidelines predicting whether ionic compounds dissolve.'],
            ['Strong electrolyte', 'Substance that dissociates completely in water.'],
            ['Complete ionic equation', 'Equation showing all dissolved ions.'],
            ['Net ionic equation', 'Equation showing only reacting species.'],
            ['Spectator ion', 'Ion that does not participate in the reaction.'],
            ['Activity series', 'Ranking of metals by reactivity.']
          ],
          [
            ['Charge Balance in Ionic Equations', 'sum ions left = sum ions right', String.raw`\sum \text{charges}_{\text{left}} = \sum \text{charges}_{\text{right}}`, 'charges in elementary units', 'charge is conserved'],
            ['Net Ionic Form', 'reactants -> products without spectators', String.raw`\text{net ionic: reactants} \rightarrow \text{products (no spectators)}`, 'remove unchanged ions', 'shows actual chemical change']
          ],
          [
            { title: 'Net Ionic Equation', prompt: 'Write the net ionic equation for AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq).', steps: ['Given: AgNO3, NaCl, AgCl, NaNO3.', 'Complete ionic: Ag+ + NO3- + Na+ + Cl- -> AgCl(s) + Na+ + NO3-.', 'Cancel Na+ and NO3- spectators.', 'Net ionic: Ag+(aq) + Cl-(aq) -> AgCl(s).', 'Sanity check: charge +1 -1 = 0 on left, 0 on right.'], answer: 'Ag+(aq) + Cl-(aq) -> AgCl(s)' }
          ],
          [
            MC('easy', 'Which ion is a spectator in the reaction above?', ['A) Ag+', 'B) Cl-', 'C) Na+', 'D) None'], 'C) Na+', 'Sodium ions appear unchanged on both sides.'),
            H('medium', 'If a reaction produces a precipitate, what happens to solubility?', 'The product is insoluble or sparingly soluble.', 'Precipitates form when solubility limits are exceeded.'),
            SA('medium', 'Why are strong electrolytes written as ions in complete ionic equations?', 'They dissociate completely, so the actual species in solution are ions.', 'Strong electrolytes are fully dissociated.'),
            SA('hard', 'How does the activity series predict a single-replacement reaction?', 'A more reactive metal can replace a less reactive metal in a compound.', 'Reactivity ranking determines spontaneity.'),
            MC('hard', 'Which compound is generally insoluble in water?', ['A) NaCl', 'B) KNO3', 'C) AgCl', 'D) NH4Cl'], 'C) AgCl', 'Silver chloride is a common insoluble precipitate.')
          ],
          ['chem-hon-net-ionic', 'chem-hon-activity-series']
        )
      ]),
      C('Empirical Formulas, Limiting Reactants & Percent Yield', [
        S('The Mole, Percent Composition, Empirical & Molecular Formulas',
          [
            'The mole connects particle counts to measurable masses using Avogadro number 6.022 x 10^23.',
            'Percent composition is found by dividing the mass of each element in one mole by the molar mass.',
            'Empirical formulas are found by converting percent to mass, mass to moles, and dividing by the smallest mole value.',
            'If mole ratios are not whole numbers, multiply by a small integer to obtain whole subscripts.',
            'The molecular formula is the empirical formula multiplied by a scale factor equal to molar mass divided by empirical mass.'
          ],
          [
            ['Mole (n)', 'Amount of substance; 6.022 x 10^23 particles.'],
            ['Molar mass (M)', 'Mass of one mole in g/mol.'],
            ['Percent composition', 'Mass percent of each element in a compound.'],
            ['Empirical formula', 'Simplest whole-number ratio of atoms.'],
            ['Molecular formula', 'Actual atom counts in a molecule.'],
            ['Scale factor', 'Ratio of molecular mass to empirical mass.']
          ],
          [
            ['Mole Conversions', 'n = m/M; N = n x N_A', String.raw`n = \dfrac{m}{M};\ N = n \times N_A`, 'n = moles, m = mass, M = molar mass, N = particles, N_A = 6.022 x 10^23 mol^-1', 'mass to moles to particles'],
            ['Percent Element', '% Elem = (n_elem x M_elem / M_compound) x 100%', String.raw`\%\text{ Elem} = \dfrac{n_{\text{elem}} \times M_{\text{elem}}}{M_{\text{compound}}} \times 100\%`, 'n_elem = moles of element per mole compound', 'element mass fraction times 100'],
            ['Scale Factor', 'Scale Factor = M_molecular / M_empirical', String.raw`\text{Scale Factor} = \dfrac{M_{\text{molecular}}}{M_{\text{empirical}}}`, 'M = molar masses', 'ratio of molecular to empirical mass']
          ],
          [
            { title: 'Empirical Formula from Percent', prompt: 'A compound is 40.0% C, 6.7% H, and 53.3% O by mass. Find the empirical formula.', steps: ['Given: 40.0 g C, 6.7 g H, 53.3 g O in 100 g sample.', 'Formula: n = m/M.', 'Substitute: C = 40.0/12.0 = 3.33; H = 6.7/1.0 = 6.7; O = 53.3/16.0 = 3.33.', 'Divide by smallest (3.33): C1 H2 O1.', 'Empirical formula: CH2O.', 'Sanity check: ratios are whole numbers.'], answer: 'CH2O' }
          ],
          [
            MC('easy', 'Avogadro number is approximately:', ['A) 6.02 x 10^22', 'B) 6.02 x 10^23', 'C) 6.02 x 10^24', 'D) 6.02 x 10^21'], 'B) 6.02 x 10^23', 'One mole contains 6.022 x 10^23 particles.'),
            H('medium', 'Find moles in 24.0 g of carbon (M = 12.0 g/mol).', '2.00 mol', 'n = m/M = 24.0/12.0 = 2.00 mol.'),
            H('medium', 'Find particles in 0.500 mol of water.', '3.01 x 10^23 particles', 'N = n x N_A = 0.500 x 6.022 x 10^23 = 3.01 x 10^23.'),
            SA('hard', 'What is the difference between empirical and molecular formulas?', 'Empirical gives the simplest ratio; molecular gives actual counts and is a whole multiple of the empirical formula.', 'Molecular = (empirical)_n.'),
            MC('hard', 'If empirical mass is 30 g/mol and molecular mass is 180 g/mol, the scale factor is:', ['A) 2', 'B) 3', 'C) 6', 'D) 9'], 'C) 6', '180/30 = 6.')
          ],
          ['chem-hon-stoich-map']
        ),
        S('Full Mass-to-Mass Stoichiometry, Limiting & Excess Reactants',
          [
            'Mass-to-mass stoichiometry converts grams of one substance to grams of another using mole ratios from the balanced equation.',
            'The limiting reactant is completely consumed and determines the theoretical yield.',
            'The excess reactant remains partially unreacted; its leftover mass can be calculated.',
            'Percent yield compares the actual experimental yield with the theoretical yield.',
            'Always convert to moles before using mole ratios, then convert back to the desired unit.'
          ],
          [
            ['Limiting reactant', 'Reactant completely consumed in a reaction.'],
            ['Excess reactant', 'Reactant remaining after the limiting reactant is used up.'],
            ['Theoretical yield', 'Maximum product possible from the limiting reactant.'],
            ['Actual yield', 'Amount of product actually obtained.'],
            ['Percent yield', 'Ratio of actual yield to theoretical yield times 100%.']
          ],
          [
            ['Excess Remaining', 'Excess Remaining = Initial Mass - Mass Consumed', String.raw`\text{Excess Remaining} = \text{Initial Mass} - \text{Mass Consumed}`, 'masses in grams', 'leftover excess reactant'],
            ['Percent Yield', '% Yield = Actual / Theoretical x 100%', String.raw`\%\text{ Yield} = \dfrac{\text{Actual Yield}}{\text{Theoretical Yield}} \times 100\%`, 'yields in same units', 'efficiency of reaction'],
            ['Mass-to-Mass Bridge', 'g A -> mol A -> mol B -> g B', String.raw`\text{g A} \rightarrow \text{mol A} \rightarrow \text{mol B} \rightarrow \text{g B}`, 'use molar masses and mole ratio', 'full stoichiometry path']
          ],
          [
            { title: 'Limiting Reactant', prompt: 'For 2 H2 + O2 -> 2 H2O, you have 4.0 g H2 and 32.0 g O2. Find the limiting reactant and theoretical yield of water.', steps: ['Given: 4.0 g H2 (M = 2.0), 32.0 g O2 (M = 32.0).', 'Convert: H2 = 2.0 mol; O2 = 1.0 mol.', 'Mole ratio needed: 2 mol H2 per 1 mol O2; available ratio is 2:1, exactly stoichiometric.', 'Both are fully consumed; neither is in excess.', 'Theoretical yield: 2.0 mol H2O = 36.0 g H2O.', 'Sanity check: all reactants used up, so yield is maximum.'], answer: 'Stoichiometric; 36.0 g H2O' },
            { title: 'Percent Yield', prompt: 'Theoretical yield is 36.0 g of water, but only 30.6 g is collected. Find the percent yield.', steps: ['Given: Actual = 30.6 g, Theoretical = 36.0 g.', 'Formula: % Yield = Actual / Theoretical x 100%.', 'Substitute: 30.6 / 36.0 x 100%.', 'Solve with units: 85.0%.', 'Sanity check: actual is less than theoretical, so yield is under 100%.'], answer: '85.0%' }
          ],
          [
            MC('easy', 'Which reactant determines the theoretical yield?', ['A) Excess reactant', 'B) Limiting reactant', 'C) Catalyst', 'D) Product'], 'B) Limiting reactant', 'The limiting reactant is completely consumed and caps the product amount.'),
            H('medium', 'If 10.0 g of excess reactant is initially present and 6.0 g is consumed, how much remains?', '4.0 g', 'Excess remaining = 10.0 - 6.0 = 4.0 g.'),
            H('medium', 'Theoretical yield is 50.0 g and actual yield is 42.5 g. Find percent yield.', '85.0%', '42.5/50.0 x 100% = 85.0%.'),
            SA('hard', 'Why is the limiting reactant not necessarily the reactant with the smallest mass?', 'The limiting reactant depends on mole ratios and molar masses, not just mass.', 'A small mass of a light reactant can be in excess.'),
            MC('hard', 'A percent yield above 100% usually indicates:', ['A) Perfect reaction', 'B) Product not fully dried or impurities', 'C) Limiting reactant error', 'D) Low temperature'], 'B) Product not fully dried or impurities', 'Extra mass from solvent or impurities inflates the actual yield.')
          ],
          ['chem-hon-limiting']
        )
      ])
    ]
  }
];
