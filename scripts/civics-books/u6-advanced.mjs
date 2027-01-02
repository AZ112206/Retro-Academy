// u6-advanced.mjs — Unit 6: State & Local Government, Foreign Policy & Civic Action [Advanced Track]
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
      'direct democracy mechanisms',
      'comparing state constitutions vs. U.S. Constitution',
      'zoning ordinances',
      'home rule',
      'balanced-budget requirements',
      'local revenue trade-offs (sales/property tax vs. state aid)',
    ],
    timelineOrder: [
      'State constitutions establish three-branch governance and balanced-budget rules',
      'Citizens gather verified signatures for a ballot initiative or veto referendum',
      'Voters approve or reject state statutes and constitutional amendments on Election Day',
      'State supreme courts review ballot measures under state and federal constitutional clauses',
      'Municipalities and school boards implement local budgets, zoning, and property-tax levies',
    ],
    visualAnalysis: [
      'Using the State & Local Government Hierarchy diagram, trace how state constitutions grant home rule while retaining authority over county, municipal, and school-board powers.',
      'Using the Direct Democracy in the States chart, distinguish how initiatives, referendums, and recalls each check representative state legislatures and executives.',
    ],
    sourceAnalysis: [
      'Compare local-control arguments defending neighborhood zoning and property-tax school funding with statewide equity and housing-supply arguments.',
      'Contrast direct democracy in the states (initiatives and referendums) with James Madison\'s defense of representative filtering in *Federalist No. 10*.',
    ],
    checkUnderstanding: [
      'When comparing state constitutions vs. the U.S. Constitution, why are state charters typically longer, more frequently amended, and bound by balanced-budget requirements?',
      'How do the line-item veto, initiative, referendum, and recall alter separation-of-powers dynamics in state capitals compared with Washington, D.C.?',
      'How do local revenue trade-offs (sales/property taxes vs. state aid) and zoning ordinances affect K–12 school equity and housing affordability?',
      'How does home rule expand municipal flexibility while leaving local governments constitutionally subordinate to state legislatures?',
    ],
    discussion: [
      'Should states limit citizen initiatives—especially on complex tax and constitutional questions—to protect representative deliberation and minority rights?',
      'Should state governments preempt restrictive local zoning ordinances to expand housing supply, or preserve local neighborhood autonomy?',
    ],
    writingPrompt:
      'AP-Style Comparative / Argument FRQ: Evaluate whether direct democracy mechanisms (initiatives, referendums, recalls) and local home rule strengthen democratic responsiveness or undermine fiscal stability and minority rights, using state constitutional structures and local school/zoning policy as evidence.',
  }),
  [
    S(
      'State Constitutions, Governors & Legislatures',
      [
        'Comparing state constitutions vs. the U.S. Constitution reveals longer state charters, frequent amendments, and explicit positive rights.',
        'Most governors hold a line-item veto, giving them targeted budget leverage denied to the U.S. president.',
        'Direct democracy mechanisms—initiative, referendum, and recall—allow state voters to bypass or check representative legislatures.',
        'State supreme courts can interpret state constitutional rights more expansively than federal courts under "new judicial federalism."',
      ],
      [
        ['state constitutions', 'Fundamental governing charters of each state, establishing three branches, detailed fiscal rules, and state-level rights guarantees.'],
        ['governor', 'Elected chief executive of a state enforcing statutes, proposing budgets, and commanding the state National Guard.'],
        ['state legislatures', 'Elected lawmaking bodies—bicameral in 49 states and unicameral in Nebraska—enacting state laws and budgets.'],
        ['veto power', 'Governor\'s authority to reject state legislation, subject to legislative override thresholds that vary by state.'],
        ['state supreme courts', 'Highest appellate courts in each state, exercising final authority over state law and state constitutional interpretation.'],
        ['line-item veto', 'Gubernatorial power in over forty states to strike individual spending lines from appropriations bills without vetoing the entire budget.'],
        ['initiative', 'Direct-democracy mechanism letting citizens petition to place proposed statutes or state constitutional amendments directly on the ballot.'],
        ['referendum', 'Popular vote approving or rejecting legislation, bonds, or constitutional amendments referred by lawmakers or petitioned by voters.'],
        ['recall', 'Petition-driven special election allowing voters to remove an elected state or local official mid-term.'],
        ['direct democracy mechanisms', 'State and local tools—initiatives, referendums, and recalls—allowing voters to make or undo decisions without legislative intermediaries.'],
        ['comparing state constitutions vs. U.S. Constitution', 'State charters are typically far longer, more detailed, easier to amend, and include balanced-budget and positive-rights clauses absent from the U.S. Constitution.'],
      ],
      ['civ-g12-u6-state-local-hierarchy', 'civ-g12-u6-direct-democracy-tools'],
      [
        P(
          'Direct Democracy vs. Representative Filtering (*Federalist No. 10*)',
          'Comparing Viewpoints',
          'Contrast Progressive arguments for state initiatives and recalls with Madisonian arguments in *Federalist No. 10* for representative filtering.'
        ),
      ],
      {
        paragraphs: [
          '## Comparing State Constitutions vs. the U.S. Constitution',
          'Under Tenth Amendment federalism, fifty separate **state constitutions** govern criminal justice, contracts, public education, and elections. **Comparing state constitutions vs. the U.S. Constitution** highlights sharp structural contrasts: whereas the 1787 federal charter is brief, hard to amend, and focused on negative limits on power, state charters average tens of thousands of words, are amended frequently by voters, and often guarantee positive rights such as free public schooling. Each state divides power among **state legislatures** (bicameral everywhere except Nebraska), an elected **governor**, and **state supreme courts**, which under "new judicial federalism" may interpret state privacy, speech, or school-funding clauses more broadly than federal Supreme Court floors.',
          '## Gubernatorial Leverage and the Line-Item Veto',
          'Unlike the U.S. president—whose federal line-item veto was struck down in *Clinton v. City of New York* (1998)—governors in over forty states exercise both general **veto power** and a **line-item veto** over spending bills. That authority lets governors trim targeted legislative projects without shutting down state agencies, reinforcing strict balanced-budget norms across state capitals.',
          '## Direct Democracy Mechanisms in Practice',
          'Roughly half the states also embed **direct democracy mechanisms** championed by Progressive reformers to bypass entrenched party machines. Through an **initiative**, citizens gather verified signatures to put statutes or constitutional amendments directly on the ballot. A **referendum** submits legislative bills, tax bonds, or amendments to voters for approval—mandatory for constitutional changes in forty-nine states—while a **recall** lets petitioners force a special removal election against an officeholder mid-term.',
          '> **Competing Viewpoints.** Defenders of direct democracy argue that initiatives and recalls break partisan gridlock, check lobbyist-captured legislatures, and empower voters on minimum wages, reproductive rights, or redistricting commissions. Critics—echoing James Madison\'s *Federalist No. 10* warning against unmediated majority factions—contend that expensive signature-gathering favors wealthy interest groups, forces voters to decide complex fiscal mandates without legislative deliberation, and can jeopardize minority rights.',
          '## Impact on American Federalism',
          'Whether through state supreme court rulings, gubernatorial line-item vetoes, or citizen ballot initiatives, state governance serves as the primary arena where constitutional experimentation and everyday domestic policy intersect—proving that understanding American civics requires looking well beyond Washington, D.C. Furthermore, because almost every state operates under constitutional balanced-budget mandates, governors and state legislatures cannot print money or run structural federal-style deficits; instead, they must constantly negotiate tax policy, rainy-day reserves, and federal grant matching whenever recessions strike.',
          '## State Courts and Constitutional Federalism',
          'Meanwhile, state supreme courts—selected through varying combinations of gubernatorial appointment, merit selection, and partisan or nonpartisan judicial elections—resolve over 95 percent of all litigation in the United States. When state justices interpret state constitutional guarantees of equal education, voting access, or privacy more expansively than federal Supreme Court floors, they create an independent layer of constitutional protection that cannot be narrowed by federal courts. Consequently, state elections for governor, attorney general, legislature, and state supreme court carry decisive weight over civil rights, taxation, and everyday governance across all fifty states. Moreover, as federal polarization has slowed major legislation in Congress, both parties increasingly look to state capitals—testing competing policies on healthcare, energy, voting rules, and education—before defending those laws in state supreme courts or elevating them to national debates. Ultimately, understanding state constitutions, gubernatorial vetoes, and direct-democracy ballot tools reveals how American federalism distributes real policymaking power across fifty distinct state arenas rather than concentrating all authority in Washington. From state balanced-budget mandates and line-item vetoes to citizen-initiated ballot measures and expansive state supreme court rulings, state-level institutions continuously shape civil rights, taxation, education, and everyday life for millions of Americans across every region, underscoring why statehouses remain vital centers of democratic governance, constitutional innovation, and civic accountability alongside federal institutions in Washington.'
        ]
      }
    ),
    S(
      'Local Governments, School Boards & Services',
      [
        'Municipalities, counties, and special districts deliver daily infrastructure under state charters and home rule grants.',
        'Cities choose between mayor-council vs. council-manager structures while facing strict balanced-budget requirements.',
        'Local revenue trade-offs (sales/property tax vs. state aid) and zoning ordinances directly shape K–12 school funding and housing supply.',
        'Debates over local control versus statewide standards test how federalism balances community autonomy with regional equity.',
      ],
      [
        ['municipal government', 'Incorporated city, town, or village exercising delegated state authority to provide local ordinances and services.'],
        ['county government', 'Regional subdivision of a state administering courts, sheriff patrols, elections, public health, and property assessments.'],
        ['mayor-council vs. council-manager', 'Municipal governance models splitting power between an elected mayor and council or vesting administration in an appointed city manager.'],
        ['school boards', 'Elected local boards governing K–12 public school districts, superintendent hiring, and local education budgets.'],
        ['property taxes', 'Local taxes levied on real-estate values, forming the primary local revenue base for K–12 schools and municipal services.'],
        ['zoning ordinances', 'Municipal land-use regulations separating residential, commercial, and industrial zones and capping housing density.'],
        ['special districts', 'Single-purpose local governments—such as water, fire, transit, or library districts—with independent taxing power.'],
        ['home rule', 'State grant of authority allowing cities and counties to manage local affairs without seeking prior state legislative approval.'],
        ['balanced-budget requirements', 'Constitutional or statutory mandates requiring nearly all state and local governments to match annual spending to available revenues.'],
        ['local revenue trade-offs (sales/property tax vs. state aid)', 'Fiscal choices balancing regressive sales taxes, property-tax burdens, and reliance on state grants that carry statewide mandates.'],
      ],
      [],
      [
        P(
          'Local Control vs. Statewide Equity Standards',
          'Comparing Viewpoints',
          'Analyze competing arguments between local autonomy over neighborhood zoning and school taxes versus statewide preemption for housing supply and educational equity.'
        ),
      ],
      {
        paragraphs: [
          '## Municipal Structures, Home Rule, and Fiscal Limits',
          'Because local governments are not mentioned in the U.S. Constitution, cities and counties derive legal authority from states—traditionally constrained by Dillon\'s Rule unless expanded by **home rule** charters granting local self-governance. Every **municipal government**, **county government**, and single-purpose **special district** (managing transit, water, or fire protection) delivers essential daily services. Cities typically adopt **mayor-council vs. council-manager** models, balancing strong elected executive leadership against professional nonpartisan management. Unlike the federal government, which runs chronic deficits, states and localities face strict **balanced-budget requirements**, forcing painful spending cuts or tax hikes during recessions.',
          '## Local Revenue Trade-Offs, Schools, and Zoning',
          'How communities pay for services reflects sharp **local revenue trade-offs (sales/property tax vs. state aid)**. Elected **school boards** rely heavily on local **property taxes**, which remain relatively stable during downturns but tie school budgets directly to neighborhood real-estate wealth. Cities that lean on local sales taxes avoid raising property taxes yet burden lower-income households disproportionately, while relying on state aid often brings state-mandated testing or spending rules. Simultaneously, municipal **zoning ordinances** govern housing density, lot sizes, and commercial development, shaping metropolitan growth.',
          '> **Competing Viewpoints.** Defenders of local control argue that neighborhood residents and elected school boards understand local classrooms, traffic, and community character best and should retain authority over property taxes and zoning. Critics counter that property-tax dependence traps low-wealth districts in underfunded schools—prompting state supreme court equity lawsuits—while exclusionary single-family zoning restricts housing supply, inflates rents, and reinforces economic segregation.',
          '## Preemption and Local Democracy',
          'In response, several state legislatures have passed housing preemption laws allowing duplexes or transit-oriented apartments over local objections, while other states clash with cities over minimum wages or environmental rules. Because local races often see turnout below 20 percent, active residents who attend council and school-board meetings hold outsized power to shape everyday community life.',
          '## Intergovernmental Fiscal Coordination',
          'At the same time, local officials must navigate complex intergovernmental grants and state mandates—from special-education funding and environmental water standards to public-transit infrastructure—often without full state reimbursement. Managing **local revenue trade-offs (sales/property tax vs. state aid)** under strict **balanced-budget requirements** therefore forces city councils and school boards into difficult annual choices: raising property taxes risks voter backlash and higher housing costs, leaning on sales taxes burdens low-income shoppers regressively, and cutting services erodes libraries, parks, and classroom resources.',
          '## Local Democracy in Practice',
          'Ultimately, municipal councils, county commissions, special districts, and school boards illustrate federalism at street level. When residents scrutinize local budgets, challenge exclusionary zoning, or run for neighborhood office, they directly shape educational equity, housing affordability, and public safety across their metropolitan regions. Furthermore, regional cooperation across neighboring cities and counties—such as shared transit authorities, watershed districts, and emergency-dispatch compacts—demonstrates how local governments solve cross-border problems even while competing fiercely for businesses, state infrastructure grants, and middle-class homeowners. Understanding local governance therefore equips citizens to influence the taxes, classrooms, and neighborhoods they encounter every day. Moreover, as state legislatures debate housing preemption, property-tax caps, and state-aid formulas to address regional inequality, the constitutional relationship between home-rule cities and state capitals remains one of the most dynamic frontiers in American federalism. Whether voters choose mayor-council accountability or council-manager professionalism, local institutions succeed best when residents participate actively in budget hearings, zoning boards, and school-board elections rather than leaving critical community decisions to low-turnout special interests. By connecting local tax choices directly to classroom quality, housing affordability, and neighborhood infrastructure, municipal and county governments demonstrate how federalism empowers everyday citizens closest to home. Ultimately, balancing home-rule flexibility with statewide equity standards ensures that local communities can innovate without leaving vulnerable neighborhoods behind.'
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
      'treaties',
      'executive agreements',
      'economic sanctions',
      'alliances (NATO)',
      'soft power vs. hard power',
      'intelligence agencies (CIA / NSA)',
      'isolationism vs. internationalism',
      'unilateralism vs. multilateralism',
      'War Powers oversight debates',
      'civic duty',
      'civil disobedience',
      'cost–benefit analysis of policy',
      'media literacy & evaluating competing sources',
    ],
    timelineOrder: [
      'Identify a public problem through local organizing, investigative journalism, or town halls',
      'Set the legislative agenda via linkage institutions, grassroots protests, or civil disobedience',
      'Formulate and adopt policy using cost–benefit analysis in legislatures or executive agencies',
      'Implement rules through federal, state, or local agencies after public notice and comment',
      'Evaluate outcomes via oversight, courts, and voters—restarting the public policy cycle',
    ],
    visualAnalysis: [
      'Using the U.S. Foreign Policy Toolkit spectrum, explain how presidents and Congress combine soft-power diplomacy with hard-power sanctions and NATO deterrence.',
      'Using the Public Policy Cycle diagram, trace how a grassroots movement or civil-disobedience campaign moves an ignored issue from Step 1 (Identify Problem) through Step 5 (Evaluate & Revise).',
    ],
    sourceAnalysis: [
      'Compare internationalist arguments for multilateral alliances (*NATO*) and foreign aid with restraint arguments favoring unilateral flexibility or reduced overseas commitments.',
      'Contrast institutional reform (voting, public comment, *Federalist No. 10* pluralism) with nonviolent civil disobedience (*Letter from Birmingham Jail*) as strategies for driving policy change.',
    ],
    checkUnderstanding: [
      'How do isolationism vs. internationalism and unilateralism vs. multilateralism divide U.S. foreign-policy debates?',
      'Why do War Powers oversight debates and executive agreements create recurring constitutional friction between the president and Congress?',
      'How do cost–benefit analysis of policy and town halls/public comment shape agency rule-making inside the public policy cycle?',
      'Why are media literacy and evaluating competing sources essential to fulfilling civic responsibility in a polarized digital era?',
    ],
    discussion: [
      'Does reliance on executive agreements and unilateral military strikes undermine Congress\'s constitutional role in foreign policy, or are they necessary for rapid crisis response?',
      'Which strategy has proven more effective for citizens seeking lasting policy reform: working inside institutional channels or organizing grassroots protest and civil disobedience?',
    ],
    writingPrompt:
      'AP-Style Argument Essay: Develop an argument evaluating the most effective way for citizens to influence public policy in the United States—comparing institutional participation (voting, town halls, public comment, litigation) with grassroots organizing and civil disobedience, supported by constitutional principles and historical examples.',
  }),
  [
    S(
      'U.S. Foreign Policy Tools & National Security',
      [
        'U.S. foreign policy deploys soft power vs. hard power across diplomacy, treaties, foreign aid, economic sanctions, and military force.',
        'The Department of State & Defense and intelligence agencies (CIA / NSA) coordinate global strategy alongside NATO alliances.',
        'Strategic debates pit isolationism vs. internationalism and unilateralism vs. multilateralism.',
        'Executive agreements and War Powers oversight debates highlight ongoing Article I vs. Article II tension in foreign affairs.',
      ],
      [
        ['foreign policy', 'U.S. strategy governing diplomatic, economic, intelligence, and military interactions with foreign states and international institutions.'],
        ['diplomacy', 'Peaceful negotiation and representation conducted by envoys and ambassadors to manage alliances and resolve crises.'],
        ['treaties', 'Formal international agreements negotiated by the president and requiring two-thirds Senate ratification.'],
        ['economic sanctions', 'Tariffs, embargoes, or financial freezes used to coerce foreign actors without armed conflict.'],
        ['foreign aid', 'Economic, humanitarian, or military assistance sent abroad to stabilize partners and advance U.S. strategic interests.'],
        ['alliances (NATO)', 'Collective-defense partnerships led by NATO committing members to mutual security under Article 5.'],
        ['Department of State & Defense', 'Executive departments directing U.S. diplomacy worldwide (State) and managing the armed forces (Defense).'],
        ['soft power vs. hard power', 'Soft power persuades through diplomacy, aid, and culture; hard power coerces through sanctions and military force.'],
        ['intelligence agencies (CIA / NSA)', 'Agencies collecting foreign human and signals intelligence to inform national-security decisions.'],
        ['executive agreements', 'Binding international pacts entered by the president without two-thirds Senate treaty ratification.'],
        ['isolationism vs. internationalism', 'Strategic divide between avoiding foreign entanglements (isolationism) and actively shaping global order through alliances (internationalism).'],
        ['unilateralism vs. multilateralism', 'Debate over acting alone to preserve freedom of action (unilateralism) versus coordinating through coalitions like NATO or the UN (multilateralism).'],
        ['War Powers oversight debates', 'Constitutional clashes between presidential Commander-in-Chief authority and Congress\'s Article I power to declare war and fund troops.'],
        ['parliamentary system', 'Democratic system fusing executive and legislative power by drawing the prime minister and cabinet from the parliamentary majority.'],
        ['authoritarian regime', 'Non-democratic system concentrating unchecked authority in a single ruler or ruling party without free elections or independent courts.'],
      ],
      ['civ-g12-u6-foreign-policy-toolkit'],
      [
        P(
          'International Engagement & Alliances vs. Global Restraint',
          'Comparing Viewpoints',
          'Analyze competing foreign-policy schools: multilateral internationalism (*NATO*, foreign aid) versus strategic restraint and unilateral flexibility.'
        ),
      ],
      {
        paragraphs: [
          '## Soft Power, Hard Power, and Security Institutions',
          'Conducting **foreign policy** requires balancing **soft power vs. hard power** across diplomacy, trade, and security. Soft power leverages **diplomacy**, cultural exchange, and **foreign aid** to build durable partnerships, whereas hard power applies coercive **economic sanctions** or military force. Inside the executive branch, the **Department of State & Defense** coordinate embassies and armed forces alongside **intelligence agencies (CIA / NSA)** and the National Security Council, while **alliances (NATO)** anchor collective defense across Europe and North America.',
          '## Treaties, Executive Agreements, and War Powers',
          'Constitutional checks create persistent friction between Article I and Article II abroad. Because formal **treaties** demand a two-thirds Senate supermajority, presidents rely heavily on **executive agreements** for trade, climate, and security pacts—a flexible tool that nonetheless lacks treaty permanence when administrations change. Simultaneously, **War Powers oversight debates** recur whenever presidents order overseas airstrikes or deployments without explicit congressional war declarations, prompting bipartisan efforts to update decades-old Authorizations for Use of Military Force (AUMFs) and enforce the 1973 War Powers Resolution.',
          '## Grand Strategy: Internationalism vs. Restraint',
          'Beneath daily crises lie deeper strategic divides over **isolationism vs. internationalism** and **unilateralism vs. multilateralism**—asking when the United States should lead global coalitions versus acting alone or pulling back.',
          '> **Competing Viewpoints.** Internationalists and multilateralists argue that NATO alliances, foreign aid, and shared international rules deter major-power war, stabilize global trade routes vital to American prosperity, and share security burdens among allies. Advocates of restraint and unilateral flexibility counter that open-ended commitments invite "forever wars," encourage allies to free-ride on U.S. taxpayers, and divert trillions from domestic infrastructure and fiscal health.',
          '## Democratic Accountability Abroad',
          'Ultimately, congressional power of the purse, Senate treaty and nomination checks, and public debate ensure that even urgent national-security decisions remain tethered to constitutional accountability. Moreover, twenty-first-century threats—ranging from cyberattacks on critical infrastructure and semiconductor supply-chain competition to climate diplomacy and pandemic preparedness—increasingly blur traditional boundaries between domestic economic policy and national security.',
          '## Balancing Power Across Institutions',
          'Inside Washington, effective strategy requires coordination across the **Department of State & Defense**, **intelligence agencies (CIA / NSA)**, the Treasury Department\'s sanctions offices, and congressional oversight committees. When presidents bypass Senate treaty ratification through **executive agreements** or deploy forces under disputed **War Powers oversight debates**, critics warn of an unchecked executive, whereas defenders emphasize speed and deterrence in fast-moving crises. How future administrations and Congress calibrate **soft power vs. hard power**, **alliances (NATO)**, and the balance between international engagement and strategic restraint will define America\'s global role for decades to come. Equally important, public scrutiny of defense budgets, trade sanctions, and foreign-aid outcomes ensures that foreign policy does not remain insulated inside closed executive-branch briefings. When voters, journalists, and members of Congress ask tough questions about treaty commitments, diplomatic goals, and the human and fiscal costs of military interventions, they reinforce the Constitution\'s design of shared foreign-affairs authority between the presidency and the legislature across changing global eras. At the same time, rapid technological shifts—from cyber warfare and space defense to artificial-intelligence supply chains—demand agile executive diplomacy paired with transparent congressional oversight. Balancing decisive national-security leadership with constitutional checks and balances ensures that America\'s foreign-policy toolkit serves both global stability and democratic accountability at home. Across diplomatic summits, economic sanctions packages, and NATO defense commitments, presidents and members of Congress must continually justify overseas strategies to an informed electorate whose taxes, trade jobs, and military families bear the real-world consequences of global leadership. Ultimately, combining soft-power diplomacy, strategic alliances, and targeted deterrence under clear legislative oversight strengthens both national security and constitutional democracy, proving that effective foreign policy depends on democratic debate as well as executive coordination. Comparing institutions globally also underscores how the U.S. **presidential system**—built on separate elections and Article I–II checks—contrasts with a **parliamentary system**, where the prime minister is drawn from the legislative majority to fuse executive and legislative action, and with an **authoritarian regime**, where concentrated, unchecked power operates without free elections or independent judicial limits.'
        ]
      }
    ),
    S(
      'Citizenship, Civic Duty & Public Participation',
      [
        'Democratic self-government pairs mandatory civic duty with voluntary civic responsibility and accessible naturalization.',
        'Citizens influence laws across the five-stage public policy cycle using town halls, public comment, and grassroots organizing.',
        'Policymakers and citizens weigh trade-offs through cost–benefit analysis of policy and media literacy.',
        'Debates over civic strategy contrast incremental institutional reform with peaceful protest and civil disobedience.',
      ],
      [
        ['civic duty', 'Legal obligations required of citizens, including paying taxes, obeying laws, and serving on juries when summoned.'],
        ['civic responsibility', 'Voluntary civic habits—voting, volunteering, and staying informed—that sustain democratic communities.'],
        ['naturalization', 'Legal process enabling lawful permanent residents to earn U.S. citizenship through residency, civics testing, and a constitutional oath.'],
        ['public policy cycle', 'Five-stage cycle—problem identification, agenda setting, adoption, implementation, and evaluation—governing public policy.'],
        ['civil disobedience', 'Intentional, nonviolent violation of an unjust law paired with accepting legal penalties to prompt moral and legal reform.'],
        ['grassroots organizing', 'Mobilizing local residents into coalitions to lobby lawmakers, petition agencies, or turn out voters.'],
        ['town halls & public comment', 'Formal civic venues where residents question officials and submit feedback on proposed agency regulations.'],
        ['cost–benefit analysis of policy', 'Systematic evaluation comparing a policy\'s projected economic and social benefits against its fiscal costs and unintended trade-offs.'],
        ['media literacy & evaluating competing sources', 'Civic skill of verifying primary evidence, spotting bias, and comparing credible sources across political perspectives.'],
      ],
      ['civ-g12-u6-public-policy-cycle'],
      [
        P(
          'Institutional Reform vs. Protest and Civil Disobedience',
          'Comparing Viewpoints',
          'Evaluate whether incremental institutional reform (voting, public comment, litigation) or nonviolent civil disobedience (*Letter from Birmingham Jail*) is more effective at driving lasting change.'
        ),
      ],
      {
        paragraphs: [
          '## Citizenship, Duties, and Naturalization',
          'Every constitutional system relies on citizens who sustain institutions between elections. American citizenship combines **civic duty**—legal obligations such as paying taxes, obeying statutes, and serving on juries—with **civic responsibility**, including voting, community volunteering, and informed debate. Through **naturalization**, millions of immigrants who fulfill residency rules, pass English and civics exams, and swear allegiance to the Constitution enter full civic membership.',
          '## The Public Policy Cycle and Cost–Benefit Analysis',
          'Citizens turn ideas into law by navigating the **public policy cycle**. Residents and **grassroots organizing** coalitions identify problems and push them onto the agenda, after which lawmakers and agencies conduct **cost–benefit analysis of policy**—weighing projected benefits against fiscal costs, enforcement burdens, and unintended side effects. Under the Administrative Procedure Act, citizens also shape implementation directly through **town halls & public comment** before voters and courts evaluate results.',
          '## Media Literacy in a Polarized Era',
          'Effective participation also requires **media literacy & evaluating competing sources**. In an era of algorithmic social feeds, partisan outlets, and AI-generated content, citizens who cross-check primary documents, nonpartisan data, and opposing arguments resist manipulation and hold leaders accountable on facts rather than slogans.',
          '> **Competing Viewpoints.** Institutional reformers argue that voting, commenting on regulations, lobbying legislators, and filing lawsuits produce stable, lawful reforms backed by democratic majorities. Defenders of protest and **civil disobedience**—grounded in Thoreau and Dr. Martin Luther King Jr.\'s *Letter from Birmingham Jail*—counter that when entrenched power blocks equal rights, peaceful noncooperation is essential to awaken public conscience and force stalled institutions to act.',
          '## Conclusion: Active Self-Government',
          'From local school-board budgets and state ballot measures to Supreme Court litigation and foreign-policy oversight, American civics demonstrates that constitutional liberty and equal protection endure only when each generation steps into the public square informed, engaged, and committed to self-government. Across every stage of the **public policy cycle**, citizens possess multiple access points—voting in primaries and general elections, testifying at **town halls & public comment** hearings, organizing grassroots coalitions, and demanding **cost–benefit analysis of policy** that weighs fiscal and human trade-offs honestly.',
          '## Sustaining Constitutional Democracy',
          'Equally vital is cultivating **media literacy & evaluating competing sources** so voters can verify claims, resist algorithmic polarization, and distinguish factual reporting from partisan spin. Whether citizens choose incremental institutional reform or principled **civil disobedience** when legal channels fail, active participation transforms constitutional principles from abstract text into living democratic practice—ensuring that government at the local, state, and national levels remains accountable to the governed. Across every decade of American history, from town meetings and jury boxes to federal rulemaking dockets and nonviolent civil-rights marches, democratic progress has depended on ordinary residents refusing to remain passive spectators. By mastering how institutions operate, evaluating competing evidence carefully, and engaging respectfully yet persistently with elected officials, graduating students carry forward the ongoing work of constitutional self-government in a diverse republic. Whether working inside city halls, state legislatures, federal agencies, and courtrooms—or organizing grassroots coalitions and peaceful protests to challenge unjust policies—informed citizens form the essential foundation of American democracy. Ultimately, every unit of civics—from founding compromises and federalism to civil rights, elections, and local participation—converges on a single enduring truth: constitutional government works only as well as the citizens who sustain it. When graduating students apply media literacy, evaluate policy trade-offs, vote in every election, and defend equal rights in their communities, they renew the constitutional experiment for the next generation. Whether participating through town halls, public-comment dockets, jury duty, or peaceful grassroots organizing, informed citizens ensure that self-government remains vibrant, fair, transparent, responsive, and accountable across every branch and level of American constitutional democracy for future generations nationwide.'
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
