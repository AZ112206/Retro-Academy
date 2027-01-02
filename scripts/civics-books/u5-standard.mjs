// u5-standard.mjs — Unit 5: Political Parties, Elections, Media & Interest Groups [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch12 = C(
  'Voting Rights, Behavior & Turnout',
  'How has voting expanded across American history, and what laws, demographics, and decision models shape who actually casts a ballot?',
  R({
    vocabCheck: [
      '15th, 17th, 19th, 24th & 26th Amendments',
      'Voting Rights Act of 1965',
      'rational-choice voting',
      'party-line voting',
      'voter turnout',
      'presidential vs. midterm elections',
      'demographics',
    ],
    checkUnderstanding: [
      'How did constitutional amendments and the Voting Rights Act of 1965 expand the right to vote over time?',
      'What is the difference between rational-choice voting and party-line voting?',
      'Why is voter turnout consistently higher in presidential elections than in midterm elections?',
    ],
    discussion: [
      'How can states expand convenient access to the ballot while also maintaining strong confidence in election security?',
    ],
  }),
  [
    S(
      'Expanding Suffrage & Models of Voting Behavior',
      [
        'Constitutional amendments and the Voting Rights Act of 1965 steadily expanded suffrage to Black Americans, women, and eighteen-year-olds.',
        'Voters choose candidates using different decision models, including rational-choice voting and party-line voting.',
        'Modern election debates balance expanding mail or early voting access with strict ballot-security rules such as voter ID.',
      ],
      [
        ['15th, 17th, 19th, 24th & 26th Amendments', 'Constitutional amendments expanding suffrage by race (15th), direct Senate elections (17th), sex (19th), banning poll taxes (24th), and lowering the voting age to 18 (26th).'],
        ['Voting Rights Act of 1965', 'Landmark federal law banning literacy tests and protecting minority voting access nationwide.'],
        ['rational-choice voting', 'Casting a ballot based on what a voter believes best serves their personal or economic self-interest.'],
        ['party-line voting', 'Supporting candidates from the same political party up and down the ballot based on party loyalty.'],
      ],
      ['civ-g12-u5-voting-models-grid'],
      [
        P(
          'Expanding Voting Access vs. Strict Ballot Security',
          'Comparing Viewpoints',
          'Compare arguments for mail voting and automatic registration to boost access with arguments for strict voter ID laws to protect ballot integrity.'
        ),
      ],
      {
        paragraphs: [
          'When the Constitution took effect in 1789, most states restricted voting to white, property-owning men. Over the next two centuries, reform movements transformed American democracy through the **15th, 17th, 19th, 24th & 26th Amendments**, which barred racial voting discrimination, created direct Senate elections, guaranteed women\'s suffrage, abolished poll taxes in federal races, and lowered the voting age to eighteen. Because many Southern states still used literacy tests and intimidation to block Black voters, Congress passed the **Voting Rights Act of 1965**, banning discriminatory tests and empowering federal oversight.',
          'Once citizens enter the voting booth, political scientists identify distinct ways they decide whom to support. Under **rational-choice voting**, citizens weigh candidates\' platforms and cast ballots for whichever policy outcomes best advance their personal, family, or economic interests. By contrast, **party-line voting** relies on long-term party identification as a shortcut, leading citizens to back their preferred party\'s candidates across federal, state, and local offices.',
          'In competing viewpoints, modern lawmakers clash over how states should run elections. Voting-access advocates support automatic registration, expanded early voting, and no-excuse mail ballots so working families, students, and rural residents face fewer barriers. Election-security advocates counter that strict photo voter ID laws, regular voter-roll maintenance, and limits on mail ballots are necessary to prevent fraud and build public trust in close outcomes.',
          'Together, the expansion of suffrage and ongoing debates over registration rules show that voting rights remain active rather than settled. Every state law on polling hours, mail ballots, early voting centers, and photo ID checks directly shapes who participates in choosing local, state, and national leaders. Understanding both the constitutional amendments that opened the ballot box and the decision models voters use helps explain why turnout and election results shift from one cycle to the next.'
        ]
      }
    ),
    S(
      'Voter Turnout & Political Efficacy',
      [
        'Voter turnout measures the percentage of eligible citizens who cast ballots in an election.',
        'Turnout is significantly higher in presidential vs. midterm elections due to media attention and perceived stakes.',
        'Demographics such as age, education, and income strongly influence who votes and how confident citizens feel about their political efficacy.',
      ],
      [
        ['voter turnout', 'The percentage of eligible citizens who actually cast ballots in a given election.'],
        ['presidential vs. midterm elections', 'National elections held every four years for president versus congressional and state elections held two years later with lower turnout.'],
        ['demographics', 'Measurable population characteristics—such as age, education, income, and race—that correlate with voting rates.'],
        ['political efficacy', 'A citizen\'s belief that their vote and political participation can meaningfully influence government decisions.'],
        ['political socialization', 'Lifelong process by which family, schools, peers, and media shape a citizen\'s core political values and beliefs.'],
        ['liberal', 'Political ideology generally favoring active government action to address economic inequality, protect civil rights, and fund social programs.'],
        ['conservative', 'Political ideology generally favoring limited government intervention in the economy, traditional institutions, and strong national defense.'],
      ],
      [],
      [
        P(
          'Mandatory or Automatic Voting vs. Freedom Not to Participate',
          'Comparing Viewpoints',
          'Compare arguments for compulsory or automatic voting to raise turnout with arguments defending a citizen\'s right to abstain.'
        ),
      ],
      {
        paragraphs: [
          'Having the legal right to vote does not guarantee that every citizen will cast a ballot. Across the United States, **voter turnout**—the share of eligible adults who actually vote—typically trails that of many European democracies. Turnout rises sharply during **presidential vs. midterm elections**: roughly 60 percent or more of eligible voters participate when the presidency is on the ballot, whereas off-year midterm races for Congress, governors, and state legislatures often draw far fewer voters despite deciding major local policies.',
          'Several **demographics** strongly predict who shows up on Election Day. Older Americans, college graduates, and higher-income households consistently vote at higher rates than young adults, renters, and lower-income workers. One major factor behind these gaps is **political efficacy**—whether citizens believe government listens to ordinary people and that their individual ballot actually matters in a crowded election.',
          'In competing viewpoints, some reformers propose automatic voter registration, making Election Day a national holiday, or even adopting compulsory voting like Australia to boost democratic legitimacy and ensure elected officials represent the entire public. Critics respond that forcing citizens to vote violates individual liberty—including the right to abstain as a form of political expression—and worry that unwilling voters may cast uninformed ballots.',
          'Because elected officials pay close attention to reliable voters, differences in turnout directly shape public policy. Programs favored by reliable senior voters—such as Social Security and Medicare—enjoy strong bipartisan protection, whereas issues affecting younger or lower-income nonvoters, such as student debt, childcare, or affordable housing, often receive less attention in Congress and state capitals until grassroots campaigns mobilize new participants on Election Day. Increasing voter registration and civic education helps ensure that elected lawmakers hear from every generation and economic group across the community. Before citizens ever cast a ballot, **political socialization**—the lifelong influence of family, schools, peers, and media—shapes their core beliefs about government. In American politics, many voters align along a spectrum between **liberal** views, which generally favor active federal programs to expand healthcare, regulate business, and promote social equality, and **conservative** views, which generally favor lower taxes, free markets, individual responsibility, and traditional institutions.'
        ]
      }
    ),
  ]
);

