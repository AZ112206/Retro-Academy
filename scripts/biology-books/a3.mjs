// advanced.part3.mjs — Advanced Biology Units 5–6 (Chapters 9–12, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart3 = [
  {
    title: 'Unit 5: Cell Cycle Control, Mitosis & Meiosis Mechanics',
    summary: 'Analyze spindle dynamics, cyclin-CDK control, meiotic recombination, and chromosomal variation.',
    chapters: [
      C('Cell Division, Spindle Dynamics & Oncology', [
        S('Mitotic Apparatus & Chromosome Segregation',
          [
            'Mitosis divides one nucleus into two genetically identical nuclei.',
            'Cohesin holds sister chromatids together until separase cleaves it.',
            'Kinetochore microtubules attach to chromosomes and pull them apart.',
            'Motor proteins depolymerize microtubules to move chromatids.',
            'Plant cells form a cell plate using the phragmoplast, while animal cells form a cleavage furrow.'
          ],
          [
            ['binary fission', 'Asexual reproduction in prokaryotes.'],
            ['genome', 'The complete set of genetic material.'],
            ['chromatin', 'DNA and protein in the nucleus.'],
            ['euchromatin', 'Loosely packed, active chromatin.'],
            ['heterochromatin', 'Tightly packed, inactive chromatin.'],
            ['nucleosome', 'DNA wrapped around histone proteins.'],
            ['histone', 'A protein that helps package DNA.'],
            ['cohesin', 'A protein complex that holds sister chromatids together.'],
            ['separase', 'An enzyme that cleaves cohesin.'],
            ['kinetochore microtubule', 'A spindle fiber attached to a kinetochore.'],
            ['nonkinetochore microtubule', 'A spindle fiber that does not attach to chromosomes.'],
            ['aster', 'Radial microtubules around a centrosome.'],
            ['metaphase plate', 'The plane where chromosomes align.'],
            ['cleavage furrow', 'The pinch in animal cytokinesis.'],
            ['cell plate', 'The new wall structure in plant cytokinesis.'],
            ['phragmoplast', 'The microtubule structure that guides cell plate formation.']
          ],
          [
            ['Mitosis Outcome', '2n -> 2 x 2n', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis produces two diploid daughter cells.'],
            ['Chromosome Segregation', 'sister chromatids separate equally', String.raw`\text{sister chromatids} \rightarrow \text{equal sets}`, 'Each daughter cell receives a complete set.']
          ],
          [
            { title: 'Explain Cohesin Cleavage', prompt: 'What happens when separase cleaves cohesin?', steps: ['Cohesin no longer holds sister chromatids together.', 'The chromatids can be pulled to opposite poles.'], answer: 'Sister chromatids separate.' },
            { title: 'Compare Cytokinesis', prompt: 'How does cytokinesis differ in plant and animal cells?', steps: ['Animal cells pinch inward with a cleavage furrow.', 'Plant cells build a cell plate.'], answer: 'Furrow in animals; cell plate in plants.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What holds sister chromatids together?', c: ['A) Separase', 'B) Cohesin', 'C) Kinetochore', 'D) Tubulin'], a: 'B) Cohesin', s: 'Cohesin rings hold sister chromatids together.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 12 chromosomes at G1. How many chromosomes are in each daughter cell after mitosis?', a: '12', s: 'Mitosis preserves chromosome number.' },
            { d: 'medium', t: 'short_answer', p: 'Why are kinetochore microtubules important?', a: 'They attach to chromosomes and pull sister chromatids apart.', s: 'They ensure equal segregation.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how failure of the spindle checkpoint can lead to aneuploidy.', a: 'If chromosomes are not attached correctly, the checkpoint should delay anaphase; if it fails, chromatids segregate unequally and daughter cells gain or lose chromosomes.', s: 'Connect checkpoint failure to unequal segregation.' },
            { d: 'medium', t: 'short_answer', p: 'What is the phragmoplast?', a: 'The microtubule structure that guides cell plate formation in plants.', s: 'It organizes the new cell wall.' }
          ],
          ['bio-adv-kinetochore'],
          {
            overview: [
              'Mitosis segregates chromosomes equally using cohesin, separase, kinetochores, and microtubules.',
              'Motor proteins shorten microtubules to pull chromatids apart.',
              'Cytokinesis differs between plants and animals.'
            ],
            commonMisconceptions: [
              { myth: 'Chromosomes separate randomly.', reality: 'Kinetochore microtubules ensure each daughter cell gets one copy.' },
              { myth: 'Cytokinesis is the same in all eukaryotes.', reality: 'Plants and animals use different mechanisms.' }
            ],
            labOrDemo: {
              title: 'Mitosis Model',
              time: '30 min',
              materials: 'Beads, string, paper circles, markers',
              steps: [
                'Model chromosomes with beads.',
                'Show cohesin holding sister chromatids.',
                'Cut cohesin and pull beads apart.',
                'Model cleavage furrow and cell plate.',
                'Explain equal segregation.'
              ],
              takeaway: 'Mitosis produces two identical nuclei.'
            }
          }
        ),
        S('Cyclin-CDK Oscillators, p53 & Oncogenesis',
          [
            'The cell cycle is controlled by cyclins and cyclin-dependent kinases (CDKs).',
            'The G1 restriction point commits a cell to division.',
            'MPF (Cdk1 + Cyclin B) triggers entry into mitosis.',
            'p53 can pause the cycle for DNA repair or trigger apoptosis.',
            'Rb is a tumor suppressor, and RAS is an oncogene; cancer follows a multi-hit model.'
          ],
          [
            ['restriction point', 'The G1 checkpoint that commits a cell to division.'],
            ['cyclin', 'A protein whose levels rise and fall during the cell cycle.'],
            ['cyclin-dependent kinase (CDK)', 'An enzyme activated by cyclin binding.'],
            ['MPF (maturation-promoting factor)', 'Cdk1 + Cyclin B that triggers mitosis.'],
            ['PDGF', 'Platelet-derived growth factor.'],
            ['density-dependent inhibition', 'Stopping division when cells are crowded.'],
            ['anchorage dependence', 'Needing attachment to divide.'],
            ['proto-oncogene', 'A normal gene that promotes division.'],
            ['oncogene', 'A mutated gene that causes uncontrolled division.'],
            ['RAS', 'A common oncogene.'],
            ['tumor suppressor gene', 'A gene that inhibits division or promotes repair.'],
            ['Rb protein', 'A tumor suppressor that blocks cell cycle progression.'],
            ['p53', 'A tumor suppressor that responds to DNA damage.'],
            ['metastasis', 'Spread of cancer cells.'],
            ['angiogenesis', 'Growth of new blood vessels.']
          ],
          [
            ['Cyclin-CDK Activation', 'cyclin + CDK -> active complex', String.raw`\text{cyclin} + \text{CDK} \rightarrow \text{active complex}`, 'Cyclin binding activates CDK.'],
            ['Mitosis Outcome', '2n -> 2 x 2n', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis produces two diploid cells.']
          ],
          [
            { title: 'Explain p53 Loss', prompt: 'Why does disabling p53 increase cancer risk?', steps: ['p53 normally stops damaged cells from dividing.', 'Without p53, damaged cells can keep dividing.'], answer: 'Damaged cells divide and accumulate mutations.' },
            { title: 'Compare Oncogene and Tumor Suppressor', prompt: 'How do RAS and Rb differ in cancer?', steps: ['RAS is an oncogene that promotes division when mutated.', 'Rb is a tumor suppressor that normally blocks division.'], answer: 'RAS promotes; Rb inhibits division.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which protein monitors DNA damage?', c: ['A) p53', 'B) Cyclin', 'C) ATP synthase', 'D) Cas9'], a: 'A) p53', s: 'p53 responds to DNA damage.' },
            { d: 'medium', t: 'calculation', p: 'A tissue has 10^6 cells and 0.1% undergo apoptosis per hour. How many die in 2 hours?', a: '2,000 cells', s: '0.1% of 1,000,000 = 1,000 per hour; 2 hours = 2,000.' },
            { d: 'medium', t: 'short_answer', p: 'What is the restriction point?', a: 'The G1 checkpoint where a cell commits to division.', s: 'It controls entry into S phase.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how gain-of-function and loss-of-function mutations both lead to cancer.', a: 'An oncogene gain-of-function gives constant growth signals; a tumor suppressor loss-of-function removes brakes; together they allow uncontrolled division.', s: 'Gas pedal stuck on and brakes lost.' },
            { d: 'medium', t: 'short_answer', p: 'Why is anchorage dependence important?', a: 'It prevents normal cells from dividing unless attached to a surface.', s: 'Loss of anchorage dependence is a cancer hallmark.' }
          ],
          ['bio-adv-p53-pathway'],
          {
            overview: [
              'Cyclins and CDKs control cell cycle timing. The restriction point and MPF commit cells to division.',
              'p53 and Rb are tumor suppressors that stop damaged cells; oncogenes such as RAS promote division.',
              'Cancer arises from multiple mutations that remove controls.'
            ],
            commonMisconceptions: [
              { myth: 'Cancer is caused by one mutation.', reality: 'Cancer usually requires multiple mutations in oncogenes and tumor suppressors.' },
              { myth: 'p53 promotes cell division.', reality: 'p53 stops division or triggers apoptosis.' }
            ],
            labOrDemo: {
              title: 'Cell Cycle Checkpoint Model',
              time: '25 min',
              materials: 'Paper circles, markers, beads',
              steps: [
                'Model G1, S, G2, and M phases.',
                'Add cyclin and CDK beads.',
                'Show p53 stopping the cycle after damage.',
                'Explain oncogene and tumor suppressor effects.',
                'Summarize multi-hit cancer.'
              ],
              takeaway: 'Checkpoints protect genome integrity.'
            }
          }
        )
      ]),
      C('Meiosis, Recombination & Karyotypic Variation', [
        S('Meiosis I Reduction & Synaptonemal Complex',
          [
            'Meiosis has two divisions that halve chromosome number and produce four haploid cells.',
            'The synaptonemal complex holds homologous chromosomes together during prophase I.',
            'Crossing over creates recombinant chromatids and increases genetic variation.',
            'Independent assortment gives 2^n possible gamete combinations.',
            'Cohesin persists at centromeres until anaphase II to ensure proper segregation.'
          ],
          [
            ['homologous chromosomes', 'Chromosomes with the same genes but possibly different alleles.'],
            ['synapsis', 'Pairing of homologous chromosomes.'],
            ['synaptonemal complex', 'A protein structure that holds homologs together.'],
            ['tetrad (bivalent)', 'A pair of homologous chromosomes with four chromatids.'],
            ['chiasmata', 'Points where crossing over occurs.'],
            ['crossing-over', 'Exchange of DNA between nonsister chromatids.'],
            ['recombinant chromatid', 'A chromatid with new allele combinations.'],
            ['reduction division', 'Meiosis I, which halves chromosome number.'],
            ['equational division', 'Meiosis II, which separates sister chromatids.'],
            ['independent assortment', 'Random orientation of homologous pairs.'],
            ['random fertilization', 'Random union of gametes.'],
            ['alteration of generations', 'Alternation between haploid and diploid stages.']
          ],
          [
            ['Gamete Combinations', 'Combinations = 2^n', String.raw`\text{Combinations} = 2^n`, 'n = number of homologous pairs.'],
            ['Meiosis Divisions', 'Meiosis I: 2n -> n; Meiosis II: chromatids separate', String.raw`\text{I: } 2n \rightarrow n \quad \text{II: chromatids separate}`, 'Two divisions halve chromosome number.']
          ],
          [
            { title: 'Count Gametes', prompt: 'An organism has 4 chromosome pairs. How many gamete combinations are possible from independent assortment?', steps: ['Use 2^n.', '2^4 = 16 combinations.'], answer: '16 combinations' },
            { title: 'Explain Synapsis', prompt: 'Why is the synaptonemal complex important?', steps: ['It holds homologous chromosomes close together.', 'This allows crossing over and proper segregation.'], answer: 'It enables crossing over and segregation.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'During which phase does crossing over occur?', c: ['A) Prophase I', 'B) Metaphase II', 'C) Anaphase II', 'D) Telophase I'], a: 'A) Prophase I', s: 'Crossing over happens in prophase I.' },
            { d: 'medium', t: 'calculation', p: 'An organism has 23 chromosome pairs. How many gamete combinations are possible?', a: '2^23 ≈ 8.4 million', s: '2^23 = 8,388,608.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between reduction and equational division?', a: 'Meiosis I reduces chromosome number; meiosis II separates sister chromatids.', s: 'Reduction then equational.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how crossing over and independent assortment produce genetic variation.', a: 'Crossing over creates recombinant chromatids; independent assortment randomly distributes maternal and paternal chromosomes; together they make gametes genetically unique.', s: 'Explain both mechanisms.' },
            { d: 'medium', t: 'short_answer', p: 'Why does cohesin persist at centromeres until anaphase II?', a: 'It keeps sister chromatids attached until the second division.', s: 'Proper meiosis II segregation requires centromeric cohesin.' }
          ],
          ['bio-adv-synapsis'],
          {
            overview: [
              'Meiosis produces four haploid gametes through two divisions.',
              'The synaptonemal complex and crossing over create genetic recombination.',
              'Independent assortment and random fertilization further increase variation.'
            ],
            commonMisconceptions: [
              { myth: 'Meiosis produces identical cells.', reality: 'Meiosis produces genetically unique haploid cells.' },
              { myth: 'Crossing over happens in mitosis.', reality: 'Crossing over occurs in meiosis I.' }
            ],
            labOrDemo: {
              title: 'Meiosis Model',
              time: '30 min',
              materials: 'Beads, string, paper, markers',
              steps: [
                'Model homologous chromosomes.',
                'Show synapsis and crossing over.',
                'Separate homologs in meiosis I.',
                'Separate sister chromatids in meiosis II.',
                'Count gamete combinations.'
              ],
              takeaway: 'Meiosis creates genetic variation.'
            }
          }
        ),
        S('Nondisjunction, Structural Rearrangements & Ploidy',
          [
            'Nondisjunction in meiosis I or II causes aneuploidy, such as trisomy or monosomy.',
            'Structural rearrangements include deletion, duplication, inversion, and reciprocal translocation.',
            'Polyploidy is common in plants and can create new species.',
            'The Philadelphia chromosome is a reciprocal translocation associated with cancer.',
            'Karyotypes reveal chromosome number and large structural changes.'
          ],
          [
            ['nondisjunction', 'Failure of chromosomes or chromatids to separate properly.'],
            ['aneuploidy', 'Having an abnormal chromosome number.'],
            ['trisomy', 'Having three copies of a chromosome.'],
            ['monosomy', 'Having one copy of a chromosome.'],
            ['polyploidy', 'Having more than two sets of chromosomes.'],
            ['allopolyploid', 'A polyploid with chromosome sets from different species.'],
            ['deletion', 'Loss of a chromosome segment.'],
            ['duplication', 'Repetition of a chromosome segment.'],
            ['inversion', 'Reversal of a chromosome segment.'],
            ['reciprocal translocation', 'Exchange of segments between two chromosomes.'],
            ['karyotype', 'A picture of chromosomes arranged in pairs.'],
            ['Down syndrome', 'Trisomy 21.'],
            ['Turner syndrome', 'Monosomy X.'],
            ['Klinefelter syndrome', 'XXY condition.']
          ],
          [
            ['Nondisjunction Outcomes', 'trisomy 2n+1; monosomy 2n-1', String.raw`2n+1 \text{ (trisomy)} \quad 2n-1 \text{ (monosomy)}`, 'Wrong segregation changes chromosome number.'],
            ['Aneuploidy & Polyploidy', 'Trisomy = 2n + 1 | Monosomy = 2n − 1 | Polyploidy = 3n, 4n', String.raw`\text{Trisomy: } 2n + 1,\quad \text{Monosomy: } 2n - 1,\quad \text{Polyploidy: } 3n, 4n`, 'n = haploid chromosome number']
          ],
          [
            { title: 'Identify a Mutation', prompt: 'A chromosome segment ABCDEFG becomes ABEDCFG. What mutation is this?', steps: ['The segment CDE is reversed.', 'A reversed segment is an inversion.'], answer: 'Inversion' },
            { title: 'Diagnose a Karyotype', prompt: 'A karyotype shows three copies of chromosome 21. What condition is this?', steps: ['Three copies of chromosome 21 is trisomy 21.', 'Trisomy 21 causes Down syndrome.'], answer: 'Down syndrome (trisomy 21)' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a karyotype used to show?', c: ['A) Chromosome number and structure', 'B) Blood type', 'C) Height', 'D) Protein sequence'], a: 'A) Chromosome number and structure', s: 'A karyotype displays chromosomes.' },
            { d: 'medium', t: 'calculation', p: 'A gamete receives 24 chromosomes in a species with 2n = 46. Is it normal?', a: 'No; normal gamete has 23.', s: 'Haploid number is 23; 24 means an extra chromosome.' },
            { d: 'medium', t: 'short_answer', p: 'Why can a male show an X-linked recessive trait with one copy?', a: 'Males are hemizygous for X-linked genes.', s: 'They have only one X.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A pedigree shows an X-linked recessive trait in males across generations. Explain how the pattern supports X-linked inheritance.', a: 'Affected males inherit the allele from carrier mothers; males cannot pass X-linked alleles to sons; the trait skips generations through carriers.', s: 'Trace carrier mother to affected son.' },
            { d: 'medium', t: 'short_answer', p: 'What is allopolyploidy?', a: 'Polyploidy from chromosome sets of different species.', s: 'It can create new plant species.' }
          ],
          ['bio-adv-chrom-mut'],
          {
            overview: [
              'Chromosomal mutations and nondisjunction cause genetic disorders and variation.',
              'Structural rearrangements alter chromosome segments.',
              'Polyploidy is especially important in plant evolution.'
            ],
            commonMisconceptions: [
              { myth: 'All chromosomal changes are harmful.', reality: 'Some changes, such as polyploidy, can create new species.' },
              { myth: 'Nondisjunction only happens in meiosis I.', reality: 'It can happen in meiosis I or II.' }
            ],
            labOrDemo: {
              title: 'Karyotype Analysis',
              time: '30 min',
              materials: 'Karyotype images, scissors, paper, markers',
              steps: [
                'Cut out chromosomes from a karyotype.',
                'Pair them by size and shape.',
                'Identify any extra or missing chromosomes.',
                'Name the condition if present.',
                'Explain how karyotypes diagnose disorders.'
              ],
              takeaway: 'Karyotypes reveal chromosome number and structure.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 6: Classical, Quantitative & Epigenetic Genetics',
    summary: 'Apply probability, linkage, sex-linked inheritance, and epigenetics to genetic problems.',
    chapters: [
      C('Quantitative Mendelian Genetics & Chi-Square', [
        S('Probability Laws, Dihybrid Crosses & Chi-Square Testing',
          [
            'Mendel’s laws of segregation and independent assortment predict inheritance patterns.',
            'The forked-line method simplifies trihybrid crosses.',
            'Test crosses reveal unknown genotypes.',
            'Chi-square compares observed and expected counts.',
            'Degrees of freedom and critical values determine whether to reject the null hypothesis.'
          ],
          [
            ['true-breeding', 'Organisms that produce identical offspring when self-fertilized.'],
            ['hybrid', 'Offspring of two different true-breeding parents.'],
            ['P/F1/F2 generation', 'Parental, first, and second filial generations.'],
            ['Law of Segregation', 'Alleles separate during gamete formation.'],
            ['Law of Independent Assortment', 'Alleles of different genes assort independently.'],
            ['test cross', 'Crossing an unknown genotype with a homozygous recessive.'],
            ['multiplication rule', 'Multiply probabilities of independent events.'],
            ['addition rule', 'Add probabilities of mutually exclusive events.'],
            ['chi-square statistic', 'A measure of deviation between observed and expected counts.'],
            ['expected value', 'The count predicted by a hypothesis.'],
            ['degrees of freedom', 'The number of categories minus one.'],
            ['critical value', 'The threshold for rejecting the null hypothesis.'],
            ['fail to reject', 'The conclusion when chi-square is below the critical value.']
          ],
          [
            ['Chi-Square', 'χ² = Σ (O - E)^2 / E', String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}`, 'O = observed, E = expected.'],
            ['Degrees of Freedom', 'df = n - 1', String.raw`df = n - 1`, 'n = number of categories.']
          ],
          [
            { title: 'Run Chi-Square', prompt: 'A monohybrid cross predicts 75 purple and 25 white. Observed: 82 purple, 18 white. Calculate χ².', steps: ['Purple: (82-75)^2/75 = 0.653.', 'White: (18-25)^2/25 = 1.96.', 'χ² = 2.61.'], answer: 'χ² ≈ 2.61' },
            { title: 'Decide Significance', prompt: 'With df = 1 and critical value 3.84, χ² = 2.61. What do you conclude?', steps: ['Compare 2.61 with 3.84.', '2.61 < 3.84, so fail to reject H0.'], answer: 'Fail to reject the null hypothesis.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does chi-square measure?', c: ['A) The average', 'B) Observed vs expected counts', 'C) The range', 'D) The slope'], a: 'B) Observed vs expected counts', s: 'Chi-square sums squared deviations.' },
            { d: 'medium', t: 'calculation', p: 'Observed: 45 dominant, 15 recessive. Expected: 45, 15. Compute χ².', a: '0', s: 'Each deviation is zero.' },
            { d: 'medium', t: 'short_answer', p: 'How many degrees of freedom for 4 categories?', a: '3', s: 'df = 4 - 1 = 3.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A cross gives 268 tall and 92 short. Test the 3:1 ratio.', a: 'Expected tall 270, short 90; χ² = 0.059; df = 1; critical value 3.84; fail to reject 3:1.', s: 'Show expected counts and comparison.' },
            { d: 'medium', t: 'short_answer', p: 'Why is a test cross useful?', a: 'It reveals the genotype of an organism with a dominant phenotype.', s: 'A recessive partner exposes hidden alleles.' }
          ],
          ['bio-adv-chi-square'],
          {
            overview: [
              'Mendelian genetics uses probability to predict inheritance.',
              'Chi-square tests whether observed data fit a genetic model.',
              'Test crosses and forked-line methods extend Mendel’s laws to complex traits.'
            ],
            commonMisconceptions: [
              { myth: 'A high chi-square means the hypothesis is correct.', reality: 'A high chi-square means the data deviate from the expected model.' },
              { myth: 'Independent assortment always happens.', reality: 'Linked genes do not assort independently.' }
            ],
            labOrDemo: {
              title: 'Chi-Square with Coins',
              time: '25 min',
              materials: 'Coins, cups, data table',
              steps: [
                'Flip two coins 100 times.',
                'Record outcomes as HH, HT, TH, TT.',
                'Compare observed counts with 1:1:1:1 expectations.',
                'Calculate chi-square.',
                'Decide whether to reject the null hypothesis.'
              ],
              takeaway: 'Chi-square tests observed vs expected counts.'
            }
          }
        ),
        S('Gene Mapping, Linkage & Recombination Frequency',
          [
            'Linked genes are close together on the same chromosome and do not assort independently.',
            'Recombination frequency measures how often crossing over separates linked genes.',
            'One percent recombination equals one map unit (centimorgan).',
            'Three-point crosses determine gene order and distances.',
            'Recombination frequency cannot exceed 50%, even for genes far apart.'
          ],
          [
            ['linked genes', 'Genes close together on the same chromosome.'],
            ['parental phenotype', 'The phenotype of the original parents.'],
            ['recombinant phenotype', 'A phenotype produced by crossing over.'],
            ['recombination frequency', 'Recombinants divided by total offspring.'],
            ['genetic map', 'A diagram showing gene order and distances.'],
            ['linkage map', 'A map based on recombination frequency.'],
            ['map unit (centimorgan)', '1% recombination.'],
            ['three-point cross', 'A cross tracking three genes to determine order.'],
            ['epistasis', 'One gene masks the effect of another.'],
            ['pleiotropy', 'One gene affects multiple traits.'],
            ['polygenic trait', 'A trait controlled by many genes.'],
            ['quantitative character', 'A trait that varies continuously.'],
            ['norm of reaction', 'The range of phenotypes a genotype can produce.']
          ],
          [
            ['Recombination Frequency', 'RF (%) = (Recombinants / Total) x 100%', String.raw`\text{RF (\%)} = \dfrac{\text{Recombinants}}{\text{Total}} \times 100\%`, 'Measures crossing over between genes.'],
            ['Map Units', '1% recombination = 1 cM', String.raw`1\% \text{ recombination} = 1\,\text{cM}`, 'Centimorgans measure genetic distance.']
          ],
          [
            { title: 'Calculate Recombination Frequency', prompt: 'In a test cross, 40 of 200 offspring are recombinant. Find RF.', steps: ['RF = 40 / 200 = 0.20.', 'Convert to percent: 20%.'], answer: '20% (20 cM)' },
            { title: 'Explain Epistasis', prompt: 'In Labrador retrievers, one gene can mask coat color. What is this called?', steps: ['One gene masks the effect of another.', 'This interaction is epistasis.'], answer: 'Epistasis' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a centimorgan?', c: ['A) 1% recombination', 'B) 100 base pairs', 'C) One gene', 'D) One chromosome'], a: 'A) 1% recombination', s: '1 cM equals 1% recombination.' },
            { d: 'medium', t: 'calculation', p: 'If 18 of 120 offspring are recombinant, what is RF?', a: '15%', s: '18 / 120 = 0.15 = 15%.' },
            { d: 'medium', t: 'short_answer', p: 'Why can RF not exceed 50%?', a: 'Genes far apart behave as if unlinked, so recombination maxes out at 50%.', s: '50% is the unlinked ceiling.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how a three-point cross determines gene order.', a: 'Compare recombination frequencies among three genes; the gene with the highest pairwise RF is in the middle, and distances are additive.', s: 'Use pairwise RF values to order genes.' },
            { d: 'medium', t: 'short_answer', p: 'What is pleiotropy?', a: 'One gene affects multiple traits.', s: 'Pleiotropy has multiple phenotypic effects.' }
          ],
          ['bio-adv-gene-map'],
          {
            overview: [
              'Linked genes are inherited together unless crossing over separates them.',
              'Recombination frequency and map units measure genetic distance.',
              'Epistasis, pleiotropy, and polygenic inheritance complicate simple Mendelian ratios.'
            ],
            commonMisconceptions: [
              { myth: 'Linked genes never recombine.', reality: 'They recombine at a frequency proportional to their distance.' },
              { myth: 'Recombination frequency can reach 100%.', reality: 'It maxes out at 50%.' }
            ],
            labOrDemo: {
              title: 'Gene Mapping with Beads',
              time: '30 min',
              materials: 'Beads, string, paper, markers',
              steps: [
                'Model two linked genes on a chromosome.',
                'Simulate crossing over between them.',
                'Count recombinant and parental offspring.',
                'Calculate recombination frequency.',
                'Convert to map units.'
              ],
              takeaway: 'Recombination frequency estimates genetic distance.'
            }
          }
        )
      ]),
      C('Non-Nuclear Inheritance, X-Inactivation & Epigenetics', [
        S('Sex-Linked Inheritance, X-Inactivation & Pedigree Analysis',
          [
            'Autosomal and sex-linked traits follow different inheritance patterns.',
            'Males are hemizygous for X-linked genes.',
            'X-inactivation (Lyon hypothesis) randomly silences one X in females, forming a Barr body.',
            'Calico cats show mosaicism from X-inactivation.',
            'Pedigrees use symbols to trace traits through families.'
          ],
          [
            ['hemizygous', 'Having only one copy of a gene, as in males for X-linked genes.'],
            ['X-linked recessive', 'A recessive trait on the X chromosome.'],
            ['X-linked dominant', 'A dominant trait on the X chromosome.'],
            ['Y-linked', 'A trait carried on the Y chromosome.'],
            ['Barr body', 'The inactivated X chromosome in female cells.'],
            ['X-inactivation', 'Random silencing of one X chromosome in females.'],
            ['XIST gene', 'The gene that initiates X-inactivation.'],
            ['mosaicism', 'A mixture of cells with different active X chromosomes.'],
            ['carrier', 'A heterozygote who does not show a recessive trait.'],
            ['pedigree', 'A diagram showing inheritance in a family.'],
            ['penetrance', 'The percentage of individuals with a genotype who show the phenotype.'],
            ['expressivity', 'The degree to which a genotype is expressed.']
          ],
          [
            ['X-Linked Cross', 'carrier mother X^C X^c x normal father X^C Y -> 1/2 sons affected', String.raw`X^C X^c \times X^C Y \rightarrow \tfrac{1}{2} \text{ sons affected}`, 'Half of sons inherit the recessive allele.'],
            ['Barr Body', 'one active X + one Barr body in female cells', String.raw`\text{one active X} + \text{one Barr body}`, 'Females inactivate one X.']
          ],
          [
            { title: 'Predict X-Linked Inheritance', prompt: 'A carrier mother and normal father have a son. What is the chance he is affected?', steps: ['The mother can pass either X^C or X^c.', 'The son receives Y from the father, so half receive X^c.'], answer: '50% chance' },
            { title: 'Explain Calico Cats', prompt: 'Why are calico cats almost always female?', steps: ['Coat color genes are X-linked.', 'X-inactivation creates patches of different colors.'], answer: 'X-inactivation produces mosaic coat colors.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a Barr body?', c: ['A) An active X', 'B) An inactivated X', 'C) A Y chromosome', 'D) A centromere'], a: 'B) An inactivated X', s: 'A Barr body is an inactive X.' },
            { d: 'medium', t: 'calculation', p: 'A carrier mother and normal father have 4 children. How many sons are expected to be affected?', a: '1 son', s: 'Half of sons are affected; with 2 sons expected, 1 is affected.' },
            { d: 'medium', t: 'short_answer', p: 'What is mosaicism?', a: 'A mixture of cells with different active X chromosomes.', s: 'X-inactivation creates mosaic females.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how X-inactivation affects gene expression in females.', a: 'One X is randomly inactivated in each cell, so females are mosaics for X-linked traits and dosage is balanced with males.', s: 'Random silencing balances X dosage.' },
            { d: 'medium', t: 'short_answer', p: 'What does penetrance measure?', a: 'The percentage of individuals with a genotype who show the phenotype.', s: 'Penetrance is not always 100%.' }
          ],
          ['bio-adv-x-inactivation'],
          {
            overview: [
              'Sex-linked inheritance follows different patterns in males and females.',
              'X-inactivation balances gene dosage and creates mosaic females.',
              'Pedigrees help trace inheritance and identify carriers.'
            ],
            commonMisconceptions: [
              { myth: 'Females express both X chromosomes fully.', reality: 'One X is inactivated in each cell.' },
              { myth: 'X-linked traits pass from father to son.', reality: 'Fathers pass Y, not X, to sons.' }
            ],
            labOrDemo: {
              title: 'Pedigree Analysis',
              time: '30 min',
              materials: 'Pedigree charts, markers, paper',
              steps: [
                'Draw a three-generation pedigree.',
                'Mark affected and carrier individuals.',
                'Determine whether the trait is autosomal or X-linked.',
                'Predict risk for future children.',
                'Explain your reasoning.'
              ],
              takeaway: 'Pedigrees reveal inheritance patterns.'
            }
          }
        ),
        S('Extranuclear Inheritance & Genomic Imprinting',
          [
            'Mitochondrial and chloroplast DNA are inherited maternally.',
            'Extranuclear inheritance does not follow Mendelian ratios.',
            'Genomic imprinting silences alleles depending on parental origin.',
            'Igf2 is a classic imprinted gene expressed from the paternal allele.',
            'Epigenetic tags such as DNA methylation and histone acetylation change expression without changing DNA sequence.'
          ],
          [
            ['extranuclear DNA', 'DNA outside the nucleus, such as in mitochondria.'],
            ['mitochondrial DNA (mtDNA)', 'Circular DNA in mitochondria.'],
            ['cytoplasmic inheritance', 'Inheritance of organelle DNA.'],
            ['maternal inheritance', 'Inheritance of mitochondrial or chloroplast DNA from the mother.'],
            ['genomic imprinting', 'Silencing of an allele based on parental origin.'],
            ['DNA methylation', 'Addition of methyl groups to DNA, often silencing genes.'],
            ['histone acetylation', 'Addition of acetyl groups to histones, often activating genes.'],
            ['epigenetic tag', 'A chemical modification that affects gene expression.'],
            ['heterochromatin', 'Tightly packed, inactive chromatin.'],
            ['euchromatin', 'Loosely packed, active chromatin.'],
            ['somatic mosaic', 'A mixture of cells with different genotypes in one body.'],
            ['epigenetic inheritance', 'Transmission of gene expression states without DNA sequence change.']
          ],
          [
            ['Imprinting', 'maternal allele silenced, paternal allele expressed', String.raw`\text{maternal silenced} \rightarrow \text{paternal expressed}`, 'Imprinting depends on parental origin.'],
            ['Epigenetic Tag', 'methylation silences; acetylation activates', String.raw`\text{methylation} \rightarrow \text{silence} \quad \text{acetylation} \rightarrow \text{activate}`, 'Chemical tags regulate expression.']
          ],
          [
            { title: 'Explain Maternal Inheritance', prompt: 'Why do mitochondrial disorders pass from mother to all children?', steps: ['Mitochondria come from the egg.', 'Sperm mitochondria are usually not inherited.'], answer: 'Mitochondria are inherited from the mother.' },
            { title: 'Explain Imprinting', prompt: 'In mice, Igf2 is expressed only from the paternal allele. What does this show?', steps: ['The maternal allele is silenced.', 'Expression depends on parental origin.'], answer: 'Genomic imprinting.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which DNA is inherited maternally?', c: ['A) Nuclear DNA', 'B) Mitochondrial DNA', 'C) Y chromosome', 'D) Plasmid DNA'], a: 'B) Mitochondrial DNA', s: 'Mitochondria come from the egg.' },
            { d: 'medium', t: 'calculation', p: 'If a mother has a mitochondrial mutation, what percentage of her children inherit it?', a: '100%', s: 'All children inherit maternal mitochondria.' },
            { d: 'medium', t: 'short_answer', p: 'How does DNA methylation affect gene expression?', a: 'It usually silences genes by making chromatin more compact.', s: 'Methylation often turns genes off.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how epigenetic inheritance can be passed to daughter cells without changing DNA sequence.', a: 'Epigenetic tags such as methylation and acetylation are copied during cell division, so gene expression patterns are inherited even though the DNA sequence stays the same.', s: 'Tags are maintained through division.' },
            { d: 'medium', t: 'short_answer', p: 'What is an epigenetic tag?', a: 'A chemical modification that affects gene expression.', s: 'Tags regulate expression without changing sequence.' }
          ],
          ['bio-adv-imprinting'],
          {
            overview: [
              'Extranuclear inheritance follows maternal patterns for mitochondria and chloroplasts.',
              'Genomic imprinting silences alleles based on parental origin.',
              'Epigenetic tags regulate gene expression without changing DNA sequence.'
            ],
            commonMisconceptions: [
              { myth: 'Mitochondrial DNA follows Mendelian ratios.', reality: 'It is inherited maternally.' },
              { myth: 'Epigenetic changes alter DNA sequence.', reality: 'They change expression, not sequence.' }
            ],
            labOrDemo: {
              title: 'Epigenetic Model',
              time: '25 min',
              materials: 'Paper strips, markers, methyl group labels',
              steps: [
                'Model a gene with paper.',
                'Add methyl tags to silence it.',
                'Remove tags to reactivate it.',
                'Explain inheritance of tags.',
                'Discuss environmental effects.'
              ],
              takeaway: 'Epigenetic tags regulate expression.'
            }
          }
        )
      ])
    ]
  }
];