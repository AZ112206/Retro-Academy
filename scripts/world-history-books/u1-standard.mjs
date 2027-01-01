// u1-standard.mjs — Grade 9 World History [Standard], Unit 1
// Human Origins & the Ancient Near East (Prehistory – ~500 BCE)
// 2 chapters, 5 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: Human Origins & the Ancient Near East',
  summary: 'From the first Homo sapiens to the Persian Empire: how migration, farming, writing, and law built the first states of the ancient world.',
  chapters: [
    C(
      'Prehistory & the Neolithic Revolution',
      'How did early human migrations and the shift from foraging to farming reshape social roles, technology, and the environment?',
      R({
        vocabCheck: [
          'Define the Out of Africa theory and the Paleolithic Era.',
          'Explain how hunter-gatherers (foragers) got their food, and give one reason they migrated.',
          'Define the Neolithic Revolution and domestication.',
          'Explain how agriculture produced a surplus, and describe one way a surplus changed village life.',
          'Define primary source, and explain why historians study artifacts such as the Blombos ochre as evidence.'
        ],
        checkUnderstanding: [
          'What is the Out of Africa theory, and what evidence supports it?',
          'How did the end of the last Ice Age help make the Neolithic Revolution possible?',
          'Name two environmental effects of early farming.',
          'How did living in one place change the work people did?'
        ],
        discussion: [
          'Were early farming villages better places to live than hunter-gatherer bands? Use evidence from both ways of life.',
          'Which mattered more for early humans: cooperation or competition? Give an example from Unit 1.'
        ],
        writingPrompt: 'Write a short paragraph explaining how farming changed one part of daily life—such as food supply, work, or social roles—for a Neolithic village. Use at least two key terms in your answer.'
      }),
      [
        S(
          'Human Origins & Early Migrations',
          [
            'Homo sapiens first appeared in Africa about 300,000 years ago; the Out of Africa theory says modern humans spread from Africa in waves.',
            'During the Paleolithic Era (Old Stone Age), people lived as hunter-gatherers (foragers) who moved with seasons and animal herds.',
            'Migration across land bridges and coastlines carried humans into Asia, Australia, Europe, and the Americas by about 15,000 years ago.',
            'Early foragers used stone tools, fire, and spoken language, and they left art and symbols such as the engraved ochre from Blombos Cave.'
          ],
          [
            ['Out of Africa theory', 'The idea that modern humans (Homo sapiens) began in Africa and migrated outward to settle the rest of the world.'],
            ['Paleolithic Era', 'The "Old Stone Age" (about 2.5 million to 10,000 BCE), when humans used stone tools and lived mostly as foragers.'],
            ['hunter-gatherers (foragers)', 'People who survive by hunting animals, fishing, and collecting wild plants rather than farming.'],
            ['migration', 'The movement of people from one region to settle in another.'],
            ['primary source', 'A firsthand object, document, or artwork created during the time being studied, such as the Blombos ochre or a settlement plan.']
          ],
          ['hist-g9-u1-migrations-map', 'hist-g9-u1-timeline'],
          [
            P(
              'Blombos Cave Engraved Ochre',
              'Unknown early Homo sapiens artist',
              'c. 75,000 BCE · Blombos Cave, South Africa',
              'A flattened piece of red ochre about 6 cm long is scraped and engraved with a cross-hatched pattern of crossing lines. Other ochre pieces from the same layer carry similar designs.',
              'What does the repeated design suggest about the way early humans could think and communicate?'
            )
          ]
        ),
        S(
          'The Neolithic Revolution & Early Villages',
          [
            'The Neolithic Revolution was the shift from foraging to farming and herding, which began around 10,000 BCE.',
            'Domestication changed wild plants and animals so people could rely on them for food, wool, and labor.',
            'Farming produced surplus food, so not everyone had to farm and villages could grow larger.',
            'Sedentary village life changed social roles: people built permanent homes, stored food, and developed new crafts and religious practices.'
          ],
          [
            ['Neolithic Revolution', 'The change from hunting and gathering to farming and herding that began around 10,000 BCE.'],
            ['domestication', 'The process of taming wild plants and animals for human use.'],
            ['agriculture', 'The practice of growing crops and raising animals for food and other products.'],
            ['surplus', 'Extra food or goods beyond what a family needs to survive.']
          ],
          ['hist-g9-u1-neolithic-hearths'],
          [
            P(
              'Çatalhöyük Settlement Plan',
              'Unknown Neolithic residents of Çatalhöyük',
              'c. 7000–5700 BCE · Anatolia (modern Turkey)',
              'The houses of Çatalhöyük stand shoulder to shoulder. There are almost no streets; people walked across flat roofs and entered their homes through openings in the roof. Families buried their dead beneath the floors and painted the walls with scenes of hunting and bulls.',
              'What does this village plan reveal about how Neolithic people organized family life and community space?'
            )
          ]
        )
      ]
    ),
    C(
      'Mesopotamia, Egypt & Early Empires',
      'How did river valley geography, writing systems, and early law codes allow rulers to build and justify centralized states?',
      R({
        vocabCheck: [
          'Define the Fertile Crescent and city-state.',
          'Explain what cuneiform and Hammurabi\'s Code were, and define polytheism.',
          'Define the Nile River delta, pharaoh, and dynasty.',
          'Explain what hieroglyphics were, and locate the Kingdom of Kush (Nubia).',
          'Identify the Phoenicians, and define monotheism.',
          'Define the Persian Empire and explain who Cyrus the Great was.'
        ],
        checkUnderstanding: [
          'Why did the first cities grow in river valleys such as the Tigris–Euphrates and the Nile?',
          'What was cuneiform, and why did rulers and scribes use it?',
          "How did Hammurabi's Code treat people of different social classes?",
          'What role did the Nile play in the power of the pharaoh?',
          'How did the Persian Empire govern the lands it conquered?'
        ],
        discussion: [
          'Compare how Mesopotamian city-states and the Egyptian pharaoh used writing and religion to keep order.',
          'The Cyrus Cylinder calls Cyrus a liberator, while the Assyrian annals boast of terror. Why might two kings describe their rule in opposite ways?'
        ],
        writingPrompt: 'Write a short essay that explains how geography and writing helped rulers control people in either Mesopotamia or ancient Egypt. Use at least three key terms and one piece of evidence from a primary source.'
      }),
      [
        S(
          'Mesopotamia: City-States, Law & Writing',
          [
            'The Fertile Crescent is an arc of rich land between the Tigris and Euphrates rivers where Mesopotamian civilization began.',
            'Sumerian city-states such as Ur and Uruk each had their own ruler and fought for control of water and farmland.',
            "Cuneiform began as picture signs pressed into clay and became the world's first fully developed writing system.",
            "Hammurabi's Code, carved on a stone stele about 1754 BCE, set public rules and punishments for crimes across social classes."
          ],
          [
            ['Fertile Crescent', 'A curved region of fertile land in the Middle East that includes the Tigris and Euphrates river valleys.'],
            ['city-state', 'An independent city that controls the surrounding countryside and acts like its own country.'],
            ['cuneiform', 'A system of writing that uses wedge-shaped marks pressed into clay tablets; it was invented in Sumer.'],
            ["Hammurabi's Code", 'A set of about 282 laws carved on a stone stele by King Hammurabi of Babylon around 1754 BCE.'],
            ['polytheism', 'The belief in many gods; most ancient Mesopotamian and Egyptian religions were polytheistic.']
          ],
          ['hist-g9-u1-fertile-crescent'],
          [
            P(
              "Hammurabi's Code — Laws 196–199",
              'King Hammurabi of Babylon',
              'c. 1754 BCE · Babylon',
              '196. If a man destroys the eye of another man of the same rank, they shall destroy his eye. 197. If he breaks the bone of a man of the same rank, they shall break his bone. 198. If he destroys the eye of a commoner, he shall pay one mina of silver. 199. If he destroys the eye of a slave, he shall pay half the slave’s value.',
              'How does the punishment change when the victim is a noble, a commoner, or a slave? What does this show about Mesopotamian society?'
            )
          ]
        ),
        S(
          'Ancient Egypt & Nubia (Kush)',
          [
            'The Nile River flooded in a regular yearly cycle, leaving rich black silt that made farming possible in the desert.',
            'Ancient Egypt was divided into Lower Egypt in the north (the delta) and Upper Egypt in the south along the river.',
            "The pharaoh was seen as a god-king who kept order (ma'at) and was served by a large government of priests and scribes.",
            'The Kingdom of Kush (Nubia), south of Egypt, traded with Egypt, conquered Egypt in the 8th century BCE, and later built its own cities such as Meroë.'
          ],
          [
            ['Nile River delta', 'The fan-shaped area of fertile land in northern Egypt where the Nile River splits and empties into the Mediterranean Sea.'],
            ['pharaoh', 'The supreme ruler of ancient Egypt, believed to be a god-king who maintained order and justice.'],
            ['dynasty', 'A line of rulers from the same family who pass power from one generation to the next; ancient Egypt was ruled by a series of dynasties.'],
            ['hieroglyphics', 'A writing system of ancient Egypt that used pictures and symbols to represent words, sounds, and ideas.'],
            ['Kingdom of Kush (Nubia)', 'An ancient African kingdom along the upper Nile, south of Egypt, known for trade, archery, and ruling Egypt during the 25th Dynasty.']
          ],
          ['hist-g9-u1-nile-civilizations'],
          [
            P(
              'Hymn to the Nile',
              'Ancient Egyptian scribe',
              'c. 2100 BCE · Middle Kingdom Egypt',
              'Hail to you, O Nile, that flows from the earth to keep Egypt alive! If he is sluggish, the nostrils are stopped up and everyone is poor; the harvest is small and the people suffer. But when he rises, the land rejoices and every home has bread.',
              'What does this hymn tell us about how Egyptians depended on the Nile?'
            )
          ]
        ),
        S(
          'Trade, Faith & Early Empires of the Near East',
          [
            'The Phoenicians, a seafaring people on the eastern Mediterranean coast, built trading colonies and spread their phonetic alphabet.',
            'Early monotheism—belief in one god—developed among the Israelites and later shaped Judaism, Christianity, and Islam.',
            'The Persian Empire, founded by Cyrus the Great about 550 BCE, became the largest empire of its time through conquest and tolerant rule.',
            'Persian kings divided the empire into satrapies (provinces) linked by roads such as the Royal Road, which helped trade and communication.'
          ],
          [
            ['Phoenicians', 'A seafaring people from the eastern Mediterranean coast (modern Lebanon) known for trade, colonies, glass, purple dye, and the phonetic alphabet.'],
            ['monotheism', 'The belief in a single god.'],
            ['Persian Empire', 'A large empire founded by Cyrus the Great around 550 BCE that stretched from Egypt and Anatolia to the Indus River.'],
            ['Cyrus the Great', 'The first Persian king, who conquered Babylon in 539 BCE and was known for allowing conquered peoples to keep their customs and religions.']
          ],
          [],
          [
            P(
              'The Cyrus Cylinder',
              'Cyrus the Great, king of Persia',
              'c. 539 BCE · Babylon',
              'I am Cyrus, king of the world. I entered Babylon in peace. I returned the people of the conquered lands to their homes and returned the gods to their temples. I protected the people from harm so that each might live in peace.',
              'What does Cyrus say he did for the peoples he conquered, and why would he want this written down?'
            )
          ]
        )
      ]
    )
  ]
};
