// advanced.part5.mjs — Advanced Biology Units 9–10 (Chapters 17–20, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart5 = [
  {
    title: 'Unit 9: Systematics, Phylogeny & Microbiology',
    summary: 'Build cladograms, compare domains, and analyze viruses and prokaryotic genetics.',
    chapters: [
      C('Cladistics, Maximum Parsimony & Phylogenomics', [
        S('Cladograms, Synapomorphies & Maximum Parsimony',
          [
            'Systematics reconstructs evolutionary relationships.',
            'Synapomorphies are shared derived traits that define clades.',
            'Symplesiomorphies are shared ancestral traits and do not define clades.',
            'Clades can be monophyletic, paraphyletic, or polyphyletic.',
            'Maximum parsimony chooses the tree with the fewest evolutionary changes.'
          ],
          [
            ['systematics', 'The study of evolutionary relationships.'],
            ['phylogeny', 'The evolutionary history of a group.'],
            ['clade', 'A monophyletic group.'],
            ['monophyletic', 'Includes an ancestor and all descendants.'],
            ['paraphyletic', 'Includes an ancestor but not all descendants.'],
            ['polyphyletic', 'Does not include the common ancestor.'],
            ['synapomorphy', 'A shared derived trait.'],
            ['symplesiomorphy', 'A shared ancestral trait.'],
            ['outgroup', 'A taxon outside the group of interest.'],
            ['ingroup', 'The group being studied.'],
            ['homoplasy', 'A trait shared due to convergence.'],
            ['convergent evolution', 'Independent evolution of similar traits.'],
            ['maximum parsimony', 'Choosing the simplest evolutionary tree.'],
            ['maximum likelihood', 'Choosing the most probable tree.'],
            ['sister taxa', 'Each other’s closest relatives.']
          ],
          [
            ['Parsimony', 'fewest changes = best tree', String.raw`\\text{fewest changes} = \\text{best tree}`, 'Maximum parsimony.'],
            ['Clade Types', 'monophyletic, paraphyletic, polyphyletic', String.raw`\\text{monophyletic, paraphyletic, polyphyletic}`, 'Group classifications.']
          ],
          [
            { title: 'Identify a Synapomorphy', prompt: 'Feathers are shared by all birds but not their reptile ancestors. What kind of trait is this?', steps: ['It is derived and shared.', 'It is a synapomorphy.'], answer: 'Synapomorphy' },
            { title: 'Explain Parsimony', prompt: 'Two trees require 3 and 5 changes. Which is more parsimonious?', steps: ['Choose the tree with fewer changes.', 'The 3-change tree is more parsimonious.'], answer: 'The 3-change tree' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which group includes an ancestor and all descendants?', c: ['A) Paraphyletic', 'B) Polyphyletic', 'C) Monophyletic', 'D) Outgroup'], a: 'C) Monophyletic', s: 'Monophyletic groups are complete clades.' },
            { d: 'medium', t: 'calculation', p: 'Tree A requires 4 changes and Tree B requires 7. How many fewer changes does Tree A require?', a: '3', s: '7 - 4 = 3.' },
            { d: 'medium', t: 'short_answer', p: 'What is homoplasy?', a: 'A shared trait not inherited from a common ancestor.', s: 'Homoplasy arises from convergence.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain why maximum parsimony may not always reflect true evolutionary history.', a: 'Parsimony assumes the simplest explanation, but evolution can involve reversals, convergence, and unequal rates, so other methods may be needed.', s: 'Parsimony is a heuristic, not a guarantee.' },
            { d: 'medium', t: 'short_answer', p: 'What is an outgroup?', a: 'A taxon outside the group of interest used for comparison.', s: 'Outgroups root trees.' }
          ],
          ['bio-adv-parsimony'],
          {
            overview: [
              'Cladistics uses shared derived traits to build evolutionary trees.',
              'Groups can be monophyletic, paraphyletic, or polyphyletic.',
              'Maximum parsimony selects the simplest tree.'
            ],
            commonMisconceptions: [
              { myth: 'The most complex tree is best.', reality: 'Parsimony favors the simplest tree.' },
              { myth: 'All shared traits define clades.', reality: 'Only shared derived traits do.' }
            ],
            labOrDemo: {
              title: 'Cladogram Construction',
              time: '30 min',
              materials: 'Trait matrix, paper, markers',
              steps: [
                'List taxa and traits.',
                'Identify synapomorphies.',
                'Build candidate trees.',
                'Count changes.',
                'Select the most parsimonious tree.'
              ],
              takeaway: 'Parsimony chooses the simplest tree.'
            }
          }
        ),
        S('Molecular Phylogeny, Orthologs vs. Paralogs & Three Domains',
          [
            'Orthologs are genes in different species from a common ancestor.',
            'Paralogs arise by gene duplication within a species.',
            'Horizontal gene transfer complicates the tree of life.',
            'The three domains are Bacteria, Archaea, and Eukarya.',
            'Extremophiles include methanogens, halophiles, and thermophiles.'
          ],
          [
            ['orthologous gene', 'A gene in different species from a common ancestor.'],
            ['paralogous gene', 'A gene duplicated within a species.'],
            ['horizontal gene transfer', 'Transfer of genes between organisms.'],
            ['endosymbiosis', 'Symbiotic origin of organelles.'],
            ['Bacteria', 'One of the three domains.'],
            ['Archaea', 'One of the three domains.'],
            ['Eukarya', 'One of the three domains.'],
            ['extremophile', 'An organism living in extreme conditions.'],
            ['methanogen', 'An archaeon that produces methane.'],
            ['halophile', 'An organism that thrives in high salt.'],
            ['thermophile', 'An organism that thrives in high heat.'],
            ['rooted tree', 'A tree with a common ancestor at the base.'],
            ['polytomy', 'A node with more than two branches.'],
            ['basal taxon', 'A lineage near the root.']
          ],
          [
            ['Gene Types', 'orthologs = speciation; paralogs = duplication', String.raw`\\text{orthologs} = \\text{speciation}; \\text{paralogs} = \\text{duplication}`, 'Different origins.'],
            ['Three Domains', 'Bacteria, Archaea, Eukarya', String.raw`\\text{Bacteria, Archaea, Eukarya}`, 'Domains of life.']
          ],
          [
            { title: 'Distinguish Orthologs and Paralogs', prompt: 'A gene duplicated in humans gives two similar genes. What are they?', steps: ['Duplication within a species produces paralogs.', 'They are paralogous genes.'], answer: 'Paralogs' },
            { title: 'Explain HGT', prompt: 'Why does horizontal gene transfer complicate phylogeny?', steps: ['Genes can move between unrelated lineages.', 'This creates a web, not just a tree.'], answer: 'It creates gene sharing across branches.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which domain includes methanogens?', c: ['A) Bacteria', 'B) Archaea', 'C) Eukarya', 'D) Viruses'], a: 'B) Archaea', s: 'Methanogens are archaea.' },
            { d: 'medium', t: 'calculation', p: 'If 3 domains are compared and 2 are prokaryotic, how many are eukaryotic?', a: '1', s: '3 - 2 = 1.' },
            { d: 'medium', t: 'short_answer', p: 'What is an extremophile?', a: 'An organism living in extreme conditions.', s: 'Extremophiles include thermophiles and halophiles.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how orthologs and paralogs help trace evolutionary history.', a: 'Orthologs track speciation events; paralogs track gene duplication and functional divergence; together they reveal both species and gene family evolution.', s: 'Compare speciation and duplication.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the tree of life sometimes a web?', a: 'Horizontal gene transfer moves genes between lineages.', s: 'HGT creates reticulate evolution.' }
          ],
          ['bio-adv-three-domains'],
          {
            overview: [
              'Molecular phylogeny compares genes to reconstruct history.',
              'Orthologs and paralogs have different evolutionary origins.',
              'The three domains reflect deep evolutionary relationships.'
            ],
            commonMisconceptions: [
              { myth: 'All similar genes are orthologs.', reality: 'Some are paralogs from duplication.' },
              { myth: 'Archaea are bacteria.', reality: 'Archaea are a separate domain.' },
            ],
            labOrDemo: {
              title: 'Tree of Life Model',
              time: '30 min',
              materials: 'Paper, markers, string',
              steps: [
                'Model three domains.',
                'Add HGT lines.',
                'Distinguish orthologs and paralogs.',
                'Explain extremophiles.',
                'Discuss the web of life.'
              ],
              takeaway: 'Phylogeny can be web-like.'
            }
          }
        )
      ]),
      C('Virology & Prokaryotic Genetics', [
        S('Viral Replication, Retroviruses & Emerging Pathogens',
          [
            'Viruses have protein capsids and may have envelopes.',
            'The lytic cycle destroys the host; the lysogenic cycle integrates viral DNA.',
            'Retroviruses reverse transcribe RNA into DNA and integrate it.',
            'Antigenic drift and shift create new influenza strains.',
            'Viroids and prions are infectious agents without typical viral structure.'
          ],
          [
            ['capsid', 'The protein coat of a virus.'],
            ['capsomere', 'A protein subunit of a capsid.'],
            ['viral envelope', 'A membrane derived from the host.'],
            ['bacteriophage', 'A virus that infects bacteria.'],
            ['host range', 'The species a virus can infect.'],
            ['lytic cycle', 'Viral replication that destroys the host.'],
            ['lysogenic cycle', 'Viral DNA integration without immediate destruction.'],
            ['prophage', 'Integrated viral DNA in a bacterium.'],
            ['retrovirus', 'A virus with an RNA genome that reverse transcribes.'],
            ['reverse transcriptase', 'An enzyme that makes DNA from RNA.'],
            ['integrase', 'An enzyme that inserts viral DNA.'],
            ['provirus', 'Integrated viral DNA.'],
            ['antigenic drift', 'Small viral mutations.'],
            ['antigenic shift', 'Major viral reassortment.'],
            ['viroid', 'An infectious RNA without a capsid.'],
            ['prion', 'An infectious protein.']
          ],
          [
            ['Lytic Cycle', 'infection -> replication -> lysis', String.raw`\\text{infection} \\rightarrow \\text{replication} \\rightarrow \\text{lysis}`, 'Host is destroyed.'],
            ['Retrovirus', 'RNA -> DNA -> integration', String.raw`\\text{RNA} \\rightarrow \\text{DNA} \\rightarrow \\text{integration}`, 'Reverse transcription.']
          ],
          [
            { title: 'Compare Cycles', prompt: 'When does a prophage form?', steps: ['In the lysogenic cycle.', 'Viral DNA integrates into the host genome.'], answer: 'During the lysogenic cycle' },
            { title: 'Explain Antigenic Shift', prompt: 'Why can antigenic shift cause pandemics?', steps: ['It creates a major new strain.', 'Population immunity may be low.'], answer: 'New strain with little immunity' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme do retroviruses use?', c: ['A) DNA polymerase', 'B) Reverse transcriptase', 'C) Helicase', 'D) Ligase'], a: 'B) Reverse transcriptase', s: 'Retroviruses reverse transcribe RNA.' },
            { d: 'medium', t: 'calculation', p: 'If a virus has 100 capsomeres and 4 are defective, what percent are functional?', a: '96%', s: '(100-4)/100 = 96%.' },
            { d: 'medium', t: 'short_answer', p: 'What is a prophage?', a: 'Viral DNA integrated into a bacterial genome.', s: 'It can later enter the lytic cycle.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how HIV establishes a persistent infection.', a: 'HIV reverse transcribes its RNA, integrates as a provirus, and can remain latent; later activation produces new virions.', s: 'Integration and latency.' },
            { d: 'medium', t: 'short_answer', p: 'What is a prion?', a: 'An infectious misfolded protein.', s: 'Prions cause neurodegenerative disease.' }
          ],
          ['bio-adv-hiv-retrovirus'],
          {
            overview: [
              'Viruses replicate using host cells and can be lytic or lysogenic.',
              'Retroviruses reverse transcribe RNA and integrate into host DNA.',
              'Antigenic variation helps viruses evade immunity.'
            ],
            commonMisconceptions: [
              { myth: 'Viruses are alive.', reality: 'Viruses are not cellular and cannot reproduce independently.' },
              { myth: 'All viruses have DNA.', reality: 'Some viruses have RNA genomes.' }
            ],
            labOrDemo: {
              title: 'Viral Cycle Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model lytic and lysogenic cycles.',
                'Show prophage integration.',
                'Model reverse transcription.',
                'Explain antigenic drift and shift.',
                'Discuss viroids and prions.'
              ],
              takeaway: 'Viruses use host machinery.'
            }
          }
        ),
        S('Bacterial Operons, Horizontal Transfer & Quorum Sensing',
          [
            'Gram-positive and Gram-negative bacteria differ in cell wall structure.',
            'Transformation, transduction, and conjugation transfer DNA horizontally.',
            'F+ and Hfr cells transfer plasmids by conjugation.',
            'R plasmids spread antibiotic resistance.',
            'Quorum sensing coordinates biofilm formation and gene expression.'
          ],
          [
            ['peptidoglycan', 'The polymer in bacterial cell walls.'],
            ['Gram-positive', 'Bacteria with thick peptidoglycan.'],
            ['Gram-negative', 'Bacteria with thin peptidoglycan and an outer membrane.'],
            ['lipopolysaccharide (LPS)', 'A component of the Gram-negative outer membrane.'],
            ['endospore', 'A resistant bacterial survival structure.'],
            ['transformation', 'Uptake of naked DNA.'],
            ['generalized transduction', 'Random bacterial DNA transferred by phage.'],
            ['specialized transduction', 'Specific bacterial DNA transferred by phage.'],
            ['conjugation', 'DNA transfer by direct contact.'],
            ['F factor', 'The fertility plasmid.'],
            ['Hfr cell', 'A cell with the F factor integrated.'],
            ['R plasmid', 'A plasmid carrying antibiotic resistance.'],
            ['pilus', 'A structure used for conjugation.'],
            ['biofilm', 'A community of microbes on a surface.']
          ],
          [
            ['HGT Modes', 'transformation, transduction, conjugation', String.raw`\\text{transformation, transduction, conjugation}`, 'Three DNA transfer modes.'],
            ['Conjugation', 'F+ -> F- via pilus', String.raw`F^+ \\rightarrow F^- \\text{ via pilus}`, 'Plasmid transfer.']
          ],
          [
            { title: 'Distinguish Transfer Modes', prompt: 'A bacterium takes up DNA from its environment. What process is this?', steps: ['No virus or cell contact is involved.', 'This is transformation.'], answer: 'Transformation' },
            { title: 'Explain R Plasmids', prompt: 'Why are R plasmids clinically important?', steps: ['They carry antibiotic resistance genes.', 'They spread resistance between bacteria.'], answer: 'They spread antibiotic resistance.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which bacteria have an outer membrane with LPS?', c: ['A) Gram-positive', 'B) Gram-negative', 'C) Archaea', 'D) Viruses'], a: 'B) Gram-negative', s: 'Gram-negative bacteria have LPS.' },
            { d: 'medium', t: 'calculation', p: 'If 8 of 40 bacteria are transformed, what percent is transformed?', a: '20%', s: '8 / 40 = 0.20 = 20%.' },
            { d: 'medium', t: 'short_answer', p: 'What is an Hfr cell?', a: 'A cell with the F factor integrated into its chromosome.', s: 'Hfr transfers chromosomal genes.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how horizontal gene transfer accelerates antibiotic resistance.', a: 'Resistance genes on R plasmids move by conjugation, transformation, and transduction, spreading rapidly among bacteria.', s: 'HGT moves resistance genes.' },
            { d: 'medium', t: 'short_answer', p: 'What is a biofilm?', a: 'A surface-attached community of microbes.', s: 'Biofilms resist antibiotics.' }
          ],
          ['bio-adv-hgt-bacteria'],
          {
            overview: [
              'Prokaryotes have diverse cell walls and survival structures.',
              'Horizontal gene transfer moves DNA by transformation, transduction, and conjugation.',
              'R plasmids and biofilms make antibiotic resistance a major concern.'
            ],
            commonMisconceptions: [
              { myth: 'Bacteria reproduce only by binary fission.', reality: 'They also exchange DNA horizontally.' },
              { myth: 'Gram staining distinguishes all microbes.', reality: 'It distinguishes bacterial cell wall types.' }
            ],
            labOrDemo: {
              title: 'HGT Model',
              time: '25 min',
              materials: 'Beads, cups, paper, markers',
              steps: [
                'Model transformation, transduction, and conjugation.',
                'Show plasmid transfer.',
                'Explain R plasmids.',
                'Model biofilm formation.',
                'Discuss antibiotic resistance.'
              ],
              takeaway: 'HGT spreads genes rapidly.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 10: Plant Form, Function & Transport',
    summary: 'Study plant tissues, water transport, hormones, and photoperiodism.',
    chapters: [
      C('Plant Tissues, Xylem/Phloem & Water Transport', [
        S('Plant Tissues, Apical/Lateral Meristems & Growth',
          [
            'Meristems are regions of active cell division.',
            'Apical meristems produce primary growth; lateral meristems produce secondary growth.',
            'Dermal, vascular, and ground tissues have distinct functions.',
            'Xylem contains tracheids and vessel elements; phloem contains sieve-tube elements and companion cells.',
            'Leaves contain mesophyll, vascular bundles, and stomata.'
          ],
          [
            ['meristem', 'A region of dividing cells.'],
            ['apical meristem', 'Meristem at root and shoot tips.'],
            ['lateral meristem', 'Meristem that increases girth.'],
            ['vascular cambium', 'A lateral meristem producing xylem and phloem.'],
            ['cork cambium', 'A lateral meristem producing bark.'],
            ['epidermis', 'The outer protective tissue.'],
            ['cuticle', 'A waxy layer reducing water loss.'],
            ['stomata', 'Pores for gas exchange.'],
            ['guard cell', 'A cell that controls stomatal opening.'],
            ['mesophyll', 'Photosynthetic leaf tissue.'],
            ['xylem', 'Tissue transporting water and minerals.'],
            ['tracheid', 'A water-conducting cell.'],
            ['vessel element', 'A wide water-conducting cell.'],
            ['phloem', 'Tissue transporting sugars.'],
            ['sieve-tube element', 'A sugar-conducting cell.'],
            ['companion cell', 'A cell supporting sieve-tube elements.']
          ],
          [
            ['Growth Types', 'primary vs secondary', String.raw`\\text{primary vs secondary}`, 'Primary increases length; secondary increases girth.'],
            ['Tissue Types', 'dermal, vascular, ground', String.raw`\\text{dermal, vascular, ground}`, 'Three plant tissue systems.']
          ],
          [
            { title: 'Compare Meristems', prompt: 'Which meristem increases plant height?', steps: ['Apical meristems are at tips.', 'They produce primary growth.'], answer: 'Apical meristem' },
            { title: 'Explain Companion Cells', prompt: 'Why do sieve-tube elements need companion cells?', steps: ['Sieve-tube elements lose nuclei.', 'Companion cells provide metabolic support.'], answer: 'Metabolic support' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which tissue transports sugars?', c: ['A) Xylem', 'B) Phloem', 'C) Epidermis', 'D) Cork'], a: 'B) Phloem', s: 'Phloem transports sugars.' },
            { d: 'medium', t: 'calculation', p: 'If a stem grows 3 cm from apical meristem and 2 cm from lateral meristem in diameter, which growth is primary?', a: 'The 3 cm length increase', s: 'Primary growth increases length.' },
            { d: 'medium', t: 'short_answer', p: 'What is the cuticle?', a: 'A waxy layer that reduces water loss.', s: 'Cuticle protects leaves.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how meristems and tissue systems coordinate plant growth.', a: 'Meristems produce cells that differentiate into dermal, vascular, and ground tissues, allowing organized growth and transport.', s: 'Meristems drive differentiation.' },
            { d: 'medium', t: 'short_answer', p: 'What are guard cells?', a: 'Cells that control stomatal opening.', s: 'They regulate gas exchange.' }
          ],
          ['bio-adv-leaf-cross'],
          {
            overview: [
              'Meristems produce new cells for plant growth.',
              'Tissue systems have specialized roles.',
              'Vascular tissues transport water, minerals, and sugars.'
            ],
            commonMisconceptions: [
              { myth: 'All plant growth is the same.', reality: 'Primary and secondary growth differ.' },
              { myth: 'Xylem transports sugars.', reality: 'Xylem transports water and minerals.' }
            ],
            labOrDemo: {
              title: 'Leaf Cross Section',
              time: '25 min',
              materials: 'Microscope slides, leaf sections, stains',
              steps: [
                'Prepare a leaf cross section.',
                'Identify epidermis, mesophyll, and vascular bundle.',
                'Locate stomata and guard cells.',
                'Explain photosynthesis and transport.',
                'Draw and label the section.'
              ],
              takeaway: 'Leaf anatomy supports photosynthesis.'
            }
          }
        ),
        S('Cohesion-Tension Theory & Pressure-Flow Hypothesis',
          [
            'Water moves through apoplast, symplast, and transmembrane routes.',
            'The Casparian strip forces water through cell membranes in the endodermis.',
            'Transpiration pulls water upward by cohesion-tension.',
            'Sources load sugars into phloem; sinks unload them.',
            'Pressure-flow moves sugars from source to sink.'
          ],
          [
            ['apoplast', 'Movement through cell walls and spaces.'],
            ['symplast', 'Movement through cytoplasm via plasmodesmata.'],
            ['transmembrane route', 'Movement across cell membranes.'],
            ['plasmodesmata', 'Channels connecting plant cells.'],
            ['Casparian strip', 'A waterproof barrier in the endodermis.'],
            ['endodermis', 'The inner layer of the root cortex.'],
            ['root pressure', 'Pushing force from roots.'],
            ['guttation', 'Water droplets at leaf edges.'],
            ['transpiration', 'Water loss from leaves.'],
            ['cohesion-tension hypothesis', 'Transpiration pulls water upward.'],
            ['source', 'A sugar-producing region.'],
            ['sink', 'A sugar-using or storing region.'],
            ['translocation', 'Movement of sugars in phloem.'],
            ['pressure-flow hypothesis', 'Sugars move by pressure gradients.'],
            ['turgor pressure', 'Pressure of cell contents against the wall.']
          ],
          [
            ['Water Potential', 'Ψ = Ψs + Ψp', String.raw`\\Psi = \\Psi_s + \\Psi_p`, 'Water potential.'],
            ['Pressure Flow', 'source -> sink', String.raw`\\text{source} \\rightarrow \\text{sink}`, 'Sugar transport direction.']
          ],
          [
            { title: 'Explain Cohesion-Tension', prompt: 'How does transpiration pull water up a tall tree?', steps: ['Water evaporates from leaves.', 'Cohesion and tension pull the water column upward.'], answer: 'Transpiration creates tension.' },
            { title: 'Identify Source and Sink', prompt: 'In early spring, a growing shoot uses stored root sugars. Which is source and which is sink?', steps: ['Roots release stored sugars, so they are source.', 'Shoots use sugars, so they are sink.'], answer: 'Root = source; shoot = sink' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does the Casparian strip do?', c: ['A) Blocks all water', 'B) Forces water through membranes', 'C) Produces sugars', 'D) Stores water'], a: 'B) Forces water through membranes', s: 'It regulates entry into the vascular cylinder.' },
            { d: 'medium', t: 'calculation', p: 'If Ψs = -4 bar and Ψp = 2 bar, what is Ψ?', a: '-2 bar', s: '-4 + 2 = -2.' },
            { d: 'medium', t: 'short_answer', p: 'What is translocation?', a: 'Movement of sugars in phloem.', s: 'Phloem transports sugars.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how cohesion-tension and pressure-flow work together in a plant.', a: 'Cohesion-tension pulls water and minerals upward in xylem; pressure-flow moves sugars from source to sink in phloem.', s: 'Two transport systems.' },
            { d: 'medium', t: 'short_answer', p: 'What is guttation?', a: 'Water droplets exuded from leaves due to root pressure.', s: 'It occurs when transpiration is low.' }
          ],
          ['bio-adv-xylem-phloem'],
          {
            overview: [
              'Water and sugars move through specialized plant tissues.',
              'Cohesion-tension explains upward water movement.',
              'Pressure-flow explains sugar transport.'
            ],
            commonMisconceptions: [
              { myth: 'Phloem transports water upward.', reality: 'Xylem transports water; phloem transports sugars.' },
              { myth: 'Root pressure alone moves water in tall trees.', reality: 'Transpiration pull is the main force.' }
            ],
            labOrDemo: {
              title: 'Transpiration Measurement',
              time: '30 min',
              materials: 'Plant cutting, water, plastic bag, balance, timer',
              steps: [
                'Weigh a potted plant.',
                'Seal the soil surface.',
                'Weigh again after one hour.',
                'Calculate water loss.',
                'Explain transpiration.'
              ],
              takeaway: 'Transpiration drives water movement.'
            }
          }
        )
      ]),
      C('Plant Hormones, Tropisms & Photoperiodism', [
        S('Auxin, Gibberellin, Cytokinin, ABA & Ethylene',
          [
            'Auxin (IAA) promotes cell elongation and mediates phototropism.',
            'The acid growth hypothesis explains how auxin loosens cell walls.',
            'Cytokinins promote cell division; gibberellins promote stem elongation and seed germination.',
            'Abscisic acid (ABA) promotes dormancy and stomatal closure.',
            'Ethylene regulates fruit ripening and the triple response.'
          ],
          [
            ['phototropism', 'Growth toward light.'],
            ['gravitropism', 'Growth response to gravity.'],
            ['thigmotropism', 'Growth response to touch.'],
            ['auxin (IAA)', 'A hormone that promotes cell elongation.'],
            ['expansin', 'A protein that loosens cell walls.'],
            ['acid growth hypothesis', 'Auxin acidifies walls to allow expansion.'],
            ['apical dominance', 'Suppression of lateral buds by auxin.'],
            ['cytokinin', 'A hormone promoting cell division.'],
            ['gibberellin', 'A hormone promoting stem elongation and germination.'],
            ['abscisic acid (ABA)', 'A hormone promoting dormancy and stress responses.'],
            ['ethylene', 'A gas hormone regulating ripening.'],
            ['senescence', 'Aging and death of plant parts.'],
            ['abscission', 'Shedding of leaves or fruit.']
          ],
          [
            ['Auxin Transport', 'shaded side -> more auxin -> more elongation', String.raw`\\text{shaded side} \\rightarrow \\text{more auxin} \\rightarrow \\text{more elongation}`, 'Phototropism.'],
            ['Hormone Balance', 'auxin/cytokinin ratio controls growth', String.raw`\\text{auxin}/\\text{cytokinin ratio controls growth}`, 'Hormone interactions.']
          ],
          [
            { title: 'Explain Phototropism', prompt: 'Why does a coleoptile bend toward light?', steps: ['Auxin moves to the shaded side.', 'Cells on the shaded side elongate more.'], answer: 'Uneven auxin causes bending.' },
            { title: 'Compare ABA and Gibberellin', prompt: 'How do ABA and gibberellin oppose each other in seeds?', steps: ['ABA promotes dormancy.', 'Gibberellin promotes germination.'], answer: 'ABA dormancy; gibberellin germination.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which hormone promotes fruit ripening?', c: ['A) Auxin', 'B) Ethylene', 'C) Cytokinin', 'D) ABA'], a: 'B) Ethylene', s: 'Ethylene regulates ripening.' },
            { d: 'medium', t: 'calculation', p: 'If auxin concentration is 2 µM on the lit side and 6 µM on the shaded side, what is the ratio?', a: '3:1', s: '6 / 2 = 3.' },
            { d: 'medium', t: 'short_answer', p: 'What is apical dominance?', a: 'Suppression of lateral bud growth by auxin from the shoot tip.', s: 'Auxin inhibits lateral buds.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how hormone interactions regulate plant growth and development.', a: 'Auxin, cytokinin, gibberellin, ABA, and ethylene interact to control elongation, division, germination, dormancy, and ripening.', s: 'Hormones interact.' },
            { d: 'medium', t: 'short_answer', p: 'What is the triple response?', a: 'Ethylene-induced slowing of stem elongation, thickening, and horizontal growth.', s: 'It helps seedlings navigate obstacles.' }
          ],
          ['bio-adv-auxin-tropism'],
          {
            overview: [
              'Plant hormones regulate growth, development, and stress responses.',
              'Auxin mediates phototropism through acid growth.',
              'ABA and gibberellin oppose each other in seed dormancy.'
            ],
            commonMisconceptions: [
              { myth: 'Auxin only inhibits growth.', reality: 'Auxin promotes cell elongation.' },
              { myth: 'Ethylene is a liquid hormone.', reality: 'Ethylene is a gas.' }
            ],
            labOrDemo: {
              title: 'Phototropism Experiment',
              time: '30 min',
              materials: 'Coleoptiles, light source, markers, ruler',
              steps: [
                'Expose coleoptiles to unilateral light.',
                'Measure bending angle.',
                'Apply auxin to one side.',
                'Compare treatments.',
                'Explain acid growth.'
              ],
              takeaway: 'Auxin causes differential growth.'
            }
          }
        ),
        S('Phytochromes, Circadian Rhythms & Photoperiodism',
          [
            'Phytochrome exists as Pr and Pfr and acts as a light switch.',
            'Red light converts Pr to Pfr; far-red converts Pfr to Pr.',
            'Photoperiodism controls flowering based on night length.',
            'Short-day plants flower when nights are long; long-day plants flower when nights are short.',
            'Jasmonic acid and salicylic acid mediate plant defenses.'
          ],
          [
            ['phytochrome', 'A photoreceptor that detects red/far-red light.'],
            ['Pr', 'The inactive phytochrome form.'],
            ['Pfr', 'The active phytochrome form.'],
            ['photoperiodism', 'Response to day/night length.'],
            ['short-day plant', 'Flowers when nights are long.'],
            ['long-day plant', 'Flowers when nights are short.'],
            ['day-neutral plant', 'Flowering not controlled by photoperiod.'],
            ['critical night length', 'The night length that triggers flowering.'],
            ['circadian rhythm', 'A roughly 24-hour biological cycle.'],
            ['vernalization', 'Flowering induced by cold.'],
            ['jasmonic acid', 'A hormone involved in defense.'],
            ['salicylic acid', 'A hormone involved in systemic acquired resistance.'],
            ['systemic acquired resistance (SAR)', 'Whole-plant defense after local infection.']
          ],
          [
            ['Phytochrome Switch', 'Pr <-> Pfr', String.raw`P_r \\leftrightarrow P_{fr}`, 'Red/far-red conversion.'],
            ['Photoperiodism', 'night length controls flowering', String.raw`\\text{night length controls flowering}`, 'Critical night length.']
          ],
          [
            { title: 'Predict Flowering', prompt: 'A short-day plant has nights longer than its critical night length. Will it flower?', steps: ['Short-day plants flower when nights are long.', 'Yes, it will flower.'], answer: 'Yes' },
            { title: 'Explain Phytochrome', prompt: 'What happens to Pfr in darkness?', steps: ['Pfr slowly reverts to Pr.', 'This affects flowering responses.'], answer: 'Pfr reverts to Pr.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which phytochrome form is active?', c: ['A) Pr', 'B) Pfr', 'C) Both', 'D) Neither'], a: 'B) Pfr', s: 'Pfr is the active form.' },
            { d: 'medium', t: 'calculation', p: 'If a plant requires 14 hours of darkness and gets 16, will it flower?', a: 'Yes', s: '16 > 14, so the critical night length is exceeded.' },
            { d: 'medium', t: 'short_answer', p: 'What is vernalization?', a: 'Cold-induced flowering.', s: 'Some plants need winter cold.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how phytochrome and photoperiodism regulate plant reproduction.', a: 'Phytochrome detects light quality and duration; plants compare night length to a critical value to time flowering.', s: 'Light sensing controls reproduction.' },
            { d: 'medium', t: 'short_answer', p: 'What is SAR?', a: 'Systemic acquired resistance, a whole-plant defense response.', s: 'Salicylic acid mediates SAR.' }
          ],
          ['bio-adv-phytochrome'],
          {
            overview: [
              'Phytochrome detects red and far-red light.',
              'Photoperiodism times flowering by night length.',
              'Plant hormones also mediate defense.'
            ],
            commonMisconceptions: [
              { myth: 'Plants measure day length only.', reality: 'They measure night length.' },
              { myth: 'Pr is the active phytochrome.', reality: 'Pfr is active.' }
            ],
            labOrDemo: {
              title: 'Photoperiod Model',
              time: '25 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model Pr and Pfr conversion.',
                'Vary night length.',
                'Predict flowering.',
                'Explain circadian rhythms.',
                'Discuss defenses.'
              ],
              takeaway: 'Night length controls flowering.'
            }
          }
        )
      ])
    ]
  }
];