// advanced.part4.mjs — advanced unit 4 (chapters 14–18).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart4 = [
  {
    title: 'Unit 4: Evolution, Ecology & Systems',
    summary: 'Model evolutionary mechanisms and population genetics, reconstruct phylogenies, and analyze ecosystems and immune homeostasis.',
    chapters: [
      C('Natural Selection, Speciation & Evolutionary Mechanisms', [
        S('Natural Selection & Modes of Selection',
          [
            'Natural selection acts on phenotypic variation when traits affect survival and reproduction.',
            'Directional selection shifts a trait toward one extreme, stabilizing selection favors the average, and disruptive selection favors both extremes.',
            'Sexual selection favors traits that improve mating success even if they reduce survival.',
            'Fitness is relative reproductive success, and adaptation is a heritable trait shaped by selection.'
          ],
          [
            ['Directional selection', 'Selection that favors individuals at one extreme of a trait distribution.'],
            ['Stabilizing selection', 'Selection that favors intermediate phenotypes and reduces variation.'],
            ['Disruptive selection', 'Selection that favors both extremes and can lead to speciation.'],
            ['Sexual selection', 'Selection based on success in obtaining mates.'],
            ['Relative fitness', 'An organism’s reproductive success compared with other phenotypes in the population.']
          ],
          [
            ['Fitness', 'w = offspring surviving to reproduce ÷ maximum in population', String.raw`w = \dfrac{\text{offspring of genotype}}{\text{maximum offspring}}`, 'Relative fitness is scaled from 0 to 1.'],
            ['Selection Coefficient', 's = 1 − w', String.raw`s = 1 - w`, 's measures the disadvantage of a genotype compared with the fittest.']
          ],
          [
            { title: 'Classify a Selection Mode', prompt: 'In a population of sparrows, very small and very large birds survive less well than medium-sized birds. Which mode of selection is acting?', steps: ['Medium-sized birds have the highest survival, so the average is favored.', 'Favoring the intermediate phenotype is stabilizing selection.'], answer: 'Stabilizing selection' },
            { title: 'Calculate Relative Fitness', prompt: 'Genotype A leaves 20 offspring, genotype B leaves 10, and genotype C leaves 5. What is the relative fitness of each if A is fittest?', steps: ['Divide each by the maximum (20).', 'A = 20/20 = 1.0; B = 10/20 = 0.5; C = 5/20 = 0.25.'], answer: 'A = 1.0, B = 0.5, C = 0.25' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which selection favors both extremes of a trait?', c: ['A) Stabilizing', 'B) Directional', 'C) Disruptive', 'D) Artificial'], a: 'C) Disruptive', s: 'Disruptive selection favors both extremes over the middle.' },
            { d: 'medium', t: 'calculation', p: 'If the fittest genotype leaves 50 offspring and another leaves 35, what is the relative fitness of the second genotype?', a: '0.70', s: '35 ÷ 50 = 0.70.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain why natural selection cannot produce a perfect organism.', a: 'Selection acts on existing variation and trade-offs; traits are constrained by history, genetic correlations, and environments that change, and some traits improve survival while reducing reproduction; therefore organisms are adapted to past conditions, not perfectly designed.', s: 'Use trade-offs, constraints, and changing environments.' },
            { d: 'medium', t: 'short_answer', p: 'Why does natural selection act on phenotypes rather than directly on genotypes?', a: 'Selection sees the visible traits that affect survival and reproduction; differences in survival change which alleles get passed on.', s: 'Phenotypes interact with the environment; alleles follow through reproduction.' }
          ]
        ),
        S('Speciation & Macroevolution',
          [
            'Speciation occurs when gene flow stops and populations become reproductively isolated.',
            'Allopatric speciation involves geographic separation; sympatric speciation occurs without geographic separation, often through polyploidy or habitat/mate preferences.',
            'Prezygotic barriers prevent mating or fertilization, while postzygotic barriers produce inviable or sterile offspring.',
            'Macroevolution is large-scale change above the species level, including adaptive radiation and mass extinctions.'
          ],
          [
            ['Allopatric speciation', 'Speciation after populations are separated by a geographic barrier.'],
            ['Sympatric speciation', 'Speciation without geographic separation, often from polyploidy or behavioral isolation.'],
            ['Prezygotic barrier', 'A reproductive barrier that prevents fertilization from happening.'],
            ['Postzygotic barrier', 'A barrier that acts after fertilization, such as sterile hybrids.'],
            ['Adaptive radiation', 'Rapid evolution of many species from one ancestor filling different niches.']
          ],
          [
            ['Reproductive Isolation', 'no gene flow → divergence → isolation', String.raw`\text{isolation} \rightarrow \text{divergence} \rightarrow \text{reproductive isolation}`, 'Without gene flow, populations can become separate species.'],
            ['Hybrid Viability', 'hybrid fertile = same species under biological species concept', String.raw`\text{fertile hybrid} \rightarrow \text{same biological species}`, 'The biological species concept depends on fertile offspring.']
          ],
          [
            { title: 'Classify a Reproductive Barrier', prompt: 'Two frog species live in the same pond but breed in different months. What type of barrier is this?', steps: ['They cannot mate because their breeding times do not overlap.', 'A barrier that prevents mating before fertilization is prezygotic (temporal isolation).'], answer: 'Prezygotic barrier (temporal isolation)' },
            { title: 'Explain Adaptive Radiation', prompt: 'Why do many new species often appear after a mass extinction?', steps: ['A mass extinction removes many competitors and predators.', 'Surviving lineages can spread into empty niches and diversify rapidly, which is adaptive radiation.'], answer: 'Vacant niches allow surviving species to diversify rapidly.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which barrier prevents fertilization from occurring?', c: ['A) Prezygotic barrier', 'B) Postzygotic barrier', 'C) Gene flow', 'D) Genetic drift'], a: 'A) Prezygotic barrier', s: 'Prezygotic barriers block mating or fertilization before a zygote forms.' },
            { d: 'medium', t: 'calculation', p: 'A new species appears in 200,000 years, and 20 species form from one ancestor in the same time. If speciation is evenly spaced, how many years per species?', a: '10,000 years per species', s: '200,000 ÷ 20 = 10,000 years.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how sympatric speciation can occur and give one example from plants.', a: 'Sympatric speciation occurs without a geographic barrier when reproductive isolation develops in the same area; in plants, polyploidy during meiosis or mitosis can create offspring with extra chromosome sets that cannot interbreed with diploid parents, instantly forming a new species.', s: 'Explain polyploidy causing instant reproductive isolation.' },
            { d: 'medium', t: 'short_answer', p: 'Why do mules count as evidence that horses and donkeys are different species?', a: 'Mules are sterile, so horses and donkeys cannot produce fertile offspring together, which means they are different biological species.', s: 'Sterile hybrids fail the biological species definition.' }
          ],
          ['cladogram-basic']
        )
      ]),
      C('Population Genetics & Hardy-Weinberg Equilibrium', [
        S('Hardy-Weinberg Principle & Allele Frequencies',
          [
            'Hardy-Weinberg equilibrium describes allele and genotype frequencies in a population that is not evolving.',
            'The five conditions for equilibrium are no mutation, random mating, no gene flow, infinite population size, and no natural selection.',
            'Allele frequencies p and q add to 1, and genotype frequencies are p² + 2pq + q² = 1.',
            'Departures from Hardy-Weinberg expectations show that evolution is occurring.'
          ],
          [
            ['Hardy-Weinberg equilibrium', 'A model population in which allele and genotype frequencies stay constant.'],
            ['Gene pool', 'All the alleles for all genes in a population.'],
            ['Allele frequency', 'The proportion of one allele in a gene pool.'],
            ['Genotype frequency', 'The proportion of individuals with a particular genotype.'],
            ['Random mating', 'Mating in which individuals choose partners without regard to genotype.']
          ],
          [
            ['Hardy-Weinberg Equation', 'p² + 2pq + q² = 1', String.raw`p^2 + 2pq + q^2 = 1`, 'p² = AA, 2pq = Aa, q² = aa frequencies.'],
            ['Allele Sum', 'p + q = 1', String.raw`p + q = 1`, 'p = dominant allele frequency, q = recessive allele frequency.'],
            ['Recessive Frequency', 'q = √q²', String.raw`q = \sqrt{q^2}`, 'The square root of the recessive genotype frequency gives q.']
          ],
          [
            { title: 'Find Allele Frequencies', prompt: 'In a population at Hardy-Weinberg equilibrium, 16% of individuals show the recessive trait. Find q, p, and the genotype frequencies.', steps: ['q² = 0.16, so q = √0.16 = 0.40.', 'p = 1 − 0.40 = 0.60.', 'AA = p² = 0.36; Aa = 2pq = 2(0.60)(0.40) = 0.48; aa = q² = 0.16.'], answer: 'q = 0.40, p = 0.60; AA = 36%, Aa = 48%, aa = 16%' },
            { title: 'Test for Evolution', prompt: 'A population starts with p = 0.5, q = 0.5. After selection, q falls to 0.3. Is the population at Hardy-Weinberg equilibrium? Explain.', steps: ['Hardy-Weinberg equilibrium requires allele frequencies to stay constant.', 'Because q changed from 0.5 to 0.3, the population is evolving.'], answer: 'No — allele frequencies changed, so the population is evolving.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which equation represents Hardy-Weinberg genotype frequencies?', c: ['A) p + q = 1', 'B) p² + 2pq + q² = 1', 'C) F = ma', 'D) E = mc²'], a: 'B) p² + 2pq + q² = 1', s: 'That equation gives AA, Aa, and aa frequencies.' },
            { d: 'medium', t: 'calculation', p: 'In a Hardy-Weinberg population, 25% of individuals are homozygous recessive. Find p and q.', a: 'q = 0.5, p = 0.5', s: 'q² = 0.25 → q = 0.5; p = 1 − 0.5 = 0.5.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A population of 1,000 beetles has 360 red (dominant) and 640 black (recessive) individuals. Assuming Hardy-Weinberg equilibrium, calculate allele and genotype frequencies and predict the number of heterozygous beetles.', a: 'q² = 640/1000 = 0.64, so q = 0.8 and p = 0.2; AA = p² = 0.04 → 40 beetles; Aa = 2pq = 2(0.2)(0.8) = 0.32 → 320 beetles; aa = 0.64 → 640 beetles.', s: 'Start from q², take the root for q, then compute p², 2pq, and q² counts.' },
            { d: 'medium', t: 'short_answer', p: 'Name the five conditions required for Hardy-Weinberg equilibrium.', a: 'No mutation, random mating, no gene flow, large population size, and no natural selection.', s: 'All five must hold for allele frequencies to remain constant.' }
          ]
        ),
        S('Mechanisms of Microevolution',
          [
            'Mutation creates new alleles and is the original source of all genetic variation.',
            'Gene flow moves alleles between populations and can reduce differences between them.',
            'Genetic drift is random change in allele frequency, especially strong in small populations through bottleneck and founder effects.',
            'Natural selection changes allele frequencies when genotypes differ in survival or reproduction.'
          ],
          [
            ['Genetic drift', 'Random change in allele frequencies due to chance sampling.'],
            ['Bottleneck effect', 'A sharp reduction in population size that leaves a random subset of alleles.'],
            ['Founder effect', 'Reduced genetic variation when a small group starts a new population.'],
            ['Gene flow', 'Movement of alleles between populations through migration and reproduction.'],
            ['Mutation', 'A change in DNA that creates new alleles.']
          ],
          [
            ['Allele Frequency Change', 'Δp = change due to selection, drift, or flow', String.raw`\Delta p = p_{\text{after}} - p_{\text{before}}`, 'A change in allele frequency shows microevolution.'],
            ['Drift Variance', 'Var(p) ∝ p(1 − p) ÷ (2N)', String.raw`\text{Var}(p) \propto \dfrac{p(1-p)}{2N}`, 'Genetic drift is stronger in small populations (small N).']
          ],
          [
            { title: 'Explain the Bottleneck Effect', prompt: 'A hurricane leaves only 10 survivors from a population of 1,000 birds. Why does genetic diversity drop?', steps: ['The survivors are a small random sample of the original gene pool.', 'Many alleles from the original population are lost, so the surviving population has less genetic diversity.'], answer: 'A small random subset of alleles survives, lowering genetic diversity.' },
            { title: 'Compare Drift and Selection', prompt: 'A tornado randomly kills half a population of beetles. Is this genetic drift or natural selection?', steps: ['The tornado kills beetles by chance, not because of their traits.', 'Random change from chance events is genetic drift, not selection.'], answer: 'Genetic drift' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which mechanism is the original source of new alleles?', c: ['A) Mutation', 'B) Gene flow', 'C) Genetic drift', 'D) Natural selection'], a: 'A) Mutation', s: 'Mutation creates new alleles in the gene pool.' },
            { d: 'medium', t: 'calculation', p: 'A population of 50 has 30 A alleles and 20 a alleles. What is the allele frequency p of A?', a: 'p = 0.60', s: 'p = 30 ÷ 50 = 0.60.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the founder effect can lead to a high frequency of a rare genetic disorder in an isolated community.', a: 'A small group colonizes a new area carrying only a subset of the original gene pool; if one founder carries a rare recessive allele, that allele becomes common through drift and inbreeding in the isolated population; consequently the disorder appears more often than in the larger original population.', s: 'Connect small founder sample → allele frequency shift → higher disorder frequency.' },
            { d: 'medium', t: 'short_answer', p: 'How does gene flow affect the genetic differences between two populations?', a: 'Migration and interbreeding move alleles between populations, making them more genetically similar.', s: 'Gene flow reduces differences between populations.' }
          ]
        )
      ]),
      C('Phylogeny, Cladistics & Origins of Life', [
        S('Phylogenetic Trees & Cladistics',
          [
            'Phylogeny is the evolutionary history of a group and is represented by branching trees.',
            'Cladistics groups organisms by shared derived characters and builds clades containing an ancestor and all descendants.',
            'A monophyletic group includes an ancestor and all its descendants; paraphyletic and polyphyletic groups leave out members or mix lineages.',
            'Molecular data and shared derived traits are used to revise traditional classification.'
          ],
          [
            ['Clade', 'An ancestor and all of its descendants.'],
            ['Monophyletic', 'A group that includes a common ancestor and all of its descendants.'],
            ['Synapomorphy', 'A shared derived trait that defines a clade.'],
            ['Outgroup', 'A species outside the group being studied used to root a tree.'],
            ['Molecular phylogeny', 'A tree built from comparing DNA, RNA, or protein sequences.']
          ],
          [
            ['Tree Reading', 'closer branch point = more recent common ancestor', String.raw`\text{shared branch point} \rightarrow \text{recent common ancestor}`, 'Two taxa are more closely related when they share a more recent common ancestor.'],
            ['Clade Rule', 'ancestor + ALL descendants = clade', String.raw`\text{ancestor} + \text{all descendants} = \text{clade}`, 'A clade is monophyletic only if it includes every descendant.']
          ],
          [
            { title: 'Interpret a Phylogenetic Tree', prompt: 'On a tree, species A and B share a more recent common ancestor than A and C. Which pair is more closely related?', steps: ['Relatedness is determined by how recently two taxa share a common ancestor.', 'A and B share a more recent common ancestor, so they are more closely related.'], answer: 'A and B are more closely related.' },
            { title: 'Identify a Monophyletic Group', prompt: 'A clade contains a common ancestor with descendants 1, 2, 3, and 4, but one classification includes only descendants 1, 2, and 3. What kind of group is that?', steps: ['A monophyletic group must include the ancestor and ALL its descendants.', 'Because descendant 4 is left out, the group is paraphyletic.'], answer: 'Paraphyletic' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which group includes an ancestor and all its descendants?', c: ['A) Paraphyletic', 'B) Polyphyletic', 'C) Monophyletic', 'D) Analogous'], a: 'C) Monophyletic', s: 'A monophyletic group includes the ancestor and all descendants.' },
            { d: 'medium', t: 'calculation', p: 'A phylogeny shows 5 speciation events creating 6 species. If each event takes about 2 million years, how old is the clade?', a: 'About 10 million years', s: '5 events × 2 million years = 10 million years.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how shared derived traits are used to build a cladogram and why a trait shared by all organisms in a clade is useful.', a: 'Biologists identify derived traits that evolved in a recent ancestor and are shared by its descendants; each shared derived trait marks a branch point defining a clade; species sharing more recent derived traits are grouped together, and the pattern shows evolutionary relationships.', s: 'Explain derived traits marking clades and branch points.' },
            { d: 'medium', t: 'short_answer', p: 'Why might DNA evidence change a classification based only on physical traits?', a: 'Physical traits can evolve separately through convergent evolution, while DNA similarities reveal true shared ancestry.', s: 'Molecular data track ancestry more directly than appearance.' }
          ],
          ['cladogram-basic']
        ),
        S('Origins of Life & Early Earth',
          [
            'Earth formed about 4.6 billion years ago, and the earliest evidence of life dates to about 3.5–3.8 billion years ago.',
            'The Miller-Urey experiment showed that organic molecules can form from simple gases and energy.',
            'RNA is thought to be an early information and catalyst molecule because it can both store information and catalyze reactions.',
            'Endosymbiosis and multicellularity were major transitions in the history of life.'
          ],
          [
            ['Abiogenesis', 'The origin of life from nonliving matter.'],
            ['Protocell', 'A simple membrane-bound compartment that may have preceded true cells.'],
            ['RNA world hypothesis', 'The idea that early life used RNA as both genetic material and catalyst.'],
            ['Endosymbiosis', 'One cell living inside another, which led to mitochondria and chloroplasts.'],
            ['Stromatolite', 'Layered rock structures formed by ancient microbial mats.']
          ],
          [
            ['Geologic Time', '4.6 billion years ago → Earth forms', String.raw`4.6 \times 10^9 \text{ years ago} \rightarrow \text{Earth forms}`, 'Earth formed about 4.6 billion years ago.'],
            ['Early Life', 'about 3.5–3.8 billion years ago', String.raw`3.5\text{–}3.8 \times 10^9 \text{ years ago}`, 'The earliest evidence of life dates to about 3.5–3.8 billion years ago.']
          ],
          [
            { title: 'Explain the Miller-Urey Result', prompt: 'Why was the Miller-Urey experiment important for ideas about the origin of life?', steps: ['It combined simple gases with electrical sparks in a closed apparatus.', 'It produced amino acids and other organic molecules, showing that the building blocks of life can form from nonliving chemicals.'], answer: 'It showed organic molecules can form from simple gases and energy.' },
            { title: 'Explain Why RNA Could Be First', prompt: 'Why is RNA a good candidate for the first genetic material?', steps: ['RNA can store genetic information in its base sequence.', 'Some RNA molecules can also catalyze chemical reactions, so RNA could have acted as both gene and enzyme.'], answer: 'RNA can both store information and catalyze reactions.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which experiment showed that organic molecules can form from simple gases and energy?', c: ['A) Miller-Urey', 'B) Mendel’s pea cross', 'C) Griffith’s transformation', 'D) Meselson-Stahl'], a: 'A) Miller-Urey', s: 'Miller-Urey produced amino acids from simple gases and sparks.' },
            { d: 'medium', t: 'calculation', p: 'If Earth formed 4.6 billion years ago and life appeared 3.8 billion years ago, how many billion years passed before life appeared?', a: '0.8 billion years', s: '4.6 − 3.8 = 0.8 billion years.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the RNA world hypothesis accounts for both genetic information and catalysis in early life.', a: 'Early life needed a molecule that could store information and speed reactions before proteins and DNA evolved; RNA can store information in its nucleotide sequence and some RNA molecules (ribozymes) can catalyze reactions, so RNA could have served both roles, with DNA later replacing it for stable storage and proteins for more efficient catalysis.', s: 'Explain dual roles of RNA and later replacement by DNA/proteins.' },
            { d: 'medium', t: 'short_answer', p: 'What is a protocell and why was it important?', a: 'A protocell is a membrane-bound compartment that keeps molecules together, which is important because it allows chemical reactions to happen in a concentrated space.', s: 'Compartmentalization concentrated molecules before true cells.' }
          ]
        )
      ]),
      C('Ecology, Trophic Dynamics & Population Growth Models', [
        S('Trophic Dynamics & Energy Flow',
          [
            'Energy flows through ecosystems from producers to consumers and is lost as heat at each trophic level.',
            'The 10% rule says only about 10% of energy passes to the next trophic level, so energy pyramids are broad at the base.',
            'Trophic cascades occur when a change at one level affects other levels throughout the food web.',
            'Net primary productivity (NPP) is the energy left for consumers after producers use some for respiration.'
          ],
          [
            ['Net primary productivity', 'The energy captured by producers minus the energy they use in respiration.'],
            ['Trophic cascade', 'A chain of effects across trophic levels caused by a change in one level.'],
            ['Biomass', 'The total mass of living organisms in an area.'],
            ['Keystone species', 'A species whose presence has a large effect on the structure of its community.'],
            ['Detritivore', 'An organism that eats dead organic matter and recycles nutrients.']
          ],
          [
            ['10% Rule', 'E_next = 0.10 × E_current', String.raw`E_{\text{next}} = 0.10\,E_{\text{current}}`, 'About 10% of energy transfers to the next trophic level.'],
            ['NPP', 'NPP = GPP − R', String.raw`NPP = GPP - R`, 'Net primary productivity = gross primary productivity minus respiration.'],
            ['Energy Pyramid', 'E_producers > E_primary > E_secondary > E_tertiary', String.raw`E_1 > E_2 > E_3 > E_4`, 'Available energy decreases at each higher trophic level.']
          ],
          [
            { title: 'Apply the 10% Rule to a Food Chain', prompt: 'Producers fix 20,000 kJ of energy. How much energy reaches tertiary consumers (fourth level)?', steps: ['Primary consumers: 20,000 × 0.10 = 2,000 kJ.', 'Secondary consumers: 2,000 × 0.10 = 200 kJ.', 'Tertiary consumers: 200 × 0.10 = 20 kJ.'], answer: '20 kJ' },
            { title: 'Explain a Trophic Cascade', prompt: 'When sea otters are removed, sea urchins increase and kelp forests shrink. Why is this a trophic cascade?', steps: ['Sea otters eat sea urchins, keeping the urchin population in check.', 'Without otters, urchins overgraze kelp, so a change at the top level affects the producer level.'], answer: 'Removing a top predator lets herbivores increase and overconsume producers.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is net primary productivity?', c: ['A) Energy captured by producers minus respiration', 'B) Energy lost as heat', 'C) Total biomass of consumers', 'D) Energy in detritus'], a: 'A) Energy captured by producers minus respiration', s: 'NPP is the energy available to consumers after producer respiration.' },
            { d: 'medium', t: 'calculation', p: 'Gross primary productivity is 30,000 kJ and plant respiration uses 12,000 kJ. Find NPP.', a: '18,000 kJ', s: 'NPP = 30,000 − 12,000 = 18,000 kJ.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A graph shows energy decreasing from 10,000 kJ at producers to 1,000 kJ at primary consumers to 100 kJ at secondary consumers. Explain what this pattern shows and why top predators are few.', a: 'Energy drops by about 90% at each step, fitting the 10% rule; most energy is lost as heat during metabolism and transfer; only about 1% of producer energy reaches the third level, so there is too little energy to support many top predators.', s: 'Calculate the 10% transfer and explain energy limits on top predators.' },
            { d: 'medium', t: 'short_answer', p: 'Why are decomposers important to energy and matter in ecosystems?', a: 'Decomposers break down dead material and release nutrients back to producers, recycling matter even though energy is lost as heat.', s: 'Decomposers recycle matter and return nutrients to producers.' }
          ],
          ['energy-pyramid']
        ),
        S('Population Growth Models & Regulation',
          [
            'Exponential growth occurs when resources are unlimited and is described by dN/dt = rN.',
            'Logistic growth slows as population approaches carrying capacity K and is described by dN/dt = rN((K − N) ÷ K).',
            'Density-dependent factors such as food, disease, and competition slow growth as population density rises.',
            'Density-independent factors such as storms, fires, and droughts affect populations regardless of density.'
          ],
          [
            ['Carrying capacity (K)', 'The maximum population size an environment can sustain.'],
            ['Exponential growth', 'Population growth with unlimited resources where rate increases with population size.'],
            ['Logistic growth', 'Growth that slows as a population approaches carrying capacity.'],
            ['Density-dependent factor', 'A factor whose effect on population changes with population density.'],
            ['Density-independent factor', 'A factor whose effect does not depend on population density.']
          ],
          [
            ['Exponential Growth', 'dN/dt = rN', String.raw`\dfrac{dN}{dt} = rN`, 'Unlimited growth where r = per capita growth rate and N = population size.'],
            ['Logistic Growth', 'dN/dt = rN((K − N) ÷ K)', String.raw`\dfrac{dN}{dt} = rN \dfrac{K - N}{K}`, 'Growth slows as N approaches K.'],
            ['Doubling Time', 't_double = ln(2) ÷ r', String.raw`t_{\text{double}} = \dfrac{\ln 2}{r}`, 'Time for an exponentially growing population to double.']
          ],
          [
            { title: 'Calculate Logistic Growth', prompt: 'A population has N = 100, r = 0.2 per year, and K = 500. Find dN/dt.', steps: ['Use dN/dt = rN(K − N)/K.', 'dN/dt = 0.2 × 100 × (500 − 100)/500 = 20 × 0.8 = 16 per year.'], answer: '16 individuals per year' },
            { title: 'Find Doubling Time', prompt: 'A population grows exponentially at r = 0.05 per year. What is its doubling time?', steps: ['Use t_double = ln(2) ÷ r.', 'ln 2 ≈ 0.693; 0.693 ÷ 0.05 ≈ 13.9 years.'], answer: 'About 13.9 years' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which equation describes logistic population growth?', c: ['A) dN/dt = rN', 'B) dN/dt = rN(K − N)/K', 'C) p² + 2pq + q² = 1', 'D) Ψ = Ψs + Ψp'], a: 'B) dN/dt = rN(K − N)/K', s: 'Logistic growth includes the carrying capacity K.' },
            { d: 'medium', t: 'calculation', p: 'A population has N = 200, r = 0.1, and K = 1,000. Calculate dN/dt.', a: '16 individuals per year', s: '0.1 × 200 × (800/1000) = 20 × 0.8 = 16.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Experimental Design: Describe an experiment using Paramecium cultures to test how food availability affects carrying capacity.', a: 'Set up identical cultures with different fixed food concentrations, keep temperature and volume constant, count cells daily over several days, plot population growth curves, and compare the plateau (carrying capacity) across treatments; repeat trials and identify density-dependent slowing.', s: 'Include treatments, controlled variables, daily counts, and comparison of growth plateaus.' },
            { d: 'medium', t: 'short_answer', p: 'Give one density-dependent and one density-independent factor that can limit a population.', a: 'Density-dependent: competition for food or disease spread. Density-independent: a drought or hurricane.', s: 'Density-dependent factors change with crowding; density-independent factors do not.' }
          ]
        )
      ]),
      C('Immunity, Homeostasis & Complex Biological Systems', [
        S('Immune System & Adaptive Immunity',
          [
            'The innate immune system is a fast, nonspecific defense that includes skin barriers, inflammation, phagocytes, and natural killer cells.',
            'The adaptive immune system is slower, specific, and has memory; it includes B cells and T cells.',
            'B cells make antibodies that bind antigens; helper T cells activate B cells and cytotoxic T cells destroy infected cells.',
            'Memory cells provide faster and stronger protection after a second exposure to the same antigen.'
          ],
          [
            ['Innate immunity', 'A fast, nonspecific defense against pathogens.'],
            ['Adaptive immunity', 'A specific immune response that develops memory after exposure.'],
            ['Antibody', 'A protein made by plasma cells that binds a specific antigen.'],
            ['Cytotoxic T cell', 'A T cell that kills infected or abnormal cells.'],
            ['Helper T cell', 'A T cell that activates B cells and cytotoxic T cells.']
          ],
          [
            ['Antibody Structure', '2 antigen-binding sites per antibody monomer', String.raw`\text{IgG}: 2 \text{ binding sites}`, 'Each antibody has two antigen-binding sites.'],
            ['Immunization Threshold', 'herd immunity = 1 − 1/R₀', String.raw`\text{threshold} = 1 - \dfrac{1}{R_0}`, 'The fraction immune needed to stop sustained spread.']
          ],
          [
            { title: 'Compare Innate and Adaptive Immunity', prompt: 'Why does a second case of chickenpox usually not happen?', steps: ['The first infection activates adaptive immunity and creates memory B and T cells.', 'Memory cells respond quickly and strongly to chickenpox virus on a second exposure, stopping it before disease develops.'], answer: 'Memory cells from the first infection give fast, strong protection.' },
            { title: 'Explain Antibody Specificity', prompt: 'Why can an antibody against one virus usually not neutralize a very different virus?', steps: ['Antibodies bind specific antigens determined by their binding site shape.', 'A different virus has different antigens, so the antibody does not fit its surface molecules.'], answer: 'The antibody’s binding site only matches its specific antigen.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which cells produce antibodies?', c: ['A) Red blood cells', 'B) Plasma cells (from B cells)', 'C) Neurons', 'D) Platelets'], a: 'B) Plasma cells (from B cells)', s: 'Activated B cells become plasma cells that make antibodies.' },
            { d: 'medium', t: 'calculation', p: 'If a disease has R₀ = 3, what fraction of a population must be immune to reach herd immunity?', a: 'About 67% (2/3)', s: '1 − 1/3 = 2/3 ≈ 67%.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Compare innate and adaptive immunity in terms of speed, specificity, and memory.', a: 'Innate immunity acts within hours, is nonspecific, and has no memory; adaptive immunity takes days to develop the first time, is highly specific to antigens, and produces memory cells that make later responses faster and stronger.', s: 'Contrast speed, specificity, and memory between the two systems.' },
            { d: 'medium', t: 'short_answer', p: 'Why do vaccines protect against future infections?', a: 'Vaccines teach the immune system to recognize an antigen and create memory cells that respond quickly to the real pathogen.', s: 'Vaccines create immune memory without causing disease.' }
          ]
        ),
        S('Homeostasis Across Organ Systems',
          [
            'Homeostasis keeps internal conditions stable through feedback loops involving receptors, control centers, and effectors.',
            'Negative feedback reverses changes, such as insulin lowering blood glucose after a meal.',
            'Positive feedback amplifies a change until a process ends, such as oxytocin increasing contractions during birth.',
            'Organ systems integrate to regulate temperature, blood glucose, water balance, and blood pressure.'
          ],
          [
            ['Homeostasis', 'The maintenance of stable internal conditions in an organism.'],
            ['Negative feedback', 'A feedback loop that reverses a change to restore a set point.'],
            ['Positive feedback', 'A feedback loop that increases a change until a process finishes.'],
            ['Insulin', 'A hormone that lowers blood glucose by promoting glucose uptake and storage.'],
            ['Glucagon', 'A hormone that raises blood glucose by promoting glycogen breakdown.']
          ],
          [
            ['Blood Glucose Loop', 'glucose high → insulin → glucose lower', String.raw`\text{glucose} \uparrow \rightarrow \text{insulin} \uparrow \rightarrow \text{glucose} \downarrow`, 'Insulin restores blood glucose toward its set point.'],
            ['Positive Feedback', 'oxytocin → stronger contractions → more oxytocin', String.raw`\text{oxytocin} \uparrow \rightarrow \text{contractions} \uparrow \rightarrow \text{oxytocin} \uparrow`, 'Positive feedback amplifies a process until completion.'],
            ['Set Point Range', 'condition must stay within a narrow range', String.raw`\text{homeostasis keeps variables near a set point}`, 'Receptors detect deviations from the set point and trigger corrections.']
          ],
          [
            { title: 'Trace Blood Glucose Regulation', prompt: 'After a meal, blood glucose rises. Explain the negative feedback loop that lowers it.', steps: ['The pancreas detects high blood glucose and releases insulin.', 'Insulin signals cells to take in glucose and the liver to store it as glycogen, so blood glucose falls back toward the set point.'], answer: 'Insulin release increases glucose uptake and storage, lowering blood glucose.' },
            { title: 'Compare Feedback Types', prompt: 'Give one example of negative feedback and one of positive feedback in the human body.', steps: ['Negative feedback: sweating when body temperature rises cools the body back to normal.', 'Positive feedback: oxytocin strengthens contractions during childbirth until the baby is born.'], answer: 'Negative: sweating lowers high temperature. Positive: oxytocin strengthens contractions until birth.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which hormone lowers blood glucose?', c: ['A) Insulin', 'B) Glucagon', 'C) Adrenaline', 'D) Thyroxine'], a: 'A) Insulin', s: 'Insulin lowers blood glucose by promoting uptake and storage.' },
            { d: 'medium', t: 'calculation', p: 'A person’s blood glucose is 140 mg/dL and the set point is 90 mg/dL. By how many mg/dL does it deviate?', a: '50 mg/dL above set point', s: '140 − 90 = 50 mg/dL.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how negative feedback helps maintain homeostasis using a specific example and describe what happens when the feedback fails.', a: 'In temperature regulation, receptors detect a rise above the set point, the hypothalamus triggers sweating and blood vessel dilation, and body temperature falls; if feedback fails, such as in diabetes when insulin signaling fails, blood glucose stays high and damages organs.', s: 'Use a specific loop with receptor, control center, effector, and a failure consequence.' },
            { d: 'medium', t: 'short_answer', p: 'Why are positive feedback loops less common than negative feedback loops in the body?', a: 'Positive feedback amplifies changes away from a set point, so it is only useful for short processes that need to finish quickly; negative feedback maintains stability.', s: 'Positive feedback is for brief processes; negative feedback keeps stability.' }
          ]
        )
      ])
    ]
  }
];
