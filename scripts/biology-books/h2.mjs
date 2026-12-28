// honors.part2.mjs — Biology [Honors] Units 3–4 (Chapters 5–8, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 3: Cellular Energy & Metabolic Pathways',
    summary: 'Trace photosynthesis and cellular respiration, and compare aerobic and anaerobic ATP production.',
    chapters: [
      C('Photosynthesis (Light Reactions & Calvin Cycle)', [
        S('Pigments, Photosystems & Light-Dependent Reactions',
          [
            'Photoautotrophs capture light energy and store it as chemical energy in glucose.',
            'Chlorophyll a absorbs blue and red light and reflects green; chlorophyll b and carotenoids absorb other wavelengths.',
            'Photosystem II splits water (photolysis), releasing O₂, electrons, and H⁺; electrons travel through an electron transport chain.',
            'Electrons from the chain reduce NADP⁺ to NADPH, and the proton gradient drives ATP synthase by chemiosmosis.',
            'The light reactions convert light energy into ATP and NADPH and release O₂ as a byproduct.'
          ],
          [
            ['autotroph', 'An organism that makes its own food from inorganic sources.'],
            ['photoautotroph', 'An organism that uses light energy to make its own food.'],
            ['chlorophyll a', 'The main photosynthetic pigment that absorbs blue and red light.'],
            ['chlorophyll b', 'An accessory pigment that absorbs blue and orange light and passes energy to chlorophyll a.'],
            ['carotenoid', 'An accessory pigment that absorbs blue-green light and protects chlorophyll from excess light.'],
            ['absorption spectrum', 'The range of wavelengths of light that a pigment absorbs.'],
            ['photosystem II', 'The first photosystem, which splits water and starts the electron transport chain.'],
            ['photosystem I', 'The second photosystem, which re-energizes electrons to reduce NADP⁺ to NADPH.'],
            ['photolysis', 'The splitting of water by light energy, releasing O₂, electrons, and H⁺.'],
            ['NADP⁺', 'An electron carrier that accepts electrons to become NADPH.'],
            ['NADPH', 'An electron carrier made in the light reactions that supplies energy to the Calvin cycle.'],
            ['proton gradient', 'A difference in H⁺ concentration across a membrane that stores energy.'],
            ['ATP synthase', 'An enzyme that makes ATP as H⁺ ions flow through it.'],
            ['chemiosmosis', 'The process of making ATP using the energy of a proton gradient.']
          ],
          [
            ['Photosynthesis Equation', '6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂', String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{Light} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`, 'Carbon dioxide and water plus light produce glucose and oxygen.']
          ],
          [
            {
              title: 'Track Electrons and Oxygen',
              prompt: 'Where does the oxygen released in photosynthesis come from?',
              steps: ['In the light reactions, water is split by light energy (photolysis).', 'The oxygen atoms from water combine to form O₂.'],
              answer: 'From the splitting of water (photolysis).'
            },
            {
              title: 'Count ATP and NADPH',
              prompt: 'The Calvin cycle uses 18 ATP and 12 NADPH to make one glucose. How many ATP and NADPH are needed for 2 glucose molecules?',
              steps: ['Multiply by 2: 18 × 2 = 36 ATP.', 'Multiply by 2: 12 × 2 = 24 NADPH.'],
              answer: '36 ATP and 24 NADPH'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where do the light reactions of photosynthesis take place?', c: ['A) Stroma', 'B) Thylakoid membrane', 'C) Mitochondrial matrix', 'D) Cytoplasm'], a: 'B) Thylakoid membrane', s: 'Light reactions happen in the thylakoid membrane.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which molecule is split to release oxygen?', c: ['A) Carbon dioxide', 'B) Glucose', 'C) Water', 'D) NADPH'], a: 'C) Water', s: 'Water is split during photolysis.' },
            { d: 'medium', t: 'calculation', p: 'A leaf makes 3 glucose molecules. How many NADPH molecules were used in the Calvin cycle?', a: '36 NADPH', s: 'Each glucose uses 12 NADPH; 3 × 12 = 36.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plants look green?', a: 'Chlorophyll absorbs red and blue light and reflects green light.', s: 'Green light is reflected, not absorbed.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how chemiosmosis in the thylakoid makes ATP.', a: 'Electrons moving through the chain pump H⁺ into the thylakoid space; H⁺ flows back through ATP synthase, which spins and makes ATP from ADP and Pᵢ.', s: 'The proton gradient drives ATP synthase.' }
          ],
          ['bio-hon-light-rxns'],
          {
            overview: [
              'Photoautotrophs use light energy to make glucose. Chlorophyll a is the main pigment; chlorophyll b and carotenoids absorb additional wavelengths.',
              'In the light reactions, photosystem II splits water and starts an electron transport chain. The chain makes a proton gradient that drives ATP synthase, producing ATP and NADPH and releasing O₂.',
              'The light reactions store light energy as chemical energy in ATP and NADPH for the Calvin cycle.'
            ],
            commonMisconceptions: [
              { myth: 'Oxygen comes from carbon dioxide.', reality: 'Oxygen comes from the splitting of water during photolysis.' },
              { myth: 'Chlorophyll absorbs green light best.', reality: 'Chlorophyll absorbs blue and red light and reflects green.' }
            ],
            labOrDemo: {
              title: 'Leaf Disc Photosynthesis',
              time: '45 min',
              materials: 'Leaf discs, syringe, baking soda solution, light source, beakers',
              steps: [
                'Cut leaf discs and remove air from them with a syringe so they sink.',
                'Place discs in baking soda solution to supply CO₂.',
                'Expose one group to bright light and keep one in the dark.',
                'Count how many discs float after 10 minutes.',
                'Explain why floating indicates photosynthesis and O₂ production.'
              ],
              takeaway: 'Oxygen from photosynthesis makes leaf discs float.'
            }
          }
        ),
        S('The Calvin Cycle & C3/C4/CAM Adaptations',
          [
            'The Calvin cycle fixes CO₂ into organic molecules in the stroma using ATP and NADPH from the light reactions.',
            'RuBisCO fixes CO₂ onto RuBP, forming a 3-carbon compound; the cycle then reduces it to G3P and regenerates RuBP.',
            'Three turns of the cycle fix 3 CO₂ and make 1 G3P; two G3P make one glucose.',
            'C3 plants use the Calvin cycle directly and are common in cool, moist climates.',
            'C4 and CAM plants reduce photorespiration: C4 plants separate fixation and the Calvin cycle in space, while CAM plants separate them in time.'
          ],
          [
            ['Calvin cycle', 'The light-independent stage that fixes CO₂ into sugar using ATP and NADPH.'],
            ['carbon fixation', 'The attachment of CO₂ to an organic molecule so it can be used to build sugar.'],
            ['RuBisCO', 'The enzyme that fixes carbon dioxide during the Calvin cycle.'],
            ['RuBP', 'Ribulose bisphosphate, the 5-carbon molecule that accepts CO₂.'],
            ['G3P', 'Glyceraldehyde-3-phosphate, a 3-carbon sugar made in the Calvin cycle.'],
            ['reduction phase', 'The stage of the Calvin cycle that uses ATP and NADPH to make G3P.'],
            ['regeneration phase', 'The stage of the Calvin cycle that rebuilds RuBP from G3P.'],
            ['stomata', 'Tiny pores on leaves that let CO₂ in and O₂ and water out.'],
            ['guard cells', 'Cells that open and close stomata.'],
            ['photorespiration', 'A wasteful process in which RuBisCO fixes O₂ instead of CO₂.'],
            ['C3 plant', 'A plant that fixes CO₂ directly into the Calvin cycle.'],
            ['C4 plant', 'A plant that first fixes CO₂ in mesophyll cells and then runs the Calvin cycle in bundle-sheath cells.'],
            ['CAM plant', 'A plant that opens stomata at night to fix CO₂ and runs the Calvin cycle during the day.']
          ],
          [
            ['Calvin Cycle Carbon Fixation', '3 CO₂ + 9 ATP + 6 NADPH → 1 G3P', String.raw`3\,\text{CO}_2 + 9\,\text{ATP} + 6\,\text{NADPH} \rightarrow 1\,\text{G3P}`, 'Three CO₂ are fixed to make one G3P.'],
            ['Overall Photosynthesis', '6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂', String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{Light} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`, 'The net equation for photosynthesis.']
          ],
          [
            {
              title: 'Calculate CO₂ for Glucose',
              prompt: 'How many CO₂ molecules must be fixed to make one glucose molecule?',
              steps: ['Each G3P needs 3 CO₂.', 'A glucose needs 2 G3P, so 2 × 3 = 6 CO₂.'],
              answer: '6 CO₂ molecules'
            },
            {
              title: 'Explain CAM Adaptation',
              prompt: 'Why does a cactus open its stomata at night?',
              steps: ['Opening stomata at night reduces water loss in hot, dry air.', 'CO₂ is fixed into a storage molecule at night and released to the Calvin cycle during the day.'],
              answer: 'To fix CO₂ while losing less water.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme fixes carbon dioxide in the Calvin cycle?', c: ['A) ATP synthase', 'B) RuBisCO', 'C) Catalase', 'D) Helicase'], a: 'B) RuBisCO', s: 'RuBisCO fixes CO₂ onto RuBP.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which plant type fixes CO₂ at night?', c: ['A) C3 plant', 'B) C4 plant', 'C) CAM plant', 'D) Moss'], a: 'C) CAM plant', s: 'CAM plants open stomata at night.' },
            { d: 'medium', t: 'calculation', p: 'One G3P needs 3 CO₂. How many CO₂ are fixed to produce 4 G3P?', a: '12 CO₂', s: '3 × 4 = 12 CO₂.' },
            { d: 'medium', t: 'short_answer', p: 'Why does photosynthesis slow at night even though the Calvin cycle does not use light directly?', a: 'Without light, the light reactions stop making ATP and NADPH, so the Calvin cycle runs out of energy and stops.', s: 'The Calvin cycle depends on ATP and NADPH from the light reactions.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why photorespiration reduces photosynthetic efficiency.', a: 'When RuBisCO fixes O₂ instead of CO₂, the plant wastes energy and carbon, so less sugar is made.', s: 'Oxygen fixation wastes resources.' }
          ],
          ['bio-hon-calvin-cycle'],
          {
            overview: [
              'The Calvin cycle fixes CO₂ into sugar in the stroma. RuBisCO attaches CO₂ to RuBP, and the cycle uses ATP and NADPH to make G3P.',
              'Three CO₂ make one G3P, and two G3P make one glucose. The cycle also regenerates RuBP so it can keep fixing carbon.',
              'C3, C4, and CAM plants adapt to different climates. C4 and CAM plants reduce photorespiration by separating carbon fixation from the Calvin cycle.'
            ],
            commonMisconceptions: [
              { myth: 'The Calvin cycle only happens at night.', reality: 'The Calvin cycle runs during the day and depends on ATP and NADPH from the light reactions.' },
              { myth: 'All plants fix CO₂ the same way.', reality: 'C4 and CAM plants use different strategies to reduce photorespiration.' }
            ],
            labOrDemo: {
              title: 'Stomata and Water Loss',
              time: '30 min',
              materials: 'Leaves from C3 and CAM plants, petroleum jelly, balance, light source',
              steps: [
                'Weigh equal leaves from a C3 plant and a CAM plant.',
                'Coat the stomata of one leaf from each plant with petroleum jelly.',
                'Expose all leaves to light for 30 minutes.',
                'Weigh the leaves again and compare mass loss.',
                'Explain how stomatal behavior affects water loss.'
              ],
              takeaway: 'Stomata control both gas exchange and water loss.'
            }
          }
        )
      ]),
      C('Cellular Respiration & Fermentation', [
        S('Glycolysis, Pyruvate Oxidation & Krebs Cycle',
          [
            'Cellular respiration breaks down glucose and stores energy as ATP; the overall equation is C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP.',
            'Glycolysis in the cytoplasm splits glucose into 2 pyruvate, yielding a net 2 ATP and 2 NADH.',
            'Pyruvate oxidation converts each pyruvate to acetyl-CoA, releasing CO₂ and making NADH.',
            'The Krebs cycle in the mitochondrial matrix breaks down acetyl-CoA, making CO₂, ATP, NADH, and FADH₂.',
            'Substrate-level phosphorylation makes a small amount of ATP in glycolysis and the Krebs cycle.'
          ],
          [
            ['cellular respiration', 'The process that releases energy from glucose and stores it as ATP.'],
            ['redox reaction', 'A reaction in which electrons are transferred from one molecule to another.'],
            ['oxidation', 'The loss of electrons.'],
            ['reduction', 'The gain of electrons.'],
            ['NAD⁺', 'An electron carrier that accepts electrons to become NADH.'],
            ['NADH', 'An electron carrier that donates electrons to the electron transport chain.'],
            ['FAD', 'An electron carrier that accepts electrons to become FADH₂.'],
            ['FADH₂', 'An electron carrier that donates electrons to the electron transport chain.'],
            ['glycolysis', 'The first stage of respiration that splits glucose into pyruvate in the cytoplasm.'],
            ['substrate-level phosphorylation', 'Making ATP by transferring a phosphate group directly to ADP.'],
            ['pyruvate', 'A 3-carbon molecule made from glucose during glycolysis.'],
            ['acetyl-CoA', 'A 2-carbon molecule that enters the Krebs cycle.'],
            ['citric acid cycle (Krebs)', 'The mitochondrial cycle that breaks down acetyl-CoA and makes electron carriers.'],
            ['oxaloacetate', 'A 4-carbon molecule that combines with acetyl-CoA to start the Krebs cycle.']
          ],
          [
            ['Aerobic Respiration', 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP', String.raw`\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \rightarrow 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \sim 30\text{–}32\,\text{ATP}`, 'Complete breakdown of glucose with oxygen yields about 30–32 ATP.'],
            ['ATP Yield', 'glycolysis 2 + Krebs 2 + ETC ~26–28', String.raw`\text{glycolysis: } 2 \quad \text{Krebs: } 2 \quad \text{ETC: } \sim 26\text{–}28`, 'Most ATP is made in the electron transport chain.']
          ],
          [
            {
              title: 'Add Up the ATP',
              prompt: 'Glycolysis makes a net 2 ATP, the Krebs cycle makes 2 ATP, and the electron transport chain makes 28 ATP. What is the total?',
              steps: ['Add the ATP from all three stages.', '2 + 2 + 28 = 32 ATP.'],
              answer: '32 ATP'
            },
            {
              title: 'Track Carbon Through Respiration',
              prompt: 'How many CO₂ molecules are released when one glucose is fully respired?',
              steps: ['Glycolysis releases no CO₂.', 'Pyruvate oxidation releases 2 CO₂, and the Krebs cycle releases 4 CO₂.', 'Total = 2 + 4 = 6 CO₂.'],
              answer: '6 CO₂ molecules'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where does glycolysis happen?', c: ['A) Mitochondrial matrix', 'B) Cytoplasm', 'C) Thylakoid', 'D) Nucleus'], a: 'B) Cytoplasm', s: 'Glycolysis takes place in the cytoplasm.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which stage of respiration releases the most ATP?', c: ['A) Glycolysis', 'B) Krebs cycle', 'C) Electron transport chain', 'D) Fermentation'], a: 'C) Electron transport chain', s: 'The ETC makes most of the ATP.' },
            { d: 'medium', t: 'calculation', p: 'Two glucose molecules are fully broken down by aerobic respiration. About how many ATP are made?', a: 'About 64 ATP', s: 'About 32 ATP per glucose × 2 = 64 ATP.' },
            { d: 'medium', t: 'short_answer', p: 'Why is cellular respiration a redox process?', a: 'Glucose is oxidized (loses electrons) and oxygen is reduced (gains electrons), with NAD⁺ and FAD carrying the electrons.', s: 'Electrons move from glucose to oxygen through carriers.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why pyruvate oxidation links glycolysis to the Krebs cycle.', a: 'Pyruvate oxidation converts pyruvate to acetyl-CoA, which is the molecule that enters the Krebs cycle, and it releases CO₂ and makes NADH.', s: 'Acetyl-CoA is the bridge between glycolysis and the Krebs cycle.' }
          ],
          ['bio-hon-glycolysis-krebs'],
          {
            overview: [
              'Cellular respiration releases energy from glucose and stores it as ATP. Glycolysis splits glucose into pyruvate in the cytoplasm and makes 2 ATP and 2 NADH.',
              'Pyruvate oxidation and the Krebs cycle in the mitochondria break down carbon and make more electron carriers and a little ATP.',
              'The electron transport chain uses those carriers to make most of the ATP, with oxygen as the final electron acceptor.'
            ],
            commonMisconceptions: [
              { myth: 'Glycolysis needs oxygen.', reality: 'Glycolysis is anaerobic and happens with or without oxygen.' },
              { myth: 'The Krebs cycle makes the most ATP.', reality: 'The Krebs cycle makes only 2 ATP; the electron transport chain makes most of the ATP.' }
            ],
            labOrDemo: {
              title: 'Respiration Rate with Seeds',
              time: '40 min',
              materials: 'Germinating seeds, non-germinating seeds, respirometer tubes, dye, warm water bath',
              steps: [
                'Set up respirometers with germinating and non-germinating seeds.',
                'Seal the tubes and place them in a warm water bath.',
                'Record the movement of the dye over 10 minutes.',
                'Compare the respiration rates of the two groups.',
                'Explain why germinating seeds respire faster.'
              ],
              takeaway: 'Germinating seeds have a higher respiration rate because they are metabolically active.'
            }
          }
        ),
        S('Electron Transport Chain, Chemiosmosis & Fermentation',
          [
            'The electron transport chain (ETC) in the inner mitochondrial membrane passes electrons from NADH and FADH₂ to oxygen.',
            'As electrons move through complexes I–IV, H⁺ is pumped into the intermembrane space, creating a proton motive force.',
            'ATP synthase uses the proton motive force to make ATP by chemiosmosis.',
            'Oxygen is the final electron acceptor and forms water; without oxygen the ETC stops.',
            'Fermentation regenerates NAD⁺ so glycolysis can keep making ATP without oxygen: lactic acid fermentation in muscle cells and alcoholic fermentation in yeast.'
          ],
          [
            ['electron transport chain', 'The mitochondrial stage that passes electrons and makes most ATP.'],
            ['oxidative phosphorylation', 'The process of making ATP using the electron transport chain and chemiosmosis.'],
            ['proton motive force', 'The stored energy of a proton gradient across a membrane.'],
            ['ATP synthase', 'The enzyme that makes ATP as H⁺ ions flow through it.'],
            ['chemiosmosis', 'The process of making ATP using the energy of a proton gradient.'],
            ['oxygen (final electron acceptor)', 'The last molecule to accept electrons in the ETC, forming water.'],
            ['inner mitochondrial membrane', 'The membrane that holds the electron transport chain and ATP synthase.'],
            ['intermembrane space', 'The space between the inner and outer mitochondrial membranes where H⁺ builds up.'],
            ['anaerobic respiration', 'ATP production without oxygen.'],
            ['lactic acid fermentation', 'Fermentation that turns pyruvate into lactic acid and recycles NAD⁺.'],
            ['alcoholic fermentation', 'Fermentation that turns pyruvate into ethanol and CO₂ and recycles NAD⁺.'],
            ['oxygen debt', 'The extra oxygen needed after exercise to clear lactic acid and restore normal levels.']
          ],
          [
            ['ETC ATP Yield', 'NADH ≈ 2.5 ATP, FADH₂ ≈ 1.5 ATP', String.raw`\text{NADH} \approx 2.5\,\text{ATP}, \quad \text{FADH}_2 \approx 1.5\,\text{ATP}`, 'Each carrier contributes a different amount of ATP.'],
            ['Fermentation Yield', 'glucose → 2 ATP + lactate (or ethanol + CO₂)', String.raw`\text{glucose} \rightarrow 2\,\text{ATP} + \text{lactate}`, 'Fermentation makes only a net 2 ATP per glucose.']
          ],
          [
            {
              title: 'Compare ATP Yield',
              prompt: 'How many times more ATP does aerobic respiration make than fermentation per glucose?',
              steps: ['Aerobic respiration makes about 32 ATP; fermentation makes 2 ATP.', 'Divide: 32 / 2 = 16 times more.'],
              answer: 'About 16 times more'
            },
            {
              title: 'Explain Muscle Fatigue',
              prompt: 'During hard exercise, muscles switch to lactic acid fermentation. Why do they feel sore?',
              steps: ['When oxygen runs short, muscle cells use fermentation to keep making ATP.', 'Lactic acid builds up, contributing to muscle fatigue and soreness.'],
              answer: 'Lactic acid builds up when oxygen is limited.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which molecule is the final electron acceptor in the ETC?', c: ['A) Carbon dioxide', 'B) Oxygen', 'C) Glucose', 'D) NADH'], a: 'B) Oxygen', s: 'Oxygen accepts electrons at the end of the chain.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which product is made during alcoholic fermentation?', c: ['A) Oxygen', 'B) Ethanol and CO₂', 'C) Glucose', 'D) Water'], a: 'B) Ethanol and CO₂', s: 'Yeast makes ethanol and carbon dioxide.' },
            { d: 'medium', t: 'calculation', p: 'A yeast cell ferments 10 glucose molecules. How many net ATP does it make?', a: '20 ATP', s: 'Fermentation makes a net 2 ATP per glucose; 10 × 2 = 20 ATP.' },
            { d: 'medium', t: 'short_answer', p: 'Why must fermentation regenerate NAD⁺?', a: 'Glycolysis needs NAD⁺ to keep running; fermentation regenerates NAD⁺ so ATP production can continue without oxygen.', s: 'Without NAD⁺, glycolysis would stop.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why the inner mitochondrial membrane must be intact for the ETC to work.', a: 'The membrane must hold H⁺ in the intermembrane space; if it leaks, the proton motive force collapses and ATP synthase stops.', s: 'A leaky membrane destroys the proton gradient.' }
          ],
          ['bio-hon-etc-chemiosmosis'],
          {
            overview: [
              'The electron transport chain passes electrons from NADH and FADH₂ to oxygen, pumping H⁺ into the intermembrane space. The proton motive force drives ATP synthase by chemiosmosis.',
              'Oxygen is the final electron acceptor and forms water. Without oxygen, the chain stops and cells rely on fermentation.',
              'Fermentation regenerates NAD⁺ so glycolysis can keep making ATP. Lactic acid fermentation occurs in muscle cells, and alcoholic fermentation occurs in yeast.'
            ],
            commonMisconceptions: [
              { myth: 'Fermentation makes a lot of ATP.', reality: 'Fermentation makes only 2 net ATP per glucose, far less than aerobic respiration.' },
              { myth: 'The ETC directly makes ATP.', reality: 'The ETC makes a proton gradient; ATP synthase uses that gradient to make ATP.' }
            ],
            labOrDemo: {
              title: 'Fermentation in Yeast',
              time: '40 min',
              materials: 'Yeast, sugar, warm water, balloons, flasks, thermometer',
              steps: [
                'Mix yeast and sugar in warm water in a flask.',
                'Cover the flask with a balloon.',
                'Keep one flask with yeast but no sugar as a control.',
                'Observe balloon inflation over 30 minutes.',
                'Explain why CO₂ from alcoholic fermentation inflates the balloon.'
              ],
              takeaway: 'Yeast produces CO₂ during alcoholic fermentation.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 4: Cell Cycle, Regulation & Meiosis',
    summary: 'Control the cell cycle, explain cancer genetics, and compare meiosis with mitosis and nondisjunction.',
    chapters: [
      C('Cell Cycle Control & Cancer Genetics', [
        S('Interphase, Mitosis (PMAT) & Cytokinesis',
          [
            'The cell cycle has interphase (G1, S, G2) and the mitotic phase (mitosis and cytokinesis).',
            'During S phase, DNA is copied so each chromosome has two sister chromatids.',
            'Mitosis has four stages: prophase, metaphase, anaphase, and telophase.',
            'In metaphase, chromosomes align at the metaphase plate; in anaphase, sister chromatids separate.',
            'Cytokinesis divides the cytoplasm: animal cells use a cleavage furrow, and plant cells build a cell plate.'
          ],
          [
            ['cell cycle', 'The series of phases a cell goes through as it grows and divides.'],
            ['interphase', 'The growth and DNA-copying stage of the cell cycle.'],
            ['G0 phase', 'A resting state in which a cell has exited the cell cycle.'],
            ['G1 phase', 'The first growth phase of interphase.'],
            ['S phase', 'The part of interphase when DNA is replicated.'],
            ['G2 phase', 'The second growth phase of interphase, after DNA replication.'],
            ['chromatin', 'The loose form of DNA and protein in the nucleus.'],
            ['chromatid', 'One of two identical copies of a replicated chromosome.'],
            ['centromere', 'The region where two sister chromatids are joined.'],
            ['kinetochore', 'The protein structure on a centromere where spindle fibers attach.'],
            ['centrosome', 'The organelle that organizes the microtubules of the spindle.'],
            ['mitotic spindle', 'The array of microtubules that moves chromosomes during mitosis.'],
            ['prophase', 'The stage in which chromatin condenses into chromosomes and the spindle forms.'],
            ['metaphase', 'The stage in which chromosomes align at the metaphase plate.'],
            ['anaphase', 'The stage in which sister chromatids separate and move to opposite poles.'],
            ['telophase', 'The stage in which two new nuclei form.'],
            ['cytokinesis', 'The division of the cytoplasm to make two daughter cells.']
          ],
          [
            ['Mitosis Outcome', '1 diploid cell (2n) → 2 identical diploid cells (2n)', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis preserves chromosome number.'],
            ['Chromosome Doubling', '1 chromosome → 2 sister chromatids after S phase', String.raw`1\,\text{chromosome} \xrightarrow{S} 2\,\text{sister chromatids}`, 'DNA replication doubles the DNA content before division.']
          ],
          [
            {
              title: 'Track DNA Through the Cycle',
              prompt: 'A cell has 8 chromosomes in G1. How many chromosomes and chromatids does it have after S phase?',
              steps: ['After S phase each chromosome is copied into two sister chromatids, but they stay joined.', 'The cell still has 8 chromosomes, now with 16 chromatids.'],
              answer: '8 chromosomes and 16 chromatids'
            },
            {
              title: 'Explain the Metaphase Plate',
              prompt: 'Why is it important that chromosomes align at the metaphase plate before anaphase?',
              steps: ['Alignment ensures each daughter cell receives one copy of each chromosome.', 'If a chromosome is misplaced, a daughter cell may gain or lose a chromosome.'],
              answer: 'Alignment ensures equal chromosome distribution.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'During which phase of the cell cycle is DNA replicated?', c: ['A) G1', 'B) S', 'C) G2', 'D) M'], a: 'B) S', s: 'DNA replication occurs in S phase.' },
            { d: 'easy', t: 'multiple_choice', p: 'In which mitotic stage do sister chromatids separate?', c: ['A) Prophase', 'B) Metaphase', 'C) Anaphase', 'D) Telophase'], a: 'C) Anaphase', s: 'Sister chromatids pull apart during anaphase.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 12 chromosomes in G1. How many chromatids does it have after S phase?', a: '24 chromatids', s: 'Each of the 12 chromosomes is copied into 2 chromatids: 12 × 2 = 24.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between chromatin and a chromosome?', a: 'Chromatin is the loose DNA-protein form during interphase; a chromosome is the condensed form during cell division.', s: 'Chromatin condenses into chromosomes.' },
            { d: 'hard', t: 'short_answer', p: 'How does cytokinesis differ in animal and plant cells?', a: 'Animal cells pinch inward with a cleavage furrow; plant cells build a cell plate that becomes a new wall.', s: 'Animals pinch; plants build a plate.' }
          ],
          ['bio-hon-mitosis-spindle'],
          {
            overview: [
              'The cell cycle has interphase (G1, S, G2) and the mitotic phase. DNA is copied in S phase, so each chromosome has two sister chromatids.',
              'Mitosis has four stages: prophase, metaphase, anaphase, and telophase. Cytokinesis then divides the cytoplasm.',
              'Mitosis produces two genetically identical diploid daughter cells, preserving chromosome number.'
            ],
            commonMisconceptions: [
              { myth: 'Mitosis and cytokinesis are the same process.', reality: 'Mitosis divides the nucleus; cytokinesis divides the cytoplasm.' },
              { myth: 'Chromosomes are always visible in the nucleus.', reality: 'Chromosomes condense from chromatin only during cell division.' }
            ],
            labOrDemo: {
              title: 'Mitosis Slide Review',
              time: '25 min',
              materials: 'Prepared slides of whitefish or onion root tip, microscope',
              steps: [
                'Scan the slide at low power to find the meristem region.',
                'Switch to high power and identify cells in each stage of mitosis.',
                'Draw and label one cell in prophase, metaphase, anaphase, and telophase.',
                'Compare the stages and explain the order of events.',
                'Summarize how mitosis maintains chromosome number.'
              ],
              takeaway: 'Mitosis produces two identical daughter cells.'
            }
          }
        ),
        S('Cyclins, CDKs, Checkpoints & Cancer',
          [
            'Checkpoints at G1, G2, and the M phase verify cell size, DNA integrity, and chromosome attachment before the cell continues.',
            'Cyclins rise and fall in concentration; they bind and activate cyclin-dependent kinases (CDKs) to trigger the next stage.',
            'MPF (maturation-promoting factor) is a cyclin-CDK complex that triggers entry into mitosis.',
            'Proto-oncogenes promote normal cell division; when mutated into oncogenes they drive cancer. Tumor suppressor genes such as p53 stop division or trigger apoptosis.',
            'Cancer cells ignore density-dependent inhibition and anchorage dependence, form tumors, and can metastasize.'
          ],
          [
            ['checkpoint', 'A control point where the cell checks conditions before moving to the next stage.'],
            ['cyclin', 'A protein that regulates the cell cycle by activating CDKs.'],
            ['cyclin-dependent kinase (CDK)', 'An enzyme activated by cyclin that triggers cell cycle events.'],
            ['MPF', 'Maturation-promoting factor, a cyclin-CDK complex that triggers mitosis.'],
            ['apoptosis', 'Programmed cell death that removes damaged or unnecessary cells.'],
            ['density-dependent inhibition', 'The stopping of cell division when cells become crowded.'],
            ['anchorage dependence', 'The need for cells to be attached to a surface in order to divide.'],
            ['proto-oncogene', 'A normal gene that promotes cell division and can become an oncogene if mutated.'],
            ['oncogene', 'A mutated gene that drives uncontrolled cell division.'],
            ['tumor suppressor gene', 'A gene that normally stops cells from dividing too fast; when mutated, cancer can result.'],
            ['p53', 'A tumor suppressor protein that stops the cell cycle or triggers apoptosis when DNA is damaged.'],
            ['benign tumor', 'A noncancerous tumor that does not spread.'],
            ['malignant tumor', 'A cancerous tumor that can invade tissues and spread.'],
            ['metastasis', 'The spread of cancer cells from one part of the body to another.']
          ],
          [
            ['Checkpoint Control', 'G1, G2, and M checkpoints verify conditions', String.raw`\text{G1} \rightarrow \text{G2} \rightarrow \text{M checkpoints}`, 'Each checkpoint guards a transition in the cell cycle.'],
            ['Cyclin-CDK', 'cyclin + CDK → active complex → next stage', String.raw`\text{cyclin} + \text{CDK} \rightarrow \text{active complex}`, 'Rising cyclin activates CDK to trigger the next stage.']
          ],
          [
            {
              title: 'Explain the G1 Checkpoint',
              prompt: 'Why does the cell stop at the G1 checkpoint if DNA is damaged?',
              steps: ['The G1 checkpoint checks cell size, nutrients, and DNA damage.', 'If damage is detected, the cell pauses for repair or starts apoptosis so damaged DNA is not copied.'],
              answer: 'To prevent damaged DNA from being replicated and passed on.'
            },
            {
              title: 'Explain Contact Inhibition',
              prompt: 'Normal cells stop dividing when they touch neighboring cells, but cancer cells do not. What does this show?',
              steps: ['Contact inhibition is a normal control that limits division when cells are crowded.', 'Cancer cells have lost that control and pile up instead of stopping.'],
              answer: 'Cancer cells have lost normal regulation of cell division.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which protein stops the cell cycle when DNA is damaged?', c: ['A) Cyclin', 'B) p53', 'C) CDK', 'D) MPF'], a: 'B) p53', s: 'p53 is a tumor suppressor that can halt the cell cycle.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which gene mutation can lead to cancer by removing a brake on division?', c: ['A) Proto-oncogene', 'B) Tumor suppressor gene', 'C) Housekeeping gene', 'D) Structural gene'], a: 'B) Tumor suppressor gene', s: 'Tumor suppressor genes normally stop division.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 10 chromosomes before mitosis. How many chromosomes does each daughter cell have after mitosis and cytokinesis?', a: '10 chromosomes', s: 'Mitosis makes genetically identical cells with the same chromosome number.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of cyclins in the cell cycle?', a: 'Cyclins bind and activate CDKs, which trigger the next stage of the cell cycle.', s: 'Cyclin-CDK pairs control cell cycle progress.' },
            { d: 'hard', t: 'short_answer', p: 'Compare benign and malignant tumors.', a: 'Benign tumors are noncancerous and do not spread; malignant tumors are cancerous and can invade tissues and metastasize.', s: 'Malignant tumors spread; benign tumors do not.' }
          ],
          ['bio-hon-checkpoints'],
          {
            overview: [
              'Checkpoints at G1, G2, and M guard the cell cycle. Cyclins activate CDKs to trigger each stage, and MPF triggers mitosis.',
              'Cancer results when mutations break these controls. Proto-oncogenes become oncogenes, and tumor suppressor genes such as p53 stop working.',
              'Cancer cells ignore normal controls, divide without limits, and can metastasize through the body.'
            ],
            commonMisconceptions: [
              { myth: 'All tumors are cancerous.', reality: 'Benign tumors are noncancerous and do not spread.' },
              { myth: 'Cancer is caused only by inherited genes.', reality: 'Most cancers arise from mutations caused by environmental factors or errors in replication.' }
            ],
            labOrDemo: {
              title: 'Cell Cycle Model',
              time: '25 min',
              materials: 'Paper plates, markers, string, beads',
              steps: [
                'Draw a cell cycle wheel with G1, S, G2, and M phases.',
                'Add checkpoints and label what each checks.',
                'Show cyclin levels rising and falling around the wheel.',
                'Add a p53 stop sign at the G1 checkpoint.',
                'Explain how a mutation could remove the stop sign and cause cancer.'
              ],
              takeaway: 'Checkpoints and cyclins work together to control division.'
            }
          }
        )
      ]),
      C('Meiosis, Genetic Variation & Chromosomal Disorders', [
        S('Meiosis I & II vs. Mitosis',
          [
            'Meiosis produces four haploid gametes from one diploid cell through two rounds of division.',
            'Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.',
            'Prophase I includes synapsis and crossing over, where homologous chromatids exchange DNA segments.',
            'Independent assortment in metaphase I randomly lines up homologous pairs, creating many possible gamete combinations.',
            'Meiosis makes genetically varied gametes, while mitosis makes genetically identical diploid cells.'
          ],
          [
            ['diploid (2n)', 'Having two sets of chromosomes, one from each parent.'],
            ['haploid (n)', 'Having one set of chromosomes.'],
            ['homologous chromosomes', 'A pair of chromosomes with the same genes, one from each parent.'],
            ['autosome', 'A chromosome that is not a sex chromosome.'],
            ['sex chromosome', 'A chromosome that determines biological sex (X or Y).'],
            ['synapsis', 'The pairing of homologous chromosomes during prophase I.'],
            ['tetrad', 'A group of four chromatids formed when homologous chromosomes pair.'],
            ['chiasmata', 'The points where homologous chromatids cross over.'],
            ['crossing-over', 'The exchange of DNA between homologous chromatids during prophase I.'],
            ['recombinant chromosome', 'A chromosome with a new combination of alleles after crossing over.'],
            ['independent assortment', 'The random alignment of homologous pairs in metaphase I.'],
            ['random fertilization', 'The chance fusion of any sperm with any egg.'],
            ['reduction division', 'The first meiotic division that halves the chromosome number.']
          ],
          [
            ['Meiosis Outcome', '1 diploid cell (2n) → 4 haploid cells (n)', String.raw`2n \rightarrow 4 \times n`, 'One diploid cell makes four haploid gametes.'],
            ['Gamete Variety', '2ⁿ possible combinations from independent assortment', String.raw`2^n \text{ possible gamete combinations}`, 'n = number of homologous pairs.']
          ],
          [
            {
              title: 'Count Possible Gametes',
              prompt: 'An organism has 4 pairs of chromosomes. How many gamete chromosome combinations are possible from independent assortment alone?',
              steps: ['Use 2ⁿ where n = number of pairs.', '2⁴ = 16 combinations.'],
              answer: '16 combinations'
            },
            {
              title: 'Compare Meiosis and Mitosis',
              prompt: 'How many cells does each process produce, and what is their chromosome number?',
              steps: ['Mitosis makes 2 diploid (2n) cells.', 'Meiosis makes 4 haploid (n) cells.'],
              answer: 'Mitosis: 2 diploid cells; Meiosis: 4 haploid cells.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process produces genetic variation by exchanging DNA between homologous chromatids?', c: ['A) Crossing over', 'B) Glycolysis', 'C) Osmosis', 'D) Transcription'], a: 'A) Crossing over', s: 'Crossing over swaps DNA segments between homologous chromatids.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which division separates homologous chromosomes?', c: ['A) Meiosis I', 'B) Meiosis II', 'C) Mitosis', 'D) Cytokinesis'], a: 'A) Meiosis I', s: 'Meiosis I separates homologous chromosomes.' },
            { d: 'medium', t: 'calculation', p: 'An organism has 5 pairs of homologous chromosomes. How many gamete combinations can independent assortment produce?', a: '32 combinations', s: '2⁵ = 32.' },
            { d: 'medium', t: 'short_answer', p: 'Why does meiosis make offspring genetically different from both parents?', a: 'Crossing over and independent assortment mix alleles, and random fertilization combines two different gametes.', s: 'Three sources of variation: crossing over, independent assortment, random fertilization.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why meiosis must reduce chromosome number.', a: 'If gametes were diploid, fertilization would double the chromosome number each generation; meiosis halves it so the species keeps a constant number.', s: 'Reduction division prevents chromosome doubling.' }
          ],
          ['bio-hon-meiosis-compare'],
          {
            overview: [
              'Meiosis makes four haploid gametes from one diploid cell through two divisions. Meiosis I separates homologous chromosomes, and meiosis II separates sister chromatids.',
              'Crossing over and independent assortment create genetic variation in gametes.',
              'Meiosis differs from mitosis: mitosis makes two identical diploid cells, while meiosis makes four varied haploid cells.'
            ],
            commonMisconceptions: [
              { myth: 'Meiosis makes genetically identical cells.', reality: 'Crossing over and independent assortment make each gamete genetically unique.' },
              { myth: 'Meiosis II is the reduction division.', reality: 'Meiosis I is the reduction division; meiosis II separates sister chromatids like mitosis.' }
            ],
            labOrDemo: {
              title: 'Meiosis vs. Mitosis Comparison',
              time: '30 min',
              materials: 'Colored beads, string, paper plates',
              steps: [
                'Model a diploid cell with two pairs of homologous chromosomes using colored beads.',
                'Show mitosis: one division producing two identical diploid cells.',
                'Show meiosis I: homologous chromosomes separate.',
                'Show meiosis II: sister chromatids separate.',
                'Compare the number and chromosome content of the final cells.'
              ],
              takeaway: 'Meiosis halves chromosome number and creates genetic variation.'
            }
          }
        ),
        S('Nondisjunction, Karyotypes & Chromosomal Mutations',
          [
            'Nondisjunction is the failure of chromosomes or chromatids to separate properly during meiosis.',
            'Nondisjunction produces gametes with an abnormal chromosome number, which can lead to aneuploidy after fertilization.',
            'A karyotype is an ordered display of chromosomes used to detect abnormalities.',
            'Trisomy 21 (Down syndrome) results from an extra copy of chromosome 21.',
            'Chromosomal mutations include deletion, duplication, inversion, and translocation.'
          ],
          [
            ['karyotype', 'An ordered display of the chromosomes in a cell.'],
            ['nondisjunction', 'The failure of chromosomes or chromatids to separate properly during meiosis.'],
            ['aneuploidy', 'An abnormal number of chromosomes in a cell.'],
            ['trisomy', 'Having three copies of a chromosome.'],
            ['monosomy', 'Having only one copy of a chromosome.'],
            ['polyploidy', 'Having more than two complete sets of chromosomes.'],
            ['deletion', 'The loss of a chromosome segment.'],
            ['duplication', 'The repetition of a chromosome segment.'],
            ['inversion', 'A chromosome segment that is reversed end to end.'],
            ['translocation', 'A chromosome segment moved to a nonhomologous chromosome.'],
            ['amniocentesis', 'A procedure that samples amniotic fluid to examine fetal chromosomes.'],
            ['Down syndrome (Trisomy 21)', 'A condition caused by an extra copy of chromosome 21.']
          ],
          [
            ['Fertilization', 'n + n → 2n', String.raw`n + n \rightarrow 2n`, 'Two haploid gametes combine to make a diploid zygote.'],
            ['Trisomy', '2n + 1', String.raw`2n + 1`, 'Three copies of a chromosome, as in trisomy 21.']
          ],
          [
            {
              title: 'Trace Nondisjunction',
              prompt: 'A gamete receives two copies of chromosome 21. What happens when it is fertilized by a normal gamete?',
              steps: ['The abnormal gamete has 2 copies of chromosome 21; the normal gamete has 1.', 'The zygote has 3 copies (trisomy 21).'],
              answer: 'The zygote has three copies of chromosome 21 (trisomy 21).'
            },
            {
              title: 'Restore the Chromosome Number',
              prompt: 'A species has diploid number 24. How many chromosomes are in a gamete, and what is the number in the zygote?',
              steps: ['Gametes are haploid: 24 / 2 = 12.', 'Fertilization restores diploid number: 12 + 12 = 24.'],
              answer: 'Gamete: 12; zygote: 24'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is nondisjunction?', c: ['A) Normal crossing over', 'B) Failure of chromosomes to separate properly', 'C) DNA replication', 'D) Cytokinesis'], a: 'B) Failure of chromosomes to separate properly', s: 'Nondisjunction gives gametes the wrong chromosome number.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which condition results from an extra copy of chromosome 21?', c: ['A) Turner syndrome', 'B) Down syndrome', 'C) Klinefelter syndrome', 'D) Cystic fibrosis'], a: 'B) Down syndrome', s: 'Trisomy 21 causes Down syndrome.' },
            { d: 'medium', t: 'calculation', p: 'A species has 2n = 36. How many chromosomes are in a normal gamete?', a: '18 chromosomes', s: 'Gamete number n = 36 / 2 = 18.' },
            { d: 'medium', t: 'short_answer', p: 'How does a karyotype help diagnose genetic disorders?', a: 'It displays chromosomes in pairs so extra, missing, or rearranged chromosomes can be seen.', s: 'A karyotype reveals chromosome number and structure.' },
            { d: 'hard', t: 'short_answer', p: 'Compare deletion and translocation.', a: 'Deletion loses a chromosome segment; translocation moves a segment to a nonhomologous chromosome.', s: 'Deletion removes; translocation moves.' }
          ],
          ['bio-hon-karyotype'],
          {
            overview: [
              'Nondisjunction is the failure of chromosomes to separate properly during meiosis, producing gametes with an abnormal chromosome number.',
              'A karyotype displays chromosomes in pairs and can reveal aneuploidy such as trisomy 21 and chromosomal mutations such as deletion or translocation.',
              'Amniocentesis is one way to obtain fetal cells for karyotyping.'
            ],
            commonMisconceptions: [
              { myth: 'All genetic disorders are caused by nondisjunction.', reality: 'Some disorders come from gene mutations, not chromosome number errors.' },
              { myth: 'A karyotype shows gene sequences.', reality: 'A karyotype shows chromosome number and large structural changes, not individual genes.' }
            ],
            labOrDemo: {
              title: 'Karyotype Puzzle',
              time: '25 min',
              materials: 'Printed chromosome cutouts, glue, karyotype template',
              steps: [
                'Cut out chromosome pairs from a printed karyotype.',
                'Arrange them in order from largest to smallest.',
                'Identify the sex chromosomes.',
                'Compare a normal karyotype with one showing trisomy 21.',
                'Explain how the extra chromosome causes Down syndrome.'
              ],
              takeaway: 'Karyotypes reveal extra or missing chromosomes.'
            }
          }
        )
      ])
    ]
  }
];
