// u5-honors.mjs — Unit 5: Political Parties, Elections, Media & Interest Groups [Honors Track]
import { S, C, R, P } from './authoring.mjs';

const ch12 = C(
  'Voting Rights, Behavior & Turnout',
  'How has voting expanded across American history, and what laws, demographics, and decision models shape who actually casts a ballot?',
  R({
    vocabCheck: [
      '15th, 17th, 19th, 24th & 26th Amendments',
      'Voting Rights Act of 1965',
      'rational-choice voting',
      'retrospective voting',
      'prospective voting',
      'straight-ticket vs. split-ticket',
      'political efficacy',
      'swing states',
    ],
    timelineOrder: [
      '15th Amendment (1870) bars racial discrimination in voting rights',
      '19th Amendment (1920) guarantees women\'s suffrage nationwide',
      'Voting Rights Act of 1965 bans literacy tests and enforces ballot access',
      '26th Amendment (1971) lowers the national voting age to eighteen',
    ],
    visualAnalysis: [
      'Using the Models of Voting Behavior grid, compare how a voter using retrospective voting evaluates an incumbent differently from a voter using prospective voting.',
    ],
    checkUnderstanding: [
      'Why were constitutional amendments like the 15th and 24th insufficient on their own until Congress passed the Voting Rights Act of 1965?',
      'How do registration rules, demographics, and political efficacy explain why turnout drops sharply in midterm elections?',
      'Why do presidential campaigns concentrate disproportionately on swing states rather than visiting all fifty states equally?',
    ],
    discussion: [
      'Should states prioritize convenient ballot access (such as automatic registration and mail voting) or stricter verification rules (such as photo ID requirements)?',
      'Does low youth voter turnout reflect apathy, registration barriers, or weak political efficacy?',
    ],
    writingPrompt:
      'Write a comparative paragraph evaluating how two voting-behavior models (such as retrospective voting and party-line voting) help explain swings between presidential and midterm election outcomes.',
  }),
  [
    S(
      'Expanding Suffrage & Models of Voting Behavior',
      [
        'Constitutional amendments and the Voting Rights Act of 1965 steadily dismantled property, racial, sex, poll-tax, and age barriers to voting.',
        'Voters evaluate candidates through rational-choice, retrospective, prospective, and party-line models.',
        'Straight-ticket vs. split-ticket voting patterns shape whether one party controls both the White House and Congress.',
        'Modern election policy debates weigh expanding registration and mail-voting access against strict voter ID and ballot-security rules.',
      ],
      [
        ['15th, 17th, 19th, 24th & 26th Amendments', 'Amendments extending suffrage regardless of race (15th), creating direct Senate elections (17th), guaranteeing women\'s vote (19th), banning poll taxes (24th), and setting voting age at 18 (26th).'],
        ['Voting Rights Act of 1965', 'Landmark federal law outlawing literacy tests and authorizing federal oversight to protect minority voting access.'],
        ['rational-choice voting', 'Voting based on what a citizen calculates best serves their personal, economic, or policy self-interest.'],
        ['party-line voting', 'Supporting candidates of a single preferred party across the ballot based on party loyalty.'],
        ['retrospective voting', 'Evaluating an incumbent party\'s past performance—such as economic growth or foreign crises—to decide whether to reward or replace them.'],
        ['prospective voting', 'Evaluating candidates based on predictions about how their campaign promises and future policies will perform.'],
        ['straight-ticket vs. split-ticket', 'Straight-ticket voting backs one party for all offices; split-ticket voting chooses candidates from different parties on the same ballot.'],
      ],
      ['civ-g12-u5-voting-models-grid'],
      [
        P(
          'Expanding Voting Access vs. Strict Ballot Security',
          'Comparing Viewpoints',
          'Contrast arguments for mail voting and automatic registration to increase participation with arguments for strict photo voter ID laws to protect ballot integrity.'
        ),
      ],
      {
        paragraphs: [
          '## Expanding Constitutional Suffrage',
          'The original Constitution left voter qualifications largely to the states, allowing most legislatures to restrict ballots to white male property owners. Over two centuries, social movements and constitutional amendments transformed the electorate. The **15th, 17th, 19th, 24th & 26th Amendments** prohibited racial disenfranchisement, established direct Senate elections, secured women\'s suffrage, abolished federal poll taxes, and lowered the voting age to eighteen during the Vietnam War. Yet formal amendments alone failed to stop Jim Crow literacy tests, white primaries, and violent intimidation until grassroots civil-rights pressure produced the **Voting Rights Act of 1965**, which outlawed discriminatory tests and deployed federal registrars across covered jurisdictions to protect minority ballot access.',
          '## Models of Voting Behavior',
          'Political scientists identify four major models explaining how citizens choose candidates. Under **rational-choice voting**, voters weigh party platforms against their own economic or policy interests. With **retrospective voting**, citizens look backward at the incumbent administration\'s record on inflation, jobs, or peace and punish or reward the party in power. By contrast, **prospective voting** looks forward, weighing candidates\' future plans for taxes, healthcare, or climate policy. Finally, **party-line voting** uses party identification as an informational shortcut, producing **straight-ticket vs. split-ticket** outcomes depending on whether voters back one party down the entire ballot or cross party lines—a choice that frequently shapes divided government between Congress and the White House.',
          '> **Competing Viewpoints.** Voting-rights advocates argue that states should expand mail-in ballots, early voting, and automatic registration so shift workers, students, and rural residents can vote easily without losing wages or facing long lines. Election-security advocates counter that strict photo voter ID laws, shorter mail-ballot windows, and regular voter-roll audits prevent fraud, deter abuse, and strengthen public confidence in close elections.',
          '## State Rules and Democratic Legitimacy',
          'Because Article I gives states primary responsibility for administering elections, rules on registration deadlines, polling locations, and ballot verification vary significantly across state lines. After the Supreme Court\'s *Shelby County v. Holder* (2013) ruling ended federal preclearance of state voting changes, legislatures passed sharply divergent laws—some expanding automatic and mail registration, others tightening ID and drop-box rules. Every legislative and judicial decision on how ballots are cast and counted directly influences both who participates and how legitimate voters perceive final election results to be across federal, state, and local contests nationwide.',
          'Ultimately, understanding how suffrage expanded and how voters apply rational-choice, retrospective, prospective, and party-line reasoning reveals why American election outcomes can shift dramatically between cycles. When economic conditions tighten or major cultural debates intensify, swing voters reconsider party loyalties while state election rules determine how easily new and infrequent voters can reach the polls and cast counted ballots across local, state, and national races.'
        ]
      }
    ),
    S(
      'Voter Turnout & Political Efficacy',
      [
        'Voter turnout in the United States consistently lags behind many peer democracies, especially outside presidential years.',
        'Turnout drops steeply between presidential vs. midterm elections as media coverage narrows and casual voters stay home.',
        'Demographics, state registration rules, and political efficacy strongly shape who participates and which states receive campaign attention.',
        'Winner-take-all electoral rules concentrate presidential campaign spending and voter outreach inside competitive swing states.',
      ],
      [
        ['voter turnout', 'Percentage of eligible citizens who cast ballots in a given election.'],
        ['presidential vs. midterm elections', 'Four-year presidential contests with higher participation versus off-year congressional and state elections with lower turnout.'],
        ['demographics', 'Population traits—including age, education, income, and race—strongly correlated with voting participation.'],
        ['political efficacy', 'Citizen\'s belief that they understand politics and that their participation can influence government decisions.'],
        ['registration rules', 'State laws governing deadlines, residency, and ID requirements that citizens must satisfy before casting a ballot.'],
        ['swing states', 'Competitive battleground states where narrow polling margins give either major party a realistic chance to win electoral votes.'],
        ['political socialization', 'Lifelong process by which family, schools, peers, and media shape a citizen\'s core political values and party attachments.'],
        ['liberal', 'Ideology generally supporting government regulation, social safety nets, and civil-rights protections to promote equality and public welfare.'],
        ['conservative', 'Ideology generally favoring free markets, limited federal regulation, traditional social institutions, and strong national defense.'],
        ['libertarian', 'Ideology emphasizing maximum individual liberty and minimal government intervention in both economic markets and personal lifestyle choices.'],
        ['public opinion polls', 'Scientific surveys measuring citizens\' attitudes on candidates, policies, and government performance.'],
        ['random sampling', 'Polling method ensuring every person in a target population has an equal chance of being selected so results reflect the broader public.'],
      ],
      [],
      [
        P(
          'Mandatory or Automatic Voting vs. Freedom Not to Participate',
          'Comparing Viewpoints',
          'Contrast arguments for compulsory or automatic voting to boost democratic legitimacy with arguments defending the individual freedom to abstain.'
        ),
      ],
      {
        paragraphs: [
          '## Turnout Gaps and Registration Rules',
          'Even after legal barriers to suffrage fell, **voter turnout** in the United States remained lower than in many comparable democracies. Because American **registration rules** historically required citizens to register weeks in advance rather than registering automatically, millions of eligible adults miss deadlines when they move or change jobs, even after federal "Motor Voter" reforms eased registration at DMVs. Turnout also diverges sharply between **presidential vs. midterm elections**: roughly 60 to 66 percent of eligible voters cast ballots in modern presidential races, compared with roughly 40 to 50 percent in midterm congressional elections, even though midterms decide control of Congress, statehouses, and key ballot measures.',
          '## Demographics, Efficacy, and Swing States',
          'Participation varies predictably across **demographics**. Older citizens, homeowners, and college graduates vote at significantly higher rates than adults aged 18 to 29 or lower-income renters. Political scientists link these disparities to **political efficacy**: citizens who believe elected officials ignore ordinary people—or who live in safe one-party states rather than competitive **swing states** where campaigns invest heavily in field offices, door-knocking, and television outreach—often conclude that a single ballot makes little difference.',
          '> **Competing Viewpoints.** Reformers who favor automatic registration, Election Day holidays, or compulsory voting like Australia argue that near-universal turnout strengthens democratic legitimacy and forces lawmakers to serve young and working-class voters rather than only high-turnout demographics. Opponents counter that choosing not to vote is a protected form of political expression and warn that mandatory voting forces disengaged citizens to cast arbitrary ballots without genuine civic interest or preparation.',
          '## Policy Consequences of Unequal Turnout',
          'Because campaign strategists and lawmakers closely track voter rolls, uneven turnout carries real policy consequences. Programs favored by reliable older voters—such as Social Security and Medicare—enjoy fierce bipartisan protection, whereas priorities important to younger or lower-income nonvoters, including student-loan policy, childcare, or affordable housing, frequently struggle for legislative urgency until new mobilization drives shift who shows up on Election Day and persuade candidates to broaden their coalitions across generations and income brackets.',
          'At the same time, turnout varies sharply across regions and election types because local ballot measures, state constitutional amendments, and competitive congressional races can either energize infrequent voters or leave safe-district residents feeling ignored. Expanding civic education, simplifying registration transfers when citizens move, offering extended early-voting hours, and clarifying how local offices affect schools, policing, and taxes are among the most widely debated strategies for raising political efficacy without sacrificing voluntary choice. In states that have adopted automatic DMV registration or mail-in ballots, turnout among working adults has often risen modestly, though demographic gaps between older homeowners and younger renters remain a defining feature of American elections. Long before citizens reach the polls, **political socialization** through family, schools, peers, and media shapes their political identity. Voters commonly sort into **liberal** views (supporting active government programs and economic regulation), **conservative** views (favoring lower taxes, free enterprise, and traditional institutions), or a **libertarian** perspective that seeks minimal government in both economic markets and personal life. To measure how the broader electorate views these competing ideas between elections, campaigns and journalists rely on **public opinion polls** built on **random sampling**, ensuring every eligible resident has an equal chance of selection so a thousand respondents can accurately represent millions of voters.'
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
      'critical elections / realignment',
      'winner-take-all',
      'interest groups',
      'amicus curiae briefs',
      'free-rider problem',
    ],
    timelineOrder: [
      'New Deal realignment (1932) builds durable Democratic coalition around federal relief',
      'Civil Rights & Southern realignment (1960s–1980s) shifts regional party coalitions',
      'FECA (1974) & rise of modern PACs institutionalize interest-group campaign donations',
      'Digital grassroots mobilization transforms party primaries and social movements in the 2000s–2020s',
    ],
    visualAnalysis: [
      'Using the Linkage Institutions Hub diagram, explain how citizens and policymakers influence each other through parties, interest groups, elections, and media.',
    ],
    checkUnderstanding: [
      'How do winner-take-all rules and single-member districts reinforce the American two-party system against third parties?',
      'What is a critical election or party realignment, and how has candidate-centered campaigning weakened traditional party bosses?',
      'How does the free-rider problem challenge large public-interest groups compared with narrower business or professional associations?',
    ],
    discussion: [
      'Do interest groups and amicus curiae briefs help courts and lawmakers make better-informed decisions, or do they give wealthy organizations unfair leverage?',
      'Would ranked-choice voting or proportional representation make third parties viable without destabilizing government?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting how political parties and interest groups operate as linkage institutions, noting one strength and one limitation of each.',
  }),
  [
    S(
      'Two-Party System, Platforms & Third Parties',
      [
        'Linkage institutions—especially political parties—recruit candidates, craft a party platform, and connect voters to lawmakers.',
        'Single-member, winner-take-all election rules sustain a durable two-party system and limit third parties.',
        'Critical elections and party realignment periodically reshape voter coalitions, as in 1932 or the late-twentieth-century South.',
        'Modern candidate-centered campaigns rely on primaries, personal fundraising, and media rather than traditional party bosses.',
      ],
      [
        ['linkage institutions', 'Channels—parties, interest groups, elections, and media—connecting citizens\' preferences to government policymakers.'],
        ['political parties', 'Organizations that recruit candidates, mobilize voters, and organize legislatures to win office and enact policy.'],
        ['party platform', 'Formal statement of a party\'s core principles and policy goals adopted at its national convention.'],
        ['two-party system', 'Electoral system dominated by two major parties holding nearly all federal and state offices.'],
        ['third parties', 'Minor parties outside the Democratic and Republican Parties that champion ideological or single-issue alternatives.'],
        ['critical elections / realignment', 'Rare elections marking sharp, lasting shifts in party coalitions and ideological alignments (e.g., 1932).'],
        ['candidate-centered campaigns', 'Modern campaigns run by a candidate\'s personal staff and donors rather than party machines.'],
        ['winner-take-all', 'Electoral rule awarding all seats or electors in a district or state to the single top vote-getter.'],
      ],
      ['civ-g12-u5-linkage-institutions-hub'],
      [
        P(
          'Two-Party Stability vs. Third-Party Choice',
          'Comparing Viewpoints',
          'Contrast arguments that a two-party system fosters broad coalitions and stability with third-party critiques that it narrows voter choice.'
        ),
      ],
      {
        paragraphs: [
          '## Parties as Linkage Institutions',
          'In a vast republic, citizens rely on **linkage institutions** to translate public preferences into government action. **Political parties** perform this role by recruiting candidates, mobilizing volunteers, organizing legislative majorities, and adopting a **party platform** that signals where the party stands on taxes, healthcare, civil rights, and foreign policy. Over the past half-century, primary elections and television shifted power away from party bosses toward **candidate-centered campaigns**, where contenders build personal donor networks, hire independent consultants, and craft individual media brands even while running under a party label.',
          '## Winner-Take-All Rules and Realignment',
          'Unlike European parliaments that use proportional representation, the United States uses single-member districts and **winner-take-all** rules—meaning a candidate who finishes second with 49 percent wins zero seats. That structure sustains a **two-party system** and penalizes **third parties**, whose supporters often fear splitting the vote and electing their least-preferred major opponent, alongside steep state ballot-access petition rules. Still, voter coalitions are not frozen: during **critical elections / realignment**, such as Franklin D. Roosevelt\'s 1932 New Deal coalition or late-twentieth-century shifts in Southern and working-class voting, major parties reinvent themselves around new coalitions.',
          '> **Competing Viewpoints.** Defenders of the two-party system argue that forcing diverse groups to compromise inside two big-tent coalitions produces stable governing majorities and moderates extreme factions before Election Day. Critics and third-party advocates counter that two dominant parties suppress ideological diversity, enforce rigid partisanship, and erect high ballot-access barriers that leave millions of independent voters unrepresented.',
          '## Third-Party Influence on the National Agenda',
          'Even without winning the presidency, third parties—from the nineteenth-century Populists and Progressives to Ross Perot\'s 1992 Reform campaign—frequently force major parties to address neglected issues like farm relief, women\'s suffrage, environmental protection, or federal deficits before those movements fade or get absorbed into major-party platforms. Meanwhile, inside Congress, party leadership and whip systems continue to organize committees and legislative agendas every session.',
          'As partisan sorting has grown sharper over recent decades, voters increasingly view party labels as clear signals of ideological identity rather than loose regional coalitions. Yet tension persists inside both major parties between pragmatic moderates seeking broad general-election appeal and energized primary activists demanding uncompromising platform loyalty—a dynamic that continually reshapes congressional leadership, primary races, and national party conventions. Meanwhile, election reformers in several states and cities have experimented with ranked-choice voting or top-two nonpartisan primaries to reduce the spoiler effect and encourage broader coalition building. Whether those reforms expand nationwide or the traditional two-party structure endures, political parties remain essential for organizing legislative majorities, recruiting thousands of local and national candidates, and giving voters a coherent governing choice across changing political eras and regional realignments.'
        ]
      }
    ),
    S(
      'Interest Groups, Lobbying & Social Movements',
      [
        'Interest groups influence legislation and agency rules through lobbying, PAC donations, and amicus curiae briefs.',
        'Large public-interest groups often struggle with the free-rider problem when nonmembers enjoy benefits without paying dues.',
        'Social movements rely on grassroots mobilization—marches, boycotts, and digital organizing—when insider lobbying falls short.',
        'Debates over interest groups pit pluralist First Amendment advocacy against concerns over unequal wealth and insider access.',
      ],
      [
        ['interest groups', 'Organizations sharing common policy goals that seek to influence government without nominating their own candidates.'],
        ['lobbying', 'Direct persuasion of lawmakers, congressional staff, and executive agencies using data, testimony, and personal advocacy.'],
        ['PACs', 'Political action committees raising voluntary member donations to contribute capped hard-money funds to candidates.'],
        ['social movements', 'Sustained grassroots campaigns using protests, boycotts, and civic organizing to demand systemic change.'],
        ['*amicus curiae* briefs', '"Friend of the court" legal briefs filed by interest groups to inform judges about broader policy impacts in appellate cases.'],
        ['free-rider problem', 'Challenge faced by large groups when individuals enjoy collective benefits (like clean air) without joining or paying dues.'],
        ['grassroots mobilization', 'Organizing everyday citizens to contact lawmakers, rally, or boycott to demonstrate broad public pressure.'],
      ],
      [],
      [
        P(
          'Vital Citizen Advocacy vs. Unequal Insider Influence',
          'Comparing Viewpoints',
          'Contrast pluralist arguments that interest groups amplify citizen voices with elite-theory critiques of wealthy lobbyists and insider access.'
        ),
      ],
      {
        paragraphs: [
          '## Inside Lobbying, PACs, and the Courts',
          'While parties seek to control government offices, **interest groups** aim to shape specific laws, agency rules, and court decisions. Trade associations, labor unions, environmental nonprofits, and civil-rights organizations rely on **lobbying**—supplying lawmakers and bureaucratic agencies with specialized research, economic data, and draft statutory language. Groups also reinforce allies through **PACs**, which donate capped hard-money funds to supportive candidates, and influence the judiciary by filing ***amicus curiae* briefs** ("friend of the court" arguments) urging Supreme Court justices to adopt or overturn specific constitutional and statutory precedents.',
          '## The Free-Rider Problem and Grassroots Movements',
          'Not all groups organize with equal ease. Narrow business or professional associations can quickly mobilize a handful of wealthy firms, whereas broad consumer or environmental groups face the **free-rider problem**: because everyone benefits from cleaner air or lower utility rates whether or not they pay membership dues, many citizens skip joining. To overcome free-riding, large organizations offer selective benefits like magazines, insurance, or discounts—while broader **social movements** rely on **grassroots mobilization** such as boycotts, marches, and viral campaigns to rally ordinary citizens into visible public pressure.',
          '> **Competing Viewpoints.** Pluralist defenders argue that interest groups exercise First Amendment petition rights, educate overworked legislators on technical issues, and let diverse minorities counterbalance one another across Congress and agencies. Critics counter that well-funded corporate and industry groups enjoy vastly greater access through revolving-door lobbyists, skewing tax, regulatory, and healthcare policy toward wealthy insiders while underrepresenting low-income communities.',
          '## Pluralism and Democratic Fairness',
          'Ultimately, interest groups, PACs, and social movements illustrate both the promise and the tension of Madisonian pluralism: competing factions keep policy debate energetic and responsive to organized citizens, yet unequal financial resources continually test whether Congress serves the broad public interest or narrow special interests. Balancing First Amendment advocacy with strict lobbying disclosure remains a central challenge of modern governance.',
          'When grassroots movements overcome collective-action barriers through moral urgency, coalition building, and persistent public protest, they demonstrate that organized citizens can still reshape national priorities even without massive lobbying budgets. Across congressional hearings, agency comment periods, and Supreme Court dockets, the interplay between insider lobbyists and grassroots activists defines how effectively linkage institutions represent a diverse society. Historically, movements ranging from women\'s suffrage and labor organizing to the 1960s civil-rights marches and modern environmental campaigns proved that sustained public mobilization can transform reluctant institutions. At the same time, federal ethics rules—requiring lobbyists to register, disclose client spending, and wait before lobbying former colleagues—aim to curb undue insider influence while preserving citizens\' constitutional right to petition their government, ensuring that pluralist competition remains open to emerging community coalitions, grassroots nonprofits, and everyday citizens across every branch of government.'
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
      'front-loading',
      'Electoral College',
      'incumbency advantage',
      'Bipartisan Campaign Reform Act (BCRA, 2002)',
      'super PACs',
      'dark money',
      'agenda setting',
      'gatekeeping',
      'partisan media & echo chambers',
    ],
    timelineOrder: [
      'BCRA / McCain-Feingold (2002) bans unregulated "soft money" donations to national parties',
      'Citizens United v. FEC (2010) strikes down limits on independent corporate and union spending',
      'Rise of Super PACs and 501(c)(4) dark-money groups reshapes campaign spending in 2012–2024',
      'Algorithmic social-media feeds overtake print and broadcast news for millions of voters',
    ],
    visualAnalysis: [
      'Using the Electoral College Flow graphic and Campaign Finance chart, explain how winner-take-all rules and independent Super PAC spending combine to shape modern presidential campaigns.',
    ],
    checkUnderstanding: [
      'How do open vs. closed primaries and front-loading affect which candidates win major-party nominations?',
      'How did the Bipartisan Campaign Reform Act (2002) and later super PACs/dark money reshape how campaigns are funded?',
      'How do gatekeeping, horse-race coverage, and partisan media echo chambers alter how voters evaluate candidates?',
    ],
    discussion: [
      'Should unlimited independent campaign spending by corporations, unions, and wealthy donors be protected as First Amendment speech, or capped to prevent undue influence?',
      'Do fact-checking and algorithmic transparency curb online misinformation without threatening free expression?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting traditional watchdog journalism with modern partisan media and algorithmic social-media echo chambers.',
  }),
  [
    S(
      'Primaries, Electoral College & Campaign Finance',
      [
        'States use open vs. closed primaries or a caucus—often compressed by front-loading—to award convention delegates.',
        'The 538-member Electoral College requires 270 electoral votes to win, concentrating general-election strategy in swing states.',
        'Following the Bipartisan Campaign Reform Act (2002), Supreme Court rulings enabled unlimited independent spending by super PACs and dark money nonprofits.',
        'Campaign finance debates pit First Amendment political-speech protections against concerns over big-donor influence.',
      ],
      [
        ['open vs. closed primaries', 'Nominating contests where open primaries welcome all voters and closed primaries restrict ballots to registered party members.'],
        ['caucus', 'Local party meeting where voters gather in person to debate candidates and choose convention delegates.'],
        ['Electoral College', '538-member constitutional body where winning 270 state-based electoral votes elects the president.'],
        ['incumbency advantage', 'Electoral edge held by sitting officeholders due to name recognition, donor networks, and constituent service.'],
        ['super PACs', 'Independent expenditure-only committees allowed to raise and spend unlimited sums without coordinating directly with candidates.'],
        ['front-loading', 'States\' practice of scheduling primaries earlier in the calendar to gain media attention and influence the nomination.'],
        ['Bipartisan Campaign Reform Act (BCRA, 2002)', '2002 federal law banning unregulated "soft money" to national political parties and restricting pre-election issue ads.'],
        ['soft money', 'Unregulated donations once given to political parties for "party-building" activities before BCRA\'s 2002 ban.'],
        ['dark money', 'Political spending by 501(c)(4) nonprofits that do not have to disclose their donors publicly.'],
      ],
      ['civ-g12-u5-electoral-college-flow', 'civ-g12-u5-campaign-finance-chart'],
      [
        P(
          'Free Speech in Campaigns vs. Limiting Big-Donor Influence',
          'Comparing Viewpoints',
          'Contrast arguments defending independent campaign spending as protected First Amendment speech with arguments for strict limits on wealthy donors.'
        ),
      ],
      {
        paragraphs: [
          '## Nominations, Front-Loading, and the Electoral College',
          'Presidential candidates first compete for convention delegates in **open vs. closed primaries** or a local **caucus**, where states increasingly practice **front-loading**—moving primaries to February or March to maximize early influence, favoring well-funded frontrunners with national name recognition. In congressional races, sitting members also benefit from **incumbency advantage**, winning over 85 to 90 percent of House races through name recognition, donor networks, and franking privileges. For the presidency, the **Electoral College** requires 270 of 538 electoral votes; because 48 states use winner-take-all rules, a candidate can win the national popular vote yet lose the presidency, as happened in 2000 and 2016.',
          '## From BCRA (2002) to Super PACs and Dark Money',
          'Campaign finance law has shifted dramatically over two decades. Congress passed the **Bipartisan Campaign Reform Act (BCRA, 2002)** to ban unregulated **soft money** donations to national parties and restrict pre-election corporate issue ads. However, after Supreme Court rulings struck down limits on independent corporate and union spending in 2010, outside **super PACs** proliferated, raising unlimited funds from wealthy donors and unions for attack ads so long as they avoid direct coordination with campaigns. Alongside them, 501(c)(4) groups spend **dark money**—unlimited sums without publicly disclosing donors.',
          '> **Competing Viewpoints.** Supporters of deregulation argue that spending money to broadcast political ideas is core First Amendment speech, warning that strict caps favor entrenched incumbents and large media corporations over grassroots challengers. Reformers counter that unlimited super PACs and undisclosed dark money erode public trust, amplify billionaire donors, and make elected officials more responsive to mega-donors than ordinary constituents.',
          '## Impact on Modern Campaigns',
          'Together, primary calendars, Electoral College winner-take-all math, and billions in outside spending shape which candidates survive early primaries, which battleground states dominate fall television advertising, and how accountable winners feel to everyday voters once in office. Ongoing debates over public financing, donor disclosure, and Electoral College reform show that the rules of elections remain as contested as the candidates themselves.',
          'Meanwhile, the growth of small-dollar digital fundraising has partially reshaped campaign strategy, enabling grassroots candidates to raise millions from thousands of individual contributors without relying exclusively on party committees. Still, because super PACs and dark-money nonprofits can flood competitive swing states with negative advertisements during the final weeks before Election Day, campaign finance reform remains a central constitutional and policy debate. At the same time, critics of the Electoral College point out that winner-take-all rules leave voters in solidly Democratic or Republican states largely ignored by presidential nominees, whereas defenders warn that replacing the Electoral College with a national popular vote would weaken federalism and encourage candidates to focus solely on densely populated metropolitan areas rather than building broad geographic coalitions across rural, suburban, and urban states alike.'
        ]
      }
    ),
    S(
      'Mass Media, Watchdog Journalism & Digital Politics',
      [
        'Mass media shape public priorities through agenda setting, gatekeeping, and investigative watchdog reporting.',
        'Excessive horse-race coverage often crowds out deep policy analysis during tight election cycles.',
        'Partisan media and echo chambers deepen ideological sorting, even as fact-checking and social media reshape political debate.',
        'Digital platforms democratize grassroots organizing while raising sharp concerns over misinformation and algorithmic polarization.',
      ],
      [
        ['mass media', 'Broadcast, print, and digital outlets communicating news and political commentary to wide public audiences.'],
        ['agenda setting', 'Media influence over which issues the public and lawmakers perceive as most urgent based on coverage volume.'],
        ['watchdog role', 'Investigative reporting that monitors government officials and exposes corruption, waste, or abuse of power.'],
        ['horse-race coverage', 'Campaign reporting focused on poll standings, fundraising totals, and strategy rather than substantive policy debates.'],
        ['social media', 'Interactive digital platforms allowing candidates, activists, and citizens to share political content directly.'],
        ['gatekeeping', 'Editorial power of newsrooms—now weakened by social media—to decide which stories and voices reach the public.'],
        ['partisan media & echo chambers', 'Ideologically slanted outlets and online spaces where audiences encounter viewpoints reinforcing their existing beliefs.'],
        ['fact-checking', 'Independent verification of political claims and viral rumors by journalists and nonpartisan organizations.'],
      ],
      [],
      [
        P(
          'Digital Democratization vs. Misinformation & Polarization',
          'Comparing Viewpoints',
          'Contrast arguments that social media empowers marginalized voices and grassroots organizing with concerns over algorithmic misinformation and polarization.'
        ),
      ],
      {
        paragraphs: [
          '## Agenda Setting, Gatekeeping, and the Watchdog Role',
          'Citizens rely on **mass media** to monitor distant institutions and hold officials accountable. Through **agenda setting** and traditional **gatekeeping**, editors and producers decide which crises—from inflation and healthcare costs to Supreme Court nominations—receive front-page attention and which topics fade from view. At its finest, journalism fulfills a **watchdog role**, uncovering government corruption—from Watergate to modern procurement and campaign scandals—while educating voters on complex legislative trade-offs before Election Day.',
          '## Horse-Race Coverage and Partisan Echo Chambers',
          'Yet competitive media markets also distort political coverage. During campaigns, outlets frequently prioritize **horse-race coverage**—tracking daily poll fluctuations, fundraising hauls, and campaign-trail gaffes—over deep budget, tax, or foreign-policy analysis. Meanwhile, cable networks and **social media** have fueled **partisan media & echo chambers**, allowing citizens to consume only commentary that confirms their pre-existing beliefs and dismiss opposing viewpoints. Professional **fact-checking** organizations work to debunk false viral claims, though polarized audiences often distrust fact-checkers aligned against their preferred party.',
          '> **Competing Viewpoints.** Advocates of digital politics argue that social media broke old corporate gatekeeping, letting young activists, local candidates, and marginalized communities bypass expensive TV ads and mobilize supporters directly. Critics counter that engagement-driven algorithms reward outrage and conspiracy theories, eroding shared civic facts and deepening partisan hostility across families and communities.',
          '## Media Literacy in Modern Democracy',
          'As short-form video, podcasts, and AI-generated content accelerate information flows, democratic resilience depends increasingly on citizens\' ability to verify primary sources, distinguish news reporting from opinion commentary, and recognize how economic and algorithmic incentives shape the headlines on their screens every day. Voters who seek out diverse, credible reporting help sustain an informed electorate capable of holding leaders accountable.',
          'At the same time, the decline of local newspapers—often called "news deserts"—has reduced watchdog coverage of city councils, school boards, and state legislatures, making it easier for local mismanagement to go unnoticed. Supporting independent local journalism alongside strong media-literacy habits in schools and communities has therefore become essential to preserving healthy linkage between citizens and government at every level of federalism. Moreover, because campaigns increasingly rely on targeted digital ads, podcasts, and influencer partnerships rather than traditional network broadcasts, voters must work harder to evaluate source credibility, distinguish funded political messaging from independent reporting, and seek out contrasting perspectives before casting their ballots. Ultimately, a vibrant press and an informed, media-literate public work together to keep democratic institutions transparent, responsive, and accountable between elections as well as on Election Day. Strengthening local reporting, verifying primary evidence before sharing viral claims, and encouraging open civic dialogue across ideological divides remain essential to healthy democratic linkage in an increasingly fast-moving digital media environment across communities nationwide.'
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
