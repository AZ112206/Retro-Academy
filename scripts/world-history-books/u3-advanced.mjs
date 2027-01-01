// u3-advanced.mjs — Grade 9 World History [Advanced], Unit 3
// East Asia — China (~1600 BCE – ~1750 CE)
// 3 chapters, 8 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 3: East Asia — China',
  summary: 'From the Shang dynasty to the early Qing: how dynasties, philosophies, technology, and global trade shaped Chinese civilization and connected it to the wider world, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Classical China — Early Dynasties & Philosophies (~1600 BCE – ~220 CE)',
      'How did early Chinese dynasties and philosophies balance order, tradition, and state power?',
      R({
        vocabCheck: [
          'Define the Shang and Zhou dynasties and explain the Mandate of Heaven.',
          'Explain the dynastic cycle and how it justified dynastic change.',
          'Define oracle bones, bronze casting, Western & Eastern Zhou, and the Warring States Period.',
          'Describe Yangshao & Longshan cultures, feudalism (fengjian), the Duke of Zhou, and early Chinese script.',
          'Compare Confucianism, Daoism, and Legalism, and define filial piety.',
          'Identify the Analects, Laozi (Dao De Jing), and the Five Relationships.',
          'Define Han Feizi, wu wei, and junzi (superior person).',
          'Describe Qin Shi Huangdi, the Great Wall, and standardization.',
          'Explain the Han Dynasty, the Silk Road, the civil service exam, and Emperor Wudi.',
          'Define the Terracotta Army, Ban Zhao, and the tributary system.'
        ],
        timelineOrder: [
          'Shang dynasty rules the Yellow River valley (c. 1600–1046 BCE)',
          'Zhou overthrow the Shang and claim the Mandate of Heaven (c. 1046 BCE)',
          'Warring States Period ends with Qin unification (221 BCE)',
          'Han Dynasty opens the Silk Road (c. 130 BCE)',
          'Han Dynasty falls and China enters the Period of Division (220 CE)',
          'CAUSE/EFFECT: Explain how the Mandate of Heaven and the dynastic cycle shaped ideas about rebellion and legitimate rule in China.'
        ],
        visualAnalysis: [
          'Analyze the dynastic cycle flowchart. Evaluate how well it explains the fall of the Shang, Zhou, and Qin dynasties.',
          'Study the Qin–Han expansion map and the dynastic cycle diagram. How did geography and political legitimacy work together to build imperial China?'
        ],
        sourceAnalysis: [
          'Compare the Shang oracle bone inscription with Sima Qian\'s Records of the Grand Historian using HIPP. How do a royal divination record and a later history differ as evidence?',
          'Compare the Analects with the Dao De Jing and the Han Feizi using HIPP. How do their purposes and views of human nature shape their advice about order?'
        ],
        checkUnderstanding: [
          'Explain how the Mandate of Heaven and the dynastic cycle shaped political legitimacy in early China.',
          'Analyze how Confucianism, Daoism, and Legalism offered competing answers to the problem of order and state power.',
          'Explain how Qin standardization and Han institutions created a durable imperial system.',
          'Evaluate how Sima Qian and Ban Zhao used history and moral instruction to shape Han ideals.'
        ],
        discussion: [
          'To what extent was the Qin dynasty cruel but necessary? Use evidence from standardization, law, and the Terracotta Army.',
          'Evaluate this claim: "The Mandate of Heaven gave the people a right to rebel." Use evidence from the Zhou and later dynasties.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Shang oracle bone inscription, the Analects, the Han Feizi, and Sima Qian\'s Records of the Grand Historian, write a short document-based essay that explains how early Chinese rulers and thinkers justified order and state power. State a thesis, cite at least two documents, and explain the HIPP of one document.'
      }),
      [
        S(
          'Shang & Zhou: Early Dynasties & the Mandate of Heaven',
          [
            'The Shang Dynasty (c. 1600–1046 BCE) ruled the Yellow River valley and left the earliest Chinese writing on oracle bones used to question ancestors and gods.',
            'Shang and early Zhou elites used bronze casting to make ritual vessels and weapons, showing both advanced craft and royal power.',
            'Earlier Neolithic cultures such as Yangshao and Longshan developed painted and black pottery, farming villages, and early walled settlements in the Yellow River valley.',
            'The Zhou Dynasty (c. 1046–256 BCE) overthrew the Shang and claimed the Mandate of Heaven; the Duke of Zhou served as regent and became a model of wise, loyal service.',
            'Zhou kings governed through feudalism (fengjian), granting land and titles to relatives and nobles in exchange for loyalty, tribute, and military support; later the Warring States Period (c. 475–221 BCE) ended with Qin unification.'
          ],
          [
            ['Shang Dynasty', 'The first historically documented Chinese dynasty (c. 1600–1046 BCE), known for bronze casting, oracle bones, and capital cities in the Yellow River valley.'],
            ['Zhou Dynasty', 'The dynasty (c. 1046–256 BCE) that overthrew the Shang and ruled through the Mandate of Heaven and feudal lords.'],
            ['Mandate of Heaven', 'The Chinese belief that a ruler holds power only with the approval of heaven; poor rule, disaster, or disorder could justify rebellion.'],
            ['dynastic cycle', 'The pattern in Chinese history in which a dynasty rises, rules well, declines through corruption and disorder, loses the Mandate of Heaven, and is replaced.'],
            ['oracle bones', 'Cattle shoulder blades or turtle shells heated to crack as a way to ask ancestors and gods about the future; their inscriptions are the earliest surviving Chinese writing.'],
            ['bronze casting', 'The technology of pouring molten bronze into molds to make ritual vessels, weapons, and tools; a mark of Shang and Zhou craft and royal power.'],
            ['Western & Eastern Zhou', 'Two periods of Zhou rule: the Western Zhou (c. 1046–771 BCE) with its capital at Hao and the Eastern Zhou (771–256 BCE) after the capital moved east to Luoyang.'],
            ['Warring States Period', 'The era (c. 475–221 BCE) when rival Chinese states fought for dominance, prompting new philosophies and ending with Qin unification.'],
            ['Yangshao & Longshan cultures', 'Neolithic cultures of the Yellow River valley (c. 5000–1900 BCE) known for painted pottery (Yangshao) and black pottery and early walled settlements (Longshan).'],
            ['feudalism (fengjian)', 'The Zhou system in which the king granted land and titles to relatives and nobles in exchange for loyalty, tribute, and military support.'],
            ['Duke of Zhou', 'The Zhou regent (c. 1040s BCE) who helped consolidate Zhou rule after the conquest of Shang and became a model of wise, loyal service in Confucian tradition.'],
            ['early Chinese script', 'The pictographic and logographic writing system of Shang oracle bones and bronzes that developed into modern Chinese characters.']
          ],
          ['hist-g9-u3-dynastic-cycle'],
          [
            P(
              'Shang Oracle Bone Inscription',
              'Shang royal diviners',
              'c. 1200 BCE · Yin (Anyang), Shang China',
              'On the day gui-chou, the king made a crack and asked: "Will it rain this month?" The crack showed a sign. The king read it and said: "It will rain." Again he asked: "Will the harvest be abundant?" The crack answered: "The ancestors are pleased." The king ordered ten cattle and five sheep to be offered to the royal ancestors.',
              'Using HIPP, analyze the inscription as evidence for Shang kingship. How does divination connect the king, the ancestors, and royal legitimacy?',
              {
                hipp: hipp(
                  'Late Shang court at Anyang, c. 1200 BCE, when kings ruled through ritual, kinship, and bronze production.',
                  'The royal court, diviners, and ancestral spirits; later scribes who kept divination records.',
                  'To seek guidance from ancestors and gods before royal decisions and to record the king\'s ritual authority.',
                  'Royal and religious elite: the inscription presents the king as the mediator between heaven, ancestors, and the living community.'
                )
              }
            )
          ]
        ),
        S(
          'Three Schools of Thought: Confucianism, Daoism & Legalism',
          [
            'Confucianism, based on the teachings of Confucius (c. 551–479 BCE), taught that virtue, ritual, respect for family, and social harmony create a good society.',
            'The Analects collected Confucius\'s sayings, and later thinkers organized society around the Five Relationships; the ideal was the junzi (superior person), who develops virtue and moral responsibility.',
            'Daoism, associated with Laozi and the Dao De Jing, taught that people should live in harmony with the Dao and practice wu wei, or effortless action that does not force.',
            'Legalism, represented by Han Feizi, held that strict laws, clear rewards and punishments, and strong state power are needed to keep people orderly.',
            'Filial piety, the duty of children to respect and care for parents and elders, became a core value shared across Chinese society.'
          ],
          [
            ['Confucianism', 'The philosophy based on the teachings of Confucius that emphasizes virtue, ritual, respect for family, and social harmony.'],
            ['Daoism', 'A Chinese philosophy and religion associated with Laozi that teaches people to live in harmony with the Dao, or "the Way," and to avoid forcing things.'],
            ['Legalism', 'A Chinese political philosophy that says strict laws, clear rewards and punishments, and strong state power are needed to keep order.'],
            ['filial piety', 'The duty of children to respect, obey, and care for their parents and elders; a core value in Confucianism.'],
            ['Analects', 'The collection of Confucius\'s sayings and dialogues, compiled by his followers, that became a core text of Chinese education.'],
            ['Laozi (Dao De Jing)', 'Laozi, the semi-legendary founder of Daoism, and the Dao De Jing, the short text attributed to him about the Dao and living in harmony with nature.'],
            ['Five Relationships', 'The Confucian idea that society stays orderly when five key relationships—ruler and subject, father and son, husband and wife, older and younger brother, and friend and friend—are kept in proper respect.'],
            ['Han Feizi', 'A Legalist writer of the Warring States period whose essays argued that rulers should use law, state power, and punishment rather than moral example to control people.'],
            ['wu wei', 'The Daoist idea of "non-action" or effortless action—acting without forcing and in harmony with the natural flow of the Dao.'],
            ['junzi (superior person)', 'The Confucian ideal of a person who develops virtue, learning, and moral responsibility and serves as an example to others.']
          ],
          ['hist-g9-u3-philosophies-chart'],
          [
            P(
              'The Analects — On Harmony and Virtue',
              'Confucius (compiled by his followers)',
              'c. 5th–4th century BCE · China',
              'The gentleman seeks harmony, not agreement. He first practices what he teaches and then expects others to follow. If the ruler is upright, the people will be upright; if the ruler is corrupt, no law can make the state strong.',
              'Using HIPP, analyze the Analects\' advice to rulers. Why would Confucius trust moral example more than law?',
              {
                hipp: hipp(
                  'Warring States China, c. 5th–4th century BCE, when rival states competed and rulers sought advisors.',
                  'Rulers, nobles, and students who studied with Confucian teachers.',
                  'To persuade rulers that virtue, ritual, and moral example create a stable, harmonious society.',
                  'Confucian scholar-teacher perspective: it idealizes the past and places moral character above law and force.'
                )
              }
            ),
            P(
              'Daoist and Legalist Views: The Dao De Jing and the Han Feizi',
              'Laozi and Han Feizi (traditional attributions)',
              'c. 5th–3rd century BCE · China',
              'Dao De Jing: "The best ruler is like water: he benefits all things without contending. When the government acts with wu wei, the people become good by themselves." Han Feizi: "Rewards must be certain and punishments clear; then the people will do what is right. A ruler who trusts virtue alone cannot govern."',
              'Using HIPP, compare the Daoist and Legalist views of human nature and government. Why do they give opposite advice to rulers?',
              {
                hipp: hipp(
                  'Warring States China, when rival states fought and philosophers debated how to restore order.',
                  'Rulers, officials, and educated readers who could use or study these texts.',
                  'To offer competing visions of government: the Daoist text urges restraint and harmony, while the Legalist text urges law and punishment.',
                  'Two elite perspectives: the Daoist voice rejects forceful rule, while the Legalist voice trusts state power and treats moral teaching as weak.'
                )
              }
            )
          ]
        ),
        S(
          'Qin Unification & the Han Golden Age',
          [
            'Qin Shi Huangdi (r. 221–210 BCE) unified China by conquest and standardized writing, weights, measures, coinage, and axle widths across the empire.',
            'The Qin built roads and began the Great Wall, and Qin Shi Huangdi\'s tomb complex included the Terracotta Army of life-size clay soldiers, horses, and chariots.',
            'The Han Dynasty (206 BCE–220 CE) expanded the empire, promoted Confucianism, and built a civil service exam to choose officials based on Confucian learning.',
            'Emperor Wudi (r. 141–87 BCE) expanded Han territory, sent envoys such as Zhang Qian to open the Silk Road, and developed a tributary system with neighboring states.',
            'The Han also produced major scholarship: Sima Qian wrote the Records of the Grand Historian, and Ban Zhao completed historical work and wrote Lessons for Women.'
          ],
          [
            ['Qin Shi Huangdi', 'The first emperor of a unified China (r. 221–210 BCE), who standardized writing, weights, and laws and began the Great Wall.'],
            ['Great Wall', 'A long fortification wall on China\'s northern frontier, begun under Qin Shi Huangdi and rebuilt and expanded by later dynasties to defend against nomadic raids.'],
            ['Han Dynasty', 'The Chinese dynasty (206 BCE–220 CE) that expanded the empire, created a civil service, and opened the Silk Road; a model of classical Chinese rule.'],
            ['Silk Road', 'The network of land and sea trade routes that linked China to Central Asia, the Middle East, and the Mediterranean, named for the silk that traveled on it.'],
            ['standardization', 'The Qin policy of making weights, measures, coinage, axle widths, and writing uniform across the empire.'],
            ['civil service exam', 'The system of examinations, developed under the Han and later dynasties, used to choose officials based on knowledge of Confucian texts.'],
            ['Emperor Wudi', 'The Han emperor (r. 141–87 BCE) who expanded the empire, promoted Confucianism, and sent envoys such as Zhang Qian to open trade routes.'],
            ['Terracotta Army', 'The life-size clay soldiers, horses, and chariots buried in the tomb complex of Qin Shi Huangdi to guard him in the afterlife.'],
            ['Ban Zhao', 'A Han scholar and historian (c. 45–116 CE) who completed her brother\'s history and wrote Lessons for Women, advising women on virtue and family duty.'],
            ['tributary system', 'The Chinese system in which neighboring states sent gifts and tribute to the Chinese emperor in return for recognition, trade, and protection.']
          ],
          ['hist-g9-u3-qin-han-map'],
          [
            P(
              'Records of the Grand Historian — On Qin Shi Huangdi',
              'Sima Qian',
              'c. 94 BCE · Han China',
              'The First Emperor united the world and made the laws uniform. He standardized weights and measures and built roads and walls. Yet he taxed the people heavily, burned books, and buried scholars alive. His dynasty fell only a few years after his death.',
              'Using HIPP, analyze Sima Qian\'s account of Qin Shi Huangdi. How does a Han historian\'s purpose shape what he praises and blames?',
              {
                hipp: hipp(
                  'Han China, c. 94 BCE, a century after the Qin dynasty had fallen and the Han had adopted Confucianism.',
                  'Han officials, scholars, and future rulers who read or heard the history.',
                  'To record the past and draw moral lessons about good and bad rule for Han leaders.',
                  'Han scholar-official perspective: it credits Qin unification but criticizes Qin harshness, supporting Han ideals of benevolent Confucian rule.'
                )
              }
            ),
            P(
              'Lessons for Women',
              'Ban Zhao',
              'c. 106 CE · Han China',
              'A woman should be modest and respectful. She should study hard and ask about what she does not understand. In serving her husband and elders, she should be gentle and obey the rites, so that harmony may come to the household.',
              'Using HIPP, analyze Ban Zhao\'s advice. How does it reflect Han ideals of family, gender, and social order?',
              {
                hipp: hipp(
                  'Eastern Han China, c. 106 CE, when Confucian ideals shaped elite family life and education.',
                  'Elite women and their families who read and copied the text.',
                  'To teach women moral conduct, learning, and family duty while preserving household harmony.',
                  'Elite male-educated scholar\'s perspective: the text accepts a hierarchy that gives women influence through virtue, obedience, and skill in managing the household.'
                )
              }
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
          'Explain the equal-field system, tribute states, and the An Lushan Rebellion.',
          'Describe the causes and effects of the An Lushan Rebellion on the Tang state.',
          'Describe how Tang poetry and Xuanzang\'s pilgrimage show Tang openness to foreign exchange.',
          'Define the Song Dynasty and explain gunpowder, the magnetic compass, and movable type.',
          'Explain paper money (jiaozi), Champa rice, and urbanization.',
          'Define Neo-Confucianism, foot-binding, and commercialization.',
          'Analyze how Tang and Song rulers used institutions, trade, and technology to strengthen the state.',
          'Evaluate how the Song urban market account describes commerce and city life.'
        ],
        timelineOrder: [
          'Sui Dynasty reunites China and builds the Grand Canal (581–618 CE)',
          'Tang Dynasty rules from Chang\'an (618–907 CE)',
          'An Lushan Rebellion weakens the Tang Dynasty (755–763 CE)',
          'Song Dynasty establishes its capital and expands the civil service exam (960 CE)',
          'Mongol conquest ends the Song Dynasty (1279 CE)',
          'CAUSE/EFFECT: Explain how Champa rice, paper money, and urbanization contributed to the Song economic boom.'
        ],
        visualAnalysis: [
          'Analyze the Song innovations figure and the population/Champa rice chart. How did agricultural and technological change reinforce each other?',
          'Study the timeline. Evaluate which development most changed Chinese society between 581 and 1279 CE.'
        ],
        sourceAnalysis: [
          'Compare Li Bai\'s Tang poem with Xuanzang\'s pilgrimage account using HIPP. How do the two sources reveal different sides of Tang culture and its connections to South Asia?',
          'Compare Xuanzang\'s pilgrimage account with the Song urban market account using HIPP. How do their purposes shape what they report about cities and exchange?'
        ],
        checkUnderstanding: [
          'Explain how the Sui and Tang dynasties reunified China and built a strong state.',
          'Analyze how the equal-field system, tribute states, and Chang\'an shaped Tang power and exchange.',
          'Explain how Champa rice, paper money, urbanization, and commercialization changed Song society.',
          'Evaluate how Neo-Confucianism and foot-binding reflected Song ideals of family and social order.'
        ],
        discussion: [
          'Evaluate this claim: "The Song dynasty\'s technological revolution was more important than its political unity." Use evidence from the chapter.',
          'How did Tang and Song China balance openness to foreign ideas with traditional Confucian values?'
        ],
        writingPrompt: 'DOCUMENT-BASED SHORT ESSAY: Using Li Bai\'s Tang poem, Xuanzang\'s pilgrimage account, and the Song urban market account, write a short essay that explains how medieval China changed while staying connected to the wider world. State a thesis, cite at least two documents, and explain one document\'s HIPP.'
      }),
      [
        S(
          'Period of Division Bridge, Sui & Tang Reunification',
          [
            'After the Han Dynasty fell (220 CE), China split into rival states during the Period of Division, sometimes called the Three Kingdoms era, until the Sui Dynasty (581–618 CE) reunited it.',
            'The Sui built the Grand Canal, a long waterway linking the Yellow River and Yangtze regions so grain and goods could move north to the capital.',
            'The Tang Dynasty (618–907 CE) built a strong central state with a capital at Chang\'an, a huge planned city and center of Silk Road trade, cosmopolitan culture, and international exchange.',
            'The Tang tried to secure land and revenue through the equal-field system, collected tribute from neighboring tribute states, and expanded meritocracy through examinations, though Wu Zetian (r. 690–705 CE) was the only woman to rule as emperor in her own name.',
            'The An Lushan Rebellion (755–763 CE) devastated the Tang state and weakened central control, while Buddhism in China grew along the Silk Road and linked China to South Asia through pilgrims such as Xuanzang.'
          ],
          [
            ['Sui Dynasty', 'The short Chinese dynasty (581–618 CE) that reunited China after the Period of Division and built the Grand Canal.'],
            ['Tang Dynasty', 'The Chinese dynasty (618–907 CE) known for a reunified empire, the capital Chang\'an, cosmopolitan trade, and a flowering of poetry and art.'],
            ['Grand Canal', 'A long artificial waterway linking the Yellow River and Yangtze River regions, built under the Sui to move grain and goods north to the capital.'],
            ['Buddhism in China', 'The spread of Buddhism from India into China along the Silk Road, where it blended with Chinese ideas and became a major religion.'],
            ['Period of Division (Three Kingdoms)', 'The era after the fall of the Han (c. 220–589 CE) when China split into rival states and was ruled by local warlords and nomadic groups.'],
            ['Chang\'an', 'The Tang capital (modern Xi\'an), a huge planned city and center of trade, culture, and international exchange on the Silk Road.'],
            ['meritocracy', 'A system in which people gain office and status through ability and examination rather than birth; strengthened under the Tang and Song.'],
            ['Wu Zetian', 'The only woman to rule China as emperor in her own name (r. 690–705 CE), during the Tang era.'],
            ['equal-field system', 'A Tang land system that gave each family a plot of land in return for taxes and labor service; it weakened as the population grew and land became scarce.'],
            ['tribute states', 'Neighboring kingdoms that sent tribute and gifts to the Tang court, gaining trade, recognition, and protection in return.'],
            ['An Lushan Rebellion', 'A devastating revolt (755–763 CE) led by a Tang general that weakened the dynasty and led to the loss of central control.']
          ],
          ['hist-g9-u3-timeline'],
          [
            P(
              'Tang Poetry — Thoughts on a Quiet Night',
              'Li Bai (attributed)',
              'c. 744 CE · Tang China',
              'Before my bed the moonlight shines like frost on the ground. I lift my head and gaze at the bright moon; I lower my head and think of home.',
              'Using HIPP, analyze Li Bai\'s poem as evidence for Tang culture. What does it reveal about feeling, imagination, and the poet\'s world?',
              {
                hipp: hipp(
                  'Tang China, c. 744 CE, when poetry was central to elite education and court culture.',
                  'Educated readers, officials, and companions who shared and recited poetry.',
                  'The poem expresses personal feeling and longing for home, using simple images of moonlight and silence.',
                  'An elite poet\'s inner perspective: it shows private emotion and literary skill, not the daily life of farmers, soldiers, or merchants.'
                )
              }
            ),
            P(
              'Buddhist Records of the Western Regions — On the Journey to India',
              'Xuanzang, Tang Buddhist monk',
              'c. 646 CE · Tang China',
              'I traveled west from Chang\'an through the desert and over the mountains to reach the land of the Buddha. In India I studied with Buddhist teachers and collected sacred texts. When I returned, the emperor welcomed me to Chang\'an, where scholars helped translate the texts into Chinese.',
              'Using HIPP, evaluate Xuanzang\'s account. What does his journey show about Tang China\'s connections to South Asia?',
              {
                hipp: hipp(
                  'Tang China, c. 646 CE, after Xuanzang returned from a long pilgrimage to India during a period of open Silk Road exchange.',
                  'The Tang emperor, court officials, and Chinese Buddhists who wanted news of Buddhist lands.',
                  'To describe his pilgrimage, record Buddhist teachings, and justify bringing sacred texts and teachers to China.',
                  'Buddhist pilgrim and scholar: he writes with religious purpose, emphasizing Buddhist institutions and the court\'s support, while saying less about other parts of Indian life.'
                )
              }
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
            'Song thinkers revived Confucianism as Neo-Confucianism, while commercialization expanded markets, credit, and private trade; meanwhile foot-binding spread among elite women as a mark of status and control.'
          ],
          [
            ['Song Dynasty', 'The Chinese dynasty (960–1279 CE) known for technological innovation, a market economy, urbanization, and a refined elite culture.'],
            ['gunpowder', 'A mixture of saltpeter, sulfur, and charcoal invented in Tang-era China and used for fireworks, weapons, and explosives in the Song period.'],
            ['magnetic compass', 'A navigation device using a magnetized needle that points north, developed in China and used by Song sailors to find direction at sea.'],
            ['movable type', 'A printing method that uses reusable individual characters to compose pages, invented in China by Bi Sheng in the 11th century.'],
            ['paper money (jiaozi)', 'The earliest paper currency, first issued by merchants in Song China as a lighter substitute for heavy strings of copper coins.'],
            ['Champa rice', 'A fast-ripening and drought-resistant rice variety introduced from Champa (Vietnam) that allowed two or more harvests a year and supported population growth.'],
            ['urbanization', 'The growth of cities and towns as more people moved from farming villages to trade, craft, and administrative centers.'],
            ['Neo-Confucianism', 'A revived and reshaped form of Confucian thought in the Song period that combined Confucian ethics with Buddhist and Daoist ideas, emphasizing self-cultivation and family duty.'],
            ['foot-binding', 'The practice of tightly binding girls\' feet to change their shape, common among elite women in Song and later China as a mark of status and control.'],
            ['commercialization', 'The expansion of production and trade for the market rather than for local or household use, with money, credit, and private merchants playing larger roles.']
          ],
          ['hist-g9-u3-song-innovations', 'hist-g9-u3-pop-champa-chart'],
          [
            P(
              'A Song Merchant Describes Hangzhou',
              'Anonymous Song-era urban account',
              'c. 1235 CE · Southern Song China',
              'The city of Hangzhou has many gates, and every day crowds come through them carrying fish, rice, silk, and firewood from the countryside. In the markets, shops selling paper money, tea, and printed books stay open late. Along the main street, houses of two or three stories stand close together, and men and women flock to the night markets.',
              'Using HIPP, evaluate this account of Hangzhou. How does the author\'s perspective shape what it shows about commerce, cities, and society?',
              {
                hipp: hipp(
                  'Southern Song Hangzhou, c. 1235 CE, a wealthy capital and center of printing, paper money, and long-distance trade.',
                  'Educated readers in Song China who wanted a portrait of the capital and its prosperity.',
                  'To describe the wealth, order, and lively commercial life of the city for contemporaries and later readers.',
                  'Urban elite perspective: it celebrates commerce and city life, but says little about the poor, labor, or the rural countryside.'
                )
              }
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
          'Define the Phags-pa script, Rabban Bar Sauma, and cultural syncretism.',
          'Define the Ming Dynasty, Zheng He, the Forbidden City, and isolationism.',
          'Explain treasure voyages, the Single Whip Tax Reform, and Great Wall reconstruction.',
          'Describe the Hongwu Emperor, Yongle Emperor, and Matteo Ricci.',
          'Define the Qing Dynasty, the Manchus, global trade, and silver.',
          'Identify the Kangxi Emperor and explain the Banner system and Manila galleons.',
          'Define the queue mandate, Canton system roots, and Ming-to-Qing transition.',
          'Explain how Manila galleons and silver flows connected China with the Americas and Europe.'
        ],
        timelineOrder: [
          'Kublai Khan founds the Yuan Dynasty (1271 CE)',
          'Ming Dynasty restores Chinese rule (1368 CE)',
          'Zheng He leads treasure voyages across the Indian Ocean (1405–1433 CE)',
          'Single Whip Tax Reform simplifies Ming taxes (1581 CE)',
          'Manchus found the Qing Dynasty (1644 CE)',
          'CAUSE/EFFECT: Explain how silver flows from the Americas and Japan reshaped Ming and early Qing China.'
        ],
        visualAnalysis: [
          'Analyze the timeline and the silver trade flow diagram. How did Mongol rule, Ming voyages, and global silver connect China to Afro-Eurasia?',
          'Study the silver trade flow diagram. Evaluate how overseas demand for Chinese goods shaped China\'s economy and government.'
        ],
        sourceAnalysis: [
          'Compare Marco Polo\'s account with Ibn Battuta\'s account using HIPP. How do their purposes and perspectives shape what they report about Mongol-ruled China?',
          'Compare Zheng He\'s Changle Inscription with the Kangxi Emperor\'s edict using HIPP. How did Ming and Qing rulers justify control over foreign contact?'
        ],
        checkUnderstanding: [
          'Analyze how the Yuan dynasty blended Mongol rule with Chinese institutions and how ethnic hierarchy shaped society.',
          'Explain how Ming maritime voyages and the Single Whip Tax Reform changed China\'s economy.',
          'Evaluate how early Qing rulers used the Banner system, the queue mandate, and trade controls to consolidate power.',
          'Explain how global silver flows connected China with the Americas, Japan, and Europe.'
        ],
        discussion: [
          'Evaluate this claim: "China turned inward after Zheng He because it had nothing to gain from the wider world." Use evidence from trade and silver.',
          'How did foreign rulers and ideas—Mongols, Jesuits, and Manchus—change China between 1279 and 1750?'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Marco Polo\'s Travels, Ibn Battuta\'s Rihla, Zheng He\'s Changle Inscription, and the Kangxi Emperor\'s edict, write a short essay that evaluates how China\'s rulers managed contact with foreign peoples and trade between 1279 and 1750. State a thesis, cite at least two documents, and explain the HIPP of one document.'
      }),
      [
        S(
          'The Yuan Dynasty: Mongol Rule & Exchange',
          [
            'The Mongol Empire, founded by Genghis Khan in the early 1200s, grew into the largest land empire in history and connected Eurasia through trade and conquest.',
            'Kublai Khan (r. 1260–1294) completed the conquest of China in 1279 and founded the Yuan Dynasty (1271–1368 CE).',
            'The Pax Mongolica brought relative peace and stability across Eurasia, making Silk Road trade and travel safer for merchants and missionaries.',
            'The Yuan imposed an ethnic hierarchy that ranked Mongols above Central Asians, northern Chinese, and southern Chinese, and it used a postal relay system (Yam) to send messages quickly; it also promoted the Phags-pa script to write multiple languages.',
            'Yuan exchange brought travelers such as Marco Polo and Rabban Bar Sauma, and cultural syncretism blended Mongol, Chinese, Islamic, and Buddhist traditions.'
          ],
          [
            ['Mongol Empire', 'The vast empire founded by Genghis Khan in the early 1200s that, at its height, stretched from China to eastern Europe and connected Eurasia.'],
            ['Kublai Khan', 'The Mongol ruler (r. 1260–1294) who completed the conquest of China and established the Yuan Dynasty.'],
            ['Yuan Dynasty', 'The Mongol-led dynasty of China (1271–1368 CE), founded by Kublai Khan, that blended Mongol, Chinese, and Central Asian rule.'],
            ['Marco Polo', 'A Venetian merchant who traveled through Mongol Asia in the late 1200s and described China and the court of Kublai Khan in a famous book.'],
            ['Pax Mongolica', 'The period of relative peace and stability across Eurasia after the Mongol conquests that made Silk Road trade and travel safer.'],
            ['ethnic hierarchy', 'The Yuan policy of ranking peoples by status, with Mongols at the top, Central Asians next, northern Chinese below them, and southern Chinese at the bottom.'],
            ['postal relay system (Yam)', 'The Mongol network of relay stations and horses that carried messages and officials quickly across the empire.'],
            ['Phags-pa script', 'The writing system created under Kublai Khan to write Mongol, Chinese, and other languages of the Yuan empire; it was meant to unify script across cultures.'],
            ['Rabban Bar Sauma', 'A Nestorian Christian monk from China who traveled as a diplomat to Europe in the late 1200s, showing the reach of Mongol-era exchange.'],
            ['cultural syncretism', 'The blending of beliefs, styles, and practices from different cultures, such as the mixing of Mongol, Chinese, Islamic, and Buddhist traditions in Yuan China.']
          ],
          ['hist-g9-u3-timeline'],
          [
            P(
              'The Travels of Marco Polo — On the Great City of Kinsai',
              'Marco Polo (recorded by Rustichello da Pisa)',
              'c. 1298 · Venice',
              'The city of Kinsai is the greatest city in the world. Its streets are filled with merchants, and its markets offer spices, silk, and pearls. The people are many and live in fine houses, and the great khan rules over all with wisdom and power.',
              'Using HIPP, analyze Marco Polo\'s description of Mongol China. What are its strengths and limits as evidence?',
              {
                hipp: hipp(
                  'Venice, c. 1298, after Marco Polo returned from years of travel in Mongol Asia and dictated his account to a writer.',
                  'Wealthy European merchants, patrons, and readers eager for news of Asia and its wealth.',
                  'To describe the wealth, size, and wonders of Kublai Khan\'s empire and to entertain and inform European readers.',
                  'European merchant-traveler perspective: he admires commerce and the khan\'s power but writes for a European audience and may repeat court or informant views.'
                )
              }
            ),
            P(
              'The Rihla — On Travel in the Lands of the Mongols',
              'Ibn Battuta',
              'c. 1355 · Morocco',
              'The cities of this land are busy and full of crafts. The rulers are Mongols, and in some regions the people follow Islam, while in others they follow the customs of China. The roads are well kept, and travelers are received in safety, but many customs differ from those of the lands of Islam.',
              'Using HIPP, compare Ibn Battuta\'s account with Marco Polo\'s. How do their backgrounds and purposes shape what they notice and report?',
              {
                hipp: hipp(
                  'Morocco, c. 1355, after Ibn Battuta\'s long travels through the Islamic world and lands ruled by Mongols.',
                  'Readers in the Islamic world, especially educated Muslims interested in travel and law.',
                  'To record his travels and describe the customs, safety, and beliefs of the lands he visited.',
                  'Muslim traveler and judge (qadi) perspective: he notices roads, law, and religion, and compares foreign customs with Islamic norms.'
                )
              }
            )
          ]
        ),
        S(
          'Ming Dynasty: Maritime Voyages & the Forbidden City',
          [
            'The Ming Dynasty (1368–1644 CE) was founded by the Hongwu Emperor (r. 1368–1398), a peasant leader who restored Chinese rule after the Yuan.',
            'The Yongle Emperor (r. 1402–1424) moved the capital to Beijing, built the Forbidden City, and sponsored Zheng He\'s seven treasure voyages across the Indian Ocean (1405–1433 CE).',
            'Ming rulers rebuilt and extended the Great Wall in stone and brick to defend the northern frontier against Mongol raids.',
            'The Single Whip Tax Reform (1581) simplified taxes by demanding payment in silver instead of labor and goods.',
            'Jesuit missionary Matteo Ricci reached China in 1582 and worked to spread Christianity and Western learning among Ming scholars, while later Ming policy turned toward isolationism.'
          ],
          [
            ['Ming Dynasty', 'The Chinese dynasty (1368–1644 CE) that restored Chinese rule after the Yuan, rebuilt the Great Wall, and sponsored great maritime voyages.'],
            ['Zheng He', 'A Ming admiral and explorer (c. 1371–1433) who led seven large treasure fleets across the Indian Ocean from China to Southeast Asia, India, Arabia, and East Africa.'],
            ['Forbidden City', 'The imperial palace complex in Beijing built by the Ming in the early 1400s, where emperors lived and ruled for nearly 500 years.'],
            ['isolationism', 'A policy of limiting contact and trade with foreign countries; Ming and later Qing rulers restricted maritime trade and foreign influence at times.'],
            ['treasure voyages', 'The seven Ming naval expeditions led by Zheng He (1405–1433) that carried gifts, trade goods, and envoys across the Indian Ocean.'],
            ['Single Whip Tax Reform', 'The Ming reform (1581) that simplified taxes by demanding payment in silver instead of labor and goods.'],
            ['Great Wall reconstruction', 'The Ming rebuilding and extension of the Great Wall in stone and brick to defend the northern frontier against Mongol raids.'],
            ['Hongwu Emperor', 'The peasant leader who founded the Ming Dynasty (r. 1368–1398) and restored Chinese rule after the Yuan.'],
            ['Yongle Emperor', 'The Ming emperor (r. 1402–1424) who moved the capital to Beijing, built the Forbidden City, and sponsored Zheng He\'s voyages.'],
            ['Matteo Ricci', 'An Italian Jesuit missionary who reached China in 1582 and worked to spread Christianity and Western learning among Ming scholars.']
          ],
          ['hist-g9-u3-zheng-he-map'],
          [
            P(
              'The Changle Inscription',
              'Zheng He, Ming admiral',
              '1431 CE · Changle, Fujian, China',
              'I have been ordered by the emperor to lead ships to the countries beyond the seas. We have crossed the ocean and reached more than thirty countries, bringing gifts and receiving envoys in return. The seas have been peaceful, and the people of distant lands have come to offer tribute.',
              'Using HIPP, analyze the Changle Inscription. How does it justify the treasure voyages and present Ming power?',
              {
                hipp: hipp(
                  'Ming China, 1431 CE, after six treasure voyages; Zheng He was preparing a seventh expedition ordered by the Yongle Emperor\'s successor.',
                  'Local officials, merchants, and later readers in Changle and other Chinese ports, and the emperor\'s court.',
                  'To record the emperor\'s command, celebrate the voyages\' achievements, and present Zheng He as a loyal servant of the throne.',
                  'Imperial and elite perspective: it emphasizes peace, tribute, and the emperor\'s glory, while leaving out costs, dangers, and lives lost at sea.'
                )
              }
            )
          ]
        ),
        S(
          'Early Qing & the Global Silver Economy (~1644 – ~1750 CE)',
          [
            'The Qing Dynasty (1644–1912 CE) was founded by the Manchus, a people from northeast China who conquered the Ming after a long period of war known as the Ming-to-Qing transition.',
            'The Qing imposed the queue mandate, requiring Han Chinese men to shave the front of their heads and wear a long braid as a sign of loyalty.',
            'The Banner system organized Manchu soldiers and officials into military-social units that helped the Qing govern China.',
            'The Kangxi Emperor (r. 1661–1722) stabilized and expanded the empire, promoted Confucian learning, and managed relations with Europeans; early Qing trade rules became the roots of the later Canton system.',
            'Global trade grew rapidly as Manila galleons carried silver from Mexico to Manila and traded it for Chinese silk, tea, and porcelain, while silver also came from Japan.'
          ],
          [
            ['Qing Dynasty', 'The last imperial dynasty of China (1644–1912 CE), founded by the Manchus, that expanded China\'s territory and economy.'],
            ['Manchus', 'A people from northeast China (Manchuria) who conquered China in 1644 and founded the Qing Dynasty.'],
            ['global trade', 'The exchange of goods, money, and ideas across oceans and continents; in the 1600s–1700s, a growing share of the world\'s silver flowed to China through this trade.'],
            ['silver', 'A precious metal used as money in China and across the world; in the Ming–Qing era, silver from the Americas and Japan paid for Chinese silk, tea, and porcelain.'],
            ['Kangxi Emperor', 'A Qing emperor (r. 1661–1722) who stabilized and expanded the empire, promoted Confucian learning, and managed relations with Europeans.'],
            ['Banner system', 'The Manchu military and social organization that divided members into banners and provided soldiers and administrators for the Qing state.'],
            ['Manila galleons', 'Spanish ships that carried silver from Mexico to Manila and traded it for Chinese goods, linking China to the Americas.'],
            ['queue mandate', 'The Qing order that Han Chinese men shave the front of their heads and wear a long braid (queue) as a sign of loyalty to the dynasty.'],
            ['Canton system roots', 'The early Qing arrangement that limited foreign trade to specific ports and officials, especially Guangzhou (Canton); it became the formal Canton system in the 1700s.'],
            ['Ming-to-Qing transition', 'The period of war and change (c. 1618–1683) when the Ming dynasty collapsed and the Manchu Qing took control of China.']
          ],
          ['hist-g9-u3-silver-trade'],
          [
            P(
              'Kangxi Emperor\'s Edict to Foreign Traders',
              'Kangxi Emperor of the Qing Dynasty',
              'c. 1685 · Beijing, Qing China',
              'Traders from distant countries may come to our ports to buy tea, silk, and porcelain. They must obey our laws and be respectful. We permit trade because it brings goods to our people and shows the greatness of the empire. But we do not allow foreigners to settle and disturb our customs.',
              'Using HIPP, analyze the Kangxi Emperor\'s edict. How does it justify Qing control over foreign trade and contact?',
              {
                hipp: hipp(
                  'Early Qing China, c. 1685, after the Qing had secured the coast and reopened maritime trade at selected ports.',
                  'Foreign merchants, Chinese port officials, and Qing subjects.',
                  'To set terms for foreign trade, claim imperial authority over it, and present the Qing emperor as a generous but firm ruler.',
                  'Imperial Chinese perspective: it presents trade as a favor granted by the emperor and stresses control and cultural superiority.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
