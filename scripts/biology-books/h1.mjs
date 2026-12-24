// honors.part1.mjs — honors units 1–2 (chapters 1–7).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: Foundations & Biochemistry',
    summary: 'Practice experimental design, learn the chemistry of life, and see how enzymes control reactions.',
    chapters: [
      C('Nature of Science, Lab Design & Characteristics of Life', [
        S('Characteristics of Life & Levels of Organization',
          [
            'All living things share key properties: organization, metabolism, homeostasis, growth, reproduction, response to stimuli, and adaptation.',
            'Life is organized from atoms and molecules to cells, tissues, organs, organ systems, organisms, populations, communities, ecosystems, and the biosphere.',
            'A cell is the smallest unit that can carry out all the activities of life.',
            'Homeostasis is the maintenance of a stable internal environment despite changes outside.'
          ],
          [
            ['Homeostasis', 'The maintenance of stable internal conditions in a living thing.'],
            ['Metabolism', 'All the chemical reactions that build up and break down molecules in an organism.'],
            ['Biosphere', 'The part of Earth where life exists.'],
            ['Organ system', 'A group of organs that work together to carry out a major body function.']
          ],
          [
            ['Levels of Organization', 'atom → molecule → cell → tissue → organ → organ system → organism', String.raw`\text{atom} \rightarrow \text{cell} \rightarrow \text{tissue} \rightarrow \text{organ} \rightarrow \text{organism}`, 'Life is organized from simple to complex levels.'],
            ['Homeostasis', 'change → receptor → control center → effector → response', String.raw`\text{stimulus} \rightarrow \text{receptor} \rightarrow \text{control center} \rightarrow \text{effector} \rightarrow \text{response}`, 'A feedback loop keeps internal conditions stable.']
          ],
          [
            { title: 'Classify a Structure', prompt: 'The heart is made of muscle tissue and pumps blood. Which level of organization is the heart?', steps: ['Different tissues combine to form a structure with a specific job.', 'A structure made of tissues that performs a job is an organ.'], answer: 'Organ' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is the smallest level of organization that can carry out all life processes?', c: ['A) Atom', 'B) Cell', 'C) Organ', 'D) Ecosystem'], a: 'B) Cell', s: 'The cell is the basic unit of life.' },
            { d: 'medium', t: 'calculation', p: 'A cell is 20 µm long. A tissue is a sheet of 1,000,000 such cells arranged in a 1 cm² area? Calculate how many cells fit along 2 cm if each cell is 20 µm wide (1 cm = 10,000 µm).', a: '1,000 cells', s: '2 cm = 20,000 µm; 20,000 ÷ 20 = 1,000 cells.' },
            { d: 'medium', t: 'short_answer', p: 'Why is homeostasis important for enzymes in the body?', a: 'Enzymes work best at a particular temperature and pH; homeostasis keeps conditions near those values.', s: 'Enzymes can denature when conditions change too much.' }
          ]
        ),
        S('Experimental Design, Controls & Data Analysis',
          [
            'A valid experiment tests one independent variable at a time while keeping control variables constant.',
            'The control group receives no treatment or a standard treatment and gives a baseline for comparison.',
            'Repeated trials and large sample sizes reduce the effect of random error.',
            'Data are analyzed with tables and graphs; a hypothesis is supported when results match predictions and rejected when they do not.'
          ],
          [
            ['Independent variable', 'The one factor an experimenter changes on purpose.'],
            ['Dependent variable', 'The factor measured as the outcome of an experiment.'],
            ['Control group', 'A comparison group that does not receive the experimental treatment.'],
            ['Reliability', 'How consistently a measurement gives the same result when repeated.']
          ],
          [
            ['Percent Change', '% change = ((new − old) ÷ old) × 100%', String.raw`\%\,\text{change} = \dfrac{\text{new} - \text{old}}{\text{old}} \times 100\%`, 'Used to compare a measured result with a starting value.'],
            ['Mean', 'mean = Σx ÷ n', String.raw`\bar{x} = \dfrac{\sum x}{n}`, 'The average of all measurements; Σx is the sum and n is the number of trials.']
          ],
          [
            { title: 'Find the Mean of Trials', prompt: 'Four trials give 12 g, 14 g, 13 g, and 13 g. Find the mean.', steps: ['Add the values: 12 + 14 + 13 + 13 = 52 g.', 'Divide by the number of trials: 52 ÷ 4 = 13 g.'], answer: '13 g' },
            { title: 'Calculate Percent Change', prompt: 'A plant grows from 8 cm to 10 cm. Find the percent change in height.', steps: ['Difference = 10 − 8 = 2 cm.', 'Divide by the old value and multiply by 100: (2 ÷ 8) × 100 = 25%.'], answer: '25% increase' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A student tests fertilizer amount on plant height. What is the independent variable?', c: ['A) Plant height', 'B) Amount of fertilizer', 'C) Type of soil', 'D) Amount of water'], a: 'B) Amount of fertilizer', s: 'The variable changed on purpose is the amount of fertilizer.' },
            { d: 'easy', t: 'multiple_choice', p: 'What should stay the same in every trial of a well-designed experiment?', c: ['A) Control variables', 'B) The hypothesis', 'C) The conclusion', 'D) The dependent variable'], a: 'A) Control variables', s: 'Control variables are held constant so they do not affect the result.' },
            { d: 'medium', t: 'calculation', p: 'A bacterial population grows from 200 cells to 500 cells. Find the percent increase.', a: '150%', s: 'Change = 300; (300 ÷ 200) × 100 = 150%.' },
            { d: 'hard', t: 'short_answer', p: 'Why is one trial not enough to trust an experimental result?', a: 'A single trial can be affected by random error; repeated trials show whether the result is consistent and reliable.', s: 'Replication reduces the impact of random variation.' }
          ]
        )
      ]),
      C('Water, pH & Macromolecules', [
        S('Properties of Water & pH',
          [
            'Water is polar because oxygen pulls electrons toward itself, giving the oxygen end a slight negative charge.',
            'Hydrogen bonds between water molecules give water cohesion, adhesion, and a high heat capacity.',
            'The pH scale measures how acidic or basic a solution is: below 7 is acidic, 7 is neutral, and above 7 is basic.',
            'Buffers are substances that help keep pH stable when acids or bases are added.'
          ],
          [
            ['Polar covalent bond', 'A bond in which electrons are shared unequally, giving atoms slight charges.'],
            ['Hydrogen bond', 'A weak attraction between a slightly positive hydrogen atom and a slightly negative atom.'],
            ['Buffer', 'A substance that resists changes in pH.'],
            ['Acid', 'A substance that releases hydrogen ions and has a pH below 7.']
          ],
          [
            ['pH Scale', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Each pH unit is a tenfold change in hydrogen ion concentration.'],
            ['Heat Capacity', 'Q = m c ΔT', String.raw`Q = m c \Delta T`, 'Q = heat gained or lost, m = mass, c = specific heat capacity, ΔT = temperature change.']
          ],
          [
            { title: 'Compare pH Values', prompt: 'Solution A has pH 3 and solution B has pH 5. How many times more H⁺ does solution A have?', steps: ['Each pH unit is a 10-fold change.', 'The difference is 2 pH units, so the factor is 10² = 100.'], answer: '100 times more H⁺' },
            { title: 'Heat Water', prompt: 'How much heat is needed to warm 100 g of water by 10 °C? (c = 4.18 J/g·°C)', steps: ['Use Q = m c ΔT.', 'Q = 100 × 4.18 × 10 = 4,180 J.'], answer: '4,180 J' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which property of water helps organisms resist sudden temperature changes?', c: ['A) Low density', 'B) High heat capacity', 'C) High acidity', 'D) Low polarity'], a: 'B) High heat capacity', s: 'Water absorbs a lot of heat with only a small temperature change.' },
            { d: 'medium', t: 'calculation', p: 'A solution changes from pH 6 to pH 8. By what factor does the H⁺ concentration change?', a: 'It decreases by a factor of 100.', s: 'A 2-unit rise in pH means H⁺ drops by 10² = 100.' },
            { d: 'medium', t: 'short_answer', p: 'How do buffers protect cells?', a: 'Buffers absorb added acids or bases and keep pH near the range cells need.', s: 'Stable pH protects proteins and enzyme function.' }
          ]
        ),
        S('Carbohydrates, Lipids, Proteins & Nucleic Acids',
          [
            'Carbohydrates are built from monosaccharides and include glucose, starch, glycogen, and cellulose.',
            'Lipids are mostly nonpolar and include fats, oils, phospholipids, and steroids; they store energy and build membranes.',
            'Proteins are polymers of amino acids joined by peptide bonds and fold into shapes that determine their function.',
            'Nucleic acids are polymers of nucleotides: DNA stores genetic information and RNA carries it out.'
          ],
          [
            ['Monosaccharide', 'A simple sugar such as glucose, the monomer of carbohydrates.'],
            ['Peptide bond', 'The bond that joins two amino acids in a protein.'],
            ['Nucleotide', 'The monomer of nucleic acids, made of a sugar, phosphate, and nitrogenous base.'],
            ['Phospholipid', 'A lipid with a phosphate head and two tails that forms cell membranes.']
          ],
          [
            ['Dehydration Synthesis', 'monomer − H₂O → polymer', String.raw`\text{monomer} - \text{H}_2\text{O} \rightarrow \text{polymer}`, 'Building a polymer removes a water molecule; hydrolysis adds water to break it.'],
            ['Hydrolysis', 'polymer + H₂O → monomer', String.raw`\text{polymer} + \text{H}_2\text{O} \rightarrow \text{monomer}`, 'Breaking a polymer apart uses a water molecule.']
          ],
          [
            { title: 'Count Amino Acids', prompt: 'A polypeptide is made of 12 amino acids. How many peptide bonds hold it together?', steps: ['Each bond joins two amino acids.', 'For a chain of n amino acids, bonds = n − 1 = 12 − 1 = 11.'], answer: '11 peptide bonds' },
            { title: 'Identify the Macromolecule', prompt: 'A molecule is made of a sugar, a phosphate group, and a nitrogenous base. Which macromolecule is it?', steps: ['That three-part monomer is a nucleotide.', 'Nucleotides join to form nucleic acids such as DNA and RNA.'], answer: 'Nucleic acid (a nucleotide)' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which monomer builds proteins?', c: ['A) Glucose', 'B) Amino acid', 'C) Nucleotide', 'D) Fatty acid'], a: 'B) Amino acid', s: 'Proteins are chains of amino acids.' },
            { d: 'medium', t: 'calculation', p: 'A protein has 150 amino acids. How many peptide bonds does it contain?', a: '149 bonds', s: 'Bonds = amino acids − 1 = 150 − 1 = 149.' },
            { d: 'medium', t: 'short_answer', p: 'Why is a protein’s shape important to its function?', a: 'The shape determines which molecules it can bind; if the shape changes, the protein may stop working.', s: 'Folded shape creates active sites and binding surfaces.' }
          ]
        )
      ]),
      C('Enzymes & Biochemical Reactions', [
        S('Enzyme Structure & Function',
          [
            'Enzymes are proteins that speed up chemical reactions by lowering activation energy.',
            'Each enzyme has an active site where substrates bind; the fit is often compared to a lock and key or induced fit.',
            'Enzymes are not consumed by the reaction and can be reused many times.',
            'Enzymes are specific: lactase acts on lactose, and catalase breaks down hydrogen peroxide.'
          ],
          [
            ['Enzyme', 'A protein that speeds up a chemical reaction without being used up.'],
            ['Substrate', 'The molecule an enzyme acts on.'],
            ['Active site', 'The region of an enzyme where the substrate binds.'],
            ['Activation energy', 'The minimum energy needed for a chemical reaction to start.']
          ],
          [
            ['Activation Energy', 'Ea lowered by enzyme → faster reaction', String.raw`E_a(\text{with enzyme}) < E_a(\text{without enzyme})`, 'An enzyme speeds a reaction by lowering its activation energy.'],
            ['Rate of Reaction', 'rate = amount of product ÷ time', String.raw`\text{rate} = \dfrac{\Delta[\text{product}]}{\Delta t}`, 'Reaction rate measures product formed per unit time.']
          ],
          [
            { title: 'Explain the Lock and Key Model', prompt: 'Why does lactase break down lactose but not sucrose?', steps: ['An enzyme’s active site has a shape that fits its specific substrate.', 'Lactose fits lactase’s active site, while sucrose has a different shape and cannot bind.'], answer: 'Only lactose fits the active site of lactase.' },
            { title: 'Calculate Reaction Rate', prompt: 'An enzyme reaction makes 30 mmol of product in 2 minutes. Find the rate.', steps: ['Use rate = product ÷ time.', '30 mmol ÷ 2 min = 15 mmol/min.'], answer: '15 mmol/min' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does an enzyme do to a reaction?', c: ['A) Raises activation energy', 'B) Lowers activation energy', 'C) Stops the reaction', 'D) Changes the products'], a: 'B) Lowers activation energy', s: 'Enzymes lower the activation energy barrier.' },
            { d: 'medium', t: 'calculation', p: 'A reaction makes 48 µmol of product in 4 minutes. What is the reaction rate?', a: '12 µmol/min', s: 'Rate = 48 ÷ 4 = 12 µmol/min.' },
            { d: 'hard', t: 'short_answer', p: 'Why does reaction rate eventually stop increasing when you keep adding substrate?', a: 'All active sites become occupied, so the enzyme is saturated and cannot work faster.', s: 'Enzyme saturation limits the rate when substrate keeps rising.' }
          ],
          ['enzyme-activation-energy']
        ),
        S('Factors Affecting Enzyme Activity',
          [
            'Enzyme activity rises with temperature until an optimum, then drops sharply as the enzyme denatures.',
            'Each enzyme has an optimal pH; changes in pH can alter the active site and reduce activity.',
            'High substrate concentration increases rate until the enzyme becomes saturated.',
            'Denaturation changes the shape of an enzyme and permanently reduces its activity.'
          ],
          [
            ['Denaturation', 'A change in a protein’s shape that destroys its function.'],
            ['Optimum', 'The condition (temperature or pH) at which an enzyme works fastest.'],
            ['Saturation', 'The point where all enzyme active sites are occupied.'],
            ['Inhibitor', 'A molecule that reduces an enzyme’s activity.']
          ],
          [
            ['Temperature Effect', 'rate rises to optimum → denatures above it', String.raw`\text{optimum } T \rightarrow \text{maximum rate}`, 'Enzyme activity peaks at an optimal temperature and drops when the protein denatures.'],
            ['pH Effect', 'each enzyme has an optimal pH', String.raw`\text{activity is highest at optimum pH}`, 'Moving away from the optimal pH reduces enzyme activity.']
          ],
          [
            { title: 'Sketch a Temperature Curve', prompt: 'Explain why enzyme activity drops to zero above 60 °C.', steps: ['High heat breaks bonds that hold the enzyme’s shape.', 'The active site changes shape (denaturation), so substrate can no longer bind.'], answer: 'The enzyme denatures and its active site no longer fits the substrate.' },
            { title: 'Predict the Effect of an Inhibitor', prompt: 'A competitive inhibitor is added to an enzyme reaction. What happens to the rate, and how can it be overcome?', steps: ['The inhibitor competes with the substrate for the active site.', 'Adding more substrate lets substrate outcompete the inhibitor and restores the rate.'], answer: 'Rate drops, but it can be restored by adding more substrate.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What happens to an enzyme at very high temperature?', c: ['A) It works faster forever', 'B) It denatures and stops working', 'C) It becomes a substrate', 'D) It gains energy'], a: 'B) It denatures and stops working', s: 'High heat changes the enzyme’s shape.' },
            { d: 'medium', t: 'calculation', p: 'An enzyme has an optimum temperature of 37 °C. At 50 °C its rate is 30% of the maximum. If the maximum rate is 80 units/min, what is the rate at 50 °C?', a: '24 units/min', s: '80 × 0.30 = 24 units/min.' },
            { d: 'hard', t: 'short_answer', p: 'Compare competitive and noncompetitive inhibition.', a: 'A competitive inhibitor binds the active site and competes with substrate; a noncompetitive inhibitor binds elsewhere and changes the enzyme’s shape.', s: 'Competitive inhibition can be overcome with more substrate; noncompetitive cannot.' }
          ],
          ['enzyme-activation-energy']
        )
      ])
    ]
  },
  {
    title: 'Unit 2: The Cell',
    summary: 'Compare cell types, control movement across membranes, and trace energy capture and release.',
    chapters: [
      C('Cell Theory, Prokaryotes & Eukaryotes', [
        S('Cell Theory & Cell Size',
          [
            'Cell theory says all living things are made of cells, cells are the basic unit of life, and all cells come from preexisting cells.',
            'Prokaryotic cells lack a nucleus and membrane-bound organelles; eukaryotic cells have both.',
            'Surface-area-to-volume ratio limits cell size because exchange happens across the surface while volume uses the materials.',
            'Small cells have a higher surface-area-to-volume ratio and can exchange materials more efficiently.'
          ],
          [
            ['Cell theory', 'The principle that all living things are made of cells and cells arise from other cells.'],
            ['Prokaryote', 'A cell with no nucleus or membrane-bound organelles, such as a bacterium.'],
            ['Eukaryote', 'A cell with a nucleus and membrane-bound organelles.'],
            ['Surface-area-to-volume ratio', 'The amount of surface area per unit of volume; it limits how large a cell can be.']
          ],
          [
            ['Surface Area of a Cube', 'SA = 6s²', String.raw`SA = 6s^2`, 's = side length of the cube.'],
            ['Volume of a Cube', 'V = s³', String.raw`V = s^3`, 's = side length; volume grows faster than surface area as s increases.']
          ],
          [
            { title: 'Compare SA:V of Two Cubes', prompt: 'Cube A has side 2 cm and cube B has side 4 cm. Find each surface-area-to-volume ratio.', steps: ['Cube A: SA = 6(2²) = 24 cm², V = 2³ = 8 cm³, ratio = 24 ÷ 8 = 3:1.', 'Cube B: SA = 6(4²) = 96 cm², V = 4³ = 64 cm³, ratio = 96 ÷ 64 = 1.5:1.'], answer: 'Cube A 3:1; Cube B 1.5:1' },
            { title: 'Explain the Size Limit', prompt: 'Why does a huge single cell struggle to survive?', steps: ['Its volume increases faster than its surface area.', 'Materials must cross the surface, so a low SA:V ratio cannot supply the large volume fast enough.'], answer: 'Too little surface area is available to exchange materials for its large volume.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which structure is found in prokaryotes?', c: ['A) Nucleus', 'B) Mitochondrion', 'C) Ribosome', 'D) Golgi apparatus'], a: 'C) Ribosome', s: 'Prokaryotes have ribosomes but no membrane-bound organelles.' },
            { d: 'medium', t: 'calculation', p: 'A cube-shaped cell has side 3 units. Find its surface-area-to-volume ratio.', a: '2:1', s: 'SA = 6(9) = 54; V = 27; ratio = 54 ÷ 27 = 2:1.' },
            { d: 'medium', t: 'short_answer', p: 'Why do cells stay small?', a: 'A small cell has a high surface-area-to-volume ratio, so exchange across the membrane keeps up with the cell’s needs.', s: 'Efficient exchange depends on high SA:V.' }
          ]
        ),
        S('Prokaryotic & Eukaryotic Organelles',
          [
            'Bacteria and archaea are prokaryotes; their DNA sits in a nucleoid region and their ribosomes are the only organelles.',
            'Eukaryotic cells contain a nucleus and membrane-bound organelles that divide the work of the cell.',
            'Mitochondria and chloroplasts have their own DNA and ribosomes, which supports the endosymbiotic theory.',
            'The endomembrane system includes the endoplasmic reticulum, Golgi apparatus, and vesicles that make, modify, and ship proteins and lipids.'
          ],
          [
            ['Nucleoid', 'The region of a prokaryotic cell that holds its DNA.'],
            ['Endosymbiotic theory', 'The idea that mitochondria and chloroplasts came from free-living prokaryotes swallowed by larger cells.'],
            ['Golgi apparatus', 'An organelle that modifies, sorts, and packages proteins and lipids.'],
            ['Lysosome', 'A vesicle that contains enzymes to break down waste and worn-out cell parts.']
          ],
          [
            ['Ribosome Function', 'mRNA → protein', String.raw`\text{mRNA} \rightarrow \text{protein}`, 'Ribosomes translate messenger RNA into chains of amino acids.'],
            ['Endosymbiont Evidence', 'own DNA + own ribosomes + double membrane', String.raw`\text{mitochondria and chloroplasts: DNA} + \text{ribosomes} + \text{double membrane}`, 'These features suggest mitochondria and chloroplasts were once free-living bacteria.']
          ],
          [
            { title: 'Evaluate Endosymbiotic Theory', prompt: 'Give two pieces of evidence that mitochondria came from bacteria.', steps: ['Mitochondria have their own circular DNA and their own ribosomes.', 'They also have a double membrane and divide independently within the cell.'], answer: 'Own DNA and ribosomes (plus double membrane and independent division).' },
            { title: 'Trace a Secreted Protein', prompt: 'Put these in order for making a secreted protein: Golgi, rough ER, ribosome, vesicle.', steps: ['Ribosomes on the rough ER make the protein.', 'The rough ER folds it, then the Golgi modifies and packages it, and a vesicle carries it to the membrane.'], answer: 'Ribosome → rough ER → Golgi → vesicle' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle packages and ships proteins?', c: ['A) Nucleus', 'B) Golgi apparatus', 'C) Chloroplast', 'D) Lysosome'], a: 'B) Golgi apparatus', s: 'The Golgi modifies, sorts, and packages proteins.' },
            { d: 'medium', t: 'calculation', p: 'A bacterial cell has a volume of 1 µm³ and a surface area of 6 µm². Find its surface-area-to-volume ratio.', a: '6:1', s: 'SA:V = 6 ÷ 1 = 6:1.' },
            { d: 'hard', t: 'short_answer', p: 'How does the endomembrane system increase efficiency in a large eukaryotic cell?', a: 'It separates different steps of protein and lipid production into compartments, so reactions can happen at the same time without interfering.', s: 'Compartmentalization raises efficiency and control.' }
          ],
          ['plant-vs-animal-cell']
        )
      ]),
      C('Plasma Membrane & Cellular Transport', [
        S('Membrane Structure & Passive Transport',
          [
            'The fluid mosaic model describes the membrane as a phospholipid bilayer with proteins, cholesterol, and carbohydrates that can move.',
            'The hydrophobic tails face inward and the hydrophilic heads face the watery surroundings.',
            'Simple diffusion moves small nonpolar molecules across the membrane from high to low concentration without energy.',
            'Facilitated diffusion uses transport proteins to move polar or charged molecules down their concentration gradient.'
          ],
          [
            ['Fluid mosaic model', 'The model of the membrane as a flexible bilayer with proteins embedded in it.'],
            ['Concentration gradient', 'The difference in concentration of a substance across a space.'],
            ['Facilitated diffusion', 'Passive transport of substances through membrane proteins.'],
            ['Aquaporin', 'A membrane protein channel that lets water cross quickly.']
          ],
          [
            ['Fick’s Law', 'rate ∝ (SA × difference in concentration) ÷ thickness', String.raw`\text{rate} \propto \dfrac{\text{SA} \cdot \Delta C}{\text{thickness}}`, 'Higher surface area and steeper gradient speed diffusion; a thicker membrane slows it.'],
            ['Tonicity', 'hypotonic < isotonic < hypertonic (solute concentration)', String.raw`\text{hypotonic} < \text{isotonic} < \text{hypertonic}`, 'Water moves from hypotonic to hypertonic solutions.']
          ],
          [
            { title: 'Explain Facilitated Diffusion', prompt: 'Glucose is polar and cannot cross the lipid bilayer quickly. How does it enter a cell?', steps: ['Polar molecules need a transport protein to avoid the hydrophobic tails.', 'Glucose enters through a carrier protein by facilitated diffusion down its gradient, with no ATP.'], answer: 'By facilitated diffusion through a transport protein, with no energy needed.' },
            { title: 'Predict Osmosis', prompt: 'A cell with 0.9% salt is placed in 5% salt solution. What happens to the cell?', steps: ['5% salt is hypertonic compared with 0.9% salt inside the cell.', 'Water leaves the cell by osmosis, so the cell shrinks.'], answer: 'The cell loses water and shrinks.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is a passive transport process?', c: ['A) Active transport', 'B) Facilitated diffusion', 'C) Endocytosis', 'D) Exocytosis'], a: 'B) Facilitated diffusion', s: 'Facilitated diffusion moves substances down their gradient without energy.' },
            { d: 'medium', t: 'calculation', p: 'Two cells have equal surface area and membrane thickness. Cell A has a concentration difference of 20 mM and cell B has 10 mM. How many times faster is diffusion in Cell A?', a: '2 times faster', s: 'Rate is proportional to the concentration difference: 20 ÷ 10 = 2.' },
            { d: 'hard', t: 'short_answer', p: 'How does cholesterol affect the membrane?', a: 'Cholesterol keeps the membrane fluid at low temperatures and makes it less fluid at high temperatures, stabilizing it.', s: 'Cholesterol acts as a fluidity buffer.' }
          ],
          ['cell-membrane-bilayer']
        ),
        S('Active Transport, Bulk Transport & Osmosis in Cells',
          [
            'Active transport uses ATP to move substances against their concentration gradient through pump proteins.',
            'The sodium-potassium pump moves 3 Na⁺ out and 2 K⁺ into the cell for each ATP used.',
            'Endocytosis brings large materials into the cell by surrounding them with membrane; exocytosis releases materials out of the cell.',
            'Osmoregulation keeps water balance stable in cells and organisms such as freshwater fish and plant roots.'
          ],
          [
            ['Active transport', 'Movement of substances against their gradient using ATP and transport proteins.'],
            ['Sodium-potassium pump', 'A membrane pump that moves Na⁺ out and K⁺ in using ATP.'],
            ['Endocytosis', 'The process of taking large materials into a cell by forming a vesicle.'],
            ['Exocytosis', 'The process of releasing materials from a cell by fusing a vesicle with the membrane.']
          ],
          [
            ['Pump Stoichiometry', '3 Na⁺ out : 2 K⁺ in per ATP', String.raw`3\text{Na}^+ \text{ out} : 2\text{K}^+ \text{ in}`, 'The sodium-potassium pump uses one ATP for each cycle.'],
            ['Water Potential', 'water moves toward lower water potential', String.raw`\text{water moves from high } \Psi \text{ to low } \Psi`, 'Water moves toward the side with lower water potential.']
          ],
          [
            { title: 'Count Pump Cycles', prompt: 'How many Na⁺ ions are pumped out if a cell uses 4 ATP on the sodium-potassium pump?', steps: ['Each ATP pumps 3 Na⁺ out.', '4 × 3 = 12 Na⁺ ions pumped out.'], answer: '12 Na⁺ ions' },
            { title: 'Compare Bulk Transport', prompt: 'A white blood cell engulfs a bacterium. Which process is this?', steps: ['The cell surrounds the particle with its membrane and forms a vesicle.', 'Taking large material into the cell is endocytosis (specifically phagocytosis).'], answer: 'Endocytosis' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process requires ATP to move substances against a gradient?', c: ['A) Diffusion', 'B) Osmosis', 'C) Active transport', 'D) Facilitated diffusion'], a: 'C) Active transport', s: 'Active transport needs energy to move against the gradient.' },
            { d: 'medium', t: 'calculation', p: 'A sodium-potassium pump uses 6 ATP. How many Na⁺ ions leave the cell?', a: '18 Na⁺ ions', s: '6 ATP × 3 Na⁺ per ATP = 18 Na⁺.' },
            { d: 'hard', t: 'short_answer', p: 'Why is the sodium-potassium pump important for nerve signals?', a: 'It keeps Na⁺ high outside and K⁺ high inside, creating the gradient that nerve cells use to send electrical signals.', s: 'Nerve impulses depend on ion gradients maintained by the pump.' }
          ],
          ['cell-membrane-bilayer']
        )
      ]),
      C('Photosynthesis (Light Reactions & Calvin Cycle)', [
        S('Light Reactions & the Thylakoid',
          [
            'Photosynthesis has two stages: the light reactions in the thylakoid membrane and the Calvin cycle in the stroma.',
            'In the light reactions, light energy splits water, releases O₂, and makes ATP and NADPH.',
            'Chlorophyll absorbs red and blue light and reflects green, which is why plants look green.',
            'The light reactions convert light energy into chemical energy stored in ATP and NADPH.'
          ],
          [
            ['Light reactions', 'The light-dependent stage of photosynthesis that makes ATP and NADPH and releases O₂.'],
            ['Thylakoid', 'A membrane sac inside a chloroplast where the light reactions take place.'],
            ['Photolysis', 'The splitting of water by light energy in photosynthesis.'],
            ['NADPH', 'An electron carrier made in the light reactions that supplies energy to the Calvin cycle.']
          ],
          [
            ['Light Reactions', 'H₂O + light + NADP⁺ + ADP → O₂ + NADPH + ATP', String.raw`2\text{H}_2\text{O} + \text{light} \rightarrow \text{O}_2 + \text{NADPH} + \text{ATP}`, 'Water and light produce oxygen, NADPH, and ATP.'],
            ['ATP Yield (per glucose)', '18 ATP + 12 NADPH used in Calvin cycle', String.raw`18\text{ATP} + 12\text{NADPH} \rightarrow 1\text{ glucose}`, 'The Calvin cycle uses 18 ATP and 12 NADPH to make one glucose.']
          ],
          [
            { title: 'Track the Electrons and Oxygen', prompt: 'Where does the oxygen released in photosynthesis come from?', steps: ['In the light reactions, water is split by light energy.', 'The oxygen atoms from water combine to form O₂.'], answer: 'From the splitting of water (photolysis).' },
            { title: 'Count ATP Needed for 2 Glucose', prompt: 'If one glucose needs 18 ATP, how many ATP are needed to make 2 glucose molecules?', steps: ['Multiply ATP per glucose by the number of glucose molecules.', '18 × 2 = 36 ATP.'], answer: '36 ATP' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where do the light reactions of photosynthesis take place?', c: ['A) Stroma', 'B) Thylakoid membrane', 'C) Mitochondria', 'D) Cytoplasm'], a: 'B) Thylakoid membrane', s: 'Light reactions happen in the thylakoid membrane.' },
            { d: 'medium', t: 'calculation', p: 'A leaf makes 3 glucose molecules. How many NADPH molecules were used?', a: '36 NADPH', s: 'Each glucose uses 12 NADPH; 3 × 12 = 36.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a plant release oxygen during the day?', a: 'Light reactions split water and release oxygen as a byproduct while producing ATP and NADPH.', s: 'Oxygen comes from water splitting in the light reactions.' }
          ]
        ),
        S('The Calvin Cycle & Limiting Factors',
          [
            'The Calvin cycle uses ATP and NADPH to convert CO₂ into G3P, which is used to build glucose.',
            'Carbon fixation is the step where CO₂ is attached to a five-carbon sugar (RuBP) by the enzyme RuBisCO.',
            'The Calvin cycle does not need light directly, but it depends on the ATP and NADPH made by the light reactions.',
            'Temperature, light intensity, and CO₂ concentration can limit the rate of photosynthesis.'
          ],
          [
            ['Calvin cycle', 'The light-independent stage that fixes CO₂ into sugar using ATP and NADPH.'],
            ['Carbon fixation', 'The attachment of CO₂ to a molecule so it can be used to build sugar.'],
            ['RuBisCO', 'The enzyme that fixes carbon dioxide during the Calvin cycle.'],
            ['Limiting factor', 'The factor in shortest supply that limits the rate of a process.']
          ],
          [
            ['Carbon Fixation', '3 CO₂ + 9 ATP + 6 NADPH → 1 G3P', String.raw`3\text{CO}_2 + 9\text{ATP} + 6\text{NADPH} \rightarrow 1\text{G3P}`, 'Two G3P molecules are needed to make one glucose.'],
            ['Net Photosynthesis', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', String.raw`6\text{CO}_2 + 6\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2`, 'The overall equation for photosynthesis.']
          ],
          [
            { title: 'Calculate CO₂ for Glucose', prompt: 'How many CO₂ molecules must be fixed to make one glucose molecule?', steps: ['Each turn of the Calvin cycle fixes 1 CO₂ and produces 1 G3P.', 'A glucose needs 2 G3P, so it needs 2 × 3 = 6 CO₂.'], answer: '6 CO₂ molecules' },
            { title: 'Explain Limiting Factors', prompt: 'A plant in bright light and warm air still photosynthesizes slowly. What is a likely limiting factor?', steps: ['Light and temperature are already high.', 'If CO₂ is low, RuBisCO cannot fix carbon fast enough, so CO₂ limits the rate.'], answer: 'Low carbon dioxide concentration.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which molecule is fixed during the Calvin cycle?', c: ['A) Oxygen', 'B) Carbon dioxide', 'C) Water', 'D) Glucose'], a: 'B) Carbon dioxide', s: 'Carbon dioxide is fixed into sugar in the Calvin cycle.' },
            { d: 'medium', t: 'calculation', p: 'One G3P needs 3 CO₂. How many CO₂ are fixed to produce 4 G3P?', a: '12 CO₂', s: '3 × 4 = 12 CO₂.' },
            { d: 'medium', t: 'short_answer', p: 'Why does photosynthesis stop at night even though the Calvin cycle does not use light directly?', a: 'Without light, the light reactions stop making ATP and NADPH, so the Calvin cycle runs out of energy and stops.', s: 'The Calvin cycle depends on the light reactions for ATP and NADPH.' }
          ]
        )
      ]),
      C('Cellular Respiration & Fermentation', [
        S('Glycolysis & Aerobic Respiration',
          [
            'Cellular respiration releases energy from glucose and stores it as ATP.',
            'Glycolysis occurs in the cytoplasm and splits glucose into two pyruvate molecules, making a net 2 ATP and 2 NADH.',
            'The Krebs cycle takes place in the mitochondrial matrix and makes CO₂, ATP, NADH, and FADH₂.',
            'The electron transport chain in the inner mitochondrial membrane uses oxygen as the final electron acceptor and makes most of the ATP.'
          ],
          [
            ['Glycolysis', 'The first stage of respiration that splits glucose into pyruvate in the cytoplasm.'],
            ['Krebs cycle', 'The mitochondrial stage that finishes breaking down glucose and makes electron carriers.'],
            ['Electron transport chain', 'The mitochondrial stage that uses electrons and oxygen to make most ATP.'],
            ['ATP synthase', 'The enzyme that makes ATP as hydrogen ions flow through it.']
          ],
          [
            ['Aerobic Respiration', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~32 ATP', String.raw`\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \rightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} + \sim 32\text{ATP}`, 'Complete breakdown of glucose with oxygen yields about 32 ATP.'],
            ['ATP Yield', 'glycolysis 2 + Krebs 2 + ETC ~28', String.raw`\text{glycolysis: } 2 \quad \text{Krebs: } 2 \quad \text{ETC: } \sim 28`, 'Most ATP is made in the electron transport chain.']
          ],
          [
            { title: 'Add Up the ATP', prompt: 'Glycolysis makes a net 2 ATP, the Krebs cycle makes 2 ATP, and the electron transport chain makes 28 ATP. What is the total?', steps: ['Add the ATP from all three stages.', '2 + 2 + 28 = 32 ATP.'], answer: '32 ATP' },
            { title: 'Why Oxygen Matters', prompt: 'What role does oxygen play in the electron transport chain?', steps: ['Electrons move down the chain and hydrogen ions build up.', 'Oxygen accepts electrons and hydrogen at the end to form water, keeping the chain running.'], answer: 'Oxygen is the final electron acceptor and forms water.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where does glycolysis happen?', c: ['A) Mitochondrial matrix', 'B) Cytoplasm', 'C) Thylakoid', 'D) Nucleus'], a: 'B) Cytoplasm', s: 'Glycolysis takes place in the cytoplasm.' },
            { d: 'medium', t: 'calculation', p: 'Two glucose molecules are fully broken down by aerobic respiration. About how many ATP are made?', a: 'About 64 ATP', s: 'About 32 ATP per glucose × 2 = 64 ATP.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the electron transport chain the most productive stage of respiration?', a: 'It uses energy from many electron carriers to pump ions and drive ATP synthase, making most of the cell’s ATP.', s: 'The ETC produces the largest share of ATP.' }
          ]
        ),
        S('Fermentation & Metabolic Comparisons',
          [
            'Fermentation makes ATP without oxygen by recycling NAD⁺ so glycolysis can keep going.',
            'Lactic acid fermentation occurs in muscle cells and in bacteria used to make yogurt.',
            'Alcoholic fermentation occurs in yeast and produces ethanol and CO₂.',
            'Aerobic respiration makes much more ATP than fermentation but requires oxygen.'
          ],
          [
            ['Fermentation', 'Anaerobic ATP production that recycles NAD⁺ without using oxygen.'],
            ['Lactic acid fermentation', 'Fermentation that turns pyruvate into lactic acid and recycles NAD⁺.'],
            ['Alcoholic fermentation', 'Fermentation that turns pyruvate into ethanol and CO₂.'],
            ['Anaerobic', 'A process that happens without oxygen.']
          ],
          [
            ['Fermentation', 'glucose → 2 ATP + lactate (or ethanol + CO₂)', String.raw`\text{glucose} \rightarrow 2\text{ATP} + \text{lactate}`, 'Fermentation makes only a net 2 ATP per glucose and regenerates NAD⁺.'],
            ['ATP Efficiency', 'aerobic ÷ fermentation = ~32 ÷ 2 = 16×', String.raw`\dfrac{32}{2} = 16`, 'Aerobic respiration makes about 16 times more ATP than fermentation.']
          ],
          [
            { title: 'Compare ATP Yield', prompt: 'How many times more ATP does aerobic respiration make than fermentation per glucose?', steps: ['Aerobic respiration makes about 32 ATP; fermentation makes 2 ATP.', 'Divide: 32 ÷ 2 = 16 times more.'], answer: 'About 16 times more' },
            { title: 'Explain Muscle Fatigue', prompt: 'During hard exercise, muscles switch to lactic acid fermentation. Why do they feel sore?', steps: ['When oxygen runs short, muscle cells use fermentation to keep making ATP.', 'Lactic acid builds up, which contributes to muscle fatigue and soreness.'], answer: 'Lactic acid builds up when oxygen is limited.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which product is made during alcoholic fermentation?', c: ['A) Oxygen', 'B) Ethanol and CO₂', 'C) Glucose', 'D) Water'], a: 'B) Ethanol and CO₂', s: 'Yeast makes ethanol and carbon dioxide during alcoholic fermentation.' },
            { d: 'medium', t: 'calculation', p: 'A yeast cell ferments 10 glucose molecules. How many net ATP does it make?', a: '20 ATP', s: 'Fermentation makes a net 2 ATP per glucose; 10 × 2 = 20 ATP.' },
            { d: 'hard', t: 'short_answer', p: 'Why must fermentation recycle NAD⁺?', a: 'Glycolysis needs NAD⁺ to keep running; fermentation regenerates NAD⁺ so ATP production can continue without oxygen.', s: 'Without NAD⁺, glycolysis would stop.' }
          ]
        )
      ])
    ]
  }
];
