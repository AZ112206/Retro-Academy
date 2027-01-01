// u5-standard.mjs — Grade 9 World History [Standard], Unit 5
// The Mediterranean & Europe (~800 BCE – ~1750 CE)
// 3 chapters, 8 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: The Mediterranean & Europe',
  summary: 'From Greek city-states and the Roman Empire to Byzantium, feudal Europe, the Crusades, the Renaissance, the Reformation, and the rise of early modern states: how Mediterranean and European societies shaped politics, belief, art, and science.',
  chapters: [
    C(
      'Classical Mediterranean — Greece & Rome (~800 BCE – ~476 CE)',
      'How did Greek city-states, Hellenistic conquests, and Roman law and empire shape politics, culture, and belief across the Mediterranean?',
      R({
        vocabCheck: [
          'Define polis (city-state) and describe Athens and Sparta.',
          'Explain democracy in Athens and name the roles of Alexander the Great and Hellenistic culture.',
          'Describe the Roman Republic and the roles of patricians, plebeians, Julius Caesar, and Augustus.',
          'Define Pax Romana and explain how it affected trade and unity.',
          'Describe Jesus of Nazareth, Christianity, Constantine, the Edict of Milan, and the fall of Rome in 476 CE.'
        ],
        checkUnderstanding: [
          'How did the Greek city-states and Alexander the Great shape the Mediterranean world?',
          'How did the Roman Republic change into an empire, and what did Pax Romana bring?',
          'How did Christianity grow inside the Roman Empire, and why did the Western Empire fall?'
        ],
        discussion: [
          'Evaluate this statement: "Rome fell mainly because of invasions from outside." Use evidence from at least two sections.'
        ]
      }),
      [
        S(
          'Ancient Greece & the Hellenistic World',
          [
            'Greece is a mountainous peninsula and island region, so people formed separate polis (city-states) such as Athens and Sparta, each with its own laws and army.',
            'Athens developed democracy, where citizens voted directly on laws, while Sparta was a military society ruled by an oligarchy and trained boys for war.',
            'The Persian Wars (490–479 BCE) united the Greeks against Persia; afterwards Athens entered the Golden Age of Pericles and built the Parthenon, while the Peloponnesian War (431–404 BCE) weakened the city-states.',
            'Philip II of Macedon and his son Alexander the Great conquered Greece, Egypt, Persia, and lands to the Indus; Alexander\'s conquests spread Hellenistic culture, a blend of Greek, Egyptian, Persian, and Indian ideas, centered on cities such as Alexandria.'
          ],
          [
            ['polis (city-state)', 'An independent Greek city and the land around it, with its own government, laws, and army; Athens and Sparta were rival poleis.'],
            ['Athens', 'The Greek city-state known for democracy, philosophy, and the arts, and for leading Greece in the Persian Wars.'],
            ['Sparta', 'The Greek military city-state that trained boys for war, ruled through an oligarchy, and distrusted outside ideas.'],
            ['democracy', 'A system of government in which citizens hold power and vote on laws; Athens practiced direct democracy.'],
            ['Alexander the Great', 'The Macedonian king (r. 336–323 BCE) who conquered Egypt, Persia, and land to the Indus and spread Greek culture.'],
            ['Hellenistic culture', 'The blend of Greek, Egyptian, Persian, and Indian culture that spread across the Mediterranean and Near East after Alexander\'s conquests.']
          ],
          ['hist-g9-u5-greece-hellenistic-map'],
          [
            P(
              'Pericles\' Funeral Oration (from Thucydides)',
              'Thucydides',
              'c. 430 BCE · Athens',
              'Our constitution is called a democracy because power is in the hands not of a few but of the whole people. In our private disputes we are all equal before the law. We do not hate the stranger who seeks our city, and we offer our enemies a fair fight. We love beauty without losing our strength, and we love wisdom without losing our courage.',
              'What does Pericles praise about Athens, and what does he claim makes the city great? Why might a leader say this at a public funeral?'
            )
          ]
        ),
        S(
          'The Roman Republic & Empire',
          [
            'The Roman Republic (509–27 BCE) shared power among the Senate, consuls, and citizen assemblies, but patricians (nobles) held most power while plebeians (commoners) gained rights through protest and the Twelve Tables.',
            'Rome expanded across Italy and the Mediterranean, defeating Carthage in the Punic Wars (264–146 BCE) and conquering Greece, Spain, Egypt, and Gaul.',
            'Julius Caesar won civil war and made himself dictator for life, then was assassinated in 44 BCE; his adopted son Octavian defeated his rivals and became Augustus, the first Roman emperor, in 27 BCE.',
            'Augustus and later emperors created the Pax Romana, a long period of Roman peace that linked the Mediterranean with roads, aqueducts, trade, and Roman law.'
          ],
          [
            ['Roman Republic', 'The Roman system of government (509–27 BCE) in which citizens elected officials and the Senate advised, with power shared among several offices.'],
            ['patricians', 'The wealthy noble families of Rome who held most land and political power in the early Republic.'],
            ['plebeians', 'The common citizens of Rome, including farmers and artisans, who gained legal rights and a voice in government through protest.'],
            ['Julius Caesar', 'The Roman general and politician who conquered Gaul, won civil war, and ruled as dictator until his assassination in 44 BCE.'],
            ['Augustus', 'The title taken by Octavian, Rome\'s first emperor (r. 27 BCE–14 CE), who ended the Republic and began a long era of peace and reform.'],
            ['Pax Romana', 'The Roman peace (c. 27 BCE–180 CE) when the Mediterranean world was united by Roman rule, roads, trade, and law.']
          ],
          ['hist-g9-u5-roman-empire-map'],
          [
            P(
              'The Twelve Tables',
              'Roman plebeian leaders (compiled by the decemvirs)',
              'c. 450 BCE · Rome',
              'If a man is summoned to court, he shall go. If he does not go, a witness may be called. A father shall hold power over his lawful children. If anyone sings or composes a charm to harm another\'s crops, he shall be put to death. A person who breaks a limb shall pay a penalty. No law may be made for one man alone.',
              'What kinds of rules appear in the Twelve Tables? Why was it important for common Romans that the laws were written down?'
            )
          ]
        ),
        S(
          'Rise of Christianity & the Fall of the Western Empire',
          [
            'Jesus of Nazareth, a Jew in Roman Judea, taught about love, forgiveness, and the kingdom of God; his followers believed he rose from the dead and spread Christianity.',
            'Christianity grew across the empire through missionaries such as Paul of Tarsus, even though Roman officials sometimes persecuted Christians; it offered hope and community to all classes.',
            'Emperor Constantine won a key battle in 312 CE and issued the Edict of Milan in 313 CE, which allowed Christians to worship freely; he also founded Constantinople as a new capital in the East.',
            'The Western Roman Empire faced economic troubles, weak rulers, and Germanic invasions; in 476 CE the last western emperor was removed, but the Eastern empire survived for nearly a thousand more years.'
          ],
          [
            ['Jesus of Nazareth', 'A Jewish teacher in Roman Judea whose life and teachings became the foundation of Christianity.'],
            ['Christianity', 'The religion based on the teachings of Jesus, which spread across the Roman Empire and taught love and salvation.'],
            ['Constantine', 'The Roman emperor (r. 306–337 CE) who legalized Christianity and founded Constantinople as a new capital.'],
            ['Edict of Milan', 'The 313 CE decree by Constantine and Licinius that allowed Christians in the Roman Empire to worship freely.'],
            ['fall of Rome (476 CE)', 'The date when the last Western Roman emperor was removed, marking the end of the Western Empire.']
          ],
          [],
          [
            P(
              'Pliny the Younger to Emperor Trajan (Letters, Book 10)',
              'Pliny the Younger, Roman governor of Bithynia',
              'c. 112 CE · Bithynia, Roman Empire',
              'I have never been present at the examination of Christians, so I am not sure what is usually punished. I asked whether they were Christians; those who repeated it three times I ordered to be taken away, for I thought their stubbornness deserved punishment. But some said they met before dawn and sang hymns to Christ as to a god. I released those who agreed to pray to our gods, so I ask your advice.',
              'What is Pliny unsure about, and how does he treat the accused? What does this letter show about how Roman officials viewed Christianity?'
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
          'Define the Byzantine Empire, Justinian I, Justinian\'s Code, Hagia Sophia, and the Eastern Orthodox Church.',
          'Define the Middle Ages, Charlemagne, feudalism, manorialism, serfs, and the Roman Catholic Church.',
          'Explain the crusades, Pope Urban II, and Saladin.',
          'Describe Magna Carta, the Black Death, the Hundred Years\' War, and Joan of Arc.'
        ],
        checkUnderstanding: [
          'How did the Byzantine Empire keep Roman traditions while developing its own church and culture?',
          'How did feudalism, manorialism, and the Church organize life in medieval Europe?',
          'How did the Crusades, Magna Carta, and the Black Death change Europe?'
        ],
        discussion: [
          'Evaluate this statement: "The Black Death was a disaster with no positive results." Use evidence from the chapter.'
        ]
      }),
      [
        S(
          'The Byzantine Empire & Kievan Rus',
          [
            'The Byzantine Empire grew from the Eastern Roman Empire, with its capital at Constantinople; it was rich in trade and preserved Greek and Roman learning.',
            'Justinian I (r. 527–565) reconquered parts of Italy and North Africa, built the Hagia Sophia, and ordered Justinian\'s Code, a collection of Roman laws that guided later legal systems.',
            'Byzantines were largely Christian and developed the Eastern Orthodox Church, which honored icons and was led with the emperor\'s close involvement in church affairs.',
            'Byzantine missionaries brought their faith to the Slavic peoples; the Slavs of Kievan Rus under Vladimir I adopted Orthodox Christianity around 988 CE, and the Cyrillic alphabet helped spread the faith and literacy.'
          ],
          [
            ['Byzantine Empire', 'The Eastern Roman Empire, ruled from Constantinople, that preserved Greek and Roman traditions and lasted until 1453 CE.'],
            ['Justinian I', 'The Byzantine emperor (r. 527–565) who reconquered parts of the West, built the Hagia Sophia, and ordered Justinian\'s Code.'],
            ['Justinian\'s Code', 'The collection of Roman laws ordered by Justinian I that influenced later European legal systems.'],
            ['Hagia Sophia', 'The great domed church built in Constantinople under Justinian I, later an Ottoman mosque.'],
            ['Eastern Orthodox Church', 'The Christian church of the Byzantine East, which divided from the Roman Catholic Church in the Great Schism of 1054.']
          ],
          [],
          [
            P(
              'Procopius on Empress Theodora and the Nika Riots',
              'Procopius, Byzantine court historian',
              'c. 550 CE · Constantinople',
              'When the rioters set fire to the city, Justinian wanted to flee by sea. Theodora, who was more clever than any man of her time, rose and said: "If you wish to save yourself, Caesar, the sea is ready. But consider: those who have worn the purple do not well endure to be exiles. I think that flight is unworthy of us. If it is your pleasure to flee, then take your treasure, but I shall stay. For I hold that the purple is a good burial garment." With these words she gave courage to the emperor and his council.',
              'What does Theodora say to stop Justinian from fleeing, and what does she value most? What does this passage show about her role at court?'
            )
          ]
        ),
        S(
          'Feudal Europe & the Medieval Church',
          [
            'After the fall of the Western Empire, the Middle Ages (c. 500–1500 CE) began; Germanic kingdoms such as the Franks rose, and Charlemagne was crowned emperor in 800 CE.',
            'Feudalism organized society through vassals and fiefs: a lord gave land to a vassal in exchange for loyalty, military service, and advice.',
            'Manorialism organized the economy of the manor: serfs farmed the lord\'s land and paid dues, while they were tied to the land and could not leave freely.',
            'The Roman Catholic Church was the center of religious life, ran monasteries and schools, and claimed authority over kings on religious matters.'
          ],
          [
            ['Middle Ages', 'The period of European history from about 500 to 1500 CE, between the fall of Rome and the Renaissance.'],
            ['Charlemagne', 'The king of the Franks (r. 768–814) crowned emperor by the pope in 800 CE, who united much of Western Europe and promoted learning.'],
            ['feudalism', 'The system of rule based on personal loyalty and land: lords granted fiefs to vassals in return for service and protection.'],
            ['manorialism', 'The economic system of the medieval manor, in which serfs farmed the lord\'s land and owed labor and dues.'],
            ['serfs', 'Peasants tied to a lord\'s land under manorialism who owed labor and could not leave the manor freely.'],
            ['Roman Catholic Church', 'The Christian church of Western Europe, led by the pope in Rome, which shaped medieval religion, law, and learning.']
          ],
          ['hist-g9-u5-feudal-manor-diagram'],
          [
            P(
              'Medieval Feudal Oath of Fealty',
              'Feudal lord and vassal (customary text)',
              'c. 1000–1200 CE · Western Europe',
              'The vassal placed his hands between those of the lord and spoke: "I swear that I shall be loyal to you as my lord, and that I shall guard your body, your honor, and your lands. I shall serve you in council and in war, and I shall not conceal from you any plan that may harm you. In return, you shall defend me and grant me the land that I may hold in your name."',
              'What promises does the vassal make, and what does the lord promise in return? Why was this oath important in feudal society?'
            )
          ]
        ),
        S(
          'The Crusades, Magna Carta & the Black Death',
          [
            'In 1095 Pope Urban II called for a crusade to retake Jerusalem and protect Byzantine lands; the Crusades sent armies from Europe to the eastern Mediterranean.',
            'Crusaders and Muslim armies fought over Jerusalem and the Holy Land for centuries; leaders such as Saladin and Richard the Lionheart became famous.',
            'English nobles forced King John to agree to Magna Carta in 1215 CE, which limited the king\'s power and protected some rights of the barons and the Church.',
            'The Black Death (bubonic plague) reached Europe in 1347 and killed about a third of the population; the Hundred Years\' War (1337–1453) between England and France ended with French victory, helped by Joan of Arc.'
          ],
          [
            ['Crusades', 'A series of religious wars from 1096 to about 1291 in which European Christians tried to take control of Jerusalem and the Holy Land.'],
            ['Pope Urban II', 'The pope who called the First Crusade in 1095 CE.'],
            ['Magna Carta', 'The 1215 charter forced on King John of England that limited royal power and protected certain legal rights.'],
            ['Black Death (bubonic plague)', 'The plague that spread through Europe from 1347, killing about a third of Europe\'s people and changing society.'],
            ['Hundred Years\' War', 'The long war (1337–1453) between England and France over French lands and the French throne.'],
            ['Joan of Arc', 'A French peasant girl who led French armies during the Hundred Years\' War and was captured and burned at the stake.']
          ],
          [],
          [
            P(
              'Pope Urban II\'s Call to Crusade (Council of Clermont)',
              'Pope Urban II',
              '1095 CE · Clermont, France',
              'A terrible report has come from the East: a foreign people, the Turks, have invaded the lands of the Christians, destroyed churches, and killed the faithful. The holy city of Jerusalem, which the Lord honored, has been taken. Let those who have fought among themselves turn their arms to this war. Whoever sets out and dies on the journey shall have forgiveness of his sins.',
              'Why does Urban II call for war, and what reward does he promise? What does this speech show about the pope\'s authority?'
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
          'Define the Renaissance, humanism, and the printing press of Johannes Gutenberg.',
          'Explain the Protestant Reformation, Martin Luther, and the 95 Theses.',
          'Describe the Scientific Revolution and the ideas of Copernicus, Galileo, and Newton.',
          'Define absolute monarchy, Louis XIV, and the rise of early modern states.'
        ],
        checkUnderstanding: [
          'How did humanism and the printing press support the Renaissance and the Reformation?',
          'How did the Reformation divide Europe religiously and politically?',
          'How did the Scientific Revolution and absolute monarchy change how people understood nature and government?'
        ],
        discussion: [
          'Evaluate this statement: "New printing technology changed Europe more than any king or army." Use evidence from the chapter.'
        ]
      }),
      [
        S(
          'The Renaissance & Protestant Reformation',
          [
            'The Renaissance (c. 1350–1600) began in Italian cities such as Florence, where artists and scholars rediscovered Greek and Roman learning and celebrated human potential.',
            'Humanism focused on the value of human reason, literature, and civic life; Johannes Gutenberg\'s printing press (c. 1440) spread books and new ideas across Europe quickly.',
            'In 1517 Martin Luther criticized church corruption and the sale of indulgences in his 95 Theses, launching the Protestant Reformation.',
            'The Reformation split Western Christianity into Catholic and Protestant parts and led to reforms and conflicts across Europe.'
          ],
          [
            ['Renaissance', 'The European cultural movement (c. 1350–1600) that revived Greek and Roman learning and celebrated art, reason, and human potential.'],
            ['humanism', 'The Renaissance intellectual movement that studied classical texts and stressed human reason, education, and civic responsibility.'],
            ['Johannes Gutenberg (printing press)', 'The German inventor who introduced movable-type printing in Europe about 1440, making books faster and cheaper to produce.'],
            ['Protestant Reformation', 'The religious movement of the 1500s that criticized the Catholic Church and created Protestant churches.'],
            ['Martin Luther', 'The German monk and professor whose 95 Theses in 1517 began the Protestant Reformation.'],
            ['95 Theses', 'The list of complaints Martin Luther posted in 1517 against the sale of indulgences and other church practices.']
          ],
          ['hist-g9-u5-reformation-map'],
          [
            P(
              'Martin Luther\'s 95 Theses (excerpt)',
              'Martin Luther',
              '1517 CE · Wittenberg, Holy Roman Empire',
              'Out of love for the truth and the desire to bring it to light, the following propositions will be discussed at Wittenberg. Our Lord and Master Jesus Christ said, "Repent," meaning that the whole life of believers should be one of repentance. Those who believe that money can secure forgiveness for sin are mistaken. Christians should be taught that the Pope\'s power concerns sins and not money.',
              'What does Luther criticize, and what does he say Christians should do? Why did his ideas spread quickly?'
            )
          ]
        ),
        S(
          'The Scientific Revolution & Rise of Early Modern States',
          [
            'The Scientific Revolution (c. 1543–1700) challenged old ideas about the universe; Nicolaus Copernicus argued that the sun, not the earth, is at the center.',
            'Galileo Galilei used telescopes to observe the skies and supported Copernicus, while Isaac Newton\'s laws explained motion and gravity in one system of math.',
            'The new science relied on observation, experiments, and mathematics; it slowly changed how educated Europeans understood nature and knowledge.',
            'Early modern states grew stronger: absolute monarchy claimed the ruler held total power, and Louis XIV of France, who built the palace of Versailles, became its model.'
          ],
          [
            ['Scientific Revolution', 'The period from about 1543 to 1700 when new observations and experiments transformed European ideas about nature and the universe.'],
            ['Nicolaus Copernicus', 'The Polish astronomer (1473–1543) who argued that the earth and planets move around the sun.'],
            ['Galileo Galilei', 'The Italian scientist (1564–1642) who used telescopes to study the skies and defended Copernicus\'s sun-centered model.'],
            ['Isaac Newton', 'The English mathematician and scientist (1643–1727) whose laws of motion and gravity explained how objects move.'],
            ['absolute monarchy', 'A system of government in which the monarch holds total power and is not limited by a parliament or written law.'],
            ['Louis XIV', 'The king of France (r. 1643–1715) who built Versailles and became the model of absolute monarchy.']
          ],
          [],
          [
            P(
              'Galileo\'s Letter to the Grand Duchess Christina',
              'Galileo Galilei',
              '1615 CE · Florence',
              'Certain men say that the new observations of the heavens contradict the Bible. I answer that the Bible and nature both come from God, and they cannot contradict each other. The Bible was written for simple people and often uses common speech, while the book of nature is written in the language of mathematics. If we seek the truth with care and observation, we shall see that the heavens declare the glory of the Creator.',
              'What does Galileo argue about the Bible and nature, and why? How does he defend his observations against his critics?'
            )
          ]
        )
      ]
    )
  ]
};
