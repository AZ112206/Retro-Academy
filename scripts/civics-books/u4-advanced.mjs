// u4-advanced.mjs — Unit 4: Civil Liberties & Civil Rights [Advanced Track]
import { S, C, R, P } from './authoring.mjs';

const ch9 = C(
  'The Bill of Rights & Selective Incorporation',
  'How did the Fourteenth Amendment apply the Bill of Rights to the states, and how do courts balance individual liberties with public safety and order?',
  R({
    vocabCheck: [
      'civil liberties',
      'selective incorporation',
      'Establishment Clause',
      'Free Exercise Clause',
      'Engel v. Vitale (1962)',
      'Wisconsin v. Yoder (1972)',
      'Tinker v. Des Moines (1969)',
      'Schenck v. U.S. (1919)',
      'New York Times Co. v. U.S. (1971)',
      'McDonald v. Chicago (2010)',
      'Gideon v. Wainwright (1963)',
      'exclusionary rule',
    ],
    timelineOrder: [
      'Barron v. Baltimore (1833) holds Bill of Rights limits only the federal government',
      'Schenck v. U.S. (1919) establishes "clear and present danger" wartime speech limit',
      'Engel v. Vitale (1962) & Gideon v. Wainwright (1963) incorporate Establishment and 6th Amendment counsel',
      'Tinker v. Des Moines (1969) & NYT v. U.S. (1971) fortify student speech and press freedom against prior restraint',
      'McDonald v. Chicago (2010) incorporates Second Amendment individual right to bear arms against states',
    ],
    visualAnalysis: [
      'Using the Selective Incorporation Bridge diagram, trace how the Fourteenth Amendment Due Process Clause transformed Bill of Rights protections from federal-only limits into nationwide constitutional baselines.',
      'Using the First Amendment Clauses chart, compare how the Supreme Court separates Establishment Clause neutrality (*Engel*) from Free Exercise accommodations (*Yoder*).',
    ],
    sourceAnalysis: [
      'Compare *Tinker v. Des Moines* (1969) and *Schenck v. U.S.* (1919): what factual and constitutional distinctions explain why student anti-war armbands were protected while draft-interference leaflets were not?',
      'Analyze *Engel v. Vitale* (1962): why did the Court reject New York\'s non-denominational Regents\' prayer even though student participation was officially optional?',
    ],
    checkUnderstanding: [
      'Why does *New York Times Co. v. U.S.* (1971) impose a "heavy presumption against prior restraint" on the federal government?',
      'How did *Wisconsin v. Yoder* (1972) weigh Free Exercise claims against a state\'s interest in compulsory education?',
      'How do *Gideon v. Wainwright* (1963), *Miranda*, and the exclusionary rule enforce procedural fairness across state courts?',
      'Why does *McDonald v. Chicago* (2010) represent a milestone in selective incorporation and federalism?',
    ],
    discussion: [
      'Should public-school officials have broader authority to regulate student speech—including online speech—than police have over adult speech in public parks?',
      'Does the exclusionary rule strike the right balance between deterring Fourth Amendment violations and convicting guilty defendants?',
    ],
    writingPrompt:
      'AP-Style SCOTUS Comparison FRQ: Compare *Engel v. Vitale* (1962) with *Wisconsin v. Yoder* (1972) or *Tinker v. Des Moines* (1969) with *Schenck v. U.S.* (1919), explaining how the constitutional clauses, facts, and holdings balance individual First Amendment liberties against state authority.',
  }),
  [
    S(
      'Selective Incorporation & First Amendment Freedoms',
      [
        'Selective incorporation uses the Fourteenth Amendment Due Process Clause to bind states to fundamental First Amendment guarantees.',
        'Engel v. Vitale (1962) and Wisconsin v. Yoder (1972) illustrate the tension between Establishment Clause neutrality and Free Exercise accommodations.',
        'Tinker v. Des Moines (1969), Schenck v. U.S. (1919), and New York Times Co. v. U.S. (1971) define modern boundaries of political dissent and press freedom.',
        'Selective incorporation applies most Bill of Rights protections case by case rather than incorporating all provisions simultaneously.',
      ],
      [
        ['civil liberties', 'Personal freedoms protected by the Constitution against unwarranted federal, state, or local government interference.'],
        ['Bill of Rights', 'The first ten amendments to the U.S. Constitution, ratified in 1791 to safeguard individual liberties.'],
        ['First Amendment', 'Constitutional amendment protecting freedoms of religion, speech, the press, assembly, and petition.'],
        ['freedom of speech', 'The right to express political, personal, and symbolic ideas—including dissent—without government censorship.'],
        ['freedom of the press', 'The right of journalists and publishers to report news and criticize officials with a heavy presumption against prior restraint.'],
        ['Establishment Clause', 'First Amendment rule barring government from establishing, endorsing, or sponsoring religious practices.'],
        ['Free Exercise Clause', 'First Amendment guarantee protecting citizens\' rights to practice their faith unless outweighed by a compelling state interest.'],
        ['selective incorporation', 'Case-by-case Supreme Court doctrine using the Fourteenth Amendment Due Process Clause to apply fundamental Bill of Rights protections to the states.'],
        ['symbolic speech', 'Nonverbal political expression—such as wearing protest armbands—protected as speech under the First Amendment.'],
        ['clear and present danger', 'Standard from Schenck v. U.S. (1919) allowing speech limits when words create an immediate threat of substantive harm.'],
        ['Engel v. Vitale (1962)', 'Supreme Court ruling holding that state-written, school-sponsored prayer violates the Establishment Clause even if participation is voluntary.'],
        ['Wisconsin v. Yoder (1972)', 'Supreme Court ruling holding that forcing Amish families to send children to public high school past eighth grade violated the Free Exercise Clause.'],
        ['Tinker v. Des Moines (1969)', 'Supreme Court ruling protecting students\' symbolic black armbands protesting the Vietnam War absent substantial school disruption.'],
        ['Schenck v. U.S. (1919)', 'Wartime Supreme Court ruling upholding Espionage Act convictions for anti-draft leaflets under the "clear and present danger" test.'],
        ['New York Times Co. v. U.S. (1971)', 'Pentagon Papers ruling establishing a heavy presumption against prior restraint of the press even on national-security claims.'],
      ],
      ['civ-g12-u4-incorporation-bridge', 'civ-g12-u4-first-amendment-clauses'],
      [
        P(
          'Broad First Amendment Protection vs. Public Order Limits',
          'Comparing Viewpoints',
          'Analyze the constitutional tension between broad *First Amendment* protection for student dissent and press leaks (*Tinker*, *NYT v. U.S.*) and state authority to preserve order (*Schenck*).'
        ),
      ],
      {
        paragraphs: [
          '## Selective Incorporation Through the Fourteenth Amendment',
          'Originally, the **Bill of Rights** restricted only Congress, a principle Chief Justice John Marshall affirmed in *Barron v. Baltimore* (1833), leaving state legislatures free to regulate local speech or religion unless constrained by state constitutions. Ratification of the Fourteenth Amendment in 1868 transformed federal–state relations by prohibiting states from depriving any person of "life, liberty, or property, without due process of law." Beginning with *Gitlow v. New York* (1925), the Supreme Court gradually adopted **selective incorporation**, using the Due Process Clause to bind state and local governments to fundamental **civil liberties** case by case—though rejecting total incorporation, leaving provisions like Third Amendment quartering and Fifth Amendment grand-jury indictments unincorporated.',
          '## Religion: Establishment Neutrality vs. Free Exercise',
          'Two landmark **First Amendment** rulings reveal how courts balance its religion clauses. In *Engel v. Vitale* (1962), New York\'s Board of Regents composed a short, non-denominational prayer for public-school classrooms; the Supreme Court struck it down under the **Establishment Clause**, holding that government-written prayer breaches church–state neutrality even when students may opt out voluntarily. Ten years later, in *Wisconsin v. Yoder* (1972), Amish parents challenged a state law requiring school attendance until age sixteen. Applying the **Free Exercise Clause**, the Court ruled that Amish religious sincerity and community self-sufficiency outweighed Wisconsin\'s interest in two extra years of formal schooling, establishing that neutral laws can still require religious exemptions.',
          '## Speech, Symbolic Protest, and Wartime Limits',
          'Protecting **freedom of speech** requires drawing lines between peaceful dissent and genuine threats to order. During World War I, *Schenck v. U.S.* (1919) upheld Espionage Act convictions against socialists distributing anti-draft leaflets, with Justice Oliver Wendell Holmes introducing the **clear and present danger** test because wartime obstruction posed immediate danger to military recruitment—a standard later narrowed to imminent lawless action in *Brandenburg v. Ohio* (1969). Five decades after *Schenck*, *Tinker v. Des Moines* (1969) fortified **symbolic speech** in public schools: students suspended for wearing black armbands protesting the Vietnam War won because schools cannot suppress silent political expression without evidence of "material and substantial" disruption.',
          '## Press Freedom and Prior Restraint',
          'The Court applied similarly rigorous protection to **freedom of the press** in *New York Times Co. v. U.S.* (1971). When the Nixon administration sought an injunction blocking publication of the classified Pentagon Papers history of the Vietnam War, the Court ruled 6–3 that the government failed to overcome the "heavy presumption against prior restraint," holding that vague national-security claims cannot justify pre-publication censorship of investigative journalism.',
          '> **Competing Viewpoints.** Civil-liberties advocates contend that *Tinker* and *New York Times* rightly prevent officials from silencing embarrassing dissent, investigative reporting, or unpopular student views under broad "order" or "security" labels. Conversely, proponents of judicial deference argue—echoing Justice Hugo Black\'s *Tinker* dissent and *Schenck*—that elected school boards and executive officials during national crises need latitude to maintain classroom discipline and protect sensitive military operations.',
          'Collectively, these incorporated First Amendment doctrines structure modern disputes over campus speech codes, social-media content moderation, religious accommodations, and government secrecy. Because every state and local official is now bound by the Fourteenth Amendment\'s incorporation bridge, constitutional liberty survives only through continuous judicial boundary-setting between individual conscience and public order across changing political, educational, and technological eras. From public-school classrooms to national newspapers, *Engel*, *Yoder*, *Tinker*, *Schenck*, and *New York Times Co. v. U.S.* demonstrate that First Amendment liberties are neither absolute nor self-enforcing; they depend on citizens challenging overreach and courts applying principled constitutional standards consistently across time, shifting majorities, and evolving modes of public communication, ensuring that democratic debate remains vibrant without undermining essential public safety, national security, and school order across the United States. Ultimately, selective incorporation transformed the First Amendment into a daily constitutional shield binding every town council, public school board, and state legislature nationwide.'
        ]
      }
    ),
    S(
      'The Second Amendment & Rights of the Accused',
      [
        'McDonald v. Chicago (2010) incorporated the Second Amendment to the states, intensifying federalism debates over firearm regulation.',
        'The Fourth and Fifth Amendments enforce probable cause, the exclusionary rule, and Miranda warnings to curb police overreach.',
        'Gideon v. Wainwright (1963) and Eighth Amendment rulings operationalize due process rights from arrest through sentencing.',
        'Due process jurisprudence continually balances effective policing and public safety against individual constitutional protections.',
      ],
      [
        ['Second Amendment', 'Constitutional amendment protecting the right to keep and bear arms, applied to the states via selective incorporation.'],
        ['Fourth Amendment', 'Amendment protecting people against unreasonable searches and seizures without a warrant or probable cause.'],
        ['Fifth Amendment', 'Amendment protecting against compelled self-incrimination, double jeopardy, and deprivation of liberty without due process.'],
        ['Sixth Amendment', 'Amendment guaranteeing a speedy, public jury trial and the assistance of legal counsel in criminal prosecutions.'],
        ['Eighth Amendment', 'Amendment banning excessive bail, excessive fines, and cruel and unusual punishments.'],
        ['exclusionary rule', 'Rule established in Mapp v. Ohio (1961) barring evidence seized in violation of the Fourth Amendment from criminal trials.'],
        ['Miranda rights', 'Custodial interrogation warnings required under Miranda v. Arizona (1966) to protect Fifth Amendment self-incrimination rights.'],
        ['probable cause', 'Fact-based reasonable grounds required for warrants, arrests, and most Fourth Amendment searches.'],
        ['McDonald v. Chicago (2010)', 'Supreme Court ruling incorporating the Second Amendment individual right to keep and bear arms for self-defense against state and local governments.'],
        ['Gideon v. Wainwright (1963)', 'Landmark Supreme Court ruling incorporating the Sixth Amendment right to counsel, requiring states to provide attorneys to indigent felony defendants.'],
        ['due process rights', 'Constitutional procedural safeguards balancing individual liberty against law enforcement and public-order interests.'],
      ],
      ['civ-g12-u4-accused-rights-timeline'],
      [
        P(
          'Individual Right to Bear Arms (*McDonald*) vs. Local Firearm Regulation',
          'Comparing Viewpoints',
          'Analyze the constitutional clash between *McDonald v. Chicago*\'s incorporation of an individual right to bear arms and state/local authority to regulate firearms for public safety.'
        ),
      ],
      {
        paragraphs: [
          '## Incorporating the Second Amendment',
          'Following *District of Columbia v. Heller* (2008), which recognized an individual **Second Amendment** right to possess handguns for self-defense in federal enclaves, *McDonald v. Chicago* (2010) selectively incorporated that right against state and municipal governments through the Fourteenth Amendment Due Process Clause. Striking down Chicago\'s handgun ban, the Court held that self-defense is deeply rooted in American history and tradition, transforming local gun control into a central federalism and constitutional battleground.',
          '> **Competing Viewpoints.** Defenders of *McDonald*—and later *New York State Rifle & Pistol Association v. Bruen* (2022), which required firearm laws to match historical tradition—argue that the Second Amendment is no "second-class right" and forbids states from imposing discretionary licensing or bans on commonly owned firearms. Critics counter that originalist history tests strip elected state legislatures of flexibility to address modern gun violence through red-flag laws, universal background checks, waiting periods, and sensitive-place restrictions.',
          '## Fourth and Fifth Amendment Limits on Policing',
          'In criminal investigations, **due process rights** balance effective policing with protection against state abuse. The **Fourth Amendment** requires **probable cause** and judicial warrants for most searches, enforced through the **exclusionary rule** (*Mapp v. Ohio*, 1961), which bars unconstitutionally seized evidence from trial—though courts recognize narrow exceptions like good-faith reliance on warrants, vehicle searches, and public-safety emergencies. Once suspects face custodial interrogation, the **Fifth Amendment** privilege against self-incrimination and double-jeopardy bar require **Miranda rights** (*Miranda v. Arizona*, 1966) so confessions remain knowing and voluntary rather than coerced in stationhouse questioning.',
          '## Sixth Amendment Counsel and Eighth Amendment Limits',
          'Procedural fairness extends into the courtroom through the **Sixth Amendment**. In *Gideon v. Wainwright* (1963), the Supreme Court overruled *Betts v. Brady* to hold that states must appoint defense counsel for indigent felony defendants, recognizing that fair adversarial trials are impossible when poor defendants face trained prosecutors alone. Alongside speedy, public jury trials and the right to confront witnesses, the **Eighth Amendment** prohibits excessive bail, excessive fines, and cruel and unusual punishments, shaping ongoing litigation over juvenile life sentences, intellectual-disability exemptions, and capital-punishment methods.',
          '## Balancing Liberty and Order',
          'Critics of broad exclusionary and Miranda rules warn that technical police errors can suppress reliable physical evidence or voluntary admissions and complicate prosecution, whereas civil-liberties defenders insist strict enforcement is the only reliable deterrent against unlawful stops, warrantless surveillance, coerced confessions, and wrongful convictions. Together, these incorporated protections define the constitutional boundary between state power and individual liberty across every police department, prosecutor\'s office, and criminal courthouse in the United States, demonstrating how selective incorporation standardized criminal procedure nationwide. Whether debating digital cell-phone searches under the Fourth Amendment (*Riley v. California*), juvenile sentencing under the Eighth Amendment, or state gun-licensing laws after *McDonald* and *Bruen*, courts continually weigh individual constitutional guarantees against community safety. Ultimately, *Gideon*, *Mapp*, *Miranda*, and *McDonald* illustrate how the Fourteenth Amendment transformed the Bill of Rights from a purely federal shield into a daily constitutional baseline governing local policing, state courts, and municipal regulations nationwide. Across changing eras of crime policy and technology, those procedural and substantive safeguards ensure that neither state legislatures nor local law enforcement may sacrifice fundamental constitutional fairness in the name of administrative convenience or emergency order. By forcing prosecutors to prove guilt within clear constitutional rules and guaranteeing defense counsel to indigent defendants, the justice system seeks both public security and equal dignity under law across every American jurisdiction, continually testing how Fourth, Fifth, Sixth, Eighth, and Second Amendment doctrines adapt to modern policing, digital privacy, and gun-safety legislation. Across every state and municipality, those incorporated protections ensure that criminal investigations, jury trials, and sentencing remain bound by constitutional due process rather than unchecked official discretion.'
        ]
      }
    ),
  ]
);

