// u3-standard.mjs — Unit 3: The Three Branches & Bureaucracy [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch5 = C(
  'Congress: The Legislative Branch',
  'How is Congress structured to represent the public, and how do committees, leadership, and rules shape which bills become law?',
  R({
    vocabCheck: [
      'bicameralism',
      'apportionment',
      'gerrymandering',
      'standing committees',
      'filibuster',
      'cloture',
    ],
    checkUnderstanding: [
      'How do apportionment, redistricting, and gerrymandering affect representation in the House of Representatives?',
      'Why do most proposed bills fail in standing committees before ever reaching a floor vote?',
      'How do the Speaker of the House, the Senate Majority Leader, and the filibuster shape lawmaking?',
    ],
    discussion: [
      'Should members of Congress vote strictly according to what their local voters want, or should they rely on their own judgment?',
    ],
  }),
  [
    S(
      'Structure, Representation & Congressional Elections',
      [
        'Congress uses bicameralism, dividing lawmaking between the population-based House of Representatives and the equal-state Senate.',
        'Every ten years, census counts guide apportionment and state redistricting, which parties sometimes manipulate through gerrymandering.',
        'Incumbency advantage gives sitting lawmakers high reelection rates through name recognition, fundraising, and constituent service.',
      ],
      [
        ['bicameralism', 'A two-house legislative structure, dividing Congress into the House of Representatives and the Senate.'],
        ['House of Representatives', 'The 435-member lower chamber of Congress, apportioned by state population with two-year terms.'],
        ['Senate', 'The 100-member upper chamber of Congress, giving every state two senators serving staggered six-year terms.'],
        ['apportionment', 'The decennial reallocation of the 435 House seats among states based on U.S. Census population counts.'],
        ['redistricting', 'The redrawing of congressional district boundaries within each state after census apportionment.'],
        ['gerrymandering', 'Drawing district lines to give one political party or group an unfair electoral advantage.'],
        ['incumbency advantage', 'The built-in electoral edge held by current officeholders due to name recognition, fundraising, and constituent casework.'],
      ],
      ['civ-g12-u3-gerrymandering-grid'],
      [
        P(
          'Delegate Model vs. Trustee Model of Representation',
          'Comparing Viewpoints',
          'Compare the delegate view that lawmakers must mirror district opinion with Edmund Burke\'s trustee argument for independent judgment.'
        ),
      ],
      {
        paragraphs: [
          '## A Two-Chamber Legislature',
          'Article I of the Constitution creates **bicameralism**, splitting federal lawmaking between two distinct chambers with different terms and constituencies. The **House of Representatives** contains 435 members elected every two years from local districts, keeping lawmakers closely tied to shifting public opinion and giving the House power to originate revenue bills and bring impeachment charges. By contrast, the **Senate** seats 100 members—two per state—serving staggered six-year terms to encourage broader deliberation and oversee treaties and presidential nominations.',
          '## Census Counts, District Maps, and Reelection',
          'Every ten years, federal census counts trigger **apportionment**, redistributing the 435 House seats as state populations grow or shrink. State legislatures or commissions then handle **redistricting**, redrawing district maps so each district holds roughly equal population. When the party in power draws twisted boundaries to favor its own candidates, critics call the practice **gerrymandering**. Even in competitive maps, sitting members enjoy a strong **incumbency advantage**, winning reelection at high rates thanks to established campaign donors, franking mail privileges, committee seniority, and helping voters solve problems with federal agencies.',
          '> **Competing Viewpoints.** Voters and political theorists debate how representatives should decide their votes. Supporters of the delegate model argue that lawmakers must mirror the majority wishes of their constituents on every major bill. Defenders of the trustee model counter that citizens elect representatives to study complex issues full-time and exercise independent judgment for the long-term national good.',
          '## Representation in Practice',
          'Together, staggered terms, district mapping, and high incumbent reelection rates shape who sits in Congress and how responsive lawmakers remain. Because House members face voters every two years while senators serve six-year terms representing entire states, the two chambers often react very differently to the same national debate. Understanding how those electoral rules operate helps voters evaluate both local representation and national legislative turnover across election cycles.'
        ]
      }
    ),
    S(
      'Committees, Lawmaking & the Federal Budget',
      [
        'Moving a bill to law requires surviving standing committees, floor debate, and identical passage in both chambers.',
        'The Speaker of the House and Senate Majority Leader control floor schedules and party priorities.',
        'Senators can delay votes with a filibuster unless sixty senators invoke cloture, while a veto override requires two-thirds in both houses.',
      ],
      [
        ['bill to law', 'The multi-step legislative process requiring committee review, House and Senate passage, and presidential action.'],
        ['standing committees', 'Permanent congressional committees—such as Judiciary or Appropriations—that review, amend, or table bills by topic.'],
        ['Speaker of the House', 'The presiding officer and leader of the House majority party, controlling committee assignments and floor scheduling.'],
        ['Senate Majority Leader', 'The chief spokesperson and floor scheduler for the majority party in the U.S. Senate.'],
        ['filibuster', 'A Senate tactic of extended debate used by a minority of senators to delay or block a vote on a bill.'],
        ['cloture', 'A Senate vote (requiring 60 of 100 senators) that ends a filibuster and limits further floor debate.'],
        ['veto override', 'A two-thirds vote in both the House and the Senate that enacts a bill into law despite a presidential veto.'],
      ],
      ['civ-g12-u3-bill-to-law-flowchart'],
      [
        P(
          'Senate Filibuster Protecting Minority Rights vs. Gridlock Critiques',
          'Comparing Viewpoints',
          'Weigh arguments that the 60-vote threshold forces bipartisan compromise against critiques that it stalls majority-backed legislation.'
        ),
      ],
      {
        paragraphs: [
          '## From Proposal to Committee Gatekeepers',
          'Turning a **bill to law** is an intentionally difficult obstacle course in which most proposals fail. After a member introduces a bill, it is referred to specialized **standing committees**—permanent panels covering agriculture, defense, taxes, or justice—where subcommittees hold public hearings, gather expert testimony, and mark up text. Committees wield enormous gatekeeping power, quietly letting thousands of bills die without ever reaching a floor vote.',
          '## Party Leaders, Floor Rules, and Vetoes',
          'Bills that clear committee depend heavily on chamber leadership. In the lower chamber, the **Speaker of the House** steers the majority agenda, shapes committee rosters, and decides which bills reach the floor alongside the Rules Committee. In the upper chamber, the **Senate Majority Leader** schedules floor debate, yet individual senators enjoy far wider freedom to offer amendments or mount a **filibuster**, using unlimited debate to stall a vote. Ending a filibuster requires **cloture**, a supermajority vote of sixty senators. Once both chambers pass identical text—often after a conference committee—the president may sign or veto the measure, leaving Congress to attempt a two-thirds **veto override** in both houses.',
          '> **Competing Viewpoints.** Defenders of the Senate filibuster argue that requiring sixty votes protects minority viewpoints and forces lawmakers to build durable bipartisan consensus before changing national law. Critics reply that the modern filibuster enables partisan obstruction, prevents elected majorities from governing, and leaves urgent budget and policy problems unresolved.',
          '## Budgeting and Lawmaking Today',
          'Because Congress also controls federal taxing and spending, committee negotiations and floor standoffs frequently converge around annual appropriations bills and debt-limit debates. Most federal spending goes automatically to mandatory programs such as Social Security and Medicare, leaving lawmakers to bargain intensely over discretionary funds for defense, education, and highways. Those procedural hurdles ensure that major federal laws usually reflect broad coalition bargaining.'
        ]
      }
    ),
  ]
);

