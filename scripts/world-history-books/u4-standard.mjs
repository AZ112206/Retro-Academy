// u4-standard.mjs — Grade 9 World History [Standard], Unit 4
// Korea, Japan & Southeast Asia (~500 BCE – ~1750 CE)
// 2 chapters, 5 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: Korea, Japan & Southeast Asia',
  summary: 'From the Korean Three Kingdoms and classical Japan to Joseon, Tokugawa Japan, and the maritime kingdoms of Southeast Asia: how these societies borrowed from India and China while building their own states, beliefs, writing, and trade.',
  chapters: [
    C(
      'Korea & Japan (~500 BCE – ~1750 CE)',
      'How did Korea and Japan borrow from Chinese culture while preserving their own political structures, beliefs, and identities?',
      R({
        vocabCheck: [
          'Define the Three Kingdoms and explain how Silla unified the Korean Peninsula.',
          'Describe the Goryeo and Joseon dynasties and name one achievement of each.',
          'Explain who King Sejong was and why he created Hangul.',
          'Define Shinto, Buddhism in Japan, and the Heian Period.',
          'Explain the role of the emperor (ceremonial), shogun, daimyo, and samurai, and define bushido.',
          'Describe how the Tokugawa Shogunate limited foreign trade.'
        ],
        checkUnderstanding: [
          'How did Korea and Japan each borrow from Chinese culture while keeping their own identity?',
          'How did Shinto and Buddhism mix in Japan, and what did the Heian court value?',
          'How did feudalism and the Tokugawa Shogunate bring order to Japan?'
        ],
        discussion: [
          'Evaluate this statement: "Korea and Japan preserved their own identity mainly by limiting Chinese influence." Use evidence from at least two sections.'
        ]
      }),
      [
        S(
          'Ancient & Medieval Korea: Three Kingdoms to Joseon',
          [
            'The Three Kingdoms—Goguryeo, Baekje, and Silla—fought for control of the Korean Peninsula from about the 1st century BCE; Silla won with Tang Chinese help and unified Korea in 668 CE.',
            'The Goryeo Dynasty (918–1392 CE) adopted Buddhism and Chinese systems of government and produced fine celadon pottery and the Tripitaka Koreana.',
            'The Joseon Dynasty (1392–1910 CE) was founded by Yi Seong-gye; it made Confucianism the state belief and invited Chinese learning.',
            'King Sejong (r. 1418–1450) created Hangul, a native Korean alphabet, so that ordinary people could read and write more easily.'
          ],
          [
            ['Three Kingdoms (Goguryeo, Baekje, Silla)', 'The three early Korean kingdoms that fought for control of the peninsula; Silla unified Korea in 668 CE with Tang Chinese help.'],
            ['Goryeo Dynasty', 'The Korean dynasty (918–1392 CE) that adopted Buddhism and Chinese government models and produced celadon pottery and the Tripitaka Koreana.'],
            ['Joseon Dynasty', 'The Korean dynasty (1392–1910 CE), founded by Yi Seong-gye, that made Confucianism the state belief and ruled from Hanyang (Seoul).'],
            ['King Sejong', 'The Joseon king (r. 1418–1450) who created Hangul so that ordinary Koreans could read and write easily.'],
            ['Hangul', 'The Korean alphabet created under King Sejong and proclaimed in 1446, designed so that common people could learn to read and write.']
          ],
          ['hist-g9-u4-korea-japan-map', 'hist-g9-u4-hangul-kana-strip'],
          [
            P(
              'King Sejong\'s Hunminjeongeum Preface (1446)',
              'King Sejong of Joseon',
              '1446 CE · Joseon Korea',
              'The sounds of our language are different from those of Chinese, and do not fit the Chinese characters. Therefore, even people who wish to express themselves cannot easily do so. Moved by this, I have created twenty-eight new letters, so that every person may easily learn them and use them every day, making their lives more convenient.',
              'Why did King Sejong create Hangul, and whom did he want to help? What does this show about his goals for Joseon society?'
            )
          ]
        ),
        S(
          'Early Japan: Shinto, Nara & Heian Court Culture',
          [
            'Japan is an archipelago of four main islands off the coast of East Asia, separated from Korea and China by sea.',
            'Shinto, the native religion of Japan, honors kami (spirits) in nature and ancestors; the sun goddess Amaterasu is honored as the imperial ancestor.',
            'Buddhism came to Japan from Korea and China in the 6th century and blended with Shinto, while Japan also borrowed Chinese writing, law, and city planning.',
            'During the Heian Period (794–1185 CE), the imperial court at Heian (Kyoto) produced refined art, poetry, and literature, including Murasaki Shikibu\'s The Tale of Genji.'
          ],
          [
            ['archipelago', 'A group of islands; Japan is an archipelago of four main islands and many smaller ones off the coast of East Asia.'],
            ['Shinto', 'The native religion of Japan that honors kami (spirits) in nature and ancestors and emphasizes purity and ritual.'],
            ['Buddhism in Japan', 'The form of Buddhism that came to Japan from Korea and China in the 6th century and blended with Shinto and Japanese traditions.'],
            ['Heian Period', 'The period of Japanese history (794–1185 CE) when the imperial court at Heian (Kyoto) produced refined art, poetry, and court literature.'],
            ['Murasaki Shikibu', 'A Heian court lady and author of The Tale of Genji, often called the world\'s first novel.']
          ],
          [],
          [
            P(
              'Murasaki Shikibu\'s The Tale of Genji (excerpt)',
              'Murasaki Shikibu',
              'c. 1010 CE · Heian Japan',
              'The rooms were arranged with care: screens painted with scenes of the seasons, fans and writing paper chosen for their colors, and incense that drifted through the hall. The ladies spoke of the moon, of fading flowers, and of the poems that best matched the moment. Even the paper and brushwork of a letter could reveal a person\'s taste and heart.',
              'What does this passage show about the values and daily life of the Heian court? Why might court ladies write stories like this?'
            )
          ]
        ),
        S(
          'Feudal Japan & the Tokugawa Shogunate',
          [
            'Japanese feudalism organized society into ranks: the emperor was a ceremonial figure, the shogun held real military power, and daimyo lords ruled lands with their samurai warriors.',
            'Samurai followed bushido, a code of loyalty, honor, courage, and respect for their daimyo.',
            'The Tokugawa Shogunate (1603–1868) united Japan under one strong shogun family, with its capital at Edo (Tokyo).',
            'Tokugawa rulers limited foreign contact and controlled trade; Japan closed most ports to Europeans while trade with China and the Dutch continued at Nagasaki.'
          ],
          [
            ['feudalism', 'A system of rule in which lords hold land and warriors serve them in exchange for land and protection; in Japan, daimyo relied on samurai.'],
            ['emperor (ceremonial)', 'The Japanese emperor, honored as a sacred symbol of Japan but holding little real political power during the shogunate.'],
            ['shogun', 'The military leader who held real power in feudal Japan and ruled through a warrior government.'],
            ['daimyo', 'A powerful Japanese lord who controlled land and ruled a domain with the service of samurai.'],
            ['samurai', 'A trained Japanese warrior who served a daimyo and followed the code of bushido.'],
            ['bushido', 'The samurai code of loyalty, honor, courage, and discipline.'],
            ['Tokugawa Shogunate', 'The military government (1603–1868) that united Japan under the Tokugawa family, ruled from Edo, and limited foreign contact.']
          ],
          ['hist-g9-u4-japan-feudal-pyramid'],
          [
            P(
              'Toyotomi Hideyoshi\'s Expulsion of Missionaries (1587)',
              'Toyotomi Hideyoshi',
              '1587 CE · Japan',
              'Having learned that foreign missionaries have come to our country to spread a doctrine different from ours, and that they persuade people to destroy the shrines and temples of Japan, we order them to leave. We do not forbid trade: merchants from foreign lands may continue to come and trade, for our ports remain open to ships carrying goods.',
              'What does Hideyoshi order the missionaries to do, and what does he allow? Why might he want to keep trade open while expelling missionaries?'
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
          'Define Southeast Asia and explain how monsoon winds shaped travel and trade.',
          'Describe rice paddies, the Khmer Empire, and Angkor Wat.',
          'Define Champa rice and explain its effect on farming and population.',
          'Define maritime, the Strait of Malacca, and Srivijaya.',
          'Describe Majapahit, Borobudur, and the Spice Islands.',
          'Explain how kingdoms along the Strait of Malacca controlled sea trade.'
        ],
        checkUnderstanding: [
          'How did monsoon winds, rice farming, and geography shape the mainland kingdoms?',
          'How did the Khmer Empire build and support Angkor Wat?',
          'How did maritime kingdoms such as Srivijaya and Majapahit gain wealth and power from trade?'
        ],
        discussion: [
          'Which factor shaped Southeast Asia more—Indian and Chinese influences or monsoon trade? Use evidence from the chapter.'
        ]
      }),
      [
        S(
          'Geography, Early Farming & Mainland Kingdoms (Khmer, Dai Viet, Champa)',
          [
            'Southeast Asia lies between India and China; monsoon winds blow one direction in summer and the other in winter, making long-distance sea trade possible.',
            'Rice paddies and farming supported large populations and early kingdoms in mainland Southeast Asia.',
            'The Khmer Empire (802–1431 CE) built Angkor Wat, a vast temple to the Hindu god Vishnu, and used barays (huge rainwater tanks) to support farming.',
            'Dai Viet in northern Vietnam and Champa in the south adopted Indian and Chinese ideas in different ways; Champa rice later spread to China and beyond.'
          ],
          [
            ['Southeast Asia', 'The region between India and China that includes the mainland and the island chains of Indonesia, the Philippines, and nearby seas.'],
            ['monsoon winds', 'Seasonal winds that blow in one direction in summer and the opposite direction in winter, allowing sailors to travel across the Indian Ocean and South China Sea.'],
            ['rice paddies', 'Flooded fields where rice is grown; rice farming supported large populations and early kingdoms in Southeast Asia.'],
            ['Khmer Empire', 'The powerful kingdom (802–1431 CE) in mainland Southeast Asia that built Angkor Wat and used large water tanks to support farming.'],
            ['Angkor Wat', 'The great temple complex built by the Khmer Empire in the 1100s, first dedicated to the Hindu god Vishnu and later used by Buddhists.'],
            ['Champa rice', 'A fast-ripening, drought-resistant rice variety grown in Champa (southern Vietnam) that spread to China and allowed more harvests each year.']
          ],
          ['hist-g9-u4-sea-kingdoms-map'],
          [
            P(
              'Zhou Daguan\'s Customs of Cambodia (1296)',
              'Zhou Daguan, Chinese envoy',
              '1296 CE · Angkor, Khmer Empire',
              'The king holds court beneath towers of gold and stone. In the markets, women sit before stalls selling silk, salt, fish, and rice; they are the ones who buy and sell, for trade is chiefly in their hands. The people bathe often and dress simply, and they honor the Buddhist monks and the spirits of the land.',
              'What does Zhou Daguan describe in the markets and at court? What does his account show about Khmer society and religion?'
            )
          ]
        ),
        S(
          'Maritime Empires: Srivijaya, Majapahit & Trade (Indonesia & Malay World)',
          [
            'Southeast Asia\'s sea trade depended on the Strait of Malacca, a narrow sea lane between the Malay Peninsula and Sumatra.',
            'The Srivijaya Empire controlled the Malacca Strait and maritime trade from the 7th to the 13th century.',
            'The Majapahit Empire ruled Java and much of the Indonesian islands in the 1300s and 1400s, and the Borobudur temple was built in Java by an earlier dynasty.',
            'The Spice Islands (Maluku) produced cloves and nutmeg, and sailors from the Malay world carried these valuable goods across the Indian Ocean.'
          ],
          [
            ['maritime', 'Having to do with the sea, ships, and sea trade; Southeast Asian kingdoms that depended on sea trade are called maritime states.'],
            ['Strait of Malacca', 'The narrow sea passage between the Malay Peninsula and Sumatra that linked the Indian Ocean with the South China Sea.'],
            ['Srivijaya', 'The maritime empire (c. 682–1100 CE) that controlled the Strait of Malacca and sea trade from its base at Palembang on Sumatra.'],
            ['Majapahit', 'The Javanese empire (1293–1527 CE) that ruled Java and much of the Indonesian archipelago through trade and naval power.'],
            ['Borobudur', 'A huge Buddhist temple built in central Java in the 9th century, one of the largest Buddhist monuments in the world.'],
            ['Spice Islands', 'The Maluku Islands in eastern Indonesia, famous for cloves and nutmeg that were traded across Asia and later to Europe.']
          ],
          [],
          [
            P(
              'Srivijaya Maritime Trade Inscription',
              'Srivijaya rulers (Kedukan Bukit tradition)',
              'c. 682 CE · Palembang, Sumatra',
              'On the seventh day of the month, the king of Srivijaya set out with a fleet of many ships. He conquered and brought the region under his rule, and he ordered that ships passing through these waters should come to the harbor and offer tribute. By this the kingdom grew great and prospered, and the sea lanes lay under its protection.',
              'What does the inscription say the king did, and what did he demand from passing ships? What does this show about Srivijaya\'s control of sea trade?'
            )
          ]
        )
      ]
    )
  ]
};
