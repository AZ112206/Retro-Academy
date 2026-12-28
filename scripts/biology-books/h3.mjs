// honors.part3.mjs — Biology [Honors] Unit 5 (Chapters 9–10, 4 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart3 = [
  {
    title: 'Unit 5: Classical & Molecular Genetics',
    summary: 'Solve dihybrid crosses, use chi-square, and explain DNA replication machinery.',
    chapters: [
      C('Mendelian, Non-Mendelian & Chi-Square Genetics', [
        S('Dihybrid Crosses, Probability Rules & Chi-Square Intro',
          [
            'A dihybrid cross of two heterozygotes (RrYy × RrYy) gives a 9:3:3:1 phenotypic ratio.',
            'The product rule multiplies the probabilities of independent events; the sum rule adds probabilities of mutually exclusive events.',
            'A test cross uses a homozygous recessive partner to reveal an unknown genotype.',
            'The chi-square test compares observed offspring counts to expected Mendelian ratios.',
            'Degrees of freedom equal the number of categories minus one, and p = 0.05 is the usual cutoff for rejecting the null hypothesis.'
          ],
          [
            ['allele', 'A version of a gene.'],
            ['dominant', 'An allele that is expressed when one or two copies are present.'],
            ['recessive', 'An allele that is expressed only when two copies are present.'],
            ['homozygous', 'Having two identical alleles for a gene.'],
            ['heterozygous', 'Having two different alleles for a gene.'],
            ['genotype', 'The genetic makeup of an organism.'],
            ['phenotype', 'The observable traits of an organism.'],
            ['test cross', 'A cross with a homozygous recessive partner to reveal an unknown genotype.'],
            ['dihybrid cross', 'A cross that tracks two traits at once.'],
            ['Law of Segregation', 'Alleles separate into different gametes during meiosis.'],
            ['Law of Independent Assortment', 'Genes for different traits assort independently during gamete formation.'],
            ['product rule', 'The probability of two independent events both occurring is the product of their probabilities.'],
            ['sum rule', 'The probability of either of two mutually exclusive events occurring is the sum of their probabilities.'],
            ['chi-square test', 'A statistical test that compares observed data to expected ratios.'],
            ['degrees of freedom', 'The number of categories minus one in a chi-square test.']
          ],
          [
            ['Chi-Square', 'χ² = Σ (O − E)² / E', String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}`, 'O = observed count, E = expected count; df = n − 1, critical value p = 0.05.'],
            ['Dihybrid Ratio', 'RrYy × RrYy → 9:3:3:1', String.raw`9:3:3:1`, 'Phenotypic ratio for a dihybrid cross of heterozygotes.']
          ],
          [
            {
              title: 'Compute Chi-Square',
              prompt: 'A dihybrid cross of 160 offspring gives observed counts 92, 28, 30, and 10. Expected counts are 90, 30, 30, and 10. Find χ².',
              steps: ['Use χ² = Σ (O − E)² / E.', '(92−90)²/90 = 4/90 = 0.044.', '(28−30)²/30 = 4/30 = 0.133.', '(30−30)²/30 = 0.', '(10−10)²/10 = 0.', 'Total χ² = 0.044 + 0.133 + 0 + 0 = 0.177.'],
              answer: 'χ² ≈ 0.18'
            },
            {
              title: 'Apply the Product Rule',
              prompt: 'In a monohybrid cross Aa × Aa, the probability of dominant phenotype is 3/4 and of recessive is 1/4. What is the probability of two independent dominant traits both appearing?',
              steps: ['Use the product rule: multiply the probabilities.', '3/4 × 3/4 = 9/16.'],
              answer: '9/16'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the phenotypic ratio for a dihybrid cross of two heterozygotes?', c: ['A) 3:1', 'B) 9:3:3:1', 'C) 1:2:1', 'D) 1:1:1:1'], a: 'B) 9:3:3:1', s: 'A RrYy × RrYy cross gives 9:3:3:1.' },
            { d: 'easy', t: 'multiple_choice', p: 'What does a test cross reveal?', c: ['A) The phenotype of the offspring', 'B) The genotype of an organism with a dominant phenotype', 'C) The mutation rate', 'D) The chromosome number'], a: 'B) The genotype of an organism with a dominant phenotype', s: 'A test cross with a homozygous recessive partner reveals whether the unknown is homozygous or heterozygous.' },
            { d: 'medium', t: 'calculation', p: 'A cross produces 200 offspring. If the expected ratio is 9:3:3:1, how many offspring are expected in the 3/16 class?', a: '37.5', s: '200 × 3/16 = 37.5.' },
            { d: 'medium', t: 'short_answer', p: 'When should you use the sum rule instead of the product rule?', a: 'Use the sum rule when either of two mutually exclusive events could occur; use the product rule when both must occur together.', s: 'Sum rule for either/or; product rule for both.' },
            { d: 'hard', t: 'short_answer', p: 'What does a low chi-square value mean?', a: 'The observed data are close to the expected ratio, so the null hypothesis is not rejected.', s: 'Low χ² means a good fit to the expected ratio.' }
          ],
          ['bio-hon-dihybrid'],
          {
            overview: [
              'A dihybrid cross tracks two traits at once and gives a 9:3:3:1 phenotypic ratio when both parents are heterozygous.',
              'Probability rules help predict inheritance: the product rule for independent events and the sum rule for mutually exclusive events.',
              'The chi-square test compares observed counts to expected ratios, with df = n − 1 and a p = 0.05 cutoff.'
            ],
            commonMisconceptions: [
              { myth: 'A 9:3:3:1 ratio appears in every cross.', reality: 'It appears only in a dihybrid cross of two heterozygotes with independent assortment.' },
              { myth: 'A high chi-square value proves the hypothesis is right.', reality: 'A high chi-square value means the data do not fit the expected ratio, so the hypothesis may be wrong.' }
            ],
            labOrDemo: {
              title: 'Dihybrid Cross with Coins',
              time: '25 min',
              materials: 'Two coins per student, data table, calculator',
              steps: [
                'Flip two coins 100 times to model a dihybrid cross.',
                'Record the four outcomes as the four phenotypic classes.',
                'Compare observed counts to the expected 9:3:3:1 ratio.',
                'Calculate chi-square for the results.',
                'Discuss whether the coin model fits Mendelian inheritance.'
              ],
              takeaway: 'Probability models can be tested against expected ratios.'
            }
          }
        ),
        S('Epistasis, Gene Linkage, Pedigrees & Sex-Linked Traits',
          [
            'Incomplete dominance produces a blended phenotype, while codominance shows both phenotypes at once.',
            'Epistasis occurs when one gene masks the effect of another, as in Labrador coat color.',
            'Polygenic inheritance involves many genes producing a continuous range of phenotypes.',
            'Linked genes are on the same chromosome and are inherited together unless separated by crossing over.',
            'Recombination frequency equals recombinant offspring divided by total offspring, times 100%; 1% equals 1 map unit (centimorgan).'
          ],
          [
            ['incomplete dominance', 'A pattern in which the heterozygote shows a blended phenotype.'],
            ['codominance', 'A pattern in which both alleles are fully expressed in the heterozygote.'],
            ['multiple alleles', 'A gene that has more than two alleles in a population.'],
            ['epistasis', 'A gene interaction in which one gene masks the effect of another.'],
            ['pleiotropy', 'One gene that affects multiple traits.'],
            ['polygenic inheritance', 'A trait controlled by many genes, producing a range of phenotypes.'],
            ['linked genes', 'Genes on the same chromosome that are inherited together.'],
            ['genetic recombination', 'The production of new allele combinations by crossing over.'],
            ['map unit (centimorgan)', 'A unit of genetic distance equal to 1% recombination frequency.'],
            ['X-linked trait', 'A trait controlled by a gene on the X chromosome.'],
            ['X-inactivation', 'The silencing of one X chromosome in female mammals.'],
            ['Barr body', 'The inactive X chromosome visible in the nucleus of a female cell.'],
            ['pedigree', 'A chart that tracks a trait through family generations.'],
            ['carrier', 'A heterozygote who carries a recessive allele without showing the trait.']
          ],
          [
            ['Recombination Frequency', 'RF = (recombinant offspring / total offspring) × 100%', String.raw`\text{Recombination Frequency} = \dfrac{\text{Recombinant Offspring}}{\text{Total Offspring}} \times 100\%`, '1% recombination = 1 map unit (centimorgan).'],
            ['Map Distance', 'distance in map units = recombination frequency in %', String.raw`map units = RF (%)`, 'Linked genes less than 50 map units apart are on the same chromosome.'],
          ],
          [
            {
              title: 'Calculate Recombination Frequency',
              prompt: 'A cross produces 200 offspring: 90 recombinant and 110 parental. Find the recombination frequency and map distance.',
              steps: ['RF = (90 / 200) × 100% = 45%.', 'Map distance = 45 map units.'],
              answer: '45% recombination frequency; 45 map units'
            },
            {
              title: 'Read a Pedigree',
              prompt: 'In a pedigree, two unaffected parents have an affected child. What is the most likely inheritance pattern?',
              steps: ['Unaffected parents having an affected child means the trait is recessive.', 'Both parents must be carriers (heterozygous).'],
              answer: 'Autosomal recessive; both parents are carriers.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In incomplete dominance, what does the heterozygote look like?', c: ['A) Like the dominant parent', 'B) Like the recessive parent', 'C) A blend of both', 'D) Neither parent'], a: 'C) A blend of both', s: 'Incomplete dominance produces a blended phenotype.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which inheritance pattern shows both alleles fully at once?', c: ['A) Incomplete dominance', 'B) Codominance', 'C) Recessive', 'D) Epistasis'], a: 'B) Codominance', s: 'Codominance shows both phenotypes together.' },
            { d: 'medium', t: 'calculation', p: 'A cross has 300 offspring, 60 of which are recombinant. Find the recombination frequency.', a: '20%', s: 'RF = (60 / 300) × 100% = 20%.' },
            { d: 'medium', t: 'short_answer', p: 'What does epistasis mean in Labrador coat color?', a: 'One gene determines pigment color and another gene can mask it, producing yellow coats when the masking allele is present.', s: 'One gene masks another.' },
            { d: 'hard', t: 'short_answer', p: 'Why are X-linked recessive traits more common in males?', a: 'Males have only one X chromosome, so a single recessive allele is expressed; females need two copies.', s: 'Males are hemizygous for X-linked genes.' }
          ],
          ['bio-hon-linkage'],
          {
            overview: [
              'Non-Mendelian inheritance includes incomplete dominance, codominance, epistasis, and polygenic traits. Linked genes are inherited together unless crossing over separates them.',
              'Recombination frequency measures how often linked genes are separated and is used to map genes on chromosomes.',
              'Pedigrees track traits through families, and X-linked traits show different patterns in males and females.'
            ],
            commonMisconceptions: [
              { myth: 'Linked genes are always inherited together.', reality: 'Crossing over can separate linked genes, producing recombinant offspring.' },
              { myth: 'Epistasis is the same as dominance.', reality: 'Dominance is between alleles of one gene; epistasis is an interaction between different genes.' }
            ],
            labOrDemo: {
              title: 'Pedigree Analysis',
              time: '30 min',
              materials: 'Printed pedigrees, colored pencils, data table',
              steps: [
                'Examine a pedigree for a trait such as color blindness.',
                'Identify affected and unaffected individuals.',
                'Determine whether the trait is dominant or recessive.',
                'Decide whether it is autosomal or X-linked.',
                'Explain your reasoning using symbols and evidence.'
              ],
              takeaway: 'Pedigrees reveal inheritance patterns from family history.'
            }
          }
        )
      ]),
      C('DNA Structure & Replication Machinery', [
        S('Historical DNA Experiments & Double-Helix Chemistry',
          [
            'Griffith showed that a transforming principle could change harmless bacteria into virulent ones.',
            'Avery, MacLeod, and McCarty identified DNA as the transforming principle.',
            'Hershey and Chase used ³²P and ³⁵S to show that DNA, not protein, enters bacteria during phage infection.',
            'Chargaff found that %A = %T and %C = %G, and Rosalind Franklin’s X-ray diffraction revealed the helical structure.',
            'Watson and Crick built the antiparallel double helix model with complementary base pairing.'
          ],
          [
            ['transformation', 'The uptake of foreign DNA by a cell.'],
            ['bacteriophage', 'A virus that infects bacteria.'],
            ['double helix', 'The twisted ladder shape of DNA.'],
            ['antiparallel', 'The two DNA strands run in opposite directions.'],
            ['5′ end', 'The end of a DNA strand with a free phosphate group.'],
            ['3′ end', 'The end of a DNA strand with a free hydroxyl group.'],
            ['phosphodiester bond', 'The bond linking nucleotides in a DNA strand.'],
            ['deoxyribose', 'The five-carbon sugar in DNA nucleotides.'],
            ['purine', 'A double-ring nitrogenous base: adenine or guanine.'],
            ['pyrimidine', 'A single-ring nitrogenous base: cytosine or thymine.'],
            ['Chargaff’s rule', 'The rule that %A = %T and %C = %G in DNA.'],
            ['hydrogen bond', 'The weak bond between complementary DNA bases.'],
            ['base stacking', 'The stabilizing interaction between adjacent bases in DNA.']
          ],
          [
            ['Chargaff’s Rule', '%A = %T, %C = %G', String.raw`%A = %T quad %G = %C`, 'The percentages of A and T match, and C and G match.'],
            ['Base Pairing', 'A = T · G ≡ C', String.raw`A = T \quad G \equiv C`, 'A pairs with T (2 H-bonds) and G pairs with C (3 H-bonds).']
          ],
          [
            {
              title: 'Find Base Percentages',
              prompt: 'A DNA sample is 30% adenine. What percentage is thymine, guanine, and cytosine?',
              steps: ['A = T, so thymine is also 30%.', 'A + T = 60%, leaving 40% for G + C; since G = C, each is 20%.'],
              answer: 'T = 30%, G = 20%, C = 20%'
            },
            {
              title: 'Count Hydrogen Bonds',
              prompt: 'How many hydrogen bonds hold together a DNA segment with 5 A–T pairs and 4 G–C pairs?',
              steps: ['Each A–T pair has 2 hydrogen bonds: 5 × 2 = 10.', 'Each G–C pair has 3 hydrogen bonds: 4 × 3 = 12.', 'Total = 10 + 12 = 22.'],
              answer: '22 hydrogen bonds'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which base pairs with guanine in DNA?', c: ['A) Adenine', 'B) Thymine', 'C) Cytosine', 'D) Uracil'], a: 'C) Cytosine', s: 'G pairs with C through three hydrogen bonds.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which experiment showed that DNA enters bacteria during phage infection?', c: ['A) Griffith', 'B) Hershey–Chase', 'C) Avery–MacLeod–McCarty', 'D) Franklin'], a: 'B) Hershey–Chase', s: 'Hershey and Chase used ³²P and ³⁵S to track DNA and protein.' },
            { d: 'medium', t: 'calculation', p: 'A DNA sample is 22% cytosine. What percentage is guanine and adenine?', a: 'G = 22%; A = 28%', s: 'G = C = 22%, so G + C = 44%; A + T = 56%, so A = T = 28%.' },
            { d: 'medium', t: 'short_answer', p: 'Why does the antiparallel structure matter for replication?', a: 'DNA polymerase builds new strands only in one direction, so the antiparallel strands are copied as a leading strand and a lagging strand in fragments.', s: 'Opposite strand directions force continuous and discontinuous synthesis.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how Chargaff’s rules support the base-pairing model.', a: 'The equal amounts of A and T and of G and C suggest that bases pair specifically, which Watson and Crick used to build the double helix.', s: 'Equal base ratios imply complementary pairing.' }
          ],
          ['bio-hon-dna-antiparallel'],
          {
            overview: [
              'Experiments by Griffith, Avery–MacLeod–McCarty, and Hershey–Chase showed that DNA is the genetic material.',
              'Chargaff’s rules and Franklin’s X-ray diffraction helped Watson and Crick build the antiparallel double helix model.',
              'DNA strands run 5′ → 3′ and 3′ → 5′, with A pairing with T and G pairing with C.'
            ],
            commonMisconceptions: [
              { myth: 'Protein is the genetic material.', reality: 'Hershey–Chase showed that DNA, not protein, enters bacteria and directs new phage production.' },
              { myth: 'The two DNA strands run in the same direction.', reality: 'They are antiparallel: one runs 5′ → 3′ and the other 3′ → 5′.' }
            ],
            labOrDemo: {
              title: 'DNA Model Building',
              time: '30 min',
              materials: 'DNA model kit or colored beads and string, labels',
              steps: [
                'Build a short DNA double helix with correct base pairing.',
                'Label the 5′ and 3′ ends of each strand.',
                'Show that the strands run in opposite directions.',
                'Count hydrogen bonds for A–T and G–C pairs.',
                'Explain how Chargaff’s rules fit the model.'
              ],
              takeaway: 'A physical model shows the antiparallel, base-paired structure of DNA.'
            }
          }
        ),
        S('Enzymes of Semi-Conservative DNA Replication',
          [
            'DNA replication is semi-conservative: each new DNA molecule keeps one old strand and one new strand.',
            'Helicase unwinds the double helix, topoisomerase relieves twisting, and single-strand binding proteins keep the strands apart.',
            'Primase makes an RNA primer, and DNA polymerase III adds nucleotides in the 5′ → 3′ direction.',
            'The leading strand is made continuously, while the lagging strand is made in Okazaki fragments that DNA ligase joins.',
            'Telomeres protect chromosome ends, and telomerase extends them in cells that divide many times.'
          ],
          [
            ['semi-conservative replication', 'Replication in which each new DNA molecule has one old and one new strand.'],
            ['origin of replication', 'The site where DNA replication begins.'],
            ['replication fork', 'The Y-shaped region where DNA is being unwound and copied.'],
            ['helicase', 'The enzyme that unwinds the DNA double helix.'],
            ['topoisomerase', 'The enzyme that relieves twisting ahead of the replication fork.'],
            ['single-strand binding protein (SSB)', 'A protein that keeps separated DNA strands from rejoining.'],
            ['RNA primase', 'The enzyme that makes a short RNA primer.'],
            ['RNA primer', 'A short RNA segment that gives DNA polymerase a place to start.'],
            ['DNA polymerase III', 'The main enzyme that adds nucleotides to a growing DNA strand.'],
            ['leading strand', 'The new DNA strand made continuously in the 5′ → 3′ direction.'],
            ['lagging strand', 'The new DNA strand made in short fragments.'],
            ['Okazaki fragment', 'A short piece of DNA made on the lagging strand.'],
            ['DNA ligase', 'The enzyme that joins Okazaki fragments.'],
            ['telomere', 'The protective cap at the end of a chromosome.'],
            ['telomerase', 'The enzyme that extends telomeres.']
          ],
          [
            ['Replication Rule', 'A→T · T→A · G→C · C→G', String.raw`\text{template } A \rightarrow T, \; G \rightarrow C`, 'Each template base dictates the base added to the new strand.'],
            ['Chromosome Packing', 'DNA + histones → chromatin → chromosome', String.raw`\text{DNA} + \text{histones} \rightarrow \text{chromatin} \rightarrow \text{chromosome}`, 'DNA wraps around histones and condenses for cell division.']
          ],
          [
            {
              title: 'Predict the New Strand',
              prompt: 'A template strand reads 5′-ATGC-3′. What is the complementary strand?',
              steps: ['Pair each base: A→T, T→A, G→C, C→G.', 'The complementary strand reads 3′-TACG-5′.'],
              answer: '3′-TACG-5′'
            },
            {
              title: 'Explain Okazaki Fragments',
              prompt: 'Why does the lagging strand need Okazaki fragments?',
              steps: ['DNA polymerase works only in the 5′ → 3′ direction.', 'The lagging strand runs 3′ → 5′ relative to the fork, so it must be made in short 5′ → 3′ pieces.'],
              answer: 'Because DNA polymerase works only 5′ → 3′.'
            }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme unwinds the DNA double helix?', c: ['A) DNA polymerase', 'B) Helicase', 'C) Ligase', 'D) Primase'], a: 'B) Helicase', s: 'Helicase unwinds the double helix.' },
            { d: 'easy', t: 'multiple_choice', p: 'Which strand is made continuously?', c: ['A) Leading strand', 'B) Lagging strand', 'C) Template strand', 'D) Okazaki strand'], a: 'A) Leading strand', s: 'The leading strand is made continuously.' },
            { d: 'medium', t: 'calculation', p: 'A replication fork has 4 Okazaki fragments. If each fragment is 1,000 nucleotides long, how many nucleotides are in the lagging strand so far?', a: '4,000 nucleotides', s: '4 × 1,000 = 4,000 nucleotides.' },
            { d: 'medium', t: 'short_answer', p: 'What is the job of DNA ligase?', a: 'DNA ligase joins Okazaki fragments by forming phosphodiester bonds.', s: 'Ligase seals the gaps between fragments.' },
            { d: 'hard', t: 'short_answer', p: 'Why is replication called semi-conservative?', a: 'Each new DNA molecule keeps one original strand and one newly made strand.', s: 'One old strand and one new strand per molecule.' }
          ],
          ['bio-hon-rep-fork'],
          {
            overview: [
              'DNA replication is semi-conservative and uses a team of enzymes. Helicase unwinds the DNA, primase starts synthesis, and DNA polymerase III builds the new strands.',
              'The leading strand is made continuously, while the lagging strand is made in Okazaki fragments that ligase joins.',
              'Telomeres protect chromosome ends, and telomerase extends them in cells that divide many times.'
            ],
            commonMisconceptions: [
              { myth: 'DNA polymerase can start a new strand on its own.', reality: 'DNA polymerase needs an RNA primer made by primase to begin synthesis.' },
              { myth: 'Both strands are made continuously.', reality: 'Only the leading strand is continuous; the lagging strand is made in fragments.' }
            ],
            labOrDemo: {
              title: 'Replication Fork Model',
              time: '25 min',
              materials: 'Colored string, tape, labels, scissors',
              steps: [
                'Build a Y-shaped replication fork from string.',
                'Label helicase, topoisomerase, and SSB proteins.',
                'Show the leading strand as one continuous piece.',
                'Show the lagging strand as short Okazaki fragments.',
                'Label primase, DNA polymerase III, and ligase on the lagging strand.'
              ],
              takeaway: 'A model shows why the lagging strand is made in fragments.'
            }
          }
        )
      ])
    ]
  }
];