const ch10 = C(
  'Privacy, Due Process & Evolving Liberties',
  'How have Supreme Court interpretations of privacy and due process evolved over time—and why does overturning precedent spark constitutional debate?',
  R({
    vocabCheck: [
      'due process',
      'right to privacy',
      'Ninth Amendment',
      'Fourteenth Amendment',
      'substantive vs. procedural due process',
      'Griswold v. Connecticut (1965)',
      'Roe v. Wade (1973)',
      'Dobbs v. Jackson Women\'s Health Organization (2022)',
      'overturning precedent (*stare decisis*)',
    ],
    timelineOrder: [
      'Fourteenth Amendment (1868) establishes national Due Process guarantee against states',
      'Griswold v. Connecticut (1965) recognizes unenumerated right to marital privacy',
      'Roe v. Wade (1973) anchors abortion access in Fourteenth Amendment substantive due process',
      'Planned Parenthood v. Casey (1992) reaffirms Roe\'s core holding under undue-burden standard',
      'Dobbs v. Jackson Women\'s Health Organization (2022) overturns Roe and Casey, returning abortion policy to states',
    ],
    visualAnalysis: [
      'Using the Selective Incorporation Bridge diagram, explain how Fourteenth Amendment substantive due process differs from selective incorporation of enumerated Bill of Rights clauses.',
      'Compare the Selective Incorporation Bridge with the Civil Liberties vs. Civil Rights Matrix to show how unenumerated privacy cases sit inside the "Freedoms From Government" tradition.',
    ],
    sourceAnalysis: [
      'Compare the majority opinion in *Dobbs v. Jackson Women\'s Health Organization* (2022) with the joint dissent: how do both sides interpret *stare decisis* and Fourteenth Amendment "liberty"?',
      'Analyze Justice William O. Douglas\'s majority opinion in *Griswold v. Connecticut* (1965): how does he link the Ninth Amendment and Bill of Rights "penumbras" to an implied right to privacy?',
    ],
    checkUnderstanding: [
      'How did *Griswold v. Connecticut* (1965) combine the First, Third, Fourth, Fifth, Ninth, and Fourteenth Amendments to articulate a constitutional right to privacy?',
      'What distinguishes procedural due process from substantive due process in Supreme Court jurisprudence?',
      'Why did *Dobbs* argue that *Roe v. Wade* lacked a basis in constitutional text and history, and how did dissenters warn that *Dobbs* could affect other unenumerated privacy precedents?',
    ],
    discussion: [
      'When should the Supreme Court adhere to *stare decisis* even if a current majority believes a prior constitutional decision was wrongly reasoned?',
      'Should unenumerated privacy rights be decided uniformly by the U.S. Supreme Court or left to individual state legislatures and ballot initiatives?',
    ],
    writingPrompt:
      'AP-Style Argument / SCOTUS Analysis: Evaluate whether unenumerated rights such as privacy should be protected by federal courts through Fourteenth Amendment substantive due process or left to state legislatures and Article V amendments, referencing *Griswold v. Connecticut* (1965), *Roe v. Wade* (1973), and *Dobbs v. Jackson* (2022).',
  }),
  [
    S(
      'Substantive Due Process & Privacy Debates',
      [
        'Substantive due process protects fundamental unenumerated liberties beyond the procedural fairness guaranteed by the Fifth and Fourteenth Amendments.',
        'Griswold v. Connecticut (1965) and Roe v. Wade (1973) built a constitutional right to privacy anchored in the Ninth and Fourteenth Amendments.',
        'Dobbs v. Jackson Women\'s Health Organization (2022) overturned Roe, sparking intense debate over originalism and overturning precedent (stare decisis).',
        'Returning abortion regulation to the states reshaped American federalism across state legislatures, courts, and ballot initiatives.',
      ],
      [
        ['due process', 'Constitutional guarantee that government act fairly through established legal procedures and respect fundamental liberties.'],
        ['right to privacy', 'Implied constitutional protection shielding intimate family, reproductive, and medical decisions from unwarranted state intrusion.'],
        ['Ninth Amendment', 'Amendment stating that enumerating specific rights in the Constitution does not deny or disparage other rights retained by the people.'],
        ['Fourteenth Amendment', '1868 amendment guaranteeing citizenship, due process, and equal protection against state action.'],
        ['substantive vs. procedural due process', 'Procedural due process mandates fair legal steps; substantive due process bars government from infringing fundamental liberties regardless of procedure.'],
        ['Griswold v. Connecticut (1965)', 'Supreme Court ruling striking down a state ban on contraception by recognizing an implied constitutional right to marital privacy.'],
        ['Roe v. Wade (1973)', 'Supreme Court ruling holding that the Fourteenth Amendment right to privacy protects a woman\'s decision to terminate a pregnancy before viability.'],
        ['Dobbs v. Jackson Women\'s Health Organization (2022)', 'Supreme Court ruling overturning Roe v. Wade and Planned Parenthood v. Casey, returning abortion regulation to state legislatures and voters.'],
        ['overturning precedent (*stare decisis*)', 'Rare judicial act of reversing a prior Supreme Court ruling rather than adhering to settled precedent.'],
      ],
      [],
      [
        P(
          'Unenumerated Substantive Due Process vs. Originalist Text and History',
          'Comparing Viewpoints',
          'Compare *Griswold*/*Roe* substantive due process reasoning with the originalist text-and-history framework in *Dobbs v. Jackson* (2022).'
        ),
      ],
      {
        paragraphs: [
          '## Substantive vs. Procedural Due Process',
          'While the Bill of Rights lists specific protections, the Fifth and **Fourteenth Amendments** contain a broader command: government may not deprive any person of "life, liberty, or property, without **due process** of law." Constitutional doctrine divides this clause into **substantive vs. procedural due process**. Procedural due process governs *how* the state acts—requiring timely notice, formal hearings, and neutral tribunals—whereas substantive due process asks *what* the state may regulate, shielding fundamental personal liberties from outright prohibition even when legislatures follow proper democratic procedures.',
          '## Griswold, the Ninth Amendment, and Roe v. Wade',
          'The modern **right to privacy** emerged in *Griswold v. Connecticut* (1965), when the Supreme Court struck down an 1879 state law criminalizing birth control for married couples. Justice William O. Douglas argued that specific guarantees in the First, Third, Fourth, and Fifth Amendments create "penumbras" and zones of privacy, reinforced by the **Ninth Amendment**\'s rule that listing certain rights does not erase others retained by the people. In *Roe v. Wade* (1973), the Court anchored privacy directly in Fourteenth Amendment substantive due process, holding that the liberty clause protected abortion access prior to fetal viability while balancing state interests in maternal health and potential prenatal life.',
          '## Dobbs and the Clash Over Precedent',
          'For nearly fifty years—including *Planned Parenthood v. Casey* (1992), which replaced *Roe*\'s trimester framework with an "undue burden" standard—justices debated whether *Roe* rested on solid constitutional footing. In *Dobbs v. Jackson Women\'s Health Organization* (2022), a 6–3 Court upheld Mississippi\'s fifteen-week abortion ban and voted 5–4 on the broader question of **overturning precedent (*stare decisis*)**, reversing *Roe* and *Casey*. Writing for the majority, Justice Samuel Alito argued that unenumerated rights qualify under the Fourteenth Amendment only if they are "deeply rooted in this Nation\'s history and tradition," concluding that abortion lacked such historical grounding and belonged to state voters and legislatures.',
          '> **Competing Viewpoints.** Defenders of substantive due process—echoing the joint dissent by Justices Breyer, Sotomayor, and Kagan in *Dobbs*—warned that overturning fifty years of settled precedent undermined judicial legitimacy, disrupted reliance interests, and jeopardized other privacy rulings involving contraception (*Griswold*), same-sex intimacy (*Lawrence v. Texas*), and marriage (*Obergefell*). Conversely, originalist defenders of *Dobbs* maintained that *stare decisis* is not an "inexorable command" when a precedent is "egregiously wrong," comparing the reversal to *Brown* overturning *Plessy* and noting the internal debate between Justice Clarence Thomas\'s call to reconsider substantive due process broadly and Justice Brett Kavanaugh\'s assurance that *Dobbs* left other privacy precedents intact.',
          '## Federalism and Post-Dobbs Governance',
          'By returning abortion policy to the states, *Dobbs* triggered immediate divergence across American federalism: more than a dozen states enacted near-total bans, others codified statutory or constitutional abortion protections via state supreme courts and voter-approved ballot initiatives, and federal disputes shifted toward interstate medication access, shield laws, and emergency-care statutes. The controversy demonstrates how deeply constitutional methodology—originalism versus living constitutionalism—shapes both individual autonomy and democratic self-governance in modern America. Furthermore, the clash between *Griswold*, *Roe*, *Casey*, and *Dobbs* highlights the fragile institutional role of *stare decisis* when the Supreme Court\'s composition changes over decades. Whether future disputes center on contraception, interstate travel, medical privacy, or family rights, the Ninth and Fourteenth Amendments remain the primary battleground over unenumerated liberties in American constitutional law, testing how unelected judges balance settled reliance interests against competing readings of constitutional text and historical tradition across every generation, while voters and state legislatures simultaneously assert competing visions of personal autonomy and state authority in federalist governance, keeping constitutional interpretation at the center of national politics and judicial confirmation battles. Ultimately, the tension between substantive due process and originalism asks whether unelected judges or elected state majorities should define the outer boundaries of personal liberty when the constitutional text is silent.'
        ]
      }
    ),
  ]
);

