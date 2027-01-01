// u1-advanced.mjs — Grade 9 World History [Advanced], Unit 1
// Human Origins & the Ancient Near East (Prehistory – ~500 BCE)
// 2 chapters, 5 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 1: Human Origins & the Ancient Near East',
  summary: 'From the first Homo sapiens to the Persian Empire: how migration, farming, writing, and law built the first states of the ancient world, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Prehistory & the Neolithic Revolution',
      'How did early human migrations and the shift from foraging to farming reshape social roles, technology, and the environment?',
      R({
        vocabCheck: [
          'Define the Out of Africa theory and the Paleolithic Era.',
          'Explain how hunter-gatherers (foragers) lived, and define migration.',
          'Define hominins and Beringia, and explain why Beringia mattered for migration.',
          'Describe kinship bands and megafauna, and explain how foragers interacted with both.',
          'Define animism and environmental adaptation.',
          'Define the Neolithic Revolution and domestication.',
          'Explain how agriculture produced a surplus.',
          'Define pastoralism and sedentism.',
          'Explain specialization of labor and agricultural hearths.',
          'Describe Çatalhöyük and define social stratification.',
          'Define primary source, historiography, and iconography, and explain how each shapes the study of early human evidence.',
          'Define the Bronze Age / metallurgy, and explain how metalworking changed village life.'
        ],
        timelineOrder: [
          'Homo sapiens appear in Africa (c. 300,000 BCE)',
          'Blombos Cave ochre is engraved (c. 75,000 BCE)',
          'Foragers cross Beringia into the Americas (c. 20,000–15,000 BCE)',
          'Farming begins independently in several agricultural hearths (c. 10,000 BCE)',
          'Çatalhöyük flourishes in Anatolia (c. 7000–5700 BCE)'
        ],
        visualAnalysis: [
          'Use the migrations map and the population growth chart together. What can this pairing show about human expansion that one visual alone cannot?',
          'Examine the agricultural hearths map. Why do historians describe domestication as independent in several regions rather than a single invention?',
          'Analyze the timeline. Which turning point do you think most reshaped society, and what evidence supports your choice?'
        ],
        sourceAnalysis: [
          'Using HIPP, analyze the Blombos ochre as evidence for symbolic thought before writing.',
          'How does the Çatalhöyük settlement plan limit what historians can know about Neolithic beliefs and social roles?',
          'Compare the strengths and limits of archaeological evidence and written evidence as sources for early history.'
        ],
        checkUnderstanding: [
          'Evaluate the Out of Africa theory using fossil, archaeological, and genetic evidence.',
          'Explain how kinship bands and environmental adaptation shaped Paleolithic societies before the Neolithic Revolution.',
          'Analyze how the end of the last Ice Age created conditions for independent agricultural hearths.',
          'Explain how sedentism, surplus, and specialization of labor produced social stratification in early villages.',
          'Compare the environmental effects of foraging and early farming.'
        ],
        discussion: [
          'To what extent was the Neolithic Revolution a turning point in world history? Consider population, gender roles, labor, diet, and disease.',
          'Evaluate this claim: "Agriculture was adopted by choice rather than by necessity." Use evidence from at least two hearths.',
          'How do archaeological sources such as Çatalhöyük and Blombos Cave change our understanding of early human society?'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Blombos ochre and the Çatalhöyük settlement plan, write a short document-based essay that explains how archaeological sources show both continuity and change in human society from the Paleolithic to the Neolithic. State a thesis and use evidence from both documents.'
      }),
      [
        S(
          'Human Origins & Early Migrations',
          [
            'Homo sapiens evolved in Africa about 300,000 years ago; the Out of Africa theory holds that modern humans migrated from Africa in multiple waves and replaced or interbred with other hominins.',
            'Paleolithic foragers lived in kinship bands and adapted to diverse environments through tool technology, fire use, clothing, shelter, and seasonal migration.',
            'DNA and fossil evidence show interbreeding between Homo sapiens, Neanderthals, and Denisovans, complicating a simple single-origin model.',
            'Migration across Beringia and along coastlines peopled Asia, Australia, Europe, and the Americas by about 15,000 years ago, though scholars debate the exact routes and dates.',
            'Symbolic artifacts such as the Blombos ochre and cave paintings show that early modern humans created shared meanings and communicated through art, not only tools.'
          ],
          [
            ['Out of Africa theory', 'The idea that modern humans (Homo sapiens) began in Africa and migrated outward to settle the rest of the world.'],
            ['Paleolithic Era', 'The "Old Stone Age" (about 2.5 million to 10,000 BCE), when humans used stone tools and lived mostly as foragers.'],
            ['hunter-gatherers (foragers)', 'People who survive by hunting animals, fishing, and collecting wild plants rather than farming.'],
            ['migration', 'The movement of people from one region to settle in another.'],
            ['hominins', 'A group of human and human-like species, including Homo sapiens, that share a recent common ancestor with living apes.'],
            ['Beringia', 'The land bridge that connected northeastern Asia to North America during the last Ice Age, when sea levels were much lower.'],
            ['kinship bands', 'Small groups of hunter-gatherers organized around family and marriage ties who shared food, tools, and shelter.'],
            ['megafauna', 'Large Ice Age animals such as mammoths, mastodons, and giant ground sloths that early humans hunted and that largely disappeared as climates changed and human populations grew.'],
            ['animism', 'The belief that natural objects and forces—animals, plants, rivers, and weather—contain spirits or sacred power; common among many Paleolithic and Neolithic peoples.'],
            ['environmental adaptation', 'The ways humans changed their tools, shelter, clothing, and food-getting strategies to survive in different environments.'],
            ['primary source', 'A firsthand object, document, or artwork created during the time being studied, such as the Blombos ochre or a settlement plan.'],
            ['historiography', 'The study of how historians write history, including how they choose evidence, ask questions, and interpret the past.'],
            ['iconography', 'The study of the symbols, images, and visual motifs used in art and artifacts to understand a culture\'s beliefs and meanings.']
          ],
          ['hist-g9-u1-migrations-map', 'hist-g9-u1-timeline', 'hist-g9-u1-pop-growth-chart'],
          [
            P(
              'Blombos Cave Engraved Ochre',
              'Unknown early Homo sapiens artist',
              'c. 75,000 BCE · Blombos Cave, South Africa',
              'A flattened piece of red ochre about 6 cm long is scraped and engraved with a cross-hatched pattern of crossing lines. Other ochre pieces from the same layer carry similar designs.',
              'Using HIPP, analyze the ochre as historical evidence: what does it reveal about symbolic thought, the limits of archaeological evidence, and how historians interpret objects without written texts?',
              {
                hipp: hipp(
                  'Middle Stone Age southern Africa, c. 75,000 BCE, before writing or farming.',
                  'The maker\'s kinship band and later archaeologists who excavated the site.',
                  'Possibly ritual decoration, personal identity, or communication of a shared design.',
                  'Archaeological artifact interpreted by scholars; it shows deliberate symbolic behavior but cannot state the maker\'s exact meaning.'
                )
              }
            )
          ]
        ),
        S(
          'The Neolithic Revolution & Early Villages',
          [
            'The Neolithic Revolution was the independent shift from foraging to farming and herding that began around 10,000 BCE in several agricultural hearths.',
            'Domestication changed plants and animals genetically and socially, creating reliable food sources but also greater vulnerability to crop failure and disease.',
            'Farming and herding developed separately in the Fertile Crescent, China, Mesoamerica, the Andes, New Guinea, and other hearths, each shaped by local environments.',
            'Surplus production supported sedentism, population growth, and specialization of labor, including pottery, weaving, metalworking, and religious specialists.',
            'As villages grew, property, inheritance, and defense created social stratification and gendered divisions of labor that varied across societies.'
          ],
          [
            ['Neolithic Revolution', 'The change from hunting and gathering to farming and herding that began around 10,000 BCE.'],
            ['domestication', 'The process of taming wild plants and animals for human use.'],
            ['agriculture', 'The practice of growing crops and raising animals for food and other products.'],
            ['surplus', 'Extra food or goods beyond what a family needs to survive.'],
            ['pastoralism', 'A way of life based on herding domesticated animals such as sheep, goats, and cattle.'],
            ['sedentism', 'Living in one place year-round instead of moving with the seasons.'],
            ['specialization of labor', 'When different people do different kinds of work, such as farming, pottery, weaving, or toolmaking, instead of everyone doing the same tasks.'],
            ['agricultural hearths', 'Regions where farming and herding developed independently, including the Fertile Crescent, China, Mesoamerica, the Andes, and New Guinea.'],
            ['Çatalhöyük', 'A large Neolithic settlement in central Anatolia (c. 7000–5700 BCE) with tightly packed houses, roof entrances, and no streets; an important source for studying early village life.'],
            ['social stratification', 'The division of a society into ranked groups with unequal access to wealth, power, and status; it grew as farming created surplus and private property.'],
            ['Bronze Age / metallurgy', 'The period when people made tools and weapons from bronze, an alloy of copper and tin; metallurgy is the craft of working metals.']
          ],
          ['hist-g9-u1-neolithic-hearths', 'hist-g9-u1-pop-growth-chart'],
          [
            P(
              'Çatalhöyük Settlement Plan',
              'Unknown Neolithic residents of Çatalhöyük',
              'c. 7000–5700 BCE · Anatolia (modern Turkey)',
              'The houses of Çatalhöyük stand shoulder to shoulder. There are almost no streets; people walked across flat roofs and entered their homes through openings in the roof. Families buried their dead beneath the floors and painted the walls with scenes of hunting and bulls.',
              'Apply HIPP to the settlement plan. What does the layout suggest about equality, cooperation, defense, and ritual in a Neolithic village?',
              {
                hipp: hipp(
                  'Early Neolithic Anatolia, c. 7000–5700 BCE, during the spread of farming into Europe and the Near East.',
                  'The village community and modern archaeologists who study its remains.',
                  'The layout met practical needs for defense, shared walls, and rooftop movement while expressing ritual life through burials and wall art.',
                  'Archaeological reconstruction from excavated houses; it shows physical structure but only indirectly reflects social beliefs.'
                )
              }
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
          'Explain what cuneiform was, describe the role of scribes, and define polytheism and bureaucracy.',
          "Describe Hammurabi's Code and define lex talionis.",
          'Define Sumer and ziggurat.',
          'Explain who Sargon of Akkad was, and define patriarchy.',
          'Define the Nile River delta and Upper & Lower Egypt.',
          'Describe the pharaoh and define theocracy and dynasty.',
          'Explain hieroglyphics and papyrus, and define cataracts.',
          'Identify Narmer and define ma\'at.',
          'Describe the Kingdom of Kush (Nubia) and Meroë.',
          'Identify the Phoenicians and explain the phonetic alphabet.',
          'Define monotheism, covenant, and diaspora.',
          'Describe the Persian Empire and Cyrus the Great.',
          'Define satrap / satrapy and Royal Road, and describe the Neo-Assyrian Empire and Zoroastrianism.'
        ],
        timelineOrder: [
          'Sargon of Akkad creates the first empire (c. 2334 BCE)',
          'Hammurabi carves his law code at Babylon (c. 1754 BCE)',
          'Piye, king of Kush, conquers Egypt (c. 728 BCE)',
          'The Neo-Assyrian Empire reaches its height (c. 700 BCE)',
          'Cyrus the Great takes Babylon and founds Persian rule (c. 539 BCE)'
        ],
        visualAnalysis: [
          'Use the Fertile Crescent map and the writing evolution figure to explain how record keeping strengthened state power.',
          "Analyze the social pyramid. How does Hammurabi's Code reflect and protect this hierarchy?",
          'Compare the Nile River Valley map with the river comparison figure. How did environmental differences shape political unification?'
        ],
        sourceAnalysis: [
          "Analyze Hammurabi's prologue and Laws 196–199 using HIPP. Explain whose interests the code served.",
          "Compare the Hymn to the Nile and Piye's Victory Stele. How did each ruler use religion to legitimize power?",
          'Contrast the Neo-Assyrian Royal Annals and the Cyrus Cylinder. Evaluate the limits of royal propaganda as historical evidence.'
        ],
        checkUnderstanding: [
          'Explain how river valley geography enabled centralized states in Mesopotamia and Egypt.',
          'Analyze how writing systems strengthened state power and social hierarchy.',
          'Evaluate Hammurabi’s Code as a source for Mesopotamian law and social stratification.',
          'Compare how the pharaoh in Egypt and the Kushite king Piye justified their rule.',
          'Compare Neo-Assyrian and Persian imperial strategies for governing conquered peoples.'
        ],
        discussion: [
          'To what extent did early empires rely on coercion rather than legitimacy to maintain control? Use the Assyrian annals and the Cyrus Cylinder.',
          'Evaluate how the Nile and the Tigris–Euphrates shaped the political and religious systems of Egypt and Mesopotamia.',
          'How did trade, migration, and conquest create cultural exchange across the ancient Near East?'
        ],
        writingPrompt: 'DBQ PRACTICE: Using the primary sources from Sections 2.1–2.3, write a thesis statement that evaluates the extent to which early Near Eastern rulers relied on force versus persuasion to maintain power. Use at least three documents and explain the HIPP of at least one document.'
      }),
      [
        S(
          'Mesopotamia: City-States, Law & Writing',
          [
            'The Fertile Crescent’s rivers supported irrigation agriculture, and competition over water and land drove the rise of independent Sumerian city-states.',
            'Sumerian city-states such as Ur, Uruk, and Lagash shared language and culture but fought for political dominance until Sargon of Akkad created the first empire around 2334 BCE.',
            'Cuneiform began as pictographs and evolved into wedge-shaped signs used by scribes for taxes, law, trade, literature, and administration.',
            'Hammurabi’s Code (c. 1754 BCE) combined earlier laws into a public stele, built on lex talionis, and graded punishments by social class and gender.',
            'Ziggurats, temple economies, and written records reinforced patriarchy and social stratification by linking religious authority, wealth, and political power.'
          ],
          [
            ['Fertile Crescent', 'A curved region of fertile land in the Middle East that includes the Tigris and Euphrates river valleys.'],
            ['city-state', 'An independent city that controls the surrounding countryside and acts like its own country.'],
            ['cuneiform', 'A system of writing that uses wedge-shaped marks pressed into clay tablets; it was invented in Sumer.'],
            ["Hammurabi's Code", 'A set of about 282 laws carved on a stone stele by King Hammurabi of Babylon around 1754 BCE.'],
            ['Sumer', 'The earliest Mesopotamian civilization, a region of southern Mesopotamia where independent city-states such as Ur, Uruk, and Lagash arose around 3500 BCE.'],
            ['ziggurat', 'A large stepped temple platform built of mud brick in Sumerian cities, used for religious ceremonies and as a symbol of the city’s patron god.'],
            ['scribes', 'Trained writers who recorded taxes, laws, contracts, and religious texts—often in cuneiform—for temples and palaces.'],
            ['Sargon of Akkad', 'A ruler (c. 2334–2279 BCE) who united Sumerian city-states and created the Akkadian Empire, often called the first empire in world history.'],
            ['lex talionis', 'The principle of "an eye for an eye" or proportional punishment—punishment that matches the harm done—central to Hammurabi’s Code.'],
            ['patriarchy', 'A social system in which men hold primary power in political, economic, and family life; it shaped Mesopotamian law and inheritance.'],
            ['polytheism', 'The belief in many gods; most ancient Mesopotamian and Egyptian religions were polytheistic.'],
            ['bureaucracy', 'A system of government run by trained officials who carry out laws, collect taxes, and keep records.']
          ],
          ['hist-g9-u1-fertile-crescent', 'hist-g9-u1-social-pyramid', 'hist-g9-u1-writing-evolution'],
          [
            P(
              "Hammurabi's Code — Laws 196–199",
              'King Hammurabi of Babylon',
              'c. 1754 BCE · Babylon',
              '196. If a man destroys the eye of another man of the same rank, they shall destroy his eye. 197. If he breaks the bone of a man of the same rank, they shall break his bone. 198. If he destroys the eye of a commoner, he shall pay one mina of silver. 199. If he destroys the eye of a slave, he shall pay half the slave’s value.',
              'Analyze the laws using HIPP. What do they reveal about lex talionis, social hierarchy, and whose interests the law protected?',
              {
                hipp: hipp(
                  'Old Babylonian kingdom, c. 1754 BCE, after Hammurabi unified Mesopotamia.',
                  'Babylonian subjects, local judges, and conquered elites who would read or hear the public stele.',
                  'To present the king as a divinely chosen lawgiver and to standardize punishments across a diverse empire.',
                  'Royal perspective: the code justifies royal authority while protecting the status of propertied men and restricting women and enslaved people.'
                )
              }
            ),
            P(
              "Hammurabi's Code — Prologue",
              'King Hammurabi of Babylon',
              'c. 1754 BCE · Babylon',
              'When the god Marduk sent me to rule the people and to bring justice to the land, I established law and justice in the language of the land, so that the strong might not injure the weak.',
              "Compare the prologue's claim of justice with Laws 196–199. Does the code treat all people equally? Explain the gap between purpose and practice.",
              {
                hipp: hipp(
                  'Old Babylonian kingdom, c. 1754 BCE, when Hammurabi presented himself as chosen by the gods.',
                  'Subjects and future rulers of Babylon.',
                  'To legitimize royal power by claiming divine selection and the protection of the weak.',
                  'Royal propaganda: it emphasizes the king’s justice, but the actual laws preserve class privileges.'
                )
              }
            )
          ]
        ),
        S(
          'Ancient Egypt & Nubia (Kush)',
          [
            'The Nile’s predictable annual flood created a reliable agricultural base, while desert barriers and the Mediterranean helped early Egyptian kings unify the Nile valley.',
            'Narmer (c. 3100 BCE) is traditionally credited with uniting Upper and Lower Egypt, creating a centralized state ruled by a god-king.',
            'Egyptian pharaohs claimed to maintain ma’at, and a bureaucracy of scribes, priests, and governors used hieroglyphics and papyrus to administer the state.',
            'The Kingdom of Kush (Nubia) controlled trade routes on the upper Nile, adopted Egyptian religious and political symbols, and conquered Egypt under Piye in the 8th century BCE.',
            'Kushite rulers presented themselves as legitimate Egyptian pharaohs, and later Kushite capitals such as Meroë blended Egyptian, Nubian, and African traditions.'
          ],
          [
            ['Nile River delta', 'The fan-shaped area of fertile land in northern Egypt where the Nile River splits and empties into the Mediterranean Sea.'],
            ['pharaoh', 'The supreme ruler of ancient Egypt, believed to be a god-king who maintained order and justice.'],
            ['hieroglyphics', 'A writing system of ancient Egypt that used pictures and symbols to represent words, sounds, and ideas.'],
            ['Kingdom of Kush (Nubia)', 'An ancient African kingdom along the upper Nile, south of Egypt, known for trade, archery, and ruling Egypt during the 25th Dynasty.'],
            ['theocracy', 'A form of government in which religious leaders rule in the name of a god; ancient Egypt is often described as a theocracy.'],
            ['papyrus', 'A writing material made by pressing layers of the papyrus reed, used in ancient Egypt for documents and books.'],
            ['Upper & Lower Egypt', 'The two traditional regions of ancient Egypt: Lower Egypt covered the northern delta, while Upper Egypt covered the southern Nile valley. The two were united around 3100 BCE.'],
            ['Narmer', 'An early Egyptian king (c. 3100 BCE), traditionally identified with Menes, credited with uniting Upper and Lower Egypt and founding the First Dynasty.'],
            ["ma'at", 'The Egyptian concept of truth, balance, and cosmic order; the pharaoh was responsible for maintaining ma’at on earth.'],
            ['Meroë', 'A later Kushite capital on the Nile south of Egypt, known for ironworking, trade, and distinctive pyramids.'],
            ['dynasty', 'A line of rulers from the same family who pass power from one generation to the next; ancient Egypt was ruled by a series of dynasties.'],
            ['cataracts', 'Shallow stretches of rapids and rocks along the Nile River that made travel and invasion harder; they helped protect Egypt from the south.']
          ],
          ['hist-g9-u1-nile-civilizations', 'hist-g9-u1-river-comparison'],
          [
            P(
              'Hymn to the Nile',
              'Ancient Egyptian scribe',
              'c. 2100 BCE · Middle Kingdom Egypt',
              'Hail to you, O Nile, that flows from the earth to keep Egypt alive! If he is sluggish, the nostrils are stopped up and everyone is poor; the harvest is small and the people suffer. But when he rises, the land rejoices and every home has bread.',
              'Apply HIPP to the hymn. How does it use religion to explain the Nile’s role in Egyptian life and political order?',
              {
                hipp: hipp(
                  'Middle Kingdom Egypt, c. 2100 BCE, when the Nile was central to agriculture and Egyptian identity.',
                  'Egyptian priests, scribes, and worshippers.',
                  'To praise the Nile as a divine provider and remind listeners of the pharaoh’s role in maintaining order.',
                  'Religious and elite perspective: it presents the river as a god and links prosperity to cosmic order rather than to ordinary farmers’ labor.'
                )
              }
            ),
            P(
              "King Piye's Victory Stele",
              'King Piye of Kush',
              'c. 728 BCE · Memphis, Egypt',
              'I came to Memphis and the city was opened to me. The princes of Lower Egypt came and bowed before me. I did not allow them to enter my palace because they had not purified themselves for the temple. I restored the temples and made offerings to the gods of Egypt.',
              'Using HIPP, explain how Piye used Egyptian religion and ritual to legitimize Kushite rule over Egypt.',
              {
                hipp: hipp(
                  'Egypt and Kush, c. 728 BCE, when the Kushite king Piye conquered Lower Egypt and founded the 25th Dynasty.',
                  'Egyptian priests, princes, and subjects of the newly conquered territory.',
                  'To present Piye as a pious pharaoh who restored temple order, not as a foreign conqueror.',
                  'Kushite royal perspective: it adopts Egyptian religious language to claim legitimate rule and win elite support.'
                )
              }
            )
          ]
        ),
        S(
          'Trade, Faith & Early Empires of the Near East',
          [
            'The Phoenicians expanded Mediterranean trade, founded colonies such as Carthage, and spread a phonetic alphabet that became the ancestor of Greek and Latin scripts.',
            'Israelite monotheism and the covenant shaped a distinct religious community and later influenced Judaism, Christianity, and Islam.',
            'The Neo-Assyrian Empire (c. 911–609 BCE) used a professional army, siege warfare, mass deportation, and terror to govern a diverse territory.',
            'The Persian Empire, founded by Cyrus the Great around 550 BCE, relied on satrapies, local elites, roads, tribute, and policies of religious tolerance to govern a massive multi-ethnic state.',
            'The Cyrus Cylinder presents Cyrus as a liberator chosen by the god Marduk, showing how Persian propaganda blended local traditions to legitimize conquest.'
          ],
          [
            ['Phoenicians', 'A seafaring people from the eastern Mediterranean coast (modern Lebanon) known for trade, colonies, glass, purple dye, and the phonetic alphabet.'],
            ['monotheism', 'The belief in a single god.'],
            ['Persian Empire', 'A large empire founded by Cyrus the Great around 550 BCE that stretched from Egypt and Anatolia to the Indus River.'],
            ['Cyrus the Great', 'The first Persian king, who conquered Babylon in 539 BCE and was known for allowing conquered peoples to keep their customs and religions.'],
            ['phonetic alphabet', 'A writing system in which each symbol represents a consonant sound; the Phoenicians spread a 22-letter version around the Mediterranean.'],
            ['covenant', 'A solemn agreement or promise between two parties; in the Hebrew Bible, the agreement between God and the Israelites.'],
            ['Royal Road', 'A major Persian road running about 1,600 miles from Sardis in Asia Minor to Susa, the Persian capital, used for messengers and trade.'],
            ['Neo-Assyrian Empire', 'A powerful Mesopotamian empire (c. 911–609 BCE) based at Nineveh that used a professional army, mass deportation, and terror to control a vast territory.'],
            ['satrap / satrapy', 'A governor (satrap) who ruled a province (satrapy) of the Persian Empire on behalf of the king; the system helped govern a diverse empire.'],
            ['Zoroastrianism', 'A Persian religion founded by the prophet Zarathustra (Zoroaster) that taught the struggle between good and evil forces and influenced later religions.'],
            ['diaspora', 'The scattering of a people away from their homeland; the Jewish diaspora grew after conquests and forced migrations in the ancient Near East.']
          ],
          ['hist-g9-u1-near-east-empires'],
          [
            P(
              'Neo-Assyrian Royal Annals',
              'Assyrian royal scribes',
              'c. 700 BCE · Nineveh',
              'I marched against their cities and captured them. I piled up their dead and impaled their warriors. I cut off the heads of their kings and hung them on the walls. I carried off their people and their gods as booty, so all lands would know the terror of Assyria.',
              'Analyze the annals using HIPP. Why was terror a deliberate strategy, and what are the limits of this source as evidence for Assyrian rule?',
              {
                hipp: hipp(
                  'Neo-Assyrian Empire at its height, c. 700 BCE, after campaigns to expand and secure territory.',
                  'The Assyrian court, scribes, and conquered or rival elites who heard or saw royal inscriptions.',
                  'To advertise the king’s military power, intimidate rivals, and justify mass violence as proof of divine favor.',
                  'Royal propaganda: it exaggerates violence and omits resistance, suffering, and the administrative side of Assyrian rule.'
                )
              }
            ),
            P(
              'The Cyrus Cylinder',
              'Cyrus the Great, king of Persia',
              'c. 539 BCE · Babylon',
              'I am Cyrus, king of the world. I entered Babylon in peace. I returned the people of the conquered lands to their homes and returned the gods to their temples. I protected the people from harm so that each might live in peace.',
              'Using HIPP, compare the Cyrus Cylinder with the Assyrian annals. How do the two kings justify power through terror or tolerance?',
              {
                hipp: hipp(
                  'Babylon, c. 539 BCE, when Cyrus conquered the Neo-Babylonian Empire and needed to legitimize Persian rule.',
                  'Babylonian priests, elites, and subjects—and the Persian court.',
                  'To present Cyrus as a legitimate, benevolent king chosen by the gods and supported by local elites.',
                  'Persian royal propaganda shaped by Babylonian traditions: it emphasizes tolerance but also serves imperial control.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
