// u8-advanced.mjs — Grade 9 World History [Advanced], Unit 8
// The Americas (Prehistory – ~1750 CE)
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 8: The Americas',
  summary: 'From the first migrations across Beringia to the Olmec, Maya, Aztec, and Inca civilizations, and to the mound builders, Pueblo peoples, Plains hunters, and Pacific Northwest cultures of North America, with historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Mesoamerica & the Andes (Prehistory – ~1750 CE)',
      'How did maize and potato agriculture, complex calendars, and state-run tribute or labor systems sustain empires across Mesoamerica and the Andes?',
      R({
        vocabCheck: [
          'Define Beringia (land bridge), maize, Clovis culture, and the Archaic period.',
          'Describe the Olmec, colossal stone heads, Zapotec, and Teotihuacán.',
          'Explain the Maya, city-states, Tikal & Calakmul, hieroglyphs, and the Classic Maya collapse.',
          'Describe the 260- & 365-day calendars, the concept of zero, the ritual ball game, and jade & obsidian trade.',
          'Define the Aztec (Mexica), Tenochtitlán, chinampas, the Triple Alliance, tribute system, and Huitzilopochtli.',
          'Explain the Inca Empire, Andes Mountains, terrace farming, Cuzco, Machu Picchu, mit\'a (labor tax), and quipu.',
          'Describe the Inca road system (Qhapaq Ñan), chasquis (runners), freeze-dried potatoes (chuño), and Chavín & Moche.',
          'Explain Norte Chico (Caral), Nazca & Tiwanaku, and earlier Andean civilizations.',
          'Analyze how agriculture, calendars, and tribute or labor systems sustained states.',
          'Evaluate how far geography and environment shaped Maya, Aztec, and Inca power.'
        ],
        timelineOrder: [
          'Norte Chico (Caral) civilization builds cities in coastal Peru (c. 3000–1800 BCE)',
          'The Olmec build towns and colossal stone heads in Mesoamerica (c. 1200–400 BCE)',
          'Teotihuacán and Classic Maya cities such as Tikal flourish (c. 100–900 CE)',
          'The Aztec (Mexica) found Tenochtitlán and form the Triple Alliance (c. 1325–1428 CE)',
          'The Inca Empire expands across the Andes and builds Machu Picchu (c. 1438–1533 CE)',
          'CAUSE/EFFECT: Explain how maize and potato farming, calendars, and tribute or labor systems together sustained large states in Mesoamerica and the Andes.'
        ],
        visualAnalysis: [
          'Analyze the Americas migration map and the Mesoamerica and Andes map. Evaluate how migration routes, farming, and trade shaped where complex societies arose.',
          'Study the Maya, Aztec, and Inca comparison chart and the chinampa/terrace diagram. Evaluate how each civilization adapted its environment and organized labor.'
        ],
        sourceAnalysis: [
          'Compare the Popol Vuh with the Teotihuacán/Tikal urban planning evidence using HIPP. How do sacred tradition and material evidence each explain Maya and Mesoamerican life?',
          'Compare the Florentine Codex with Garcilaso de la Vega\'s Royal Commentaries of the Incas using HIPP. How do Nahua and Inca voices describe tribute, markets, and labor?'
        ],
        checkUnderstanding: [
          'Explain how farming and environment shaped the rise of Mesoamerican and Andean civilizations.',
          'Analyze how Maya city-states and calendars organized political and religious life.',
          'Evaluate how the Aztec and Inca states used tribute and labor systems to build power.',
          'Compare how geography shaped the Aztec lake capital and the Inca mountain empire.'
        ],
        discussion: [
          'To what extent was environmental adaptation, rather than warfare, the main reason early American civilizations flourished? Use evidence from at least two sections.',
          'Evaluate this claim: "Maya, Aztec, and Inca societies were more alike than different." Use evidence from both sections.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Popol Vuh, the Teotihuacán/Tikal urban planning evidence, the Florentine Codex, and Garcilaso de la Vega\'s Royal Commentaries of the Incas, write a short document-based essay that explains how agriculture, calendars, and tribute or labor systems sustained empires in Mesoamerica and the Andes. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Early Americas, Olmec & Maya City-States',
          [
            'People crossed Beringia during the last Ice Age; Clovis culture is identified by fluted stone points, and the Archaic period saw warming climates, gathering, hunting, and the first farming villages.',
            'Maize was domesticated in Mesoamerica and supported settled villages, larger populations, and complex societies.',
            'The Olmec built the first large towns, carved colossal stone heads, and traded jade and obsidian; the Zapotec later built cities and early writing in Oaxaca.',
            'Teotihuacán became a huge planned city with pyramids and avenues, while Maya city-states such as Tikal and Calakmul competed, traded, and recorded history in hieroglyphs.',
            'The Maya developed the concept of zero, 260- & 365-day calendars, and a ritual ball game; Classic Maya city-states declined and were largely abandoned by about 900 CE.'
          ],
          [
            ["Beringia (land bridge)", "The land bridge between Asia and North America that people crossed during the last Ice Age to reach the Americas."],
            ["maize", "Corn, first domesticated in Mesoamerica; it became the main food crop of many American civilizations."],
            ["Olmec", "The earliest major Mesoamerican civilization (c. 1200–400 BCE), known for large towns and colossal stone heads."],
            ["Maya", "A Mesoamerican civilization that built many city-states and made advances in writing, calendars, and mathematics."],
            ["city-states", "Independent cities that each control their own surrounding land, as the Maya cities did."],
            ["hieroglyphs", "A writing system that uses picture signs and symbols, used by the Maya to record history and religion."],
            ["Clovis culture", "An early Paleo-Indian culture (c. 13,000 years ago) known for distinctive fluted stone spear points and hunting camps."],
            ["Teotihuacán", "A huge planned Mesoamerican city (c. 100 BCE–550 CE) with pyramids, avenues, and wide trade connections."],
            ["Tikal & Calakmul", "Two powerful Classic Maya city-states that fought and traded with each other in the Maya lowlands."],
            ["260- & 365-day calendars", "Maya calendars combining a 260-day sacred cycle with a 365-day solar year to track rituals and farming."],
            ["ritual ball game", "A Mesoamerican ball game with religious meaning that reenacted stories of the gods and marked political events."],
            ["Archaic period", "A period of early American history (roughly 8000–2000 BCE) marked by hunting, gathering, and the beginnings of farming."],
            ["colossal stone heads", "Large carved stone heads made by the Olmec, probably portraits of rulers."],
            ["Zapotec", "A Mesoamerican culture of Oaxaca known for the city of Monte Albán and early writing and calendars."],
            ["concept of zero", "The Maya mathematical idea of zero, used in their place-value number system and calendars."],
            ["jade & obsidian trade", "Long-distance exchange of jade for ornaments and obsidian for sharp tools, important to Olmec and Maya economies."],
            ["Classic Maya collapse", "The decline and abandonment of many Classic Maya city-states between about 800 and 900 CE, caused by drought, warfare, and political breakdown."]
          ],
          ['hist-g9-u8-americas-migration-map', 'hist-g9-u8-mesoamerica-andes-map', 'hist-g9-u8-quipu-calendar-card'],
          [
            P(
              "Popol Vuh (Maya creation and hero-twin epic)",
              "K'iche' Maya tradition, recorded in the 1500s",
              "c. 1550s CE · Guatemala",
              "In the beginning there was only sky and sea, and the gods wished to make beings who would remember and praise them. They made people of maize, and the Hero Twins journeyed to the underworld and defeated the lords of death. Thus the gods gave the Maya their story of creation and their sacred maize.",
              "Using HIPP, analyze the Popol Vuh. What does it reveal about Maya religion, maize, and political authority?",
              {
                hipp: hipp(
                  'Highland Guatemala, 1550s, after Spanish conquest, when K\'iche\' Maya elders dictated sacred stories in their own language.',
                  'Maya communities and later Spanish missionaries and officials who collected the text.',
                  'To preserve Maya creation stories and the sacred history of the K\'iche\' people.',
                  'A Maya priestly view: it centers maize, the gods, and the hero twins, and presents Maya rulers as linked to sacred order.'
                )
              }
            ),
            P(
              "Teotihuacán / Tikal urban planning evidence",
              "Archaeological surveys of city layout and monuments",
              "c. 100 BCE–900 CE · Mesoamerica",
              "At Teotihuacán, the Avenue of the Dead connects the Pyramid of the Sun, the Pyramid of the Moon, and residential compounds laid out on a grid. At Tikal, temples and plazas stand among raised causeways and reservoirs. Both cities planned space around religion, government, and the storage of water and food.",
              "Using HIPP, analyze the urban planning evidence. How does material evidence show political and religious power in Teotihuacán and Tikal?",
              {
                hipp: hipp(
                  'Mesoamerica, c. 100 BCE–900 CE, when Teotihuacán and Classic Maya cities were major political and religious centers.',
                  'Archaeologists and historians who study the built environment.',
                  'To reconstruct how these cities organized space, labor, religion, and government.',
                  'An archaeological view: it relies on buildings, roads, and reservoirs rather than written accounts, and shows power through planned public space.'
                )
              }
            )
          ]
        ),
        S(
          'The Aztec Empire & Andean Civilizations (Inca)',
          [
            'Earlier Andean cultures—Norte Chico (Caral), Chavín, Moche, Nazca, and Tiwanaku—built cities, temples, irrigation, and roads before the Inca rose.',
            'The Aztec (Mexica) founded Tenochtitlán on an island in Lake Texcoco, built chinampas, and worshiped Huitzilopochtli at the Templo Mayor.',
            'The Triple Alliance of Tenochtitlán, Texcoco, and Tlacopan created the Aztec Empire, which collected tribute from conquered peoples.',
            'The Inca Empire rose in the Andes after earlier cultures such as Chavín and Moche; Cuzco was its capital and Machu Picchu a royal estate.',
            'The Inca used terrace farming, mit\'a (labor tax), quipu, the Qhapaq Ñan road system with chasquis (runners), and freeze-dried potatoes (chuño) to organize the Andes.'
          ],
          [
            ["Aztec (Mexica)", "A Mesoamerican people who built a large empire in central Mexico with the capital city of Tenochtitlán."],
            ["Tenochtitlán", "The Aztec capital, built on an island in Lake Texcoco and connected to the mainland by causeways."],
            ["chinampas", "Floating or raised farm plots built in shallow lake water to grow crops such as maize."],
            ["Inca Empire", "A large empire in the Andes of South America, centered at Cuzco and linked by roads and labor systems."],
            ["Andes Mountains", "The long mountain chain along the western edge of South America where the Inca built their empire."],
            ["terrace farming", "Cutting flat steps into mountain slopes so that crops can be grown on steep land."],
            ["quipu", "A set of knotted cords used by the Inca to record numbers, tribute, and labor."],
            ["Triple Alliance", "The alliance of Tenochtitlán, Texcoco, and Tlacopan that formed the core of the Aztec Empire."],
            ["tribute system", "A system in which conquered peoples pay goods or labor to a ruling power, as under the Aztec Empire."],
            ["Cuzco", "The capital of the Inca Empire, located high in the Andes of Peru."],
            ["Machu Picchu", "A royal Inca estate and ceremonial center built high in the Andes above the Urubamba valley."],
            ["mit'a (labor tax)", "The Inca system requiring adult men to work for the state on roads, farms, mines, or building projects."],
            ["Chavín & Moche", "Early Andean cultures that built temples and irrigation systems before the Inca Empire arose."],
            ["Norte Chico (Caral)", "An early civilization in coastal Peru (c. 3000–1800 BCE) with large platform mounds and planned settlements."],
            ["Nazca & Tiwanaku", "Andean cultures known respectively for geoglyphs and textiles (Nazca) and a major ceremonial center near Lake Titicaca (Tiwanaku)."],
            ["Huitzilopochtli", "The Aztec patron god of war and the sun, honored at the Templo Mayor in Tenochtitlán."],
            ["Inca road system (Qhapaq Ñan)", "The extensive Inca road network linking Cuzco with distant provinces across mountains and coastal deserts."],
            ["chasquis (runners)", "Inca relay runners who carried messages and goods along the Qhapaq Ñan road system."],
            ["freeze-dried potatoes (chuño)", "Potatoes preserved by freezing and drying in the cold Andes, used to store food for hard years and for the army."]
          ],
          ['hist-g9-u8-chinampa-terrace-diagram', 'hist-g9-u8-maya-aztec-inca-chart'],
          [
            P(
              "Florentine Codex (Aztec market and tribute accounts)",
              "Bernardino de Sahagún and Nahua students and elders",
              "c. 1545–1590 CE · New Spain",
              "In the great market of Tlatelolco, people sold maize, beans, cacao, cloth, feathers, and pottery. The merchants paid tribute to the lord of Tenochtitlán, and the city received goods from many towns. The elders remembered how the Aztec ruled and how the gods were honored.",
              "Using HIPP, analyze the Florentine Codex. How do Nahua voices describe markets, tribute, and Aztec rule?",
              {
                hipp: hipp(
                  'New Spain, c. 1545–1590, after the Spanish conquest destroyed the Aztec Empire, when a Franciscan friar worked with Nahua students and elders.',
                  'Spanish missionaries and officials, and later historians of Mesoamerica.',
                  'To document Aztec religion, economy, and daily life for the Spanish crown and church.',
                  'A Nahua-Spanish view: it preserves Nahua memories and terms, but was collected under Spanish colonial authority.'
                )
              }
            ),
            P(
              "Garcilaso de la Vega's Royal Commentaries of the Incas",
              "Garcilaso de la Vega (El Inca), son of an Inca princess and a Spanish conquistador",
              "1609 CE · Cuzco and Spain",
              "The Inca ruled with care for the people. Each man worked his mit'a for the state, and the rulers stored maize and potatoes in thousands of granaries against hard years. Roads and runners carried messages across mountains and deserts, so that Cuzco knew what happened in distant provinces. The Inca remembered their kings as wise lords.",
              "Using HIPP, analyze Garcilaso's account. How does his mixed heritage shape his view of Inca labor and government?",
              {
                hipp: hipp(
                  'Cuzco and Spain, 1609, when Garcilaso wrote in Spanish after the fall of the Inca Empire to explain Andean society to European readers.',
                  'Spanish and European readers who knew little about the Andes.',
                  'To defend and explain Inca government, labor, and achievements to a European audience.',
                  'A mestizo Inca-Spanish view: it praises Inca order and welfare while writing for Spanish readers and comparing Inca rule to European kingship.'
                )
              }
            )
          ]
        )
      ]
    ),
    C(
      'North America (~1000 BCE – ~1750 CE)',
      'How did Indigenous societies across North America adapt to river valleys, arid deserts, and eastern woodlands to build complex trade networks, towns, and confederacies?',
      R({
        vocabCheck: [
          'Define the Eastern Woodlands, mound builders, Poverty Point, and the Adena & Hopewell.',
          'Explain Mississippian culture, Cahokia, Monks Mound, and long-distance trade.',
          'Define shell beads & copper, matrilineal clans, Cahokia decline (~1300 CE), Great Serpent Mound, and the Haudenosaunee (Iroquois) Confederacy.',
          'Describe the Three Sisters (corn, beans, squash).',
          'Define Ancestral Puebloans (Anasazi), adobe / cliff dwellings, kivas, irrigation canals, Hohokam, and Pueblo Bonito.',
          'Describe Chaco Canyon, Mesa Verde, Mogollon, and trade in turquoise & macaw feathers.',
          'Define Great Plains bison hunting, potlatch, cedar plank houses, cedar totem poles, and Chinook / Tlingit fishing economies.',
          'Explain Drought & dispersal (~1275–1300 CE) and its effects on Southwestern peoples.',
          'Analyze how North American peoples adapted to forests, deserts, plains, and coasts.',
          'Evaluate how trade, kinship, and confederacy shaped power across North America.'
        ],
        timelineOrder: [
          'Poverty Point builds large earthworks in the lower Mississippi valley (c. 1700–1100 BCE)',
          'Adena and Hopewell peoples build mounds and exchange networks in the Eastern Woodlands (c. 800 BCE–500 CE)',
          'Cahokia grows into the largest mound-builder city north of Mexico (c. 1050–1350 CE)',
          'Chaco Canyon and Mesa Verde settlements flourish, then Ancestral Puebloans disperse amid drought (c. 1275–1300 CE)',
          'The Haudenosaunee Confederacy unites its nations under the Great Law of Peace (c. 1450 CE)',
          'CAUSE/EFFECT: Explain how environment, trade, and kinship shaped different North American societies.'
        ],
        visualAnalysis: [
          'Analyze the North America regions map. Evaluate how environment shaped food systems, settlement, trade, and political organization in each region.',
          'Study the Cahokia layout diagram and the timeline. Evaluate how Cahokia’s mounds and plazas expressed political and religious power.'
        ],
        sourceAnalysis: [
          'Analyze the Great Law of Peace (Gayanashagowa) using HIPP. How does it present Haudenosaunee consensus government and the role of chiefs?',
          'Compare the Chaco Canyon/Mesa Verde archaeological evidence with Indigenous oral histories using HIPP. How do material and oral evidence together explain migration and adaptation?'
        ],
        checkUnderstanding: [
          'Explain how Poverty Point, Adena, Hopewell, and Mississippian peoples organized trade and towns.',
          'Analyze how Cahokia and Monks Mound expressed political and religious power.',
          'Evaluate how Ancestral Puebloans, Hohokam, and Mogollon peoples adapted to the dry Southwest.',
          'Explain how Plains, Pacific Northwest, and Haudenosaunee societies organized their economies and governments.'
        ],
        discussion: [
          'To what extent did trade networks, rather than farming alone, build power in the Eastern Woodlands? Use evidence from at least two sections.',
          'Evaluate this claim: "The Haudenosaunee Confederacy showed that consensus government can be strong." Use evidence from both sections.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Great Law of Peace, the Chaco Canyon/Mesa Verde archaeological evidence, and Indigenous oral histories of migration and adaptation, write a short document-based essay that explains how Indigenous societies across North America adapted to different environments and built complex trade networks, towns, and confederacies. State a thesis, cite at least two documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Eastern Woodlands & Mississippi Mound Builders',
          [
            'In the Eastern Woodlands, Poverty Point, then the Adena and Hopewell peoples, built large earthen mounds and exchanged shell beads, copper, and other goods over long distances.',
            'The Hopewell built geometric earthworks, including the Great Serpent Mound, and organized wide trade networks.',
            'Mississippian culture built towns centered on plazas and flat-topped mounds, with strong chiefs, river trade, and matrilineal clans.',
            'Cahokia, near the Mississippi River, grew into the largest city north of Mexico; Monks Mound was its largest earthen mound.',
            'Farmers grew the Three Sisters—corn, beans, and squash—and Cahokia declined by about 1300 CE, while the Haudenosaunee Confederacy later united nations under the Great Law of Peace.'
          ],
          [
            ["Eastern Woodlands", "The forested region of eastern North America, home to many Indigenous farming and hunting societies."],
            ["mound builders", "Indigenous peoples of the Eastern Woodlands and Mississippi valley who built large earthen mounds and towns."],
            ["Cahokia", "The largest pre-Columbian mound-builder city north of Mexico, near the Mississippi River, which traded across long distances."],
            ["Three Sisters (corn, beans, squash)", "The three crops grown together by many North American farmers: corn, beans, and squash."],
            ["Poverty Point", "A large earthwork site in Louisiana (c. 1700–1100 BCE) built by hunting and fishing peoples before farming became widespread."],
            ["Adena & Hopewell", "Early Eastern Woodlands mound-building cultures (c. 800 BCE–500 CE) known for earthworks and long-distance exchange."],
            ["Mississippian culture", "A mound-building culture (c. 800–1500 CE) of the Mississippi valley with towns, strong chiefs, and maize farming."],
            ["Monks Mound", "The largest earthen mound at Cahokia, probably a platform for a chief's building and ceremonies."],
            ["long-distance trade", "The exchange of goods such as copper, seashells, and obsidian across hundreds of miles through trade networks."],
            ["shell beads & copper", "Key trade goods of the Eastern Woodlands: shell beads used for ornaments and exchange, and copper from the Great Lakes region."],
            ["matrilineal clans", "Kinship groups in which descent and clan membership pass through the mother's line, as among many Woodland and Haudenosaunee peoples."],
            ["Cahokia decline (~1300 CE)", "The gradual abandonment and population loss of Cahokia by about 1300 CE, linked to environmental stress and political change."],
            ["Great Serpent Mound", "A large effigy mound in the shape of a serpent built by Fort Ancient or Hopewell-related peoples in Ohio."],
            ["Haudenosaunee (Iroquois) Confederacy", "The union of Iroquois nations governed by the Great Law of Peace through councils and consensus."]
          ],
          ['hist-g9-u8-north-america-regions', 'hist-g9-u8-cahokia-layout'],
          [
            P(
              "The Great Law of Peace (Gayanashagowa)",
              "Haudenosaunee (Iroquois) Confederacy oral tradition",
              "c. 1100–1450 CE · northeastern North America",
              "We come to join our minds together as one mind, and we shall govern our affairs by the consent of the people. The chiefs shall gather in council, and no decision shall be made until all have spoken. The Great Law binds our nations in peace and friendship, and the leaders must serve the people and the generations to come.",
              "Using HIPP, analyze the Great Law of Peace. How does it define consensus government and the duties of chiefs?",
              {
                hipp: hipp(
                  'Northeastern North America, c. 1100–1450, when Haudenosaunee nations formed a confederacy to end feuds and keep peace.',
                  'Haudenosaunee chiefs, clan mothers, and community members who recited and followed the law.',
                  'To establish a lasting league of peace, define council procedures, and limit the power of leaders.',
                  'A Haudenosaunee view: it presents government as a trust from the people and from earlier generations, with consensus and accountability at its center.'
                )
              }
            )
          ]
        ),
        S(
          'American Southwest, Plains & Pacific Northwest',
          [
            'Ancestral Puebloans (Anasazi) built adobe houses and cliff dwellings, kivas for ceremonies, and irrigation canals; Pueblo Bonito at Chaco Canyon was a great house with hundreds of rooms.',
            'Chaco Canyon and Mesa Verde were major centers, while Hohokam farmers built irrigation networks and Mogollon peoples built villages in the desert and mountains of the Southwest.',
            'Southwestern trade moved turquoise and macaw feathers over long distances; drought and dispersal around 1275–1300 CE led many Ancestral Puebloans to leave Chaco and Mesa Verde.',
            'On the Great Plains, Indigenous peoples followed bison herds and used the animal for food, shelter, clothing, and tools.',
            'In the Pacific Northwest, peoples such as the Chinook and Tlingit built cedar plank houses, carved cedar totem poles, held potlatches, and based their economies on salmon and other sea life.'
          ],
          [
            ["Ancestral Puebloans (Anasazi)", "Indigenous peoples of the American Southwest who built adobe and cliff homes and traded across the region."],
            ["adobe / cliff dwellings", "Homes built from sun-dried mud brick or built into cliffs, used by peoples of the American Southwest."],
            ["Chaco Canyon", "A major Ancestral Puebloan center in New Mexico with large stone buildings and roads linking surrounding communities."],
            ["Mesa Verde", "A cliff-dwelling center of the Ancestral Puebloans in southwestern Colorado."],
            ["potlatch", "A Pacific Northwest ceremony in which hosts give gifts and share food to mark events and gain status."],
            ["kivas", "Underground or round ceremonial rooms used by Pueblo peoples for religious and community gatherings."],
            ["irrigation canals", "Channels that carry water to dry fields, used by Southwestern farmers such as the Hohokam and Ancestral Puebloans."],
            ["Hohokam", "A Southwestern farming culture (c. 200–1450 CE) known for extensive irrigation canals in the desert."],
            ["Great Plains bison hunting", "The way of life of Plains peoples who followed bison herds and used the animals for food, shelter, and tools."],
            ["cedar plank houses", "Large houses built from cedar boards by Pacific Northwest peoples such as the Chinook and Tlingit."],
            ["Pueblo Bonito", "The largest great house at Chaco Canyon, with more than 600 rooms and many kivas."],
            ["Mogollon", "A Southwestern culture known for villages, pottery, and farming in the mountains and deserts of Arizona and New Mexico."],
            ["trade in turquoise & macaw feathers", "Long-distance Southwestern exchange of turquoise and scarlet macaw feathers, used in ornaments and ceremonies."],
            ["cedar totem poles", "Tall carved cedar poles made by Pacific Northwest peoples to record clan history, rank, and spiritual figures."],
            ["Chinook / Tlingit fishing economies", "Pacific Northwest economies based on salmon, halibut, and other sea life, supported by cedar plank houses and potlatches."],
            ["Drought & dispersal (~1275–1300 CE)", "A period of severe drought that led many Ancestral Puebloans to leave Chaco Canyon and Mesa Verde and move to new villages."]
          ],
          ['hist-g9-u8-timeline'],
          [
            P(
              "Chaco Canyon & Mesa Verde Archaeological Evidence",
              "Archaeological excavation reports",
              "c. 850–1300 CE · American Southwest",
              "At Chaco Canyon, archaeologists found large stone buildings with hundreds of rooms, roads running across the desert, and pottery and turquoise from distant regions. At Mesa Verde, families built rooms under cliff overhangs and grew maize on nearby terraces. By about 1300 CE, drought and unstable rainfall led many people to move away.",
              "Using HIPP, analyze the archaeological evidence. What does it show about Ancestral Puebloan farming, trade, and migration?",
              {
                hipp: hipp(
                  'American Southwest, c. 850–1300 CE, when Chaco Canyon and Mesa Verde were major Ancestral Puebloan centers.',
                  'Archaeologists and historians who interpret the sites.',
                  'To reconstruct settlement, trade, farming, and migration from buildings, pottery, and environmental evidence.',
                  'An archaeological view: it relies on material remains and shows change over time, but must be combined with Pueblo oral histories to understand meaning.'
                )
              }
            ),
            P(
              "Indigenous oral histories of migration and environmental adaptation",
              "Pueblo and other Indigenous oral traditions",
              "Recorded in the 1900s from older traditions",
              "Our stories tell that our ancestors lived in the canyon and built great houses, and that our people came from the north and learned to plant corn where water was scarce. When the rains failed and the seasons changed, our grandparents moved to new villages and carried their seeds, prayers, and knowledge with them.",
              "Using HIPP, analyze the oral histories. How do Pueblo oral traditions explain migration and adaptation?",
              {
                hipp: hipp(
                  'Pueblo communities of the Southwest, oral traditions passed down for centuries and recorded by ethnographers in the 1900s.',
                  'Pueblo community members and later researchers who recorded the stories.',
                  'To preserve memory of origins, migration, and how ancestors responded to drought and climate.',
                  'A Pueblo view: it presents migration as a purposeful response guided by knowledge, prayer, and community, not as simple collapse.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
