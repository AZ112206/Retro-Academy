// standard.part2.mjs — standard units 3–4 (chapters 7–14).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart2 = [
  {
    title: 'Genetics & Evolution',
    summary: 'Follow how traits pass from parents to offspring and how populations change over time.',
    chapters: [
      C('Meiosis & Reproduction', [
        S('Sexual Reproduction & Meiosis',
          [
            'Sexual reproduction combines genetic material from two parents to make offspring that differ from both.',
            'Meiosis is a special cell division that makes sex cells with half the normal number of chromosomes.',
            'Gametes are sex cells: sperm and egg in animals, and pollen and egg in plants.'
          ],
          [
            ['Meiosis', 'Cell division that halves the chromosome number to make sex cells.'],
            ['Gamete', 'A reproductive cell such as a sperm or egg.'],
            ['Fertilization', 'The joining of a sperm and egg to form a zygote.'],
            ['Diploid', 'Having two sets of chromosomes, one from each parent.']
          ],
          [
            ['Meiosis Chromosome Count', 'diploid (2n) → haploid (n)', String.raw`2n \rightarrow n`, 'Meiosis halves the chromosome number in the sex cells.']
          ],
          [
            { title: 'Chromosome Number After Meiosis', prompt: 'A body cell has 46 chromosomes. How many chromosomes are in a sex cell made by meiosis?', steps: ['Meiosis halves the chromosome number.', '46 ÷ 2 = 23 chromosomes.'], answer: '23 chromosomes' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the main result of meiosis?', c: ['A) Two identical cells', 'B) Four sex cells with half the chromosomes', 'C) One larger cell', 'D) No cells at all'], a: 'B) Four sex cells with half the chromosomes', s: 'Meiosis makes four haploid sex cells.' },
            { d: 'medium', t: 'short_answer', p: 'How does sexual reproduction create variety in offspring?', a: 'Each parent contributes a different half of the genetic material, so offspring get a new mix of traits.', s: 'Combining DNA from two parents gives each offspring a unique set of genes.' }
          ]
        ),
        S('Comparing Mitosis & Meiosis',
          [
            'Mitosis makes two identical body cells and is used for growth and repair.',
            'Meiosis makes four different sex cells with half the chromosomes and is used for reproduction.',
            'Meiosis creates genetic variety through crossing over and the random sorting of chromosomes.'
          ],
          [
            ['Crossing over', 'The exchange of DNA between paired chromosomes during meiosis.'],
            ['Haploid', 'Having one set of chromosomes, as in sex cells.'],
            ['Zygote', 'The first cell of a new organism formed when gametes join.']
          ],
          [
            ['Mitosis vs Meiosis', 'mitosis = 2 identical (2n) · meiosis = 4 different (n)', String.raw`\text{mitosis: } 2 \text{ identical } (2n) \quad \text{meiosis: } 4 \text{ different } (n)`, 'Mitosis copies body cells; meiosis halves chromosomes for sex cells.']
          ],
          [
            { title: 'Choose the Process', prompt: 'A skin cell needs to be replaced after a cut heals. Which process makes the new skin cell?', steps: ['Replacing body cells requires exact copies.', 'Mitosis makes identical body cells for growth and repair.'], answer: 'Mitosis' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process produces four genetically different cells?', c: ['A) Mitosis', 'B) Meiosis', 'C) Diffusion', 'D) Osmosis'], a: 'B) Meiosis', s: 'Meiosis produces four different haploid cells.' },
            { d: 'medium', t: 'short_answer', p: 'Which process repairs a broken bone, and why?', a: 'Mitosis, because it makes identical body cells to rebuild the tissue.', s: 'Body repair uses mitosis.' }
          ]
        )
      ]),
      C('DNA, RNA & Making Proteins (Overview)', [
        S('DNA Structure & Function',
          [
            'DNA is the molecule that stores genetic instructions for building and running an organism.',
            'DNA is shaped like a twisted ladder called a double helix.',
            'The rungs of DNA are base pairs: adenine (A) pairs with thymine (T), and guanine (G) pairs with cytosine (C).'
          ],
          [
            ['DNA', 'The twisted-ladder molecule that stores genetic instructions.'],
            ['Double helix', 'The twisted ladder shape of a DNA molecule.'],
            ['Base pair', 'Two matching DNA bases joined across the helix, such as A–T and G–C.'],
            ['Gene', 'A section of DNA that holds instructions for one trait or protein.']
          ],
          [
            ['Base Pairing Rule', 'A–T and G–C', String.raw`A = T \quad G \equiv C`, 'Adenine pairs with thymine, and guanine pairs with cytosine.']
          ],
          [
            { title: 'Complete the Base Pair', prompt: 'One DNA strand reads A–T–G–C. What bases pair with it on the other strand?', steps: ['Use the pairing rule: A pairs with T, and G pairs with C.', 'Pair each base in order: T–A–C–G.'], answer: 'T–A–C–G' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In DNA, adenine always pairs with which base?', c: ['A) Guanine', 'B) Cytosine', 'C) Thymine', 'D) Adenine'], a: 'C) Thymine', s: 'A pairs with T in DNA.' },
            { d: 'medium', t: 'short_answer', p: 'What is the shape of a DNA molecule called?', a: 'A double helix, which is like a twisted ladder.', s: 'The two backbones twist around the paired bases.' }
          ],
          ['dna-double-helix']
        ),
        S('RNA & Protein Synthesis Overview',
          [
            'RNA is a single-stranded copy of DNA that carries genetic instructions to the ribosome.',
            'Transcription is the process of copying DNA into messenger RNA (mRNA) in the nucleus.',
            'Translation is the process of reading mRNA at the ribosome to build a chain of amino acids, which folds into a protein.',
            'Proteins do most of the work in cells, including building structures and acting as enzymes.'
          ],
          [
            ['RNA', 'A single-stranded molecule that carries DNA’s instructions for making proteins.'],
            ['Transcription', 'Copying DNA into messenger RNA.'],
            ['Translation', 'Reading mRNA to build a protein from amino acids.'],
            ['Protein', 'A folded chain of amino acids that performs a job in the cell.']
          ],
          [
            ['Protein Synthesis', 'DNA → mRNA → protein', String.raw`\text{DNA} \rightarrow \text{mRNA} \rightarrow \text{protein}`, 'DNA is transcribed to mRNA, which is translated into a protein.']
          ],
          [
            { title: 'Order the Steps', prompt: 'Put these in order: translation, transcription, protein folding.', steps: ['First DNA is copied into mRNA by transcription.', 'Then the mRNA is read at the ribosome by translation.', 'Finally the amino acid chain folds into a working protein.'], answer: 'Transcription → translation → protein folding' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process copies DNA into mRNA?', c: ['A) Translation', 'B) Transcription', 'C) Osmosis', 'D) Mitosis'], a: 'B) Transcription', s: 'Transcription copies DNA into messenger RNA.' },
            { d: 'medium', t: 'short_answer', p: 'Where does translation happen?', a: 'At the ribosome, where mRNA is read to build a protein.', s: 'Ribosomes are the protein-building machinery of the cell.' }
          ]
        )
      ]),
      C('Mendelian Genetics & Punnett Squares', [
        S('Alleles, Dominance & Genotype',
          [
            'Genes come in different versions called alleles, one inherited from each parent.',
            'A dominant allele always shows up in the trait when present; a recessive allele shows up only when two copies are inherited.',
            'Genotype is the pair of alleles an organism has, and phenotype is the trait you can see.'
          ],
          [
            ['Allele', 'One version of a gene, such as the allele for brown or blue eyes.'],
            ['Dominant', 'An allele that shows up in the phenotype when present.'],
            ['Recessive', 'An allele that shows up only when two copies are present.'],
            ['Genotype', 'The pair of alleles an organism carries for a trait.']
          ],
          [
            ['Dominance Rule', 'dominant shows with one copy · recessive needs two', String.raw`\text{dominant: } 1 \text{ copy} \quad \text{recessive: } 2 \text{ copies}`, 'A dominant allele masks a recessive one; recessive traits need two recessive alleles.']
          ],
          [
            { title: 'Find the Genotype', prompt: 'A plant has two dominant purple-flower alleles (PP). What is its genotype and phenotype?', steps: ['The allele pair PP is the genotype.', 'Because P is dominant, both alleles give purple flowers, so the phenotype is purple.'], answer: 'Genotype PP; phenotype purple flowers' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which genotype shows a recessive trait?', c: ['A) AA', 'B) Aa', 'C) aa', 'D) A'], a: 'C) aa', s: 'A recessive trait appears only with two recessive alleles.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between genotype and phenotype?', a: 'Genotype is the allele pair an organism has, while phenotype is the visible trait.', s: 'Genotype is the genetic makeup; phenotype is the observable trait.' }
          ],
          ['punnett-square-monohybrid']
        ),
        S('Punnett Squares & Probability',
          [
            'A Punnett square is a grid used to predict the possible allele combinations in offspring.',
            'For a cross between two heterozygotes (Bb × Bb), the genotype ratio is 1 BB : 2 Bb : 1 bb.',
            'The phenotype ratio for that cross is 3 dominant : 1 recessive.'
          ],
          [
            ['Punnett square', 'A grid that shows possible allele combinations in offspring.'],
            ['Heterozygous', 'Having two different alleles for a trait, such as Bb.'],
            ['Homozygous', 'Having two identical alleles for a trait, such as BB or bb.'],
            ['Probability', 'The chance that a particular outcome will happen.']
          ],
          [
            ['Monohybrid Ratio', 'genotypes 1:2:1 · phenotypes 3:1', String.raw`\text{BB}:\text{Bb}:\text{bb} = 1:2:1 \quad \text{dominant}:\text{recessive} = 3:1`, 'A Bb × Bb cross gives a 1:2:1 genotype ratio and a 3:1 phenotype ratio.']
          ],
          [
            { title: 'Predict Offspring Probability', prompt: 'In a Bb × Bb cross, what fraction of offspring are expected to show the recessive trait?', steps: ['The Punnett square gives BB, Bb, Bb, bb.', 'Only bb shows the recessive trait, which is 1 of 4 boxes.'], answer: '1/4 (25%)' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'In a Bb × Bb cross, how many of the four boxes are Bb?', c: ['A) 1', 'B) 2', 'C) 3', 'D) 4'], a: 'B) 2', s: 'Two boxes are heterozygous Bb.' },
            { d: 'medium', t: 'short_answer', p: 'A Bb × Bb cross produces 80 offspring. About how many should show the dominant trait?', a: 'About 60, because 3/4 of 80 is 60.', s: 'The dominant phenotype appears in 3/4 of the offspring.' }
          ],
          ['punnett-square-monohybrid']
        )
      ]),
      C('Evolution & Natural Selection', [
        S('Evidence for Evolution',
          [
            'Evolution is the change in inherited traits of a population over many generations.',
            'Fossils, DNA comparisons, and body structures show that living species share common ancestors.',
            'Homologous structures are body parts with similar structure but different uses, such as a human arm and a bat wing.'
          ],
          [
            ['Evolution', 'Change in the inherited traits of a population over generations.'],
            ['Fossil', 'Preserved remains or traces of an ancient organism.'],
            ['Homologous structure', 'A body part with the same basic structure as another species’ part but a different function.'],
            ['Common ancestor', 'An earlier organism from which two or more later species descended.']
          ],
          [
            ['Evolution', 'change in inherited traits over generations', String.raw`\text{inherited traits} + \text{time} + \text{selection} \rightarrow \text{evolution}`, 'Populations evolve when inherited traits change over many generations.']
          ],
          [
            { title: 'Compare Arm and Wing', prompt: 'A human arm and a bat wing have similar bone structure. What does this suggest?', steps: ['Similar bone structure with different uses is called homologous.', 'Homologous structures suggest the two species share a common ancestor.'], answer: 'They share a common ancestor.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is evidence for evolution?', c: ['A) Fossils', 'B) Guessing', 'C) Opinion', 'D) A single observation'], a: 'A) Fossils', s: 'Fossils show how species changed over time.' },
            { d: 'medium', t: 'short_answer', p: 'What do homologous structures suggest about two species?', a: 'They suggest the species share a common ancestor.', s: 'Similar underlying structure points to shared ancestry.' }
          ],
          []
        ),
        S('Natural Selection in Action',
          [
            'Natural selection is the process where organisms with helpful traits survive and reproduce more successfully.',
            'Variation means individuals in a population differ in their traits.',
            'Over time, helpful traits become more common in the population because those individuals pass them on.'
          ],
          [
            ['Natural selection', 'The process where better-adapted organisms survive and reproduce more.'],
            ['Adaptation', 'A trait that helps an organism survive in its environment.'],
            ['Variation', 'Differences in traits among members of a population.'],
            ['Fitness', 'An organism’s ability to survive and reproduce.']
          ],
          [
            ['Natural Selection', 'variation + survival + reproduction → adaptation', String.raw`\text{variation} \rightarrow \text{differential survival} \rightarrow \text{adaptation}`, 'Organisms with useful traits reproduce more and pass those traits on.']
          ],
          [
            { title: 'Explain a Moth Population', prompt: 'On a dark tree trunk, dark moths survive better than light moths. What happens to the population over time?', steps: ['Dark moths blend in and are less likely to be eaten.', 'They survive and reproduce more, so more offspring inherit dark color.'], answer: 'The population becomes mostly dark over time.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does natural selection require in a population?', c: ['A) No differences', 'B) Variation in traits', 'C) Unlimited food', 'D) No reproduction'], a: 'B) Variation in traits', s: 'Selection acts on differences between individuals.' },
            { d: 'medium', t: 'short_answer', p: 'Why does natural selection not create new traits on demand?', a: 'It only sorts traits that already exist through variation; new traits come from mutations.', s: 'Natural selection acts on existing variation, not on demand.' }
          ]
        )
      ])
    ]
  },
  {
    title: 'Diversity, Ecology & the Human Body',
    summary: 'Group living things, trace energy and matter through ecosystems, and see how body systems stay balanced.',
    chapters: [
      C('Classification & The Diversity of Life', [
        S('How Living Things Are Classified',
          [
            'Classification groups organisms by shared traits and evolutionary relationships.',
            'The main levels of classification are domain, kingdom, phylum, class, order, family, genus, and species.',
            'Scientific names use two words: the genus and species, such as Homo sapiens.'
          ],
          [
            ['Classification', 'The science of grouping organisms by shared traits.'],
            ['Species', 'A group of organisms that can mate and produce fertile offspring.'],
            ['Scientific name', 'A two-part name made of the genus and species of an organism.'],
            ['Dichotomous key', 'A step-by-step set of paired choices used to identify an organism.']
          ],
          [
            ['Linnaean Levels', 'domain → kingdom → phylum → class → order → family → genus → species', String.raw`\text{D} \rightarrow \text{K} \rightarrow \text{P} \rightarrow \text{C} \rightarrow \text{O} \rightarrow \text{F} \rightarrow \text{G} \rightarrow \text{S}`, 'The classification levels from broadest to most specific.']
          ],
          [
            { title: 'Reading a Scientific Name', prompt: 'The scientific name of a human is Homo sapiens. Which part is the genus?', steps: ['In a scientific name, the first word is the genus.', 'Homo is the first word, so it is the genus.'], answer: 'Homo' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is the smallest classification group?', c: ['A) Kingdom', 'B) Phylum', 'C) Species', 'D) Class'], a: 'C) Species', s: 'Species is the most specific level of classification.' },
            { d: 'medium', t: 'short_answer', p: 'Why do scientists use scientific names instead of common names?', a: 'Scientific names are the same worldwide, so scientists from different places know exactly which organism is meant.', s: 'Common names can differ by language and region.' }
          ]
        ),
        S('Domains & Kingdoms of Life',
          [
            'All living things are grouped into three domains: Bacteria, Archaea, and Eukarya.',
            'Eukarya includes the kingdoms protists, fungi, plants, and animals.',
            'Bacteria and archaea are single-celled prokaryotes, while eukaryotes have cells with a nucleus.',
            'Fungi absorb nutrients from their surroundings, plants make food by photosynthesis, and animals eat other organisms.'
          ],
          [
            ['Domain', 'The broadest classification level of life.'],
            ['Kingdom', 'A large group within a domain based on main traits.'],
            ['Fungi', 'A kingdom of organisms that absorb nutrients, such as mushrooms and molds.'],
            ['Protist', 'A mostly single-celled eukaryote that does not fit the plant, animal, or fungi kingdoms.']
          ],
          [
            ['Three Domains', 'Bacteria · Archaea · Eukarya', String.raw`\text{Bacteria} \quad \text{Archaea} \quad \text{Eukarya}`, 'Bacteria and archaea are prokaryotes; eukarya have a nucleus.']
          ],
          [
            { title: 'Sort Into a Kingdom', prompt: 'A mushroom absorbs nutrients from dead wood. Which kingdom does it belong to?', steps: ['Mushrooms are fungi.', 'Fungi absorb nutrients from their surroundings instead of photosynthesizing or eating.'], answer: 'Fungi' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which domain contains plants and animals?', c: ['A) Bacteria', 'B) Archaea', 'C) Eukarya', 'D) Protista'], a: 'C) Eukarya', s: 'Plants and animals are eukaryotes.' },
            { d: 'medium', t: 'short_answer', p: 'How are fungi different from plants?', a: 'Fungi absorb nutrients from other material and do not make their own food by photosynthesis.', s: 'Plants photosynthesize; fungi absorb nutrients.' }
          ],
          []
        )
      ]),
      C('Ecology, Food Webs & Energy Flow', [
        S('Food Chains, Food Webs & Trophic Levels',
          [
            'A food chain shows the order in which energy moves from one organism to the next.',
            'A food web is a model of many connected food chains in an ecosystem.',
            'Producers make their own food, consumers eat other organisms, and decomposers break down dead material.',
            'Trophic levels are the feeding positions in a food chain, such as producers and primary consumers.'
          ],
          [
            ['Ecosystem', 'All the living things and nonliving parts of an environment interacting together.'],
            ['Producer', 'An organism that makes its own food, usually by photosynthesis.'],
            ['Consumer', 'An organism that gets energy by eating other organisms.'],
            ['Decomposer', 'An organism that breaks down dead organisms and returns nutrients to the soil.']
          ],
          [
            ['Food Chain Direction', 'producer → primary consumer → secondary consumer', String.raw`\text{producer} \rightarrow \text{primary consumer} \rightarrow \text{secondary consumer}`, 'Energy flows from producers to consumers in a food chain.']
          ],
          [
            { title: 'Build a Food Chain', prompt: 'Grass is eaten by a rabbit, which is eaten by a fox. Write the food chain.', steps: ['Start with the producer: grass.', 'Then the primary consumer rabbit, then the secondary consumer fox.'], answer: 'Grass → rabbit → fox' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organism is a producer?', c: ['A) Grass', 'B) Rabbit', 'C) Fox', 'D) Mushroom'], a: 'A) Grass', s: 'Grass makes its own food using sunlight.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of decomposers in an ecosystem?', a: 'They break down dead organisms and return nutrients to the soil for producers to reuse.', s: 'Decomposers recycle matter in ecosystems.' }
          ]
        ),
        S('Energy Flow & The 10% Rule',
          [
            'Energy in an ecosystem starts with sunlight captured by producers.',
            'About 10% of the energy at each trophic level moves to the next level; the rest is lost mostly as heat.',
            'An energy pyramid shows how energy decreases at each higher feeding level.',
            'Because energy is lost at every step, food chains usually have only four or five levels.'
          ],
          [
            ['Energy pyramid', 'A diagram that shows energy decreasing at each trophic level.'],
            ['Trophic level', 'A feeding position in a food chain or food web.'],
            ['10% rule', 'The idea that about 10% of energy passes from one trophic level to the next.']
          ],
          [
            ['10% Rule', 'energy to next level = energy × 0.10', String.raw`E_{\text{next}} = E_{\text{current}} \times 0.10`, 'Only about 10% of energy moves to the next trophic level.']
          ],
          [
            { title: 'Apply the 10% Rule', prompt: 'If producers have 10,000 units of energy, how much reaches primary consumers?', steps: ['Multiply the producer energy by 10% (0.10).', '10,000 × 0.10 = 1,000 units.'], answer: '1,000 units of energy' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'About what percentage of energy moves from one trophic level to the next?', c: ['A) 1%', 'B) 10%', 'C) 50%', 'D) 90%'], a: 'B) 10%', s: 'About 10% of energy passes to the next level.' },
            { d: 'medium', t: 'short_answer', p: 'Why can an ecosystem support fewer top predators than producers?', a: 'Energy shrinks by about 90% at each level, so very little energy is left for the top level.', s: 'Most energy is lost as heat, so top levels have less energy available.' }
          ],
          ['energy-pyramid']
        )
      ]),
      C('Ecosystems, Biomes & Human Impact', [
        S('Biomes & Ecosystems Around the World',
          [
            'A biome is a large region with a particular climate and set of communities.',
            'Major biomes include tundra, taiga, temperate forest, desert, grassland, savanna, rainforest, and aquatic biomes.',
            'Climate, especially temperature and rainfall, determines which biome forms in a region.',
            'Each biome has organisms adapted to its conditions, such as cacti in deserts and thick fur in cold regions.'
          ],
          [
            ['Biome', 'A large region defined by its climate and typical living communities.'],
            ['Climate', 'The long-term average weather pattern of a region.'],
            ['Tundra', 'A cold, treeless biome with short summers and permafrost.'],
            ['Aquatic biome', 'A water-based biome such as a pond, river, ocean, or estuary.']
          ],
          [
            ['Biome Climate', 'rainfall + temperature decide the biome', String.raw`\text{rainfall} + \text{temperature} \rightarrow \text{biome type}`, 'Temperature and rainfall are the main climate factors that decide a biome.']
          ],
          [
            { title: 'Match the Biome', prompt: 'A region is very cold, dry, treeless, and has permanently frozen soil. Which biome is it?', steps: ['Treeless, very cold conditions with permafrost describe the tundra.', 'Short growing seasons and permafrost are key tundra features.'], answer: 'Tundra' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which two factors most decide a biome?', c: ['A) Temperature and rainfall', 'B) Soil color and wind', 'C) Animal size and plant color', 'D) Day length and moon phase'], a: 'A) Temperature and rainfall', s: 'Climate, mainly temperature and rainfall, determines a biome.' },
            { d: 'medium', t: 'short_answer', p: 'Why are deserts hot and dry?', a: 'They get very little rainfall and strong sunlight, so few plants can grow and water is scarce.', s: 'Low rainfall is the main reason deserts are dry.' }
          ]
        ),
        S('Human Impact & Protecting Ecosystems',
          [
            'Human activities can change ecosystems by cutting forests, polluting water and air, and releasing greenhouse gases.',
            'A carbon footprint is the total amount of greenhouse gases released by a person, group, or activity.',
            'Biodiversity is the variety of living things in an ecosystem, and it helps ecosystems stay stable.',
            'Conservation means protecting habitats, using resources wisely, and reducing pollution to keep ecosystems healthy.'
          ],
          [
            ['Biodiversity', 'The variety of living organisms in an ecosystem.'],
            ['Conservation', 'Protecting natural resources and habitats for the future.'],
            ['Pollution', 'Harmful substances released into the environment.'],
            ['Deforestation', 'The large-scale clearing of forests.']
          ],
          [
            ['Biodiversity', 'more species → more stable ecosystem', String.raw`\text{higher biodiversity} \rightarrow \text{higher ecosystem stability}`, 'Ecosystems with many species can better survive disturbances.']
          ],
          [
            { title: 'Explain Why Biodiversity Matters', prompt: 'Why is a forest with many species more stable than a forest with only one species?', steps: ['Different species have different roles and needs.', 'If one species is harmed, other species can still provide food and services, so the ecosystem keeps working.'], answer: 'Many species make the ecosystem more able to survive changes and disturbances.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is deforestation?', c: ['A) Planting trees', 'B) Clearing large areas of forest', 'C) Saving water', 'D) Cleaning rivers'], a: 'B) Clearing large areas of forest', s: 'Deforestation is large-scale forest clearing.' },
            { d: 'medium', t: 'short_answer', p: 'Name one action people can take to protect ecosystems.', a: 'Reduce pollution, recycle, save energy, or protect habitats.', s: 'Conservation actions reduce human impact on ecosystems.' }
          ]
        )
      ]),
      C('Human Body Systems Overview (Homeostasis)', [
        S('Organ Systems & Homeostasis',
          [
            'An organ system is a group of organs that work together to carry out a major body function.',
            'Major systems include the circulatory, respiratory, digestive, nervous, muscular, skeletal, excretory, endocrine, and immune systems.',
            'Homeostasis is the body’s ability to keep stable internal conditions such as temperature and blood sugar.',
            'Homeostasis uses feedback loops: a receptor detects a change, a control center decides the response, and an effector carries out the response.'
          ],
          [
            ['Homeostasis', 'The maintenance of stable internal conditions inside the body.'],
            ['Organ system', 'A group of organs that work together to perform a body function.'],
            ['Feedback loop', 'A cycle where the body detects a change and responds to correct it.'],
            ['Receptor', 'A structure that detects a change in the body’s environment.']
          ],
          [
            ['Homeostasis', 'change → receptor → control center → effector → response', String.raw`\text{change} \rightarrow \text{receptor} \rightarrow \text{control} \rightarrow \text{effector} \rightarrow \text{response}`, 'A feedback loop detects a change, decides a response, and corrects it.']
          ],
          [
            { title: 'Trace a Feedback Loop', prompt: 'When you get hot, your body sweats and your skin blood vessels widen. Which loop step is sweating?', steps: ['The receptor detects the temperature rise.', 'The brain is the control center, and sweat glands are the effectors that carry out the response.', 'Sweating is the response carried out by the effector.'], answer: 'The response (effector action)' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is homeostasis?', c: ['A) Keeping internal conditions stable', 'B) Growing taller', 'C) Digesting food', 'D) Breathing out'], a: 'A) Keeping internal conditions stable', s: 'Homeostasis is the maintenance of stable internal conditions.' },
            { d: 'medium', t: 'short_answer', p: 'Why do body systems need to work together?', a: 'They deliver oxygen and nutrients, remove waste, and coordinate responses so cells can keep working properly.', s: 'No system works alone; together they maintain homeostasis.' }
          ]
        ),
        S('The Circulatory, Respiratory & Digestive Systems',
          [
            'The circulatory system moves blood, oxygen, nutrients, and wastes around the body using the heart and blood vessels.',
            'The respiratory system brings oxygen into the body and removes carbon dioxide using the lungs and airways.',
            'The digestive system breaks food into small nutrient molecules that can be absorbed into the blood.',
            'These systems work together: the digestive system supplies nutrients, the lungs supply oxygen, and the blood carries both to cells.'
          ],
          [
            ['Artery', 'A blood vessel that carries blood away from the heart.'],
            ['Vein', 'A blood vessel that carries blood back toward the heart.'],
            ['Alveolus', 'A tiny air sac in the lungs where gas exchange happens.'],
            ['Villus', 'A tiny finger-like fold in the small intestine that absorbs nutrients.']
          ],
          [
            ['Gas Exchange', 'lungs take in O₂ · release CO₂', String.raw`\text{lungs: } O_2 \text{ in}, \; CO_2 \text{ out}`, 'The lungs bring in oxygen and remove carbon dioxide.']
          ],
          [
            { title: 'Follow Oxygen Through the Body', prompt: 'Describe the short path of oxygen from the lungs to a muscle cell.', steps: ['Oxygen enters the lungs and crosses into the blood at the alveoli.', 'The blood carries oxygen through arteries and capillaries to the muscle cell.'], answer: 'Lungs → blood → arteries/capillaries → muscle cell' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organ pumps blood around the body?', c: ['A) Lungs', 'B) Heart', 'C) Stomach', 'D) Kidney'], a: 'B) Heart', s: 'The heart is the pump of the circulatory system.' },
            { d: 'medium', t: 'short_answer', p: 'Why are the walls of the small intestine folded into villi?', a: 'Villi increase the surface area so more nutrients can be absorbed into the blood.', s: 'Folds give more surface area for absorption.' }
          ]
        )
      ])
    ]
  }
];