const ch6 = C(
  'The Presidency: The Executive Branch',
  'How has the American presidency expanded beyond its formal constitutional powers, and how do Congress and the courts check executive authority?',
  R({
    vocabCheck: [
      'formal (enumerated) powers',
      'Commander in Chief',
      'veto',
      'impeachment',
      'informal powers',
      'executive orders',
      'bully pulpit',
    ],
    checkUnderstanding: [
      'What are the president\'s main formal powers under Article II, and how do Congress and the Senate check them?',
      'How do executive orders and the bully pulpit allow modern presidents to shape policy without new legislation?',
      'Why do critics and defenders disagree over presidents using informal powers during periods of congressional gridlock?',
    ],
    discussion: [
      'When Congress is deadlocked, should a president use executive orders to solve pressing problems, or wait for lawmakers to pass legislation?',
    ],
  }),
  [
    S(
      'Constitutional Powers & Checks on the President',
      [
        'Article II grants the president formal (enumerated) powers as chief executive, diplomat, and Commander in Chief.',
        'Key unilateral and legislative tools include issuing pardons, vetoing bills, or using a pocket veto at session\'s end.',
        'Congress checks executive appointments and treaties through Senate confirmation and can remove officials via impeachment.',
      ],
      [
        ['formal (enumerated) powers', 'Constitutional authorities explicitly granted to the president in Article II, such as vetoing bills and commanding the military.'],
        ['Commander in Chief', 'The president\'s constitutional role as supreme civilian leader of the U.S. armed forces.'],
        ['veto', 'Presidential rejection of a bill passed by Congress, returning it with objections.'],
        ['pocket veto', 'An indirect veto occurring when Congress adjourns within ten days of passing a bill and the president takes no action.'],
        ['pardons', 'Presidential authority to forgive federal crimes and cancel punishments, except in cases of impeachment.'],
        ['appointments', 'Presidential power to nominate cabinet secretaries, ambassadors, and federal judges.'],
        ['Senate confirmation', 'Majority vote in the U.S. Senate required to approve presidential nominations to executive and judicial posts.'],
        ['impeachment', 'Constitutional process of House charges and Senate trial to remove a president or federal official for high crimes and misdemeanors.'],
      ],
      ['civ-g12-u3-presidential-powers-matrix'],
      [
        P(
          'Energetic Executive (*Federalist No. 70*) vs. Fears of an "Imperial Presidency"',
          'Comparing Viewpoints',
          'Contrast Alexander Hamilton\'s case for a single decisive president with modern warnings about unchecked executive war and policy power.'
        ),
      ],
      {
        paragraphs: [
          '## Article II Responsibilities',
          'Article II vests executive authority in a single president, granting **formal (enumerated) powers** designed to enforce federal laws, manage foreign relations, and represent the nation abroad. As **Commander in Chief**, the president directs the U.S. armed forces, while also holding power to grant federal **pardons**, negotiate treaties, and deliver legislative recommendations to Congress. In lawmaking, the president can block bills through a regular **veto**—sending legislation back for a possible two-thirds override—or let an end-of-session bill die via a **pocket veto** when Congress adjourns within ten days.',
          '## Congressional Checks on Executive Reach',
          'To prevent the presidency from turning into an elected monarchy, the Constitution ties key executive actions to legislative approval. The president makes high-level **appointments** to the cabinet, federal agencies, and the Supreme Court, yet nominees take office only after **Senate confirmation**, and treaties require a two-thirds Senate vote. In extreme cases of treason, bribery, or other high crimes and misdemeanors, Congress may pursue **impeachment**, with the House bringing charges and the Senate holding a removal trial.',
          '> **Competing Viewpoints.** In *Federalist No. 70*, Alexander Hamilton argued that "energy in the executive is a leading character in the definition of good government," insisting a single president provides speed, secrecy, and clear accountability. Critics of an "imperial presidency" warn that modern military deployments, broad pardons, and vast executive staffs have tilted power dangerously away from Congress.',
          '## Balancing Energy and Accountability',
          'From wartime decisions to Supreme Court nominations and federal pardons, Article II remains a constant tug-of-war between presidential initiative and legislative oversight. Even when presidents act quickly in foreign crises, Congress retains the power of the purse and the Senate confirmation process to restrain executive overreach. That ongoing friction defines the constitutional limits of executive power. A landmark test of **Commander in Chief** authority occurred during the Civil War when President Abraham Lincoln issued the *Emancipation Proclamation* (1863) as a wartime military measure freeing enslaved people in rebelling Confederate states. Because that executive order applied only to rebel territory under war powers, permanently abolishing slavery nationwide still required Congress and the states to ratify the Thirteenth Amendment (1865).'
        ]
      }
    ),
    S(
      'Modern Presidency, Executive Orders & the Bully Pulpit',
      [
        'Modern presidents rely heavily on informal powers not spelled out in the Constitution to lead the nation and manage policy.',
        'Executive orders direct federal agencies how to enforce laws, while the Executive Office of the President (EOP) coordinates White House operations.',
        'Presidents use the State of the Union and the bully pulpit—speeches, press briefings, and social media—to rally public support.',
      ],
      [
        ['informal powers', 'Presidential authorities not explicitly written in Article II, such as executive orders, public persuasion, and executive agreements.'],
        ['executive orders', 'Legally binding presidential directives instructing federal agencies on how to implement or enforce existing laws.'],
        ['State of the Union', 'Annual presidential address to Congress outlining legislative priorities and the condition of the country.'],
        ['bully pulpit', 'The president\'s unique national visibility used to shape public opinion and pressure Congress to act.'],
        ['Executive Office of the President (EOP)', 'Cluster of White House agencies—including OMB and the National Security Council—that advise and support the president.'],
      ],
      [],
      [
        P(
          'Executive Orders in Gridlock vs. Executive Overreach Bypassing Congress',
          'Comparing Viewpoints',
          'Evaluate arguments that executive orders keep government functioning during legislative deadlock against warnings that unilateral directives erode lawmaking.'
        ),
      ],
      {
        paragraphs: [
          '## Governing Beyond Explicit Text',
          'Over the past century, economic crises, global leadership, and mass media dramatically expanded the presidency through **informal powers**—tools implied by the duty to "take Care that the Laws be faithfully executed" rather than listed word for word in Article II. To manage a vast modern government and coordinate federal agencies, presidents rely on the **Executive Office of the President (EOP)**, a network of policy experts including the Office of Management and Budget and the National Security Council.',
          '## Directives and Public Persuasion',
          'Two informal tools shape daily politics in Washington. First, presidents issue **executive orders**—written directives telling federal agencies how to enforce statutes, manage federal lands, or set civil-rights rules for federal contractors without waiting for new congressional bills. Second, presidents use the **bully pulpit**, leveraging unmatched media attention to speak directly to voters through press conferences, digital platforms, and the annual **State of the Union** address to rally public support and pressure reluctant lawmakers.',
          '> **Competing Viewpoints.** Defenders of executive orders argue that when Congress is paralyzed by partisanship, presidents must use their administrative authority to protect national security, manage agencies, and respond to urgent crises. Critics counter that sweeping directives bypass elected lawmakers, upset constitutional separation of powers, and can be reversed immediately by the next president.',
          '## The Modern Rhetorical Presidency',
          'Because executive orders face judicial review by federal courts and funding limits from Congress, modern presidents combine legal directives with public persuasion. When lawmakers reject White House proposals, presidents often take their case directly to voters through televised speeches, town halls, and social media platforms. Mastering both inside-Washington negotiation and national media has become central to effective presidential leadership and public accountability across every modern administration and election cycle.'
        ]
      }
    ),
  ]
);

