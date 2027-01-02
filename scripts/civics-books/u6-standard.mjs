// u6-standard.mjs — Unit 6: State & Local Government, Foreign Policy & Civic Action [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch15 = C(
  'State & Local Government in Everyday Life',
  'How do state and local governments shape daily life—from schools and roads to taxes and voting—and how do citizens directly influence state law?',
  R({
    vocabCheck: [
      'state constitutions',
      'governor',
      'state legislatures',
      'state supreme courts',
      'municipal government',
      'county government',
      'school boards',
      'property taxes',
    ],
    checkUnderstanding: [
      'How do governors, state legislatures, and state supreme courts mirror the federal separation of powers?',
      'What is the difference between a mayor-council city government and a council-manager system?',
      'Why do local school boards and property taxes play such a large role in funding public education?',
    ],
    discussion: [
      'Should decisions about local school funding and neighborhood housing zoning be made by local voters or by statewide standards?',
    ],
  }),
  [
    S(
      'State Constitutions, Governors & Legislatures',
      [
        'Every U.S. state operates under its own state constitution, dividing authority among a governor, legislature, and state courts.',
        'State legislatures pass budgets, criminal codes, and education laws, subject to the governor\'s veto power.',
        'State supreme courts interpret state constitutions and can sometimes protect individual liberties even more broadly than federal courts.',
      ],
      [
        ['state constitutions', 'Written fundamental charters establishing each state\'s government structure, citizen rights, and limits on state power.'],
        ['governor', 'Chief executive officer of a state, elected by voters to enforce state laws, lead agencies, and propose budgets.'],
        ['state legislatures', 'Elected lawmaking bodies—bicameral in 49 states and unicameral in Nebraska—that pass state statutes and taxes.'],
        ['veto power', 'Governor\'s authority to reject bills passed by the state legislature, subject to legislative override.'],
        ['state supreme courts', 'Highest appellate courts in each state, serving as final interpreters of state laws and state constitutions.'],
      ],
      ['civ-g12-u6-state-local-hierarchy', 'civ-g12-u6-direct-democracy-tools'],
      [
        P(
          'Direct Democracy vs. Representative Filtering',
          'Comparing Viewpoints',
          'Compare arguments that ballot measures empower everyday voters directly with arguments that representative legislatures protect minority rights.'
        ),
      ],
      {
        paragraphs: [
          'While national headlines focus on Washington, D.C., most laws governing driver\'s licenses, public schools, criminal justice, and state highways are written in state capitals. Each of the fifty states operates under its own **state constitutions**, which establish the framework of state government, list specific citizen rights, and are often much longer and more frequently amended than the U.S. Constitution. Like the federal government, states divide power across three separate branches so no single official holds unchecked authority.',
          'At the head of the state executive branch stands the **governor**, who enforces state statutes, commands the state National Guard during emergencies, appoints agency leaders, and submits an annual budget. Alongside the governor, **state legislatures**—two-house bodies in forty-nine states and a single-house legislature in Nebraska—write state laws, set income and sales tax rates, and oversee state agencies. When lawmakers pass a bill, the governor may use **veto power** to block it unless the legislature gathers enough votes to override the veto.',
          'State judicial branches end at **state supreme courts**, which resolve appeals and interpret state constitutional protections. In competing viewpoints, many states also allow voters to pass laws or amend state constitutions directly at the ballot box; supporters argue direct ballot measures empower citizens when legislatures stall on popular reforms, whereas critics warn that majority-vote campaigns can overlook complex budget trade-offs or weaken protections for minority groups that representative lawmakers filter carefully.',
          'Together, state constitutions, governors, legislatures, and state courts shape everyday rights and public services across the country. Understanding how state institutions operate helps citizens see where most domestic policy decisions are actually made and how voters can hold state officials accountable through elections, petitions, and public hearings across all fifty states.'
        ]
      }
    ),
    S(
      'Local Governments, School Boards & Services',
      [
        'Local governments—including municipal and county governments—deliver essential daily services such as police, fire, water, and roads.',
        'Cities commonly organize under either a mayor-council or a council-manager structure.',
        'Elected school boards oversee public K–12 districts, relying heavily on local property taxes and state education aid.',
      ],
      [
        ['municipal government', 'City, town, or village government created by state charter to provide local services and ordinances.'],
        ['county government', 'Regional subdivision of a state that administers courts, sheriff policing, public health, and property records.'],
        ['mayor-council vs. council-manager', 'Two common city models: mayor-council splits power between an elected mayor and council, while council-manager hires a professional city manager.'],
        ['school boards', 'Elected local boards that set K–12 school district budgets, hire superintendents, and approve district policies.'],
        ['property taxes', 'Local taxes levied on real estate values, serving as the main local funding source for public schools and municipal services.'],
      ],
      [],
      [
        P(
          'Local Control vs. Statewide Equity Standards',
          'Comparing Viewpoints',
          'Compare arguments for keeping school and zoning decisions in local hands with arguments for statewide standards to promote equity and housing supply.'
        ),
      ],
      {
        paragraphs: [
          'Closest to everyday residents are local governments, which manage the streets, parks, fire stations, water pipes, and classrooms families rely on every morning. A **municipal government**—such as a city, town, or village—holds a charter from the state to pass local ordinances and run municipal services. Surrounding or encompassing cities, a **county government** coordinates regional services including sheriff patrols, county courts, public health clinics, elections, and property-tax records, especially in suburban and rural communities.',
          'Cities organize their leadership in different ways, most commonly choosing between **mayor-council vs. council-manager** systems. Under a mayor-council format, voters elect both a city council to pass local laws and a mayor to manage city departments, mirroring federal separation of powers. By contrast, a council-manager city elects a council that hires a professionally trained, nonpartisan city manager to oversee daily operations, sanitation, and budgeting efficiently.',
          'Meanwhile, independent **school boards** oversee public K–12 education, hiring superintendents, approving curricula, and managing school facilities funded largely through local **property taxes** paired with state aid. In competing viewpoints, defenders of local control argue that neighborhood parents and local voters understand their community\'s schools and housing needs best, whereas critics warn that relying on local property taxes leaves lower-income districts underfunded and allows restrictive local rules to block affordable housing.',
          'Because local elections often feature low voter turnout, attending a city council or school board meeting gives everyday citizens remarkable influence. Understanding how municipal, county, and school institutions operate empowers residents to shape the neighborhoods they live in, question local tax budgets, and advocate for safer streets, better parks, and stronger public schools for every family in the community, ensuring local tax dollars are spent fairly and transparently on neighborhood priorities.'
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
      'economic sanctions',
      'foreign aid',
      'alliances (NATO)',
      'civic duty',
      'public policy cycle',
    ],
    checkUnderstanding: [
      'How do diplomacy, treaties, foreign aid, economic sanctions, and military alliances each advance U.S. foreign policy?',
      'What roles do the Department of State and Department of Defense play in national security?',
      'What is the difference between civic duty and civic responsibility, and how does the public policy cycle work?',
    ],
    discussion: [
      'When citizens want to change an unfair law, is working through elections and courts more effective than peaceful protest, or are both necessary?',
    ],
  }),
  [
    S(
      'U.S. Foreign Policy Tools & National Security',
      [
        'U.S. foreign policy pursues national security, economic prosperity, and democratic values abroad.',
        'Presidents and the Department of State use diplomacy, treaties, foreign aid, and economic sanctions before turning to military force.',
        'Alliances such as NATO and the Department of Defense deter aggression through collective security.',
      ],
      [
        ['foreign policy', 'A nation\'s overall strategy and actions for interacting with other countries and international organizations.'],
        ['diplomacy', 'Peaceful negotiation and communication between nations conducted by ambassadors and diplomats to resolve disputes and build agreements.'],
        ['treaties', 'Formal, legally binding agreements between nations negotiated by the president and ratified by a two-thirds Senate vote.'],
        ['economic sanctions', 'Trade restrictions, tariffs, or asset freezes used to pressure foreign governments without military combat.'],
        ['foreign aid', 'Financial, humanitarian, food, or military assistance sent by the United States to support allies and stabilize developing nations.'],
        ['alliances (NATO)', 'Mutual defense partnerships—led by the North Atlantic Treaty Organization—in which members pledge to defend one another against attack.'],
        ['Department of State & Defense', 'Executive departments leading U.S. diplomacy abroad (State) and managing the armed forces for national defense (Defense).'],
        ['parliamentary system', 'Democratic system in which voters elect a legislature, and the majority party or coalition selects a prime minister from within parliament.'],
        ['authoritarian regime', 'Political system in which power is concentrated in a single leader or ruling party without free elections or constitutional checks.'],
      ],
      ['civ-g12-u6-foreign-policy-toolkit'],
      [
        P(
          'International Engagement vs. Global Restraint',
          'Comparing Viewpoints',
          'Compare arguments for active U.S. alliances and global leadership with restraint arguments for limiting overseas commitments.'
        ),
      ],
      {
        paragraphs: [
          'Beyond domestic laws, the federal government must protect national security, support global trade, and respond to crises overseas through **foreign policy**. While the president serves as Commander in Chief and chief diplomat, Congress shapes foreign affairs through funding, trade authority, and war powers. Inside the executive branch, the **Department of State & Defense** divide daily responsibilities: State Department ambassadors represent American interests at embassies worldwide, while the Defense Department oversees the armed forces from the Pentagon.',
          'Rather than relying solely on military force, leaders deploy a wide toolkit. Through **diplomacy**, envoys negotiate peace talks and trade pacts, sometimes resulting in formal **treaties** requiring a two-thirds Senate vote. The government also uses **foreign aid**—providing disaster relief, medical supplies, and economic development—to build goodwill and stability, or imposes **economic sanctions** such as asset freezes and trade bans to pressure rival regimes peacefully.',
          'To deter major conflicts, the United States maintains mutual **alliances (NATO)**, pledging collective defense with European and North American partners. In competing viewpoints, internationalists argue that strong alliances, foreign aid, and active diplomacy prevent wider wars and protect global shipping lanes that support American jobs. Restraint advocates counter that sweeping overseas commitments drain taxpayer dollars, entangle the nation in distant conflicts, and distract from pressing domestic needs at home.',
          'Ultimately, every foreign-policy crisis tests how the president and Congress balance diplomacy, economic pressure, and military deterrence. Informed citizens who follow global affairs help hold elected leaders accountable for decisions affecting both national security and peace, while recognizing how international trade, treaties, and alliances directly influence jobs, energy prices, and safety at home for everyday American families across every state and community. Comparing political systems abroad also highlights how the U.S. **presidential system**—featuring separate elections for Congress and the president with strict checks and balances—differs from a **parliamentary system**, where the prime minister is chosen from the legislative majority, and from an **authoritarian regime**, where unchecked power is concentrated in a single ruler or party without free elections.'
        ]
      }
    ),
    S(
      'Citizenship, Civic Duty & Public Participation',
      [
        'Democratic self-government relies on both legally required civic duty and voluntary civic responsibility.',
        'Immigrants become U.S. citizens through naturalization after meeting residency, civics, and oath requirements.',
        'Citizens and officials turn public concerns into laws through the five-stage public policy cycle.',
      ],
      [
        ['civic duty', 'Legal obligations required of citizens by law, including paying taxes, obeying laws, and serving on juries when summoned.'],
        ['civic responsibility', 'Voluntary actions that strengthen democratic communities, such as voting, volunteering, and staying informed on public issues.'],
        ['naturalization', 'Legal process by which a lawful permanent resident meets residency and civics requirements to become a U.S. citizen.'],
        ['public policy cycle', 'Five-step process—problem identification, agenda setting, policy adoption, implementation, and evaluation—through which public issues are addressed.'],
      ],
      ['civ-g12-u6-public-policy-cycle'],
      [
        P(
          'Institutional Reform vs. Protest and Civil Disobedience',
          'Comparing Viewpoints',
          'Compare working through voting, petitions, and courts with using peaceful protest and civil disobedience to spark urgent reform.'
        ),
      ],
      {
        paragraphs: [
          'A constitutional republic cannot run on parchment rules alone; it depends on active, informed citizens. Citizenship brings both **civic duty**—legal obligations such as paying taxes, obeying the law, and serving on a jury when called—and **civic responsibility**, which includes voluntary habits like voting, attending community meetings, volunteering, and following public debates. Immigrants who move permanently to the United States can also earn full citizenship through **naturalization**, demonstrating English proficiency, passing a U.S. civics test, and taking an oath to uphold the Constitution.',
          'When citizens want to solve a community problem—from unsafe intersections to clean-water standards—their efforts enter the **public policy cycle**. First, residents, journalists, or activists identify a problem and push lawmakers to place it on the public agenda. Next, legislatures or city councils formulate and adopt a statute or budget, executive agencies implement the rule, and voters, courts, and oversight committees evaluate whether the policy actually worked.',
          'In competing viewpoints, Americans often debate the best strategy for driving change. Institutional reformers argue that voting, filing petitions, testifying at public hearings, and bringing lawsuits produce durable, legitimate laws respected by the whole community. Supporters of direct protest and civil disobedience counter that when entrenched officials ignore marginalized voices, peaceful marches, boycotts, and nonviolent resistance are needed to awaken public conscience and force urgent action.',
          'Taken together, local engagement, national voting, and constitutional advocacy keep American democracy responsive across generations. Every student who learns how institutions work gains the tools to participate meaningfully in shaping their community and nation—whether by serving on a jury, attending town halls, volunteering locally, casting informed ballots, or organizing peaceful coalitions for reform to improve neighborhood schools, local infrastructure, and public policies across their state and nation.'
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
