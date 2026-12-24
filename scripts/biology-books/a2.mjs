// advanced.part2.mjs — advanced unit 2 (chapters 4–8).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 2: Cellular Energetics & Communication',
    summary: 'Analyze compartmentalization, water potential, signal transduction, photosynthesis, and respiration at AP depth.',
    chapters: [
      C('Cell Structure, Compartmentalization & Surface-Area-to-Volume Ratio', [
        S('Compartmentalization & Organelle Function',
          [
            'Membrane-bound organelles divide eukaryotic cells into compartments where different reactions can occur at the same time.',
            'The nucleus stores DNA, and the nucleolus makes ribosomal RNA and assembles ribosomal subunits.',
            'The endomembrane system includes the ER, Golgi, lysosomes, and vesicles, which make, modify, and transport proteins and lipids.',
            'Mitochondria and chloroplasts have double membranes, their own circular DNA, and their own ribosomes, supporting endosymbiotic theory.'
          ],
          [
            ['Compartmentalization', 'The separation of cell processes into membrane-bound organelles.'],
            ['Rough endoplasmic reticulum', 'ER covered with ribosomes that folds and modifies proteins.'],
            ['Smooth endoplasmic reticulum', 'ER without ribosomes that makes lipids and detoxifies substances.'],
            ['Endosymbiotic theory', 'The theory that mitochondria and chloroplasts evolved from engulfed prokaryotes.'],
            ['Cristae', 'The folded inner membrane of a mitochondrion that increases surface area for respiration.']
          ],
          [
            ['SA:V Ratio', 'SA ÷ V', String.raw`\dfrac{\text{surface area}}{\text{volume}}`, 'Surface area divided by volume; larger cells have a smaller ratio.'],
            ['Sphere SA and V', 'SA = 4πr² · V = (4/3)πr³', String.raw`SA = 4\pi r^2 \quad V = \dfrac{4}{3}\pi r^3`, 'For a sphere of radius r; SA:V = 3/r.'],
            ['Diffusion Time', 't ≈ x² ÷ (2D)', String.raw`t \approx \dfrac{x^2}{2D}`, 'Approximate time for molecules to diffuse distance x; D = diffusion coefficient.']
          ],
          [
            { title: 'Compare SA:V for Spheres', prompt: 'Sphere A has radius 1 µm and sphere B has radius 3 µm. Compare their surface-area-to-volume ratios.', steps: ['For a sphere, SA:V = 3/r.', 'Sphere A: 3/1 = 3:1. Sphere B: 3/3 = 1:1.', 'The smaller sphere has three times the SA:V ratio.'], answer: 'A = 3:1; B = 1:1; A has 3× the ratio.' },
            { title: 'Explain Organelle Folding', prompt: 'Why are mitochondria and the rough ER folded or covered with membranes?', steps: ['Folding increases the membrane surface area inside a small volume.', 'More membrane area provides space for more enzymes and ribosomes, increasing reaction capacity.'], answer: 'Folding increases surface area for enzyme activity and protein synthesis.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle has a double membrane and its own DNA?', c: ['A) Golgi apparatus', 'B) Lysosome', 'C) Mitochondrion', 'D) Ribosome'], a: 'C) Mitochondrion', s: 'Mitochondria have double membranes and their own DNA.' },
            { d: 'medium', t: 'calculation', p: 'A cubical cell has sides of 20 µm and another has sides of 10 µm. How many times greater is the smaller cell’s SA:V ratio?', a: '2 times greater', s: 'For a cube, SA:V = 6/s; 6/10 ÷ 6/20 = 2.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how compartmentalization in eukaryotic cells improves efficiency compared with prokaryotic cells.', a: 'Membrane-bound compartments separate incompatible reactions (such as digestion by lysosomal enzymes from the cytoplasm), keep substrates and enzymes concentrated, maintain optimal local pH, and allow simultaneous processes like transcription and translation to be separately regulated.', s: 'Use two or three compartments to explain separation, concentration, and regulation.' },
            { d: 'medium', t: 'short_answer', p: 'What evidence supports the endosymbiotic theory?', a: 'Mitochondria and chloroplasts have their own circular DNA, ribosomes, double membranes, and divide independently.', s: 'Independent genomes and ribosomes resemble bacterial features.' }
          ],
          ['plant-vs-animal-cell']
        ),
        S('Cell Size & Exchange Across Membranes',
          [
            'Cells exchange materials across their plasma membrane, so surface area limits how much can enter or leave.',
            'As a cell grows, volume increases faster than surface area (V ∝ r³ while SA ∝ r²), lowering the SA:V ratio.',
            'A low SA:V ratio makes it harder for diffusion to supply the whole volume and remove wastes.',
            'Cells can compensate with folded membranes, transport proteins, and internal transport such as cytoplasmic streaming.'
          ],
          [
            ['Surface-area-to-volume ratio', 'The amount of membrane area available per unit of cell volume.'],
            ['Diffusion', 'The passive movement of particles from high to low concentration.'],
            ['Agar cell model', 'A lab model using dyed agar blocks to observe how diffusion distance limits cell size.'],
            ['Active transport', 'Energy-requiring movement of substances across a membrane.']
          ],
          [
            ['Cube SA and V', 'SA = 6s² · V = s³', String.raw`SA = 6s^2 \quad V = s^3`, 'Surface area increases as s², volume as s³.'],
            ['SA:V for Cube', 'SA:V = 6 ÷ s', String.raw`\dfrac{SA}{V} = \dfrac{6}{s}`, 'Larger cube side s gives a smaller SA:V ratio.'],
            ['Proportional Growth', 'SA ∝ r² · V ∝ r³', String.raw`SA \propto r^2 \quad V \propto r^3`, 'Volume outgrows surface area as size increases.']
          ],
          [
            { title: 'Use the Agar Block Data', prompt: 'Three agar cubes of sides 1, 2, and 3 cm are placed in vinegar. Which cube has the highest percentage of its volume colored?', steps: ['Vinegar diffuses inward the same distance in each cube, but smaller cubes have a larger SA:V ratio.', 'The 1 cm cube has the most surface area per volume, so diffusion reaches the highest percentage of its volume.'], answer: 'The 1 cm cube' },
            { title: 'Calculate Cube SA:V', prompt: 'Find the SA:V ratio of a cube with side length 2 cm.', steps: ['SA = 6(2²) = 24 cm².', 'V = 2³ = 8 cm³.', 'Ratio = 24 ÷ 8 = 3:1.'], answer: '3:1' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Why can’t cells grow very large?', c: ['A) Volume grows faster than surface area', 'B) Membranes disappear', 'C) DNA cannot copy', 'D) Water cannot enter'], a: 'A) Volume grows faster than surface area', s: 'A low SA:V ratio limits material exchange.' },
            { d: 'medium', t: 'calculation', p: 'A cube has a surface area of 54 cm². Find its side length and SA:V ratio.', a: 'Side = 3 cm; SA:V = 2:1', s: '6s² = 54 → s² = 9 → s = 3; ratio = 54 ÷ 27 = 2:1.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Experimental Design: Describe how you would use agar cubes soaked in a dye to model the effect of cell size on diffusion, and predict the results.', a: 'Prepare cubes of side 1, 2, and 3 cm, soak them in dye for a set time, slice them, and measure the depth of dye penetration; calculate the colored volume percentage for each cube; predict the smallest cube has the largest percentage colored because its higher SA:V ratio lets diffusion reach more of its volume.', s: 'Include cube sizes, fixed time, cutting and measuring method, and the SA:V prediction.' },
            { d: 'medium', t: 'short_answer', p: 'How do microvilli in the small intestine relate to SA:V?', a: 'Microvilli greatly increase the membrane surface area without greatly increasing cell volume, so more nutrients can be absorbed.', s: 'Folds raise SA:V for faster absorption.' }
          ]
        )
      ]),
      C('Membrane Transport & Water Potential', [
        S('Membrane Transport Mechanisms',
          [
            'The fluid mosaic model describes a phospholipid bilayer with embedded proteins, cholesterol, glycolipids, and glycoproteins.',
            'Simple diffusion is passive movement of small nonpolar molecules across the bilayer; facilitated diffusion uses channel or carrier proteins.',
            'Primary active transport uses ATP directly, while secondary active transport uses the electrochemical gradient created by another pump.',
            'Endocytosis brings large particles or fluids into the cell; exocytosis releases materials by vesicle fusion.'
          ],
          [
            ['Glycoprotein', 'A membrane protein with a carbohydrate chain attached, important for cell recognition.'],
            ['Electrochemical gradient', 'The combined effect of concentration and charge differences across a membrane.'],
            ['Uniporter', 'A membrane protein that moves one type of substance across the membrane.'],
            ['Cotransport', 'Secondary active transport that couples the movement of two substances.'],
            ['Phagocytosis', 'Endocytosis that engulfs large solid particles such as bacteria.']
          ],
          [
            ['Nernst Equation', 'E = (RT/zF) ln([ion]out ÷ [ion]in)', String.raw`E = \dfrac{RT}{zF}\ln\dfrac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}`, 'Equilibrium potential for an ion across a membrane.'],
            ['Net Water Movement', 'water moves toward lower Ψ', String.raw`\text{water} \rightarrow \text{lower } \Psi`, 'Water moves from high water potential to low water potential.'],
            ['Gradient Energy', 'ΔG = RT ln(C2 ÷ C1)', String.raw`\Delta G = RT \ln\dfrac{C_2}{C_1}`, 'Free energy change for moving a substance between concentrations.']
          ],
          [
            { title: 'Distinguish Transport Types', prompt: 'The sodium-glucose cotransporter moves Na⁺ down its gradient and glucose against its gradient. Which transport type is this?', steps: ['Direct ATP is not used by the cotransporter itself.', 'It uses the Na⁺ gradient established by the Na⁺/K⁺ pump to power glucose movement, so it is secondary active transport.'], answer: 'Secondary active transport (cotransport)' },
            { title: 'Compare Primary and Secondary Active Transport', prompt: 'Give one difference between primary and secondary active transport.', steps: ['Primary active transport directly uses ATP, such as the Na⁺/K⁺ pump.', 'Secondary active transport uses the gradient made by another pump instead of ATP directly.'], answer: 'Primary uses ATP directly; secondary uses an existing ion gradient.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which transport process uses ATP directly?', c: ['A) Osmosis', 'B) Simple diffusion', 'C) Primary active transport', 'D) Facilitated diffusion'], a: 'C) Primary active transport', s: 'Primary active transport directly uses ATP.' },
            { d: 'medium', t: 'calculation', p: 'Each cycle of the Na⁺/K⁺ pump uses 1 ATP and moves 3 Na⁺ out and 2 K⁺ in. How many ATP are used to move 12 Na⁺ out?', a: '4 ATP', s: '12 ÷ 3 = 4 cycles = 4 ATP.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the fluid mosaic model accounts for both membrane stability and selective permeability.', a: 'Phospholipids form a stable barrier with hydrophilic heads out and hydrophobic tails in; cholesterol modulates fluidity; embedded proteins create selective channels, carriers, and pumps; glycoproteins and glycolipids aid recognition; because proteins and lipids can move laterally, the membrane is fluid yet selectively controls what crosses.', s: 'Cover stability, fluidity, and selective transport by proteins.' },
            { d: 'medium', t: 'short_answer', p: 'Why can nonpolar molecules cross the membrane by simple diffusion while ions cannot?', a: 'The interior of the bilayer is hydrophobic, so nonpolar molecules dissolve through it easily, while charged ions are repelled and need transport proteins.', s: 'Hydrophobic tails block charged particles.' }
          ],
          ['cell-membrane-bilayer']
        ),
        S('Water Potential Calculations & Plant Cells',
          [
            'Water potential (Ψ) predicts the direction of water movement: from higher to lower Ψ.',
            'Ψ equals solute potential (Ψs) plus pressure potential (Ψp).',
            'Adding solute decreases Ψs; pressure on a solution increases Ψp.',
            'In plant cells, turgor pressure raises Ψp and helps keep cells firm; in a hypertonic solution, cells lose water and plasmolyze.'
          ],
          [
            ['Water potential (Ψ)', 'The potential energy of water per unit volume that drives its movement.'],
            ['Solute potential (Ψs)', 'The component of water potential that is negative when solutes are present.'],
            ['Pressure potential (Ψp)', 'The component of water potential from physical pressure.'],
            ['Incipient plasmolysis', 'The point where the cell membrane just begins to pull away from the cell wall.'],
            ['Isotonic solution', 'A solution with the same water potential as the cell, causing no net water movement.']
          ],
          [
            ['Water Potential Equation', 'Ψ = Ψs + Ψp', String.raw`\Psi = \Psi_s + \Psi_p`, 'Total water potential equals solute potential plus pressure potential.'],
            ['Solute Potential Equation', 'Ψs = −iCRT', String.raw`\Psi_s = -iCRT`, 'i = ionization constant, C = concentration (M), R = 0.0831 L·bar/mol·K, T = kelvin.'],
            ['Water Movement Rule', 'high Ψ → low Ψ', String.raw`\Psi_{\text{high}} \rightarrow \Psi_{\text{low}}`, 'Water always moves down its water potential gradient.']
          ],
          [
            { title: 'Calculate Full Water Potential', prompt: 'A plant cell has Ψs = −7.0 bar and Ψp = 3.0 bar. Find Ψ.', steps: ['Use Ψ = Ψs + Ψp.', 'Ψ = −7.0 + 3.0 = −4.0 bar.'], answer: '−4.0 bar' },
            { title: 'Predict Plasmolysis', prompt: 'A plant cell with Ψ = −4.0 bar is placed in a solution with Ψ = −8.0 bar. What happens?', steps: ['Water moves toward lower water potential: −8.0 bar is lower than −4.0 bar.', 'Water leaves the cell, turgor pressure falls, and the cell may plasmolyze.'], answer: 'Water leaves the cell and the cell plasmolyzes.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Water moves from a solution with ____ water potential to one with ____ water potential.', c: ['A) lower; higher', 'B) higher; lower', 'C) equal; equal', 'D) zero; negative'], a: 'B) higher; lower', s: 'Water moves down the water potential gradient.' },
            { d: 'medium', t: 'calculation', p: 'A cell has Ψs = −5.5 bar and Ψp = 1.5 bar. What is its water potential?', a: '−4.0 bar', s: '−5.5 + 1.5 = −4.0 bar.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A student determines water potential of potato tissue by placing cylinders in sucrose solutions and measuring mass change. Explain how to find the tissue’s water potential from the graph and why the x-intercept represents that value.', a: 'Plot percent mass change against solution water potential; at the point where mass change is 0%, net water movement is zero, meaning the solution and tissue have equal water potential; read that x-value as the tissue water potential; solutions with higher Ψ cause mass gain and lower Ψ cause mass loss.', s: 'Explain the zero mass change point as equal water potential between tissue and solution.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a wilted plant recover after watering?', a: 'Water enters the root cells by osmosis and moves up to cells, raising turgor pressure and making the plant firm again.', s: 'Water uptake restores turgor.' }
          ]
        )
      ]),
      C('Cell Communication & Signal Transduction Pathways', [
        S('Cell Signaling & Reception',
          [
            'Cell signaling involves reception, transduction, and response.',
            'Reception occurs when a signal molecule (ligand) binds a specific receptor, such as a G-protein-coupled receptor or receptor tyrosine kinase.',
            'Transduction relays the signal through relay molecules and often involves phosphorylation cascades and second messengers.',
            'The response may change gene expression, alter enzyme activity, or open ion channels.'
          ],
          [
            ['Ligand', 'A signaling molecule that binds specifically to a receptor.'],
            ['Receptor', 'A protein that binds a signal molecule and starts a cellular response.'],
            ['Second messenger', 'A small molecule such as cAMP or Ca²⁺ that relays a signal inside the cell.'],
            ['Protein kinase', 'An enzyme that adds phosphate groups to target proteins.'],
            ['Transcription factor', 'A protein that controls gene expression by binding DNA.']
          ],
          [
            ['Signal Cascade', 'ligand → receptor → relay → response', String.raw`\text{ligand} \rightarrow \text{receptor} \rightarrow \text{relay molecules} \rightarrow \text{response}`, 'Each step passes the signal along and often amplifies it.'],
            ['Phosphorylation', 'ATP → ADP + phosphate on target protein', String.raw`\text{protein} + ATP \rightarrow \text{phosphorylated protein} + ADP`, 'Protein kinases add phosphates to switch target proteins on or off.']
          ],
          [
            { title: 'Amplify a Signal', prompt: 'One ligand activates 10 enzymes, and each enzyme activates 100 molecules of a second messenger. How many second-messenger molecules are produced?', steps: ['Multiply the amplification at each step.', '1 × 10 × 100 = 1,000 second-messenger molecules.'], answer: '1,000 molecules' },
            { title: 'Compare Receptor Types', prompt: 'A steroid hormone passes through the membrane and binds an intracellular receptor. Why can it do this while a peptide hormone cannot?', steps: ['Steroid hormones are lipid-soluble, so they can cross the hydrophobic bilayer.', 'Peptide hormones are water-soluble and cannot cross, so they bind receptors on the cell surface.'], answer: 'Steroids are lipid-soluble and diffuse in; peptides need surface receptors.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which molecule is a common second messenger?', c: ['A) Glucose', 'B) cAMP', 'C) DNA', 'D) Hemoglobin'], a: 'B) cAMP', s: 'cAMP is a common second messenger in signal transduction.' },
            { d: 'medium', t: 'calculation', p: 'A signaling pathway amplifies the signal 50-fold at each of 3 steps. Starting from 1 ligand, how many final output molecules are produced?', a: '125,000 molecules', s: '50³ = 125,000.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how a signal transduction pathway can produce different responses in two different cell types that receive the same signal molecule.', a: 'Both cells have receptors for the ligand, but they express different relay proteins, second messengers, and transcription factors; different protein networks activate different genes or enzymes, producing cell-specific responses; the same signal can also be amplified differently in each cell.', s: 'Different proteins and gene expression in each cell type lead to different responses.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of phosphorylation in signal transduction?', a: 'Adding phosphate groups changes the shape and activity of proteins, turning relay molecules on or off to pass the signal.', s: 'Phosphorylation acts as a molecular switch.' }
          ]
        ),
        S('Apoptosis & Cell Signaling Regulation',
          [
            'Apoptosis is programmed cell death that removes damaged or unneeded cells without inflammation.',
            'Apoptosis is controlled by signaling pathways that activate caspases, which break down cell components.',
            'Uncontrolled cell signaling can lead to cancer when mutations activate growth signals or disable stops.',
            'Local and long-distance signaling include paracrine, synaptic, endocrine, and contact-dependent signaling.'
          ],
          [
            ['Apoptosis', 'Programmed cell death that safely removes damaged or unneeded cells.'],
            ['Caspase', 'An enzyme that carries out apoptosis by cutting cellular proteins.'],
            ['Paracrine signaling', 'Signaling that affects nearby cells by releasing local molecules.'],
            ['Endocrine signaling', 'Long-distance signaling using hormones carried in the blood.'],
            ['Contact-dependent signaling', 'Signaling that requires direct contact between cells.']
          ],
          [
            ['Apoptosis Pathway', 'signal → caspase activation → cell dismantling', String.raw`\text{death signal} \rightarrow \text{caspases} \rightarrow \text{apoptosis}`, 'Apoptosis is carried out by caspases after a death signal.'],
            ['Oncogene', 'mutated proto-oncogene → uncontrolled growth', String.raw`\text{proto-oncogene} \xrightarrow{\text{mutation}} \text{oncogene}`, 'An oncogene promotes uncontrolled cell division.']
          ],
          [
            { title: 'Explain Why Apoptosis Is Different From Necrosis', prompt: 'Why is apoptosis considered safer than cell lysis for the body?', steps: ['Apoptosis packages cell parts into vesicles that nearby cells clean up.', 'Necrosis bursts the cell and releases contents that trigger inflammation and harm nearby tissue.'], answer: 'Apoptosis avoids inflammation and safely recycles cell parts.' },
            { title: 'Identify the Signaling Type', prompt: 'A neuron releases a neurotransmitter across a tiny synapse to a muscle cell. What type of signaling is this?', steps: ['The signal travels a very short distance across the synaptic cleft.', 'Short-range signaling between a neuron and its target is synaptic (a local type of signaling).'], answer: 'Synaptic signaling' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is apoptosis?', c: ['A) Uncontrolled cell growth', 'B) Programmed cell death', 'C) Cell division', 'D) Cell fusion'], a: 'B) Programmed cell death', s: 'Apoptosis is programmed cell death.' },
            { d: 'medium', t: 'calculation', p: 'If 2% of 500,000 cells in a tissue undergo apoptosis per day, how many cells die in one day?', a: '10,000 cells', s: '500,000 × 0.02 = 10,000.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how a mutation in a proto-oncogene could lead to cancer.', a: 'A proto-oncogene normally promotes controlled cell division; a mutation can make it hyperactive (oncogene), so the cell receives continuous growth signals; combined with loss of tumor suppressor function, cells divide uncontrollably and can form a tumor.', s: 'Connect normal gene function → mutation → constant growth signal → uncontrolled division.' },
            { d: 'medium', t: 'short_answer', p: 'Why is apoptosis important during embryo development?', a: 'It removes cells between developing fingers and toes and shapes organs so the body forms correctly.', s: 'Apoptosis sculpts developing tissues.' }
          ]
        )
      ]),
      C('Cellular Energetics: Photosynthesis & Chemiosmosis', [
        S('Light Reactions & Chemiosmosis',
          [
            'The light reactions occur in the thylakoid membrane and convert light energy into ATP and NADPH.',
            'Photosystem II splits water, releases O₂, and sends electrons through an electron transport chain that pumps protons into the thylakoid lumen.',
            'The proton gradient drives ATP synthase to make ATP in a process called chemiosmosis.',
            'Photosystem I uses light energy to reduce NADP⁺ to NADPH.'
          ],
          [
            ['Photosystem II', 'The photosystem that absorbs light, splits water, and releases oxygen.'],
            ['Chemiosmosis', 'ATP production driven by a proton gradient across a membrane.'],
            ['Electron transport chain', 'A series of proteins that pass electrons and pump protons.'],
            ['Photophosphorylation', 'The making of ATP using light energy and chemiosmosis.'],
            ['NADP⁺ reductase', 'The enzyme that reduces NADP⁺ to NADPH at the end of the light reactions.']
          ],
          [
            ['Light Reactions Net', '2H₂O + 2NADP⁺ + ~3ADP → O₂ + 2NADPH + ~3ATP', String.raw`2\text{H}_2\text{O} + 2\text{NADP}^+ \rightarrow \text{O}_2 + 2\text{NADPH}`, 'Water splitting provides electrons and releases O₂.'],
            ['Calvin Cycle Stoichiometry', '3CO₂ + 9ATP + 6NADPH → 1G3P', String.raw`3\text{CO}_2 + 9\text{ATP} + 6\text{NADPH} \rightarrow 1\text{G3P}`, 'Two G3P make one glucose.'],
            ['Proton Gradient Energy', 'Δp = ΔpH + ΔΨ', String.raw`\Delta p = \Delta \text{pH} + \Delta \Psi`, 'The proton motive force combines a pH difference and a membrane potential.']
          ],
          [
            { title: 'Compare PSII and PSI', prompt: 'Which photosystem splits water and releases oxygen, and which one makes NADPH?', steps: ['Photosystem II splits water and releases O₂.', 'Photosystem I passes electrons to NADP⁺ to make NADPH.'], answer: 'PSII splits water; PSI makes NADPH.' },
            { title: 'Explain Chemiosmosis', prompt: 'How does a proton gradient in the thylakoid make ATP?', steps: ['Electron transport pumps H⁺ into the thylakoid lumen, creating a high H⁺ concentration there.', 'H⁺ flows back through ATP synthase into the stroma, and that flow drives ATP synthesis.'], answer: 'H⁺ flows down its gradient through ATP synthase, which makes ATP.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which photosystem splits water during the light reactions?', c: ['A) Photosystem I', 'B) Photosystem II', 'C) Calvin cycle', 'D) ATP synthase'], a: 'B) Photosystem II', s: 'PSII splits water and releases oxygen.' },
            { d: 'medium', t: 'calculation', p: 'To make 2 glucose molecules, how many turns of the Calvin cycle are required? (Each turn fixes 1 CO₂.)', a: '12 turns', s: 'One glucose requires 6 CO₂, so 2 glucose need 12 CO₂ = 12 turns.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A plant is exposed to a chemical that blocks the thylakoid ATP synthase. Predict the effect on the proton gradient and on the Calvin cycle.', a: 'Protons continue to be pumped into the lumen but cannot flow back through ATP synthase, so the proton gradient increases and eventually stops electron transport; ATP production stops, so the Calvin cycle cannot run and CO₂ fixation halts.', s: 'Explain both the gradient buildup and the lack of ATP for the Calvin cycle.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the thylakoid membrane folded into stacks (grana)?', a: 'Stacks increase the membrane area, allowing more photosystems and ATP synthase complexes to pack into the chloroplast.', s: 'Folding increases surface area for light reactions.' }
          ]
        ),
        S('The Calvin Cycle & Photorespiration',
          [
            'The Calvin cycle uses ATP and NADPH to fix CO₂ into G3P, which is used to make glucose and other organic molecules.',
            'RuBisCO fixes CO₂ by attaching it to RuBP; when oxygen binds instead, photorespiration occurs and wastes energy.',
            'C4 and CAM plants reduce photorespiration by concentrating CO₂ around RuBisCO.',
            'Stomata regulate gas exchange and water loss, so plants balance CO₂ uptake with water conservation.'
          ],
          [
            ['Calvin cycle', 'The light-independent cycle that fixes CO₂ into sugar using ATP and NADPH.'],
            ['RuBisCO', 'The enzyme that fixes CO₂ or O₂ onto RuBP.'],
            ['Photorespiration', 'A wasteful pathway where RuBisCO binds O₂ instead of CO₂.'],
            ['C4 plant', 'A plant that fixes CO₂ into a four-carbon compound before the Calvin cycle to reduce photorespiration.'],
            ['CAM plant', 'A plant that opens stomata at night and stores CO₂ for daytime photosynthesis.']
          ],
          [
            ['Calvin Cycle', '3CO₂ + 9ATP + 6NADPH → 1G3P', String.raw`3\text{CO}_2 + 9\text{ATP} + 6\text{NADPH} \rightarrow 1\text{G3P}`, 'Three turns of the cycle produce one G3P.'],
            ['Overall Photosynthesis', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', String.raw`6\text{CO}_2 + 6\text{H}_2\text{O} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2`, 'Light energy converts carbon dioxide and water into glucose and oxygen.'],
            ['C4 Carbon Fixation', 'PEP + HCO₃⁻ → oxaloacetate', String.raw`\text{PEP} + \text{HCO}_3^- \rightarrow \text{oxaloacetate}`, 'PEP carboxylase fixes CO₂ with no oxygenase activity.']
          ],
          [
            { title: 'Compare C3 and C4', prompt: 'Why do C4 plants photosynthesize better in hot, dry weather than C3 plants?', steps: ['Hot weather makes stomata partly close and O₂ builds up inside leaves, increasing photorespiration in C3 plants.', 'C4 plants concentrate CO₂ around RuBisCO, so less oxygen binds and photorespiration is reduced.'], answer: 'C4 plants concentrate CO₂ and avoid photorespiration in hot, dry conditions.' },
            { title: 'Trace Carbon in CAM Plants', prompt: 'How do CAM plants save water while still photosynthesizing?', steps: ['CAM plants open stomata at night and take in CO₂, storing it as organic acids.', 'During the day stomata close to save water, and the stored CO₂ is released for the Calvin cycle.'], answer: 'They store CO₂ at night and use it in the day with stomata closed.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme fixes carbon dioxide in the Calvin cycle?', c: ['A) ATP synthase', 'B) RuBisCO', 'C) Catalase', 'D) Helicase'], a: 'B) RuBisCO', s: 'RuBisCO attaches CO₂ to RuBP.' },
            { d: 'medium', t: 'calculation', p: 'A plant produces 4 G3P molecules. How many CO₂ molecules were fixed?', a: '12 CO₂', s: 'Each G3P needs 3 CO₂ turns; 4 × 3 = 12.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how photorespiration reduces the efficiency of photosynthesis and how C4 plants minimize it.', a: 'When RuBisCO binds O₂ instead of CO₂, the Calvin cycle loses carbon and ATP/NADPH are wasted; C4 plants first fix CO₂ into a four-carbon acid in mesophyll cells, then release CO₂ in bundle-sheath cells around RuBisCO, keeping CO₂ concentration high and oxygenase activity low.', s: 'Explain the wasteful oxygenase reaction and the C4 two-cell concentration mechanism.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plants close their stomata on hot, dry days?', a: 'Closing stomata reduces water loss by transpiration, though it also limits CO₂ uptake.', s: 'Stomata closure conserves water at the cost of CO₂ intake.' }
          ]
        )
      ]),
      C('Cellular Energetics: Cellular Respiration & Metabolic Regulation', [
        S('Electron Transport & Oxidative Phosphorylation',
          [
            'Glycolysis in the cytoplasm breaks glucose into 2 pyruvate and makes a net 2 ATP and 2 NADH.',
            'Pyruvate oxidation and the Krebs cycle in the mitochondrial matrix produce CO₂, NADH, FADH₂, and ATP.',
            'The electron transport chain in the inner membrane pumps protons into the intermembrane space, and oxygen accepts the final electrons.',
            'ATP synthase uses the proton gradient to make most of the ATP in oxidative phosphorylation.'
          ],
          [
            ['Oxidative phosphorylation', 'ATP production driven by the electron transport chain and chemiosmosis.'],
            ['Krebs cycle', 'The mitochondrial cycle that completes oxidation of glucose and makes electron carriers.'],
            ['NADH', 'An electron carrier that delivers electrons to the electron transport chain.'],
            ['FADH₂', 'An electron carrier that enters the electron transport chain at a later point than NADH.'],
            ['Chemiosmosis', 'ATP synthesis driven by a proton gradient across a membrane.']
          ],
          [
            ['ATP Accounting', 'glycolysis 2 + Krebs 2 + ETC ~26–28 = ~30–32 ATP', String.raw`2 + 2 + \sim 28 \approx 32\text{ATP}`, 'Aerobic respiration makes about 30–32 ATP per glucose in eukaryotes.'],
            ['Respiration Equation', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP', String.raw`\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \rightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} + \text{ATP}`, 'Complete oxidation of glucose with oxygen.'],
            ['Proton Motive Force', 'Δp = ΔpH + ΔΨ', String.raw`\Delta p = \Delta \text{pH} + \Delta \Psi`, 'The electrochemical gradient that drives ATP synthase.']
          ],
          [
            { title: 'Trace Electron Carriers', prompt: 'How many ATP are made from the NADH and FADH₂ from one glucose if each NADH yields about 2.5 ATP and each FADH₂ about 1.5 ATP? (10 NADH, 2 FADH₂)', steps: ['NADH ATP = 10 × 2.5 = 25 ATP.', 'FADH₂ ATP = 2 × 1.5 = 3 ATP.', 'Total from carriers ≈ 28 ATP.'], answer: 'About 28 ATP' },
            { title: 'Explain Cyanide Poisoning', prompt: 'Cyanide blocks the final electron transfer to oxygen in the electron transport chain. Why does the cell die?', steps: ['Electrons cannot pass to oxygen, so the chain stops pumping protons.', 'Without a proton gradient, ATP synthase stops, and aerobic respiration cannot make ATP.'], answer: 'The electron transport chain stops, so no ATP is made by oxidative phosphorylation.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the final electron acceptor in aerobic respiration?', c: ['A) Oxygen', 'B) Carbon dioxide', 'C) NAD⁺', 'D) Water'], a: 'A) Oxygen', s: 'Oxygen accepts electrons and forms water at the end of the chain.' },
            { d: 'medium', t: 'calculation', p: 'If each glucose yields about 32 ATP, how many ATP are made from 5 glucose molecules in aerobic respiration?', a: '160 ATP', s: '5 × 32 = 160 ATP.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the proton gradient in mitochondria is both created and used in oxidative phosphorylation.', a: 'Electron transport pumps H⁺ from the matrix into the intermembrane space using energy from electrons; this creates a higher H⁺ concentration and positive charge outside; H⁺ then flows back through ATP synthase into the matrix, driving ATP production.', s: 'Cover electron transport pumping protons and ATP synthase using the gradient.' },
            { d: 'medium', t: 'short_answer', p: 'Why does the Krebs cycle stop if oxygen is unavailable?', a: 'Without oxygen, NADH and FADH₂ cannot be reoxidized by the electron transport chain, so the Krebs cycle runs out of electron carriers.', s: 'Oxygen indirectly keeps the Krebs cycle supplied with NAD⁺ and FAD.' }
          ]
        ),
        S('Metabolic Regulation & Fermentation',
          [
            'Cells regulate respiration through feedback inhibition of enzymes such as phosphofructokinase.',
            'High ATP inhibits phosphofructokinase, slowing glycolysis when energy is plentiful; AMP activates it when energy is low.',
            'Fermentation recycles NAD⁺ without oxygen so glycolysis can continue making ATP.',
            'Lactic acid fermentation occurs in muscle cells and in some bacteria; alcoholic fermentation occurs in yeast.'
          ],
          [
            ['Phosphofructokinase', 'The enzyme that catalyzes a key early step of glycolysis and is regulated by ATP and AMP.'],
            ['Feedback inhibition', 'Inhibition of an earlier enzyme by the end product of a pathway.'],
            ['Fermentation', 'Anaerobic ATP production that regenerates NAD⁺.'],
            ['Lactate', 'The product of lactic acid fermentation that is later converted back to glucose in the liver.'],
            ['Ethanol', 'The product of alcoholic fermentation in yeast.']
          ],
          [
            ['Fermentation Equation', 'glucose → 2 ATP + 2 lactate', String.raw`\text{glucose} \rightarrow 2\text{ATP} + 2\text{lactate}`, 'Fermentation makes a net 2 ATP per glucose without oxygen.'],
            ['ATP Ratio', 'aerobic ÷ fermentation ≈ 32 ÷ 2 = 16', String.raw`\dfrac{32}{2} = 16`, 'Aerobic respiration makes far more ATP per glucose than fermentation.'],
            ['PFK Regulation', 'ATP high → inhibition · AMP high → activation', String.raw`\text{ATP} \uparrow \rightarrow \text{PFK inhibited} \quad \text{AMP} \uparrow \rightarrow \text{PFK activated}`, 'Energy charge controls the rate of glycolysis.']
          ],
          [
            { title: 'Explain the ATP Switch', prompt: 'Why does high ATP slow down glycolysis?', steps: ['Phosphofructokinase is a key control enzyme in glycolysis.', 'High ATP acts as an inhibitor of phosphofructokinase, so the pathway slows when energy is already high.'], answer: 'ATP inhibits phosphofructokinase, slowing glycolysis when energy is plentiful.' },
            { title: 'Compare Fermentation Outputs', prompt: 'What are the products of fermentation in yeast and in human muscle cells?', steps: ['Yeast performs alcoholic fermentation, producing ethanol and CO₂.', 'Muscle cells perform lactic acid fermentation, producing lactate.'], answer: 'Yeast: ethanol + CO₂; muscle: lactate' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does fermentation regenerate so glycolysis can continue?', c: ['A) Oxygen', 'B) NAD⁺', 'C) Glucose', 'D) ATP synthase'], a: 'B) NAD⁺', s: 'Fermentation regenerates NAD⁺ for glycolysis.' },
            { d: 'medium', t: 'calculation', p: 'How many net ATP are made when 6 glucose molecules are broken down by lactic acid fermentation?', a: '12 ATP', s: '6 × 2 = 12 ATP.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how feedback inhibition of phosphofructokinase helps a cell maintain energy homeostasis.', a: 'When ATP is high, phosphofructokinase is inhibited, slowing glycolysis and preventing unnecessary glucose breakdown; when ATP falls and AMP rises, the enzyme is activated, speeding glycolysis to restore ATP; this feedback keeps ATP production matched to energy demand.', s: 'Explain both high-ATP inhibition and low-energy activation as homeostatic control.' },
            { d: 'medium', t: 'short_answer', p: 'Why is oxygen debt needed after hard exercise?', a: 'Lactic acid must be processed and oxygen is needed to restore ATP and clear byproducts after anaerobic exercise ends.', s: 'Oxygen is used after exercise to repay the energy deficit.' }
          ]
        )
      ])
    ]
  }
];