const ch7 = C(
  'The Federal Judiciary & Judicial Review',
  'How does the federal court system maintain independence while checking the elected branches through judicial review?',
  R({
    vocabCheck: [
      'federal court system',
      'original vs. appellate jurisdiction',
      'judicial review',
      '*Marbury v. Madison* (1803)',
      'precedent',
      '*stare decisis*',
      'judicial activism',
    ],
    checkUnderstanding: [
      'How do District Courts, Courts of Appeals, and the Supreme Court differ in original vs. appellate jurisdiction?',
      'Why was *Marbury v. Madison* (1803) a turning point for judicial review and checks and balances?',
      'How do *stare decisis*, judicial activism, and judicial restraint shape how judges decide constitutional cases?',
    ],
    discussion: [
      'Should federal judges serve for life to stay independent from politics, or should they face term limits to remain accountable to voters?',
    ],
  }),
  [
    S(
      'Court Structure, Jurisdiction & *Marbury v. Madison*',
      [
        'Article III anchors the three-tier federal court system: District Courts, Courts of Appeals, and the Supreme Court.',
        'Trial courts hold original jurisdiction, whereas appeals courts and most Supreme Court cases involve appellate jurisdiction.',
        'In *Marbury v. Madison* (1803), Chief Justice John Marshall established judicial review, letting courts strike down unconstitutional laws.',
      ],
      [
        ['federal court system', 'The three-level national judiciary: U.S. District Courts (trial), U.S. Courts of Appeals (circuit), and the U.S. Supreme Court.'],
        ['original vs. appellate jurisdiction', 'Original jurisdiction is a court\'s authority to hear a case first; appellate jurisdiction is authority to review lower-court decisions.'],
        ['judicial review', 'The power of courts to declare acts of Congress or the executive branch unconstitutional and void.'],
        ['*Marbury v. Madison* (1803)', 'Landmark Supreme Court ruling establishing judicial review by striking down part of the Judiciary Act of 1789.'],
        ['criminal law', 'Body of law in which the government prosecutes offenses against public order and safety, requiring proof beyond a reasonable doubt.'],
        ['civil law', 'Body of law resolving noncriminal disputes between private individuals or organizations—such as contracts or injuries—using a preponderance of the evidence standard.'],
      ],
      ['civ-g12-u3-federal-court-pyramid'],
      [
        P(
          'Judicial Independence via Life Tenure (*Federalist No. 78*) vs. Accountability Concerns',
          'Comparing Viewpoints',
          'Contrast Alexander Hamilton\'s defense of insulated, life-tenured judges with critiques that unelected judges hold too much power in a democracy.'
        ),
      ],
      {
        paragraphs: [
          '## Three Tiers of Federal Justice',
          'Article III establishes one Supreme Court and empowers Congress to create lower federal courts, forming a three-tier **federal court system**. At the base sit 94 U.S. District Courts, which hold **original jurisdiction**—the authority to hear trials first, weigh evidence, and use juries. Losing parties can appeal legal errors to 13 U.S. Courts of Appeals, which exercise **appellate jurisdiction** through three-judge panels reviewing lower-court records without new juries. At the apex sits the nine-member Supreme Court, hearing mostly appeals alongside rare original cases involving states or ambassadors.',
          '## *Marbury v. Madison* and Judicial Review',
          'Although Article III did not spell out how courts should handle unconstitutional statutes, ***Marbury v. Madison*** (1803) settled the question. When William Marbury sued for a judicial commission withheld by President Thomas Jefferson\'s administration, Chief Justice John Marshall ruled that part of the Judiciary Act of 1789 violated Article III—establishing **judicial review**, the power of federal courts to invalidate laws and executive acts that conflict with the Constitution.',
          '> **Competing Viewpoints.** In *Federalist No. 78*, Alexander Hamilton defended life tenure for federal judges, arguing that insulated courts—the "least dangerous" branch lacking both the sword and the purse—must protect the Constitution from temporary legislative majorities. Critics counter that allowing unelected, life-tenured justices to strike down laws passed by elected representatives raises serious democratic accountability concerns.',
          '## Guardian of Constitutional Supremacy',
          'By pairing tiered appellate review with *Marbury*\'s power of judicial review, the federal judiciary became a co-equal check on Congress and the presidency. Because the Supreme Court hears only a small fraction of appeals each year, circuit courts of appeals decide the vast majority of federal cases. Together, these courts continuously shape civil rights, federalism, and the constitutional limits of government power across the United States. Federal and state courts also handle two distinct types of cases: **criminal law**, in which government prosecutors charge individuals with offenses against society and must prove guilt *beyond a reasonable doubt*, and **civil law**, which settles private disputes over contracts, property, or personal injuries under a lower *preponderance of the evidence* standard.'
        ]
      }
    ),
    S(
      'Precedent, Judicial Philosophy & Checks on Courts',
      [
        'Courts rely on precedent and *stare decisis* ("let the decision stand") to keep constitutional law predictable.',
        'Justices disagree over judicial restraint—deferring to elected branches—versus judicial activism, which strikes down laws more readily.',
        'Congress and the president check courts through appointments, jurisdiction rules, and constitutional amendments.',
      ],
      [
        ['precedent', 'A past judicial decision that serves as an authoritative rule or guide for deciding later similar cases.'],
        ['*stare decisis*', 'Latin legal principle ("let the decision stand") directing courts to follow established precedents unless strong reasons justify reversal.'],
        ['judicial activism', 'Judicial approach in which judges willingly strike down laws or overturn precedent to protect rights or correct perceived injustices.'],
        ['judicial restraint', 'Judicial philosophy urging judges to defer to elected legislatures and avoid overturning laws unless clearly unconstitutional.'],
      ],
      [],
      [
        P(
          '*Originalism* vs. *Living Constitution* Interpretation',
          'Comparing Viewpoints',
          'Compare originalist arguments for anchoring rulings to the Constitution\'s original public meaning with living-constitution views emphasizing evolving principles.'
        ),
      ],
      {
        paragraphs: [
          '## Stability Through Precedent',
          'Because federal courts decide concrete disputes rather than writing general codes, judges rely heavily on **precedent**—earlier rulings that guide how similar cases are resolved in the future. Following **stare decisis** (*"let the decision stand"*) keeps legal rules consistent across decades so citizens, businesses, and lower courts know what the Constitution requires. Even so, the Supreme Court occasionally overturns past decisions when it concludes an earlier ruling was deeply flawed or unworkable.',
          '## Restraint, Activism, and Constitutional Checks',
          'Judges also differ sharply over how assertively courts should police the elected branches. Advocates of **judicial restraint** argue that judges should defer to Congress and state legislatures whenever a law has a reasonable constitutional basis, leaving policy choices to voters. By contrast, **judicial activism** describes a willingness to strike down statutes or overturn precedent when courts judge that constitutional rights or structural limits are at stake. Meanwhile, the elected branches check the judiciary through presidential nominations, Senate confirmations, congressional control over lower-court budgets and structure, and Article V constitutional amendments.',
          '> **Competing Viewpoints.** Proponents of *originalism* contend that judges must interpret constitutional text according to its fixed public meaning at the time it was ratified, preventing personal policy preferences from creeping into law. Defenders of a *living constitution* reply that broad phrases like "equal protection" and "cruel and unusual punishments" were written to adapt to modern society and changing understandings of justice.',
          '## Legitimacy in a Divided Era',
          'Because courts possess neither armies nor tax dollars, their authority rests heavily on public trust in impartial legal reasoning. Elected officials can also check the courts by nominating new justices, changing lower-court funding, or proposing constitutional amendments. Debates over precedent, judicial philosophy, and court checks remain central to every modern Supreme Court confirmation battle and landmark constitutional ruling.'
        ]
      }
    ),
  ]
);

