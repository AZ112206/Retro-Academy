// u3-honors.mjs — Unit 3: The Three Branches & Bureaucracy [Honors Track]
import { S, C, R, P } from './authoring.mjs';

const ch5 = C(
  'Congress: The Legislative Branch',
  'How is Congress structured to represent the public, and how do committees, leadership, and rules shape which bills become law?',
  R({
    vocabCheck: [
      'bicameralism',
      'apportionment',
      'gerrymandering',
      'packing & cracking',
      'delegate vs. trustee vs. politico',
      'standing committees',
      'House Rules Committee',
      'filibuster',
      'mandatory vs. discretionary spending',
    ],
    timelineOrder: [
      'Article I creates a bicameral Congress through the Great Compromise (1787)',
      'Seventeenth Amendment establishes direct popular election of U.S. senators (1913)',
      'Supreme Court requires equal district populations ("one person, one vote") in *Baker v. Carr* (1962)',
      'Congressional Budget Act reshapes annual mandatory and discretionary spending debates (1974)',
    ],
    visualAnalysis: [
      'Examine the Gerrymandering: Packing vs. Cracking grid (civ-g12-u3-gerrymandering-grid): explain how the exact same 25-voter population produces 3–2, 5–0, or 2–3 seat outcomes depending on how district lines are drawn.',
    ],
    checkUnderstanding: [
      'How do apportionment, redistricting, packing & cracking, and majority-minority districts shape House elections?',
      'What distinguishes the delegate, trustee, and politico models of legislative representation?',
      'How do the House Rules Committee, conference committees, filibusters, and mandatory vs. discretionary spending shape federal lawmaking?',
    ],
    discussion: [
      'Compare how the House Rules Committee and the Senate filibuster reflect different philosophies of majority rule versus minority protection.',
      'Why do pork-barrel spending and logrolling persist in Congress even when voters criticize federal deficits?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting the delegate and trustee models of representation, explaining when a lawmaker might shift toward the politico approach.',
  }),
  [
    S(
      'Structure, Representation & Congressional Elections',
      [
        'Article I establishes bicameralism, pairing the 435-member House of Representatives with the 100-member Senate.',
        'Decennial census apportionment triggers state redistricting, where gerrymandering uses packing & cracking alongside debates over majority-minority districts.',
        'Incumbency advantage reinforces reelection rates, while lawmakers balance delegate vs. trustee vs. politico roles.',
        'Electoral rules and district lines profoundly shape party control and policy responsiveness.',
      ],
      [
        ['bicameralism', 'Two-chamber legislative design dividing Congress into the House of Representatives and the Senate.'],
        ['House of Representatives', '435-member lower chamber apportioned by state population with two-year terms and sole power to initiate revenue bills.'],
        ['Senate', '100-member upper chamber granting two seats per state for staggered six-year terms and power to confirm nominees and treaties.'],
        ['apportionment', 'Reallocation of the 435 House seats among states every ten years based on the U.S. Census.'],
        ['redistricting', 'Redrawing of congressional district lines within each state after decennial apportionment.'],
        ['gerrymandering', 'Strategic drawing of legislative district boundaries to favor a political party or group.'],
        ['incumbency advantage', 'Electoral edge enjoyed by current officeholders via name recognition, fundraising, and constituent service.'],
        ['packing & cracking', 'Two gerrymandering tactics: packing concentrates opposition voters into few districts; cracking splits them across many.'],
        ['delegate vs. trustee vs. politico', 'Models of representation: delegates mirror voter wishes, trustees use independent judgment, and politicos blend both.'],
        ['majority-minority districts', 'Congressional districts drawn so a racial or ethnic minority forms a majority of voters to safeguard representation.'],
      ],
      ['civ-g12-u3-gerrymandering-grid'],
      [
        P(
          'Delegate Model (Mirroring Constituents) vs. Trustee Model (Independent Judgment)',
          'Comparing Viewpoints',
          'Contrast the delegate view that representatives act as direct agents of district voters with Edmund Burke\'s trustee defense of deliberative judgment.'
        ),
      ],
      {
        paragraphs: [
          '## Bicameral Design and Institutional Roles',
          'Because the Constitution assigns distinct powers to each chamber—tax origination and impeachment to the House, treaty ratification and judicial confirmation to the Senate—neither house can dominate Congress alone. Article I of the Constitution embeds **bicameralism**, dividing Congress into two distinct chambers with contrasting incentives and constitutional roles. The **House of Representatives** seats 435 members elected every two years from single-member districts, keeping representatives closely attuned to local voter shifts and granting the House exclusive authority to originate tax bills and bring impeachment charges. By contrast, the **Senate** seats 100 members—two from each state regardless of population—for staggered six-year terms, insulating senators from short-term electoral swings and entrusting them with treaty ratification and confirmation of presidential nominees. Together, these contrasting chambers force national legislation to survive both population-based and state-based scrutiny.',
          '## Apportionment, Redistricting, and Gerrymandering',
          'Every ten years, U.S. Census counts trigger **apportionment**, redistributing the 435 House seats as states gain or lose population. State legislatures or independent commissions then conduct **redistricting**, redrawing district maps so each district contains roughly equal residents. When partisan mapmakers manipulate lines for electoral gain—known as **gerrymandering**—they rely on **packing & cracking**: packing concentrates rival voters into a handful of landslide districts, while cracking splits them across several districts so they fall short of a majority. Under the Voting Rights Act, mapmakers have also drawn **majority-minority districts** to prevent minority vote dilution, sparking Supreme Court scrutiny when race becomes the predominant factor.',
          '## Incumbency and Models of Representation',
          'Once elected, lawmakers benefit from a powerful **incumbency advantage** rooted in name recognition, donor networks, committee seniority, and constituent casework, often yielding House reelection rates above 90 percent. Inside Congress, members constantly weigh **delegate vs. trustee vs. politico** roles: acting as a delegate on high-profile local issues, a trustee on technical foreign or fiscal votes, or a politico blending both strategies depending on public attention.',
          '> **Competing Viewpoints.** Advocates of the delegate model insist that democratic accountability requires lawmakers to vote exactly as their constituents prefer, especially on taxes and social issues. Defenders of the trustee model—echoing British statesman Edmund Burke—counter that citizens elect representatives to master complex evidence and exercise independent moral judgment for the whole nation\'s long-term interest.',
          '## How Structure Shapes Lawmaking',
          'Because House members face constant two-year reelection campaigns while senators represent entire states over staggered six-year terms, the two chambers often view the same national issue differently. Moreover, Supreme Court rulings such as *Baker v. Carr* (1962) established "one person, one vote" to end unequal district populations, while *Shaw v. Reno* (1993) barred racial gerrymandering lacking compelling justification. Those built-in electoral differences and constitutional rules explain why compromise between the House and Senate is essential for federal legislation and why voters frequently divide control of Congress and the White House.'
        ]
      }
    ),
    S(
      'Committees, Lawmaking & the Federal Budget',
      [
        'Moving a bill to law requires navigating standing committees, leadership scheduling, and specialized panels.',
        'The House Rules Committee tightly structures floor debate, whereas the Senate relies on the filibuster and 60-vote cloture.',
        'Select & joint committees investigate issues and coordinate, while a conference committee reconciles differing House and Senate bills before a veto override is ever tested.',
        'Budget battles pit growing mandatory vs. discretionary spending against pork-barrel spending / logrolling.',
      ],
      [
        ['bill to law', 'Multi-stage legislative pathway requiring committee markup, House and Senate passage, reconciliation, and presidential action.'],
        ['standing committees', 'Permanent subject-matter panels in the House and Senate that hold hearings, amend bills, and act as legislative gatekeepers.'],
        ['Speaker of the House', 'Presiding officer and leader of the House majority party, steering committee assignments and floor priorities.'],
        ['Senate Majority Leader', 'Chief strategist and floor scheduler for the Senate majority party.'],
        ['filibuster', 'Senate procedure allowing extended debate to delay or block a final floor vote.'],
        ['cloture', 'Supermajority vote of 60 senators required to end a filibuster and force a final vote.'],
        ['veto override', 'Two-thirds vote in both chambers of Congress to enact legislation over a presidential veto.'],
        ['House Rules Committee', 'Powerful House panel that sets debate time limits and amendment rules for bills reaching the floor.'],
        ['conference committee', 'Temporary joint House–Senate panel formed to reconcile conflicting versions of a passed bill.'],
        ['select & joint committees', 'Temporary select panels for special investigations and permanent joint panels combining House and Senate members.'],
        ['mandatory vs. discretionary spending', 'Mandatory spending is required by existing entitlement laws (Social Security, Medicare); discretionary spending is set annually by appropriations.'],
        ['pork-barrel spending / logrolling', 'Pork-barrel spending funds localized district projects; logrolling is mutual vote-trading among lawmakers to pass bills.'],
      ],
      ['civ-g12-u3-bill-to-law-flowchart'],
      [
        P(
          'Senate Filibuster Protecting Minority Rights vs. Gridlock Critiques',
          'Comparing Viewpoints',
          'Contrast arguments that the 60-vote cloture threshold encourages bipartisan moderation with critiques that it empowers minority obstruction.'
        ),
      ],
      {
        paragraphs: [
          '## Gatekeepers: Committees and Chamber Leadership',
          'Committee chairs—chosen largely by majority-party seniority and party steering committees—set hearing schedules and decide which bills receive markup votes, giving specialized panels decisive gatekeeping leverage. Fewer than five percent of introduced proposals survive the journey from **bill to law**. Most work happens inside **standing committees**—permanent panels such as Ways and Means, Judiciary, and Armed Services—that hold hearings, rewrite language, or quietly table bills. Congress also uses **select & joint committees** for special investigations (such as Watergate or January 6) and shared oversight on taxation or the Library of Congress. Once a bill clears committee, the **Speaker of the House** and the **House Rules Committee** tightly control floor debate time and whether amendments are permitted—giving the House majority party decisive agenda power.',
          '## Senate Debate, Conference Committees, and Vetoes',
          'By contrast, the **Senate Majority Leader** schedules floor business without a Rules Committee, because individual senators hold traditional rights of unlimited debate. A minority can mount a **filibuster** to block action unless sixty senators invoke **cloture** to cap debate. When the House and Senate pass different versions of major legislation, a temporary **conference committee** negotiates a single compromise text for final approval before sending it to the White House—where a presidential veto can only be reversed by a two-thirds **veto override** in both chambers.',
          '## The Federal Budget and Bargaining',
          'Lawmaking powers converge most sharply over the federal budget, where Congress divides outlays into **mandatory vs. discretionary spending**. Mandatory programs such as Social Security, Medicare, and interest on the national debt consume roughly two-thirds of federal spending automatically unless Congress changes underlying eligibility laws, squeezing annual discretionary appropriations for defense, education, scientific research, and infrastructure. To assemble winning coalitions across diverse regions, lawmakers sometimes rely on **pork-barrel spending / logrolling**, trading support for one another\'s local bridges, research grants, or military bases—a practice critics condemn as wasteful even as defenders note it helps pass major national compromises.',
          '> **Competing Viewpoints.** Defenders of the Senate filibuster argue that requiring sixty votes forces consultation with the minority party, prevents abrupt swings whenever narrow majorities change hands, and preserves the Senate\'s deliberative character. Critics counter that routine silent filibusters stall popular bills passed by the House, fuel public cynicism over gridlock, and push presidents toward unilateral executive orders.',
          '## Institutional Friction and Coalition Building',
          'Because bills must clear committees, floor hurdles, bicameral reconciliation, and potential presidential vetoes, federal lawmaking rewards patient coalition building across regions and parties. In the House, a majority discharge petition can occasionally pry a stalled bill from committee, while in the Senate unanimous consent agreements speed routine bills unless a senator places a hold. Understanding those institutional rules reveals why passing even widely supported national policies often takes years of negotiation.'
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
      'pocket veto',
      'treaties vs. executive agreements',
      'War Powers Resolution (1973)',
      'informal powers',
      'executive orders',
      'signing statements',
      'White House staff vs. Cabinet',
    ],
    timelineOrder: [
      'Article II establishes a single president with formal executive, military, and appointment powers (1787)',
      'Franklin D. Roosevelt creates the Executive Office of the President (EOP) to manage New Deal governance (1939)',
      'Twenty-Second Amendment limits presidents to two elected terms after FDR\'s four elections (1951)',
      'Congress passes the War Powers Resolution over Nixon\'s veto to check military deployments (1973)',
    ],
    visualAnalysis: [
      'Using the Presidential Powers matrix (civ-g12-u3-presidential-powers-matrix), compare how formal Article II powers differ from informal modern tools across lawmaking, military action, and diplomacy.',
    ],
    checkUnderstanding: [
      'How do treaties vs. executive agreements and the War Powers Resolution (1973) illustrate ongoing conflict over foreign policy power?',
      'Why do presidents rely on White House staff and the Executive Office of the President alongside—or sometimes over—the Cabinet?',
      'How do executive orders, signing statements, and the bully pulpit expand presidential influence without new legislation?',
    ],
    discussion: [
      'Compare Alexander Hamilton\'s case for an energetic executive in *Federalist No. 70* with twentieth-century warnings about an "imperial presidency."',
      'Should Congress strengthen limits on executive orders and emergency powers, or do modern crises require flexible presidential action?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting formal presidential powers in Article II (such as treaties and vetoes) with informal modern tools (such as executive agreements, executive orders, and signing statements).',
  }),
  [
    S(
      'Constitutional Powers & Checks on the President',
      [
        'Article II confers formal (enumerated) powers including Commander in Chief, pardons, appointments, and the legislative veto or pocket veto.',
        'Treaties require two-thirds Senate approval, prompting presidents to use executive agreements for routine diplomacy.',
        'Congress checks executive war-making and personnel via Senate confirmation, the War Powers Resolution (1973), and impeachment.',
        'The Cabinet leads executive departments while answering to both presidential direction and Senate oversight.',
      ],
      [
        ['formal (enumerated) powers', 'Authorities explicitly granted to the president by Article II of the Constitution.'],
        ['Commander in Chief', 'Presidential constitutional authority as top civilian commander of the U.S. military.'],
        ['veto', 'Direct presidential rejection of a bill returned to Congress with written objections.'],
        ['pocket veto', 'Indirect veto when Congress adjourns within ten days of passing a bill and the president leaves it unsigned.'],
        ['pardons', 'Presidential power to grant reprieves and pardons for federal offenses, except in impeachment cases.'],
        ['appointments', 'Presidential authority to nominate ambassadors, Cabinet heads, and federal judges.'],
        ['Senate confirmation', 'Majority Senate vote required to approve Article II nominations.'],
        ['impeachment', 'House indictment and Senate two-thirds conviction process to remove federal officials.'],
        ['treaties vs. executive agreements', 'Treaties require a two-thirds Senate vote; executive agreements are binding international pacts made without Senate ratification.'],
        ['War Powers Resolution (1973)', '1973 statute requiring presidents to notify Congress within 48 hours of troop deployments and withdraw forces after 60–90 days without authorization.'],
        ['Cabinet', 'Advisory council consisting of the heads of the fifteen executive departments.'],
        ['*Emancipation Proclamation*', '1863 wartime executive order by President Lincoln freeing enslaved people in rebelling Confederate states under Commander in Chief powers.'],
      ],
      ['civ-g12-u3-presidential-powers-matrix'],
      [
        P(
          'Energetic Executive (*Federalist No. 70*) vs. Fears of an "Imperial Presidency"',
          'Comparing Viewpoints',
          'Contrast Hamilton\'s defense of unity and speed in a single president with historian Arthur Schlesinger Jr.\'s warning about unchecked executive war power.'
        ),
      ],
      {
        paragraphs: [
          '## Article II Powers and the Cabinet',
          'Unlike parliamentary systems where prime ministers sit inside the legislature, the American president is elected independently through the Electoral College and answers directly to the Constitution and national voters. Article II vests executive power in a single president, granting **formal (enumerated) powers** to enforce federal statutes and represent the nation. As **Commander in Chief**, the president directs the armed forces, while also exercising unilateral **pardons** for federal crimes and advising Congress on legislative priorities. In lawmaking, the president may issue a regular **veto**—returning a bill for a potential two-thirds override—or use a **pocket veto** if Congress adjourns within ten days of passage. To administer federal programs, the president nominates the **Cabinet**—the heads of fifteen executive departments—alongside ambassadors and federal judges.',
          '## Senate Checks, Diplomacy, and War Powers',
          'Because the Framers feared executive monarchy, Article II subjects key presidential actions to congressional checks. High-level **appointments** require **Senate confirmation**, and Congress can remove a president for treason, bribery, or high crimes and misdemeanors through **impeachment**. Foreign policy reflects similar tension over **treaties vs. executive agreements**: formal treaties demand a two-thirds Senate vote, leading modern presidents to rely heavily on executive agreements with foreign leaders that need no Senate ratification. Likewise, after undeclared conflicts in Korea and Vietnam, Congress enacted the **War Powers Resolution (1973)** over Richard Nixon\'s veto, requiring presidents to notify lawmakers within 48 hours of deploying troops and end unauthorized deployments after 60 to 90 days.',
          '> **Competing Viewpoints.** In *Federalist No. 70*, Alexander Hamilton argued that "energy in the executive is a leading character in the definition of good government," explaining that a single president acts with speed, secrecy, and clear public accountability. Critics warning of an "imperial presidency" counter that broad emergency statutes, executive agreements, and overseas military strikes have allowed presidents to sideline Congress\'s Article I war and treaty powers, concentrating excessive authority in the White House without adequate legislative debate.',
          '## Shared Authority in Practice',
          'Every major diplomatic pact, cabinet nomination, and military deployment tests the boundary between presidential initiative and legislative oversight. Constitutional amendments also shape the office: the Twelfth Amendment (1804) separated presidential and vice-presidential Electoral College ballots, while the Twenty-Second Amendment (1951) limited presidents to two elected terms after Franklin D. Roosevelt\'s four elections. Meanwhile, *United States v. Nixon* (1974) affirmed a limited executive privilege while ruling unanimously that no president may withhold criminal trial evidence. Together, those rules keep executive power anchored inside constitutional checks and balances across war, diplomacy, cabinet confirmations, judicial appointments, veto overrides, and domestic governance, ensuring no single leader governs unchecked without legislative, judicial, or electoral accountability across changing administrations and national crises.',
          'A landmark example of **Commander in Chief** power—and its constitutional limits—was Abraham Lincoln\'s ***Emancipation Proclamation*** (1863). Issued as a military necessity during the Civil War, it declared enslaved people in rebelling Confederate states free, yet left slavery untouched in loyal border states because Lincoln lacked peacetime authority to rewrite state property laws; permanently abolishing slavery nationwide required the Thirteenth Amendment (1865).'
        ]
      }
    ),
    S(
      'Modern Presidency, Executive Orders & the Bully Pulpit',
      [
        'Modern presidents expand their reach through informal powers, the Executive Office of the President (EOP), and White House staff.',
        'Executive orders and signing statements shape how agencies interpret and enforce federal statutes.',
        'Presidents mobilize voters via the State of the Union and the bully pulpit, though influence often ebbs during a lame duck period.',
        'Debates persist over whether unilateral directives rescue governance in gridlock or bypass Congress.',
      ],
      [
        ['informal powers', 'Presidential tools derived from custom, media visibility, and the Take Care Clause rather than explicit Article II text.'],
        ['executive orders', 'Presidential directives carrying the force of law to instruct federal agencies on implementing statutes.'],
        ['State of the Union', 'Constitutionally required report to Congress, delivered today as a televised prime-time legislative address.'],
        ['bully pulpit', 'Theodore Roosevelt\'s phrase for using the presidency\'s unmatched media platform to rally public pressure on Congress.'],
        ['Executive Office of the President (EOP)', 'Umbrella of White House policy offices—such as OMB, NSC, and Council of Economic Advisers—created in 1939.'],
        ['signing statements', 'Written comments issued by a president when signing a bill, sometimes noting constitutional objections to how parts will be enforced.'],
        ['White House staff vs. Cabinet', 'White House staff are loyal personal aides requiring no Senate confirmation, whereas Cabinet secretaries oversee large departments and face congressional oversight.'],
        ['lame duck', 'An outgoing president (or lawmaker) serving out a term after a successor has been elected or during a final term, often with diminished legislative clout.'],
      ],
      [],
      [
        P(
          'Executive Orders in Gridlock vs. Executive Overreach Bypassing Congress',
          'Comparing Viewpoints',
          'Weigh defenses of executive directives as necessary administrative leadership against critiques that they undermine Article I lawmaking.'
        ),
      ],
      {
        paragraphs: [
          '## White House Staff and the EOP',
          'Managing hundreds of federal programs requires daily coordination across agencies, giving White House chiefs of staff, budget directors, and national security advisers immense influence over presidential priorities. As federal responsibilities grew during the Great Depression and Cold War, presidents relied increasingly on **informal powers** and close advisers. Created in 1939, the **Executive Office of the President (EOP)** houses powerful policy bodies such as the Office of Management and Budget and the National Security Council. Inside the West Wing, political scientists highlight the tension between **White House staff vs. Cabinet**: loyal White House aides need no Senate confirmation and serve the president\'s political goals directly, whereas Cabinet secretaries must balance presidential directives against congressional oversight and career agency missions.',
          '## Executive Orders and Signing Statements',
          'To shape policy without waiting for new statutes, presidents issue **executive orders** instructing federal agencies on everything from environmental enforcement and federal contracting to immigration priorities. Presidents also attach **signing statements** when approving legislation, sometimes declaring that specific provisions infringe on executive authority and will be enforced narrowly. While executive orders can achieve immediate results—such as desegregating the armed forces in 1948—future presidents can revoke them just as quickly.',
          '## The Bully Pulpit and Electoral Timing',
          'Outside Washington, presidents harness the **bully pulpit**—a term coined by Theodore Roosevelt—to bypass congressional gatekeepers and speak directly to voters through prime-time speeches, podcasts, and social media, anchored by the annual **State of the Union** address. Yet public persuasion has clear limits: after midterm losses or during a second-term **lame duck** phase, lawmakers frequently resist White House priorities.',
          '> **Competing Viewpoints.** Supporters of assertive executive action argue that when partisan polarization stalls Congress, presidents must use executive orders and agency guidance to keep government responsive to national emergencies, protect civil rights, and manage federal agencies. Critics reply that governing by decree erodes the constitutional lawmaking process, creates policy whiplash between administrations, and weakens democratic compromise between the branches.',
          '## Rhetoric, Administration, and Limits',
          'Modern presidential power therefore depends on both legal directives and sustained public persuasion. Presidents use digital platforms, podcasts, press briefings, and regional travel to build pressure on swing-district lawmakers, yet federal courts can strike down agency directives that exceed statutory authority and future presidents can revoke prior executive orders on Day One. Moreover, congressional appropriations limits, judicial review, and midterm elections frequently constrain unilateral White House action, proving that lasting national policy still usually requires building durable congressional legislation across competing parties and regional coalitions. Even popular presidents quickly discover that persuasion works best when paired with patient legislative bargaining, committee outreach, bipartisan coalition building, and careful attention to constitutional limits across both domestic and foreign policy agendas.'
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
      'life tenure',
      'writ of certiorari',
      '*stare decisis*',
      'originalism',
      'living constitution',
    ],
    timelineOrder: [
      'Article III and the Judiciary Act of 1789 establish the federal court system (1789)',
      '*Marbury v. Madison* establishes judicial review of federal statutes (1803)',
      'Judges\' Bill expands the Supreme Court\'s discretionary *writ of certiorari* docket (1925)',
      'Modern confirmation battles sharpen debates over originalism, living constitution, and *stare decisis* (1980s–present)',
    ],
    visualAnalysis: [
      'Using the Federal Court Hierarchy pyramid (civ-g12-u3-federal-court-pyramid), trace how a federal dispute moves from U.S. District Courts through the Courts of Appeals to a Supreme Court *writ of certiorari*.',
    ],
    checkUnderstanding: [
      'How do original vs. appellate jurisdiction, the rule of four, and writs of certiorari filter cases reaching the Supreme Court?',
      'Why does Article III protect life tenure, and how did *Marbury v. Madison* (1803) establish judicial review?',
      'How do originalism, living constitution, judicial restraint, and *amicus curiae* briefs shape Supreme Court decision-making?',
    ],
    discussion: [
      'Compare *Federalist No. 78*\'s argument for insulated, life-tenured judges with modern proposals for fixed 18-year Supreme Court term limits.',
      'When should the Supreme Court respect *stare decisis* versus overturn a precedent it views as wrongly decided?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting originalism and the living-constitution approach to judicial interpretation, noting how each reflects different views of judicial restraint and activism.',
  }),
  [
    S(
      'Court Structure, Jurisdiction & *Marbury v. Madison*',
      [
        'Article III anchors the three-tier federal court system with life tenure during good behavior to protect judicial independence.',
        'District Courts exercise original jurisdiction, while Courts of Appeals and most Supreme Court cases involve appellate jurisdiction.',
        'In *Marbury v. Madison* (1803), the Court established judicial review as a co-equal constitutional check.',
        'The Supreme Court selects fewer than two percent of petitions through the rule of four and writs of certiorari, issuing majority, concurring, and dissenting opinions.',
      ],
      [
        ['federal court system', 'Three-tier national judiciary: 94 U.S. District Courts, 13 Courts of Appeals, and the U.S. Supreme Court.'],
        ['original vs. appellate jurisdiction', 'Original jurisdiction covers initial trials and fact-finding; appellate jurisdiction reviews lower-court legal rulings.'],
        ['judicial review', 'Authority of courts to invalidate legislative or executive actions that conflict with the U.S. Constitution.'],
        ['*Marbury v. Madison* (1803)', 'Marshall Court decision establishing judicial review by striking down Section 13 of the Judiciary Act of 1789.'],
        ['life tenure', 'Article III guarantee that federal judges hold office "during good Behaviour" unless impeached, shielding them from political retaliation.'],
        ['rule of four', 'Supreme Court norm requiring at least four of nine justices to agree before granting review to a case.'],
        ['writ of certiorari', 'Formal Supreme Court order directing a lower court to send up a case record for appellate review.'],
        ['majority / concurring / dissenting opinions', 'Majority sets binding precedent; concurring agrees with the outcome for different reasons; dissenting explains why justices disagreed.'],
        ['criminal law', 'Body of law in which the government prosecutes crimes against society, requiring proof beyond a reasonable doubt.'],
        ['civil law', 'Body of law resolving private disputes over contracts, property, or injuries under a preponderance of the evidence standard.'],
      ],
      ['civ-g12-u3-federal-court-pyramid'],
      [
        P(
          'Judicial Independence via Life Tenure (*Federalist No. 78*) vs. Accountability Concerns',
          'Comparing Viewpoints',
          'Contrast Alexander Hamilton\'s case for insulated judges defending higher constitutional law with critiques of counter-majoritarian judicial power.'
        ),
      ],
      {
        paragraphs: [
          '## Hierarchy, Jurisdiction, and Life Tenure',
          'Under Article III, federal courts decide only real "cases and controversies" brought by parties with legal standing, preventing judges from issuing advisory opinions on abstract political disputes. Article III creates one Supreme Court and empowers Congress to establish lower courts, forming a three-tier **federal court system**. At the base, 94 U.S. District Courts hold **original jurisdiction**—hearing evidence, witnesses, and juries in first-instance trials. Losing litigants may appeal legal errors to 13 U.S. Courts of Appeals, which exercise **appellate jurisdiction** using three-judge panels without juries. To insulate judges from political pressure or pay cuts, Article III grants federal judges **life tenure** during "good Behaviour," ensuring rulings rest on law rather than election cycles.',
          '## *Marbury v. Madison* and Judicial Review',
          'The Constitution did not explicitly state who had the final word on constitutional meaning until ***Marbury v. Madison*** (1803). When William Marbury petitioned the Supreme Court directly under the Judiciary Act of 1789 for an undelivered judicial commission, Chief Justice John Marshall held that Congress could not expand the Court\'s original jurisdiction beyond Article III. By declaring a federal statute void, Marshall cemented **judicial review**—making the courts co-equal guardians of constitutional limits.',
          '## Selecting Cases and Writing Opinions',
          'Out of roughly 7,000 petitions filed each year, the Supreme Court hears only about 60 to 80 cases. Under the **rule of four**, if at least four justices vote to hear a dispute—typically to resolve conflicting circuit rulings—the Court issues a **writ of certiorari** calling up the record. After oral arguments, the justices publish **majority / concurring / dissenting opinions**: the majority opinion establishes binding national law, concurring opinions offer alternative legal reasoning, and dissents lay intellectual groundwork for future challenges.',
          '> **Competing Viewpoints.** In *Federalist No. 78*, Alexander Hamilton defended life tenure for the "least dangerous" branch, arguing that independent judges are vital to protect minority rights and enforce the Constitution against impulsive majorities. Critics counter that giving nine unelected, life-tenured justices the final say over national laws creates a "counter-majoritarian difficulty" in a self-governing democracy, prompting ongoing proposals for judicial term limits.',
          '## Independent Arbiter of Constitutional Law',
          'Through selective appellate review and *Marbury*\'s power of judicial review, the federal judiciary exercises outsized influence over American life, from civil rights and federalism to agency regulation. Yet the elected branches still retain vital constitutional checks: presidents nominate justices, the Senate confirms or rejects them, Congress sets court budgets and appellate jurisdiction under Article III, and Article V amendments can overturn constitutional rulings (as the 16th Amendment did for federal income taxes). Ultimately, the Court\'s institutional legitimacy depends on principled, reasoned legal opinions rather than partisan power, electoral campaigns, or enforcement troops, reinforcing its unique constitutional role as a coequal branch of American government. Across both federal and state dockets, courts also divide into **criminal law**—where government prosecutors charge defendants with offenses against public order and must prove guilt *beyond a reasonable doubt*—and **civil law**, which resolves noncriminal disputes between private parties over contracts, property, or injuries under the lower *preponderance of the evidence* standard.'
        ]
      }
    ),
    S(
      'Precedent, Judicial Philosophy & Checks on Courts',
      [
        'Courts preserve legal stability through precedent and *stare decisis* ("let the decision stand").',
        'Justices debate judicial restraint versus judicial activism alongside interpretive philosophies of originalism and a living constitution.',
        'Outside groups submit *amicus curiae* briefs to present legal, historical, and social arguments.',
        'Congress and the president check courts via appointments, court size, jurisdiction rules, and constitutional amendments.',
      ],
      [
        ['precedent', 'Prior judicial ruling that guides or binds courts in subsequent cases with similar legal questions.'],
        ['*stare decisis*', 'Doctrine ("let the decision stand") favoring adherence to established precedent for legal predictability and legitimacy.'],
        ['judicial activism', 'Willingness of judges to strike down elected-branch laws or overturn precedent to advance constitutional principles or rights.'],
        ['judicial restraint', 'Philosophy holding that judges should defer to elected legislatures unless a law clearly violates constitutional text.'],
        ['originalism', 'Interpretive philosophy holding that constitutional provisions must be applied according to their fixed public meaning when adopted.'],
        ['living constitution', 'Interpretive philosophy viewing the Constitution as a dynamic charter whose broad principles evolve with modern society.'],
        ['*amicus curiae* briefs', '"Friend of the court" legal briefs filed by non-party groups, states, or experts to inform judicial decisions.'],
      ],
      [],
      [
        P(
          '*Originalism* vs. *Living Constitution* Interpretation',
          'Comparing Viewpoints',
          'Compare originalist arguments that fixed historical meaning prevents judicial legislation with living-constitution defenses of adaptive rights.'
        ),
      ],
      {
        paragraphs: [
          '## Precedent, *Stare Decisis*, and Outside Voices',
          'When lower federal courts disagree on how to interpret a federal statute or constitutional clause, conflicting circuit rulings often signal that the Supreme Court must step in to establish uniform national law. Because federal courts resolve concrete disputes rather than passing broad codes, judges anchor their rulings in **precedent**—prior decisions establishing legal principles for future cases. Following **stare decisis** (*"let the decision stand"*) gives citizens and lower courts stability, though the Supreme Court has reversed major precedents—such as *Plessy v. Ferguson* in *Brown v. Board of Education* (1954)—when earlier rulings proved deeply unjust or unworkable. In high-stakes cases, interest groups, legal scholars, and state governments also file ***amicus curiae* briefs** ("friend of the court" submissions) offering historical evidence and policy data.',
          '## Restraint, Activism, and Interpretive Philosophies',
          'Justices differ sharply over both how actively courts should intervene and how constitutional text should be read. Advocates of **judicial restraint** urge courts to uphold laws passed by Congress or states whenever plausible, whereas **judicial activism** describes a greater readiness to strike down statutes or overturn precedent—a label critics from both sides apply to rulings they oppose. Meanwhile, **originalism** ties interpretation to the original public meaning of the text at ratification, while **living constitution** proponents emphasize how broad clauses like "equal protection" must address modern realities.',
          '## Checks on an Independent Judiciary',
          'Although federal judges enjoy life tenure, the elected branches retain meaningful constitutional checks. Presidents nominate judges and the Senate confirms or rejects them; Congress sets the number of Supreme Court justices, funds federal courts, and can adjust appellate jurisdiction under Article III; and states and Congress can overturn a Supreme Court constitutional ruling via an Article V amendment, as the 16th Amendment did for federal income taxes.',
          '> **Competing Viewpoints.** Originalists argue that anchoring rulings to fixed historical text prevents unelected judges from imposing personal policy views under the guise of constitutional law. Living-constitution defenders reply that the Framers wrote deliberately broad phrases—and could not foresee digital surveillance, modern corporations, or aviation—requiring courts to apply enduring principles to contemporary conditions so constitutional rights remain meaningful for modern citizens.',
          '## Law, Philosophy, and Public Trust',
          'Because the judiciary lacks enforcement troops or taxing power, its authority rests on public confidence in principled, consistent reasoning. When high-profile confirmation battles grow polarized or long-standing precedents are overturned—as in recent debates over reproductive rights, affirmative action, and agency power—critics and defenders alike debate how to preserve the Court\'s neutrality. Battles over *stare decisis*, originalism, and interpretive philosophy therefore sit at the heart of modern Supreme Court politics, Senate confirmation hearings, and American constitutionalism across changing eras and shifting political majorities nationwide, reminding citizens that judicial legitimacy depends on reasoned opinions, transparent standards of review, and steady institutional restraint.'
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
      'Pendleton Civil Service Act (1883)',
      'Hatch Act',
      'bureaucratic discretion',
      'iron triangles',
      'issue networks',
      'regulatory capture',
    ],
    timelineOrder: [
      'Pendleton Civil Service Act (1883) begins replacing the spoils system with merit-based hiring (1883)',
      'Hatch Act restricts partisan political campaigning by federal civil-service employees (1939)',
      'Administrative Procedure Act standardizes public notice-and-comment rule-making (1946)',
      'Whistleblower Protection Act strengthens safeguards for employees exposing agency waste or misconduct (1989)',
    ],
    visualAnalysis: [
      'Examine the Iron Triangles & Issue Networks diagram (civ-g12-u3-iron-triangle-diagram): explain how mutual exchanges of funding, favorable rules, and lobbying link congressional committees, agencies, and interest groups—and how issue networks complicate that relationship.',
    ],
    checkUnderstanding: [
      'How did the Pendleton Civil Service Act (1883) and Hatch Act transform the federal bureaucracy from a spoils system to a nonpartisan civil service?',
      'Why do Cabinet departments, independent regulatory agencies, and government corporations exercise bureaucratic discretion when enforcing statutes?',
      'How do appropriations, subpoenas & hearings, whistleblower protections, and concerns about regulatory capture shape congressional oversight?',
    ],
    discussion: [
      'Compare the benefits of a politically insulated, merit-based civil service with arguments that elected presidents need broader authority to fire agency officials.',
      'How do iron triangles and regulatory capture challenge the ideal of neutral expert administration?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting traditional iron triangles with broader modern issue networks, explaining how each affects bureaucratic accountability and congressional oversight.',
  }),
  [
    S(
      'Cabinet Departments, Agencies & the Merit System',
      [
        'The federal bureaucracy implements statutes through Cabinet departments, independent regulatory agencies, and government corporations.',
        'The Pendleton Civil Service Act (1883) replaced the spoils system (patronage) with a merit system and professional civil service.',
        'The Hatch Act limits partisan campaigning by career employees while preserving bureaucratic discretion in enforcement.',
        'Debates weigh technical expertise against executive responsiveness to elected leadership.',
      ],
      [
        ['federal bureaucracy', 'Executive-branch network of departments, agencies, commissions, and corporations that administer federal laws.'],
        ['Cabinet departments', 'Fifteen major executive departments led by Senate-confirmed secretaries handling core national functions like Defense and Education.'],
        ['independent regulatory agencies', 'Agencies such as the EPA, FCC, and SEC insulated from direct White House removal to regulate complex industries.'],
        ['government corporations', 'Federally chartered enterprises—such as USPS and Amtrak—that provide public services on a fee-for-service basis.'],
        ['spoils system (patronage)', 'Nineteenth-century practice of awarding government jobs to party loyalists after elections.'],
        ['merit system', 'Hiring and promotion of civil servants based on competitive exams and professional qualifications.'],
        ['Pendleton Civil Service Act (1883)', 'Reform law establishing the federal merit system after President Garfield\'s assassination by a disappointed office-seeker.'],
        ['civil service', 'Nonpartisan corps of career federal employees who serve across changing presidential administrations.'],
        ['Hatch Act', '1939 law barring career federal employees from engaging in partisan campaigning while on duty or using official authority.'],
        ['bureaucratic discretion', 'Latitude agencies hold to interpret broad statutes and decide how rules are written and enforced.'],
      ],
      [],
      [
        P(
          'Nonpartisan Merit Experts vs. Political Responsiveness to Elected Presidents',
          'Comparing Viewpoints',
          'Contrast arguments that professional civil servants protect neutral science and fair enforcement with calls for greater presidential control over agency staff.'
        ),
      ],
      {
        paragraphs: [
          '## Structure of the Executive Administration',
          'Together, these agencies enforce federal statutes on everything from clean air, food safety, and aviation to student loans, Social Security, and consumer banking protections. While Congress writes broad laws, the **federal bureaucracy**—roughly two million civilian employees—translates statutory goals into daily reality. Fifteen **Cabinet departments**, including State, Treasury, Defense, and Health and Human Services, manage core national functions under Senate-confirmed secretaries. Beyond the Cabinet, Congress established **independent regulatory agencies** such as the EPA, FCC, and SEC with bipartisan boards serving fixed terms to regulate markets and public health, alongside **government corporations** like the U.S. Postal Service and Amtrak that sell public services while receiving federal support.',
          '## From Spoils to the Merit System',
          'During much of the nineteenth century, presidents filled offices through the **spoils system (patronage)**, rewarding campaign supporters with federal posts regardless of competence. After a rejected job-seeker assassinated President James Garfield in 1881, Congress passed the **Pendleton Civil Service Act (1883)**, launching a **merit system** built on competitive exams and professional credentials. Today, the nonpartisan **civil service** carries institutional memory across administrations, governed by the **Hatch Act** (1939), which bars career employees from using federal offices for partisan campaigning.',
          '## Bureaucratic Discretion in Practice',
          'Because Congress cannot anticipate every technical detail of air quality, aviation safety, or banking rules, lawmakers grant agencies **bureaucratic discretion** to fill in statutory gaps. When an agency sets emissions limits or prioritizes which violations to inspect, career experts and political appointees exercise real policy influence.',
          '> **Competing Viewpoints.** Defenders of civil-service insulation argue that nonpartisan doctors, engineers, and inspectors keep food safety, weather forecasting, and benefit payments free from partisan favoritism, ensuring agencies serve all citizens equally regardless of party. Critics contend that permanent career officials can slow down agendas approved by voters, arguing that elected presidents need wider authority to reclassify, manage, and replace senior agency staff who resist policy change.',
          '## Expertise Under Constitutional Checks',
          'Balancing technical competence with democratic responsiveness remains central to modern executive administration. Under the Administrative Procedure Act (1946), agencies must publish proposed rules in the *Federal Register* for public notice and comment before issuing binding regulations, giving citizens, businesses, and advocacy groups formal input. Meanwhile, Congress and presidents compete to steer agencies through leadership appointments, budget reviews, and executive reorganizations. Because agencies wield substantial discretion over rules affecting families, workers, and industries nationwide, both elected branches continually compete to shape bureaucratic behavior and enforce public accountability without undermining essential scientific and technical expertise across changing administrations, shifting congressional majorities, and evolving national regulatory priorities in areas ranging from public health, transportation, and workplace safety to clean energy, civil rights enforcement, environmental protection, and consumer finance nationwide.'
        ]
      }
    ),
    S(
      'Iron Triangles, Issue Networks & Congressional Oversight',
      [
        'Iron triangles link agencies, congressional committees, and interest groups, whereas wider issue networks bring in media, think tanks, and courts.',
        'Regulatory capture occurs when agencies align too closely with the industries they are meant to police.',
        'Congress checks agencies via congressional oversight, appropriations (power of the purse), subpoenas & hearings, and whistleblower protections.',
        'Debates weigh consumer and safety protections against concerns over red tape and democratic accountability.',
      ],
      [
        ['iron triangles', 'Stable three-way alliances among a congressional committee, an executive agency, and an interest group sharing mutual benefits.'],
        ['congressional oversight', 'Legislative monitoring and investigation of executive agencies to verify faithful law enforcement and budget use.'],
        ['appropriations (power of the purse)', 'Congressional authority over annual agency funding used to expand, shrink, or restrict executive programs.'],
        ['subpoenas & hearings', 'Committee investigative powers compelling agency testimony and internal records.'],
        ['issue networks', 'Broad, shifting coalitions of agencies, legislators, lobbyists, scholars, journalists, and activists debating a policy field.'],
        ['regulatory capture', 'Situation in which a regulatory agency serves the commercial interests of the industry it regulates rather than the public.'],
        ['whistleblower protections', 'Federal laws shielding agency employees from retaliation when reporting waste, fraud, abuse, or illegal conduct.'],
      ],
      ['civ-g12-u3-iron-triangle-diagram'],
      [
        P(
          'Expert Agency Rule-Making vs. Concerns Over Excessive Regulation',
          'Comparing Viewpoints',
          'Compare arguments that specialized agencies protect consumers and public health against warnings about economic costs and unaccountable bureaucrats.'
        ),
      ],
      {
        paragraphs: [
          '## Iron Triangles and Issue Networks',
          'When federal spending or regulatory rules affect major industries, organized stakeholders invest heavily in lobbying, campaign contributions, and public-comment filings to shape agency outcomes. Because agency rules carry the force of law, policymaking often revolves around **iron triangles**—tight, mutually reinforcing alliances linking a federal agency, a specialized congressional subcommittee, and an organized interest group. In sectors such as defense procurement or agriculture, committees steer funding to the agency, the agency crafts supportive rules, and interest groups provide campaign contributions and technical testimony to lawmakers. Today, high-profile issues like climate policy and healthcare more often feature **issue networks**—broader, fluid coalitions uniting rival interest groups, journalists, academics, think tanks, and state officials.',
          '## Regulatory Capture and Whistleblowers',
          'Close ties between regulators and regulated industries carry the risk of **regulatory capture**, occurring when an agency adopts the priorities of the companies it oversees rather than protecting the public—for example, when inspectors rely heavily on industry data or officials move between agency and corporate jobs through a "revolving door." To expose misconduct, federal **whistleblower protections** shield civil servants from firing or demotion when they report fraud, waste, or safety violations to inspectors general or Congress.',
          '## Congressional Oversight Tools',
          'Congress relies on **congressional oversight** to hold unelected administrators accountable to voters. Lawmakers exercise **appropriations (power of the purse)** to reward effective programs, slash agency budgets, or attach riders barring specific rules, while using **subpoenas & hearings** to question agency heads on the public record and review internal documents.',
          '> **Competing Viewpoints.** Supporters of robust agency rule-making argue that modern technology, pharmaceuticals, and financial markets move too fast for Congress to micromanage, making expert regulation vital for public safety, clean air, and fair competition. Critics counter that sprawling federal rules impose heavy compliance costs on small businesses and hand lawmaking power to unelected officials insulated from voters and congressional accountability.',
          '## Accountability Across Three Branches',
          'Through oversight hearings, budget controls, presidential appointments, and judicial review of agency rules, all three branches shape bureaucratic governance. Recently, the Supreme Court\'s 2024 *Loper Bright* decision ended decades of *Chevron* judicial deference to agency statutory interpretations, shifting greater authority back to federal courts, while 2025–2026 efficiency initiatives sparked fresh debate over agency downsizing and civil-service protections. Meanwhile, inspectors general and the Government Accountability Office audit agency spending to detect waste or statutory violations. Every dispute over federal regulation, oversight, or efficiency reform tests how much discretion Americans are willing to delegate to unelected experts versus elected lawmakers in Congress and the White House, keeping administrative accountability central to constitutional democracy, public trust, and the separation of powers across changing political eras, administrations, and congressional majorities nationwide.'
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
