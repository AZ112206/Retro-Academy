// honors.part2.mjs — honors unit 3 (chapters 8–13).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Unit 3: Cell Cycle & Genetics',
    summary: 'Control the cell cycle, make gametes, read DNA, build proteins, solve inheritance crosses, and use biotechnology.',
    chapters: [
      C('Cell Cycle, Mitosis & Cancer Regulation', [
        S('The Cell Cycle & Checkpoints',
          [
            'The cell cycle has interphase (G1, S, G2) and the mitotic phase (mitosis and cytokinesis).',
            'DNA is copied during S phase, so each chromosome has two sister chromatids before division.',
            'Checkpoints at G1, G2, and the spindle checkpoint verify cell size, DNA integrity, and chromosome attachment before the cell continues.',
            'Cyclins and CDKs control the cell cycle by turning checkpoint signals on and off.'
          ],
          [
            ['Interphase', 'The growth and DNA-copying stage of the cell cycle.'],
            ['S phase', 'The part of interphase when DNA is replicated.'],
            ['Checkpoint', 'A control point where the cell checks conditions before moving to the next stage.'],
            ['Cyclin', 'A protein that regulates the cell cycle by activating CDKs.']
          ],
          [
            ['Chromosome Doubling', '1 chromosome → 2 sister chromatids after S phase', String.raw`1\text{ chromosome} \xrightarrow{S} 2\text{ sister chromatids}`, 'DNA replication doubles the DNA content before mitosis.'],
            ['Mitosis Outcome', '1 diploid cell → 2 identical diploid cells', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis preserves chromosome number in daughter cells.']
          ],
          [
            { title: 'Track DNA Through the Cycle', prompt: 'A cell has 8 chromosomes in G1. How many chromosomes and chromatids does it have after S phase?', steps: ['After S phase each chromosome is copied into two sister chromatids, but they stay joined.', 'The cell still has 8 chromosomes, now with 16 chromatids.'], answer: '8 chromosomes and 16 chromatids' },
            { title: 'Explain the G1 Checkpoint', prompt: 'Why does the cell stop at the G1 checkpoint if DNA is damaged?', steps: ['The G1 checkpoint checks cell size, nutrients, and DNA damage.', 'If damage is detected, the cell pauses for repair or starts apoptosis so damaged DNA is not copied.'], answer: 'To prevent damaged DNA from being replicated and passed on.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'During which phase of the cell cycle is DNA replicated?', c: ['A) G1', 'B) S', 'C) G2', 'D) M'], a: 'B) S', s: 'DNA replication occurs in S phase.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 12 chromosomes in G1. How many chromatids does it have after S phase?', a: '24 chromatids', s: 'Each of the 12 chromosomes is copied into 2 chromatids: 12 × 2 = 24.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of cyclins in the cell cycle?', a: 'Cyclins bind and activate CDKs, which trigger the next stage of the cell cycle.', s: 'Cyclin-CDK pairs control cell cycle progress.' }
          ]
        ),
        S('Mitosis, Cytokinesis & Cancer',
          [
            'Mitosis has four stages: prophase, metaphase, anaphase, and telophase.',
            'In prophase, chromatin condenses into chromosomes and the spindle forms; in metaphase, chromosomes align on the metaphase plate.',
            'In anaphase, sister chromatids separate; in telophase, nuclei reform, and cytokinesis divides the cytoplasm.',
            'Cancer results when mutations cause cells to ignore cell cycle controls and divide uncontrollably.'
          ],
          [
            ['Metaphase plate', 'The middle line of a dividing cell where chromosomes align during metaphase.'],
            ['Sister chromatid', 'One of two identical copies of a replicated chromosome.'],
            ['Apoptosis', 'Programmed cell death that removes damaged or unnecessary cells.'],
            ['Tumor suppressor gene', 'A gene that normally stops cells from dividing too fast; when mutated, cancer can result.']
          ],
          [
            ['Mitosis Stages', 'P → M → A → T', String.raw`\text{Prophase} \rightarrow \text{Metaphase} \rightarrow \text{Anaphase} \rightarrow \text{Telophase}`, 'PMAT is the order of mitosis.'],
            ['Cytokinesis', 'animal: cleavage furrow · plant: cell plate', String.raw`\text{animal: cleavage furrow} \quad \text{plant: cell plate}`, 'Animal cells pinch inward; plant cells build a new cell plate.']
          ],
          [
            { title: 'Why Check the Spindle at Metaphase?', prompt: 'What would happen if a cell skipped the spindle checkpoint?', steps: ['The spindle checkpoint makes sure all chromosomes are attached to spindle fibers.', 'Skipping it causes uneven chromosome separation, so daughter cells get wrong chromosome numbers.'], answer: 'Daughter cells could receive the wrong number of chromosomes (aneuploidy).' },
            { title: 'Explain Contact Inhibition', prompt: 'Normal cells stop dividing when they touch neighboring cells, but cancer cells do not. What does this show?', steps: ['Contact inhibition is a normal control that limits division when cells are crowded.', 'Cancer cells have lost that control and pile up instead of stopping.'], answer: 'Cancer cells have lost normal regulation of cell division.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In which mitotic stage do sister chromatids separate?', c: ['A) Prophase', 'B) Metaphase', 'C) Anaphase', 'D) Telophase'], a: 'C) Anaphase', s: 'Sister chromatids pull apart during anaphase.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 10 chromosomes before mitosis. How many chromosomes does each daughter cell have after mitosis and cytokinesis?', a: '10 chromosomes', s: 'Mitosis makes genetically identical cells with the same chromosome number.' },
            { d: 'hard', t: 'short_answer', p: 'Why are mutated tumor suppressor genes dangerous?', a: 'Tumor suppressor genes normally stop division when DNA is damaged; without them, cells divide with errors and can form cancer.', s: 'Loss of tumor suppressor genes removes a brake on division.' }
          ],
          ['mitosis-stages']
        )
      ]),
      C('Meiosis & Genetic Variation', [
        S('Meiosis I & Meiosis II',
          [
            'Meiosis produces four haploid gametes from one diploid cell through two rounds of division.',
            'Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.',
            'Prophase I includes synapsis and crossing over, where homologous chromatids exchange DNA segments.',
            'Independent assortment in metaphase I randomly lines up homologous pairs, creating many possible gamete combinations.'
          ],
          [
            ['Homologous chromosomes', 'A pair of chromosomes with the same genes, one from each parent.'],
            ['Synapsis', 'The pairing of homologous chromosomes during prophase I.'],
            ['Crossing over', 'The exchange of DNA between homologous chromatids during prophase I.'],
            ['Independent assortment', 'The random alignment of homologous pairs in metaphase I.']
          ],
          [
            ['Meiosis Outcome', '1 diploid cell (2n) → 4 haploid cells (n)', String.raw`2n \rightarrow 4n \text{? no: } 2n \rightarrow 4 \times n`, 'One diploid cell makes four haploid gametes.'],
            ['Gamete Variety', '2ⁿ possible combinations from independent assortment', String.raw`2^n \text{ possible gamete combinations}`, 'n = number of homologous pairs; crossing over adds even more variety.']
          ],
          [
            { title: 'Count Possible Gametes', prompt: 'An organism has 4 pairs of chromosomes. How many gamete chromosome combinations are possible from independent assortment alone?', steps: ['Use 2ⁿ where n = number of pairs.', '2⁴ = 16 combinations.'], answer: '16 combinations' },
            { title: 'Compare Meiosis I and II', prompt: 'Which division separates homologous chromosomes, and which separates sister chromatids?', steps: ['Meiosis I separates the homologous pairs.', 'Meiosis II separates the sister chromatids, similar to mitosis.'], answer: 'Meiosis I separates homologs; meiosis II separates sister chromatids.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process produces genetic variation by exchanging DNA between homologous chromatids?', c: ['A) Crossing over', 'B) Glycolysis', 'C) Osmosis', 'D) Transcription'], a: 'A) Crossing over', s: 'Crossing over swaps DNA segments between homologous chromatids.' },
            { d: 'medium', t: 'calculation', p: 'An organism has 5 pairs of homologous chromosomes. How many gamete combinations can independent assortment produce?', a: '32 combinations', s: '2⁵ = 32.' },
            { d: 'hard', t: 'short_answer', p: 'Why does meiosis make offspring genetically different from both parents?', a: 'Crossing over and independent assortment mix alleles, and random fertilization combines two different gametes.', s: 'Three sources of variation: crossing over, independent assortment, random fertilization.' }
          ]
        ),
        S('Meiosis & Genetic Variation in Gametes',
          [
            'Fertilization joins two haploid gametes and restores the diploid chromosome number in the zygote.',
            'Nondisjunction is the failure of chromosomes to separate correctly, and it produces gametes with too many or too few chromosomes.',
            'A zygote with an abnormal chromosome number may have a genetic disorder such as trisomy 21.',
            'Meiosis creates genetic variation, which is important for natural selection and evolution.'
          ],
          [
            ['Nondisjunction', 'The failure of chromosomes or chromatids to separate properly during meiosis.'],
            ['Aneuploidy', 'An abnormal number of chromosomes in a cell.'],
            ['Zygote', 'A diploid cell formed when two gametes fuse.'],
            ['Gametogenesis', 'The production of gametes through meiosis.']
          ],
          [
            ['Fertilization', 'n + n → 2n', String.raw`n + n \rightarrow 2n`, 'Two haploid gametes combine to make a diploid zygote.'],
            ['Trisomy', '2n + 1', String.raw`2n + 1`, 'Three copies of a chromosome, as in trisomy 21.']
          ],
          [
            { title: 'Trace Nondisjunction', prompt: 'A gamete receives two copies of chromosome 21. What happens when it is fertilized by a normal gamete?', steps: ['The abnormal gamete has 2 copies of chromosome 21; the normal gamete has 1.', 'The zygote has 3 copies (trisomy 21).'], answer: 'The zygote has three copies of chromosome 21 (trisomy 21).' },
            { title: 'Restore the Chromosome Number', prompt: 'A species has diploid number 24. How many chromosomes are in a gamete, and what is the number in the zygote?', steps: ['Gametes are haploid: 24 ÷ 2 = 12.', 'Fertilization restores diploid number: 12 + 12 = 24.'], answer: 'Gamete: 12; zygote: 24' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is nondisjunction?', c: ['A) Normal crossing over', 'B) Failure of chromosomes to separate properly', 'C) DNA replication', 'D) Cytokinesis'], a: 'B) Failure of chromosomes to separate properly', s: 'Nondisjunction gives gametes the wrong chromosome number.' },
            { d: 'medium', t: 'calculation', p: 'A species has 2n = 36. How many chromosomes are in a normal gamete?', a: '18 chromosomes', s: 'Gamete number n = 36 ÷ 2 = 18.' },
            { d: 'hard', t: 'short_answer', p: 'How does meiosis contribute to evolution?', a: 'Meiosis creates genetically varied gametes through crossing over and independent assortment, giving natural selection variation to act on.', s: 'Variation from meiosis is raw material for evolution.' }
          ]
        )
      ]),
      C('DNA Structure, Replication & Chromosomes', [
        S('DNA Structure & Base Pairing',
          [
            'DNA is a double helix made of two antiparallel sugar-phosphate backbones held together by hydrogen-bonded base pairs.',
            'Nucleotides contain deoxyribose, a phosphate group, and one of four bases: A, T, G, or C.',
            'A pairs with T using two hydrogen bonds, and G pairs with C using three hydrogen bonds.',
            'Chargaff’s rules note that in DNA, the amount of A equals T and the amount of G equals C.'
          ],
          [
            ['Deoxyribose', 'The five-carbon sugar in DNA nucleotides.'],
            ['Antiparallel', 'The two DNA strands run in opposite directions.'],
            ['Hydrogen bond', 'The weak bond between complementary DNA bases.'],
            ['Chargaff’s rule', 'The rule that A = T and G = C in a DNA molecule.']
          ],
          [
            ['Base Pairing', 'A = T · G ≡ C', String.raw`A = T \quad G \equiv C`, 'A pairs with T, and G pairs with C in DNA.'],
            ['Chargaff’s Rule', 'A = T and G = C', String.raw`\%A = \%T \quad \%G = \%C`, 'The percentages of A and T match, and G and C match.']
          ],
          [
            { title: 'Find the Missing Base Percentage', prompt: 'A DNA sample is 30% adenine. What percentage is thymine, guanine, and cytosine?', steps: ['A = T, so thymine is also 30%.', 'A + T = 60%, leaving 40% for G + C; since G = C, each is 20%.'], answer: 'T = 30%, G = 20%, C = 20%' },
            { title: 'Count Hydrogen Bonds', prompt: 'How many hydrogen bonds hold together a DNA segment with 5 A–T pairs and 4 G–C pairs?', steps: ['Each A–T pair has 2 hydrogen bonds: 5 × 2 = 10.', 'Each G–C pair has 3 hydrogen bonds: 4 × 3 = 12.', 'Total = 10 + 12 = 22.'], answer: '22 hydrogen bonds' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which base pairs with guanine in DNA?', c: ['A) Adenine', 'B) Thymine', 'C) Cytosine', 'D) Uracil'], a: 'C) Cytosine', s: 'G pairs with C through three hydrogen bonds.' },
            { d: 'medium', t: 'calculation', p: 'A DNA sample is 22% cytosine. What percentage is guanine and adenine?', a: 'G = 22%; A = 28%', s: 'G = C = 22%, so G + C = 44%; A + T = 56%, so A = T = 28%.' },
            { d: 'hard', t: 'short_answer', p: 'Why does the antiparallel structure matter for replication?', a: 'DNA polymerase builds new strands only in one direction, so the antiparallel strands are copied as a leading strand and a lagging strand in fragments.', s: 'Opposite strand directions force continuous and discontinuous synthesis.' }
          ],
          ['dna-double-helix']
        ),
        S('DNA Replication & Chromosome Structure',
          [
            'DNA replication is semi-conservative: each new DNA molecule keeps one old strand and one new strand.',
            'Helicase unwinds the double helix, DNA polymerase adds complementary nucleotides, and ligase joins fragments.',
            'The leading strand is made continuously, while the lagging strand is made in fragments called Okazaki fragments.',
            'In eukaryotes, DNA is packaged with histone proteins into chromatin and condenses into chromosomes during cell division.'
          ],
          [
            ['Semi-conservative replication', 'Replication in which each new DNA molecule has one old and one new strand.'],
            ['DNA polymerase', 'The enzyme that adds complementary nucleotides to a growing DNA strand.'],
            ['Helicase', 'The enzyme that unwinds the DNA double helix.'],
            ['Okazaki fragment', 'A short piece of DNA made on the lagging strand during replication.']
          ],
          [
            ['Replication Rule', 'A→T · T→A · G→C · C→G', String.raw`\text{template } A \rightarrow T, \; G \rightarrow C`, 'Each template base dictates the base added to the new strand.'],
            ['Chromosome Packing', 'DNA + histones → chromatin → chromosome', String.raw`\text{DNA} + \text{histones} \rightarrow \text{chromatin} \rightarrow \text{chromosome}`, 'DNA wraps around histones and condenses for cell division.']
          ],
          [
            { title: 'Predict the New Strand', prompt: 'A template strand reads 5′–A T G C C A–3′. What is the complementary strand?', steps: ['Pair each base: A→T, T→A, G→C, C→G, C→G, A→T.', 'The complementary strand is T A C G G T, written antiparallel as 3′–T A C G G T–5′.'], answer: '3′–T A C G G T–5′' },
            { title: 'Use Semi-Conservative Replication', prompt: 'After one round of replication, how many of the two DNA molecules contain an original strand?', steps: ['Each old strand serves as a template for one new strand.', 'Both molecules keep one original strand and one new strand.'], answer: 'Both molecules (each has one original and one new strand).' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme unwinds the DNA double helix?', c: ['A) DNA polymerase', 'B) Helicase', 'C) Ligase', 'D) Amylase'], a: 'B) Helicase', s: 'Helicase separates the two DNA strands.' },
            { d: 'medium', t: 'calculation', p: 'A DNA molecule with 100 base pairs is replicated. How many new nucleotides are needed for one new DNA molecule?', a: '100 new nucleotides', s: 'One new strand is built for each of the 100 bases.' },
            { d: 'medium', t: 'short_answer', p: 'Why is the lagging strand made in short fragments?', a: 'DNA polymerase can only add nucleotides in one direction, so the lagging strand must be built backward in short Okazaki fragments.', s: 'The antiparallel strands force discontinuous synthesis on the lagging strand.' }
          ]
        )
      ]),
      C('Transcription, Translation & Mutations', [
        S('Transcription & RNA Processing',
          [
            'Transcription makes mRNA from a DNA template in the nucleus.',
            'RNA polymerase reads the template strand and builds mRNA using uracil (U) instead of thymine (T).',
            'In eukaryotes, mRNA is processed: introns are removed, exons are joined, and a cap and poly-A tail are added.',
            'The genetic code is read in three-base units called codons, and each codon specifies one amino acid or a stop signal.'
          ],
          [
            ['Transcription', 'The process of making RNA from a DNA template.'],
            ['RNA polymerase', 'The enzyme that builds RNA from a DNA template.'],
            ['Codon', 'A three-base sequence in mRNA that codes for an amino acid or stop signal.'],
            ['Intron', 'A noncoding part of a gene that is removed from mRNA before translation.']
          ],
          [
            ['Transcription Rule', 'DNA A→U · T→A · G→C · C→G', String.raw`\text{template } A \rightarrow U, \; T \rightarrow A`, 'RNA uses U instead of T when copied from DNA.'],
            ['Codon Table', '3 bases = 1 amino acid', String.raw`3\text{ bases} \rightarrow 1\text{ amino acid}`, 'Every codon of three mRNA bases codes for one amino acid or a stop.']
          ],
          [
            { title: 'Transcribe a DNA Template', prompt: 'A DNA template reads T A C G G A. What mRNA strand is made?', steps: ['Apply the transcription rules: T→A, A→U, C→G, G→C, G→C, A→U.', 'The mRNA is A U G C C U.'], answer: 'A U G C C U' },
            { title: 'Count Amino Acids', prompt: 'An mRNA has 24 coding bases. How many amino acids does it code for (assuming no stop codon in the count)?', steps: ['Each amino acid is coded by 3 bases.', '24 ÷ 3 = 8 amino acids.'], answer: '8 amino acids' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which base replaces thymine in RNA?', c: ['A) Adenine', 'B) Uracil', 'C) Guanine', 'D) Cytosine'], a: 'B) Uracil', s: 'RNA uses uracil instead of thymine.' },
            { d: 'medium', t: 'calculation', p: 'An mRNA sequence has 30 bases before a stop codon. How many amino acids will be translated?', a: '10 amino acids', s: '30 ÷ 3 = 10 codons, so 10 amino acids.' },
            { d: 'medium', t: 'short_answer', p: 'Why is mRNA processing important in eukaryotes?', a: 'Removing introns and adding a cap and tail makes a stable mRNA that can leave the nucleus and be translated correctly.', s: 'Processing protects mRNA and removes noncoding sequences.' }
          ]
        ),
        S('Translation & Mutations',
          [
            'Translation reads mRNA codons at the ribosome and links amino acids into a polypeptide.',
            'Transfer RNA (tRNA) carries amino acids and pairs its anticodon with the mRNA codon.',
            'A point mutation changes one base; silent mutations do not change the amino acid, missense changes one amino acid, and nonsense creates a stop codon.',
            'Insertions and deletions can cause frameshift mutations that change every codon after the mutation.'
          ],
          [
            ['Translation', 'The process of building a protein from mRNA at a ribosome.'],
            ['tRNA', 'A molecule that carries an amino acid and matches its anticodon to an mRNA codon.'],
            ['Point mutation', 'A change in a single DNA base.'],
            ['Frameshift mutation', 'A mutation from an insertion or deletion that shifts the reading frame.']
          ],
          [
            ['Mutation Types', 'silent · missense · nonsense · frameshift', String.raw`\text{silent}, \; \text{missense}, \; \text{nonsense}, \; \text{frameshift}`, 'Point mutations change one base; frameshifts change the reading frame.'],
            ['Reading Frame', 'non-overlapping triplets', String.raw`\text{codons are read in non-overlapping groups of 3}`, 'The ribosome reads mRNA three bases at a time.']
          ],
          [
            { title: 'Predict the Effect of a Mutation', prompt: 'A base change turns a codon for leucine into a stop codon. What kind of mutation is this?', steps: ['A change from an amino-acid codon to a stop codon is a nonsense mutation.', 'The protein will stop early and likely not work.'], answer: 'Nonsense mutation' },
            { title: 'Compare Silent and Missense', prompt: 'Why might a silent mutation cause no change in the protein?', steps: ['The genetic code is redundant: more than one codon can code for the same amino acid.', 'If the new codon codes for the same amino acid, the protein sequence stays the same.'], answer: 'The mutated codon still codes for the same amino acid.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which mutation changes one amino acid but does not create a stop codon?', c: ['A) Silent', 'B) Missense', 'C) Nonsense', 'D) Frameshift'], a: 'B) Missense', s: 'A missense mutation substitutes one amino acid for another.' },
            { d: 'medium', t: 'calculation', p: 'A frameshift deletion of 1 base occurs near the start of a 90-base coding sequence. About how many codons are changed after the mutation?', a: 'Nearly all codons after the deletion (about 29–30 codons)', s: 'Deleting one base shifts every later triplet, changing the entire downstream reading frame.' },
            { d: 'hard', t: 'short_answer', p: 'Why is a frameshift mutation usually more harmful than a point substitution?', a: 'A frameshift changes every codon after the mutation, so most of the protein sequence becomes different or stops early.', s: 'Frameshifts alter all downstream codons.' }
          ]
        )
      ]),
      C('Mendelian & Non-Mendelian Genetics (Dihybrid, Codominance, Sex-Linked)', [
        S('Dihybrid Crosses & Probability',
          [
            'A dihybrid cross follows two traits at once, such as seed color and seed shape.',
            'When genes are on different chromosomes and assort independently, a heterozygous dihybrid cross gives a 9:3:3:1 phenotype ratio.',
            'The multiplication rule gives the probability of two independent events by multiplying their individual probabilities.',
            'Test crosses are used to determine an unknown genotype by crossing it with a homozygous recessive individual.'
          ],
          [
            ['Dihybrid cross', 'A cross that follows the inheritance of two different genes.'],
            ['Independent assortment', 'The random distribution of different gene pairs into gametes.'],
            ['Test cross', 'A cross of an unknown genotype with a homozygous recessive individual to reveal that genotype.'],
            ['Pedigree', 'A chart that tracks a trait through several generations of a family.']
          ],
          [
            ['Dihybrid Ratio', '9:3:3:1', String.raw`9:3:3:1`, 'Phenotype ratio from a cross of two heterozygous dihybrids.'],
            ['Multiplication Rule', 'P(A and B) = P(A) × P(B)', String.raw`P(A \cap B) = P(A) \times P(B)`, 'For independent events, multiply the separate probabilities.']
          ],
          [
            { title: 'Use the Multiplication Rule', prompt: 'Two heterozygous plants (BbSs × BbSs) are crossed. What is the probability an offspring is bbss?', steps: ['Probability of bb from Bb × Bb is 1/4.', 'Probability of ss from Ss × Ss is 1/4.', 'Multiply: 1/4 × 1/4 = 1/16.'], answer: '1/16' },
            { title: 'Count Phenotypes', prompt: 'In a 9:3:3:1 dihybrid ratio out of 160 offspring, how many show the double-dominant phenotype?', steps: ['The double-dominant phenotype is 9/16 of the total.', '160 × 9 ÷ 16 = 90.'], answer: '90 offspring' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What phenotype ratio comes from a heterozygous dihybrid cross of two independently assorting genes?', c: ['A) 1:2:1', 'B) 3:1', 'C) 9:3:3:1', 'D) 1:1'], a: 'C) 9:3:3:1', s: 'A dihybrid heterozygous cross gives 9:3:3:1.' },
            { d: 'medium', t: 'calculation', p: 'In a BbSs × BbSs cross, what is the probability of a B_S_ offspring?', a: '9/16', s: '3/4 for B_ × 3/4 for S_ = 9/16.' },
            { d: 'hard', t: 'short_answer', p: 'Why is a test cross useful in plant breeding?', a: 'Crossing a dominant plant with a homozygous recessive plant shows whether the dominant parent is homozygous or heterozygous.', s: 'Any recessive offspring prove the unknown parent carried the recessive allele.' }
          ],
          ['punnett-square-monohybrid']
        ),
        S('Non-Mendelian Patterns & Sex-Linked Traits',
          [
            'Incomplete dominance makes a blended phenotype, such as red and white flowers producing pink offspring.',
            'Codominance shows both alleles at once, such as AB blood type.',
            'Multiple alleles and polygenic traits produce a wider range of phenotypes, such as human blood types and height.',
            'Sex-linked traits are carried on sex chromosomes; X-linked recessive traits appear more often in males because males have only one X.'
          ],
          [
            ['Incomplete dominance', 'Inheritance where the heterozygote shows a blended phenotype.'],
            ['Codominance', 'Inheritance where both alleles show fully at the same time.'],
            ['Sex-linked trait', 'A trait controlled by a gene on a sex chromosome.'],
            ['Polygenic trait', 'A trait controlled by more than one gene.']
          ],
          [
            ['Incomplete Dominance', 'RR red × rr white → Rr pink', String.raw`RR \times rr \rightarrow Rr \text{ (pink)}`, 'The heterozygote has a blended phenotype.'],
            ['X-linked Cross', 'carrier mother × normal father → 1/2 sons affected? (carrier XᶜX × XY)', String.raw`X^C X^c \times X^C Y \rightarrow 50\% \text{ carrier daughters, } 0\% \text{ affected daughters, } 50\% \text{ affected sons? no: } 0\%`, 'A carrier mother can pass the X-linked allele to half her sons and half her daughters.']
          ],
          [
            { title: 'Solve a Codominance Cross', prompt: 'Cross two heterozygous AB blood type parents. What blood types can the children have?', steps: ['AB × AB gives AA, AB, AB, BB in the Punnett square.', 'AA → type A, AB → type AB, BB → type B.'], answer: 'Type A, type AB, or type B (1:2:1)' },
            { title: 'Trace an X-Linked Trait', prompt: 'A carrier mother (XᶜX) and an unaffected father (XY) have children. What fraction of sons are expected to have the trait?', steps: ['Sons receive Y from the father and either X or Xᶜ from the mother.', 'Half the sons receive Xᶜ, so 1/2 of sons are affected.'], answer: '1/2 of the sons' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A red flower crossed with a white flower gives pink flowers. What pattern is this?', c: ['A) Codominance', 'B) Incomplete dominance', 'C) Sex-linked', 'D) Polygenic'], a: 'B) Incomplete dominance', s: 'The heterozygote has a blended pink phenotype.' },
            { d: 'medium', t: 'calculation', p: 'An AB × OO cross produces children. What percent are type A and what percent are type B?', a: '50% type A and 50% type B', s: 'The AB parent gives A or B; the OO parent gives O, so children are AO (type A) or BO (type B) in equal numbers.' },
            { d: 'hard', t: 'short_answer', p: 'Why do X-linked recessive traits show up more often in males than females?', a: 'Males have only one X chromosome, so a single recessive allele on the X is expressed, while females need two copies.', s: 'Males are hemizygous for X-linked genes.' }
          ]
        )
      ]),
      C('Biotechnology, PCR & Genetic Engineering', [
        S('PCR, Gel Electrophoresis & DNA Tools',
          [
            'PCR (polymerase chain reaction) copies a specific DNA sequence many times using cycling temperatures.',
            'PCR uses templates, primers, DNA polymerase, and nucleotides; each cycle doubles the DNA made.',
            'Gel electrophoresis separates DNA fragments by size because smaller fragments move farther through the gel.',
            'Restriction enzymes cut DNA at specific recognition sequences and can create sticky ends for joining DNA pieces.'
          ],
          [
            ['PCR', 'A technique that copies a target DNA sequence billions of times.'],
            ['Primer', 'A short piece of DNA that marks the starting point for DNA synthesis.'],
            ['Gel electrophoresis', 'A method that separates DNA fragments by size using an electric field.'],
            ['Restriction enzyme', 'An enzyme that cuts DNA at a specific sequence.']
          ],
          [
            ['PCR Amplification', 'copies after n cycles = starting copies × 2ⁿ', String.raw`N = N_0 \times 2^n`, 'Each PCR cycle doubles the number of target DNA copies.'],
            ['DNA Separation', 'smaller fragments → move farther', String.raw`\text{smaller DNA fragments move farther in the gel}`, 'Shorter DNA travels farther toward the positive pole.']
          ],
          [
            { title: 'Calculate PCR Copies', prompt: 'Starting with 1 copy of DNA, how many copies are present after 5 PCR cycles?', steps: ['Each cycle doubles the copies.', 'After 5 cycles: 2⁵ = 32 copies.'], answer: '32 copies' },
            { title: 'Read a Gel', prompt: 'In a gel, fragment A is near the bottom and fragment B is near the top. Which fragment is smaller?', steps: ['Smaller fragments move faster and farther through the gel.', 'Fragment A traveled farther, so A is smaller.'], answer: 'Fragment A' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the purpose of primers in PCR?', c: ['A) Cut DNA', 'B) Provide a starting point for DNA synthesis', 'C) Color the DNA', 'D) Cool the reaction'], a: 'B) Provide a starting point for DNA synthesis', s: 'Primers bind the target and let DNA polymerase begin.' },
            { d: 'medium', t: 'calculation', p: 'Starting with 4 DNA copies, how many copies are present after 3 PCR cycles?', a: '32 copies', s: '4 × 2³ = 4 × 8 = 32.' },
            { d: 'medium', t: 'short_answer', p: 'How does gel electrophoresis separate DNA fragments?', a: 'An electric field pulls DNA toward the positive side; smaller fragments move farther and faster through the gel.', s: 'DNA is negatively charged and separates by size.' }
          ]
        ),
        S('Genetic Engineering & Ethics',
          [
            'Recombinant DNA is made by combining DNA from two different sources, often using plasmids as vectors.',
            'Genetic engineering can produce human insulin in bacteria and improve crops.',
            'CRISPR-Cas9 can edit genes by cutting DNA at a chosen sequence and letting the cell repair it.',
            'Biotechnology raises ethical questions about safety, consent, equity, and effects on ecosystems.'
          ],
          [
            ['Recombinant DNA', 'DNA made by combining genetic material from different organisms.'],
            ['Plasmid', 'A small circular DNA molecule used as a vector to carry genes into bacteria.'],
            ['CRISPR-Cas9', 'A gene-editing tool that targets and cuts specific DNA sequences.'],
            ['GMO', 'A genetically modified organism whose DNA has been changed by engineering.']
          ],
          [
            ['Recombinant DNA', 'gene + plasmid → recombinant plasmid → transformed bacterium', String.raw`\text{gene} + \text{plasmid} \rightarrow \text{recombinant plasmid} \rightarrow \text{bacterium}`, 'A gene is inserted into a plasmid and taken up by a bacterial cell.'],
            ['Gene Editing', 'CRISPR cuts target DNA → cell repairs it', String.raw`\text{CRISPR} \rightarrow \text{cut target DNA} \rightarrow \text{repair}`, 'Gene editing relies on the cell’s own repair mechanisms after a targeted cut.']
          ],
          [
            { title: 'Explain How Insulin Is Made', prompt: 'How do bacteria produce human insulin?', steps: ['The human insulin gene is inserted into a bacterial plasmid.', 'The recombinant plasmid is put into bacteria, which use their ribosomes to make human insulin protein.'], answer: 'Bacteria carrying a plasmid with the human insulin gene translate it into insulin.' },
            { title: 'Discuss a Bioethics Question', prompt: 'Give one benefit and one concern of editing a human gene with CRISPR.', steps: ['A benefit could be correcting a genetic disease.', 'A concern could be unintended changes to other genes or inequality of access.'], answer: 'Benefit: could fix a disease-causing mutation. Concern: off-target edits or ethical/access issues.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a plasmid?', c: ['A) A small circular DNA vector', 'B) A type of enzyme', 'C) A protein', 'D) A virus'], a: 'A) A small circular DNA vector', s: 'Plasmids carry inserted genes into bacteria.' },
            { d: 'medium', t: 'calculation', p: 'A plasmid has one cut site for a restriction enzyme and is cut into 1 fragment. How many sticky ends does the linear fragment have?', a: '2 sticky ends', s: 'One cut in a circle opens it into a linear piece with a sticky end at each end.' },
            { d: 'hard', t: 'short_answer', p: 'Why is CRISPR described as more precise than older gene-editing methods?', a: 'CRISPR uses a guide RNA that matches a target sequence, so Cas9 cuts at a chosen spot rather than at many random places.', s: 'Guide RNA gives sequence-specific targeting.' }
          ]
        )
      ])
    ]
  }
];