const ch8 = C(
  'The Federal Bureaucracy & Policy Implementation',
  'How do federal agencies turn broad laws into everyday regulations, and who holds unelected bureaucrats accountable?',
  R({
    vocabCheck: [
      'federal bureaucracy',
      'Cabinet departments',
      'independent regulatory agencies',
      'merit system',
      'iron triangles',
      'congressional oversight',
      'appropriations (power of the purse)',
    ],
    checkUnderstanding: [
      'How do Cabinet departments, independent regulatory agencies, and government corporations differ in structure and mission?',
      'Why did the federal government replace the spoils system with a merit system for most civil servants?',
      'How do iron triangles and congressional oversight tools such as appropriations and hearings shape agency behavior?',
    ],
    discussion: [
      'Do detailed agency regulations protect public safety and consumers, or do they give unelected officials too much power over the economy?',
    ],
  }),
  [
    S(
      'Cabinet Departments, Agencies & the Merit System',
      [
        'The federal bureaucracy executes laws through fifteen Cabinet departments, independent regulatory agencies, and government corporations.',
        'Replacing the nineteenth-century spoils system (patronage), the merit system hires career civil servants by exam and expertise.',
        'Bureaucrats exercise discretion when translating broad statutes into detailed workplace, health, and environmental rules.',
      ],
      [
        ['federal bureaucracy', 'The network of federal executive departments, agencies, and commissions that administer laws and implement public policy.'],
        ['Cabinet departments', 'The fifteen major executive departments—such as Defense, Treasury, and Education—headed by presidentially appointed secretaries.'],
        ['independent regulatory agencies', 'Agencies such as the EPA, FCC, and SEC created by Congress to enforce rules in specialized sectors outside Cabinet control.'],
        ['government corporations', 'Federally owned enterprises—like the U.S. Postal Service and Amtrak—that provide public services while charging fees.'],
        ['spoils system (patronage)', 'Nineteenth-century practice of awarding government jobs to loyal political supporters of the winning party.'],
        ['merit system', 'Civil-service hiring and promotion system based on competitive exams, qualifications, and job performance rather than party loyalty.'],
      ],
      [],
      [
        P(
          'Nonpartisan Merit Experts vs. Political Responsiveness to Elected Presidents',
          'Comparing Viewpoints',
          'Weigh the benefits of nonpartisan technical expertise in agencies against arguments that elected presidents need control over federal staff.'
        ),
      ],
      {
        paragraphs: [
          '## Turning Laws Into Everyday Action',
          'Congress passes broad statutes, but the **federal bureaucracy**—roughly two million civilian employees—carries them out every day. At the top sit fifteen **Cabinet departments**, such as Defense, Justice, and Health and Human Services, led by secretaries nominated by the president and confirmed by the Senate. Alongside them, Congress created **independent regulatory agencies** like the Environmental Protection Agency (EPA) and Securities and Exchange Commission (SEC) to police specialized industries with staggered leadership terms, as well as **government corporations** such as the U.S. Postal Service and Amtrak that charge user fees for public services.',
          '## From Patronage to Professional Civil Service',
          'For much of the 1800s, presidents staffed agencies through the **spoils system (patronage)**, rewarding loyal campaign workers with federal jobs regardless of training. After a disappointed job-seeker assassinated President James Garfield in 1881, Congress shifted toward a **merit system**, requiring competitive exams and professional qualifications so career civil servants keep their jobs across changing presidential administrations.',
          '> **Competing Viewpoints.** Defenders of a strong merit-based civil service argue that nonpartisan scientists, inspectors, and economists ensure food safety, aviation standards, and Social Security checks stay free from partisan meddling. Critics contend that insulated career bureaucrats can resist policies demanded by voters and argue presidents need broader authority to hire and fire officials who implement their agenda.',
          '## Expertise and Democratic Control',
          'Balancing technical competence with democratic accountability remains the core challenge of executive administration. Because agencies write binding rules affecting daily life, workplaces, and consumers, both Congress and the White House closely watch how federal agencies operate. Laws such as the Hatch Act also bar career civil servants from partisan campaigning on the job, reinforcing public confidence in fair, nonpartisan administration across changing presidential terms and congressional majorities.'
        ]
      }
    ),
    S(
      'Iron Triangles, Issue Networks & Congressional Oversight',
      [
        'Iron triangles link bureaucratic agencies, congressional committees, and interest groups in mutually supportive policy relationships.',
        'Congress checks agencies through congressional oversight, including appropriations (power of the purse) and subpoenas & hearings.',
        'Public debate weighs expert consumer and environmental protections against concerns over excessive regulation.',
      ],
      [
        ['iron triangles', 'Tight, mutually beneficial policymaking alliances among a congressional committee, a bureaucratic agency, and an interest group.'],
        ['congressional oversight', 'Congressional monitoring of executive agencies to ensure laws are faithfully implemented and funds are properly spent.'],
        ['appropriations (power of the purse)', 'Congress\'s constitutional control over federal agency budgets, used to reward, restrict, or redirect executive programs.'],
        ['subpoenas & hearings', 'Investigative tools allowing congressional committees to compel testimony and documents from agency officials.'],
      ],
      ['civ-g12-u3-iron-triangle-diagram'],
      [
        P(
          'Expert Agency Rule-Making vs. Concerns Over Excessive Regulation',
          'Comparing Viewpoints',
          'Compare arguments that specialized agencies protect public health and markets against critiques of bureaucratic red tape and democratic accountability.'
        ),
      ],
      {
        paragraphs: [
          '## Alliances Around Policy Implementation',
          'Because agencies write detailed rules that carry the force of law, policymaking often centers on **iron triangles**—three-way relationships linking a federal agency, a specialized congressional committee, and an organized interest group. In agriculture, defense, or veterans\' affairs, committees approve agency budgets, agencies issue favorable rules, and interest groups supply campaign contributions and technical data to lawmakers. In more contested areas like climate or healthcare, wider issue networks including journalists, think tanks, and state officials also join the debate.',
          '## How Congress Holds Agencies Accountable',
          'To keep unelected officials responsive to voters, lawmakers exercise **congressional oversight**. The most decisive tool is **appropriations (power of the purse)**, because Congress can cut an agency\'s budget, block specific rules, or fund new inspectors general to audit spending. Committees also rely on **subpoenas & hearings** to question cabinet secretaries, investigate waste or misconduct, and demand internal agency records in public view.',
          '> **Competing Viewpoints.** Supporters of active agency rule-making argue that Congress lacks the time and scientific expertise to set every clean-air limit or drug safety test, making expert agencies essential for public protection. Critics warn that aggressive regulations raise costs for families and small businesses and give unelected bureaucrats lawmaking power that belongs to Congress.',
          '## Oversight in Modern Governance',
          'Alongside presidential directives, agency leadership appointments, and federal court review, congressional oversight keeps the bureaucracy anchored to constitutional checks. When whistleblowers expose waste or agencies face public criticism, committee hearings, subpoenas, and budget reviews force agencies to answer to elected lawmakers. Every debate over agency budgets, oversight hearings, or federal regulations reflects that ongoing three-branch balance in American government and keeps unelected officials accountable to citizens, taxpayers, voters, and their elected representatives in Washington, D.C. and across every state.'
        ]
      }
    ),
  ]
);

export default {
  id: 'u3',
  number: 3,
  title: 'The Three Branches & Bureaucracy',
  period: '1787 – Present',
  chapters: [ch5, ch6, ch7, ch8],
};
