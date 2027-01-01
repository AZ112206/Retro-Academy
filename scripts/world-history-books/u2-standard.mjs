// u2-standard.mjs — Grade 9 World History [Standard], Unit 2
// South Asia (~2500 BCE – ~1500 CE)
// 2 chapters, 6 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: South Asia',
  summary: 'From the Indus Valley cities to the Delhi Sultanate: how geography, belief systems, empires, and Indian Ocean trade shaped societies across South Asia.',
  chapters: [
    C(
      'Indus Valley, Vedic Age & Early Belief Systems',
      'How did geography, migration, and new belief systems shape early societies across South Asia?',
      R({
        vocabCheck: [
          'Define the Indus River and Harappa.',
          'Explain what Mohenjo-Daro and urban planning show about Indus cities.',
          'Define the Vedas and Hinduism.',
          'Explain dharma and karma in your own words.',
          'Identify Siddhartha Gautama (Buddha) and the Four Noble Truths.',
          'Define nirvana and Jainism.'
        ],
        checkUnderstanding: [
          'Why do historians know less about the Indus Valley than about ancient Egypt or Mesopotamia?',
          'How did the Vedas shape religion and social order in early South Asia?',
          'How were Buddhism and Jainism similar, and how did each challenge Vedic traditions?'
        ],
        discussion: [
          'The Indus cities had advanced drainage and planning, yet we cannot read their writing. Which source would teach you more about daily Indus life: buildings or texts? Explain.'
        ]
      }),
      [
        S(
          'The Indus Valley Civilization (India & Pakistan)',
          [
            'The Indus River flows through modern Pakistan and northwest India; its yearly floods left fertile soil for early farming villages.',
            'Harappa and Mohenjo-Daro were large planned cities of the Indus Valley Civilization, built about 2600–1900 BCE.',
            'Cities had grid streets, brick houses, covered drains, and a raised citadel, showing careful urban planning.',
            'Historians cannot read the Indus script, so much of what we know comes from buildings, tools, seals, and trade goods.'
          ],
          [
            ['Indus River', 'A river that rises in the Himalayas and flows through Pakistan into the Arabian Sea; its valley was home to one of the world\'s earliest civilizations.'],
            ['Harappa', 'One of the two largest excavated cities of the Indus Valley Civilization, located in modern Pakistan, known for its planned streets and brick buildings.'],
            ['Mohenjo-Daro', 'A major Indus Valley city in modern Pakistan (c. 2500 BCE), known for its grid streets, brick houses, and complex drainage system.'],
            ['urban planning', 'The organized design of a city, including its streets, housing, water supply, and waste removal.']
          ],
          ['hist-g9-u2-indus-map'],
          [
            P(
              'Indus Valley Steatite Seal',
              'Unknown Indus Valley craftsperson',
              'c. 2200 BCE · Indus Valley (modern Pakistan and India)',
              'A small square seal carved from steatite (soapstone) shows a humped bull standing before a row of signs. Similar seals with animals and signs are found in Mesopotamian cities, far from the Indus Valley.',
              'What do the animal carvings and the findspots of these seals tell us about Indus trade? Why is it hard to know what the signs mean?'
            )
          ]
        ),
        S(
          'The Vedic Age, Hinduism & Social Order',
          [
            'After the Indus cities declined (c. 1900 BCE), Indo-Aryan peoples migrated into South Asia and composed the Vedas, a large collection of hymns and rituals.',
            'The Vedas shaped early Hinduism, and priests taught that people gained good karma by following their dharma, or duty.',
            'Society was divided into varnas (social classes), a system that later became linked with karma and reincarnation.',
            'Over time, new teachers wrote the Upanishads and later the Bhagavad Gita, which asked deeper questions about the self, duty, and how to reach moksha.'
          ],
          [
            ['Vedas', 'The ancient sacred texts of Hinduism, composed in Sanskrit by Indo-Aryan peoples between about 1500 and 500 BCE; they contain hymns, prayers, and rituals.'],
            ['Hinduism', 'The major religion of South Asia that developed from Vedic traditions and teaches ideas such as dharma, karma, and reincarnation.'],
            ['dharma', 'A person\'s duty and right conduct in life, based on their role, age, and place in society.'],
            ['karma', 'The idea that a person\'s actions in this life affect their fate in this life or in a future life.']
          ],
          [],
          [
            P(
              'Rigveda — Purusha Sukta',
              'Vedic poet-priests (rishis)',
              'c. 1200 BCE · Vedic South Asia',
              'When they divided Purusha, the cosmic being, into how many parts did they divide him? His mouth became the Brahmin, his arms the warrior, his thighs the common people, and from his feet the servants were born.',
              'According to this hymn, how did the four social groups come into being? What does this teach about Vedic ideas of social order?'
            )
          ]
        ),
        S(
          'Buddhism, Jainism & Regional Spread (incl. Nepal & Sri Lanka)',
          [
            'Siddhartha Gautama (Buddha) was born at Lumbini (modern Nepal) around 563 BCE and left his palace to seek an end to suffering.',
            'He taught the Four Noble Truths and the Eightfold Path, which explain suffering and the way to reach nirvana (release from rebirth).',
            'Jainism, founded by Mahavira around the same time, taught ahimsa (nonviolence) and challenged Vedic animal sacrifice and social hierarchy.',
            'Buddhism and Jainism both rejected the highest authority of Vedic priests and spread through trade, monasteries (sanghas), and royal support to Sri Lanka and beyond.'
          ],
          [
            ['Siddhartha Gautama (Buddha)', 'An Indian prince and teacher (c. 563–483 BCE), known as the Buddha ("the Enlightened One"), who founded Buddhism.'],
            ['Four Noble Truths', 'The Buddha\'s core teaching: life includes suffering; suffering comes from craving; suffering can end; and the Eightfold Path leads to its end.'],
            ['nirvana', 'In Buddhism, the state of release from suffering and the cycle of rebirth.'],
            ['Jainism', 'An Indian religion founded by Mahavira that teaches strict nonviolence, honesty, and self-control.']
          ],
          ['hist-g9-u2-religions-chart'],
          [
            P(
              "The Buddha's First Sermon (Deer Park)",
              'Siddhartha Gautama (the Buddha)',
              'c. 528 BCE · Sarnath, near Varanasi',
              'The Buddha told five holy men: "Life is filled with suffering: birth, aging, sickness, and death. Suffering comes from craving. But if craving ends, suffering ends. The way to end suffering is the Noble Eightfold Path: right understanding, right thought, right speech, right action, right livelihood, right effort, right mindfulness, and right concentration."',
              'What does the Buddha say causes suffering, and how does he say people can end it?'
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
          'Define the Mauryan Empire and Chandragupta Maurya.',
          'Identify Ashoka and explain what the Edicts of Ashoka taught.',
          'Define the Gupta Empire and the term golden age.',
          'Explain the decimal system and the idea of zero.',
          'Define Indian Ocean trade and monsoon winds.',
          'Describe the Delhi Sultanate and define cultural diffusion.'
        ],
        checkUnderstanding: [
          "How did Ashoka's view of rule change after the Kalinga War?",
          'Why is the Gupta period called a golden age?',
          'How did monsoon winds help ideas and goods move between India and its neighbors?'
        ],
        discussion: [
          'Ashoka chose to teach dhamma instead of fighting more wars. Was that a wise choice for an empire? Explain your reasoning.'
        ]
      }),
      [
        S(
          'The Mauryan Empire & Ashoka',
          [
            'The Mauryan Empire was the first empire to unite most of the Indian subcontinent, founded about 322 BCE by Chandragupta Maurya.',
            'Chandragupta built a strong central government and a large army, based at the capital Pataliputra.',
            'His grandson Ashoka expanded the empire, but after the bloody Kalinga War (c. 261 BCE) he turned to nonviolence and Buddhism.',
            'Ashoka carved the Edicts of Ashoka on rocks and pillars across the empire, teaching dhamma (moral duty) and tolerance.'
          ],
          [
            ['Mauryan Empire', 'The first Indian empire (c. 322–185 BCE) that united most of the subcontinent under a strong central government.'],
            ['Chandragupta Maurya', 'The founder of the Mauryan Empire and its first ruler, who took power about 322 BCE and built a large army and government.'],
            ['Ashoka', 'The Mauryan emperor (c. 268–232 BCE) who spread Buddhism and wrote moral edicts after the Kalinga War.'],
            ['Edicts of Ashoka', 'Rock and pillar inscriptions commissioned by Ashoka that taught dhamma (moral duty), nonviolence, and respect for all religions.']
          ],
          ['hist-g9-u2-maurya-gupta-map'],
          [
            P(
              "Ashoka's Rock Edict XIII",
              'King Ashoka of the Mauryan Empire',
              'c. 261 BCE · India',
              'When the Kalingans were conquered, 150,000 of their people were deported and many were killed. The Beloved of the Gods felt great remorse. He now teaches the practice of dhamma, so that people may live in peace and respect one another.',
              'Why did Ashoka want his remorse written on rock for people to read? What does he say he will do instead of war?'
            )
          ]
        ),
        S(
          'The Kushan Crossroads & Gupta Golden Age (India & Gandhara)',
          [
            'The Kushan Empire (c. 1st–3rd century CE) controlled the trade crossroads between India, Central Asia, and Rome through Gandhara.',
            'The Gupta Empire (c. 320–550 CE) brought a period of peace and prosperity often called a golden age of Indian achievements.',
            'Gupta advances included the decimal system, the idea of zero, and major work in astronomy, mathematics, and medicine.',
            'Chinese Buddhist pilgrims such as Faxian travelled to India during the Gupta era and wrote about cities, rulers, and daily life.'
          ],
          [
            ['Gupta Empire', 'An Indian empire (c. 320–550 CE) known for a golden age of arts, science, mathematics, and literature.'],
            ['decimal system', 'A number system based on ten digits in which the value of a digit depends on its place; developed in India and spread through trade.'],
            ['zero', 'The idea of using a symbol for "nothing" as a place holder in numbers, developed by Indian mathematicians and essential to modern mathematics.'],
            ['golden age', 'A period of great peace, wealth, and achievement in the arts, science, and culture.']
          ],
          [],
          [
            P(
              "Faxian's Travel Account",
              'Faxian, Chinese Buddhist pilgrim',
              'c. 405 CE · Gupta India',
              'The people of this country are rich and happy. They do not kill living creatures, they do not drink wine, and they grow onions and garlic. The cities are crowded and the Buddhist monasteries are endowed by the kings.',
              'What did Faxian admire about India? How might his own background as a Buddhist monk affect what he noticed and wrote?'
            )
          ]
        ),
        S(
          'Regional Kingdoms & Maritime Trade (Sri Lanka, Bengal & Chola)',
          [
            'Indian Ocean trade linked India to Arabia, East Africa, Southeast Asia, and China, using monsoon winds that changed direction with the seasons.',
            'The island kingdom of Sri Lanka became an important Buddhist center, while the Pala Empire in Bengal supported Buddhist learning.',
            'The Chola Dynasty of southern India built a strong navy and controlled trade routes to Sri Lanka and Southeast Asia.',
            'By the 1200s, the Delhi Sultanate ruled much of northern India; contact through trade and conquest spread goods, faiths, and ideas (cultural diffusion), including the growth of the Bhakti movement.'
          ],
          [
            ['Indian Ocean trade', 'The long-distance exchange of goods and ideas across the Indian Ocean between India, Arabia, Africa, and Southeast Asia.'],
            ['monsoon winds', 'Seasonal winds of the Indian Ocean that blow from one direction in summer and the opposite direction in winter, enabling sailing ships to travel.'],
            ['Delhi Sultanate', 'A Muslim empire that ruled northern India from about 1206 to 1526 CE, founded by Turkic rulers from Central Asia.'],
            ['cultural diffusion', 'The spread of ideas, customs, technologies, and religions from one culture to another through trade, migration, or conquest.']
          ],
          ['hist-g9-u2-indian-ocean-trade'],
          [
            P(
              "Ibn Battuta's Account of the Delhi Sultanate",
              'Ibn Battuta, Moroccan traveler',
              'c. 1334 CE · Delhi, India',
              'The city of Delhi is enormous and beautiful. The sultan holds great power, and his palace is open to visitors. The people are many and the markets are full of goods. The roads are safe for travelers because the sultan punishes robbers severely.',
              'What does Ibn Battuta praise about Delhi? Why would a traveler from Morocco describe the sultan\'s power this way?'
            )
          ]
        )
      ]
    )
  ]
};
