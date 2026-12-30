// standard.part2.mjs — Biology [Standard] Units 3–4 (Chapters 5–8, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 3: Cellular Energy (Photosynthesis & Respiration)',
    summary: 'See how cells capture, store, and release energy using enzymes, photosynthesis, and respiration.',
    chapters: [
      C('ATP, Enzymes & Photosynthesis', [
        S('ATP Energy Cycle & Enzymes',
          [
            'ATP is the main energy-carrying molecule in cells.',
            'Energy is released when ATP loses a phosphate and becomes ADP.',
            'Enzymes are biological catalysts that speed reactions by lowering activation energy.',
            'Each enzyme has an active site that binds its substrate.',
            'Enzymes work best at optimal temperature and pH; extreme conditions can denature them.'
          ],
          [
            ['ATP (adenosine triphosphate)', 'The main energy-carrying molecule in cells.'],
            ['ADP', 'Adenosine diphosphate, formed when ATP loses a phosphate.'],
            ['catalyst', 'A substance that speeds a reaction without being used up.'],
            ['enzyme', 'A biological catalyst, usually a protein.'],
            ['substrate', 'The molecule an enzyme acts on.'],
            ['active site', 'The part of an enzyme where the substrate binds.'],
            ['activation energy', 'The energy needed to start a reaction.'],
            ['enzyme-substrate complex', 'The temporary structure formed when enzyme and substrate bind.'],
            ['denaturation', 'The loss of an enzyme\'s shape and function.'],
            ['optimal pH/temperature', 'The conditions at which an enzyme works best.']
          ],
          [
            ['ATP Cycle', 'ATP <=> ADP + Pi + Energy', String.raw`\text{ATP} \rightleftharpoons \text{ADP} + \text{P}_i + \text{Energy}`, 'ATP = energy carrier, ADP = lower-energy form, Pi = phosphate', 'ATP releases energy when it loses a phosphate']
          ],
          [
            {
              title: 'Identify the Energy Change',
              prompt: 'When ATP becomes ADP, is energy released or stored?',
              steps: ['ATP has three phosphates; ADP has two.', 'Breaking the phosphate bond releases energy for cell work.'],
              answer: 'Energy is released.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What happens when ATP loses a phosphate?', c: ['A) It becomes ADP and releases energy', 'B) It becomes glucose', 'C) It stores more energy', 'D) It becomes DNA'], a: 'A) It becomes ADP and releases energy', s: 'ATP -> ADP + phosphate releases energy.' },
            { d: 'easy', t: 'multiple_choice', p: 'What is an enzyme?', c: ['A) A biological catalyst', 'B) A lipid', 'C) A sugar', 'D) A nucleic acid'], a: 'A) A biological catalyst', s: 'Enzymes speed reactions without being used up.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the active site important?', a: 'It is the specific region where the substrate binds and the reaction occurs.', s: 'Shape determines enzyme function.' },
            { d: 'medium', t: 'short_answer', p: 'What can denature an enzyme?', a: 'Extreme temperature or pH can destroy its shape.', s: 'Denaturation disrupts the active site.' },
            { d: 'medium', t: 'multiple_choice', p: 'An enzyme speeds a reaction by', c: ['A) Being consumed', 'B) Lowering activation energy', 'C) Raising temperature always', 'D) Adding new atoms'], a: 'B) Lowering activation energy', s: 'Enzymes lower the energy barrier.' }
          ],
          ['bio-std-enzyme-lock'],
          {
            overview: [
              'ATP carries usable energy in its phosphate bonds. When ATP becomes ADP, energy is released for cell work.',
              'Enzymes are proteins that speed chemical reactions by lowering activation energy. They bind substrates at their active sites.',
              'Enzyme activity depends on conditions such as temperature and pH; extreme conditions can denature the enzyme.'
            ],
            commonMisconceptions: [
              { myth: 'Enzymes are used up in reactions.', reality: 'Enzymes are catalysts and are not consumed; they can be reused.' },
              { myth: 'Any temperature increase always helps enzymes.', reality: 'Too much heat denatures enzymes and stops their function.' }
            ],
            labOrDemo: {
              title: 'Catalase and Temperature',
              time: '20 min',
              materials: 'Yeast or liver, hydrogen peroxide, test tubes, water baths',
              steps: [
                'Add hydrogen peroxide to tubes at different temperatures.',
                'Add the enzyme source to each tube.',
                'Observe bubble formation.',
                'Compare reaction rates.',
                'Explain how temperature affects enzyme activity.'
              ],
              takeaway: 'Enzyme activity rises with temperature up to an optimum, then falls due to denaturation.'
            }
          }
        ),
        S('Chloroplasts & Photosynthesis',
          [
            'Photosynthesis converts carbon dioxide, water, and light energy into glucose and oxygen.',
            'Chlorophyll in chloroplasts captures light energy.',
            'Light-dependent reactions occur in thylakoids and produce oxygen.',
            'The Calvin cycle occurs in the stroma and makes glucose.',
            'Autotrophs make their own food through photosynthesis.'
          ],
          [
            ['autotroph', 'An organism that makes its own food.'],
            ['photosynthesis', 'The process that uses sunlight to make glucose and oxygen from water and carbon dioxide.'],
            ['chlorophyll', 'The green pigment that captures light energy in chloroplasts.'],
            ['chloroplast', 'A plant-cell organelle that carries out photosynthesis.'],
            ['thylakoid', 'A membrane sac inside a chloroplast where light reactions occur.'],
            ['stroma', 'The fluid inside a chloroplast where the Calvin cycle occurs.'],
            ['light-dependent reactions', 'Photosynthesis reactions that need light and produce oxygen.'],
            ['Calvin cycle (light-independent)', 'The stage that uses carbon dioxide to make glucose.'],
            ['glucose', 'A simple sugar made during photosynthesis that stores energy.'],
            ['stomata', 'Small openings in leaves that allow gas exchange.']
          ],
          [
            ['Photosynthesis', '6CO2 + 6H2O + Light -> C6H12O6 + 6O2', String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{Light} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`, 'CO2 = carbon dioxide, H2O = water, C6H12O6 = glucose, O2 = oxygen', 'carbon dioxide and water plus light become glucose and oxygen']
          ],
          [
            {
              title: 'Identify the Products',
              prompt: 'What two products does a plant make during photosynthesis?',
              steps: ['The reaction uses carbon dioxide and water plus light.', 'The outputs are glucose for energy and oxygen as a byproduct.'],
              answer: 'Glucose and oxygen'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which gas do plants take in for photosynthesis?', c: ['A) Oxygen', 'B) Nitrogen', 'C) Carbon dioxide', 'D) Helium'], a: 'C) Carbon dioxide', s: 'Carbon dioxide is a raw material of photosynthesis.' },
            { d: 'easy', t: 'multiple_choice', p: 'Where does the Calvin cycle occur?', c: ['A) Thylakoid', 'B) Stroma', 'C) Nucleus', 'D) Cytoplasm'], a: 'B) Stroma', s: 'The Calvin cycle occurs in the stroma.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plants appear green?', a: 'Chlorophyll reflects green light and absorbs other colors.', s: 'Chlorophyll absorbs mostly red and blue light.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of stomata?', a: 'They allow carbon dioxide in and oxygen out of the leaf.', s: 'Stomata regulate gas exchange.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which stage of photosynthesis produces oxygen?', c: ['A) Calvin cycle', 'B) Light-dependent reactions', 'C) Fermentation', 'D) Glycolysis'], a: 'B) Light-dependent reactions', s: 'Light-dependent reactions split water and release oxygen.' }
          ],
          ['bio-std-photosynthesis'],
          {
            overview: [
              'Photosynthesis captures light energy and stores it in glucose. It takes place in chloroplasts.',
              'Light-dependent reactions in thylakoids produce oxygen, while the Calvin cycle in the stroma makes glucose from carbon dioxide.',
              'Autotrophs use photosynthesis to make their own food, and stomata allow gas exchange.'
            ],
            commonMisconceptions: [
              { myth: 'Plants only perform photosynthesis.', reality: 'Plants also perform cellular respiration to release energy.' },
              { myth: 'Oxygen comes from carbon dioxide.', reality: 'Oxygen comes from the splitting of water during light reactions.' }
            ],
            labOrDemo: {
              title: 'Leaf Disk Photosynthesis',
              time: '30 min',
              materials: 'Leaf disks, baking soda solution, syringe, light source',
              steps: [
                'Punch disks from a leaf and remove air with a syringe.',
                'Place disks in baking soda solution.',
                'Expose one group to light and keep one in darkness.',
                'Count disks that float as oxygen is produced.',
                'Compare light and dark groups.'
              ],
              takeaway: 'Floating disks show that light drives oxygen production.'
            }
          }
        )
      ]),
      C('Cellular Respiration & Fermentation', [
        S('Mitochondria & Aerobic Cellular Respiration',
          [
            'Cellular respiration releases energy from glucose and stores it as ATP.',
            'Aerobic respiration requires oxygen and produces carbon dioxide and water.',
            'Glycolysis, the Krebs cycle, and the electron transport chain are the main stages.',
            'Mitochondria have cristae and a matrix where many reactions occur.',
            'Cellular respiration and photosynthesis are opposite in overall inputs and outputs.'
          ],
          [
            ['heterotroph', 'An organism that gets energy by consuming other organisms.'],
            ['cellular respiration', 'The process that breaks down glucose with oxygen to release energy as ATP.'],
            ['aerobic', 'Requiring oxygen.'],
            ['glycolysis', 'The first stage of respiration that breaks glucose into pyruvate.'],
            ['pyruvate', 'A three-carbon molecule produced by glycolysis.'],
            ['Krebs cycle (citric acid cycle)', 'A stage that breaks down pyruvate and releases carbon dioxide.'],
            ['electron transport chain', 'A series of proteins that produces most of the ATP.'],
            ['cristae', 'Folds of the inner mitochondrial membrane.'],
            ['matrix', 'The fluid inside the mitochondrion.'],
            ['ATP yield', 'The amount of ATP produced by respiration.']
          ],
          [
            ['Cellular Respiration', 'C6H12O6 + 6O2 -> 6CO2 + 6H2O + ATP', String.raw`\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{ATP}`, 'C6H12O6 = glucose, O2 = oxygen, CO2 = carbon dioxide, H2O = water, ATP = energy', 'glucose and oxygen become carbon dioxide, water, and energy']
          ],
          [
            {
              title: 'Compare Photosynthesis and Respiration',
              prompt: 'How are photosynthesis and cellular respiration connected?',
              steps: ['Photosynthesis captures sunlight and stores it as chemical energy in glucose.', 'Cellular respiration breaks down glucose to release that energy as ATP.'],
              answer: 'Photosynthesis stores energy in glucose; cellular respiration releases it as ATP.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What gas is released during cellular respiration?', c: ['A) Oxygen', 'B) Carbon dioxide', 'C) Hydrogen', 'D) Argon'], a: 'B) Carbon dioxide', s: 'Cellular respiration produces carbon dioxide as a waste product.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle carries out most cellular respiration?', c: ['A) Chloroplast', 'B) Mitochondrion', 'C) Nucleus', 'D) Ribosome'], a: 'B) Mitochondrion', s: 'Mitochondria release energy from food.' },
            { d: 'medium', t: 'short_answer', p: 'Why is ATP important to a cell?', a: 'ATP carries the energy the cell needs to do work such as moving materials and building molecules.', s: 'ATP is the cell\'s usable energy currency.' },
            { d: 'medium', t: 'short_answer', p: 'What are cristae?', a: 'Folds of the inner mitochondrial membrane that increase surface area.', s: 'Cristae hold electron transport proteins.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which stage comes first in cellular respiration?', c: ['A) Krebs cycle', 'B) Electron transport chain', 'C) Glycolysis', 'D) Calvin cycle'], a: 'C) Glycolysis', s: 'Glycolysis is the first stage.' }
          ],
          ['bio-std-cell-resp'],
          {
            overview: [
              'Cellular respiration breaks down glucose using oxygen to release energy stored as ATP. It occurs mainly in mitochondria.',
              'The stages are glycolysis, the Krebs cycle, and the electron transport chain. Carbon dioxide and water are released as byproducts.',
              'Photosynthesis stores energy in glucose; cellular respiration releases that energy for cell work.'
            ],
            commonMisconceptions: [
              { myth: 'Cellular respiration only happens in animals.', reality: 'Plants and other organisms also perform cellular respiration.' },
              { myth: 'Breathing and cellular respiration are the same.', reality: 'Breathing exchanges gases; cellular respiration is a chemical process in cells.' }
            ],
            labOrDemo: {
              title: 'Yeast Respiration',
              time: '25 min',
              materials: 'Yeast, sugar, warm water, balloon, bottle',
              steps: [
                'Mix yeast, sugar, and warm water in a bottle.',
                'Stretch a balloon over the bottle mouth.',
                'Observe the balloon inflate over time.',
                'Explain that carbon dioxide is produced.',
                'Compare with a sugar-free control.'
              ],
              takeaway: 'Yeast respiration produces carbon dioxide gas that inflates the balloon.'
            }
          }
        ),
        S('Anaerobic Respiration & Fermentation',
          [
            'Anaerobic processes occur without oxygen.',
            'Fermentation allows cells to keep producing ATP when oxygen is absent.',
            'Lactic acid fermentation occurs in muscle cells and some bacteria.',
            'Alcoholic fermentation occurs in yeast and produces ethanol and carbon dioxide.',
            'Fermentation regenerates NAD+ so glycolysis can continue.'
          ],
          [
            ['anaerobic', 'Occurring without oxygen.'],
            ['fermentation', 'An anaerobic process that regenerates NAD+ and allows glycolysis to continue.'],
            ['lactic acid fermentation', 'Fermentation that produces lactic acid in muscles and some bacteria.'],
            ['alcoholic fermentation', 'Fermentation that produces ethanol and carbon dioxide in yeast.'],
            ['ethanol', 'An alcohol produced during alcoholic fermentation.'],
            ['oxygen debt', 'The extra oxygen needed after exercise to break down lactic acid.'],
            ['NAD+ regeneration', 'Recycling NAD+ so glycolysis can keep running.'],
            ['yeast', 'A fungus used in baking and brewing that ferments sugars.'],
            ['muscle fatigue', 'Reduced muscle performance linked to lactic acid buildup.']
          ],
          [
            ['Fermentation (Lactic Acid)', 'glucose → 2 ATP + 2 lactate', String.raw`\text{glucose} \rightarrow 2\,\text{ATP} + 2\,\text{lactate}`, 'anaerobic ATP yield per glucose molecule', 'lactic acid fermentation yields 2 ATP per glucose']
          ],
          [
            {
              title: 'Choose the Pathway',
              prompt: 'Yeast cells are in an oxygen-free environment. What fermentation product forms?',
              steps: ['Yeast performs alcoholic fermentation.', 'This produces ethanol and carbon dioxide.'],
              answer: 'Ethanol and carbon dioxide'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which fermentation product is made in human muscles during intense exercise?', c: ['A) Ethanol', 'B) Lactic acid', 'C) Glucose', 'D) Oxygen'], a: 'B) Lactic acid', s: 'Muscles produce lactic acid when oxygen is low.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which organism performs alcoholic fermentation?', c: ['A) Human muscle', 'B) Yeast', 'C) Plant leaf', 'D) Bacterium only'], a: 'B) Yeast', s: 'Yeast produces ethanol and carbon dioxide.' },
            { d: 'medium', t: 'short_answer', p: 'Why is fermentation needed when oxygen is absent?', a: 'It regenerates NAD+ so glycolysis can continue producing ATP.', s: 'Without NAD+, glycolysis stops.' },
            { d: 'medium', t: 'short_answer', p: 'What is oxygen debt?', a: 'The extra oxygen needed after exercise to process lactic acid.', s: 'Oxygen debt repays the anaerobic effort.' },
            { d: 'medium', t: 'multiple_choice', p: 'Fermentation produces', c: ['A) A large amount of ATP', 'B) A small amount of ATP', 'C) No ATP', 'D) Only oxygen'], a: 'B) A small amount of ATP', s: 'Fermentation yields less ATP than aerobic respiration.' }
          ],
          ['bio-std-fermentation'],
          {
            overview: [
              'When oxygen is absent, cells use fermentation to keep glycolysis running and produce a small amount of ATP.',
              'Lactic acid fermentation occurs in muscle cells and some bacteria, while alcoholic fermentation occurs in yeast.',
              'Fermentation regenerates NAD+ and produces byproducts such as lactic acid, ethanol, and carbon dioxide.'
            ],
            commonMisconceptions: [
              { myth: 'Fermentation produces as much ATP as aerobic respiration.', reality: 'Fermentation yields far less ATP than aerobic respiration.' },
              { myth: 'Lactic acid causes all muscle soreness days later.', reality: 'Lactic acid is cleared quickly; later soreness involves other factors.' }
            ],
            labOrDemo: {
              title: 'Yeast Balloon Test',
              time: '20 min',
              materials: 'Yeast, sugar, water, bottle, balloon',
              steps: [
                'Mix yeast and sugar in warm water.',
                'Pour into a bottle and attach a balloon.',
                'Observe carbon dioxide production.',
                'Compare with a no-sugar control.',
                'Relate the result to alcoholic fermentation.'
              ],
              takeaway: 'Yeast fermentation produces carbon dioxide gas.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 4: Cell Growth, Mitosis & Meiosis',
    summary: 'Understand why cells divide, how mitosis copies cells, and how meiosis creates variation.',
    chapters: [
      C('The Cell Cycle & Mitosis', [
        S('Cell Size Limits & Interphase (G1, S, G2)',
          [
            'As a cell grows, its volume increases faster than its surface area.',
            'The surface-area-to-volume ratio limits how large a cell can become.',
            'Interphase includes G1, S, and G2 phases before mitosis.',
            'During S phase, DNA is replicated.',
            'Checkpoints and apoptosis help prevent damaged cells from dividing.'
          ],
          [
            ['surface-area-to-volume ratio', 'The amount of surface area compared with cell volume.'],
            ['cell cycle', 'The repeating steps of growth, DNA copying, and division in a cell.'],
            ['interphase', 'The phase of the cell cycle when the cell grows and copies DNA.'],
            ['G1 phase', 'The first gap phase, when the cell grows.'],
            ['S phase', 'The synthesis phase, when DNA is replicated.'],
            ['G2 phase', 'The second gap phase, when the cell prepares for division.'],
            ['DNA replication', 'The process of making an exact copy of a cell\'s DNA.'],
            ['checkpoint', 'A control point that checks whether the cell is ready to divide.'],
            ['apoptosis', 'Programmed cell death.'],
            ['cancer', 'Uncontrolled cell division.'],
            ['tumor', 'A mass of cells produced by uncontrolled division.']
          ],
          [
            ['SA:V Ratio', 'SA:V = 6 / s', String.raw`\text{SA:V Ratio} = \dfrac{6 s^2}{s^3} = \dfrac{6}{s}`, 's = side length of a cube-shaped cell', 'surface area grows slower than volume']
          ],
          [
            {
              title: 'Calculate SA:V',
              prompt: 'A cube-shaped cell has side length 2 units. What is its surface-area-to-volume ratio?',
              steps: ['Given: s = 2.', 'Formula: SA:V = 6 / s.', 'Substitute: 6 / 2 = 3.', 'Answer: 3.'],
              answer: '3'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which phase of the cell cycle copies DNA?', c: ['A) G1', 'B) S', 'C) G2', 'D) Mitosis'], a: 'B) S', s: 'S phase is DNA synthesis.' },
            { d: 'easy', t: 'multiple_choice', p: 'What does apoptosis do?', c: ['A) Makes cells grow faster', 'B) Removes damaged cells', 'C) Copies DNA', 'D) Builds proteins'], a: 'B) Removes damaged cells', s: 'Apoptosis is programmed cell death.' },
            { d: 'medium', t: 'short_answer', p: 'Why can cells not grow too large?', a: 'Their surface area becomes too small relative to volume to exchange enough materials.', s: 'SA:V ratio limits size.' },
            { d: 'medium', t: 'short_answer', p: 'What happens during G2 phase?', a: 'The cell grows more and prepares for division.', s: 'G2 follows DNA replication.' },
            { d: 'medium', t: 'multiple_choice', p: 'Uncontrolled cell division can lead to', c: ['A) Apoptosis', 'B) Cancer', 'C) Homeostasis', 'D) Diffusion'], a: 'B) Cancer', s: 'Cancer is uncontrolled division.' }
          ],
          ['bio-std-cell-cycle'],
          {
            overview: [
              'Cell size is limited by the surface-area-to-volume ratio. As a cell grows, volume increases faster than surface area.',
              'Interphase includes G1, S, and G2. DNA is copied during S phase, and checkpoints help control division.',
              'Apoptosis removes damaged cells, while cancer involves uncontrolled division.'
            ],
            commonMisconceptions: [
              { myth: 'Interphase is a resting phase.', reality: 'Interphase is active growth and DNA replication.' },
              { myth: 'Cancer cells divide because they have more DNA.', reality: 'Cancer involves loss of control, not simply more DNA.' }
            ],
            labOrDemo: {
              title: 'Cell Size Model',
              time: '15 min',
              materials: 'Cubes of different sizes, ruler',
              steps: [
                'Measure side length, surface area, and volume of each cube.',
                'Calculate surface-area-to-volume ratio.',
                'Compare ratios for small and large cubes.',
                'Relate the result to cell size limits.',
                'Explain why cells stay small.'
              ],
              takeaway: 'Larger cells have lower surface-area-to-volume ratios.'
            }
          }
        ),
        S('Mitosis (PMAT) & Cytokinesis',
          [
            'Mitosis divides the nucleus into two identical nuclei.',
            'The stages of mitosis are prophase, metaphase, anaphase, and telophase.',
            'In prophase, chromosomes condense and the nuclear membrane breaks down.',
            'In metaphase, chromosomes line up at the middle; in anaphase, they separate.',
            'Cytokinesis divides the cytoplasm to form two daughter cells.'
          ],
          [
            ['mitosis', 'The division of the nucleus that makes two identical nuclei.'],
            ['prophase', 'The first stage of mitosis, when chromosomes condense.'],
            ['metaphase', 'The stage when chromosomes line up at the middle.'],
            ['anaphase', 'The stage when chromatids separate to opposite ends.'],
            ['telophase', 'The stage when two new nuclei form.'],
            ['cytokinesis', 'The split of the cytoplasm that finishes cell division.'],
            ['chromatin', 'Loose DNA and protein in the nucleus.'],
            ['chromosome', 'A coiled structure of DNA and protein that carries genetic information.'],
            ['sister chromatid', 'One of two identical copies of a chromosome.'],
            ['centromere', 'The region where sister chromatids are joined.'],
            ['spindle fiber', 'A structure that moves chromosomes during division.'],
            ['cleavage furrow', 'The pinch that divides an animal cell.'],
            ['cell plate', 'The structure that divides a plant cell.']
          ],
          [],
          [
            {
              title: 'Which Stage?',
              prompt: 'Chromosomes line up along the center of a dividing cell. Which stage of mitosis is this?',
              steps: ['Lining up at the middle is characteristic of metaphase.', 'Spindle fibers attach to chromatids and align them.'],
              answer: 'Metaphase'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In which stage do chromatids get pulled apart toward opposite ends?', c: ['A) Prophase', 'B) Metaphase', 'C) Anaphase', 'D) Telophase'], a: 'C) Anaphase', s: 'Anaphase is when chromatids separate.' },
            { d: 'easy', t: 'multiple_choice', p: 'What is cytokinesis?', c: ['A) Division of the nucleus', 'B) Division of the cytoplasm', 'C) Copying DNA', 'D) Condensing chromosomes'], a: 'B) Division of the cytoplasm', s: 'Cytokinesis splits the cytoplasm.' },
            { d: 'medium', t: 'short_answer', p: 'What happens during prophase?', a: 'Chromosomes condense and the nuclear membrane breaks down.', s: 'Prophase begins mitosis.' },
            { d: 'medium', t: 'short_answer', p: 'What structure forms in plant cells during cytokinesis?', a: 'A cell plate.', s: 'Plant cells form a cell plate; animal cells form a cleavage furrow.' },
            { d: 'medium', t: 'multiple_choice', p: 'Mitosis produces', c: ['A) Four different cells', 'B) Two identical cells', 'C) One larger cell', 'D) No cells'], a: 'B) Two identical cells', s: 'Mitosis makes two genetically identical cells.' }
          ],
          ['bio-std-mitosis'],
          {
            overview: [
              'Mitosis divides one nucleus into two identical nuclei. It follows interphase and occurs in four stages: prophase, metaphase, anaphase, and telophase.',
              'Chromosomes condense, align, separate, and form new nuclei. Cytokinesis then divides the cytoplasm.',
              'The result is two daughter cells with the same chromosome number as the parent.'
            ],
            commonMisconceptions: [
              { myth: 'Mitosis and cytokinesis are the same process.', reality: 'Mitosis divides the nucleus; cytokinesis divides the cytoplasm.' },
              { myth: 'Mitosis creates genetic variation.', reality: 'Mitosis produces identical cells; meiosis creates variation.' }
            ],
            labOrDemo: {
              title: 'Mitosis Model',
              time: '20 min',
              materials: 'Pipe cleaners, beads, paper',
              steps: [
                'Build X-shaped chromosomes from pipe cleaners.',
                'Show them condensing in prophase.',
                'Line them up in metaphase.',
                'Separate sister chromatids in anaphase.',
                'Form two nuclei in telophase.'
              ],
              takeaway: 'A hands-on model shows the order of mitotic stages.'
            }
          }
        )
      ]),
      C('Meiosis & Sexual Reproduction', [
        S('Diploid vs. Haploid & Meiosis I/II',
          [
            'Sexual reproduction combines genetic material from two parents.',
            'Meiosis is a special division that makes sex cells with half the chromosome number.',
            'Diploid cells have two sets of chromosomes; haploid cells have one set.',
            'Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.',
            'Fertilization restores the diploid number in the zygote.'
          ],
          [
            ['sexual reproduction', 'Reproduction that combines genetic material from two parents.'],
            ['asexual reproduction', 'Reproduction that uses one parent and produces identical offspring.'],
            ['diploid (2n)', 'Having two sets of chromosomes, one from each parent.'],
            ['haploid (n)', 'Having one set of chromosomes, as in sex cells.'],
            ['somatic cell', 'A body cell that is usually diploid.'],
            ['gamete', 'A reproductive cell such as a sperm or egg.'],
            ['zygote', 'The first cell of a new organism formed when gametes join.'],
            ['fertilization', 'The joining of a sperm and egg to form a zygote.'],
            ['meiosis', 'Cell division that halves the chromosome number to make sex cells.'],
            ['Meiosis I', 'The first meiotic division that separates homologous chromosomes.'],
            ['Meiosis II', 'The second meiotic division that separates sister chromatids.'],
            ['reduction division', 'The division that halves the chromosome number.']
          ],
          [
            ['Mitosis vs. Meiosis Outcome', 'Mitosis: 2n → 2 × 2n | Meiosis: 2n → 4 × n', String.raw`\text{Mitosis: } 2n \rightarrow 2(2n) \quad | \quad \text{Meiosis: } 2n \rightarrow 4(n)`, '2n = diploid, n = haploid', 'mitosis keeps the chromosome number; meiosis halves it']
          ],
          [
            {
              title: 'Chromosome Number After Meiosis',
              prompt: 'A body cell has 46 chromosomes. How many chromosomes are in a sex cell made by meiosis?',
              steps: ['Meiosis halves the chromosome number.', '46 / 2 = 23 chromosomes.'],
              answer: '23 chromosomes'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the main result of meiosis?', c: ['A) Two identical cells', 'B) Four sex cells with half the chromosomes', 'C) One larger cell', 'D) No cells at all'], a: 'B) Four sex cells with half the chromosomes', s: 'Meiosis makes four haploid sex cells.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which cells are haploid?', c: ['A) Somatic cells', 'B) Gametes', 'C) Zygotes', 'D) Skin cells'], a: 'B) Gametes', s: 'Gametes have one set of chromosomes.' },
            { d: 'medium', t: 'short_answer', p: 'How does fertilization restore chromosome number?', a: 'A haploid sperm and a haploid egg join to form a diploid zygote.', s: 'Two haploid gametes make a diploid cell.' },
            { d: 'medium', t: 'short_answer', p: 'What separates during Meiosis I?', a: 'Homologous chromosomes.', s: 'Meiosis I is reduction division.' },
            { d: 'medium', t: 'multiple_choice', p: 'Meiosis II is most similar to', c: ['A) Meiosis I', 'B) Mitosis', 'C) Fertilization', 'D) Binary fission'], a: 'B) Mitosis', s: 'Meiosis II separates sister chromatids.' }
          ],
          ['bio-std-meiosis'],
          {
            overview: [
              'Sexual reproduction combines genetic material from two parents. Meiosis produces haploid sex cells.',
              'Diploid cells have two chromosome sets; haploid cells have one. Meiosis I separates homologous chromosomes, and meiosis II separates sister chromatids.',
              'Fertilization joins two haploid gametes to restore the diploid number.'
            ],
            commonMisconceptions: [
              { myth: 'Meiosis makes identical cells.', reality: 'Meiosis makes genetically different haploid cells.' },
              { myth: 'Haploid means no chromosomes.', reality: 'Haploid means one set of chromosomes, not zero.' }
            ],
            labOrDemo: {
              title: 'Chromosome Number Sort',
              time: '15 min',
              materials: 'Colored paper chromosomes, labels',
              steps: [
                'Build a diploid cell with homologous pairs.',
                'Separate homologs to show Meiosis I.',
                'Separate sister chromatids to show Meiosis II.',
                'Count chromosomes in the final cells.',
                'Show fertilization restoring the diploid number.'
              ],
              takeaway: 'Meiosis halves chromosome number, and fertilization restores it.'
            }
          }
        ),
        S('Crossing-Over & Genetic Variation',
          [
            'Genetic variation arises from crossing over, independent assortment, and random fertilization.',
            'Crossing over exchanges segments between homologous chromosomes during meiosis.',
            'Independent assortment randomly sorts chromosome pairs into gametes.',
            'Random fertilization combines gametes unpredictably.',
            'Nondisjunction can cause gametes with abnormal chromosome numbers.'
          ],
          [
            ['homologous chromosomes', 'Chromosomes that have the same genes but may have different alleles.'],
            ['tetrad', 'A group of four chromatids formed by a homologous pair.'],
            ['crossing-over', 'The exchange of DNA between paired chromosomes during meiosis.'],
            ['genetic recombination', 'New combinations of genes produced by crossing over.'],
            ['independent assortment', 'The random sorting of homologous chromosomes into gametes.'],
            ['random fertilization', 'Any sperm can fertilize any egg.'],
            ['genetic variation', 'Differences in genes among individuals.'],
            ['nondisjunction', 'Failure of chromosomes to separate properly during meiosis.']
          ],
          [],
          [
            {
              title: 'Explain a Source of Variation',
              prompt: 'How does crossing over create new allele combinations?',
              steps: ['Homologous chromosomes pair up during meiosis.', 'They exchange corresponding segments.', 'The resulting chromatids carry new combinations of alleles.'],
              answer: 'Crossing over swaps segments between homologous chromosomes.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process exchanges DNA between homologous chromosomes?', c: ['A) Mitosis', 'B) Crossing over', 'C) Cytokinesis', 'D) Translation'], a: 'B) Crossing over', s: 'Crossing over swaps segments during meiosis.' },
            { d: 'easy', t: 'multiple_choice', p: 'Independent assortment refers to', c: ['A) Random sorting of chromosomes', 'B) Copying DNA', 'C) Cell growth', 'D) Protein synthesis'], a: 'A) Random sorting of chromosomes', s: 'Homologous pairs sort randomly into gametes.' },
            { d: 'medium', t: 'short_answer', p: 'Why does sexual reproduction increase genetic variation?', a: 'It combines DNA from two parents and uses crossing over and independent assortment.', s: 'New combinations of alleles result.' },
            { d: 'medium', t: 'short_answer', p: 'What is nondisjunction?', a: 'Failure of chromosomes to separate properly during meiosis.', s: 'It can lead to abnormal chromosome numbers.' },
            { d: 'medium', t: 'multiple_choice', p: 'Which is NOT a source of genetic variation?', c: ['A) Crossing over', 'B) Independent assortment', 'C) Random fertilization', 'D) Mitosis'], a: 'D) Mitosis', s: 'Mitosis produces identical cells.' }
          ],
          ['bio-std-crossing-over'],
          {
            overview: [
              'Meiosis creates genetic variation through crossing over, independent assortment, and random fertilization.',
              'Crossing over exchanges segments between homologous chromosomes, producing recombinant chromatids.',
              'Errors such as nondisjunction can lead to gametes with abnormal chromosome numbers.'
            ],
            commonMisconceptions: [
              { myth: 'Independent assortment means chromosomes are copied randomly.', reality: 'It means homologous pairs are sorted randomly into gametes.' },
              { myth: 'Crossing over happens during mitosis.', reality: 'Crossing over happens during meiosis I.' }
            ],
            labOrDemo: {
              title: 'Chromosome Swap Model',
              time: '15 min',
              materials: 'Two colors of pipe cleaner chromosomes',
              steps: [
                'Build a homologous pair with different colored segments.',
                'Twist the pair together to form a tetrad.',
                'Swap matching segments between non-sister chromatids.',
                'Separate the chromatids to show recombinant products.',
                'Explain how this creates new allele combinations.'
              ],
              takeaway: 'Crossing over produces chromatids with new combinations of alleles.'
            }
          }
        )
      ])
    ]
  }
];
