// advanced.part1.mjs — Advanced Chemistry Units 1–3 (chapters 1–6).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

const H = (d, p, a, s, t = 'calculation') => ({ d, t, p, a, s });
const MC = (d, p, c, a, s) => ({ d, t: 'multiple_choice', p, c, a, s });
const SA = (d, p, a, s) => ({ d, t: 'short_answer', p, a, s });

export const unitsPart1 = [
  {
    title: 'Unit 1: Measurement, Uncertainty Propagation & Atomic Models',
    summary: 'Propagate uncertainty, run multi-step conversions, separate mixtures, and read mass spectra at Advanced depth.',
    chapters: [
      C('Analytical Measurement & Uncertainty Propagation', [
        S('Significant Figures, Systematic Error & Uncertainty Propagation',
          [
            'Absolute uncertainty adds when quantities are added or subtracted: Δ(A ± B) = ΔA + ΔB.',
            'Fractional (relative) uncertainty adds when quantities are multiplied, divided, or raised to powers.',
            'Systematic error shifts every reading in the same direction; random error scatters readings around the true value.',
            'Report a result with the same decimal place as its absolute uncertainty, then round to the correct significant figures.',
            'Percent error compares an experimental value with an accepted value and reveals bias, not precision.'
          ],
          [
            ['Absolute uncertainty', 'The size of the uncertainty in the same units as the measurement, written as ± value.'],
            ['Fractional uncertainty', 'Absolute uncertainty divided by the measured value; it has no units.'],
            ['Systematic error', 'A consistent bias that shifts all measurements in the same direction.'],
            ['Random error', 'Unpredictable scatter that averages out over repeated trials.'],
            ['Percent error', 'The absolute difference between experimental and accepted values divided by the accepted value, times 100%.'],
            ['Accuracy', 'How close a measured value is to the accepted or true value.'],
            ['Precision', 'How close repeated measurements are to one another.'],
            ['Significant figures', 'The digits in a measurement that carry meaning, including one estimated digit.']
          ],
          [
            ['Uncertainty in Sums/Differences', 'Δ(A ± B) = ΔA + ΔB', String.raw`\Delta(A \pm B) = \Delta A + \Delta B`, 'Add absolute uncertainties when adding or subtracting measurements.'],
            ['Uncertainty in Products/Quotients', 'Δ(AB)/(AB) = ΔA/A + ΔB/B', String.raw`\dfrac{\Delta(AB)}{AB} = \dfrac{\Delta A}{A} + \dfrac{\Delta B}{B}`, 'Add fractional uncertainties when multiplying, dividing, or raising to powers.'],
            ['Percent Error', '% Error = |Exp − Acc|/Acc × 100%', String.raw`\%\text{ Error} = \left|\dfrac{\text{Exp} - \text{Acc}}{\text{Acc}}\right| \times 100\%`, 'Compare an experimental result with the accepted value.']
          ],
          [
            { title: 'Propagate Uncertainty in a Product', prompt: 'A block measures L = 2.00 ± 0.02 cm and W = 3.00 ± 0.03 cm. Find the area and its absolute uncertainty.', steps: ['Given: L = 2.00 cm, ΔL = 0.02 cm; W = 3.00 cm, ΔW = 0.03 cm.', 'Formula: A = LW and ΔA/A = ΔL/L + ΔW/W.', 'Symbolic solve: ΔA = A(ΔL/L + ΔW/W).', 'Substitute: A = 6.00 cm²; ΔA = 6.00(0.02/2.00 + 0.03/3.00) = 6.00(0.01 + 0.01) = 0.12 cm².', 'Solve with units: A = 6.00 ± 0.12 cm².', 'Sanity check: fractional uncertainty 0.02 is about 2%, which matches 0.12/6.00.'], answer: 'A = 6.00 ± 0.12 cm²' },
            { title: 'Percent Error from a Density Trial', prompt: 'A student measures a density of 2.64 g/mL. The accepted value is 2.70 g/mL. Find the percent error.', steps: ['Given: Exp = 2.64 g/mL, Acc = 2.70 g/mL.', 'Formula: % error = |Exp − Acc|/Acc × 100%.', 'Symbolic solve: substitute directly.', 'Substitute: |2.64 − 2.70|/2.70 × 100% = 0.06/2.70 × 100%.', 'Solve with units: 2.22%.', 'Sanity check: the result is small and positive, as expected for a close measurement.'], answer: '2.2% error' }
          ],
          [
            MC('easy', 'When multiplying two measured quantities, how do their uncertainties combine?', ['A) Add absolute uncertainties', 'B) Add fractional uncertainties', 'C) Multiply absolute uncertainties', 'D) Subtract uncertainties'], 'B) Add fractional uncertainties', 'Products and quotients add fractional (relative) uncertainties.'),
            H('medium', 'A mass is 5.00 ± 0.05 g and a volume is 2.00 ± 0.02 mL. Find the density and its absolute uncertainty.', '2.50 ± 0.04 g/mL', 'D = m/V = 2.50 g/mL; ΔD/D = 0.05/5.00 + 0.02/2.00 = 0.02; ΔD = 2.50 × 0.02 = 0.05 g/mL. Using the given values, ΔD ≈ 0.04–0.05 g/mL.'),
            H('hard', 'A length is 10.0 ± 0.1 cm and a width is 4.00 ± 0.04 cm. Find the perimeter and its absolute uncertainty.', '28.0 ± 0.3 cm', 'P = 2(L + W) = 28.0 cm; Δ(L + W) = 0.1 + 0.04 = 0.14 cm; ΔP = 2 × 0.14 = 0.28 ≈ 0.3 cm.'),
            SA('medium', 'Explain the difference between systematic and random error.', 'Systematic error is a consistent bias in one direction that shifts every reading; random error is unpredictable scatter that averages out over repeated trials.', 'Bias vs. scatter.'),
            MC('medium', 'A balance always reads 0.05 g too high. What type of error is this?', ['A) Random error', 'B) Systematic error', 'C) Percent error', 'D) Fractional error'], 'B) Systematic error', 'A consistent one-direction offset is systematic error.')
          ],
          ['chem-adv-uncertainty-prop']
        ),
        S('Multi-Step Dimensional Analysis, Density & Thermal Scales',
          [
            'Dimensional analysis chains conversion factors so that unwanted units cancel and the target unit remains.',
            'Squared and cubed units need squared and cubed conversion factors, such as 1 m³ = 10⁶ cm³.',
            'Density is mass per volume and is often the bridge between a mass measurement and a volume calculation.',
            'Kelvin and Celsius differ by 273.15; Fahrenheit converts to Celsius with a 5/9 slope after subtracting 32.',
            'A calibration curve plots a measured signal against a known concentration and lets you read an unknown value from the best-fit line.'
          ],
          [
            ['Dimensional analysis', 'A method that multiplies by conversion factors so units cancel to give the desired unit.'],
            ['Density', 'Mass per unit volume, D = m/V.'],
            ['Calibration curve', 'A graph of instrument response versus known standard concentrations.'],
            ['Beer-Lambert law preview', 'A linear relation A = εbc between absorbance and concentration.'],
            ['Kelvin scale', 'The absolute temperature scale where K = °C + 273.15.']
          ],
          [
            ['Density', 'D = m/V', String.raw`D = \dfrac{m}{V}`, 'Mass divided by volume.'],
            ['Celsius to Kelvin', 'K = °C + 273.15', String.raw`K = ^\circ\text{C} + 273.15`, 'Add 273.15 to a Celsius temperature.'],
            ['Fahrenheit to Celsius', '°C = (5/9)(°F − 32)', String.raw`^\circ\text{C} = \dfrac{5}{9}(^\circ\text{F} - 32)`, 'Subtract 32, then multiply by 5/9.'],
            ['Mass from Density', 'm = D × V', String.raw`m = D \times V`, 'Mass equals density times volume.'],
            ['Volume from Density', 'V = m ÷ D', String.raw`V = \dfrac{m}{D}`, 'Volume equals mass divided by density.'],
            ['Celsius to Fahrenheit', '°F = (9/5)°C + 32', String.raw`^\circ\text{F} = \dfrac{9}{5}(^\circ\text{C}) + 32`, 'Multiply Celsius by 9/5, then add 32.'],
            ['Uncertainty Range', 'Δx = (x_max − x_min) ÷ 2', String.raw`\Delta x = \dfrac{x_{\max} - x_{\min}}{2}`, 'Half the range of repeated measurements estimates the uncertainty.'],
            ['Percent Uncertainty', '% uncertainty = (Δx ÷ x) × 100%', String.raw`\%\text{ uncertainty} = \dfrac{\Delta x}{x} \times 100\%`, 'Uncertainty divided by the measured value, times 100%.']
          ],
          [
            { title: 'Convert a Density to kg/m³', prompt: 'A metal has a density of 2.70 g/cm³. Convert it to kg/m³.', steps: ['Given: 2.70 g/cm³.', 'Formula: use 1 kg = 1000 g and 1 m³ = 10⁶ cm³.', 'Symbolic solve: D = 2.70 g/cm³ × (1 kg/1000 g) × (10⁶ cm³/1 m³).', 'Substitute: 2.70 × 10⁶/1000 = 2700.', 'Solve with units: 2700 kg/m³.', 'Sanity check: 1 g/cm³ = 1000 kg/m³, so 2.70 g/cm³ is 2700 kg/m³.'], answer: '2700 kg/m³' },
            { title: 'Convert 77 °F to Kelvin', prompt: 'Convert 77 °F to Kelvin.', steps: ['Given: 77 °F.', 'Formula: °C = (5/9)(°F − 32); K = °C + 273.15.', 'Symbolic solve: K = (5/9)(°F − 32) + 273.15.', 'Substitute: °C = (5/9)(45) = 25 °C; K = 25 + 273.15 = 298.15 K.', 'Solve with units: 298.15 K.', 'Sanity check: 77 °F is room temperature, about 298 K.'], answer: '298.15 K' }
          ],
          [
            MC('easy', 'What is the density of a 20.0 g sample with a volume of 4.00 mL?', ['A) 0.200 g/mL', 'B) 5.00 g/mL', 'C) 80.0 g/mL', 'D) 24.0 g/mL'], 'B) 5.00 g/mL', 'D = m/V = 20.0/4.00 = 5.00 g/mL.'),
            H('medium', 'Convert 25.0 °C to °F.', '77.0 °F', '°F = (9/5)(25.0) + 32 = 45.0 + 32 = 77.0 °F.'),
            H('hard', 'A cube has an edge of 2.00 cm. Find its volume in m³.', '8.00 × 10⁻⁶ m³', 'V = (2.00 cm)³ = 8.00 cm³; 1 cm³ = 10⁻⁶ m³, so V = 8.00 × 10⁻⁶ m³.'),
            SA('medium', 'Why must a calibration curve use known standards?', 'Known standards link the instrument signal to known concentrations, so the best-fit line can convert an unknown signal into a concentration.', 'Standards define the signal-concentration relation.'),
            MC('medium', 'Which conversion factor converts cm³ to m³?', ['A) 10⁻²', 'B) 10⁻³', 'C) 10⁻⁶', 'D) 10⁶'], 'C) 10⁻⁶', '1 m = 100 cm, so 1 m³ = 10⁶ cm³ and 1 cm³ = 10⁻⁶ m³.')
          ],
          ['chem-adv-calibration-curve']
        )
      ]),
      C('Mixtures, Separation & Mass Spectrometry', [
        S('Separation Science & Chromatography (R_f)',
          [
            'Fractional distillation separates liquids by boiling point using a fractionating column with many vaporization-condensation cycles.',
            'Chromatography separates components by how strongly they partition between a mobile phase and a stationary phase.',
            'The retention factor R_f compares the distance a solute travels with the distance the solvent travels.',
            'Liquid-liquid extraction uses a separatory funnel and a difference in solubility between two immiscible solvents.',
            'Centrifugation separates particles by density and size under high-speed rotation.'
          ],
          [
            ['Fractional distillation', 'A separation that uses a fractionating column to separate liquids with different boiling points.'],
            ['Chromatography', 'A technique that separates mixture components between a mobile phase and a stationary phase.'],
            ['Retention factor (R_f)', 'The distance a solute travels divided by the distance the solvent travels.'],
            ['Stationary phase', 'The fixed material that the mobile phase moves through.'],
            ['Extraction', 'A separation that moves a solute from one solvent into another immiscible solvent.'],
            ['Mobile phase', 'The fluid that carries solute molecules through the stationary phase in chromatography.'],
            ['Elution', 'The process of washing components through a chromatography column with mobile phase.']
          ],
          [
            ['Retention Factor', 'R_f = d_solute / d_solvent', String.raw`R_f = \dfrac{d_{\text{solute}}}{d_{\text{solvent}}}`, 'Distance traveled by the solute divided by distance traveled by the solvent front.']
          ],
          [
            { title: 'Compute an R_f Value', prompt: 'A solute spot travels 3.2 cm and the solvent front travels 8.0 cm. Find R_f.', steps: ['Given: d_solute = 3.2 cm, d_solvent = 8.0 cm.', 'Formula: R_f = d_solute/d_solvent.', 'Symbolic solve: substitute directly.', 'Substitute: R_f = 3.2/8.0.', 'Solve with units: R_f = 0.40 (no units).', 'Sanity check: R_f must be between 0 and 1; 0.40 is reasonable.'], answer: 'R_f = 0.40' },
            { title: 'Compare Polarity in Chromatography', prompt: 'A nonpolar solvent is the mobile phase. Which dye travels farther: a nonpolar dye or a polar dye?', steps: ['Given: nonpolar mobile phase.', 'Formula: like dissolves like; the mobile phase carries similar-polarity solutes farther.', 'Symbolic solve: nonpolar dye has stronger affinity for the nonpolar mobile phase.', 'Substitute: the nonpolar dye spends more time in the mobile phase.', 'Solve with units: the nonpolar dye travels farther.', 'Sanity check: a larger R_f means the solute moved farther with the solvent.'], answer: 'The nonpolar dye travels farther.' }
          ],
          [
            MC('easy', 'What does R_f measure in chromatography?', ['A) Boiling point', 'B) Relative distance traveled by a solute', 'C) Mass of the sample', 'D) Density of the solvent'], 'B) Relative distance traveled by a solute', 'R_f compares solute distance with solvent distance.'),
            H('medium', 'A solute travels 4.5 cm and the solvent front travels 9.0 cm. Find R_f.', '0.50', 'R_f = 4.5/9.0 = 0.50.'),
            H('hard', 'In a mixture of two dyes, dye A has R_f = 0.80 and dye B has R_f = 0.25. Which dye is more strongly attracted to the stationary phase?', 'Dye B', 'A smaller R_f means the dye spends more time on the stationary phase, so dye B is more strongly attracted to it.'),
            SA('medium', 'Why does fractional distillation separate liquids with close boiling points better than simple distillation?', 'The fractionating column provides many vaporization-condensation cycles, so the vapor becomes richer in the more volatile component before reaching the condenser.', 'Many cycles improve separation.'),
            MC('medium', 'Which technique separates a solid from a liquid by spinning at high speed?', ['A) Filtration', 'B) Centrifugation', 'C) Distillation', 'D) Chromatography'], 'B) Centrifugation', 'Centrifugation uses high-speed rotation to separate by density.')
          ],
          ['chem-adv-distillation']
        ),
        S('Isotopes, Mass Spectrometry & Weighted Averages',
          [
            'Mass number A equals protons plus neutrons; charge equals protons minus electrons.',
            'Mass spectrometry ionizes a sample, separates ions by mass-to-charge ratio, and records relative abundance.',
            'The average atomic mass is the abundance-weighted sum of isotope masses.',
            'High-resolution mass spectra show isotopic clusters that reveal the presence of elements such as Cl and Br.',
            'Molecular fragmentation peaks help identify pieces of an unknown molecule.'
          ],
          [
            ['Mass number (A)', 'The total number of protons and neutrons in a nucleus.'],
            ['Mass-to-charge ratio (m/z)', 'The mass of an ion divided by its charge; the x-axis of a mass spectrum.'],
            ['Relative abundance', 'The proportion of a particular isotope or ion in a sample.'],
            ['Isotopic cluster', 'A group of peaks from isotopes of the same element, such as ³⁵Cl and ³⁷Cl.'],
            ['Base peak', 'The tallest peak in a mass spectrum, set to 100% relative abundance.']
          ],
          [
            ['Mass Number', 'A = p⁺ + n⁰', String.raw`A = p^+ + n^0`, 'Mass number equals protons plus neutrons.'],
            ['Ion Charge', 'Charge = p⁺ − e⁻', String.raw`\text{Charge} = p^+ - e^-`, 'Charge equals protons minus electrons.'],
            ['Average Atomic Mass', 'Avg. mass = Σ(m_i × f_i)', String.raw`\text{Avg. Atomic Mass} = \sum (m_i \times f_i)`, 'Sum each isotope mass times its fractional abundance.']
          ],
          [
            { title: 'Average Atomic Mass from a Spectrum', prompt: 'A spectrum shows ⁶³Cu at 69.2% and ⁶⁵Cu at 30.8%. Find the average atomic mass.', steps: ['Given: m₁ = 63 amu, f₁ = 0.692; m₂ = 65 amu, f₂ = 0.308.', 'Formula: Avg = Σ(m_i × f_i).', 'Symbolic solve: Avg = m₁f₁ + m₂f₂.', 'Substitute: 63(0.692) + 65(0.308) = 43.60 + 20.02.', 'Solve with units: 63.62 amu.', 'Sanity check: the answer lies between 63 and 65 and closer to 63, as expected.'], answer: '63.6 amu' },
            { title: 'Find Protons, Neutrons & Electrons in an Ion', prompt: 'An ion is ²⁴Mg²⁺. Find its protons, neutrons, and electrons.', steps: ['Given: A = 24, Z = 12, charge = +2.', 'Formula: A = p⁺ + n⁰; Charge = p⁺ − e⁻.', 'Symbolic solve: n⁰ = A − p⁺; e⁻ = p⁺ − charge.', 'Substitute: n⁰ = 24 − 12 = 12; e⁻ = 12 − 2 = 10.', 'Solve with units: 12 p⁺, 12 n⁰, 10 e⁻.', 'Sanity check: a 2+ ion has two fewer electrons than protons.'], answer: '12 p⁺, 12 n⁰, 10 e⁻' }
          ],
          [
            MC('easy', 'What does the x-axis of a mass spectrum show?', ['A) Wavelength', 'B) Mass-to-charge ratio', 'C) Temperature', 'D) Bond energy'], 'B) Mass-to-charge ratio', 'Mass spectrometry separates ions by m/z.'),
            H('medium', 'An element has isotopes at m/z 10 (20.0%) and 11 (80.0%). Find its average atomic mass.', '10.8 amu', 'Avg = 10(0.20) + 11(0.80) = 2.0 + 8.8 = 10.8 amu.'),
            H('hard', 'A chlorine spectrum shows peaks at m/z 35 (75.8%) and 37 (24.2%). Find the average atomic mass.', '35.5 amu', 'Avg = 35(0.758) + 37(0.242) = 26.53 + 8.95 = 35.48 ≈ 35.5 amu.'),
            SA('medium', 'Why does a mass spectrum show more than one peak for a pure element?', 'The element has multiple isotopes with different masses, and the spectrum separates them by m/z and records their relative abundances.', 'Isotopes give separate peaks.'),
            MC('medium', 'How many electrons does ³²S²⁻ have?', ['A) 14', 'B) 16', 'C) 18', 'D) 32'], 'C) 18', 'Sulfur has 16 protons; a 2− ion has 16 + 2 = 18 electrons.')
          ],
          ['chem-adv-mass-spec-detail']
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Quantum Theory, PES & Periodic Periodicity',
    summary: 'Use photon energy, quantum numbers, PES spectra, and effective nuclear charge to explain periodic behavior.',
    chapters: [
      C('Light, Quantum Numbers & Electron Configurations', [
        S('Wave-Particle Duality, Rydberg Transitions & Photoelectric Effect',
          [
            'Light has both wave and particle behavior; a photon carries energy E = hf = hc/λ.',
            'The speed of light links wavelength and frequency: c = λf.',
            'Hydrogen emission lines come from electron transitions between energy levels; ΔE = −2.18 × 10⁻¹⁸ J(1/n_f² − 1/n_i²).',
            'The photoelectric effect shows that light ejects electrons only if the photon energy exceeds the work function φ.',
            'The maximum kinetic energy of an ejected electron is KE_max = hf − φ.'
          ],
          [
            ['Photon', 'A quantum of light energy with energy E = hf.'],
            ['Work function (φ)', 'The minimum energy needed to remove an electron from a metal surface.'],
            ['Photoelectric effect', 'The ejection of electrons from a metal when light of sufficient frequency strikes it.'],
            ['Rydberg transition', 'An electron jump between hydrogen energy levels that emits or absorbs a photon.'],
            ['Wave-particle duality', 'The property of light and matter to show both wave and particle behavior.'],
            ['Emission spectrum', 'The set of wavelengths of light emitted when excited atoms fall to lower energy levels.'],
            ['Absorption spectrum', 'The set of wavelengths of light absorbed when atoms move to higher energy levels.']
          ],
          [
            ['Speed of Light', 'c = λf', String.raw`c = \lambda f`, 'Speed of light equals wavelength times frequency.'],
            ['Photon Energy', 'E = hf = hc/λ', String.raw`E = h f = \dfrac{h c}{\lambda}`, 'Energy of a photon from its frequency or wavelength.'],
            ['Hydrogen Transition Energy', 'ΔE = −2.18 × 10⁻¹⁸ J(1/n_f² − 1/n_i²)', String.raw`\Delta E = -2.18 \times 10^{-18}\text{ J}\left(\dfrac{1}{n_f^2} - \dfrac{1}{n_i^2}\right)`, 'Energy change for an electron moving between levels n_i and n_f.'],
            ['Photoelectric Effect', 'KE_max = hf − φ', String.raw`KE_{\max} = h f - \phi`, 'Maximum kinetic energy of an ejected electron.'],
            ['Molar Photon Energy', 'E_mol = E_photon × N_A', String.raw`E_{\text{mol}} = E_{\text{photon}} \times N_A`, 'Energy per mole of photons equals photon energy times Avogadro’s number.'],
            ['Wavelength from Frequency', 'λ = c ÷ f', String.raw`\lambda = \dfrac{c}{f}`, 'Wavelength equals the speed of light divided by frequency.']
          ],
          [
            { title: 'Find the Energy of a Photon', prompt: 'A photon has a wavelength of 500 nm. Find its energy in joules.', steps: ['Given: λ = 500 nm = 5.00 × 10⁻⁷ m; h = 6.626 × 10⁻³⁴ J·s; c = 3.00 × 10⁸ m/s.', 'Formula: E = hc/λ.', 'Symbolic solve: substitute directly.', 'Substitute: E = (6.626 × 10⁻³⁴)(3.00 × 10⁸)/(5.00 × 10⁻⁷).', 'Solve with units: E = 3.98 × 10⁻¹⁹ J.', 'Sanity check: visible photons have energies around 10⁻¹⁹ J.'], answer: '3.98 × 10⁻¹⁹ J' },
            { title: 'Hydrogen Balmer Transition', prompt: 'Find the energy of a photon emitted when an electron falls from n = 3 to n = 2 in hydrogen.', steps: ['Given: n_i = 3, n_f = 2.', 'Formula: ΔE = −2.18 × 10⁻¹⁸ J(1/n_f² − 1/n_i²).', 'Symbolic solve: substitute directly.', 'Substitute: ΔE = −2.18 × 10⁻¹⁸(1/4 − 1/9) = −2.18 × 10⁻¹⁸(0.1389).', 'Solve with units: ΔE = −3.03 × 10⁻¹⁹ J; the emitted photon has 3.03 × 10⁻¹⁹ J.', 'Sanity check: the negative sign means energy is released.'], answer: '3.03 × 10⁻¹⁹ J emitted' }
          ],
          [
            MC('easy', 'Which equation gives photon energy from frequency?', ['A) E = hf', 'B) E = mc²', 'C) E = ½mv²', 'D) E = qV'], 'A) E = hf', 'Photon energy is Planck’s constant times frequency.'),
            H('medium', 'A metal has φ = 3.00 × 10⁻¹⁹ J. Light with photon energy 5.00 × 10⁻¹⁹ J strikes it. Find KE_max.', '2.00 × 10⁻¹⁹ J', 'KE_max = hf − φ = 5.00 × 10⁻¹⁹ − 3.00 × 10⁻¹⁹ = 2.00 × 10⁻¹⁹ J.'),
            H('hard', 'Find the wavelength of a photon with energy 4.00 × 10⁻¹⁹ J.', '4.97 × 10⁻⁷ m (497 nm)', 'λ = hc/E = (6.626 × 10⁻³⁴)(3.00 × 10⁸)/(4.00 × 10⁻¹⁹) = 4.97 × 10⁻⁷ m.'),
            SA('medium', 'Why does the photoelectric effect support the particle model of light?', 'Electrons are ejected only above a threshold frequency, and the kinetic energy depends on frequency, not intensity, which fits photon packets of energy hf.', 'Threshold frequency and KE depend on photon energy.'),
            MC('medium', 'A transition from n = 4 to n = 2 emits light in which series?', ['A) Lyman', 'B) Balmer', 'C) Paschen', 'D) Brackett'], 'B) Balmer', 'Transitions ending at n = 2 form the Balmer series.')
          ],
          ['chem-adv-rydberg-levels']
        ),
        S('Quantum Numbers & Anomalous Configurations',
          [
            'The four quantum numbers n, l, m_l, and m_s describe the energy, shape, orientation, and spin of an electron.',
            'A shell with principal quantum number n holds at most 2n² electrons.',
            'Hund’s rule places electrons singly in degenerate orbitals before pairing, which determines paramagnetism.',
            'Chromium and copper are exceptions because half-filled or filled d subshells are more stable.',
            'Paramagnetic atoms have unpaired electrons; diamagnetic atoms have all electrons paired.'
          ],
          [
            ['Principal quantum number (n)', 'The energy level and size of an orbital; n = 1, 2, 3, …'],
            ['Angular momentum quantum number (l)', 'The orbital shape: l = 0 (s), 1 (p), 2 (d), 3 (f).'],
            ['Magnetic quantum number (m_l)', 'The orientation of an orbital in space.'],
            ['Spin quantum number (m_s)', 'The electron spin, either +½ or −½.'],
            ['Anomalous configuration', 'An electron configuration that breaks the Aufbau order for extra stability, such as Cr and Cu.'],
            ["Hund's rule", 'Electrons fill degenerate orbitals singly with parallel spins before they pair.'],
            ['Pauli exclusion principle', 'No two electrons in an atom can have the same four quantum numbers.'],
            ['Aufbau principle', 'Electrons fill the lowest-energy available orbitals first.'],
            ['Paramagnetic', 'A property of a species with unpaired electrons that is weakly attracted by a magnetic field.'],
            ['Diamagnetic', 'A property of a species with all electrons paired that is weakly repelled by a magnetic field.'],
            ['Degenerate orbitals', 'Orbitals of the same energy within a subshell.']
          ],
          [
            ['Shell Capacity', 'Max e⁻ in shell n = 2n²', String.raw`\text{Max } e^- \text{ in shell } n = 2n^2`, 'A shell with principal quantum number n holds at most 2n² electrons.']
          ],
          [
            { title: 'Count Electrons in a Shell', prompt: 'How many electrons can the n = 3 shell hold at most?', steps: ['Given: n = 3.', 'Formula: max e⁻ = 2n².', 'Symbolic solve: substitute directly.', 'Substitute: 2(3)² = 2(9).', 'Solve with units: 18 electrons.', 'Sanity check: n = 3 holds 3s² 3p⁶ 3d¹⁰ = 18 electrons.'], answer: '18 electrons' },
            { title: 'Write Chromium’s Configuration', prompt: 'Write the electron configuration of chromium (Z = 24).', steps: ['Given: Z = 24.', 'Formula: Aufbau order plus half-filled d stability.', 'Symbolic solve: [Ar] 4s² 3d⁴ would be expected, but one 4s electron moves to 3d.', 'Substitute: [Ar] 4s¹ 3d⁵.', 'Solve with units: [Ar] 4s¹ 3d⁵.', 'Sanity check: 18 + 1 + 5 = 24 electrons.'], answer: '[Ar] 4s¹ 3d⁵' }
          ],
          [
            MC('easy', 'Which quantum number describes orbital shape?', ['A) n', 'B) l', 'C) m_l', 'D) m_s'], 'B) l', 'The angular momentum quantum number l gives the shape.'),
            MC('medium', 'Which element has the configuration [Ar] 4s¹ 3d¹⁰?', ['A) Cr', 'B) Cu', 'C) Zn', 'D) Fe'], 'B) Cu', 'Copper has a filled 3d subshell in its exception configuration.'),
            H('hard', 'How many unpaired electrons does Fe³⁺ have? Fe is [Ar] 4s² 3d⁶.', '5 unpaired electrons', 'Fe³⁺ loses 4s² and one 3d electron, leaving 3d⁵ with 5 unpaired electrons.'),
            SA('medium', 'Why is chromium’s configuration an exception to the Aufbau principle?', 'A half-filled 3d subshell with a 4s¹ electron is lower in energy and more stable than 4s² 3d⁴.', 'Half-filled d stability drives the exception.'),
            MC('medium', 'Is a neutral oxygen atom paramagnetic or diamagnetic?', ['A) Paramagnetic', 'B) Diamagnetic', 'C) Neither', 'D) Both'], 'A) Paramagnetic', 'Oxygen is 1s² 2s² 2p⁴, with two unpaired 2p electrons.')
          ],
          ['chem-adv-quantum-boxes']
        )
      ]),
      C('Photoelectron Spectroscopy (PES) & Periodicity', [
        S('Photoelectron Spectroscopy (PES) Reading',
          [
            'PES ejects electrons with X-rays and measures their binding energy.',
            'Each peak corresponds to a subshell, and peak height is proportional to the number of electrons in that subshell.',
            'Binding energy increases for electrons closer to the nucleus, so core electrons appear on the left of a PES spectrum.',
            'The binding energy of an ejected electron equals the photon energy minus its kinetic energy.',
            'PES spectra give direct evidence for subshells and electron configurations.'
          ],
          [
            ['Photoelectron spectroscopy (PES)', 'A technique that measures electron binding energies by ejecting electrons with X-rays.'],
            ['Binding energy', 'The energy required to remove an electron from an atom; the x-axis of a PES spectrum.'],
            ['Core electron', 'An electron in an inner shell that is tightly bound to the nucleus.'],
            ['Valence electron', 'An electron in the outermost shell that takes part in bonding.'],
            ['Subshell', 'A set of orbitals with the same shape, such as s, p, d, or f.'],
            ['Photoelectron spectrum', 'A spectrum that plots electron count against binding energy for each subshell in a sample.']
          ],
          [
            ['Binding Energy', 'Binding Energy = hf − KE_ejected', String.raw`\text{Binding Energy} = h f - KE_{\text{ejected}}`, 'Photon energy minus the kinetic energy of the ejected electron.']
          ],
          [
            { title: 'Identify an Element from PES', prompt: 'A PES spectrum has peaks with relative heights 2:2:6:2:3. Identify the element.', steps: ['Given: peak heights 2, 2, 6, 2, 3.', 'Formula: total electrons = sum of peak heights.', 'Symbolic solve: 2 + 2 + 6 + 2 + 3.', 'Substitute: 15 electrons.', 'Solve with units: Z = 15, which is phosphorus.', 'Sanity check: 1s² 2s² 2p⁶ 3s² 3p³ matches the peak heights.'], answer: 'Phosphorus (P)' },
            { title: 'Find Binding Energy from Photon and Electron Energy', prompt: 'An X-ray photon of energy 1.50 × 10⁻¹⁵ J ejects an electron with KE = 2.00 × 10⁻¹⁶ J. Find the binding energy.', steps: ['Given: hf = 1.50 × 10⁻¹⁵ J, KE = 2.00 × 10⁻¹⁶ J.', 'Formula: Binding Energy = hf − KE.', 'Symbolic solve: substitute directly.', 'Substitute: 1.50 × 10⁻¹⁵ − 0.20 × 10⁻¹⁵.', 'Solve with units: 1.30 × 10⁻¹⁵ J.', 'Sanity check: binding energy is positive and less than the photon energy.'], answer: '1.30 × 10⁻¹⁵ J' }
          ],
          [
            MC('easy', 'In PES, what does peak height represent?', ['A) Binding energy', 'B) Number of electrons in a subshell', 'C) Atomic mass', 'D) Nuclear charge'], 'B) Number of electrons in a subshell', 'Peak height is proportional to electron count.'),
            MC('medium', 'Which subshell has the highest binding energy?', ['A) 1s', 'B) 2s', 'C) 2p', 'D) 3s'], 'A) 1s', '1s electrons are closest to the nucleus and most tightly bound.'),
            H('hard', 'A PES spectrum has peaks 2:2:6:2:6:1. Which element is this?', 'Potassium (K)', 'Total electrons = 2+2+6+2+6+1 = 19, which is potassium.'),
            SA('medium', 'Why is the 1s peak at the highest binding energy?', '1s electrons are closest to the nucleus and experience the least shielding, so they are most strongly attracted and hardest to remove.', 'Distance and shielding set binding energy.'),
            MC('medium', 'What does the number of PES peaks tell you?', ['A) Number of protons', 'B) Number of occupied subshells', 'C) Number of neutrons', 'D) Number of shells only'], 'B) Number of occupied subshells', 'Each occupied subshell gives one peak.')
          ],
          ['chem-adv-pes-spectrum']
        ),
        S('Effective Nuclear Charge (Z_eff), Ionization Jumps & Electronegativity',
          [
            'Effective nuclear charge Z_eff is the net positive charge valence electrons feel after shielding.',
            'Coulomb’s law shows that attraction grows with charge and falls with the square of distance.',
            'Ionization energy generally rises across a period, but drops at B < Be and O < N because of subshell filling and pairing repulsion.',
            'Successive ionization energies jump sharply when electrons are removed from a new inner shell.',
            'Electronegativity rises across a period and falls down a group as atoms get larger and more shielded.'
          ],
          [
            ['Effective nuclear charge (Z_eff)', 'The net positive charge valence electrons experience after shielding.'],
            ['Shielding', 'The reduction in nuclear attraction caused by inner electrons.'],
            ['Ionization energy', 'The energy needed to remove an electron from a neutral atom or ion.'],
            ['Electronegativity', 'The tendency of an atom to attract shared electrons in a bond.'],
            ['Isoelectronic series', 'A group of ions with the same number of electrons.'],
            ['Isoelectronic', 'A term for atoms or ions that have the same number of electrons.'],
            ['Electron configuration', 'The arrangement of electrons in the orbitals of an atom or ion.'],
            ['Orbital', 'A region of space where an electron is likely to be found.']
          ],
          [
            ['Effective Nuclear Charge', 'Z_eff ≈ Z − S', String.raw`Z_{\text{eff}} \approx Z - S`, 'Z = atomic number, S = shielding from inner electrons.'],
            ['Coulomb Force', 'F_e = k|q₁q₂|/r²', String.raw`F_e = k\dfrac{|q_1 q_2|}{r^2}`, 'Electrostatic force grows with charge and falls with distance squared.']
          ],
          [
            { title: 'Estimate Z_eff for a Valence Electron', prompt: 'For sodium (Z = 11), estimate Z_eff for the 3s electron if the 10 inner electrons shield it completely.', steps: ['Given: Z = 11, S = 10.', 'Formula: Z_eff ≈ Z − S.', 'Symbolic solve: substitute directly.', 'Substitute: 11 − 10.', 'Solve with units: Z_eff ≈ +1.', 'Sanity check: the single valence electron feels about a +1 core, which explains sodium’s low ionization energy.'], answer: 'Z_eff ≈ +1' },
            { title: 'Explain the O < N Anomaly', prompt: 'Why is the first ionization energy of oxygen lower than that of nitrogen?', steps: ['Given: N is 2p³, O is 2p⁴.', 'Formula: paired electrons in the same orbital repel.', 'Symbolic solve: N has a half-filled 2p subshell; O has one paired 2p orbital.', 'Substitute: the paired 2p electrons in O repel, so one is easier to remove.', 'Solve with units: O has lower first IE than N.', 'Sanity check: the anomaly occurs at the start of the paired p electrons.'], answer: 'Paired 2p electrons in oxygen repel, lowering its ionization energy.' }
          ],
          [
            MC('easy', 'Why does atomic radius decrease across a period?', ['A) More shells are added', 'B) Effective nuclear charge increases', 'C) Electrons are removed', 'D) Shielding increases'], 'B) Effective nuclear charge increases', 'More protons in the same shell pull electrons inward.'),
            MC('medium', 'Which has the larger radius, Na⁺ or F⁻?', ['A) Na⁺', 'B) F⁻', 'C) Equal', 'D) Cannot tell'], 'B) F⁻', 'F⁻ has fewer protons than Na⁺ for the same 10 electrons, so it is larger.'),
            H('hard', 'Order these isoelectronic ions by increasing radius: Mg²⁺, Na⁺, F⁻, O²⁻.', 'Mg²⁺ < Na⁺ < F⁻ < O²⁻', 'More protons give smaller radius; O²⁻ has the fewest protons.'),
            SA('medium', 'What is the trend in electronegativity down a group?', 'Electronegativity decreases down a group as atoms get larger and shielding increases.', 'Larger atoms pull shared electrons less strongly.'),
            MC('medium', 'Why is the first ionization energy of boron lower than that of beryllium?', ['A) B has a 2p electron that is higher in energy and more shielded', 'B) B has more protons', 'C) Be has a larger radius', 'D) B has a full shell'], 'A) B has a 2p electron that is higher in energy and more shielded', 'The 2p electron in boron is easier to remove than a 2s electron in beryllium.')
          ],
          ['chem-adv-zeff-trends']
        )
      ])
    ]
  },
  {
    title: 'Unit 3: Bonding, Lattice Energy, Formal Charge & Hybridization',
    summary: 'Quantify ionic bonding, name compounds, evaluate Lewis structures, and predict VSEPR shapes and hybridization.',
    chapters: [
      C('Ionic Lattice Energy, Bond Energy & Naming', [
        S('Coulomb’s Law, Lattice Energy & Born-Haber Concept',
          [
            'Lattice energy is the energy released when gaseous ions form an ionic crystal.',
            'Lattice energy grows with the product of ion charges and falls as internuclear distance grows.',
            'A Born-Haber cycle breaks lattice energy into measurable steps such as sublimation, ionization, and electron affinity.',
            'Electronegativity difference estimates bond polarity and helps classify bonds as ionic, polar covalent, or nonpolar covalent.',
            'Higher lattice energy means a higher melting point and a harder crystal.'
          ],
          [
            ['Lattice energy', 'The energy released when gaseous ions form a crystal lattice.'],
            ['Born-Haber cycle', 'A Hess’s law cycle that relates lattice energy to measurable enthalpy steps.'],
            ['Ionic radius', 'The size of an ion, smaller for cations and larger for anions than the parent atom.'],
            ['Electronegativity difference', 'The absolute difference in electronegativity between two bonded atoms.'],
            ['Coulomb’s law', 'The electrostatic force between charges depends on charge size and distance.']
          ],
          [
            ['Lattice Energy', 'E_lattice ∝ |q₁q₂|/(r₁ + r₂)', String.raw`E_{\text{lattice}} \propto \dfrac{|q_1 q_2|}{r_1 + r_2}`, 'Larger charges and smaller ions increase lattice energy.'],
            ['Electronegativity Difference', 'ΔEN = |EN_A − EN_B|', String.raw`\Delta \text{EN} = |\text{EN}_A - \text{EN}_B|`, 'Difference in electronegativity between two bonded atoms.']
          ],
          [
            { title: 'Rank Lattice Energies', prompt: 'Rank MgO, CaO, and NaCl by lattice energy.', steps: ['Given: MgO (2+/2−), CaO (2+/2−), NaCl (1+/1−).', 'Formula: E_lattice ∝ |q₁q₂|/(r₁ + r₂).', 'Symbolic solve: MgO and CaO have larger charge products than NaCl; Mg²⁺ is smaller than Ca²⁺.', 'Substitute: MgO has the largest charge product and smallest distance.', 'Solve with units: MgO > CaO > NaCl.', 'Sanity check: higher charges and smaller ions strengthen the lattice.'], answer: 'MgO > CaO > NaCl' },
            { title: 'Classify a Bond by ΔEN', prompt: 'Is the C–O bond polar? Use EN: C = 2.5, O = 3.5.', steps: ['Given: EN_C = 2.5, EN_O = 3.5.', 'Formula: ΔEN = |EN_A − EN_B|.', 'Symbolic solve: substitute directly.', 'Substitute: |3.5 − 2.5| = 1.0.', 'Solve with units: ΔEN = 1.0, so the bond is polar covalent.', 'Sanity check: ΔEN > 0.4 means polar covalent.'], answer: 'Polar covalent (ΔEN = 1.0)' }
          ],
          [
            MC('easy', 'Which factor increases lattice energy most?', ['A) Larger ions', 'B) Lower charge', 'C) Higher ion charge', 'D) More shielding'], 'C) Higher ion charge', 'Lattice energy rises with the product of ion charges.'),
            MC('medium', 'Which has the larger ionic radius, Na or Na⁺?', ['A) Na', 'B) Na⁺', 'C) Equal', 'D) Depends on temperature'], 'A) Na', 'Losing an electron reduces electron-electron repulsion and shrinks the ion.'),
            H('hard', 'Why does MgO have a much higher melting point than NaF?', 'MgO has 2+ and 2− ions with smaller radii, so its lattice energy is much higher than NaF with 1+ and 1− ions.', 'Higher charges and smaller ions strengthen the lattice.'),
            SA('medium', 'What is a Born-Haber cycle?', 'A Hess’s law cycle that breaks the formation of an ionic solid into measurable steps, such as sublimation, ionization, and electron affinity, to find lattice energy.', 'A Hess’s law cycle for lattice energy.'),
            MC('medium', 'A bond with ΔEN = 1.7 is best classified as what?', ['A) Nonpolar covalent', 'B) Polar covalent', 'C) Ionic', 'D) Metallic'], 'C) Ionic', 'A difference around 1.7 is generally ionic.')
          ],
          ['chem-adv-born-haber']
        ),
        S('Comprehensive Inorganic & Acid Nomenclature',
          [
            'Ionic names put the cation first and the anion second, with charges balanced to zero.',
            'Transition metals use Stock notation with Roman numerals when more than one charge is possible.',
            'Hydrates include the number of water molecules in the name, such as copper(II) sulfate pentahydrate.',
            'Molecular compounds use Greek prefixes for the number of each atom.',
            'Binary acids use the hydro- prefix and -ic suffix; oxyacids use -ate to -ic and -ite to -ous.'
          ],
          [
            ['Stock notation', 'A Roman numeral in parentheses that shows the charge of a transition metal ion.'],
            ['Hydrate', 'A compound that contains a fixed number of water molecules in its crystal.'],
            ['Binary acid', 'An acid made of hydrogen and one other nonmetal, named with hydro- and -ic.'],
            ['Oxyacid', 'An acid that contains hydrogen, oxygen, and another element.'],
            ['Greek prefix', 'A prefix such as mono-, di-, or tri- that gives the number of atoms in a molecular compound.']
          ],
          [
            ['Charge Balance', 'Σ(cation charges) + Σ(anion charges) = 0', String.raw`\sum (\text{cation charges}) + \sum (\text{anion charges}) = 0`, 'Total positive charge must equal total negative charge in a neutral compound.']
          ],
          [
            { title: 'Name CuSO₄·5H₂O', prompt: 'Name the compound CuSO₄·5H₂O.', steps: ['Given: Cu²⁺ and SO₄²⁻ with 5 H₂O.', 'Formula: Stock notation for Cu²⁺; hydrate prefix for 5 waters.', 'Symbolic solve: copper(II) sulfate plus penta- hydrate.', 'Substitute: copper(II) sulfate pentahydrate.', 'Solve with units: the name is complete.', 'Sanity check: the charges balance 2+ and 2−.'], answer: 'Copper(II) sulfate pentahydrate' },
            { title: 'Write the Formula for Iron(III) Oxide', prompt: 'Write the formula for iron(III) oxide.', steps: ['Given: Fe³⁺ and O²⁻.', 'Formula: charge balance requires the least common multiple of 3 and 2, which is 6.', 'Symbolic solve: 2 Fe³⁺ and 3 O²⁻.', 'Substitute: Fe₂O₃.', 'Solve with units: the formula is Fe₂O₃.', 'Sanity check: 2(3+) + 3(2−) = 0.'], answer: 'Fe₂O₃' }
          ],
          [
            MC('easy', 'What is the name of HCl(aq)?', ['A) Hydrochloric acid', 'B) Chloric acid', 'C) Hypochlorous acid', 'D) Chlorine hydride'], 'A) Hydrochloric acid', 'HCl in water is hydrochloric acid.'),
            MC('medium', 'What is the formula for calcium nitrate?', ['A) CaNO₃', 'B) Ca(NO₃)₂', 'C) Ca₂NO₃', 'D) CaN₂O₆'], 'B) Ca(NO₃)₂', 'Ca²⁺ needs two NO₃⁻ ions to balance charge.'),
            H('hard', 'Name the compound N₂O₄.', 'Dinitrogen tetroxide', 'Two nitrogen atoms use di- and four oxygen atoms use tetra-.'),
            SA('medium', 'Why do transition metals need Stock notation?', 'Many transition metals can form more than one stable ion charge, so a Roman numeral is needed to identify which ion is present.', 'Multiple possible charges need Roman numerals.'),
            MC('medium', 'What is the name of H₂SO₃?', ['A) Sulfuric acid', 'B) Sulfurous acid', 'C) Hydrosulfuric acid', 'D) Sulfate acid'], 'B) Sulfurous acid', 'The -ite suffix in sulfite becomes -ous in the acid name.')
          ],
          ['chem-adv-nomenclature']
        )
      ]),
      C('Lewis Theory, VSEPR, Hybridization & σ/π Bonds', [
        S('Expanded Octets, Formal Charge & Resonance Hybrids',
          [
            'Formal charge = valence electrons − nonbonding electrons − half of bonding electrons.',
            'The best Lewis structure minimizes formal charges and places negative charge on the more electronegative atom.',
            'Period 3 and heavier atoms can expand their octets to reduce formal charge.',
            'Resonance structures differ only in electron placement, and the real molecule is a hybrid.',
            'Bond order in a resonance hybrid is the total bonding pairs divided by the number of bonding domains.'
          ],
          [
            ['Formal charge', 'The charge assigned to an atom in a Lewis structure based on its electrons.'],
            ['Resonance structure', 'One of two or more valid Lewis structures that differ only in electron arrangement.'],
            ['Expanded octet', 'An exception in which a Period 3 or heavier atom has more than eight electrons.'],
            ['Bond order', 'The number of shared electron pairs between two atoms.'],
            ['Resonance hybrid', 'The real structure that is an average of all valid resonance forms.'],
            ['Delocalized electrons', 'Electrons spread across several atoms rather than confined to one bond.']
          ],
          [
            ['Formal Charge', 'FC = V − N − B/2', String.raw`\text{Formal Charge} = V - N - \dfrac{B}{2}`, 'V = valence electrons, N = nonbonding electrons, B = bonding electrons.'],
            ['Bond Order', 'Bond Order = total bonding pairs / bonding domains', String.raw`\text{Bond Order} = \dfrac{\text{Total bonding pairs}}{\text{Number of bonding domains}}`, 'Average bond order across resonance positions.']
          ],
          [
            { title: 'Compute Formal Charge', prompt: 'In a Lewis structure, oxygen has 6 valence electrons, 4 nonbonding electrons, and 4 bonding electrons. Find its formal charge.', steps: ['Given: V = 6, N = 4, B = 4.', 'Formula: FC = V − N − B/2.', 'Symbolic solve: substitute directly.', 'Substitute: 6 − 4 − 4/2.', 'Solve with units: FC = 0.', 'Sanity check: a neutral oxygen with two lone pairs and two bonds has FC = 0.'], answer: '0' },
            { title: 'Compare Resonance Structures of Ozone', prompt: 'Why are the two O–O bonds in ozone equal in length?', steps: ['Given: ozone has two resonance structures.', 'Formula: bond order = total bonding pairs / bonding domains.', 'Symbolic solve: one single and one double bond average to 1.5.', 'Substitute: each O–O bond has bond order 1.5.', 'Solve with units: both bonds are equal in length.', 'Sanity check: resonance delocalizes the double bond.'], answer: 'Resonance gives each bond a bond order of 1.5.' }
          ],
          [
            MC('easy', 'What do resonance structures have in common?', ['A) Same atom positions, different electron placement', 'B) Different atoms', 'C) Different formulas', 'D) Different masses'], 'A) Same atom positions, different electron placement', 'Resonance structures differ only in electron arrangement.'),
            MC('medium', 'Which atoms can have expanded octets?', ['A) C and N', 'B) O and F', 'C) Period 3 and heavier atoms', 'D) H and He'], 'C) Period 3 and heavier atoms', 'Only Period 3 and heavier atoms can expand beyond an octet.'),
            H('hard', 'In SO₄²⁻, sulfur has 6 bonds and 0 lone pairs. Find its formal charge.', '0', 'FC = 6 − 0 − 12/2 = 0.'),
            SA('medium', 'What makes the best Lewis structure?', 'One that satisfies octets where possible and minimizes formal charges, with negative charge on the more electronegative atom.', 'Minimize formal charge and place charges well.'),
            MC('medium', 'What is the bond order of each N–O bond in nitrate, NO₃⁻?', ['A) 1', 'B) 1.33', 'C) 1.5', 'D) 2'], 'B) 1.33', 'Three resonance structures share four bonding pairs over three N–O positions: 4/3 ≈ 1.33.')
          ],
          ['chem-adv-formal-charge']
        ),
        S('Complete VSEPR (Up to Steric #6), Hybridization & Sigma/Pi Bonds',
          [
            'VSEPR predicts shape from the number of electron domains around a central atom.',
            'Steric numbers 2–6 give linear, trigonal planar, tetrahedral, trigonal bipyramidal, and octahedral electron geometries.',
            'Lone pairs compress bond angles and create molecular shapes such as seesaw, T-shaped, and square planar.',
            'Hybridization matches steric number: sp (2), sp² (3), sp³ (4), sp³d (5), and sp³d² (6).',
            'Single bonds are sigma bonds; double and triple bonds add pi bonds formed by side-by-side overlap.'
          ],
          [
            ['Steric number', 'The number of bonded atoms plus lone pairs around a central atom.'],
            ['Hybridization', 'The mixing of atomic orbitals to form equivalent bonding orbitals.'],
            ['Sigma bond', 'A bond formed by direct head-on overlap of orbitals.'],
            ['Pi bond', 'A bond formed by side-by-side overlap of p orbitals.'],
            ['Electron geometry', 'The arrangement of all electron domains around a central atom.'],
            ['Seesaw', 'The shape of an AX₄E molecule with four bonds and one lone pair on the central atom.'],
            ['T-shaped', 'The shape of an AX₃E₂ molecule with three bonds and two lone pairs on the central atom.'],
            ['Square planar', 'The shape of an AX₄E₂ molecule with four bonds and two lone pairs on the central atom.'],
            ['Bond dissociation energy', 'The energy needed to break one mole of a specific covalent bond in the gas phase.'],
            ['Orbital overlap', 'The sharing of space by two atomic orbitals that forms a covalent bond.'],
            ['VSEPR theory', 'A model that predicts molecular shape by minimizing electron-pair repulsion around a central atom.'],
            ['Electron-pair repulsion', 'The repulsion between electron domains that pushes them as far apart as possible.']
          ],
          [
            ['Steric Number', 'SN = bonded atoms + lone pairs', String.raw`SN = \text{bonded atoms} + \text{lone pairs}`, 'Number of electron domains around a central atom.'],
            ['Bond Order (Molecular Orbital)', 'Bond Order = (bonding e⁻ − antibonding e⁻) ÷ 2', String.raw`\text{Bond Order} = \dfrac{\text{bonding } e^- - \text{antibonding } e^-}{2}`, 'Net bonding electrons divided by two.']
          ],
          [
            { title: 'Predict Geometry for SF₄', prompt: 'Predict the molecular geometry of SF₄.', steps: ['Given: S has 4 bonded F atoms and 1 lone pair.', 'Formula: steric number = bonds + lone pairs.', 'Symbolic solve: SN = 4 + 1 = 5, which gives trigonal bipyramidal electron geometry.', 'Substitute: one lone pair occupies an equatorial position.', 'Solve with units: the molecular shape is seesaw.', 'Sanity check: SN = 5 with one lone pair is seesaw.'], answer: 'Seesaw' },
            { title: 'Count Sigma and Pi Bonds in C₂H₄', prompt: 'How many sigma and pi bonds are in C₂H₄?', steps: ['Given: C₂H₄ has one C=C double bond and four C–H single bonds.', 'Formula: single bond = 1σ; double bond = 1σ + 1π.', 'Symbolic solve: C=C gives 1σ + 1π; four C–H give 4σ.', 'Substitute: total σ = 1 + 4 = 5; total π = 1.', 'Solve with units: 5σ and 1π.', 'Sanity check: each carbon is sp² hybridized with one unhybridized p orbital for the π bond.'], answer: '5σ and 1π' }
          ],
          [
            MC('easy', 'What hybridization matches tetrahedral electron geometry?', ['A) sp', 'B) sp²', 'C) sp³', 'D) sp³d'], 'C) sp³', 'Four electron domains give sp³ hybridization.'),
            MC('medium', 'How many sigma and pi bonds are in a C=C double bond?', ['A) 2 sigma, 0 pi', 'B) 1 sigma, 1 pi', 'C) 0 sigma, 2 pi', 'D) 2 sigma, 2 pi'], 'B) 1 sigma, 1 pi', 'A double bond is one sigma and one pi bond.'),
            H('hard', 'What are the hybridization and geometry of nitrogen in NH₃?', 'sp³, trigonal pyramidal', 'N has 3 bonds and 1 lone pair (SN = 4 → sp³), giving trigonal pyramidal shape.'),
            SA('medium', 'How do sigma and pi bonds differ?', 'Sigma bonds form by head-on overlap and are stronger; pi bonds form by side-by-side overlap and occur in double and triple bonds.', 'Head-on = sigma; side-by-side = pi.'),
            MC('medium', 'What is the molecular geometry of XeF₄?', ['A) Tetrahedral', 'B) Square planar', 'C) Seesaw', 'D) T-shaped'], 'B) Square planar', 'Xe has 4 bonds and 2 lone pairs (SN = 6), giving square planar shape.')
          ],
          ['chem-adv-hybridization']
        )
      ])
    ]
  }
];
