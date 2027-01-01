// u7-honors.mjs — Grade 9 World History [Honors], Unit 7
// Africa (~1000 BCE – ~1750 CE)
// 2 chapters, 4 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 7: Africa',
  summary: 'From Nok, Kush, and Aksum to the West African empires of Ghana, Mali, and Songhai, and the Swahili coast, Great Zimbabwe, and Kongo: how farming, iron, gold, and trade shaped African states, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Early African Civilizations & West African Kingdoms (~1000 BCE – ~1500 CE)',
      'How did farming, ironworking, and trans-Saharan trade shape early African states and the great West African empires?',
      R({
        vocabCheck: [
          'Define Nok culture, Kush, Meroë, Aksum, and King Ezana.',
          'Explain Bantu migrations, ironworking, and the Ethiopian Highlands.',
          'Describe Ge\'ez, stelae, tribute, and trans-Saharan trade.',
          'Define the Ghana Empire, Mali Empire, Mansa Musa, and Songhai Empire.',
          'Explain the trans-Saharan gold-salt trade and Sundiata.',
          'Describe Sonni Ali, Askia Muhammad, and Ibn Battuta.',
          'Explain the role of Timbuktu, griots, and the Almoravids.',
          'Analyze how gold, salt, and Islam shaped the West African empires.'
        ],
        timelineOrder: [
          'Nok culture makes iron tools and terracotta figures in West Africa (c. 500 BCE)',
          'Kush thrives at Meroë through ironworking and trade (c. 300 BCE–350 CE)',
          'King Ezana converts Aksum to Christianity (c. 320s CE)',
          'Mansa Musa makes his hajj to Mecca (1324 CE)'
        ],
        visualAnalysis: [
          'Study the Africa kingdoms map. Explain how Red Sea, Nile, and trans-Saharan trade routes shaped Kush, Aksum, and the West African empires.'
        ],
        checkUnderstanding: [
          'How did ironworking, farming, and trade shape Nok, Kush, and Aksum?',
          'How did Ghana, Mali, and Songhai build wealth and control trade routes?',
          'How did Islam, learning, and oral tradition shape the culture of the West African empires?'
        ],
        discussion: [
          'Evaluate this statement: "Trade was the main reason West African empires grew powerful." Use evidence from at least two sections.',
          'How did the Bantu migrations change societies across sub-Saharan Africa? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO early African trading states—Aksum and Mali—used different routes and resources to gain wealth and spread religion. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Early Africa: Nok, Kush & Aksum',
          [
            'Bantu-speaking peoples migrated across much of sub-Saharan Africa from about 3000 BCE, spreading farming, herding, pottery, and ironworking.',
            'The Nok culture in West Africa produced terracotta figures and iron tools from about 500 BCE; ironworking also helped Kush along the Nile and Meroë grow strong.',
            'Kush ruled Egypt for a time, then centered at Meroë with ironworking, farming, and trade to the Red Sea, Egypt, and inner Africa.',
            'Aksum grew in the Ethiopian Highlands from Red Sea trade in ivory, gold, and incense; its port at Adulis handled goods from Arabia, India, and the Mediterranean.',
            'King Ezana converted to Christianity in the 320s CE; Aksum minted coins, used the Ge\'ez script, carved tall stelae, and collected tribute from neighboring peoples.'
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
            ['tribute', 'Payments of goods or money that a weaker ruler or people gave to a stronger ruler, as neighboring peoples paid to Aksum.']
          ],
          ['hist-g9-u7-africa-kingdoms-map', 'hist-g9-u7-bantu-migration-map'],
          [
            P(
              'The Periplus of the Erythraean Sea (on Adulis and Aksum)',
              'An anonymous Greek merchant',
              'c. 1st century CE · Red Sea',
              'At the port of Adulis, on the Red Sea coast, traders bring ivory, incense, hides, and gold from the interior. The king of Aksum rules the inland country and controls the roads that bring these goods to the sea. Arab, Indian, and Greek merchants come to buy them and bring cloth, metal, and wine to sell.',
              'What goods did Adulis trade, and who controlled the routes? How does this account show Aksum\'s place in Indian Ocean trade?'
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
            ['Almoravids', 'A Berber Muslim dynasty (c. 1040–1147) that controlled much of northwest Africa and invaded Spain and Ghana.']
          ],
          ['hist-g9-u7-west-african-kingdoms-diagram'],
          [
            P(
              'Al-Umari\'s Account of Mansa Musa\'s Hajj',
              'Shihab al-Din al-Umari',
              'c. 1340 CE · Cairo, Mamluk Sultanate',
              'When the king of Mali, Mansa Musa, passed through Cairo on his way to Mecca, he brought with him many servants, soldiers, and camels loaded with gold. He gave gifts of gold to officials and the poor, and in Cairo the price of gold fell because so much was spent. Before his journey he had ruled a rich country, and his fame spread to every land.',
              'What does al-Umari describe about Mansa Musa\'s wealth, and why did his hajj matter?'
            ),
            P(
              'Ibn Battuta\'s Travels in Mali',
              'Ibn Battuta, Moroccan traveler',
              '1352 CE · Mali Empire',
              'I stayed in the city of the blacks for a time, and I was treated with kindness. The people are Muslims, and they are careful to pray. They have a sense of justice, and the king holds court to hear complaints. But some customs seemed strange to me, and I did not see them give food to travelers as generously as I had heard.',
              'What does Ibn Battuta say about religion and justice in Mali, and how does his foreign viewpoint shape his account?'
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
          'Define the Swahili Coast, Kilwa, monsoon winds, dhow, and Indian Ocean trade.',
          'Describe Zanzibar, Mogadishu, Sofala, and the Portuguese arrival.',
          'Explain how Swahili sultanates and language shaped coastal society.',
          'Define Great Zimbabwe, the Kingdom of Kongo, and Afonso I.',
          'Describe dry-stone walls, the gold trade, and the Shona people.',
          'Explain the Mutapa Empire, Mbanza Kongo, Portuguese missionaries, and the Kongo civil war.',
          'Describe how Great Zimbabwe connected the interior to Swahili coast trade.',
          'Analyze how Portuguese contact and the slave trade changed Kongo.'
        ],
        timelineOrder: [
          'Great Zimbabwe rises as a stone-walled trading city (c. 1100 CE)',
          'Ibn Battuta visits Kilwa and describes its wealth (1331 CE)',
          'Afonso I becomes king of Kongo and writes against slave raiding (1509–1526 CE)',
          'Portugal seizes Kilwa and builds a fort to control trade (c. 1505 CE)'
        ],
        visualAnalysis: [
          'Study the Swahili Coast map. Explain how monsoon winds linked East Africa to Arabia, India, and China.'
        ],
        checkUnderstanding: [
          'How did monsoon winds and Indian Ocean trade shape the Swahili Coast?',
          'How did Great Zimbabwe and its gold trade connect southern Africa to the coast?',
          'How did the Kingdom of Kongo and Afonso I deal with Portuguese contact and the slave trade?'
        ],
        discussion: [
          'Evaluate this statement: "External trade did more harm than good for African states after 1500." Use evidence from at least two sections.',
          'How did Swahili coast cities blend African and Arab cultures? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO African trading states—Kilwa and Great Zimbabwe—depended on different resources and locations but were connected by trade. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Swahili Coast & Indian Ocean Trade',
          [
            'Swahili Coast towns such as Mogadishu, Mombasa, Zanzibar, and Kilwa grew from Indian Ocean trade linking Africa with Arabia, India, and China.',
            'Monsoon winds allowed dhows to cross the Indian Ocean in season; African ports exported gold, ivory, timber, and enslaved people and imported cloth, beads, and pottery.',
            'Kilwa became one of the richest Swahili towns by controlling the gold trade from Sofala and taxing goods that passed through its harbor.',
            'Muslim sultanates ruled the coastal cities, and coral-stone mosques, palaces, and tombs showed their wealth and Islamic faith.',
            'The Swahili language and culture blended African Bantu roots with Arabic and Persian words and Islamic beliefs, creating a cosmopolitan coastal society.'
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
            ['sultanates', 'States ruled by sultans, such as the Muslim city-states of the Swahili Coast.']
          ],
          ['hist-g9-u7-swahili-coast-map'],
          [
            P(
              'Ibn Battuta on Kilwa',
              'Ibn Battuta, Moroccan traveler',
              '1331 CE · Kilwa, Swahili Coast',
              'Kilwa is one of the most beautiful and strongly built towns in the world. Its people are devout Muslims, and the sultan receives visitors with honor. The town is built of coral stone, with fine houses and a great mosque. Its merchants trade in gold and ivory with ships that come from many lands.',
              'What does Ibn Battuta praise about Kilwa, and what does his account show about its wealth and culture?'
            ),
            P(
              'Duarte Barbosa\'s Description of Kilwa',
              'Duarte Barbosa, Portuguese official',
              'c. 1514 CE · Kilwa, Swahili Coast',
              'The city of Kilwa stands on the coast and is rich in gold and trade. Its houses are built of stone and lime, and the people wear fine cloth. The king is a Muslim and keeps many soldiers. When the Portuguese came, they found a wealthy place that controlled the gold trade of the coast, and they took steps to control it themselves.',
              'How does Barbosa describe Kilwa, and what does his account show about Portuguese goals on the coast?'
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
            ['Kongo civil war', 'A long conflict after 1665 within Kongo that weakened the kingdom and its central power.']
          ],
          ['hist-g9-u7-great-zimbabwe-card'],
          [
            P(
              'Afonso I\'s Letter to King Manuel I of Portugal',
              'Afonso I, King of Kongo',
              '1526 CE · Mbanza Kongo',
              'Your Majesty should know that many of our subjects are being seized and sold as slaves by Portuguese traders, even though they are free people. I have asked that this stop, but it continues. We want trade and friendship, not the destruction of our land. Please send men who will keep order and trade fairly with us.',
              'What problem does Afonso I describe, and what does he ask Portugal to do? How does his letter show the effects of the slave trade?'
            ),
            P(
              'Joao de Barros on Great Zimbabwe',
              'Joao de Barros, Portuguese chronicler',
              '1552 CE · Portugal (writing about southern Africa)',
              'In the land of the Shona there is a fortress built of great stones without mortar. The walls are very high and thick, and the people say it was built by kings of long ago. The land around it is rich in gold, and goods from the interior are carried to the coast for trade. The Portuguese heard of these mines and wanted to control their wealth.',
              'How does de Barros describe Great Zimbabwe, and what does his account reveal about Portuguese interests in the region?'
            )
          ]
        )
      ]
    )
  ]
};
