// advanced.part3.mjs — advanced unit 3 (chapters 9–13).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart3 = [
  {
    title: 'Unit 3: Genetics & Information Flow',
    summary: 'Regulate the cell cycle, model meiosis and inheritance, and analyze molecular genetics and gene expression.',
    chapters: [
      C('Cell Cycle Checkpoints, Mitosis & Apoptosis', [
        S('Cell Cycle Checkpoints & Regulation',
          [
            'The cell cycle is controlled by cyclins, CDKs, and checkpoints that verify conditions before each stage.',
            'The G1 checkpoint checks cell size, nutrients, and DNA damage; the G2 checkpoint checks DNA replication and damage; the M checkpoint checks chromosome alignment.',
            'p53 is a tumor suppressor protein that can pause the cell cycle for DNA repair or trigger apoptosis.',
            'Loss of checkpoint control can lead to uncontrolled division and cancer.'
          ],
          [
            ['CDK', 'A cyclin-dependent kinase that becomes active when bound to a cyclin and triggers cell cycle progress.'],
            ['G1 checkpoint', 'The restriction point where a cell checks size, nutrients, and DNA before committing to division.'],
            ['Tumor suppressor gene', 'A gene that normally inhibits cell division or promotes repair; loss of function can cause cancer.'],
            ['Proto-oncogene', 'A normal gene that promotes cell division; a mutation can turn it into an oncogene.'],
            ['Apoptosis', 'Programmed cell death triggered when damage cannot be repaired.']
          ],
          [
            ['Cyclin-CDK Activation', 'cyclin + CDK → active complex', String.raw`\text{cyclin} + \text{CDK} \rightarrow \text{active complex}`, 'Cyclin binding activates CDK to phosphorylate target proteins.'],
            ['Mitosis Outcome', '2n → 2 × 2n', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis produces two genetically identical diploid cells.']
          ],
          [
            { title: 'Explain the G2 Checkpoint', prompt: 'A cell has just finished S phase, but its DNA has a double-strand break. What happens at the G2 checkpoint?', steps: ['The G2 checkpoint detects incomplete replication or DNA damage.', 'The cell pauses for repair; if repair fails, it may undergo apoptosis instead of entering mitosis.'], answer: 'The cell pauses for repair, or undergoes apoptosis if repair fails.' },
            { title: 'Predict the Effect of p53 Loss', prompt: 'Why does a mutation that disables p53 increase cancer risk?', steps: ['p53 normally stops cells with damaged DNA from dividing.', 'Without p53, damaged cells can keep dividing, passing on mutations that lead to cancer.'], answer: 'Damaged cells divide instead of stopping, allowing mutations to accumulate.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which protein monitors DNA damage and can stop the cell cycle?', c: ['A) p53', 'B) Cyclin', 'C) ATP synthase', 'D) Cas9'], a: 'A) p53', s: 'p53 is a tumor suppressor that halts the cycle for DNA repair.' },
            { d: 'medium', t: 'calculation', p: 'A tissue has 10⁶ cells, and 0.1% undergo apoptosis per hour. How many cells die in 2 hours?', a: '2,000 cells', s: '0.1% of 1,000,000 = 1,000 per hour; 2 hours = 2,000 cells.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how a gain-of-function mutation in a proto-oncogene and a loss-of-function mutation in a tumor suppressor gene can both lead to cancer.', a: 'A proto-oncogene mutation can make a growth-promoting protein permanently active, giving continuous division signals; a tumor suppressor mutation removes a brake that normally stops division or triggers repair/apoptosis; together they allow uncontrolled division, and additional mutations lead to tumors.', s: 'Explain balanced controls: gas pedal stuck on vs. brakes lost.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a cell with damaged DNA pause at a checkpoint instead of dividing right away?', a: 'Pausing allows repair before replication or division, so damaged DNA is not copied or passed to daughter cells.', s: 'Checkpoints protect genome integrity.' }
          ],
          ['mitosis-stages']
        ),
        S('Mitosis, Chromosome Segregation & Apoptosis',
          [
            'During prophase, chromatin condenses, the nucleolus disappears, and the spindle forms.',
            'During metaphase, chromosomes align at the metaphase plate; during anaphase, sister chromatids separate to opposite poles.',
            'Cytokinesis in animal cells uses a cleavage furrow, while plant cells build a cell plate.',
            'Apoptosis is carried out by caspases and avoids inflammation by packaging cellular contents into vesicles.'
          ],
          [
            ['Metaphase plate', 'The plane midway between spindle poles where chromosomes align.'],
            ['Spindle fiber', 'A microtubule that attaches to chromosomes and pulls chromatids apart.'],
            ['Cleavage furrow', 'The inward pinch of the membrane during animal cytokinesis.'],
            ['Caspase', 'A protease that executes apoptosis.'],
            ['Anchorage dependence', 'The requirement that most normal cells must attach to a surface before dividing.']
          ],
          [
            ['Chromosome Count', 'sister chromatids separate → equal sets', String.raw`2n \rightarrow 2 \times 2n`, 'Mitosis gives each daughter cell the full diploid set.'],
            ['Cytokinesis Types', 'animal = furrow · plant = cell plate', String.raw`\text{animal: cleavage furrow} \quad \text{plant: cell plate}`, 'Animal cells pinch inward; plant cells build a new wall.']
          ],
          [
            { title: 'Compare Plant and Animal Cytokinesis', prompt: 'How does cytokinesis differ between plant and animal cells?', steps: ['Animal cells pinch inward with a cleavage furrow because they have no cell wall.', 'Plant cells build a cell plate in the middle that becomes a new cell wall.'], answer: 'Animal cells form a cleavage furrow; plant cells form a cell plate.' },
            { title: 'Explain Anchorage Dependence', prompt: 'Why do normal cells stop dividing when lifted off a culture dish, but cancer cells keep dividing?', steps: ['Normal cells need to attach to a surface before dividing, which is anchorage dependence.', 'Cancer cells have lost that control and divide even without attachment.'], answer: 'Normal cells require attachment to divide; cancer cells have lost anchorage dependence.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What structure forms in plant cells during cytokinesis?', c: ['A) Cleavage furrow', 'B) Cell plate', 'C) Spindle pole', 'D) Nucleolus'], a: 'B) Cell plate', s: 'Plant cells build a cell plate that becomes a new cell wall.' },
            { d: 'medium', t: 'calculation', p: 'A cell has 16 chromosomes at G1. How many chromosomes are in each daughter cell after mitosis?', a: '16 chromosomes', s: 'Mitosis preserves the chromosome number.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A researcher observes that a drug stops cells at metaphase. Explain which mitotic process the drug most likely blocks and what would happen to chromosome number if cells slipped past the block.', a: 'The drug likely blocks spindle fiber attachment or function, preventing anaphase; if cells bypass the spindle checkpoint without proper attachment, chromosomes segregate unequally, producing aneuploid daughter cells with too many or too few chromosomes.', s: 'Connect metaphase alignment with spindle checkpoint and aneuploidy if bypassed.' },
            { d: 'medium', t: 'short_answer', p: 'Why does apoptosis not cause inflammation while cell necrosis does?', a: 'Apoptosis packages the cell into tidy vesicles that are cleared by phagocytes, while necrosis bursts the cell and releases contents that irritate surrounding tissue.', s: 'Apoptosis is clean and controlled; necrosis is messy.' }
          ],
          ['mitosis-stages']
        )
      ]),
      C('Meiosis, Crossing Over & Chromosomal Inheritance', [
        S('Meiosis & Sources of Genetic Variation',
          [
            'Meiosis has two divisions that halve the chromosome number and produce four haploid cells.',
            'Crossing over in prophase I exchanges segments between homologous chromosomes and creates recombinant chromatids.',
            'Independent assortment in metaphase I randomly distributes maternal and paternal chromosomes into gametes.',
            'Random fertilization further increases genetic variation in offspring.'
          ],
          [
            ['Crossing over', 'Exchange of DNA segments between homologous nonsister chromatids in prophase I.'],
            ['Chiasma', 'The point where homologous chromatids cross over and exchange segments.'],
            ['Independent assortment', 'The random orientation of homologous pairs in metaphase I.'],
            ['Recombinant chromatid', 'A chromatid with a new combination of alleles after crossing over.'],
            ['Synaptonemal complex', 'A protein structure that holds homologous chromosomes together during synapsis.']
          ],
          [
            ['Gamete Combinations', '2ⁿ', String.raw`2^n`, 'n = number of homologous pairs; independent assortment gives 2ⁿ gamete combinations.'],
            ['Meiosis Divisions', 'Meiosis I: homologs separate · Meiosis II: sister chromatids separate', String.raw`\text{I: } 2n \rightarrow n \quad \text{II: chromatids separate}`, 'Two divisions halve chromosome number and separate chromatids.'],
            ['Genetic Variation', 'crossing over + independent assortment + random fertilization', String.raw`\text{variation} = \text{crossing over} + \text{independent assortment} + \text{random fertilization}`, 'Three main sources of variation in sexual reproduction.']
          ],
          [
            { title: 'Count Genetically Distinct Gametes', prompt: 'An organism has 3 chromosome pairs, and crossing over is ignored. How many different gamete chromosome combinations are possible?', steps: ['Each pair can be sorted independently, giving 2 choices per pair.', 'Number of combinations = 2³ = 8.'], answer: '8 combinations' },
            { title: 'Compare Meiosis I and II', prompt: 'Which division reduces the chromosome number from diploid to haploid?', steps: ['Meiosis I separates homologous chromosomes, cutting the chromosome number in half.', 'Meiosis II separates sister chromatids without changing chromosome number further.'], answer: 'Meiosis I' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'During which phase does crossing over occur?', c: ['A) Prophase I', 'B) Metaphase II', 'C) Anaphase II', 'D) Telophase I'], a: 'A) Prophase I', s: 'Crossing over happens in prophase I of meiosis.' },
            { d: 'medium', t: 'calculation', p: 'An organism has 23 pairs of chromosomes. How many gamete combinations are possible from independent assortment alone?', a: '2²³ ≈ 8.4 million combinations', s: '2²³ = 8,388,608 combinations.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how crossing over and independent assortment produce genetic variation in gametes.', a: 'Crossing over swaps alleles between homologous chromatids in prophase I, creating recombinant chromosomes with new allele combinations; independent assortment randomly aligns each homologous pair in metaphase I, producing 2ⁿ possible chromosome combinations; together they make gametes genetically different from each other and from the parents.', s: 'Explain both mechanisms and the resulting new allele combinations.' },
            { d: 'medium', t: 'short_answer', p: 'Why does meiosis produce four cells instead of two?', a: 'Meiosis has two rounds of division: meiosis I separates homologous chromosomes, and meiosis II separates sister chromatids, producing four haploid cells.', s: 'Two divisions yield four haploid gametes.' }
          ]
        ),
        S('Chromosomal Inheritance & Abnormalities',
          [
            'Chromosomal mutations include deletions, duplications, inversions, and translocations that change chromosome structure.',
            'Nondisjunction in meiosis I or II causes aneuploidy, such as trisomy or monosomy.',
            'Sex-linked traits carried on the X chromosome follow different inheritance patterns in males and females.',
            'Pedigrees and karyotypes are used to trace and diagnose chromosomal and genetic conditions.'
          ],
          [
            ['Karyotype', 'A picture of an organism’s chromosomes arranged in pairs by size.'],
            ['Nondisjunction', 'The failure of chromosome pairs or chromatids to separate properly during meiosis.'],
            ['Translocation', 'The movement of a chromosome segment to a different chromosome.'],
            ['Inversion', 'A chromosome mutation in which a segment is reversed.'],
            ['Sex-linked gene', 'A gene located on a sex chromosome, usually the X chromosome.']
          ],
          [
            ['Nondisjunction Outcomes', 'trisomy 2n+1 · monosomy 2n−1', String.raw`2n+1 \text{ (trisomy)} \quad 2n-1 \text{ (monosomy)}`, 'Wrong segregation gives gametes with an extra or missing chromosome.'],
            ['X-Linked Cross', 'carrier mother XᶜX × normal father XY → 1/2 sons affected', String.raw`X^C X^c \times X^C Y \rightarrow \tfrac{1}{2} \text{ sons affected}`, 'Half of sons inherit the recessive allele on the X from a carrier mother.']
          ],
          [
            { title: 'Identify the Chromosome Mutation', prompt: 'A chromosome segment ABCDEFG becomes ABEDCFG. What type of mutation is this?', steps: ['The segment CDE has been reversed to EDC, and its position in the sequence changed order.', 'A reversed segment within a chromosome is an inversion.'], answer: 'Inversion (with rearrangement of segment order)' },
            { title: 'Karyotype Diagnosis', prompt: 'A karyotype shows three copies of chromosome 21. What condition does this indicate?', steps: ['Three copies of chromosome 21 is trisomy 21.', 'Trisomy 21 causes Down syndrome.'], answer: 'Trisomy 21 (Down syndrome)' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is a karyotype used to show?', c: ['A) An organism’s chromosome number and structure', 'B) Its blood type', 'C) Its height', 'D) Its protein sequence'], a: 'A) An organism’s chromosome number and structure', s: 'A karyotype displays chromosomes arranged in pairs.' },
            { d: 'medium', t: 'calculation', p: 'A gamete receives 24 chromosomes after nondisjunction in a species with 2n = 46. Is this gamete normal? How many chromosomes should a normal gamete have?', a: 'Not normal; a normal gamete has 23 chromosomes.', s: 'Haploid number is 46 ÷ 2 = 23; 24 means an extra chromosome.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A pedigree shows an X-linked recessive trait appearing in males but not females across three generations. Explain how the pedigree pattern supports X-linked recessive inheritance.', a: 'Affected males inherit the allele from carrier mothers (who are unaffected because they have one normal X); affected males cannot pass the X-linked allele to sons (they give Y), so the trait skips generations through carrier females; this pattern fits X-linked recessive inheritance better than autosomal dominant.', s: 'Trace carrier mother → affected son and absence of father-to-son transmission.' },
            { d: 'medium', t: 'short_answer', p: 'Why can a male show an X-linked recessive trait with only one copy of the allele?', a: 'Males have one X and one Y, so they have no second X chromosome with a normal allele to mask the recessive one.', s: 'Males are hemizygous for X-linked genes.' }
          ]
        )
      ]),
      C('Molecular Genetics: DNA Replication & Proofreading', [
        S('DNA Replication & Enzymes',
          [
            'DNA replication is semi-conservative, producing two molecules that each have one old and one new strand.',
            'Helicase unwinds DNA, topoisomerase relieves supercoiling, and primase lays down RNA primers.',
            'DNA polymerase III adds nucleotides to the 3′ end only, building the leading strand continuously and the lagging strand in Okazaki fragments.',
            'DNA polymerase I removes RNA primers, and ligase joins Okazaki fragments into a continuous strand.'
          ],
          [
            ['Topoisomerase', 'An enzyme that relieves the twisting strain ahead of the replication fork.'],
            ['Primase', 'An enzyme that makes short RNA primers needed to start DNA synthesis.'],
            ['Okazaki fragment', 'A short segment of DNA synthesized on the lagging strand.'],
            ['RNA primer', 'A short RNA sequence that gives DNA polymerase a starting point.'],
            ['Semi-conservative replication', 'Replication in which each new DNA molecule has one original and one new strand.']
          ],
          [
            ['Replication Direction', 'new strand grows 5′ → 3′', String.raw`5' \rightarrow 3'`, 'DNA polymerase adds nucleotides only to the 3′ end of a growing strand.'],
            ['Complementary Pairing', 'A–T · G–C', String.raw`A=T \quad G \equiv C`, 'Template bases determine the bases added to the new strand.'],
            ['Chargaff’s Rule', 'A = T · G = C', String.raw`\%A = \%T \quad \%G = \%C`, 'Equal percentages of complementary bases in double-stranded DNA.']
          ],
          [
            { title: 'Build the Complementary Strand', prompt: 'A template strand runs 3′–T A C G G A T C–5′. Write the new strand and label its ends.', steps: ['Pair each base with its complement: A pairs with T, T with A, C with G, and G with C.', 'Complement: A T G C C T A G. The new strand is antiparallel, so it runs 5′–A T G C C T A G–3′.'], answer: '5′–A T G C C T A G–3′' },
            { title: 'Explain the End-Replication Problem', prompt: 'Why does the lagging strand have a small problem at chromosome ends?', steps: ['DNA polymerase needs a primer and only extends 5′ to 3′.', 'When the last RNA primer at the 5′ end is removed, DNA polymerase cannot fill the gap, so chromosomes shorten unless telomerase adds telomere repeats.'], answer: 'The terminal primer gap cannot be filled, so telomeres protect chromosome ends.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which enzyme joins Okazaki fragments into one strand?', c: ['A) Helicase', 'B) Ligase', 'C) Primase', 'D) Amylase'], a: 'B) Ligase', s: 'DNA ligase joins the fragments.' },
            { d: 'medium', t: 'calculation', p: 'A DNA molecule has 30% adenine. What percentage is guanine?', a: '20%', s: 'A = T = 30%, so A + T = 60%; G + C = 40%, so G = 20%.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain why DNA replication is called semi-conservative and how the leading and lagging strands are synthesized differently.', a: 'Each original strand serves as a template, so each new DNA molecule keeps one old strand and one new strand; DNA polymerase adds nucleotides only 5′→3′, so the leading strand is made continuously toward the fork, while the lagging strand is made away from the fork in short Okazaki fragments that are later joined by ligase.', s: 'Explain semi-conservative meaning plus continuous vs. discontinuous synthesis.' },
            { d: 'medium', t: 'short_answer', p: 'Why is RNA primase needed before DNA polymerase can act?', a: 'DNA polymerase cannot start a new strand from scratch; it needs a short primer with a free 3′ end to add nucleotides.', s: 'Primase provides the starting 3′ end.' }
          ],
          ['dna-double-helix']
        ),
        S('Proofreading, Repair & Mutation',
          [
            'DNA polymerase proofreads newly added bases and removes most mismatched nucleotides.',
            'Mismatch repair fixes errors that escape proofreading after replication.',
            'Base excision repair and nucleotide excision repair remove damaged bases or bulky lesions.',
            'Unrepaired mutations can change protein function and may lead to disease or cancer.'
          ],
          [
            ['Proofreading', 'The ability of DNA polymerase to catch and remove a mismatched base during replication.'],
            ['Mismatch repair', 'A repair system that fixes base-pair errors after DNA replication.'],
            ['Nucleotide excision repair', 'A repair process that removes damaged DNA segments, such as UV-induced thymine dimers.'],
            ['Mutation', 'A permanent change in the DNA sequence.'],
            ['Mutagen', 'A physical or chemical agent that increases mutation rate.']
          ],
          [
            ['Mutation Rate', 'errors per base pair per replication', String.raw`\text{mutation rate} = \dfrac{\text{new mutations}}{\text{bases replicated}}`, 'Proofreading and repair lower the mutation rate dramatically.'],
            ['Repair Outcome', 'correct template → accurate copy', String.raw`\text{template strand check} \rightarrow \text{accurate repair}`, 'Repair enzymes use the complementary strand as a template.']
          ],
          [
            { title: 'Explain Why Repair Lowers Mutation Rate', prompt: 'DNA polymerase makes a mistake about 1 in 10⁵ bases, but proofreading and repair lower the final rate to about 1 in 10⁹. How?', steps: ['Proofreading removes most mismatched bases immediately after they are added.', 'Post-replication repair fixes nearly all the remaining errors, reducing the final rate to about 1 in 10⁹.'], answer: 'Proofreading and repair remove nearly all errors after replication.' },
            { title: 'Predict the Effect of a Repair Defect', prompt: 'What happens if nucleotide excision repair is defective?', steps: ['UV light causes thymine dimers that distort DNA.', 'Without excision repair, those lesions remain and cause mutations, increasing skin cancer risk.'], answer: 'DNA damage accumulates and raises the risk of mutations and cancer.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process removes a mismatched base during DNA replication?', c: ['A) Proofreading', 'B) Transcription', 'C) Translation', 'D) Osmosis'], a: 'A) Proofreading', s: 'DNA polymerase proofreads as it adds nucleotides.' },
            { d: 'medium', t: 'calculation', p: 'If the raw error rate is 1 in 100,000 bases and repair fixes 99% of errors, what is the final error rate?', a: 'About 1 in 10,000,000 bases', s: 'Remaining errors = 0.01 × 1/100,000 = 1/10,000,000.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how defects in DNA repair genes can increase cancer risk.', a: 'DNA repair genes keep mutations from accumulating; if they are defective, errors from replication and environmental damage remain in the DNA; mutations in proto-oncogenes and tumor suppressor genes build up faster, leading to loss of cell cycle control and cancer.', s: 'Connect failed repair → mutation accumulation → loss of cell cycle control.' },
            { d: 'medium', t: 'short_answer', p: 'Why do UV-induced thymine dimers cause problems if not repaired?', a: 'They distort the DNA and block or mispair during replication, causing mutations or cell death.', s: 'Thymine dimers distort the helix and cause errors.' }
          ]
        )
      ]),
      C('Gene Expression, Operons & Epigenetics', [
        S('Prokaryotic Gene Regulation & Operons',
          [
            'An operon is a group of genes controlled by one promoter and expressed together.',
            'The trp operon is repressible: tryptophan binds the repressor to turn transcription off when the amino acid is plentiful.',
            'The lac operon is inducible: lactose (as allolactose) removes the repressor, and cAMP-CAP activates transcription when glucose is low.',
            'Operator, promoter, repressor, and regulatory genes control whether operon genes are transcribed.'
          ],
          [
            ['Operon', 'A set of genes transcribed together under one promoter in prokaryotes.'],
            ['Operator', 'The DNA sequence where a repressor binds to block transcription.'],
            ['Repressor', 'A protein that binds the operator and stops transcription.'],
            ['Inducer', 'A molecule that removes a repressor and turns an operon on.'],
            ['Promoter', 'The DNA sequence where RNA polymerase binds to start transcription.']
          ],
          [
            ['Lac Operon Logic', 'lactose present + glucose low → lac ON', String.raw`\text{lactose} + \text{low glucose} \rightarrow \text{lac genes ON}`, 'The lac operon turns on only when lactose is available and glucose is scarce.'],
            ['Trp Operon Logic', 'tryptophan high → trp OFF', String.raw`\text{trp high} \rightarrow \text{repressor binds operator} \rightarrow \text{OFF}`, 'The trp operon is repressed when its product is plentiful.']
          ],
          [
            { title: 'Predict Lac Operon State', prompt: 'A bacterial cell has lactose and low glucose. Is the lac operon on or off? Explain both controls.', steps: ['Lactose binds the repressor and removes it from the operator (inducible control).', 'Low glucose raises cAMP, which with CAP activates RNA polymerase (catabolite control), so the operon is ON.'], answer: 'ON — lactose removes the repressor and low glucose activates CAP.' },
            { title: 'Predict Trp Operon State', prompt: 'A cell has plenty of tryptophan. What happens to the trp operon?', steps: ['Tryptophan acts as a corepressor and activates the trp repressor.', 'The active repressor binds the operator and blocks transcription, so the operon is OFF.'], answer: 'The trp operon is OFF (repressed).' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where does a repressor protein bind to stop transcription?', c: ['A) Promoter', 'B) Operator', 'C) Ribosome', 'D) Start codon'], a: 'B) Operator', s: 'A repressor binds the operator to block transcription.' },
            { d: 'medium', t: 'calculation', p: 'If the lac operon is on and makes 50 β-galactosidase molecules per minute, how many are made in 20 minutes?', a: '1,000 molecules', s: '50 × 20 = 1,000 molecules.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Compare how the lac operon and the trp operon respond to their respective small molecules.', a: 'The lac operon is inducible: allolactose binds the repressor and inactivates it, removing it from the operator so transcription turns on when lactose is present; the trp operon is repressible: tryptophan activates the repressor so it binds the operator and turns transcription off when tryptophan is high; both use negative control but respond in opposite directions.', s: 'Compare inducer removal vs. corepressor activation of the repressor.' },
            { d: 'medium', t: 'short_answer', p: 'Why is it efficient for bacteria to regulate operons instead of expressing all genes all the time?', a: 'Expressing genes only when needed saves energy and resources, letting cells adapt quickly to food availability.', s: 'Regulation avoids wasting energy on unneeded proteins.' }
          ]
        ),
        S('Eukaryotic Regulation & Epigenetics',
          [
            'Eukaryotic gene expression is regulated at transcription, RNA processing, translation, and protein modification.',
            'Transcription factors bind enhancers and promoters to increase or decrease transcription.',
            'Epigenetic changes such as DNA methylation and histone modification alter gene expression without changing the DNA sequence.',
            'RNA interference and alternative splicing add more control after transcription.'
          ],
          [
            ['Enhancer', 'A DNA sequence that boosts transcription when bound by activator proteins.'],
            ['DNA methylation', 'Adding methyl groups to DNA, usually turning genes off.'],
            ['Histone acetylation', 'Adding acetyl groups to histones, relaxing chromatin and increasing transcription.'],
            ['Alternative splicing', 'Joining exons in different ways to make different proteins from one gene.'],
            ['RNA interference', 'Small RNAs that block translation or cause mRNA degradation.']
          ],
          [
            ['Epigenetic Marks', 'DNA methylation → OFF · histone acetylation → ON', String.raw`\text{methylation} \rightarrow \text{gene OFF} \quad \text{acetylation} \rightarrow \text{gene ON}`, 'Chemical marks on DNA and histones change how accessible genes are.'],
            ['Chromatin States', 'euchromatin = open (active) · heterochromatin = closed (silent)', String.raw`\text{euchromatin: open, active} \quad \text{heterochromatin: closed, silent}`, 'Open chromatin allows transcription; closed chromatin blocks it.']
          ],
          [
            { title: 'Explain Epigenetic Change', prompt: 'Why can identical twins have different health outcomes later in life even though their DNA is identical?', steps: ['Identical twins have the same DNA sequence at birth.', 'Different environments and experiences add different epigenetic marks, changing gene expression without changing DNA.'], answer: 'Epigenetic marks differ between twins and change gene expression.' },
            { title: 'Interpret Chromatin State', prompt: 'A gene is heavily methylated at its promoter. Is it likely active or silent?', steps: ['Methylation at a promoter typically compacts chromatin and blocks transcription factors.', 'High methylation usually turns the gene off, so it is likely silent.'], answer: 'Likely silent (turned off).' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is DNA methylation usually associated with?', c: ['A) Gene activation', 'B) Gene silencing', 'C) DNA replication', 'D) Protein digestion'], a: 'B) Gene silencing', s: 'Methylation usually turns genes off.' },
            { d: 'medium', t: 'calculation', p: 'A gene has 6 exons. If alternative splicing can skip any one exon, how many variants can be made if exactly one exon is skipped?', a: '6 variants', s: 'There are 6 choices of exon to skip, giving 6 variants.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how epigenetic modifications can change phenotype without changing DNA sequence.', a: 'DNA methylation and histone acetylation/deacetylation alter chromatin structure and access of transcription factors to promoters; these changes turn genes on or off, changing mRNA and protein levels; different phenotypes can therefore arise from the same DNA sequence, and some marks can be passed to daughter cells and even offspring.', s: 'Connect chemical marks → chromatin access → transcription → phenotype.' },
            { d: 'medium', t: 'short_answer', p: 'Why does alternative splicing increase the number of proteins a single gene can make?', a: 'By joining exons in different combinations, one pre-mRNA can produce multiple different mature mRNAs and proteins.', s: 'One gene can yield several protein variants.' }
          ]
        )
      ]),
      C('Biotechnology, Gel Electrophoresis & CRISPR', [
        S('Gel Electrophoresis, PCR & DNA Analysis',
          [
            'PCR amplifies a target DNA sequence through repeated cycles of denaturation, annealing, and extension.',
            'Gel electrophoresis separates DNA fragments by size; smaller fragments move farther toward the positive electrode.',
            'Restriction enzymes cut DNA at specific sequences and produce fragments used in cloning and analysis.',
            'DNA fingerprinting compares fragment patterns to identify individuals or match samples.'
          ],
          [
            ['Denaturation', 'The heating step of PCR that separates double-stranded DNA.'],
            ['Annealing', 'The PCR step where primers bind to single-stranded DNA.'],
            ['Extension', 'The PCR step where DNA polymerase builds new DNA from primers.'],
            ['Restriction fragment length polymorphism', 'Differences in the sizes of DNA fragments produced by restriction enzymes.'],
            ['Electrophoresis', 'A technique that separates charged molecules such as DNA by size in an electric field.']
          ],
          [
            ['PCR Copies', 'N = N₀ × 2ⁿ', String.raw`N = N_0 \times 2^n`, 'After n cycles, copies equal starting copies times 2ⁿ.'],
            ['Gel Mobility', 'smaller fragments → farther movement', String.raw`\text{smaller DNA} \rightarrow \text{farther in gel}`, 'Shorter DNA fragments travel farther toward the positive pole.'],
            ['Restriction Cut', 'one recognition sequence → one cut', String.raw`5'-GAATTC-3' \text{ cut by EcoRI}`, 'Restriction enzymes cut at specific palindromic sequences.']
          ],
          [
            { title: 'Calculate PCR Cycles', prompt: 'How many PCR cycles are needed to amplify 1 DNA molecule to at least 1,000 copies?', steps: ['Use N = 2ⁿ and find n where 2ⁿ ≥ 1,000.', '2⁹ = 512 and 2¹⁰ = 1,024, so 10 cycles are needed.'], answer: '10 cycles' },
            { title: 'Interpret a Gel', prompt: 'In a gel, suspect A’s DNA band matches the crime scene band, while suspect B’s band is higher. What does this suggest?', steps: ['A matching band position means matching fragment size.', 'Suspect A’s DNA fragments match the evidence, while suspect B’s do not.'], answer: 'Suspect A matches the crime scene DNA; suspect B does not.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the purpose of the annealing step in PCR?', c: ['A) Separate DNA strands', 'B) Let primers bind to target DNA', 'C) Cut DNA', 'D) Color DNA'], a: 'B) Let primers bind to target DNA', s: 'Primers anneal to the single-stranded template.' },
            { d: 'medium', t: 'calculation', p: 'Starting with 8 copies of DNA, how many copies are present after 4 PCR cycles?', a: '128 copies', s: '8 × 2⁴ = 8 × 16 = 128.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A DNA sample from a crime scene and four suspects are analyzed by gel electrophoresis. Explain how the gel results are interpreted and one limitation of DNA fingerprinting.', a: 'Compare band positions: fragments of the same size travel the same distance, so the suspect whose band pattern matches the evidence is indicated; limitation: identical twins have identical DNA patterns, and samples can be contaminated or degraded, so fingerprinting alone does not prove guilt.', s: 'Explain size-based band matching and one limitation such as twins or contamination.' },
            { d: 'medium', t: 'short_answer', p: 'Why do DNA fragments move toward the positive electrode in a gel?', a: 'DNA has negatively charged phosphate groups, so it is attracted to the positive electrode.', s: 'DNA’s negative charge drives migration toward the positive pole.' }
          ]
        ),
        S('CRISPR, Gene Editing & Bioethics',
          [
            'CRISPR-Cas9 uses a guide RNA to direct the Cas9 enzyme to cut a specific DNA sequence.',
            'After a cut, the cell repairs DNA by nonhomologous end joining (often disabling the gene) or homology-directed repair (allowing a new sequence to be inserted).',
            'CRISPR is used to study gene function, engineer crops, and treat some genetic diseases.',
            'Gene editing raises ethical questions about off-target effects, consent, equity, and editing future generations.'
          ],
          [
            ['CRISPR-Cas9', 'A gene-editing system that uses guide RNA and Cas9 to cut specific DNA.'],
            ['Guide RNA', 'An RNA sequence that matches the target DNA and directs Cas9 to it.'],
            ['Off-target effect', 'An unintended cut or change at a different DNA site.'],
            ['Homology-directed repair', 'A repair pathway that uses a template to insert a desired sequence.'],
            ['Gene drive', 'A genetic system that spreads an edited allele through a population faster than normal inheritance.']
          ],
          [
            ['CRISPR Targeting', 'guide RNA matches target → Cas9 cuts → repair', String.raw`\text{guide RNA} + \text{Cas9} \rightarrow \text{double-strand cut} \rightarrow \text{repair}`, 'Guide RNA provides sequence specificity for Cas9 cutting.'],
            ['Base-Pair Match', 'guide RNA ≈ target DNA (complementary)', String.raw`\text{guide RNA sequence is complementary to target DNA}`, 'The guide RNA must base-pair with the target site for Cas9 to cut.']
          ],
          [
            { title: 'Explain How CRISPR Disables a Gene', prompt: 'How can CRISPR knock out a gene?', steps: ['Guide RNA directs Cas9 to cut the gene.', 'The cell repairs the cut by nonhomologous end joining, which often adds or deletes bases and disrupts the gene so it no longer works.'], answer: 'Cas9 cuts the gene and error-prone repair disrupts its sequence.' },
            { title: 'Discuss a Bioethics Case', prompt: 'Give one argument for and one against using CRISPR to edit human embryos.', steps: ['For: it could remove a serious disease-causing mutation before birth.', 'Against: it changes future generations without their consent and risks off-target effects.'], answer: 'For: can prevent serious genetic disease. Against: risky and affects future generations without consent.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What directs Cas9 to the correct DNA sequence?', c: ['A) Guide RNA', 'B) DNA ligase', 'C) Ribosome', 'D) ATP synthase'], a: 'A) Guide RNA', s: 'Guide RNA matches the target sequence.' },
            { d: 'medium', t: 'calculation', p: 'A guide RNA is 20 bases long. If it matches 18 bases to the target and has 2 mismatches, is it likely to cut efficiently?', a: 'Less likely; mismatches reduce targeting efficiency and increase off-target risk.', s: 'Base pairing is needed for Cas9 to bind and cut efficiently.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how CRISPR-Cas9 achieves targeted gene editing and why off-target cutting is a major concern.', a: 'Guide RNA base-pairs with a specific target DNA sequence and directs Cas9 to cut both strands; the cell repairs the break, knocking out or changing the gene; if the guide RNA also matches other similar sequences, Cas9 can cut those off-target sites and cause unwanted mutations, so guide design and delivery must be carefully tested.', s: 'Explain guide RNA targeting, repair, and off-target risk from partial matches.' },
            { d: 'medium', t: 'short_answer', p: 'How is CRISPR used in agriculture?', a: 'It can edit crop genes to improve yield, pest resistance, or drought tolerance without adding foreign genes from another organism.', s: 'CRISPR creates targeted edits to improve crop traits.' }
          ]
        )
      ])
    ]
  }
];
