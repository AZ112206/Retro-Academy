// advanced.part6.mjs — Advanced Biology Units 11–12 (Chapters 21–24, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart6 = [
  {
    title: 'Unit 11: Comparative Animal Physiology & Neurobiology',
    summary: 'Study neurons, gas exchange, endocrine axes, and adaptive immunity.',
    chapters: [
      C('Neurobiology, Action Potentials & Sensory Systems', [
        S('Membrane Potentials, Nernst Concept & Action Potentials',
          [
            'Resting potential is about -70 mV and depends on ion gradients.',
            'Equilibrium potentials are approximately -90 mV for K+ and +60 mV for Na+.',
            'Voltage-gated channels generate all-or-none action potentials.',
            'Absolute and relative refractory periods limit firing frequency.',
            'EPSPs and IPSPs summate temporally and spatially at the axon hillock.'
          ],
          [
            ['resting potential', 'The membrane potential of an unstimulated neuron.'],
            ['equilibrium potential', 'The membrane potential where an ion’s net movement is zero.'],
            ['depolarization', 'Membrane potential becomes less negative.'],
            ['repolarization', 'Membrane potential returns to resting level.'],
            ['hyperpolarization', 'Membrane potential becomes more negative than resting.'],
            ['threshold', 'The potential needed to trigger an action potential.'],
            ['all-or-none response', 'An action potential fires fully or not at all.'],
            ['voltage-gated channel', 'A channel that opens with membrane voltage.'],
            ['refractory period', 'A period after an action potential when firing is limited.'],
            ['saltatory conduction', 'Rapid conduction along myelinated axons.'],
            ['synaptic cleft', 'The gap between neurons.'],
            ['EPSP', 'Excitatory postsynaptic potential.'],
            ['IPSP', 'Inhibitory postsynaptic potential.'],
            ['temporal summation', 'Summation of rapid repeated signals.'],
            ['spatial summation', 'Summation of signals from multiple synapses.']
          ],
          [
            ['Equilibrium Potential', 'E = (RT / zF) ln([ion]out / [ion]in)', String.raw`E = \dfrac{RT}{zF}\ln\dfrac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}`, 'Nernst equation.'],
            ['Action Potential', 'Na+ influx -> K+ efflux', String.raw`\text{Na}^+ \text{ influx} \rightarrow \text{K}^+ \text{ efflux}`, 'Depolarization then repolarization.']
          ],
          [
            { title: 'Explain Threshold', prompt: 'What happens if a stimulus reaches threshold?', steps: ['Voltage-gated Na+ channels open.', 'An all-or-none action potential fires.'], answer: 'Action potential fires.' },
            { title: 'Explain Summation', prompt: 'How do EPSPs and IPSPs interact?', steps: ['Excitatory inputs depolarize; inhibitory inputs hyperpolarize.', 'The axon hillock sums them.'], answer: 'They summate to determine firing.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which ion is mainly responsible for depolarization?', c: ['A) K+', 'B) Na+', 'C) Ca2+', 'D) Cl-'], a: 'B) Na+', s: 'Na+ influx depolarizes the membrane.' },
            { d: 'medium', t: 'calculation', p: 'If resting potential is -70 mV and threshold is -55 mV, how much depolarization is needed?', a: '15 mV', s: '-55 - (-70) = 15.' },
            { d: 'medium', t: 'short_answer', p: 'What is saltatory conduction?', a: 'Rapid signal jumping between nodes of Ranvier.', s: 'Myelin speeds conduction.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how ion gradients and voltage-gated channels produce an action potential.', a: 'Na+ and K+ gradients create resting potential; voltage-gated channels open sequentially, causing depolarization, repolarization, and refractory periods.', s: 'Connect gradients to channel activity.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the action potential all-or-none?', a: 'Once threshold is reached, the positive feedback of Na+ influx drives full depolarization.', s: 'Threshold triggers full firing.' }
          ],
          ['bio-adv-synapse-nt'],
          {
            overview: [
              'Neurons maintain resting potentials using ion gradients.',
              'Action potentials are all-or-none electrical signals.',
              'Synaptic potentials summate to control firing.'
            ],
            commonMisconceptions: [
              { myth: 'Action potentials vary in size.', reality: 'They are all-or-none.' },
              { myth: 'K+ influx causes depolarization.', reality: 'Na+ influx causes depolarization.' }
            ],
            labOrDemo: {
              title: 'Nerve Conduction Model',
              time: '25 min',
              materials: 'String, beads, paper, markers',
              steps: [
                'Model resting potential.',
                'Show Na+ influx and K+ efflux.',
                'Explain refractory period.',
                'Model saltatory conduction.',
                'Discuss summation.'
              ],
              takeaway: 'Action potentials are all-or-none.'
            }
          }
        ),
        S('Gas Exchange, Countercurrent Loops & Circulatory Systems',
          [
            'Fish gills use countercurrent exchange to maximize oxygen uptake.',
            'Single circulation has one pump; double circulation separates pulmonary and systemic circuits.',
            'The cardiac cycle includes systole and diastole, regulated by SA and AV nodes.',
            'Hemoglobin shows cooperative binding and a Bohr shift at low pH and high CO2.',
            'The kidney uses a countercurrent multiplier in the loop of Henle.'
          ],
          [
            ['countercurrent exchange', 'Flow in opposite directions maximizing transfer.'],
            ['gill lamellae', 'Thin plates where gas exchange occurs.'],
            ['operculum', 'A flap covering fish gills.'],
            ['SA node', 'The pacemaker of the heart.'],
            ['AV node', 'The node that delays the signal.'],
            ['Purkinje fibers', 'Fibers that spread the signal through ventricles.'],
            ['systole', 'Contraction phase.'],
            ['diastole', 'Relaxation phase.'],
            ['Bohr shift', 'Lower pH shifts oxygen dissociation right.'],
            ['cooperative binding', 'Binding at one site increases affinity at others.'],
            ['myoglobin', 'An oxygen-storage protein.'],
            ['nephron', 'The functional unit of the kidney.'],
            ['glomerulus', 'A capillary tuft for filtration.'],
            ['loop of Henle', 'A nephron segment creating a gradient.'],
            ['ADH', 'Antidiuretic hormone.'],
            ['aldosterone', 'A hormone regulating sodium and water.']
          ],
          [
            ['Bohr Shift', 'low pH / high CO2 -> right shift', String.raw`\text{low pH / high CO}_2 \rightarrow \text{right shift}`, 'Facilitates oxygen unloading.'],
            ['Countercurrent', 'opposite flow maximizes gradient', String.raw`\text{opposite flow maximizes gradient}`, 'Efficient exchange.']
          ],
          [
            { title: 'Explain Countercurrent Exchange', prompt: 'Why is countercurrent exchange more efficient than concurrent flow?', steps: ['Blood and water flow in opposite directions.', 'A gradient is maintained along the entire gill.'], answer: 'Maintains diffusion gradient.' },
            { title: 'Explain Bohr Shift', prompt: 'Why is the Bohr shift useful in active muscle?', steps: ['Active muscle has low pH and high CO2.', 'Hemoglobin releases more oxygen.'], answer: 'It unloads oxygen where needed.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which node is the heart’s pacemaker?', c: ['A) AV node', 'B) SA node', 'C) Purkinje fibers', 'D) Bundle of His'], a: 'B) SA node', s: 'The SA node sets heart rate.' },
            { d: 'medium', t: 'calculation', p: 'If heart rate is 70 bpm and stroke volume is 70 mL, what is cardiac output?', a: '4,900 mL/min', s: '70 x 70 = 4,900.' },
            { d: 'medium', t: 'short_answer', p: 'What is cooperative binding?', a: 'Binding of one oxygen increases hemoglobin’s affinity for more oxygen.', s: 'It creates a sigmoid curve.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how respiratory and circulatory systems cooperate to deliver oxygen.', a: 'Gills or lungs load oxygen into blood; hemoglobin transports it; tissues unload oxygen based on pH and CO2; the heart pumps blood through the circuit.', s: 'Connect exchange, transport, and pumping.' },
            { d: 'medium', t: 'short_answer', p: 'What is the loop of Henle?', a: 'A nephron segment that creates a concentration gradient.', s: 'It enables water conservation.' }
          ],
          ['bio-adv-bohr-shift'],
          {
            overview: [
              'Gas exchange and circulation deliver oxygen and remove wastes.',
              'Countercurrent exchange maximizes transfer efficiency.',
              'Hemoglobin binding is regulated by pH and CO2.'
            ],
            commonMisconceptions: [
              { myth: 'Veins always carry deoxygenated blood.', reality: 'Pulmonary veins carry oxygenated blood.' },
              { myth: 'The heart contracts as one unit.', reality: 'The SA and AV nodes coordinate timing.' }
            ],
            labOrDemo: {
              title: 'Bohr Effect Model',
              time: '25 min',
              materials: 'Graph paper, markers, data table',
              steps: [
                'Plot oxygen dissociation curves.',
                'Compare normal and low pH.',
                'Explain right shift.',
                'Discuss muscle activity.',
                'Relate to respiration.'
              ],
              takeaway: 'pH affects oxygen unloading.'
            }
          }
        )
      ]),
      C('Endocrine Axes & Adaptive Immune Mechanics', [
        S('Hypothalamic-Pituitary Axes & Osmoregulation',
          [
            'The hypothalamus controls the pituitary through releasing hormones.',
            'The anterior pituitary secretes tropic hormones; the posterior stores hypothalamic hormones.',
            'Thyroid hormone regulation involves TRH, TSH, and T3/T4 with negative feedback.',
            'Calcitonin and PTH regulate blood calcium.',
            'Stress responses involve epinephrine and cortisol.'
          ],
          [
            ['hypothalamus', 'A brain region controlling the pituitary.'],
            ['anterior pituitary', 'The gland that secretes tropic hormones.'],
            ['posterior pituitary', 'The gland that stores hypothalamic hormones.'],
            ['tropic hormone', 'A hormone that stimulates another gland.'],
            ['portal vessels', 'Blood vessels connecting hypothalamus and pituitary.'],
            ['thyroid hormone', 'Hormones regulating metabolism.'],
            ['parathyroid hormone (PTH)', 'A hormone that raises blood calcium.'],
            ['calcitonin', 'A hormone that lowers blood calcium.'],
            ['cortisol', 'A stress hormone.'],
            ['epinephrine', 'A fight-or-flight hormone.'],
            ['renin-angiotensin-aldosterone system (RAAS)', 'A system regulating blood pressure and volume.'],
            ['negative feedback', 'A loop that restores homeostasis.']
          ],
          [
            ['HPA Axis', 'hypothalamus -> pituitary -> target gland', String.raw`\text{hypothalamus} \rightarrow \text{pituitary} \rightarrow \text{target gland}`, 'Tropic cascade.'],
            ['Calcium Regulation', 'calcitonin lowers; PTH raises', String.raw`\text{calcitonin lowers; PTH raises}`, 'Opposing hormones.']
          ],
          [
            { title: 'Trace Thyroid Axis', prompt: 'List the thyroid hormone cascade.', steps: ['Hypothalamus releases TRH.', 'Anterior pituitary releases TSH.', 'Thyroid releases T3/T4.'], answer: 'TRH -> TSH -> T3/T4' },
            { title: 'Explain Calcium Regulation', prompt: 'How do calcitonin and PTH oppose each other?', steps: ['Calcitonin lowers blood calcium.', 'PTH raises blood calcium.'], answer: 'They have opposite effects.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which pituitary lobe stores hypothalamic hormones?', c: ['A) Anterior', 'B) Posterior', 'C) Both', 'D) Neither'], a: 'B) Posterior', s: 'The posterior pituitary stores hormones.' },
            { d: 'medium', t: 'calculation', p: 'If TRH increases TSH by 20% and TSH increases T3/T4 by 30%, what is the total increase?', a: '56%', s: '1.20 x 1.30 = 1.56 = 56% increase.' },
            { d: 'medium', t: 'short_answer', p: 'What is RAAS?', a: 'A system that regulates blood pressure and volume.', s: 'It responds to low blood pressure.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how endocrine axes maintain homeostasis.', a: 'Hypothalamic releasing hormones control pituitary tropic hormones, which control target glands; negative feedback keeps levels stable.', s: 'Cascade plus feedback.' },
            { d: 'medium', t: 'short_answer', p: 'What does cortisol do?', a: 'It mediates stress responses and metabolism.', s: 'Cortisol is a glucocorticoid.' }
          ],
          ['bio-adv-hpa-axis'],
          {
            overview: [
              'Endocrine axes link the hypothalamus, pituitary, and target glands.',
              'Tropic hormones create cascades.',
              'Negative feedback stabilizes hormone levels.'
            ],
            commonMisconceptions: [
              { myth: 'The posterior pituitary makes its own hormones.', reality: 'It stores hypothalamic hormones.' },
              { myth: 'Endocrine feedback is always positive.', reality: 'Most endocrine feedback is negative.' }
            ],
            labOrDemo: {
              title: 'Endocrine Axis Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model hypothalamus, pituitary, and thyroid.',
                'Show TRH, TSH, and T3/T4.',
                'Add negative feedback arrows.',
                'Explain calcium regulation.',
                'Discuss stress hormones.'
              ],
              takeaway: 'Axes use cascades and feedback.'
            }
          }
        ),
        S('MHC Classes, V(D)J Diversity & Immunological Memory',
          [
            'Innate immunity provides immediate, nonspecific defense.',
            'Adaptive immunity uses antigen-specific receptors.',
            'MHC Class I presents antigens to CD8+ T cells; MHC Class II presents to CD4+ T cells.',
            'V(D)J recombination generates diverse antibodies and T cell receptors.',
            'Clonal selection produces memory and faster secondary responses.'
          ],
          [
            ['innate immunity', 'Immediate, nonspecific defense.'],
            ['toll-like receptor (TLR)', 'A receptor recognizing pathogen patterns.'],
            ['adaptive immunity', 'Specific, memory-based defense.'],
            ['epitope', 'The part of an antigen recognized.'],
            ['MHC Class I', 'Presents antigens to CD8+ T cells.'],
            ['MHC Class II', 'Presents antigens to CD4+ T cells.'],
            ['antigen-presenting cell', 'A cell that displays antigens.'],
            ['helper T cell (CD4+)', 'A T cell that coordinates immunity.'],
            ['cytotoxic T cell (CD8+)', 'A T cell that kills infected cells.'],
            ['perforin', 'A protein that punches holes in target cells.'],
            ['granzyme', 'An enzyme that induces apoptosis.'],
            ['plasma cell', 'An antibody-secreting cell.'],
            ['immunoglobulin (IgG/IgM)', 'Antibody classes.'],
            ['somatic recombination', 'Gene rearrangement producing diversity.'],
            ['clonal selection', 'Activation and expansion of specific lymphocytes.']
          ],
          [
            ['MHC Presentation', 'MHC I -> CD8+; MHC II -> CD4+', String.raw`\text{MHC I} \rightarrow \text{CD8}^+ \quad \text{MHC II} \rightarrow \text{CD4}^+`, 'Antigen presentation.'],
            ['Clonal Selection', 'antigen -> specific lymphocyte expansion', String.raw`\text{antigen} \rightarrow \text{specific lymphocyte expansion}`, 'Memory formation.']
          ],
          [
            { title: 'Compare MHC Classes', prompt: 'Which MHC class presents to cytotoxic T cells?', steps: ['MHC Class I presents to CD8+ cells.', 'CD8+ cells are cytotoxic.'], answer: 'MHC Class I' },
            { title: 'Explain V(D)J', prompt: 'How does V(D)J recombination create diversity?', steps: ['Gene segments are rearranged.', 'Different combinations create many receptors.'], answer: 'Combinatorial diversity' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which cells are CD4+?', c: ['A) Cytotoxic T cells', 'B) Helper T cells', 'C) B cells', 'D) NK cells'], a: 'B) Helper T cells', s: 'CD4+ helper T cells coordinate immunity.' },
            { d: 'medium', t: 'calculation', p: 'If V(D)J creates 10^6 combinations and 10^3 antigens are recognized, what is the average number of receptors per antigen?', a: '1,000', s: '10^6 / 10^3 = 1,000.' },
            { d: 'medium', t: 'short_answer', p: 'What is clonal selection?', a: 'Activation and expansion of antigen-specific lymphocytes.', s: 'It produces memory cells.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how MHC presentation and V(D)J recombination work together in adaptive immunity.', a: 'V(D)J creates diverse receptors; MHC presents antigens to matching T cells; clonal selection expands the specific responders and forms memory.', s: 'Connect diversity to presentation and memory.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the secondary immune response faster?', a: 'Memory cells are already present and expand quickly.', s: 'Memory reduces response time.' }
          ],
          ['bio-adv-mhc-compare'],
          {
            overview: [
              'Innate immunity responds first; adaptive immunity is specific.',
              'MHC classes present antigens to different T cells.',
              'V(D)J recombination and clonal selection create diversity and memory.'
            ],
            commonMisconceptions: [
              { myth: 'B cells present antigens on MHC I.', reality: 'APCs use MHC II for helper T cells.' },
              { myth: 'Antibodies are made by T cells.', reality: 'Plasma cells (B cells) make antibodies.' }
            ],
            labOrDemo: {
              title: 'Immune Response Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model antigen presentation.',
                'Show MHC I and II.',
                'Model V(D)J diversity.',
                'Explain clonal selection.',
                'Discuss memory response.'
              ],
              takeaway: 'Adaptive immunity is specific and memorable.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 12: Quantitative Ecology, Conservation & Global Change',
    summary: 'Analyze population and community ecology, biogeochemistry, and conservation genetics.',
    chapters: [
      C('Quantitative Population & Community Ecology', [
        S('Population Models, Life Tables & Metapopulations',
          [
            'Exponential growth is dN/dt = rmax N.',
            'Logistic growth is dN/dt = rmax N ((K - N)/K).',
            'The growth rate is highest at K/2.',
            'Life tables and survivorship curves describe age-specific survival.',
            'Metapopulations and source-sink dynamics affect persistence.'
          ],
          [
            ['life table', 'A summary of survival and reproduction by age.'],
            ['cohort', 'A group born at the same time.'],
            ['survivorship curve', 'A graph of survival by age.'],
            ['intrinsic rate of increase (r)', 'The maximum per capita growth rate.'],
            ['carrying capacity (K)', 'The maximum population size an environment can sustain.'],
            ['density-dependent regulation', 'Factors that change with population density.'],
            ['density-independent regulation', 'Factors that affect population regardless of density.'],
            ['semelparity', 'Reproducing once in a lifetime.'],
            ['iteroparity', 'Reproducing multiple times.'],
            ['r-selection', 'High reproduction in unstable environments.'],
            ['K-selection', 'Low reproduction in stable environments.'],
            ['metapopulation', 'A group of connected populations.'],
            ['mark-recapture', 'A method to estimate population size.'],
            ['age structure', 'The distribution of ages in a population.']
          ],
          [
            ['Exponential Growth', 'dN/dt = rmax N', String.raw`\dfrac{\Delta N}{\Delta t} = r_{\max} N`, 'Unlimited growth.'],
            ['Logistic Growth', 'dN/dt = rmax N ((K - N)/K)', String.raw`\dfrac{\Delta N}{\Delta t} = r_{\max} N \left(\dfrac{K - N}{K}\right)`, 'Growth limited by K.'],
            ['Mark-Recapture', 'N = (M x n) / m', String.raw`N = \dfrac{M \times n}{m}`, 'Lincoln-Petersen estimate.'],
            ['Population Growth (Births & Deaths)', 'dN/dt = B − D', String.raw`\dfrac{dN}{dt} = B - D`, 'B = births per unit time, D = deaths per unit time']
          ],
          [
            { title: 'Find Maximum Growth Rate', prompt: 'For logistic growth with K = 100, at what N is growth rate highest?', steps: ['Growth rate peaks at K/2.', 'K/2 = 50.'], answer: 'N = 50' },
            { title: 'Estimate Population', prompt: 'Mark 20 fish, recapture 30, and find 6 marked. Estimate N.', steps: ['N = (20 x 30) / 6 = 100.', 'Estimated population is 100.'], answer: '100 fish' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which growth model includes carrying capacity?', c: ['A) Exponential', 'B) Logistic', 'C) Linear', 'D) Static'], a: 'B) Logistic', s: 'Logistic growth is limited by K.' },
            { d: 'medium', t: 'calculation', p: 'If rmax = 0.5, N = 40, and K = 100, find dN/dt.', a: '12', s: '0.5 x 40 x (100-40)/100 = 12.' },
            { d: 'medium', t: 'short_answer', p: 'What is semelparity?', a: 'Reproducing once in a lifetime.', s: 'Some organisms reproduce once.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how life tables and survivorship curves inform conservation.', a: 'Life tables show age-specific survival and reproduction; survivorship curves reveal mortality patterns that guide management.', s: 'Connect data to conservation.' },
            { d: 'medium', t: 'short_answer', p: 'What is a metapopulation?', a: 'A group of connected populations.', s: 'Connectivity aids persistence.' }
          ],
          ['bio-adv-log-growth-rate'],
          {
            overview: [
              'Population growth can be exponential or logistic.',
              'Life tables and survivorship curves describe survival.',
              'Metapopulations and mark-recapture aid management.'
            ],
            commonMisconceptions: [
              { myth: 'Exponential growth continues forever.', reality: 'Resources limit growth.' },
              { myth: 'Carrying capacity is fixed.', reality: 'K can change with conditions.' }
            ],
            labOrDemo: {
              title: 'Population Growth Simulation',
              time: '30 min',
              materials: 'Beads, cups, graph paper',
              steps: [
                'Simulate exponential growth.',
                'Add a carrying capacity.',
                'Graph N over time.',
                'Calculate growth rate.',
                'Discuss metapopulations.'
              ],
              takeaway: 'Logistic growth has a carrying capacity.'
            }
          }
        ),
        S('Trophic Cascades, Primary Productivity & Island Biogeography',
          [
            'Gross primary productivity (GPP) is total photosynthesis; net primary productivity (NPP) is GPP minus respiration.',
            'Trophic efficiency is usually about 10%.',
            'Top-down and bottom-up models explain community control.',
            'Keystone species have large effects relative to abundance.',
            'Island biogeography balances immigration and extinction.'
          ],
          [
            ['gross primary productivity (GPP)', 'Total energy captured by producers.'],
            ['net primary productivity (NPP)', 'Energy available after producer respiration.'],
            ['trophic efficiency', 'Energy transfer between trophic levels.'],
            ['ecological pyramid', 'A diagram of trophic levels.'],
            ['biomagnification', 'Increase in toxin concentration up the food chain.'],
            ['bottom-up model', 'Resource availability controls communities.'],
            ['top-down model', 'Predators control communities.'],
            ['trophic cascade', 'Effects that ripple through trophic levels.'],
            ['keystone species', 'A species with disproportionate impact.'],
            ['ecosystem engineer', 'A species that modifies habitat.'],
            ['Simpson’s Diversity Index', 'A measure of species diversity.'],
            ['island biogeography', 'Theory of species richness on islands.'],
            ['species-area curve', 'Species richness increases with area.']
          ],
          [
            ['NPP', 'NPP = GPP - R', String.raw`\text{NPP} = \text{GPP} - R`, 'Net primary productivity.'],
            ['Simpson’s Index', 'D = 1 - Σ(n/N)^2', String.raw`D = 1 - \sum \left(\dfrac{n}{N}\right)^2`, 'Diversity measure.']
          ],
          [
            { title: 'Calculate NPP', prompt: 'GPP is 1,000 kcal/m²/yr and respiration is 400. Find NPP.', steps: ['NPP = GPP - R.', '1,000 - 400 = 600.'], answer: '600 kcal/m²/yr' },
            { title: 'Explain Trophic Cascade', prompt: 'Wolves are removed from an ecosystem. What may happen?', steps: ['Deer populations may increase.', 'Vegetation may decline.'], answer: 'Trophic cascade' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a keystone species?', c: ['A) The most abundant species', 'B) A species with large impact', 'C) The top predator only', 'D) A decomposer'], a: 'B) A species with large impact', s: 'Keystone species have disproportionate effects.' },
            { d: 'medium', t: 'calculation', p: 'If GPP = 800 and R = 300, find NPP.', a: '500', s: '800 - 300 = 500.' },
            { d: 'medium', t: 'short_answer', p: 'What is biomagnification?', a: 'Increasing toxin concentration up food chains.', s: 'Top predators accumulate toxins.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how top-down and bottom-up controls shape communities.', a: 'Bottom-up control limits communities by resources; top-down control limits them by predators; both can create trophic cascades.', s: 'Compare resource and predator control.' },
            { d: 'medium', t: 'short_answer', p: 'What does island biogeography predict?', a: 'Species richness from immigration and extinction.', s: 'Larger, nearer islands have more species.' }
          ],
          ['bio-adv-island-bio'],
          {
            overview: [
              'Primary productivity measures energy capture.',
              'Trophic cascades link predators and producers.',
              'Island biogeography predicts species richness.'
            ],
            commonMisconceptions: [
              { myth: 'All trophic levels have equal energy.', reality: 'Only about 10% transfers between levels.' },
              { myth: 'Island size does not affect diversity.', reality: 'Larger islands support more species.' }
            ],
            labOrDemo: {
              title: 'Trophic Pyramid Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model trophic levels.',
                'Transfer 10% energy upward.',
                'Add a keystone species.',
                'Remove it and observe effects.',
                'Explain cascades.'
              ],
              takeaway: 'Trophic cascades ripple through communities.'
            }
          }
        )
      ]),
      C('Biogeochemistry, Conservation Biology & Global Change', [
        S('Carbon, Nitrogen & Phosphorus Biogeochemical Cycling',
          [
            'Biogeochemical cycles move elements through biotic and abiotic reservoirs.',
            'Carbon moves among atmosphere, ocean, biosphere, and fossil fuels.',
            'Nitrogen fixation converts N2 to ammonia; nitrification and denitrification transform nitrogen.',
            'Phosphorus limits freshwater productivity and causes eutrophication when excessive.',
            'Acid precipitation and critical loads affect ecosystems.'
          ],
          [
            ['biogeochemical cycle', 'Movement of elements through living and nonliving systems.'],
            ['reservoir', 'A storage pool for an element.'],
            ['flux', 'Rate of movement between reservoirs.'],
            ['nitrogen fixation', 'Conversion of N2 to ammonia.'],
            ['nitrification', 'Conversion of ammonia to nitrate.'],
            ['denitrification', 'Conversion of nitrate to N2.'],
            ['ammonification', 'Conversion of organic nitrogen to ammonia.'],
            ['mycorrhizae', 'Fungal associations that aid nutrient uptake.'],
            ['eutrophication', 'Excess nutrient enrichment.'],
            ['hypoxia', 'Low oxygen conditions.'],
            ['oligotrophic', 'Low nutrient.'],
            ['eutrophic', 'High nutrient.'],
            ['acid precipitation', 'Rain or snow with low pH.'],
            ['critical load', 'The maximum pollutant input an ecosystem can handle.']
          ],
          [
            ['Nitrogen Cycle', 'fixation -> nitrification -> assimilation -> denitrification', String.raw`\text{fixation} \rightarrow \text{nitrification} \rightarrow \text{assimilation} \rightarrow \text{denitrification}`, 'Nitrogen transformations.'],
            ['Eutrophication', 'excess nutrients -> algal bloom -> hypoxia', String.raw`\text{excess nutrients} \rightarrow \text{algal bloom} \rightarrow \text{hypoxia}`, 'Nutrient pollution.']
          ],
          [
            { title: 'Explain Eutrophication', prompt: 'How does phosphorus runoff cause dead zones?', steps: ['Excess phosphorus triggers algal blooms.', 'Decomposition consumes oxygen, causing hypoxia.'], answer: 'Algal bloom and hypoxia' },
            { title: 'Identify a Process', prompt: 'Bacteria convert nitrate to N2 gas. What process is this?', steps: ['Nitrate is converted to nitrogen gas.', 'This is denitrification.'], answer: 'Denitrification' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process makes ammonia from N2?', c: ['A) Nitrification', 'B) Nitrogen fixation', 'C) Denitrification', 'D) Ammonification'], a: 'B) Nitrogen fixation', s: 'Nitrogen fixation converts N2 to ammonia.' },
            { d: 'medium', t: 'calculation', p: 'If a lake receives 50 kg of phosphorus and its critical load is 20 kg, by how much is it exceeded?', a: '30 kg', s: '50 - 20 = 30.' },
            { d: 'medium', t: 'short_answer', p: 'What is mycorrhizae?', a: 'A fungal-plant root association that aids nutrient uptake.', s: 'It helps phosphorus uptake.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how biogeochemical cycles connect to human impacts.', a: 'Human activities alter carbon, nitrogen, and phosphorus fluxes, causing climate change, eutrophication, and acid precipitation.', s: 'Connect cycles to human impacts.' },
            { d: 'medium', t: 'short_answer', p: 'What is an oligotrophic lake?', a: 'A low-nutrient lake.', s: 'Oligotrophic lakes are clear and low in algae.' }
          ],
          ['bio-adv-carbon-flux'],
          {
            overview: [
              'Biogeochemical cycles move carbon, nitrogen, and phosphorus.',
              'Human activities alter these cycles.',
              'Excess nutrients and acid precipitation harm ecosystems.'
            ],
            commonMisconceptions: [
              { myth: 'Nitrogen is directly usable by plants.', reality: 'It must be fixed first.' },
              { myth: 'Phosphorus cycles through the atmosphere.', reality: 'Phosphorus lacks a significant atmospheric phase.' }
            ],
            labOrDemo: {
              title: 'Nitrogen Cycle Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model nitrogen transformations.',
                'Show fixation, nitrification, and denitrification.',
                'Add human fertilizer input.',
                'Explain eutrophication.',
                'Discuss acid rain.'
              ],
              takeaway: 'Biogeochemical cycles are interconnected.'
            }
          }
        ),
        S('Conservation Genetics, Extinction Vortex & Climate Feedbacks',
          [
            'Minimum viable population (MVP) is the smallest population that can survive.',
            'Effective population size (Ne) accounts for sex ratio and breeding.',
            'Small populations can enter an extinction vortex of inbreeding and drift.',
            'Biological corridors and zoned reserves aid conservation.',
            'Climate feedbacks such as albedo and permafrost melting amplify warming.'
          ],
          [
            ['extinction vortex', 'A downward spiral of small populations.'],
            ['minimum viable population (MVP)', 'The smallest population likely to persist.'],
            ['effective population size (Ne)', 'The number of breeding individuals contributing genes.'],
            ['inbreeding depression', 'Reduced fitness from mating among relatives.'],
            ['genetic bottleneck', 'A sharp reduction in population size.'],
            ['biological corridor', 'A habitat link between populations.'],
            ['zoned reserve', 'A reserve with protected and managed zones.'],
            ['biodiversity hotspot', 'A region with high diversity and threat.'],
            ['restoration ecology', 'Repairing damaged ecosystems.'],
            ['bioremediation', 'Using organisms to clean pollutants.'],
            ['ocean acidification', 'Lower ocean pH from CO2 absorption.'],
            ['albedo effect', 'Reflectivity of surfaces.'],
            ['positive climate feedback', 'A process that amplifies warming.']
          ],
          [
            ['Effective Population Size', 'Ne = 4NfNm / (Nf + Nm)', String.raw`N_e = \dfrac{4 N_f N_m}{N_f + N_m}`, 'Accounts for sex ratio.'],
            ['Ocean Acidification', 'CO2 + H2O -> H2CO3', String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`, 'Forms carbonic acid.']
          ],
          [
            { title: 'Calculate Ne', prompt: 'A population has 10 breeding females and 10 breeding males. Find Ne.', steps: ['Ne = 4 x 10 x 10 / (10 + 10).', 'Ne = 20.'], answer: '20' },
            { title: 'Explain Extinction Vortex', prompt: 'How does a small population spiral toward extinction?', steps: ['Small size increases inbreeding and drift.', 'Lower fitness shrinks the population further.'], answer: 'Inbreeding and drift reduce fitness.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a genetic bottleneck?', c: ['A) A large population', 'B) A sharp population reduction', 'C) A type of mutation', 'D) A climate feedback'], a: 'B) A sharp population reduction', s: 'Bottlenecks reduce genetic variation.' },
            { d: 'medium', t: 'calculation', p: 'If 5 females and 15 males breed, what is Ne?', a: '15', s: '4 x 5 x 15 / (5 + 15) = 300 / 20 = 15.' },
            { d: 'medium', t: 'short_answer', p: 'What is ocean acidification?', a: 'Lower ocean pH caused by CO2 absorption.', s: 'It affects shell-forming organisms.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how conservation genetics and climate feedbacks interact.', a: 'Small populations lose diversity through drift and inbreeding; climate feedbacks such as permafrost melting accelerate habitat change, increasing extinction risk.', s: 'Connect genetics and climate.' },
            { d: 'medium', t: 'short_answer', p: 'What is a biodiversity hotspot?', a: 'A region with high species diversity and high threat.', s: 'Hotspots are conservation priorities.' }
          ],
          ['bio-adv-extinction-vortex'],
          {
            overview: [
              'Conservation genetics focuses on population size and diversity.',
              'Small populations can enter an extinction vortex.',
              'Climate feedbacks can accelerate environmental change.'
            ],
            commonMisconceptions: [
              { myth: 'Census size equals effective population size.', reality: 'Ne is often much smaller than census size.' },
              { myth: 'Climate feedbacks always cool the planet.', reality: 'Positive feedbacks amplify warming.' }
            ],
            labOrDemo: {
              title: 'Extinction Vortex Model',
              time: '25 min',
              materials: 'Beads, cups, paper, markers',
              steps: [
                'Model a small population.',
                'Remove individuals to simulate drift.',
                'Track diversity loss.',
                'Explain inbreeding depression.',
                'Discuss corridors and reserves.'
              ],
              takeaway: 'Small populations are vulnerable.'
            }
          }
        )
      ])
    ]
  }
];