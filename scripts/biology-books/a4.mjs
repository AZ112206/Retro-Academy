// advanced.part4.mjs — Advanced Biology Units 7–8 (Chapters 13–16, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart4 = [
  {
    title: 'Unit 7: Molecular Genetics, Gene Regulation & Biotechnology',
    summary: 'Examine DNA replication, transcription, translation, operons, and recombinant DNA tools.',
    chapters: [
      C('DNA Replication, Transcription & Translation Mechanics', [
        S('DNA Replication Enzymes, Telomeres & Proofreading',
          [
            'Hershey-Chase proved DNA is genetic material; Meselson-Stahl showed semi-conservative replication.',
            'Helicase unwinds DNA, topoisomerase relieves supercoiling, and SSB proteins stabilize single strands.',
            'Primase makes RNA primers; DNA polymerase III extends them; DNA polymerase I replaces primers; ligase joins Okazaki fragments.',
            'Mismatch repair and nucleotide excision repair correct replication errors.',
            'Telomerase extends telomeres and delays the Hayflick limit.'
          ],
          [
            ['semi-conservative replication', 'Each new DNA molecule has one old and one new strand.'],
            ['Meselson-Stahl experiment', 'Experiment proving semi-conservative replication.'],
            ['origin of replication', 'The site where replication begins.'],
            ['topoisomerase', 'An enzyme that relieves DNA supercoiling.'],
            ['helicase', 'An enzyme that unwinds DNA.'],
            ['single-strand binding protein', 'A protein that stabilizes unwound DNA.'],
            ['primase', 'An enzyme that makes RNA primers.'],
            ['DNA polymerase III', 'The main enzyme that extends DNA strands.'],
            ['DNA polymerase I', 'An enzyme that removes RNA primers and fills gaps.'],
            ['sliding clamp', 'A protein that keeps polymerase on DNA.'],
            ['Okazaki fragment', 'A short DNA fragment on the lagging strand.'],
            ['DNA ligase', 'An enzyme that joins DNA fragments.'],
            ['mismatch repair', 'Correction of base-pairing errors.'],
            ['nucleotide excision repair', 'Removal of damaged DNA segments.'],
            ['telomere', 'The end of a chromosome.'],
            ['telomerase', 'An enzyme that extends telomeres.']
          ],
          [
            ['Chargaff Rule', '%A = %T, %C = %G', String.raw`\\%\\text{A} = \\%\\text{T}, \\quad \\%\\text{C} = \\%\\text{G}`, 'Base pairing rules.'],
            ['Replication Outcome', '2n -> 2 DNA molecules', String.raw`2n \\rightarrow 2\\,\\text{DNA molecules}`, 'Each molecule is semi-conservative.']
          ],
          [
            { title: 'Order Replication Enzymes', prompt: 'List the main enzymes in order at the replication fork.', steps: ['Helicase unwinds the DNA.', 'Primase primes, Pol III extends, Pol I replaces primers, and ligase joins.'], answer: 'Helicase, primase, Pol III, Pol I, ligase' },
            { title: 'Explain Telomerase', prompt: 'Why is telomerase important in stem cells?', steps: ['It extends telomeres.', 'This delays senescence and supports continued division.'], answer: 'It maintains telomere length.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme unwinds DNA?', c: ['A) Ligase', 'B) Helicase', 'C) Primase', 'D) Polymerase'], a: 'B) Helicase', s: 'Helicase unwinds the double helix.' },
            { d: 'medium', t: 'calculation', p: 'A DNA strand has 30% A. What percent is C?', a: '20%', s: '%T = 30%, so A+T = 60%; C+G = 40%; C = 20%.' },
            { d: 'medium', t: 'short_answer', p: 'What is an Okazaki fragment?', a: 'A short DNA fragment synthesized on the lagging strand.', s: 'Lagging strand is made in pieces.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how proofreading and repair maintain genetic fidelity.', a: 'Polymerase proofreads during replication; mismatch and excision repair fix later errors; telomerase protects chromosome ends.', s: 'Multiple layers of fidelity.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the lagging strand discontinuous?', a: 'DNA polymerase only adds in the 5 to 3 direction, opposite to fork movement.', s: 'Directionality forces fragments.' }
          ],
          ['bio-adv-rep-complex'],
          {
            overview: [
              'DNA replication is semi-conservative and requires helicase, primase, polymerases, and ligase.',
              'Proofreading and repair correct errors.',
              'Telomeres and telomerase protect chromosome ends.'
            ],
            commonMisconceptions: [
              { myth: 'DNA polymerase synthesizes in both directions.', reality: 'It only adds nucleotides in the 5 to 3 direction.' },
              { myth: 'All DNA strands are made continuously.', reality: 'The lagging strand is made in Okazaki fragments.' }
            ],
            labOrDemo: {
              title: 'DNA Replication Model',
              time: '30 min',
              materials: 'Beads, string, paper, markers',
              steps: [
                'Model a replication fork.',
                'Show leading and lagging strands.',
                'Add RNA primers and fragments.',
                'Join fragments with ligase.',
                'Explain telomere protection.'
              ],
              takeaway: 'Replication uses coordinated enzymes.'
            }
          }
        ),
        S('Transcription, RNA Processing & Ribosomal Translation',
          [
            'Transcription makes RNA from a DNA template using RNA polymerase.',
            'Eukaryotic promoters include TATA boxes and transcription factors.',
            'RNA processing adds a 5 cap and poly-A tail and splices introns via the spliceosome.',
            'Alternative splicing increases protein diversity.',
            'Translation uses A, P, and E sites, and wobble allows flexible codon-anticodon pairing.'
          ],
          [
            ['promoter', 'A DNA sequence where transcription begins.'],
            ['TATA box', 'A common eukaryotic promoter element.'],
            ['transcription factor', 'A protein that helps RNA polymerase bind.'],
            ['RNA polymerase II', 'The enzyme that transcribes eukaryotic mRNA.'],
            ['template strand', 'The DNA strand used to make RNA.'],
            ['5 cap', 'A modified guanine added to mRNA.'],
            ['poly-A tail', 'A string of adenines added to mRNA.'],
            ['spliceosome', 'A complex that removes introns.'],
            ['snRNP', 'Small nuclear RNA-protein complex.'],
            ['intron', 'A noncoding sequence removed from pre-mRNA.'],
            ['exon', 'A coding sequence retained in mRNA.'],
            ['alternative RNA splicing', 'Different exon combinations from one gene.'],
            ['wobble hypothesis', 'Flexible pairing at the third codon position.'],
            ['aminoacyl-tRNA synthetase', 'An enzyme that attaches amino acids to tRNA.'],
            ['A/P/E sites', 'Ribosomal sites for tRNA.'],
            ['polysome', 'Multiple ribosomes on one mRNA.'],
            ['silent/missense/nonsense mutation', 'Mutation types that do not change, change, or stop amino acids.']
          ],
          [
            ['Transcription', 'DNA -> pre-mRNA -> mature mRNA', String.raw`\\text{DNA} \\rightarrow \\text{pre-mRNA} \\rightarrow \\text{mature mRNA}`, 'Processing produces mature mRNA.'],
            ['Translation', 'mRNA -> protein', String.raw`\\text{mRNA} \\rightarrow \\text{protein}`, 'Ribosomes read codons.']
          ],
          [
            { title: 'Explain Splicing', prompt: 'Why does splicing increase protein diversity?', steps: ['The spliceosome removes introns.', 'Alternative splicing can include different exons.'], answer: 'Different exon combinations yield different proteins.' },
            { title: 'Explain Wobble', prompt: 'How does wobble reduce the number of tRNAs needed?', steps: ['The third codon position can pair flexibly.', 'One tRNA can recognize multiple codons.'], answer: 'Flexible third-position pairing.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which sequence is removed during RNA processing?', c: ['A) Exons', 'B) Introns', 'C) Codons', 'D) Promoters'], a: 'B) Introns', s: 'Introns are spliced out.' },
            { d: 'medium', t: 'calculation', p: 'A gene has 8 exons. If alternative splicing skips one exon, how many exons remain?', a: '7', s: '8 - 1 = 7.' },
            { d: 'medium', t: 'short_answer', p: 'What does the 5 cap do?', a: 'It protects mRNA and helps ribosome binding.', s: 'The cap aids stability and initiation.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how RNA processing and translation produce functional proteins.', a: 'Capping, tailing, and splicing create mature mRNA; ribosomes read codons at A/P/E sites; tRNAs deliver amino acids to build the polypeptide.', s: 'Connect processing to translation.' },
            { d: 'medium', t: 'short_answer', p: 'What is a polysome?', a: 'Multiple ribosomes translating one mRNA.', s: 'It increases protein output.' }
          ],
          ['bio-adv-spliceosome'],
          {
            overview: [
              'Transcription and RNA processing produce mature mRNA.',
              'Splicing and alternative splicing increase diversity.',
              'Translation decodes mRNA into protein using ribosomal sites and tRNA.'
            ],
            commonMisconceptions: [
              { myth: 'Introns are translated into protein.', reality: 'Introns are removed before translation.' },
              { myth: 'One gene makes only one protein.', reality: 'Alternative splicing can produce multiple proteins.' }
            ],
            labOrDemo: {
              title: 'Splicing Model',
              time: '25 min',
              materials: 'Paper strips, scissors, markers',
              steps: [
                'Model pre-mRNA with exons and introns.',
                'Cut out introns.',
                'Join exons in different combinations.',
                'Explain protein diversity.',
                'Discuss mutations in splice sites.'
              ],
              takeaway: 'Splicing creates mature mRNA.'
            }
          }
        )
      ]),
      C('Gene Regulation, Viruses & Biotechnology', [
        S('Operons (lac & trp), Enhancers & ncRNAs',
          [
            'Operons allow coordinated regulation of related genes in prokaryotes.',
            'The lac operon is inducible: allolactose inactivates the repressor.',
            'The trp operon is repressible: tryptophan acts as a corepressor.',
            'CAP-cAMP provides positive control when glucose is low.',
            'Eukaryotic enhancers, activators, and ncRNAs such as miRNA and siRNA regulate expression.'
          ],
          [
            ['operon', 'A cluster of genes regulated together.'],
            ['operator', 'The DNA site where a repressor binds.'],
            ['repressor', 'A protein that blocks transcription.'],
            ['corepressor', 'A molecule that helps a repressor bind.'],
            ['inducer', 'A molecule that inactivates a repressor.'],
            ['allolactose', 'The inducer of the lac operon.'],
            ['trp operon', 'A repressible operon for tryptophan synthesis.'],
            ['lac operon', 'An inducible operon for lactose metabolism.'],
            ['CAP (catabolite activator protein)', 'A positive regulator activated by cAMP.'],
            ['cAMP', 'A signal molecule that activates CAP.'],
            ['enhancer', 'A distal DNA element that increases transcription.'],
            ['activator', 'A protein that helps transcription.'],
            ['mediator complex', 'A complex that links activators to RNA polymerase.'],
            ['microRNA (miRNA)', 'A small RNA that regulates gene expression.'],
            ['siRNA', 'Small interfering RNA.'],
            ['RNA interference', 'Gene silencing by small RNAs.']
          ],
          [
            ['lac Operon', 'lactose present -> repressor off -> transcription on', String.raw`\\text{lactose present} \\rightarrow \\text{repressor off} \\rightarrow \\text{transcription on}`, 'Inducible operon.'],
            ['trp Operon', 'tryptophan present -> corepressor on -> transcription off', String.raw`\\text{tryptophan present} \\rightarrow \\text{corepressor on} \\rightarrow \\text{transcription off}`, 'Repressible operon.']
          ],
          [
            { title: 'Predict lac Operon State', prompt: 'If lactose is present and glucose is low, what happens to lac transcription?', steps: ['Allolactose inactivates the repressor.', 'CAP-cAMP activates transcription.'], answer: 'Transcription is high.' },
            { title: 'Predict trp Operon State', prompt: 'If tryptophan is abundant, what happens to trp transcription?', steps: ['Tryptophan acts as a corepressor.', 'The repressor binds the operator and stops transcription.'], answer: 'Transcription is off.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which operon is inducible?', c: ['A) trp', 'B) lac', 'C) Both', 'D) Neither'], a: 'B) lac', s: 'The lac operon is inducible.' },
            { d: 'medium', t: 'calculation', p: 'If CAP increases transcription 50-fold and basal rate is 2 units, what is the activated rate?', a: '100 units', s: '2 x 50 = 100.' },
            { d: 'medium', t: 'short_answer', p: 'What is RNA interference?', a: 'Gene silencing by small RNAs such as miRNA and siRNA.', s: 'Small RNAs target mRNA.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Compare negative and positive control in operons.', a: 'Negative control uses repressors to block transcription; positive control uses activators such as CAP to increase transcription; lac uses both.', s: 'Explain repressor and activator roles.' },
            { d: 'medium', t: 'short_answer', p: 'What is an enhancer?', a: 'A distal DNA element that increases transcription.', s: 'Enhancers bind activators.' }
          ],
          ['bio-adv-trp-lac'],
          {
            overview: [
              'Operons coordinate gene expression in prokaryotes.',
              'The lac and trp operons show inducible and repressible control.',
              'Eukaryotic regulation uses enhancers, activators, and small RNAs.'
            ],
            commonMisconceptions: [
              { myth: 'Operons are found in eukaryotes.', reality: 'Operons are mainly prokaryotic.' },
              { myth: 'Repressors always need a corepressor.', reality: 'Some repressors bind DNA alone.' }
            ],
            labOrDemo: {
              title: 'Operon Model',
              time: '30 min',
              materials: 'Paper, markers, beads',
              steps: [
                'Model the lac operon with operator and repressor.',
                'Show allolactose inactivating the repressor.',
                'Model trp corepressor binding.',
                'Compare with enhancer regulation.',
                'Explain RNA interference.'
              ],
              takeaway: 'Operons coordinate expression.'
            }
          }
        ),
        S('Recombinant DNA, PCR, Sequencing & CRISPR-Cas9',
          [
            'Restriction enzymes cut DNA at palindromic sequences, producing sticky ends.',
            'Vectors carry foreign DNA into host cells.',
            'PCR amplifies DNA using Taq polymerase and thermal cycling.',
            'Gel electrophoresis separates DNA by size.',
            'Sanger sequencing uses ddNTPs, and CRISPR-Cas9 creates targeted double-strand breaks.'
          ],
          [
            ['restriction enzyme', 'An enzyme that cuts DNA at specific sequences.'],
            ['palindrome', 'A DNA sequence that reads the same on both strands.'],
            ['sticky end', 'A single-stranded overhang after restriction digestion.'],
            ['vector', 'A DNA molecule used to carry foreign DNA.'],
            ['plasmid', 'A small circular DNA molecule.'],
            ['bacterial transformation', 'Uptake of foreign DNA by bacteria.'],
            ['cDNA', 'DNA made from RNA by reverse transcriptase.'],
            ['reverse transcriptase', 'An enzyme that makes DNA from RNA.'],
            ['PCR', 'Polymerase chain reaction; amplifies DNA.'],
            ['Taq polymerase', 'A heat-stable DNA polymerase.'],
            ['gel electrophoresis', 'Separation of DNA by size.'],
            ['ddNTP', 'A chain-terminating nucleotide.'],
            ['Sanger sequencing', 'Sequencing using ddNTPs.'],
            ['CRISPR-Cas9', 'A system for targeted DNA editing.'],
            ['guide RNA (gRNA)', 'An RNA that guides Cas9 to target DNA.'],
            ['PAM sequence', 'A short sequence required for Cas9 binding.']
          ],
          [
            ['PCR Cycle', 'denature -> anneal -> extend', String.raw`\\text{denature} \\rightarrow \\text{anneal} \\rightarrow \\text{extend}`, 'Repeated cycles amplify DNA.'],
            ['CRISPR Cut', 'gRNA + Cas9 -> double-strand break', String.raw`\\text{gRNA} + \\text{Cas9} \\rightarrow \\text{double-strand break}`, 'Targeted editing.']
          ],
          [
            { title: 'Explain PCR', prompt: 'What are the three steps of PCR?', steps: ['Denaturation separates strands.', 'Annealing binds primers.', 'Extension synthesizes new DNA.'], answer: 'Denature, anneal, extend' },
            { title: 'Explain CRISPR', prompt: 'How does CRISPR-Cas9 find its target?', steps: ['Guide RNA matches the target sequence.', 'Cas9 also requires a PAM sequence.'], answer: 'gRNA and PAM sequence' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does Taq polymerase do?', c: ['A) Cuts DNA', 'B) Synthesizes DNA', 'C) Joins DNA', 'D) Unwinds DNA'], a: 'B) Synthesizes DNA', s: 'Taq polymerase extends primers.' },
            { d: 'medium', t: 'calculation', p: 'PCR doubles DNA each cycle. Starting with 1 molecule, how many after 10 cycles?', a: '1,024 molecules', s: '2^10 = 1,024.' },
            { d: 'medium', t: 'short_answer', p: 'Why are sticky ends useful?', a: 'They allow complementary foreign DNA to base-pair before ligation.', s: 'Sticky ends aid cloning.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how PCR, gel electrophoresis, and CRISPR are used together in genetic analysis.', a: 'PCR amplifies target DNA, gel electrophoresis checks size, and CRISPR can edit the target; together they allow detection and modification of genes.', s: 'Connect amplification, sizing, and editing.' },
            { d: 'medium', t: 'short_answer', p: 'What is a PAM sequence?', a: 'A short sequence required for Cas9 to bind target DNA.', s: 'PAM is essential for CRISPR targeting.' }
          ],
          ['bio-adv-crispr'],
          {
            overview: [
              'Recombinant DNA technology combines DNA from different sources.',
              'PCR amplifies DNA, and gel electrophoresis separates it by size.',
              'CRISPR-Cas9 enables precise genome editing.'
            ],
            commonMisconceptions: [
              { myth: 'Restriction enzymes cut randomly.', reality: 'They cut at specific palindromic sequences.' },
              { myth: 'CRISPR works without a guide RNA.', reality: 'Guide RNA is required for targeting.' }
            ],
            labOrDemo: {
              title: 'PCR and Gel Model',
              time: '40 min',
              materials: 'Paper DNA strips, markers, gel model',
              steps: [
                'Model DNA amplification over cycles.',
                'Load model DNA into gel lanes.',
                'Separate by size.',
                'Identify target bands.',
                'Explain CRISPR editing.'
              ],
              takeaway: 'PCR amplifies and gels separate DNA.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 8: Evolution, Population Genetics & Speciation',
    summary: 'Use allele frequencies, selection, species concepts, and macroevolutionary patterns.',
    chapters: [
      C('Population Genetics & Hardy-Weinberg Analysis', [
        S('Allele Frequencies, Hardy-Weinberg & Chi-Square',
          [
            'A gene pool contains all alleles in a population.',
            'Hardy-Weinberg equilibrium predicts genotype frequencies from allele frequencies.',
            'Violations include mutation, gene flow, nonrandom mating, genetic drift, and selection.',
            'Chi-square tests whether observed genotype frequencies fit Hardy-Weinberg predictions.',
            'Heterozygote advantage can maintain genetic variation.'
          ],
          [
            ['gene pool', 'All alleles in a population.'],
            ['allele frequency', 'The proportion of an allele in a population.'],
            ['genotype frequency', 'The proportion of a genotype in a population.'],
            ['Hardy-Weinberg equilibrium', 'A state where allele and genotype frequencies do not change.'],
            ['genetic equilibrium', 'No evolution is occurring.'],
            ['random mating', 'Mating without genotype preference.'],
            ['genetic drift', 'Random changes in allele frequencies.'],
            ['bottleneck effect', 'Loss of variation after a population crash.'],
            ['founder effect', 'Reduced variation in a new population.'],
            ['gene flow', 'Movement of alleles between populations.'],
            ['heterozygote advantage', 'Higher fitness of heterozygotes.'],
            ['frequency-dependent selection', 'Fitness depends on allele frequency.'],
            ['balancing selection', 'Selection that maintains variation.']
          ],
          [
            ['Hardy-Weinberg', 'p + q = 1; p² + 2pq + q² = 1', String.raw`p + q = 1 \\quad p^2 + 2pq + q^2 = 1`, 'Allele and genotype frequencies.'],
            ['Chi-Square', 'χ² = Σ (O - E)^2 / E', String.raw`\\chi^2 = \\sum \\dfrac{(O - E)^2}{E}`, 'Tests fit to Hardy-Weinberg.']
          ],
          [
            { title: 'Calculate Genotype Frequencies', prompt: 'If p = 0.6 and q = 0.4, find p², 2pq, and q².', steps: ['p² = 0.36.', '2pq = 0.48.', 'q² = 0.16.'], answer: '0.36, 0.48, 0.16' },
            { title: 'Test Hardy-Weinberg', prompt: 'Observed genotypes are 36 AA, 48 Aa, 16 aa in a sample of 100. Expected are 36, 48, 16. What is χ²?', steps: ['Each observed equals expected.', 'χ² = 0.'], answer: 'χ² = 0' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does Hardy-Weinberg describe?', c: ['A) Mutation rate', 'B) Genotype frequencies at equilibrium', 'C) Cell division', 'D) Protein folding'], a: 'B) Genotype frequencies at equilibrium', s: 'It predicts frequencies if no evolution occurs.' },
            { d: 'medium', t: 'calculation', p: 'In a population, p = 0.7. Find q and the heterozygote frequency.', a: 'q = 0.3; 2pq = 0.42', s: 'q = 1 - 0.7 = 0.3; 2 x 0.7 x 0.3 = 0.42.' },
            { d: 'medium', t: 'short_answer', p: 'How does gene flow affect allele frequencies?', a: 'It moves alleles between populations and can reduce differences.', s: 'Gene flow homogenizes populations.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A population has 100 individuals: 25 AA, 50 Aa, 25 aa. Test Hardy-Weinberg.', a: 'p = (50 + 2x25)/200 = 0.5, q = 0.5; expected 25, 50, 25; χ² = 0; population is in equilibrium.', s: 'Calculate allele frequencies and expected counts.' },
            { d: 'medium', t: 'short_answer', p: 'What is the bottleneck effect?', a: 'A sharp population reduction that lowers genetic variation.', s: 'Bottlenecks reduce diversity.' }
          ],
          ['bio-adv-hw-deviation'],
          {
            overview: [
              'Population genetics tracks allele and genotype frequencies.',
              'Hardy-Weinberg provides a null model of no evolution.',
              'Chi-square tests whether a population deviates from equilibrium.'
            ],
            commonMisconceptions: [
              { myth: 'Hardy-Weinberg means evolution is happening.', reality: 'It describes a non-evolving population.' },
              { myth: 'Genetic drift is adaptive.', reality: 'Genetic drift is random, not adaptive.' }
            ],
            labOrDemo: {
              title: 'Hardy-Weinberg Simulation',
              time: '30 min',
              materials: 'Colored beads, cups, data table',
              steps: [
                'Use beads to represent alleles.',
                'Draw pairs to form genotypes.',
                'Calculate allele frequencies.',
                'Compare with Hardy-Weinberg expectations.',
                'Discuss violations.'
              ],
              takeaway: 'Hardy-Weinberg is a null model.'
            }
          }
        ),
        S('Natural Selection Modes, Sexual Selection & Neutral Theory',
          [
            'Directional selection shifts the mean trait value.',
            'Stabilizing selection reduces variation around an intermediate value.',
            'Disruptive selection favors extremes and can split a population.',
            'Sexual selection includes intrasexual competition and intersexual choice.',
            'Relative fitness and neutral mutations help explain molecular clocks.'
          ],
          [
            ['relative fitness', 'The contribution of a genotype to the next generation.'],
            ['directional selection', 'Selection that favors one extreme phenotype.'],
            ['stabilizing selection', 'Selection that favors intermediate phenotypes.'],
            ['disruptive selection', 'Selection that favors extreme phenotypes.'],
            ['sexual dimorphism', 'Differences between sexes.'],
            ['intrasexual selection', 'Competition among same-sex individuals.'],
            ['intersexual selection', 'Mate choice by one sex.'],
            ['adaptive evolution', 'Evolution that increases fitness.'],
            ['neutral variation', 'Genetic variation with no fitness effect.'],
            ['molecular clock', 'Using mutation rates to estimate divergence times.'],
            ['purifying selection', 'Selection that removes harmful mutations.'],
            ['heritability', 'The proportion of phenotypic variation due to genetic differences.']
          ],
          [
            ['Selection Modes', 'directional, stabilizing, disruptive', String.raw`\\text{directional, stabilizing, disruptive}`, 'Different selection patterns.'],
            ['Fitness', 'w = relative reproductive success', String.raw`w = \\text{relative reproductive success}`, 'Fitness is relative.']
          ],
          [
            { title: 'Classify Selection', prompt: 'A drought favors larger beak size and the mean beak size increases. What selection is this?', steps: ['The mean shifts toward one extreme.', 'This is directional selection.'], answer: 'Directional selection' },
            { title: 'Explain Stabilizing Selection', prompt: 'Human birth weight is highest at intermediate values. What selection is this?', steps: ['Extremes have lower survival.', 'Intermediate values are favored.'], answer: 'Stabilizing selection' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which selection favors intermediate phenotypes?', c: ['A) Directional', 'B) Stabilizing', 'C) Disruptive', 'D) Sexual'], a: 'B) Stabilizing', s: 'Stabilizing selection favors the middle.' },
            { d: 'medium', t: 'calculation', p: 'If a population mean beak size is 10 mm and increases by 2 mm, what is the new mean?', a: '12 mm', s: '10 + 2 = 12.' },
            { d: 'medium', t: 'short_answer', p: 'What is sexual dimorphism?', a: 'Differences between males and females of a species.', s: 'Dimorphism can result from sexual selection.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how disruptive selection can lead to speciation.', a: 'Disruptive selection favors extremes; if extremes mate assortatively and gene flow drops, the population can split into two species.', s: 'Selection plus assortative mating.' },
            { d: 'medium', t: 'short_answer', p: 'What is a molecular clock?', a: 'A method using mutation rates to estimate divergence times.', s: 'Clocks estimate evolutionary time.' }
          ],
          ['bio-adv-selection-curves'],
          {
            overview: [
              'Natural selection can be directional, stabilizing, or disruptive.',
              'Sexual selection can produce dimorphism.',
              'Neutral theory and molecular clocks estimate evolutionary time.'
            ],
            commonMisconceptions: [
              { myth: 'Natural selection always favors the strongest.', reality: 'It favors traits that increase reproductive success.' },
              { myth: 'Disruptive selection always creates new species.', reality: 'It can, but only with reduced gene flow.' }
            ],
            labOrDemo: {
              title: 'Selection Curve Model',
              time: '25 min',
              materials: 'Beads, cups, graph paper',
              steps: [
                'Model a trait distribution.',
                'Remove individuals based on selection.',
                'Graph before and after distributions.',
                'Identify selection type.',
                'Explain fitness.'
              ],
              takeaway: 'Selection changes trait distributions.'
            }
          }
        )
      ]),
      C('Speciation, Hybrid Zones & Macroevolution', [
        S('Species Concepts, Isolating Barriers & Speciation',
          [
            'Species concepts include biological, morphological, ecological, and phylogenetic definitions.',
            'Prezygotic barriers prevent mating or fertilization; postzygotic barriers affect hybrids.',
            'Allopatric speciation occurs when populations are separated geographically.',
            'Sympatric speciation occurs without geographic separation.',
            'Hybrid zones can show reinforcement, fusion, or stability.'
          ],
          [
            ['biological species concept', 'Species defined by reproductive isolation.'],
            ['morphological species concept', 'Species defined by physical traits.'],
            ['prezygotic barrier', 'A barrier before fertilization.'],
            ['postzygotic barrier', 'A barrier after fertilization.'],
            ['habitat isolation', 'Species live in different habitats.'],
            ['temporal isolation', 'Species breed at different times.'],
            ['behavioral isolation', 'Different mating behaviors.'],
            ['mechanical isolation', 'Incompatible reproductive structures.'],
            ['gametic isolation', 'Gametes cannot fuse.'],
            ['reduced hybrid viability', 'Hybrids do not survive well.'],
            ['hybrid breakdown', 'Hybrid offspring are weak or sterile.'],
            ['allopatric speciation', 'Speciation with geographic separation.'],
            ['sympatric speciation', 'Speciation without geographic separation.'],
            ['autopolyploid', 'Polyploid from one species.'],
            ['allopolyploid', 'Polyploid from two species.'],
            ['hybrid zone', 'A region where species interbreed.'],
            ['reinforcement', 'Selection strengthens reproductive barriers.']
          ],
          [
            ['Species Formation', 'isolation -> divergence -> reproductive isolation', String.raw`\\text{isolation} \\rightarrow \\text{divergence} \\rightarrow \\text{reproductive isolation}`, 'Speciation process.'],
            ['Hybrid Zone Outcomes', 'reinforcement, fusion, stability', String.raw`\\text{reinforcement, fusion, stability}`, 'Possible hybrid zone outcomes.']
          ],
          [
            { title: 'Classify a Barrier', prompt: 'Two frog species breed in different seasons. What barrier is this?', steps: ['Breeding time differs.', 'This is temporal isolation.'], answer: 'Temporal isolation' },
            { title: 'Compare Speciation Modes', prompt: 'A mountain range splits a population. What speciation mode is this?', steps: ['Geographic separation is present.', 'This is allopatric speciation.'], answer: 'Allopatric speciation' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is a postzygotic barrier?', c: ['A) Habitat isolation', 'B) Temporal isolation', 'C) Hybrid breakdown', 'D) Behavioral isolation'], a: 'C) Hybrid breakdown', s: 'Hybrid breakdown occurs after fertilization.' },
            { d: 'medium', t: 'calculation', p: 'If 20% of matings produce hybrids and only 5% survive, what percent of all matings yield surviving hybrids?', a: '1%', s: '0.20 x 0.05 = 0.01 = 1%.' },
            { d: 'medium', t: 'short_answer', p: 'What is reinforcement?', a: 'Selection that strengthens reproductive barriers.', s: 'Reinforcement reduces hybridization.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how prezygotic and postzygotic barriers maintain species boundaries.', a: 'Prezygotic barriers prevent hybrid formation; postzygotic barriers reduce hybrid fitness; together they limit gene flow.', s: 'Both barrier types reduce gene flow.' },
            { d: 'medium', t: 'short_answer', p: 'What is sympatric speciation?', a: 'Speciation without geographic separation.', s: 'It can involve polyploidy or habitat differentiation.' }
          ],
          ['bio-adv-hybrid-zones'],
          {
            overview: [
              'Species are defined by different concepts and maintained by isolating barriers.',
              'Speciation can be allopatric or sympatric.',
              'Hybrid zones show reinforcement, fusion, or stability.'
            ],
            commonMisconceptions: [
              { myth: 'All species are defined by appearance.', reality: 'The biological species concept uses reproductive isolation.' },
              { myth: 'Hybrids are always sterile.', reality: 'Some hybrids are fertile and can merge species.' }
            ],
            labOrDemo: {
              title: 'Speciation Model',
              time: '25 min',
              materials: 'Beads, cups, paper, markers',
              steps: [
                'Model two populations.',
                'Introduce a geographic barrier.',
                'Allow divergence.',
                'Test hybrid fitness.',
                'Explain speciation outcome.'
              ],
              takeaway: 'Isolation drives speciation.'
            }
          }
        ),
        S('Evo-Devo, Hox Genes & Mass Extinctions',
          [
            'Macroevolution includes patterns above the species level.',
            'Heterochrony changes developmental timing and can produce paedomorphosis.',
            'Hox genes control body plan along the head-to-tail axis.',
            'Exaptation co-opts structures for new functions.',
            'Mass extinctions can trigger adaptive radiations.'
          ],
          [
            ['macroevolution', 'Evolution above the species level.'],
            ['gradualism', 'Slow, steady evolutionary change.'],
            ['punctuated equilibrium', 'Long stability interrupted by rapid change.'],
            ['evo-devo', 'Evolutionary developmental biology.'],
            ['heterochrony', 'Change in developmental timing.'],
            ['paedomorphosis', 'Retention of juvenile traits in adults.'],
            ['homeotic gene', 'A gene that controls body plan.'],
            ['Hox gene', 'A homeotic gene controlling segment identity.'],
            ['exaptation', 'A trait co-opted for a new function.'],
            ['adaptive radiation', 'Rapid diversification into new niches.'],
            ['mass extinction', 'Widespread loss of species.'],
            ['transitional fossil', 'A fossil showing intermediate traits.'],
            ['endosymbiosis', 'Symbiotic origin of organelles.']
          ],
          [
            ['Hox Genes', 'control body plan along head-tail axis', String.raw`\\text{Hox genes control body plan along head-tail axis}`, 'Developmental regulators.'],
            ['Adaptive Radiation', 'rapid diversification after extinction', String.raw`\\text{rapid diversification after extinction}`, 'New niches open.']
          ],
          [
            { title: 'Explain Hox Genes', prompt: 'What happens if a Hox gene is mutated?', steps: ['Body segments can develop the wrong structures.', 'This shows Hox genes control segment identity.'], answer: 'Homeotic transformation' },
            { title: 'Explain Paedomorphosis', prompt: 'Give an example of paedomorphosis.', steps: ['An adult retains juvenile traits.', 'Axolotls retain larval gills as adults.'], answer: 'Axolotl retains gills' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What do Hox genes control?', c: ['A) Blood type', 'B) Body plan', 'C) Cell division', 'D) Photosynthesis'], a: 'B) Body plan', s: 'Hox genes regulate segment identity.' },
            { d: 'medium', t: 'calculation', p: 'If 5% of species survive a mass extinction, how many of 10,000 species survive?', a: '500 species', s: '10,000 x 0.05 = 500.' },
            { d: 'medium', t: 'short_answer', p: 'What is exaptation?', a: 'A trait co-opted for a new function.', s: 'Feathers originally for insulation.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how mass extinctions can lead to adaptive radiation.', a: 'Mass extinctions remove dominant competitors and open niches; surviving lineages diversify to fill them.', s: 'Extinction opens ecological opportunity.' },
            { d: 'medium', t: 'short_answer', p: 'What is punctuated equilibrium?', a: 'Long periods of stability interrupted by rapid change.', s: 'It contrasts with gradualism.' }
          ],
          ['bio-adv-hox-genes'],
          {
            overview: [
              'Macroevolution includes large-scale patterns such as adaptive radiation.',
              'Developmental genes such as Hox genes shape body plans.',
              'Mass extinctions can reset ecosystems and trigger diversification.'
            ],
            commonMisconceptions: [
              { myth: 'Macroevolution is different from microevolution.', reality: 'Macroevolution is the accumulation of microevolutionary changes.' },
              { myth: 'Hox genes are only in insects.', reality: 'Hox genes are widespread in animals.' }
            ],
            labOrDemo: {
              title: 'Hox Gene Model',
              time: '25 min',
              materials: 'Paper strips, markers, beads',
              steps: [
                'Model body segments.',
                'Assign Hox gene expression.',
                'Show mutation effects.',
                'Explain paedomorphosis.',
                'Discuss adaptive radiation.'
              ],
              takeaway: 'Developmental genes shape evolution.'
            }
          }
        )
      ])
    ]
  }
];