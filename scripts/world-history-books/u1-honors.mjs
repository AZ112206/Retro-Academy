// u1-honors.mjs — Grade 9 World History [Honors], Unit 1
// Human Origins & the Ancient Near East (Prehistory – ~500 BCE)
// 2 chapters, 5 sections. Adds cross-regional comparisons and deeper context.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: Human Origins & the Ancient Near East',
  summary: 'From the first Homo sapiens to the Persian Empire: how migration, farming, writing, and law built the first states of the ancient world, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Prehistory & the Neolithic Revolution',
      'How did early human migrations and the shift from foraging to farming reshape social roles, technology, and the environment?',
      R({
        vocabCheck: [
          'Define the Out of Africa theory and the Paleolithic Era.',
          'Explain how hunter-gatherers (foragers) lived, and define migration.',
          'Define hominins and kinship bands.',
          'Explain what Beringia was, and describe how people used it.',
          'Define the Neolithic Revolution and domestication.',
          'Explain how agriculture produced a surplus and how a surplus supported specialization of labor.',
          'Define pastoralism and sedentism.',
          'Define primary source and historiography, and explain why the Blombos ochre is a primary source.',
          'Define the Bronze Age / metallurgy, and explain how metal tools changed farming and craft.'
        ],
        timelineOrder: [
          'Homo sapiens appear in Africa (c. 300,000 BCE)',
          'Blombos Cave ochre is engraved (c. 75,000 BCE)',
          'People cross Beringia into the Americas (c. 20,000–15,000 BCE)',
          'Farming and herding begin in the Fertile Crescent (c. 10,000 BCE)',
          'Çatalhöyük village is built in Anatolia (c. 7000 BCE)'
        ],
        visualAnalysis: [
          'Study the Out of Africa migrations map and timeline. Which migration route do you think was hardest, and why?',
          'Use the population growth chart to explain why farming villages grew larger than foraging bands.'
        ],
        checkUnderstanding: [
          'What is the Out of Africa theory, and what fossil and genetic evidence supports it?',
          'How did kinship bands and seasonal migration shape Paleolithic societies?',
          'Why did agriculture develop independently in several different regions?',
          'Compare the social changes of sedentary village life in Çatalhöyük with the mobility of foragers.'
        ],
        discussion: [
          'Did the Neolithic Revolution improve human life? Compare nutrition, workload, community size, and disease in foraging and farming societies.',
          'Evaluate this statement: "Geography, not human choice, determined where early civilizations appeared." Use at least two regions as evidence.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how environmental conditions shaped TWO different agricultural hearths—the Fertile Crescent and either China or Mesoamerica. Use at least three key terms and one source from the unit.'
      }),
      [
        S(
          'Human Origins & Early Migrations',
          [
            'Homo sapiens first appeared in Africa about 300,000 years ago; the Out of Africa theory says modern humans spread from Africa in waves.',
            'During the Paleolithic Era (Old Stone Age), people lived as hunter-gatherers (foragers) who moved with seasons and animal herds.',
            'Fossil evidence and DNA show that Homo sapiens interbred with Neanderthals and Denisovans, and scholars still debate the exact timing and routes of migration.',
            'Migration across land bridges and coastlines carried humans into Asia, Australia, Europe, and the Americas by about 15,000 years ago.',
            'Paleolithic groups were small kinship bands that shared food, tools, and shelter, and they used fire, stone tools, and symbolic art such as the Blombos ochre.'
          ],
          [
            ['Out of Africa theory', 'The idea that modern humans (Homo sapiens) began in Africa and migrated outward to settle the rest of the world.'],
            ['Paleolithic Era', 'The "Old Stone Age" (about 2.5 million to 10,000 BCE), when humans used stone tools and lived mostly as foragers.'],
            ['hunter-gatherers (foragers)', 'People who survive by hunting animals, fishing, and collecting wild plants rather than farming.'],
            ['migration', 'The movement of people from one region to settle in another.'],
            ['hominins', 'A group of human and human-like species, including Homo sapiens, that share a recent common ancestor with living apes.'],
            ['Beringia', 'The land bridge that connected northeastern Asia to North America during the last Ice Age, when sea levels were much lower.'],
            ['kinship bands', 'Small groups of hunter-gatherers organized around family and marriage ties who shared food, tools, and shelter.'],
            ['primary source', 'A firsthand object, document, or artwork created during the time being studied, such as the Blombos ochre or a settlement plan.'],
            ['historiography', 'The study of how historians write history, including how they choose evidence, ask questions, and interpret the past.']
          ],
          ['hist-g9-u1-migrations-map', 'hist-g9-u1-timeline', 'hist-g9-u1-pop-growth-chart'],
          [
            P(
              'Blombos Cave Engraved Ochre',
              'Unknown early Homo sapiens artist',
              'c. 75,000 BCE · Blombos Cave, South Africa',
              'A flattened piece of red ochre about 6 cm long is scraped and engraved with a cross-hatched pattern of crossing lines. Other ochre pieces from the same layer carry similar designs.',
              'What does the repeated design suggest about the mental abilities and social life of early Homo sapiens? Why is this find important evidence for historians?'
            )
          ]
        ),
        S(
          'The Neolithic Revolution & Early Villages',
          [
            'The Neolithic Revolution was the shift from foraging to farming and herding, which began around 10,000 BCE.',
            'Domestication changed wild plants and animals so people could rely on them for food, wool, and labor.',
            'Farming and herding developed independently in several agricultural hearths, each domesticating plants and animals suited to local environments.',
            'Farming produced surplus food, so not everyone had to farm and villages could grow larger.',
            'Sedentary village life created specialization of labor, including pottery, weaving, toolmaking, and early religious specialists.'
          ],
          [
            ['Neolithic Revolution', 'The change from hunting and gathering to farming and herding that began around 10,000 BCE.'],
            ['domestication', 'The process of taming wild plants and animals for human use.'],
            ['agriculture', 'The practice of growing crops and raising animals for food and other products.'],
            ['surplus', 'Extra food or goods beyond what a family needs to survive.'],
            ['pastoralism', 'A way of life based on herding domesticated animals such as sheep, goats, and cattle.'],
            ['sedentism', 'Living in one place year-round instead of moving with the seasons.'],
            ['specialization of labor', 'When different people do different kinds of work, such as farming, pottery, weaving, or toolmaking, instead of everyone doing the same tasks.'],
            ['Bronze Age / metallurgy', 'The period when people made tools and weapons from bronze, an alloy of copper and tin; metallurgy is the craft of working metals.']
          ],
          ['hist-g9-u1-neolithic-hearths', 'hist-g9-u1-pop-growth-chart'],
          [
            P(
              'Çatalhöyük Settlement Plan',
              'Unknown Neolithic residents of Çatalhöyük',
              'c. 7000–5700 BCE · Anatolia (modern Turkey)',
              'The houses of Çatalhöyük stand shoulder to shoulder. There are almost no streets; people walked across flat roofs and entered their homes through openings in the roof. Families buried their dead beneath the floors and painted the walls with scenes of hunting and bulls.',
              'What does the Çatalhöyük settlement plan reveal about family life, community cooperation, and defense in an early farming village?'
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
          'Define polytheism and bureaucracy, explain what cuneiform was, and describe who scribes were.',
          "Describe Hammurabi's Code and define Sumer.",
          'Define ziggurat and theocracy.',
          'Define the Nile River delta and Upper & Lower Egypt.',
          'Explain the role of the pharaoh, hieroglyphics, and papyrus, and define dynasty.',
          'Describe the Kingdom of Kush (Nubia), its relationship with Egypt, and the cataracts of the Nile.',
          'Identify the Phoenicians, and explain the phonetic alphabet and monotheism.',
          'Define diaspora, and describe the covenant, the Persian Empire, and Cyrus the Great.',
          'Explain what the Royal Road was used for.'
        ],
        timelineOrder: [
          'Sumerian city-states arise and cuneiform develops (c. 3500 BCE)',
          'Narmer unites Upper and Lower Egypt (c. 3100 BCE)',
          'Hammurabi carves his law code at Babylon (c. 1754 BCE)',
          'Piye, king of Kush, conquers Egypt (c. 728 BCE)',
          'Cyrus the Great founds the Persian Empire and takes Babylon (c. 550–539 BCE)'
        ],
        visualAnalysis: [
          'Use the Fertile Crescent map and the social pyramid to explain how rivers and ranked classes shaped Mesopotamian life.',
          'Compare the Nile River Valley map with the Near Eastern empires map. How did geography shape trade and conquest?'
        ],
        checkUnderstanding: [
          'Why did the first cities grow in river valleys such as the Tigris–Euphrates and the Nile?',
          'How did cuneiform and hieroglyphics each help rulers govern?',
          "How did Hammurabi's Code treat people of different social classes, and what does that reveal about Mesopotamian values?",
          'How did the Kingdom of Kush interact with Egypt, and how did Kushite kings present themselves as legitimate rulers?',
          'Compare how the Neo-Assyrian and Persian empires controlled conquered peoples.'
        ],
        discussion: [
          'Compare how Mesopotamian city-states and the Egyptian pharaoh used writing and religion to keep order.',
          'The Cyrus Cylinder calls Cyrus a liberator, while the Assyrian annals boast of terror. Why might two kings describe their rule in opposite ways?',
          "Evaluate the claim that Hammurabi's Code protected the weak. Use the prologue and at least two laws as evidence."
        ],
        writingPrompt: 'Write a comparative essay that explains how TWO river valley societies—Mesopotamia and Egypt—used geography, writing, and religion to build centralized states. Use at least four key terms and evidence from at least two primary sources.'
      }),
      [
        S(
          'Mesopotamia: City-States, Law & Writing',
          [
            'The Fertile Crescent is an arc of rich land between the Tigris and Euphrates rivers where Mesopotamian civilization began.',
            'Sumerian city-states such as Ur, Uruk, and Lagash each had their own ruler and fought for control of water and farmland.',
            'Cuneiform began as picture signs pressed into clay and became the world’s first fully developed writing system, used by trained scribes for taxes, laws, and trade.',
            'Hammurabi’s Code, carved on a stone stele about 1754 BCE, set public rules and punishments for crimes across social classes.',
            'Mesopotamian cities built ziggurats as stepped temple platforms, and priests organized both religion and the storage of surplus grain.'
          ],
          [
            ['Fertile Crescent', 'A curved region of fertile land in the Middle East that includes the Tigris and Euphrates river valleys.'],
            ['city-state', 'An independent city that controls the surrounding countryside and acts like its own country.'],
            ['cuneiform', 'A system of writing that uses wedge-shaped marks pressed into clay tablets; it was invented in Sumer.'],
            ["Hammurabi's Code", 'A set of about 282 laws carved on a stone stele by King Hammurabi of Babylon around 1754 BCE.'],
            ['Sumer', 'The earliest Mesopotamian civilization, a region of southern Mesopotamia where independent city-states such as Ur, Uruk, and Lagash arose around 3500 BCE.'],
            ['ziggurat', 'A large stepped temple platform built of mud brick in Sumerian cities, used for religious ceremonies and as a symbol of the city’s patron god.'],
            ['scribes', 'Trained writers who recorded taxes, laws, contracts, and religious texts—often in cuneiform—for temples and palaces.'],
            ['polytheism', 'The belief in many gods; most ancient Mesopotamian and Egyptian religions were polytheistic.'],
            ['bureaucracy', 'A system of government run by trained officials who carry out laws, collect taxes, and keep records.']
          ],
          ['hist-g9-u1-fertile-crescent', 'hist-g9-u1-social-pyramid'],
          [
            P(
              "Hammurabi's Code — Laws 196–199",
              'King Hammurabi of Babylon',
              'c. 1754 BCE · Babylon',
              '196. If a man destroys the eye of another man of the same rank, they shall destroy his eye. 197. If he breaks the bone of a man of the same rank, they shall break his bone. 198. If he destroys the eye of a commoner, he shall pay one mina of silver. 199. If he destroys the eye of a slave, he shall pay half the slave’s value.',
              'Compare how the law treats a noble, a commoner, and a slave. What does this reveal about social class in Mesopotamia?'
            )
          ]
        ),
        S(
          'Ancient Egypt & Nubia (Kush)',
          [
            'The Nile River flooded in a regular yearly cycle, leaving rich black silt that made farming possible in the desert.',
            'Ancient Egypt was divided into Lower Egypt in the north (the delta) and Upper Egypt in the south along the river until Narmer united them around 3100 BCE.',
            "The pharaoh was seen as a god-king who kept order (ma'at) and was served by a large government of priests and scribes.",
            'Egypt depended on the Nile for transport, irrigation, and drinking water, so its calendar and religion centered on the river’s yearly flood.',
            'The Kingdom of Kush (Nubia), south of Egypt, traded with Egypt, conquered Egypt in the 8th century BCE, and later built its own cities such as Meroë.'
          ],
          [
            ['Nile River delta', 'The fan-shaped area of fertile land in northern Egypt where the Nile River splits and empties into the Mediterranean Sea.'],
            ['pharaoh', 'The supreme ruler of ancient Egypt, believed to be a god-king who maintained order and justice.'],
            ['hieroglyphics', 'A writing system of ancient Egypt that used pictures and symbols to represent words, sounds, and ideas.'],
            ['Kingdom of Kush (Nubia)', 'An ancient African kingdom along the upper Nile, south of Egypt, known for trade, archery, and ruling Egypt during the 25th Dynasty.'],
            ['theocracy', 'A form of government in which religious leaders rule in the name of a god; ancient Egypt is often described as a theocracy.'],
            ['papyrus', 'A writing material made by pressing layers of the papyrus reed, used in ancient Egypt for documents and books.'],
            ['Upper & Lower Egypt', 'The two traditional regions of ancient Egypt: Lower Egypt covered the northern delta, while Upper Egypt covered the southern Nile valley. The two were united around 3100 BCE.'],
            ['dynasty', 'A line of rulers from the same family who pass power from one generation to the next; ancient Egypt was ruled by a series of dynasties.'],
            ['cataracts', 'Shallow stretches of rapids and rocks along the Nile River that made travel and invasion harder; they helped protect Egypt from the south.']
          ],
          ['hist-g9-u1-nile-civilizations'],
          [
            P(
              'Hymn to the Nile',
              'Ancient Egyptian scribe',
              'c. 2100 BCE · Middle Kingdom Egypt',
              'Hail to you, O Nile, that flows from the earth to keep Egypt alive! If he is sluggish, the nostrils are stopped up and everyone is poor; the harvest is small and the people suffer. But when he rises, the land rejoices and every home has bread.',
              'What does this hymn tell us about how Egyptians depended on the Nile and how they viewed the river as a divine force?'
            ),
            P(
              "King Piye's Victory Stele",
              'King Piye of Kush',
              'c. 728 BCE · Memphis, Egypt',
              'I came to Memphis and the city was opened to me. The princes of Lower Egypt came and bowed before me. I did not allow them to enter my palace because they had not purified themselves for the temple. I restored the temples and made offerings to the gods of Egypt.',
              "What do Piye's actions show about how a Kushite king claimed the right to rule Egypt? Why would he honor Egyptian gods and temples?"
            )
          ]
        ),
        S(
          'Trade, Faith & Early Empires of the Near East',
          [
            'The Phoenicians, a seafaring people on the eastern Mediterranean coast, built trading colonies and spread their phonetic alphabet.',
            'Early monotheism—belief in one god—developed among the Israelites; their covenant with God shaped their identity and later religions.',
            'The Persian Empire, founded by Cyrus the Great about 550 BCE, became the largest empire of its time through conquest and tolerant rule.',
            'Persian kings divided the empire into satrapies (provinces) linked by the Royal Road, which helped trade, tax collection, and fast communication.',
            'The Neo-Assyrian Empire used a professional army and terror to control its subjects, while the Persians often allowed local customs and religions.'
          ],
          [
            ['Phoenicians', 'A seafaring people from the eastern Mediterranean coast (modern Lebanon) known for trade, colonies, glass, purple dye, and the phonetic alphabet.'],
            ['monotheism', 'The belief in a single god.'],
            ['Persian Empire', 'A large empire founded by Cyrus the Great around 550 BCE that stretched from Egypt and Anatolia to the Indus River.'],
            ['Cyrus the Great', 'The first Persian king, who conquered Babylon in 539 BCE and was known for allowing conquered peoples to keep their customs and religions.'],
            ['phonetic alphabet', 'A writing system in which each symbol represents a consonant sound; the Phoenicians spread a 22-letter version around the Mediterranean.'],
            ['covenant', 'A solemn agreement or promise between two parties; in the Hebrew Bible, the agreement between God and the Israelites.'],
            ['Royal Road', 'A major Persian road running about 1,600 miles from Sardis in Asia Minor to Susa, the Persian capital, used for messengers and trade.'],
            ['diaspora', 'The scattering of a people away from their homeland; the Jewish diaspora grew after conquests and forced migrations in the ancient Near East.']
          ],
          ['hist-g9-u1-near-east-empires'],
          [
            P(
              'Neo-Assyrian Royal Annals',
              'Assyrian royal scribes',
              'c. 700 BCE · Nineveh',
              'I marched against their cities and captured them. I piled up their dead and impaled their warriors. I cut off the heads of their kings and hung them on the walls. I carried off their people and their gods as booty, so all lands would know the terror of Assyria.',
              'Why would an Assyrian king want his enemies and his own people to read this account? What does it reveal about how Assyria maintained control?'
            ),
            P(
              'The Cyrus Cylinder',
              'Cyrus the Great, king of Persia',
              'c. 539 BCE · Babylon',
              'I am Cyrus, king of the world. I entered Babylon in peace. I returned the people of the conquered lands to their homes and returned the gods to their temples. I protected the people from harm so that each might live in peace.',
              'Compare the Cyrus Cylinder with the Assyrian annals. How do the two kings justify their power in different ways, and why is each source biased?'
            )
          ]
        )
      ]
    )
  ]
};
