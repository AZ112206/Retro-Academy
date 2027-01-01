// u2-advanced.mjs — Grade 9 World History [Advanced], Unit 2
// South Asia (~2500 BCE – ~1500 CE)
// 2 chapters, 6 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 2: South Asia',
  summary: 'From the Indus Valley cities to the Delhi Sultanate: how geography, belief systems, empires, and Indian Ocean trade shaped societies across South Asia, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Indus Valley, Vedic Age & Early Belief Systems',
      'How did geography, migration, and new belief systems shape early societies across South Asia?',
      R({
        vocabCheck: [
          'Define the Indus River and Harappa.',
          'Explain what Mohenjo-Daro, urban planning, sanitation grids, and standard weights & measures show about Indus cities.',
          'Define citadel, monsoon, and undeciphered script.',
          'Describe Lothal and define ecological decline.',
          'Define the Vedas, Sanskrit, and Hinduism.',
          'Explain dharma and karma in your own words.',
          'Define reincarnation, varnas, and Brahman.',
          'Describe the Upanishads and the Bhagavad Gita.',
          'Define moksha, jati, and asceticism.',
          'Identify Siddhartha Gautama (Buddha), Lumbini (Nepal), and the Four Noble Truths.',
          'Define nirvana, Jainism, Mahavira, and stupa.',
          'Explain the Eightfold Path, ahimsa, sangha, bodhisattva, and Theravada vs. Mahayana.'
        ],
        timelineOrder: [
          'Indus Valley cities flourish at Harappa, Mohenjo-Daro, and Lothal (c. 2600–1900 BCE)',
          'Indo-Aryan peoples compose the Vedas (c. 1500–1000 BCE)',
          'Siddhartha Gautama preaches the first sermon at Deer Park (c. 528 BCE)',
          'Mahavira organizes Jain communities (c. 500 BCE)',
          'Ashoka sends Buddhist missions to Sri Lanka (c. 250 BCE)',
          'CAUSE/EFFECT: Explain how monsoon rainfall and river shifts contributed to the ecological decline of Indus cities.'
        ],
        visualAnalysis: [
          'Study the Indus Valley map and grid diagram. How does the physical layout of Harappa and Mohenjo-Daro support the idea of a coordinated society, and what can it not prove?',
          'Compare the social varna figure with the religions comparison chart. How did Buddhism and Jainism redefine social status and duty?'
        ],
        sourceAnalysis: [
          'Compare the Rigveda\'s Purusha Sukta with the Bhagavad Gita using HIPP. How does each text explain duty (dharma) and social order?',
          'The Buddha\'s First Sermon and the Jain Acharanga Sutra both challenge Vedic sacrifice. How do their reasons differ, and what does each source suggest about their authors\' worldviews?'
        ],
        checkUnderstanding: [
          'Evaluate the evidence for the decline of Indus cities. Which factors are most convincing, and why?',
          'Explain how Vedic religion and the varna system built social order, and how the Upanishads and Bhagavad Gita modified those ideas.',
          'Analyze how Buddhism and Jainism challenged Vedic authority and hierarchy.',
          'Explain how trade and royal missions spread Buddhism to Sri Lanka and led to Theravada and Mahayana traditions.'
        ],
        discussion: [
          'To what extent was the Indus Valley Civilization a state like Egypt or Mesopotamia? Use evidence from cities, seals, and writing.',
          'Evaluate this claim: "Buddhism and Jainism were social protests against the varna system." Use the First Sermon and the Acharanga Sutra.'
        ],
        writingPrompt: 'DOCUMENT-BASED SHORT ESSAY: Using the Rigveda\'s Purusha Sukta, the Bhagavad Gita, and the Buddha\'s First Sermon, write a short essay that explains how South Asian belief systems justified or challenged social hierarchy. State a thesis, cite at least two documents, and explain one document\'s HIPP.'
      }),
      [
        S(
          'The Indus Valley Civilization (India & Pakistan)',
          [
            'The Indus Valley Civilization (Harappan Civilization) flourished c. 2600–1900 BCE across the Indus and Saraswati river basins in modern Pakistan and northwest India.',
            'Mohenjo-Daro and Harappa used raised citadels and gridded lower towns with brick houses, wells, covered drains, and sanitation grids.',
            'The port city of Lothal shows planned docks, workshops, and long-distance trade in beads, cotton, and seals with Mesopotamia.',
            'Monsoon rains and river shifts made farming uncertain; deforestation, overuse of water, and weaker rainfall may have contributed to ecological decline.',
            'The Indus script remains undeciphered, so historians infer social organization from city planning and artifacts rather than written records.'
          ],
          [
            ['Indus River', 'A river that rises in the Himalayas and flows through Pakistan into the Arabian Sea; its valley was home to one of the world\'s earliest civilizations.'],
            ['Harappa', 'One of the two largest excavated cities of the Indus Valley Civilization, located in modern Pakistan, known for its planned streets and brick buildings.'],
            ['Mohenjo-Daro', 'A major Indus Valley city in modern Pakistan (c. 2500 BCE), known for its grid streets, brick houses, and complex drainage system.'],
            ['urban planning', 'The organized design of a city, including its streets, housing, water supply, and waste removal.'],
            ['citadel', 'The raised, walled part of an Indus Valley city, likely used for public buildings, storage, and defense.'],
            ['monsoon', 'A seasonal wind that brings heavy rain to South Asia in summer and dry air in winter.'],
            ['undeciphered script', 'A writing system whose signs have not yet been matched to spoken sounds, such as the signs on Indus Valley seals.'],
            ['sanitation grids', 'Organized networks of drains, sewers, and water channels built under Indus streets to carry waste away from homes.'],
            ['Lothal', 'An Indus Valley port city in modern Gujarat, India, known for its dockyard, bead workshops, and trade with Mesopotamia.'],
            ['ecological decline', 'The gradual damage to an environment and its resources, such as soil exhaustion, deforestation, or failing water supplies, that can weaken a society.'],
            ['standard weights & measures', 'Uniform systems of measuring weight, length, and volume used across Indus cities, which helped trade and building follow common standards.']
          ],
          ['hist-g9-u2-indus-map'],
          [
            P(
              'Indus Valley Steatite Seal',
              'Unknown Indus Valley craftsperson',
              'c. 2200 BCE · Indus Valley (modern Pakistan and India)',
              'A small square seal carved from steatite (soapstone) shows a humped bull standing before a row of signs. Similar seals with animals and signs are found in Mesopotamian cities, far from the Indus Valley.',
              'Using HIPP, analyze the seal as historical evidence. What can it show about trade and identity, and what can it not show because the script is undeciphered?',
              {
                hipp: hipp(
                  'Mature Harappan period, c. 2200 BCE, when Indus cities traded with Mesopotamia through Dilmun and the Persian Gulf.',
                  'Indus traders and merchants who used the seal to mark goods; later archaeologists.',
                  'To mark ownership or identity of goods and possibly record an owner\'s name or title.',
                  'Archaeological artifact without readable text; it shows trade and symbolic motifs but cannot explain the meaning of the signs.'
                )
              }
            )
          ]
        ),
        S(
          'The Vedic Age, Hinduism & Social Order',
          [
            'After the Indus cities declined, Indo-Aryan peoples migrated into South Asia and composed the Vedas; Vedic religion centered on sacrifice performed by Brahmins.',
            'The Rigveda\'s Purusha Sukta presents the four varnas as divinely created, supporting a social order in which priests and warriors ranked above farmers and servants.',
            'Later the Upanishads (c. 800–400 BCE) taught that the inner self connects to Brahman and that release from rebirth is the goal of spiritual life.',
            'The Bhagavad Gita, part of the epic Mahabharata, taught devotion to Krishna and the idea that fulfilling one\'s own dharma with detachment is a path to moksha.',
            'Jati (birth groups or subcastes) grew more important in everyday life, while the Bhakti movement later emphasized personal devotion over ritual and caste.'
          ],
          [
            ['Vedas', 'The ancient sacred texts of Hinduism, composed in Sanskrit by Indo-Aryan peoples between about 1500 and 500 BCE; they contain hymns, prayers, and rituals.'],
            ['Hinduism', 'The major religion of South Asia that developed from Vedic traditions and teaches ideas such as dharma, karma, and reincarnation.'],
            ['dharma', 'A person\'s duty and right conduct in life, based on their role, age, and place in society.'],
            ['karma', 'The idea that a person\'s actions in this life affect their fate in this life or in a future life.'],
            ['reincarnation', 'The belief that a person\'s soul is reborn in a new body after death.'],
            ['varnas', 'The four social groups of Vedic society: Brahmins (priests), Kshatriyas (warriors), Vaishyas (farmers and merchants), and Shudras (workers).'],
            ['Brahman', 'In Hinduism, the single divine reality or universal spirit that is present in all things.'],
            ['Upanishads', 'A collection of later Vedic philosophical texts (c. 800–400 BCE) that teach about the self (atman), Brahman, and release from rebirth.'],
            ['Bhagavad Gita', 'A section of the Sanskrit epic Mahabharata in which Krishna teaches Arjuna about duty, devotion, and the paths to moksha.'],
            ['moksha', 'In Hinduism, release from the cycle of rebirth and suffering, often described as union with Brahman.'],
            ['jati', 'A birth group or subcaste within Indian society, often linked to a family\'s traditional occupation and local community.'],
            ['Sanskrit', 'The ancient sacred language of Hinduism, in which the Vedas and later epics and scientific works were composed.'],
            ['asceticism', 'A way of life that gives up ordinary comforts and pleasures, often to gain spiritual discipline; Jain and Buddhist monks practiced forms of asceticism.']
          ],
          ['hist-g9-u2-social-varna'],
          [
            P(
              'Rigveda — Purusha Sukta',
              'Vedic poet-priests (rishis)',
              'c. 1200 BCE · Vedic South Asia',
              'When they divided Purusha, the cosmic being, into how many parts did they divide him? His mouth became the Brahmin, his arms the warrior, his thighs the common people, and from his feet the servants were born.',
              'Using HIPP, analyze how this hymn explains the origins of the varnas. Why would priests and rulers repeat and preserve this text?',
              {
                hipp: hipp(
                  'Vedic period in South Asia, c. 1200 BCE, after Indo-Aryan migrations and before large states arose.',
                  'Vedic priests and elite patrons who recited and transmitted the hymn orally.',
                  'To explain the origins of the four varnas and present social order as part of the cosmic order.',
                  'Priestly perspective: it places Brahmins at the top and legitimizes the varna hierarchy as divinely created.'
                )
              }
            ),
            P(
              'Bhagavad Gita — On Duty',
              'Vyasa (attributed), Sanskrit epic',
              'c. 200 BCE – 200 CE · India',
              'Krishna tells the warrior Arjuna: "It is better to do your own duty badly than to do another\'s duty well. Those who act without attachment to the results, and who see the same divine presence in all beings, find peace."',
              'Using HIPP, compare Krishna\'s teaching on duty with the Purusha Sukta. How does the Bhagavad Gita change the reason to follow dharma?',
              {
                hipp: hipp(
                  'Maurya and post-Maurya era, c. 200 BCE–200 CE, when Hinduism, Buddhism, and Jainism competed for followers.',
                  'Hindu warriors, rulers, and householders familiar with Vedic sacrifice.',
                  'To teach that fulfilling one\'s own dharma with devotion and detachment leads to liberation.',
                  'Devotional and philosophical text: it keeps the varna order but emphasizes inner intention and devotion to Krishna.'
                )
              }
            )
          ]
        ),
        S(
          'Buddhism, Jainism & Regional Spread (incl. Nepal & Sri Lanka)',
          [
            'Siddhartha Gautama was born at Lumbini (modern Nepal) c. 563 BCE; tradition says he taught the first sermon at Deer Park (c. 528 BCE).',
            'Buddhism taught the Four Noble Truths and the Eightfold Path, and the sangha spread the faith along trade routes to Sri Lanka and Southeast Asia.',
            'Mahavira (c. 540–468 BCE) organized Jain communities around ahimsa, non-possession, and ascetic self-control.',
            'Jainism and Buddhism both rejected Vedic sacrifice and caste privilege, but Jainism emphasized extreme nonviolence while Buddhism became a major religion across Asia.',
            'After Ashoka\'s missions, Buddhism divided into Theravada (monastic, Pali texts, Sri Lanka and Southeast Asia) and Mahayana (devotional, bodhisattvas, China and East Asia).'
          ],
          [
            ['Siddhartha Gautama (Buddha)', 'An Indian prince and teacher (c. 563–483 BCE), known as the Buddha ("the Enlightened One"), who founded Buddhism.'],
            ['Four Noble Truths', 'The Buddha\'s core teaching: life includes suffering; suffering comes from craving; suffering can end; and the Eightfold Path leads to its end.'],
            ['nirvana', 'In Buddhism, the state of release from suffering and the cycle of rebirth.'],
            ['Jainism', 'An Indian religion founded by Mahavira that teaches strict nonviolence, honesty, and self-control.'],
            ['Eightfold Path', 'The Buddha\'s guide to right living: right understanding, thought, speech, action, livelihood, effort, mindfulness, and concentration.'],
            ['ahimsa', 'The principle of nonviolence, or avoiding harm to all living beings; central to Jainism and important in Buddhism and Hinduism.'],
            ['sangha', 'The Buddhist community of monks and nuns who live by the Buddha\'s rules and help spread his teaching.'],
            ['Lumbini (Nepal)', 'The traditional birthplace of Siddhartha Gautama, located in present-day Nepal; an important Buddhist pilgrimage site.'],
            ['Mahavira', 'A religious teacher (c. 540–468 BCE) who organized Jainism and taught strict nonviolence and self-control.'],
            ['Theravada vs. Mahayana', 'The two main branches of Buddhism: Theravada emphasizes monastic discipline and the Pali canon, while Mahayana emphasizes devotion, bodhisattvas, and broader accessibility.'],
            ['stupa', 'A dome-shaped Buddhist monument that holds sacred relics and marks an important place or person in Buddhist history.'],
            ['bodhisattva', 'In Mahayana Buddhism, a being who has reached enlightenment but delays final release to help other beings reach it.']
          ],
          ['hist-g9-u2-religions-chart'],
          [
            P(
              "The Buddha's First Sermon (Deer Park)",
              'Siddhartha Gautama (the Buddha)',
              'c. 528 BCE · Sarnath, near Varanasi',
              'The Buddha told five holy men: "Life is filled with suffering: birth, aging, sickness, and death. Suffering comes from craving. But if craving ends, suffering ends. The way to end suffering is the Noble Eightfold Path: right understanding, right thought, right speech, right action, right livelihood, right effort, right mindfulness, and right concentration."',
              'Using HIPP, analyze the First Sermon. How does it reject both extreme luxury and extreme asceticism, and how does it challenge Vedic ritual?',
              {
                hipp: hipp(
                  'Gangetic plain, c. 528 BCE, when new teachers challenged Vedic sacrifice and priestly authority.',
                  'Five ascetics at Deer Park and the early community of monks and nuns.',
                  'To explain the cause of suffering and present the Eightfold Path as the Middle Way.',
                  'Buddhist teaching transmitted orally for generations before being written down; it reflects the Buddha\'s rejection of extreme asceticism and Vedic ritual.'
                )
              }
            ),
            P(
              'Jain Acharanga Sutra',
              'Jain monks (followers of Mahavira)',
              'c. 400 BCE · India',
              'A wise person should not kill any living being, nor cause others to kill, nor approve of killing. All beings desire life and fear pain; knowing this, one should not harm them.',
              'Using HIPP, compare the Acharanga Sutra with the Buddha\'s First Sermon. How does ahimsa challenge Vedic sacrifice, and how does it shape Jain daily life?',
              {
                hipp: hipp(
                  'India, c. 400 BCE, during the rise of Jain communities in the Gangetic plain.',
                  'Jain monks and nuns who followed strict vows of nonviolence.',
                  'To set rules of conduct that protect all living beings and reduce harm.',
                  'Monastic Jain perspective: it emphasizes extreme ahimsa and rejects animal sacrifice and violence.'
                )
              }
            )
          ]
        )
      ]
    ),
    C(
      'Empires, Trade & Regional Kingdoms of South Asia',
      'How did empires, kingdoms, and Indian Ocean trade connect India with Sri Lanka, Bengal, and the Himalayas?',
      R({
        vocabCheck: [
          'Define the Mauryan Empire and identify Chandragupta Maurya.',
          'Identify Ashoka and describe the Edicts of Ashoka.',
          'Explain Pataliputra, the Kalinga War, and missionaries.',
          'Explain the Arthashastra and identify Kautilya; define dhamma.',
          'Define the Gupta Empire and the term golden age.',
          'Explain the decimal system and zero.',
          'Describe the Kushan Empire, Greco-Buddhism, Sanskrit literature, and Nalanda University.',
          'Identify Aryabhata, Gandhara (Pakistan/Afghanistan), and the Iron Pillar of Delhi.',
          'Define Indian Ocean trade and monsoon winds.',
          'Describe the Delhi Sultanate and define cultural diffusion.',
          'Identify Anuradhapura (Sri Lanka), the Pala Empire (Bengal), the Chola Dynasty, and the Sinhala dynasties.',
          'Explain the Lichhavi Kingdom (Nepal), the Vijayanagara Empire, the Bhakti movement, the Rajput kingdoms, and Sufism.'
        ],
        timelineOrder: [
          'Chandragupta Maurya founds the Mauryan Empire (c. 322 BCE)',
          'Ashoka fights the Kalinga War and turns to dhamma (c. 261 BCE)',
          'The Kushan Empire controls trade through Gandhara (c. 1st–3rd century CE)',
          'Faxian visits Gupta India (c. 405 CE)',
          'Ibn Battuta visits the Delhi Sultanate (c. 1334 CE)',
          'CAUSE/EFFECT: Explain how monsoon winds and Chola naval power connected South Asia with Sri Lanka and Southeast Asia.'
        ],
        visualAnalysis: [
          'Analyze the Mauryan–Gupta map and the Gupta innovations figure. How did political power and scientific achievement reinforce each other under the Guptas?',
          'Study the Indian Ocean trade map and the South Asia neighbors figure. How did ports, kingdoms, and pilgrimage routes connect Sri Lanka, Bengal, and Nepal to India?'
        ],
        sourceAnalysis: [
          'Compare Ashoka\'s Rock Edict XIII with Kautilya\'s Arthashastra using HIPP. Which source better explains how the Mauryan Empire actually governed?',
          'Analyze Faxian\'s travel account alongside Ibn Battuta\'s account using HIPP. How do the two foreign travelers\' purposes and perspectives shape what they report?'
        ],
        checkUnderstanding: [
          'Explain how Ashoka used dhamma and missionaries to govern a diverse empire after the Kalinga War.',
          'Analyze the Gupta golden age: how did Central Asian and Chinese contacts through the Kushans and Faxian shape Indian achievements?',
          'Explain how Indian Ocean trade and monsoon winds spread Indian religions and culture to Sri Lanka, Bengal, and Southeast Asia.',
          'Compare how the Delhi Sultanate, Vijayanagara Empire, and regional kingdoms built power and cultural blending in later South Asia.'
        ],
        discussion: [
          'Evaluate Ashoka\'s policy of dhamma: was it a sincere moral reform or a clever way to control a diverse empire? Use the Rock Edict and the Arthashastra.',
          'Assess the claim: "Indian Ocean trade spread Indian culture, but South Asian neighbors also shaped India." Use evidence from Sri Lanka, Bengal, and Nepal.'
        ],
        writingPrompt: 'DOCUMENT-BASED SHORT ESSAY: Using Ashoka\'s Rock Edict XIII, Kautilya\'s Arthashastra, and Faxian\'s travel account, write a short essay that evaluates the extent to which Mauryan and Gupta rulers relied on force, persuasion, and moral authority to govern. State a thesis, use at least two documents, and explain the HIPP of one document.'
      }),
      [
        S(
          'The Mauryan Empire & Ashoka',
          [
            'Chandragupta Maurya founded the Mauryan Empire (c. 322 BCE) with the advice of Kautilya, whose Arthashastra described pragmatic statecraft, spies, and a strong army.',
            'The capital Pataliputra was a huge fortified city on the Ganges and the center of a centralized bureaucracy.',
            'Ashoka expanded the empire in the Kalinga War (c. 261 BCE); the suffering led him to embrace Buddhism and rule by dhamma.',
            'Ashoka\'s rock and pillar edicts mixed moral teaching, tolerance, and public works, and his missionaries spread Buddhism to Sri Lanka and beyond.',
            'After Ashoka\'s death the empire declined, but his dhamma became a lasting model of moral kingship in South Asia.'
          ],
          [
            ['Mauryan Empire', 'The first Indian empire (c. 322–185 BCE) that united most of the subcontinent under a strong central government.'],
            ['Chandragupta Maurya', 'The founder of the Mauryan Empire and its first ruler, who took power about 322 BCE and built a large army and government.'],
            ['Ashoka', 'The Mauryan emperor (c. 268–232 BCE) who spread Buddhism and wrote moral edicts after the Kalinga War.'],
            ['Edicts of Ashoka', 'Rock and pillar inscriptions commissioned by Ashoka that taught dhamma (moral duty), nonviolence, and respect for all religions.'],
            ['Pataliputra', 'The capital city of the Mauryan Empire, located on the Ganges River; it was one of the largest cities in the ancient world.'],
            ['Kalinga War', 'The war (c. 261 BCE) in which Ashoka conquered Kalinga with great loss of life; the suffering led him to embrace Buddhism and nonviolence.'],
            ['missionaries', 'People who travel to spread a religion; Ashoka sent Buddhist missionaries to Sri Lanka and other lands.'],
            ['Arthashastra', 'A Sanskrit manual on politics and statecraft attributed to Kautilya; it advises kings on how to gain and keep power through armies, spies, and law.'],
            ['Kautilya', 'Also called Chanakya, a Brahmin advisor and author of the Arthashastra who helped Chandragupta Maurya build the Mauryan state.'],
            ['dhamma', 'Ashoka\'s public teaching of moral duty, nonviolence, tolerance, and respect for all religions across his empire.']
          ],
          ['hist-g9-u2-maurya-gupta-map'],
          [
            P(
              "Ashoka's Rock Edict XIII",
              'King Ashoka of the Mauryan Empire',
              'c. 261 BCE · India',
              'When the Kalingans were conquered, 150,000 of their people were deported and many were killed. The Beloved of the Gods felt great remorse. He now teaches the practice of dhamma, so that people may live in peace and respect one another.',
              'Using HIPP, analyze Ashoka\'s account of the Kalinga War. What does he emphasize and omit, and how does the edict legitimize his rule?',
              {
                hipp: hipp(
                  'Mauryan Empire, c. 261 BCE, after Ashoka\'s conquest of Kalinga.',
                  'Subjects across the empire, neighboring kings, and future generations who saw or heard the edict.',
                  'To present Ashoka as a remorseful ruler, publicize his turn to dhamma, and justify his rule through moral leadership.',
                  'Royal inscription: it shows the king\'s public regret, but it also serves to legitimize Mauryan authority and does not record the full cost of the war.'
                )
              }
            ),
            P(
              "Kautilya's Arthashastra",
              'Kautilya (Chanakya)',
              'c. 300 BCE · India',
              'A king should keep his subjects content, for their welfare is the root of his power. He must use spies, maintain a strong army, and be ready to use force against enemies. In the happiness of his subjects lies the king\'s happiness.',
              'Using HIPP, compare Kautilya\'s advice with Ashoka\'s Rock Edict XIII. How do the two sources disagree about how a king should rule?',
              {
                hipp: hipp(
                  'Mauryan court, c. 300 BCE, when Chandragupta was building a centralized state.',
                  'Kings, ministers, and officials who advised and administered the state.',
                  'To offer practical advice on how to gain, keep, and expand power through armies, spies, law, and administration.',
                  'Brahmin political advisor\'s perspective: it is pragmatic statecraft that puts the king\'s power and stability first, even when it is harsh.'
                )
              }
            )
          ]
        ),
        S(
          'The Kushan Crossroads & Gupta Golden Age (India & Gandhara)',
          [
            'The Kushan Empire (c. 1st–3rd century CE) linked India, Central Asia, and Rome; Gandhara (modern Pakistan and Afghanistan) became a center of Buddhist art blending Greek and Indian styles.',
            'The Gupta Empire (c. 320–550 CE) gave India a long period of relative peace and prosperity called a golden age.',
            'Aryabhata (c. 476–550 CE) calculated an accurate value of pi, explained eclipses, and proposed that the earth rotates on its axis.',
            'Gupta mathematicians developed the decimal place-value system and zero, and the Iron Pillar of Delhi (c. 400 CE) shows advanced metallurgy and rust-resistant iron.',
            'Faxian, a Chinese Buddhist pilgrim, visited during the Gupta era and left a detailed account of cities, kings, and Buddhist institutions.'
          ],
          [
            ['Gupta Empire', 'An Indian empire (c. 320–550 CE) known for a golden age of arts, science, mathematics, and literature.'],
            ['decimal system', 'A number system based on ten digits in which the value of a digit depends on its place; developed in India and spread through trade.'],
            ['zero', 'The idea of using a symbol for "nothing" as a place holder in numbers, developed by Indian mathematicians and essential to modern mathematics.'],
            ['golden age', 'A period of great peace, wealth, and achievement in the arts, science, and culture.'],
            ['Kushan Empire', 'An empire (c. 1st–3rd century CE) that controlled the trade routes between India, Central Asia, and Rome and supported Buddhist art in Gandhara.'],
            ['Sanskrit literature', 'Poetry, plays, and epics written in the ancient Indian language Sanskrit, including the works of Kalidasa in the Gupta era.'],
            ['Nalanda University', 'A famous Buddhist university in northern India (c. 5th–12th century CE) that attracted students and monks from across Asia.'],
            ['Aryabhata', 'An Indian mathematician and astronomer (c. 476–550 CE) of the Gupta era who wrote works on arithmetic, algebra, and astronomy and explained eclipses.'],
            ['Gandhara (Pakistan/Afghanistan)', 'A region in modern Pakistan and Afghanistan where Indian, Greek, and Central Asian cultures met; famous for early Buddhist art and Kushan rule.'],
            ['Iron Pillar of Delhi', 'A Gupta-era iron pillar (c. 400 CE) in Delhi that has resisted rust for centuries, showing advanced Indian metallurgy.'],
            ['Greco-Buddhism', 'The blending of Greek and Buddhist art, ideas, and culture in Gandhara and Central Asia after Alexander\'s conquests and Kushan rule.']
          ],
          ['hist-g9-u2-gupta-innovations', 'hist-g9-u2-timeline'],
          [
            P(
              "Faxian's Travel Account",
              'Faxian, Chinese Buddhist pilgrim',
              'c. 405 CE · Gupta India',
              'The people of this country are rich and happy. They do not kill living creatures, they do not drink wine, and they grow onions and garlic. The cities are crowded and the Buddhist monasteries are endowed by the kings.',
              'Using HIPP, evaluate Faxian\'s account of Gupta India. What does his perspective reveal, and what limits does it have for historians?',
              {
                hipp: hipp(
                  'Gupta India, c. 405 CE, when Buddhism was growing along trade routes between China and India.',
                  'Chinese Buddhists and rulers at home who wanted news of Buddhist lands.',
                  'To describe Buddhist monasteries, pilgrims, and the prosperity of Gupta India.',
                  'Foreign Buddhist pilgrim: he admires Gupta rule and Buddhist institutions, but he sees India through a religious traveler\'s eyes and writes little about people outside his interests.'
                )
              }
            )
          ]
        ),
        S(
          'Regional Kingdoms & Maritime Trade (Sri Lanka, Bengal & Chola)',
          [
            'Indian Ocean trade linked India with Arabia, East Africa, Southeast Asia, and China, using monsoon winds that reverse twice a year.',
            'The Chola Dynasty (c. 9th–13th century CE) built a strong navy and controlled trade routes to Sri Lanka and Southeast Asia during its height.',
            'Anuradhapura (Sri Lanka) became a major Buddhist center, while the Pala Empire in Bengal supported Buddhist learning and monasteries.',
            'In the Himalayan region, the Lichhavi Kingdom (Nepal, c. 400–750 CE) linked Indian and Tibetan trade and left inscriptions and early Hindu and Buddhist shrines.',
            'The Delhi Sultanate (1206–1526 CE) brought Muslim rule to northern India; later, the Vijayanagara Empire (1336–1646 CE) and the Bhakti movement blended regional and religious traditions.'
          ],
          [
            ['Indian Ocean trade', 'The long-distance exchange of goods and ideas across the Indian Ocean between India, Arabia, Africa, and Southeast Asia.'],
            ['monsoon winds', 'Seasonal winds of the Indian Ocean that blow from one direction in summer and the opposite direction in winter, enabling sailing ships to travel.'],
            ['Delhi Sultanate', 'A Muslim empire that ruled northern India from about 1206 to 1526 CE, founded by Turkic rulers from Central Asia.'],
            ['cultural diffusion', 'The spread of ideas, customs, technologies, and religions from one culture to another through trade, migration, or conquest.'],
            ['Anuradhapura (Sri Lanka)', 'The ancient capital of Sri Lanka (c. 4th century BCE – 10th century CE) and a major center of Buddhist learning and pilgrimage.'],
            ['Pala Empire (Bengal)', 'A Buddhist-ruling empire in Bengal and eastern India (c. 8th–12th century CE) known for supporting monasteries, universities, and art.'],
            ['Chola Dynasty', 'A powerful South Indian dynasty (c. 9th–13th century CE) known for its navy, temple building, and control of Indian Ocean trade routes.'],
            ['Lichhavi Kingdom (Nepal)', 'A Himalayan kingdom in the Kathmandu Valley (c. 4th–8th century CE) that linked Indian and Tibetan trade and left many inscriptions and early temples.'],
            ['Vijayanagara Empire', 'A powerful South Indian empire (1336–1646 CE) known for its capital city, trade, and blend of Hindu and regional cultures.'],
            ['Bhakti movement', 'A devotional movement in medieval India that emphasized personal love for a god over ritual and caste, and shaped regional languages and poetry.'],
            ['Rajput kingdoms', 'Regional Hindu warrior-ruled kingdoms in northern and western India (c. 7th–16th century CE) known for their forts, clans, and resistance to outside rulers.'],
            ['Sinhala dynasties', 'The dynasties of Sri Lanka that ruled from ancient capitals such as Anuradhapura and Polonnaruwa and defended the island\'s Buddhist culture.'],
            ['Sufism', 'A mystical form of Islam that emphasizes personal devotion, music, and poetry; Sufi teachers helped spread Islam in South Asia.']
          ],
          ['hist-g9-u2-indian-ocean-trade', 'hist-g9-u2-south-asia-neighbors'],
          [
            P(
              "Ibn Battuta's Account of the Delhi Sultanate",
              'Ibn Battuta, Moroccan traveler',
              'c. 1334 CE · Delhi, India',
              'The city of Delhi is enormous and beautiful. The sultan holds great power, and his palace is open to visitors. The people are many and the markets are full of goods. The roads are safe for travelers because the sultan punishes robbers severely.',
              'Using HIPP, analyze Ibn Battuta\'s account of the Delhi Sultanate. How does his position as a foreign traveler shape his view of the sultan\'s power?',
              {
                hipp: hipp(
                  'Delhi Sultanate, c. 1334 CE, when Muhammad bin Tughluq ruled a large state in northern India.',
                  'Readers in the Islamic world, especially Morocco and the wider Muslim community.',
                  'To record his travels and describe the wealth, size, and power of the Delhi Sultanate.',
                  'Foreign Muslim traveler and qadi (judge): he praises the sultan and Islamic institutions but relies on court hospitality and may repeat official views.'
                )
              }
            ),
            P(
              'Mahavamsa (Great Chronicle)',
              'Buddhist monks of Sri Lanka',
              'c. 5th century CE · Sri Lanka',
              'King Ashoka sent his son Mahinda to carry the teaching of the Buddha to Lanka. The king of Lanka embraced the teaching and built monasteries and stupas for the monks. The island became a refuge of the Dhamma.',
              'Using HIPP, compare the Mahavamsa with Ibn Battuta\'s account. How does each source promote a particular kingdom and religion?',
              {
                hipp: hipp(
                  'Sri Lanka, c. 5th century CE, written by Buddhist monks at the Mahavihara monastery.',
                  'Buddhist monks and laypeople in Sri Lanka.',
                  'To record the history of Buddhism in Sri Lanka and present the island as a defender of the faith.',
                  'Monastic Buddhist chronicle: it links kingship to Buddhism and omits or reshapes non-Buddhist perspectives.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