const ch11 = C(
  'Civil Rights & Equal Protection Under the Law',
  'How did social movements and federal action transform the Fourteenth Amendment\'s Equal Protection Clause into a tool for civil rights?',
  R({
    vocabCheck: [
      'civil rights',
      'Equal Protection Clause',
      'separate but equal (*Plessy v. Ferguson*)',
      'Brown v. Board of Education (1954)',
      'Civil Rights Act of 1964',
      'Voting Rights Act of 1965',
      'Title IX (1972)',
      'Americans with Disabilities Act (ADA, 1990)',
      'Letter from Birmingham Jail',
      'de jure vs. de facto segregation',
      'strict scrutiny',
      'Students for Fair Admissions v. Harvard (2023)',
      'Obergefell v. Hodges (2015)',
    ],
    timelineOrder: [
      'Plessy v. Ferguson (1896) upholds de jure "separate but equal" segregation',
      'Brown v. Board of Education (1954) overturns school segregation under Equal Protection',
      'Letter from Birmingham Jail (1963), Civil Rights Act (1964) & Voting Rights Act (1965) dismantle Jim Crow',
      'Obergefell v. Hodges (2015) guarantees nationwide marriage equality under 14th Amendment',
      'Students for Fair Admissions v. Harvard (2023) strikes down race-conscious college admissions',
    ],
    visualAnalysis: [
      'Using the Civil Liberties vs. Civil Rights Matrix, explain how Fourteenth Amendment Equal Protection rulings (*Brown*, *Obergefell*, *SFFA*) differ from Fourteenth Amendment Due Process incorporation cases.',
      'Using the Civil Liberties vs. Civil Rights Matrix, explain why federal statutes such as the Civil Rights Act of 1964, Title IX, and the ADA are grouped under Equal Protection rather than Bill of Rights liberties.',
    ],
    sourceAnalysis: [
      'Analyze Martin Luther King Jr.\'s *Letter from Birmingham Jail* (1963): how does King connect constitutional principles, natural law, and nonviolent direct action to refute calls for "gradualism"?',
      'Compare the majority and dissenting opinions in *Students for Fair Admissions v. Harvard* (2023) on what the Equal Protection Clause requires in university admissions.',
    ],
    checkUnderstanding: [
      'How did *Brown v. Board of Education* (1954) and federal statutes overcome state resistance to desegregation, and why did *de facto* segregation persist?',
      'How did grassroots social movements prompt congressional action on the Civil Rights Act of 1964, Voting Rights Act of 1965, Title IX, and the ADA?',
      'How do courts apply strict scrutiny versus rational basis review in Equal Protection cases?',
      'How do *Obergefell v. Hodges* (2015) and *Students for Fair Admissions v. Harvard* (2023) illustrate the tension between minority rights and majority rule?',
    ],
    discussion: [
      'Why is *de facto* segregation harder for courts and Congress to remedy than *de jure* segregation?',
      'Should the Fourteenth Amendment\'s Equal Protection Clause be read as requiring strict colorblindness or permitting narrowly tailored race-conscious remedies?',
    ],
    writingPrompt:
      'AP-Style Argument / SCOTUS FRQ: Develop an argument evaluating whether Supreme Court rulings or grassroots social movements paired with congressional statutes have been more decisive in advancing Equal Protection since 1954, using *Brown v. Board of Education* (1954), *Letter from Birmingham Jail* (1963), the Civil Rights Act of 1964, and *Students for Fair Admissions* (2023).',
  }),
  [
    S(
      'Equal Protection, Brown v. Board & Social Movements',
      [
        'Brown v. Board of Education (1954) dismantled de jure "separate but equal" school segregation under the Fourteenth Amendment Equal Protection Clause.',
        'Social movements prompting federal action—exemplified by King\'s Letter from Birmingham Jail—drove the Civil Rights Act of 1964 and Voting Rights Act of 1965.',
        'Title IX (1972) and the ADA (1990) broadened civil rights, though de facto segregation rooted in housing and wealth persisted.',
        'Cross-district busing limits and structural housing patterns made de facto segregation far harder for federal courts to remedy than de jure statutes.',
      ],
      [
        ['civil rights', 'Protections guaranteeing equal treatment under the law and freedom from discrimination by government or public institutions.'],
        ['Equal Protection Clause', 'Fourteenth Amendment rule forbidding states from denying any person equal protection of the laws.'],
        ['Brown v. Board of Education (1954)', 'Landmark unanimous Supreme Court ruling declaring de jure racial segregation in public schools unconstitutional.'],
        ['Civil Rights Act of 1964', 'Federal statute banning segregation in public accommodations and discrimination in employment and federally funded programs.'],
        ['Voting Rights Act of 1965', 'Federal statute outlawing literacy tests and authorizing federal oversight to enforce Fifteenth Amendment voting rights.'],
        ['separate but equal', 'Doctrine from Plessy v. Ferguson (1896) allowing racial segregation so long as facilities were ostensibly equal.'],
        ['Title IX (1972)', 'Federal law prohibiting sex-based discrimination in any education program or activity receiving federal financial assistance.'],
        ['Americans with Disabilities Act (ADA, 1990)', 'Federal civil-rights statute barring disability discrimination and requiring reasonable accommodations in public life and employment.'],
        ['*Letter from Birmingham Jail*', '1963 open letter by Dr. Martin Luther King Jr. defending nonviolent civil disobedience against unjust laws.'],
        ['*de jure* vs. *de facto* segregation', '*De jure* segregation is mandated by law; *de facto* segregation arises from housing patterns, wealth disparities, or social practices without explicit statutes.'],
        ['social movements prompting federal action', 'Process by which grassroots boycotts, sit-ins, and marches build political pressure forcing Congress and presidents to enact civil-rights laws.'],
      ],
      ['civ-g12-u4-liberties-vs-rights-matrix'],
      [
        P(
          'MLK\'s Case for Direct Action vs. Calls for "Gradualism"',
          'Comparing Viewpoints',
          'Contrast Dr. Martin Luther King Jr.\'s argument in *Letter from Birmingham Jail* (1963) for urgent nonviolent direct action with calls from local white clergy for "gradualism."'
        ),
      ],
      {
        paragraphs: [
          '## From "Separate but Equal" to Brown v. Board',
          'Unlike civil liberties, which restrain government intrusion, **civil rights** enforce the Fourteenth Amendment\'s **Equal Protection Clause**, requiring states to treat citizens equally under law. Serving as the historical bridge from wartime emancipation to permanent constitutional change, Lincoln\'s *Emancipation Proclamation* (1863) paved the way for the **Thirteenth, Fourteenth, and Fifteenth Amendments**, which abolished slavery, mandated equal protection, and protected Black male suffrage before later federal enforcement. Following *Plessy v. Ferguson* (1896), Southern legislatures entrenched **separate but equal** Jim Crow statutes—classic **de jure segregation** mandated by state and local law. Decades of NAACP Legal Defense Fund litigation, beginning with graduate-school cases like *Sweatt v. Painter*, culminated in *Brown v. Board of Education* (1954), where a unanimous Supreme Court held that segregated public schools are "inherently unequal," overturning *Plessy* in education. Yet judicial decree alone could not overcome "massive resistance" across Southern school districts, where governors and local boards defied desegregation orders for more than a decade.',
          '## Social Movements Prompting Federal Action',
          'Bridging the gap between constitutional promise and lived reality required **social movements prompting federal action**. Through the Montgomery Bus Boycott, student lunch-counter sit-ins, Freedom Rides, the 1963 March on Washington, and the Birmingham and Selma campaigns, activists exposed violent enforcement of segregation to national television audiences. In his 1963 ***Letter from Birmingham Jail***, Dr. Martin Luther King Jr. articulated a moral and constitutional defense of nonviolent civil disobedience, drawing on St. Augustine and Thomas Aquinas to distinguish just laws aligned with human dignity from unjust laws degrading personality and urging allies to confront oppression immediately.',
          '> **Competing Viewpoints.** Eight white Alabama clergymen had criticized Birmingham demonstrations as "unwise and untimely," urging **gradualism**—patience, courtroom challenges, and quiet local talks rather than street protests. King countered that African Americans had waited over 340 years for constitutional and God-given rights, arguing that creative nonviolent tension was essential to force negotiation and awaken the nation\'s conscience.',
          '## Legislative Triumphs and Persistent De Facto Inequality',
          'Sustained public pressure pushed Congress and President Lyndon B. Johnson to enact the **Civil Rights Act of 1964**, outlawing segregation in public accommodations and employment under Congress\'s Commerce Clause and Fourteenth Amendment powers, followed by the **Voting Rights Act of 1965**, which banned literacy tests and deployed federal registrars across covered jurisdictions. That legislative model later expanded through **Title IX (1972)**, guaranteeing gender equity in federally funded education and athletics, and the **Americans with Disabilities Act (ADA, 1990)**, mandating accessible public infrastructure and reasonable workplace accommodations.',
          '## Limits of Judicial Remedies',
          'Still, eliminating **de facto segregation**—shaped by historical redlining, neighborhood wealth gaps, and municipal school-district boundaries rather than explicit statutes—proved far harder for courts to remedy. Rulings such as *Milliken v. Bradley* (1974) limited cross-district busing absent proof of intentional suburban discrimination, leaving equal-protection advocates and lawmakers to debate how best to address persistent structural disparities in education and housing. Taken together, the twentieth-century civil-rights movement reveals that constitutional change rarely flows from a single branch alone: *Brown* supplied moral and legal authority, grassroots organizers in Birmingham and Selma mobilized national conscience through *Letter from Birmingham Jail* and peaceful protest, and Congress translated those demands into durable enforcement through the Civil Rights Act of 1964, the Voting Rights Act of 1965, Title IX, and the ADA. That multi-branch partnership—combining Fourteenth Amendment litigation, nonviolent civic mobilization, and federal statutory enforcement—remains the blueprint for modern equal-protection advocacy whenever marginalized groups press federal institutions to close gaps between constitutional ideals and everyday reality across schools, workplaces, and polling places nationwide. At the same time, continuing disputes over school-funding equity, disability accommodations, and voting-access rules show that Equal Protection enforcement remains an unfinished constitutional project across all levels of American government, requiring sustained judicial scrutiny, congressional oversight, and active civic participation from every generation. Across public schools, workplaces, and voting booths, the twentieth-century civil-rights revolution proved that Equal Protection advances fastest when Supreme Court rulings, grassroots protest, and federal legislation reinforce one another.'
        ]
      }
    ),
    S(
      'Affirmative Action & Modern Civil Rights Debates',
      [
        'Courts evaluate Equal Protection claims through tiered scrutiny, applying strict scrutiny to racial classifications and rational basis to ordinary economic rules.',
        'Students for Fair Admissions v. Harvard (2023) ended race-conscious college admissions, deepening debate over Title VII and colorblind Equal Protection.',
        'Obergefell v. Hodges (2015) secured marriage equality nationwide while highlighting ongoing tension between minority rights and majority rule.',
        'Bostock v. Clayton County (2020) extended Title VII workplace protections to LGBTQ+ employees, sparking fresh debates over religious accommodations.',
      ],
      [
        ['affirmative action', 'Policies considering race, ethnicity, or sex in admissions or hiring to remedy underrepresentation and expand opportunity.'],
        ['reverse discrimination', 'Critique arguing that race-conscious preferences unfairly penalize applicants from non-preferred groups under Equal Protection.'],
        ['marriage equality', 'Constitutional recognition that same-sex couples hold the same right to marry as opposite-sex couples.'],
        ['strict scrutiny', 'Most demanding judicial standard, requiring racial classifications to serve a compelling government interest through narrowly tailored means.'],
        ['rational basis', 'Most deferential judicial standard, upholding laws reasonably related to a legitimate government objective.'],
        ['Title VII', 'Provision of the Civil Rights Act of 1964 barring employment discrimination based on race, color, religion, sex, or national origin.'],
        ['*Students for Fair Admissions v. Harvard* (2023)', 'Supreme Court ruling holding that race-conscious college admissions at Harvard and UNC violated the Equal Protection Clause and Title VI.'],
        ['*Obergefell v. Hodges* (2015)', 'Supreme Court ruling holding that state bans on same-sex marriage violate the Fourteenth Amendment Due Process and Equal Protection Clauses.'],
        ['minority rights vs. majority rule', 'Core constitutional tension over when courts must protect minority rights against laws enacted by electoral majorities.'],
      ],
      [],
      [
        P(
          'Race-Conscious Remedies vs. "Colorblind" Equal Protection',
          'Comparing Viewpoints',
          'Compare *Students for Fair Admissions v. Harvard* (2023) majority reasoning requiring colorblind Equal Protection with dissents defending race-conscious diversity policies.'
        ),
      ],
      {
        paragraphs: [
          '## Tiered Scrutiny Under Equal Protection',
          'Because laws routinely classify citizens—by age for driving, or income for taxation—federal courts apply tiered review to Equal Protection challenges. Ordinary economic or age regulations receive **rational basis** review, surviving so long as lawmakers pursue a legitimate goal reasonably. Conversely, government classifications based on race or national origin trigger **strict scrutiny**, requiring officials to prove a compelling interest and narrowly tailored methods, while gender classifications receive intermediate scrutiny, requiring an important government objective substantially related to the classification.',
          '## Affirmative Action, Title VII, and Harvard (2023)',
          'After the 1960s, universities and employers implemented **affirmative action** programs alongside **Title VII** workplace protections to widen access for historically excluded groups. In *Regents of the University of California v. Bakke* (1978) and *Grutter v. Bollinger* (2003), the Supreme Court barred rigid racial quotas while permitting holistic, race-conscious admissions to achieve educational diversity, predicting such preferences would eventually become unnecessary. That forty-five-year compromise ended in ***Students for Fair Admissions v. Harvard* (2023)**, when a 6–3 Court ruled that Harvard\'s and UNC\'s race-conscious admissions lacked measurable endpoints, relied on racial stereotypes, and functioned as zero-sum disadvantages violating the Equal Protection Clause and Title VI.',
          '> **Competing Viewpoints.** Chief Justice John Roberts wrote for the *SFFA* majority that "eliminating racial discrimination means eliminating all of it," arguing that race-conscious preferences foster **reverse discrimination** and violate a colorblind Constitution. Dissenting justices Ketanji Brown Jackson and Sonia Sotomayor countered that ignoring race entrenches centuries of inherited inequality and rolls back *Brown*\'s promise, noting students may still discuss how race shaped their personal character, adversity, and resilience in admissions essays.',
          '## Marriage Equality and Minority Rights vs. Majority Rule',
          'Modern Equal Protection jurisprudence also illustrates the enduring tension of **minority rights vs. majority rule**. In ***Obergefell v. Hodges* (2015)**, a 5–4 Supreme Court struck down state bans on same-sex marriage, securing **marriage equality** nationwide under both the Fourteenth Amendment\'s Due Process and Equal Protection Clauses. Supporters hailed the decision for extending fundamental dignity regardless of state majorities, while dissenters argued that unelected judges had prematurely ended democratic debate inside state legislatures and ballot boxes, echoing earlier debates over *Loving v. Virginia* (1967) and *Romer v. Evans*.',
          '## Contemporary Equal Protection Frontiers',
          'Five years later, *Bostock v. Clayton County* (2020) held that Title VII\'s ban on workplace sex discrimination protects gay and transgender employees. Yet courts and voters continue to clash over Voting Rights Act Section 2 redistricting standards (*Allen v. Milligan*, 2023), socioeconomic college admissions strategies, and how public-accommodation anti-discrimination laws interact with First Amendment speech and religious-liberty claims—keeping the Fourteenth Amendment at the dynamic center of American constitutional law and democratic politics. Across all of these disputes, from *SFFA* to *Obergefell*, the Supreme Court must continually decide when the Equal Protection Clause requires judges to invalidate majority-enacted policies to protect minority rights and when democratic self-government allows elected legislatures to define public policy. Ultimately, the ongoing debate between colorblind constitutionalism, structural equity, and judicial restraint demonstrates that equal protection is never static; it is continuously renegotiated through Supreme Court precedent, federal legislation, state ballot initiatives, and citizen advocacy across every era of American democracy, shaping how universities, employers, and local governments balance individual merit with equal opportunity in a pluralistic society while testing the constitutional limits of majority rule and federal judicial power. Whether future courts emphasize strictly colorblind rules or structural remedies, the Fourteenth Amendment\'s Equal Protection Clause remains the primary legal battleground over what equal citizenship requires in twenty-first-century American democracy, shaping everything from university admissions, Title VII workplace fairness, and state redistricting battles to voting rights and family law across every generation of American constitutional democracy.'
        ]
      }
    ),
  ]
);

export default {
  number: 4,
  title: 'Civil Liberties & Civil Rights',
  period: 'Bill of Rights → Equal Protection',
  chapters: [ch9, ch10, ch11],
};
