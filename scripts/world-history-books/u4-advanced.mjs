// u4-advanced.mjs — Grade 9 World History [Advanced], Unit 4
// Korea, Japan & Southeast Asia (~500 BCE – ~1750 CE)
// 2 chapters, 5 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 4: Korea, Japan & Southeast Asia',
  summary: 'From the Korean Three Kingdoms and classical Japan to Joseon, Tokugawa Japan, and the maritime kingdoms of Southeast Asia: how these societies borrowed from India and China while building their own states, beliefs, writing, and trade, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Korea & Japan (~500 BCE – ~1750 CE)',
      'How did Korea and Japan borrow from Chinese culture while preserving their own political structures, beliefs, and identities?',
      R({
        vocabCheck: [
          'Define the Three Kingdoms, Goryeo Dynasty, and Joseon Dynasty.',
          'Explain the tributary system and how Korea used it while keeping its own rule.',
          'Describe King Sejong, Hangul, the Hall of Worthies, and the yangban class.',
          'Define celadon pottery, Seokguram Grotto, and the Silhak movement.',
          'Identify Choe Yeong, Yi Seong-gye (King Taejo), and the seonbi scholars.',
          'Explain the Imjin War (1592–1597), the Manchu invasions (1627–1636), and Easterners & Westerners factions.',
          'Describe the rainfall gauge and armillary sphere and explain what they show about Joseon science.',
          'Define archipelago, Jōmon culture, dogū figurines, Shinto, kami, and Amaterasu.',
          'Explain Prince Shotoku, the Taika Reforms, Nara Period, and Heian Period.',
          'Describe the Fujiwara clan, Tendai & Shingon, Pure Land & Zen Buddhism, and syncretism.',
          'Explain feudalism, the shogun, daimyo, samurai, bushido, the Kamakura Shogunate, and bakufu.',
          'Define Toyotomi Hideyoshi, the Battle of Sekigahara, Tokugawa Shogunate, sankin-kotai, sakoku, Edo urbanization, merchant & artisan classes, Hideyoshi\'s 1587 missionary edict, and maritime restrictions.'
        ],
        timelineOrder: [
          'Silla unifies the Korean Peninsula with Tang help (668 CE)',
          'Joseon Dynasty is founded by Yi Seong-gye (1392 CE)',
          'King Sejong creates Hangul (1446 CE)',
          'Tokugawa Shogunate begins after the Battle of Sekigahara (1603 CE)',
          'Joseon and Tokugawa Japan limit most foreign trade (1600s–1700s)',
          'CAUSE/EFFECT: Explain how Chinese models and local needs together shaped Korean and Japanese states and writing systems.'
        ],
        visualAnalysis: [
          'Analyze the Japanese feudal hierarchy diagram. Evaluate how the Tokugawa system used rank, loyalty, and alternate attendance to control daimyo.',
          'Study the Korean Peninsula and Japan map and the cultural borrowing matrix. How did geography and selective borrowing explain differences between Korea, Japan, and Dai Viet?'
        ],
        sourceAnalysis: [
          'Compare King Sejong\'s Hunminjeongeum Preface with Choe Manri\'s memorial opposing Hangul using HIPP. Why did the two Korean elites disagree about the new script?',
          'Compare Toyotomi Hideyoshi\'s 1587 edict with the Tokugawa edicts on national seclusion using HIPP. How did Japanese rulers balance trade with fear of foreign influence?'
        ],
        checkUnderstanding: [
          'Explain how Korea used the tributary system while preserving its own political structures and identity.',
          'Analyze how Japan borrowed from China in religion, writing, and government while keeping its own court culture.',
          'Explain how feudalism, the shogun, and the Tokugawa system changed who held power in Japan.',
          'Evaluate how Joseon science, the Silhak movement, and internal factions shaped Korea by the 1700s.'
        ],
        discussion: [
          'To what extent did Tokugawa sakoku protect Japan rather than weaken it? Use evidence from the chapter.',
          'Evaluate this claim: "Korea modernized its writing to serve the people while Japan kept Chinese characters for the elite." Use evidence about Hangul, kana, and the yangban.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using King Sejong\'s Hunminjeongeum Preface, Choe Manri\'s memorial opposing Hangul, Murasaki Shikibu\'s The Tale of Genji, and Toyotomi Hideyoshi\'s 1587 edict, write a short document-based essay that explains how Korea and Japan borrowed from Chinese culture while preserving their own identities. State a thesis, cite at least two documents, and explain the HIPP of one document.'
      }),
      [
        S(
          'Ancient & Medieval Korea: Three Kingdoms to Joseon',
          [
            'The Three Kingdoms—Goguryeo, Baekje, and Silla—borrowed Chinese writing, Buddhism, and government while fighting Tang China; Silla unified the peninsula in 668 CE and expelled Tang forces in 676 CE.',
            'Goryeo (918–1392 CE) adopted Buddhism and Chinese-style exams, produced celadon pottery and the Tripitaka Koreana, and relied on military leaders such as Choe Yeong, who resisted invasions before Yi Seong-gye turned his army back and founded Joseon.',
            'Joseon (1392–1910 CE) made Neo-Confucianism the state ideology, built a centralized bureaucracy with the yangban class and seonbi scholars, and created Hangul with the Hall of Worthies in 1446.',
            'King Sejong (r. 1418–1450) also promoted science with the rainfall gauge and armillary sphere and improved movable type printing.',
            'Joseon faced the Imjin War (1592–1597), the Manchu invasions (1627–1636), and court factions (Easterners & Westerners); the Silhak movement later pushed practical reform and study of the real world.'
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
            ['Hall of Worthies', 'The royal academy in Joseon where scholars worked on projects such as Hangul under King Sejong.'],
            ['Choe Yeong', 'A Goryeo general who led armies against foreign invasions and clashed with Yi Seong-gye over the plan to invade Liaodong.'],
            ['seonbi', 'Confucian scholars in Joseon who studied the classics and were expected to serve with integrity and moral courage.'],
            ['Imjin War (1592–1597)', 'The war caused by Japan\'s invasions of Korea under Toyotomi Hideyoshi; Korean armies and naval forces, with Chinese help, pushed Japan out.'],
            ['Manchu invasions (1627–1636)', 'Two invasions of Joseon Korea by the Manchu Qing; Joseon was forced to become a Qing tributary state.'],
            ['Silhak movement', 'A late Joseon intellectual movement that stressed practical learning, science, and reform of society and government.'],
            ['rainfall gauge / armillary sphere', 'Scientific instruments promoted under King Sejong: a rain gauge measured rainfall, and an armillary sphere modeled the movement of the sun and stars.'],
            ['Easterners & Westerners factions', 'Rival political groups of Joseon officials whose struggles weakened the central government in the 1500s and 1600s.']
          ],
          ['hist-g9-u4-korea-japan-map', 'hist-g9-u4-hangul-kana-strip', 'hist-g9-u4-cultural-borrowing'],
          [
            P(
              'King Sejong\'s Hunminjeongeum Preface (1446)',
              'King Sejong of Joseon',
              '1446 CE · Joseon Korea',
              'The sounds of our language are different from those of Chinese, and do not fit the Chinese characters. Therefore, even people who wish to express themselves cannot easily do so. Moved by this, I have created twenty-eight new letters, so that every person may easily learn them and use them every day, making their lives more convenient.',
              'Using HIPP, analyze the preface. How does King Sejong justify Hangul, and what does his purpose reveal about Joseon kingship?',
              {
                hipp: hipp(
                  'Joseon Korea, 1446, when government and elites wrote in classical Chinese while ordinary people spoke Korean but had no simple script.',
                  'Joseon officials, scholars, and the Korean people, especially commoners who could not read Chinese.',
                  'To explain why the king created Hangul and persuade readers that the new alphabet would help ordinary people.',
                  'A royal reformer\'s view: King Sejong presents writing reform as a humane act of care for common people and as a royal gift.'
                )
              }
            ),
            P(
              'Choe Manri\'s Memorial Opposing Hangul (1444)',
              'Choe Manri, Joseon official',
              '1444 CE · Joseon Korea',
              'Your Majesty has created new letters for the common people. But our people have long used Chinese writing, and the customs of the sages should not be changed. The new script is like adding useless work; it confuses learning and lowers respect for the classics.',
              'Using HIPP, analyze Choe Manri\'s argument. Why did some Joseon officials oppose Hangul, and how does their view compare with King Sejong\'s?',
              {
                hipp: hipp(
                  'Joseon Korea, 1444, when King Sejong had just unveiled the new alphabet and Confucian court officials debated it.',
                  'King Sejong and the Joseon court hierarchy.',
                  'To argue against Hangul and defend classical Chinese learning and the status of scholar-officials.',
                  'A conservative yangban scholar\'s view: it treats Chinese writing as a sacred link to the sages and sees Hangul as a threat to learning and hierarchy.'
                )
              }
            )
          ]
        ),
        S(
          'Early Japan: Shinto, Nara & Heian Court Culture',
          [
            'Jōmon hunter-gatherers made cord-marked pottery and dogū figurines; later Yayoi farmers introduced wet-rice farming, and early clans worshipped kami, including the sun goddess Amaterasu.',
            'Prince Shotoku (r. 593–622) promoted Buddhism and a Chinese-style constitution; the Taika Reforms (645) strengthened imperial rule, and Nara (710–794) became a permanent capital modeled on Chang\'an.',
            'The Nara Period built great temples such as Tōdaiji; Buddhism served as a state protector, while Tendai and Shingon schools offered complex rituals and appealed to elites.',
            'During the Heian Period (794–1185), the Fujiwara clan ruled through regency and marriage; the court blended Shinto and Buddhist ideas (syncretism), and Pure Land Buddhism spread among ordinary people.',
            'Heian noblewomen played a central literary role: Murasaki Shikibu wrote The Tale of Genji and Sei Shōnagon wrote The Pillow Book, while Zen Buddhism later grew among warriors.'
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
            ['The Tale of Genji', 'The Heian-period novel by Murasaki Shikibu about love and court life, often called the world\'s first novel.'],
            ['dogū figurines', 'Small clay figures made in Jōmon Japan, often with large eyes and patterned bodies, probably used in rituals.'],
            ['Prince Shotoku', 'A Japanese prince (r. 593–622) who promoted Buddhism and Chinese-style government and was later honored as a model ruler.'],
            ['Nara Period', 'The period (710–794) when Japan built its first permanent capital at Nara and great Buddhist temples such as Tōdaiji.'],
            ['Fujiwara clan', 'A powerful noble family that controlled the Heian court through regency and marriage ties to the imperial family.'],
            ['Tendai & Shingon', 'Two Buddhist schools of the Nara and Heian periods that emphasized complex rituals, sacred texts, and esoteric learning.'],
            ['Pure Land & Zen Buddhism', 'Two later Japanese Buddhist traditions: Pure Land stressed faith and rebirth in a paradise, while Zen stressed meditation and discipline and attracted warriors.'],
            ['syncretism', 'The blending of different religious or cultural traditions, such as Shinto and Buddhism in Japan.'],
            ['noblewomen\'s literary role', 'The leading role of Heian court women as writers of kana poetry, diaries, and novels such as The Tale of Genji.']
          ],
          ['hist-g9-u4-timeline'],
          [
            P(
              'Murasaki Shikibu\'s The Tale of Genji (excerpt)',
              'Murasaki Shikibu',
              'c. 1010 CE · Heian Japan',
              'The rooms were arranged with care: screens painted with scenes of the seasons, fans and writing paper chosen for their colors, and incense that drifted through the hall. The ladies spoke of the moon, of fading flowers, and of the poems that best matched the moment. Even the paper and brushwork of a letter could reveal a person\'s taste and heart.',
              'Using HIPP, analyze The Tale of Genji as evidence for Heian court life. What does it reveal about gender, taste, and aesthetics at court?',
              {
                hipp: hipp(
                  'Heian Japan, early 11th century, when court nobles and Fujiwara relatives lived around an aesthetic, poetic culture in the capital Heian (Kyoto).',
                  'Heian court ladies and nobles who read and circulated hand-copied tales.',
                  'To entertain and portray court life, emotion, and relationships with sensitivity and wit.',
                  'A court noblewoman\'s perspective: it values status, emotion, taste, and observation, and shows the court world through women\'s eyes.'
                )
              }
            ),
            P(
              'Kojiki — The Age of the Gods',
              'O no Yasumaro (compiled for Empress Genmei)',
              '712 CE · Nara Japan',
              'When Izanagi washed his face after returning from the land of the dead, there were born from his left eye the sun goddess Amaterasu, from his right eye the moon god, and from his nose the storm god Susanoo. Amaterasu shone brightly and was sent to rule the plain of heaven, and her descendants came to rule Japan.',
              'Using HIPP, analyze the Kojiki myth. How does it connect Shinto beliefs, the kami, and the authority of the Japanese imperial family?',
              {
                hipp: hipp(
                  'Early Nara Japan, 712 CE, when the Yamato court sought to legitimize imperial rule and unify clan traditions.',
                  'The imperial court, clan leaders, and literate officials.',
                  'To record the myths and lineages that connect the imperial family to Amaterasu and the gods.',
                  'A court-compiled view: it presents the Yamato line as divinely descended and places Japanese kami at the center of the story.'
                )
              }
            )
          ]
        ),
        S(
          'Feudal Japan & the Tokugawa Shogunate',
          [
            'Feudalism in Japan rested on land and loyalty: daimyo exchanged income and land for samurai service, samurai followed bushido, and the emperor remained a ceremonial symbol while the shogun held power.',
            'The Kamakura Shogunate (1192–1333) created the bakufu and warrior rule; the Mongol invasions of 1274 and 1281 were repelled with help from storms, and later the Ashikaga shogunate and Sengoku wars broke Japan into rival domains.',
            'Toyotomi Hideyoshi reunified Japan in 1590, issued his 1587 missionary edict, and invaded Korea in 1592; Tokugawa Ieyasu then won the Battle of Sekigahara in 1600 and founded the Tokugawa Shogunate in 1603.',
            'The Tokugawa controlled daimyo through sankin-kotai (alternate attendance), which required lords to spend alternate years in Edo, and they ranked society on neo-Confucian ideals.',
            'The shogunate used maritime restrictions and the sakoku policy to limit foreign trade and religion, while Edo urbanization and peaceful growth raised the wealth of merchant & artisan classes.'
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
            ['Edo Period', 'The era of Tokugawa rule (1603–1868) when Japan was governed from Edo (Tokyo) and enjoyed long peace and urban growth.'],
            ['Battle of Sekigahara', 'The decisive battle in 1600 where Tokugawa Ieyasu defeated his rivals and gained control of Japan.'],
            ['sankin-kotai (alternate attendance)', 'The Tokugawa rule requiring daimyo to spend alternate years in Edo and leave family members there, keeping them under control.'],
            ['merchant & artisan classes', 'Townspeople who produced crafts and handled trade; officially ranked below samurai and farmers, they grew wealthy in Edo towns.'],
            ['Edo urbanization', 'The rapid growth of Edo (Tokyo) into one of the world\'s largest cities during the Tokugawa period.'],
            ['Hideyoshi\'s 1587 missionary edict', 'Toyotomi Hideyoshi\'s order expelling Christian missionaries while allowing foreign merchants to keep trading.'],
            ['maritime restrictions', 'Tokugawa limits on overseas trade and travel, including bans on Japanese ships leaving the country and strict control of foreign ships at Nagasaki.']
          ],
          ['hist-g9-u4-japan-feudal-pyramid'],
          [
            P(
              'Toyotomi Hideyoshi\'s Expulsion of Missionaries (1587)',
              'Toyotomi Hideyoshi',
              '1587 CE · Japan',
              'Having learned that foreign missionaries have come to our country to spread a doctrine different from ours, and that they persuade people to destroy the shrines and temples of Japan, we order them to leave. We do not forbid trade: merchants from foreign lands may continue to come and trade, for our ports remain open to ships carrying goods.',
              'Using HIPP, analyze Hideyoshi\'s edict. How does it balance control over foreign ideas with the benefits of foreign trade?',
              {
                hipp: hipp(
                  'Japan, 1587, just after Toyotomi Hideyoshi had unified the country and before his invasion of Korea (1592).',
                  'Jesuit missionaries, Japanese Christians, and local officials charged with enforcing the order.',
                  'To expel missionaries while keeping foreign trade open and showing the new ruler as master of Japan.',
                  'A military ruler\'s view: it treats foreign religion as a danger to loyalty and order but foreign goods as useful to the state.'
                )
              }
            ),
            P(
              'Tokugawa Edicts on National Seclusion (1635)',
              'Tokugawa Shogunate',
              '1635 CE · Edo, Tokugawa Japan',
              'No Japanese ship may sail to foreign countries. No Japanese subject may travel abroad, and anyone who returns from abroad shall be put to death. Portuguese ships and missionaries are forbidden to enter our ports. Trade with Chinese and Dutch merchants at Nagasaki may continue under the supervision of our officials.',
              'Using HIPP, analyze the seclusion edicts. How do they compare with Hideyoshi\'s 1587 edict in purpose and method?',
              {
                hipp: hipp(
                  'Tokugawa Japan, 1635, after decades of growing shogunate control and fear of Christian and European influence.',
                  'Japanese subjects, port officials, and foreign traders at Nagasaki.',
                  'To stop Japanese travel abroad and limit European contact so that the shogunate could control trade and loyalty.',
                  'A shogunate view: it presents isolation as security and order, but keeps regulated trade for shogunate profit and control.'
                )
              }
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
          'Define Southeast Asia, monsoon winds, and mainland vs. island SE Asia.',
          'Describe rice paddies, barays (rainwater tanks), and slash-and-burn agriculture.',
          'Define Non Nok Tha (early bronze), terraced farming, and early farming in Southeast Asia.',
          'Explain the Khmer Empire, Angkor Wat, Suryavarman II, and Theravada Buddhism.',
          'Define Dai Viet, Champa, Champa rice, and selective adaptation.',
          'Describe the Sukhothai Kingdom, regional syncretism, and women\'s higher status vs. Confucianism.',
          'Define maritime, the Strait of Malacca, Srivijaya, and thalassocracy.',
          'Explain Indian Ocean trade, Austronesian navigation, Malay sailors, and the Malay lingua franca.',
          'Describe the Malacca Sultanate, Islamic trade conversion, and Sufism.',
          'Define Majapahit, Java, and Borobudur.',
          'Explain Hindu-Buddhist court culture, tributary naval control, and the Spice Islands.',
          'Describe batik & musical traditions (dan bau, rammana) and how maritime trade shaped island culture.'
        ],
        timelineOrder: [
          'Non Nok Tha farming and bronze working appear in mainland Southeast Asia (c. 2000–1000 BCE)',
          'Srivijaya controls the Strait of Malacca (c. 682–1100 CE)',
          'Suryavarman II builds Angkor Wat (c. 1113–1150 CE)',
          'Majapahit Empire rules Java and the archipelago (c. 1293–1527 CE)',
          'Malacca Sultanate controls the Strait of Malacca until the Portuguese conquest (c. 1400–1511 CE)',
          'CAUSE/EFFECT: Explain how monsoon winds, the Strait of Malacca, and Indian and Chinese influences together shaped Southeast Asian kingdoms.'
        ],
        visualAnalysis: [
          'Analyze the Southeast Asian kingdoms map and the Strait of Malacca choke-point map. Explain how geography gave Srivijaya and Malacca power.',
          'Study the monuments diagram. Compare how Seokguram Grotto, Angkor Wat, and Borobudur show Indian and local religious influences.'
        ],
        sourceAnalysis: [
          'Compare Zhou Daguan\'s Customs of Cambodia with the Ramkhamhaeng Inscription using HIPP. How do a foreign eyewitness and a royal inscription describe mainland Southeast Asian society differently?',
          'Compare the Srivijaya maritime inscription with Ma Huan\'s account of Malacca using HIPP. How does each source present control of the Strait of Malacca?'
        ],
        checkUnderstanding: [
          'Explain how monsoon winds, rice farming, and geography shaped mainland Southeast Asian kingdoms.',
          'Analyze how the Khmer, Dai Viet, and Champa kingdoms adapted Indian and Chinese influences.',
          'Explain how Srivijaya, Malacca, and Majapahit used sea power and trade to build states.',
          'Evaluate how Islam, Sufism, and Indian Ocean trade changed the Malay world by 1500.'
        ],
        discussion: [
          'To what extent was the Strait of Malacca the most important geographic feature in Southeast Asian history? Use evidence from the chapter.',
          'Evaluate this claim: "Southeast Asian kingdoms were shaped more by trade than by religion." Use evidence about Hinduism, Buddhism, and Islam.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Zhou Daguan\'s Customs of Cambodia, the Ramkhamhaeng Inscription, the Srivijaya maritime inscription, and Ma Huan\'s account of Malacca, write a short document-based essay that explains how monsoon winds, external influences, and maritime trade shaped Southeast Asia\'s kingdoms. State a thesis, cite at least two documents, and explain the HIPP of one document.'
      }),
      [
        S(
          'Geography, Early Farming & Mainland Kingdoms (Khmer, Dai Viet, Champa)',
          [
            'Southeast Asia is divided into mainland and island regions; Non Nok Tha in northeast Thailand is an early farming and bronze-working site (c. 2000 BCE), and farmers used slash-and-burn and later terraced farming and rice paddies.',
            'Indian and Chinese influences arrived through trade and monks; rulers used Hindu-Buddhist ideas to claim divine kingship, Theravada Buddhism became dominant on the mainland, and regional syncretism blended local spirits with imported faiths.',
            'The Khmer Empire (802–1431 CE) was founded by Jayavarman II; Suryavarman II built Angkor Wat in the 1100s, and barays stored rainwater for farming that supported one of the world\'s largest premodern cities.',
            'Dai Viet gained independence from China in the 900s and blended Confucian government with Buddhism, while Champa on the south coast was Hindu and Malay-influenced and grew Champa rice.',
            'Southeast Asian societies generally gave women higher status than Confucian China did; the Sukhothai Kingdom (c. 1238–1438) built a Thai state based on Theravada Buddhism and trade.'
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
            ['Sukhothai Kingdom', 'An early Thai kingdom in mainland Southeast Asia (c. 1238–1438) known for Theravada Buddhism and trade.'],
            ['Non Nok Tha (early bronze)', 'An archaeological site in northeast Thailand with early farming remains and bronze objects, showing that mainland Southeast Asia had early metalworking.'],
            ['slash-and-burn agriculture', 'A farming method in which farmers clear forest by burning and grow crops for a few years before moving on; still used in parts of Southeast Asia.'],
            ['terraced farming', 'Cutting stepped fields into hillsides to grow rice on slopes and hold water, common in the highlands of Southeast Asia.'],
            ['Theravada Buddhism', 'The branch of Buddhism common in Sri Lanka and mainland Southeast Asia that emphasizes the Buddha\'s teachings and monastic life.'],
            ['Suryavarman II', 'The Khmer king (r. 1113–1150) who built Angkor Wat as a Hindu temple to Vishnu.'],
            ['women\'s higher status vs. Confucianism', 'Southeast Asian societies generally allowed women to own property, trade, and hold influence in ways more restricted in Confucian China.'],
            ['regional syncretism', 'The blending of Indian, Chinese, and local religious and cultural traditions in each Southeast Asian kingdom.']
          ],
          ['hist-g9-u4-sea-kingdoms-map', 'hist-g9-u4-monuments-diagram'],
          [
            P(
              'Zhou Daguan\'s Customs of Cambodia (1296)',
              'Zhou Daguan, Chinese envoy',
              '1296 CE · Angkor, Khmer Empire',
              'The king holds court beneath towers of gold and stone. In the markets, women sit before stalls selling silk, salt, fish, and rice; they are the ones who buy and sell, for trade is chiefly in their hands. The people bathe often and dress simply, and they honor the Buddhist monks and the spirits of the land.',
              'Using HIPP, analyze Zhou Daguan\'s account. What are its strengths and limits as evidence for Khmer society and the status of women?',
              {
                hipp: hipp(
                  'Angkor, Cambodia, 1296–1297, when Zhou Daguan served as a Chinese envoy of the Yuan Dynasty at the Khmer court.',
                  'Chinese officials and readers interested in the lands of the south.',
                  'To record customs, markets, religion, and the royal court for a Chinese audience.',
                  'A foreign Chinese observer\'s view: it is an eyewitness account, but it judges Khmer customs by Chinese norms and focuses on what seems unusual.'
                )
              }
            ),
            P(
              'Ramkhamhaeng Inscription (Sukhothai)',
              'King Ramkhamhaeng of Sukhothai',
              'c. 1292 CE · Sukhothai',
              'In the time of King Ramkhamhaeng, the land of Sukhothai is free. The king provides rice and fish for the people. He has set a bell at the gate: if any subject has a grievance, he rings the bell and the king comes to hear him. The people trade in silver, gold, and goods without hindrance, and they honor the Buddhist monks.',
              'Using HIPP, analyze the inscription. How does it present the king and his rule, and how does that compare with Zhou Daguan\'s account?',
              {
                hipp: hipp(
                  'Sukhothai kingdom, c. 1292 CE, a rising Thai state on the mainland trading with the Khmer and Chinese worlds.',
                  'Sukhothai subjects, monks, visiting merchants, and neighboring rulers.',
                  'To praise the king as a just ruler, advertise Sukhothai as a free-trade center, and record the king\'s Buddhist and territorial achievements.',
                  'A royal view: it presents the king as father of his people and Sukhothai as prosperous and free, to build loyalty and attract trade.'
                )
              }
            )
          ]
        ),
        S(
          'Maritime Empires: Srivijaya, Majapahit & Trade (Indonesia & Malay World)',
          [
            'Austronesian navigators used monsoon winds, outrigger canoes, and star paths to cross the Indian Ocean, and Malay sailors carried goods between India, the Malay world, and China using the Malay lingua franca.',
            'Srivijaya (c. 682–1100 CE) was a thalassocracy that controlled the Strait of Malacca through naval power and tributary control over passing ships and supported Buddhist learning at Palembang.',
            'Sailendra kings built Borobudur in Java in the 9th century; Hindu-Buddhist court culture flourished at Angkor, at Palembang, and later at Majapahit (1293–1527), which ruled Java and much of the archipelago.',
            'The Malacca Sultanate (c. 1400–1511) grew rich on Indian Ocean trade at the Strait of Malacca, and Islamic trade conversion spread the faith through merchants and Sufi teachers.',
            'Local culture blended with Indian and Islamic influences: batik and musical traditions (dan bau, rammana) and the Spice Islands\' clove and nutmeg trade linked the region to the wider world.'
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
            ['Malay sailors', 'Seafarers from the Malay Peninsula and nearby islands who carried goods across the Indian Ocean and South China Sea.'],
            ['Austronesian navigation', 'The seafaring skills of Austronesian-speaking peoples, including outrigger canoes, star paths, and reading monsoon winds to cross open oceans.'],
            ['thalassocracy', 'A state whose power rests mainly on control of the sea and sea trade, such as Srivijaya.'],
            ['Islamic trade conversion', 'The spread of Islam in Southeast Asia through Muslim merchants and Sufi teachers, who won converts among rulers and traders.'],
            ['batik & musical traditions (dan bau, rammana)', 'Southeast Asian textile and music traditions with local and Indian roots; batik uses wax-resist dyeing, and instruments such as the dan bau and rammana spread through the region.'],
            ['tributary naval control', 'Srivijaya\'s system of demanding tribute and obedience from passing ships and nearby ports through its fleet.'],
            ['Malay lingua franca', 'Malay became the common trade language of the Strait of Malacca and the wider Southeast Asian seas.']
          ],
          ['hist-g9-u4-malacca-choke-point'],
          [
            P(
              'Srivijaya Maritime Trade Inscription',
              'Srivijaya rulers (Kedukan Bukit tradition)',
              'c. 682 CE · Palembang, Sumatra',
              'On the seventh day of the month, the king of Srivijaya set out with a fleet of many ships. He conquered and brought the region under his rule, and he ordered that ships passing through these waters should come to the harbor and offer tribute. By this the kingdom grew great and prospered, and the sea lanes lay under its protection.',
              'Using HIPP, analyze the inscription. How does it justify Srivijaya\'s control of the Strait of Malacca?',
              {
                hipp: hipp(
                  'Srivijaya, c. 682 CE, when the kingdom was expanding its control over the Strait of Malacca and nearby ports.',
                  'Srivijaya\'s elites, subjects, neighboring rulers, and traders.',
                  'To record a royal expedition, claim the king\'s success, and warn that the sea lanes belong to Srivijaya.',
                  'A royal view: it presents control of the strait as legitimate protection and a sign of divine favor.'
                )
              }
            ),
            P(
              'Ma Huan\'s Account of Malacca (c. 1433)',
              'Ma Huan, Ming Chinese interpreter',
              'c. 1433 CE · Malacca Sultanate',
              'In the city of Malacca live Chinese, Javanese, and merchants from many lands. The harbor is full of ships, and the people bring bark, tin, spices, and sandalwood to trade. The rulers of the city have built warehouses and a stockade, and they keep the sea lanes safe for merchants.',
              'Using HIPP, analyze Ma Huan\'s account. How does a Ming official describe Malacca\'s role in the Strait of Malacca trade?',
              {
                hipp: hipp(
                  'Malacca Sultanate, c. 1433, during the Ming treasure voyages when Malacca was a major entrepôt on the Strait of Malacca.',
                  'Ming court officials and Chinese readers who wanted to know about overseas countries.',
                  'To describe Malacca\'s people, trade goods, and customs and to show why it mattered to Ming trade.',
                  'A Ming Muslim Chinese interpreter\'s view: it is informative and sympathetic to Muslim Malacca, but sees it through the eyes of an official from the powerful Ming state.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
