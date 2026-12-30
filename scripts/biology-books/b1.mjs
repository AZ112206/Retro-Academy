// standard.part1.mjs — Biology [Standard] Units 1–2 (Chapters 1–4, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: The Nature of Life & Biomolecules',
    summary: 'Learn how biologists study life, how microscopes work, and how water and biomolecules support living things.',
    chapters: [
      C('Science of Biology, Microscopes & Lab Safety', [
        S('Characteristics of Life & the Scientific Method',
          [
            'Biology is the study of living things and how they interact with their environment.',
            'Living things share characteristics such as being made of cells, using energy, maintaining homeostasis, growing, responding, and reproducing.',
            'The scientific method moves from observation and question to hypothesis, experiment, data collection, and conclusion.',
            'In an experiment, the independent variable is changed, the dependent variable is measured, and constants are kept the same.',
            'A control group gives a baseline for comparison so the effect of the variable can be judged.'
          ],
          [
            ['biology', 'The study of living things and how they interact with the environment.'],
            ['organism', 'A single living thing, such as a plant, animal, or bacterium.'],
            ['cell', 'The smallest unit of life that can carry out all life processes.'],
            ['homeostasis', 'The maintenance of a stable internal environment.'],
            ['metabolism', 'All the chemical reactions that build up or break down materials in an organism.'],
            ['hypothesis', 'A testable prediction about what will happen in an experiment.'],
            ['independent variable', 'The factor the experimenter changes on purpose.'],
            ['dependent variable', 'The result that is measured in an experiment.'],
            ['control group', 'A group kept under normal conditions for comparison.'],
            ['constant', 'A factor kept unchanged during an experiment.'],
            ['observation', 'Information gathered directly through the senses or instruments.'],
            ['inference', 'A conclusion based on observations and prior knowledge.'],
            ['Quantitative data', 'Numerical information measured or counted in an experiment.'],
            ['Qualitative data', 'Descriptive information observed with the senses, such as color or texture.']
          ],
          [],
          [
            {
              title: 'Spot the Variables',
              prompt: 'A student tests how light affects plant growth by placing one plant by a window and one in a closet. Identify the variables.',
              steps: ['The factor changed is light, so light is the independent variable.', 'The result measured is growth, so growth is the dependent variable.', 'Soil, water, and plant type should stay the same as constants.'],
              answer: 'Independent variable: light; dependent variable: plant growth; constants: soil, water, plant type'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which of these is a characteristic of all living things?', c: ['A) Made of cells', 'B) Made of metal', 'C) Never grow', 'D) Do not use energy'], a: 'A) Made of cells', s: 'Every living thing is made of one or more cells.' },
            { d: 'easy', t: 'multiple_choice', p: 'In an experiment, which variable is measured?', c: ['A) Independent variable', 'B) Dependent variable', 'C) Constant', 'D) Control group'], a: 'B) Dependent variable', s: 'The dependent variable is the result that is measured.' },
            { d: 'medium', t: 'short_answer', p: 'What is the purpose of a control group?', a: 'It provides a baseline for comparison so the effect of the changed variable can be judged.', s: 'Without a control, you cannot tell whether the change caused the result.' },
            { d: 'medium', t: 'short_answer', p: 'Give one example of an observation and one example of an inference.', a: 'Observation: the plant is 5 cm tall. Inference: the plant grew because it received more light.', s: 'Observations are direct data; inferences interpret the data.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which statement is a testable hypothesis?', c: ['A) Plants are pretty', 'B) Plants grow taller with more hours of light', 'C) Everyone loves plants', 'D) Plants are the best hobby'], a: 'B) Plants grow taller with more hours of light', s: 'A hypothesis must be testable and measurable.' }
          ],
          ['bio-std-sci-method'],
          {
            overview: [
              'Biology is the study of life and how living things interact with their surroundings. All living things share traits such as being made of cells, using energy, growing, responding, and reproducing.',
              'Biologists use the scientific method to ask questions and test ideas. They observe, form a testable hypothesis, run an experiment, collect data, and draw a conclusion.',
              'Good experiments change only one factor at a time, measure the result, keep other conditions constant, and compare results with a control group.'
            ],
            commonMisconceptions: [
              { myth: 'A hypothesis is just a random guess.', reality: 'A hypothesis is a testable prediction based on observations and prior knowledge.' },
              { myth: 'The control group receives the experimental treatment.', reality: 'The control group stays under normal conditions to provide a baseline for comparison.' }
            ],
            labOrDemo: {
              title: 'Bean Seed Germination',
              time: '30 min setup + 5 days',
              materials: 'Bean seeds, cups, soil, water, light and dark locations',
              steps: [
                'Plant equal numbers of bean seeds in identical cups of soil.',
                'Keep water, soil, and temperature the same for all cups.',
                'Place one group in light and one group in darkness.',
                'Record germination and growth for several days.',
                'Compare the light and dark groups to see the effect of light.'
              ],
              takeaway: 'Changing one variable while keeping others constant shows cause and effect in living things.'
            }
          }
        ),
        S('Compound Microscopes & Magnification',
          [
            'A compound light microscope uses an ocular lens and an objective lens to magnify a specimen.',
            'Total magnification equals the ocular magnification multiplied by the objective magnification.',
            'Coarse adjustment is used first for rough focus, then fine adjustment for a sharp image.',
            'Resolution is the ability to see two close points as separate; higher magnification does not always mean clearer detail.',
            'A wet mount places a specimen in a drop of water under a coverslip for viewing.'
          ],
          [
            ['compound light microscope', 'A microscope that uses two lenses to magnify small objects.'],
            ['ocular lens (eyepiece)', 'The lens you look through, usually magnifying 10x.'],
            ['objective lens', 'The lens near the specimen that provides 4x, 10x, 40x, or 100x magnification.'],
            ['stage', 'The platform that holds the slide.'],
            ['diaphragm', 'The part that controls how much light reaches the specimen.'],
            ['coarse adjustment knob', 'The knob used for large focus changes at low power.'],
            ['fine adjustment knob', 'The knob used for small, precise focus changes.'],
            ['field of view', 'The circular area seen through the microscope.'],
            ['resolution', 'The ability to distinguish two close points as separate.'],
            ['wet mount', 'A slide prepared with a specimen in a drop of water.']
          ],
          [
            ['Total Magnification', 'M_total = M_ocular x M_objective', String.raw`\text{Total Magnification} = M_{\text{ocular}} \times M_{\text{objective}}`, 'M_ocular = eyepiece magnification, M_objective = objective magnification', 'multiply the two lens powers']
          ],
          [
            {
              title: 'Calculate Total Magnification',
              prompt: 'A microscope has a 10x ocular lens and a 40x objective lens. What is the total magnification?',
              steps: ['Given: M_ocular = 10x and M_objective = 40x.', 'Formula: M_total = M_ocular x M_objective.', 'Substitute: 10 x 40 = 400.', 'Answer with units: 400x.'],
              answer: '400x'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A microscope has a 10x eyepiece and a 10x objective. What is the total magnification?', c: ['A) 20x', 'B) 100x', 'C) 10x', 'D) 1000x'], a: 'B) 100x', s: '10 x 10 = 100x.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which knob should be used for precise focusing at high power?', c: ['A) Coarse adjustment knob', 'B) Fine adjustment knob', 'C) Stage clip', 'D) Diaphragm'], a: 'B) Fine adjustment knob', s: 'The fine adjustment knob makes small focus changes.' },
            { d: 'medium', t: 'short_answer', p: 'A microscope has a 10x ocular lens and a 4x objective lens. What is the total magnification?', a: '40x', s: '10 x 4 = 40x.' },
            { d: 'medium', t: 'short_answer', p: 'Why should the coarse adjustment knob not be used at high power?', a: 'It can move the lens too far and crack the slide or damage the lens.', s: 'Coarse adjustment makes large movements.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which part controls the amount of light reaching the specimen?', c: ['A) Stage', 'B) Diaphragm', 'C) Ocular lens', 'D) Coverslip'], a: 'B) Diaphragm', s: 'The diaphragm adjusts light intensity.' }
          ],
          ['bio-std-microscope'],
          {
            overview: [
              'A compound light microscope magnifies small objects by using two lenses together. The ocular lens and the objective lens multiply each other\'s power.',
              'Focusing starts with the coarse adjustment knob and finishes with the fine adjustment knob. The diaphragm controls light, and the stage holds the slide.',
              'Total magnification is found by multiplying the two lens powers. Resolution, not just magnification, determines how much detail can be seen.'
            ],
            commonMisconceptions: [
              { myth: 'Higher magnification always shows more detail.', reality: 'Detail depends on resolution; empty magnification only makes a blurry image larger.' },
              { myth: 'The coarse adjustment knob is safe to use at high power.', reality: 'Coarse adjustment can move the lens too far and crack the slide.' }
            ],
            labOrDemo: {
              title: 'Onion Cell Wet Mount',
              time: '20 min',
              materials: 'Onion, slide, coverslip, water, iodine, microscope',
              steps: [
                'Place a drop of water on a clean slide.',
                'Add a thin piece of onion skin and a drop of iodine.',
                'Lower a coverslip to avoid air bubbles.',
                'Start on low power and focus with coarse then fine adjustment.',
                'Switch to higher power and observe cell walls and nuclei.'
              ],
              takeaway: 'Wet mounts let living or preserved cells be viewed with proper focus and light.'
            }
          }
        )
      ]),
      C('Water, Carbon & the 4 Biomolecules', [
        S('Properties of Water & the pH Scale',
          [
            'Water is a polar molecule with slightly positive hydrogen ends and a slightly negative oxygen end.',
            'Hydrogen bonds between water molecules cause cohesion, adhesion, surface tension, and capillary action.',
            'Water is an excellent solvent because its polarity attracts and surrounds charged particles.',
            'The pH scale runs from 0 to 14, with acids below 7, bases above 7, and neutral at 7.',
            'Buffers help keep pH stable in living systems.'
          ],
          [
            ['polar molecule', 'A molecule with slightly charged ends, such as water.'],
            ['hydrogen bond', 'A weak attraction between a hydrogen atom and an electronegative atom.'],
            ['cohesion', 'The attraction between water molecules.'],
            ['adhesion', 'The attraction between water and other surfaces.'],
            ['surface tension', 'The inward pull of water molecules at the surface.'],
            ['capillary action', 'The movement of water in narrow spaces against gravity.'],
            ['solvent', 'A substance that dissolves other substances.'],
            ['solute', 'A substance that is dissolved in a solvent.'],
            ['acid', 'A substance that releases hydrogen ions and has pH below 7.'],
            ['base', 'A substance that accepts hydrogen ions and has pH above 7.'],
            ['pH scale', 'A 0-14 scale measuring acidity and basicity.'],
            ['buffer', 'A substance that resists changes in pH.']
          ],
          [
            ['pH and pOH', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'pH = acidity, pOH = basicity measure', 'the two values sum to 14'],
            ['pH', 'pH = −log[H⁺]', String.raw`\text{pH} = -\log[\text{H}^+]`, '[H⁺] = hydrogen ion concentration (M)', 'lower pH means higher hydrogen ion concentration']
          ],
          [
            {
              title: 'Find pOH from pH',
              prompt: 'A solution has pH 3. What is its pOH?',
              steps: ['Given: pH = 3.', 'Formula: pH + pOH = 14.', 'Substitute: 3 + pOH = 14.', 'Solve: pOH = 11.'],
              answer: 'pOH = 11'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Why is water called a polar molecule?', c: ['A) It has no charge anywhere', 'B) Its ends have slight opposite charges', 'C) It is always frozen', 'D) It has no atoms'], a: 'B) Its ends have slight opposite charges', s: 'The oxygen end is slightly negative and the hydrogen ends slightly positive.' },
            { d: 'easy', t: 'multiple_choice', p: 'A solution with pH 2 is best described as', c: ['A) Strongly acidic', 'B) Neutral', 'C) Strongly basic', 'D) A buffer'], a: 'A) Strongly acidic', s: 'Low pH means high acidity.' },
            { d: 'medium', t: 'short_answer', p: 'If a solution has pH 9, what is its pOH?', a: '5', s: '9 + pOH = 14, so pOH = 5.' },
            { d: 'medium', t: 'short_answer', p: 'Name two reasons water is important for living things.', a: 'Water dissolves substances and helps regulate temperature inside organisms.', s: 'Water is a solvent and has a high heat capacity.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which property of water helps it move up a plant stem?', c: ['A) Cohesion only', 'B) Adhesion and cohesion', 'C) Surface tension only', 'D) Density'], a: 'B) Adhesion and cohesion', s: 'Adhesion to walls and cohesion between molecules produce capillary action.' }
          ],
          ['bio-std-water-polarity'],
          {
            overview: [
              'Water is a polar molecule, so its molecules attract one another through hydrogen bonds. This gives water cohesion, adhesion, surface tension, and capillary action.',
              'Because water is polar, it dissolves many substances and acts as a solvent in cells. The pH scale measures acidity and basicity from 0 to 14.',
              'Buffers help organisms keep pH within a narrow range, which is important for enzymes and cell function.'
            ],
            commonMisconceptions: [
              { myth: 'Pure water has no hydrogen ions.', reality: 'Even pure water contains a small number of hydrogen ions; pH 7 means neutral, not zero ions.' },
              { myth: 'Cohesion and adhesion are the same thing.', reality: 'Cohesion is water attracting water; adhesion is water attracting other surfaces.' }
            ],
            labOrDemo: {
              title: 'pH Paper Test',
              time: '15 min',
              materials: 'pH paper, water, vinegar, baking soda solution, lemon juice',
              steps: [
                'Dip pH paper into each liquid.',
                'Compare the color to the pH scale.',
                'Record which liquids are acidic, neutral, or basic.',
                'Add a buffer solution and test pH again.',
                'Observe how buffering resists pH change.'
              ],
              takeaway: 'pH paper shows acidity and basicity, and buffers help stabilize pH.'
            }
          }
        ),
        S('The 4 Biomolecules (Carbs, Lipids, Proteins, Nucleic Acids)',
          [
            'Carbohydrates are sugars and starches that provide quick energy and structural support.',
            'Lipids are fats and oils that store long-term energy, form cell membranes, and repel water.',
            'Proteins are chains of amino acids that build structures and speed reactions as enzymes.',
            'Nucleic acids are DNA and RNA, which store and carry genetic instructions.',
            'Monomers join by dehydration synthesis and polymers split by hydrolysis.'
          ],
          [
            ['biomolecule (macromolecule)', 'A large molecule built from smaller units and important to life.'],
            ['monomer', 'A small building block of a larger molecule.'],
            ['polymer', 'A large molecule made of repeating monomers.'],
            ['carbohydrate', 'A sugar or starch used for energy and structure.'],
            ['monosaccharide', 'A single sugar unit such as glucose.'],
            ['polysaccharide', 'A carbohydrate made of many sugar units.'],
            ['lipid', 'A fat or oil that stores energy and forms membranes.'],
            ['fatty acid', 'A building block of many lipids.'],
            ['protein', 'A chain of amino acids that builds structures or speeds reactions.'],
            ['amino acid', 'The monomer of a protein.'],
            ['nucleic acid', 'DNA or RNA, a molecule that stores or carries genetic information.'],
            ['nucleotide', 'The monomer of a nucleic acid.'],
            ['dehydration synthesis', 'A reaction that joins monomers by removing water.'],
            ['hydrolysis', 'A reaction that splits polymers by adding water.'],
            ['Glycogen', 'A storage polysaccharide made of glucose units in animals and fungi.'],
            ['Cellulose', 'A structural polysaccharide that makes up plant cell walls.'],
            ['Starch', 'A storage polysaccharide made of glucose units in plants.']
          ],
          [],
          [
            {
              title: 'Match Macromolecule to Job',
              prompt: 'Which macromolecule stores long-term energy and forms cell membranes?',
              steps: ['Recall that fats and oils are lipids.', 'Lipids store energy for long periods and make up the cell membrane.'],
              answer: 'Lipids'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which macromolecule is made of amino acids?', c: ['A) Protein', 'B) Carbohydrate', 'C) Lipid', 'D) Water'], a: 'A) Protein', s: 'Proteins are built from amino acid chains.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which macromolecule is the main long-term energy storage molecule?', c: ['A) Carbohydrate', 'B) Lipid', 'C) Protein', 'D) Nucleic acid'], a: 'B) Lipid', s: 'Lipids store energy for long periods.' },
            { d: 'medium', t: 'short_answer', p: 'What is the main job of nucleic acids?', a: 'They store and carry genetic instructions for building proteins and running the cell.', s: 'DNA stores information and RNA carries it.' },
            { d: 'medium', t: 'short_answer', p: 'How do monomers become polymers?', a: 'They join by dehydration synthesis, which removes water.', s: 'Dehydration synthesis builds polymers.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which process breaks a polymer into monomers?', c: ['A) Dehydration synthesis', 'B) Hydrolysis', 'C) Diffusion', 'D) Osmosis'], a: 'B) Hydrolysis', s: 'Hydrolysis adds water to split polymers.' }
          ],
          ['bio-std-biomolecules'],
          {
            overview: [
              'Living things are built from four major biomolecules: carbohydrates, lipids, proteins, and nucleic acids. Each has a distinct structure and function.',
              'Carbohydrates provide quick energy and structure, lipids store energy and form membranes, proteins build structures and catalyze reactions, and nucleic acids store genetic information.',
              'Small monomers join into large polymers by dehydration synthesis. Polymers can be broken back into monomers by hydrolysis.'
            ],
            commonMisconceptions: [
              { myth: 'All carbohydrates are unhealthy sugars.', reality: 'Carbohydrates include sugars, starches, and fibers with many important biological roles.' },
              { myth: 'Proteins are only for building muscle.', reality: 'Proteins also act as enzymes, hormones, transporters, and structural supports.' }
            ],
            labOrDemo: {
              title: 'Food Molecule Tests',
              time: '25 min',
              materials: 'Benedict\'s solution, iodine, brown paper, protein test strips, food samples',
              steps: [
                'Test a sugar solution with Benedict\'s solution and heat it.',
                'Test starch with iodine and observe the color change.',
                'Rub a food sample on brown paper to check for lipids.',
                'Use a test strip to check for protein.',
                'Record which biomolecules are present in each food.'
              ],
              takeaway: 'Chemical tests reveal which biomolecules are present in foods.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Cell Structure & Transport',
    summary: 'Compare cell types, explore organelles, and see how materials cross the cell membrane.',
    chapters: [
      C('Prokaryotes, Eukaryotes & Organelles', [
        S('Prokaryotic vs. Eukaryotic Cells',
          [
            'Cell theory states that all living things are made of cells and new cells come from existing cells.',
            'Prokaryotic cells are small, simple cells without a nucleus or membrane-bound organelles.',
            'Eukaryotic cells have a nucleus and membrane-bound organelles.',
            'Prokaryotes include bacteria and archaea; eukaryotes include plants, animals, fungi, and protists.',
            'Both cell types have a plasma membrane, cytoplasm, ribosomes, and genetic material.'
          ],
          [
            ['cell theory', 'The idea that all living things are made of cells and new cells come from old cells.'],
            ['prokaryote', 'A simple cell without a nucleus or membrane-bound organelles.'],
            ['eukaryote', 'A cell with a nucleus and membrane-bound organelles.'],
            ['nucleus', 'The organelle that stores DNA and controls the cell.'],
            ['nucleoid', 'The region in a prokaryote where DNA is located.'],
            ['cytoplasm', 'The jelly-like material inside the cell.'],
            ['plasma membrane', 'The membrane that surrounds and protects the cell.'],
            ['ribosome', 'The structure that builds proteins.'],
            ['flagellum', 'A tail-like structure that helps some cells move.'],
            ['unicellular', 'Made of a single cell.'],
            ['multicellular', 'Made of many cells.'],
            ['Stem cell', 'A cell that can divide and become different specialized cell types.'],
            ['Cell differentiation', 'The process by which a cell becomes specialized for a specific job.']
          ],
          [],
          [
            {
              title: 'Classify the Cell',
              prompt: 'A cell has a nucleus and mitochondria. Is it a prokaryote or a eukaryote?',
              steps: ['A nucleus and membrane-bound organelles are found only in eukaryotes.', 'Having a nucleus and mitochondria means it is a eukaryote.'],
              answer: 'Eukaryote'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which structure is found in eukaryotic cells but not in prokaryotic cells?', c: ['A) Cell membrane', 'B) Nucleus', 'C) Ribosome', 'D) Cytoplasm'], a: 'B) Nucleus', s: 'Prokaryotes have no true nucleus.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which organisms are prokaryotes?', c: ['A) Plants and animals', 'B) Bacteria and archaea', 'C) Fungi and protists', 'D) All multicellular organisms'], a: 'B) Bacteria and archaea', s: 'Bacteria and archaea are prokaryotes.' },
            { d: 'medium', t: 'short_answer', p: 'Why are most cells very small?', a: 'Small cells have more surface area compared with their volume, so materials can enter and leave quickly enough.', s: 'A higher surface-area-to-volume ratio helps transport keep up with the cell.' },
            { d: 'medium', t: 'short_answer', p: 'Name one structure found in both prokaryotic and eukaryotic cells.', a: 'Plasma membrane (or cytoplasm, ribosome, DNA).', s: 'Both cell types share basic structures.' },
            { d: 'medium', t: 'multiple_choice', p: 'Where is DNA located in a prokaryotic cell?', c: ['A) In the nucleus', 'B) In the nucleoid', 'C) In the ribosome', 'D) In the vacuole'], a: 'B) In the nucleoid', s: 'Prokaryotes have a nucleoid region instead of a nucleus.' }
          ],
          ['bio-std-prok-euk'],
          {
            overview: [
              'Cell theory says all living things are made of cells and new cells come from existing cells. Cells may be prokaryotic or eukaryotic.',
              'Prokaryotic cells are small and lack a nucleus and membrane-bound organelles. Eukaryotic cells are larger and contain a nucleus and specialized organelles.',
              'Both cell types use a plasma membrane, cytoplasm, ribosomes, and DNA to carry out life processes.'
            ],
            commonMisconceptions: [
              { myth: 'Prokaryotes have no DNA.', reality: 'Prokaryotes have DNA, but it is not enclosed in a nucleus.' },
              { myth: 'All small cells are prokaryotes.', reality: 'Some eukaryotic cells, such as yeast, are also very small.' }
            ],
            labOrDemo: {
              title: 'Cell Type Comparison',
              time: '20 min',
              materials: 'Prepared slides of bacteria and plant cells, microscope',
              steps: [
                'View a bacterial smear on low and high power.',
                'View a plant cell slide on low and high power.',
                'Compare size, shape, and visible structures.',
                'Look for a nucleus in the plant cell.',
                'Summarize the differences between the two cell types.'
              ],
              takeaway: 'Microscopy reveals the structural differences between prokaryotic and eukaryotic cells.'
            }
          }
        ),
        S('Plant vs. Animal Cell Organelles',
          [
            'Organelles are specialized structures that perform specific jobs inside a cell.',
            'Mitochondria release energy from food during cellular respiration.',
            'The endoplasmic reticulum and Golgi apparatus help make, fold, and ship proteins.',
            'Plant cells have a cell wall, chloroplasts, and a large central vacuole.',
            'Animal cells have small vacuoles and centrioles but no cell wall or chloroplasts.'
          ],
          [
            ['organelle', 'A tiny structure inside a cell that has a specific job.'],
            ['mitochondria', 'Organelles that release energy from food.'],
            ['endoplasmic reticulum (rough/smooth)', 'A membrane network that makes and transports proteins and lipids.'],
            ['Golgi apparatus', 'An organelle that modifies, packages, and ships proteins.'],
            ['lysosome', 'An organelle that breaks down waste materials.'],
            ['vacuole', 'A storage sac inside a cell.'],
            ['central vacuole', 'A large plant-cell vacuole that stores water and maintains turgor.'],
            ['chloroplast', 'A plant-cell organelle that captures light energy for photosynthesis.'],
            ['cell wall', 'A stiff outer layer that supports and protects plant cells.'],
            ['cytoskeleton', 'A network of fibers that gives the cell shape and helps it move.'],
            ['centriole', 'A structure that helps organize cell division in animal cells.']
          ],
          [],
          [
            {
              title: 'Match Organelle to Job',
              prompt: 'Which organelle releases energy from food, and in which cell type is it found?',
              steps: ['Energy release from food happens in the mitochondria.', 'Mitochondria are present in both plant and animal cells.'],
              answer: 'Mitochondria, found in both plant and animal cells'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle is called the control center of the cell?', c: ['A) Nucleus', 'B) Vacuole', 'C) Ribosome', 'D) Cell wall'], a: 'A) Nucleus', s: 'The nucleus stores DNA and directs cell activities.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle is found in plant cells but not animal cells?', c: ['A) Mitochondrion', 'B) Chloroplast', 'C) Ribosome', 'D) Nucleus'], a: 'B) Chloroplast', s: 'Chloroplasts are plant-cell organelles.' },
            { d: 'medium', t: 'short_answer', p: 'Name one organelle found in plant cells but not in animal cells.', a: 'Chloroplast (or cell wall or a large central vacuole).', s: 'Plant cells have chloroplasts, a cell wall, and a large vacuole.' },
            { d: 'medium', t: 'short_answer', p: 'What is the main job of the Golgi apparatus?', a: 'It modifies, packages, and ships proteins.', s: 'The Golgi apparatus processes proteins for use or export.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which organelle breaks down waste materials?', c: ['A) Lysosome', 'B) Chloroplast', 'C) Vacuole', 'D) Cell wall'], a: 'A) Lysosome', s: 'Lysosomes contain digestive enzymes.' }
          ],
          ['bio-std-plant-animal'],
          {
            overview: [
              'Organelles divide the work of the cell. The nucleus controls activities, mitochondria release energy, and the ER and Golgi process proteins.',
              'Plant and animal cells share many organelles, but plant cells also have a cell wall, chloroplasts, and a large central vacuole.',
              'Animal cells have centrioles and smaller vacuoles, while plant cells rely on their wall and central vacuole for support.'
            ],
            commonMisconceptions: [
              { myth: 'Mitochondria are found only in animal cells.', reality: 'Plant cells also have mitochondria for cellular respiration.' },
              { myth: 'The cell wall and cell membrane are the same structure.', reality: 'The wall is a rigid outer support; the membrane is a flexible selective barrier.' }
            ],
            labOrDemo: {
              title: 'Plant and Animal Cell Slides',
              time: '20 min',
              materials: 'Elodea leaf, cheek cell slide, microscope',
              steps: [
                'View an Elodea leaf cell and identify chloroplasts and the cell wall.',
                'View a cheek cell and identify the nucleus and cell membrane.',
                'Draw and label both cells.',
                'Compare shared and unique structures.',
                'Explain how each cell type meets its needs.'
              ],
              takeaway: 'Microscopy shows which organelles are shared and which are unique to plant or animal cells.'
            }
          }
        )
      ]),
      C('Cell Membrane, Diffusion & Osmosis', [
        S('Fluid Mosaic Cell Membrane',
          [
            'The cell membrane is a phospholipid bilayer with proteins embedded throughout.',
            'Hydrophilic heads face the water, while hydrophobic tails point inward.',
            'The fluid mosaic model describes the membrane as flexible and dynamic.',
            'Selective permeability allows some materials to cross while blocking others.',
            'Transport proteins, channel proteins, and receptor proteins help move and detect molecules.'
          ],
          [
            ['cell membrane', 'The flexible barrier that surrounds and protects the cell.'],
            ['phospholipid bilayer', 'Two layers of lipid molecules that make up the membrane.'],
            ['hydrophilic', 'Water-attracting.'],
            ['hydrophobic', 'Water-repelling.'],
            ['fluid mosaic model', 'The idea that the membrane is a flexible layer of lipids and proteins.'],
            ['selective permeability', 'Allowing some materials through while blocking others.'],
            ['transport protein', 'A membrane protein that moves specific substances across.'],
            ['channel protein', 'A protein that forms a pore for specific molecules.'],
            ['cholesterol', 'A lipid that helps stabilize membrane fluidity.'],
            ['receptor protein', 'A protein that binds signaling molecules.']
          ],
          [],
          [
            {
              title: 'Why the Membrane Is Selective',
              prompt: 'Why can small nonpolar molecules cross the membrane easily?',
              steps: ['The membrane interior is made of hydrophobic tails.', 'Small nonpolar molecules dissolve in this oily interior and pass through.'],
              answer: 'They can pass through the hydrophobic lipid interior.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which model describes the cell membrane as flexible with moving proteins?', c: ['A) Lock and key model', 'B) Fluid mosaic model', 'C) Cell theory', 'D) Double helix model'], a: 'B) Fluid mosaic model', s: 'The fluid mosaic model describes the dynamic membrane.' },
            { d: 'easy', t: 'multiple_choice', p: 'In a phospholipid bilayer, the tails are', c: ['A) Hydrophilic', 'B) Hydrophobic', 'C) Charged', 'D) Protein'], a: 'B) Hydrophobic', s: 'The tails repel water.' },
            { d: 'medium', t: 'short_answer', p: 'What does selective permeability mean?', a: 'It means the membrane allows some materials to pass while blocking others.', s: 'Selective permeability controls entry and exit.' },
            { d: 'medium', t: 'short_answer', p: 'Name one job of a membrane protein.', a: 'Transporting molecules across the membrane (or receiving signals).', s: 'Membrane proteins have many roles.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which part of a phospholipid faces the water?', c: ['A) Hydrophobic tails', 'B) Hydrophilic heads', 'C) Cholesterol', 'D) Channel protein'], a: 'B) Hydrophilic heads', s: 'Hydrophilic heads attract water.' }
          ],
          ['bio-std-membrane'],
          {
            overview: [
              'The cell membrane is a phospholipid bilayer with proteins embedded in it. Hydrophilic heads face the water, while hydrophobic tails form the interior.',
              'This structure makes the membrane selectively permeable, allowing some substances to cross while blocking others.',
              'Transport and receptor proteins help move specific molecules and detect chemical signals.'
            ],
            commonMisconceptions: [
              { myth: 'The cell membrane is a solid wall.', reality: 'It is a flexible, dynamic bilayer that can change shape.' },
              { myth: 'All molecules cross the membrane freely.', reality: 'The membrane blocks many substances and uses proteins for specific transport.' }
            ],
            labOrDemo: {
              title: 'Membrane Model',
              time: '15 min',
              materials: 'Pipe cleaners, beads, paper, markers',
              steps: [
                'Build a two-row model of phospholipids with heads and tails.',
                'Add protein channels made of pipe cleaners.',
                'Show which molecules can pass through the lipid interior.',
                'Show which molecules need a channel.',
                'Explain selective permeability using the model.'
              ],
              takeaway: 'A simple model shows why the membrane is selective.'
            }
          }
        ),
        S('Passive Transport, Osmosis & Active Transport',
          [
            'Passive transport moves substances down their concentration gradient without energy.',
            'Diffusion moves particles from high to low concentration.',
            'Osmosis is the diffusion of water across a membrane toward higher solute concentration.',
            'Active transport moves substances against the gradient and requires energy.',
            'Endocytosis and exocytosis move large materials into and out of the cell.'
          ],
          [
            ['passive transport', 'Movement across a membrane that needs no energy.'],
            ['concentration gradient', 'The difference in concentration of a substance across a space.'],
            ['diffusion', 'Movement of particles from high to low concentration.'],
            ['facilitated diffusion', 'Diffusion through a transport protein.'],
            ['osmosis', 'Movement of water across a membrane toward higher solute concentration.'],
            ['isotonic', 'Having equal solute concentration on both sides of a membrane.'],
            ['hypotonic', 'Having lower solute concentration outside the cell.'],
            ['hypertonic', 'Having higher solute concentration outside the cell.'],
            ['turgor pressure', 'The pressure of water pushing against the cell wall.'],
            ['active transport', 'Movement of particles against the concentration gradient using energy.'],
            ['endocytosis', 'Taking materials into the cell by membrane vesicles.'],
            ['exocytosis', 'Releasing materials from the cell by vesicles.'],
            ['Plasmolysis', 'The shrinking of a plant cell cytoplasm away from the cell wall when water leaves the cell.']
          ],
          [
            ['Osmosis Direction', 'Water moves: hypotonic → hypertonic (high water → low water)', String.raw`\text{hypotonic} \rightarrow \text{hypertonic}`, 'net water movement across a semipermeable membrane', 'water moves toward higher solute concentration']
          ],
          [
            {
              title: 'Predict Water Movement',
              prompt: 'A cell with 1% salt sits in water with 5% salt. Which way does water move?',
              steps: ['Water moves toward the side with more dissolved particles.', 'The outside solution has more salt, so water leaves the cell.'],
              answer: 'Water moves out of the cell.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Diffusion moves particles in which direction?', c: ['A) Low to high concentration', 'B) High to low concentration', 'C) Only upward', 'D) Never moves'], a: 'B) High to low concentration', s: 'Diffusion is movement down the concentration gradient.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which process requires energy?', c: ['A) Osmosis', 'B) Diffusion', 'C) Active transport', 'D) Passive transport'], a: 'C) Active transport', s: 'Active transport moves substances against the gradient and needs energy.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a plant wilt when placed in salt water?', a: 'Water moves out of the cells by osmosis, so the cells lose water and the plant droops.', s: 'The salt water has a higher solute concentration than the cell.' },
            { d: 'medium', t: 'short_answer', p: 'What happens to an animal cell in a hypotonic solution?', a: 'Water enters the cell, so it may swell and burst.', s: 'Lower outside solute concentration drives water inward.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which term describes equal solute concentration on both sides of a membrane?', c: ['A) Hypertonic', 'B) Hypotonic', 'C) Isotonic', 'D) Osmotic'], a: 'C) Isotonic', s: 'Isotonic means equal concentration.' }
          ],
          ['bio-std-tonicity'],
          {
            overview: [
              'Passive transport moves substances down their concentration gradient without using energy. Diffusion moves particles from high to low concentration.',
              'Osmosis is the diffusion of water toward higher solute concentration. Tonicity describes how solutions affect cell shape.',
              'Active transport uses energy to move substances against their gradient. Endocytosis and exocytosis handle large materials.'
            ],
            commonMisconceptions: [
              { myth: 'Osmosis is the diffusion of solute.', reality: 'Osmosis is the diffusion of water, not solute.' },
              { myth: 'Active transport follows the concentration gradient.', reality: 'Active transport moves substances against the gradient and requires energy.' }
            ],
            labOrDemo: {
              title: 'Potato Osmosis',
              time: '30 min',
              materials: 'Potato pieces, salt solutions, water, balance',
              steps: [
                'Weigh potato pieces.',
                'Place them in distilled water and in salt solutions.',
                'Wait 20 minutes.',
                'Blot and weigh each piece again.',
                'Compare mass changes to identify water movement.'
              ],
              takeaway: 'Mass changes show whether water entered or left the potato cells.'
            }
          }
        )
      ])
    ]
  }
];
