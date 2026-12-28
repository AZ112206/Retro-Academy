// advanced.part2.mjs — Advanced Biology Units 3–4 (Chapters 5–8, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 3: Cell Signaling, Signal Transduction & Feedback',
    summary: 'Compare receptor classes, second messengers, feedback loops, and signaling disruptions.',
    chapters: [
      C('Reception & Signal Transduction Cascades', [
        S('Local vs. Long-Distance Signaling & Receptor Classes',
          [
            'Paracrine, synaptic, and endocrine signaling differ in distance and speed; ligand binding causes receptor conformational change.',
            'G protein-coupled receptors (GPCRs) activate G proteins by exchanging GDP for GTP.',
            'Receptor tyrosine kinases (RTKs) dimerize and autophosphorylate tyrosine residues to start phosphorylation cascades.',
            'Ligand-gated ion channels open directly when a ligand binds, changing membrane potential.',
            'Intracellular receptors bind small hydrophobic ligands such as steroid hormones and act as transcription factors.'
          ],
          [
            ['paracrine signaling', 'Signaling that affects nearby cells.'],
            ['autocrine signaling', 'Signaling in which a cell responds to its own signal.'],
            ['endocrine signaling', 'Long-distance signaling using hormones in the blood.'],
            ['synaptic signaling', 'Short-distance signaling across a synapse.'],
            ['ligand', 'A signaling molecule that binds a receptor.'],
            ['conformational change', 'A change in protein shape.'],
            ['GPCR', 'A receptor that activates a G protein when a ligand binds.'],
            ['G protein', 'A relay protein that binds GTP and activates downstream targets.'],
            ['GTP/GDP', 'Nucleotides that switch a G protein on (GTP) and off (GDP).'],
            ['receptor tyrosine kinase (RTK)', 'A receptor that phosphorylates tyrosines after dimerization.'],
            ['dimerization', 'Joining of two receptor subunits.'],
            ['autophosphorylation', 'A receptor phosphorylating itself.'],
            ['intracellular receptor', 'A receptor inside the cell for hydrophobic ligands.']
          ],
          [
            ['Signal Cascade', 'ligand -> receptor -> relay -> response', String.raw`\\text{ligand} \\rightarrow \\text{receptor} \\rightarrow \\text{relay} \\rightarrow \\text{response}`, 'Each step passes and often amplifies the signal.']
          ],
          [
            { title: 'Compare GPCR and RTK', prompt: 'How does an RTK start a signal differently from a GPCR?', steps: ['An RTK dimerizes and autophosphorylates tyrosines.', 'A GPCR activates a G protein by exchanging GDP for GTP.'], answer: 'RTK uses dimerization and phosphorylation; GPCR uses G protein activation.' },
            { title: 'Choose a Receptor', prompt: 'A steroid hormone enters a cell and binds a receptor in the nucleus. What receptor type is this?', steps: ['Steroid hormones are hydrophobic and cross the membrane.', 'They bind intracellular receptors that act as transcription factors.'], answer: 'Intracellular receptor' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which receptor activates a G protein?', c: ['A) RTK', 'B) GPCR', 'C) Ligand-gated channel', 'D) Intracellular receptor'], a: 'B) GPCR', s: 'GPCRs activate G proteins.' },
            { d: 'medium', t: 'calculation', p: 'If one ligand activates 5 G proteins and each activates 10 enzymes, how many enzymes are activated?', a: '50 enzymes', s: '5 x 10 = 50.' },
            { d: 'medium', t: 'short_answer', p: 'What is autophosphorylation?', a: 'A receptor adding phosphate groups to its own tyrosine residues.', s: 'Self-phosphorylation starts the cascade.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how different receptor classes produce different cellular responses to the same ligand concentration.', a: 'Different receptors use different relay proteins and second messengers; GPCRs, RTKs, channels, and intracellular receptors activate different pathways, so the same ligand can trigger different responses in different cells.', s: 'Compare receptor mechanisms and downstream pathways.' },
            { d: 'medium', t: 'short_answer', p: 'Why do steroid hormones use intracellular receptors?', a: 'They are hydrophobic and can cross the membrane to reach receptors inside the cell.', s: 'Hydrophobic ligands enter the cell.' }
          ],
          ['bio-adv-gpcr-rtk'],
          {
            overview: [
              'Cell signaling begins when a ligand binds a receptor. Receptor type determines how the signal is relayed and what response occurs.',
              'GPCRs, RTKs, ligand-gated channels, and intracellular receptors each use different mechanisms to change cell behavior.',
              'Conformational change is the common first step that converts ligand binding into a cellular signal.'
            ],
            commonMisconceptions: [
              { myth: 'All receptors are on the cell surface.', reality: 'Intracellular receptors bind hydrophobic ligands inside the cell.' },
              { myth: 'GPCRs directly phosphorylate target proteins.', reality: 'GPCRs activate G proteins, which then activate downstream effectors.' }
            ],
            labOrDemo: {
              title: 'Receptor Model',
              time: '25 min',
              materials: 'Colored paper, beads, string, markers',
              steps: [
                'Build models of GPCR, RTK, channel, and intracellular receptors.',
                'Show ligand binding and conformational change.',
                'Compare how each receptor relays the signal.',
                'Explain why receptor type matters.',
                'Summarize with a signaling flowchart.'
              ],
              takeaway: 'Receptor class determines the signaling mechanism.'
            }
          }
        ),
        S('Phosphorylation Cascades, Second Messengers & Specificity',
          [
            'Protein kinases add phosphate groups and protein phosphatases remove them, acting as molecular switches.',
            'Second messengers such as cAMP, IP3, DAG, and Ca2+ amplify and spread signals inside the cell.',
            'Adenylyl cyclase makes cAMP, which activates protein kinase A and amplifies the response.',
            'Phospholipase C produces IP3 and DAG; IP3 releases Ca2+ from the ER, while DAG activates protein kinase C.',
            'Scaffolding proteins, specificity, and apoptosis pathways ensure that signals reach the correct targets and can trigger cell death.'
          ],
          [
            ['signal transduction', 'The process of converting an external signal into a cellular response.'],
            ['protein kinase', 'An enzyme that adds phosphate groups to target proteins.'],
            ['protein phosphatase', 'An enzyme that removes phosphate groups from proteins.'],
            ['phosphorylation cascade', 'A series of kinases activating one another.'],
            ['second messenger', 'A small intracellular molecule that relays a signal.'],
            ['adenylyl cyclase', 'The enzyme that makes cAMP from ATP.'],
            ['cyclic AMP (cAMP)', 'A second messenger that activates protein kinase A.'],
            ['phospholipase C', 'An enzyme that cleaves PIP2 into IP3 and DAG.'],
            ['IP3', 'A second messenger that releases Ca2+ from the ER.'],
            ['Ca2+ ion', 'A second messenger that triggers many cellular responses.'],
            ['signal amplification', 'One signal molecule producing many downstream molecules.'],
            ['scaffolding protein', 'A protein that organizes signaling molecules.'],
            ['specificity', 'The ability of a signal to affect only certain targets.'],
            ['apoptosis', 'Programmed cell death.']
          ],
          [
            ['Signal Amplification', '1 ligand -> many second messengers -> massive response', String.raw`1\\,\\text{ligand} \\rightarrow \\text{many cAMP} \\rightarrow \\text{massive response}`, 'Cascades amplify small signals.'],
            ['Phosphorylation', 'protein + ATP -> phosphoprotein + ADP', String.raw`\\text{protein} + \\text{ATP} \\xrightarrow{\\text{kinase}} \\text{phosphoprotein} + \\text{ADP}`, 'Kinases use ATP to phosphorylate targets.']
          ],
          [
            { title: 'Amplify a Signal', prompt: 'One ligand activates 10 enzymes, and each activates 100 cAMP molecules. How many cAMP molecules are produced?', steps: ['Multiply the amplification at each step.', '1 x 10 x 100 = 1,000 cAMP molecules.'], answer: '1,000 molecules' },
            { title: 'Compare Second Messengers', prompt: 'IP3 and DAG are both produced by phospholipase C. What does each do?', steps: ['IP3 releases Ca2+ from the ER.', 'DAG activates protein kinase C.'], answer: 'IP3 releases Ca2+; DAG activates PKC.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme makes cAMP?', c: ['A) Phospholipase C', 'B) Adenylyl cyclase', 'C) Protein kinase', 'D) Phosphatase'], a: 'B) Adenylyl cyclase', s: 'Adenylyl cyclase synthesizes cAMP.' },
            { d: 'medium', t: 'calculation', p: 'A pathway amplifies 20-fold at each of 3 steps. Starting from 1 signal, how many final outputs?', a: '8,000', s: '20^3 = 8,000.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of a phosphatase?', a: 'It removes phosphate groups and turns signaling proteins off.', s: 'Phosphatases reverse kinase action.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how second messengers and scaffolding proteins work together to make signaling specific.', a: 'Second messengers spread and amplify signals, while scaffolding proteins organize kinases and targets so only the correct substrates are phosphorylated.', s: 'Amplification plus organization creates specificity.' },
            { d: 'medium', t: 'short_answer', p: 'Why is apoptosis a signaling outcome?', a: 'Death signals activate caspases that dismantle the cell in a controlled way.', s: 'Apoptosis is programmed cell death.' }
          ],
          ['bio-adv-camp-cascade'],
          {
            overview: [
              'Phosphorylation cascades relay signals by adding and removing phosphate groups. Kinases turn proteins on; phosphatases turn them off.',
              'Second messengers amplify signals and allow one receptor to trigger many responses.',
              'Scaffolding proteins and specificity ensure that signals reach the correct targets, while apoptosis can remove damaged cells.'
            ],
            commonMisconceptions: [
              { myth: 'Second messengers are large proteins.', reality: 'Second messengers are small molecules such as cAMP, IP3, DAG, and Ca2+.' },
              { myth: 'Phosphorylation is permanent.', reality: 'Phosphatases remove phosphate groups and reverse the signal.' }
            ],
            labOrDemo: {
              title: 'Signal Amplification Model',
              time: '25 min',
              materials: 'Colored beads, cups, markers, paper',
              steps: [
                'Use one bead to represent one ligand.',
                'Show one ligand activating several enzyme beads.',
                'Show each enzyme activating many second-messenger beads.',
                'Count the final output.',
                'Explain amplification and specificity.'
              ],
              takeaway: 'Cascades amplify signals while organization maintains specificity.'
            }
          }
        )
      ]),
      C('Homeostasis & Cellular Feedback Networks', [
        S('Negative & Positive Feedback Loops',
          [
            'Homeostasis maintains stable internal conditions around a set point using sensors, integrators, and effectors.',
            'Negative feedback reverses a change and restores the set point, as in thermoregulation and blood glucose control.',
            'Positive feedback amplifies a change until a process ends, as in labor contractions and blood clotting.',
            'Endotherms regulate body temperature internally, while ectotherms rely more on external heat.',
            'Osmoregulation and hormones such as ADH, insulin, and glucagon adjust water and glucose balance.'
          ],
          [
            ['homeostasis', 'Maintenance of stable internal conditions.'],
            ['set point', 'The target value for a regulated variable.'],
            ['sensor (receptor)', 'A structure that detects change.'],
            ['integrator (control center)', 'A structure that compares input with the set point.'],
            ['effector', 'A structure that carries out the response.'],
            ['negative feedback', 'A loop that reverses a change.'],
            ['positive feedback', 'A loop that amplifies a change.'],
            ['thermoregulation', 'Control of body temperature.'],
            ['endotherm', 'An organism that generates metabolic heat.'],
            ['ectotherm', 'An organism that relies on external heat.'],
            ['osmoregulation', 'Control of water and solute balance.'],
            ['antidiuretic hormone (ADH)', 'A hormone that increases water reabsorption.'],
            ['insulin', 'A hormone that lowers blood glucose.'],
            ['glucagon', 'A hormone that raises blood glucose.']
          ],
          [
            ['Negative Feedback', 'change -> response opposes change', String.raw`\\text{change} \\rightarrow \\text{response opposes change}`, 'Negative feedback restores the set point.'],
            ['Positive Feedback', 'change -> response amplifies change', String.raw`\\text{change} \\rightarrow \\text{response amplifies change}`, 'Positive feedback drives a process to completion.']
          ],
          [
            { title: 'Trace Blood Glucose', prompt: 'After a meal, blood glucose rises. Describe the negative feedback loop.', steps: ['The pancreas detects high glucose and releases insulin.', 'Insulin promotes glucose uptake and storage, lowering blood glucose.'], answer: 'Insulin lowers blood glucose back toward the set point.' },
            { title: 'Compare Feedback Types', prompt: 'Give one negative and one positive feedback example.', steps: ['Negative: sweating cools the body when temperature rises.', 'Positive: oxytocin strengthens labor contractions.'], answer: 'Negative: sweating; positive: oxytocin/contractions.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which feedback loop restores a set point?', c: ['A) Positive feedback', 'B) Negative feedback', 'C) Feedforward', 'D) No feedback'], a: 'B) Negative feedback', s: 'Negative feedback reverses change.' },
            { d: 'medium', t: 'calculation', p: 'If blood glucose is 140 mg/dL and the set point is 90 mg/dL, by how much does it deviate?', a: '50 mg/dL', s: '140 - 90 = 50 mg/dL.' },
            { d: 'medium', t: 'short_answer', p: 'Why is positive feedback less common than negative feedback?', a: 'Positive feedback moves conditions away from the set point and is useful only for short processes.', s: 'Stability usually requires negative feedback.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how a failure in negative feedback can lead to disease.', a: 'If insulin signaling fails, blood glucose stays high because the response that lowers it does not occur, leading to diabetes and organ damage.', s: 'Connect failed feedback to sustained high glucose.' },
            { d: 'medium', t: 'short_answer', p: 'What is osmoregulation?', a: 'The control of water and solute balance in the body.', s: 'Osmoregulation maintains water homeostasis.' }
          ],
          ['bio-adv-feedback-loops'],
          {
            overview: [
              'Homeostasis keeps internal conditions stable through feedback loops. Sensors detect change, integrators compare it with a set point, and effectors respond.',
              'Negative feedback restores stability, while positive feedback amplifies a change until a process is complete.',
              'Hormones such as insulin, glucagon, and ADH coordinate glucose and water balance.'
            ],
            commonMisconceptions: [
              { myth: 'Positive feedback is the most common type of regulation.', reality: 'Negative feedback is more common because it maintains stability.' },
              { myth: 'Homeostasis means conditions never change.', reality: 'Homeostasis keeps conditions within a narrow range around a set point.' }
            ],
            labOrDemo: {
              title: 'Feedback Loop Model',
              time: '25 min',
              materials: 'Thermometers, ice water, warm water, graph paper',
              steps: [
                'Measure hand temperature before and after ice water.',
                'Measure again after warming.',
                'Graph temperature over time.',
                'Identify negative feedback responses.',
                'Explain how the body restores temperature.'
              ],
              takeaway: 'Negative feedback restores body temperature after a change.'
            }
          }
        ),
        S('Disruption of Signaling, Toxins & Cancer',
          [
            'Cholera toxin locks G proteins in the active GTP state, causing continuous signaling and severe fluid loss.',
            'Caffeine blocks adenosine receptors and prevents sleep signaling.',
            'Quorum sensing lets bacteria coordinate gene expression using autoinducers and biofilms.',
            'Agonists activate receptors, while antagonists block them.',
            'Signal termination, ubiquitination, and proteasome degradation prevent over-signaling and remove damaged proteins.'
          ],
          [
            ['quorum sensing', 'Bacterial communication using chemical signals.'],
            ['autoinducer', 'A signaling molecule used in quorum sensing.'],
            ['biofilm', 'A community of microbes attached to a surface.'],
            ['agonist', 'A molecule that activates a receptor.'],
            ['antagonist', 'A molecule that blocks a receptor.'],
            ['cholera toxin', 'A toxin that locks G proteins in the active state.'],
            ['phosphodiesterase', 'An enzyme that breaks down cAMP.'],
            ['cross-talk', 'Interaction between different signaling pathways.'],
            ['signal termination', 'Mechanisms that stop a signal.'],
            ['ubiquitination', 'Tagging a protein for degradation.'],
            ['proteasome', 'A complex that degrades tagged proteins.'],
            ['receptor', 'A protein that receives and responds to a signal molecule.']
          ],
          [
            ['G Protein Switch', 'GTP bound = ON; GDP bound = OFF', String.raw`\\text{GTP-bound} = \\text{ON} \\quad \\text{GDP-bound} = \\text{OFF}`, 'G proteins toggle between active and inactive states.'],
            ['Signal Termination', 'phosphodiesterase breaks cAMP', String.raw`\\text{cAMP} \\xrightarrow{\\text{phosphodiesterase}} \\text{AMP}`, 'Breaking down cAMP stops the signal.']
          ],
          [
            { title: 'Explain Cholera Toxin', prompt: 'Why does cholera toxin cause massive fluid loss?', steps: ['It locks G proteins in the active GTP state.', 'Continuous signaling opens ion channels and drives water loss.'], answer: 'Locked G proteins cause continuous signaling and fluid loss.' },
            { title: 'Classify a Molecule', prompt: 'Caffeine prevents adenosine from binding its receptor. Is caffeine an agonist or antagonist?', steps: ['It blocks the receptor instead of activating it.', 'A blocker is an antagonist.'], answer: 'Antagonist' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does an agonist do?', c: ['A) Blocks a receptor', 'B) Activates a receptor', 'C) Destroys a receptor', 'D) Removes a ligand'], a: 'B) Activates a receptor', s: 'Agonists activate receptors.' },
            { d: 'medium', t: 'calculation', p: 'If 12% of 50,000 cells in a tissue are affected by a toxin, how many cells are affected?', a: '6,000 cells', s: '50,000 x 0.12 = 6,000.' },
            { d: 'medium', t: 'short_answer', p: 'How do bacteria use quorum sensing?', a: 'They release autoinducers and change gene expression when concentration is high enough.', s: 'Quorum sensing coordinates group behavior.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how signal termination and protein degradation prevent cancer.', a: 'Termination stops over-signaling, and ubiquitination marks damaged or overactive proteins for proteasome degradation; without these controls, constant growth signals can lead to cancer.', s: 'Connect termination and degradation to controlled growth.' },
            { d: 'medium', t: 'short_answer', p: 'What is a biofilm?', a: 'A community of microbes attached to a surface and protected by a matrix.', s: 'Biofilms resist antibiotics and immune attack.' }
          ],
          ['bio-adv-cholera-signal'],
          {
            overview: [
              'Signaling can be disrupted by toxins, drugs, and bacteria. Cholera toxin locks G proteins on, while caffeine blocks receptors.',
              'Quorum sensing lets bacteria coordinate behavior using autoinducers and biofilms.',
              'Signal termination and protein degradation are essential controls that prevent over-signaling.'
            ],
            commonMisconceptions: [
              { myth: 'Toxins always destroy receptors.', reality: 'Some toxins lock signaling proteins in an active state instead.' },
              { myth: 'Biofilms are just single bacteria.', reality: 'Biofilms are organized communities with a protective matrix.' }
            ],
            labOrDemo: {
              title: 'Quorum Sensing Model',
              time: '25 min',
              materials: 'Colored beads, cups, paper, markers',
              steps: [
                'Use beads to represent autoinducers.',
                'Add beads to a cup until a threshold is reached.',
                'Trigger a color change to represent gene expression.',
                'Explain biofilm formation.',
                'Discuss antibiotic resistance in biofilms.'
              ],
              takeaway: 'Quorum sensing coordinates bacterial group behavior.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 4: Bioenergetics: Photosynthesis & Cellular Respiration',
    summary: 'Trace photosystems, carbon fixation, respiration, and metabolic regulation at Advanced depth.',
    chapters: [
      C('Photosynthesis & Carbon Fixation Pathways', [
        S('Photosystems, Linear vs. Cyclic Electron Flow',
          [
            'Photosystem II (P680) splits water, releases oxygen, and sends electrons through an electron transport chain.',
            'Electrons travel from PSII to plastoquinone, cytochrome complex, plastocyanin, PSI (P700), ferredoxin, and NADP+ reductase.',
            'Linear electron flow produces both ATP and NADPH; cyclic electron flow produces extra ATP without NADPH.',
            'Light-harvesting complexes capture photons and funnel energy to reaction centers.',
            'The Z-scheme shows the energy changes of electrons from water to NADPH.'
          ],
          [
            ['action spectrum', 'The rate of photosynthesis at different wavelengths.'],
            ['absorption spectrum', 'The wavelengths absorbed by a pigment.'],
            ['reaction-center complex', 'The part of a photosystem where electron transfer begins.'],
            ['light-harvesting complex', 'Pigment proteins that capture light energy.'],
            ['P680', 'The reaction center of photosystem II.'],
            ['P700', 'The reaction center of photosystem I.'],
            ['linear electron flow', 'Electron flow from water to NADPH through both photosystems.'],
            ['cyclic electron flow', 'Electron flow that makes extra ATP without NADPH.'],
            ['photolysis', 'Splitting of water by light.'],
            ['plastoquinone', 'An electron carrier in the thylakoid membrane.'],
            ['cytochrome complex', 'A protein complex that transfers electrons and pumps protons.'],
            ['ferredoxin', 'An electron carrier that passes electrons to NADP+ reductase.'],
            ['NADP+ reductase', 'The enzyme that reduces NADP+ to NADPH.'],
            ['photophosphorylation', 'ATP synthesis driven by light energy.']
          ],
          [
            ['Photosynthesis Equation', '6 CO2 + 6 H2O + light -> C6H12O6 + 6 O2', String.raw`6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{Light} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2`, 'Overall photosynthesis equation.'],
            ['Light Reactions', '2 H2O + 2 NADP+ + ~3 ADP -> O2 + 2 NADPH + ~3 ATP', String.raw`2\\,\\text{H}_2\\text{O} + 2\\,\\text{NADP}^+ \\rightarrow \\text{O}_2 + 2\\,\\text{NADPH}`, 'Water splitting releases oxygen.']
          ],
          [
            { title: 'Compare Photosystems', prompt: 'Which photosystem splits water and which makes NADPH?', steps: ['Photosystem II splits water and releases O2.', 'Photosystem I passes electrons to NADP+ to make NADPH.'], answer: 'PSII splits water; PSI makes NADPH.' },
            { title: 'Explain Cyclic Flow', prompt: 'When would a plant use cyclic electron flow?', steps: ['Cyclic flow makes extra ATP without NADPH.', 'It is useful when the Calvin cycle needs more ATP than NADPH.'], answer: 'When extra ATP is needed.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which photosystem releases oxygen?', c: ['A) PSI', 'B) PSII', 'C) Cytochrome complex', 'D) ATP synthase'], a: 'B) PSII', s: 'PSII splits water and releases O2.' },
            { d: 'medium', t: 'calculation', p: 'If 12 water molecules are split, how many O2 molecules are released?', a: '6 O2', s: '2 H2O -> 1 O2, so 12 / 2 = 6.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the Z-scheme called a zig-zag?', a: 'Electron energy rises at each photosystem and falls between them, forming a Z shape.', s: 'Energy changes create a zig-zag pattern.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how blocking plastoquinone would affect ATP and NADPH production.', a: 'Electrons could not move from PSII to PSI, so NADPH production would stop and proton pumping would fall, reducing ATP.', s: 'Blocking an early carrier stops both products.' },
            { d: 'medium', t: 'short_answer', p: 'What does photophosphorylation produce?', a: 'ATP using light energy and chemiosmosis.', s: 'Light drives proton pumping and ATP synthesis.' }
          ],
          ['bio-adv-z-scheme'],
          {
            overview: [
              'Photosynthesis converts light energy into chemical energy. PSII splits water and PSI reduces NADP+.',
              'Linear electron flow makes both ATP and NADPH; cyclic flow makes extra ATP.',
              'The Z-scheme summarizes electron energy changes from water to NADPH.'
            ],
            commonMisconceptions: [
              { myth: 'PSI splits water.', reality: 'PSII splits water and releases oxygen.' },
              { myth: 'Cyclic electron flow makes NADPH.', reality: 'Cyclic flow makes ATP only.' }
            ],
            labOrDemo: {
              title: 'Light and Photosynthesis',
              time: '30 min',
              materials: 'Elodea, sodium bicarbonate solution, light source, ruler, timer',
              steps: [
                'Count oxygen bubbles at different light distances.',
                'Keep temperature and plant mass constant.',
                'Repeat trials and calculate mean bubble rate.',
                'Graph rate vs. light intensity.',
                'Explain the saturation plateau.'
              ],
              takeaway: 'Photosynthesis rate rises with light and then saturates.'
            }
          }
        ),
        S('Calvin Cycle Stoichiometry & C3/C4/CAM Evolution',
          [
            'The Calvin cycle fixes CO2 using RuBisCO and consumes ATP and NADPH to make G3P.',
            'Three CO2, nine ATP, and six NADPH produce one G3P; two G3P make one glucose.',
            'Photorespiration occurs when RuBisCO binds O2 instead of CO2, wasting energy.',
            'C4 plants concentrate CO2 in bundle-sheath cells to reduce photorespiration.',
            'CAM plants open stomata at night and store CO2 for daytime photosynthesis.'
          ],
          [
            ['carbon fixation', 'Incorporation of CO2 into an organic molecule.'],
            ['RuBisCO', 'The enzyme that fixes CO2 or O2 onto RuBP.'],
            ['3-phosphoglycerate', 'The first stable product of carbon fixation.'],
            ['1,3-bisphosphoglycerate', 'An intermediate in the reduction phase.'],
            ['G3P', 'A three-carbon sugar produced by the Calvin cycle.'],
            ['RuBP', 'The five-carbon molecule that accepts CO2.'],
            ['photorespiration', 'A wasteful pathway when RuBisCO binds O2.'],
            ['mesophyll cell', 'A leaf cell where initial CO2 fixation occurs.'],
            ['bundle-sheath cell', 'A cell around vascular tissue in C4 plants.'],
            ['PEP carboxylase', 'An enzyme that fixes CO2 without oxygenase activity.'],
            ['C3 pathway', 'Direct Calvin cycle carbon fixation.'],
            ['C4 pathway', 'Spatial separation of CO2 fixation.'],
            ['CAM pathway', 'Temporal separation of CO2 fixation.'],
            ['stomata', 'Pores that regulate gas exchange.']
          ],
          [
            ['Calvin Cycle', '3 CO2 + 9 ATP + 6 NADPH -> 1 G3P', String.raw`3\\,\\text{CO}_2 + 9\\,\\text{ATP} + 6\\,\\text{NADPH} \\rightarrow 1\\,\\text{G3P}`, 'Three turns produce one G3P.'],
            ['Overall Photosynthesis', '6 CO2 + 6 H2O -> C6H12O6 + 6 O2', String.raw`6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2`, 'Light energy drives the reaction.']
          ],
          [
            { title: 'Calculate CO2 for Glucose', prompt: 'How many CO2 molecules are needed to make one glucose?', steps: ['One glucose requires 6 CO2.', 'The Calvin cycle fixes 3 CO2 per G3P.'], answer: '6 CO2' },
            { title: 'Compare C4 and CAM', prompt: 'How do C4 and CAM plants differ in reducing photorespiration?', steps: ['C4 uses spatial separation in different cells.', 'CAM uses temporal separation between night and day.'], answer: 'C4 is spatial; CAM is temporal.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme fixes CO2 in the Calvin cycle?', c: ['A) ATP synthase', 'B) RuBisCO', 'C) Catalase', 'D) Helicase'], a: 'B) RuBisCO', s: 'RuBisCO attaches CO2 to RuBP.' },
            { d: 'medium', t: 'calculation', p: 'A plant produces 4 G3P molecules. How many CO2 were fixed?', a: '12 CO2', s: '4 x 3 = 12.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plants close stomata on hot days?', a: 'Closing stomata reduces water loss but also limits CO2 uptake.', s: 'Stomata balance CO2 and water.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how photorespiration reduces photosynthetic efficiency and how C4 plants minimize it.', a: 'Photorespiration wastes carbon and energy when RuBisCO binds O2; C4 plants concentrate CO2 around RuBisCO in bundle-sheath cells to reduce oxygenase activity.', s: 'Explain wasteful oxygen binding and CO2 concentration.' },
            { d: 'medium', t: 'short_answer', p: 'What is photorespiration?', a: 'A wasteful pathway where RuBisCO binds O2 instead of CO2.', s: 'Photorespiration wastes energy.' }
          ],
          ['bio-adv-c4-cam'],
          {
            overview: [
              'The Calvin cycle uses ATP and NADPH to fix CO2 into G3P. RuBisCO catalyzes carbon fixation.',
              'Photorespiration reduces efficiency when RuBisCO binds O2.',
              'C4 and CAM adaptations concentrate CO2 to reduce photorespiration in hot or dry environments.'
            ],
            commonMisconceptions: [
              { myth: 'The Calvin cycle needs light directly.', reality: 'It uses ATP and NADPH made by the light reactions.' },
              { myth: 'C4 plants do not use the Calvin cycle.', reality: 'They use it in bundle-sheath cells after concentrating CO2.' }
            ],
            labOrDemo: {
              title: 'Stomatal Conductance Model',
              time: '30 min',
              materials: 'Leaves, petroleum jelly, microscope slides, coverslips',
              steps: [
                'Coat stomata on one side of a leaf with petroleum jelly.',
                'Leave the other side uncoated.',
                'Observe under a microscope.',
                'Compare open and closed stomata.',
                'Explain water loss vs. CO2 uptake.'
              ],
              takeaway: 'Stomata regulate gas exchange and water loss.'
            }
          }
        )
      ]),
      C('Cellular Respiration & Metabolic Regulation', [
        S('Glycolysis, Pyruvate Oxidation & Citric Acid Cycle',
          [
            'Glycolysis splits glucose into two pyruvate and makes a net 2 ATP and 2 NADH.',
            'Phosphofructokinase (PFK) is a key allosteric regulator of glycolysis.',
            'Pyruvate dehydrogenase converts pyruvate to acetyl-CoA, releasing CO2 and making NADH.',
            'The citric acid cycle completes oxidation of acetyl-CoA, producing NADH, FADH2, ATP, and CO2.',
            'Carbon and electron-carrier accounting shows about 30-32 ATP per glucose in aerobic respiration.'
          ],
          [
            ['glycolysis', 'The breakdown of glucose into two pyruvate molecules.'],
            ['energy investment phase', 'The first phase of glycolysis that uses ATP.'],
            ['energy payoff phase', 'The second phase of glycolysis that makes ATP and NADH.'],
            ['phosphofructokinase (PFK)', 'A key regulated enzyme in glycolysis.'],
            ['substrate-level phosphorylation', 'Direct ATP synthesis from a substrate.'],
            ['pyruvate dehydrogenase', 'The enzyme that converts pyruvate to acetyl-CoA.'],
            ['acetyl-CoA', 'A two-carbon molecule that enters the citric acid cycle.'],
            ['citrate', 'The first molecule formed in the citric acid cycle.'],
            ['oxaloacetate', 'The molecule that accepts acetyl-CoA.'],
            ['decarboxylation', 'Removal of CO2 from a molecule.'],
            ['NAD+', 'An electron carrier that accepts electrons.'],
            ['NADH', 'The reduced form of NAD+.'],
            ['FAD', 'An electron carrier that accepts electrons.'],
            ['FADH2', 'The reduced form of FAD.']
          ],
          [
            ['Respiration Equation', 'C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O + ATP', String.raw`\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\rightarrow 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{ATP}`, 'Complete oxidation of glucose.'],
            ['ATP Accounting', '2 + 2 + ~26-28 = ~30-32 ATP', String.raw`2 + 2 + \\sim 28 \\approx 32\\,\\text{ATP}`, 'Aerobic respiration yield per glucose.']
          ],
          [
            { title: 'Account for Carriers', prompt: 'How many NADH and FADH2 are produced from one glucose in glycolysis, pyruvate oxidation, and the Krebs cycle?', steps: ['Glycolysis makes 2 NADH.', 'Pyruvate oxidation makes 2 NADH.', 'Krebs makes 6 NADH and 2 FADH2.'], answer: '10 NADH and 2 FADH2' },
            { title: 'Explain PFK Regulation', prompt: 'Why does high ATP slow glycolysis?', steps: ['PFK is a key control enzyme.', 'High ATP inhibits PFK, so glycolysis slows when energy is plentiful.'], answer: 'ATP inhibits PFK.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the final electron acceptor in aerobic respiration?', c: ['A) Oxygen', 'B) Carbon dioxide', 'C) NAD+', 'D) Water'], a: 'A) Oxygen', s: 'Oxygen accepts electrons and forms water.' },
            { d: 'medium', t: 'calculation', p: 'If each glucose yields about 32 ATP, how many ATP are made from 4 glucose molecules?', a: '128 ATP', s: '4 x 32 = 128.' },
            { d: 'medium', t: 'short_answer', p: 'Why does the Krebs cycle stop without oxygen?', a: 'Without oxygen, NADH and FADH2 cannot be reoxidized, so carriers are not available.', s: 'Oxygen keeps electron carriers recycled.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how carbon and electron carriers are accounted for from one glucose through respiration.', a: 'Glucose (6C) becomes 2 pyruvate (3C each), then 2 acetyl-CoA (2C each) with 2 CO2; the Krebs cycle releases 4 more CO2; carriers include 10 NADH and 2 FADH2, which drive oxidative phosphorylation.', s: 'Track carbons and carriers through each stage.' },
            { d: 'medium', t: 'short_answer', p: 'What does substrate-level phosphorylation produce?', a: 'ATP directly from a substrate molecule.', s: 'It does not use the electron transport chain.' }
          ],
          ['bio-adv-krebs-detail'],
          {
            overview: [
              'Cellular respiration oxidizes glucose to CO2 and water and makes ATP. Glycolysis, pyruvate oxidation, and the citric acid cycle produce electron carriers.',
              'PFK regulation links glycolysis to cellular energy needs.',
              'Carbon and electron-carrier accounting shows how much ATP aerobic respiration can make.'
            ],
            commonMisconceptions: [
              { myth: 'Glycolysis requires oxygen.', reality: 'Glycolysis is anaerobic; oxygen is needed later for oxidative phosphorylation.' },
              { myth: 'The Krebs cycle makes most ATP directly.', reality: 'It makes only 2 ATP directly; most ATP comes from oxidative phosphorylation.' }
            ],
            labOrDemo: {
              title: 'Respiration Rate Measurement',
              time: '40 min',
              materials: 'Germinating seeds, respirometer, KOH, timer, thermometer',
              steps: [
                'Set up respirometers with germinating seeds.',
                'Measure oxygen consumption over time.',
                'Keep temperature constant.',
                'Calculate respiration rate.',
                'Explain how seed metabolism produces CO2 and consumes O2.'
              ],
              takeaway: 'Respiration rate can be measured by oxygen consumption.'
            }
          }
        ),
        S('Oxidative Phosphorylation, Uncoupling & Anaerobic Pathways',
          [
            'The electron transport chain in the inner mitochondrial membrane pumps protons into the intermembrane space.',
            'Complexes I-IV pass electrons from NADH and FADH2 to oxygen, which forms water.',
            'ATP synthase uses the proton-motive force to make ATP by chemiosmosis.',
            'Uncoupling proteins such as thermogenin let protons bypass ATP synthase and release heat.',
            'Fermentation regenerates NAD+ without oxygen, allowing glycolysis to continue.'
          ],
          [
            ['oxidative phosphorylation', 'ATP production driven by the electron transport chain and chemiosmosis.'],
            ['electron transport chain', 'A series of proteins that pass electrons and pump protons.'],
            ['ubiquinone', 'An electron carrier in the inner membrane.'],
            ['cytochrome c', 'A mobile electron carrier.'],
            ['proton-motive force', 'The electrochemical gradient of protons.'],
            ['ATP synthase', 'The enzyme that makes ATP from the proton gradient.'],
            ['chemiosmosis', 'ATP synthesis driven by a proton gradient.'],
            ['uncoupling protein (thermogenin)', 'A protein that lets protons bypass ATP synthase and release heat.'],
            ['obligate anaerobe', 'An organism that cannot survive with oxygen.'],
            ['facultative anaerobe', 'An organism that can use or not use oxygen.'],
            ['lactic acid fermentation', 'Fermentation that produces lactate.'],
            ['alcoholic fermentation', 'Fermentation that produces ethanol and CO2.']
          ],
          [
            ['Proton-Motive Force', 'Δp = ΔpH + ΔΨ', String.raw`\\Delta p = \\Delta \\text{pH} + \\Delta \\Psi`, 'Combines pH and electrical gradients.'],
            ['Fermentation', 'glucose -> 2 ATP + 2 lactate', String.raw`\\text{glucose} \\rightarrow 2\\,\\text{ATP} + 2\\,\\text{lactate}`, 'Fermentation makes 2 ATP per glucose.']
          ],
          [
            { title: 'Explain Uncoupling', prompt: 'How does thermogenin produce heat?', steps: ['It lets protons bypass ATP synthase.', 'The proton gradient energy is released as heat instead of ATP.'], answer: 'Protons flow through thermogenin and release heat.' },
            { title: 'Compare Fermentations', prompt: 'What are the products of lactic acid and alcoholic fermentation?', steps: ['Lactic acid fermentation produces lactate.', 'Alcoholic fermentation produces ethanol and CO2.'], answer: 'Lactate; ethanol and CO2.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the final electron acceptor in aerobic respiration?', c: ['A) Oxygen', 'B) NAD+', 'C) CO2', 'D) Water'], a: 'A) Oxygen', s: 'Oxygen accepts electrons at the end of the chain.' },
            { d: 'medium', t: 'calculation', p: 'How many net ATP are made from 5 glucose molecules in lactic acid fermentation?', a: '10 ATP', s: '5 x 2 = 10.' },
            { d: 'medium', t: 'short_answer', p: 'Why does cyanide kill cells?', a: 'It blocks electron transfer to oxygen, stopping proton pumping and ATP synthesis.', s: 'The electron transport chain stops.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the proton gradient is created and used in oxidative phosphorylation.', a: 'Electron transport pumps H+ into the intermembrane space, creating a gradient; H+ flows back through ATP synthase, driving ATP production.', s: 'Pumping creates the gradient; synthase uses it.' },
            { d: 'medium', t: 'short_answer', p: 'What is brown fat used for?', a: 'Non-shivering thermogenesis using uncoupling proteins.', s: 'Brown fat releases heat.' }
          ],
          ['bio-adv-uncoupler'],
          {
            overview: [
              'Oxidative phosphorylation uses the electron transport chain and chemiosmosis to make most ATP.',
              'Uncoupling proteins can divert proton energy to heat.',
              'Fermentation regenerates NAD+ and makes 2 ATP per glucose without oxygen.'
            ],
            commonMisconceptions: [
              { myth: 'Fermentation makes as much ATP as aerobic respiration.', reality: 'Fermentation makes only 2 ATP per glucose.' },
              { myth: 'Uncoupling makes more ATP.', reality: 'Uncoupling reduces ATP and releases heat.' }
            ],
            labOrDemo: {
              title: 'Fermentation Products',
              time: '30 min',
              materials: 'Yeast, glucose solution, fermentation tubes, warm water bath',
              steps: [
                'Set up fermentation tubes with yeast and glucose.',
                'Incubate at 37 C.',
                'Observe gas production.',
                'Test for ethanol or CO2.',
                'Compare aerobic and anaerobic yields.'
              ],
              takeaway: 'Fermentation regenerates NAD+ and produces limited ATP.'
            }
          }
        )
      ])
    ]
  }
];