// u4-honors.mjs — Grade 9 World History [Honors], Unit 4
// Korea, Japan & Southeast Asia (~500 BCE – ~1750 CE)
// 2 chapters, 5 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: Korea, Japan & Southeast Asia',
  summary: 'From the Korean Three Kingdoms and classical Japan to Joseon, Tokugawa Japan, and the maritime kingdoms of Southeast Asia: how these societies borrowed from India and China while building their own states, beliefs, writing, and trade, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Korea & Japan (~500 BCE – ~1750 CE)',
      'How did Korea and Japan borrow from Chinese culture while preserving their own political structures, beliefs, and identities?',
      R({
        vocabCheck: [
          'Define the Three Kingdoms and explain how Silla unified Korea with Tang help.',
          'Describe the Goryeo and Joseon dynasties, King Sejong, and Hangul.',
          'Define the tributary system, celadon pottery, Seokguram Grotto, yangban, and the Hall of Worthies.',
          'Define Jōmon culture, Shinto, kami, and Amaterasu.',
          'Explain the Taika Reforms, selective borrowing, kana, and The Tale of Genji.',
          'Describe feudalism in Japan and the roles of the emperor (ceremonial), shogun, daimyo, samurai, and bushido.',
          'Define the Kamakura Shogunate, bakufu, vassal, and Toyotomi Hideyoshi.',
          'Explain sakoku, the Edo Period, and how the Tokugawa Shogunate controlled foreign contact.'
        ],
        timelineOrder: [
          'Three Kingdoms dominate the Korean Peninsula; Silla unifies Korea (668 CE)',
          'Heian Period court culture flourishes in Japan (794–1185 CE)',
          'Kamakura Shogunate begins warrior rule in Japan (1192 CE)',
          'Tokugawa Shogunate unifies Japan and begins the Edo Period (1603 CE)'
        ],
        visualAnalysis: [
          'Study the Korean Peninsula and Japan map and the Hangul–kana strip. Explain how geography and writing show both Chinese influence and local adaptation.'
        ],
        checkUnderstanding: [
          'How did Korea and Japan use selective borrowing from China while preserving their own identities?',
          'How did Shinto, Buddhism, and court culture develop in Nara and Heian Japan?',
          'How did feudalism and the Tokugawa Shogunate change political power in Japan?'
        ],
        discussion: [
          'Evaluate this statement: "Japan borrowed from China but always kept its own identity." Use evidence from at least two sections.',
          'Was Tokugawa sakoku a wise policy for Japan or a costly mistake? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO East Asian societies—Korea and Japan—borrowed from Chinese culture while keeping their own political structures and beliefs. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Ancient & Medieval Korea: Three Kingdoms to Joseon',
          [
            'The Three Kingdoms—Goguryeo, Baekje, and Silla—fought for control of the Korean Peninsula; Silla unified Korea in 668 CE with Tang Chinese help, then expelled Tang forces in 676 CE.',
            'The Goryeo Dynasty (918–1392 CE) adopted Buddhism, used Chinese-style civil service exams, and produced celebrated celadon pottery; the Seokguram Grotto was built earlier, during the Unified Silla period.',
            'The Joseon Dynasty (1392–1910 CE) was founded by Yi Seong-gye (King Taejo), moved its capital to Hanyang (Seoul), and made Confucianism the state belief with the yangban scholar-officials at the top.',
            'King Sejong (r. 1418–1450) worked with scholars of the Hall of Worthies to create Hangul, proclaimed in 1446 so ordinary people could read and write more easily.',
            'Korea used the tributary system with China, sending envoys and tribute to the Chinese emperor while keeping its own kings, laws, and culture.'
          ],
          [
            ['Three Kingdoms (Goguryeo, Baekje, Silla)', 'The three early Korean kingdoms that fought for control of the peninsula; Silla unified Korea in 668 CE with Tang Chinese help.'],
            ['Goryeo Dynasty', 'The Korean dynasty (918–1392 CE) that adopted Buddhism and Chinese government models and produced celadon pottery and the Tripitaka Koreana.'],
            ['Joseon Dynasty', 'The Korean dynasty (1392–1910 CE), founded by Yi Seong-gye, that made Confucianism the state belief and ruled from Hanyang (Seoul).'],
            ['King Sejong', 'The Joseon king (r. 1418–1450) who created Hangul so that ordinary Koreans could read and write easily.'],
            ['Hangul', 'The Korean alphabet created under King Sejong and proclaimed in 1446, designed so that common people could learn to read and write.'],
            ['tributary system', 'The Chinese system in which neighboring states sent gifts and tribute to the Chinese emperor in return for recognition, trade, and protection.'],
            ['celadon pottery', 'Fine Korean ceramics with a pale green glaze, especially associated with the Goryeo Dynasty.'],
            ['Seokguram Grotto', 'A granite cave temple with a large stone Buddha, built near Gyeongju during the Unified Silla period in the 8th century.'],
            ['Yi Seong-gye (King Taejo)', 'The general who overthrew Goryeo and founded the Joseon Dynasty in 1392, ruling as King Taejo.'],
            ['yangban', 'The hereditary class of Confucian scholar-officials who dominated Joseon government and society.'],
            ['Hall of Worthies', 'The royal academy in Joseon where scholars worked on projects such as Hangul under King Sejong.']
          ],
          ['hist-g9-u4-korea-japan-map', 'hist-g9-u4-hangul-kana-strip', 'hist-g9-u4-cultural-borrowing'],
          [
            P(
              'King Sejong\'s Hunminjeongeum Preface (1446)',
              'King Sejong of Joseon',
              '1446 CE · Joseon Korea',
              'The sounds of our language are different from those of Chinese, and do not fit the Chinese characters. Therefore, even people who wish to express themselves cannot easily do so. Moved by this, I have created twenty-eight new letters, so that every person may easily learn them and use them every day, making their lives more convenient.',
              'Why did King Sejong create Hangul, and whom did he want to help? How does this show both Chinese influence and Korean independence?'
            )
          ]
        ),
        S(
          'Early Japan: Shinto, Nara & Heian Court Culture',
          [
            'Japan is an archipelago of four main islands; Jōmon culture (c. 14,000–300 BCE) made pottery and clay figures, and later Yayoi farmers grew rice in paddies.',
            'Shinto, the native religion of Japan, honors kami (spirits) in nature and ancestors; the sun goddess Amaterasu is honored as the imperial ancestor.',
            'Buddhism came to Japan from Korea in the 6th century; Prince Shotoku promoted it, and the Taika Reforms (645) created a Chinese-style government.',
            'Nara (710–794) built a permanent capital and great temples, while the Heian Period (794–1185) moved the capital to Heian (Kyoto), where the Fujiwara clan influenced the court.',
            'Heian court culture prized poetry, calligraphy, kana writing, and The Tale of Genji by Murasaki Shikibu, often called the first novel.'
          ],
          [
            ['archipelago', 'A group of islands; Japan is an archipelago of four main islands and many smaller ones off the coast of East Asia.'],
            ['Shinto', 'The native religion of Japan that honors kami (spirits) in nature and ancestors and emphasizes purity and ritual.'],
            ['Buddhism in Japan', 'The form of Buddhism that came to Japan from Korea and China in the 6th century and blended with Shinto and Japanese traditions.'],
            ['Heian Period', 'The period of Japanese history (794–1185 CE) when the imperial court at Heian (Kyoto) produced refined art, poetry, and court literature.'],
            ['Murasaki Shikibu', 'A Heian court lady and author of The Tale of Genji, often called the world\'s first novel.'],
            ['Jōmon culture', 'An early Japanese culture (c. 14,000–300 BCE) known for cord-marked pottery and clay dogū figurines.'],
            ['kami', 'The spirits of nature, ancestors, and sacred places honored in the Shinto religion of Japan.'],
            ['Amaterasu', 'The Shinto sun goddess, honored as the ancestor of the Japanese imperial family.'],
            ['Taika Reforms', 'The set of reforms in 645 CE that strengthened imperial rule and reorganized Japan\'s government on Chinese models.'],
            ['selective borrowing', 'The practice of adopting some ideas and institutions from another culture while rejecting or adapting others.'],
            ['kana', 'The Japanese syllabic writing system developed in the Heian period by simplifying Chinese characters, used especially by court women.'],
            ['The Tale of Genji', 'The Heian-period novel by Murasaki Shikibu about love and court life, often called the world\'s first novel.']
          ],
          ['hist-g9-u4-timeline'],
          [
            P(
              'Murasaki Shikibu\'s The Tale of Genji (excerpt)',
              'Murasaki Shikibu',
              'c. 1010 CE · Heian Japan',
              'The rooms were arranged with care: screens painted with scenes of the seasons, fans and writing paper chosen for their colors, and incense that drifted through the hall. The ladies spoke of the moon, of fading flowers, and of the poems that best matched the moment. Even the paper and brushwork of a letter could reveal a person\'s taste and heart.',
              'What does this passage show about the values and daily life of the Heian court? How does it reflect both Chinese influence and a distinctly Japanese court culture?'
            )
          ]
        ),
        S(
          'Feudal Japan & the Tokugawa Shogunate',
          [
            'Japanese feudalism organized society around land and loyalty: daimyo lords ruled domains, samurai served them as vassals, and bushido set ideals of loyalty and honor.',
            'The emperor was a ceremonial sacred figure, while real power belonged to the shogun, whose warrior government (the bakufu) first ruled from Kamakura (1192–1333).',
            'Civil war broke out in the 1400s and 1500s; Toyotomi Hideyoshi reunified Japan in 1590, and Tokugawa Ieyasu won the Battle of Sekigahara in 1600.',
            'The Tokugawa Shogunate (1603–1868) ruled from Edo (Tokyo), united Japan under one shogun family, and created the Edo Period of peace and city growth.',
            'The Tokugawa enforced sakoku (closed country): they limited foreign trade and contact, banned Christianity, and allowed only limited trade with China and the Dutch at Nagasaki.'
          ],
          [
            ['feudalism', 'A system of rule in which lords hold land and warriors serve them in exchange for land and protection; in Japan, daimyo relied on samurai.'],
            ['emperor (ceremonial)', 'The Japanese emperor, honored as a sacred symbol of Japan but holding little real political power during the shogunate.'],
            ['shogun', 'The military leader who held real power in feudal Japan and ruled through a warrior government.'],
            ['daimyo', 'A powerful Japanese lord who controlled land and ruled a domain with the service of samurai.'],
            ['samurai', 'A trained Japanese warrior who served a daimyo and followed the code of bushido.'],
            ['bushido', 'The samurai code of loyalty, honor, courage, and discipline.'],
            ['Tokugawa Shogunate', 'The military government (1603–1868) that united Japan under the Tokugawa family, ruled from Edo, and limited foreign contact.'],
            ['vassal', 'A person who owes loyalty and service to a lord in return for land or protection; samurai were vassals of their daimyo.'],
            ['Kamakura Shogunate', 'The first warrior government in Japan (1192–1333), ruled by the Minamoto shoguns from Kamakura.'],
            ['bakufu', 'The Japanese term for the shogun\'s military government, meaning \"tent government.\"'],
            ['Toyotomi Hideyoshi', 'The warlord who reunified Japan in 1590 and later invaded Korea in the 1590s.'],
            ['sakoku (closed country)', 'The Tokugawa policy of limiting foreign trade and contact and banning most foreigners and Japanese travel abroad.'],
            ['Edo Period', 'The era of Tokugawa rule (1603–1868) when Japan was governed from Edo (Tokyo) and enjoyed long peace and urban growth.']
          ],
          ['hist-g9-u4-japan-feudal-pyramid'],
          [
            P(
              'Toyotomi Hideyoshi\'s Expulsion of Missionaries (1587)',
              'Toyotomi Hideyoshi',
              '1587 CE · Japan',
              'Having learned that foreign missionaries have come to our country to spread a doctrine different from ours, and that they persuade people to destroy the shrines and temples of Japan, we order them to leave. We do not forbid trade: merchants from foreign lands may continue to come and trade, for our ports remain open to ships carrying goods.',
              'What does Hideyoshi order the missionaries to do, and what does he allow? How does the edict balance foreign trade with control over foreign ideas?'
            )
          ]
        )
      ]
    ),
    C(
      'Southeast Asian Kingdoms (~500 BCE – ~1750 CE)',
      'How did monsoon winds, Indian and Chinese influences, and maritime trade shape Southeast Asia\'s mainland and island kingdoms?',
      R({
        vocabCheck: [
          'Define Southeast Asia, monsoon winds, rice paddies, and the difference between mainland and island Southeast Asia.',
          'Describe the Khmer Empire, Angkor Wat, and barays (rainwater tanks).',
          'Define Dai Viet, Champa, selective adaptation, and Champa rice.',
          'Describe the Sukhothai Kingdom and early farming in Southeast Asia.',
          'Define maritime, the Strait of Malacca, and Indian Ocean trade.',
          'Describe Srivijaya, the Malacca Sultanate, and Malay sailors.',
          'Define Majapahit, Java, and Borobudur.',
          'Explain Hindu-Buddhist court culture, Sufism, and the Spice Islands.'
        ],
        timelineOrder: [
          'Srivijaya controls the Strait of Malacca (c. 700–1100 CE)',
          'Khmer Empire builds Angkor Wat (c. 1113–1150 CE)',
          'Majapahit Empire rules Java and much of the archipelago (c. 1293–1527 CE)',
          'Malacca Sultanate controls the Strait of Malacca (c. 1400–1511 CE)'
        ],
        visualAnalysis: [
          'Study the Southeast Asian kingdoms map. Explain how the Strait of Malacca connected mainland and island kingdoms to Indian Ocean trade.'
        ],
        checkUnderstanding: [
          'How did monsoon winds and rice farming shape the mainland kingdoms of Southeast Asia?',
          'How did the Khmer, Dai Viet, and Champa kingdoms adapt Indian and Chinese influences in different ways?',
          'How did maritime kingdoms such as Srivijaya, Malacca, and Majapahit build wealth and power from trade?'
        ],
        discussion: [
          'Evaluate this statement: "Trade, not conquest, made Southeast Asian kingdoms powerful." Use evidence from the chapter.',
          'How did the status of women in Southeast Asia differ from Confucian China, and why might that have been so?'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO Southeast Asian kingdoms—the Khmer Empire and Srivijaya—depended on different resources for their power. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Geography, Early Farming & Mainland Kingdoms (Khmer, Dai Viet, Champa)',
          [
            'Southeast Asia lies between India and China and is divided into mainland and island regions; monsoon winds made long-distance sea trade possible.',
            'Rice paddies supported large populations, and early farming villages grew into kingdoms in mainland Southeast Asia, including the Sukhothai Kingdom.',
            'The Khmer Empire (802–1431 CE) built Angkor Wat, a vast temple to the Hindu god Vishnu, and used barays (huge rainwater tanks) to support farming.',
            'Dai Viet in northern Vietnam adopted Chinese-style government and exams, while Champa in the south was strongly influenced by Indian culture and grew Champa rice.',
            'Southeast Asian kingdoms practiced selective adaptation, borrowing Indian and Chinese ideas while keeping local beliefs, village life, and the higher status of women.'
          ],
          [
            ['Southeast Asia', 'The region between India and China that includes the mainland and the island chains of Indonesia, the Philippines, and nearby seas.'],
            ['monsoon winds', 'Seasonal winds that blow in one direction in summer and the opposite direction in winter, allowing sailors to travel across the Indian Ocean and South China Sea.'],
            ['rice paddies', 'Flooded fields where rice is grown; rice farming supported large populations and early kingdoms in Southeast Asia.'],
            ['Khmer Empire', 'The powerful kingdom (802–1431 CE) in mainland Southeast Asia that built Angkor Wat and used large water tanks to support farming.'],
            ['Angkor Wat', 'The great temple complex built by the Khmer Empire in the 1100s, first dedicated to the Hindu god Vishnu and later used by Buddhists.'],
            ['Champa rice', 'A fast-ripening, drought-resistant rice variety grown in Champa (southern Vietnam) that spread to China and allowed more harvests each year.'],
            ['mainland vs. island SE Asia', 'The two main regions of Southeast Asia: the mainland peninsula (Vietnam, Cambodia, Thailand, Laos, Myanmar) and the island chains (Indonesia, Malaysia, the Philippines).'],
            ['Dai Viet', 'The Vietnamese kingdom in the north that gained independence from China in the 900s and blended Chinese-style government with local and Buddhist traditions.'],
            ['Champa', 'The Hindu-influenced kingdom on the south coast of Vietnam, known for its temples and for growing Champa rice.'],
            ['selective adaptation', 'The practice of adopting some foreign ideas and institutions while adapting or rejecting others to fit local needs.'],
            ['barays (rainwater tanks)', 'Huge rectangular water reservoirs built by the Khmer Empire to store rainwater for farming during the dry season.'],
            ['Sukhothai Kingdom', 'An early Thai kingdom in mainland Southeast Asia (c. 1238–1438) known for Theravada Buddhism and trade.']
          ],
          ['hist-g9-u4-sea-kingdoms-map'],
          [
            P(
              'Zhou Daguan\'s Customs of Cambodia (1296)',
              'Zhou Daguan, Chinese envoy',
              '1296 CE · Angkor, Khmer Empire',
              'The king holds court beneath towers of gold and stone. In the markets, women sit before stalls selling silk, salt, fish, and rice; they are the ones who buy and sell, for trade is chiefly in their hands. The people bathe often and dress simply, and they honor the Buddhist monks and the spirits of the land.',
              'What does Zhou Daguan describe in the markets and at court? What does his account show about Khmer society, religion, and the status of women?'
            )
          ]
        ),
        S(
          'Maritime Empires: Srivijaya, Majapahit & Trade (Indonesia & Malay World)',
          [
            'Southeast Asia\'s sea trade depended on the Strait of Malacca, the narrow sea lane between the Malay Peninsula and Sumatra that linked the Indian Ocean with the South China Sea.',
            'The Srivijaya Empire controlled the Strait of Malacca and Indian Ocean trade from the 7th to the 13th century, and Malay sailors carried goods between India, the Malay world, and China.',
            'The Malacca Sultanate (c. 1400–1511) grew rich by controlling the strait and became a center of Islamic trade and learning.',
            'The Majapahit Empire ruled Java and much of the Indonesian islands in the 1300s and 1400s; the Borobudur temple in Java was built earlier by a Buddhist dynasty.',
            'Island kingdoms developed a Hindu-Buddhist court culture, and Sufism helped spread Islam through trade; the Spice Islands produced cloves and nutmeg for distant markets.'
          ],
          [
            ['maritime', 'Having to do with the sea, ships, and sea trade; Southeast Asian kingdoms that depended on sea trade are called maritime states.'],
            ['Strait of Malacca', 'The narrow sea passage between the Malay Peninsula and Sumatra that linked the Indian Ocean with the South China Sea.'],
            ['Srivijaya', 'The maritime empire (c. 682–1100 CE) that controlled the Strait of Malacca and sea trade from its base at Palembang on Sumatra.'],
            ['Majapahit', 'The Javanese empire (1293–1527 CE) that ruled Java and much of the Indonesian archipelago through trade and naval power.'],
            ['Borobudur', 'A huge Buddhist temple built in central Java in the 9th century, one of the largest Buddhist monuments in the world.'],
            ['Spice Islands', 'The Maluku Islands in eastern Indonesia, famous for cloves and nutmeg that were traded across Asia and later to Europe.'],
            ['Indian Ocean trade', 'The network of sea routes linking East Africa, Arabia, India, Southeast Asia, and China, driven by monsoon winds.'],
            ['Malacca Sultanate', 'The Malay Muslim kingdom (c. 1400–1511) that controlled the Strait of Malacca and became a major trading center.'],
            ['Java', 'The large Indonesian island that was home to the Sailendra dynasty and Borobudur and later to the Majapahit Empire.'],
            ['Hindu-Buddhist court culture', 'The blend of Indian religious ideas, art, and royal rituals adopted by rulers in Srivijaya, Java, and the Khmer Empire.'],
            ['Sufism', 'A mystical form of Islam spread by traders and teachers that blended with local beliefs and helped Islam grow in Southeast Asia.'],
            ['Malay sailors', 'Seafarers from the Malay Peninsula and nearby islands who carried goods across the Indian Ocean and South China Sea.']
          ],
          [],
          [
            P(
              'Srivijaya Maritime Trade Inscription',
              'Srivijaya rulers (Kedukan Bukit tradition)',
              'c. 682 CE · Palembang, Sumatra',
              'On the seventh day of the month, the king of Srivijaya set out with a fleet of many ships. He conquered and brought the region under his rule, and he ordered that ships passing through these waters should come to the harbor and offer tribute. By this the kingdom grew great and prospered, and the sea lanes lay under its protection.',
              'What does the inscription say the king did, and what did he demand from passing ships? How does it present Srivijaya\'s control of the Strait of Malacca?'
            )
          ]
        )
      ]
    )
  ]
};
