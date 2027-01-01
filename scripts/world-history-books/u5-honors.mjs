// u5-honors.mjs — Grade 9 World History [Honors], Unit 5
// The Mediterranean & Europe (~800 BCE – ~1750 CE)
// 3 chapters, 8 sections. Adds cross-regional comparisons and deeper source work.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: The Mediterranean & Europe',
  summary: 'From Greek city-states and the Roman Empire to Byzantium, feudal Europe, the Crusades, the Renaissance, the Reformation, and the rise of early modern states: how Mediterranean and European societies shaped politics, belief, art, and science, with cross-regional comparisons and deeper source work.',
  chapters: [
    C(
      'Classical Mediterranean — Greece & Rome (~800 BCE – ~476 CE)',
      'How did Greek city-states, Hellenistic conquests, and Roman law and empire shape politics, culture, and belief across the Mediterranean?',
      R({
        vocabCheck: [
          'Define polis (city-state), Athens, Sparta, and the Minoans & Mycenaeans.',
          'Explain Greek democracy, oligarchy, and the Persian Wars.',
          'Describe the Golden Age of Pericles and the Peloponnesian War.',
          'Identify Socrates, Plato & Aristotle, Alexander the Great, Alexandria, and Hellenistic culture.',
          'Describe the Roman Republic, patricians, plebeians, the Twelve Tables, the Senate & consuls, and the Punic Wars.',
          'Explain Julius Caesar and Augustus.',
          'Define Pax Romana, aqueducts, Roman law, and bread and circuses.',
          'Describe Jesus of Nazareth, Christianity, Paul of Tarsus, and persecution & martyrs.',
          'Explain Constantine, the Edict of Milan, Constantinople, and Diocletian.',
          'Describe Germanic invasions, inflation, and the fall of Rome (476 CE).'
        ],
        timelineOrder: [
          'Athens and Sparta fight the Persian Wars (490–479 BCE)',
          'Alexander the Great conquers Persia and reaches the Indus (334–323 BCE)',
          'Julius Caesar is assassinated and the Roman Republic ends (44–27 BCE)',
          'The last Western Roman emperor is removed (476 CE)'
        ],
        visualAnalysis: [
          'Study the Greece and Hellenistic world map. Explain how mountains and seas shaped Greek city-states and how Alexander\'s conquests spread Hellenistic culture.'
        ],
        checkUnderstanding: [
          'How did geography shape Greek city-states, and how did Athens and Sparta differ in government and values?',
          'How did Alexander\'s conquests spread Hellenistic culture, and how did the Roman Republic change into an empire?',
          'How did Christianity grow in the Roman Empire, and why did the Western Empire fall?'
        ],
        discussion: [
          'Evaluate this statement: "Rome fell mainly because of invasions from outside." Use evidence from at least two sections.',
          'Was the Pax Romana truly a time of peace for everyone in the empire? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO classical Mediterranean political systems—Athenian democracy and the Roman Republic—gave power to citizens while limiting who counted as a citizen. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'Ancient Greece & the Hellenistic World',
          [
            'Greece is a mountainous peninsula and island region; early Minoans on Crete and Mycenaeans on the mainland built trading cultures that shaped later Greece.',
            'Mountain ridges and the sea split Greece into separate polis (city-states) such as Athens and Sparta. Athens developed direct democracy, where citizens voted on laws; Sparta was a military society ruled by an oligarchy and relied on helots (enslaved farmers).',
            'The Persian Wars (490–479 BCE) united the Greeks against Persia. Athens then entered the Golden Age of Pericles, building the Parthenon and the acropolis and supporting art, drama, and philosophy.',
            'The Peloponnesian War (431–404 BCE) weakened the city-states; philosophers Socrates, Plato, and Aristotle and historians Herodotus and Thucydides shaped Greek thought.',
            'Philip II of Macedon conquered Greece, and his son Alexander the Great conquered Egypt, Persia, and lands to the Indus. Hellenistic culture blended Greek, Egyptian, Persian, and Indian ideas, with Alexandria in Egypt as its greatest center of learning.'
          ],
          [
            ['polis (city-state)', 'An independent Greek city and the land around it, with its own government, laws, and army; Athens and Sparta were rival poleis.'],
            ['Athens', 'The Greek city-state known for democracy, philosophy, and the arts, and for leading Greece in the Persian Wars.'],
            ['Sparta', 'The Greek military city-state that trained boys for war, ruled through an oligarchy, and distrusted outside ideas.'],
            ['democracy', 'A system of government in which citizens hold power and vote on laws; Athens practiced direct democracy.'],
            ['Alexander the Great', 'The Macedonian king (r. 336–323 BCE) who conquered Egypt, Persia, and land to the Indus and spread Greek culture.'],
            ['Hellenistic culture', 'The blend of Greek, Egyptian, Persian, and Indian culture that spread across the Mediterranean and Near East after Alexander\'s conquests.'],
            ['Minoans & Mycenaeans', 'Early Greek cultures: the Minoans on Crete (c. 2000–1450 BCE) built palaces and traded by sea, while the Mycenaeans on the mainland (c. 1600–1100 BCE) built fortified cities and fought at Troy.'],
            ['oligarchy', 'A system of government in which a small group of powerful people rules, as in Sparta.'],
            ['Persian Wars', 'The wars (490–479 BCE) in which Greek city-states defended themselves against the Persian Empire.'],
            ['Golden Age of Pericles', 'The period in Athens (c. 461–429 BCE) when democracy, art, architecture, and drama flourished under Pericles.'],
            ['Peloponnesian War', 'The war (431–404 BCE) between Athens and Sparta and their allies that weakened the Greek city-states.'],
            ['Socrates, Plato & Aristotle', 'Three great Greek philosophers: Socrates taught by questioning, Plato wrote dialogues and founded the Academy, and Aristotle studied logic, science, and politics.'],
            ['Alexandria', 'The Egyptian city founded by Alexander the Great that became a center of Greek learning and the Great Library.']
          ],
          ['hist-g9-u5-greece-hellenistic-map'],
          [
            P(
              'Pericles\' Funeral Oration (from Thucydides)',
              'Thucydides',
              'c. 430 BCE · Athens',
              'Our constitution is called a democracy because power is in the hands not of a few but of the whole people. In our private disputes we are all equal before the law. We do not hate the stranger who seeks our city, and we offer our enemies a fair fight. We love beauty without losing our strength, and we love wisdom without losing our courage.',
              'What does Pericles praise about Athens, and how does his speech present Athenian democracy and courage?'
            ),
            P(
              'Plutarch\'s Life of Lycurgus',
              'Plutarch',
              'c. 100 CE · Sparta (writing about earlier Sparta)',
              'Lycurgus required boys to live in common barracks from age seven, to walk without shoes, and to sleep on reeds. Their food was plain and their discipline strict, so that they would learn to endure hardship. He forbade the Spartans to use coined money made of gold and silver, and ordered them to use heavy iron bars instead. He allowed the Spartans to train for war and to obey their laws without question.',
              'What did Lycurgus require of Spartan boys and citizens, and why? How does Plutarch\'s Sparta compare with Pericles\' Athens?'
            )
          ]
        ),
        S(
          'The Roman Republic & Empire',
          [
            'The Roman Republic (509–27 BCE) shared power among the Senate (advisers), consuls (two chief officials), and citizen assemblies; patricians (nobles) held most power, while plebeians (commoners) won rights through protest and the Twelve Tables.',
            'Rome expanded across Italy and the Mediterranean, defeating Carthage in the Punic Wars (264–146 BCE) under leaders such as Hannibal on the Carthaginian side.',
            'Wealthy Romans bought large estates (latifundia) worked by enslaved people, pushing small farmers into poverty; the Gracchi brothers tried to reform land use but were killed.',
            'Julius Caesar, with Pompey and Crassus in the First Triumvirate, conquered Gaul, won civil war, and ruled as dictator until his assassination in 44 BCE; Octavian defeated his rivals and became Augustus in 27 BCE.',
            'Augustus and later emperors built the Pax Romana, a long peace supported by roads, aqueducts, Roman law, and imperial bureaucracy; the state kept order and provided grain and public games, called bread and circuses.'
          ],
          [
            ['Roman Republic', 'The Roman system of government (509–27 BCE) in which citizens elected officials and the Senate advised, with power shared among several offices.'],
            ['patricians', 'The wealthy noble families of Rome who held most land and political power in the early Republic.'],
            ['plebeians', 'The common citizens of Rome, including farmers and artisans, who gained legal rights and a voice in government through protest.'],
            ['Julius Caesar', 'The Roman general and politician who conquered Gaul, won civil war, and ruled as dictator until his assassination in 44 BCE.'],
            ['Augustus', 'The title taken by Octavian, Rome\'s first emperor (r. 27 BCE–14 CE), who ended the Republic and began a long era of peace and reform.'],
            ['Pax Romana', 'The Roman peace (c. 27 BCE–180 CE) when the Mediterranean world was united by Roman rule, roads, trade, and law.'],
            ['Twelve Tables', 'The first written law code of Rome (c. 450 BCE), which made laws public and protected some rights of plebeians.'],
            ['Senate & consuls', 'The Senate was Rome\'s council of elders that advised on law and war; consuls were the two chief officials elected each year to lead the state and armies.'],
            ['Punic Wars', 'The three wars (264–146 BCE) between Rome and Carthage that gave Rome control of the western Mediterranean.'],
            ['aqueducts', 'Roman structures that carried fresh water into cities and farms, supporting large urban populations.'],
            ['Roman law', 'The legal system developed by Rome, including written laws, judges, and the idea that law should apply to all citizens.'],
            ['bread and circuses', 'Roman rulers\' use of free grain and public entertainment to keep poor citizens content and loyal.']
          ],
          ['hist-g9-u5-roman-empire-map'],
          [
            P(
              'The Twelve Tables',
              'Roman plebeian leaders (compiled by the decemvirs)',
              'c. 450 BCE · Rome',
              'If a man is summoned to court, he shall go. If he does not go, a witness may be called. A father shall hold power over his lawful children. If anyone sings or composes a charm to harm another\'s crops, he shall be put to death. A person who breaks a limb shall pay a penalty. No law may be made for one man alone.',
              'What kinds of rules appear in the Twelve Tables, and why did plebeians want the laws written down?'
            ),
            P(
              'Augustus\'s Res Gestae (Achievements of the Divine Augustus)',
              'Augustus (Octavian)',
              'c. 14 CE · Rome',
              'At age nineteen I raised an army and restored the Republic from the power of a faction. I was consul twelve times. The Senate gave me the name Augustus. Although I had more power than all others, I held no office greater than those of my colleagues. I brought peace to the lands beyond the empire and closed the temple of Janus three times when there was peace on land and sea.',
              'How does Augustus describe his power, and how does he present the end of the Republic? Why might he claim to have "restored the Republic"?'
            )
          ]
        ),
        S(
          'Rise of Christianity & the Fall of the Western Empire',
          [
            'Jesus of Nazareth, a Jew in Roman Judea, taught about love, forgiveness, and the kingdom of God; his followers believed he rose from the dead and spread Christianity.',
            'Christianity grew through missionaries such as Paul of Tarsus, who taught that the faith welcomed both Jews and non-Jews; Rome sometimes persecuted Christians, and martyrs who died for their faith inspired others.',
            'Emperor Diocletian divided the empire into two halves and later emperor Constantine legalized Christianity in the Edict of Milan (313 CE) and founded Constantinople as a new capital in the East (330 CE).',
            'The Western Empire weakened through inflation, heavy taxes, weak rulers, and Germanic invasions; in 476 CE the last western emperor was removed.',
            'The Eastern Roman (Byzantine) Empire survived the fall of the West and kept Roman law and Greek culture alive for nearly a thousand more years.'
          ],
          [
            ['Jesus of Nazareth', 'A Jewish teacher in Roman Judea whose life and teachings became the foundation of Christianity.'],
            ['Christianity', 'The religion based on the teachings of Jesus, which spread across the Roman Empire and taught love and salvation.'],
            ['Constantine', 'The Roman emperor (r. 306–337 CE) who legalized Christianity and founded Constantinople as a new capital.'],
            ['Edict of Milan', 'The 313 CE decree by Constantine and Licinius that allowed Christians in the Roman Empire to worship freely.'],
            ['fall of Rome (476 CE)', 'The date when the last Western Roman emperor was removed, marking the end of the Western Empire.'],
            ['Paul of Tarsus', 'An early Christian missionary who spread the faith to non-Jews across the Roman Empire and wrote letters that became part of the New Testament.'],
            ['persecution & martyrs', 'Persecution was the arrest and punishment of Christians by Roman authorities; martyrs were believers who died for their faith and inspired others.'],
            ['Diocletian', 'The Roman emperor (r. 284–305 CE) who reorganized the empire into two halves and tried to fix inflation with price controls.'],
            ['Constantinople', 'The new capital of the Eastern Roman Empire, founded by Constantine in 330 CE on the site of the Greek city of Byzantium.'],
            ['Germanic invasions', 'The migrations and attacks by Germanic peoples such as the Visigoths, Vandals, and others that helped bring down the Western Roman Empire.'],
            ['inflation', 'A general rise in prices and fall in the value of money, which weakened the Roman economy when the government made coins with less silver.']
          ],
          [],
          [
            P(
              'Pliny the Younger to Emperor Trajan (Letters, Book 10)',
              'Pliny the Younger, Roman governor of Bithynia',
              'c. 112 CE · Bithynia, Roman Empire',
              'I have never been present at the examination of Christians, so I am not sure what is usually punished. I asked whether they were Christians; those who repeated it three times I ordered to be taken away, for I thought their stubbornness deserved punishment. But some said they met before dawn and sang hymns to Christ as to a god. I released those who agreed to pray to our gods, so I ask your advice.',
              'What is Pliny unsure about, and how does he treat the accused? What does this letter show about Roman views of Christianity?'
            ),
            P(
              'The Edict of Milan',
              'Constantine and Licinius',
              '313 CE · Milan',
              'When we, Constantine and Licinius, met at Milan, we thought it best that the Christians and all others should have freedom to worship as they wish. No one shall be forced to worship in a way he does not want. We grant that anyone who wishes to follow the Christian religion may do so freely. It is right that each person be permitted to choose his own religion.',
              'What does the Edict of Milan allow, and why might the emperors present it as a matter of free choice? How does it compare with Pliny\'s letter?'
            )
          ]
        )
      ]
    ),
    C(
      'Byzantium & Medieval Europe (~330 CE – ~1450 CE)',
      'How did the Byzantine Empire preserve Roman traditions in the East while feudalism, the Church, and crises reshaped Western Europe?',
      R({
        vocabCheck: [
          'Define the Byzantine Empire, Justinian I, Justinian\'s Code, and the Hagia Sophia.',
          'Describe Empress Theodora and the Eastern Orthodox Church.',
          'Explain the Great Schism (1054), icons, the Cyrillic alphabet, Kievan Rus, and Vladimir I.',
          'Define the Middle Ages, Charlemagne, the Franks, and the Vikings.',
          'Explain feudalism, vassals & fiefs, manorialism, serfs, chivalry, and monasteries.',
          'Describe the Roman Catholic Church and papal supremacy.',
          'Explain the Crusades, Pope Urban II, Saladin, and Richard the Lionheart.',
          'Describe Magna Carta, Parliament, habeas corpus, and the commercial revolution.',
          'Explain the Black Death, the Hundred Years\' War, longbow & cannon, and Joan of Arc.'
        ],
        timelineOrder: [
          'Constantinople is founded as the Eastern Roman capital (330 CE)',
          'Justinian I orders the Corpus Juris Civilis and builds the Hagia Sophia (527–565 CE)',
          'The Great Schism divides the Catholic and Eastern Orthodox churches (1054 CE)',
          'The Black Death reaches Europe and kills about a third of its people (1347–1351 CE)'
        ],
        visualAnalysis: [
          'Study the Byzantium and Great Schism map. Explain how Justinian\'s reconquests and the 1054 split divided the Christian Mediterranean world.'
        ],
        checkUnderstanding: [
          'How did the Byzantine Empire preserve Roman law and culture, and how did Kievan Rus adopt Orthodox Christianity?',
          'How did feudalism, manorialism, and the Catholic Church organize life in medieval Europe?',
          'How did the Crusades, Magna Carta, and the Black Death change Europe by 1450?'
        ],
        discussion: [
          'Evaluate this statement: "The Black Death was a disaster with no positive results." Use evidence from at least two sections.',
          'Was the medieval Church mainly a force for order or a source of conflict? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO medieval institutions—the Byzantine Empire and the Roman Catholic Church—preserved Roman and Christian traditions in different ways. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'The Byzantine Empire & Kievan Rus',
          [
            'The Byzantine Empire grew from the Eastern Roman Empire, with its capital at Constantinople; its location on trade routes between Europe and Asia made it rich, and it preserved Greek and Roman learning.',
            'Justinian I (r. 527–565) survived the Nika Riots with the help of Empress Theodora, reconquered parts of Italy and North Africa, built the Hagia Sophia, and ordered Justinian\'s Code (Corpus Juris Civilis).',
            'Byzantine emperors closely controlled the Eastern Orthodox Church, a system called caesaropapism; the faith honored icons and used Greek fire to defend Constantinople.',
            'In 1054 the Great Schism divided the Eastern Orthodox Church from the Roman Catholic Church over authority, rituals, and the role of the pope.',
            'The missionaries Cyril and Methodius created the Cyrillic alphabet for Slavic languages; Kievan Rus under Vladimir I adopted Orthodox Christianity around 988 CE, linking it to Byzantium.'
          ],
          [
            ['Byzantine Empire', 'The Eastern Roman Empire, ruled from Constantinople, that preserved Greek and Roman traditions and lasted until 1453 CE.'],
            ['Justinian I', 'The Byzantine emperor (r. 527–565) who reconquered parts of the West, built the Hagia Sophia, and ordered Justinian\'s Code.'],
            ['Justinian\'s Code', 'The collection of Roman laws ordered by Justinian I that influenced later European legal systems.'],
            ['Hagia Sophia', 'The great domed church built in Constantinople under Justinian I, later an Ottoman mosque.'],
            ['Eastern Orthodox Church', 'The Christian church of the Byzantine East, which divided from the Roman Catholic Church in the Great Schism of 1054.'],
            ['Theodora', 'The empress and wife of Justinian I who helped him keep his throne during the Nika Riots and influenced his reforms.'],
            ['Great Schism (1054)', 'The split between the Roman Catholic Church and the Eastern Orthodox Church over papal authority and church practices.'],
            ['icons', 'Sacred paintings of holy figures venerated in the Eastern Orthodox Church; disputes over icons also deepened the split with Rome.'],
            ['Cyrillic alphabet', 'The writing system developed by Cyril and Methodius for Slavic languages, still used in Russia and other Orthodox Slavic lands.'],
            ['Kievan Rus', 'The early Slavic state centered on Kiev that adopted Orthodox Christianity from Byzantium around 988 CE.'],
            ['Vladimir I', 'The ruler of Kievan Rus (r. 980–1015) who adopted Eastern Orthodox Christianity and made it the state religion.']
          ],
          ['hist-g9-u5-byzantine-schism-map'],
          [
            P(
              'Procopius on Empress Theodora and the Nika Riots',
              'Procopius, Byzantine court historian',
              'c. 550 CE · Constantinople',
              'When the rioters set fire to the city, Justinian wanted to flee by sea. Theodora, who was more clever than any man of her time, rose and said: "If you wish to save yourself, Caesar, the sea is ready. But consider: those who have worn the purple do not well endure to be exiles. I think that flight is unworthy of us. If it is your pleasure to flee, then take your treasure, but I shall stay. For I hold that the purple is a good burial garment." With these words she gave courage to the emperor and his council.',
              'What does Theodora say to stop Justinian from fleeing, and what does she value most? What does this passage show about her power at court?'
            )
          ]
        ),
        S(
          'Feudal Europe & the Medieval Church',
          [
            'After the fall of the Western Empire, Germanic peoples such as the Franks built kingdoms; Clovis founded the Merovingian dynasty, and Charlemagne was crowned emperor in 800 CE.',
            'The Vikings raided and traded across Europe from the 700s to the 1000s; Charlemagne\'s empire broke apart, and local lords gained power as people looked for protection.',
            'Feudalism organized society through vassals and fiefs: a lord gave land (a fief) to a vassal in exchange for loyalty and military service, and knights followed ideals of chivalry.',
            'Manorialism organized the economy of the manor: serfs farmed the lord\'s land and paid dues, while monasteries preserved learning and the Roman Catholic Church claimed papal supremacy over kings.',
            'The three-field system rotated crops to improve harvests, and the lay investiture controversy showed the struggle between emperors and popes over who could appoint church officials.'
          ],
          [
            ['Middle Ages', 'The period of European history from about 500 to 1500 CE, between the fall of Rome and the Renaissance.'],
            ['Charlemagne', 'The king of the Franks (r. 768–814) crowned emperor by the pope in 800 CE, who united much of Western Europe and promoted learning.'],
            ['feudalism', 'The system of rule based on personal loyalty and land: lords granted fiefs to vassals in return for service and protection.'],
            ['manorialism', 'The economic system of the medieval manor, in which serfs farmed the lord\'s land and owed labor and dues.'],
            ['serfs', 'Peasants tied to a lord\'s land under manorialism who owed labor and could not leave the manor freely.'],
            ['Roman Catholic Church', 'The Christian church of Western Europe, led by the pope in Rome, which shaped medieval religion, law, and learning.'],
            ['Franks', 'A Germanic people who built a powerful kingdom in early medieval western Europe under Clovis and Charlemagne.'],
            ['Vikings', 'Scandinavian seafarers who raided, traded, and settled across Europe from about 800 to 1100 CE.'],
            ['vassals & fiefs', 'A vassal was a person who swore loyalty and service to a lord; a fief was the land granted in return.'],
            ['chivalry', 'The medieval code of conduct for knights that called for loyalty, courage, courtesy, and protection of the weak.'],
            ['monasteries', 'Religious communities where monks or nuns lived, prayed, copied manuscripts, and preserved learning during the Middle Ages.'],
            ['papal supremacy', 'The claim that the pope holds supreme authority over the Church and, in spiritual matters, over kings and emperors.']
          ],
          ['hist-g9-u5-feudal-manor-diagram'],
          [
            P(
              'Medieval Feudal Oath of Fealty',
              'Feudal lord and vassal (customary text)',
              'c. 1000–1200 CE · Western Europe',
              'The vassal placed his hands between those of the lord and spoke: "I swear that I shall be loyal to you as my lord, and that I shall guard your body, your honor, and your lands. I shall serve you in council and in war, and I shall not conceal from you any plan that may harm you. In return, you shall defend me and grant me the land that I may hold in your name."',
              'What promises does the vassal make, and what does the lord promise? How does this oath show the personal bonds of feudalism?'
            ),
            P(
              'Manorial Estate Inventory (excerpt)',
              'Manor steward\'s record',
              'c. 1200 CE · England',
              'The lord holds the manor with its hall, chapel, mill, and oven. There are two hundred acres of arable land, of which the lord keeps one third in demesne. The serfs owe three days of work each week on the lord\'s land, and they must grind their grain at the lord\'s mill and bake in his oven. The manor has forty households of villeins, twelve cottagers, a blacksmith, a carpenter, and a parish priest.',
              'What duties do the serfs owe, and what facilities does the lord control? What does this inventory show about the manorial economy?'
            )
          ]
        ),
        S(
          'The Crusades, Magna Carta & the Black Death',
          [
            'In 1095 Pope Urban II called for a crusade to retake Jerusalem and aid the Byzantine Empire; the First Crusade captured Jerusalem in 1099 and created Crusader states.',
            'Muslim forces under leaders such as Saladin retook Jerusalem in 1187; the Third Crusade brought Richard the Lionheart, and later crusades such as the Fourth Crusade (1204) attacked Constantinople itself.',
            'In England, nobles forced King John to agree to Magna Carta in 1215, which limited royal power and protected certain rights; Parliament grew as a representative body, and habeas corpus protected people from unlawful imprisonment.',
            'The commercial revolution expanded trade and towns, and the Hanseatic League linked northern European merchants; the Black Death (1347–1351) killed about a third of Europe\'s people.',
            'Labor shortages after the plague helped end serfdom, while the Hundred Years\' War (1337–1453) used longbow & cannon and ended with French victory helped by Joan of Arc.'
          ],
          [
            ['Crusades', 'A series of religious wars from 1096 to about 1291 in which European Christians tried to take control of Jerusalem and the Holy Land.'],
            ['Pope Urban II', 'The pope who called the First Crusade in 1095 CE.'],
            ['Magna Carta', 'The 1215 charter forced on King John of England that limited royal power and protected certain legal rights.'],
            ['Black Death (bubonic plague)', 'The plague that spread through Europe from 1347, killing about a third of Europe\'s people and changing society.'],
            ['Hundred Years\' War', 'The long war (1337–1453) between England and France over French lands and the French throne.'],
            ['Joan of Arc', 'A French peasant girl who led French armies during the Hundred Years\' War and was captured and burned at the stake.'],
            ['Saladin', 'The Muslim ruler (r. 1174–1193) who united Egypt and Syria and recaptured Jerusalem from the Crusaders in 1187.'],
            ['Richard the Lionheart', 'The English king (r. 1189–1199) who led the Third Crusade and fought against Saladin.'],
            ['commercial revolution', 'The growth of trade, towns, banking, and markets in Europe from about 1000 to 1300 CE.'],
            ['Parliament', 'The English representative assembly of nobles, clergy, and townsmen that gained power to approve taxes and advise the king.'],
            ['habeas corpus', 'The legal principle that a person cannot be held in prison without being charged and brought before a court.'],
            ['longbow & cannon', 'New weapons of the late Middle Ages: the longbow gave English archers great range, and cannon helped break down castle walls.']
          ],
          ['hist-g9-u5-crusades-plague-map'],
          [
            P(
              'Pope Urban II\'s Call to Crusade (Council of Clermont)',
              'Pope Urban II',
              '1095 CE · Clermont, France',
              'A terrible report has come from the East: a foreign people, the Turks, have invaded the lands of the Christians, destroyed churches, and killed the faithful. The holy city of Jerusalem, which the Lord honored, has been taken. Let those who have fought among themselves turn their arms to this war. Whoever sets out and dies on the journey shall have forgiveness of his sins.',
              'Why does Urban II call for war, and what reward does he promise? How does he use religious authority to unite Europe?'
            ),
            P(
              'Ibn al-Athir\'s Chronicle of the First Crusade',
              'Ibn al-Athir, Muslim historian',
              'c. 1200 CE · Mosul (writing about 1099)',
              'When the Franks came to the holy city, they camped around it and fought for more than a month. Then they entered it and killed many of its people, including scholars, holy men, and children. The people of the city took refuge in the Great Mosque, but the Franks killed many of them there. When news of this reached the lands of Islam, the Muslims were filled with sorrow and called for help.',
              'How does Ibn al-Athir describe the capture of Jerusalem, and what is his purpose? How does his account compare with Pope Urban II\'s speech?'
            )
          ]
        )
      ]
    ),
    C(
      'Renaissance, Reformation & Early Modern Europe (~1300 CE – ~1750 CE)',
      'How did new ideas in art, religion, science, and government transform European society and power between 1300 and 1750?',
      R({
        vocabCheck: [
          'Define the Renaissance, humanism, and the Medici family.',
          'Identify Leonardo da Vinci & Michelangelo and Niccolò Machiavelli (The Prince).',
          'Describe Johannes Gutenberg (printing press), the Protestant Reformation, Martin Luther, and the 95 Theses.',
          'Explain indulgences, John Calvin (predestination), Henry VIII & Anglicanism, and the Counter-Reformation.',
          'Define the Scientific Revolution, Nicolaus Copernicus, heliocentric theory, and Galileo Galilei.',
          'Identify Francis Bacon & René Descartes, the scientific method, and Isaac Newton.',
          'Explain absolute monarchy, divine right of kings, Louis XIV, and Peter the Great.',
          'Describe the English Civil War, the Glorious Revolution (1688), and the rise of constitutional ideas.'
        ],
        timelineOrder: [
          'Gutenberg\'s printing press spreads across Europe (c. 1440–1500 CE)',
          'Martin Luther issues the 95 Theses and begins the Protestant Reformation (1517 CE)',
          'The Peace of Westphalia ends the Thirty Years\' War (1648 CE)',
          'The Glorious Revolution establishes constitutional monarchy in England (1688 CE)'
        ],
        visualAnalysis: [
          'Study the Reformation map of Europe around 1600. Explain how Catholic, Lutheran, Calvinist, and Anglican regions were divided and how geography shaped the spread of reform.'
        ],
        checkUnderstanding: [
          'How did the Renaissance, humanism, and the printing press change European art, learning, and religion?',
          'How did the Protestant Reformation and Catholic Counter-Reformation divide Europe?',
          'How did the Scientific Revolution and the rise of early modern states change Europe between 1600 and 1750?'
        ],
        discussion: [
          'Evaluate this statement: "The printing press was the most important invention of the early modern period." Use evidence from at least two sections.',
          'Which gave people more freedom in early modern Europe—the Reformation or the English Bill of Rights? Explain.'
        ],
        writingPrompt: 'Write a comparative paragraph that explains how TWO challenges to traditional authority—the Protestant Reformation and the Scientific Revolution—changed the way Europeans decided what was true. Use at least three key terms and one primary source.'
      }),
      [
        S(
          'The Renaissance & Protestant Reformation',
          [
            'The Renaissance (c. 1350–1600) began in wealthy Italian cities such as Florence, where the Medici family supported artists and scholars who revived Greek and Roman learning.',
            'Humanism stressed human reason and civic life, and artists such as Leonardo da Vinci & Michelangelo used new techniques; writers used the vernacular and celebrated secularism alongside religious themes.',
            'Johannes Gutenberg\'s printing press (c. 1440) spread books and ideas quickly; Christian humanism (Erasmus) criticized church abuses, and in 1517 Martin Luther\'s 95 Theses attacked the sale of indulgences and began the Protestant Reformation.',
            'John Calvin taught predestination, Henry VIII broke with Rome to form Anglicanism, and the Catholic Church answered with the Counter-Reformation, the Council of Trent, and the Jesuits.',
            'Reformers and Catholics split Europe; the Peace of Augsburg (1555) allowed some rulers to choose their religion, the Edict of Nantes (1598) gave French Protestants limited toleration, and the Thirty Years\' War ended with the Peace of Westphalia (1648).'
          ],
          [
            ['Renaissance', 'The European cultural movement (c. 1350–1600) that revived Greek and Roman learning and celebrated art, reason, and human potential.'],
            ['humanism', 'The Renaissance intellectual movement that studied classical texts and stressed human reason, education, and civic responsibility.'],
            ['Johannes Gutenberg (printing press)', 'The German inventor who introduced movable-type printing in Europe about 1440, making books faster and cheaper to produce.'],
            ['Protestant Reformation', 'The religious movement of the 1500s that criticized the Catholic Church and created Protestant churches.'],
            ['Martin Luther', 'The German monk and professor whose 95 Theses in 1517 began the Protestant Reformation.'],
            ['95 Theses', 'The list of complaints Martin Luther posted in 1517 against the sale of indulgences and other church practices.'],
            ['Medici family', 'The wealthy banking family of Florence who were leading patrons of Renaissance art and learning, including Michelangelo.'],
            ['Leonardo da Vinci & Michelangelo', 'Two great Renaissance artists: Leonardo painted The Last Supper and the Mona Lisa and studied anatomy, while Michelangelo sculpted David and painted the Sistine Chapel ceiling.'],
            ['Niccolò Machiavelli (The Prince)', 'A Florentine writer whose book The Prince (1513) advised rulers to use practical, sometimes ruthless, methods to keep power.'],
            ['indulgences', 'Certificates sold by the Catholic Church that people believed reduced punishment for sins; their sale sparked Luther\'s protest.'],
            ['John Calvin (predestination)', 'A Protestant reformer who taught that God had already chosen who would be saved, and whose followers built Calvinist churches.'],
            ['Henry VIII & Anglicanism', 'The English king who broke from the pope in the 1530s and made the Church of England (Anglican Church) the national church.'],
            ['Counter-Reformation', 'The Catholic Church\'s reform movement in the 1500s–1600s, including the Council of Trent and the Jesuits, which answered the Protestant Reformation.']
          ],
          ['hist-g9-u5-reformation-map'],
          [
            P(
              'Niccolò Machiavelli\'s The Prince (excerpt)',
              'Niccolò Machiavelli',
              '1513 CE · Florence',
              'A prince who wishes to keep his state must learn how not to be good, and must use or not use this knowledge as necessity requires. It is better to be feared than loved if one cannot be both, for love is held by a chain of obligation that men break when it suits them, while fear is held by a dread of punishment that never fails. Yet a prince should be careful not to be hated.',
              'What advice does Machiavelli give a ruler, and why? How does his view of politics differ from earlier ideas about a good ruler?'
            ),
            P(
              'Martin Luther\'s 95 Theses (excerpt)',
              'Martin Luther',
              '1517 CE · Wittenberg, Holy Roman Empire',
              'Out of love for the truth and the desire to bring it to light, the following propositions will be discussed at Wittenberg. Our Lord and Master Jesus Christ said, "Repent," meaning that the whole life of believers should be one of repentance. Those who believe that money can secure forgiveness for sin are mistaken. Christians should be taught that the Pope\'s power concerns sins and not money.',
              'What does Luther criticize, and what does he say Christians should do? How does his appeal to Scripture challenge church authority?'
            )
          ]
        ),
        S(
          'The Scientific Revolution & Rise of Early Modern States',
          [
            'The Scientific Revolution (c. 1543–1700) challenged ancient ideas: Nicolaus Copernicus proposed heliocentric theory, and Johannes Kepler showed that planets move in elliptical orbits.',
            'Galileo Galilei used telescopes to observe the skies and support Copernicus; Francis Bacon and René Descartes helped shape the scientific method, based on observation, experiment, and reason.',
            'Isaac Newton\'s laws of motion and gravity explained both earthly and heavenly motion in one mathematical system, while empiricism stressed knowledge from experience and observation.',
            'Early modern states grew stronger: absolute monarchy rested on divine right of kings, and Louis XIV built Versailles to show his power; Peter the Great of Russia also built a strong state and new capital.',
            'In England, the English Civil War led to the rule of Oliver Cromwell; the Glorious Revolution (1688) then placed William and Mary on the throne under the English Bill of Rights (1689), creating a constitutional monarchy. Early Enlightenment thinkers such as Hobbes and Locke debated government and natural rights.'
          ],
          [
            ['Scientific Revolution', 'The period from about 1543 to 1700 when new observations and experiments transformed European ideas about nature and the universe.'],
            ['Nicolaus Copernicus', 'The Polish astronomer (1473–1543) who argued that the earth and planets move around the sun.'],
            ['Galileo Galilei', 'The Italian scientist (1564–1642) who used telescopes to study the skies and defended Copernicus\'s sun-centered model.'],
            ['Isaac Newton', 'The English mathematician and scientist (1643–1727) whose laws of motion and gravity explained how objects move.'],
            ['absolute monarchy', 'A system of government in which the monarch holds total power and is not limited by a parliament or written law.'],
            ['Louis XIV', 'The king of France (r. 1643–1715) who built Versailles and became the model of absolute monarchy.'],
            ['heliocentric theory', 'The idea that the sun is at the center of the solar system and the earth moves around it, proposed by Copernicus.'],
            ['scientific method', 'The approach to knowledge based on observation, experiments, measurement, and testing of ideas, developed during the Scientific Revolution.'],
            ['Francis Bacon & René Descartes', 'Two philosophers of science: Bacon stressed experiment and induction, while Descartes stressed reason and doubt.'],
            ['divine right of kings', 'The belief that a king\'s authority comes directly from God and that the king is answerable to God alone.'],
            ['Peter the Great', 'The Russian tsar (r. 1682–1725) who strengthened Russia, built a new capital at St. Petersburg, and promoted western European ways.'],
            ['English Civil War', 'The war (1642–1651) between supporters of King Charles I and Parliament, which ended with the king\'s defeat and execution.'],
            ['Glorious Revolution (1688)', 'The peaceful overthrow of King James II of England and the acceptance of William and Mary as rulers under limited royal power.']
          ],
          [],
          [
            P(
              'Galileo\'s Letter to the Grand Duchess Christina',
              'Galileo Galilei',
              '1615 CE · Florence',
              'Certain men say that the new observations of the heavens contradict the Bible. I answer that the Bible and nature both come from God, and they cannot contradict each other. The Bible was written for simple people and often uses common speech, while the book of nature is written in the language of mathematics. If we seek the truth with care and observation, we shall see that the heavens declare the glory of the Creator.',
              'What does Galileo argue about the Bible and nature, and why? How does he defend his observations against his critics?'
            ),
            P(
              'The English Bill of Rights',
              'Parliament of England',
              '1689 CE · London',
              'The pretended power of suspending the laws or their execution by the king without the consent of Parliament is illegal. The election of members of Parliament ought to be free. That the freedom of speech and debates in Parliament ought not to be questioned in any court. That excessive bail ought not to be required. And that for redress of grievances and for amending the laws, Parliaments ought to be held frequently.',
              'What powers does the Bill of Rights take from the king and give to Parliament? Why is it seen as a step toward constitutional monarchy?'
            )
          ]
        )
      ]
    )
  ]
};