const ch13 = C(
  'Linkage Institutions: Political Parties & Interest Groups',
  'How do political parties, third parties, and interest groups connect citizens to government—and why do they sometimes struggle to represent everyone equally?',
  R({
    vocabCheck: [
      'linkage institutions',
      'political parties',
      'party platform',
      'two-party system',
      'third parties',
      'interest groups',
      'lobbying',
      'PACs',
    ],
    checkUnderstanding: [
      'How do political parties and interest groups act as linkage institutions between citizens and government?',
      'Why does the United States have a durable two-party system despite frequent frustration from voters?',
      'How do lobbying, PACs, and social movements each try to influence lawmakers?',
    ],
    discussion: [
      'Do political parties and interest groups strengthen democracy by organizing voters, or weaken it by increasing polarization and insider influence?',
    ],
  }),
  [
    S(
      'Two-Party System, Platforms & Third Parties',
      [
        'Linkage institutions such as political parties connect everyday citizens to government officials and policy debates.',
        'Parties write a party platform, recruit candidates, and build broad coalitions inside a durable two-party system.',
        'Third parties rarely win national office under single-member, winner-take-all rules, yet they frequently introduce new issues.',
      ],
      [
        ['linkage institutions', 'Channels—including political parties, interest groups, elections, and media—that connect citizens to government policymakers.'],
        ['political parties', 'Organized groups that recruit candidates, run campaigns, and organize government to win elections and enact policies.'],
        ['party platform', 'Formal statement of a political party\'s core principles, goals, and policy positions adopted at its national convention.'],
        ['two-party system', 'Political system dominated by two major parties—currently the Democratic and Republican Parties—holding nearly all elected offices.'],
        ['third parties', 'Minor political parties outside the two major parties that champion specific causes or ideological alternatives.'],
      ],
      ['civ-g12-u5-linkage-institutions-hub'],
      [
        P(
          'Two-Party Stability vs. Third-Party Choice',
          'Comparing Viewpoints',
          'Compare arguments that a two-party system builds stable majorities with third-party critiques that two parties limit voter choice.'
        ),
      ],
      {
        paragraphs: [
          'In a nation of more than 330 million people, citizens rely on **linkage institutions**—such as elections, the media, interest groups, and parties—to communicate their priorities to lawmakers and hold officials accountable. **Political parties** play a central organizing role by recruiting candidates, mobilizing volunteers, raising campaign funds, and guiding voters with a shared **party platform** that outlines stances on taxes, healthcare, foreign policy, education, and civil rights.',
          'Unlike many democracies with multi-party parliaments, the United States operates a **two-party system** dominated by Democrats and Republicans. Because most American elections award seats to the single candidate who wins the most votes in a district, voters often hesitate to back **third parties** such as the Libertarian or Green Parties out of fear of "wasting" their vote or helping their least-preferred major candidate win.',
          'In competing viewpoints, defenders of the two-party system argue that forcing diverse coalitions to compromise before Election Day produces stable governing majorities and prevents fragile extremist coalitions. Critics and third-party advocates counter that two dominant parties limit genuine voter choice, ignore emerging issues, and lock out independent voices through steep ballot-access rules and debate thresholds.',
          'Even without winning the presidency, third parties have repeatedly reshaped American politics by spotlighting causes—from women\'s suffrage and labor rights to balanced budgets and environmental protection—that major parties eventually adopt to win back restless voters and expand their governing coalitions. Moreover, party organizations inside Congress and state legislatures coordinate committee assignments, legislative calendars, and floor votes, helping voters hold an entire governing coalition accountable on Election Day rather than trying to track hundreds of disconnected individual officeholders across the ballot. Without party labels, voters would have to research every candidate\'s background independently before casting each vote.'
        ]
      }
    ),
    S(
      'Interest Groups, Lobbying & Social Movements',
      [
        'Interest groups unite citizens, businesses, or professions to influence government policy without running their own candidates.',
        'Groups use lobbying, campaign contributions through PACs, and public campaigns to persuade lawmakers and agencies.',
        'Grassroots social movements mobilize ordinary citizens through marches, boycotts, and protests to demand systemic change.',
      ],
      [
        ['interest groups', 'Organizations of people sharing common policy goals who seek to influence government decisions without nominating candidates.'],
        ['lobbying', 'Direct persuasion of lawmakers, staff, and agency officials by paid or volunteer advocates sharing data and policy arguments.'],
        ['PACs', 'Political action committees formed by interest groups, unions, or corporations to raise and donate capped campaign funds to candidates.'],
        ['social movements', 'Sustained grassroots efforts by citizens using protests, boycotts, and organizing to push for broad social or political change.'],
      ],
      [],
      [
        P(
          'Vital Citizen Advocacy vs. Unequal Insider Influence',
          'Comparing Viewpoints',
          'Contrast arguments that interest groups give citizens a collective voice with concerns that wealthy lobbyists exercise unequal influence.'
        ),
      ],
      {
        paragraphs: [
          'While political parties seek to win elections, **interest groups** focus on shaping specific laws and government regulations. Environmental organizations, labor unions, business associations, and civil-rights groups gather members who share a common goal and hire specialists to practice **lobbying**—meeting with congressional staff, testifying at committee hearings, and providing technical research on complex bills.',
          'Interest groups also participate in elections by forming **PACs** (political action committees), which collect voluntary donations from members and contribute limited funds directly to supportive candidates. Outside Washington, broader **social movements**—from the 1960s civil-rights marches to modern environmental and gun-policy campaigns—rely on grassroots rallies, petitions, and boycotts to pressure elected leaders when traditional lobbying falls short.',
          'In competing viewpoints, defenders of pluralist democracy argue that interest groups protect First Amendment petition rights by helping everyday citizens pool resources and educate busy lawmakers on how bills affect real communities. Critics warn that well-funded corporate and trade groups enjoy disproportionate insider access, hiring former officials and drowning out lower-income residents who lack professional lobbyists.',
          'Together, parties, interest groups, and social movements create constant competition over the national agenda. How effectively Congress regulates lobbying transparency, cooling-off periods, and campaign donations directly shapes whether public policy reflects broad citizen needs or narrow special interests across federal and state governments. When everyday citizens join neighborhood associations, write letters to representatives, or participate in peaceful demonstrations, they strengthen pluralist democracy and remind lawmakers that organized public pressure can balance well-funded corporate lobbying in both state capitals and Washington, ensuring that ordinary voices remain part of everyday policymaking. Public disclosure laws also help voters track which groups fund campaigns and meet with elected officials.'
        ]
      }
    ),
  ]
);

