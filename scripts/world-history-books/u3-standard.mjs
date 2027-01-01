// u3-standard.mjs — Grade 9 World History [Standard], Unit 3
// East Asia — China (~1600 BCE – ~1750 CE)
// 3 chapters, 8 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: East Asia — China',
  summary: 'From the Shang dynasty to the early Qing: how dynasties, philosophies, technology, and global trade shaped Chinese civilization and connected it to the wider world.',
  chapters: [
    C(
      'Classical China — Early Dynasties & Philosophies (~1600 BCE – ~220 CE)',
      'How did early Chinese dynasties and philosophies balance order, tradition, and state power?',
      R({
        vocabCheck: [
          'Define the Shang and Zhou dynasties and explain the Mandate of Heaven.',
          'Explain the dynastic cycle and describe how it shaped ideas of legitimate rule.',
          'Define Confucianism, Daoism, Legalism, and filial piety.',
          'Explain what Qin Shi Huangdi standardized and why the Great Wall was built.',
          'Define the Han Dynasty and the Silk Road.'
        ],
        checkUnderstanding: [
          'How did the Mandate of Heaven justify the Zhou conquest of the Shang and later rebellions?',
          'How did Confucianism, Daoism, and Legalism each answer the question of how to create order?',
          'How did the Qin and Han dynasties build and maintain a unified Chinese state?'
        ],
        discussion: [
          'Which school of thought—Confucianism, Daoism, or Legalism—would you choose to advise a ruler? Explain using evidence from the chapter.'
        ]
      }),
      [
        S(
          'Shang & Zhou: Early Dynasties & the Mandate of Heaven',
          [
            'The Shang Dynasty (c. 1600–1046 BCE) was the first historically documented Chinese dynasty, centered on the Yellow River valley and known for bronze casting and oracle bones.',
            'The Zhou Dynasty (c. 1046–256 BCE) overthrew the Shang and claimed the Mandate of Heaven, the idea that heaven grants rule to a just and effective king.',
            'The Mandate of Heaven created the dynastic cycle: a dynasty rises, rules well, declines through corruption and disaster, loses heaven\'s favor, and is replaced.',
            'Oracle bones were heated and cracked to ask ancestors about the future, and their inscriptions are the earliest surviving Chinese writing.'
          ],
          [
            ['Shang Dynasty', 'The first historically documented Chinese dynasty (c. 1600–1046 BCE), known for bronze casting, oracle bones, and capital cities in the Yellow River valley.'],
            ['Zhou Dynasty', 'The dynasty (c. 1046–256 BCE) that overthrew the Shang and ruled through the Mandate of Heaven and feudal lords.'],
            ['Mandate of Heaven', 'The Chinese belief that a ruler holds power only with the approval of heaven; poor rule, disaster, or disorder could justify rebellion.'],
            ['dynastic cycle', 'The pattern in Chinese history in which a dynasty rises, rules well, declines through corruption and disorder, loses the Mandate of Heaven, and is replaced.']
          ],
          ['hist-g9-u3-dynastic-cycle'],
          [
            P(
              'Shang Oracle Bone Inscription',
              'Shang royal diviners',
              'c. 1200 BCE · Yin (Anyang), Shang China',
              'On the day gui-chou, the king made a crack and asked: "Will it rain this month?" The crack showed a sign. The king read it and said: "It will rain." Again he asked: "Will the harvest be abundant?" The crack answered: "The ancestors are pleased." The king ordered ten cattle and five sheep to be offered to the royal ancestors.',
              'What does the king ask the oracle bones, and what does he do after receiving the answer? What does this show about royal power and ancestor veneration?'
            )
          ]
        ),
        S(
          'Three Schools of Thought: Confucianism, Daoism & Legalism',
          [
            'Confucianism, based on the teachings of Confucius (c. 551–479 BCE), taught that virtue, ritual, respect for family, and social harmony create a good society.',
            'Daoism, associated with Laozi, taught that people should live in harmony with the Dao, or "the Way," and avoid forcing or interfering with nature.',
            'Legalism held that strict laws, clear rewards and punishments, and strong state power are needed to keep people orderly.',
            'Filial piety, the duty of children to respect and care for parents and elders, became a core value shared across Chinese society.'
          ],
          [
            ['Confucianism', 'The philosophy based on the teachings of Confucius that emphasizes virtue, ritual, respect for family, and social harmony.'],
            ['Daoism', 'A Chinese philosophy and religion associated with Laozi that teaches people to live in harmony with the Dao, or "the Way," and to avoid forcing things.'],
            ['Legalism', 'A Chinese political philosophy that says strict laws, clear rewards and punishments, and strong state power are needed to keep order.'],
            ['filial piety', 'The duty of children to respect, obey, and care for their parents and elders; a core value in Confucianism.']
          ],
          [],
          [
            P(
              'Comparing Viewpoints: The Analects, the Dao De Jing, and the Han Feizi',
              'Confucius, Laozi, and Han Feizi (traditional attributions)',
              'c. 5th–3rd century BCE · China',
              'The Analects: "The gentleman seeks harmony, not agreement." The Dao De Jing: "The best ruler is like water: he benefits all things without contending." The Han Feizi: "Rewards must be certain and punishments clear; then the people will do what is right."',
              'What does each thinker say is the best way to keep people good and society orderly? How do their answers differ?'
            )
          ]
        ),
        S(
          'Qin Unification & the Han Golden Age',
          [
            'Qin Shi Huangdi (r. 221–210 BCE) unified China by conquest and standardized writing, weights, measures, coinage, and law.',
            'The Qin built roads and began the Great Wall to defend China\'s northern frontier against nomadic raids.',
            'The Han Dynasty (206 BCE–220 CE) expanded the empire, promoted Confucianism, and created a civil service based on examinations.',
            'The Silk Road was a network of trade routes linking China to Central Asia, the Middle East, and the Mediterranean, carrying silk, ideas, and faiths.'
          ],
          [
            ['Qin Shi Huangdi', 'The first emperor of a unified China (r. 221–210 BCE), who standardized writing, weights, and laws and began the Great Wall.'],
            ['Great Wall', 'A long fortification wall on China\'s northern frontier, begun under Qin Shi Huangdi and rebuilt and expanded by later dynasties to defend against nomadic raids.'],
            ['Han Dynasty', 'The Chinese dynasty (206 BCE–220 CE) that expanded the empire, created a civil service, and opened the Silk Road; a model of classical Chinese rule.'],
            ['Silk Road', 'The network of land and sea trade routes that linked China to Central Asia, the Middle East, and the Mediterranean, named for the silk that traveled on it.']
          ],
          ['hist-g9-u3-qin-han-map'],
          [
            P(
              'Records of the Grand Historian — On Qin Shi Huangdi',
              'Sima Qian',
              'c. 94 BCE · Han China',
              'The First Emperor united the world and made the laws uniform. He standardized weights and measures and built roads and walls. Yet he taxed the people heavily, burned books, and buried scholars alive. His dynasty fell only a few years after his death.',
              'What does Sima Qian praise and criticize about Qin Shi Huangdi? Why might a Han historian write this way?'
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
          'Define the Sui Dynasty, Tang Dynasty, and Grand Canal.',
          'Explain how Buddhism in China grew and how the Sui and Tang reunited China.',
          'Define the Song Dynasty and explain gunpowder, the magnetic compass, and movable type.',
          'Describe how Song innovations changed trade, travel, and learning.'
        ],
        checkUnderstanding: [
          'How did the Sui and Tang dynasties reunite China and build a strong central state?',
          'Why did Buddhism grow in China, and how did it connect China to South Asia?',
          'How did Song innovations such as gunpowder, the compass, and movable type change society?'
        ],
        discussion: [
          'Which Song invention changed daily life the most—gunpowder, the compass, or movable type? Explain your choice with evidence.'
        ]
      }),
      [
        S(
          'Period of Division Bridge, Sui & Tang Reunification',
          [
            'After the Han Dynasty fell (220 CE), China split into rival states during the Period of Division, until the Sui Dynasty (581–618 CE) reunited it.',
            'The Sui built the Grand Canal, a long waterway linking the Yellow River and Yangtze regions so grain and goods could move north to the capital.',
            'The Tang Dynasty (618–907 CE) built a powerful, cosmopolitan empire with its capital at Chang\'an, a center of trade, poetry, and international exchange.',
            'Buddhism in China grew along the Silk Road, blended with Chinese traditions, and linked China to South Asia through pilgrims and translators.'
          ],
          [
            ['Sui Dynasty', 'The short Chinese dynasty (581–618 CE) that reunited China after the Period of Division and built the Grand Canal.'],
            ['Tang Dynasty', 'The Chinese dynasty (618–907 CE) known for a reunified empire, the capital Chang\'an, cosmopolitan trade, and a flowering of poetry and art.'],
            ['Grand Canal', 'A long artificial waterway linking the Yellow River and Yangtze River regions, built under the Sui to move grain and goods north to the capital.'],
            ['Buddhism in China', 'The spread of Buddhism from India into China along the Silk Road, where it blended with Chinese ideas and became a major religion.']
          ],
          [],
          [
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
            'Song cities grew large and busy, with markets, paper money, and shops that sold printed books, tea, and imported goods.'
          ],
          [
            ['Song Dynasty', 'The Chinese dynasty (960–1279 CE) known for technological innovation, a market economy, urbanization, and a refined elite culture.'],
            ['gunpowder', 'A mixture of saltpeter, sulfur, and charcoal invented in Tang-era China and used for fireworks, weapons, and explosives in the Song period.'],
            ['magnetic compass', 'A navigation device using a magnetized needle that points north, developed in China and used by Song sailors to find direction at sea.'],
            ['movable type', 'A printing method that uses reusable individual characters to compose pages, invented in China by Bi Sheng in the 11th century.']
          ],
          ['hist-g9-u3-song-innovations'],
          [
            P(
              'A Song Merchant Describes Hangzhou',
              'Anonymous Song-era urban account',
              'c. 1235 CE · Southern Song China',
              'The city of Hangzhou has many gates, and every day crowds come through them carrying fish, rice, silk, and firewood from the countryside. In the markets, shops selling paper money, tea, and printed books stay open late. Along the main street, houses of two or three stories stand close together, and men and women flock to the night markets.',
              'What goods and activities does the account describe? What does this tell you about cities and trade in Song China?'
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
          'Define the Mongol Empire, Kublai Khan, and the Yuan Dynasty.',
          'Identify Marco Polo and describe what he wrote about China.',
          'Define the Ming Dynasty, Zheng He, and the Forbidden City.',
          'Explain what isolationism means and give one example from Ming or Qing China.',
          'Define the Qing Dynasty, the Manchus, global trade, and silver.'
        ],
        checkUnderstanding: [
          'How did the Mongols build and rule their empire, and what role did Kublai Khan play in China?',
          'Why did the Ming sponsor Zheng He\'s voyages, and why did the voyages stop?',
          'How did global trade and silver affect China under the Ming and early Qing?'
        ],
        discussion: [
          'Was Ming isolationism a wise policy or a missed opportunity? Use evidence about Zheng He\'s voyages and foreign trade.'
        ]
      }),
      [
        S(
          'The Yuan Dynasty: Mongol Rule & Exchange',
          [
            'The Mongol Empire, founded by Genghis Khan in the early 1200s, grew into the largest land empire in history and connected Eurasia through trade and conquest.',
            'Kublai Khan (r. 1260–1294) completed the conquest of China in 1279 and founded the Yuan Dynasty (1271–1368 CE).',
            'The Yuan blended Mongol, Chinese, and Central Asian ways of rule, and Mongol peace made Silk Road travel safer for merchants and missionaries.',
            'Marco Polo, a Venetian merchant, traveled through Mongol Asia and described Kublai Khan\'s court and Chinese cities in a book that shaped European ideas about China.'
          ],
          [
            ['Mongol Empire', 'The vast empire founded by Genghis Khan in the early 1200s that, at its height, stretched from China to eastern Europe and connected Eurasia.'],
            ['Kublai Khan', 'The Mongol ruler (r. 1260–1294) who completed the conquest of China and established the Yuan Dynasty.'],
            ['Yuan Dynasty', 'The Mongol-led dynasty of China (1271–1368 CE), founded by Kublai Khan, that blended Mongol, Chinese, and Central Asian rule.'],
            ['Marco Polo', 'A Venetian merchant who traveled through Mongol Asia in the late 1200s and described China and the court of Kublai Khan in a famous book.']
          ],
          [],
          [
            P(
              'Comparing Viewpoints: Marco Polo and Ibn Battuta on Mongol-Ruled China',
              'Marco Polo and Ibn Battuta',
              'c. 1298 and c. 1355 · Mongol-ruled China',
              'Marco Polo: "The city of Kinsai is the greatest city in the world. Its streets are filled with merchants, and its markets offer spices, silk, and pearls." Ibn Battuta: "The cities of this land are busy and full of crafts, but the customs of its rulers are very different from those of the lands of Islam."',
              'How does Marco Polo describe the cities of Mongol China? How does Ibn Battuta\'s view differ, and why might two foreign travelers describe the same region differently?'
            )
          ]
        ),
        S(
          'Ming Dynasty: Maritime Voyages & the Forbidden City',
          [
            'The Ming Dynasty (1368–1644 CE) restored Chinese rule after the Yuan and rebuilt the Great Wall and the Grand Canal.',
            'Zheng He (c. 1371–1433) led seven large treasure fleets across the Indian Ocean, reaching Southeast Asia, India, Arabia, and East Africa.',
            'The Forbidden City, built in Beijing in the early 1400s, became the imperial palace where Ming and Qing emperors lived and ruled.',
            'After Zheng He\'s voyages, Ming rulers restricted maritime trade and turned toward isolationism, limiting contact with foreign countries.'
          ],
          [
            ['Ming Dynasty', 'The Chinese dynasty (1368–1644 CE) that restored Chinese rule after the Yuan, rebuilt the Great Wall, and sponsored great maritime voyages.'],
            ['Zheng He', 'A Ming admiral and explorer (c. 1371–1433) who led seven large treasure fleets across the Indian Ocean from China to Southeast Asia, India, Arabia, and East Africa.'],
            ['Forbidden City', 'The imperial palace complex in Beijing built by the Ming in the early 1400s, where emperors lived and ruled for nearly 500 years.'],
            ['isolationism', 'A policy of limiting contact and trade with foreign countries; Ming and later Qing rulers restricted maritime trade and foreign influence at times.']
          ],
          ['hist-g9-u3-zheng-he-map'],
          [
            P(
              'The Changle Inscription',
              'Zheng He, Ming admiral',
              '1431 CE · Changle, Fujian, China',
              'I have been ordered by the emperor to lead ships to the countries beyond the seas. We have crossed the ocean and reached more than thirty countries, bringing gifts and receiving envoys in return. The seas have been peaceful, and the people of distant lands have come to offer tribute.',
              'What does Zheng He say the emperor sent him to do? What does the inscription claim about the results of the voyages?'
            )
          ]
        ),
        S(
          'Early Qing & the Global Silver Economy (~1644 – ~1750 CE)',
          [
            'The Qing Dynasty (1644–1912 CE) was founded by the Manchus, a people from northeast China who conquered the Ming and expanded China\'s territory.',
            'Global trade grew rapidly in the 1600s and 1700s, linking China to the Americas, Europe, and Japan through ocean routes.',
            'Silver flowed into China from the Americas and Japan because foreign buyers paid for Chinese silk, tea, and porcelain in silver.',
            'Qing emperors such as Kangxi managed this trade carefully, allowing foreign merchants at selected ports while limiting their contact with ordinary Chinese society.'
          ],
          [
            ['Qing Dynasty', 'The last imperial dynasty of China (1644–1912 CE), founded by the Manchus, that expanded China\'s territory and economy.'],
            ['Manchus', 'A people from northeast China (Manchuria) who conquered China in 1644 and founded the Qing Dynasty.'],
            ['global trade', 'The exchange of goods, money, and ideas across oceans and continents; in the 1600s–1700s, a growing share of the world\'s silver flowed to China through this trade.'],
            ['silver', 'A precious metal used as money in China and across the world; in the Ming–Qing era, silver from the Americas and Japan paid for Chinese silk, tea, and porcelain.']
          ],
          [],
          [
            P(
              'Kangxi Emperor\'s Edict to Foreign Traders',
              'Kangxi Emperor of the Qing Dynasty',
              'c. 1685 · Beijing, Qing China',
              'Traders from distant countries may come to our ports to buy tea, silk, and porcelain. They must obey our laws and be respectful. We permit trade because it brings goods to our people and shows the greatness of the empire. But we do not allow foreigners to settle and disturb our customs.',
              'What does the Kangxi Emperor allow foreign traders to do, and what limits does he set? What does this show about Qing views of foreign trade?'
            )
          ]
        )
      ]
    )
  ]
};
