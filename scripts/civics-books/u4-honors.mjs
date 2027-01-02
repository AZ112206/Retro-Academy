// u4-honors.mjs — Unit 4: Civil Liberties & Civil Rights [Honors Track]
import { S, C, R, P } from './authoring.mjs';

const ch9 = C(
  'The Bill of Rights & Selective Incorporation',
  'How did the Fourteenth Amendment apply the Bill of Rights to the states, and how do courts balance individual liberties with public safety and order?',
  R({
    vocabCheck: [
      'civil liberties',
      'Bill of Rights',
      'selective incorporation',
      'Establishment Clause',
      'Free Exercise Clause',
      'symbolic speech',
      'clear and present danger',
      'Second Amendment',
      'exclusionary rule',
      'Miranda rights',
    ],
    timelineOrder: [
      'Ratification of the Bill of Rights (1791) limiting federal power',
      'Ratification of the Fourteenth Amendment (1868) adding Due Process Clause',
      'Gitlow v. New York (1925) begins selective incorporation of free speech',
      'Miranda v. Arizona (1966) requires police warnings before custodial interrogation',
    ],
    visualAnalysis: [
      'Using the Selective Incorporation Bridge diagram, explain how the Fourteenth Amendment Due Process Clause extends fundamental Bill of Rights protections to state and local laws.',
    ],
    checkUnderstanding: [
      'Why did selective incorporation occur case by case rather than applying the entire Bill of Rights to the states all at once?',
      'How do courts distinguish protected symbolic speech from expression that poses an imminent threat to public safety?',
      'How do the exclusionary rule and Miranda rights deter police misconduct while prompting debate over criminal-justice effectiveness?',
    ],
    discussion: [
      'Should students in public schools retain the same First Amendment speech protections as adults outside school, or do school officials need wider authority to maintain order?',
      'How should courts balance individual Second Amendment rights with state and local efforts to regulate firearms?',
    ],
    writingPrompt:
      'Write a comparative paragraph explaining how the Supreme Court balances individual civil liberties with public safety in either First Amendment speech cases or Fourth/Fifth Amendment criminal-procedure rulings.',
  }),
  [
    S(
      'Selective Incorporation & First Amendment Freedoms',
      [
        'Selective incorporation uses the Fourteenth Amendment Due Process Clause to apply fundamental Bill of Rights protections to state and local governments.',
        'The First Amendment balances the Establishment Clause and Free Exercise Clause to protect religious neutrality and personal conscience.',
        'Courts protect political and symbolic speech broadly while allowing narrow restrictions when expression creates a clear and present danger or disrupts schools.',
        'Freedom of the press carries a heavy constitutional presumption against prior government restraint even during national-security disputes.',
      ],
      [
        ['civil liberties', 'Personal freedoms protected by the Constitution against unwarranted government interference.'],
        ['Bill of Rights', 'The first ten amendments to the U.S. Constitution, ratified in 1791 to safeguard individual liberties.'],
        ['First Amendment', 'Constitutional amendment protecting freedoms of religion, speech, the press, assembly, and petition.'],
        ['freedom of speech', 'The right to express political, personal, and artistic ideas—including nonverbal protest—without government censorship.'],
        ['freedom of the press', 'The right of journalists and publishers to report news and criticize officials without prior government restraint.'],
        ['Establishment Clause', 'First Amendment rule barring government from establishing, endorsing, or coercing participation in an official religion.'],
        ['Free Exercise Clause', 'First Amendment guarantee protecting citizens\' rights to practice their faith freely unless outweighed by a compelling public interest.'],
        ['selective incorporation', 'Case-by-case Supreme Court doctrine using the Fourteenth Amendment Due Process Clause to apply fundamental Bill of Rights protections to the states.'],
        ['symbolic speech', 'Nonverbal expression—such as wearing protest armbands or burning a flag—protected as speech under the First Amendment.'],
        ['clear and present danger', 'Early Supreme Court standard allowing speech restrictions when expression creates an immediate, serious threat to public safety or national security.'],
      ],
      ['civ-g12-u4-incorporation-bridge', 'civ-g12-u4-first-amendment-clauses'],
      [
        P(
          'Broad First Amendment Protection vs. Public Order Limits',
          'Comparing Viewpoints',
          'Contrast arguments for robust protection of student protest and political dissent with arguments for maintaining order in schools and public spaces.'
        ),
      ],
      {
        paragraphs: [
          '## The Fourteenth Amendment Bridge',
          'When Congress and the states ratified the **Bill of Rights** in 1791, its **civil liberties**—individual freedoms shielded from government intrusion—applied exclusively to the federal government. In *Barron v. Baltimore* (1833), the Supreme Court confirmed that states were not bound by the first ten amendments, leaving state constitutions as the primary check on local officials. That constitutional landscape shifted after the Civil War with the Fourteenth Amendment (1868), whose Due Process Clause barred states from depriving any person of "life, liberty, or property, without due process of law." Beginning with *Gitlow v. New York* (1925), the Court developed **selective incorporation**, applying fundamental Bill of Rights protections to state and local governments one right at a time through landmark cases rather than incorporating all ten amendments at once.',
          '## Religion Clauses and Conscience',
          'At the heart of **First Amendment** incorporation stand two distinct protections for religious liberty. The **Establishment Clause** prohibits government at any level from creating a national church, endorsing religious doctrine, or sponsoring official prayers in public schools, ensuring state neutrality toward religion. Meanwhile, the **Free Exercise Clause** protects individuals\' rights to worship, observe religious practices, and follow conscience-driven commitments, though neutral, generally applicable laws—such as health, safety, or tax regulations—can still bind religious citizens when the government demonstrates a compelling public interest and uses narrowly tailored rules.',
          '## Speech, Press, and Symbolic Expression',
          'Equally vital are **freedom of speech** and **freedom of the press**, which shield political criticism, investigative journalism, and peaceful protest from prior government censorship. The Supreme Court has long recognized **symbolic speech**—such as students wearing black armbands to protest war—as protected expression alongside spoken words, so long as it does not cause substantial disruption. Yet First Amendment rights are not absolute: in wartime, justices once articulated a **clear and present danger** test to restrict speech causing immediate harm, a standard later narrowed to speech inciting imminent lawless action, while true threats, defamation, and obscenity remain unprotected.',
          '> **Competing Viewpoints.** Civil-liberties defenders argue that broad protection for dissent, student protest, and aggressive press reporting prevents government officials from silencing critics under the guise of order. Conversely, school administrators, prosecutors, and local officials contend that communities must retain authority to prevent substantial classroom disruption, true threats, and incitement to violence, especially when public safety and educational order are at stake.',
          'Through selective incorporation, the First Amendment now binds city councils, public school boards, and state legislatures just as firmly as Congress. Every modern dispute over campus speech, social-media regulation, public-school prayer, or religious accommodations tests how courts maintain that delicate balance between personal liberty and public order across a diverse constitutional democracy, reminding citizens that constitutional rights depend on active civic engagement, independent courts, and public respect for minority dissent.'
        ]
      }
    ),
    S(
      'The Second Amendment & Rights of the Accused',
      [
        'Supreme Court rulings incorporated the Second Amendment to the states while sparking ongoing debate over permissible firearm regulations.',
        'The Fourth Amendment\'s probable cause requirement and exclusionary rule deter unconstitutional police searches.',
        'The Fifth, Sixth, and Eighth Amendments safeguard Miranda rights, legal counsel, fair jury trials, and proportional punishment.',
        'Criminal-procedure protections balance effective law enforcement with safeguards against coerced confessions and wrongful convictions.',
      ],
      [
        ['Second Amendment', 'Constitutional amendment protecting the right to keep and bear arms, incorporated to the states in McDonald v. Chicago (2010).'],
        ['Fourth Amendment', 'Amendment protecting people against unreasonable searches and seizures without a warrant or probable cause.'],
        ['Fifth Amendment', 'Amendment protecting against compelled self-incrimination, double jeopardy, and deprivation of liberty without due process.'],
        ['Sixth Amendment', 'Amendment guaranteeing a speedy, public jury trial and the assistance of legal counsel in criminal prosecutions.'],
        ['Eighth Amendment', 'Amendment banning excessive bail, excessive fines, and cruel and unusual punishments.'],
        ['exclusionary rule', 'Judicial rule barring prosecutors from using evidence obtained through an unconstitutional police search or seizure.'],
        ['Miranda rights', 'Warnings police must give suspects in custody—informing them of the right to silence and an attorney—before interrogation.'],
        ['probable cause', 'Reasonable, fact-based grounds required for police to obtain a search warrant or make a lawful arrest.'],
      ],
      ['civ-g12-u4-accused-rights-timeline'],
      [
        P(
          'Individual Right to Bear Arms vs. Local Firearm Regulation',
          'Comparing Viewpoints',
          'Contrast arguments defending individual firearm ownership under the Second Amendment with arguments supporting state and local gun-safety laws.'
        ),
      ],
      {
        paragraphs: [
          '## The Second Amendment and Public Safety',
          'Civil liberties also govern personal security and the criminal-justice system. The **Second Amendment** protects the right to keep and bear arms, which the Supreme Court confirmed as an individual right for self-defense in *District of Columbia v. Heller* (2008) and incorporated against state and local governments in *McDonald v. Chicago* (2010). That ruling invalidated sweeping municipal handgun bans while leaving open fierce constitutional disputes over what restrictions states may still enact to protect communities.',
          '> **Competing Viewpoints.** Gun-rights advocates argue that the Second Amendment protects a fundamental right to self-defense that cities and states cannot regulate away through restrictive permitting, magazine limits, or bans on common firearms. Gun-safety advocates counter that rising gun violence justifies state background checks, red-flag laws, waiting periods, and sensitive-place restrictions consistent with historical firearm regulations and public-safety needs.',
          '## Searches, Seizures, and Interrogation',
          'When police investigate suspected crimes, the **Fourth Amendment** protects residents from unreasonable searches and seizures by requiring warrants supported by **probable cause**—specific, objective facts suggesting a crime occurred—unless a recognized exception such as exigent circumstances, consent, or plain view applies. To enforce that rule, courts apply the **exclusionary rule**, barring illegally seized evidence from criminal trials so officers have a strong incentive to respect constitutional boundaries. Once police take a suspect into custody, the **Fifth Amendment** prohibits compelled self-incrimination and double jeopardy, requiring officers to recite **Miranda rights** informing suspects of their right to remain silent and speak with a lawyer before interrogation begins.',
          '## Counsel, Jury Trials, and Punishment',
          'During formal prosecution, the **Sixth Amendment** guarantees a speedy, public trial by an impartial jury, the right to confront adverse witnesses, and the assistance of defense counsel—meaning states must provide public defenders to felony defendants who cannot afford an attorney. Finally, the **Eighth Amendment** prohibits excessive bail, excessive fines, and cruel and unusual punishments, guiding modern Supreme Court debates over juvenile sentencing, solitary confinement, and capital punishment.',
          'Every criminal investigation and trial tests the tension between empowering police to solve crimes and protecting citizens from state abuse. Critics worry that strict exclusionary or Miranda rules can suppress reliable evidence and free guilty defendants, whereas defenders insist procedural safeguards deter unlawful stops, prevent coerced confessions, and guard against wrongful convictions. By enforcing constitutional rules from arrest through sentencing, the Fourth through Eighth Amendments ensure due process applies equally to every person accused of a crime. Whether courts evaluate digital smartphone searches, juvenile sentencing limits, or state firearm regulations, the Bill of Rights remains the primary constitutional check on law-enforcement power across every state and municipality in the country, balancing individual liberty with public safety in every courtroom, police precinct, and neighborhood across the nation.'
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
      'Griswold v. Connecticut',
      'stare decisis',
    ],
    timelineOrder: [
      'Fourteenth Amendment (1868) establishes national Due Process guarantee against states',
      'Griswold v. Connecticut (1965) recognizes marital right to privacy',
      'Roe v. Wade (1973) extends privacy doctrine to abortion access nationwide',
      'Dobbs v. Jackson Women\'s Health Organization (2022) overturns Roe and returns abortion to states',
    ],
    visualAnalysis: [
      'Explain how the Selective Incorporation Bridge in Unit 4 connects Fourteenth Amendment substantive due process to unenumerated privacy rights.',
    ],
    checkUnderstanding: [
      'How does substantive due process differ from procedural due process?',
      'How did Griswold v. Connecticut (1965) and the Ninth Amendment lay the groundwork for a constitutional right to privacy?',
      'Why did overturning Roe v. Wade in Dobbs v. Jackson (2022) ignite debate over stare decisis and judicial legitimacy?',
    ],
    discussion: [
      'When the Constitution does not explicitly mention a right such as privacy, should Supreme Court justices protect it under due process or leave it to state voters and legislatures?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting substantive due process reasoning in Griswold/Roe with the originalist text-and-history reasoning in Dobbs.',
  }),
  [
    S(
      'Substantive Due Process & Privacy Debates',
      [
        'Courts distinguish procedural due process (fair legal steps) from substantive due process (protecting fundamental liberties from government bans).',
        'In Griswold v. Connecticut (1965), the Supreme Court drew on the Ninth and Fourteenth Amendments to recognize an implied right to privacy.',
        'Overturning Roe v. Wade in 2022 sharpened national debate over originalism, unenumerated rights, and stare decisis.',
        'Returning abortion policy to the states produced sharply divergent state laws, court rulings, and ballot initiatives nationwide.',
      ],
      [
        ['due process', 'Constitutional guarantee that government act fairly through established legal procedures and respect fundamental liberties.'],
        ['right to privacy', 'Implied constitutional protection shielding personal family, medical, and intimate decisions from unwarranted government intrusion.'],
        ['Ninth Amendment', 'Amendment stating that listing specific rights in the Constitution does not deny other unenumerated rights retained by the people.'],
        ['Fourteenth Amendment', '1868 amendment guaranteeing citizenship, due process, and equal protection against state action.'],
        ['substantive vs. procedural due process', 'Procedural due process requires fair legal steps; substantive due process protects fundamental liberties from government infringement regardless of procedure.'],
        ['Griswold v. Connecticut', '1965 Supreme Court ruling striking down a state ban on contraception by recognizing an implied constitutional right to marital privacy.'],
      ],
      [],
      [
        P(
          'Unenumerated Privacy Rights vs. Originalist Text and History',
          'Comparing Viewpoints',
          'Contrast arguments defending substantive due process privacy protections with originalist arguments that unstated rights belong to voters and state legislatures.'
        ),
      ],
      {
        paragraphs: [
          '## Procedural vs. Substantive Due Process',
          'Both the Fifth and **Fourteenth Amendments** forbid government from depriving any person of "life, liberty, or property, without **due process** of law." Legal scholars divide that guarantee into **substantive vs. procedural due process**. Procedural due process ensures fair methods—such as timely notice, formal hearings, and impartial judges—before the state takes away freedom or property. Substantive due process goes further, asking whether certain personal liberties are so fundamental that no government may ban them at all, even through fair legislative procedures and democratic majorities.',
          '## Griswold, the Ninth Amendment, and Privacy',
          'Although the word "privacy" never appears in the Constitution, the Supreme Court recognized an implied **right to privacy** in *Griswold v. Connecticut* (1965), striking down an 1879 state law that criminalized contraception for married couples. Writing for the majority, justices argued that specific Bill of Rights guarantees in the First, Third, Fourth, and Fifth Amendments cast "zones of privacy," reinforced by the **Ninth Amendment**\'s promise that listing certain rights does not deny others retained by the people. Eight years later, in *Roe v. Wade* (1973), the Court extended privacy under Fourteenth Amendment substantive due process to protect abortion access nationwide, later refining that standard in *Planned Parenthood v. Casey* (1992).',
          '> **Competing Viewpoints.** Defenders of substantive due process argue that constitutional liberty must safeguard bodily autonomy, contraception, marriage, and family decisions even when nineteenth-century framers did not name them explicitly. Originalist critics counter that unelected judges exceed their Article III role when they recognize unenumerated rights not deeply rooted in constitutional text or history, arguing instead that contested moral questions belong to voters and elected state legislatures.',
          '## Overturning Precedent and Federalism Impact',
          'That decades-long clash culminated in *Dobbs v. Jackson Women\'s Health Organization* (2022), when a Supreme Court majority upheld Mississippi\'s fifteen-week restriction and overturned *Roe*, holding that the Constitution neither mentions abortion nor roots it deeply in American legal history. Dissenters warned that abandoning nearly fifty years of precedent undermined *stare decisis* and threatened other privacy rulings on contraception and marriage, whereas the majority compared the correction to overturning *Plessy v. Ferguson* and returned abortion regulation to state legislatures, state courts, and ballot initiatives nationwide, producing sharply divergent laws across states. As some states enacted strict bans and others enshrined reproductive protections in state constitutions, the post-*Dobbs* landscape demonstrated how shifting judicial philosophies—living constitutionalism versus originalism—directly reshape both individual liberty and the balance of federalism between national courts and state voters. Meanwhile, ongoing debates over interstate travel, medication access, and constitutional amendments show that unenumerated privacy rights remain one of the most fiercely contested questions in modern American law, shaping elections, state courts, and federal legislation across the country, while prompting citizens to ask whether fundamental personal freedoms should depend on state boundaries or uniform national constitutional guarantees.'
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
      'separate but equal',
      'Brown v. Board of Education',
      'Civil Rights Act of 1964',
      'Voting Rights Act of 1965',
      'Title IX (1972)',
      'Americans with Disabilities Act (ADA, 1990)',
      'strict scrutiny',
      'rational basis',
    ],
    timelineOrder: [
      'Plessy v. Ferguson (1896) upholds "separate but equal" segregation',
      'Brown v. Board of Education (1954) overturns school segregation under Equal Protection',
      'Civil Rights Act (1964) & Voting Rights Act (1965) outlaw discrimination and protect ballots',
      'Obergefell v. Hodges (2015) & Students for Fair Admissions (2023) reshape modern Equal Protection',
    ],
    visualAnalysis: [
      'Using the Civil Liberties vs. Civil Rights Matrix, explain how Fourteenth Amendment Equal Protection cases differ from Bill of Rights civil-liberties claims.',
    ],
    checkUnderstanding: [
      'How did Brown v. Board of Education (1954) dismantle the "separate but equal" doctrine established in Plessy v. Ferguson (1896)?',
      'How did Title IX (1972) and the Americans with Disabilities Act (1990) extend civil-rights protections beyond race?',
      'Why do courts apply strict scrutiny to racial classifications while using rational basis review for most economic regulations?',
    ],
    discussion: [
      'Why did grassroots activism like sit-ins, boycotts, and marches remain necessary even after the Supreme Court decided Brown v. Board of Education?',
      'Should the Equal Protection Clause permit race-conscious policies to remedy historic inequality, or require strictly colorblind government action?',
    ],
    writingPrompt:
      'Write a comparative paragraph evaluating how both Supreme Court litigation and congressional legislation worked together to expand civil rights between 1954 and 1990.',
  }),
  [
    S(
      'Equal Protection, Brown v. Board & Social Movements',
      [
        'Civil rights require government to provide equal protection under the Fourteenth Amendment rather than enforcing "separate but equal" segregation.',
        'Brown v. Board of Education (1954) struck down school segregation, while grassroots protests drove the Civil Rights Act of 1964 and Voting Rights Act of 1965.',
        'Grassroots nonviolent direct action proved essential for overcoming state resistance and turning judicial rulings into enforceable federal law.',
        'Later federal statutes—including Title IX (1972) and the Americans with Disabilities Act (1990)—extended civil-rights protections to gender and disability.',
      ],
      [
        ['civil rights', 'Protections guaranteeing equal treatment under the law and freedom from discrimination by government or public institutions.'],
        ['Equal Protection Clause', 'Fourteenth Amendment rule forbidding states from denying any person equal protection of the laws.'],
        ['Brown v. Board of Education', 'Landmark 1954 Supreme Court ruling declaring racial segregation in public schools unconstitutional.'],
        ['Civil Rights Act of 1964', 'Federal law outlawing segregation in public accommodations and banning workplace discrimination based on race, color, religion, sex, or national origin.'],
        ['Voting Rights Act of 1965', 'Landmark federal law banning literacy tests and empowering federal oversight to protect minority voting rights.'],
        ['separate but equal', 'Legal doctrine from Plessy v. Ferguson (1896) permitting racial segregation so long as facilities were claimed to be equal.'],
        ['Title IX (1972)', 'Federal law prohibiting sex-based discrimination in any education program or activity receiving federal financial assistance.'],
        ['Americans with Disabilities Act (ADA, 1990)', 'Federal civil-rights law banning disability discrimination and requiring reasonable accommodations in employment and public spaces.'],
      ],
      ['civ-g12-u4-liberties-vs-rights-matrix'],
      [
        P(
          'MLK\'s Case for Direct Action vs. Calls for "Gradualism"',
          'Comparing Viewpoints',
          'Contrast Dr. Martin Luther King Jr.\'s moral argument for urgent nonviolent direct action with calls from local critics for slower "gradualism."'
        ),
      ],
      {
        paragraphs: [
          '## Equal Protection and the End of "Separate but Equal"',
          'Whereas civil liberties restrain government intrusion, **civil rights** compel the government to treat all groups equally under the Fourteenth Amendment\'s **Equal Protection Clause**. Building on the *Emancipation Proclamation* (1863) as the historical bridge from wartime emancipation to permanent constitutional reform, the **Thirteenth, Fourteenth, and Fifteenth Amendments** abolished slavery, established birthright citizenship and equal protection, and barred racial voting discrimination. Yet for nearly sixty years after *Plessy v. Ferguson* (1896), Southern states enforced racial segregation under the **separate but equal** doctrine, claiming segregated trains, schools, and public facilities satisfied constitutional equality. In reality, Black schools and public institutions were systematically underfunded, while Black citizens faced disenfranchisement through poll taxes, literacy tests, white primaries, and violent intimidation across state and local governments.',
          '## Brown v. Board and Grassroots Mobilization',
          'In *Brown v. Board of Education* (1954), NAACP Legal Defense Fund attorneys led by Thurgood Marshall persuaded a unanimous Supreme Court that segregated public schools are "inherently unequal" and violate the Equal Protection Clause. Yet massive resistance across several Southern states—including closing public schools and defying federal court orders—slowed integration for over a decade. Grassroots activism, including the Montgomery Bus Boycott, student sit-ins, Freedom Rides, the 1963 March on Washington, and the 1965 Selma-to-Montgomery marches, proved essential to turning judicial principle into enforceable national law.',
          '> **Competing Viewpoints.** In his *Letter from Birmingham Jail* (1963), Dr. Martin Luther King Jr. argued that nonviolent direct action was urgent because "justice too long delayed is justice denied," insisting citizens have a moral duty to disobey unjust segregation laws peacefully and accept legal consequences. Conversely, eight white Alabama clergymen urged "gradualism," arguing that street protests provoked disorder and that change should come slowly through local negotiations and courtrooms.',
          '## Landmark Civil Rights Statutes',
          'Televised images of peaceful marchers met with police dogs, firehoses, and state-trooper batons shifted national public opinion and spurred Congress to act. The **Civil Rights Act of 1964** outlawed segregation in public accommodations and barred workplace discrimination, while the **Voting Rights Act of 1965** eliminated literacy tests and authorized federal oversight of voter registration, dramatically expanding Black political participation. That civil-rights framework later expanded through **Title IX (1972)**, which barred sex discrimination in federally funded schools and athletics, and the **Americans with Disabilities Act (ADA, 1990)**, requiring accessible public buildings and reasonable workplace accommodations nationwide. Together, judicial rulings like *Brown*, grassroots organizing, and landmark congressional statutes dismantled legal segregation, proving that transforming constitutional ideals into lived reality requires persistent civic pressure across all three branches of government. Even after explicit Jim Crow statutes fell, advocates continued challenging unequal school funding, housing segregation, and barriers to ballot access in courts and state legislatures nationwide, demonstrating that civil-rights enforcement requires ongoing vigilance across generations and continuous dialogue between courts, Congress, and organized citizens. Whether addressing school disparities, disability access, or voting laws, the Fourteenth Amendment\'s Equal Protection Clause remains the central constitutional anchor for expanding democratic inclusion across the United States.'
        ]
      }
    ),
    S(
      'Affirmative Action & Modern Civil Rights Debates',
      [
        'Courts evaluate Equal Protection claims using tiered standards of review, from rational basis up to strict scrutiny for racial classifications.',
        'Affirmative action and Title VII workplace rules sparked competing arguments over remedying historic inequality versus colorblind fairness.',
        'Supreme Court rulings on marriage equality (2015) and college admissions (2023) show how Equal Protection jurisprudence continues to evolve.',
        'Title VII workplace protections were extended to LGBTQ+ employees in Bostock v. Clayton County (2020), sparking ongoing accommodation debates.',
      ],
      [
        ['affirmative action', 'Policies considering race, ethnicity, or sex in admissions or hiring to expand opportunity for underrepresented groups.'],
        ['reverse discrimination', 'Critique arguing that race-conscious preferences unfairly disadvantage applicants from majority or non-preferred groups.'],
        ['marriage equality', 'Legal recognition that same-sex couples have the same constitutional right to marry as opposite-sex couples.'],
        ['strict scrutiny', 'Highest judicial standard of review, requiring government racial classifications to serve a compelling interest and be narrowly tailored.'],
        ['rational basis', 'Most deferential judicial standard, upholding laws so long as they are reasonably related to a legitimate government interest.'],
        ['Title VII', 'Provision of the Civil Rights Act of 1964 prohibiting employment discrimination based on race, color, religion, sex, or national origin.'],
      ],
      [],
      [
        P(
          'Race-Conscious Remedies vs. "Colorblind" Equal Protection',
          'Comparing Viewpoints',
          'Contrast arguments supporting race-conscious admissions to remedy historic inequality with arguments for strict "colorblind" Equal Protection.'
        ),
      ],
      {
        paragraphs: [
          '## Tiers of Judicial Scrutiny',
          'Not every legal distinction violates the Equal Protection Clause: governments routinely set minimum driving ages, professional licensing rules, or income-tax brackets. To decide when distinctions are constitutional, federal courts apply tiered standards of review. Most economic or age-based rules face **rational basis** review, meaning judges uphold them if they relate reasonably to a legitimate public goal. By contrast, laws classifying people by race or national origin trigger **strict scrutiny**, the toughest test, requiring government to prove a compelling interest and use the narrowest possible means, while sex-based classifications face intermediate scrutiny.',
          '## Affirmative Action and Title VII',
          'Debates over strict scrutiny intensified around **affirmative action** in college admissions and **Title VII** workplace anti-discrimination law. After the 1960s, universities and employers adopted race-conscious policies to widen access for groups historically excluded from higher education and leadership roles. In *Regents of the University of California v. Bakke* (1978) and *Grutter v. Bollinger* (2003), the Supreme Court barred rigid racial quotas while allowing race as one holistic "plus factor" among many to promote campus diversity—a compromise that remained fiercely contested for decades.',
          '> **Competing Viewpoints.** Supporters of race-conscious policies argue that considering race alongside merit helps remedy persistent gaps in schooling, housing, and opportunity while strengthening diverse leadership across professions. Critics contend that racial preferences amount to **reverse discrimination**, arguing that the Equal Protection Clause demands a strictly "colorblind" standard judging applicants solely as individuals. In *Students for Fair Admissions v. Harvard* (2023), the Court struck down race-conscious admissions at Harvard and UNC, holding they failed strict scrutiny and lacked clear endpoints.',
          '## Marriage Equality and Ongoing Debates',
          'Modern civil-rights law has also reshaped **marriage equality** and LGBTQ+ protections. In *Obergefell v. Hodges* (2015), the Supreme Court held that state bans on same-sex marriage violated both the Due Process and Equal Protection Clauses, securing marriage rights nationwide; five years later, in *Bostock v. Clayton County* (2020), the Court ruled that Title VII\'s ban on sex discrimination protects LGBTQ+ workers. Yet debates continue over balancing anti-discrimination laws with religious-liberty claims, voting-access rules, and socioeconomic admissions strategies across American courts, state legislatures, and campuses. Across every generation, the Equal Protection Clause forces Americans to weigh competing visions of fairness—asking when government must treat every individual identically and when targeted remedies remain necessary to overcome enduring structural barriers. Ultimately, these disputes illustrate how constitutional equality evolves through both Supreme Court interpretation and democratic debate among voters, civil-rights organizations, and elected lawmakers nationwide, testing how a diverse republic balances individual merit, minority rights, and majority rule across every generation. From university admissions and workplace anti-discrimination rules to voting districts and marriage laws, modern civil-rights litigation continually tests how broadly courts should apply Equal Protection guarantees.'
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