const ch14 = C(
  'Elections, Campaign Finance & the Media',
  'How do primaries, the Electoral College, campaign spending, and modern digital media shape who wins office and how the public perceives politics?',
  R({
    vocabCheck: [
      'open vs. closed primaries',
      'caucus',
      'Electoral College',
      'incumbency advantage',
      'super PACs',
      'mass media',
      'agenda setting',
      'watchdog role',
    ],
    checkUnderstanding: [
      'How do primaries and caucuses narrow the field before the Electoral College decides the presidency?',
      'Why do incumbents usually enjoy an advantage in congressional elections, and how do super PACs spend money?',
      'What roles do agenda setting, horse-race coverage, and watchdog journalism play in shaping voter opinions?',
    ],
    discussion: [
      'Should the United States keep the Electoral College to preserve federalism, or replace it with a national popular vote?',
    ],
  }),
  [
    S(
      'Primaries, Electoral College & Campaign Finance',
      [
        'States select party nominees through open vs. closed primaries or local party meetings called a caucus.',
        'The 538-member Electoral College requires 270 electoral votes to win the presidency, concentrating campaigns in competitive states.',
        'Supreme Court rulings allow super PACs to spend unlimited sums independently, sparking debate over free speech versus big-donor influence.',
      ],
      [
        ['open vs. closed primaries', 'Nominating elections where open primaries let any registered voter participate, while closed primaries restrict voting to registered party members.'],
        ['caucus', 'Local party meeting where members gather in person to debate and choose delegates for a candidate.'],
        ['Electoral College', 'Constitutional system of 538 state-appointed electors in which a candidate needs 270 electoral votes to win the presidency.'],
        ['incumbency advantage', 'Electoral edge enjoyed by current officeholders due to name recognition, donor networks, and constituent service.'],
        ['super PACs', 'Independent expenditure-only committees allowed to raise and spend unlimited funds on elections without coordinating with candidates.'],
      ],
      ['civ-g12-u5-electoral-college-flow', 'civ-g12-u5-campaign-finance-chart'],
      [
        P(
          'Free Speech in Campaigns vs. Limiting Big-Donor Influence',
          'Comparing Viewpoints',
          'Compare arguments that political spending is protected First Amendment speech with arguments for capping big-donor spending.'
        ),
      ],
      {
        paragraphs: [
          'Running for president or Congress begins long before November. State parties narrow the field through **open vs. closed primaries**—allowing either all voters or only registered party members to choose nominees—while a few states use a **caucus**, where neighbors gather to debate and select delegates. In congressional races, sitting lawmakers frequently benefit from **incumbency advantage**, leveraging name recognition and donor lists to win reelection.',
          'In presidential elections, voters do not choose the president directly; instead, they select electors in the **Electoral College**. Out of 538 total electors—equal to each state\'s congressional delegation plus three for Washington, D.C.—a candidate must win at least 270 electoral votes. Because most states award all their electors to the statewide popular-vote winner, candidates focus heavily on competitive swing states.',
          'Modern campaigns also cost billions of dollars, leading to intense debate over **super PACs**, which can raise and spend unlimited money on ads so long as they do not coordinate directly with candidates. In competing viewpoints, free-speech defenders argue that spending money to share political messages is protected by the First Amendment and lets groups counter incumbent advantages. Critics warn that unlimited spending lets wealthy donors and corporations drown out ordinary voters and pressure elected officials.',
          'Together, primary rules, Electoral College math, and campaign finance laws determine who runs, where campaigns travel, which issues dominate national elections every two and four years, and how accountable elected leaders remain to everyday constituents. Because most states award all their electoral votes to the statewide winner, candidates often spend weeks campaigning in a handful of competitive swing states while largely skipping safely Democratic or Republican states, fueling ongoing debate over whether to keep the Electoral College or adopt a national popular vote.'
        ]
      }
    ),
    S(
      'Mass Media, Watchdog Journalism & Digital Politics',
      [
        'Mass media and social media serve as vital links between citizens and government through agenda setting and investigative reporting.',
        'Journalists fulfill a watchdog role by exposing corruption, though critics note excessive horse-race coverage of polls.',
        'Social media empowers grassroots voices while raising concerns about misinformation and online echo chambers.',
      ],
      [
        ['mass media', 'Traditional and digital communication outlets—television, newspapers, radio, and online platforms—reaching broad public audiences.'],
        ['agenda setting', 'Media power to influence which issues the public and lawmakers view as most urgent by choosing what to cover.'],
        ['watchdog role', 'Investigative journalism function that monitors government officials and exposes corruption, waste, or abuse of power.'],
        ['horse-race coverage', 'Election reporting that focuses on polls, fundraising, and strategy rather than candidates\' substantive policy proposals.'],
        ['social media', 'Interactive digital platforms enabling candidates, activists, and citizens to share political messages directly.'],
      ],
      [],
      [
        P(
          'Digital Democratization vs. Misinformation & Polarization',
          'Comparing Viewpoints',
          'Contrast arguments that social media empowers everyday voices with concerns that algorithms spread misinformation and deepen polarization.'
        ),
      ],
      {
        paragraphs: [
          'Most citizens experience national politics through **mass media** rather than in person. By deciding which stories lead the evening news or social feeds, journalists exercise **agenda setting**—shaping which problems voters and lawmakers treat as top priorities. At its best, journalism also performs a vital **watchdog role**, investigating official misconduct, tracking campaign promises, and holding leaders accountable to the public.',
          'During campaigns, however, news outlets often rely heavily on **horse-race coverage**, emphasizing who is ahead in daily polls, who raised the most money, or which gaffe went viral rather than analyzing healthcare, tax, or foreign-policy details. Meanwhile, **social media** platforms have transformed political communication by letting candidates and grassroots activists bypass traditional editors and speak directly to millions of voters in real time.',
          'In competing viewpoints, digital-democracy advocates argue that online platforms lower barriers for young organizers, independent candidates, and underrepresented communities to mobilize supporters quickly and affordably without needing expensive television commercials. Critics counter that profit-driven algorithms reward outrage over nuance, trapping users in partisan bubbles and accelerating the spread of false claims during high-stakes elections.',
          'As news consumption shifts from print and broadcast networks to smartphones and short-form video, media literacy has become essential for democratic citizenship. Voters who compare multiple credible sources, check primary evidence, and separate policy facts from viral spin help keep public debate grounded and hold elected officials accountable. Understanding how journalists select headlines, why campaigns emphasize poll numbers, and how social-media feeds amplify emotional posts empowers citizens to make informed decisions rather than reacting passively to partisan slogans or misleading political advertisements. Supporting reliable local reporting also helps communities monitor school boards, city councils, and state lawmakers effectively.'
        ]
      }
    ),
  ]
);

export default {
  number: 5,
  title: 'Political Parties, Elections, Media & Interest Groups',
  period: 'Voting → Parties → Campaigns & Media',
  chapters: [ch12, ch13, ch14],
};
