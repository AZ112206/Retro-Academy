// standard.part1.mjs — standard units 1–2 (chapters 1–6).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Foundations of Life',
    summary: 'Learn how biologists ask questions, what living things are made of, and how cells are built.',
    chapters: [
      C('What Is Biology? & The Scientific Method', [
        S('The Study of Life & Its Characteristics',
          [
            'Biology is the study of living things and how they interact with their environment.',
            'All living things share traits: they are made of cells, use energy, respond to their surroundings, grow, and reproduce.',
            'Biologists study life at many levels, from molecules and cells to ecosystems and the whole planet.'
          ],
          [
            ['Biology', 'The study of living things and how they interact with the environment.'],
            ['Organism', 'A single living thing, such as a plant, animal, or bacterium.'],
            ['Cell', 'The smallest unit of life that can carry out all life processes.']
          ],
          [
            ['Cell Theory', 'all living things are made of cells', String.raw`\text{all living things are made of cells}`, 'Cells come from other cells and carry out life processes.']
          ],
          [
            { title: 'Identify a Living Trait', prompt: 'A plant bends toward sunlight. Which characteristic of life does this show?', steps: ['Living things respond to their environment.', 'Bending toward light is a response to a stimulus, so it shows responsiveness.'], answer: 'Response to the environment' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which of these is a characteristic of all living things?', c: ['A) Made of cells', 'B) Made of metal', 'C) Never grow', 'D) Do not use energy'], a: 'A) Made of cells', s: 'Every living thing is made of one or more cells.' },
            { d: 'medium', t: 'short_answer', p: 'Give one example of how an organism responds to its environment.', a: 'A plant growing toward light is a response to its environment.', s: 'Responsiveness means reacting to a stimulus such as light, heat, or food.' }
          ]
        ),
        S('The Scientific Method & Experiments',
          [
            'The scientific method is a set of steps scientists use to test ideas and answer questions.',
            'A hypothesis is a testable prediction that can be supported or rejected by evidence.',
            'In an experiment, the independent variable is changed, the dependent variable is measured, and all other conditions are kept the same.'
          ],
          [
            ['Hypothesis', 'A testable prediction about what will happen in an experiment.'],
            ['Independent variable', 'The one thing the experimenter changes on purpose.'],
            ['Dependent variable', 'The result that is measured in an experiment.'],
            ['Control group', 'A group kept under normal conditions for comparison.']
          ],
          [
            ['Scientific Method', 'steps: observe → question → hypothesis → test → conclude', String.raw`\text{observe} \rightarrow \text{question} \rightarrow \text{hypothesis} \rightarrow \text{test} \rightarrow \text{conclude}`, 'A repeated set of steps used to investigate a question.']
          ],
          [
            { title: 'Spot the Variables', prompt: 'A student tests how light affects plant growth. She puts one plant by a window and one in a closet. What are the independent and dependent variables?', steps: ['The factor she changes is light exposure, so light is the independent variable.', 'The result she measures is plant growth, so growth is the dependent variable.'], answer: 'Independent variable: light; dependent variable: plant growth' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is a testable hypothesis?', c: ['A) Plants are pretty', 'B) Plants grow taller with more hours of light', 'C) Plants are the best hobby', 'D) Everyone loves plants'], a: 'B) Plants grow taller with more hours of light', s: 'A hypothesis must be testable and measurable.' },
            { d: 'medium', t: 'short_answer', p: 'Why does an experiment need a control group?', a: 'The control group gives a baseline for comparison so the effect of the variable can be judged.', s: 'Without a control, you cannot tell whether the change caused the result.' }
          ],
          []
        )
      ]),
      C('Chemistry of Life (Water, Carbs, Lipids, Proteins, Nucleic Acids)', [
        S('Atoms, Water & the Molecules of Life',
          [
            'Living things are made of atoms, mostly carbon, hydrogen, oxygen, nitrogen, and phosphorus.',
            'Water is essential to life because it dissolves many substances, helps control temperature, and takes part in chemical reactions.',
            'Water is a polar molecule: its oxygen end has a slight negative charge and its hydrogen ends have a slight positive charge.'
          ],
          [
            ['Molecule', 'Two or more atoms joined together by chemical bonds.'],
            ['Polar molecule', 'A molecule with slightly charged ends, such as water.'],
            ['Cohesion', 'The attraction between water molecules that holds them together.']
          ],
          [
            ['Properties of Water', 'polar · dissolves solutes · high heat capacity', String.raw`\text{polar} \cdot \text{dissolves solutes} \cdot \text{high heat capacity}`, 'Water is polar, dissolves many solutes, and resists temperature change.']
          ],
          [
            { title: 'Why Water Dissolves Salt', prompt: 'Explain why table salt dissolves well in water.', steps: ['Salt is made of charged ions.', 'Water molecules are polar, so their charged ends pull the ions apart and surround them.'], answer: 'Water is polar, so its ends attract and separate the charged ions of salt.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Why is water called a polar molecule?', c: ['A) It has no charge anywhere', 'B) Its ends have slight opposite charges', 'C) It is always frozen', 'D) It has no atoms'], a: 'B) Its ends have slight opposite charges', s: 'The oxygen end is slightly negative and the hydrogen ends slightly positive.' },
            { d: 'medium', t: 'short_answer', p: 'Name two reasons water is important for living things.', a: 'Water dissolves substances and helps regulate temperature inside organisms.', s: 'Water is a solvent and has a high heat capacity.' }
          ]
        ),
        S('Carbohydrates, Lipids, Proteins & Nucleic Acids',
          [
            'Carbohydrates are sugars and starches that give cells quick energy and structure.',
            'Lipids are fats and oils that store long-term energy, form cell membranes, and repel water.',
            'Proteins are chains of amino acids that build structures and speed up reactions as enzymes.',
            'Nucleic acids are DNA and RNA, which store and carry genetic instructions.'
          ],
          [
            ['Carbohydrate', 'A sugar or starch used for energy and structure.'],
            ['Lipid', 'A fat or oil that stores energy and forms cell membranes.'],
            ['Protein', 'A chain of amino acids that builds structures or speeds reactions.'],
            ['Nucleic acid', 'DNA or RNA, a molecule that stores or carries genetic information.']
          ],
          [
            ['Energy Storage', 'carbs = quick energy · lipids = long-term energy', String.raw`\text{carbs: quick energy} \quad \text{lipids: long-term energy}`, 'Carbohydrates supply quick energy; lipids store energy for later.']
          ],
          [
            { title: 'Match the Macromolecule', prompt: 'Which macromolecule stores long-term energy and forms cell membranes?', steps: ['Recall that fats and oils are lipids.', 'Lipids store energy for long periods and make up the cell membrane.'], answer: 'Lipids' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which macromolecule is made of amino acids?', c: ['A) Protein', 'B) Carbohydrate', 'C) Lipid', 'D) Water'], a: 'A) Protein', s: 'Proteins are built from amino acid chains.' },
            { d: 'medium', t: 'short_answer', p: 'What is the main job of nucleic acids?', a: 'They store and carry genetic instructions for building proteins and running the cell.', s: 'DNA stores information and RNA carries it.' }
          ],
          []
        )
      ]),
      C('Cell Structure & Organelles', [
        S('Cell Theory & Cell Types',
          [
            'Cell theory states that all living things are made of cells, cells are the basic unit of life, and new cells come from existing cells.',
            'Prokaryotic cells are simple cells with no nucleus or membrane-bound organelles, such as bacteria.',
            'Eukaryotic cells have a nucleus and membrane-bound organelles and make up plants, animals, fungi, and protists.'
          ],
          [
            ['Cell theory', 'The idea that all living things are made of cells and new cells come from old cells.'],
            ['Prokaryote', 'A simple cell without a nucleus or membrane-bound organelles.'],
            ['Eukaryote', 'A cell with a nucleus and membrane-bound organelles.'],
            ['Organelle', 'A tiny structure inside a cell that has a specific job.']
          ],
          [
            ['Cell Size', 'surface area ÷ volume', String.raw`\dfrac{\text{surface area}}{\text{volume}}`, 'A small cell has more surface area per unit of volume, so it can exchange materials fast.']
          ],
          [
            { title: 'Prokaryote or Eukaryote?', prompt: 'A cell has a nucleus and mitochondria. Is it a prokaryote or a eukaryote?', steps: ['A nucleus and membrane-bound organelles are found only in eukaryotes.', 'Having a nucleus and mitochondria means it is a eukaryote.'], answer: 'Eukaryote' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which structure is found in eukaryotic cells but not in prokaryotic cells?', c: ['A) Cell membrane', 'B) Nucleus', 'C) Ribosome', 'D) Cytoplasm'], a: 'B) Nucleus', s: 'Prokaryotes have no true nucleus.' },
            { d: 'medium', t: 'short_answer', p: 'Why are most cells very small?', a: 'Small cells have more surface area compared with their volume, so materials can enter and leave quickly enough.', s: 'A higher surface-area-to-volume ratio helps transport keep up with the cell.' }
          ]
        ),
        S('Organelles & Their Jobs',
          [
            'The nucleus stores DNA and controls the cell’s activities.',
            'Mitochondria release energy from food in a process called cellular respiration.',
            'Ribosomes build proteins, and the endoplasmic reticulum and Golgi apparatus help fold and ship them.',
            'Plant cells have chloroplasts for photosynthesis, a large vacuole for storage, and a cell wall for support.'
          ],
          [
            ['Nucleus', 'The organelle that stores DNA and controls the cell.'],
            ['Mitochondrion', 'The organelle that releases energy from food.'],
            ['Chloroplast', 'A plant-cell organelle that captures light energy for photosynthesis.'],
            ['Cell wall', 'A stiff outer layer that supports and protects plant cells.']
          ],
          [
            ['Cell as a Factory', 'nucleus = control room · mitochondria = power plant', String.raw`\text{nucleus: control room} \quad \text{mitochondria: power plant}`, 'Analogy: the nucleus directs the factory and mitochondria supply energy.']
          ],
          [
            { title: 'Match Organelle to Job', prompt: 'Which organelle releases energy from food, and in which cell type is it found?', steps: ['Energy release from food happens in the mitochondria.', 'Mitochondria are present in both plant and animal cells.'], answer: 'Mitochondria, found in both plant and animal cells' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle is called the control center of the cell?', c: ['A) Nucleus', 'B) Vacuole', 'C) Ribosome', 'D) Cell wall'], a: 'A) Nucleus', s: 'The nucleus stores DNA and directs cell activities.' },
            { d: 'medium', t: 'short_answer', p: 'Name one organelle found in plant cells but not in animal cells.', a: 'Chloroplast (or cell wall or a large central vacuole).', s: 'Plant cells have chloroplasts, a cell wall, and a large vacuole.' }
          ],
          ['plant-vs-animal-cell']
        )
      ])
    ]
  },
  {
    title: 'Cells at Work',
    summary: 'See how materials move into and out of cells, how cells get energy, and how one cell divides.',
    chapters: [
      C('Cell Transport (Diffusion, Osmosis, Active Transport)', [
        S('Passive Transport: Diffusion & Osmosis',
          [
            'Diffusion is the movement of particles from high concentration to low concentration until they are evenly spread.',
            'Osmosis is the diffusion of water through a membrane toward the side with more dissolved particles.',
            'Passive transport does not use energy because particles move down their concentration gradient.',
            'The cell membrane is semi-permeable: some substances can pass through it and some cannot.'
          ],
          [
            ['Diffusion', 'Movement of particles from high to low concentration.'],
            ['Osmosis', 'Movement of water across a membrane toward higher solute concentration.'],
            ['Passive transport', 'Movement across a membrane that needs no energy.'],
            ['Semi-permeable', 'Allowing only some substances to cross.']
          ],
          [
            ['Diffusion', 'high concentration → low concentration', String.raw`\text{high concentration} \rightarrow \text{low concentration}`, 'Particles spread out until the concentration is even.']
          ],
          [
            { title: 'Osmosis Direction', prompt: 'A cell with 1% salt sits in water with 5% salt. Which way does water move?', steps: ['Water moves toward the side with more dissolved particles.', 'The outside solution has more salt, so water leaves the cell.'], answer: 'Water moves out of the cell.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Diffusion moves particles in which direction?', c: ['A) Low to high concentration', 'B) High to low concentration', 'C) Only upward', 'D) Never moves'], a: 'B) High to low concentration', s: 'Diffusion is movement down the concentration gradient.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a plant wilt when placed in salt water?', a: 'Water moves out of the cells by osmosis, so the cells lose water and the plant droops.', s: 'The salt water has a higher solute concentration than the cell.' }
          ],
          ['cell-membrane-bilayer']
        ),
        S('Active Transport & the Cell Membrane',
          [
            'Active transport moves substances from low to high concentration and requires energy.',
            'The cell membrane is a phospholipid bilayer with proteins that help move materials across.',
            'Transport proteins act as doorways or pumps that carry specific molecules into or out of the cell.',
            'The cell membrane is selectively permeable, which keeps the inside of the cell stable.'
          ],
          [
            ['Active transport', 'Movement of particles against the concentration gradient using energy.'],
            ['Phospholipid bilayer', 'Two layers of lipid molecules that make up the cell membrane.'],
            ['Transport protein', 'A membrane protein that moves specific substances across the membrane.'],
            ['Selectively permeable', 'Allowing some materials through while blocking others.']
          ],
          [
            ['Active Transport', 'low → high concentration + energy', String.raw`\text{low} \rightarrow \text{high} + \text{energy}`, 'Transport proteins pump substances against their gradient using cell energy.']
          ],
          [
            { title: 'Active or Passive?', prompt: 'A cell uses energy to pump ions from low to high concentration. Is this passive or active transport?', steps: ['Movement from low to high concentration goes against the gradient.', 'Moving against the gradient requires energy, so it is active transport.'], answer: 'Active transport' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process requires energy?', c: ['A) Osmosis', 'B) Diffusion', 'C) Active transport', 'D) Passive transport'], a: 'C) Active transport', s: 'Active transport moves substances against the gradient and needs energy.' },
            { d: 'medium', t: 'short_answer', p: 'What is the main job of the cell membrane?', a: 'It controls which materials enter and leave the cell while protecting the inside.', s: 'The membrane is selectively permeable.' }
          ],
          ['cell-membrane-bilayer']
        )
      ]),
      C('Photosynthesis & Cellular Respiration (Basics)', [
        S('Photosynthesis: Making Food From Sunlight',
          [
            'Photosynthesis is the process plants use to turn sunlight, water, and carbon dioxide into glucose and oxygen.',
            'It takes place in chloroplasts, which contain the green pigment chlorophyll.',
            'Glucose stores the light energy as chemical energy that the plant can use or store.'
          ],
          [
            ['Photosynthesis', 'The process that uses sunlight to make glucose and oxygen from water and carbon dioxide.'],
            ['Chlorophyll', 'The green pigment that captures light energy in chloroplasts.'],
            ['Glucose', 'A simple sugar made during photosynthesis that stores energy.']
          ],
          [
            ['Photosynthesis', '6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂', String.raw`6\text{CO}_2 + 6\text{H}_2\text{O} + \text{light} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2`, 'Carbon dioxide + water + light energy → glucose + oxygen.']
          ],
          [
            { title: 'Products of Photosynthesis', prompt: 'What two products does a plant make during photosynthesis?', steps: ['The reaction uses carbon dioxide and water plus light.', 'The outputs are glucose for energy and oxygen as a byproduct.'], answer: 'Glucose and oxygen' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which gas do plants take in for photosynthesis?', c: ['A) Oxygen', 'B) Nitrogen', 'C) Carbon dioxide', 'D) Helium'], a: 'C) Carbon dioxide', s: 'Carbon dioxide is a raw material of photosynthesis.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plants appear green?', a: 'Chlorophyll reflects green light and absorbs other colors, so green light bounces back to our eyes.', s: 'The pigment chlorophyll absorbs mostly red and blue light.' }
          ]
        ),
        S('Cellular Respiration: Releasing Energy',
          [
            'Cellular respiration is the process cells use to release energy from glucose and store it as ATP.',
            'It needs oxygen and produces carbon dioxide and water.',
            'Photosynthesis stores energy in glucose, and cellular respiration releases that energy for the cell to use.'
          ],
          [
            ['Cellular respiration', 'The process that breaks down glucose with oxygen to release energy as ATP.'],
            ['ATP', 'The energy-carrying molecule cells use for most work.'],
            ['Mitochondrion', 'The organelle where most cellular respiration happens.']
          ],
          [
            ['Cellular Respiration', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP', String.raw`\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \rightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} + \text{ATP}`, 'Glucose + oxygen → carbon dioxide + water + energy.']
          ],
          [
            { title: 'Compare the Two Processes', prompt: 'How are photosynthesis and cellular respiration connected?', steps: ['Photosynthesis captures sunlight and stores it as chemical energy in glucose.', 'Cellular respiration breaks down glucose to release that energy as ATP.'], answer: 'Photosynthesis stores energy in glucose; cellular respiration releases it as ATP.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What gas is released during cellular respiration?', c: ['A) Oxygen', 'B) Carbon dioxide', 'C) Hydrogen', 'D) Argon'], a: 'B) Carbon dioxide', s: 'Cellular respiration produces carbon dioxide as a waste product.' },
            { d: 'medium', t: 'short_answer', p: 'Why is ATP important to a cell?', a: 'ATP carries the energy the cell needs to do work such as moving materials and building molecules.', s: 'ATP is the cell’s usable energy currency.' }
          ]
        )
      ]),
      C('Cell Division (Mitosis)', [
        S('Why Cells Divide & The Cell Cycle',
          [
            'Cells divide so that organisms can grow, repair tissues, and replace old or damaged cells.',
            'The cell cycle is the sequence of growth, DNA copying, and division that a cell goes through.',
            'Before a cell divides, it must copy its DNA so each new cell gets a complete set of instructions.'
          ],
          [
            ['Cell cycle', 'The repeating steps of growth, DNA copying, and division in a cell.'],
            ['Chromosome', 'A coiled structure of DNA and protein that carries genetic information.'],
            ['DNA replication', 'The process of making an exact copy of a cell’s DNA.']
          ],
          [
            ['Cell Division Result', '1 parent cell → 2 identical daughter cells', String.raw`1 \text{ parent cell} \rightarrow 2 \text{ identical daughter cells}`, 'Mitosis produces two daughter cells with the same chromosome number as the parent.']
          ],
          [
            { title: 'Counting Chromosomes', prompt: 'A parent cell has 12 chromosomes. How many chromosomes will each daughter cell have after mitosis?', steps: ['DNA is copied before division, giving 24 chromosomes temporarily.', 'Mitosis splits them evenly so each daughter cell gets 12 chromosomes.'], answer: '12 chromosomes' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Why must a cell copy its DNA before dividing?', c: ['A) To make the cell bigger', 'B) So each new cell gets a full set of instructions', 'C) To make energy', 'D) To get rid of waste'], a: 'B) So each new cell gets a full set of instructions', s: 'Each daughter cell needs a complete copy of the DNA.' },
            { d: 'medium', t: 'short_answer', p: 'Give one reason organisms need cell division.', a: 'To grow, repair damaged tissues, or replace old cells.', s: 'Cell division supports growth and repair.' }
          ]
        ),
        S('The Stages of Mitosis (PMAT)',
          [
            'Mitosis has four main stages: prophase, metaphase, anaphase, and telophase.',
            'In prophase, chromosomes condense and the nuclear membrane breaks down.',
            'In metaphase, chromosomes line up along the middle of the cell; in anaphase, they are pulled to opposite ends.',
            'In telophase, two new nuclei form, and cytokinesis divides the cytoplasm to finish making two cells.'
          ],
          [
            ['Mitosis', 'The division of the nucleus that makes two identical nuclei.'],
            ['Cytokinesis', 'The split of the cytoplasm that finishes cell division.'],
            ['Chromatid', 'One of the two identical copies of a chromosome.'],
            ['Spindle', 'The structure that pulls chromatids to opposite ends of a dividing cell.']
          ],
          [
            ['Mitosis Order', 'prophase → metaphase → anaphase → telophase', String.raw`\text{Prophase} \rightarrow \text{Metaphase} \rightarrow \text{Anaphase} \rightarrow \text{Telophase}`, 'Remember PMAT: the order of the four mitotic stages.']
          ],
          [
            { title: 'Which Stage?', prompt: 'Chromosomes line up along the center of a dividing cell. Which stage of mitosis is this?', steps: ['Lining up at the middle is characteristic of metaphase.', 'Spindle fibers attach to chromatids and align them at the metaphase plate.'], answer: 'Metaphase' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In which stage do chromatids get pulled apart toward opposite ends?', c: ['A) Prophase', 'B) Metaphase', 'C) Anaphase', 'D) Telophase'], a: 'C) Anaphase', s: 'Anaphase is the stage when chromatids separate to opposite poles.' },
            { d: 'medium', t: 'short_answer', p: 'What happens during cytokinesis?', a: 'The cytoplasm divides, forming two separate daughter cells.', s: 'Cytokinesis splits the rest of the cell after mitosis.' }
          ],
          ['mitosis-stages']
        )
      ])
    ]
  }
];
