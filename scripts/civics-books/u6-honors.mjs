// u6-honors.mjs — Unit 6: State & Local Government, Foreign Policy & Civic Action [Honors Track]
import { S, C, R, P } from './authoring.mjs';

const ch15 = C(
  'State & Local Government in Everyday Life',
  'How do state and local governments shape daily life—from schools and roads to taxes and voting—and how do citizens directly influence state law?',
  R({
    vocabCheck: [
      'state constitutions',
      'governor',
      'state legislatures',
      'line-item veto',
      'initiative',
      'referendum',
      'recall',
      'mayor-council vs. council-manager',
      'zoning ordinances',
      'home rule',
    ],
    timelineOrder: [
      'Citizens collect verified petition signatures to qualify a state ballot initiative',
      'State officials certify the initiative language and place it on the statewide ballot',
      'Voters approve or reject the measure directly on Election Day via referendum',
      'State agencies implement the voter-approved law while state supreme courts review constitutional challenges',
    ],
    visualAnalysis: [
      'Using the Direct Democracy in the States chart and State & Local Hierarchy diagram, explain how citizens can bypass state legislatures through an initiative or remove officials through a recall.',
    ],
    checkUnderstanding: [
      'How does a governor\'s line-item veto give state executives stronger budget leverage than the U.S. president holds?',
      'How do initiatives, referendums, and recalls expand direct democracy, and why do critics warn they can undermine representative filtering?',
      'How do zoning ordinances, special districts, home rule, and property taxes shape local housing and K–12 school equity?',
    ],
    discussion: [
      'Should states retain citizen initiatives and recalls, or leave lawmaking and removal decisions strictly to elected state legislatures?',
      'Should state governments override local zoning ordinances to increase affordable housing supply, or preserve local neighborhood control?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting local control over K–12 schools and zoning with statewide standards designed to promote funding equity and housing supply.',
  }),
  [
    S(
      'State Constitutions, Governors & Legislatures',
      [
        'State constitutions establish three-branch state governments and often enumerate more detailed rights and fiscal rules than the U.S. Constitution.',
        'Governors in most states wield a line-item veto, allowing them to strike individual spending lines without rejecting an entire budget.',
        'State legislatures and state supreme courts govern criminal codes, education, and state constitutional rights.',
        'Roughly half the states empower voters with direct-democracy tools: initiative, referendum, and recall.',
      ],
      [
        ['state constitutions', 'Fundamental governing charters of each U.S. state, often containing detailed rights guarantees and balanced-budget rules.'],
        ['governor', 'Elected chief executive of a state responsible for enforcing state laws, commanding the state National Guard, and proposing budgets.'],
        ['state legislatures', 'Elected lawmaking bodies—bicameral in 49 states and unicameral in Nebraska—enacting state statutes, taxes, and budgets.'],
        ['veto power', 'Governor\'s authority to reject legislation passed by the state legislature, subject to a supermajority override.'],
        ['state supreme courts', 'Highest courts in each state, serving as final authorities on state statutes and state constitutional rights.'],
        ['line-item veto', 'Executive power held by most governors to strike specific spending items from an appropriations bill while signing the rest into law.'],
        ['initiative', 'Direct-democracy process allowing citizens to gather petition signatures to place a proposed statute or state amendment on the ballot.'],
        ['referendum', 'Ballot vote in which citizens approve or reject a law, bond issue, or constitutional amendment passed by the legislature.'],
        ['recall', 'Special election triggered by citizen petitions to remove an elected state or local official before their term ends.'],
      ],
      ['civ-g12-u6-state-local-hierarchy', 'civ-g12-u6-direct-democracy-tools'],
      [
        P(
          'Direct Democracy vs. Representative Filtering',
          'Comparing Viewpoints',
          'Contrast arguments that initiatives, referendums, and recalls empower citizens directly with Madisonian warnings about majority factions and rushed lawmaking.'
        ),
      ],
      {
        paragraphs: [
          '## State Constitutions and Executive Power',
          'Most policies touching daily American life—criminal codes, driver licensing, public universities, and family law—are governed under fifty separate **state constitutions**. Unlike the brief, 7,500-word U.S. Constitution, state charters are frequently much longer, amended regularly by voters, and often include explicit rights to public education or privacy. Each state mirrors federal separation of powers by dividing authority among **state legislatures** (bicameral everywhere except Nebraska\'s unicameral legislature), an elected **governor**, and **state supreme courts** that serve as the final interpreters of state constitutional protections.',
          '## Veto Power and the Line-Item Veto',
          'State executives often wield sharper budget tools than the U.S. president. Beyond standard **veto power**, governors in more than forty states hold a **line-item veto**, allowing them to delete individual spending items or pork-barrel projects from an appropriations bill while signing the remainder into law—a power the U.S. Supreme Court struck down at the federal level in *Clinton v. City of New York* (1998). State supreme courts also play a growing role in federalism, sometimes interpreting state rights clauses more broadly than federal rulings.',
          '## Direct Democracy: Initiative, Referendum, and Recall',
          'Whereas the U.S. Constitution provides no national ballot measures, roughly half the states incorporate Progressive-era direct-democracy tools. Through an **initiative**, voters gather petition signatures to place new statutes or state constitutional amendments directly on the ballot. A **referendum** lets voters ratify or reject laws or constitutional amendments passed by legislators, while a **recall** empowers petitioners to force a mid-term removal vote against an unpopular governor, mayor, or school board member.',
          '> **Competing Viewpoints.** Supporters of direct democracy argue that initiatives, referendums, and recalls break legislative gridlock, curb special-interest lobbying, and let citizens enact popular reforms like minimum-wage increases or independent redistricting. Critics counter that well-funded interest groups dominate expensive ballot campaigns, voters face confusing legal text without committee hearings, and majority-vote measures can threaten minority rights that representative filtering was designed to protect.',
          '## Impact on State Governance',
          'Together, state constitutional rules, gubernatorial vetoes, and ballot measures make state capitals vibrant laboratories of democracy, allowing citizens multiple pathways to shape the laws governing their everyday lives. Unlike the federal government, nearly every state also enforces strict balanced-budget requirements, forcing governors and legislatures to weigh tax rates against spending priorities on highways, Medicaid, higher education, and public safety every year. When residents track state legislative sessions, vote on ballot referendums, or sign initiative petitions, they exercise direct influence over policies that affect daily life far more immediately than most federal statutes. Understanding how state branches interact with local communities ensures citizens can hold both state lawmakers and governors accountable across every election cycle, while appreciating how fifty state laboratories test diverse approaches to healthcare, education, and voting before national reforms take shape across Congress and federal courts.'
        ]
      }
    ),
    S(
      'Local Governments, School Boards & Services',
      [
        'Municipal governments, county governments, and special districts deliver policing, water, transit, and regional health services.',
        'Cities choose between mayor-council vs. council-manager governance while operating under state charters or home rule.',
        'Zoning ordinances regulate local land use, housing density, and commercial development.',
        'Elected school boards rely heavily on local property taxes, fueling debate over local control versus statewide funding equity.',
      ],
      [
        ['municipal government', 'Incorporated city, town, or village government operating under a state charter to provide local ordinances and services.'],
        ['county government', 'Regional subdivision of a state managing sheriff policing, courts, public health, elections, and property assessments.'],
        ['mayor-council vs. council-manager', 'City governance models: mayor-council separates elected executive and council power, while council-manager hires a professional city manager.'],
        ['school boards', 'Elected local boards governing K–12 public school districts, superintendent hiring, and local education budgets.'],
        ['property taxes', 'Local taxes assessed on real-estate values, forming the backbone of K–12 school and municipal revenue.'],
        ['zoning ordinances', 'Local laws dividing land into residential, commercial, or industrial zones and regulating building height and housing density.'],
        ['special districts', 'Single-purpose local governments—such as transit, fire, water, or library districts—with independent taxing authority.'],
        ['home rule', 'State constitutional or statutory grant allowing cities and counties to govern local affairs and pass ordinances without prior state approval.'],
      ],
      [],
      [
        P(
          'Local Control vs. Statewide Equity Standards',
          'Comparing Viewpoints',
          'Contrast arguments defending local school-board and zoning autonomy with arguments for statewide funding equity and housing-supply rules.'
        ),
      ],
      {
        paragraphs: [
          '## Counties, Cities, and Home Rule',
          'Local governments sit closest to citizens\' daily routines, managing roads, sanitation, emergency response, and parks. A **municipal government** governs an incorporated city or town, while a **county government** administers regional services—county courts, sheriff patrols, public health, and election administration. Alongside them, **special districts** manage single functions like fire protection, public transit, or water supply across municipal lines. Under **home rule**, many states grant cities broad autonomy to draft local charters and pass ordinances without asking state legislatures for permission on every local issue.',
          '## Mayor-Council vs. Council-Manager Governance',
          'Municipalities typically adopt one of two structural designs under **mayor-council vs. council-manager** governance. Large cities such as New York or Chicago use a "strong mayor" system, electing both a city council and an independent mayor who appoints department heads and vetoes ordinances. Many mid-sized suburbs instead prefer a council-manager model, in which an elected city council sets policy goals and hires a nonpartisan, professionally trained city manager to run daily operations and balance budgets efficiently.',
          '## Zoning, School Boards, and Property Taxes',
          'Two local powers shape neighborhood opportunity most directly: land use and public education. Local **zoning ordinances** determine whether neighborhoods allow single-family homes, apartment buildings, or small businesses, directly affecting housing affordability. Meanwhile, elected **school boards** manage K–12 curricula and facilities funded primarily by local **property taxes** alongside state education grants.',
          '> **Competing Viewpoints.** Defenders of strict local control argue that neighborhood residents understand traffic, school quality, and community character better than distant state lawmakers, and deserve to decide how local property-tax dollars are spent. Critics counter that property-tax reliance creates stark funding gaps between wealthy and low-income school districts, while exclusionary single-family zoning restricts housing supply and drives up rents across entire metropolitan regions.',
          '## Civic Engagement at the Local Level',
          'Because municipal and school-board races often turn on just a few hundred votes, residents who attend public hearings, join neighborhood associations, or vote in off-year local elections wield extraordinary influence over everyday community life. In addition, state legislatures and courts continually debate whether to preempt local rules—such as single-family zoning bans or local minimum wages—to achieve statewide housing and economic goals. Balancing neighborhood self-determination with regional fairness remains one of the defining tensions of American local government. Whether residents are reviewing a city budget, questioning a zoning variance, or electing school board trustees, active civic participation at the municipal and county levels directly shapes public safety, infrastructure, and educational opportunity. Because local governments also manage emergency response, libraries, parks, and water systems, small shifts in local voter turnout or city-council leadership can transform neighborhood services quickly. Consequently, engaged residents who review municipal budgets and attend school-board hearings help ensure local tax dollars serve the whole community fairly, responsibly, and transparently across every neighborhood.'
        ]
      }
    ),
  ]
);

const ch16 = C(
  'Foreign Policy, Global Power & Civic Action',
  'What tools does the United States use to pursue its interests abroad, and how do everyday citizens turn beliefs into public policy?',
  R({
    vocabCheck: [
      'foreign policy',
      'diplomacy',
      'treaties',
      'executive agreements',
      'economic sanctions',
      'alliances (NATO)',
      'soft power vs. hard power',
      'intelligence agencies (CIA / NSA)',
      'civic duty',
      'civil disobedience',
    ],
    timelineOrder: [
      'Identify a public problem through media reporting, town halls, or citizen petitions',
      'Set the political agenda as parties, interest groups, or protests elevate the issue',
      'Formulate and adopt a statute, budget, or agency rule after public comment and debate',
      'Implement and evaluate policy outcomes through agencies, courts, and voter feedback',
    ],
    visualAnalysis: [
      'Using the U.S. Foreign Policy Toolkit and Public Policy Cycle diagrams, explain how soft-power diplomacy differs from hard-power sanctions/force and how citizens re-enter the policy cycle during evaluation.',
    ],
    checkUnderstanding: [
      'How do soft power tools like diplomacy and foreign aid complement hard power tools like economic sanctions and military force?',
      'Why do modern presidents rely heavily on executive agreements instead of formal treaties, and what role do intelligence agencies play?',
      'How do town halls, grassroots organizing, and civil disobedience push issues through the public policy cycle?',
    ],
    discussion: [
      'Should the United States maintain expansive global alliances like NATO and foreign aid commitments, or adopt a more restrained foreign policy focused on domestic priorities?',
      'When is civil disobedience justified in a constitutional democracy where citizens already have the right to vote and petition?',
    ],
    writingPrompt:
      'Write a comparative paragraph evaluating when U.S. leaders should rely on soft-power diplomacy and alliances versus hard-power economic sanctions or military deterrence.',
  }),
  [
    S(
      'U.S. Foreign Policy Tools & National Security',
      [
        'U.S. foreign policy combines soft power (diplomacy, foreign aid) and hard power (economic sanctions, military force) to protect national interests.',
        'The Department of State & Defense coordinate diplomacy and armed forces alongside intelligence agencies (CIA / NSA).',
        'Presidents frequently use executive agreements to bypass the two-thirds Senate hurdle required for formal treaties.',
        'Alliances (NATO) anchor collective security while sparking debate between international engagement and global restraint.',
      ],
      [
        ['foreign policy', 'U.S. strategy and actions governing diplomatic, economic, and security relations with foreign nations and international bodies.'],
        ['diplomacy', 'Peaceful negotiation and representation conducted by ambassadors and officials to resolve disputes and forge agreements.'],
        ['treaties', 'Formal international pacts negotiated by the president and requiring two-thirds Senate ratification to become binding law.'],
        ['economic sanctions', 'Tariffs, trade embargoes, or financial asset freezes used to pressure foreign governments without military combat.'],
        ['foreign aid', 'Economic, humanitarian, or security assistance provided abroad to stabilize allies and advance U.S. interests.'],
        ['alliances (NATO)', 'Mutual-defense partnerships led by NATO, committing member nations to collective security under Article 5.'],
        ['Department of State & Defense', 'Cabinet departments leading U.S. diplomacy worldwide (State) and managing the armed forces (Defense).'],
        ['soft power vs. hard power', 'Soft power persuades through diplomacy, aid, and culture; hard power coerces through economic sanctions and military force.'],
        ['intelligence agencies (CIA / NSA)', 'Federal agencies gathering foreign human and signals intelligence to warn policymakers of national-security threats.'],
        ['executive agreements', 'Binding international pacts made by the president with foreign leaders without requiring two-thirds Senate ratification.'],
        ['parliamentary system', 'Democratic system in which the prime minister and cabinet are drawn from and accountable to the elected legislative majority.'],
        ['authoritarian regime', 'System of concentrated, unchecked political power lacking free multiparty elections, independent courts, and protected dissent.'],
      ],
      ['civ-g12-u6-foreign-policy-toolkit'],
      [
        P(
          'International Engagement vs. Global Restraint',
          'Comparing Viewpoints',
          'Contrast internationalist arguments for strong alliances and global leadership with restraint arguments for narrowing overseas military commitments.'
        ),
      ],
      {
        paragraphs: [
          '## Soft Power, Hard Power, and Security Agencies',
          'To protect national security, promote trade, and defend democratic allies, the federal government conducts **foreign policy** across a spectrum of **soft power vs. hard power**. Soft power relies on attraction and persuasion—using **diplomacy** through embassies and **foreign aid** for disaster relief or economic development—whereas hard power relies on coercion through **economic sanctions** (such as freezing bank assets or blocking trade) and credible military force. Inside the executive branch, the **Department of State & Defense** lead diplomacy and military operations, supported by **intelligence agencies (CIA / NSA)** that gather foreign intelligence and cyber-threat warnings for the National Security Council.',
          '## Treaties, Executive Agreements, and NATO',
          'Constitutional checks shape how agreements are made abroad. Formal **treaties** require a two-thirds Senate vote, prompting modern presidents to rely heavily on **executive agreements** with foreign leaders for trade, climate, or security cooperation—agreements that bind the administration without Senate ratification but can be revoked by a successor. Meanwhile, enduring **alliances (NATO)** commit the United States and European partners to collective defense, deterring aggression through shared military readiness.',
          '> **Competing Viewpoints.** Internationalists argue that active U.S. leadership, NATO alliances, and foreign aid deter authoritarian aggression, keep global sea lanes open for American trade, and prevent regional crises from escalating into world wars. Advocates of restraint counter that decades of expansive security guarantees, costly interventions, and overextended commitments drain taxpayer resources and risk pulling the United States into unnecessary conflicts far from vital homeland interests.',
          '## Constitutional Balance Abroad',
          'Across every international crisis, Congress and the White House continually negotiate the boundary between rapid executive action and legislative oversight of war powers, defense budgets, and sanctions—demonstrating that foreign policy remains anchored inside constitutional checks and balances. Moreover, global challenges such as cybersecurity, supply-chain resilience, climate agreements, and humanitarian crises increasingly blur the line between domestic and foreign policy, requiring coordination across the State Department, Defense Department, Treasury, and intelligence community.',
          '## Trade-Offs in Global Leadership',
          'Whether the United States responds to a crisis with soft-power diplomacy and humanitarian aid or hard-power sanctions and NATO military deterrence carries lasting economic and human costs. Informed citizens who evaluate competing foreign-policy arguments help shape congressional oversight and presidential accountability in a complex world. Ultimately, balancing global engagement with domestic priorities requires lawmakers and voters to weigh alliances, trade stability, and military restraint against long-term national interests, ensuring that overseas commitments reflect democratic consent rather than executive momentum alone. When Congress exercises its constitutional powers of the purse, Senate treaty review, and War Powers oversight, foreign policy remains accountable to the American public across changing administrations. Ultimately, global security and economic stability depend on leaders combining credible deterrence with patient diplomatic engagement. Understanding global affairs also illuminates how the U.S. **presidential system**—with independent executive and legislative elections—differs from a **parliamentary system**, in which a prime minister leads from inside the legislative majority, and from an **authoritarian regime**, where concentrated, unchecked power suppresses opposition and independent courts.'
        ]
      }
    ),
    S(
      'Citizenship, Civic Duty & Public Participation',
      [
        'Active citizenship combines mandatory civic duty (taxes, jury service) with voluntary civic responsibility (voting, staying informed).',
        'Naturalization grants full citizenship to lawful permanent residents who pass English, civics, and constitutional-oath requirements.',
        'Citizens influence laws across the five-stage public policy cycle using town halls & public comment and grassroots organizing.',
        'Debates over civic action weigh incremental institutional reform against peaceful protest and civil disobedience.',
      ],
      [
        ['civic duty', 'Legal obligations required of citizens, including obeying laws, paying taxes, and serving on juries when summoned.'],
        ['civic responsibility', 'Voluntary participation that strengthens self-government, including voting, volunteering, and staying informed.'],
        ['naturalization', 'Legal process through which eligible permanent residents pass residency, language, and civics tests to become U.S. citizens.'],
        ['public policy cycle', 'Five-stage process—problem identification, agenda setting, adoption, implementation, and evaluation—shaping public law.'],
        ['civil disobedience', 'Intentional, peaceful breaking of an unjust law combined with willingness to accept legal penalties to spark moral reform.'],
        ['grassroots organizing', 'Building community coalitions from the ground up to mobilize voters, petitions, and public pressure on officials.'],
        ['town halls & public comment', 'Formal opportunities for residents to question lawmakers and submit feedback on proposed agency rules.'],
      ],
      ['civ-g12-u6-public-policy-cycle'],
      [
        P(
          'Institutional Reform vs. Protest and Civil Disobedience',
          'Comparing Viewpoints',
          'Contrast working patiently through elections, courts, and public comment with using peaceful protest and civil disobedience to confront injustice.'
        ),
      ],
      {
        paragraphs: [
          '## Duties, Responsibilities, and Naturalization',
          'Constitutional democracy depends on citizens who understand both their rights and their obligations. Every citizen owes **civic duty**—legally required actions such as paying taxes, obeying statutes, and serving on a jury—alongside voluntary **civic responsibility**, including voting, volunteering, and monitoring public officials. Lawful permanent residents can also earn full citizenship through **naturalization**, completing residency requirements, passing an English and U.S. civics exam, and swearing an oath to support and defend the Constitution.',
          '## Entering the Public Policy Cycle',
          'Citizens shape government outcomes at every stage of the **public policy cycle**. Residents identify neighborhood or national problems and elevate them onto the political agenda through **grassroots organizing**, petitions, and media outreach. As lawmakers draft statutes and agencies write regulations, citizens participate directly through **town halls & public comment** periods—forcing officials to weigh real-world feedback before implementing rules and evaluating whether policies actually solved the original problem.',
          '> **Competing Viewpoints.** Advocates of incremental institutional reform argue that voting, lobbying lawmakers, commenting on agency rules, and litigating in court build durable, widely accepted laws while preserving the rule of law. Defenders of protest and **civil disobedience**—drawing on Henry David Thoreau and Dr. Martin Luther King Jr.—counter that when entrenched majorities ignore excluded groups, peaceful, open defiance of unjust laws is a vital moral catalyst for democratic renewal.',
          '## Lifelong Civic Agency',
          'Whether citizens cast ballots in local school-board races, testify at state-capitol hearings, volunteer in community drives, or organize peaceful demonstrations, sustained public participation ensures that constitutional government remains accountable to the people rather than detached from everyday life. Developing strong media-literacy habits—checking primary sources, comparing competing viewpoints, and separating verified reporting from partisan spin—also equips citizens to participate thoughtfully rather than reacting to viral misinformation.',
          '## Connecting Civics to Everyday Life',
          'From jury service and naturalization oaths to public comment on federal rules and grassroots coalition building, democratic citizenship is an active, lifelong practice. Every generation inherits constitutional institutions that endure only when ordinary people step forward to protect rights, debate policy trade-offs honestly, and strengthen their communities. By combining institutional participation—voting in local and national elections, attending town halls, and serving on juries—with peaceful civic advocacy and careful evaluation of competing news sources, citizens keep the public policy cycle responsive to everyday needs rather than entrenched apathy. Ultimately, active citizenship turns constitutional ideals into daily practice across neighborhoods, statehouses, and national institutions alike, proving that democracy thrives when ordinary people stay informed, engaged, and committed to the common good. Whether through local volunteering, jury service, attending school-board meetings, voting in every election, or organized public advocacy, every citizen helps determine how fairly, transparently, and effectively American government works for all communities.'
        ]
      }
    ),
  ]
);

export default {
  number: 6,
  title: 'State & Local Government, Foreign Policy & Civic Action',
  period: 'State & Local → Foreign Policy → Civic Action',
  chapters: [ch15, ch16],
};
