// u4-standard.mjs — Unit 4: Civil Liberties & Civil Rights [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch9 = C(
  'The Bill of Rights & Selective Incorporation',
  'How did the Fourteenth Amendment apply the Bill of Rights to the states, and how do courts balance individual liberties with public safety and order?',
  R({
    vocabCheck: [
      'civil liberties',
      'Bill of Rights',
      'Establishment Clause',
      'Free Exercise Clause',
      'Second Amendment',
      'Fourth Amendment',
      'Fifth Amendment',
      'Sixth Amendment',
    ],
    checkUnderstanding: [
      'How does the First Amendment protect both religious freedom and political expression while allowing narrow limits for public safety?',
      'What protections do the Fourth, Fifth, Sixth, and Eighth Amendments guarantee to people accused of crimes?',
      'Why do debates over the Second Amendment often focus on balancing individual gun rights with public safety?',
    ],
    discussion: [
      'Where should courts draw the line between protecting free expression and maintaining order in public schools or communities?',
    ],
  }),
  [
    S(
      'Selective Incorporation & First Amendment Freedoms',
      [
        'Civil liberties under the Bill of Rights protect individuals from unfair government interference in speech, press, religion, and protest.',
        'The First Amendment separates church and state via the Establishment Clause while protecting religious practice under the Free Exercise Clause.',
        'Over time, Supreme Court rulings applied core First Amendment protections to state and local governments as well as Congress.',
      ],
      [
        ['civil liberties', 'Personal freedoms protected by the Constitution against unwarranted government interference.'],
        ['Bill of Rights', 'The first ten amendments to the U.S. Constitution, ratified in 1791 to safeguard individual liberties.'],
        ['First Amendment', 'Constitutional amendment protecting freedoms of religion, speech, the press, assembly, and petition.'],
        ['freedom of speech', 'The right to express political, personal, and artistic ideas without government censorship.'],
        ['freedom of the press', 'The right of journalists and publishers to report news and criticize officials without prior government restraint.'],
        ['Establishment Clause', 'First Amendment rule barring the government from creating or endorsing an official religion.'],
        ['Free Exercise Clause', 'First Amendment guarantee protecting citizens\' rights to practice their faith freely.'],
      ],
      ['civ-g12-u4-incorporation-bridge', 'civ-g12-u4-first-amendment-clauses'],
      [
        P(
          'Broad First Amendment Protection vs. Public Order Limits',
          'Comparing Viewpoints',
          'Compare arguments for wide protection of political dissent and student expression with arguments for maintaining order in schools and public spaces.'
        ),
      ],
      {
        paragraphs: [
          'When the **Bill of Rights** was ratified in 1791, its guarantees—known as **civil liberties**, or personal freedoms protected against government interference—originally restricted only the federal Congress. Over the twentieth century, however, the Supreme Court used the Fourteenth Amendment to apply most of these protections to state and local governments as well. At the center of those liberties stands the **First Amendment**, which safeguards conscience, belief, and public debate so citizens can challenge leaders and share ideas in a self-governing republic.',
          'On religion, the First Amendment pairs two distinct protections. The **Establishment Clause** bars federal, state, and local governments from establishing an official religion or favoring one faith over another, such as by mandating official prayers in public schools. Alongside it, the **Free Exercise Clause** protects individuals\' rights to worship, observe religious holidays, and live according to their beliefs unless the government demonstrates an urgent public reason to regulate specific conduct.',
          'The First Amendment also protects **freedom of speech** and **freedom of the press**. These clauses shield political criticism, peaceful protest, and investigative journalism from government censorship. In competing viewpoints, civil-liberties advocates argue that broad speech protections allow citizens to expose corruption and dissent peacefully, whereas school officials and local authorities warn that unlimited expression can disrupt classrooms or threaten public safety. Courts therefore permit narrow, content-neutral rules on the time, place, and manner of demonstrations while blocking direct censorship.',
          'Together, First Amendment protections form the foundation of democratic participation in everyday American life. Whether voters organize neighborhood petitions, journalists publish leaked government records, or students debate controversial issues, courts continuously weigh individual expression against community order to keep constitutional freedoms intact across changing eras, shifting technologies, and local communities nationwide.'
        ]
      }
    ),
    S(
      'The Second Amendment & Rights of the Accused',
      [
        'The Second Amendment protects the right to keep and bear arms, sparking ongoing debate over self-defense and gun regulation.',
        'The Fourth, Fifth, Sixth, and Eighth Amendments establish fair criminal-justice procedures from police searches through sentencing.',
        'Courts balance protecting accused individuals from police or prosecutorial abuse with giving law enforcement tools to protect public safety.',
      ],
      [
        ['Second Amendment', 'Constitutional amendment protecting the right to keep and bear arms.'],
        ['Fourth Amendment', 'Amendment protecting people against unreasonable police searches and seizures without a warrant or probable cause.'],
        ['Fifth Amendment', 'Amendment protecting against forced self-incrimination, double jeopardy, and deprivation of liberty without due process.'],
        ['Sixth Amendment', 'Amendment guaranteeing a speedy, public jury trial and the right to a defense attorney.'],
        ['Eighth Amendment', 'Amendment banning excessive bail, excessive fines, and cruel and unusual punishments.'],
      ],
      ['civ-g12-u4-accused-rights-timeline'],
      [
        P(
          'Individual Right to Bear Arms vs. Local Firearm Regulation',
          'Comparing Viewpoints',
          'Contrast arguments defending individual firearm ownership for self-defense with arguments supporting state and local safety regulations.'
        ),
      ],
      {
        paragraphs: [
          'Beyond expression and religion, the Bill of Rights protects personal security and fair treatment in the justice system. The **Second Amendment** recognizes the right to keep and bear arms, which the Supreme Court has interpreted as protecting an individual\'s ability to possess firearms for self-defense. In competing viewpoints, gun-rights supporters argue that broad constitutional protection prevents government overreach and lets law-abiding citizens defend their homes, whereas gun-safety advocates contend that states and cities need authority to pass background checks, waiting periods, and firearm restrictions to reduce gun violence.',
          'When police investigate crimes, the **Fourth Amendment** protects individuals from unreasonable searches and seizures. Officers generally need a judge\'s warrant supported by good reason to search a private home or seize personal property, though courts allow narrow exceptions during emergencies or traffic stops. Once a suspect is questioned in custody, the **Fifth Amendment** protects against forced self-incrimination, meaning people cannot be compelled to testify against themselves and must be informed of their right to remain silent.',
          'During prosecution and sentencing, two more amendments safeguard fairness. The **Sixth Amendment** guarantees a speedy, public trial before an impartial jury and ensures defendants have the right to a lawyer, even if they cannot afford one. Finally, the **Eighth Amendment** bars courts from setting excessive bail or fines and forbids cruel and unusual punishments, keeping penalties proportional to the offense.',
          'Every stage of criminal justice—from a street stop to a courtroom verdict—reflects a careful constitutional balance. By enforcing procedural safeguards alongside police authority, the Fourth through Eighth Amendments help ensure that public safety does not come at the cost of arbitrary arrests, coerced confessions, unfair trials, excessive bail, or wrongful convictions in state and federal courts nationwide.'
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
    ],
    checkUnderstanding: [
      'How did the Supreme Court connect the Ninth and Fourteenth Amendments to an implied right to privacy?',
      'Why do legal scholars disagree over whether the Constitution protects unenumerated privacy rights?',
      'How does returning an issue like abortion to state voters and legislatures change where policy decisions are made?',
    ],
    discussion: [
      'Should the Supreme Court recognize unenumerated rights under due process, or should new rights be decided by elected legislatures and constitutional amendments?',
    ],
  }),
  [
    S(
      'Substantive Due Process & Privacy Debates',
      [
        'Due process requires the government to follow fair procedures and respect fundamental personal liberties.',
        'Although the word "privacy" is not written in the Constitution, the Supreme Court linked the Ninth and Fourteenth Amendments to a right to privacy.',
        'Recent rulings overturning abortion precedent highlight intense debate between protecting unenumerated liberties and sticking strictly to constitutional text.',
      ],
      [
        ['due process', 'Constitutional requirement that government act fairly through established legal procedures and respect fundamental rights.'],
        ['right to privacy', 'Implied constitutional protection shielding personal family, medical, and intimate decisions from unwarranted government intrusion.'],
        ['Ninth Amendment', 'Amendment stating that listing specific rights in the Constitution does not deny other rights retained by the people.'],
        ['Fourteenth Amendment', '1868 amendment guaranteeing citizenship, due process, and equal protection against state action.'],
      ],
      [],
      [
        P(
          'Unenumerated Privacy Rights vs. Originalist Text and History',
          'Comparing Viewpoints',
          'Compare arguments that due process protects evolving personal privacy with originalist arguments that unstated rights belong to voters and legislatures.'
        ),
      ],
      {
        paragraphs: [
          'Not every liberty debated in modern American courts is spelled out word for word in the Constitution. For over a century, judges and citizens have debated the meaning of **due process**—the constitutional promise in both the Fifth and **Fourteenth Amendments** that no person may be deprived of life, liberty, or property without fair legal treatment. While procedural due process focuses on fair trials and notices, later Supreme Court rulings asked whether "liberty" also shields certain personal decisions from government control altogether.',
          'During the 1960s and 1970s, the Court recognized an implied **right to privacy** covering intimate family and medical choices, such as married couples\' access to contraception and, for nearly fifty years, abortion. Justices supporting that view pointed to several amendments together, including the **Ninth Amendment**, which clarifies that naming certain rights in the Constitution does not erase other rights retained by the people. Under this approach, the Fourteenth Amendment protects deeply personal autonomy against intrusive state laws.',
          'In competing viewpoints, defenders of unenumerated privacy rights argue that constitutional liberty must protect bodily autonomy, marriage, and family life even when founders did not list every modern issue explicitly. Critics—often guided by originalism—counter that when the Constitution is silent, unelected judges should not invent nationwide rules; instead, voters and elected state legislatures should decide contested moral and policy questions. In 2022, a Supreme Court majority adopted that latter view and overturned *Roe v. Wade*, returning abortion regulation to individual states.',
          'This ongoing clash illustrates how constitutional interpretation directly shapes everyday law. Across all fifty states, legislatures, courts, and ballot initiatives continue to define the boundaries between personal privacy, medical autonomy, family life, constitutional precedent, and state regulatory authority in a changing democratic republic.'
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
      'Brown v. Board of Education',
      'Civil Rights Act of 1964',
      'Voting Rights Act of 1965',
      'affirmative action',
      'marriage equality',
    ],
    checkUnderstanding: [
      'How did Brown v. Board of Education, the Civil Rights Act of 1964, and the Voting Rights Act of 1965 dismantle legal segregation?',
      'What is the difference between civil liberties and civil rights?',
      'Why do Americans disagree over affirmative action and whether the Equal Protection Clause requires colorblind policies?',
    ],
    discussion: [
      'What role do grassroots protests and boycotts play alongside court rulings in expanding equal protection?',
    ],
  }),
  [
    S(
      'Equal Protection, Brown v. Board & Social Movements',
      [
        'Civil rights require the government to treat people equally under the Fourteenth Amendment\'s Equal Protection Clause.',
        'In Brown v. Board of Education (1954), the Supreme Court struck down school segregation as inherently unequal.',
        'Grassroots civil-rights protests pressured Congress to pass the Civil Rights Act of 1964 and Voting Rights Act of 1965.',
      ],
      [
        ['civil rights', 'Protections guaranteeing equal treatment under the law and freedom from discrimination by government or public institutions.'],
        ['Equal Protection Clause', 'Fourteenth Amendment rule forbidding states from denying any person equal protection of the laws.'],
        ['Brown v. Board of Education', 'Landmark 1954 Supreme Court ruling declaring racial segregation in public schools unconstitutional.'],
        ['Civil Rights Act of 1964', 'Federal law outlawing segregation in public accommodations and banning workplace discrimination based on race, color, religion, sex, or national origin.'],
        ['Voting Rights Act of 1965', 'Landmark federal law banning literacy tests and empowering federal oversight to protect minority voting rights.'],
      ],
      ['civ-g12-u4-liberties-vs-rights-matrix'],
      [
        P(
          'MLK\'s Case for Direct Action vs. Calls for "Gradualism"',
          'Comparing Viewpoints',
          'Compare Dr. Martin Luther King Jr.\'s argument for urgent nonviolent protest with calls from local critics to wait patiently for change.'
        ),
      ],
      {
        paragraphs: [
          'While civil liberties protect individuals from government interference, **civil rights** guarantee equal treatment by the government and equal access to public life. After the Civil War—building on Abraham Lincoln\'s *Emancipation Proclamation* (1863) as the wartime bridge to permanent freedom—the **Thirteenth, Fourteenth, and Fifteenth Amendments** abolished slavery, guaranteed citizenship, and protected voting rights, with the Fourteenth Amendment\'s **Equal Protection Clause** promising equal protection of the laws. Yet for decades, Southern Jim Crow laws enforced racial segregation and blocked Black citizens from voting, prompting generations of legal challenges and community organizing.',
          'A major breakthrough arrived in *Brown v. Board of Education* (1954), when the Supreme Court unanimously struck down racial segregation in public schools, ruling that separate educational facilities are inherently unequal. Even after *Brown*, however, many state officials resisted integration, showing that court rulings alone could not end entrenched discrimination without sustained public pressure and federal enforcement.',
          'Mass grassroots movements—including bus boycotts, lunch-counter sit-ins, and marches led by figures like Dr. Martin Luther King Jr.—transformed national politics. In competing viewpoints, King argued in his *Letter from Birmingham Jail* that oppressed citizens could not wait indefinitely for justice and had a moral duty to challenge unjust laws peacefully, whereas some white clergy urged "gradualism" and patience through slower local negotiations. Public outrage over violent crackdowns on peaceful demonstrators helped persuade Congress to pass the **Civil Rights Act of 1964**, banning segregation in public accommodations and job discrimination, followed by the **Voting Rights Act of 1965**, which outlawed literacy tests and protected ballot access.',
          'Together, judicial rulings, citizen activism, and landmark federal laws reshaped American democracy. Their success dismantled legal segregation, protected voting access across the South, ended workplace discrimination, and inspired women, people with disabilities, and other marginalized groups to demand equal protection under law in schools, workplaces, courtrooms, and public spaces nationwide.'
        ]
      }
    ),
    S(
      'Affirmative Action & Modern Civil Rights Debates',
      [
        'Modern civil-rights debates ask how the Equal Protection Clause applies to college admissions, workplace policies, and marriage.',
        'Supporters and critics of affirmative action clash over whether race-conscious policies remedy past inequality or cause reverse discrimination.',
        'In 2015, the Supreme Court recognized nationwide marriage equality for same-sex couples under the Fourteenth Amendment.',
      ],
      [
        ['affirmative action', 'Policies that consider race, ethnicity, or gender in admissions or hiring to expand opportunity for underrepresented groups.'],
        ['reverse discrimination', 'Critique arguing that race-conscious preferences unfairly disadvantage applicants from majority or non-preferred groups.'],
        ['marriage equality', 'Legal recognition that same-sex couples have the same constitutional right to marry as opposite-sex couples.'],
        ['Obergefell v. Hodges (2015)', 'Landmark Supreme Court ruling holding that state bans on same-sex marriage violate the Fourteenth Amendment.'],
      ],
      [],
      [
        P(
          'Race-Conscious Remedies vs. "Colorblind" Equal Protection',
          'Comparing Viewpoints',
          'Compare arguments for considering race to build diverse institutions with arguments that the Constitution requires strict colorblindness.'
        ),
      ],
      {
        paragraphs: [
          'Once legal segregation ended, civil-rights debates shifted toward how to address lingering inequality and extend equal protection to new areas of American life. Universities and employers adopted **affirmative action** programs—considering race or background alongside grades and experience—to widen opportunity for groups historically excluded from higher education and leadership roles. Over time, these policies sparked fierce legal and political debate across the nation.',
          'In competing viewpoints, supporters of affirmative action argue that targeted, race-conscious policies help overcome centuries of unequal schooling, housing, and wealth while enriching campus diversity for all students. Critics counter that considering race in admissions or hiring amounts to **reverse discrimination**, arguing that the Equal Protection Clause requires the government and universities to judge every applicant strictly as an individual under a "colorblind" standard. In 2023, the Supreme Court sharply curtailed race-conscious college admissions, prompting schools to focus on socioeconomic factors and personal essays instead.',
          'Equal protection debates have also expanded **marriage equality** and LGBTQ+ rights. In 2015, the Supreme Court ruled in *Obergefell v. Hodges* that state bans on same-sex marriage violated both the Due Process and Equal Protection Clauses of the Fourteenth Amendment, guaranteeing same-sex couples the right to marry nationwide. While supporters celebrated the ruling as a fulfillment of equal dignity, critics argued that changing traditional marriage definitions should have been left to state voters and legislatures.',
          'Today, courts, legislatures, and citizens continue to test how constitutional equality applies to voting rules, workplace fairness, college admissions, education, and family law. Across every generation, the meaning of equal protection remains one of the most dynamic and contested questions in American democracy, shaping both national policy and everyday civic life across all fifty states.'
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
