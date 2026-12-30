// honors.part4.mjs — Biology [Honors] Units 6–10 (Chapters 11–20, 20 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart4 = [
  {
    title: 'Unit 6: Gene Expression & Biotechnology',
    summary: 'Follow transcription and translation, then explore gene regulation and biotechnology tools.',
    chapters: [
      C('Transcription, RNA Processing & Translation', [
        S('Transcription & Eukaryotic RNA Processing',
          [
            'The central dogma states that information flows from DNA to RNA to protein.',
            'RNA polymerase binds a promoter (often containing a TATA box) and reads the template strand 3 prime to 5 prime, building mRNA 5 prime to 3 prime.',
            'Transcription factors help RNA polymerase bind the promoter in eukaryotes.',
            'Eukaryotic pre-mRNA receives a 5 prime cap and a poly-A tail and has introns removed by the spliceosome, which splices exons together.',
            'Alternative splicing lets one gene produce several different proteins by including different exons.'
          ],
          [
            ['Central Dogma', 'The flow of genetic information from DNA to RNA to protein.'],
            ['transcription', 'The process of making RNA from a DNA template.'],
            ['promoter', 'A DNA sequence where RNA polymerase binds to start transcription.'],
            ['TATA box', 'A common promoter sequence that helps position RNA polymerase.'],
            ['transcription factor', 'A protein that helps RNA polymerase bind the promoter.'],
            ['RNA polymerase', 'The enzyme that builds RNA from a DNA template.'],
            ['template strand', 'The DNA strand read by RNA polymerase.'],
            ['coding strand', 'The DNA strand whose sequence matches the mRNA (with T instead of U).'],
            ['pre-mRNA', 'The first RNA transcript before processing in eukaryotes.'],
            ['5 prime cap', 'A modified guanine added to the 5 prime end of eukaryotic mRNA.'],
            ['poly-A tail', 'A string of adenines added to the 3 prime end of eukaryotic mRNA.'],
            ['intron', 'A non-coding sequence removed from pre-mRNA.'],
            ['exon', 'A coding sequence kept in mature mRNA.'],
            ['spliceosome', 'A complex that removes introns and joins exons.'],
            ['alternative splicing', 'Producing different mRNAs from one gene by splicing exons differently.']
          ],
          [
            ['Transcription Rate', 'mRNA is built 5 prime to 3 prime from a template read 3 prime to 5 prime.', String.raw`\text{template: } 3' \rightarrow 5' \quad \text{mRNA: } 5' \rightarrow 3'`, 'RNA polymerase moves along the template strand in the 3 prime to 5 prime direction.']
          ],
          [
            {
              title: 'Predict Splicing',
              prompt: 'A gene has 4 exons and 3 introns. How many introns are removed to make mature mRNA?',
              steps: ['Each intron is removed by the spliceosome.', '3 introns are removed, leaving 4 exons joined.'],
              answer: '3 introns removed'
            },
            {
              title: 'Compare Strands',
              prompt: 'If the coding strand reads 5 prime ATGCGT 3 prime, what is the mRNA sequence?',
              steps: ['The mRNA matches the coding strand, with U instead of T.', 'Replace T with U: AUGCGU.'],
              answer: 'AUGCGU'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme makes RNA from DNA?', c: ['A) DNA polymerase', 'B) RNA polymerase', 'C) Helicase', 'D) Ligase'], a: 'B) RNA polymerase', s: 'RNA polymerase builds RNA.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which end of mRNA receives the 5 prime cap?', c: ['A) 5 prime end', 'B) 3 prime end', 'C) Both ends', 'D) Neither end'], a: 'A) 5 prime end', s: 'The cap is added to the 5 prime end.' },
            { d: 'medium', t: 'calculation', p: 'A pre-mRNA has 6 exons and 5 introns. How many introns are spliced out?', a: '5 introns', s: 'All 5 introns are removed.' },
            { d: 'medium', t: 'short_answer', p: 'Why does alternative splicing increase protein diversity?', a: 'One gene can produce several mRNAs by including different exons, so more proteins are made.', s: 'Different exon combinations yield different proteins.' },
            { d: 'hard', t: 'short_answer', p: 'Explain the role of the TATA box in transcription.', a: 'It is a promoter sequence that helps position RNA polymerase so transcription starts at the right place.', s: 'The TATA box positions RNA polymerase.' }
          ],
          ['bio-hon-rna-proc'],
          {
            overview: [
              'Transcription copies a gene into RNA. RNA polymerase reads the template strand and builds mRNA in the 5 prime to 3 prime direction.',
              'Eukaryotic pre-mRNA is processed: a 5 prime cap and poly-A tail are added, and introns are spliced out by the spliceosome.',
              'Alternative splicing lets one gene make several proteins, increasing diversity without more genes.'
            ],
            commonMisconceptions: [
              { myth: 'RNA polymerase reads the coding strand.', reality: 'It reads the template strand; the coding strand has the same sequence as the mRNA.' },
              { myth: 'Introns are kept in mature mRNA.', reality: 'Introns are removed; only exons remain in mature mRNA.' }
            ],
            labOrDemo: {
              title: 'Model Splicing',
              time: '25 min',
              materials: 'Colored paper strips, scissors, tape',
              steps: [
                'Make a paper strip with alternating colored (exon) and white (intron) segments.',
                'Cut out the white intron segments.',
                'Tape the colored exon segments together.',
                'Label the 5 prime cap and poly-A tail.',
                'Explain how the final strip is mature mRNA.'
              ],
              takeaway: 'Splicing removes introns and joins exons.'
            }
          }
        ),
        S('Translation, Codon Charts & Mutation Effects',
          [
            'Translation decodes mRNA into protein at the ribosome.',
            'The ribosome has A, P, and E sites; tRNA brings amino acids matching codons via anticodons.',
            'Translation starts at the AUG start codon and ends at a stop codon.',
            'Aminoacyl-tRNA synthetase attaches the correct amino acid to each tRNA.',
            'Mutations can be silent, missense, nonsense, or frameshift, with different effects on the protein.'
          ],
          [
            ['translation', 'The process of making protein from an mRNA template.'],
            ['mRNA', 'Messenger RNA that carries the genetic code from DNA.'],
            ['tRNA', 'Transfer RNA that carries amino acids to the ribosome.'],
            ['rRNA', 'Ribosomal RNA that forms part of the ribosome.'],
            ['codon', 'A three-base sequence in mRNA that specifies an amino acid.'],
            ['anticodon', 'A three-base sequence in tRNA that pairs with a codon.'],
            ['aminoacyl-tRNA synthetase', 'An enzyme that attaches the correct amino acid to a tRNA.'],
            ['start codon (AUG)', 'The codon that starts translation and codes for methionine.'],
            ['stop codon', 'A codon that ends translation (UAA, UAG, UGA).'],
            ['P site', 'The ribosome site holding the growing polypeptide.'],
            ['A site', 'The ribosome site where a new tRNA enters.'],
            ['E site', 'The ribosome site where empty tRNA exits.'],
            ['silent mutation', 'A DNA change that does not change the amino acid.'],
            ['missense mutation', 'A DNA change that substitutes one amino acid.'],
            ['nonsense mutation', 'A DNA change that creates a premature stop codon.'],
            ['frameshift mutation', 'An insertion or deletion that shifts the reading frame.']
          ],
          [
            ['Codon Chart', 'mRNA codon -> amino acid', String.raw`\text{codon} \rightarrow \text{amino acid}`, 'Use a codon chart to translate each three-base codon.']
          ],
          [
            {
              title: 'Translate a Codon',
              prompt: 'Given mRNA codon AUG, what amino acid is added?',
              steps: ['AUG is the start codon.', 'It codes for methionine.'],
              answer: 'Methionine'
            },
            {
              title: 'Classify a Mutation',
              prompt: 'A point mutation changes one amino acid in a protein. What type is it?',
              steps: ['A single amino acid change is a missense mutation.', 'It may or may not affect function.'],
              answer: 'Missense mutation'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which ribosome site holds the growing polypeptide?', c: ['A) A site', 'B) P site', 'C) E site', 'D) S site'], a: 'B) P site', s: 'The P site holds the polypeptide.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which codon starts translation?', c: ['A) UAA', 'B) UAG', 'C) AUG', 'D) UGA'], a: 'C) AUG', s: 'AUG is the start codon.' },
            { d: 'medium', t: 'calculation', p: 'An mRNA has 300 nucleotides. How many codons does it contain?', a: '100 codons', s: '300 / 3 = 100 codons.' },
            { d: 'medium', t: 'short_answer', p: 'What is the effect of a frameshift mutation?', a: 'It shifts the reading frame, changing all amino acids after the mutation.', s: 'The reading frame changes.' },
            { d: 'hard', t: 'short_answer', p: 'Explain why a nonsense mutation often produces a nonfunctional protein.', a: 'It creates a premature stop codon, so translation ends early and the protein is truncated.', s: 'Early stop truncates the protein.' }
          ],
          ['bio-hon-translation'],
          {
            overview: [
              'Translation reads mRNA codons at the ribosome and builds a polypeptide.',
              'tRNA molecules carry amino acids and match codons with anticodons; the A, P, and E sites move tRNA through the ribosome.',
              'Mutations alter DNA and may change the protein; frameshifts are often the most damaging.'
            ],
            commonMisconceptions: [
              { myth: 'tRNA reads DNA directly.', reality: 'tRNA reads mRNA codons at the ribosome.' },
              { myth: 'All mutations change the amino acid sequence.', reality: 'Silent mutations do not change the amino acid.' }
            ],
            labOrDemo: {
              title: 'Codon Wheel Translation',
              time: '30 min',
              materials: 'Codon chart, mRNA strips, amino acid cards',
              steps: [
                'Give students an mRNA sequence.',
                'Use a codon chart to find each amino acid.',
                'Build a polypeptide chain with amino acid cards.',
                'Introduce a point mutation and re-translate.',
                'Compare the two proteins.'
              ],
              takeaway: 'Codon charts translate mRNA into amino acids.'
            }
          }
        )
      ]),
      C('Gene Regulation, Epigenetics & Biotechnology', [
        S('Prokaryotic Operons (lac & trp) & Eukaryotic Epigenetics',
          [
            'An operon is a cluster of genes regulated together in prokaryotes.',
            'The lac operon is inducible: allolactose removes the repressor so genes for lactose metabolism turn on.',
            'The trp operon is repressible: tryptophan activates the repressor to turn genes off.',
            'Epigenetics changes gene expression without changing DNA sequence.',
            'DNA methylation usually turns genes off, while histone acetylation usually turns genes on by loosening chromatin.'
          ],
          [
            ['gene expression', 'The turning on or off of a gene to make a product.'],
            ['operon', 'A group of bacterial genes regulated together.'],
            ['operator', 'A DNA site where a repressor binds.'],
            ['repressor', 'A protein that blocks transcription.'],
            ['inducer', 'A molecule that removes a repressor.'],
            ['allolactose', 'The inducer that turns on the lac operon.'],
            ['lac operon', 'An inducible operon for lactose metabolism.'],
            ['trp operon', 'A repressible operon for tryptophan synthesis.'],
            ['epigenetics', 'Heritable changes in gene expression without DNA sequence change.'],
            ['DNA methylation', 'Adding methyl groups to DNA, usually turning a gene off.'],
            ['histone acetylation', 'Adding acetyl groups to histones, usually turning a gene on.'],
            ['chromatin remodeling', 'Changing how tightly DNA is packed.'],
            ['transcription factor', 'A protein that helps control transcription.'],
            ['Enhancer', 'A DNA sequence that binds activators to help increase transcription of a gene.'],
            ['Activator', 'A protein that binds an enhancer to help turn on transcription.']
          ],
          [],
          [
            {
              title: 'Predict lac Operon State',
              prompt: 'Lactose is present. Is the lac operon on or off?',
              steps: ['Allolactose acts as an inducer.', 'It removes the repressor from the operator.', 'Transcription occurs.'],
              answer: 'On'
            },
            {
              title: 'Predict trp Operon State',
              prompt: 'Tryptophan is abundant. Is the trp operon on or off?',
              steps: ['Tryptophan activates the repressor.', 'The repressor binds the operator.', 'Transcription stops.'],
              answer: 'Off'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which operon is inducible?', c: ['A) trp operon', 'B) lac operon', 'C) Both', 'D) Neither'], a: 'B) lac operon', s: 'The lac operon is inducible.' },
            { d: 'easy', t: 'multiple_choice', p: 'What usually turns a gene off epigenetically?', c: ['A) Histone acetylation', 'B) DNA methylation', 'C) Chromatin loosening', 'D) Transcription factor binding'], a: 'B) DNA methylation', s: 'Methylation usually silences genes.' },
            { d: 'medium', t: 'calculation', p: 'If 60% of cells in a tissue have a methylated promoter, what percent have it unmethylated?', a: '40%', s: '100% - 60% = 40%.' },
            { d: 'medium', t: 'short_answer', p: 'How does histone acetylation turn a gene on?', a: 'It loosens chromatin, making DNA more accessible to transcription machinery.', s: 'Acetylation opens chromatin.' },
            { d: 'hard', t: 'short_answer', p: 'Compare inducible and repressible operons.', a: 'Inducible operons are usually off and turn on when an inducer is present; repressible operons are usually on and turn off when a corepressor is present.', s: 'Inducible: off to on; repressible: on to off.' }
          ],
          ['bio-hon-lac-operon'],
          {
            overview: [
              'Prokaryotes regulate genes in operons, allowing coordinated responses to nutrients.',
              'The lac operon turns on for lactose use; the trp operon turns off when tryptophan is plentiful.',
              'Eukaryotes use epigenetic marks like DNA methylation and histone acetylation to control gene expression.'
            ],
            commonMisconceptions: [
              { myth: 'Epigenetics changes the DNA sequence.', reality: 'Epigenetics changes expression, not the DNA sequence.' },
              { myth: 'The lac operon is always on.', reality: 'It is usually off unless lactose is present.' }
            ],
            labOrDemo: {
              title: 'Model an Operon',
              time: '30 min',
              materials: 'Paper strips, markers, tape',
              steps: [
                'Draw an operon with promoter, operator, and genes.',
                'Use a paper repressor to block the operator.',
                'Add an inducer to remove the repressor.',
                'Show transcription when the operator is free.',
                'Explain repressible operons similarly.'
              ],
              takeaway: 'Operons allow coordinated gene regulation.'
            }
          }
        ),
        S('PCR, Gel Electrophoresis, Recombinant DNA & CRISPR',
          [
            'Restriction enzymes cut DNA at specific sequences, often leaving sticky ends.',
            'DNA ligase joins DNA fragments, creating recombinant DNA in plasmid vectors.',
            'Bacterial transformation introduces plasmids into bacteria.',
            'PCR amplifies DNA by repeating denaturation, annealing, and extension cycles.',
            'Gel electrophoresis separates DNA by size; CRISPR-Cas9 uses guide RNA to edit genes.'
          ],
          [
            ['restriction enzyme', 'An enzyme that cuts DNA at specific sequences.'],
            ['sticky end', 'A short single-stranded overhang left by some restriction enzymes.'],
            ['plasmid', 'A small circular DNA molecule used as a vector.'],
            ['vector', 'A DNA molecule that carries foreign DNA into a cell.'],
            ['DNA ligase', 'An enzyme that joins DNA fragments.'],
            ['recombinant DNA', 'DNA made by combining pieces from different sources.'],
            ['bacterial transformation', 'Taking up foreign DNA, such as a plasmid, by bacteria.'],
            ['PCR (polymerase chain reaction)', 'A method to amplify DNA using repeated temperature cycles.'],
            ['gel electrophoresis', 'A method that separates DNA fragments by size.'],
            ['DNA fingerprint', 'A pattern of DNA bands unique to an individual.'],
            ['CRISPR-Cas9', 'A gene-editing system using guide RNA and Cas9 protein.'],
            ['guide RNA', 'RNA that directs Cas9 to a specific DNA sequence.'],
            ['GMO', 'An organism whose DNA has been altered by genetic engineering.']
          ],
          [
            ['PCR Amplification', 'N = N₀ × 2ⁿ', String.raw`N = N_0 \cdot 2^n`, 'N₀ = starting DNA copies, n = number of PCR cycles']
          ],
          [
            {
              title: 'Design a PCR Cycle',
              prompt: 'List the three steps of one PCR cycle.',
              steps: ['Denature: heat to separate DNA strands.', 'Anneal: cool so primers bind.', 'Extend: DNA polymerase builds new strands.'],
              answer: 'Denature, anneal, extend'
            },
            {
              title: 'Interpret a Gel',
              prompt: 'Smaller DNA fragments travel farther in a gel. Why?',
              steps: ['Smaller fragments move through the gel matrix more easily.', 'They end up closer to the positive electrode.'],
              answer: 'Smaller fragments move faster and farther.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme cuts DNA at specific sequences?', c: ['A) DNA ligase', 'B) Restriction enzyme', 'C) RNA polymerase', 'D) Helicase'], a: 'B) Restriction enzyme', s: 'Restriction enzymes cut DNA.' },
            { d: 'easy', t: 'multiple_choice', p: 'What does gel electrophoresis separate by?', c: ['A) Charge only', 'B) Size', 'C) Color', 'D) Sequence'], a: 'B) Size', s: 'Gels separate DNA by size.' },
            { d: 'medium', t: 'calculation', p: 'PCR doubles DNA each cycle. Starting with 1 copy, how many copies after 4 cycles?', a: '16 copies', s: '2^4 = 16.' },
            { d: 'medium', t: 'short_answer', p: 'Why are sticky ends useful in cloning?', a: 'They allow complementary DNA fragments to pair before ligation.', s: 'Sticky ends aid precise joining.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how CRISPR-Cas9 edits a gene.', a: 'Guide RNA directs Cas9 to a target DNA sequence, where Cas9 cuts; the cell repairs the break, allowing edits.', s: 'Guide RNA targets; Cas9 cuts; repair edits.' }
          ],
          ['bio-hon-gel-electro'],
          {
            overview: [
              'Biotechnology uses enzymes and vectors to manipulate DNA.',
              'PCR amplifies DNA, gel electrophoresis separates it, and CRISPR-Cas9 edits it precisely.',
              'Recombinant DNA technology combines DNA from different sources.'
            ],
            commonMisconceptions: [
              { myth: 'PCR creates new DNA sequences.', reality: 'PCR copies existing sequences.' },
              { myth: 'CRISPR works without a guide.', reality: 'Guide RNA is required to target the DNA.' }
            ],
            labOrDemo: {
              title: 'Gel Electrophoresis Simulation',
              time: '40 min',
              materials: 'Gel box, agarose, buffer, DNA samples, dye',
              steps: [
                'Prepare an agarose gel with wells.',
                'Load DNA samples and a ladder.',
                'Run the gel at constant voltage.',
                'Stain and visualize bands.',
                'Compare band sizes to the ladder.'
              ],
              takeaway: 'Gel electrophoresis separates DNA by size.'
            }
          }
        )
      ])
    ],
  },
  {
    title: 'Unit 7: Evolution & Population Genetics',
    summary: 'Explain natural selection modes and apply Hardy-Weinberg equilibrium.',
    chapters: [
      C('Natural Selection & Hardy-Weinberg Equilibrium', [
        S('Mechanisms of Evolution & Natural Selection Modes',
          [
            'Microevolution is change in allele frequencies within a population; macroevolution is change above the species level.',
            'Natural selection can be directional, stabilizing, or disruptive, changing trait distributions.',
            'Sexual selection favors traits that increase mating success.',
            'Genetic drift randomly changes allele frequencies, especially in small populations.',
            'The bottleneck and founder effects reduce genetic diversity; gene flow increases it.'
          ],
          [
            ['microevolution', 'Change in allele frequencies in a population over time.'],
            ['macroevolution', 'Evolutionary change at or above the species level.'],
            ['natural selection', 'Differential survival and reproduction based on traits.'],
            ['directional selection', 'Selection favoring one extreme phenotype.'],
            ['stabilizing selection', 'Selection favoring intermediate phenotypes.'],
            ['disruptive selection', 'Selection favoring both extremes.'],
            ['sexual selection', 'Selection for traits that improve mating success.'],
            ['genetic drift', 'Random change in allele frequencies.'],
            ['bottleneck effect', 'Loss of diversity when a population shrinks sharply.'],
            ['founder effect', 'Reduced diversity when a new population starts from few individuals.'],
            ['gene flow', 'Movement of alleles between populations.'],
            ['heterozygote advantage', 'Higher fitness for heterozygotes than either homozygote.']
          ],
          [],
          [
            {
              title: 'Identify Selection Mode',
              prompt: 'A population of birds shifts toward larger beaks after a drought. What selection mode?',
              steps: ['One extreme phenotype is favored.', 'This is directional selection.'],
              answer: 'Directional selection'
            },
            {
              title: 'Explain Genetic Drift',
              prompt: 'Why is drift stronger in small populations?',
              steps: ['Random events have larger effects when few individuals are involved.', 'Allele frequencies can change by chance.'],
              answer: 'Small samples amplify random changes.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which selection favors intermediate phenotypes?', c: ['A) Directional', 'B) Stabilizing', 'C) Disruptive', 'D) Sexual'], a: 'B) Stabilizing', s: 'Stabilizing favors the middle.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which reduces genetic diversity in a small group?', c: ['A) Gene flow', 'B) Founder effect', 'C) Mutation', 'D) Selection'], a: 'B) Founder effect', s: 'Founder effect reduces diversity.' },
            { d: 'medium', t: 'calculation', p: 'If a population drops from 1000 to 10 individuals, by what factor did it shrink?', a: '100-fold', s: '1000 / 10 = 100.' },
            { d: 'medium', t: 'short_answer', p: 'How does gene flow affect allele frequencies?', a: 'It introduces new alleles, making populations more similar.', s: 'Gene flow mixes alleles.' },
            { d: 'hard', t: 'short_answer', p: 'Explain heterozygote advantage with an example.', a: 'Heterozygotes have higher fitness; for example, sickle-cell heterozygotes resist malaria.', s: 'Heterozygotes survive better.' }
          ],
          ['bio-hon-selection-modes'],
          {
            overview: [
              'Evolution occurs when allele frequencies change in a population.',
              'Natural selection, genetic drift, gene flow, and mutation are the main mechanisms.',
              'Different selection modes shape trait distributions in different ways.'
            ],
            commonMisconceptions: [
              { myth: 'Evolution happens to individuals.', reality: 'Evolution occurs in populations over generations.' },
              { myth: 'Genetic drift is adaptive.', reality: 'Drift is random and not directed by fitness.' }
            ],
            labOrDemo: {
              title: 'Bean Selection Simulation',
              time: '30 min',
              materials: 'Colored beans, cups, timer',
              steps: [
                'Scatter colored beans on a surface.',
                'Pick beans of one color for 10 seconds.',
                'Count survivors by color.',
                'Repeat for several generations.',
                'Graph color frequencies.'
              ],
              takeaway: 'Selection changes trait frequencies.'
            }
          }
        ),
        S('Hardy-Weinberg Equilibrium & Allele Frequency Math',
          [
            'Hardy-Weinberg equilibrium describes a non-evolving population.',
            'It requires no mutation, random mating, no gene flow, large population size, and no selection.',
            'Allele frequencies p and q sum to 1.',
            'Genotype frequencies are p squared, 2pq, and q squared, summing to 1.',
            'Deviations from expected frequencies indicate evolution is occurring.'
          ],
          [
            ['gene pool', 'All the alleles in a population.'],
            ['allele frequency', 'The proportion of an allele in the gene pool.'],
            ['genotype frequency', 'The proportion of a genotype in the population.'],
            ['Hardy-Weinberg equilibrium', 'A state where allele and genotype frequencies do not change.'],
            ['genetic equilibrium', 'No change in allele frequencies over time.'],
            ['dominant allele (p)', 'The frequency of the dominant allele.'],
            ['recessive allele (q)', 'The frequency of the recessive allele.'],
            ['heterozygous carrier (2pq)', 'The frequency of heterozygotes.'],
            ['non-random mating', 'Mating that is not random with respect to genotype.'],
            ['mutation', 'A change in DNA sequence.'],
            ['natural selection', 'Differential survival and reproduction.']
          ],
          [
            ['Allele Frequencies', 'p + q = 1', String.raw`p + q = 1`, 'p = dominant allele frequency, q = recessive allele frequency.'],
            ['Genotype Frequencies', 'p² + 2pq + q² = 1', String.raw`p^2 + 2pq + q^2 = 1`, 'p² = homozygous dominant, 2pq = heterozygote, q² = homozygous recessive.']
          ],
          [
            {
              title: 'Find q from q²',
              prompt: 'In a population, 16% show the recessive phenotype. Find q and p.',
              steps: ['q² = 0.16, so q = 0.40.', 'p = 1 - 0.40 = 0.60.'],
              answer: 'q = 0.40, p = 0.60'
            },
            {
              title: 'Find Carrier Frequency',
              prompt: 'With p = 0.60 and q = 0.40, find the heterozygote frequency.',
              steps: ['2pq = 2(0.60)(0.40) = 0.48.', '48% are carriers.'],
              answer: '0.48 (48%)'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is p in Hardy-Weinberg?', c: ['A) Recessive allele frequency', 'B) Dominant allele frequency', 'C) Genotype frequency', 'D) Mutation rate'], a: 'B) Dominant allele frequency', s: 'p is the dominant allele frequency.' },
            { d: 'easy', t: 'multiple_choice', p: 'What does 2pq represent?', c: ['A) Homozygous dominant', 'B) Homozygous recessive', 'C) Heterozygote frequency', 'D) Total population'], a: 'C) Heterozygote frequency', s: '2pq is heterozygote frequency.' },
            { d: 'medium', t: 'calculation', p: 'If q = 0.3, what is q²?', a: '0.09', s: '0.3² = 0.09.' },
            { d: 'medium', t: 'short_answer', p: 'List the five conditions for Hardy-Weinberg equilibrium.', a: 'No mutation, random mating, no gene flow, large population, no selection.', s: 'These keep allele frequencies stable.' },
            { d: 'hard', t: 'short_answer', p: 'Why does a small population violate Hardy-Weinberg?', a: 'Genetic drift causes random allele frequency changes.', s: 'Drift is strong in small populations.' }
          ],
          ['bio-hon-hardy-weinberg'],
          {
            overview: [
              'Hardy-Weinberg equilibrium provides a baseline for detecting evolution.',
              'Allele and genotype frequencies follow simple algebraic relationships.',
              'Deviations reveal that evolutionary forces are acting.'
            ],
            commonMisconceptions: [
              { myth: 'Hardy-Weinberg means no evolution ever.', reality: 'It is a null model; real populations usually evolve.' },
              { myth: 'p and q can both be 1.', reality: 'p + q = 1, so they cannot both be 1.' }
            ],
            labOrDemo: {
              title: 'Allele Frequency Beads',
              time: '30 min',
              materials: 'Two colors of beads, cups, calculator',
              steps: [
                'Assign bead colors to alleles.',
                'Draw 50 beads to form a population.',
                'Calculate p and q.',
                'Predict genotype frequencies using p², 2pq, q².',
                'Compare predicted to observed.'
              ],
              takeaway: 'Hardy-Weinberg predicts genotype frequencies.'
            }
          }
        )
      ]),
      C('Evidence for Evolution & Speciation', [
        S('Comparative Anatomy, Molecular Clocks & Biogeography',
          [
            'Homologous structures share a common ancestor; analogous structures arise from convergent evolution.',
            'Vestigial structures are reduced remnants of ancestral features.',
            'Divergent evolution produces different species from a common ancestor; convergent evolution produces similar traits in unrelated species.',
            'Adaptive radiation fills many niches; coevolution links interacting species.',
            'Molecular clocks use amino acid or DNA differences to estimate divergence times.'
          ],
          [
            ['homologous structure', 'A structure shared by related species from a common ancestor.'],
            ['analogous structure', 'A structure with similar function but different origin.'],
            ['vestigial structure', 'A reduced remnant of an ancestral structure.'],
            ['divergent evolution', 'Related species becoming more different over time.'],
            ['convergent evolution', 'Unrelated species developing similar traits.'],
            ['coevolution', 'Two species evolving in response to each other.'],
            ['adaptive radiation', 'Rapid diversification into many niches.'],
            ['biogeography', 'The study of species distribution across geography.'],
            ['embryology', 'The study of early development.'],
            ['molecular clock', 'Using molecular differences to estimate divergence time.'],
            ['transitional fossil', 'A fossil showing intermediate traits between groups.']
          ],
          [],
          [
            {
              title: 'Classify Structures',
              prompt: 'Are bat wings and insect wings homologous or analogous?',
              steps: ['Bats are mammals; insects are arthropods.', 'Their wings evolved independently.', 'They are analogous.'],
              answer: 'Analogous'
            },
            {
              title: 'Use a Molecular Clock',
              prompt: 'Two species differ by 10 amino acids; the clock rate is 2 differences per million years. How long ago did they diverge?',
              steps: ['Divide differences by rate: 10 / 2 = 5.', 'They diverged 5 million years ago.'],
              answer: '5 million years'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which structure indicates common ancestry?', c: ['A) Analogous', 'B) Homologous', 'C) Vestigial', 'D) Convergent'], a: 'B) Homologous', s: 'Homologous structures share ancestry.' },
            { d: 'easy', t: 'multiple_choice', p: 'What is a vestigial structure?', c: ['A) Fully functional', 'B) Reduced remnant', 'C) Newly evolved', 'D) Convergent'], a: 'B) Reduced remnant', s: 'Vestigial means reduced.' },
            { d: 'medium', t: 'calculation', p: 'If two proteins differ by 8 amino acids and the clock is 4 per million years, how many million years diverged?', a: '2 million years', s: '8 / 4 = 2.' },
            { d: 'medium', t: 'short_answer', p: 'How does biogeography support evolution?', a: 'Species distributions match historical geography and continental drift.', s: 'Geography matches evolutionary history.' },
            { d: 'hard', t: 'short_answer', p: 'Distinguish divergent and convergent evolution.', a: 'Divergent: related species become different; convergent: unrelated species become similar.', s: 'Divergent = apart; convergent = together.' }
          ],
          ['bio-hon-molecular-clock'],
          {
            overview: [
              'Evidence for evolution comes from anatomy, fossils, embryology, and molecules.',
              'Homologous, analogous, and vestigial structures reveal evolutionary history.',
              'Molecular clocks estimate divergence times from genetic differences.'
            ],
            commonMisconceptions: [
              { myth: 'Analogous structures share ancestry.', reality: 'Analogous structures have different origins.' },
              { myth: 'Vestigial structures have no function.', reality: 'Some have reduced or new functions.' }
            ],
            labOrDemo: {
              title: 'Compare Forelimbs',
              time: '25 min',
              materials: 'Images of vertebrate forelimbs',
              steps: [
                'Examine forelimb images from human, whale, bat, and horse.',
                'Identify homologous bones.',
                'Note different functions.',
                'Explain common ancestry.',
                'Discuss divergent evolution.'
              ],
              takeaway: 'Homologous structures indicate common ancestry.'
            }
          }
        ),
        S('Reproductive Isolation & Speciation',
          [
            'A species is a group of organisms that can interbreed and produce fertile offspring.',
            'Speciation occurs when populations become reproductively isolated.',
            'Allopatric speciation involves a geographic barrier; sympatric speciation occurs without one.',
            'Prezygotic barriers prevent mating or fertilization; postzygotic barriers act after fertilization.',
            'Gradualism and punctuated equilibrium describe different tempos of evolutionary change.'
          ],
          [
            ['biological species concept', 'A species is organisms that interbreed and produce fertile offspring.'],
            ['speciation', 'The formation of new species.'],
            ['allopatric speciation', 'Speciation due to a geographic barrier.'],
            ['sympatric speciation', 'Speciation without geographic separation.'],
            ['prezygotic barrier', 'A barrier that prevents mating or fertilization.'],
            ['postzygotic barrier', 'A barrier that acts after fertilization.'],
            ['behavioral isolation', 'Differences in mating behaviors prevent mating.'],
            ['temporal isolation', 'Different breeding times prevent mating.'],
            ['geographic isolation', 'Physical separation prevents mating.'],
            ['hybrid breakdown', 'Hybrid offspring have reduced fitness in later generations.'],
            ['gradualism', 'Slow, steady evolutionary change.'],
            ['punctuated equilibrium', 'Long stability interrupted by rapid change.']
          ],
          [],
          [
            {
              title: 'Classify a Barrier',
              prompt: 'Two frog species breed in different seasons. What barrier is this?',
              steps: ['Breeding at different times prevents mating.', 'This is temporal isolation, a prezygotic barrier.'],
              answer: 'Temporal isolation (prezygotic)'
            },
            {
              title: 'Distinguish Speciation Modes',
              prompt: 'A river splits a population into two groups that diverge. What mode?',
              steps: ['A geographic barrier caused the split.', 'This is allopatric speciation.'],
              answer: 'Allopatric speciation'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which speciation requires a geographic barrier?', c: ['A) Sympatric', 'B) Allopatric', 'C) Both', 'D) Neither'], a: 'B) Allopatric', s: 'Allopatric needs geography.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which is a postzygotic barrier?', c: ['A) Temporal isolation', 'B) Behavioral isolation', 'C) Hybrid breakdown', 'D) Gametic isolation'], a: 'C) Hybrid breakdown', s: 'Hybrid breakdown is postzygotic.' },
            { d: 'medium', t: 'calculation', p: 'If 5 of 20 hybrid offspring survive, what percent survive?', a: '25%', s: '5 / 20 = 0.25 = 25%.' },
            { d: 'medium', t: 'short_answer', p: 'Give two examples of prezygotic barriers.', a: 'Temporal isolation and behavioral isolation.', s: 'Prezygotic barriers prevent mating.' },
            { d: 'hard', t: 'short_answer', p: 'Compare gradualism and punctuated equilibrium.', a: 'Gradualism is slow steady change; punctuated equilibrium is long stability with rapid bursts.', s: 'Different tempos of change.' }
          ],
          ['bio-hon-speciation'],
          {
            overview: [
              'Speciation creates new species through reproductive isolation.',
              'Geographic barriers can split populations; sympatric speciation occurs without them.',
              'Prezygotic and postzygotic barriers maintain species boundaries.'
            ],
            commonMisconceptions: [
              { myth: 'All hybrids are sterile.', reality: 'Some hybrids are fertile; breakdown may occur later.' },
              { myth: 'Sympatric speciation requires geography.', reality: 'It occurs in the same area.' }
            ],
            labOrDemo: {
              title: 'Model Geographic Isolation',
              time: '20 min',
              materials: 'Paper, markers, barrier object',
              steps: [
                'Draw a population on paper.',
                'Place a barrier to split it.',
                'Show divergence over time.',
                'Remove the barrier.',
                'Explain reproductive isolation.'
              ],
              takeaway: 'Geographic barriers can drive speciation.'
            }
          }
        )
      ])
    ],
  },
  {
    title: 'Unit 8: Taxonomy, Phylogeny & Microorganisms',
    summary: 'Build cladograms and explore viruses and bacteria.',
    chapters: [
      C('Cladistics & Phylogenetic Trees', [
        S('3 Domains, 6 Kingdoms & Cladogram Construction',
          [
            'Taxonomy names and classifies organisms; binomial nomenclature gives a two-part name.',
            'Systematics studies evolutionary relationships; phylogeny is the evolutionary history of a group.',
            'Cladistics groups organisms by shared derived characters (synapomorphies).',
            'A clade is a monophyletic group including an ancestor and all descendants.',
            'Parsimony favors the tree requiring the fewest evolutionary changes.'
          ],
          [
            ['taxonomy', 'The science of naming and classifying organisms.'],
            ['binomial nomenclature', 'A two-part scientific name (genus + species).'],
            ['systematics', 'The study of evolutionary relationships.'],
            ['phylogeny', 'The evolutionary history of a species or group.'],
            ['cladistics', 'Classifying organisms by shared derived traits.'],
            ['cladogram', 'A branching diagram showing evolutionary relationships.'],
            ['clade', 'An ancestor plus all its descendants.'],
            ['monophyletic group', 'A group containing an ancestor and all descendants.'],
            ['paraphyletic group', 'A group containing an ancestor but not all descendants.'],
            ['synapomorphy', 'A shared derived character used to define a clade.'],
            ['outgroup', 'A distantly related group used for comparison.'],
            ['parsimony', 'Choosing the simplest explanation with fewest changes.'],
            ['Bacteria', 'Prokaryotes with peptidoglycan cell walls.'],
            ['Archaea', 'Prokaryotes often found in extreme environments.'],
            ['Eukarya', 'Organisms with eukaryotic cells.']
          ],
          [],
          [
            {
              title: 'Build a Cladogram',
              prompt: 'Given a character matrix, how do you start a cladogram?',
              steps: ['Identify shared derived characters.', 'Group organisms sharing them.', 'Add the outgroup as the base.'],
              answer: 'Group by synapomorphies with an outgroup base.'
            },
            {
              title: 'Apply Parsimony',
              prompt: 'Two trees explain the data; one needs 3 changes, the other 5. Which is preferred?',
              steps: ['Parsimony favors fewer changes.', 'Choose the 3-change tree.'],
              answer: 'The tree with 3 changes'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a clade?', c: ['A) Ancestor only', 'B) Ancestor plus all descendants', 'C) Unrelated group', 'D) Single species'], a: 'B) Ancestor plus all descendants', s: 'A clade is monophyletic.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which principle favors the simplest tree?', c: ['A) Parsimony', 'B) Homology', 'C) Convergence', 'D) Drift'], a: 'A) Parsimony', s: 'Parsimony favors fewest changes.' },
            { d: 'medium', t: 'calculation', p: 'If a cladogram has 4 taxa, how many branches connect them (minimum)?', a: '3 branches', s: 'n - 1 = 3 for a rooted tree.' },
            { d: 'medium', t: 'short_answer', p: 'Distinguish monophyletic and paraphyletic groups.', a: 'Monophyletic includes all descendants; paraphyletic excludes some.', s: 'Monophyletic is complete.' },
            { d: 'hard', t: 'short_answer', p: 'Why is an outgroup important?', a: 'It helps identify which traits are ancestral vs. derived.', s: 'Outgroup roots the tree.' }
          ],
          ['bio-hon-cladistics'],
          {
            overview: [
              'Taxonomy and systematics organize life by evolutionary relationships.',
              'Cladistics uses shared derived characters to build cladograms.',
              'Parsimony selects the simplest evolutionary tree.'
            ],
            commonMisconceptions: [
              { myth: 'All groups in a cladogram are clades.', reality: 'Only monophyletic groups are clades.' },
              { myth: 'Parsimony means fewest species.', reality: 'It means fewest evolutionary changes.' }
            ],
            labOrDemo: {
              title: 'Build a Cladogram from Traits',
              time: '40 min',
              materials: 'Trait matrix, paper, markers',
              steps: [
                'Provide a character matrix for several species.',
                'Identify shared derived traits.',
                'Draw a cladogram.',
                'Add an outgroup.',
                'Explain synapomorphies on branches.'
              ],
              takeaway: 'Cladograms show evolutionary relationships.'
            }
          }
        ),
        S('Reading Branch Lengths & Molecular Phylogeny',
          [
            'Phylogenetic trees show evolutionary relationships, not necessarily time.',
            'Rooted trees have a common ancestor at the base; unrooted trees show relationships only.',
            'Sister taxa share a recent common ancestor.',
            'Nodes are branching points; a polytomy means unresolved relationships.',
            'Molecular data, such as DNA sequences, can determine evolutionary relatedness.'
          ],
          [
            ['phylogenetic tree', 'A diagram showing evolutionary relationships.'],
            ['rooted tree', 'A tree with a common ancestor at the base.'],
            ['node', 'A branching point representing a common ancestor.'],
            ['branch point', 'A node where lineages split.'],
            ['sister taxa', 'Two groups sharing a recent common ancestor.'],
            ['basal taxon', 'The earliest diverging lineage in a tree.'],
            ['polytomy', 'A node with more than two branches, unresolved.'],
            ['homology', 'Similarity due to shared ancestry.'],
            ['homoplasy', 'Similarity not due to shared ancestry.'],
            ['horizontal gene transfer', 'Transfer of genes between organisms not by reproduction.'],
            ['endosymbiosis', 'One organism living inside another, leading to organelles.']
          ],
          [],
          [
            {
              title: 'Identify Sister Taxa',
              prompt: 'In a tree, two species share the most recent node. What are they?',
              steps: ['They share the most recent common ancestor.', 'They are sister taxa.'],
              answer: 'Sister taxa'
            },
            {
              title: 'Interpret Homoplasy',
              prompt: 'Two species have similar wings but different ancestry. What is this?',
              steps: ['Similarity not from shared ancestry is homoplasy.', 'It can arise from convergence.'],
              answer: 'Homoplasy'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does a node represent?', c: ['A) A single species', 'B) A common ancestor', 'C) An extinction', 'D) A habitat'], a: 'B) A common ancestor', s: 'Nodes are common ancestors.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which tree shows the root (common ancestor)?', c: ['A) Unrooted', 'B) Rooted', 'C) Both', 'D) Neither'], a: 'B) Rooted', s: 'Rooted trees show the root.' },
            { d: 'medium', t: 'calculation', p: 'If 12 of 20 base pairs differ between two sequences, what percent differ?', a: '60%', s: '12 / 20 = 0.60 = 60%.' },
            { d: 'medium', t: 'short_answer', p: 'What is a polytomy?', a: 'A node with more than two branches, meaning unresolved relationships.', s: 'Unresolved branching.' },
            { d: 'hard', t: 'short_answer', p: 'How can horizontal gene transfer complicate phylogeny?', a: 'Genes can move between species, making trees not purely tree-like.', s: 'HGT blurs lineage.' }
          ],
          ['bio-hon-phylo-tree'],
          {
            overview: [
              'Phylogenetic trees visualize evolutionary relationships.',
              'Rooted trees include a common ancestor; sister taxa share recent ancestry.',
              'Molecular data helps resolve relationships.'
            ],
            commonMisconceptions: [
              { myth: 'Branch length always means time.', reality: 'Branch length may represent genetic change, not time.' },
              { myth: 'Trees show a ladder of progress.', reality: 'Trees show branching, not progress.' }
            ],
            labOrDemo: {
              title: 'Read a Phylogenetic Tree',
              time: '20 min',
              materials: 'Printed trees, markers',
              steps: [
                'Identify the root and nodes.',
                'Find sister taxa.',
                'Note any polytomies.',
                'Compare molecular and morphological trees.',
                'Discuss horizontal gene transfer.'
              ],
              takeaway: 'Trees show relationships, not progress.'
            }
          }
        )
      ]),
      C('Viruses, Bacteria & Prokaryotic Diversity', [
        S('Viral Structure & Lytic vs. Lysogenic Cycles',
          [
            'Viruses are acellular, with a capsid and sometimes an envelope.',
            'They require a host cell to replicate.',
            'Bacteriophages infect bacteria.',
            'The lytic cycle destroys the host cell to release new viruses.',
            'The lysogenic cycle integrates viral DNA (prophage) into the host genome, staying dormant.'
          ],
          [
            ['virus', 'An acellular infectious particle.'],
            ['capsid', 'The protein shell of a virus.'],
            ['viral envelope', 'A lipid membrane surrounding some viruses.'],
            ['bacteriophage', 'A virus that infects bacteria.'],
            ['host range', 'The organisms a virus can infect.'],
            ['lytic cycle', 'Viral replication that destroys the host cell.'],
            ['lysogenic cycle', 'Viral DNA integrates and stays dormant.'],
            ['prophage', 'Viral DNA integrated in a bacterial genome.'],
            ['provirus', 'Viral DNA integrated in a eukaryotic genome.'],
            ['retrovirus', 'A virus that uses reverse transcriptase.'],
            ['reverse transcriptase', 'An enzyme that makes DNA from RNA.'],
            ['prion', 'An infectious misfolded protein.']
          ],
          [],
          [
            {
              title: 'Compare Cycles',
              prompt: 'Which viral cycle destroys the host cell?',
              steps: ['The lytic cycle replicates and bursts the cell.', 'The lysogenic cycle stays dormant.'],
              answer: 'Lytic cycle'
            },
            {
              title: 'Explain Lysogeny',
              prompt: 'What is a prophage?',
              steps: ['It is viral DNA integrated into the host genome.', 'It can later switch to the lytic cycle.'],
              answer: 'Integrated viral DNA'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the capsid?', c: ['A) Lipid membrane', 'B) Protein shell', 'C) DNA core', 'D) Host receptor'], a: 'B) Protein shell', s: 'The capsid is protein.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which cycle integrates viral DNA?', c: ['A) Lytic', 'B) Lysogenic', 'C) Both', 'D) Neither'], a: 'B) Lysogenic', s: 'Lysogenic integrates DNA.' },
            { d: 'medium', t: 'calculation', p: 'If 1 in 1000 bacteria is infected, what percent are infected?', a: '0.1%', s: '1 / 1000 = 0.001 = 0.1%.' },
            { d: 'medium', t: 'short_answer', p: 'How do retroviruses replicate?', a: 'They use reverse transcriptase to make DNA from RNA.', s: 'RNA -> DNA -> integration.' },
            { d: 'hard', t: 'short_answer', p: 'Why are viruses not considered alive?', a: 'They cannot reproduce or metabolize outside a host cell.', s: 'They need a host.' }
          ],
          ['bio-hon-viral-cycles'],
          {
            overview: [
              'Viruses are acellular particles that require host cells to replicate.',
              'They may have a capsid and sometimes an envelope.',
              'Lytic and lysogenic cycles differ in host cell fate.'
            ],
            commonMisconceptions: [
              { myth: 'Viruses are cells.', reality: 'Viruses are acellular.' },
              { myth: 'All viruses destroy host cells immediately.', reality: 'Lysogenic viruses can remain dormant.' }
            ],
            labOrDemo: {
              title: 'Model a Bacteriophage',
              time: '25 min',
              materials: 'Paper, markers, tape',
              steps: [
                'Draw a phage with a capsid and tail.',
                'Show attachment to a bacterium.',
                'Model DNA injection.',
                'Show lytic burst vs. lysogenic integration.',
                'Explain host cell fate.'
              ],
              takeaway: 'Phages can be lytic or lysogenic.'
            }
          }
        ),
        S('Bacterial Genetics & Antibiotic Resistance',
          [
            'Bacteria have peptidoglycan cell walls; Gram-positive and Gram-negative differ in wall thickness.',
            'Bacteria reproduce by binary fission and can form endospores.',
            'Genetic exchange occurs by transformation, transduction, and conjugation.',
            'Conjugation uses an F plasmid and a pilus.',
            'Antibiotic resistance evolves by natural selection and spreads via gene transfer.'
          ],
          [
            ['peptidoglycan', 'A polymer forming bacterial cell walls.'],
            ['Gram-positive', 'Bacteria with thick peptidoglycan walls.'],
            ['Gram-negative', 'Bacteria with thin peptidoglycan walls and an outer membrane.'],
            ['binary fission', 'Asexual reproduction in bacteria.'],
            ['endospore', 'A resistant dormant structure formed by some bacteria.'],
            ['transformation', 'Uptake of free DNA by a bacterium.'],
            ['transduction', 'Transfer of DNA by a bacteriophage.'],
            ['conjugation', 'Direct transfer of DNA between bacteria via a pilus.'],
            ['F plasmid', 'A plasmid that enables conjugation.'],
            ['pilus', 'A protein tube for DNA transfer.'],
            ['antibiotic resistance', 'The ability of bacteria to survive antibiotics.'],
            ['biofilm', 'A community of bacteria attached to a surface.']
          ],
          [],
          [
            {
              title: 'Compare Transfer Methods',
              prompt: 'Which bacterial gene transfer uses a virus?',
              steps: ['Transduction uses a bacteriophage.', 'Transformation uses free DNA; conjugation uses a pilus.'],
              answer: 'Transduction'
            },
            {
              title: 'Explain Resistance',
              prompt: 'How does antibiotic use select for resistance?',
              steps: ['Antibiotics kill susceptible bacteria.', 'Resistant survivors reproduce.', 'Resistance spreads.'],
              answer: 'Natural selection favors resistant bacteria.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which bacteria have thick peptidoglycan walls?', c: ['A) Gram-negative', 'B) Gram-positive', 'C) Both', 'D) Neither'], a: 'B) Gram-positive', s: 'Gram-positive have thick walls.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which process uses a pilus?', c: ['A) Transformation', 'B) Transduction', 'C) Conjugation', 'D) Binary fission'], a: 'C) Conjugation', s: 'Conjugation uses a pilus.' },
            { d: 'medium', t: 'calculation', p: 'If a population of 1000 bacteria has 5% resistant, how many are resistant?', a: '50 bacteria', s: '1000 × 0.05 = 50.' },
            { d: 'medium', t: 'short_answer', p: 'What is an endospore?', a: 'A resistant dormant structure that survives harsh conditions.', s: 'Endospores resist heat and chemicals.' },
            { d: 'hard', t: 'short_answer', p: 'How do biofilms increase antibiotic resistance?', a: 'They protect bacteria and limit antibiotic penetration.', s: 'Biofilms shield bacteria.' }
          ],
          ['bio-hon-resistance'],
          {
            overview: [
              'Bacteria are prokaryotes with peptidoglycan walls.',
              'They exchange genes through transformation, transduction, and conjugation.',
              'Antibiotic resistance is a major public health concern.'
            ],
            commonMisconceptions: [
              { myth: 'Antibiotics kill viruses.', reality: 'Antibiotics target bacteria, not viruses.' },
              { myth: 'Resistance arises because bacteria need it.', reality: 'Resistance arises by random mutation and selection.' }
            ],
            labOrDemo: {
              title: 'Model Conjugation',
              time: '20 min',
              materials: 'Two bacterial colony models, string',
              steps: [
                'Represent two bacterial cells.',
                'Show an F plasmid in one cell.',
                'Draw a pilus connecting them.',
                'Transfer the plasmid.',
                'Explain antibiotic resistance spread.'
              ],
              takeaway: 'Conjugation spreads resistance genes.'
            }
          }
        )
      ])
    ],
  },
  {
    title: 'Unit 9: Ecology & Population Dynamics',
    summary: 'Analyze community interactions, energy flow, and population growth.',
    chapters: [
      C('Community Ecology & Energy Flow', [
        S('Interspecific Interactions, Niches & Succession',
          [
            'A niche is an organism\'s role and habitat; the fundamental niche is potential, the realized niche is actual.',
            'Competitive exclusion says two species cannot occupy the same niche indefinitely.',
            'Resource partitioning reduces competition.',
            'Keystone species have disproportionate effects on communities.',
            'Primary succession starts on bare rock; secondary succession follows a disturbance.'
          ],
          [
            ['community', 'All the populations living in an area.'],
            ['fundamental niche', 'The full range of conditions a species could use.'],
            ['realized niche', 'The actual conditions a species uses.'],
            ['competitive exclusion principle', 'Two species cannot share the same niche indefinitely.'],
            ['resource partitioning', 'Dividing resources to reduce competition.'],
            ['keystone species', 'A species with a large effect relative to its abundance.'],
            ['trophic cascade', 'Effects rippling through food webs.'],
            ['Batesian mimicry', 'A harmless species mimics a harmful one.'],
            ['Mullerian mimicry', 'Harmful species share warning signals.'],
            ['primary succession', 'Succession starting on bare rock.'],
            ['secondary succession', 'Succession after a disturbance.'],
            ['pioneer species', 'The first species to colonize an area.'],
            ['climax community', 'A stable final community.']
          ],
          [],
          [
            {
              title: 'Predict Competitive Exclusion',
              prompt: 'Two species need identical resources. What happens?',
              steps: ['They compete intensely.', 'One may exclude the other.'],
              answer: 'Competitive exclusion likely'
            },
            {
              title: 'Distinguish Succession',
              prompt: 'A forest regrows after a fire. What type of succession?',
              steps: ['Soil remains.', 'This is secondary succession.'],
              answer: 'Secondary succession'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which niche is the actual one?', c: ['A) Fundamental', 'B) Realized', 'C) Both', 'D) Neither'], a: 'B) Realized', s: 'Realized is actual.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which succession starts on bare rock?', c: ['A) Primary', 'B) Secondary', 'C) Both', 'D) Neither'], a: 'A) Primary', s: 'Primary starts on bare rock.' },
            { d: 'medium', t: 'calculation', p: 'If 3 of 12 species are keystone, what percent are keystone?', a: '25%', s: '3 / 12 = 0.25 = 25%.' },
            { d: 'medium', t: 'short_answer', p: 'How does resource partitioning reduce competition?', a: 'Species use different resources or habitats.', s: 'Partitioning divides resources.' },
            { d: 'hard', t: 'short_answer', p: 'Explain a trophic cascade.', a: 'Changes at one trophic level affect others throughout the food web.', s: 'Effects ripple through levels.' }
          ],
          ['bio-hon-succession'],
          {
            overview: [
              'Communities include interacting populations.',
              'Niches and competition shape species distributions.',
              'Succession changes communities over time.'
            ],
            commonMisconceptions: [
              { myth: 'The fundamental niche is always realized.', reality: 'Competition and other factors shrink it.' },
              { myth: 'Primary and secondary succession are the same.', reality: 'They differ in starting conditions.' }
            ],
            labOrDemo: {
              title: 'Model Succession',
              time: '30 min',
              materials: 'Paper, markers, timeline',
              stages: ['Draw bare rock.', 'Add lichens.', 'Add grasses.', 'Add shrubs.', 'Add forest.'],
              takeaway: 'Succession progresses through stages.'
            }
          }
        ),
        S('Primary Productivity, Trophic Pyramids & Biodiversity',
          [
            'Gross primary productivity (GPP) is total energy captured by producers.',
            'Net primary productivity (NPP) is GPP minus plant respiration.',
            'Only about 10% of energy transfers between trophic levels.',
            'Biomagnification concentrates toxins up the food chain.',
            'Simpson\'s Diversity Index measures species richness and evenness.'
          ],
          [
            ['gross primary productivity (GPP)', 'Total energy captured by producers.'],
            ['net primary productivity (NPP)', 'Energy available to consumers after plant respiration.'],
            ['biomass', 'The total mass of organisms in an area.'],
            ['trophic level', 'A feeding position in a food chain.'],
            ['ecological efficiency', 'The fraction of energy transferred between levels.'],
            ['10% rule', 'About 10% of energy passes to the next trophic level.'],
            ['biological magnification', 'Increasing toxin concentration up the food chain.'],
            ['species richness', 'The number of different species.'],
            ['relative abundance', 'The proportion of each species.'],
            ['Simpson\'s Diversity Index', 'A measure of diversity using species proportions.']
          ],
          [
            ['Net Primary Productivity', 'NPP = GPP - R', String.raw`\text{NPP} = \text{GPP} - R`, 'R = plant cellular respiration.'],
            ['Simpson\'s Diversity Index', 'D = 1 - Σ(n/N)²', String.raw`D = 1 - \sum \left(\dfrac{n}{N}\right)^2`, 'n = individuals of a species, N = total individuals.'],
            ['10% Energy Transfer Rule', 'Eₙ₊₁ = 0.10 × Eₙ', String.raw`E_{n+1} = 0.10 \times E_n`, 'Eₙ = energy at trophic level n']
          ],
          [
            {
              title: 'Calculate NPP',
              prompt: 'GPP is 1000 kcal/m²/yr and plant respiration is 400. Find NPP.',
              steps: ['NPP = GPP - R.', 'NPP = 1000 - 400 = 600 kcal/m²/yr.'],
              answer: '600 kcal/m²/yr'
            },
            {
              title: 'Calculate Simpson\'s D',
              prompt: 'A community has 2 species, each 50% of 100 individuals. Find D.',
              steps: ['Each n/N = 0.5.', 'Σ(n/N)² = 0.25 + 0.25 = 0.5.', 'D = 1 - 0.5 = 0.5.'],
              answer: '0.5'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is NPP?', c: ['A) Total energy captured', 'B) Energy after plant respiration', 'C) Energy at top level', 'D) Energy lost as heat'], a: 'B) Energy after plant respiration', s: 'NPP is GPP minus respiration.' },
            { d: 'easy', t: 'multiple_choice', p: 'About what percent of energy transfers between levels?', c: ['A) 1%', 'B) 10%', 'C) 50%', 'D) 90%'], a: 'B) 10%', s: 'About 10% transfers.' },
            { d: 'medium', t: 'calculation', p: 'If GPP is 800 and R is 300, find NPP.', a: '500', s: '800 - 300 = 500.' },
            { d: 'medium', t: 'short_answer', p: 'What is biomagnification?', a: 'Toxins increase in concentration up the food chain.', s: 'Toxins concentrate upward.' },
            { d: 'hard', t: 'short_answer', p: 'Why does higher diversity increase Simpson\'s D?', a: 'More even species proportions lower the sum of squared fractions.', s: 'Evenness raises D.' }
          ],
          ['bio-hon-simpson'],
          {
            overview: [
              'Energy flows through ecosystems from producers to consumers.',
              'Only a fraction of energy transfers between levels.',
              'Biodiversity can be measured quantitatively.'
            ],
            commonMisconceptions: [
              { myth: 'All energy is passed up the food chain.', reality: 'Most energy is lost as heat.' },
              { myth: 'Species richness equals diversity.', reality: 'Diversity includes evenness.' }
            ],
            labOrDemo: {
              title: 'Build a Trophic Pyramid',
              time: '30 min',
              materials: 'Energy values, paper, markers',
              steps: [
                'Start with 1000 kcal at producers.',
                'Calculate 10% for primary consumers.',
                'Calculate 10% for secondary consumers.',
                'Draw the pyramid.',
                'Discuss energy loss.'
              ],
              takeaway: 'Energy decreases up the pyramid.'
            }
          }
        )
      ]),
      C('Population Ecology, Cycles & Conservation', [
        S('Population Growth Models & Survivorship Curves',
          [
            'Population density and dispersion describe how individuals are distributed.',
            'Exponential growth occurs when resources are unlimited.',
            'Logistic growth slows as the population approaches carrying capacity.',
            'r-selected species grow fast with many offspring; K-selected species grow slowly with few offspring.',
            'Survivorship curves show survival patterns over age.'
          ],
          [
            ['population density', 'Number of individuals per unit area.'],
            ['dispersion', 'The spatial pattern of individuals.'],
            ['exponential growth', 'Rapid growth without resource limits.'],
            ['logistic growth', 'Growth that slows near carrying capacity.'],
            ['carrying capacity (K)', 'The maximum sustainable population.'],
            ['intrinsic growth rate (r)', 'The per capita growth rate under ideal conditions.'],
            ['density-dependent factor', 'A factor whose effect changes with density.'],
            ['density-independent factor', 'A factor affecting population regardless of density.'],
            ['r-selected', 'Species with high growth and many offspring.'],
            ['K-selected', 'Species with low growth and few offspring.'],
            ['survivorship curve', 'A graph of survival by age.'],
            ['mark-recapture', 'A method to estimate population size.']
          ],
          [
            ['Exponential Growth', 'ΔN/Δt = r_max N', String.raw`\dfrac{\Delta N}{\Delta t} = r_{\max} N`, 'r_max = intrinsic growth rate, N = population size.'],
            ['Logistic Growth', 'ΔN/Δt = r_max N ((K-N)/K)', String.raw`\dfrac{\Delta N}{\Delta t} = r_{\max} N \left(\dfrac{K - N}{K}\right)`, 'K = carrying capacity.'],
            ['Lincoln-Petersen', 'N = (M × n) / m', String.raw`N = \dfrac{M \times n}{m}`, 'M = marked, n = captured, m = marked recaptures.']
          ],
          [
            {
              title: 'Estimate Population',
              prompt: 'Mark 30 fish, recapture 40, and find 10 marked. Estimate population.',
              steps: ['N = (M × n) / m.', 'N = (30 × 40) / 10 = 120.'],
              answer: '120 fish'
            },
            {
              title: 'Exponential Growth',
              prompt: 'If r = 0.2 and N = 50, find ΔN/Δt.',
              steps: ['ΔN/Δt = rN.', '0.2 × 50 = 10.'],
              answer: '10 individuals per time'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which growth has a carrying capacity?', c: ['A) Exponential', 'B) Logistic', 'C) Both', 'D) Neither'], a: 'B) Logistic', s: 'Logistic growth has K.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which species are r-selected?', c: ['A) Elephants', 'B) Mice', 'C) Whales', 'D) Humans'], a: 'B) Mice', s: 'Mice are r-selected.' },
            { d: 'medium', t: 'calculation', p: 'If M = 20, n = 30, m = 6, estimate N.', a: '100', s: '(20 × 30) / 6 = 100.' },
            { d: 'medium', t: 'short_answer', p: 'What is a density-dependent factor?', a: 'A factor whose effect changes with population density.', s: 'Density-dependent varies with density.' },
            { d: 'hard', t: 'short_answer', p: 'Describe Type III survivorship.', a: 'High mortality early, with few surviving to old age.', s: 'Type III = high early death.' }
          ],
          ['bio-hon-survivorship'],
          {
            overview: [
              'Populations change in size based on births, deaths, and movement.',
              'Growth models describe population change over time.',
              'Survivorship curves reveal life history strategies.'
            ],
            commonMisconceptions: [
              { myth: 'Exponential growth continues forever.', reality: 'Resources limit growth, leading to logistic growth.' },
              { myth: 'r-selected means weak.', reality: 'r-selected species are highly successful in unstable environments.' }
            ],
            labOrDemo: {
              title: 'Simulate Population Growth',
              time: '30 min',
              materials: 'Calculator, data table',
              steps: [
                'Start with N = 10, r = 0.5.',
                'Calculate growth for 5 time steps (exponential).',
                'Repeat with K = 100 (logistic).',
                'Graph both curves.',
                'Compare shapes.'
              ],
              takeaway: 'Exponential and logistic curves differ.'
            }
          }
        ),
        S('Biogeochemical Cycles & Anthropogenic Impact',
          [
            'Biogeochemical cycles move elements through living and nonliving systems.',
            'The nitrogen cycle includes fixation, nitrification, assimilation, ammonification, and denitrification.',
            'The carbon and phosphorus cycles are also essential.',
            'Human activities cause eutrophication, ocean acidification, and habitat fragmentation.',
            'Invasive species reduce biodiversity.'
          ],
          [
            ['nitrogen fixation', 'Converting N2 to ammonia.'],
            ['nitrification', 'Converting ammonia to nitrite and nitrate.'],
            ['assimilation', 'Incorporating nitrogen into organic compounds.'],
            ['ammonification', 'Converting organic nitrogen to ammonia.'],
            ['denitrification', 'Converting nitrate back to N2.'],
            ['eutrophication', 'Excess nutrients causing algal blooms.'],
            ['hypoxic dead zone', 'An area with very low oxygen.'],
            ['ocean acidification', 'Decreasing ocean pH from CO2.'],
            ['greenhouse gas', 'A gas that traps heat.'],
            ['habitat fragmentation', 'Breaking habitats into small pieces.'],
            ['invasive species', 'A non-native species that causes harm.'],
            ['biodiversity hotspot', 'A region with high biodiversity under threat.']
          ],
          [],
          [
            {
              title: 'Trace Nitrogen',
              prompt: 'List the steps of the nitrogen cycle in order.',
              steps: ['Nitrogen fixation: N2 to ammonia.', 'Nitrification: ammonia to nitrate.', 'Assimilation: into organisms.', 'Ammonification: back to ammonia.', 'Denitrification: nitrate to N2.'],
              answer: 'Fixation, nitrification, assimilation, ammonification, denitrification'
            },
            {
              title: 'Explain Eutrophication',
              prompt: 'How does fertilizer runoff cause dead zones?',
              steps: ['Excess nutrients cause algal blooms.', 'Decomposition uses oxygen.', 'Hypoxia kills aquatic life.'],
              answer: 'Algal blooms deplete oxygen.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process converts N2 to ammonia?', c: ['A) Nitrification', 'B) Nitrogen fixation', 'C) Denitrification', 'D) Ammonification'], a: 'B) Nitrogen fixation', s: 'Fixation makes ammonia.' },
            { d: 'easy', t: 'multiple_choice', p: 'What causes ocean acidification?', c: ['A) Nitrogen', 'B) Phosphorus', 'C) CO2', 'D) Oxygen'], a: 'C) CO2', s: 'CO2 lowers ocean pH.' },
            { d: 'medium', t: 'calculation', p: 'If a lake has 4 ppm phosphate and the threshold is 0.1 ppm, how many times over is it?', a: '40 times', s: '4 / 0.1 = 40.' },
            { d: 'medium', t: 'short_answer', p: 'What is a hypoxic dead zone?', a: 'An area with very low oxygen that cannot support most life.', s: 'Low oxygen kills life.' },
            { d: 'hard', t: 'short_answer', p: 'How does habitat fragmentation affect species?', a: 'It isolates populations and reduces genetic diversity.', s: 'Fragmentation isolates populations.' }
          ],
          ['bio-hon-nitrogen-cycle'],
          {
            overview: [
              'Biogeochemical cycles recycle elements essential for life.',
              'The nitrogen cycle transforms nitrogen into usable forms.',
              'Human activities disrupt these cycles.'
            ],
            commonMisconceptions: [
              { myth: 'The nitrogen cycle only involves plants.', reality: 'Bacteria drive key steps.' },
              { myth: 'Ocean acidification is unrelated to CO2.', reality: 'CO2 dissolves and lowers pH.' }
            ],
            labOrDemo: {
              title: 'Model the Nitrogen Cycle',
              time: '30 min',
              materials: 'Cards, arrows, board',
              steps: [
                'Label nitrogen reservoirs.',
                'Draw arrows for each process.',
                'Add bacteria at key steps.',
                'Show human impact.',
                'Explain eutrophication.'
              ],
              takeaway: 'Bacteria drive the nitrogen cycle.'
            }
          }
        )
      ])
    ],
  },
  {
    title: 'Unit 10: Animal Physiology & Homeostasis',
    summary: 'Integrate nervous, circulatory, respiratory, endocrine, and immune systems.',
    chapters: [
      C('Nervous, Circulatory & Respiratory Integration', [
        S('Neurons, Action Potentials & Synaptic Transmission',
          [
            'Neurons have a resting potential of about -70 mV.',
            'A stimulus must reach threshold to trigger an action potential.',
            'Depolarization occurs when Na+ enters; repolarization when K+ leaves.',
            'The refractory period prevents backward propagation.',
            'Myelin sheaths allow saltatory conduction; synapses use neurotransmitters.'
          ],
          [
            ['resting potential', 'The electrical charge of a neuron at rest (-70 mV).'],
            ['action potential', 'A rapid change in membrane potential.'],
            ['threshold potential', 'The membrane potential that triggers an action potential.'],
            ['depolarization', 'Na+ influx making the membrane less negative.'],
            ['repolarization', 'K+ efflux restoring negative charge.'],
            ['hyperpolarization', 'The membrane becomes more negative than resting.'],
            ['refractory period', 'A brief time when the neuron cannot fire again.'],
            ['voltage-gated ion channel', 'A channel that opens with voltage change.'],
            ['sodium-potassium pump', 'An ATP-driven pump maintaining ion gradients.'],
            ['myelin sheath', 'Fatty insulation around axons.'],
            ['node of Ranvier', 'Gaps in the myelin sheath.'],
            ['saltatory conduction', 'Jumping of action potentials between nodes.'],
            ['synapse', 'The junction between two neurons.'],
            ['neurotransmitter', 'A chemical messenger across a synapse.']
          ],
          [
            ['Resting Potential', 'Resting potential ≈ -70 mV', String.raw`\text{resting potential} \approx -70\,\text{mV}`, 'Maintained by the sodium-potassium pump.']
          ],
          [
            {
              title: 'Describe an Action Potential',
              prompt: 'What happens during depolarization?',
              steps: ['Voltage-gated Na+ channels open.', 'Na+ rushes in.', 'The membrane potential rises.'],
              answer: 'Na+ influx raises membrane potential.'
            },
            {
              title: 'Explain Saltatory Conduction',
              prompt: 'Why does myelin speed up conduction?',
              steps: ['Myelin insulates the axon.', 'Action potentials jump between nodes of Ranvier.'],
              answer: 'Myelin allows jumping between nodes.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the resting potential?', c: ['A) -55 mV', 'B) -70 mV', 'C) +30 mV', 'D) 0 mV'], a: 'B) -70 mV', s: 'Resting potential is -70 mV.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which ion enters during depolarization?', c: ['A) K+', 'B) Na+', 'C) Ca2+', 'D) Cl-'], a: 'B) Na+', s: 'Na+ enters during depolarization.' },
            { d: 'medium', t: 'calculation', p: 'If resting potential is -70 mV and threshold is -55 mV, how much must the membrane rise?', a: '15 mV', s: '-55 - (-70) = 15 mV.' },
            { d: 'medium', t: 'short_answer', p: 'What is the refractory period?', a: 'A brief time when the neuron cannot fire again.', s: 'Refractory prevents immediate refiring.' },
            { d: 'hard', t: 'short_answer', p: 'Explain hyperpolarization.', a: 'The membrane becomes more negative than resting potential due to K+ efflux.', s: 'K+ leaves, overshooting rest.' }
          ],
          ['bio-hon-action-potential'],
          {
            overview: [
              'Neurons transmit electrical signals called action potentials.',
              'Ion movements change membrane potential.',
              'Myelin and synapses ensure fast, directed signaling.'
            ],
            commonMisconceptions: [
              { myth: 'Action potentials vary in size.', reality: 'They are all-or-none.' },
              { myth: 'Myelin generates action potentials.', reality: 'Myelin speeds conduction; axons generate potentials.' }
            ],
            labOrDemo: {
              title: 'Model an Action Potential',
              time: '25 min',
              materials: 'Graph paper, markers',
              steps: [
                'Draw resting potential at -70 mV.',
                'Show threshold at -55 mV.',
                'Draw depolarization to +30 mV.',
                'Show repolarization and hyperpolarization.',
                'Label the refractory period.'
              ],
              takeaway: 'Action potentials follow a fixed pattern.'
            }
          }
        ),
        S('Cardiac Cycle, Gas Exchange & Bohr Shift',
          [
            'The SA node (pacemaker) initiates the heartbeat.',
            'The AV node delays the signal between atria and ventricles.',
            'Systole is contraction; diastole is relaxation.',
            'Double-loop circulation separates pulmonary and systemic circuits.',
            'Gas exchange occurs in alveoli; the Bohr shift releases oxygen where CO2 is high.'
          ],
          [
            ['SA node (pacemaker)', 'The heart\'s natural pacemaker.'],
            ['AV node', 'The node that delays the signal to the ventricles.'],
            ['systole', 'Contraction of the heart.'],
            ['diastole', 'Relaxation of the heart.'],
            ['atrium', 'Upper heart chamber receiving blood.'],
            ['ventricle', 'Lower heart chamber pumping blood.'],
            ['pulmonary circuit', 'Blood flow between heart and lungs.'],
            ['systemic circuit', 'Blood flow between heart and body.'],
            ['capillary', 'Tiny vessel for exchange.'],
            ['hemoglobin', 'Protein that carries oxygen in blood.'],
            ['alveoli', 'Air sacs in lungs for gas exchange.'],
            ['partial pressure', 'The pressure of one gas in a mixture.'],
            ['Bohr shift', 'Reduced hemoglobin oxygen affinity at low pH/high CO2.'],
            ['negative feedback', 'A response that reduces a stimulus.'],
            ['Stroke volume', 'The amount of blood pumped by one ventricle in one heartbeat.'],
            ['Cardiac output', 'The volume of blood pumped by the heart per minute; heart rate times stroke volume.'],
            ['Red blood cell', 'A blood cell that carries oxygen using the protein hemoglobin.']
          ],
          [
            ['Cardiac Output', 'CO = HR × SV', String.raw`CO = HR \times SV`, 'HR = heart rate (beats/min), SV = stroke volume (mL/beat)']
          ],
          [
            {
              title: 'Trace Blood Flow',
              prompt: 'List the path of blood through the heart and lungs.',
              steps: ['Start at the right atrium.', 'Blood goes to the right ventricle, then lungs, then left atrium, then left ventricle, then body.'],
              answer: 'Right side to lungs, left side to body'
            },
            {
              title: 'Explain the Bohr Shift',
              prompt: 'Why does hemoglobin release oxygen in active tissues?',
              steps: ['Active tissues have high CO2 and low pH.', 'The Bohr shift reduces oxygen affinity.', 'Oxygen is released.'],
              answer: 'Low pH/high CO2 triggers oxygen release.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which node is the pacemaker?', c: ['A) AV node', 'B) SA node', 'C) Both', 'D) Neither'], a: 'B) SA node', s: 'The SA node is the pacemaker.' },
            { d: 'easy', t: 'multiple_choice', p: 'What is systole?', c: ['A) Relaxation', 'B) Contraction', 'C) Filling', 'D) Resting'], a: 'B) Contraction', s: 'Systole is contraction.' },
            { d: 'medium', t: 'calculation', p: 'If heart rate is 70 bpm and stroke volume is 70 mL, find cardiac output.', a: '4900 mL/min', s: '70 × 70 = 4900 mL/min.' },
            { d: 'medium', t: 'short_answer', p: 'What is the function of the AV node?', a: 'It delays the signal so atria contract before ventricles.', s: 'AV node delays.' },
            { d: 'hard', t: 'short_answer', p: 'How do alveoli maximize gas exchange?', a: 'They have large surface area and thin walls.', s: 'Large area, thin walls.' }
          ],
          ['bio-hon-alveoli'],
          {
            overview: [
              'The heart pumps blood through pulmonary and systemic circuits.',
              'The SA and AV nodes coordinate the cardiac cycle.',
              'Gas exchange in alveoli and the Bohr shift deliver oxygen.'
            ],
            commonMisconceptions: [
              { myth: 'The AV node starts the heartbeat.', reality: 'The SA node is the pacemaker.' },
              { myth: 'Oxygen binds hemoglobin equally everywhere.', reality: 'The Bohr shift releases it where needed.' }
            ],
            labOrDemo: {
              title: 'Model the Cardiac Cycle',
              time: '25 min',
              materials: 'Heart model, markers',
              steps: [
                'Identify the SA and AV nodes.',
                'Trace blood flow through chambers.',
                'Label systole and diastole.',
                'Explain double-loop circulation.',
                'Discuss the Bohr shift.'
              ],
              takeaway: 'The cardiac cycle delivers oxygen.'
            }
          }
        )
      ]),
      C('Endocrine Regulation & Adaptive Immunity', [
        S('Endocrine Glands & Hormonal Feedback Loops',
          [
            'Hormones are chemical messengers traveling in blood.',
            'Peptide hormones bind membrane receptors and use second messengers.',
            'Steroid hormones enter cells and bind intracellular receptors.',
            'Insulin lowers blood glucose; glucagon raises it.',
            'Negative feedback maintains homeostasis.'
          ],
          [
            ['endocrine system', 'Glands that secrete hormones into blood.'],
            ['hormone', 'A chemical messenger.'],
            ['target cell', 'A cell with receptors for a hormone.'],
            ['peptide hormone', 'A water-soluble hormone binding membrane receptors.'],
            ['steroid hormone', 'A lipid-soluble hormone entering cells.'],
            ['second messenger (cAMP)', 'An intracellular signaling molecule.'],
            ['hypothalamus', 'A brain region controlling the pituitary.'],
            ['pituitary gland', 'The master endocrine gland.'],
            ['pancreas', 'Gland producing insulin and glucagon.'],
            ['insulin', 'Hormone that lowers blood glucose.'],
            ['glucagon', 'Hormone that raises blood glucose.'],
            ['negative feedback', 'A response reducing a stimulus.'],
            ['positive feedback', 'A response amplifying a stimulus.']
          ],
          [],
          [
            {
              title: 'Compare Hormone Types',
              prompt: 'Why do steroid hormones act inside cells?',
              steps: ['They are lipid-soluble.', 'They cross the membrane.', 'They bind intracellular receptors.'],
              answer: 'Steroid hormones enter cells and bind intracellular receptors.'
            },
            {
              title: 'Explain Glucose Regulation',
              prompt: 'What happens when blood glucose is high?',
              steps: ['Beta cells release insulin.', 'Insulin promotes glucose uptake.', 'Glucose decreases.'],
              answer: 'Insulin lowers blood glucose.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which hormone lowers blood glucose?', c: ['A) Glucagon', 'B) Insulin', 'C) Cortisol', 'D) Adrenaline'], a: 'B) Insulin', s: 'Insulin lowers glucose.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which hormones are lipid-soluble?', c: ['A) Peptide', 'B) Steroid', 'C) Both', 'D) Neither'], a: 'B) Steroid', s: 'Steroid hormones are lipid-soluble.' },
            { d: 'medium', t: 'calculation', p: 'If blood glucose drops from 100 to 70 mg/dL, by how much did it fall?', a: '30 mg/dL', s: '100 - 70 = 30.' },
            { d: 'medium', t: 'short_answer', p: 'What is a second messenger?', a: 'An intracellular molecule relaying a signal from a membrane receptor.', s: 'cAMP is a second messenger.' },
            { d: 'hard', t: 'short_answer', p: 'How does negative feedback maintain homeostasis?', a: 'It counteracts changes to keep conditions stable.', s: 'Negative feedback stabilizes.' }
          ],
          ['bio-hon-endocrine'],
          {
            overview: [
              'The endocrine system uses hormones to regulate body functions.',
              'Different hormone types use different signaling mechanisms.',
              'Feedback loops maintain homeostasis.'
            ],
            commonMisconceptions: [
              { myth: 'All hormones act on all cells.', reality: 'Only target cells with receptors respond.' },
              { myth: 'Positive feedback is most common.', reality: 'Negative feedback is more common.' }
            ],
            labOrDemo: {
              title: 'Model Insulin/Glucagon Feedback',
              time: '25 min',
              materials: 'Cards, arrows, board',
              steps: [
                'Draw high and low glucose states.',
                'Show insulin and glucagon release.',
                'Trace liver glycogen storage/release.',
                'Explain negative feedback.',
                'Discuss diabetes.'
              ],
              takeaway: 'Insulin and glucagon regulate glucose.'
            }
          }
        ),
        S('Innate vs. Adaptive Immunity (Humoral & Cell-Mediated)',
          [
            'Innate immunity is non-specific and immediate.',
            'Adaptive immunity is specific and has memory.',
            'Antigen-presenting cells display antigens on MHC proteins.',
            'Helper T cells activate B cells and cytotoxic T cells.',
            'B cells produce antibodies; memory cells enable faster secondary responses.'
          ],
          [
            ['innate immunity', 'Non-specific, immediate defense.'],
            ['adaptive immunity', 'Specific defense with memory.'],
            ['inflammatory response', 'A non-specific response to infection.'],
            ['macrophage', 'A phagocyte that presents antigens.'],
            ['antigen', 'A substance triggering an immune response.'],
            ['MHC protein', 'A protein presenting antigens to T cells.'],
            ['helper T cell', 'A T cell that activates other immune cells.'],
            ['cytotoxic T cell', 'A T cell that kills infected cells.'],
            ['B lymphocyte', 'A cell that produces antibodies.'],
            ['plasma cell', 'An antibody-secreting B cell.'],
            ['antibody', 'A protein that binds antigens.'],
            ['memory cell', 'A long-lived cell enabling fast re-response.'],
            ['clonal selection', 'Activation and proliferation of specific lymphocytes.'],
            ['herd immunity', 'Protection when most of a population is immune.']
          ],
          [],
          [
            {
              title: 'Trace Immune Activation',
              prompt: 'An antigen-presenting cell meets a helper T cell. What happens next?',
              steps: ['The helper T cell activates.', 'It activates B cells and cytotoxic T cells.', 'Antibodies and cell killing follow.'],
              answer: 'Helper T cell activates humoral and cell-mediated responses.'
            },
            {
              title: 'Compare Immune Responses',
              prompt: 'Why is the secondary response faster?',
              steps: ['Memory cells persist after the first exposure.', 'They respond quickly upon re-exposure.'],
              answer: 'Memory cells enable faster response.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which immunity has memory?', c: ['A) Innate', 'B) Adaptive', 'C) Both', 'D) Neither'], a: 'B) Adaptive', s: 'Adaptive immunity has memory.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which cells produce antibodies?', c: ['A) T cells', 'B) B cells', 'C) Macrophages', 'D) NK cells'], a: 'B) B cells', s: 'B cells produce antibodies.' },
            { d: 'medium', t: 'calculation', p: 'If 80% of a population is immune, what percent is susceptible?', a: '20%', s: '100% - 80% = 20%.' },
            { d: 'medium', t: 'short_answer', p: 'What is clonal selection?', a: 'The activation and proliferation of lymphocytes specific to an antigen.', s: 'Specific lymphocytes multiply.' },
            { d: 'hard', t: 'short_answer', p: 'Distinguish humoral and cell-mediated immunity.', a: 'Humoral uses antibodies from B cells; cell-mediated uses cytotoxic T cells.', s: 'Antibodies vs. T cell killing.' }
          ],
          ['bio-hon-adaptive-immune'],
          {
            overview: [
              'The immune system defends against pathogens.',
              'Innate immunity is fast and non-specific; adaptive immunity is specific and has memory.',
              'Helper T cells coordinate humoral and cell-mediated responses.'
            ],
            commonMisconceptions: [
              { myth: 'Antibodies kill infected cells directly.', reality: 'Antibodies mark pathogens; cytotoxic T cells kill infected cells.' },
              { myth: 'Innate immunity has memory.', reality: 'Only adaptive immunity has memory.' }
            ],
            labOrDemo: {
              title: 'Model Immune Response',
              time: '30 min',
              materials: 'Cards, arrows, board',
              steps: [
                'Draw an antigen-presenting cell.',
                'Show helper T cell activation.',
                'Branch to B cells and cytotoxic T cells.',
                'Show antibody production.',
                'Explain memory cells.'
              ],
              takeaway: 'Adaptive immunity has memory.'
            }
          }
        )
      ])
    ],
  }
];
