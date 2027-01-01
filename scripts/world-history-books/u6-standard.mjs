// u6-standard.mjs — Grade 9 World History [Standard], Unit 6
// The Islamic World (~600 CE – ~1750 CE)
// 2 chapters, 4 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: The Islamic World',
  summary: 'From the origins of Islam and the early caliphates to the Golden Age of science and trade, and then to the Ottoman, Safavid, and Mughal gunpowder empires: how Islamic societies connected Asia, Africa, and Europe.',
  chapters: [
    C(
      'Origins of Islam, Caliphates & the Golden Age (~600 CE – ~1258 CE)',
      'How did the birth of Islam, the early caliphates, and expanding trade networks spark a Golden Age of science, philosophy, and cultural exchange across three continents?',
      R({
        vocabCheck: [
          'Define Muhammad, Mecca, Medina, and the Hijra.',
          'Explain the Quran and the Five Pillars of Islam.',
          'Define caliphate and describe the Umayyad and Abbasid Caliphates.',
          'Describe Baghdad, the House of Wisdom, and algebra.',
          'Explain what made the Islamic Golden Age a time of learning and trade.'
        ],
        checkUnderstanding: [
          'How did the life of Muhammad and the Hijra shape the early Muslim community?',
          'How did the Umayyad and Abbasid Caliphates expand and govern a large empire?',
          'How did the House of Wisdom and trade networks create the Islamic Golden Age?'
        ],
        discussion: [
          'Evaluate this statement: "The Islamic Golden Age was caused mainly by trade." Use evidence from at least two sections.'
        ]
      }),
      [
        S(
          'Origins of Islam & the Five Pillars',
          [
            'Muhammad was born in Mecca around 570 CE, worked as a merchant, and became known for honesty and fair dealing.',
            'In 610 CE he received revelations that he and his followers believed came from the one God; he taught monotheism, moral living, and care for the poor and weak.',
            'In 622 CE Muhammad and his followers made the Hijra from Mecca to Medina, where he built a united community and agreed to the Constitution of Medina.',
            'Muhammad\'s teachings were gathered in the Quran, and Muslims follow the Five Pillars of Islam: declaring faith in one God and Muhammad as his messenger, praying five times a day, giving alms, fasting during Ramadan, and making a pilgrimage to Mecca.'
          ],
          [
            ['Muhammad', 'The 7th-century prophet of Islam, born in Mecca around 570 CE, whose teachings formed the basis of the Muslim faith.'],
            ['Mecca', 'The holy city in the Arabian Peninsula where Muhammad was born and where Muslims make the hajj pilgrimage.'],
            ['Medina', 'The city where Muhammad and his followers settled after the Hijra in 622 CE and built the first Muslim community.'],
            ['Hijra', 'The migration of Muhammad and his followers from Mecca to Medina in 622 CE, which marks the start of the Islamic calendar.'],
            ['Quran', 'The holy book of Islam, containing the revelations that Muslims believe God gave to Muhammad.'],
            ['Five Pillars of Islam', 'The five core duties of Muslims: declaring faith, daily prayer, charity, fasting in Ramadan, and the pilgrimage to Mecca.']
          ],
          ['hist-g9-u6-islam-expansion-map'],
          [
            P(
              'The Constitution of Medina',
              'Muhammad and the clans of Medina (agreement text)',
              '622 CE · Medina',
              'This is a book from Muhammad, the Prophet, between the believers and those who follow them, and the Jews of Medina. They shall form one community (umma) apart from other people. Each group shall keep its own religion and shall not be harmed. Together they shall defend the city against any attack, and disputes among them shall be brought to Muhammad for judgment.',
              'What groups does the Constitution unite, and how does it protect them? Why was this agreement important for building a community in Medina?'
            )
          ]
        ),
        S(
          'Umayyad, Abbasid & the Islamic Golden Age',
          [
            'After Muhammad died in 632 CE, caliphs led the Muslim community and expanded the caliphate across Arabia, the Middle East, North Africa, and Persia.',
            'The Umayyad Caliphate (661–750 CE) ruled from Damascus and spread Muslim rule from Spain to the Indus; in 732 CE Frankish forces stopped its advance at the Battle of Tours.',
            'The Abbasid Caliphate (750–1258 CE) moved the capital to Baghdad, where the House of Wisdom brought together scholars who translated Greek, Persian, and Indian works into Arabic.',
            'During the Islamic Golden Age, scholars such as al-Khwarizmi developed algebra, physicians such as Ibn Sina wrote medical texts, and craft workers made astrolabes, calligraphy, and arabesque art as trade linked Asia, Africa, and Europe.'
          ],
          [
            ['caliphate', 'The territory and government led by a caliph, who was seen as the successor to Muhammad and leader of the Muslim community.'],
            ['Umayyad Caliphate', 'The first great hereditary Muslim dynasty (661–750 CE), ruled from Damascus, that expanded Muslim rule from Spain to the Indus.'],
            ['Abbasid Caliphate', 'The Muslim dynasty (750–1258 CE) that moved the capital to Baghdad and supported learning, science, and trade during the Islamic Golden Age.'],
            ['Baghdad', 'The capital of the Abbasid Caliphate, founded in 762 CE, which became a great center of trade, learning, and culture.'],
            ['House of Wisdom', 'The famous library and center of learning in Baghdad where scholars translated and studied Greek, Persian, and Indian works.'],
            ['algebra', 'A branch of mathematics developed by Islamic scholars such as al-Khwarizmi, using symbols and equations to solve problems.']
          ],
          ['hist-g9-u6-golden-age-innovations'],
          [
            P(
              'Caliph al-Ma\'mun\'s Foundation of the House of Wisdom',
              'Abbasid court tradition (attributed to al-Ma\'mun)',
              'c. 830 CE · Baghdad',
              'We have brought together in our House of Wisdom books from Greece, Persia, and India. Our scholars translate them into Arabic, and they check what is true by reasoning and measurement. We have learned astronomy from India, medicine from Greece, and administration from Persia. Knowledge has no country; it belongs to all who seek truth.',
              'Why did Abbasid rulers gather foreign works and translate them? What does this account show about how knowledge traveled in the Golden Age?'
            )
          ]
        )
      ]
    ),
    C(
      'The Gunpowder Empires (~1450 CE – ~1750 CE)',
      'How did the Ottoman, Safavid, and Mughal empires combine gunpowder weapons, centralized bureaucracies, and religious policies to conquer and govern diverse lands?',
      R({
        vocabCheck: [
          'Define the Ottoman Empire and explain the conquest of Constantinople / Istanbul (1453).',
          'Describe Mehmed II and Suleiman the Magnificent.',
          'Explain the Janissaries and how they strengthened the Ottoman army.',
          'Define the Safavid Empire, Shia Islam, and Isfahan.',
          'Describe the Mughal Empire, Akbar the Great, and the Taj Mahal.'
        ],
        checkUnderstanding: [
          'How did the Ottomans build an empire across Europe, Asia, and Africa?',
          'How did the Safavid and Mughal empires use religion, military power, and government to rule?',
          'How did Akbar the Great and Shah Jahan shape the Mughal Empire?'
        ],
        discussion: [
          'Evaluate this statement: "Gunpowder weapons were the main reason the three empires grew so powerful." Use evidence from at least two sections.'
        ]
      }),
      [
        S(
          'The Ottoman Empire: Crossroads of Europe, Asia & Africa',
          [
            'The Ottoman Empire grew from Turkish warrior states in Anatolia after 1300 CE and expanded into the Balkans, the Middle East, and North Africa.',
            'In 1453 CE Mehmed II captured Constantinople and renamed it Istanbul, making it the Ottoman capital and a center of trade between Europe and Asia.',
            'Suleiman the Magnificent (r. 1520–1566) brought the empire to its height, conquered lands in Europe and Mesopotamia, and issued law codes and supported art and architecture.',
            'The Janissaries were an elite Ottoman infantry made of young men taken through the devshirme system; with gunpowder weapons and siege cannons, they helped the empire win many wars, and the sultan ruled through a grand vizier and a large bureaucracy.'
          ],
          [
            ['Ottoman Empire', 'The Turkish Muslim empire (c. 1300–1922) that ruled Anatolia, the Balkans, the Middle East, and North Africa from Istanbul.'],
            ['Constantinople / Istanbul (1453)', 'The Byzantine capital conquered by Mehmed II in 1453 and renamed Istanbul, becoming the Ottoman capital.'],
            ['Mehmed II', 'The Ottoman sultan (r. 1451–1481) who conquered Constantinople in 1453 and expanded the empire in Europe and Asia.'],
            ['Suleiman the Magnificent', 'The Ottoman sultan (r. 1520–1566) who expanded the empire to its height and became famous for his laws and building projects.'],
            ['Janissaries', 'Elite Ottoman soldiers recruited through the devshirme system, trained as infantry and known for discipline and loyalty to the sultan.']
          ],
          ['hist-g9-u6-gunpowder-empires-map'],
          [
            P(
              'Ogier Ghiselin de Busbecq\'s Turkish Letters',
              'Ogier Ghiselin de Busbecq, Habsburg ambassador',
              '1555–1562 CE · Istanbul, Ottoman Empire',
              'The Turks are careful to keep their army ready and their laws firm. The Janissaries live in barracks, obey their officers, and receive regular pay. They are trained from youth to endure hardship and to use their guns well. In the sultan\'s court, the greatest officials wait on him in silence, and his word is law. I saw no sign that the empire was weak; rather, it seemed strong and well ordered.',
              'What does Busbecq admire about the Ottoman army and court? Why might a European ambassador write such a report?'
            )
          ]
        ),
        S(
          'Safavid Persia & Mughal India',
          [
            'The Safavid Empire (1501–1736) rose in Persia under Shah Ismail I, who made Shia Islam the state religion and united the region against its Sunni Ottoman rivals.',
            'Shah Abbas I strengthened the Safavid state and moved the capital to Isfahan, which became a center of trade, architecture, and the arts.',
            'The Mughal Empire was founded by Babur, who won the Battle of Panipat in 1526 and built a Muslim state across much of northern India; Akbar the Great (r. 1556–1605) expanded and strengthened it through tolerance and reform.',
            'Akbar abolished the jizya tax on non-Muslims and promoted peace among religions; his son Shah Jahan built the Taj Mahal, while later rulers such as Aurangzeb expanded the empire but faced growing conflicts.'
          ],
          [
            ['Safavid Empire', 'The Shia Muslim empire (1501–1736) that ruled Persia and became a rival of the Sunni Ottoman Empire.'],
            ['Shia Islam', 'The branch of Islam that believes leadership should pass through the family of Muhammad; it became the state religion of the Safavid Empire.'],
            ['Isfahan', 'The Safavid capital under Shah Abbas I, famous for its beautiful mosques, palaces, and royal square.'],
            ['Mughal Empire', 'The Muslim empire (1526–1857) that ruled much of the Indian subcontinent and produced famous art and architecture.'],
            ['Akbar the Great', 'The Mughal emperor (r. 1556–1605) who expanded the empire, strengthened the government, and promoted tolerance among religions.'],
            ['Taj Mahal', 'The white marble tomb built in Agra by Shah Jahan for his wife, one of the great monuments of the Mughal Empire.']
          ],
          ['hist-g9-u6-gunpowder-comparison'],
          [
            P(
              'Jahangir\'s Memoirs on Akbar\'s Religious Tolerance',
              'Jahangir, Mughal emperor',
              'c. 1620 CE · Mughal India',
              'My father, the Emperor Akbar, gathered scholars of many faiths in his court and listened to their debates. He ordered that no one should be forced into a religion, and he allowed Hindu temples and Muslim mosques to stand in peace. He stopped the tax on non-Muslims, and he said that the ruler should be a father to all his people, whatever their faith. Thus he won loyalty from Hindus, Muslims, and others in his realm.',
              'How does Jahangir describe Akbar\'s religious policy? Why might this account build a positive picture of Akbar?'
            )
          ]
        )
      ]
    )
  ]
};
