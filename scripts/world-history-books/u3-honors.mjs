// u3-honors.mjs — Grade 9 World History [Honors], Unit 3
// East Asia — China (~1600 BCE – ~1750 CE)
// 3 chapters, 8 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: East Asia — China',
  summary: 'From the Shang dynasty to the early Qing: how dynasties, philosophies, technology, and global trade shaped Chinese civilization and connected it to the wider world, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Classical China — Early Dynasties & Philosophies (~1600 BCE – ~220 CE)',
      'How did early Chinese dynasties and philosophies balance order, tradition, and state power?',
      R({
        vocabCheck: [
          'Define the Shang and Zhou dynasties and explain the Mandate of Heaven.',
          'Explain the dynastic cycle, and describe how oracle bones were used.',
          'Define bronze casting, Western & Eastern Zhou, and the Warring States Period.',
          'Compare Confucianism, Daoism, and Legalism, and define filial piety.',
          'Identify the Analects, Laozi (Dao De Jing), and the Five Relationships.',
          'Describe Qin Shi Huangdi, the Great Wall, and standardization.',
          'Define the Han Dynasty, the Silk Road, the civil service exam, and Emperor Wudi.'
        ],
        timelineOrder: [
          'Shang dynasty rules the Yellow River valley (c. 1600–1046 BCE)',
          'Zhou overthrow the Shang and claim the Mandate of Heaven (c. 1046 BCE)',
          'Warring States Period ends with Qin unification (221 BCE)',
          'Han Dynasty opens the Silk Road (c. 130 BCE)'
        ],
        visualAnalysis: [
          'Analyze the dynastic cycle flowchart. Explain how each stage shows the rise and fall of a dynasty, and give one example from the chapter.'
        ],
        checkUnderstanding: [
          'How did the Mandate of Heaven and the dynastic cycle shape political legitimacy in early China?',
          'How did Confucianism, Daoism, and Legalism each propose to create order, and how did they differ on human nature and state power?',
          'How did Qin standardization and Han institutions build a lasting imperial system?'
        ],
        discussion: [
          'Evaluate this statement: "The Qin dynasty was cruel but necessary." Use evidence from standardization, roads, walls, and law.',
          'Compare how Confucianism and Legalism would treat a ruler who failed to keep order.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO Chinese philosophies—Confucianism and Legalism—differed on how a ruler should keep order. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Shang & Zhou: Early Dynasties & the Mandate of Heaven',
          [
            'The Shang Dynasty (c. 1600–1046 BCE) ruled the Yellow River valley and left the earliest Chinese writing on oracle bones used to question ancestors and gods.',
            'Shang and early Zhou elites used bronze casting to make ritual vessels and weapons, showing both advanced craft and royal power.',
            'The Zhou Dynasty (c. 1046–256 BCE) overthrew the Shang and claimed the Mandate of Heaven, the idea that heaven grants rule to a just and effective king.',
            'The Mandate of Heaven created the dynastic cycle: a dynasty rises, rules well, declines through corruption and disaster, loses heaven\'s favor, and is replaced.',
            'The Western Zhou ruled from Hao until 771 BCE, and the Eastern Zhou ruled from Luoyang; the later Warring States Period (c. 475–221 BCE) saw rival states fight for dominance.'
          ],
          [
            ['Shang Dynasty', 'The first historically documented Chinese dynasty (c. 1600–1046 BCE), known for bronze casting, oracle bones, and capital cities in the Yellow River valley.'],
            ['Zhou Dynasty', 'The dynasty (c. 1046–256 BCE) that overthrew the Shang and ruled through the Mandate of Heaven and feudal lords.'],
            ['Mandate of Heaven', 'The Chinese belief that a ruler holds power only with the approval of heaven; poor rule, disaster, or disorder could justify rebellion.'],
            ['dynastic cycle', 'The pattern in Chinese history in which a dynasty rises, rules well, declines through corruption and disorder, loses the Mandate of Heaven, and is replaced.'],
            ['oracle bones', 'Cattle shoulder blades or turtle shells heated to crack as a way to ask ancestors and gods about the future; their inscriptions are the earliest surviving Chinese writing.'],
            ['bronze casting', 'The technology of pouring molten bronze into molds to make ritual vessels, weapons, and tools; a mark of Shang and Zhou craft and royal power.'],
            ['Western & Eastern Zhou', 'Two periods of Zhou rule: the Western Zhou (c. 1046–771 BCE) with its capital at Hao and the Eastern Zhou (771–256 BCE) after the capital moved east to Luoyang.'],
            ['Warring States Period', 'The era (c. 475–221 BCE) when rival Chinese states fought for dominance, prompting new philosophies and ending with Qin unification.']
          ],
          ['hist-g9-u3-dynastic-cycle'],
          [
            P(
              'Shang Oracle Bone Inscription',
              'Shang royal diviners',
              'c. 1200 BCE · Yin (Anyang), Shang China',
              'On the day gui-chou, the king made a crack and asked: "Will it rain this month?" The crack showed a sign. The king read it and said: "It will rain." Again he asked: "Will the harvest be abundant?" The crack answered: "The ancestors are pleased." The king ordered ten cattle and five sheep to be offered to the royal ancestors.',
              'What does the king ask the oracle bones, and how does the ritual show the link between royal authority, ancestors, and the Mandate of Heaven?'
            )
          ]
        ),
        S(
          'Three Schools of Thought: Confucianism, Daoism & Legalism',
          [
            'Confucianism, based on the teachings of Confucius (c. 551–479 BCE), taught that virtue, ritual, respect for family, and social harmony create a good society.',
            'The Analects collected Confucius\'s sayings, and later thinkers organized society around the Five Relationships, including ruler and subject, father and son, and husband and wife.',
            'Daoism, associated with Laozi and the Dao De Jing, taught that people should live in harmony with the Dao, or "the Way," and avoid forcing or interfering with nature.',
            'Legalism held that strict laws, clear rewards and punishments, and strong state power are needed to keep people orderly.',
            'Filial piety, the duty of children to respect and care for parents and elders, became a core value shared across Chinese society.'
          ],
          [
            ['Confucianism', 'The philosophy based on the teachings of Confucius that emphasizes virtue, ritual, respect for family, and social harmony.'],
            ['Daoism', 'A Chinese philosophy and religion associated with Laozi that teaches people to live in harmony with the Dao, or "the Way," and to avoid forcing things.'],
            ['Legalism', 'A Chinese political philosophy that says strict laws, clear rewards and punishments, and strong state power are needed to keep order.'],
            ['filial piety', 'The duty of children to respect, obey, and care for their parents and elders; a core value in Confucianism.'],
            ['Analects', 'The collection of Confucius\'s sayings and dialogues, compiled by his followers, that became a core text of Chinese education.'],
            ['Laozi (Dao De Jing)', 'Laozi, the semi-legendary founder of Daoism, and the Dao De Jing, the short text attributed to him about the Dao and living in harmony with nature.'],
            ['Five Relationships', 'The Confucian idea that society stays orderly when five key relationships—ruler and subject, father and son, husband and wife, older and younger brother, and friend and friend—are kept in proper respect.']
          ],
          ['hist-g9-u3-philosophies-chart'],
          [
            P(
              'The Analects — On Harmony and Virtue',
              'Confucius (compiled by his followers)',
              'c. 5th–4th century BCE · China',
              'The gentleman seeks harmony, not agreement. He first practices what he teaches and then expects others to follow. If the ruler is upright, the people will be upright; if the ruler is corrupt, no law can make the state strong.',
              'What does Confucius say a ruler and a gentleman should do? How does he expect example and ritual to create order?'
            ),
            P(
              'Daoist and Legalist Views: The Dao De Jing and the Han Feizi',
              'Laozi and Han Feizi (traditional attributions)',
              'c. 5th–3rd century BCE · China',
              'Dao De Jing: "The best ruler is like water: he benefits all things without contending. When the government acts with wu wei, the people become good by themselves." Han Feizi: "Rewards must be certain and punishments clear; then the people will do what is right. A ruler who trusts virtue alone cannot govern."',
              'How does each thinker say a ruler should keep order? Compare the Daoist and Legalist views of human nature and government.'
            )
          ]
        ),
        S(
          'Qin Unification & the Han Golden Age',
          [
            'Qin Shi Huangdi (r. 221–210 BCE) unified China by conquest and standardized writing, weights, measures, coinage, and axle widths across the empire.',
            'The Qin built roads and began the Great Wall to defend China\'s northern frontier against nomadic raids.',
            'The Han Dynasty (206 BCE–220 CE) expanded the empire, promoted Confucianism, and built a merit-based civil service exam to choose officials.',
            'Emperor Wudi (r. 141–87 BCE) expanded Han territory, sent envoys such as Zhang Qian to explore the west, and helped open the Silk Road.',
            'The Silk Road was a network of trade routes linking China to Central Asia, the Middle East, and the Mediterranean, carrying silk, ideas, and faiths.'
          ],
          [
            ['Qin Shi Huangdi', 'The first emperor of a unified China (r. 221–210 BCE), who standardized writing, weights, and laws and began the Great Wall.'],
            ['Great Wall', 'A long fortification wall on China\'s northern frontier, begun under Qin Shi Huangdi and rebuilt and expanded by later dynasties to defend against nomadic raids.'],
            ['Han Dynasty', 'The Chinese dynasty (206 BCE–220 CE) that expanded the empire, created a civil service, and opened the Silk Road; a model of classical Chinese rule.'],
            ['Silk Road', 'The network of land and sea trade routes that linked China to Central Asia, the Middle East, and the Mediterranean, named for the silk that traveled on it.'],
            ['standardization', 'The Qin policy of making weights, measures, coinage, axle widths, and writing uniform across the empire.'],
            ['civil service exam', 'The system of examinations, developed under the Han and later dynasties, used to choose officials based on knowledge of Confucian texts.'],
            ['Emperor Wudi', 'The Han emperor (r. 141–87 BCE) who expanded the empire, promoted Confucianism, and sent envoys such as Zhang Qian to open trade routes.']
          ],
          ['hist-g9-u3-qin-han-map'],
          [
            P(
              'Records of the Grand Historian — On Qin Shi Huangdi',
              'Sima Qian',
              'c. 94 BCE · Han China',
              'The First Emperor united the world and made the laws uniform. He standardized weights and measures and built roads and walls. Yet he taxed the people heavily, burned books, and buried scholars alive. His dynasty fell only a few years after his death.',
              'What does Sima Qian praise and criticize about Qin Shi Huangdi? Why might a Han historian write this way about the dynasty that came before Han?'
            ),
            P(
              'Lessons for Women',
              'Ban Zhao',
              'c. 106 CE · Han China',
              'A woman should be modest and respectful. She should study hard and ask about what she does not understand. In serving her husband and elders, she should be gentle and obey the rites, so that harmony may come to the household.',
              'Compare Sima Qian\'s account of the Qin state with Ban Zhao\'s advice about family life. What do both sources reveal about Han ideals of order and authority?'
            )
          ]
        )
      ]
    ),
    C(
      'Medieval China — Tang & Song Golden Ages (~581 CE – ~1279 CE)',
      'How did reunified dynasties, new technology, and expanding trade drive golden ages in medieval China?',
      R({
        vocabCheck: [
          'Define the Sui and Tang dynasties, the Grand Canal, and Buddhism in China.',
          'Describe the Period of Division (Three Kingdoms), Chang\'an, meritocracy, and Wu Zetian.',
          'Explain how the Sui and Tang dynasties reunited China and built a strong central state.',
          'Define the Song Dynasty and explain gunpowder, the magnetic compass, and movable type.',
          'Explain paper money (jiaozi), Champa rice, and urbanization.',
          'Describe how Tang and Song rulers used meritocracy and trade to strengthen the state.',
          'Name two Tang or Song inventions and explain how each changed society.',
          'Explain how Tang poetry and Buddhism in China reflect Tang openness to foreign ideas.'
        ],
        timelineOrder: [
          'Sui Dynasty reunites China and builds the Grand Canal (581–618 CE)',
          'Tang Dynasty rules from Chang\'an (618–907 CE)',
          'Wu Zetian rules as emperor (690–705 CE)',
          'Song Dynasty flourishes with new technology and cities (960–1279 CE)'
        ],
        visualAnalysis: [
          'Study the timeline. Which turning point best explains the growth of medieval China, and what evidence supports your choice?'
        ],
        checkUnderstanding: [
          'How did the Sui and Tang dynasties reunite China, and how did Chang\'an become a cosmopolitan center?',
          'How did Buddhism develop in China, and how did it connect China with South Asia?',
          'How did Song innovations, Champa rice, and urbanization change the Chinese economy and society?'
        ],
        discussion: [
          'Evaluate this statement: "Tang and Song China was a golden age mainly because of trade and technology." Use evidence from the chapter.',
          'Which mattered more in medieval China: political reunification or new technology? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO medieval Chinese dynasties—the Tang and the Song—built power and prosperity. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Period of Division Bridge, Sui & Tang Reunification',
          [
            'After the Han Dynasty fell (220 CE), China split into rival states during the Period of Division, sometimes called the Three Kingdoms era, until the Sui Dynasty (581–618 CE) reunited it.',
            'The Sui built the Grand Canal, a long waterway linking the Yellow River and Yangtze regions so grain and goods could move north to the capital.',
            'The Tang Dynasty (618–907 CE) built a strong central state and a cosmopolitan capital at Chang\'an, a huge planned city and center of Silk Road trade.',
            'Tang rulers expanded the meritocracy through examinations, and Wu Zetian (r. 690–705 CE) became the only woman to rule China as emperor in her own name.',
            'Buddhism in China grew along the Silk Road, blended with Chinese traditions, and linked China to South Asia through pilgrims and translators.'
          ],
          [
            ['Sui Dynasty', 'The short Chinese dynasty (581–618 CE) that reunited China after the Period of Division and built the Grand Canal.'],
            ['Tang Dynasty', 'The Chinese dynasty (618–907 CE) known for a reunified empire, the capital Chang\'an, cosmopolitan trade, and a flowering of poetry and art.'],
            ['Grand Canal', 'A long artificial waterway linking the Yellow River and Yangtze River regions, built under the Sui to move grain and goods north to the capital.'],
            ['Buddhism in China', 'The spread of Buddhism from India into China along the Silk Road, where it blended with Chinese ideas and became a major religion.'],
            ['Period of Division (Three Kingdoms)', 'The era after the fall of the Han (c. 220–589 CE) when China split into rival states and was ruled by local warlords and nomadic groups.'],
            ['Chang\'an', 'The Tang capital (modern Xi\'an), a huge planned city and center of trade, culture, and international exchange on the Silk Road.'],
            ['meritocracy', 'A system in which people gain office and status through ability and examination rather than birth; strengthened under the Tang and Song.'],
            ['Wu Zetian', 'The only woman to rule China as emperor in her own name (r. 690–705 CE), during the Tang era.']
          ],
          ['hist-g9-u3-timeline'],
          [
            P(
              'Tang Poetry — Thoughts on a Quiet Night',
              'Li Bai (attributed)',
              'c. 744 CE · Tang China',
              'Before my bed the moonlight shines like frost on the ground. I lift my head and gaze at the bright moon; I lower my head and think of home.',
              'What does Li Bai\'s poem suggest about feeling and imagination in Tang China? How does this kind of poetry connect to the culture of Chang\'an?'
            ),
            P(
              'Buddhist Records of the Western Regions — On the Journey to India',
              'Xuanzang, Tang Buddhist monk',
              'c. 646 CE · Tang China',
              'I traveled west from Chang\'an through the desert and over the mountains to reach the land of the Buddha. In India I studied with Buddhist teachers and collected sacred texts. When I returned, the emperor welcomed me to Chang\'an, where scholars helped translate the texts into Chinese.',
              'Why did Xuanzang travel to India, and how did the Tang court receive him? What does his journey show about contact between China and South Asia?'
            )
          ]
        ),
        S(
          'Song Dynasty: Innovation, Urbanization & Society',
          [
            'The Song Dynasty (960–1279 CE) brought a long period of economic growth, city life, and remarkable technological invention.',
            'Gunpowder, invented in China, was used in Song weapons and fireworks, while the magnetic compass helped sailors navigate the open sea.',
            'Movable type, invented by Bi Sheng in the 11th century, allowed printers to compose pages with reusable characters and spread knowledge faster.',
            'Paper money (jiaozi) and Champa rice—a fast-ripening rice from Vietnam—helped cities and trade grow, and urbanization turned towns into busy market centers.',
            'Song cities were large and crowded, with markets, paper money, and shops that sold printed books, tea, and imported goods.'
          ],
          [
            ['Song Dynasty', 'The Chinese dynasty (960–1279 CE) known for technological innovation, a market economy, urbanization, and a refined elite culture.'],
            ['gunpowder', 'A mixture of saltpeter, sulfur, and charcoal invented in Tang-era China and used for fireworks, weapons, and explosives in the Song period.'],
            ['magnetic compass', 'A navigation device using a magnetized needle that points north, developed in China and used by Song sailors to find direction at sea.'],
            ['movable type', 'A printing method that uses reusable individual characters to compose pages, invented in China by Bi Sheng in the 11th century.'],
            ['paper money (jiaozi)', 'The earliest paper currency, first issued by merchants in Song China as a lighter substitute for heavy strings of copper coins.'],
            ['Champa rice', 'A fast-ripening and drought-resistant rice variety introduced from Champa (Vietnam) that allowed two or more harvests a year and supported population growth.'],
            ['urbanization', 'The growth of cities and towns as more people moved from farming villages to trade, craft, and administrative centers.']
          ],
          ['hist-g9-u3-song-innovations'],
          [
            P(
              'A Song Merchant Describes Hangzhou',
              'Anonymous Song-era urban account',
              'c. 1235 CE · Southern Song China',
              'The city of Hangzhou has many gates, and every day crowds come through them carrying fish, rice, silk, and firewood from the countryside. In the markets, shops selling paper money, tea, and printed books stay open late. Along the main street, houses of two or three stories stand close together, and men and women flock to the night markets.',
              'What evidence in this account shows urbanization and a growing market economy? How does it connect Champa rice and paper money to city life?'
            )
          ]
        )
      ]
    ),
    C(
      'Yuan, Ming & Early Qing — Empires & Global Trade (~1279 CE – ~1750 CE)',
      'How did Mongol rule, maritime voyages, and global silver trade reshape China and its ties to the wider world?',
      R({
        vocabCheck: [
          'Define the Mongol Empire, Kublai Khan, the Yuan Dynasty, and Marco Polo.',
          'Explain the Pax Mongolica, ethnic hierarchy, and the postal relay system (Yam).',
          'Define the Ming Dynasty, Zheng He, the Forbidden City, and isolationism.',
          'Explain treasure voyages, the Single Whip Tax Reform, and Great Wall reconstruction.',
          'Define the Qing Dynasty, the Manchus, global trade, and silver.',
          'Identify the Kangxi Emperor and explain the Banner system and Manila galleons.',
          'Describe how the Manchus took power and how global silver flowed into China.'
        ],
        timelineOrder: [
          'Kublai Khan founds the Yuan Dynasty (1271 CE)',
          'Ming Dynasty restores Chinese rule (1368 CE)',
          'Zheng He leads treasure voyages across the Indian Ocean (1405–1433 CE)',
          'Manchus found the Qing Dynasty (1644 CE)'
        ],
        visualAnalysis: [
          'Study the timeline. Explain how Mongol rule, Ming voyages, and Qing expansion each changed China\'s connections to the world.'
        ],
        checkUnderstanding: [
          'How did Mongol rule under the Yuan change China and connect Eurasia?',
          'Why did the Ming sponsor treasure voyages, and how did later Ming policy turn toward isolationism?',
          'How did the Qing dynasty and global silver trade reshape China by the early 1700s?'
        ],
        discussion: [
          'Evaluate this claim: "The Mongol conquest of China did more harm than good." Use evidence from the Yuan chapter.',
          'Was Zheng He\'s treasure fleet a better strategy for China than closing the borders? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO Chinese dynasties—the Ming and the Qing—managed trade and foreign contact. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'The Yuan Dynasty: Mongol Rule & Exchange',
          [
            'The Mongol Empire, founded by Genghis Khan in the early 1200s, grew into the largest land empire in history and connected Eurasia through trade and conquest.',
            'Kublai Khan (r. 1260–1294) completed the conquest of China in 1279 and founded the Yuan Dynasty (1271–1368 CE).',
            'The Pax Mongolica brought relative peace and stability across Eurasia, making Silk Road trade and travel safer for merchants and missionaries.',
            'The Yuan imposed an ethnic hierarchy that ranked Mongols above Central Asians, northern Chinese, and southern Chinese, and it used a postal relay system (Yam) to send messages quickly.',
            'Marco Polo, a Venetian merchant, traveled through Mongol Asia and described Kublai Khan\'s court and Chinese cities in a book that shaped European ideas about China.'
          ],
          [
            ['Mongol Empire', 'The vast empire founded by Genghis Khan in the early 1200s that, at its height, stretched from China to eastern Europe and connected Eurasia.'],
            ['Kublai Khan', 'The Mongol ruler (r. 1260–1294) who completed the conquest of China and established the Yuan Dynasty.'],
            ['Yuan Dynasty', 'The Mongol-led dynasty of China (1271–1368 CE), founded by Kublai Khan, that blended Mongol, Chinese, and Central Asian rule.'],
            ['Marco Polo', 'A Venetian merchant who traveled through Mongol Asia in the late 1200s and described China and the court of Kublai Khan in a famous book.'],
            ['Pax Mongolica', 'The period of relative peace and stability across Eurasia after the Mongol conquests that made Silk Road trade and travel safer.'],
            ['ethnic hierarchy', 'The Yuan policy of ranking peoples by status, with Mongols at the top, Central Asians next, northern Chinese below them, and southern Chinese at the bottom.'],
            ['postal relay system (Yam)', 'The Mongol network of relay stations and horses that carried messages and officials quickly across the empire.']
          ],
          ['hist-g9-u3-timeline'],
          [
            P(
              'The Travels of Marco Polo — On the Great City of Kinsai',
              'Marco Polo (recorded by Rustichello da Pisa)',
              'c. 1298 · Venice',
              'The city of Kinsai is the greatest city in the world. Its streets are filled with merchants, and its markets offer spices, silk, and pearls. The people are many and live in fine houses, and the great khan rules over all with wisdom and power.',
              'How does Marco Polo describe the cities of Mongol China? Why might his account be both valuable and limited as evidence?'
            ),
            P(
              'The Rihla — On Travel in the Lands of the Mongols',
              'Ibn Battuta',
              'c. 1355 · Morocco',
              'The cities of this land are busy and full of crafts. The rulers are Mongols, and in some regions the people follow Islam, while in others they follow the customs of China. The roads are well kept, and travelers are received in safety, but many customs differ from those of the lands of Islam.',
              'Compare Ibn Battuta\'s view with Marco Polo\'s. How do their backgrounds and purposes shape what they notice and report?'
            )
          ]
        ),
        S(
          'Ming Dynasty: Maritime Voyages & the Forbidden City',
          [
            'The Ming Dynasty (1368–1644 CE) restored Chinese rule after the Yuan and rebuilt the Great Wall to defend the northern frontier.',
            'Zheng He (c. 1371–1433) led seven large treasure voyages across the Indian Ocean, reaching Southeast Asia, India, Arabia, and East Africa.',
            'The Forbidden City, built in Beijing in the early 1400s, became the imperial palace where Ming and Qing emperors lived and ruled.',
            'The Single Whip Tax Reform (1581) simplified taxes by demanding payment in silver instead of labor and goods.',
            'After Zheng He\'s voyages, Ming rulers restricted maritime trade and turned toward isolationism, limiting contact with foreign countries.'
          ],
          [
            ['Ming Dynasty', 'The Chinese dynasty (1368–1644 CE) that restored Chinese rule after the Yuan, rebuilt the Great Wall, and sponsored great maritime voyages.'],
            ['Zheng He', 'A Ming admiral and explorer (c. 1371–1433) who led seven large treasure fleets across the Indian Ocean from China to Southeast Asia, India, Arabia, and East Africa.'],
            ['Forbidden City', 'The imperial palace complex in Beijing built by the Ming in the early 1400s, where emperors lived and ruled for nearly 500 years.'],
            ['isolationism', 'A policy of limiting contact and trade with foreign countries; Ming and later Qing rulers restricted maritime trade and foreign influence at times.'],
            ['treasure voyages', 'The seven Ming naval expeditions led by Zheng He (1405–1433) that carried gifts, trade goods, and envoys across the Indian Ocean.'],
            ['Single Whip Tax Reform', 'The Ming reform (1581) that simplified taxes by demanding payment in silver instead of labor and goods.'],
            ['Great Wall reconstruction', 'The Ming rebuilding and extension of the Great Wall in stone and brick to defend the northern frontier against Mongol raids.']
          ],
          ['hist-g9-u3-zheng-he-map'],
          [
            P(
              'The Changle Inscription',
              'Zheng He, Ming admiral',
              '1431 CE · Changle, Fujian, China',
              'I have been ordered by the emperor to lead ships to the countries beyond the seas. We have crossed the ocean and reached more than thirty countries, bringing gifts and receiving envoys in return. The seas have been peaceful, and the people of distant lands have come to offer tribute.',
              'What does Zheng He say the emperor sent him to do? How does the inscription present the purpose and results of the treasure voyages?'
            )
          ]
        ),
        S(
          'Early Qing & the Global Silver Economy (~1644 – ~1750 CE)',
          [
            'The Qing Dynasty (1644–1912 CE) was founded by the Manchus, a people from northeast China who conquered the Ming and expanded China\'s territory.',
            'The Qing ruler Kangxi (r. 1661–1722) stabilized and expanded the empire, promoted Confucian learning, and managed relations with Europeans.',
            'The Banner system organized Manchu soldiers and officials into military-social units that helped the Qing govern China.',
            'Global trade grew rapidly as Manila galleons carried silver from Mexico to Manila and traded it for Chinese silk, tea, and porcelain.',
            'Silver flowed into China from the Americas and Japan because foreign buyers paid for Chinese goods in silver, reshaping the Chinese economy.'
          ],
          [
            ['Qing Dynasty', 'The last imperial dynasty of China (1644–1912 CE), founded by the Manchus, that expanded China\'s territory and economy.'],
            ['Manchus', 'A people from northeast China (Manchuria) who conquered China in 1644 and founded the Qing Dynasty.'],
            ['global trade', 'The exchange of goods, money, and ideas across oceans and continents; in the 1600s–1700s, a growing share of the world\'s silver flowed to China through this trade.'],
            ['silver', 'A precious metal used as money in China and across the world; in the Ming–Qing era, silver from the Americas and Japan paid for Chinese silk, tea, and porcelain.'],
            ['Kangxi Emperor', 'A Qing emperor (r. 1661–1722) who stabilized and expanded the empire, promoted Confucian learning, and managed relations with Europeans.'],
            ['Banner system', 'The Manchu military and social organization that divided members into banners and provided soldiers and administrators for the Qing state.'],
            ['Manila galleons', 'Spanish ships that carried silver from Mexico to Manila and traded it for Chinese goods, linking China to the Americas.']
          ],
          [],
          [
            P(
              'Kangxi Emperor\'s Edict to Foreign Traders',
              'Kangxi Emperor of the Qing Dynasty',
              'c. 1685 · Beijing, Qing China',
              'Traders from distant countries may come to our ports to buy tea, silk, and porcelain. They must obey our laws and be respectful. We permit trade because it brings goods to our people and shows the greatness of the empire. But we do not allow foreigners to settle and disturb our customs.',
              'What does the Kangxi Emperor allow foreign traders to do, and what limits does he set? How does the edict balance trade with control?'
            )
          ]
        )
      ]
    )
  ]
};
