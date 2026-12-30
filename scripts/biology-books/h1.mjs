// honors.part1.mjs — Biology [Honors] Units 1–2 (Chapters 1–4, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: Biochemistry, Water & Enzyme Kinetics',
    summary: 'Design controlled experiments, explain water and buffers, and analyze how enzymes and inhibitors control reaction rates.',
    chapters: [
      C('Experimental Design, Microscopy & Water Chemistry', [
        S('Experimental Design, CER & Standard Error',
          [
            'A hypothesis is a testable prediction; the null hypothesis states there is no effect or no difference between groups.',
            'A valid experiment changes one independent variable, measures the dependent variable, and holds constants the same.',
            'A positive control shows the test can produce the expected result, while a negative control shows the test does not react without the target.',
            'A confounding variable is an extra factor that changes with the independent variable and can explain the result instead.',
            'Claim–Evidence–Reasoning (CER) links a conclusion to data and to a scientific principle; error bars of ± SEM show how precise the mean is.'
          ],
          [
            ['hypothesis', 'A testable prediction about the outcome of an experiment.'],
            ['null hypothesis', 'The statement that there is no effect or no difference between groups.'],
            ['independent variable', 'The factor the experimenter changes on purpose.'],
            ['dependent variable', 'The factor measured as the outcome of the experiment.'],
            ['positive control', 'A group that should give a known positive result, proving the test works.'],
            ['negative control', 'A group that should give no result, proving the test is not reacting to something else.'],
            ['confounding variable', 'An extra variable that changes with the independent variable and can distort the result.'],
            ['Claim-Evidence-Reasoning (CER)', 'A way to write an argument: state the claim, give the evidence, and explain the reasoning.'],
            ['quantitative data', 'Data measured with numbers, such as length, mass, or time.'],
            ['qualitative data', 'Data described with words or observations, such as color or texture.'],
            ['standard error', 'A measure of how much the sample mean is likely to differ from the true mean; SEM = s / √n.'],
            ['homeostasis', 'The maintenance of a stable internal environment in a living thing.'],
            ['emergent properties', 'New properties that appear when parts combine into a larger system, such as life emerging from molecules.'],
            ['Sample standard deviation', 'A measure of how far the values in a sample spread from the sample mean, using n − 1 degrees of freedom.']
          ],
          [
            ['Standard Error of the Mean', 'SEM = s / √n', String.raw`\text{SEM} = \dfrac{s}{\sqrt{n}}`, 's = sample standard deviation, n = number of measurements.'],
            ['Mean', 'mean = Σx / n', String.raw`\bar{x} = \dfrac{\sum x}{n}`, 'Σx = sum of measurements, n = number of measurements.'],
            ['Sample Standard Deviation', 's = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]', String.raw`s = \sqrt{\dfrac{\sum (x_i - \bar{x})^2}{n - 1}}`, 'xᵢ = data value, x̄ = sample mean, n = sample size']
          ],
          [
            {
              title: 'Calculate SEM and Interpret Error Bars',
              prompt: 'A group of 16 plants has a mean height of 12 cm and a sample standard deviation of 4 cm. Find the SEM and state what a small SEM means.',
              steps: ['Use SEM = s / √n.', 'Substitute: SEM = 4 / √16 = 4 / 4 = 1 cm.', 'A small SEM means the sample mean is precise and likely close to the true mean.'],
              answer: 'SEM = 1 cm; the mean is precise.'
            },
            {
              title: 'Write a CER Argument',
              prompt: 'Plants given fertilizer grew 14 cm on average and control plants grew 9 cm. Write a CER argument.',
              steps: ['Claim: fertilizer increases plant growth.', 'Evidence: the fertilized group averaged 14 cm and the control averaged 9 cm, a 5 cm difference.', 'Reasoning: fertilizer supplies nitrogen, which plants use to build proteins and chlorophyll, so growth increases.'],
              answer: 'Claim: fertilizer increases growth. Evidence: 14 cm vs 9 cm. Reasoning: nitrogen supports protein and chlorophyll synthesis.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A student tests how light intensity affects photosynthesis. What is the independent variable?', c: ['A) Oxygen produced', 'B) Light intensity', 'C) Water volume', 'D) Temperature'], a: 'B) Light intensity', s: 'The factor changed on purpose is light intensity.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which group proves that a test can detect the target substance?', c: ['A) Negative control', 'B) Positive control', 'C) Experimental group', 'D) Confounding group'], a: 'B) Positive control', s: 'A positive control should give a known positive result.' },
            { d: 'medium', t: 'calculation', p: 'A sample of 25 cells has a standard deviation of 5 µm. Find the SEM.', a: '1 µm', s: 'SEM = 5 / √25 = 5 / 5 = 1 µm.' },
            { d: 'medium', t: 'short_answer', p: 'Why is a confounding variable a problem in an experiment?', a: 'It changes along with the independent variable, so you cannot tell which factor caused the result.', s: 'A confounder gives an alternative explanation for the data.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how CER argumentation uses evidence and reasoning.', a: 'The claim states the conclusion; the evidence gives the data; the reasoning explains why the data support the claim using a scientific principle.', s: 'CER links data to a conclusion through a principle.' }
          ],
          ['bio-hon-cer-design'],
          {
            overview: [
              'Honors experiments test one independent variable at a time and use controls to make the result trustworthy. A positive control proves the test can detect a real effect, and a negative control proves the test does not react when it should not.',
              'Good data analysis reports the mean and the standard error (SEM). Error bars of ± SEM show how precise the mean is, and overlapping error bars suggest the groups may not really differ.',
              'Scientists communicate with Claim–Evidence–Reasoning (CER). The claim is the conclusion, the evidence is the data, and the reasoning is the principle that connects them.'
            ],
            commonMisconceptions: [
              { myth: 'A hypothesis is just a guess.', reality: 'A hypothesis is a testable prediction based on observations and prior knowledge.' },
              { myth: 'A negative control is the same as no control.', reality: 'A negative control is a real group that should show no effect, proving the test is not giving false positives.' }
            ],
            labOrDemo: {
              title: 'Catalase Rate with CER',
              time: '40 min',
              materials: 'Hydrogen peroxide, potato discs, test tubes, stopwatch, ruler, graph paper',
              steps: [
                'Place equal potato discs in 5 mL of hydrogen peroxide as the experimental group.',
                'Use boiled potato discs as the negative control and fresh discs with a known catalyst as the positive control.',
                'Measure the height of foam every 10 seconds for 2 minutes.',
                'Calculate the mean and SEM for three trials.',
                'Write a CER argument explaining whether the enzyme catalase sped up the reaction.'
              ],
              takeaway: 'Controls and error bars make a CER argument strong and repeatable.'
            }
          }
        ),
        S('Water Chemistry, Buffers & Macromolecule Synthesis',
          [
            'Oxygen is more electronegative than hydrogen, so water forms polar covalent bonds and molecules attract through hydrogen bonds.',
            'Hydrogen bonding gives water cohesion, adhesion, a high specific heat capacity, and evaporative cooling.',
            'The carbonic acid–bicarbonate system (H₂CO₃ ⇌ H⁺ + HCO₃⁻) buffers blood and keeps pH near 7.4.',
            'Dehydration synthesis joins monomers by removing water; hydrolysis breaks polymers by adding water.',
            'pH = −log[H⁺], and pH + pOH = 14, so each pH unit is a tenfold change in hydrogen ion concentration.'
          ],
          [
            ['electronegativity', 'The tendency of an atom to pull shared electrons toward itself.'],
            ['polar covalent bond', 'A bond in which electrons are shared unequally, giving atoms slight charges.'],
            ['hydrogen bond', 'A weak attraction between a slightly positive hydrogen atom and a slightly negative atom.'],
            ['cohesion', 'The attraction between water molecules.'],
            ['adhesion', 'The attraction between water and other surfaces.'],
            ['evaporative cooling', 'The removal of heat when water evaporates from a surface.'],
            ['specific heat capacity', 'The heat needed to raise the temperature of 1 g of a substance by 1 °C.'],
            ['hydrophilic', 'Water-attracting; polar or charged.'],
            ['hydrophobic', 'Water-repelling; nonpolar.'],
            ['buffer', 'A substance that resists changes in pH when acid or base is added.'],
            ['carbonic acid-bicarbonate system', 'A buffer pair in blood: H₂CO₃ ⇌ H⁺ + HCO₃⁻.'],
            ['dehydration synthesis', 'A reaction that joins monomers by removing a water molecule.'],
            ['hydrolysis', 'A reaction that breaks a polymer by adding a water molecule.']
          ],
          [
            ['pH', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Each pH unit is a tenfold change in H⁺ concentration.'],
            ['pH and pOH', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'At 25 °C the two values always sum to 14.']
          ],
          [
            {
              title: 'Compare H⁺ Concentration',
              prompt: 'Solution A has pH 4 and solution B has pH 6. How many times more H⁺ does A have?',
              steps: ['Each pH unit is a 10-fold change.', 'The difference is 2 units, so the factor is 10² = 100.'],
              answer: '100 times more H⁺'
            },
            {
              title: 'Find pOH and [H⁺]',
              prompt: 'A solution has pH 9. Find its pOH and its H⁺ concentration.',
              steps: ['Use pH + pOH = 14, so pOH = 14 − 9 = 5.', 'Use [H⁺] = 10^(−pH) = 10^(−9) M.'],
              answer: 'pOH = 5; [H⁺] = 1 × 10⁻⁹ M'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which property of water allows insects to walk on a pond surface?', c: ['A) High acidity', 'B) Surface tension from cohesion', 'C) Low density', 'D) Hydrophobicity'], a: 'B) Surface tension from cohesion', s: 'Cohesion between water molecules creates surface tension.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which reaction builds a polymer from monomers?', c: ['A) Hydrolysis', 'B) Dehydration synthesis', 'C) Oxidation', 'D) Osmosis'], a: 'B) Dehydration synthesis', s: 'Dehydration synthesis removes water to join monomers.' },
            { d: 'medium', t: 'calculation', p: 'A solution has pH 3. What is its pOH?', a: '11', s: 'pH + pOH = 14, so pOH = 14 − 3 = 11.' },
            { d: 'medium', t: 'short_answer', p: 'How does the carbonic acid–bicarbonate buffer keep blood pH stable?', a: 'When H⁺ rises, HCO₃⁻ binds it to form H₂CO₃; when H⁺ falls, H₂CO₃ releases H⁺, keeping pH near 7.4.', s: 'The buffer pair absorbs or releases H⁺ to resist pH change.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why evaporative cooling helps organisms stay cool.', a: 'Water has a high heat of vaporization, so evaporating water carries away a large amount of heat from the body surface.', s: 'Evaporation removes heat energy from the organism.' }
          ],
          ['bio-hon-water-buffers'],
          {
            overview: [
              'Water is polar because oxygen is more electronegative than hydrogen. This polarity lets water form hydrogen bonds, which give water cohesion, adhesion, a high specific heat capacity, and evaporative cooling.',
              'Living things must keep pH stable. Buffers such as the carbonic acid–bicarbonate system absorb or release H⁺ so enzymes keep working.',
              'Macromolecules are built by dehydration synthesis, which removes water, and broken down by hydrolysis, which adds water. These two reactions are opposites.'
            ],
            commonMisconceptions: [
              { myth: 'Water is a nonpolar molecule.', reality: 'Water is polar because oxygen pulls electrons toward itself, giving the molecule slight charges.' },
              { myth: 'Buffers prevent pH from changing at all.', reality: 'Buffers resist pH change but cannot stop it completely.' }
            ],
            labOrDemo: {
              title: 'Buffer Capacity Test',
              time: '30 min',
              materials: 'pH meter or pH paper, water, buffer solution, 0.1 M HCl, 0.1 M NaOH, beakers, droppers',
              steps: [
                'Measure the pH of 20 mL of water and 20 mL of buffer.',
                'Add 1 drop of HCl to each and record the pH change.',
                'Repeat with 1 drop of NaOH on fresh samples.',
                'Compare how much each solution resists pH change.',
                'Explain how buffers protect cells from pH swings.'
              ],
              takeaway: 'A buffer resists pH change far better than plain water.'
            }
          }
        )
      ]),
      C('Macromolecule Structure & Enzyme Kinetics', [
        S('Carbohydrates, Lipids, Proteins & Nucleic Acids',
          [
            'Carbohydrates are built from monosaccharides joined by glycosidic linkages; starch and glycogen store energy, while cellulose and chitin give structure.',
            'Saturated fatty acids have only single bonds and pack tightly; unsaturated fatty acids have double bonds that create kinks and keep membranes fluid.',
            'Phospholipids are amphipathic: a hydrophilic head and hydrophobic tails form the bilayer of every cell membrane.',
            'Proteins have four levels of structure: primary (amino acid sequence), secondary (α-helix and β-sheet), tertiary (3D fold), and quaternary (multiple polypeptides).',
            'Nucleic acids are polymers of nucleotides; DNA and RNA strands run 5′ → 3′ and carry genetic information.'
          ],
          [
            ['macromolecule', 'A large molecule built from smaller units, such as a protein or starch.'],
            ['monomer', 'A small building block that joins to make a polymer.'],
            ['polymer', 'A large molecule made of repeating monomers.'],
            ['glycosidic linkage', 'The covalent bond that joins two monosaccharides.'],
            ['starch', 'A storage polysaccharide in plants made of glucose monomers.'],
            ['glycogen', 'A storage polysaccharide in animals made of branched glucose chains.'],
            ['cellulose', 'A structural polysaccharide in plant cell walls made of glucose.'],
            ['chitin', 'A structural polysaccharide in fungal cell walls and arthropod exoskeletons.'],
            ['saturated fatty acid', 'A fatty acid with only single bonds, fully saturated with hydrogen.'],
            ['unsaturated fatty acid', 'A fatty acid with one or more double bonds that create kinks.'],
            ['amphipathic', 'Having both a hydrophilic and a hydrophobic part.'],
            ['polypeptide', 'A chain of amino acids joined by peptide bonds.'],
            ['peptide bond', 'The covalent bond between the carboxyl group of one amino acid and the amino group of another.'],
            ['primary/secondary/tertiary/quaternary structure', 'The four levels of protein structure: amino acid sequence, local folding, 3D shape, and multi-chain assembly.'],
          ],
          [
            ['Peptide Bond Count', 'bonds = amino acids − 1', String.raw`\text{bonds} = n - 1`, 'n = number of amino acids in one chain.'],
            ['Dehydration Synthesis', 'monomer − H₂O → polymer', String.raw`\text{monomer} - \text{H}_2\text{O} \rightarrow \text{polymer}`, 'Joining monomers removes one water molecule per bond.']
          ],
          [
            {
              title: 'Count Peptide Bonds',
              prompt: 'A polypeptide has 120 amino acids. How many peptide bonds does it contain?',
              steps: ['Each peptide bond joins two amino acids.', 'For n amino acids, bonds = n − 1 = 120 − 1 = 119.'],
              answer: '119 peptide bonds'
            },
            {
              title: 'Explain Protein Structure Levels',
              prompt: 'A protein loses its α-helices after heating but keeps its amino acid sequence. Which level of structure was lost?',
              steps: ['The amino acid sequence is the primary structure and is unchanged.', 'α-helices are part of the secondary structure, held by hydrogen bonds that heat breaks.'],
              answer: 'Secondary structure was lost.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which bond joins two amino acids?', c: ['A) Glycosidic linkage', 'B) Peptide bond', 'C) Hydrogen bond', 'D) Phosphodiester bond'], a: 'B) Peptide bond', s: 'Peptide bonds join amino acids in a polypeptide.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which polysaccharide is found in plant cell walls?', c: ['A) Glycogen', 'B) Starch', 'C) Cellulose', 'D) Chitin'], a: 'C) Cellulose', s: 'Cellulose gives plant cell walls their strength.' },
            { d: 'medium', t: 'calculation', p: 'A protein has 250 amino acids. How many peptide bonds does it have?', a: '249', s: 'Bonds = n − 1 = 250 − 1 = 249.' },
            { d: 'medium', t: 'short_answer', p: 'Why are unsaturated fats liquid at room temperature?', a: 'Double bonds create kinks in the tails, so the molecules cannot pack tightly and stay fluid.', s: 'Kinks prevent tight packing.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how a phospholipid is amphipathic and why that matters for membranes.', a: 'The phosphate head is hydrophilic and the fatty acid tails are hydrophobic; in water the heads face outward and tails face inward, forming a bilayer.', s: 'Amphipathic lipids self-assemble into bilayers.' }
          ],
          ['bio-hon-protein-folding'],
          {
            overview: [
              'Carbohydrates, lipids, proteins, and nucleic acids are the four macromolecules of life. Each is built from monomers joined by dehydration synthesis.',
              'Protein function depends on shape. The primary sequence folds into secondary α-helices and β-sheets, then into a tertiary 3D shape, and sometimes joins other chains for quaternary structure.',
              'Lipids are amphipathic when they form phospholipids, which self-assemble into the cell membrane bilayer.'
            ],
            commonMisconceptions: [
              { myth: 'All fats are bad for you.', reality: 'Unsaturated fats and phospholipids are essential for membranes and cell function.' },
              { myth: 'A protein’s shape does not matter as long as its sequence is right.', reality: 'Function depends on the folded 3D shape; a misfolded protein may not work.' }
            ],
            labOrDemo: {
              title: 'Protein Folding with Egg White',
              time: '25 min',
              materials: 'Egg white, vinegar, heat source, test tubes, stirring rod',
              steps: [
                'Place egg white in three test tubes.',
                'Add vinegar to one tube and heat another; leave the third as a control.',
                'Observe how the egg white turns white and solid in each condition.',
                'Explain that acid and heat denature the protein and change its shape.',
                'Record which conditions caused denaturation.'
              ],
              takeaway: 'Acid and heat break bonds that hold protein shape, causing denaturation.'
            }
          }
        ),
        S('Enzymes, Allosteric Regulation & Inhibition',
          [
            'Enzymes are biological catalysts that lower activation energy (Eₐ) and are not consumed by the reaction.',
            'The induced fit model says the active site changes shape slightly to fit the substrate.',
            'Each enzyme has an optimal temperature and pH; extreme heat or pH causes denaturation.',
            'A competitive inhibitor binds the active site and can be overcome by more substrate; a noncompetitive inhibitor binds an allosteric site and changes the active site shape.',
            'Feedback inhibition stops a pathway when its end product builds up, and cofactors or coenzymes help enzymes work.'
          ],
          [
            ['catalyst', 'A substance that speeds up a reaction without being used up.'],
            ['enzyme', 'A protein catalyst that speeds up a biological reaction.'],
            ['substrate', 'The molecule an enzyme acts on.'],
            ['active site', 'The region of an enzyme where the substrate binds.'],
            ['induced fit model', 'The model in which the active site changes shape slightly to fit the substrate.'],
            ['activation energy (Eₐ)', 'The minimum energy needed for a reaction to start.'],
            ['denaturation', 'A change in a protein’s shape that destroys its function.'],
            ['competitive inhibitor', 'A molecule that binds the active site and competes with the substrate.'],
            ['noncompetitive inhibitor', 'A molecule that binds an allosteric site and changes the active site shape.'],
            ['allosteric site', 'A binding site on an enzyme away from the active site that changes enzyme activity.'],
            ['cofactor', 'A nonprotein helper, often a metal ion, that an enzyme needs to work.'],
            ['coenzyme', 'An organic helper molecule, such as a vitamin derivative, that an enzyme needs.'],
            ['feedback inhibition', 'A process in which the end product of a pathway inhibits an earlier enzyme.']
          ],
          [
            ['Reaction Rate', 'Rate = Δ[Product] / Δt', String.raw`\text{Rate} = \dfrac{\Delta[\text{Product}]}{\Delta t}`, 'Δ[Product] = change in product concentration, Δt = change in time.'],
            ['Activation Energy', 'Eₐ with enzyme < Eₐ without enzyme', String.raw`E_a(\text{with enzyme}) < E_a(\text{without enzyme})`, 'An enzyme speeds a reaction by lowering its activation energy.']
          ],
          [
            {
              title: 'Calculate Reaction Rate',
              prompt: 'An enzyme makes 36 µmol of product in 3 minutes. Find the rate.',
              steps: ['Use Rate = Δ[Product] / Δt.', 'Substitute: 36 µmol / 3 min = 12 µmol/min.'],
              answer: '12 µmol/min'
            },
            {
              title: 'Compare Inhibitor Types',
              prompt: 'A competitive inhibitor is added to an enzyme reaction. What happens to the rate, and how can it be restored?',
              steps: ['The inhibitor competes with the substrate for the active site, so the rate drops.', 'Adding more substrate lets substrate outcompete the inhibitor and restores the rate.'],
              answer: 'Rate drops, but it can be restored by adding more substrate.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does an enzyme do to activation energy?', c: ['A) Raises it', 'B) Lowers it', 'C) Removes it', 'D) Doubles it'], a: 'B) Lowers it', s: 'Enzymes lower the activation energy barrier.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which inhibitor binds to the active site?', c: ['A) Noncompetitive inhibitor', 'B) Competitive inhibitor', 'C) Allosteric activator', 'D) Cofactor'], a: 'B) Competitive inhibitor', s: 'A competitive inhibitor competes with the substrate at the active site.' },
            { d: 'medium', t: 'calculation', p: 'A reaction makes 60 µmol of product in 5 minutes. What is the rate?', a: '12 µmol/min', s: 'Rate = 60 / 5 = 12 µmol/min.' },
            { d: 'medium', t: 'short_answer', p: 'Why does enzyme activity drop sharply above the optimal temperature?', a: 'High heat breaks the bonds that hold the enzyme’s shape, so the active site denatures and cannot bind substrate.', s: 'Denaturation destroys the active site shape.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how feedback inhibition controls a metabolic pathway.', a: 'The end product binds an allosteric site on an early enzyme and turns it off, so the cell stops making the product when it has enough.', s: 'The product inhibits its own pathway to prevent overproduction.' }
          ],
          ['bio-hon-enzyme-inhibition'],
          {
            overview: [
              'Enzymes are protein catalysts that lower activation energy and speed up reactions. The induced fit model explains how the active site changes shape to bind the substrate.',
              'Enzyme activity depends on temperature and pH. Each enzyme has an optimum, and extreme conditions cause denaturation.',
              'Inhibitors control enzyme activity. Competitive inhibitors bind the active site, noncompetitive inhibitors bind allosteric sites, and feedback inhibition stops a pathway when its product is plentiful.'
            ],
            commonMisconceptions: [
              { myth: 'Enzymes are used up in a reaction.', reality: 'Enzymes are not consumed; they can be reused many times.' },
              { myth: 'A noncompetitive inhibitor can be overcome by adding more substrate.', reality: 'A noncompetitive inhibitor binds elsewhere and changes the active site, so more substrate does not fully restore the rate.' }
            ],
            labOrDemo: {
              title: 'Enzyme Kinetics with Catalase',
              time: '35 min',
              materials: 'Hydrogen peroxide, potato or liver extract, test tubes, stopwatch, thermometer, pH buffer solutions',
              steps: [
                'Measure foam height every 10 seconds after adding catalase to hydrogen peroxide.',
                'Repeat at 10 °C, 25 °C, 40 °C, and 60 °C.',
                'Repeat at pH 3, 7, and 11.',
                'Graph rate against temperature and pH to find the optimum.',
                'Explain the shape of each curve using denaturation.'
              ],
              takeaway: 'Enzyme rate rises to an optimum and then falls as the enzyme denatures.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Cell Structure, Specialization & Membrane Transport',
    summary: 'Trace the endomembrane system, evaluate endosymbiotic theory, and calculate water potential across membranes.',
    chapters: [
      C('Eukaryotic Organelles & Endosymbiotic Theory', [
        S('Endomembrane System & Cytoskeleton',
          [
            'The endomembrane system includes the nuclear envelope, rough and smooth ER, Golgi apparatus, lysosomes, and vesicles.',
            'Ribosomes on the rough ER make proteins that enter the ER lumen, then travel by vesicle to the Golgi for modification and sorting.',
            'The Golgi has a cis face that receives vesicles and a trans face that ships them to the plasma membrane or lysosomes.',
            'Peroxisomes break down fatty acids and hydrogen peroxide, while lysosomes digest waste and worn-out organelles.',
            'The cytoskeleton is made of microtubules, microfilaments, and intermediate filaments that support shape, movement, and transport.'
          ],
          [
            ['prokaryote', 'A cell with no nucleus or membrane-bound organelles, such as a bacterium.'],
            ['eukaryote', 'A cell with a nucleus and membrane-bound organelles.'],
            ['endomembrane system', 'The network of membranes that makes, modifies, and ships proteins and lipids.'],
            ['nuclear envelope', 'The double membrane that surrounds the nucleus.'],
            ['nuclear pore', 'A channel in the nuclear envelope that lets molecules enter and leave the nucleus.'],
            ['rough ER', 'Endoplasmic reticulum with ribosomes that makes and folds proteins.'],
            ['smooth ER', 'Endoplasmic reticulum without ribosomes that makes lipids and detoxifies.'],
            ['Golgi apparatus', 'An organelle that modifies, sorts, and packages proteins and lipids.'],
            ['cis/trans face', 'The receiving (cis) and shipping (trans) sides of the Golgi apparatus.'],
            ['vesicle', 'A small membrane sac that carries materials inside a cell.'],
            ['lysosome', 'A vesicle with digestive enzymes that breaks down waste and worn-out cell parts.'],
            ['peroxisome', 'An organelle that breaks down fatty acids and hydrogen peroxide.'],
            ['cytoskeleton', 'A network of protein fibers that gives the cell shape and helps it move.'],
            ['microtubule', 'A hollow cytoskeletal fiber that helps move organelles and forms the spindle.'],
            ['microfilament', 'A thin actin fiber that helps the cell change shape and move.'],
            ['Cell differentiation', 'The process by which a cell becomes specialized for a specific job.'],
            ['Stem cell', 'A cell that can divide and become different specialized cell types.']
          ],
          [
            ['Protein Secretion Pathway', 'Rough ER → Vesicle → Golgi → Plasma Membrane', String.raw`\text{Rough ER} \rightarrow \text{Vesicle} \rightarrow \text{Golgi} \rightarrow \text{Plasma Membrane}`, 'Proteins move through the endomembrane system in this order.'],
            ['Vesicle Transport', 'membrane fusion moves cargo between compartments', String.raw`\text{vesicle} + \text{target membrane} \rightarrow \text{fusion}`, 'Vesicles fuse with target membranes to deliver cargo.']
          ],
          [
            {
              title: 'Trace a Secreted Protein',
              prompt: 'Put these in order: Golgi, rough ER, ribosome, vesicle, plasma membrane.',
              steps: ['Ribosomes on the rough ER make the protein.', 'The rough ER folds it, then a vesicle carries it to the Golgi.', 'The Golgi modifies and packages it, and a vesicle carries it to the plasma membrane for exocytosis.'],
              answer: 'Ribosome → rough ER → vesicle → Golgi → vesicle → plasma membrane'
            },
            {
              title: 'Match Organelle to Job',
              prompt: 'Which organelle detoxifies drugs and makes lipids, and which breaks down hydrogen peroxide?',
              steps: ['Smooth ER makes lipids and detoxifies drugs.', 'Peroxisomes break down fatty acids and hydrogen peroxide.'],
              answer: 'Smooth ER; peroxisome'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle modifies and packages proteins?', c: ['A) Nucleus', 'B) Golgi apparatus', 'C) Lysosome', 'D) Peroxisome'], a: 'B) Golgi apparatus', s: 'The Golgi modifies, sorts, and packages proteins.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which cytoskeletal fiber forms the mitotic spindle?', c: ['A) Microfilament', 'B) Microtubule', 'C) Intermediate filament', 'D) Collagen fiber'], a: 'B) Microtubule', s: 'Microtubules form the spindle during cell division.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between rough ER and smooth ER?', a: 'Rough ER has ribosomes and makes proteins; smooth ER has no ribosomes and makes lipids and detoxifies.', s: 'Ribosomes on rough ER make proteins; smooth ER handles lipids.' },
            { d: 'medium', t: 'short_answer', p: 'Why does the Golgi have a cis and a trans face?', a: 'The cis face receives vesicles from the ER, and the trans face ships modified proteins to their destinations.', s: 'Cargo enters at the cis face and leaves at the trans face.' },
            { d: 'medium', t: 'calculation', p: 'If a cell has 8 Golgi cisternae and each processes 12 vesicles per minute, how many vesicles are processed in 5 minutes?', a: '480 vesicles', s: '8 x 12 = 96 per minute; 96 x 5 = 480.' }
          ],
          ['bio-hon-endomembrane'],
          {
            overview: [
              'The endomembrane system is a set of membrane compartments that work together to make, modify, and ship proteins and lipids. Proteins start on the rough ER, travel by vesicle to the Golgi, and leave through the plasma membrane.',
              'Lysosomes and peroxisomes are specialized vesicles that break down waste and dangerous molecules.',
              'The cytoskeleton supports the cell and moves materials. Microtubules form the spindle, microfilaments change cell shape, and intermediate filaments anchor organelles.'
            ],
            commonMisconceptions: [
              { myth: 'Proteins made on the rough ER go straight to the plasma membrane.', reality: 'They usually pass through the Golgi apparatus for modification and sorting first.' },
              { myth: 'The cytoskeleton is a rigid, permanent frame.', reality: 'The cytoskeleton is dynamic and constantly builds and breaks down fibers.' }
            ],
            labOrDemo: {
              title: 'Model the Endomembrane System',
              time: '30 min',
              materials: 'Colored paper, string, tape, markers, small beads',
              steps: [
                'Build a nucleus, rough ER, Golgi, and plasma membrane from paper.',
                'Use string to show the path of a protein from the ER to the Golgi.',
                'Use beads as vesicles moving between compartments.',
                'Label the cis and trans faces of the Golgi.',
                'Explain the path of a secreted protein using the model.'
              ],
              takeaway: 'A physical model shows how vesicles move cargo through the endomembrane system.'
            }
          }
        ),
        S('Mitochondria, Chloroplasts & Endosymbiotic Theory',
          [
            'Mitochondria have a double membrane, cristae, and a matrix; they carry out cellular respiration and make ATP.',
            'Chloroplasts have a double membrane, thylakoids stacked into grana, and stroma; they carry out photosynthesis.',
            'The endosymbiotic theory says mitochondria and chloroplasts came from free-living prokaryotes engulfed by a larger cell.',
            'Evidence includes double membranes, circular DNA, 70S ribosomes, and binary fission.',
            'Surface-area-to-volume ratio limits cell size: as a cell grows, volume increases faster than surface area.'
          ],
          [
            ['endosymbiotic theory', 'The idea that mitochondria and chloroplasts came from free-living prokaryotes swallowed by larger cells.'],
            ['mitochondria', 'Organelles that carry out cellular respiration and make ATP.'],
            ['cristae', 'The folds of the inner mitochondrial membrane that increase surface area.'],
            ['mitochondrial matrix', 'The fluid inside the inner mitochondrial membrane where the Krebs cycle occurs.'],
            ['chloroplast', 'A plant-cell organelle that carries out photosynthesis.'],
            ['thylakoid', 'A membrane sac inside a chloroplast where the light reactions occur.'],
            ['granum', 'A stack of thylakoids.'],
            ['stroma', 'The fluid inside a chloroplast where the Calvin cycle occurs.'],
            ['plastid', 'A family of plant organelles that includes chloroplasts and other pigment-containing organelles.'],
            ['circular DNA', 'DNA shaped like a loop, found in prokaryotes and in mitochondria and chloroplasts.'],
            ['binary fission', 'A type of cell division in prokaryotes that splits one cell into two.'],
            ['surface-area-to-volume ratio', 'The amount of surface area per unit of volume; it limits how large a cell can be.']
          ],
          [
            ['Surface-Area-to-Volume Ratio', 'SA:V = 6s² / s³ = 6 / s', String.raw`\text{SA:V} = \dfrac{6s^2}{s^3} = \dfrac{6}{s}`, 's = side length of a cube-shaped cell.'],
          ],
          [
            {
              title: 'Compare SA:V of Two Cells',
              prompt: 'Cube A has side 2 cm and cube B has side 4 cm. Find each SA:V ratio.',
              steps: ['Cube A: SA = 6(2²) = 24 cm², V = 2³ = 8 cm³, ratio = 24 / 8 = 3:1.', 'Cube B: SA = 6(4²) = 96 cm², V = 4³ = 64 cm³, ratio = 96 / 64 = 1.5:1.'],
              answer: 'Cube A 3:1; Cube B 1.5:1'
            },
            {
              title: 'Evaluate Endosymbiotic Theory',
              prompt: 'Give three pieces of evidence that mitochondria came from bacteria.',
              steps: ['Mitochondria have their own circular DNA.', 'They have their own 70S ribosomes.', 'They have a double membrane and divide by binary fission.'],
              answer: 'Circular DNA, 70S ribosomes, double membrane and binary fission.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which structure is found in chloroplasts but not in mitochondria?', c: ['A) Double membrane', 'B) Circular DNA', 'C) Thylakoid', 'D) Ribosomes'], a: 'C) Thylakoid', s: 'Thylakoids are found in chloroplasts.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which theory explains the origin of mitochondria and chloroplasts?', c: ['A) Cell theory', 'B) Endosymbiotic theory', 'C) Germ theory', 'D) Gene theory'], a: 'B) Endosymbiotic theory', s: 'The endosymbiotic theory explains their prokaryotic origin.' },
            { d: 'medium', t: 'calculation', p: 'A cube-shaped cell has side 3 units. Find its SA:V ratio.', a: '2:1', s: 'SA = 6(9) = 54; V = 27; ratio = 54 / 27 = 2:1.' },
            { d: 'medium', t: 'short_answer', p: 'Why do cells stay small?', a: 'A small cell has a high surface-area-to-volume ratio, so exchange across the membrane keeps up with the cell’s needs.', s: 'Efficient exchange depends on high SA:V.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how the endosymbiotic theory accounts for the double membrane of mitochondria.', a: 'The inner membrane came from the engulfed bacterium’s plasma membrane, and the outer membrane came from the host cell’s membrane that surrounded it.', s: 'Two membranes reflect the engulfment event.' }
          ],
          ['bio-hon-endosymbiosis'],
          {
            overview: [
              'Mitochondria and chloroplasts are energy organelles with double membranes. Mitochondria have cristae and a matrix; chloroplasts have thylakoids, grana, and stroma.',
              'The endosymbiotic theory explains their origin: they were once free-living prokaryotes engulfed by a larger cell. Their circular DNA, 70S ribosomes, and binary fission support this idea.',
              'Cell size is limited by surface-area-to-volume ratio. As a cell grows, volume rises faster than surface area, so exchange becomes too slow.'
            ],
            commonMisconceptions: [
              { myth: 'Mitochondria are found only in animal cells.', reality: 'Plant cells also have mitochondria for cellular respiration.' },
              { myth: 'Chloroplasts make ATP only for photosynthesis.', reality: 'Chloroplasts make ATP and NADPH in the light reactions, and mitochondria make ATP from glucose.' }
            ],
            labOrDemo: {
              title: 'SA:V Diffusion Model',
              time: '30 min',
              materials: 'Agar cubes with indicator, knife, ruler, beaker, vinegar or acid solution',
              steps: [
                'Cut agar cubes of side 1 cm, 2 cm, and 3 cm.',
                'Place them in acid solution for 10 minutes.',
                'Cut each cube in half and measure how far the color changed.',
                'Calculate the SA:V ratio for each cube.',
                'Explain why the smallest cube has the highest percentage of diffusion.'
              ],
              takeaway: 'Smaller cubes have a higher SA:V ratio and diffuse more completely.'
            }
          }
        )
      ]),
      C('Membrane Transport, Osmoregulation & Water Potential', [
        S('Fluid Mosaic Membrane & Cell Signaling (Intro)',
          [
            'The fluid mosaic model describes the membrane as a phospholipid bilayer with embedded proteins, cholesterol, glycolipids, and glycoproteins.',
            'Integral proteins span the membrane, while peripheral proteins sit on the surface; channel and carrier proteins move substances across.',
            'Cholesterol acts as a fluidity buffer: it keeps the membrane fluid at low temperatures and less fluid at high temperatures.',
            'Cell signaling has three stages: reception (ligand binds a receptor), transduction (a phosphorylation cascade), and response (a cellular change).',
            'Glycoproteins and glycolipids help cells recognize each other and receive signals.'
          ],
          [
            ['phospholipid bilayer', 'Two layers of phospholipids that form the cell membrane.'],
            ['fluid mosaic model', 'The model of the membrane as a flexible bilayer with proteins moving in it.'],
            ['integral protein', 'A membrane protein that spans the bilayer.'],
            ['peripheral protein', 'A membrane protein attached to the surface of the bilayer.'],
            ['channel protein', 'A membrane protein that forms a pore for specific molecules.'],
            ['carrier protein', 'A membrane protein that changes shape to move a substance across.'],
            ['glycoprotein', 'A protein with a carbohydrate chain attached, used for recognition.'],
            ['glycolipid', 'A lipid with a carbohydrate chain attached, used for recognition.'],
            ['cholesterol', 'A lipid that stabilizes membrane fluidity.'],
            ['ligand', 'A signaling molecule that binds a receptor.'],
            ['receptor', 'A protein that binds a ligand and starts a signal.'],
            ['signal transduction', 'The process of turning an outside signal into a cellular response.'],
            ['phosphorylation', 'The addition of a phosphate group to a protein, often to activate it.']
          ],
          [
            ['Signal Pathway', 'Reception → Transduction → Response', String.raw`\text{Reception} \rightarrow \text{Transduction} \rightarrow \text{Response}`, 'The three stages of cell signaling.'],
            ['Phosphorylation Cascade', 'kinase adds P → target protein changes shape', String.raw`\text{protein} + \text{ATP} \xrightarrow{\text{kinase}} \text{phosphorylated protein} + \text{ADP}`, 'Kinases add phosphate groups to relay a signal.']
          ],
          [
            {
              title: 'Trace a Signal',
              prompt: 'A hormone binds a receptor on the cell membrane. Put the stages of signaling in order.',
              steps: ['The hormone is the ligand, and binding to the receptor is reception.', 'The receptor activates relay proteins in a phosphorylation cascade, which is transduction.', 'The cell changes its behavior, which is the response.'],
              answer: 'Reception → Transduction → Response'
            },
            {
              title: 'Explain Cholesterol',
              prompt: 'Why is cholesterol important in the cell membrane?',
              steps: ['At low temperatures, cholesterol prevents fatty acid tails from packing tightly, keeping the membrane fluid.', 'At high temperatures, it reduces fluidity and stabilizes the membrane.'],
              answer: 'Cholesterol buffers membrane fluidity across temperatures.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which molecule binds to a receptor to start a signal?', c: ['A) Ligand', 'B) Cholesterol', 'C) Glycolipid', 'D) Water'], a: 'A) Ligand', s: 'A ligand binds a receptor to start signaling.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which protein spans the entire membrane?', c: ['A) Peripheral protein', 'B) Integral protein', 'C) Glycolipid', 'D) Cholesterol'], a: 'B) Integral protein', s: 'Integral proteins span the bilayer.' },
            { d: 'medium', t: 'short_answer', p: 'What are the three stages of cell signaling?', a: 'Reception, transduction, and response.', s: 'Signals are received, relayed, and acted on.' },
            { d: 'medium', t: 'short_answer', p: 'How does a phosphorylation cascade relay a signal?', a: 'Kinases add phosphate groups to relay proteins one after another, changing their shape and passing the signal along.', s: 'Phosphate groups activate relay proteins in sequence.' },
            { d: 'medium', t: 'calculation', p: 'If a membrane has 200 channel proteins and each passes 50 ions per second, how many ions pass in 3 seconds?', a: '30,000 ions', s: '200 x 50 = 10,000 per second; 10,000 x 3 = 30,000.' }
          ],
          ['bio-hon-signaling'],
          {
            overview: [
              'The fluid mosaic model describes the cell membrane as a flexible bilayer of phospholipids with proteins, cholesterol, and carbohydrates moving within it.',
              'Membrane proteins carry out transport, recognition, and signaling. Cholesterol keeps the membrane fluid over a range of temperatures.',
              'Cell signaling has three stages: reception, transduction, and response. A ligand binds a receptor, relay proteins pass the signal, and the cell responds.'
            ],
            commonMisconceptions: [
              { myth: 'The membrane is a solid, fixed wall.', reality: 'The membrane is fluid; lipids and proteins move sideways within it.' },
              { myth: 'Cholesterol only makes membranes stiffer.', reality: 'Cholesterol buffers fluidity, keeping the membrane fluid when cold and stable when hot.' }
            ],
            labOrDemo: {
              title: 'Membrane Fluidity Model',
              time: '20 min',
              materials: 'Balloons, water, ice, warm water, markers',
              steps: [
                'Fill two balloons with water and draw a membrane pattern on each.',
                'Place one in ice water and one in warm water.',
                'Observe how the balloon surface changes.',
                'Explain how temperature affects membrane fluidity.',
                'Discuss how cholesterol helps cells cope with temperature change.'
              ],
              takeaway: 'Temperature changes membrane fluidity, and cholesterol helps buffer it.'
            }
          }
        ),
        S('Osmosis, Water Potential (Ψ) & Active Transport',
          [
            'Selective permeability lets some substances cross the membrane while blocking others.',
            'Simple diffusion moves small nonpolar molecules down their gradient; facilitated diffusion uses channel or carrier proteins, and aquaporins move water.',
            'Water potential (Ψ) predicts water movement: water moves from high Ψ to low Ψ, and Ψ = Ψₛ + Ψₚ.',
            'Solute potential is Ψₛ = −iCRT; pressure potential (Ψₚ) is positive in turgid plant cells and zero in open solutions.',
            'The sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ in per ATP, and cotransport uses one gradient to move another substance.'
          ],
          [
            ['selective permeability', 'The property of a membrane that allows some substances to cross while blocking others.'],
            ['simple diffusion', 'Movement of small nonpolar molecules across the membrane down their gradient.'],
            ['facilitated diffusion', 'Passive transport of substances through membrane proteins.'],
            ['aquaporin', 'A membrane channel protein that lets water cross quickly.'],
            ['osmosis', 'The diffusion of water across a membrane toward higher solute concentration.'],
            ['water potential (Ψ)', 'The potential energy of water that predicts the direction of osmosis.'],
            ['solute potential (Ψₛ)', 'The part of water potential caused by dissolved solutes; it is always negative or zero.'],
            ['pressure potential (Ψₚ)', 'The part of water potential caused by physical pressure.'],
            ['hypertonic', 'Having a higher solute concentration than the cell.'],
            ['hypotonic', 'Having a lower solute concentration than the cell.'],
            ['isotonic', 'Having the same solute concentration as the cell.'],
            ['plasmolysis', 'The shrinking of the cell membrane away from the cell wall when a plant cell loses water.'],
            ['sodium-potassium pump', 'A membrane pump that moves 3 Na⁺ out and 2 K⁺ in per ATP.'],
            ['cotransport', 'A process that couples the movement of one substance down its gradient to the movement of another against its gradient.']
          ],
          [
            ['Water Potential', 'Ψ = Ψₛ + Ψₚ', String.raw`\Psi = \Psi_s + \Psi_p`, 'Ψ = water potential, Ψₛ = solute potential, Ψₚ = pressure potential.'],
            ['Solute Potential', 'Ψₛ = −iCRT', String.raw`\Psi_s = -iCRT`, 'i = ionization constant, C = molar concentration, R = pressure constant, T = temperature in K.']
          ],
          [
            {
              title: 'Calculate Water Potential',
              prompt: 'A cell has Ψₛ = −0.6 MPa and Ψₚ = 0.3 MPa. Find its water potential.',
              steps: ['Use Ψ = Ψₛ + Ψₚ.', 'Substitute: Ψ = −0.6 + 0.3 = −0.3 MPa.'],
              answer: 'Ψ = −0.3 MPa'
            },
            {
              title: 'Predict Water Movement',
              prompt: 'Cell A has Ψ = −0.3 MPa and the solution outside has Ψ = −0.5 MPa. Which way does water move?',
              steps: ['Water moves from higher Ψ to lower Ψ.', '−0.3 MPa is higher than −0.5 MPa, so water leaves the cell.'],
              answer: 'Water moves out of the cell.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process requires ATP to move substances against a gradient?', c: ['A) Diffusion', 'B) Osmosis', 'C) Active transport', 'D) Facilitated diffusion'], a: 'C) Active transport', s: 'Active transport needs energy to move against the gradient.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which protein moves water across the membrane quickly?', c: ['A) Aquaporin', 'B) Sodium-potassium pump', 'C) Receptor', 'D) Glycoprotein'], a: 'A) Aquaporin', s: 'Aquaporins are water channel proteins.' },
            { d: 'medium', t: 'calculation', p: 'A cell has Ψₛ = −0.8 MPa and Ψₚ = 0.2 MPa. Find its water potential.', a: '−0.6 MPa', s: 'Ψ = −0.8 + 0.2 = −0.6 MPa.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a plant cell become turgid in a hypotonic solution?', a: 'Water enters the cell and pushes the membrane against the cell wall, creating pressure potential that stops more water from entering.', s: 'Turgor pressure builds as water enters.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how the sodium-potassium pump and cotransport work together.', a: 'The pump uses ATP to create a Na⁺ gradient; cotransport then uses the Na⁺ gradient to move another substance, such as glucose, into the cell.', s: 'The pump builds a gradient that cotransport uses.' }
          ],
          ['bio-hon-water-potential'],
          {
            overview: [
              'Water moves by osmosis from high water potential to low water potential. Water potential is Ψ = Ψₛ + Ψₚ, where Ψₛ is solute potential and Ψₚ is pressure potential.',
              'Tonicity describes how a solution affects a cell. Animal cells lyse in hypotonic solutions and shrink in hypertonic solutions; plant cells become turgid or plasmolyze.',
              'Active transport moves substances against their gradient using ATP. The sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ in per ATP, and cotransport uses that gradient to move other substances.'
            ],
            commonMisconceptions: [
              { myth: 'Water moves toward higher solute concentration because solute pulls water.', reality: 'Water moves toward lower water potential, which is usually the side with more solute.' },
              { myth: 'Pressure potential is always zero.', reality: 'Pressure potential is positive in turgid plant cells and zero in open solutions.' }
            ],
            labOrDemo: {
              title: 'Potato Water Potential',
              time: '40 min',
              materials: 'Potato cores, sucrose solutions of different molarity, balance, cork borer, beakers',
              steps: [
                'Cut equal potato cores and weigh each one.',
                'Place cores in 0.0, 0.2, 0.4, 0.6, and 0.8 M sucrose solutions.',
                'Wait 30 minutes, blot, and weigh each core again.',
                'Calculate the percent change in mass for each solution.',
                'Graph the results and estimate the sucrose concentration where mass change is zero.'
              ],
              takeaway: 'The solution with no mass change has the same water potential as the potato cells.'
            }
          }
        )
      ])
    ]
  }
];
