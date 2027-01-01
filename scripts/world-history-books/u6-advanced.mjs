// u6-advanced.mjs — Grade 9 World History [Advanced], Unit 6
// The Islamic World (~600 CE – ~1750 CE)
// 2 chapters, 4 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 6: The Islamic World',
  summary: 'From the origins of Islam and the early caliphates to the Golden Age of science and trade, and then to the Ottoman, Safavid, and Mughal gunpowder empires: how Islamic societies connected Asia, Africa, and Europe, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Origins of Islam, Caliphates & the Golden Age (~600 CE – ~1258 CE)',
      'How did the birth of Islam, the early caliphates, and expanding trade networks spark a Golden Age of science, philosophy, and cultural exchange across three continents?',
      R({
        vocabCheck: [
          'Define Muhammad, Mecca, Medina, the Hijra, the Quran, and the Five Pillars of Islam.',
          'Explain monotheism, the Kaaba, mosque, Sunnah & Hadith, umma, and People of the Book.',
          'Describe Arabian Peninsula trade, Bedouin clans, and the social world of pre-Islamic Arabia.',
          'Explain sharia, the Sunni vs. Shia split, the Rightly Guided (Rashidun) Caliphs, and dhimmi & jizya.',
          'Define caliphate, Umayyad Caliphate, Abbasid Caliphate, and the Battle of Tours (732).',
          'Describe Damascus, Cordoba (al-Andalus), Baghdad, and mawali (non-Arab converts).',
          'Explain the House of Wisdom, al-Khwarizmi, algebra, and Ibn Sina (Avicenna).',
          'Identify the astrolabe, calligraphy & arabesque, and Sufism.',
          'Describe the Mamluk Sultanate, Ibn Battuta, and the Siege of Baghdad (1258).',
          'Explain how trade, translation, and scholarship created the Islamic Golden Age across three continents.'
        ],
        timelineOrder: [
          'Muhammad and his followers make the Hijra to Medina (622 CE)',
          'The Rightly Guided Caliphs lead the Muslim community after Muhammad\'s death (632–661 CE)',
          'The Umayyad Caliphate rules from Damascus and is stopped at the Battle of Tours (661–750 CE)',
          'The Abbasid Caliphate builds Baghdad and the House of Wisdom (762–830 CE)',
          'The Mongols sack Baghdad and end the Abbasid Caliphate (1258 CE)',
          'CAUSE/EFFECT: Explain how the Hijra, the Arab conquests, and the translation movement together produced the Islamic Golden Age.'
        ],
        visualAnalysis: [
          'Analyze the Islamic expansion map. Evaluate how geography, trade routes, and military campaigns shaped the expansion of the caliphates from Arabia to Spain and the Indus.',
          'Study the Sunni-Shia diagram. Evaluate how the succession dispute after 632 CE created lasting religious and political divisions.'
        ],
        sourceAnalysis: [
          'Compare the Constitution of Medina with the Pact of Umar using HIPP. How did early Muslim leaders define the rights and duties of non-Muslim communities?',
          'Compare the House of Wisdom account with Ibn Sina\'s Canon of Medicine using HIPP. How did Islamic scholars describe the movement of knowledge across cultures?'
        ],
        checkUnderstanding: [
          'Explain how Muhammad\'s teaching, the Hijra, and the Constitution of Medina shaped the early Muslim community.',
          'Analyze how the Umayyad and Abbasid Caliphates expanded, governed, and drew on the traditions of conquered peoples.',
          'Explain how the House of Wisdom, Islamic scholars, and trade networks created the Islamic Golden Age.',
          'Evaluate how the Sunni-Shia split and the treatment of dhimmi shaped politics and society in the Islamic world.'
        ],
        discussion: [
          'To what extent was the Islamic Golden Age the product of borrowing from other cultures rather than original invention? Use evidence from at least two sections.',
          'Evaluate this claim: "The caliphates expanded mainly because their neighbors were weak." Use evidence about the Byzantine and Sasanian empires, trade, and military organization.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using the Constitution of Medina, the Pact of Umar, the House of Wisdom account, and Ibn Sina\'s Canon of Medicine, write a short document-based essay that explains how the early caliphates and the Islamic Golden Age connected diverse peoples and knowledge across three continents. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Origins of Islam & the Five Pillars',
          [
            'Pre-Islamic Arabia was connected by Arabian Peninsula trade routes linking Yemen, Syria, and Iraq, and Bedouin clans organized desert life around herds, raids, and loyalty to kin.',
            'Muhammad was born in Mecca around 570 CE, worked as a merchant, and received revelations from 610 CE; he preached monotheism, attacked idol worship at the Kaaba, and called for justice toward the poor.',
            'In 622 CE the Hijra took Muhammad to Medina, where he built the umma and agreed to the Constitution of Medina, which joined Muslim and Jewish groups in mutual defense and protected each group\'s religion.',
            'The Quran and the Sunnah & Hadith guided Muslim life, and the Five Pillars of Islam united believers across regions; the community was also shaped by sharia, the body of Islamic law developed by scholars.',
            'After Muhammad died in 632 CE, the Rightly Guided (Rashidun) Caliphs led the umma; disputes over succession produced the Sunni vs. Shia split, and conquered non-Muslims, called dhimmi, usually paid the jizya tax in return for protection.'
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
            ['People of the Book', 'Jews and Christians, who follow one God and earlier scriptures; Muslim rulers usually allowed them to keep their faith as protected groups.'],
            ['Arabian Peninsula trade', 'The caravan and sea routes that carried spices, incense, and goods through Mecca and Yemen before the rise of Islam.'],
            ['Bedouin clans', 'Nomadic desert tribes of Arabia, organized by kinship and led by sheikhs, who relied on herding, trade, and raiding.'],
            ['sharia', 'Islamic law based on the Quran, the Sunnah, and the reasoning of scholars, covering worship, family life, and society.'],
            ['Sunni vs. Shia split', 'The division after 632 CE over succession: Sunnis accepted elected caliphs, while Shias held that leadership belonged to Muhammad\'s family.'],
            ['Rightly Guided (Rashidun) Caliphs', 'The first four caliphs (Abu Bakr, Umar, Uthman, and Ali) who led the Muslim community from 632 to 661 CE.'],
            ['dhimmi & jizya', 'Dhimmi were protected non-Muslim subjects (often Jews and Christians); jizya was the tax they paid in return for protection and freedom of worship.']
          ],
          ['hist-g9-u6-islam-expansion-map', 'hist-g9-u6-sunni-shia-diagram'],
          [
            P(
              'The Constitution of Medina',
              'Muhammad and the clans of Medina (agreement text)',
              '622 CE · Medina',
              'This is a book from Muhammad, the Prophet, between the believers and those who follow them, and the Jews of Medina. They shall form one community (umma) apart from other people. Each group shall keep its own religion and shall not be harmed. Together they shall defend the city against any attack, and disputes among them shall be brought to Muhammad for judgment.',
              'Using HIPP, analyze the Constitution of Medina. How does it define the umma and the place of non-Muslim groups?',
              {
                hipp: hipp(
                  'Medina, 622 CE, just after the Hijra, when Muhammad needed to unite Arab clans and Jewish communities into one city.',
                  'The clans of Medina, the Muslim migrants from Mecca, and the Jewish groups of the city.',
                  'To establish common defense, settle disputes, and secure the rights of each religious group under one community.',
                  'A prophetic and political leader\'s view: it presents unity and mutual protection as the basis of the community, while keeping Muhammad as judge.'
                )
              }
            ),
            P(
              'The Pact of Umar',
              'Early Muslim rulers and dhimmi leaders (traditional charter)',
              '7th–8th century CE · Syria and the early caliphates',
              'We grant to the people of the Book safety for their persons, their churches, and their property. They shall keep their religion and shall not be forced to change it. They shall pay the jizya tax each year and shall not aid the enemies of the Muslims. In return, the Muslims shall protect them, and no one shall harm their churches or their clergy.',
              'Using HIPP, analyze the Pact of Umar. What rights and duties does it set for dhimmi, and how does it present Muslim rule?',
              {
                hipp: hipp(
                  'Syria and the early caliphates in the 7th–8th centuries, when Muslim rulers governed large populations of Christians and Jews.',
                  'Dhimmi community leaders, Muslim officials, and later Islamic legal scholars.',
                  'To define the terms of protection, taxation, and loyalty for non-Muslim subjects under Muslim rule.',
                  'A Muslim ruling view: it presents protection as a fair bargain, but it places non-Muslims in a lower legal and social position.'
                )
              }
            )
          ]
        ),
        S(
          'Umayyad, Abbasid & the Islamic Golden Age',
          [
            'The Umayyad Caliphate (661–750) ruled from Damascus and expanded from Spain to the Indus, building Cordoba (al-Andalus) as a center of learning; the Battle of Tours (732) stopped their advance in France.',
            'The Abbasid Caliphate (750–1258) overthrew the Umayyads and built Baghdad, where the House of Wisdom translated Greek, Persian, and Indian learning; non-Arab converts, called mawali, reshaped Muslim society and helped the Abbasids rise.',
            'Scholars such as al-Khwarizmi developed algebra and astronomy, Ibn Sina (Avicenna) wrote the Canon of Medicine, and artisans improved the astrolabe, paper making, calligraphy, and arabesque design.',
            'Sufism, a mystical form of Islam, spread among merchants and missionaries, while travelers such as Ibn Battuta described the connected world of Islamic trade from West Africa to China.',
            'Regional powers such as the Mamluk Sultanate in Egypt carried on Islamic rule, but in 1258 the Mongols sacked Baghdad, ending the Abbasid Caliphate and changing the Islamic world.'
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
            ['calligraphy & arabesque', 'Islamic art forms: calligraphy is decorative writing of Arabic script, and arabesque is flowing pattern art based on plants and geometry.'],
            ['Battle of Tours (732)', 'The battle in which Frankish forces under Charles Martel defeated a Muslim army, checking Muslim expansion into western Europe.'],
            ['mawali (non-Arab converts)', 'Non-Arab Muslims who converted to Islam; they were often treated as second-class citizens by Arab elites and became important supporters of the Abbasids.'],
            ['Mamluk Sultanate', 'The Turkish military state in Egypt and Syria (1250–1517) that protected Islamic lands and defeated the Mongols at Ain Jalut.'],
            ['Sufism', 'The mystical tradition of Islam that stressed personal love of God, meditation, and simplicity, and helped spread Islam through trade and missionary work.'],
            ['Ibn Battuta', 'The Moroccan traveler (1304–1368/9) whose journeys across Africa, Asia, and Europe described the wide world of Islamic trade and culture.'],
            ['Siege of Baghdad (1258)', 'The Mongol capture and destruction of Baghdad, which ended the Abbasid Caliphate and devastated the city\'s libraries and scholars.']
          ],
          ['hist-g9-u6-golden-age-innovations', 'hist-g9-u6-timeline'],
          [
            P(
              'Caliph al-Ma\'mun\'s Foundation of the House of Wisdom',
              'Abbasid court tradition (attributed to al-Ma\'mun)',
              'c. 830 CE · Baghdad',
              'We have brought together in our House of Wisdom books from Greece, Persia, and India. Our scholars translate them into Arabic, and they check what is true by reasoning and measurement. We have learned astronomy from India, medicine from Greece, and administration from Persia. Knowledge has no country; it belongs to all who seek truth.',
              'Using HIPP, analyze the House of Wisdom account. How does it justify the translation of foreign knowledge into Arabic?',
              {
                hipp: hipp(
                  'Baghdad, c. 830 CE, when the Abbasid caliphs funded translation and attracted scholars from many lands.',
                  'Court elites, religious scholars, and visiting learned persons.',
                  'To present the caliph as a patron of knowledge and to justify drawing on non-Muslim learning.',
                  'An Abbasid court view: it presents borrowing as a search for truth and links the caliph\'s power to wisdom and progress.'
                )
              }
            ),
            P(
              'Ibn Sina\'s Canon of Medicine (excerpt)',
              'Ibn Sina (Avicenna)',
              '1025 CE · Persia',
              'Medicine is the science by which we learn the conditions of the human body, how health is kept, and how disease is cured. Health is a balance of the body\'s elements, and illness comes when that balance is disturbed. A physician must observe the patient carefully, ask about the illness, and test treatment by experience. What is learned from Greek and Indian physicians should be kept, examined, and improved.',
              'Using HIPP, analyze the Canon of Medicine. How does Ibn Sina combine earlier medical knowledge with observation and improvement?',
              {
                hipp: hipp(
                  'Persia, 1025, when Islamic physicians had access to Greek, Persian, and Indian medical texts and worked in hospitals and courts.',
                  'Physicians, medical students, and educated readers across the Islamic world and later Europe.',
                  'To organize medicine as a systematic science and guide physicians in diagnosis and treatment.',
                  'A learned Muslim physician-philosopher\'s view: it treats Greek and Indian knowledge as a base to be tested and improved, not simply accepted.'
                )
              }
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
          'Explain the Janissaries, gunpowder / siege cannons, ghazi warriors, and the devshirme system.',
          'Describe the millet system, Topkapi Palace, grand vizier, tax farming, and Mimar Sinan.',
          'Explain the Battle of Chaldiran (1514), the Siege of Vienna (1683), and the decline of land routes.',
          'Define the Safavid Empire, Shia Islam, Shah Ismail I, Shah Abbas I, Qizilbash, and ghulams (slave soldiers).',
          'Describe Isfahan, the mansabdar system, and Sunni-Shia border wars.',
          'Explain the Mughal Empire, Babur, the Battle of Panipat (1526), and Akbar the Great.',
          'Describe jizya abolition, Sulh-i-Kul (\"peace with all\"), Shah Jahan, Aurangzeb, and the Taj Mahal.',
          'Explain how ghazi warriors and gunpowder weapons helped the Ottomans expand, and how tax farming and the decline of land routes weakened them.',
          'Analyze how gunpowder weapons, bureaucracies, and religious policies helped each empire conquer and govern diverse lands.'
        ],
        timelineOrder: [
          'Mehmed II conquers Constantinople and renames it Istanbul (1453 CE)',
          'The Safavids found their Shia state under Shah Ismail I (1501 CE)',
          'Babur founds the Mughal Empire after the Battle of Panipat (1526 CE)',
          'The Ottomans are stopped at the Siege of Vienna (1683 CE)',
          'Aurangzeb reinstates the jizya in Mughal India (1679 CE)',
          'CAUSE/EFFECT: Explain how gunpowder weapons, bureaucratic reforms, and religious policies together built—and later weakened—the gunpowder empires.'
        ],
        visualAnalysis: [
          'Analyze the gunpowder empires comparison matrix. Evaluate how the Ottoman, Safavid, and Mughal empires differed in religion, military, bureaucracy, and architecture.',
          'Study the devshirme-mansabdar diagram. Evaluate how each empire recruited, trained, and controlled its soldiers and officials.'
        ],
        sourceAnalysis: [
          'Compare Busbecq\'s Turkish Letters with Suleiman\'s letter to Francis I using HIPP. How does each source present Ottoman power and diplomacy?',
          'Compare Jahangir\'s memoirs on Akbar with Aurangzeb\'s decree reinstating the jizya using HIPP. How did Mughal rulers justify different religious policies?'
        ],
        checkUnderstanding: [
          'Explain how the Ottomans built an empire across Europe, Asia, and Africa and how they governed diverse religious communities.',
          'Analyze how the Safavids used Shia Islam, military reforms, and Isfahan to build and project power.',
          'Explain how the Mughals expanded and governed India under Babur, Akbar, Shah Jahan, and Aurangzeb.',
          'Evaluate how gunpowder weapons, bureaucratic systems, and religious policies shaped the rise and decline of the three empires.'
        ],
        discussion: [
          'To what extent did religious policy decide the success or failure of the gunpowder empires? Use evidence from at least two empires.',
          'Evaluate this claim: "The gunpowder empires declined mainly because of military backwardness." Use evidence about administration, trade routes, and religious conflict.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Busbecq\'s Turkish Letters, Suleiman\'s letter to Francis I, Jahangir\'s memoirs on Akbar, and Aurangzeb\'s decree reinstating the jizya, write a short document-based essay that explains how the Ottoman, Safavid, and Mughal empires used gunpowder weapons, bureaucracies, and religious policies to govern diverse lands. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'The Ottoman Empire: Crossroads of Europe, Asia & Africa',
          [
            'The Ottoman Empire grew from Anatolian Turkish states led by ghazi warriors, who fought for territory and Islamic expansion; gunpowder / siege cannons let them break down the fortified walls of Byzantine and European cities.',
            'Mehmed II conquered Constantinople in 1453 and renamed it Istanbul, turning the city into the Ottoman capital at the crossroads of Europe, Asia, and Africa.',
            'Suleiman the Magnificent (r. 1520–1566) expanded the empire in Europe, the Middle East, and North Africa, issued law codes, and commissioned Mimar Sinan to build great mosques and public works; the sultan ruled through a grand vizier and a large imperial bureaucracy.',
            'The devshirme system took young Christian boys from the Balkans and trained them as Janissaries or officials, and the millet system let each religious community manage its own schools, laws, and leaders under Ottoman rule; Topkapi Palace housed the court.',
            'The Ottomans defeated the Safavids at the Battle of Chaldiran (1514), but their advance into Europe was stopped at the Siege of Vienna (1683); tax farming and the decline of land routes later weakened the empire.'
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
            ['Mimar Sinan', 'The great Ottoman architect (c. 1489–1588) who designed mosques and bridges, including the Süleymaniye Mosque in Istanbul.'],
            ['ghazi warriors', 'Turkish Muslim fighters on the frontier who fought for territory, plunder, and faith; their states grew into the Ottoman Empire.'],
            ['Battle of Chaldiran (1514)', 'The battle in which the Ottoman army defeated the Safavids, checking Safavid expansion into Anatolia and deepening the Sunni-Shia conflict.'],
            ['Siege of Vienna (1683)', 'The failed Ottoman attempt to capture Vienna; the defeat marked the beginning of Ottoman decline in Europe.'],
            ['grand vizier', 'The highest official under the Ottoman sultan, who headed the government and advised the ruler.'],
            ['tax farming', 'The practice of selling the right to collect taxes to private officials, who kept part of the money; it weakened Ottoman finances and control.'],
            ['decline of land routes', 'The shift of world trade toward Atlantic sea routes, which reduced the wealth that Ottoman lands earned from overland trade.'],
          ],
          ['hist-g9-u6-gunpowder-empires-map', 'hist-g9-u6-devshirme-mansabdar'],
          [
            P(
              'Ogier Ghiselin de Busbecq\'s Turkish Letters',
              'Ogier Ghiselin de Busbecq, Habsburg ambassador',
              '1555–1562 CE · Istanbul, Ottoman Empire',
              'The Turks are careful to keep their army ready and their laws firm. The Janissaries live in barracks, obey their officers, and receive regular pay. They are trained from youth to endure hardship and to use their guns well. In the sultan\'s court, the greatest officials wait on him in silence, and his word is law. I saw no sign that the empire was weak; rather, it seemed strong and well ordered.',
              'Using HIPP, analyze Busbecq\'s report. What strengths does he see in the Ottoman state, and why does a Habsburg diplomat write this?',
              {
                hipp: hipp(
                  'Istanbul, 1555–1562, when the Habsburgs and Ottomans competed for power in central Europe and Busbecq served as ambassador.',
                  'Habsburg rulers and European officials who wanted to understand the Ottoman enemy.',
                  'To report on Ottoman military and political strength so that Europe could learn from and prepare against it.',
                  'A European diplomat\'s view: it admires Ottoman order and discipline, but measures them by the danger they pose to Christian Europe.'
                )
              }
            ),
            P(
              'Suleiman the Magnificent\'s Letter to King Francis I of France',
              'Suleiman I, Ottoman sultan',
              '1526 CE · Istanbul',
              'I, Sultan Suleiman, son of Sultan Selim, who rule the two seas and the two lands, send greetings to the King of France. You have asked for aid, and I have heard your request. Know that I do not fear my enemies, and I have sent word to my governors to help you. I am the refuge of the world, and my power extends over many peoples and faiths.',
              'Using HIPP, analyze Suleiman\'s letter. How does the sultan present his power and his relationship with a European king?',
              {
                hipp: hipp(
                  'Istanbul, 1526, when France was fighting the Habsburgs and Suleiman was at the height of Ottoman power.',
                  'King Francis I of France and the European courts that would hear of the sultan\'s reply.',
                  'To present the sultan as a powerful ally who grants favor and to display Ottoman authority to Europe.',
                  'An imperial Ottoman view: it speaks as lord of many lands and faiths, and treats alliance with a Christian king as a royal favor.'
                )
              }
            )
          ]
        ),
        S(
          'Safavid Persia & Mughal India',
          [
            'The Safavid Empire (1501–1736) began when Shah Ismail I and his Qizilbash Turkmen warriors took power in Persia and made Shia Islam the state religion, setting the empire against the Sunni Ottomans.',
            'Shah Abbas I (r. 1588–1629) reformed the army with ghulams (slave soldiers), moved the capital to Isfahan, and built a grand royal square, mosques, and palaces that showed Safavid power.',
            'The Mughal Empire was founded by Babur, whose victory at the Battle of Panipat in 1526 gave him control of northern India; the Mughals built a centralized state with the mansabdar system of ranked officials.',
            'Akbar the Great (r. 1556–1605) expanded the empire through conquest and alliances, abolished the jizya tax, and promoted Sulh-i-Kul (\"peace with all\"); his son Shah Jahan built the Taj Mahal in Agra.',
            'Aurangzeb (r. 1658–1707) expanded the Mughal Empire but reinstated the jizya and fought long wars, while the Sunni-Shia border wars with the Ottomans weakened both empires over time.'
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
            ['Shah Jahan', 'The Mughal emperor (r. 1628–1658) who built the Taj Mahal and expanded the empire before his son Aurangzeb took power.'],
            ['ghulams (slave soldiers)', 'Elite slave soldiers in the Islamic world, recruited as boys, converted to Islam, and trained for military and government service.'],
            ['Qizilbash', 'The red-capped Shia Turkmen warriors who supported Shah Ismail I and helped found the Safavid Empire.'],
            ['mansabdar system', 'The Mughal system of ranking officials and military commanders by mansabs (ranks), which set their pay and duties.'],
            ['Sulh-i-Kul (\"peace with all\")', 'Akbar\'s policy of tolerance and peace among all religions, allowing Hindus, Muslims, and others to live together in the empire.'],
            ['Aurangzeb', 'The Mughal emperor (r. 1658–1707) who expanded the empire but reinstated the jizya and faced costly wars and religious unrest.'],
            ['Sunni-Shia border wars', 'The long conflicts between the Sunni Ottoman Empire and the Shia Safavid Empire over territory, trade, and religious authority.']
          ],
          ['hist-g9-u6-gunpowder-comparison', 'hist-g9-u6-architecture-card'],
          [
            P(
              'Jahangir\'s Memoirs on Akbar\'s Religious Tolerance',
              'Jahangir, Mughal emperor',
              'c. 1620 CE · Mughal India',
              'My father, the Emperor Akbar, gathered scholars of many faiths in his court and listened to their debates. He ordered that no one should be forced into a religion, and he allowed Hindu temples and Muslim mosques to stand in peace. He stopped the tax on non-Muslims, and he said that the ruler should be a father to all his people, whatever their faith. Thus he won loyalty from Hindus, Muslims, and others in his realm.',
              'Using HIPP, analyze Jahangir\'s account. How does he present Akbar\'s policy of Sulh-i-Kul, and what does his purpose reveal?',
              {
                hipp: hipp(
                  'Mughal India, c. 1620, when Jahangir ruled a diverse empire and looked back on his father Akbar\'s reign.',
                  'Mughal court elites, officials, and readers of royal memoirs.',
                  'To praise Akbar as a wise and just ruler and to present religious tolerance as a source of loyalty and order.',
                  'A royal son\'s view: it presents Akbar\'s tolerance as a strength, but it is designed to glorify the dynasty.'
                )
              }
            ),
            P(
              'Aurangzeb\'s Decree Reinstating the Jizya (1679)',
              'Emperor Aurangzeb',
              '1679 CE · Mughal India',
              'By the will of God, the jizya tax is again laid on the unbelievers. The people of the Book have been protected, but they must pay for that protection and show respect to Islam. Let the collectors take the tax with fairness and let it fall on those who can pay. In this way the law of Islam shall be upheld and the treasury strengthened for the defense of the empire.',
              'Using HIPP, analyze Aurangzeb\'s decree. How does he justify reinstating the jizya, and how does his policy differ from Akbar\'s?',
              {
                hipp: hipp(
                  'Mughal India, 1679, when Aurangzeb was expanding the empire and trying to strengthen Islamic rule amid costly wars.',
                  'Mughal officials, tax collectors, and religious scholars, and the non-Muslim subjects who would pay the tax.',
                  'To justify the jizya as Islamic law and a source of revenue for the empire.',
                  'An emperor\'s religious-political view: it presents the tax as a fair duty of protection and as a way to uphold Islam and strengthen the state.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
