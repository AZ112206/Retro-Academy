// u2-honors.mjs — Grade 9 World History [Honors], Unit 2
// South Asia (~2500 BCE – ~1500 CE)
// 2 chapters, 6 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: South Asia',
  summary: 'From the Indus Valley cities to the Delhi Sultanate: how geography, belief systems, empires, and Indian Ocean trade connected societies across South Asia, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Indus Valley, Vedic Age & Early Belief Systems',
      'How did geography, migration, and new belief systems shape early societies across South Asia?',
      R({
        vocabCheck: [
          'Define the Indus River and Harappa.',
          'Explain what Mohenjo-Daro and urban planning show about Indus cities.',
          'Define citadel, monsoon, undeciphered script, and standard weights & measures.',
          'Define the Vedas, Sanskrit, and Hinduism.',
          'Explain dharma and karma in your own words.',
          'Define reincarnation, varnas, and Brahman.',
          'Identify Siddhartha Gautama (Buddha) and the Four Noble Truths.',
          'Define nirvana and Jainism.',
          'Explain the Eightfold Path, ahimsa, sangha, and stupa.'
        ],
        timelineOrder: [
          'Indus Valley cities such as Harappa and Mohenjo-Daro flourish (c. 2600–1900 BCE)',
          'Indo-Aryan peoples compose the Vedas (c. 1500–1000 BCE)',
          'Siddhartha Gautama teaches at Deer Park (c. 528 BCE)',
          'Mahavira spreads Jain teachings (c. 500 BCE)'
        ],
        visualAnalysis: [
          'Study the social varna figure and the religions comparison chart. Which groups in Vedic society did Buddhism and Jainism most challenge, and how?'
        ],
        checkUnderstanding: [
          'How did the monsoon and the Indus River both help and threaten Indus Valley farmers?',
          'How did Vedic beliefs and the varna system justify social order, and how did later Hindu texts change those ideas?',
          'In what ways were Buddhism and Jainism similar, and how did each challenge Vedic ritual and hierarchy?'
        ],
        discussion: [
          'Evaluate this statement: "The Indus Valley cities were more advanced than the Vedic peoples because they had drainage and grid streets." Use evidence from both societies.',
          'Why do historians debate whether the Indo-Aryan migrations were peaceful or violent? What evidence would help settle the question?'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO belief systems—Hinduism and Buddhism—answered the question "How should a person live?" Use at least three key terms and one primary source from the unit.'
      }),
      [
        S(
          'The Indus Valley Civilization (India & Pakistan)',
          [
            'The Indus River and the yearly monsoon rains made farming possible in the dry northwest of South Asia around 2500 BCE.',
            'Harappa and Mohenjo-Daro were large planned cities of the Indus Valley Civilization, built about 2600–1900 BCE.',
            'Each city had a raised citadel and a lower town, with grid streets, brick houses, covered drains, and public wells showing careful urban planning.',
            'Monsoon rains could fail or flood unpredictably, and the river sometimes changed course, so farmers depended on careful water control.',
            'The Indus script is undeciphered, so historians rely on archaeology and trade evidence such as seals found in Mesopotamian cities.'
          ],
          [
            ['Indus River', 'A river that rises in the Himalayas and flows through Pakistan into the Arabian Sea; its valley was home to one of the world\'s earliest civilizations.'],
            ['Harappa', 'One of the two largest excavated cities of the Indus Valley Civilization, located in modern Pakistan, known for its planned streets and brick buildings.'],
            ['Mohenjo-Daro', 'A major Indus Valley city in modern Pakistan (c. 2500 BCE), known for its grid streets, brick houses, and complex drainage system.'],
            ['urban planning', 'The organized design of a city, including its streets, housing, water supply, and waste removal.'],
            ['citadel', 'The raised, walled part of an Indus Valley city, likely used for public buildings, storage, and defense.'],
            ['monsoon', 'A seasonal wind that brings heavy rain to South Asia in summer and dry air in winter.'],
            ['undeciphered script', 'A writing system whose signs have not yet been matched to spoken sounds, such as the signs on Indus Valley seals.'],
            ['standard weights & measures', 'Uniform systems of measuring weight, length, and volume used across Indus cities, which helped trade and building follow common standards.']
          ],
          ['hist-g9-u2-indus-map'],
          [
            P(
              'Indus Valley Steatite Seal',
              'Unknown Indus Valley craftsperson',
              'c. 2200 BCE · Indus Valley (modern Pakistan and India)',
              'A small square seal carved from steatite (soapstone) shows a humped bull standing before a row of signs. Similar seals with animals and signs are found in Mesopotamian cities, far from the Indus Valley.',
              'What do the animal carvings and the findspots of these seals tell us about Indus trade and identity? Why is the undeciphered script a serious limit for historians?'
            )
          ]
        ),
        S(
          'The Vedic Age, Hinduism & Social Order',
          [
            'After the Indus cities declined (c. 1900 BCE), Indo-Aryan peoples migrated into South Asia and composed the Vedas, a large collection of hymns and rituals.',
            'Vedic hymns praised many gods, and priests (Brahmins) gained high status for knowing the rituals and words.',
            'Society was divided into varnas (social classes); the Rigveda\'s Purusha Sukta describes these classes as coming from parts of the cosmic being.',
            'Hinduism developed the ideas of Brahman (the universal spirit), reincarnation, and karma: actions affect a person\'s next life.',
            'Later the Upanishads and the Bhagavad Gita offered new answers about the self, duty, and how to reach moksha (release from rebirth).'
          ],
          [
            ['Vedas', 'The ancient sacred texts of Hinduism, composed in Sanskrit by Indo-Aryan peoples between about 1500 and 500 BCE; they contain hymns, prayers, and rituals.'],
            ['Hinduism', 'The major religion of South Asia that developed from Vedic traditions and teaches ideas such as dharma, karma, and reincarnation.'],
            ['dharma', 'A person\'s duty and right conduct in life, based on their role, age, and place in society.'],
            ['karma', 'The idea that a person\'s actions in this life affect their fate in this life or in a future life.'],
            ['reincarnation', 'The belief that a person\'s soul is reborn in a new body after death.'],
            ['varnas', 'The four social groups of Vedic society: Brahmins (priests), Kshatriyas (warriors), Vaishyas (farmers and merchants), and Shudras (workers).'],
            ['Brahman', 'In Hinduism, the single divine reality or universal spirit that is present in all things.'],
            ['Sanskrit', 'The ancient sacred language of Hinduism, in which the Vedas and later epics and scientific works were composed.']
          ],
          ['hist-g9-u2-social-varna'],
          [
            P(
              'Rigveda — Purusha Sukta',
              'Vedic poet-priests (rishis)',
              'c. 1200 BCE · Vedic South Asia',
              'When they divided Purusha, the cosmic being, into how many parts did they divide him? His mouth became the Brahmin, his arms the warrior, his thighs the common people, and from his feet the servants were born.',
              'According to this hymn, how did the four social groups come into being? What does this teach about Vedic ideas of social order?'
            ),
            P(
              'Bhagavad Gita — On Duty',
              'Vyasa (attributed), Sanskrit epic',
              'c. 200 BCE – 200 CE · India',
              'Krishna tells the warrior Arjuna: "It is better to do your own duty badly than to do another\'s duty well. Those who act without attachment to the results, and who see the same divine presence in all beings, find peace."',
              'Compare Krishna\'s teaching on duty with the Purusha Sukta. How does the Bhagavad Gita change the reason to follow dharma?'
            )
          ]
        ),
        S(
          'Buddhism, Jainism & Regional Spread (incl. Nepal & Sri Lanka)',
          [
            'Siddhartha Gautama (Buddha) was born at Lumbini (modern Nepal) around 563 BCE and left his palace to seek an end to suffering.',
            'He taught the Four Noble Truths and the Eightfold Path, which explain suffering and the way to reach nirvana (release from rebirth).',
            'The sangha, the Buddhist community of monks and nuns, helped spread the teaching through trade routes to Sri Lanka and Southeast Asia.',
            'Jainism, founded by Mahavira (c. 540–468 BCE), taught ahimsa (nonviolence) and self-control, and challenged Vedic animal sacrifice and social hierarchy.',
            'Buddhism and Jainism grew in the Gangetic plain and spread with merchants, missionaries, and royal support.'
          ],
          [
            ['Siddhartha Gautama (Buddha)', 'An Indian prince and teacher (c. 563–483 BCE), known as the Buddha ("the Enlightened One"), who founded Buddhism.'],
            ['Four Noble Truths', 'The Buddha\'s core teaching: life includes suffering; suffering comes from craving; suffering can end; and the Eightfold Path leads to its end.'],
            ['nirvana', 'In Buddhism, the state of release from suffering and the cycle of rebirth.'],
            ['Jainism', 'An Indian religion founded by Mahavira that teaches strict nonviolence, honesty, and self-control.'],
            ['Eightfold Path', 'The Buddha\'s guide to right living: right understanding, thought, speech, action, livelihood, effort, mindfulness, and concentration.'],
            ['ahimsa', 'The principle of nonviolence, or avoiding harm to all living beings; central to Jainism and important in Buddhism and Hinduism.'],
            ['sangha', 'The Buddhist community of monks and nuns who live by the Buddha\'s rules and help spread his teaching.'],
            ['stupa', 'A dome-shaped Buddhist monument that holds sacred relics and marks an important place or person in Buddhist history.']
          ],
          ['hist-g9-u2-religions-chart'],
          [
            P(
              "The Buddha's First Sermon (Deer Park)",
              'Siddhartha Gautama (the Buddha)',
              'c. 528 BCE · Sarnath, near Varanasi',
              'The Buddha told five holy men: "Life is filled with suffering: birth, aging, sickness, and death. Suffering comes from craving. But if craving ends, suffering ends. The way to end suffering is the Noble Eightfold Path: right understanding, right thought, right speech, right action, right livelihood, right effort, right mindfulness, and right concentration."',
              'What does the Buddha say causes suffering, and how does the Eightfold Path offer a way to end it?'
            ),
            P(
              'Jain Acharanga Sutra',
              'Jain monks (followers of Mahavira)',
              'c. 400 BCE · India',
              'A wise person should not kill any living being, nor cause others to kill, nor approve of killing. All beings desire life and fear pain; knowing this, one should not harm them.',
              'How does the Acharanga Sutra\'s rule about harm compare with the Buddha\'s teaching on suffering? How does ahimsa challenge Vedic sacrifice?'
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
          'Define the Gupta Empire and the term golden age.',
          'Explain the decimal system and zero.',
          'Describe the Kushan Empire, Sanskrit literature, and Nalanda University.',
          'Define Indian Ocean trade and monsoon winds.',
          'Describe the Delhi Sultanate, define cultural diffusion, and identify the Rajput kingdoms and Sufism.',
          'Identify Anuradhapura (Sri Lanka), the Pala Empire (Bengal), the Chola Dynasty, and the Sinhala dynasties.'
        ],
        timelineOrder: [
          'Chandragupta Maurya founds the Mauryan Empire (c. 322 BCE)',
          'Ashoka fights the Kalinga War and turns to dhamma (c. 261 BCE)',
          'Faxian visits Gupta India (c. 405 CE)',
          'Ibn Battuta visits the Delhi Sultanate (c. 1334 CE)'
        ],
        visualAnalysis: [
          'Compare the Mauryan–Gupta map with the Indian Ocean trade map. How did the location of empires and ports shape trade and the spread of religions?'
        ],
        checkUnderstanding: [
          'How did Ashoka try to turn military conquest into rule by dhamma, and how did missionaries help?',
          'Why is the Gupta period called a golden age, and what role did the Kushan and Nalanda connections play in that achievement?',
          'How did South Asian kingdoms and Indian Ocean trade spread Buddhism and Indian culture to Sri Lanka, Bengal, and Southeast Asia?'
        ],
        discussion: [
          'Evaluate Ashoka\'s decision to give up conquest after the Kalinga War. Did it make the Mauryan Empire stronger or weaker?',
          'How much of India\'s Golden Age was created by Indian people, and how much came from contacts with other cultures along trade routes?'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO South Asian rulers or kingdoms—such as the Mauryan Empire and the Chola Dynasty—used power and religion to strengthen their rule. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'The Mauryan Empire & Ashoka',
          [
            'The Mauryan Empire was founded about 322 BCE by Chandragupta Maurya, who built a centralized state with its capital at Pataliputra.',
            'His grandson Ashoka expanded the empire until the bloody Kalinga War (c. 261 BCE), which Ashoka said filled him with remorse.',
            'Ashoka converted to Buddhism and carved the Edicts of Ashoka on rocks and pillars, teaching dhamma (moral duty), tolerance, and nonviolence.',
            'He sent Buddhist missionaries to Sri Lanka and other regions, linking religion and diplomacy.',
            'After Ashoka, the Mauryan Empire weakened, but his edicts and Buddhist missions shaped South Asia for centuries.'
          ],
          [
            ['Mauryan Empire', 'The first Indian empire (c. 322–185 BCE) that united most of the subcontinent under a strong central government.'],
            ['Chandragupta Maurya', 'The founder of the Mauryan Empire and its first ruler, who took power about 322 BCE and built a large army and government.'],
            ['Ashoka', 'The Mauryan emperor (c. 268–232 BCE) who spread Buddhism and wrote moral edicts after the Kalinga War.'],
            ['Edicts of Ashoka', 'Rock and pillar inscriptions commissioned by Ashoka that taught dhamma (moral duty), nonviolence, and respect for all religions.'],
            ['Pataliputra', 'The capital city of the Mauryan Empire, located on the Ganges River; it was one of the largest cities in the ancient world.'],
            ['Kalinga War', 'The war (c. 261 BCE) in which Ashoka conquered Kalinga with great loss of life; the suffering led him to embrace Buddhism and nonviolence.'],
            ['missionaries', 'People who travel to spread a religion; Ashoka sent Buddhist missionaries to Sri Lanka and other lands.']
          ],
          ['hist-g9-u2-maurya-gupta-map'],
          [
            P(
              "Ashoka's Rock Edict XIII",
              'King Ashoka of the Mauryan Empire',
              'c. 261 BCE · India',
              'When the Kalingans were conquered, 150,000 of their people were deported and many were killed. The Beloved of the Gods felt great remorse. He now teaches the practice of dhamma, so that people may live in peace and respect one another.',
              'Why did Ashoka want his remorse written on rock for people to read? Does the edict present the war in a fair way?'
            ),
            P(
              "Kautilya's Arthashastra",
              'Kautilya (Chanakya)',
              'c. 300 BCE · India',
              'A king should keep his subjects content, for their welfare is the root of his power. He must use spies, maintain a strong army, and be ready to use force against enemies. In the happiness of his subjects lies the king\'s happiness.',
              'Compare Kautilya\'s advice with Ashoka\'s Rock Edict XIII. How do the two sources disagree about how a king should rule?'
            )
          ]
        ),
        S(
          'The Kushan Crossroads & Gupta Golden Age (India & Gandhara)',
          [
            'The Kushan Empire (c. 1st–3rd century CE) grew rich on trade between India, Central Asia, and Rome through Gandhara, where art blended Greek and Indian styles.',
            'The Gupta Empire (c. 320–550 CE) gave India a long period of relative peace and prosperity called a golden age.',
            'Gupta mathematicians developed the decimal system and zero, and astronomers studied the planets and eclipses.',
            'Sanskrit literature flourished, including Kalidasa\'s plays and poems, and Nalanda University attracted students from across Asia.',
            'Faxian, a Chinese Buddhist monk, travelled through Gupta India and left a detailed account of cities, monasteries, and daily life.'
          ],
          [
            ['Gupta Empire', 'An Indian empire (c. 320–550 CE) known for a golden age of arts, science, mathematics, and literature.'],
            ['decimal system', 'A number system based on ten digits in which the value of a digit depends on its place; developed in India and spread through trade.'],
            ['zero', 'The idea of using a symbol for "nothing" as a place holder in numbers, developed by Indian mathematicians and essential to modern mathematics.'],
            ['golden age', 'A period of great peace, wealth, and achievement in the arts, science, and culture.'],
            ['Kushan Empire', 'An empire (c. 1st–3rd century CE) that controlled the trade routes between India, Central Asia, and Rome and supported Buddhist art in Gandhara.'],
            ['Sanskrit literature', 'Poetry, plays, and epics written in the ancient Indian language Sanskrit, including the works of Kalidasa in the Gupta era.'],
            ['Nalanda University', 'A famous Buddhist university in northern India (c. 5th–12th century CE) that attracted students and monks from across Asia.']
          ],
          [],
          [
            P(
              "Faxian's Travel Account",
              'Faxian, Chinese Buddhist pilgrim',
              'c. 405 CE · Gupta India',
              'The people of this country are rich and happy. They do not kill living creatures, they do not drink wine, and they grow onions and garlic. The cities are crowded and the Buddhist monasteries are endowed by the kings.',
              'What did Faxian admire about Gupta India? How might his own background as a Buddhist monk affect what he noticed and wrote?'
            )
          ]
        ),
        S(
          'Regional Kingdoms & Maritime Trade (Sri Lanka, Bengal & Chola)',
          [
            'Indian Ocean trade linked India with Arabia, East Africa, and Southeast Asia; monsoon winds set the sailing seasons.',
            'The Chola Dynasty of southern India built a powerful navy and controlled trade routes to Sri Lanka and Southeast Asia from the 9th to 13th centuries.',
            'Anuradhapura, the ancient capital of Sri Lanka, became a major Buddhist center with large stupas and monasteries.',
            'The Pala Empire (c. 8th–12th century CE) in Bengal supported Buddhism and learning and sent monks to Tibet and Southeast Asia.',
            'The Delhi Sultanate (1206–1526 CE) brought Muslim rule to much of northern India, blending Persian, Central Asian, and Indian cultures.'
          ],
          [
            ['Indian Ocean trade', 'The long-distance exchange of goods and ideas across the Indian Ocean between India, Arabia, Africa, and Southeast Asia.'],
            ['monsoon winds', 'Seasonal winds of the Indian Ocean that blow from one direction in summer and the opposite direction in winter, enabling sailing ships to travel.'],
            ['Delhi Sultanate', 'A Muslim empire that ruled northern India from about 1206 to 1526 CE, founded by Turkic rulers from Central Asia.'],
            ['cultural diffusion', 'The spread of ideas, customs, technologies, and religions from one culture to another through trade, migration, or conquest.'],
            ['Anuradhapura (Sri Lanka)', 'The ancient capital of Sri Lanka (c. 4th century BCE – 10th century CE) and a major center of Buddhist learning and pilgrimage.'],
            ['Pala Empire (Bengal)', 'A Buddhist-ruling empire in Bengal and eastern India (c. 8th–12th century CE) known for supporting monasteries, universities, and art.'],
            ['Chola Dynasty', 'A powerful South Indian dynasty (c. 9th–13th century CE) known for its navy, temple building, and control of Indian Ocean trade routes.'],
            ['Rajput kingdoms', 'Regional Hindu warrior-ruled kingdoms in northern and western India (c. 7th–16th century CE) known for their forts, clans, and resistance to outside rulers.'],
            ['Sinhala dynasties', 'The dynasties of Sri Lanka that ruled from ancient capitals such as Anuradhapura and Polonnaruwa and defended the island\'s Buddhist culture.'],
            ['Sufism', 'A mystical form of Islam that emphasizes personal devotion, music, and poetry; Sufi teachers helped spread Islam in South Asia.'],
          ],
          ['hist-g9-u2-indian-ocean-trade', 'hist-g9-u2-south-asia-neighbors'],
          [
            P(
              "Ibn Battuta's Account of the Delhi Sultanate",
              'Ibn Battuta, Moroccan traveler',
              'c. 1334 CE · Delhi, India',
              'The city of Delhi is enormous and beautiful. The sultan holds great power, and his palace is open to visitors. The people are many and the markets are full of goods. The roads are safe for travelers because the sultan punishes robbers severely.',
              'What does Ibn Battuta praise about Delhi? How might a traveler\'s account both inform and mislead a historian about the Delhi Sultanate?'
            ),
            P(
              'Mahavamsa (Great Chronicle)',
              'Buddhist monks of Sri Lanka',
              'c. 5th century CE · Sri Lanka',
              'King Ashoka sent his son Mahinda to carry the teaching of the Buddha to Lanka. The king of Lanka embraced the teaching and built monasteries and stupas for the monks. The island became a refuge of the Dhamma.',
              'What does the Mahavamsa say about how Buddhism came to Sri Lanka? Why is a religious chronicle both useful and limited as evidence?'
            )
          ]
        )
      ]
    )
  ]
};
