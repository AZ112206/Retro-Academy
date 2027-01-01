// u7-advanced.mjs — Grade 9 World History [Advanced], Unit 7
// Africa (~1000 BCE – ~1750 CE)
// 2 chapters, 4 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 7: Africa',
  summary: 'From Nok, Kush, and Aksum to the West African empires of Ghana, Mali, and Songhai, and the Swahili coast, Great Zimbabwe, and Kongo: how farming, iron, gold, and trade shaped African states, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Early African Civilizations & West African Kingdoms (~1000 BCE – ~1500 CE)',
      'How did farming, ironworking, and trans-Saharan trade shape early African states and the great West African empires?',
      R({
        vocabCheck: [
          'Define Nok culture, Kush, Meroë, Aksum, and King Ezana.',
          'Explain Bantu migrations, ironworking, the Ethiopian Highlands, Ge\'ez, stelae, and tribute.',
          'Describe Kerma, the Napatan period, Adulis, Christianization of Aksum, incense trade, and trans-Saharan trade.',
          'Define the Ghana Empire, Mali Empire, Mansa Musa, and Songhai Empire.',
          'Explain the trans-Saharan gold-salt trade, Sundiata, Sonni Ali, and Askia Muhammad.',
          'Identify Wangara merchants, the Epic of Sundiata, Djenne, and kola nuts.',
          'Describe Ibn Battuta, the Almoravids, Timbuktu, griots, and the Moroccan invasion (1591).',
          'Explain how the Periplus and King Ezana\'s inscription describe Aksum\'s trade and faith.',
          'Describe the role of griots, Timbuktu, and Sankore University in preserving and spreading learning.',
          'Analyze how iron, gold, salt, and Islam shaped early African states and empires.'
        ],
        timelineOrder: [
          'Bantu migrations spread farming and ironworking across sub-Saharan Africa (c. 3000–1000 BCE)',
          'Kush rules Egypt from Napata during the Napatan period (c. 750–590 BCE)',
          'King Ezana makes Christianity the religion of Aksum (c. 320s CE)',
          'Mali rises under Sundiata and Mansa Musa makes his hajj (c. 1235–1324 CE)',
          'Sonni Ali expands Songhai and Askia Muhammad organizes the state (1464–1528 CE)',
          'CAUSE/EFFECT: Explain how farming, ironworking, and gold-salt trade together produced powerful states and empires in Africa.'
        ],
        visualAnalysis: [
          'Analyze the Africa kingdoms map. Evaluate how the Nile, Red Sea, and trans-Saharan routes shaped Kush, Aksum, and the West African empires.',
          'Study the Bantu migrations map and West African kingdoms diagram. Evaluate how movement, iron, and trade changed African societies over time.'
        ],
        sourceAnalysis: [
          'Compare the Periplus of the Erythraean Sea with King Ezana\'s conversion inscription using HIPP. How do a foreign merchant and an African king describe Aksum differently?',
          'Compare al-Umari\'s account of Mansa Musa\'s hajj with Ibn Battuta\'s travels in Mali using HIPP. How do two outside observers present Mali\'s wealth and society?'
        ],
        checkUnderstanding: [
          'Explain how farming, ironworking, and Bantu migrations shaped societies across sub-Saharan Africa.',
          'Analyze how Kush and Aksum built wealth and power from river and Red Sea trade.',
          'Explain how Ghana, Mali, and Songhai built and lost power through control of gold-salt trade.',
          'Evaluate how Islam, scholarship, and oral tradition shaped the culture and politics of the West African empires.'
        ],
        discussion: [
          'To what extent were the West African empires created by trade rather than by military power? Use evidence from at least two sections.',
          'Evaluate this claim: "The Moroccan invasion of 1591 showed that gunpowder weapons alone decided the fate of empires." Use evidence from Songhai and other African states.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Periplus of the Erythraean Sea, King Ezana\'s inscription, al-Umari\'s account of Mansa Musa\'s hajj, and Ibn Battuta\'s travels in Mali, write a short document-based essay that explains how trade, religion, and scholarship shaped early African states and West African empires. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Early Africa: Nok, Kush & Aksum',
          [
            'Bantu-speaking peoples migrated across much of sub-Saharan Africa from about 3000 BCE, spreading farming, herding, pottery, and ironworking.',
            'The Nok culture in West Africa produced terracotta figures and iron tools from about 500 BCE; along the Nile, Kush grew from Kerma into a major kingdom that conquered Egypt in the Napatan period.',
            'Kush later centered at Meroë, where ironworking, farming, and trade routes linked the Nile to the Red Sea and inner Africa.',
            'Aksum grew in the Ethiopian Highlands from Red Sea trade; its port at Adulis handled ivory, gold, and incense trade with Arabia, India, and the Mediterranean.',
            'King Ezana converted to Christianity in the 320s CE, beginning the Christianization of Aksum; Aksum minted coins, used the Ge\'ez script, carved stelae, and collected tribute from neighboring peoples.'
          ],
          [
            ['Nok culture', 'An early West African culture (c. 500 BCE–200 CE) known for terracotta figures and early iron smelting.'],
            ['Kush', 'An ancient kingdom along the Nile south of Egypt that grew strong through trade and ironworking, with its later center at Meroë.'],
            ['Meroë', 'The capital of Kush after 590 BCE, known for ironworking, farming, and trade routes to the Red Sea and Egypt.'],
            ['Aksum', 'A trading kingdom in the Ethiopian Highlands (c. 100–900 CE) that grew rich on Red Sea trade and became Christian.'],
            ['King Ezana', 'The Aksumite king (4th century CE) who converted to Christianity and made it the state religion.'],
            ['trans-Saharan trade', 'The caravan trade across the Sahara Desert that linked West Africa with North Africa and the Mediterranean in gold, salt, and other goods.'],
            ['Bantu migrations', 'The long movement of Bantu-speaking peoples across Africa (c. 3000 BCE–1000 CE), spreading farming, ironworking, and related languages.'],
            ['ironworking', 'The skill of heating iron ore to make tools and weapons, which spread through Africa and improved farming and war.'],
            ['Ethiopian Highlands', 'The mountainous region where Aksum developed, with cooler land, farming, and access to the Red Sea coast trade.'],
            ['Ge\'ez', 'The ancient written language and script of Aksum, still used by Ethiopian Orthodox Christians in worship.'],
            ['stelae', 'Tall carved stone monuments (Aksumite obelisks) that marked royal graves and showed the power of Aksumite kings.'],
            ['tribute', 'Payments of goods or money that a weaker ruler or people gave to a stronger ruler, as neighboring peoples paid to Aksum.'],
            ['Kerma', 'The early capital and kingdom of Kush (c. 2500–1500 BCE) in what is now Sudan, a trading center on the Nile.'],
            ['Napatan period', 'The period when Kushite kings ruled from Napata and even conquered Egypt (c. 750–590 BCE).'],
            ['Adulis', 'The main Red Sea port of Aksum, through which ivory, gold, and incense were traded with Arabia, India, and the Mediterranean.'],
            ['Christianization of Aksum', 'The process by which Aksum became a Christian kingdom, begun under King Ezana in the 320s CE.'],
            ['incense trade', 'The trade in aromatic resins (frankincense and myrrh) from the Horn of Africa and Arabia, an important source of Aksum\'s wealth.']
          ],
          ['hist-g9-u7-africa-kingdoms-map', 'hist-g9-u7-bantu-migration-map'],
          [
            P(
              'The Periplus of the Erythraean Sea (on Adulis and Aksum)',
              'An anonymous Greek merchant',
              'c. 1st century CE · Red Sea',
              'At the port of Adulis, on the Red Sea coast, traders bring ivory, incense, hides, and gold from the interior. The king of Aksum rules the inland country and controls the roads that bring these goods to the sea. Arab, Indian, and Greek merchants come to buy them and bring cloth, metal, and wine to sell.',
              'Using HIPP, analyze the Periplus. How does a foreign merchant describe Aksum\'s control of trade?',
              {
                hipp: hipp(
                  'The Red Sea, c. 1st century CE, when Greek and Roman merchants traded with ports on the African and Arabian coasts.',
                  'Greek and Roman merchants and sailors who used sailing directions for Red Sea trade.',
                  'To inform traders about ports, goods, and rulers along the Red Sea route.',
                  'A foreign merchant\'s view: it values Aksum mainly as a source of goods and a controller of trade routes, not as a religious or cultural world.'
                )
              }
            ),
            P(
              'King Ezana\'s Inscription on His Conversion',
              'King Ezana of Aksum',
              'c. 350 CE · Aksum',
              'Before I believed, I worshipped the old gods with my people. But the God of the Christians came to me, and I believed in him. I destroyed the statues of the old gods and built churches. I gave thanks to God and to my father, who taught me the faith. May God protect my kingdom and my people.',
              'Using HIPP, analyze Ezana\'s inscription. How does the king justify his conversion and present his rule?',
              {
                hipp: hipp(
                  'Aksum, c. 350 CE, when Christianity was spreading through the Red Sea world and Ezana was king.',
                  'Aksumite subjects, local officials, and visiting merchants and diplomats.',
                  'To announce the king\'s new faith, show his power over the old religion, and claim God\'s favor for his rule.',
                  'A Christian king\'s view: it presents conversion as a personal and political choice that brings divine protection to the whole kingdom.'
                )
              }
            )
          ]
        ),
        S(
          'West African Kingdoms: Ghana, Mali & Songhai',
          [
            'The Ghana Empire grew rich in the 700s–1200s by taxing trans-Saharan gold-salt trade and controlling the routes between the savanna and the desert.',
            'The Almoravids attacked Ghana in the 1000s, and the Mali Empire rose in the 1200s under Sundiata, whose story is told in the Epic of Sundiata.',
            'Mali grew wealthy from gold traded by Wangara merchants; Mansa Musa\'s hajj in 1324 spread gold and fame across the Islamic world, and Ibn Battuta visited Mali in 1352.',
            'The Songhai Empire took power in the 1400s under Sonni Ali, then Askia Muhammad organized its government and promoted Islam; Timbuktu and Sankore University became centers of learning.',
            'In 1591 a Moroccan army armed with firearms defeated Songhai, ending its empire; griots preserved West African history, and kola nuts and gold remained valuable trade goods.'
          ],
          [
            ['Ghana Empire', 'A West African empire (c. 700–1200s) that became rich by taxing gold and salt trade across the Sahara.'],
            ['Mali Empire', 'A West African empire (c. 1235–1600) founded by Sundiata that grew rich from gold and trade.'],
            ['Mansa Musa', 'The Mali emperor (r. 1312–1337) whose hajj to Mecca in 1324 displayed Mali\'s wealth and spread its fame.'],
            ['Songhai Empire', 'A West African empire (c. 1464–1591) that controlled trade along the Niger River and had its center at Gao.'],
            ['Timbuktu', 'A city in Mali and Songhai that became a famous center of trade, scholarship, and libraries.'],
            ['griots', 'West African oral historians, storytellers, and musicians who preserved the history and traditions of their people.'],
            ['trans-Saharan gold-salt trade', 'The exchange of West African gold for Saharan salt and North African goods across the desert.'],
            ['Sundiata', 'The founder of the Mali Empire (r. c. 1235–1255) who defeated rivals and built a strong state.'],
            ['Sonni Ali', 'The Songhai ruler (r. 1464–1492) who expanded the empire and captured Timbuktu and Djenne.'],
            ['Askia Muhammad', 'The Songhai ruler (r. 1493–1528) who organized the government and promoted Islam and learning.'],
            ['Ibn Battuta', 'The Moroccan traveler (1304–1368/9) whose journeys described Mali, Kilwa, and much of the Islamic world.'],
            ['Almoravids', 'A Berber Muslim dynasty (c. 1040–1147) that controlled much of northwest Africa and invaded Spain and Ghana.'],
            ['Wangara merchants', 'West African Muslim traders who handled much of the gold trade from the interior to the trading cities.'],
            ['Epic of Sundiata', 'An oral epic of the West African griots that tells how Sundiata founded the Mali Empire.'],
            ['Djenne', 'A historic trading city in the Niger River delta of Mali, known for its adobe Great Mosque.'],
            ['Moroccan invasion (1591)', 'The Moroccan army armed with firearms that defeated Songhai in 1591 and ended its empire.'],
            ['kola nuts', 'A valuable West African crop traded across the Sahara and used as a stimulant and gift.']
          ],
          ['hist-g9-u7-west-african-kingdoms-diagram'],
          [
            P(
              'Al-Umari\'s Account of Mansa Musa\'s Hajj',
              'Shihab al-Din al-Umari',
              'c. 1340 CE · Cairo, Mamluk Sultanate',
              'When the king of Mali, Mansa Musa, passed through Cairo on his way to Mecca, he brought with him many servants, soldiers, and camels loaded with gold. He gave gifts of gold to officials and the poor, and in Cairo the price of gold fell because so much was spent. Before his journey he had ruled a rich country, and his fame spread to every land.',
              'Using HIPP, analyze al-Umari\'s account. How does an Egyptian official present Mansa Musa and Mali?',
              {
                hipp: hipp(
                  'Cairo, c. 1340 CE, when Mali was known across the Islamic world and stories of Mansa Musa\'s hajj were told at the Mamluk court.',
                  'Mamluk court officials and educated readers in Egypt and the Islamic world.',
                  'To describe the wealth of Mali and the impression made by Mansa Musa\'s journey.',
                  'An Egyptian official\'s view: it measures Mali by its gold and royal display, and treats the African king as a generous but distant ruler.'
                )
              }
            ),
            P(
              'Ibn Battuta\'s Travels in Mali',
              'Ibn Battuta, Moroccan traveler',
              '1352 CE · Mali Empire',
              'I stayed in the city of the blacks for a time, and I was treated with kindness. The people are Muslims, and they are careful to pray. They have a sense of justice, and the king holds court to hear complaints. But some customs seemed strange to me, and I did not see them give food to travelers as generously as I had heard.',
              'Using HIPP, analyze Ibn Battuta\'s account. What does he praise and criticize in Mali, and why?',
              {
                hipp: hipp(
                  'Mali, 1352 CE, when Ibn Battuta traveled through the empire as a Muslim scholar and visitor.',
                  'Readers in Morocco and the wider Islamic world who followed his travel accounts.',
                  'To describe Mali\'s society and religion and to compare its customs with those he knew.',
                  'A Muslim traveler\'s view: he praises Islamic piety and justice but judges local customs by his own Moroccan and religious standards.'
                )
              }
            )
          ]
        )
      ]
    ),
    C(
      'East, Central & Southern Africa (~1000 CE – ~1750 CE)',
      'How did Indian Ocean trade, gold, and local states shape East, Central, and Southern Africa?',
      R({
        vocabCheck: [
          'Define the Swahili Coast, Kilwa, monsoon winds, dhow, Indian Ocean trade, and Swahili language.',
          'Describe Zanzibar, Mogadishu, Sofala, Portuguese arrival, sultanates, and Omani Arabs.',
          'Explain Mombasa, Lamu, gold-ivory trade, and the Portuguese fort at Kilwa.',
          'Define Great Zimbabwe, the Kingdom of Kongo, Afonso I, dry-stone walls, and gold trade.',
          'Describe the Shona people, Mutapa Empire, Mbanza Kongo, Portuguese missionaries, and the Kongo civil war.',
          'Explain soapstone birds, tribute empire, Ndongo, and Queen Nzinga.',
          'Analyze how Indian Ocean trade shaped the Swahili Coast and its relations with Portugal and Oman.',
          'Explain how monsoon winds and dhows shaped Swahili Coast trade.',
          'Describe how Portuguese missionaries and the Kongo civil war weakened Kongo.',
          'Evaluate how Great Zimbabwe, Kongo, and Ndongo interacted with external trade and the slave trade.'
        ],
        timelineOrder: [
          'Great Zimbabwe rises as a stone-walled trading city (c. 1100 CE)',
          'Ibn Battuta visits Kilwa and describes its wealth (1331 CE)',
          'Portugal seizes Kilwa and builds a fort to control trade (c. 1505 CE)',
          'Afonso I writes to Portugal against slave raiding in Kongo (1526 CE)',
          'Omani Arabs take control of parts of the Swahili Coast including Zanzibar (1600s–1700s CE)',
          'CAUSE/EFFECT: Explain how Indian Ocean trade, gold, and outside powers shaped East and Southern African states.'
        ],
        visualAnalysis: [
          'Analyze the Swahili Coast map. Evaluate how monsoon winds and Indian Ocean trade linked East Africa to Arabia, India, and China.',
          'Study the Great Zimbabwe card and Africa kingdoms map. Evaluate how inland gold and ivory reached the coast and world markets.'
        ],
        sourceAnalysis: [
          'Compare Ibn Battuta\'s account of Kilwa with Duarte Barbosa\'s description using HIPP. How do a Muslim traveler and a Portuguese official see the same city differently?',
          'Compare Afonso I\'s letter with Joao de Barros\'s account of Great Zimbabwe using HIPP. How do African and Portuguese sources present trade, wealth, and the slave trade?'
        ],
        checkUnderstanding: [
          'Explain how monsoon winds, dhows, and Indian Ocean trade created the Swahili Coast city-states.',
          'Analyze how the Swahili Coast and its cities changed with the arrival of Portugal and Oman.',
          'Explain how Great Zimbabwe, the Mutapa Empire, and Kongo built wealth and faced external pressure.',
          'Evaluate how the slave trade and Portuguese influence changed Kongo and Ndongo.'
        ],
        discussion: [
          'To what extent did outside powers control the Swahili Coast after 1500? Use evidence from at least two sections.',
          'Evaluate this claim: "Afonso I\'s letters show that Kongo was a weak state unable to control its own people." Use evidence about Kongo\'s monarchy and trade.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Ibn Battuta\'s account of Kilwa, Duarte Barbosa\'s description of Kilwa, Afonso I\'s letter to King Manuel I of Portugal, and Joao de Barros\'s account of Great Zimbabwe, write a short document-based essay that explains how Indian Ocean trade, gold, and outside powers shaped East, Central, and Southern Africa. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Swahili Coast & Indian Ocean Trade',
          [
            'Swahili Coast towns such as Mogadishu, Mombasa, Zanzibar, and Kilwa grew from Indian Ocean trade linking Africa with Arabia, India, and China.',
            'Monsoon winds allowed dhows to cross the Indian Ocean in season; African ports exported gold, ivory, timber, and enslaved people and imported cloth, beads, and pottery.',
            'Kilwa became one of the richest Swahili towns by controlling the gold-ivory trade from Sofala and taxing goods that passed through its harbor.',
            'Muslim sultanates ruled the coastal cities and built coral-stone mosques and palaces; around 1500 the Portuguese arrived, seized ports, and built a fort at Kilwa to control trade.',
            'In the 1600s and 1700s Omani Arabs from Arabia took control of parts of the coast, including Zanzibar, while towns such as Mombasa and Lamu continued to trade across the Indian Ocean.'
          ],
          [
            ['Swahili Coast', 'The eastern coast of Africa where Bantu-speaking peoples mixed with Arab, Persian, and Indian traders and built cities such as Kilwa and Mombasa.'],
            ['Kilwa', 'A wealthy Swahili city-state on the coast of modern Tanzania, known for its gold trade and coral-stone buildings.'],
            ['monsoon winds', 'Seasonal winds that blow in opposite directions in summer and winter, allowing dhows to sail across the Indian Ocean.'],
            ['dhow', 'A traditional sailing ship with a lateen (triangular) sail used by Arab and Swahili traders on the Indian Ocean.'],
            ['Indian Ocean trade', 'The sea trade network linking East Africa, Arabia, India, Southeast Asia, and China through monsoon winds.'],
            ['Swahili language', 'A Bantu language with many Arabic words that became the trade language of the East African coast.'],
            ['Zanzibar', 'An island city off the Swahili Coast that became a major trading center for goods and enslaved people.'],
            ['Mogadishu', 'A rich Swahili city-state on the Somali coast that traded with Arabia, Persia, and India.'],
            ['Sofala', 'A port in modern Mozambique that handled much of the gold trade from Great Zimbabwe to the Swahili Coast.'],
            ['Portuguese arrival', 'The arrival of Portuguese ships on the Swahili Coast around 1500, which led to forts, raids, and new trade demands.'],
            ['sultanates', 'States ruled by sultans, such as the Muslim city-states of the Swahili Coast.'],
            ['Omani Arabs', 'Arab rulers from Oman who took control of parts of the Swahili Coast in the 1600s–1700s, including Zanzibar.'],
            ['Mombasa', 'A major Swahili port city in modern Kenya that traded with Arabia, India, and the interior.'],
            ['Lamu', 'A Swahili island town in modern Kenya with a long history of Indian Ocean trade.'],
            ['gold-ivory trade', 'The export of gold and ivory from eastern and southern Africa to markets in Arabia, India, and beyond.'],
            ['Portuguese fort at Kilwa', 'A stone fortress built by Portugal after it seized Kilwa around 1505 to control the gold trade.']
          ],
          ['hist-g9-u7-swahili-coast-map'],
          [
            P(
              'Ibn Battuta on Kilwa',
              'Ibn Battuta, Moroccan traveler',
              '1331 CE · Kilwa, Swahili Coast',
              'Kilwa is one of the most beautiful and strongly built towns in the world. Its people are devout Muslims, and the sultan receives visitors with honor. The town is built of coral stone, with fine houses and a great mosque. Its merchants trade in gold and ivory with ships that come from many lands.',
              'Using HIPP, analyze Ibn Battuta\'s account. How does he present Kilwa\'s wealth and Islamic culture?',
              {
                hipp: hipp(
                  'Kilwa, 1331 CE, at the height of Swahili coast trade before the Portuguese arrived.',
                  'Readers in Morocco and the wider Islamic world who followed his travels.',
                  'To describe a wealthy Muslim city and present its ruler and people as part of the wider Islamic world.',
                  'A Muslim traveler\'s view: it praises Kilwa\'s buildings, piety, and trade, and treats the city as a familiar Muslim society.'
                )
              }
            ),
            P(
              'Duarte Barbosa\'s Description of Kilwa',
              'Duarte Barbosa, Portuguese official',
              'c. 1514 CE · Kilwa, Swahili Coast',
              'The city of Kilwa stands on the coast and is rich in gold and trade. Its houses are built of stone and lime, and the people wear fine cloth. The king is a Muslim and keeps many soldiers. When the Portuguese came, they found a wealthy place that controlled the gold trade of the coast, and they took steps to control it themselves.',
              'Using HIPP, analyze Barbosa\'s account. How does a Portuguese official describe Kilwa and Portuguese aims?',
              {
                hipp: hipp(
                  'Kilwa, c. 1514 CE, after Portugal had begun seizing Swahili ports to control Indian Ocean trade.',
                  'Portuguese officials and readers in Lisbon who wanted information about trade and conquest.',
                  'To describe Kilwa\'s wealth and explain why Portugal needed to control it.',
                  'A Portuguese imperial view: it recognizes Kilwa\'s prosperity but presents Portuguese intervention as a necessary step to control trade.'
                )
              }
            )
          ]
        ),
        S(
          'Great Zimbabwe, Kongo & Southern Africa',
          [
            'Great Zimbabwe (c. 1100–1450) was a powerful trading city in southern Africa with massive dry-stone walls and a royal enclosure, built by Shona ancestors.',
            'Its people traded gold, ivory, and cattle with Swahili coast merchants through Sofala, linking the interior to Indian Ocean trade.',
            'After Great Zimbabwe declined, the Mutapa Empire grew in the same region and traded gold with Portuguese merchants along the Zambezi River.',
            'The Kingdom of Kongo formed in west-central Africa; its king Afonso I converted to Christianity, used Portuguese missionaries and scribes, and tried to limit the slave trade.',
            'Portuguese influence and a long Kongo civil war after 1665 weakened the kingdom, while the slave trade pushed by Ndongo and Portugal reshaped life in west-central Africa.'
          ],
          [
            ['Great Zimbabwe', 'A large stone-walled trading city in southern Africa (c. 1100–1450) linked to the gold and ivory trade with the Swahili coast.'],
            ['Kingdom of Kongo', 'A powerful kingdom in west-central Africa (c. 1390–1914) that traded with Portugal and adopted Christianity.'],
            ['Afonso I', 'The king of Kongo (r. 1509–1543) who converted to Christianity and wrote to Portugal asking to stop the kidnapping and sale of his people.'],
            ['dry-stone walls', 'Walls built from stacked granite stones without mortar, used to enclose Great Zimbabwe and show its wealth and power.'],
            ['gold trade', 'The trade in gold from the southern African interior that connected Great Zimbabwe and the Swahili coast to world markets.'],
            ['Shona people', 'The Bantu-speaking people whose ancestors built Great Zimbabwe and who lived in the surrounding plateau.'],
            ['Mutapa Empire', 'A Shona kingdom (c. 1430–1760) that grew from the legacy of Great Zimbabwe and controlled gold trade with the Portuguese.'],
            ['Mbanza Kongo', 'The capital of the Kingdom of Kongo, later renamed Sao Salvador, where Afonso I held his court.'],
            ['Portuguese missionaries', 'Catholic priests sent by Portugal to convert African rulers and peoples, including in Kongo.'],
            ['Kongo civil war', 'A long conflict after 1665 within Kongo that weakened the kingdom and its central power.'],
            ['soapstone birds', 'Carved stone bird figures found at Great Zimbabwe, probably used in royal or religious ceremonies.'],
            ['tribute empire', 'A state that rules others by demanding tribute rather than direct administration, like several African kingdoms.'],
            ['Ndongo', 'A kingdom in west-central Africa south of Kongo whose Queen Nzinga resisted Portuguese expansion in the 1600s.'],
            ['Queen Nzinga', 'The ruler of Ndongo and Matamba (r. 1624–1663) who fought Portuguese power and the slave trade in Angola.']
          ],
          ['hist-g9-u7-great-zimbabwe-card'],
          [
            P(
              'Afonso I\'s Letter to King Manuel I of Portugal',
              'Afonso I, King of Kongo',
              '1526 CE · Mbanza Kongo',
              'Your Majesty should know that many of our subjects are being seized and sold as slaves by Portuguese traders, even though they are free people. I have asked that this stop, but it continues. We want trade and friendship, not the destruction of our land. Please send men who will keep order and trade fairly with us.',
              'Using HIPP, analyze Afonso I\'s letter. How does a Christian African king use his relationship with Portugal to defend his people?',
              {
                hipp: hipp(
                  'Kongo, 1526 CE, after Portuguese traders and officials had begun seizing Kongo people for the slave trade.',
                  'King Manuel I of Portugal and Portuguese officials and missionaries.',
                  'To protest slave raiding and ask Portugal to control its traders and protect Kongo\'s people.',
                  'An African Christian king\'s view: he appeals as an ally and fellow Christian, but his kingdom is already losing control over Portuguese traders.'
                )
              }
            ),
            P(
              'Joao de Barros on Great Zimbabwe',
              'Joao de Barros, Portuguese chronicler',
              '1552 CE · Portugal (writing about southern Africa)',
              'In the land of the Shona there is a fortress built of great stones without mortar. The walls are very high and thick, and the people say it was built by kings of long ago. The land around it is rich in gold, and goods from the interior are carried to the coast for trade. The Portuguese heard of these mines and wanted to control their wealth.',
              'Using HIPP, analyze de Barros\'s account. How does a Portuguese chronicler present Great Zimbabwe and its gold?',
              {
                hipp: hipp(
                  'Portugal, 1552 CE, when Portuguese traders and officials were pushing inland to control gold trade in southeastern Africa.',
                  'Portuguese officials, merchants, and readers of royal chronicles.',
                  'To describe Great Zimbabwe\'s ruins and explain the wealth of the region to Portuguese readers.',
                  'A Portuguese chronicler\'s view: it treats the ruins as a sign of past wealth and the region as a prize for Portuguese trade, without knowing who built the city.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
