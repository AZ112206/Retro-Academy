// u6-honors.mjs — Grade 9 World History [Honors], Unit 6
// The Islamic World (~600 CE – ~1750 CE)
// 2 chapters, 4 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: The Islamic World',
  summary: 'From the origins of Islam and the early caliphates to the Golden Age of science and trade, and then to the Ottoman, Safavid, and Mughal gunpowder empires: how Islamic societies connected Asia, Africa, and Europe, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Origins of Islam, Caliphates & the Golden Age (~600 CE – ~1258 CE)',
      'How did the birth of Islam, the early caliphates, and expanding trade networks spark a Golden Age of science, philosophy, and cultural exchange across three continents?',
      R({
        vocabCheck: [
          'Define Muhammad, Mecca, Medina, the Hijra, and the Quran.',
          'Explain the Five Pillars of Islam and the meaning of monotheism.',
          'Describe the Kaaba, mosque, Sunnah & Hadith, umma, and People of the Book.',
          'Define caliphate and describe the Umayyad and Abbasid Caliphates.',
          'Identify Damascus, Baghdad, and Cordoba (al-Andalus).',
          'Describe the House of Wisdom and al-Khwarizmi.',
          'Explain Ibn Sina (Avicenna), the astrolabe, and calligraphy & arabesque.',
          'Explain how trade networks and the House of Wisdom created the Islamic Golden Age.'
        ],
        timelineOrder: [
          'Muhammad and his followers make the Hijra to Medina (622 CE)',
          'The Umayyad Caliphate is established and rules from Damascus (661 CE)',
          'Frankish forces stop the Umayyad advance at the Battle of Tours (732 CE)',
          'The Abbasid Caliphate moves the capital to Baghdad (762 CE)'
        ],
        visualAnalysis: [
          'Study the Islamic expansion map. Explain how the caliphates expanded across three continents, and how the Sunni-Shia split divided the Muslim community.'
        ],
        checkUnderstanding: [
          'How did the Hijra and the Constitution of Medina help shape the early Muslim community?',
          'How did the Umayyad and Abbasid Caliphates expand and govern such a large and diverse empire?',
          'How did the House of Wisdom, Islamic scholars, and trade networks create the Islamic Golden Age?'
        ],
        discussion: [
          'Evaluate this statement: "The Islamic Golden Age was caused mainly by trade." Use evidence from at least two sections.',
          'Why were the People of the Book important in the early Muslim empire, and how did their treatment shape Muslim rule?'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO caliphates—the Umayyads and the Abbasids—differed in the way they ruled and spread culture. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Origins of Islam & the Five Pillars',
          [
            'Muhammad was born in Mecca around 570 CE, worked as a merchant, and became known as a trusted man; the Arabian Peninsula at that time was a crossroads of trade and religion.',
            'From 610 CE, Muhammad taught monotheism, moral reform, and care for the poor; he opposed the worship of idols at the Kaaba, which drew hostility from wealthy Meccans who feared losing trade.',
            'In 622 CE the Hijra took Muhammad and his followers to Medina, where he joined the clans into one umma (community) and agreed to the Constitution of Medina.',
            'Muslims follow the Quran and the Sunnah & Hadith (the words and actions of Muhammad), and they perform the Five Pillars of Islam: faith, prayer, almsgiving, fasting during Ramadan, and hajj to Mecca.',
            'Muslims worship in a mosque and respect the People of the Book—Jews and Christians who follow one God and received earlier scriptures—as protected communities with rights to practice their faith.'
          ],
          [
            ['Muhammad', 'The 7th-century prophet of Islam, born in Mecca around 570 CE, whose teachings formed the basis of the Muslim faith.'],
            ['Mecca', 'The holy city in the Arabian Peninsula where Muhammad was born and where Muslims make the hajj pilgrimage.'],
            ['Medina', 'The city where Muhammad and his followers settled after the Hijra in 622 CE and built the first Muslim community.'],
            ['Hijra', 'The migration of Muhammad and his followers from Mecca to Medina in 622 CE, which marks the start of the Islamic calendar.'],
            ['Quran', 'The holy book of Islam, containing the revelations that Muslims believe God gave to Muhammad.'],
            ['Five Pillars of Islam', 'The five core duties of Muslims: declaring faith, daily prayer, charity, fasting in Ramadan, and the pilgrimage to Mecca.'],
            ['monotheism', 'The belief in one God; it is the central belief of Islam and the basis of Muhammad\'s teaching in Mecca.'],
            ['Kaaba', 'The cube-shaped sacred building in Mecca that Muslims face during prayer and circle during the hajj.'],
            ['mosque', 'A Muslim house of worship, often with a prayer hall, a courtyard, and a minaret from which the call to prayer is made.'],
            ['Sunnah & Hadith', 'The Sunnah is the example of Muhammad\'s words and actions, and the Hadith are reports that record them.'],
            ['umma (community)', 'The community of Muslims that Muhammad built in Medina and that became the model for later Muslim society.'],
            ['People of the Book', 'Jews and Christians, who follow one God and earlier scriptures; Muslim rulers usually allowed them to keep their faith as protected groups.']
          ],
          ['hist-g9-u6-islam-expansion-map', 'hist-g9-u6-sunni-shia-diagram'],
          [
            P(
              'The Constitution of Medina',
              'Muhammad and the clans of Medina (agreement text)',
              '622 CE · Medina',
              'This is a book from Muhammad, the Prophet, between the believers and those who follow them, and the Jews of Medina. They shall form one community (umma) apart from other people. Each group shall keep its own religion and shall not be harmed. Together they shall defend the city against any attack, and disputes among them shall be brought to Muhammad for judgment.',
              'What groups does the Constitution unite, and how does it treat non-Muslims? How does it show the early community\'s goals?'
            )
          ]
        ),
        S(
          'Umayyad, Abbasid & the Islamic Golden Age',
          [
            'After Muhammad died in 632 CE, caliphs led the umma; Muslim armies expanded rapidly, and the Umayyad Caliphate (661–750 CE) ruled from Damascus with lands from Spain to the Indus.',
            'The Umayyads built Cordoba (al-Andalus) in Spain into a center of learning; in 732 CE Frankish forces defeated a Muslim army at the Battle of Tours, limiting Muslim expansion in western Europe.',
            'The Abbasid Caliphate (750–1258 CE) overthrew the Umayyads and built Baghdad as its capital, where the House of Wisdom translated Greek, Persian, and Indian texts into Arabic.',
            'Golden Age scholars such as al-Khwarizmi advanced algebra and astronomy, Ibn Sina (Avicenna) wrote the Canon of Medicine, and inventors and craftsmen improved the astrolabe, paper making, calligraphy, and arabesque design.',
            'Trade linked the Islamic world with Africa, India, China, and Europe, spreading goods, crops, and knowledge across three continents.'
          ],
          [
            ['caliphate', 'The territory and government led by a caliph, who was seen as the successor to Muhammad and leader of the Muslim community.'],
            ['Umayyad Caliphate', 'The first great hereditary Muslim dynasty (661–750 CE), ruled from Damascus, that expanded Muslim rule from Spain to the Indus.'],
            ['Abbasid Caliphate', 'The Muslim dynasty (750–1258 CE) that moved the capital to Baghdad and supported learning, science, and trade during the Islamic Golden Age.'],
            ['Baghdad', 'The capital of the Abbasid Caliphate, founded in 762 CE, which became a great center of trade, learning, and culture.'],
            ['House of Wisdom', 'The famous library and center of learning in Baghdad where scholars translated and studied Greek, Persian, and Indian works.'],
            ['algebra', 'A branch of mathematics developed by Islamic scholars such as al-Khwarizmi, using symbols and equations to solve problems.'],
            ['Damascus', 'The capital of the Umayyad Caliphate, a major city in Syria that served as the center of Muslim rule from 661 to 750 CE.'],
            ['Cordoba (al-Andalus)', 'The Umayyad-ruled city in Spain that became a famous center of learning, libraries, and religious tolerance in medieval Europe.'],
            ['al-Khwarizmi', 'The Persian mathematician and scholar of the House of Wisdom whose book on equations gave us algebra and the word algorithm.'],
            ['Ibn Sina (Avicenna)', 'The Persian physician and philosopher (980–1037) whose Canon of Medicine was used in Islamic and European medical schools for centuries.'],
            ['astrolabe', 'An astronomical instrument used to measure the positions of stars and the sun, helping travelers find direction and time for prayer.'],
            ['calligraphy & arabesque', 'Islamic art forms: calligraphy is decorative writing of Arabic script, and arabesque is flowing pattern art based on plants and geometry.']
          ],
          ['hist-g9-u6-golden-age-innovations', 'hist-g9-u6-timeline'],
          [
            P(
              'Caliph al-Ma\'mun\'s Foundation of the House of Wisdom',
              'Abbasid court tradition (attributed to al-Ma\'mun)',
              'c. 830 CE · Baghdad',
              'We have brought together in our House of Wisdom books from Greece, Persia, and India. Our scholars translate them into Arabic, and they check what is true by reasoning and measurement. We have learned astronomy from India, medicine from Greece, and administration from Persia. Knowledge has no country; it belongs to all who seek truth.',
              'Why did Abbasid rulers gather foreign works and translate them? How does this account present Baghdad as a center of world knowledge?'
            ),
            P(
              'Ibn Sina\'s Canon of Medicine (excerpt)',
              'Ibn Sina (Avicenna)',
              '1025 CE · Persia',
              'Medicine is the science by which we learn the conditions of the human body, how health is kept, and how disease is cured. Health is a balance of the body\'s elements, and illness comes when that balance is disturbed. A physician must observe the patient carefully, ask about the illness, and test treatment by experience. What is learned from Greek and Indian physicians should be kept, examined, and improved.',
              'What does Ibn Sina say a physician should do, and where does medical knowledge come from? Why was his book important in both Islamic and European schools?'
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
          'Define the Ottoman Empire, Constantinople / Istanbul (1453), Mehmed II, and Suleiman the Magnificent.',
          'Explain the Janissaries, gunpowder / siege cannons, and the devshirme system.',
          'Describe the millet system, Topkapi Palace, and Mimar Sinan.',
          'Define the Safavid Empire, Shia Islam, Isfahan, Shah Ismail I, and Shah Abbas I.',
          'Describe the Mughal Empire, Babur, and the Battle of Panipat (1526).',
          'Explain Akbar the Great, jizya abolition, and Shah Jahan.',
          'Describe the Taj Mahal and Mughal architecture.',
          'Explain how the three empires used gunpowder, bureaucracy, and religious policy to govern diverse lands.'
        ],
        timelineOrder: [
          'Mehmed II conquers Constantinople and renames it Istanbul (1453 CE)',
          'Babur founds the Mughal Empire after the Battle of Panipat (1526 CE)',
          'Suleiman the Magnificent rules the Ottoman Empire at its height (1520–1566 CE)',
          'Shah Jahan builds the Taj Mahal in Agra (1632–1653 CE)'
        ],
        visualAnalysis: [
          'Study the gunpowder empires comparison matrix. Explain how the Ottoman, Safavid, and Mughal empires differed in religion, military, bureaucracy, and architecture.'
        ],
        checkUnderstanding: [
          'How did the Ottomans build an empire across Europe, Asia, and Africa, and what role did the Janissaries play?',
          'How did the Safavid Empire use Shia Islam and its capital at Isfahan to build power?',
          'How did Akbar the Great and Aurangzeb pursue different religious and political policies in Mughal India?'
        ],
        discussion: [
          'Evaluate this statement: "Religious tolerance was the main reason the Mughal Empire stayed strong under Akbar." Use evidence from at least two sections.',
          'Was the millet system a practical way to govern a diverse empire or a limit on equality? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO gunpowder empires—the Ottoman Empire and the Mughal Empire—used different policies to govern diverse religious groups. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'The Ottoman Empire: Crossroads of Europe, Asia & Africa',
          [
            'The Ottoman Empire grew from Turkish warrior states in Anatolia after 1300 CE, using gunpowder / siege cannons to break down Byzantine and European fortifications.',
            'In 1453 CE Mehmed II captured Constantinople and renamed it Istanbul, which became the capital and a crossroads of trade between Europe, Asia, and Africa.',
            'Suleiman the Magnificent (r. 1520–1566) expanded the empire in Europe, the Middle East, and North Africa; he issued law codes, supported the arts, and commissioned buildings by the architect Mimar Sinan, including the great mosques of Istanbul.',
            'The Ottomans staffed the army and government through the devshirme system, which took Christian boys from the Balkans and trained them as Janissaries or officials; the Topkapi Palace housed the sultan\'s court and government.',
            'The sultan ruled through a grand vizier and a large bureaucracy, and the millet system let each religious community manage its own schools, laws, and leaders under Ottoman authority.'
          ],
          [
            ['Ottoman Empire', 'The Turkish Muslim empire (c. 1300–1922) that ruled Anatolia, the Balkans, the Middle East, and North Africa from Istanbul.'],
            ['Constantinople / Istanbul (1453)', 'The Byzantine capital conquered by Mehmed II in 1453 and renamed Istanbul, becoming the Ottoman capital.'],
            ['Mehmed II', 'The Ottoman sultan (r. 1451–1481) who conquered Constantinople in 1453 and expanded the empire in Europe and Asia.'],
            ['Suleiman the Magnificent', 'The Ottoman sultan (r. 1520–1566) who expanded the empire to its height and became famous for his laws and building projects.'],
            ['Janissaries', 'Elite Ottoman soldiers recruited through the devshirme system, trained as infantry and known for discipline and loyalty to the sultan.'],
            ['gunpowder / siege cannons', 'Cannon and firearms that the Ottomans used to destroy city walls, including the walls of Constantinople in 1453.'],
            ['devshirme system', 'The Ottoman practice of taking young Christian boys from conquered regions, converting them to Islam, and training them as soldiers or government officials.'],
            ['millet system', 'The Ottoman system in which each religious community (millet) managed its own schools, courts, and leaders under the sultan\'s authority.'],
            ['Topkapi Palace', 'The palace in Istanbul where the sultans lived and governed the Ottoman Empire for centuries.'],
            ['Mimar Sinan', 'The great Ottoman architect (c. 1489–1588) who designed mosques and bridges, including the Süleymaniye Mosque in Istanbul.']
          ],
          ['hist-g9-u6-gunpowder-empires-map'],
          [
            P(
              'Ogier Ghiselin de Busbecq\'s Turkish Letters',
              'Ogier Ghiselin de Busbecq, Habsburg ambassador',
              '1555–1562 CE · Istanbul, Ottoman Empire',
              'The Turks are careful to keep their army ready and their laws firm. The Janissaries live in barracks, obey their officers, and receive regular pay. They are trained from youth to endure hardship and to use their guns well. In the sultan\'s court, the greatest officials wait on him in silence, and his word is law. I saw no sign that the empire was weak; rather, it seemed strong and well ordered.',
              'What does Busbecq admire about the Ottoman army and court? How does his position as a European ambassador shape his report?'
            )
          ]
        ),
        S(
          'Safavid Persia & Mughal India',
          [
            'The Safavid Empire (1501–1736) began when Shah Ismail I united Persia and made Shia Islam the state religion, setting the empire against its Sunni Ottoman rivals.',
            'Shah Abbas I (r. 1588–1629) strengthened the army and government and moved the capital to Isfahan, which became a center of trade, architecture, and the arts.',
            'The Mughal Empire was founded by Babur, whose victory at the Battle of Panipat in 1526 gave him control of northern India; later emperors built a strong central state with a complex bureaucracy.',
            'Akbar the Great (r. 1556–1605) expanded the empire through conquest and marriage alliances, ended the jizya tax on non-Muslims, and promoted peace among religions; his son Shah Jahan built the Taj Mahal.',
            'Later Mughal rulers expanded the empire further but faced costly wars and growing conflict with Maratha and other regional powers.'
          ],
          [
            ['Safavid Empire', 'The Shia Muslim empire (1501–1736) that ruled Persia and became a rival of the Sunni Ottoman Empire.'],
            ['Shia Islam', 'The branch of Islam that believes leadership should pass through the family of Muhammad; it became the state religion of the Safavid Empire.'],
            ['Isfahan', 'The Safavid capital under Shah Abbas I, famous for its beautiful mosques, palaces, and royal square.'],
            ['Mughal Empire', 'The Muslim empire (1526–1857) that ruled much of the Indian subcontinent and produced famous art and architecture.'],
            ['Akbar the Great', 'The Mughal emperor (r. 1556–1605) who expanded the empire, strengthened the government, and promoted tolerance among religions.'],
            ['Taj Mahal', 'The white marble tomb built in Agra by Shah Jahan for his wife, one of the great monuments of the Mughal Empire.'],
            ['Shah Ismail I', 'The Safavid ruler (r. 1501–1524) who founded the Safavid Empire and made Shia Islam the state religion.'],
            ['Shah Abbas I', 'The Safavid ruler (r. 1588–1629) who reformed the army and government and made Isfahan a great capital.'],
            ['Babur', 'The ruler who founded the Mughal Empire after winning the Battle of Panipat in 1526.'],
            ['Battle of Panipat (1526)', 'The battle in which Babur defeated the Delhi Sultan\'s army and opened the way for Mughal rule in India.'],
            ['jizya abolition', 'The ending of the jizya tax on non-Muslims, ordered by Akbar as part of his policy of tolerance.'],
            ['Shah Jahan', 'The Mughal emperor (r. 1628–1658) who built the Taj Mahal and expanded the empire before his son Aurangzeb took power.']
          ],
          ['hist-g9-u6-gunpowder-comparison'],
          [
            P(
              'Jahangir\'s Memoirs on Akbar\'s Religious Tolerance',
              'Jahangir, Mughal emperor',
              'c. 1620 CE · Mughal India',
              'My father, the Emperor Akbar, gathered scholars of many faiths in his court and listened to their debates. He ordered that no one should be forced into a religion, and he allowed Hindu temples and Muslim mosques to stand in peace. He stopped the tax on non-Muslims, and he said that the ruler should be a father to all his people, whatever their faith. Thus he won loyalty from Hindus, Muslims, and others in his realm.',
              'How does Jahangir describe Akbar\'s religious policy, and why might he want to present his father in this way?'
            ),
            P(
              'Aurangzeb\'s Decree Reinstating the Jizya (1679)',
              'Emperor Aurangzeb',
              '1679 CE · Mughal India',
              'By the will of God, the jizya tax is again laid on the unbelievers. The people of the Book have been protected, but they must pay for that protection and show respect to Islam. Let the collectors take the tax with fairness and let it fall on those who can pay. In this way the law of Islam shall be upheld and the treasury strengthened for the defense of the empire.',
              'Why does Aurangzeb restore the jizya, and how does he justify it? How does his policy compare with Akbar\'s as described by Jahangir?'
            )
          ]
        )
      ]
    )
  ]
};
