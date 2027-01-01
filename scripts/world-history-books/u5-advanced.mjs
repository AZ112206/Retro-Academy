// u5-advanced.mjs — Grade 9 World History [Advanced], Unit 5
// The Mediterranean & Europe (~800 BCE – ~1750 CE)
// 3 chapters, 8 sections. Adds HIPP sourcing, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 5: The Mediterranean & Europe',
  summary: 'From Greek city-states and the Roman Empire to Byzantium, feudal Europe, the Crusades, the Renaissance, the Reformation, and the rise of early modern states: how Mediterranean and European societies shaped politics, belief, art, and science, with deeper historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Classical Mediterranean — Greece & Rome (~800 BCE – ~476 CE)',
      'How did Greek city-states, Hellenistic conquests, and Roman law and empire shape politics, culture, and belief across the Mediterranean?',
      R({
        vocabCheck: [
          'Define polis (city-state), acropolis & agora, Athens, Sparta, and helots.',
          'Explain Greek democracy, oligarchy, and direct vs. representative democracy.',
          'Describe the Minoans & Mycenaeans, the Persian Wars, and the Delian League.',
          'Explain the Golden Age of Pericles and the Peloponnesian War.',
          'Identify Socrates, Plato & Aristotle, Herodotus & Thucydides, and Stoicism & Epicureanism.',
          'Describe Philip II of Macedon, Alexander the Great, Alexandria, and Hellenistic culture.',
          'Define the Roman Republic, patricians, plebeians, Senate & consuls, and veto & checks and balances.',
          'Explain the Twelve Tables, the Punic Wars, Hannibal, and the latifundia.',
          'Describe the Gracchi brothers, the triumvirate, Julius Caesar, and Augustus.',
          'Explain Pax Romana, aqueducts, Roman law, imperial bureaucracy, Romanization, and bread and circuses.',
          'Define Jesus of Nazareth, Christianity, Judea under Roman rule, Paul of Tarsus, and persecution & martyrs.',
          'Explain Constantine, the Edict of Milan, Constantinople, the Council of Nicaea, and Theodosius I.',
          'Describe Diocletian, the tetrarchy, inflation, Germanic invasions, Attila & the Huns, and Eastern survival vs. Western collapse.'
        ],
        timelineOrder: [
          'Athens and Sparta fight the Persian Wars (490–479 BCE)',
          'Alexander the Great conquers Persia and reaches the Indus (334–323 BCE)',
          'Julius Caesar is assassinated and Augustus becomes the first emperor (44–27 BCE)',
          'Constantine issues the Edict of Milan (313 CE)',
          'The last Western Roman emperor is removed (476 CE)',
          'CAUSE/EFFECT: Explain how Greek city-state rivalries, Roman expansion, and Christianity together reshaped the Mediterranean world.'
        ],
        visualAnalysis: [
          'Analyze the Greece and Hellenistic world map. Evaluate how mountains and seas shaped Greek city-states and how Alexander\'s conquests linked Greece, Egypt, Persia, and the Indus.',
          'Study the Roman Empire map. Evaluate how roads and the Mediterranean sea lanes supported Roman trade, rule, and Romanization.'
        ],
        sourceAnalysis: [
          'Compare Pericles\' Funeral Oration with Plutarch\'s Life of Lycurgus using HIPP. Why did Athens and Sparta define citizenship and civic duty so differently?',
          'Compare the Twelve Tables with Augustus\'s Res Gestae using HIPP. How does each source present law and power in Roman politics?'
        ],
        checkUnderstanding: [
          'Explain how Greek city-states developed different forms of government and how the Persian and Peloponnesian Wars changed them.',
          'Analyze how Alexander\'s conquests spread Hellenistic culture and what role Alexandria played.',
          'Explain how the Roman Republic gained power, how its expansion created social problems, and how it became an empire.',
          'Evaluate the social and economic causes of the fall of the Western Roman Empire and explain why the East survived.'
        ],
        discussion: [
          'To what extent was Athenian democracy truly democratic? Use evidence about citizenship, helots, women, and the Delian League.',
          'Evaluate this claim: "The fall of the Western Roman Empire was caused more by internal decay than by outside invasions." Use evidence from at least two sections.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Pericles\' Funeral Oration, Plutarch\'s Life of Lycurgus, the Twelve Tables, Augustus\'s Res Gestae, Pliny\'s letter to Trajan, and the Edict of Milan, write a short document-based essay that explains how Greek and Roman ideas about power, law, and belief shaped the Mediterranean world. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Ancient Greece & the Hellenistic World',
          [
            'Minoan Crete and Mycenaean Greece built early trading and fortified cultures; later, mountains and seas divided Greece into poleis, each centered on an acropolis (high city with temples) and an agora (market and public square).',
            'Athens and Sparta built rival systems: Athens practiced direct democracy and boasted a Golden Age of Pericles, while Sparta used an oligarchy, relied on helots, and trained citizens for war in the style Plutarch later praised.',
            'Athens led the Delian League after the Persian Wars, turning the alliance into an empire; this helped cause the Peloponnesian War (431–404 BCE), which Thucydides analyzed as a struggle driven by fear, honor, and interest.',
            'Socrates, Plato, and Aristotle founded traditions of philosophy and science; Herodotus and Thucydides wrote history, and Hellenistic thinkers developed Stoicism and Epicureanism.',
            'Philip II of Macedon conquered Greece, and his son Alexander the Great built an empire from Egypt to the Indus; the resulting Hellenistic culture blended Greek, Egyptian, Persian, and Indian learning, with Alexandria as its greatest center.'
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
            ['Alexandria', 'The Egyptian city founded by Alexander the Great that became a center of Greek learning and the Great Library.'],
            ['acropolis & agora', 'The acropolis was the fortified high part of a Greek city with temples; the agora was the open market and public square where citizens gathered.'],
            ['helots', 'Enslaved workers in Sparta who farmed the land and supported the warrior citizens.'],
            ['Delian League', 'The alliance of Greek city-states led by Athens after the Persian Wars, which many states came to see as an Athenian empire.'],
            ['direct vs. representative democracy', 'In direct democracy (as in Athens), citizens vote on laws themselves; in representative democracy, citizens elect others to govern for them.'],
            ['Herodotus & Thucydides', 'The first great Greek historians: Herodotus wrote about the Persian Wars, while Thucydides wrote a critical history of the Peloponnesian War.'],
            ['Philip II of Macedon', 'The Macedonian king (r. 359–336 BCE) who conquered Greece and prepared the army his son Alexander used to build an empire.'],
            ['Stoicism & Epicureanism', 'Two Hellenistic philosophies: Stoicism taught virtue and duty and accepting what cannot be changed, while Epicureanism taught that happiness comes from simple pleasures and freedom from fear.']
          ],
          ['hist-g9-u5-greece-hellenistic-map'],
          [
            P(
              'Pericles\' Funeral Oration (from Thucydides)',
              'Thucydides',
              'c. 430 BCE · Athens',
              'Our constitution is called a democracy because power is in the hands not of a few but of the whole people. In our private disputes we are all equal before the law. We do not hate the stranger who seeks our city, and we offer our enemies a fair fight. We love beauty without losing our strength, and we love wisdom without losing our courage.',
              'Using HIPP, analyze Pericles\' speech. How does he present Athenian democracy, and what does he want his audience to feel?',
              {
                hipp: hipp(
                  'Athens, 430 BCE, in the Peloponnesian War, when Pericles gave the public funeral speech for the first Athenian war dead.',
                  'Athenian citizens, families of the fallen, and the wider city.',
                  'To honor the dead and persuade Athenians that their city and its democratic way of life are worth dying for.',
                  'An aristocratic democratic leader\'s view: it praises Athens as free, open, and brave, and conceals conflict and the limits of citizenship.'
                )
              }
            ),
            P(
              'Plutarch\'s Life of Lycurgus',
              'Plutarch',
              'c. 100 CE · Sparta (writing about earlier Sparta)',
              'Lycurgus required boys to live in common barracks from age seven, to walk without shoes, and to sleep on reeds. Their food was plain and their discipline strict, so that they would learn to endure hardship. He forbade the Spartans to use coined money made of gold and silver, and ordered them to use heavy iron bars instead. He allowed the Spartans to train for war and to obey their laws without question.',
              'Using HIPP, analyze Plutarch\'s account. What aspects of Sparta does he admire, and how does his Roman-era viewpoint shape his portrait?',
              {
                hipp: hipp(
                  'Roman Greece, c. 100 CE, when Plutarch, a Greek writer under Roman rule, wrote biographies comparing Greek and Roman leaders.',
                  'Educated Greeks and Romans who valued moral examples and classical education.',
                  'To present Lycurgus as a model lawgiver and Sparta as a disciplined, self-denying society.',
                  'A later Greek moralist\'s view: it idealizes Spartan austerity and order, and does not focus on the costs to helots or on Spartan cruelty.'
                )
              }
            )
          ]
        ),
        S(
          'The Roman Republic & Empire',
          [
            'The Roman Republic (509–27 BCE) divided power among the Senate, consuls, and citizen assemblies, with a veto held by plebeian tribunes and a system of checks and balances among offices.',
            'Conflict between patricians and plebeians led to the Twelve Tables; Rome then fought the Punic Wars (264–146 BCE), defeating Hannibal and obtaining control of the western Mediterranean.',
            'Expansion brought wealth and slaves, and wealthy elites built latifundia that drove small farmers into poverty; the Gracchi brothers tried land reform but were killed, and generals fought for power in a triumvirate.',
            'Julius Caesar conquered Gaul and made himself dictator until he was assassinated in 44 BCE; Octavian defeated his rivals and became Augustus in 27 BCE, starting the Principate.',
            'The Pax Romana was supported by roads, aqueducts, Roman law, and an imperial bureaucracy; Romanization spread Roman language and customs in the provinces, while bread and circuses kept the urban poor loyal.'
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
            ['bread and circuses', 'Roman rulers\' use of free grain and public entertainment to keep poor citizens content and loyal.'],
            ['veto & checks and balances', 'The Roman tribunes could veto (block) laws, and separate offices checked one another so that no one person held all power.'],
            ['Hannibal', 'The Carthaginian general who crossed the Alps with elephants and defeated Roman armies in the Second Punic War before Rome won.'],
            ['latifundia', 'Large Roman estates bought by wealthy nobles and worked by enslaved laborers, which hurt small farmers.'],
            ['Gracchi brothers', 'The reformers Tiberius and Gaius Gracchus, who proposed land reform to help the poor and were killed by senators.'],
            ['triumvirate', 'A political alliance of three powerful men; the First Triumvirate joined Caesar, Pompey, and Crassus, and the Second joined Octavian, Antony, and Lepidus.'],
            ['imperial bureaucracy', 'The officials and offices created under the emperors to collect taxes, run the army, and govern the provinces.'],
            ['Romanization', 'The spread of Roman language (Latin), law, cities, and customs in conquered lands, especially in the western provinces.']
          ],
          ['hist-g9-u5-roman-empire-map'],
          [
            P(
              'The Twelve Tables',
              'Roman plebeian leaders (compiled by the decemvirs)',
              'c. 450 BCE · Rome',
              'If a man is summoned to court, he shall go. If he does not go, a witness may be called. A father shall hold power over his lawful children. If anyone sings or composes a charm to harm another\'s crops, he shall be put to death. A person who breaks a limb shall pay a penalty. No law may be made for one man alone.',
              'Using HIPP, analyze the Twelve Tables. What social conflicts does the code reflect, and how does it present the authority of law?',
              {
                hipp: hipp(
                  'Early Roman Republic, c. 450 BCE, after plebeians protested that patrician judges applied unwritten laws unfairly.',
                  'Roman citizens, especially plebeians and the officials who would apply the law.',
                  'To publish Roman law in writing and show that rules applied to all citizens, even if the penalties were harsh.',
                  'A patrician-led commission\'s view, shaped by plebeian pressure: it claims equal law but preserves strong powers for fathers and property owners.'
                )
              }
            ),
            P(
              'Augustus\'s Res Gestae (Achievements of the Divine Augustus)',
              'Augustus (Octavian)',
              'c. 14 CE · Rome',
              'At age nineteen I raised an army and restored the Republic from the power of a faction. I was consul twelve times. The Senate gave me the name Augustus. Although I had more power than all others, I held no office greater than those of my colleagues. I brought peace to the lands beyond the empire and closed the temple of Janus three times when there was peace on land and sea.',
              'Using HIPP, analyze the Res Gestae. Why does Augustus claim to have restored the Republic, and how does the text justify his power?',
              {
                hipp: hipp(
                  'Rome, c. 14 CE, at the end of Augustus\'s long reign, after decades of civil war and the establishment of one-man rule.',
                  'Roman citizens, senators, and future generations; the text was inscribed on his mausoleum.',
                  'To present Augustus\'s career as lawful service to Rome and to shape his memory as a restorer of peace and the Republic.',
                  'The first emperor\'s own view: it hides his military power and political control behind the language of republican offices and peace.'
                )
              }
            )
          ]
        ),
        S(
          'Rise of Christianity & the Fall of the Western Empire',
          [
            'Jesus of Nazareth preached in Judea under Roman rule; after Roman officials executed him, his followers believed he rose from the dead and spread Christianity.',
            'Paul of Tarsus opened the faith to non-Jews; persecution and martyrs strengthened Christian identity, and in the early 300s Diocletian divided the empire with a tetrarchy to restore order.',
            'Constantine legalized Christianity in the Edict of Milan (313 CE), favored the church, and founded Constantinople in 330 CE; the Council of Nicaea (325 CE) defined key Christian beliefs.',
            'Theodosius I made Nicene Christianity the official religion of the empire, but the Western Empire still weakened through inflation, taxes, and Germanic invasions, including attacks by Attila and the Huns.',
            'In 476 CE the last Western emperor was removed; the Eastern Empire survived and prospered, creating a lasting split between Eastern survival and Western collapse.'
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
            ['inflation', 'A general rise in prices and fall in the value of money, which weakened the Roman economy when the government made coins with less silver.'],
            ['Judea under Roman rule', 'The province of Judea, ruled by Rome through local officials and a Jewish temple leadership, where tensions often led to unrest and revolts.'],
            ['Council of Nicaea', 'The church council of 325 CE, called by Constantine, that defined the Nicene Creed and opposed Arian teachings.'],
            ['Theodosius I', 'The Roman emperor (r. 379–395 CE) who made Nicene Christianity the official state religion and was the last to rule both East and West.'],
            ['tetrarchy', 'The system created by Diocletian in which four rulers (two senior and two junior emperors) shared control of the empire.'],
            ['Attila & the Huns', 'Attila led the Huns, a steppe people whose invasions in the 400s pressured the Eastern and Western empires.'],
            ['Eastern survival vs. Western collapse', 'The Eastern Empire survived for centuries because it was richer, more urban, better defended, and less exposed to Germanic invasions than the West.']
          ],
          ['hist-g9-u5-fall-of-rome-diagram'],
          [
            P(
              'Pliny the Younger to Emperor Trajan (Letters, Book 10)',
              'Pliny the Younger, Roman governor of Bithynia',
              'c. 112 CE · Bithynia, Roman Empire',
              'I have never been present at the examination of Christians, so I am not sure what is usually punished. I asked whether they were Christians; those who repeated it three times I ordered to be taken away, for I thought their stubbornness deserved punishment. But some said they met before dawn and sang hymns to Christ as to a god. I released those who agreed to pray to our gods, so I ask your advice.',
              'Using HIPP, analyze Pliny\'s letter. How does a Roman governor understand and treat Christianity?',
              {
                hipp: hipp(
                  'Bithynia, c. 112 CE, when Christianity was a small but growing movement and Roman officials worried about public order and loyalty to the gods.',
                  'Emperor Trajan, who would decide policy, and by extension other Roman officials.',
                  'To ask Trajan for guidance on how to handle accused Christians and to report his actions.',
                  'A Roman governor\'s view: it treats Christian stubbornness as a threat to order, but admits uncertainty and shows mercy to those who recant.'
                )
              }
            ),
            P(
              'The Edict of Milan',
              'Constantine and Licinius',
              '313 CE · Milan',
              'When we, Constantine and Licinius, met at Milan, we thought it best that the Christians and all others should have freedom to worship as they wish. No one shall be forced to worship in a way he does not want. We grant that anyone who wishes to follow the Christian religion may do so freely. It is right that each person be permitted to choose his own religion.',
              'Using HIPP, analyze the Edict of Milan. How does it reverse earlier imperial policy, and why does it present freedom of worship as the emperors\' decision?',
              {
                hipp: hipp(
                  'Milan, 313 CE, after Constantine defeated his rival Maxentius and sought stability in a divided empire.',
                  'Roman officials, provincial governors, Christians, and the empire\'s diverse peoples.',
                  'To legalize Christianity and present the emperors as just rulers who restore peace and religious freedom.',
                  'An imperial view: it frames toleration as a gift of the emperors and a policy of order, while still allowing room for traditional worship.'
                )
              }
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
          'Define the Byzantine Empire, Justinian I, Corpus Juris Civilis, and the Hagia Sophia.',
          'Explain Empress Theodora, the Nika Riots, caesaropapism, and Greek fire.',
          'Describe the Great Schism (1054), icons, the Eastern Orthodox Church, and the Fall of Constantinople (1453).',
          'Explain the mission of Cyril & Methodius, the Cyrillic alphabet, Kievan Rus, and Vladimir I.',
          'Describe the Byzantine-Sasanian rivalry and how it affected Byzantium.',
          'Define the Middle Ages, Charlemagne, the Franks, Clovis & Merovingians, and the Battle of Tours (732).',
          'Explain feudalism, vassals & fiefs, manorialism, serfs, chivalry, and medieval guilds.',
          'Describe the Vikings, monasteries, the Roman Catholic Church, papal supremacy, and the lay investiture controversy.',
          'Explain excommunication & interdict, Thomas Aquinas (Scholasticism), and the three-field system.',
          'Describe the Crusades, Pope Urban II, the First vs. Fourth Crusade, and Crusader states.',
          'Identify Saladin, Richard the Lionheart, and how the Crusades changed trade and power.',
          'Explain Magna Carta, Parliament, habeas corpus, the commercial revolution, and the Hanseatic League.',
          'Describe the Avignon Papacy & Western Schism, the Black Death, labor shortages & decline of serfdom, the Peasants\' Revolt (1381), the Hundred Years\' War, longbow & cannon, Joan of Arc, and the Reconquista.'
        ],
        timelineOrder: [
          'Justinian I builds the Hagia Sophia and issues the Corpus Juris Civilis (527–565 CE)',
          'The Great Schism divides the Catholic and Eastern Orthodox churches (1054 CE)',
          'Magna Carta limits the power of the English king (1215 CE)',
          'The Black Death reaches Europe (1347 CE)',
          'Constantinople falls to the Ottoman Turks (1453 CE)',
          'CAUSE/EFFECT: Explain how the Crusades, the Black Death, and the Fall of Constantinople together reshaped Europe and the Mediterranean world.'
        ],
        visualAnalysis: [
          'Analyze the Byzantium and Great Schism map. Evaluate how Justinian\'s reconquests and the 1054 split reshaped the Christian Mediterranean.',
          'Study the feudal manor diagram. Evaluate how the feudal pyramid and the manorial economy tied lords, vassals, and serfs together.'
        ],
        sourceAnalysis: [
          'Compare Procopius\'s account of Theodora and the Nika Riots with Justinian\'s Institutes using HIPP. What do these sources reveal about imperial power and law?',
          'Compare the feudal oath of fealty with the manorial estate inventory using HIPP. How do they show the obligations of lords, vassals, and serfs?'
        ],
        checkUnderstanding: [
          'Explain how the Byzantine Empire preserved Roman law and culture and how Justinian I shaped it.',
          'Analyze the causes and effects of the Great Schism and the spread of Orthodox Christianity to Kievan Rus.',
          'Explain how feudalism, manorialism, and the medieval Church organized Western European society.',
          'Evaluate how the Crusades, Magna Carta, the commercial revolution, the Black Death, and the Hundred Years\' War changed Europe by 1453.'
        ],
        discussion: [
          'To what extent did the Byzantine Empire remain Roman rather than becoming a new Greek state? Use evidence from the chapter.',
          'Evaluate this claim: "The Black Death and the Hundred Years\' War weakened feudalism more than kings did." Use evidence from at least two sections.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Procopius\'s account of Theodora, Justinian\'s Institutes, the feudal oath of fealty, the manorial estate inventory, Pope Urban II\'s speech, and Ibn al-Athir\'s chronicle, write a short document-based essay that explains how the Byzantine Empire and medieval Europe preserved order through law, faith, and lordship while facing division and crisis. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'The Byzantine Empire & Kievan Rus',
          [
            'The Byzantine Empire grew from the Eastern Roman Empire, with its capital at Constantinople on trade routes between Europe and Asia; it preserved Greek and Roman learning and grew wealthy on trade.',
            'Justinian I (r. 527–565) faced the Nika Riots (532) and kept his throne with Empress Theodora\'s advice; he reconquered parts of Italy and North Africa, built the Hagia Sophia, and issued the Corpus Juris Civilis.',
            'Justinian\'s Code combined old Roman law with new laws (the Institutes and Novels); it was later called Corpus Juris Civilis and shaped European legal traditions.',
            'Byzantine emperors closely controlled the Eastern Orthodox Church (caesaropapism), defended Constantinople with Greek fire, and fought a long Byzantine-Sasanian rivalry with Persia.',
            'In 1054 the Great Schism split the Eastern Orthodox Church from the Roman Catholic Church; missionary work by Cyril and Methodius created the Cyrillic alphabet, and Kievan Rus under Vladimir I adopted Orthodoxy around 988 CE. Constantinople finally fell to the Ottoman Turks in 1453 CE.'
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
            ['Vladimir I', 'The ruler of Kievan Rus (r. 980–1015) who adopted Eastern Orthodox Christianity and made it the state religion.'],
            ['Corpus Juris Civilis', 'The body of Justinian\'s Roman law, including the Code, the Digest, the Institutes, and the Novels, which became the basis of later civil law.'],
            ['Nika Riots', 'The violent uprising in Constantinople in 532 CE, when rival chariot factions burned much of the city and nearly toppled Justinian.'],
            ['caesaropapism', 'The Byzantine system in which the emperor held authority over the church as well as the state.'],
            ['Greek fire', 'A flammable liquid weapon used by the Byzantines, especially to burn enemy ships attacking Constantinople.'],
            ['Mission of Cyril & Methodius', 'The 9th-century mission by the Byzantine brothers Cyril and Methodius to convert the Slavs, for which they created the Cyrillic alphabet.'],
            ['Byzantine-Sasanian rivalry', 'The long struggle between the Byzantine and Persian Sasanian empires that weakened both before the rise of Islam.'],
            ['Fall of Constantinople (1453)', 'The Ottoman capture of Constantinople, which ended the Byzantine Empire.']
          ],
          ['hist-g9-u5-byzantine-schism-map'],
          [
            P(
              'Procopius on Empress Theodora and the Nika Riots',
              'Procopius, Byzantine court historian',
              'c. 550 CE · Constantinople',
              'When the rioters set fire to the city, Justinian wanted to flee by sea. Theodora, who was more clever than any man of her time, rose and said: "If you wish to save yourself, Caesar, the sea is ready. But consider: those who have worn the purple do not well endure to be exiles. I think that flight is unworthy of us. If it is your pleasure to flee, then take your treasure, but I shall stay. For I hold that the purple is a good burial garment." With these words she gave courage to the emperor and his council.',
              'Using HIPP, analyze Procopius\'s account. What does it reveal about Theodora\'s influence and about how power worked at court?',
              {
                hipp: hipp(
                  'Constantinople, 532 CE, during the Nika Riots, when Justinian\'s rule hung in the balance and the imperial court debated flight.',
                  'Byzantine court officials and later readers of Procopius\'s histories.',
                  'To show Theodora\'s courage and decisive role in saving Justinian\'s throne during the crisis.',
                  'A court historian\'s view: it admires Theodora\'s boldness, but also reveals the court\'s dependence on a woman whose own authority came through the emperor.'
                )
              }
            ),
            P(
              'Justinian\'s Institutes (excerpt)',
              'Justinian I (compiled by Tribonian and legal scholars)',
              '533 CE · Constantinople',
              'The maxims of law are these: to live honestly, to harm no one, and to give each person his due. The law of the people is what the people establish; the law of nations is what reason establishes among all peoples. Imperial enactments are what the emperor has decided by decree; they have the force of law because the people have granted the emperor their power.',
              'Using HIPP, analyze the Institutes. How does it explain the sources of law and the emperor\'s authority?',
              {
                hipp: hipp(
                  'Constantinople, 533 CE, when Justinian was reforming the empire\'s laws and asserting his authority as both emperor and lawgiver.',
                  'Law students, judges, and officials across the Byzantine Empire.',
                  'To teach Roman law in a clear summary and to present the emperor as the source of legal authority.',
                  'An imperial legal commission\'s view: it combines republican ideas about law with a claim that the emperor\'s will has the force of law.'
                )
              }
            )
          ]
        ),
        S(
          'Feudal Europe & the Medieval Church',
          [
            'After the fall of the Western Empire, Germanic peoples such as the Franks built kingdoms; Clovis founded the Merovingian dynasty, the Battle of Tours (732) checked a Muslim advance, and Charlemagne was crowned emperor in 800 CE.',
            'Vikings raided and traded across Europe in the 800s–1000s; after Charlemagne\'s empire broke apart, local lords gained power and feudalism organized society through vassals and fiefs, with knights following chivalry.',
            'Manorialism organized the economy: serfs farmed the lord\'s land and paid dues, while the three-field system improved harvests and medieval guilds organized town crafts and trade.',
            'Monasteries preserved learning, and the Roman Catholic Church claimed papal supremacy over kings; the lay investiture controversy pitted emperors against popes, and popes could use excommunication and interdict against rulers.',
            'Thomas Aquinas used logic and Aristotle to explain faith (Scholasticism), while the Church\'s canon law and courts shaped everyday life.'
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
            ['papal supremacy', 'The claim that the pope holds supreme authority over the Church and, in spiritual matters, over kings and emperors.'],
            ['Clovis & Merovingians', 'Clovis, king of the Franks (r. 481–511), converted to Christianity and founded the Merovingian dynasty.'],
            ['Battle of Tours (732)', 'The battle in which Frankish forces under Charles Martel defeated a Muslim army, checking its advance into western Europe.'],
            ['three-field system', 'A medieval farming method that divided land into three fields and left one fallow each year to restore the soil.'],
            ['lay investiture controversy', 'The conflict between popes and kings over who had the right to appoint bishops and other church officials.'],
            ['excommunication & interdict', 'Excommunication cut a person off from the Church; an interdict suspended church services in a whole region, often to pressure a ruler.'],
            ['Thomas Aquinas (Scholasticism)', 'A medieval Catholic thinker who used logic and Aristotle to explain faith, a method called Scholasticism.'],
            ['medieval guilds', 'Associations of craftsmen and merchants in medieval towns that trained workers, set prices, and protected trade.']
          ],
          ['hist-g9-u5-feudal-manor-diagram'],
          [
            P(
              'Medieval Feudal Oath of Fealty',
              'Feudal lord and vassal (customary text)',
              'c. 1000–1200 CE · Western Europe',
              'The vassal placed his hands between those of the lord and spoke: "I swear that I shall be loyal to you as my lord, and that I shall guard your body, your honor, and your lands. I shall serve you in council and in war, and I shall not conceal from you any plan that may harm you. In return, you shall defend me and grant me the land that I may hold in your name."',
              'Using HIPP, analyze the oath of fealty. What does the ritual show about how feudal loyalty was created and enforced?',
              {
                hipp: hipp(
                  'Western Europe, c. 1000–1200 CE, when kings were weak and local lords relied on personal bonds to raise armies and keep order.',
                  'The lord, the vassal, and witnesses who saw the oath performed.',
                  'To bind the vassal to loyal service and define what each side owed the other.',
                  'A lord-and-vassal perspective: it frames loyalty as a sacred personal promise and presents protection and land as a fair exchange.'
                )
              }
            ),
            P(
              'Manorial Estate Inventory (excerpt)',
              'Manor steward\'s record',
              'c. 1200 CE · England',
              'The lord holds the manor with its hall, chapel, mill, and oven. There are two hundred acres of arable land, of which the lord keeps one third in demesne. The serfs owe three days of work each week on the lord\'s land, and they must grind their grain at the lord\'s mill and bake in his oven. The manor has forty households of villeins, twelve cottagers, a blacksmith, a carpenter, and a parish priest.',
              'Using HIPP, analyze the estate inventory. What does it reveal about the power of lords over peasants and about the manorial economy?',
              {
                hipp: hipp(
                  'England, c. 1200 CE, when most people lived and worked on manors and lords kept written records to manage their estates.',
                  'The lord and his estate officials, such as the steward and bailiff.',
                  'To record the lord\'s lands, rents, and labor dues so that the estate could be managed and income collected.',
                  'A lord\'s estate manager\'s view: it counts people and duties as property and income, so it shows the manorial system from the side of the powerful.'
                )
              }
            )
          ]
        ),
        S(
          'The Crusades, Magna Carta & the Black Death',
          [
            'Pope Urban II called the First Crusade in 1095; it captured Jerusalem in 1099 and created Crusader states, while later crusades such as the Fourth Crusade (1204) were diverted and sacked Constantinople.',
            'Muslim forces under Saladin retook Jerusalem in 1187; Richard the Lionheart led the Third Crusade, and the struggle showed the limits of crusading armies.',
            'In England, Magna Carta (1215) limited royal power, Parliament grew as a representative body, and habeas corpus protected people from unlawful imprisonment; the commercial revolution and the Hanseatic League expanded trade.',
            'The Avignon Papacy and Western Schism weakened the Church\'s authority, and the Black Death (1347–1351) killed about a third of Europe\'s people, causing labor shortages that helped end serfdom.',
            'The Peasants\' Revolt (1381) showed social tension; the Hundred Years\' War used longbow & cannon and ended in 1453 with French victory helped by Joan of Arc, while the Reconquista completed Christian rule in Iberia in 1492.'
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
            ['longbow & cannon', 'New weapons of the late Middle Ages: the longbow gave English archers great range, and cannon helped break down castle walls.'],
            ['First vs. Fourth Crusade', 'The First Crusade (1096–1099) captured Jerusalem and created Crusader states; the Fourth Crusade (1202–1204) was diverted and sacked Constantinople.'],
            ['Crusader states', 'The Christian-ruled territories established in the eastern Mediterranean after the First Crusade, including the Kingdom of Jerusalem.'],
            ['Hanseatic League', 'A trading alliance of towns in northern Germany and the Baltic region that controlled much of northern European trade.'],
            ['Avignon Papacy & Western Schism', 'The period (1309–1377) when popes ruled from Avignon rather than Rome, followed by the Western Schism (1378–1417) when rival popes competed for authority.'],
            ['Peasants\' Revolt (1381)', 'A major uprising of English peasants angered by taxes and limits on their rights after the Black Death.'],
            ['labor shortages & decline of serfdom', 'After the Black Death killed many workers, lords could not find enough labor, so serfs\' bargaining power grew and serfdom weakened.'],
            ['Reconquista', 'The long Christian campaign to retake the Iberian Peninsula from Muslim rulers, completed in 1492 with the fall of Granada.']
          ],
          ['hist-g9-u5-crusades-plague-map'],
          [
            P(
              'Pope Urban II\'s Call to Crusade (Council of Clermont)',
              'Pope Urban II',
              '1095 CE · Clermont, France',
              'A terrible report has come from the East: a foreign people, the Turks, have invaded the lands of the Christians, destroyed churches, and killed the faithful. The holy city of Jerusalem, which the Lord honored, has been taken. Let those who have fought among themselves turn their arms to this war. Whoever sets out and dies on the journey shall have forgiveness of his sins.',
              'Using HIPP, analyze Urban II\'s speech. How does he use religious language and the promise of forgiveness to call Europe to war?',
              {
                hipp: hipp(
                  'Clermont, France, 1095 CE, when the Byzantine emperor asked the West for help and the pope sought to unite and lead Christian warriors.',
                  'French nobles, clergy, and warriors gathered at the council.',
                  'To rally Christian warriors to recover Jerusalem and redirect their fighting outward.',
                  'A papal view: it presents the war as a holy duty, frames Muslims as invaders, and offers spiritual reward to those who fight.'
                )
              }
            ),
            P(
              'Ibn al-Athir\'s Chronicle of the First Crusade',
              'Ibn al-Athir, Muslim historian',
              'c. 1200 CE · Mosul (writing about 1099)',
              'When the Franks came to the holy city, they camped around it and fought for more than a month. Then they entered it and killed many of its people, including scholars, holy men, and children. The people of the city took refuge in the Great Mosque, but the Franks killed many of them there. When news of this reached the lands of Islam, the Muslims were filled with sorrow and called for help.',
              'Using HIPP, analyze Ibn al-Athir\'s chronicle. How does he describe the capture of Jerusalem, and how does his purpose shape the account?',
              {
                hipp: hipp(
                  'Mosul, c. 1200 CE, more than a century after the First Crusade, when Muslim writers looked back on the loss of Jerusalem and the need for unity.',
                  'Muslim scholars, rulers, and readers who wanted to understand the Crusades and the fate of the holy city.',
                  'To record the suffering of Jerusalem\'s people and call Muslims to remember and resist the Crusaders.',
                  'A Muslim historian\'s view: it emphasizes the killing and the loss of the holy city, and uses the event to appeal for Muslim unity.'
                )
              }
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
          'Define the Renaissance, humanism, secularism & vernacular, and the Medici family.',
          'Identify Leonardo da Vinci & Michelangelo and Niccolò Machiavelli (The Prince).',
          'Explain Christian humanism (Erasmus), Johannes Gutenberg (printing press), and the Protestant Reformation.',
          'Describe Martin Luther, the 95 Theses, and indulgences.',
          'Explain John Calvin (predestination), Henry VIII & Anglicanism, and the Counter-Reformation.',
          'Describe the Peace of Augsburg (1555), the Council of Trent, and the Jesuits (Ignatius of Loyola).',
          'Explain the Edict of Nantes and the Thirty Years\' War & Peace of Westphalia (1648).',
          'Define the Scientific Revolution, Nicolaus Copernicus, heliocentric theory, Johannes Kepler, and Galileo Galilei.',
          'Explain Francis Bacon & René Descartes, the scientific method, empiricism, and Isaac Newton.',
          'Describe absolute monarchy, divine right of kings, Louis XIV, and Versailles.',
          'Explain Peter the Great, the English Civil War, Oliver Cromwell, and the Glorious Revolution (1688).',
          'Describe the English Bill of Rights (1689), constitutional monarchy, and early Enlightenment thinkers (Hobbes & Locke).'
        ],
        timelineOrder: [
          'Machiavelli writes The Prince and Luther issues the 95 Theses (1513–1517 CE)',
          'The Peace of Augsburg allows rulers to choose Catholic or Lutheran worship (1555 CE)',
          'The Thirty Years\' War ends with the Peace of Westphalia (1648 CE)',
          'Louis XIV builds Versailles and models absolute monarchy (1660s–1715 CE)',
          'The Glorious Revolution and English Bill of Rights limit the English monarch (1688–1689 CE)',
          'CAUSE/EFFECT: Explain how the printing press, the Reformation, the Scientific Revolution, and constitutional ideas together transformed European society and government.'
        ],
        visualAnalysis: [
          'Analyze the Reformation map of Europe around 1600. Evaluate how Catholic, Lutheran, Calvinist, and Anglican regions were divided and how geography and rulers shaped the spread of reform.',
          'Study the Europe timeline. Evaluate how the printing press, Reformation, Scientific Revolution, and Glorious Revolution connected to one another.'
        ],
        sourceAnalysis: [
          'Compare Machiavelli\'s The Prince with Luther\'s 95 Theses using HIPP. How do these two works challenge traditional ideas about authority in different ways?',
          'Compare Galileo\'s Letter to the Grand Duchess Christina with the English Bill of Rights using HIPP. How does each source claim a limit on authority and a basis for truth or rights?'
        ],
        checkUnderstanding: [
          'Explain how the Renaissance, humanism, secularism, and the printing press transformed European art and learning.',
          'Analyze the causes and consequences of the Protestant Reformation and the Catholic Counter-Reformation.',
          'Explain how the Scientific Revolution changed ideas about nature and knowledge.',
          'Evaluate how absolute monarchy and constitutional monarchy developed between 1600 and 1750, using France and England as examples.'
        ],
        discussion: [
          'To what extent did the Reformation break the unity of medieval Europe? Use evidence from at least two sections.',
          'Evaluate this claim: "The Scientific Revolution and the Enlightenment weakened the divine right of kings more than the Reformation did." Use evidence about Galileo, Newton, Hobbes, Locke, and the English Bill of Rights.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Machiavelli\'s The Prince, Luther\'s 95 Theses, Galileo\'s Letter to the Grand Duchess Christina, the English Bill of Rights, and the Peace of Westphalia, write a short document-based essay that explains how new ideas in art, religion, science, and government transformed European society and power between 1300 and 1750. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'The Renaissance & Protestant Reformation',
          [
            'The Renaissance (c. 1350–1600) began in wealthy Italian cities such as Florence, where the Medici family funded artists and scholars; humanism revived classical learning, and writers used the vernacular and celebrated secularism alongside religious themes.',
            'Artists such as Leonardo da Vinci and Michelangelo used perspective and anatomy, and Niccolò Machiavelli\'s The Prince (1513) offered a practical, sometimes ruthless view of politics.',
            'Christian humanism, especially Erasmus, criticized church corruption; Johannes Gutenberg\'s printing press (c. 1440) spread books and ideas quickly, and in 1517 Martin Luther\'s 95 Theses attacked indulgences and began the Protestant Reformation.',
            'John Calvin taught predestination, Henry VIII created Anglicanism in England, and the Catholic Church responded with the Counter-Reformation, the Council of Trent (1545–1563), and the Jesuits of Ignatius of Loyola.',
            'The Peace of Augsburg (1555) let some German rulers choose their religion, the Edict of Nantes (1598) gave French Protestants limited toleration, and the Thirty Years\' War ended with the Peace of Westphalia (1648), which recognized rulers\' control over religion in their lands.'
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
            ['Counter-Reformation', 'The Catholic Church\'s reform movement in the 1500s–1600s, including the Council of Trent and the Jesuits, which answered the Protestant Reformation.'],
            ['secularism & vernacular', 'Secularism is an interest in worldly rather than only religious matters; the vernacular is a people\'s everyday language, used by Renaissance writers instead of Latin.'],
            ['Christian humanism (Erasmus)', 'The movement to use classical learning to improve the Church and society, led by Erasmus, who criticized corruption and called for reform.'],
            ['Peace of Augsburg (1555)', 'The agreement that allowed each German prince to choose whether his lands would be Catholic or Lutheran.'],
            ['Council of Trent', 'The Catholic Church council (1545–1563) that reformed church practices and defended Catholic doctrine against Protestant critics.'],
            ['Jesuits (Ignatius of Loyola)', 'The Society of Jesus, founded by Ignatius of Loyola in 1540, which spread Catholic education and missions worldwide.'],
            ['Edict of Nantes', 'The 1598 order by King Henry IV of France that gave Protestant Huguenots some freedom of worship.'],
            ['Thirty Years\' War & Peace of Westphalia (1648)', 'The war (1618–1648) fought over religion and power in the Holy Roman Empire; the Peace of Westphalia ended it and recognized rulers\' control over religion in their lands.']
          ],
          ['hist-g9-u5-reformation-map'],
          [
            P(
              'Niccolò Machiavelli\'s The Prince (excerpt)',
              'Niccolò Machiavelli',
              '1513 CE · Florence',
              'A prince who wishes to keep his state must learn how not to be good, and must use or not use this knowledge as necessity requires. It is better to be feared than loved if one cannot be both, for love is held by a chain of obligation that men break when it suits them, while fear is held by a dread of punishment that never fails. Yet a prince should be careful not to be hated.',
              'Using HIPP, analyze The Prince. How does Machiavelli redefine what makes a ruler good or successful?',
              {
                hipp: hipp(
                  'Florence, 1513, when Italian city-states were weak and divided and foreign armies invaded Italy.',
                  'Lorenzo de\' Medici and other rulers or advisers who wanted practical advice on staying in power.',
                  'To describe politics as it really works and advise rulers to use fear and pragmatism to keep control.',
                  'A Florentine official\'s view: it sets aside traditional Christian moral rules and judges rulers mainly by their success in keeping power.'
                )
              }
            ),
            P(
              'Martin Luther\'s 95 Theses (excerpt)',
              'Martin Luther',
              '1517 CE · Wittenberg, Holy Roman Empire',
              'Out of love for the truth and the desire to bring it to light, the following propositions will be discussed at Wittenberg. Our Lord and Master Jesus Christ said, "Repent," meaning that the whole life of believers should be one of repentance. Those who believe that money can secure forgiveness for sin are mistaken. Christians should be taught that the Pope\'s power concerns sins and not money.',
              'Using HIPP, analyze the 95 Theses. How does Luther challenge church authority, and why does he present his argument as a call to debate?',
              {
                hipp: hipp(
                  'Wittenberg, 1517, when the Catholic Church was selling indulgences and reforming preachers questioned church corruption.',
                  'Church scholars, priests, and rulers who would read and debate the theses.',
                  'To start a scholarly debate about indulgences and call Christians back to true repentance.',
                  'A reform-minded monk and professor\'s view: it appeals to Scripture and reason against church practice, and presents Luther as loyal to true Christianity rather than a rebel.'
                )
              }
            )
          ]
        ),
        S(
          'The Scientific Revolution & Rise of Early Modern States',
          [
            'The Scientific Revolution challenged ancient ideas: Nicolaus Copernicus proposed heliocentric theory, Kepler showed that planets move in ellipses, and Galileo used telescopes to support the sun-centered model.',
            'Francis Bacon and René Descartes helped shape the scientific method; empiricism stressed experience and observation, and Isaac Newton\'s laws explained motion and gravity in one mathematical system.',
            'Early modern states grew stronger: absolute monarchy rested on divine right of kings, and Louis XIV built Versailles to display his power; Peter the Great strengthened Russia and built St. Petersburg.',
            'In England, the English Civil War led to the execution of Charles I and the rule of Oliver Cromwell; the Glorious Revolution (1688) then placed William and Mary on the throne under the English Bill of Rights (1689).',
            'The Bill of Rights and constitutional monarchy limited the English king, while early Enlightenment thinkers Hobbes and Locke debated strong central power versus natural rights and government by consent.'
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
            ['Glorious Revolution (1688)', 'The peaceful overthrow of King James II of England and the acceptance of William and Mary as rulers under limited royal power.'],
            ['Johannes Kepler', 'The German astronomer (1571–1630) who showed that planets move in elliptical orbits around the sun.'],
            ['empiricism', 'The view that knowledge comes mainly from experience and observation of the world.'],
            ['Versailles', 'The grand palace built by Louis XIV outside Paris, a symbol of royal power and luxury.'],
            ['Oliver Cromwell', 'The leader of the parliamentary side in the English Civil War who ruled England as Lord Protector after the king was executed.'],
            ['English Bill of Rights (1689)', 'The law passed after the Glorious Revolution that limited the monarch\'s power and guaranteed rights of Parliament and citizens.'],
            ['constitutional monarchy', 'A system in which a king or queen rules according to laws and shares power with a parliament.'],
            ['early Enlightenment thinkers (Hobbes & Locke)', 'Political thinkers who used reason to study government: Hobbes defended strong authority in Leviathan, while Locke argued for natural rights and government by consent.']
          ],
          ['hist-g9-u5-timeline'],
          [
            P(
              'Galileo\'s Letter to the Grand Duchess Christina',
              'Galileo Galilei',
              '1615 CE · Florence',
              'Certain men say that the new observations of the heavens contradict the Bible. I answer that the Bible and nature both come from God, and they cannot contradict each other. The Bible was written for simple people and often uses common speech, while the book of nature is written in the language of mathematics. If we seek the truth with care and observation, we shall see that the heavens declare the glory of the Creator.',
              'Using HIPP, analyze Galileo\'s letter. How does he defend freedom of scientific inquiry, and why does he address a powerful noblewoman?',
              {
                hipp: hipp(
                  'Florence, 1615, when Galileo\'s telescope observations had drawn criticism from churchmen who defended older views of the universe.',
                  'The Grand Duchess Christina of Tuscany, an educated noblewoman, and through her educated readers and church authorities.',
                  'To defend his findings as compatible with Christian faith and to win support among powerful and educated readers.',
                  'A Catholic scientist\'s view: it accepts the Bible\'s authority but argues that nature and reason reveal truths that Scripture does not directly state.'
                )
              }
            ),
            P(
              'The English Bill of Rights',
              'Parliament of England',
              '1689 CE · London',
              'The pretended power of suspending the laws or their execution by the king without the consent of Parliament is illegal. That the election of members of Parliament ought to be free. That the freedom of speech and debates in Parliament ought not to be questioned in any court. That excessive bail ought not to be required. And that for redress of grievances and for amending the laws, Parliaments ought to be held frequently.',
              'Using HIPP, analyze the English Bill of Rights. How does Parliament limit royal power, and how does it justify its claims?',
              {
                hipp: hipp(
                  'London, 1689, after the Glorious Revolution removed James II and Parliament offered the crown to William and Mary.',
                  'The new monarchs, members of Parliament, and the English political nation.',
                  'To set legal limits on the monarch and list the rights of Parliament and English subjects.',
                  'A parliamentary view: it presents limits on the king as ancient rights restored, and claims that Parliament speaks for the nation and the law.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
