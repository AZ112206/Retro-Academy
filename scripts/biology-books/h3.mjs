// honors.part3.mjs — honors units 4–6 (chapters 14–20).
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export const unitsPart3 = [
  {
    title: 'Unit 4: Evolution',
    summary: 'Examine evidence for evolution, how natural selection works, and how new species form.',
    chapters: [
      C('Evidence for Evolution & Natural Selection', [
        S('Evidence for Evolution',
          [
            'Fossils show changes in organisms over time and include transitional forms.',
            'Comparative anatomy finds homologous structures that suggest common ancestry and analogous structures that evolved separately.',
            'Molecular evidence compares DNA and protein sequences; species with more similar sequences share a more recent common ancestor.',
            'Embryology and biogeography provide additional evidence for common descent.'
          ],
          [
            ['Homologous structure', 'A structure with similar anatomy from a shared ancestor but different functions.'],
            ['Analogous structure', 'A structure with similar function but different evolutionary origins.'],
            ['Transitional fossil', 'A fossil that shows features of both an ancestral group and a later group.'],
            ['Vestigial structure', 'A reduced body part that no longer has its original function.']
          ],
          [
            ['Molecular Clock', 'differences in DNA ∝ time since common ancestor', String.raw`\text{more sequence differences} \rightarrow \text{longer since common ancestor}`, 'Comparing DNA sequences estimates how long ago two species shared an ancestor.'],
            ['Anatomy Clue', 'homologous = shared origin · analogous = shared function only', String.raw`\text{homologous: common ancestor} \quad \text{analogous: convergent evolution}`, 'Homologous structures show common ancestry; analogous structures show similar selection pressures.']
          ],
          [
            { title: 'Classify Bird Wing and Bat Wing', prompt: 'Bird wings and bat wings both allow flight but have different bone structures. Are they homologous or analogous?', steps: ['Both have the same function (flight) but different underlying structures.', 'Similar function with different origins is analogous.'], answer: 'Analogous structures' },
            { title: 'Compare DNA Sequences', prompt: 'Species A and B differ in 2 DNA bases; species A and C differ in 18 bases. Which species are closer relatives?', steps: ['Fewer DNA differences mean a more recent common ancestor.', 'A and B have only 2 differences, so they are closer relatives.'], answer: 'Species A and B' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'A human arm and a whale flipper have similar bone layout. This is evidence of what?', c: ['A) Analogous structures', 'B) Homologous structures', 'C) No relationship', 'D) Artificial selection'], a: 'B) Homologous structures', s: 'Similar bone layout from a shared ancestor means homologous structures.' },
            { d: 'medium', t: 'calculation', p: 'Two species differ in 12 DNA bases. If the molecular clock is about 1 base difference per million years, how long ago did they share a common ancestor?', a: 'About 6 million years ago', s: 'For two lineages, the total difference accumulates over both branches: 12 ÷ 2 = 6 million years.' },
            { d: 'hard', t: 'short_answer', p: 'Why are transitional fossils strong evidence for evolution?', a: 'They show intermediate features linking an older group to a newer group, supporting gradual change from common ancestors.', s: 'Transitional fossils show the steps between body plans.' }
          ]
        ),
        S('Natural Selection & Mechanisms of Microevolution',
          [
            'Natural selection acts on variation in a population when some traits help organisms survive and reproduce more.',
            'Fitness measures how many offspring an organism leaves relative to others.',
            'Mutation, gene flow, genetic drift, and natural selection change allele frequencies in populations.',
            'Antibiotic resistance in bacteria is a fast example of natural selection in action.'
          ],
          [
            ['Fitness', 'An organism’s ability to survive and reproduce relative to others in the population.'],
            ['Gene flow', 'The movement of alleles into or out of a population.'],
            ['Genetic drift', 'Random changes in allele frequencies from chance events, especially in small populations.'],
            ['Allele frequency', 'The proportion of a gene pool made up of one allele.']
          ],
          [
            ['Allele Frequency', 'p = count of allele ÷ total alleles', String.raw`p = \dfrac{\text{number of allele copies}}{\text{total allele copies}}`, 'Allele frequency measures how common one version of a gene is.'],
            ['Hardy-Weinberg', 'p + q = 1', String.raw`p + q = 1`, 'The sum of allele frequencies for a gene with two alleles always equals 1.']
          ],
          [
            { title: 'Calculate Allele Frequency', prompt: 'In a population of 50 diploid organisms, there are 30 dominant alleles. What is the allele frequency p?', steps: ['Total alleles = 50 × 2 = 100.', 'p = 30 ÷ 100 = 0.30.'], answer: 'p = 0.30' },
            { title: 'Explain Antibiotic Resistance', prompt: 'Why do resistant bacteria survive when an antibiotic is used?', steps: ['Some bacteria already have a mutation that makes them resistant.', 'The antibiotic kills sensitive bacteria, leaving resistant ones to survive and reproduce.'], answer: 'Resistant bacteria survive and pass on their resistance genes.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is fitness in evolution?', c: ['A) Physical strength', 'B) Ability to survive and reproduce', 'C) Size of the organism', 'D) Age at death'], a: 'B) Ability to survive and reproduce', s: 'Fitness is measured by reproductive success.' },
            { d: 'medium', t: 'calculation', p: 'A population has 40 dominant alleles and 60 recessive alleles. What is the frequency of the recessive allele q?', a: 'q = 0.60', s: 'Total = 100; q = 60 ÷ 100 = 0.60.' },
            { d: 'hard', t: 'short_answer', p: 'How is genetic drift different from natural selection?', a: 'Genetic drift changes allele frequencies by chance, not because a trait is helpful; natural selection changes frequencies based on survival and reproduction.', s: 'Drift is random; selection is nonrandom.' }
          ]
        )
      ]),
      C('Speciation, Genetic Drift & Classification (Cladograms)', [
        S('Speciation & Barriers to Gene Flow',
          [
            'A species is a group of organisms that can interbreed and produce fertile offspring.',
            'Speciation happens when gene flow between populations stops and they diverge over time.',
            'Geographic isolation is a physical barrier that separates populations; reproductive isolation means they can no longer interbreed.',
            'Allopatric speciation occurs with geographic separation, while sympatric speciation occurs without it, often through polyploidy or behavioral differences.'
          ],
          [
            ['Speciation', 'The formation of new and distinct species from an ancestral population.'],
            ['Reproductive isolation', 'A condition in which populations can no longer interbreed to produce fertile offspring.'],
            ['Allopatric speciation', 'Speciation caused by geographic separation of populations.'],
            ['Sympatric speciation', 'Speciation without geographic separation.']
          ],
          [
            ['Speciation Steps', 'isolation → divergence → reproductive isolation', String.raw`\text{isolation} \rightarrow \text{divergence} \rightarrow \text{reproductive isolation}`, 'Populations must be isolated, diverge, and become reproductively separate.'],
            ['Species Definition', 'same species = fertile offspring', String.raw`\text{same species} \rightarrow \text{fertile offspring}`, 'The biological species concept defines species by interbreeding and fertile offspring.']
          ],
          [
            { title: 'Identify the Isolation Type', prompt: 'A river changes course and splits a population of beetles. The two groups evolve separately. What type of speciation is this?', steps: ['The river is a physical barrier separating the populations.', 'Speciation caused by geographic separation is allopatric speciation.'], answer: 'Allopatric speciation' },
            { title: 'Explain Why Speciation Needs Isolation', prompt: 'Why can two populations become different species over time when they are separated?', steps: ['When gene flow stops, mutations and natural selection act differently in each population.', 'Over enough time, the populations become reproductively isolated and count as separate species.'], answer: 'No gene flow means the populations diverge under different conditions until they can no longer interbreed.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is the biological species concept based on?', c: ['A) Similar appearance', 'B) Ability to interbreed and produce fertile offspring', 'C) Living in the same habitat', 'D) Same size'], a: 'B) Ability to interbreed and produce fertile offspring', s: 'Species are defined by reproductive compatibility.' },
            { d: 'medium', t: 'calculation', p: 'A population of 100 birds is split into two groups of 50 by a canyon. If 10% of birds migrate across each year after 1 year, how many gene flow events occur? (Estimate using 10% migration from one side)', a: 'About 10 birds crossing per year', s: '50 × 0.10 = 5? Wait: 10% of 100 migrating across = about 10 birds per year; if only one side moves, 5 birds. Accept reasonable estimate with calculation.' },
            { d: 'hard', t: 'short_answer', p: 'How can sympatric speciation occur without a physical barrier?', a: 'Polyploidy in plants can create instant reproductive isolation, or differences in mating behavior or timing can stop gene flow.', s: 'Reproductive isolation can arise without geographic separation.' }
          ],
          ['cladogram-basic']
        ),
        S('Phylogeny, Cladograms & Classification',
          [
            'Phylogeny is the evolutionary history of a species or group of organisms.',
            'A cladogram is a branching diagram based on shared derived traits that shows evolutionary relationships.',
            'A clade includes an ancestor and all of its descendants.',
            'Domains are the broadest classification level: Bacteria, Archaea, and Eukarya.'
          ],
          [
            ['Phylogeny', 'The evolutionary history and relationships of a group of organisms.'],
            ['Cladogram', 'A branching diagram that shows relationships based on shared derived traits.'],
            ['Derived trait', 'A new trait that evolved in a lineage after it split from an ancestor.'],
            ['Taxonomy', 'The science of naming and classifying organisms.']
          ],
          [
            ['Classification Order', 'domain → kingdom → phylum → class → order → family → genus → species', String.raw`\text{D} \rightarrow \text{K} \rightarrow \text{P} \rightarrow \text{C} \rightarrow \text{O} \rightarrow \text{F} \rightarrow \text{G} \rightarrow \text{S}`, 'The levels from broadest to most specific.'],
            ['Binomial Name', 'Genus + species', String.raw`\text{Homo sapiens} = \text{genus Homo} + \text{species sapiens}`, 'Scientific names use two words.']
          ],
          [
            { title: 'Read a Cladogram', prompt: 'On a cladogram, lizard and mammal share a more recent common ancestor than lizard and fish. Which two are more closely related?', steps: ['Closely related species share a more recent common ancestor.', 'Lizard and mammal have a more recent shared branch point than lizard and fish.'], answer: 'Lizard and mammal' },
            { title: 'Identify a Clade', prompt: 'If a clade includes birds, it must also include what besides their common ancestor?', steps: ['A clade is an ancestor and all of its descendants.', 'All descendants of the birds’ common ancestor must be included in the clade.'], answer: 'All descendants of that common ancestor' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does a cladogram show?', c: ['A) Evolutionary relationships based on shared derived traits', 'B) The physical size of organisms', 'C) The number of chromosomes only', 'D) Life span'], a: 'A) Evolutionary relationships based on shared derived traits', s: 'Cladograms show relationships using shared derived traits.' },
            { d: 'medium', t: 'calculation', p: 'A trait appears on a branch leading to a clade of 8 species. If 3 species later lose the trait, how many species still show it?', a: '5 species', s: '8 − 3 = 5 species retain the derived trait.' },
            { d: 'hard', t: 'short_answer', p: 'Why do taxonomists now prefer clades over older kingdom groupings?', a: 'Clades reflect actual evolutionary relationships, while older groupings sometimes mixed together organisms that do not share a recent common ancestor.', s: 'Cladistics bases groups on common ancestry.' }
          ],
          ['cladogram-basic']
        )
      ])
    ]
  },
  {
    title: 'Unit 5: Ecology',
    summary: 'Study populations, communities, energy flow, matter cycles, and conservation.',
    chapters: [
      C('Populations, Carrying Capacity & Symbiosis', [
        S('Population Growth & Carrying Capacity',
          [
            'A population is a group of individuals of the same species living in the same area.',
            'Exponential growth happens when resources are unlimited and the population grows faster as it gets larger.',
            'Carrying capacity (K) is the largest population an environment can support over time.',
            'Logistic growth slows as a population approaches carrying capacity because resources become limiting.'
          ],
          [
            ['Population', 'A group of individuals of the same species in the same area.'],
            ['Carrying capacity', 'The maximum population size an environment can sustain.'],
            ['Exponential growth', 'Rapid population growth with no limiting factors.'],
            ['Limiting factor', 'A resource or condition that limits population growth.']
          ],
          [
            ['Population Growth', 'dN/dt = rN((K − N) ÷ K)', String.raw`\dfrac{dN}{dt} = rN \dfrac{K - N}{K}`, 'Logistic growth model; r = growth rate, N = population size, K = carrying capacity.'],
            ['Exponential Growth', 'dN/dt = rN', String.raw`\dfrac{dN}{dt} = rN`, 'Unlimited growth where rate depends on population size and growth rate r.']
          ],
          [
            { title: 'Calculate Exponential Growth', prompt: 'A population of 100 rabbits grows at r = 0.2 per year. What is dN/dt at the start?', steps: ['Use dN/dt = rN.', 'dN/dt = 0.2 × 100 = 20 rabbits per year.'], answer: '20 rabbits per year' },
            { title: 'Explain Logistic Growth', prompt: 'What happens to growth rate when a population reaches carrying capacity?', steps: ['When N = K, the term (K − N)/K becomes zero.', 'Growth stops, so the population levels off at carrying capacity.'], answer: 'Growth rate becomes zero and the population levels off.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is carrying capacity?', c: ['A) The fastest growth rate', 'B) The largest population an environment can support', 'C) The number of species', 'D) The amount of rainfall'], a: 'B) The largest population an environment can support', s: 'Carrying capacity is the sustainable population size.' },
            { d: 'medium', t: 'calculation', p: 'A population has 200 individuals, r = 0.1, and K = 1000. Find dN/dt using the logistic equation.', a: '16 individuals per year', s: 'dN/dt = 0.1 × 200 × (1000 − 200)/1000 = 20 × 0.8 = 16.' },
            { d: 'medium', t: 'short_answer', p: 'Name two limiting factors that can lower carrying capacity.', a: 'Food supply and space (or water, disease, predators, shelter).', s: 'Limiting factors restrict population growth.' }
          ]
        ),
        S('Community Interactions & Symbiosis',
          [
            'Symbiosis is a close long-term relationship between two different species.',
            'Mutualism benefits both species, commensalism benefits one and does not affect the other, and parasitism benefits one and harms the other.',
            'Predation and competition also shape populations in a community.',
            'Invasive species can disrupt communities by outcompeting native species.'
          ],
          [
            ['Symbiosis', 'A close, long-term relationship between organisms of different species.'],
            ['Mutualism', 'A symbiotic relationship that benefits both partners.'],
            ['Parasitism', 'A symbiotic relationship where one organism benefits and the other is harmed.'],
            ['Invasive species', 'A nonnative species that spreads and harms an ecosystem.']
          ],
          [
            ['Symbiosis Types', '+/+ mutualism · +/0 commensalism · +/− parasitism', String.raw`+/+ \text{ mutualism}, \quad +/0 \text{ commensalism}, \quad +/- \text{ parasitism}`, 'The signs show whether each partner benefits (+) or is harmed (−).'],
            ['Predator-Prey Cycle', 'prey rise → predators rise → prey fall', String.raw`\text{prey} \uparrow \rightarrow \text{predators} \uparrow \rightarrow \text{prey} \downarrow`, 'Predator and prey populations rise and fall in cycles.']
          ],
          [
            { title: 'Classify a Relationship', prompt: 'A tick drinks blood from a dog and harms it. What type of symbiosis is this?', steps: ['The tick benefits by getting food.', 'The dog is harmed, so the relationship is +/−, which is parasitism.'], answer: 'Parasitism' },
            { title: 'Explain a Predator-Prey Cycle', prompt: 'Why does the predator population rise after the prey population rises?', steps: ['More prey means more food for predators.', 'With more food, predators survive and reproduce more, so their population rises later.'], answer: 'More prey provides more food, so predators reproduce more.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which relationship benefits both species?', c: ['A) Parasitism', 'B) Commensalism', 'C) Mutualism', 'D) Predation'], a: 'C) Mutualism', s: 'Mutualism benefits both partners.' },
            { d: 'medium', t: 'calculation', p: 'In a community, 30% of plants depend on ants for protection. If there are 500 plants, how many depend on ants?', a: '150 plants', s: '500 × 0.30 = 150.' },
            { d: 'medium', t: 'short_answer', p: 'Why can an invasive species harm an ecosystem?', a: 'It may have no natural predators and outcompete native species for food and space.', s: 'Invasive species disrupt food webs and native populations.' }
          ]
        )
      ]),
      C('Energy Flow, Biogeochemical Cycles & Ecosystems', [
        S('Energy Flow Through Ecosystems',
          [
            'Producers capture energy from sunlight and pass it to consumers through trophic levels.',
            'Only about 10% of energy passes from one trophic level to the next; the rest is lost as heat through metabolism.',
            'Energy pyramids show the energy available at each trophic level.',
            'Food webs are more realistic than food chains because they show many interconnected feeding paths.'
          ],
          [
            ['Producer', 'An autotroph that makes its own food from sunlight or chemicals.'],
            ['Consumer', 'A heterotroph that eats other organisms for energy.'],
            ['Trophic level', 'A feeding position in a food chain or food web.'],
            ['Food web', 'A network of connected food chains in an ecosystem.']
          ],
          [
            ['10% Rule', 'E_next = E_current × 0.10', String.raw`E_{\text{next}} = 0.10 E_{\text{current}}`, 'Only about 10% of energy moves to the next trophic level.'],
            ['Energy Pyramid', 'energy always decreases upward', String.raw`E_1 > E_2 > E_3 > E_4`, 'Available energy gets smaller at each higher trophic level.']
          ],
          [
            { title: 'Follow Energy Up the Pyramid', prompt: 'Producers capture 50,000 kcal of energy. How much is available to secondary consumers (third trophic level)?', steps: ['Primary consumers get 10%: 50,000 × 0.10 = 5,000 kcal.', 'Secondary consumers get 10% of that: 5,000 × 0.10 = 500 kcal.'], answer: '500 kcal' },
            { title: 'Compare Food Chain and Food Web', prompt: 'Why is a food web a better model than a single food chain?', steps: ['A food chain shows only one path of energy.', 'A food web shows multiple connected feeding paths, so it more accurately shows how an ecosystem works.'], answer: 'A food web shows many interconnected feeding paths.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Where does most energy in an ecosystem come from?', c: ['A) Sunlight captured by producers', 'B) Decomposers', 'C) Top predators', 'D) Soil minerals'], a: 'A) Sunlight captured by producers', s: 'Producers capture sunlight to start the energy flow.' },
            { d: 'medium', t: 'calculation', p: 'If producers have 8,000 kcal, how much energy reaches tertiary consumers (fourth trophic level)?', a: '8 kcal', s: '8,000 × 0.10³ = 8,000 × 0.001 = 8 kcal.' },
            { d: 'hard', t: 'short_answer', p: 'Why are top predators usually rare in an ecosystem?', a: 'Only a tiny fraction of energy reaches the top trophic level, so there is not enough energy to support many top predators.', s: 'Energy loss limits population size at high trophic levels.' }
          ],
          ['energy-pyramid']
        ),
        S('Biogeochemical Cycles',
          [
            'The water cycle moves water between the atmosphere, land, and oceans through evaporation, condensation, precipitation, and runoff.',
            'The carbon cycle moves carbon among the atmosphere, living things, soil, and fossil fuels through photosynthesis, respiration, and decomposition.',
            'The nitrogen cycle converts nitrogen gas into usable forms through nitrogen fixation and returns it by denitrification.',
            'Human burning of fossil fuels adds extra carbon dioxide to the atmosphere and strengthens the greenhouse effect.'
          ],
          [
            ['Biogeochemical cycle', 'The movement of a chemical element through living and nonliving parts of Earth.'],
            ['Nitrogen fixation', 'The conversion of nitrogen gas into ammonia or other usable forms.'],
            ['Denitrification', 'The conversion of nitrates back into nitrogen gas.'],
            ['Greenhouse effect', 'The trapping of heat in the atmosphere by gases such as carbon dioxide.']
          ],
          [
            ['Water Cycle', 'evaporation → condensation → precipitation → runoff', String.raw`\text{evaporation} \rightarrow \text{condensation} \rightarrow \text{precipitation} \rightarrow \text{runoff}`, 'Water moves continuously through the atmosphere and surface.'],
            ['Carbon Cycle', 'photosynthesis ↔ respiration ↔ combustion', String.raw`\text{photosynthesis} \leftrightarrow \text{respiration} \leftrightarrow \text{combustion}`, 'Carbon moves from air to organisms and back.']
          ],
          [
            { title: 'Trace Carbon Through a Plant', prompt: 'How does carbon move from the atmosphere into a plant and then back to the atmosphere?', steps: ['A plant takes in CO₂ during photosynthesis and uses the carbon to make glucose.', 'The plant releases CO₂ back to the air during cellular respiration.'], answer: 'In by photosynthesis, out by cellular respiration.' },
            { title: 'Explain Nitrogen Fixation', prompt: 'Why can plants not use nitrogen gas directly from the air?', steps: ['Plants need nitrogen in forms such as nitrates or ammonia.', 'Nitrogen gas has strong triple bonds, so bacteria must fix it into usable forms first.'], answer: 'Plants need fixed nitrogen like nitrates; bacteria convert N₂ into usable forms.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which process removes carbon dioxide from the atmosphere?', c: ['A) Photosynthesis', 'B) Respiration', 'C) Combustion', 'D) Denitrification'], a: 'A) Photosynthesis', s: 'Photosynthesis captures CO₂ to make glucose.' },
            { d: 'medium', t: 'calculation', p: 'A factory releases 2,000 kg of CO₂, and a forest absorbs 1,500 kg. What is the net addition of CO₂ to the atmosphere?', a: '500 kg', s: '2,000 − 1,500 = 500 kg.' },
            { d: 'medium', t: 'short_answer', p: 'How do bacteria help plants get nitrogen?', a: 'Nitrogen-fixing bacteria convert nitrogen gas into ammonium or nitrates that plants can absorb.', s: 'Bacteria change N₂ into usable nitrogen compounds.' }
          ]
        )
      ]),
      C('Biodiversity, Biomes & Conservation', [
        S('Biodiversity & Threats to Ecosystems',
          [
            'Biodiversity includes genetic diversity, species diversity, and ecosystem diversity.',
            'High biodiversity usually makes an ecosystem more stable and resistant to disturbances.',
            'Habitat loss, invasive species, pollution, overharvesting, and climate change are major threats to biodiversity.',
            'Extinction is the permanent loss of a species, and it reduces biodiversity.'
          ],
          [
            ['Biodiversity', 'The variety of genes, species, and ecosystems in an area.'],
            ['Habitat destruction', 'The damage or loss of the natural home of an organism.'],
            ['Extinction', 'The permanent disappearance of a species from Earth.'],
            ['Sustainable use', 'Using resources in a way that keeps them available for the future.']
          ],
          [
            ['Biodiversity Levels', 'genetic · species · ecosystem', String.raw`\text{genetic} + \text{species} + \text{ecosystem}`, 'Biodiversity has three levels: genes, species, and ecosystems.'],
            ['Conservation Rule', 'protect habitat → protect species', String.raw`\text{habitat protection} \rightarrow \text{species survival}`, 'Protecting habitats is the most effective way to protect species.']
          ],
          [
            { title: 'Explain Ecosystem Stability', prompt: 'Why is a rainforest with many species more stable than a farm with one crop?', steps: ['Many species fill different roles and can survive changes better.', 'A single crop can be wiped out by one disease or pest, while a diverse forest can absorb disturbances.'], answer: 'Diverse species provide backup roles, so the ecosystem can better withstand change.' },
            { title: 'Rank a Threat', prompt: 'Which threat usually causes the greatest loss of biodiversity?', steps: ['Species need a place to live, feed, and reproduce.', 'Habitat destruction removes their home, so it causes the largest losses of biodiversity.'], answer: 'Habitat destruction' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which is the main cause of biodiversity loss worldwide?', c: ['A) Habitat destruction', 'B) Plant growth', 'C) Photosynthesis', 'D) Animal migration'], a: 'A) Habitat destruction', s: 'Habitat loss is the leading threat to biodiversity.' },
            { d: 'medium', t: 'calculation', p: 'A forest has 250 bird species. Ten percent become extinct. How many species remain?', a: '225 species', s: '10% of 250 = 25 lost; 250 − 25 = 225 remain.' },
            { d: 'medium', t: 'short_answer', p: 'What is sustainable use of resources?', a: 'Using resources at a rate that does not run them out, so future generations can still use them.', s: 'Sustainable use keeps resources available over the long term.' }
          ]
        ),
        S('Biomes, Conservation & Human Stewardship',
          [
            'Biomes differ in climate and communities; examples include tundra, taiga, temperate forest, grassland, desert, savanna, tropical rainforest, and aquatic biomes.',
            'Conservation biology aims to protect biodiversity through habitat protection, restoration, and population management.',
            'Protected areas such as national parks preserve habitats and allow species to recover.',
            'Individual actions like reducing waste, using renewable energy, and planting native species support conservation.'
          ],
          [
            ['Biome', 'A large region with a characteristic climate and community.'],
            ['Conservation biology', 'The science of protecting biodiversity and restoring damaged ecosystems.'],
            ['Reforestation', 'Replanting trees in an area where forests were lost.'],
            ['Endemic species', 'A species naturally found only in one place.']
          ],
          [
            ['Climate and Biome', 'temperature + precipitation → biome', String.raw`\text{temperature} + \text{precipitation} \rightarrow \text{biome}`, 'Two main climate factors determine which biome forms.'],
            ['Conservation Strategy', 'preserve → connect → restore', String.raw`\text{preserve habitat} \rightarrow \text{connect corridors} \rightarrow \text{restore damaged areas}`, 'A common conservation plan protects, connects, and restores habitat.']
          ],
          [
            { title: 'Match a Biome', prompt: 'Which biome has the greatest species diversity and warm temperatures with a lot of rain?', steps: ['Warm temperatures and high rainfall describe a tropical rainforest.', 'Tropical rainforests have the highest biodiversity of any land biome.'], answer: 'Tropical rainforest' },
            { title: 'Explain Habitat Corridors', prompt: 'Why might biologists build wildlife corridors between two parks?', steps: ['Separate parks can isolate populations.', 'Corridors let animals move between areas, find mates, and maintain genetic diversity.'], answer: 'Corridors connect populations, allowing movement and gene flow.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What is reforestation?', c: ['A) Cutting down forests', 'B) Replanting trees in a forested area that was lost', 'C) Building cities', 'D) Draining wetlands'], a: 'B) Replanting trees in a forested area that was lost', s: 'Reforestation means replanting lost forest.' },
            { d: 'medium', t: 'calculation', p: 'A protected park covers 30% of a 600 km² region. How many km² are protected?', a: '180 km²', s: '600 × 0.30 = 180 km².' },
            { d: 'medium', t: 'short_answer', p: 'How can choosing native plants in a garden help local biodiversity?', a: 'Native plants provide food and shelter for local insects and birds and need less water and care.', s: 'Native plants support local species and save resources.' }
          ]
        )
      ])
    ]
  },
  {
    title: 'Unit 6: Structure & Systems',
    summary: 'Compare microbes and viruses, see how the immune system fights disease, and learn how body systems maintain homeostasis.',
    chapters: [
      C('Microorganisms, Viruses & Immunology', [
        S('Bacteria, Viruses & Microorganisms',
          [
            'Bacteria are single-celled prokaryotes that can be helpful or harmful.',
            'Viruses are nonliving particles made of genetic material in a protein coat that can only reproduce inside host cells.',
            'Pathogens are organisms or particles that cause disease, including bacteria, viruses, fungi, and parasites.',
            'Useful microorganisms help make food, decompose waste, and produce medicines.'
          ],
          [
            ['Virus', 'A nonliving particle of genetic material in a protein coat that must use a host cell to reproduce.'],
            ['Pathogen', 'A disease-causing organism or virus.'],
            ['Binary fission', 'The process by which a bacterium divides into two daughter cells.'],
            ['Antibiotic', 'A medicine that kills or stops the growth of bacteria.']
          ],
          [
            ['Viral Cycle', 'attach → enter → copy → assemble → release', String.raw`\text{attach} \rightarrow \text{enter} \rightarrow \text{copy} \rightarrow \text{assemble} \rightarrow \text{release}`, 'A virus must use a host cell to make more viruses.'],
            ['Bacterial Growth', 'population doubles each division', String.raw`N = N_0 \times 2^n`, 'Bacteria reproduce by binary fission, doubling each generation.']
          ],
          [
            { title: 'Why Viruses Are Not Considered Living', prompt: 'Give two reasons viruses are usually not classified as living things.', steps: ['Viruses do not have cells or organelles and do not use energy on their own.', 'They can only reproduce inside a host cell.'], answer: 'They are not made of cells and cannot reproduce on their own.' },
            { title: 'Calculate Bacterial Growth', prompt: 'A culture starts with 50 bacteria and doubles every 20 minutes. How many bacteria are there after 1 hour?', steps: ['1 hour = 3 generations.', 'N = 50 × 2³ = 50 × 8 = 400.'], answer: '400 bacteria' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which medicine is effective against bacteria but not viruses?', c: ['A) Antibiotic', 'B) Vitamin C', 'C) Antihistamine', 'D) Bandage'], a: 'A) Antibiotic', s: 'Antibiotics target bacteria and do not work on viruses.' },
            { d: 'medium', t: 'calculation', p: 'Starting with 20 bacteria that double every 30 minutes, how many are present after 2 hours?', a: '320 bacteria', s: '2 hours = 4 generations; 20 × 2⁴ = 20 × 16 = 320.' },
            { d: 'medium', t: 'short_answer', p: 'Why do antibiotics not cure the flu?', a: 'The flu is caused by a virus, and antibiotics only work against bacteria.', s: 'Antibiotics cannot kill viruses.' }
          ]
        ),
        S('The Immune System & Vaccines',
          [
            'The immune system defends the body against pathogens using barriers, innate responses, and adaptive responses.',
            'White blood cells, such as phagocytes, lymphocytes, and antibodies, recognize and attack invaders.',
            'A vaccine exposes the immune system to a harmless part of a pathogen so it can make memory cells.',
            'Memory cells give a faster and stronger response if the real pathogen appears again.'
          ],
          [
            ['Immune system', 'The body system that protects against disease-causing organisms.'],
            ['Antibody', 'A protein made by B cells that binds a specific antigen.'],
            ['Antigen', 'A molecule on a pathogen that the immune system recognizes.'],
            ['Memory cell', 'A long-lived immune cell that remembers a pathogen and responds quickly next time.'],
          ],
          [
            ['Immune Response', 'antigen → B cell → antibody → memory cell', String.raw`\text{antigen} \rightarrow \text{B cell} \rightarrow \text{antibody} + \text{memory cell}`, 'B cells make antibodies and long-lived memory cells after exposure.'],
            ['Herd Immunity', 'immune fraction = 1 − 1/R₀', String.raw`\text{herd immunity threshold} = 1 - \dfrac{1}{R_0}`, 'When enough people are immune, disease spreads less easily; R₀ is the basic reproduction number.']
          ],
          [
            { title: 'Explain How a Vaccine Works', prompt: 'Why does a vaccine protect you before you ever meet the real pathogen?', steps: ['A vaccine shows the immune system a harmless antigen.', 'The immune system makes antibodies and memory cells that respond quickly to the real pathogen later.'], answer: 'It creates memory cells so the body responds fast to the real pathogen.' },
            { title: 'Calculate Herd Immunity Threshold', prompt: 'If a disease has R₀ = 4, what fraction of a population must be immune to stop its spread?', steps: ['Use 1 − 1/R₀.', '1 − 1/4 = 0.75, or 75%.'], answer: '75%' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which immune cell makes antibodies?', c: ['A) Red blood cell', 'B) B cell', 'C) Skin cell', 'D) Platelet'], a: 'B) B cell', s: 'B cells produce antibodies.' },
            { d: 'medium', t: 'calculation', p: 'For a disease with R₀ = 5, what percentage of people need immunity for herd immunity?', a: '80%', s: '1 − 1/5 = 0.8 = 80%.' },
            { d: 'medium', t: 'short_answer', p: 'Why can memory cells make a second infection milder or absent?', a: 'They remember the pathogen and start a much faster, stronger antibody response before symptoms develop.', s: 'Memory cells give rapid secondary immunity.' }
          ]
        )
      ]),
      C('Human Body Systems & Feedback Loops (Homeostasis)', [
        S('Organ Systems & Regulation',
          [
            'The human body has major organ systems that work together to maintain homeostasis.',
            'The nervous and endocrine systems coordinate body activities using nerve signals and hormones.',
            'Negative feedback loops reverse a change to bring conditions back to a set point, such as sweating when body temperature rises.',
            'Positive feedback loops amplify a change for a short time, such as contractions during childbirth.'
          ],
          [
            ['Homeostasis', 'The maintenance of stable internal conditions in the body.'],
            ['Negative feedback', 'A control system that reverses a change to restore a set point.'],
            ['Positive feedback', 'A control system that increases a change until a process finishes.'],
            ['Hormone', 'A chemical messenger released by an endocrine gland into the blood.']
          ],
          [
            ['Negative Feedback', 'change → response opposite to change', String.raw`\text{stimulus} \uparrow \rightarrow \text{response} \downarrow`, 'Negative feedback brings a value back toward the set point.'],
            ['Positive Feedback', 'change → response in same direction', String.raw`\text{stimulus} \uparrow \rightarrow \text{response} \uparrow`, 'Positive feedback amplifies a change until the process ends.']
          ],
          [
            { title: 'Classify a Feedback Loop', prompt: 'When blood sugar rises, insulin causes cells to take in glucose and blood sugar falls. Is this negative or positive feedback?', steps: ['The response lowers the original rise in blood sugar.', 'A response that reverses the change is negative feedback.'], answer: 'Negative feedback' },
            { title: 'Contrast Childbirth Contractions', prompt: 'Why is childbirth described as positive feedback?', steps: ['Contractions push the baby and stretch the cervix further.', 'More stretching causes stronger contractions, so the change is amplified until birth.'], answer: 'The response increases the original change until the baby is delivered.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which system releases hormones into the blood?', c: ['A) Endocrine system', 'B) Skeletal system', 'C) Digestive system', 'D) Muscular system'], a: 'A) Endocrine system', s: 'Endocrine glands release hormones.' },
            { d: 'medium', t: 'calculation', p: 'A person’s normal body temperature is 37 °C. If it rises to 39 °C, by how many degrees has it changed?', a: '2 °C', s: '39 − 37 = 2 °C.' },
            { d: 'medium', t: 'short_answer', p: 'Why is negative feedback the most common type of control in the body?', a: 'It keeps conditions close to a stable set point despite changes, which protects cells and enzymes.', s: 'Negative feedback maintains stability.' }
          ]
        ),
        S('Body Systems Working Together',
          [
            'The circulatory, respiratory, digestive, excretory, and nervous systems interact to keep cells supplied and waste removed.',
            'The kidneys filter blood and remove wastes while balancing water and salts.',
            'The nervous system controls quick responses, while the endocrine system controls slower, longer-lasting changes.',
            'Exercise shows system integration: muscles use more oxygen, breathing and heart rate increase, and sweat cools the body.'
          ],
          [
            ['Excretion', 'The removal of metabolic wastes from the body.'],
            ['Nephron', 'The filtering unit of the kidney.'],
            ['Integration', 'The coordination of organ systems to carry out a body function.'],
            ['Set point', 'The target value that a feedback system maintains.']
          ],
          [
            ['Exercise Response', 'muscles need O₂ ↑ → breathing ↑ + heart rate ↑', String.raw`\text{O}_2 \text{ demand} \uparrow \rightarrow \text{breathing rate} \uparrow + \text{heart rate} \uparrow`, 'During exercise, the body raises oxygen delivery and removes CO₂ faster.'],
            ['Kidney Filtration', 'blood → nephron → urine', String.raw`\text{blood} \rightarrow \text{nephron} \rightarrow \text{urine}`, 'Nephrons filter blood and form urine.']
          ],
          [
            { title: 'Explain the Exercise Feedback Loop', prompt: 'During exercise, CO₂ rises in the blood. How does the body respond?', steps: ['Cells make more CO₂ and the blood becomes more acidic.', 'The brain signals faster breathing and heart rate to bring in O₂ and remove CO₂.'], answer: 'Breathing and heart rate increase to remove excess CO₂ and deliver more O₂.' },
            { title: 'Connect Kidney Function to Homeostasis', prompt: 'How do the kidneys keep water balance stable?', steps: ['The kidneys filter blood and adjust how much water is returned to the blood.', 'Extra water is removed as dilute urine, while water shortage produces concentrated urine.'], answer: 'They adjust water reabsorption and urine concentration to keep balance.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organ filters wastes from the blood to make urine?', c: ['A) Heart', 'B) Kidney', 'C) Lung', 'D) Liver'], a: 'B) Kidney', s: 'The kidneys filter blood and form urine.' },
            { d: 'medium', t: 'calculation', p: 'A person breathes 12 times per minute at rest and 24 times per minute during exercise. By what percent did breathing rate increase?', a: '100%', s: '(24 − 12) ÷ 12 × 100 = 100%.' },
            { d: 'hard', t: 'short_answer', p: 'Explain how the nervous and endocrine systems differ in speed and duration of control.', a: 'The nervous system sends fast electrical signals that act briefly, while the endocrine system uses hormones that act more slowly but last longer.', s: 'Nervous control is fast and short; endocrine control is slow and long.' }
          ]
        )
      ])
    ]
  }
];
