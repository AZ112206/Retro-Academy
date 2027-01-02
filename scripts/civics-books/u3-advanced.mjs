// u3-advanced.mjs — Unit 3: The Three Branches & Bureaucracy [Advanced / AP-Depth Track]
import { S, C, R, P } from './authoring.mjs';

const ch5 = C(
  'Congress: The Legislative Branch',
  'How is Congress structured to represent the public, and how do committees, leadership, and rules shape which bills become law?',
  R({
    vocabCheck: [
      'bicameralism',
      'gerrymandering',
      'packing & cracking',
      '*Baker v. Carr* (1962)',
      '*Shaw v. Reno* (1993)',
      'divided government',
      'House Rules Committee',
      'filibuster',
      'entitlement spending & national debt trade-offs',
    ],
    timelineOrder: [
      'Article I establishes bicameralism and distinct House/Senate constituencies (1787)',
      '*Baker v. Carr* holds legislative malapportionment justiciable under the 14th Amendment (1962)',
      '*Shaw v. Reno* bars racial gerrymandering lacking compelling justification under strict scrutiny (1993)',
      'Growth of mandatory entitlement spending squeezes annual discretionary appropriations (1990s–present)',
      'Divided government and frequent filibusters reshape modern congressional lawmaking (2000s–present)',
    ],
    visualAnalysis: [
      'Analyze the Gerrymandering: Packing vs. Cracking grid (civ-g12-u3-gerrymandering-grid): explain how packing and cracking produce opposite seat shares from identical voter distributions, and connect those tactics to *Baker v. Carr* and *Shaw v. Reno*.',
      'Using the How a Bill Becomes a Law flowchart (civ-g12-u3-bill-to-law-flowchart), compare institutional choke points in the House (Rules Committee, discharge petition) and Senate (filibuster, cloture, unanimous consent / holds).',
    ],
    sourceAnalysis: [
      'Compare the delegate, trustee, and politico models of representation against *Federalist No. 51*\'s design of bicameralism and staggered Senate terms.',
      'Evaluate competing arguments over the Senate filibuster and unanimous consent holds in balancing minority protections against majority governance.',
    ],
    checkUnderstanding: [
      'How did *Baker v. Carr* (1962) and *Shaw v. Reno* (1993) establish constitutional limits on state redistricting and majority-minority districts?',
      'How do incumbency advantage, divided government, and delegate vs. trustee vs. politico roles affect congressional responsiveness?',
      'How do the House Rules Committee, discharge petitions, unanimous consent / holds, and conference committees control legislative outcomes?',
      'Why do entitlement spending & national debt trade-offs alongside pork-barrel spending / logrolling complicate federal budget negotiations?',
    ],
    discussion: [
      'Compare *Baker v. Carr*\'s "one person, one vote" principle with *Shaw v. Reno*\'s limit on race-based districting: how should courts balance equal population, minority representation, and partisan gerrymandering?',
      'Under divided government, do Senate filibusters and holds promote necessary compromise or paralyze Congress\'s Article I lawmaking power?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate the extent to which congressional rules and procedures—such as bicameralism, standing committees, the House Rules Committee, and the Senate filibuster—successfully balance majority rule with minority protections. Support your argument using constitutional principles and specific legislative mechanisms.',
  }),
  [
    S(
      'Structure, Representation & Congressional Elections',
      [
        'Article I bicameralism pairs the population-based House of Representatives with the equal-state Senate, shaping representation under divided government.',
        'Decennial apportionment and redistricting enable gerrymandering via packing & cracking, prompting SCOTUS limits in *Baker v. Carr* (1962) and *Shaw v. Reno* (1993).',
        'Incumbency advantage sustains high reelection rates, while members balance delegate vs. trustee vs. politico roles.',
        'Judicial doctrine on majority-minority districts illustrates ongoing tension between fair minority representation and equal protection.',
      ],
      [
        ['bicameralism', 'Two-chamber legislative architecture dividing Article I power between the House and Senate.'],
        ['House of Representatives', '435-member lower chamber apportioned by state population with two-year terms, Ways and Means tax origination, and impeachment power.'],
        ['Senate', '100-member upper chamber giving two seats per state for staggered six-year terms, treaty ratification, and confirmation authority.'],
        ['apportionment', 'Decennial reallocation of 435 House seats among the states following U.S. Census counts.'],
        ['redistricting', 'State redrawing of congressional district lines every ten years to equalize district populations.'],
        ['gerrymandering', 'Drawing congressional district boundaries to maximize partisan or group electoral advantage.'],
        ['incumbency advantage', 'Structural reelection edge held by sitting members via fundraising, name recognition, franking privileges, and constituent casework.'],
        ['packing & cracking', 'Gerrymandering methods: packing concentrates opposing voters into few districts; cracking disperses them across many districts.'],
        ['delegate vs. trustee vs. politico', 'Representative voting models: delegate (mirrors constituents), trustee (uses independent judgment), politico (blends both).'],
        ['majority-minority districts', 'Districts drawn so racial or ethnic minorities comprise a voting majority to prevent vote dilution under the Voting Rights Act.'],
        ['*Baker v. Carr* (1962)', 'Landmark Equal Protection ruling holding legislative malapportionment justiciable ("one person, one vote").'],
        ['*Shaw v. Reno* (1993)', 'Supreme Court ruling that bizarrely shaped majority-minority districts drawn predominantly by race trigger strict scrutiny.'],
        ['divided government', 'Condition in which one party controls the presidency while the opposing party controls one or both chambers of Congress.'],
      ],
      ['civ-g12-u3-gerrymandering-grid'],
      [
        P(
          'Delegate Model (Mirroring Constituents) vs. Trustee Model (Independent Judgment)',
          'Comparing Viewpoints',
          'Analyze the delegate ideal of direct responsiveness against Edmund Burke\'s trustee defense of deliberative judgment and *Federalist No. 10*\'s refinement of public views.'
        ),
      ],
      {
        paragraphs: [
          '## Bicameralism and Divided Government',
          'This institutional separation reflects Madison\'s design in *Federalist No. 51*, ensuring that local House districts and statewide Senate constituencies check one another before any bill becomes federal law. Article I of the Constitution anchors **bicameralism**, dividing Congress between two chambers with deliberately different constituencies and terms. The 435-member **House of Representatives** serves two-year terms in local districts, keeping lawmakers closely tied to voter swings and giving the House exclusive power to originate revenue bills (Article I, Section 7) and vote articles of impeachment. The 100-member **Senate** grants every state two senators for staggered six-year terms (one-third elected every two years), insulating the upper chamber to deliberate on treaties and executive and judicial nominations. Because House, Senate, and presidential terms rarely align identically, voters frequently produce **divided government**, forcing cross-party negotiation or legislative gridlock.',
          '## Apportionment, Gerrymandering, and *Baker* vs. *Shaw*',
          'Every decade, census counts drive **apportionment** of the 435 House seats across states, triggering state-led **redistricting**. Partisan mapmakers often engage in **gerrymandering** through **packing & cracking**—either packing rival voters into a few overwhelming districts or cracking them across several districts to dilute their clout. Supreme Court rulings sharply reshaped this process: in ***Baker v. Carr*** (1962), the Court ruled that federal courts can review unequal state district populations under the 14th Amendment\'s Equal Protection Clause, establishing the "one person, one vote" standard. Later, while states created **majority-minority districts** to comply with the Voting Rights Act, ***Shaw v. Reno*** (1993) held that districts drawn with race as the predominant factor must survive strict scrutiny—even when intended to aid minority representation—while *Rucho v. Common Cause* (2019) later left purely partisan gerrymandering to state courts and legislatures.',
          '## Incumbency Advantage and Representation Models',
          'Inside these districts, sitting lawmakers enjoy a formidable **incumbency advantage** fueled by donor networks, committee seniority, franking mail privileges, and constituent casework, routinely producing House reelection rates above 90 percent. When casting floor votes, members navigate **delegate vs. trustee vs. politico** roles: acting as delegates on salient local issues, trustees on technical national policy, and politicos shifting with electoral pressure and party leadership.',
          '> **Competing Viewpoints.** Populist advocates of the delegate model argue that legislators are sworn agents of their districts whose job is to register majority constituent preferences faithfully. Proponents of the trustee model—echoing *Federalist No. 10*\'s goal of "refining and enlarging the public views"—counter that representatives owe voters informed judgment rather than reflexive obedience to shifting polls.',
          '## Constitutional Clauses and Redistricting Precedent',
          'Article I, Section 2 and the 17th Amendment (1913) anchor the distinct electoral bases of the two chambers, while Article I, Section 4 (the Elections Clause) gives states primary authority over congressional districting subject to federal law. By enforcing the 14th Amendment\'s Equal Protection Clause in *Baker v. Carr* and *Shaw v. Reno*, federal courts ensured that neither rural malapportionment nor race-predominant mapmaking could distort voter equality—leaving partisan gerrymandering struggles to state constitutions, independent commissions, and state courts.',
          '## Representation Under Institutional Constraints',
          'Together, bicameralism, judicial redistricting rules, and incumbency shape both who enters Congress and how boldly members legislate. From *Baker v. Carr*\'s equal-population standard to *Shaw v. Reno*\'s limits on race-based lines and the persistent realities of divided government, electoral rules continuously structure legislative incentives. When the House and Senate are controlled by opposing parties—or when narrow majorities face intense primary challenges—coalition building slows and oversight intensifies. Understanding those electoral mechanics explains why House and Senate majorities frequently clash even within the same Congress, why decennial redistricting battles remain central to national party control of the House, and how representation debates shape federal policymaking, constituent service, and legislative priorities across every election cycle.'
        ]
      }
    ),
    S(
      'Committees, Lawmaking & the Federal Budget',
      [
        'Moving a bill to law requires surviving standing committees, select & joint committees, and leadership gatekeeping.',
        'The House relies on the Speaker of the House, House Rules Committee, and rare discharge petitions, whereas the Senate uses unanimous consent / holds, the filibuster, and 60-vote cloture.',
        'A conference committee reconciles differing texts before presidential action or a two-thirds veto override.',
        'Fiscal policy pits entitlement spending & national debt trade-offs against discretionary programs and pork-barrel spending / logrolling.',
      ],
      [
        ['bill to law', 'Complex legislative path from introduction and committee markup to floor votes, conference reconciliation, and presidential signature or override.'],
        ['standing committees', 'Permanent subject-matter committees in each chamber where most bills are debated, amended, or killed.'],
        ['Speaker of the House', 'Constitutional presiding officer and majority-party leader controlling House floor scheduling and committee assignments.'],
        ['Senate Majority Leader', 'Chief majority-party strategist managing Senate floor scheduling and unanimous consent agreements.'],
        ['filibuster', 'Senate tactic of prolonged debate or procedural delay used to prevent a simple-majority floor vote.'],
        ['cloture', 'Senate Rule XXII procedure requiring 60 votes to end a filibuster and bring a bill to a final vote.'],
        ['veto override', 'Constitutional check requiring a two-thirds vote in both the House and Senate to pass a bill over a presidential veto.'],
        ['House Rules Committee', 'Gatekeeping House committee that sets debate length and amendment rules ("open" or "closed") for major bills.'],
        ['conference committee', 'Temporary bicameral panel appointed to reconcile House and Senate versions of a bill into identical final text.'],
        ['select & joint committees', 'Temporary investigative panels (select) and permanent two-chamber panels (joint) handling oversight and shared research.'],
        ['mandatory vs. discretionary spending', 'Mandatory outlays are fixed by entitlement statutes; discretionary outlays are renewed annually through twelve appropriations bills.'],
        ['pork-barrel spending / logrolling', 'Targeted local funding projects (pork/earmarks) and reciprocal vote-trading (logrolling) used to assemble legislative majorities.'],
        ['unanimous consent / holds', 'Senate floor agreements speeding business (unanimous consent) and individual senators\' threats to object and block action (holds).'],
        ['discharge petition', 'House petition signed by a majority (218 members) to force a bill out of a stalling committee onto the floor.'],
        ['entitlement spending & national debt trade-offs', 'Long-term fiscal squeeze as rising Social Security, Medicare, and debt-interest costs crowd out discretionary spending or widen deficits.'],
      ],
      ['civ-g12-u3-bill-to-law-flowchart'],
      [
        P(
          'Senate Filibuster Protecting Minority Rights vs. Gridlock Critiques',
          'Comparing Viewpoints',
          'Evaluate constitutional and historical arguments for the 60-vote cloture threshold against claims that supermajority rules thwart democratic majorities.'
        ),
      ],
      {
        paragraphs: [
          '## Committee Gatekeeping and House Floor Control',
          'Because thousands of bills are introduced each Congress, specialized subcommittees and committee chairs wield immense negative power to bury proposals quietly without ever facing a recorded floor vote. Article I\'s lawmaking process is built around deliberate friction, ensuring most proposals never move from **bill to law**. Introduced bills go to specialized **standing committees**—such as Ways and Means, Appropriations, or Judiciary—where chairs schedule hearings and markups or quietly let bills expire, complemented by **select & joint committees** for targeted investigations (such as Watergate or January 6) and shared oversight on taxation and the economy. In the House, the **Speaker of the House** and the **House Rules Committee** act as powerful traffic cops, issuing closed or structured rules that bar unwanted floor amendments and set strict debate limits; only a **discharge petition** signed by an absolute majority of 218 members can pry a stalled bill out of a reluctant committee.',
          '## Senate Individualism, Conference Committees, and Vetoes',
          'By contrast, the **Senate Majority Leader** lacks a Rules Committee and governs largely through **unanimous consent / holds**, negotiating floor time with every senator because any single member can place an informal hold or launch a **filibuster**. Ending a filibuster on legislation still requires **cloture** from sixty senators (though Senate precedents lowered the bar to a simple majority for executive and judicial nominations). Once both chambers pass differing versions, a **conference committee** hammers out identical text before sending the bill to the president, whose rejection triggers a high-bar two-thirds **veto override** in both chambers.',
          '## Mandatory Outlays, Debt Trade-Offs, and Bargaining',
          'These procedural rules carry immense stakes during budget battles dividing **mandatory vs. discretionary spending**. Because **entitlement spending & national debt trade-offs**—driven by Social Security, Medicare, Medicaid, and rising interest payments—consume roughly two-thirds of federal outlays automatically unless Congress alters eligibility statutes, lawmakers fight intensely over the remaining discretionary slice for defense, science, and education. To assemble fragile majorities without raising taxes or cutting popular benefits, party leaders sometimes rely on **pork-barrel spending / logrolling**, trading targeted district projects for decisive floor votes.',
          '> **Competing Viewpoints.** Defenders of the Senate filibuster and supermajority norms argue that requiring sixty votes protects regional and political minorities from abrupt policy reversals and encourages durable bipartisan coalitions. Critics respond that silent holds and routine filibusters—nowhere mentioned in Article I—enable partisan minority obstruction, fuel chronic continuing resolutions and shutdown threats, and encourage presidents to govern unilaterally.',
          '## Bicameralism, Appropriations, and Constitutional Design',
          'Article I, Section 7 requires identical passage by both chambers and presentment to the president, while Article I, Section 9 bars any Treasury spending without a statutory appropriation. Consequently, when regular appropriations bills stall under the threat of a filibuster or veto, Congress increasingly bundles trillions of dollars into massive omnibus spending packages or temporary continuing resolutions—concentrating bargaining power in the Speaker of the House, Senate Majority Leader, and White House negotiators.',
          '## Procedure as Power in Congress',
          'Every step from committee referral to cloture and conference reconciliation gives organized minorities leverage to reshape or block legislation. Mastering those institutional rules explains why congressional outcomes often hinge as much on procedure, floor scheduling, and budget pressures as on raw public opinion, and why major domestic reforms frequently require multi-year coalition building. In an era of slim majorities and growing mandatory outlays, procedural gatekeeping—from the House Rules Committee and discharge petitions to Senate holds and omnibus appropriations—determines which national priorities become law, how federal revenues are allocated across competing social, infrastructure, and defense programs nationwide, and whether bipartisan compromise can overcome partisan gridlock during high-stakes fiscal deadlines, debt-ceiling standoffs, and continuing-resolution negotiations across divided chambers in modern American politics.'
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
      'treaties vs. executive agreements',
      'War Powers Resolution (1973)',
      'Twelfth & Twenty-Second Amendments',
      'executive privilege',
      'executive orders',
      'signing statements',
      'unitary executive theory',
    ],
    timelineOrder: [
      'Twelfth Amendment separates presidential and vice-presidential Electoral College ballots (1804)',
      'Executive Office of the President (EOP) institutionalizes White House policy staff (1939)',
      'Twenty-Second Amendment caps presidents at two elected terms (1951)',
      'War Powers Resolution (1973) and *U.S. v. Nixon* (1974) test executive war and privilege claims (1973–1974)',
      'Modern presidents expand executive orders, signing statements, and digital media outreach (2000s–present)',
    ],
    visualAnalysis: [
      'Analyze the Presidential Powers matrix (civ-g12-u3-presidential-powers-matrix): compare how formal Article II checks (treaties, appointments, vetoes) interact with informal modern tools (executive agreements, executive orders, EOP staff).',
      'Connect the Presidential Powers matrix to *Federalist No. 70*: which modern presidential tools fulfill Hamilton\'s call for "energy in the executive," and which stretch beyond Article II\'s original design?',
    ],
    sourceAnalysis: [
      'Analyze Alexander Hamilton\'s arguments in *Federalist No. 70* for a single, energetic executive alongside modern critiques of an "imperial presidency."',
      'Compare competing constitutional interpretations of executive orders and unitary executive theory during periods of congressional gridlock.',
    ],
    checkUnderstanding: [
      'How do the Twelfth & Twenty-Second Amendments, Senate confirmation, treaties vs. executive agreements, and impeachment structure formal presidential accountability?',
      'Why does the tension between Senate checks & quick action surface repeatedly under the War Powers Resolution (1973) and executive privilege disputes?',
      'How do the Executive Office of the President (EOP), White House staff vs. Cabinet, signing statements, and executive orders expand informal presidential power?',
      'How do unitary executive theory and using modern media/social platforms to bypass Congress reshape separation-of-powers debates today?',
    ],
    discussion: [
      'Evaluate *United States v. Nixon* (1974): why did the Supreme Court recognize a limited executive privilege while ruling it cannot block criminal trial subpoenas?',
      'Does unitary executive theory restore democratic accountability by making the president clearly responsible for all agencies, or does it threaten independent regulatory oversight?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate the extent to which the modern presidency has grown too powerful relative to Congress. Develop a defensible claim using *Federalist No. 70*, specific Article II formal powers or checks (such as the War Powers Resolution or Senate confirmation), and modern informal tools (such as executive orders or the bully pulpit).',
  }),
  [
    S(
      'Constitutional Powers & Checks on the President',
      [
        'Article II grants formal (enumerated) powers—Commander in Chief, veto, pocket veto, pardons, and appointments—checked by Senate confirmation and impeachment.',
        'The Twelfth & Twenty-Second Amendments reformed Electoral College balloting and imposed a two-term limit.',
        'Treaties vs. executive agreements and the War Powers Resolution (1973) highlight the tension between Senate checks & quick action.',
        'Executive privilege protects confidential White House advice, though *U.S. v. Nixon* (1974) set clear constitutional limits.',
      ],
      [
        ['formal (enumerated) powers', 'Explicit Article II presidential authorities including Commander in Chief, vetoes, pardons, treaties, and nominations.'],
        ['Commander in Chief', 'Article II role placing the president atop the U.S. military hierarchy under civilian control.'],
        ['veto', 'Article I, Section 7 presidential power to reject passed legislation, subject to a two-thirds override in both chambers.'],
        ['pocket veto', 'Indirect veto occurring when Congress adjourns within ten days of passing a bill and the president withholds signature.'],
        ['pardons', 'Article II power to grant reprieves and pardons for federal offenses, unreviewable by Congress except via impeachment.'],
        ['appointments', 'Presidential power to nominate ambassadors, Cabinet heads, and Article III judges.'],
        ['Senate confirmation', 'Majority Senate approval required to seat presidential nominees to executive and judicial posts.'],
        ['impeachment', 'Constitutional removal process: House majority adopts articles; Senate convicts by two-thirds vote.'],
        ['treaties vs. executive agreements', 'Treaties require a two-thirds Senate vote; executive agreements are international pacts made without Senate ratification.'],
        ['War Powers Resolution (1973)', '1973 statute requiring 48-hour congressional notice of troop deployments and a 60–90 day withdrawal clock absent authorization.'],
        ['Cabinet', 'Heads of the fifteen executive departments who advise the president and manage statutory agencies.'],
        ['Twelfth & Twenty-Second Amendments', '12th (1804) separated presidential and vice-presidential Electoral College votes; 22nd (1951) capped presidents at two elected terms.'],
        ['executive privilege', 'Implied presidential claim to keep confidential White House communications private from Congress and courts.'],
        ['tension between Senate checks & quick action', 'Ongoing clash between slow deliberative advice-and-consent rules and the executive\'s need for rapid diplomatic or military response.'],
        ['*Emancipation Proclamation*', '1863 wartime executive order issued under Commander in Chief powers freeing enslaved people in rebelling Confederate states, later requiring the 13th Amendment for permanent abolition.'],
      ],
      ['civ-g12-u3-presidential-powers-matrix'],
      [
        P(
          'Energetic Executive (*Federalist No. 70*) vs. Fears of an "Imperial Presidency"',
          'Comparing Viewpoints',
          'Analyze Hamilton\'s case for unity, duration, and energy in *Federalist No. 70* alongside modern critiques of unchecked executive war and privilege claims.'
        ),
      ],
      {
        paragraphs: [
          '## Article II Powers and Constitutional Amendments',
          'Unlike parliamentary prime ministers who depend on legislative majorities to stay in office, the American president holds an independent constitutional mandate under Article II, enabling both decisive crisis leadership and sharp clashes with Congress. Article II vests executive authority in a single president, granting **formal (enumerated) powers** to execute federal laws and represent the republic abroad. As **Commander in Chief**, the president directs the armed forces, exercises broad federal **pardons**, and shapes legislation through a regular **veto** or end-of-session **pocket veto**. Two amendments later refined the office: the **Twelfth & Twenty-Second Amendments** respectively separated presidential and vice-presidential Electoral College ballots after the 1800 tie (1804) and limited presidents to two elected terms after Franklin D. Roosevelt\'s four victories (1951). Together, these structural rules define the formal boundaries of presidential authority.',
          '## Senate Checks, Diplomacy, and War Powers',
          'The Framers balanced executive energy with legislative oversight, creating an enduring **tension between Senate checks & quick action**. Presidential **appointments** to the **Cabinet**, federal courts, and embassies require **Senate confirmation**, while serious misconduct can trigger **impeachment**. In diplomacy, because formal treaties require a supermajority two-thirds Senate vote, presidents increasingly rely on **treaties vs. executive agreements**—forging international commitments such as trade or climate accords without Senate ratification. Similarly, after prolonged undeclared wars in Korea and Vietnam, Congress enacted the **War Powers Resolution (1973)** over President Nixon\'s veto, requiring 48-hour notice of troop deployments and withdrawal within 60 to 90 days unless Congress authorizes force—a mandate presidents of both parties have frequently disputed as unconstitutional.',
          '## *Federalist No. 70* Versus Modern Constitutional Checks',
          'Hamilton\'s defense of a single energetic executive in *Federalist No. 70* assumed that voters and Congress could easily identify and punish presidential misconduct. In practice, modern presidents wield vast national-security and intelligence agencies, making congressional oversight through the War Powers Resolution, Senate confirmation hearings, and *U.S. v. Nixon*\'s limits on executive secrecy essential to preserve Article I\'s role in war-making, treaties, and investigations.',
          '## Executive Privilege and *U.S. v. Nixon*',
          'Presidents have also asserted **executive privilege**—an implied right to shield candid White House advice from congressional or judicial scrutiny. In *United States v. Nixon* (1974), the Supreme Court unanimously recognized a qualified privilege for national security and candid counsel, yet rejected President Nixon\'s claim of absolute secrecy, ordering the Watergate tapes turned over for a criminal trial because no president stands above the rule of law.',
          '> **Competing Viewpoints.** In *Federalist No. 70*, Alexander Hamilton argued that "energy in the executive is a leading character in the definition of good government," warning that a plural executive or excessive legislative meddling destroys speed and clear accountability. Critics of an "imperial presidency" counter that undeclared military strikes, expansive executive agreements, and broad privilege claims have eroded Congress\'s constitutional authority.',
          '## Calibration of Executive Restraints',
          'Whenever national security collides with congressional oversight, Article II\'s spare text forces both branches and the courts to negotiate boundaries. From *U.S. v. Nixon* and the War Powers Resolution to contemporary disputes over drone strikes, tariffs, pardons, and Senate confirmations, that continuous tug-of-war defines the constitutional limits of the modern presidency and tests how effectively checks and balances restrain executive ambition. Constitutional amendments—including the Twelfth Amendment\'s separation of presidential and vice-presidential ballots and the Twenty-Second Amendment\'s two-term limit—further structure executive power. Even as global crises demand rapid leadership, Article I\'s power of the purse, impeachment authority, and Article II\'s Senate confirmation requirement ensure that Congress retains decisive institutional leverage over executive action in both domestic and foreign affairs across changing administrations, shifting partisan majorities, high-stakes Supreme Court disputes, cabinet transitions, diplomatic negotiations, and evolving security challenges worldwide today. A classic illustration of **Commander in Chief** power—and its constitutional boundaries—was President Abraham Lincoln\'s ***Emancipation Proclamation*** (1863). Framed explicitly as a wartime military measure, it freed enslaved people in rebelling Confederate territory without touching loyal border states, demonstrating that executive orders cannot permanently rewrite domestic law without constitutional amendment, which arrived with the Thirteenth Amendment in 1865.'
        ]
      }
    ),
    S(
      'Modern Presidency, Executive Orders & the Bully Pulpit',
      [
        'Informal powers, the Executive Office of the President (EOP), and White House staff vs. Cabinet dynamics shape modern executive governance.',
        'Executive orders and signing statements allow presidents to steer agencies and interpret statutes, sparking debates over unitary executive theory.',
        'Presidents leverage the State of the Union, the bully pulpit, and modern media/social platforms to bypass Congress, even as clout ebbs in a lame duck term.',
        'Courts and subsequent administrations limit the permanence of unilateral presidential directives.',
      ],
      [
        ['informal powers', 'Unenumerated presidential capacities rooted in custom, administrative control, and public persuasion.'],
        ['executive orders', 'Binding directives from the president to federal executive agencies guiding statutory implementation.'],
        ['State of the Union', 'Annual Article II report transformed into a prime-time legislative agenda speech before Congress.'],
        ['bully pulpit', 'Presidential use of unmatched national visibility to rally voters and pressure lawmakers.'],
        ['Executive Office of the President (EOP)', 'Cluster of West Wing policy and budget agencies—including OMB and NSC—supporting presidential management.'],
        ['signing statements', 'Written presidential statements attached to signed bills noting constitutional objections or enforcement interpretations.'],
        ['White House staff vs. Cabinet', 'Contrast between loyal, unconfirmed West Wing aides and Senate-confirmed Cabinet secretaries balancing agency constituencies.'],
        ['lame duck', 'Final period of a president\'s term after a successor is chosen (or in a second term) when legislative leverage typically declines.'],
        ['unitary executive theory', 'Constitutional theory holding that Article II vests all executive power solely in the president, limiting congressional insulation of agencies.'],
        ['using modern media/social platforms to bypass Congress', 'Direct digital, podcast, and social-media outreach enabling presidents to mobilize voters around legislative gatekeepers.'],
      ],
      [],
      [
        P(
          'Executive Orders in Gridlock vs. Executive Overreach Bypassing Congress',
          'Comparing Viewpoints',
          'Evaluate arguments that unilateral directives and unitary executive theory ensure decisive accountability against warnings of executive overreach.'
        ),
      ],
      {
        paragraphs: [
          '## Institutionalizing the Modern White House',
          'As the federal government grew into a global superpower and domestic safety net after 1933, presidents expanded White House staff and budget review to coordinate—and often direct—executive agencies from the West Wing. Beginning with Franklin D. Roosevelt\'s New Deal, presidents built an administrative apparatus to match twentieth-century demands through **informal powers**. Established in 1939, the **Executive Office of the President (EOP)** houses the Office of Management and Budget (OMB), which screens agency budgets and regulations, alongside the National Security Council. Inside the administration, **White House staff vs. Cabinet** dynamics often favor West Wing aides: because chief of staff and communications directors need no Senate confirmation, presidents trust them more closely than **Cabinet** secretaries, who must answer to congressional committees and career agency cultures across administrations.',
          '## Executive Orders, Signing Statements, and Unitary Theory',
          'To govern amid legislative stalemates, presidents rely on **executive orders** directing federal agencies on immigration enforcement, environmental rules, and civil rights compliance, as well as **signing statements** asserting constitutional objections to parts of newly enacted laws. Legal debates over these tools increasingly invoke **unitary executive theory**—the view that Article II vests the *entire* executive power in one president, meaning Congress cannot insulate agency heads or prosecutors from presidential removal or direction (a principle central to recent Supreme Court rulings like *Seila Law v. CFPB* in 2020).',
          '## Bully Pulpit, Digital Media, and Lame-Duck Limits',
          'Public persuasion complements administrative action. From Theodore Roosevelt\'s **bully pulpit** and the prime-time **State of the Union** to **using modern media/social platforms to bypass Congress**, presidents speak directly to partisan coalitions via livestreams, podcasts, and social feeds to pressure reluctant lawmakers. Yet public approval fluctuates sharply, and once midterm losses or a second-term **lame duck** window arrive, Congress and state attorneys general frequently stall or reverse White House initiatives.',
          '> **Competing Viewpoints.** Defenders of strong executive action argue that when partisan polarization paralyzes Congress, executive orders and unitary control over agencies deliver timely problem-solving and clear voter accountability for administrative outcomes. Critics warn that governing through unilateral directives and aggressive removal claims bypasses Article I deliberation, breeds regulatory whiplash across administrations, and weakens separation of powers.',
          '## Judicial Limits on Unilateral Directives',
          'Even when presidents claim broad authority under the Take Care Clause or unitary executive theory, federal courts actively police the boundary between executing laws and making new ones. In *Youngstown Sheet & Tube Co. v. Sawyer* (1952), the Supreme Court struck down President Truman\'s steel-mill seizure because Congress had rejected that tool—establishing Justice Robert Jackson\'s famous three-tier framework showing presidential power is weakest when it defies congressional will.',
          '## Durability Versus Speed',
          'Because executive orders can be struck down by federal courts under the Administrative Procedure Act or revoked on Day One by a successor, unilateral action rarely substitutes for statute. Moreover, Congress can defund executive initiatives through appropriations riders or override them with new legislation, while federal courts increasingly scrutinize sweeping agency directives under the major-questions doctrine, requiring clear congressional authorization for rules of vast economic or political significance. Even when presidents leverage the Executive Office of the President and modern media platforms to bypass traditional gatekeepers, midterm elections and judicial injunctions routinely narrow executive reach. Furthermore, signing statements cannot rewrite statutory text when federal judges enforce clear legislative intent. Lasting national policy still depends on building durable congressional majorities, winning public support through the bully pulpit, negotiating across divided chambers, and surviving judicial review across changing administrations and shifting political coalitions, proving that persuasion, committee bargaining, and statutory legislation remain indispensable to durable presidential leadership, public legitimacy, and constitutional governance in the modern United States across every era.'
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
      '*Marbury v. Madison* (1803)',
      '*Federalist No. 78* ("least dangerous branch")',
      'writ of certiorari',
      '*stare decisis*',
      'originalism',
      'living constitution',
      'legitimacy of the Supreme Court in divided eras',
    ],
    timelineOrder: [
      '*Federalist No. 78* defends life-tenured judicial independence as the "least dangerous branch" (1788)',
      '*Marbury v. Madison* establishes judicial review over unconstitutional federal statutes (1803)',
      'Judiciary Act of 1925 grants the Supreme Court discretionary control via *writs of certiorari* (1925)',
      '*Brown v. Board of Education* overturns *Plessy*, illustrating limits to *stare decisis* (1954)',
      'High-stakes confirmation battles sharpen debates over originalism, living constitution, and Court legitimacy (1987–present)',
    ],
    visualAnalysis: [
      'Using the Federal Court Hierarchy pyramid (civ-g12-u3-federal-court-pyramid), trace how cases filter from District Courts and Courts of Appeals to the Supreme Court via the rule of four and *writs of certiorari*, and explain how *Marbury* anchors the apex.',
      'Connect the Federal Court Hierarchy pyramid to *Federalist No. 78*: why does Article III life tenure protect appellate independence, and which constitutional checks remain available to Congress and the states?',
    ],
    sourceAnalysis: [
      'Analyze Alexander Hamilton\'s defense of judicial review and life tenure in *Federalist No. 78* ("least dangerous branch") alongside *Marbury v. Madison* (1803).',
      'Compare originalist and living-constitution philosophies on *stare decisis*, judicial restraint, and the Court\'s institutional legitimacy.',
    ],
    checkUnderstanding: [
      'How do original vs. appellate jurisdiction, the rule of four, writs of certiorari, and majority / concurring / dissenting opinions structure Supreme Court decision-making?',
      'How did *Marbury v. Madison* (1803) and *Federalist No. 78* justify judicial review without an explicit judicial-review clause in Article III?',
      'How do *stare decisis*, originalism, living constitution, judicial activism, judicial restraint, and *amicus curiae* briefs interact in landmark rulings?',
      'How do checks on the courts (appointments, jurisdiction, amendments), politicization of confirmation battles, and legitimacy in divided eras test judicial independence?',
    ],
    discussion: [
      'Evaluate whether *Federalist No. 78*\'s description of the judiciary as the "least dangerous branch" remains accurate when Supreme Court rulings decide nationwide social, regulatory, and election disputes.',
      'Do politicized Senate confirmation battles and shifting precedents threaten the legitimacy of the Supreme Court in divided eras?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate whether an independent, life-tenured Supreme Court exercising judicial review strengthens or undermines American constitutional democracy. Use *Federalist No. 78*, *Marbury v. Madison* (1803), and specific checks on the courts or interpretive philosophies as evidence.',
  }),
  [
    S(
      'Court Structure, Jurisdiction & *Marbury v. Madison*',
      [
        'Article III structures the three-tier federal court system with life tenure, pairing trial original jurisdiction with appellate jurisdiction.',
        '*Federalist No. 78* ("least dangerous branch") and *Marbury v. Madison* (1803) established judicial review as a core constitutional check.',
        'The rule of four and *writs of certiorari* filter petitions, producing majority / concurring / dissenting opinions.',
        'Elected branches retain formal checks on the courts through appointments, jurisdiction rules, court size, and constitutional amendments.',
      ],
      [
        ['federal court system', 'Three-level Article III judiciary: 94 District Courts, 13 Circuit Courts of Appeals, and the U.S. Supreme Court.'],
        ['original vs. appellate jurisdiction', 'Original jurisdiction covers initial fact-finding trials; appellate jurisdiction reviews lower-court legal errors.'],
        ['judicial review', 'Constitutional authority of federal courts to declare statutes or executive actions unconstitutional.'],
        ['*Marbury v. Madison* (1803)', 'Marshall Court decision establishing judicial review by invalidating Section 13 of the Judiciary Act of 1789.'],
        ['life tenure', 'Article III protection allowing judges to serve "during good Behaviour" free from political firing or pay cuts.'],
        ['rule of four', 'Supreme Court practice requiring four of nine justices to vote to grant review of a petition.'],
        ['writ of certiorari', 'Formal order by which the Supreme Court accepts an appeal and calls up the lower-court record.'],
        ['majority / concurring / dissenting opinions', 'Majority announces binding law; concurring agrees with the result on different grounds; dissenting explains opposing reasoning.'],
        ['*Federalist No. 78* ("least dangerous branch")', 'Hamilton\'s essay defending life tenure and judicial review because courts hold "neither FORCE nor WILL, but merely judgment."'],
        ['checks on the courts', 'Constitutional limits including presidential appointments, Senate confirmation, congressional jurisdiction/court-size laws, and Article V amendments.'],
        ['criminal law', 'Body of law in which the government prosecutes offenses against public order, requiring proof beyond a reasonable doubt.'],
        ['civil law', 'Body of law resolving private disputes over contracts, property, or torts using a preponderance of the evidence standard.'],
      ],
      ['civ-g12-u3-federal-court-pyramid'],
      [
        P(
          'Judicial Independence via Life Tenure (*Federalist No. 78*) vs. Accountability Concerns',
          'Comparing Viewpoints',
          'Evaluate Hamilton\'s argument that life tenure protects higher constitutional law against critiques of unaccountable judicial supremacy.'
        ),
      ],
      {
        paragraphs: [
          '## Hierarchy, Jurisdiction, and *Federalist No. 78*',
          'Article III restricts federal judicial power to actual "cases and controversies" involving concrete injuries and legal standing, preventing courts from issuing advisory opinions or policing purely political questions. Article III anchors the **federal court system**, dividing authority across 94 U.S. District Courts (**original jurisdiction** trials with juries and witnesses), 13 Circuit Courts of Appeals (**appellate jurisdiction** three-judge panels reviewing legal errors), and one nine-justice Supreme Court. In ***Federalist No. 78***, Alexander Hamilton famously called the judiciary the ***"least dangerous branch"*** because it commands "neither FORCE nor WILL, but merely judgment." To keep courts independent of transient political majorities, Article III grants federal judges **life tenure** during "good Behaviour" and forbids Congress from reducing their salaries while in office.',
          '## *Marbury v. Madison* and Judicial Review',
          'Although Article III never explicitly uses the phrase **judicial review**, Chief Justice John Marshall grounded it in constitutional supremacy in ***Marbury v. Madison*** (1803). When William Marbury sought a writ of mandamus directly in the Supreme Court under Section 13 of the Judiciary Act of 1789, Marshall ruled that Congress had unconstitutionally expanded the Court\'s original jurisdiction beyond Article III\'s text—declaring that "a law repugnant to the constitution is void" and cementing the courts\' power to strike down acts of Congress and the executive.',
          '## Docket Control, Opinions, and Checks on the Courts',
          'Under the **rule of four**, the Supreme Court grants a **writ of certiorari** to roughly one percent of annual petitions, focusing on circuit splits and major constitutional questions, then issues **majority / concurring / dissenting opinions** that shape national law. Yet the judiciary is not unchecked: **checks on the courts** include presidential nomination, Senate confirmation, impeachment, Congress\'s power to alter the number of justices or restrict appellate jurisdiction under Article III, and Article V amendments (such as the 14th Amendment overturning *Dred Scott* and the 16th Amendment overturning *Pollock*).',
          '> **Competing Viewpoints.** Defenders of *Federalist No. 78* argue that insulated, life-tenured judges are indispensable to enforce minority protections and structural limits when elected officials bend the Constitution for partisan gain. Critics counter that judicial review allows nine unelected justices to nullify laws passed by Congress and state legislatures, raising recurring tensions with democratic self-rule.',
          '## Constitutional Basis and Democratic Tension',
          'Together, *Federalist No. 78* and *Marbury v. Madison* rest on the premise that a written constitution is a higher law enacted by "We the People," outranking ordinary statutes passed by temporary legislative majorities. When the Supreme Court strikes down an act of Congress or a state law, it claims to enforce the people\'s own constitutional compact—yet Congress\'s Article III power over appellate jurisdiction and the Article V amendment process ensure that final constitutional authority still belongs to the broader political system.',
          '## Independent Judgment Without Enforcement Power',
          'Because courts depend on executive enforcement and legislative funding, judicial authority rests heavily on institutional credibility. As Alexander Hamilton noted in *Federalist No. 78*, the judiciary lacks both the sword of the executive and the purse of Congress, meaning its rulings endure only when citizens and elected officials accept the legitimacy of constitutional reasoning. Furthermore, Congress retains constitutional tools—including control over federal court budgets, appellate jurisdiction exceptions, Senate confirmation of lifetime nominees, and the power to propose constitutional amendments—to check judicial overreach. When the Supreme Court grants *certiorari* to resolve circuit splits, it shapes national legal uniformity across all fifty states. Balancing judicial independence with constitutional checks, and deciding when to exercise judicial review rather than deferring to elected lawmakers, remains essential to Article III and constitutional government across eras of sharp political conflict, social change, landmark litigation, federalism disputes, and institutional testing across every generation of modern American constitutional democracy and law. Finally, everyday courtroom practice distinguishes **criminal law**—where government prosecutors must prove guilt *beyond a reasonable doubt* for offenses against society—from **civil law**, which settles private disputes over contracts, property, or injuries under a *preponderance of the evidence* standard.'
        ]
      }
    ),
    S(
      'Precedent, Judicial Philosophy & Checks on Courts',
      [
        'Precedent and *stare decisis* anchor legal continuity, even as landmark rulings occasionally overturn past doctrine.',
        'Justices debate judicial restraint versus judicial activism alongside originalism and living constitution philosophies, informed by *amicus curiae* briefs.',
        'Politicization of confirmation battles has intensified partisan scrutiny of Supreme Court nominees.',
        'Scholars debate the legitimacy of the Supreme Court in divided eras when major precedents shift rapidly.',
      ],
      [
        ['precedent', 'Authoritative prior court decision guiding lower courts and future rulings on comparable legal issues.'],
        ['*stare decisis*', 'Latin principle ("let the decision stand") counseling courts to respect settled precedent for stability and fairness.'],
        ['judicial activism', 'Judicial willingness to invalidate elected-branch laws or overturn precedent to enforce constitutional rights or limits.'],
        ['judicial restraint', 'Approach urging judges to defer to legislative majorities unless a statute plainly violates constitutional text.'],
        ['originalism', 'Interpretive method anchoring constitutional meaning to the public understanding at the time of adoption.'],
        ['living constitution', 'Interpretive method treating broad constitutional phrases as adaptable to evolving social and technological realities.'],
        ['*amicus curiae* briefs', '"Friend of the court" filings by interest groups, states, or experts supplying legal and empirical context.'],
        ['politicization of confirmation battles', 'Heightened partisan conflict, filibuster rule changes, and interest-group campaigns surrounding Senate judicial confirmations.'],
        ['legitimacy of the Supreme Court in divided eras', 'Debate over whether public trust in the Court as a neutral legal institution survives sharp ideological splits and reversed precedents.'],
      ],
      [],
      [
        P(
          '*Originalism* vs. *Living Constitution* Interpretation',
          'Comparing Viewpoints',
          'Analyze Justice Scalia\'s originalist defense of fixed textual limits against Justice Breyer and living-constitution arguments for adaptive constitutional principles.'
        ),
      ],
      {
        paragraphs: [
          '## *Stare Decisis*, Precedent, and *Amicus* Advocacy',
          'Because Article III grants life tenure, presidential nominations and Senate confirmations serve as the primary democratic link between voters and the federal bench. When successive appointments shift the Court\'s ideological balance and lead justices to narrow or overrule decades-old precedents, legal scholars debate whether departing from *stare decisis* corrects constitutional error or undermines public faith in impartial, nonpartisan adjudication.',
          'Stability in American law depends on **precedent** and ***stare decisis*** (*"let the decision stand"*), which instruct judges to follow prior rulings unless compelling errors justify departure—as when *Brown v. Board of Education* (1954) repudiated *Plessy v. Ferguson* (1896) or *Dobbs v. Jackson* (2022) overturned *Roe v. Wade* (1973). During deliberation, advocacy groups, state attorneys general, and historians flood the docket with ***amicus curiae* briefs** ("friend of the court" filings) to highlight practical consequences and competing historical records.',
          '## Restraint, Activism, and Interpretive Clash',
          'Judicial debates center on both institutional role and interpretive method. **Judicial restraint** counsels deference to Congress and state legislatures, whereas **judicial activism** reflects greater readiness to strike down statutes or overturn precedent—a critique leveled at both the Warren Court\'s rights expansions and conservative rulings voiding campaign-finance or regulatory laws. Methodologically, **originalism** binds judges to the Constitution\'s original public meaning when ratified, whereas **living constitution** theorists read broad clauses—like "equal protection" and "unreasonable searches"—in light of modern conditions.',
          '## Confirmation Battles and Institutional Legitimacy',
          'Because Supreme Court rulings decide abortion, gun rights, affirmative action, and agency power, **politicization of confirmation battles** has intensified dramatically since the 1980s, culminating in the Senate\'s 2017 elimination of the 60-vote filibuster for Supreme Court nominees. Consequently, observers closely debate the **legitimacy of the Supreme Court in divided eras**, noting how declining public approval and proposals for 18-year term limits reflect tension between legal neutrality and polarized politics.',
          '> **Competing Viewpoints.** Originalists contend that fixed historical meaning is the only objective check stopping unelected justices from writing personal policy preferences into the Constitution. Living-constitution advocates respond that rigid originalism ignores how the nation expanded equality and faces digital-age realities the Framers could never imagine, risking public alienation when long-settled rights are revoked.',
          '## Guarding Institutional Credibility',
          'Because Article III courts lack enforcement troops or spending power, their rulings depend on voluntary compliance by presidents, Congress, and state officials—making public trust in principled legal reasoning essential. Lacking an enforcement arm of its own, the Supreme Court relies on reasoned opinions, transparent standards of review, and respect for precedent to command obedience across states and branches. Whether justices ground decisions in original public meaning or evolving constitutional principles, every landmark opinion enters a broader democratic dialogue with Congress, state legislatures, and voters. How justices balance original text, *stare decisis*, and restraint—and how presidents and senators navigate confirmation battles, judicial ethics debates, and public scrutiny—will continue to define judicial legitimacy in polarized times, shaping public confidence in equal justice under law. Ultimately, both originalists and living-constitution theorists seek to preserve the Court\'s authority as a neutral arbiter above ordinary partisan politics, even when their rulings spark intense national debate over the meaning of constitutional rights, the limits of federal power, and the proper pace of legal change in a diverse republic. When Congress responds to controversial rulings through new statutes or constitutional-amendment proposals, and when states test legal boundaries through fresh litigation, that ongoing constitutional dialogue reinforces the separation of powers across generations, protects judicial independence, strengthens public trust, defends equal protection, upholds due process, balances competing constitutional rights, and preserves democratic accountability nationwide across changing eras, shifting political coalitions, and evolving constitutional disputes.'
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
      'Pendleton Civil Service Act (1883)',
      'Hatch Act',
      'bureaucratic discretion',
      'Administrative Procedure Act',
      'iron triangles',
      'issue networks',
      'regulatory capture',
      'Chevron deference / *Loper Bright* shift',
    ],
    timelineOrder: [
      'Pendleton Civil Service Act (1883) initiates the nonpartisan federal merit system (1883)',
      'Hatch Act restricts partisan political activity by career civil servants (1939)',
      'Administrative Procedure Act codifies public notice-and-comment rule-making (1946)',
      'Whistleblower Protection Act shields federal employees reporting agency abuse (1989)',
      '*Loper Bright Enterprises v. Raimondo* ends *Chevron* deference, expanding judicial oversight of agencies (2024)',
    ],
    visualAnalysis: [
      'Analyze the Iron Triangles & Issue Networks diagram (civ-g12-u3-iron-triangle-diagram): trace the mutual exchanges among agencies, committees, and interest groups, and explain how issue networks and *regulatory capture* alter accountability.',
      'Connect the Iron Triangles diagram to congressional oversight tools (appropriations, subpoenas & hearings) and judicial review (*Loper Bright*): which branch exerts the strongest check on bureaucratic discretion?',
    ],
    sourceAnalysis: [
      'Compare arguments for nonpartisan merit-based expertise in agencies against unitary-executive and DOGE-style calls for political accountability and downsizing.',
      'Evaluate how the Administrative Procedure Act and the *Loper Bright* (2024) reversal of *Chevron* deference reshape the balance between agency rule-making and judicial review.',
    ],
    checkUnderstanding: [
      'How do Cabinet departments, independent regulatory agencies, and government corporations differ in insulation from presidential removal?',
      'How did the Pendleton Civil Service Act (1883), merit system, and Hatch Act curb the spoils system while preserving bureaucratic discretion?',
      'How do the Administrative Procedure Act and administrative rule-making constrain agency discretion?',
      'How do iron triangles, issue networks, regulatory capture, whistleblower protections, appropriations, and the *Chevron*/*Loper Bright* shift shape modern oversight?',
    ],
    discussion: [
      'Evaluate the Supreme Court\'s 2024 *Loper Bright* decision ending *Chevron* deference: should federal judges or specialized agency scientists interpret ambiguous statutory terms?',
      'How do executive reorganizations and DOGE-style efficiency initiatives balance cutting bureaucratic waste against preserving nonpartisan expertise and congressional statutory mandates?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate whether the federal bureaucracy is sufficiently accountable to the American public through the president, Congress, and the courts. Support your argument using specific mechanisms such as the merit system, the Administrative Procedure Act, appropriations oversight, or the *Loper Bright* shift.',
  }),
  [
    S(
      'Cabinet Departments, Agencies & the Merit System',
      [
        'The federal bureaucracy executes laws across Cabinet departments, independent regulatory agencies, and government corporations.',
        'The Pendleton Civil Service Act (1883) and Hatch Act replaced the spoils system (patronage) with a professional civil service and merit system.',
        'Agencies exercise bureaucratic discretion through administrative rule-making governed by the Administrative Procedure Act (1946).',
        'Modern debates weigh efficiency vs. accountability in unelected agencies.',
      ],
      [
        ['federal bureaucracy', 'Executive-branch apparatus of departments, independent agencies, and corporations implementing federal statutes.'],
        ['Cabinet departments', 'Fifteen major executive departments led by Senate-confirmed secretaries handling core national missions.'],
        ['independent regulatory agencies', 'Specialized bodies (EPA, FCC, SEC) with multi-member commissions insulated from at-will presidential firing.'],
        ['government corporations', 'Federally owned enterprises (USPS, Amtrak) charging user fees for public services.'],
        ['spoils system (patronage)', 'Nineteenth-century practice of distributing federal jobs to partisan loyalists after elections.'],
        ['merit system', 'Civil-service hiring and promotion based on competitive exams and technical qualifications.'],
        ['Pendleton Civil Service Act (1883)', 'Reform statute creating the federal merit system after President Garfield\'s assassination.'],
        ['civil service', 'Nonpartisan corps of career federal employees serving across changing presidential administrations.'],
        ['Hatch Act', '1939 statute barring career federal employees from partisan campaigning on duty or using official authority.'],
        ['bureaucratic discretion', 'Authority of agencies to interpret statutory ambiguities and decide enforcement priorities.'],
        ['administrative rule-making', 'Quasi-legislative process by which agencies draft binding regulations published in the Federal Register.'],
        ['Administrative Procedure Act', '1946 law requiring agencies to give public notice, invite citizen comments, and justify rules against arbitrary action.'],
        ['efficiency vs. accountability in unelected agencies', 'Core administrative tension between insulated technical competence and responsiveness to elected officials.'],
      ],
      [],
      [
        P(
          'Nonpartisan Merit Experts vs. Political Responsiveness to Elected Presidents',
          'Comparing Viewpoints',
          'Analyze arguments for professional civil-service insulation against unitary-executive calls for greater presidential hiring and firing power.'
        ),
      ],
      {
        paragraphs: [
          '## Departments, Independent Agencies, and Corporations',
          'Created by congressional statute rather than detailed in Article II, the federal bureaucracy sits at the intersection of all three branches—funded by Congress, directed by the president, and reviewed by federal courts. Congress writes statutory frameworks, yet the **federal bureaucracy**—over two million civilian employees—executes those laws daily. Fifteen **Cabinet departments** (from Defense and Treasury to Education) report directly to Senate-confirmed secretaries. To regulate technical markets with less partisan interference, Congress created **independent regulatory agencies** such as the EPA, FCC, and SEC, governed by staggered multi-member commissions, alongside **government corporations** like the U.S. Postal Service and Amtrak that operate with user fees.',
          '## From Spoils System to Professional Civil Service',
          'For decades after Andrew Jackson, presidents staffed agencies through the **spoils system (patronage)**, trading government jobs for campaign loyalty. After President James Garfield was assassinated by a frustrated job-seeker in 1881, Congress enacted the **Pendleton Civil Service Act (1883)**, establishing a **merit system** grounded in exams and professional credentials. Today\'s nonpartisan **civil service** is further regulated by the **Hatch Act** (1939), which protects employees from political coercion while barring partisan electioneering on federal time.',
          '## Rule-Making and the Administrative Procedure Act',
          'Because statutes rarely specify every technical standard, agencies wield **bureaucratic discretion** through **administrative rule-making**, drafting regulations that carry the force of federal law. To prevent arbitrary decrees, the **Administrative Procedure Act** (1946) requires agencies to publish proposed rules in the *Federal Register*, hold public notice-and-comment periods, and respond to stakeholder evidence—opening agency rules to federal court challenges. These structures sharpen the dilemma of **efficiency vs. accountability in unelected agencies**, as career scientists and economists provide continuity across administrations while critics argue insulation weakens voters\' control when administrations change.',
          '> **Competing Viewpoints.** Defenders of civil-service protections warn that restoring political patronage would politicize food safety, aviation inspections, and economic data. Critics reply that entrenched career officials can obstruct elected presidents\' mandates, urging wider executive authority to reclassify and remove policy-making bureaucrats.',
          '## Statutory Delegation and Procedural Safeguards',
          'From the Pendleton Act (1883) and the Hatch Act (1939) to the Administrative Procedure Act (1946), Congress constructed a legal framework intended to combine nonpartisan expertise with transparent rule-making. Because agencies promulgate thousands of binding regulations each year—far outnumbering statutes passed by Congress—the notice-and-comment process, cost-benefit review by the Office of Management and Budget, and federal judicial review serve as vital checks on administrative discretion.',
          '## Democratic Legitimacy of Administration',
          'Balancing expert competence with elected accountability defines modern administrative law. Because Congress frequently writes broad statutory mandates—from clean-air standards to financial-market rules—career specialists and Senate-confirmed agency heads exercise vast day-to-day authority over American society. How presidents, Congress, and courts calibrate agency discretion, civil-service protections, and notice-and-comment rule-making under the Administrative Procedure Act shapes everyday regulation across the American economy, touching everything from clean-air rules and drug approvals to labor, housing, and consumer safety standards nationwide. Meanwhile, whistleblowers, inspectors general, and congressional oversight committees work to expose waste, fraud, and political interference inside federal departments. At the same time, debates over Schedule F–style workforce reclassification and independent-agency removal protections illustrate ongoing constitutional tension over how much control the White House should exercise over career civil servants. Ultimately, every administrative dispute tests how effectively democratic institutions govern technical complexity without losing public accountability. Whether voters favor streamlined deregulation or stronger federal oversight, the civil service remains central to turning congressional statutes into enforceable national policy across every region of the country, every federal regulatory agency, every state partnership, every local community, every public institution, every congressional oversight hearing, every judicial review challenge, and every sector of modern economic, technological, environmental, public-health, and social life today.'
        ]
      }
    ),
    S(
      'Iron Triangles, Issue Networks & Congressional Oversight',
      [
        'Iron triangles and broader issue networks shape agency rule-making, while regulatory capture risks aligning regulators with industry.',
        'Congress checks agencies via congressional oversight, appropriations (power of the purse), subpoenas & hearings, and whistleblower protections.',
        'The *Chevron* deference / *Loper Bright* shift (2024) ended judicial deference to agency statutory interpretations.',
        'Executive reorganizations & DOGE-style efficiency debates test the boundary between cutting bureaucracy and statutory law.',
      ],
      [
        ['iron triangles', 'Mutually supportive three-way policy alliances among a congressional committee, an agency, and an interest group.'],
        ['congressional oversight', 'Legislative monitoring of executive agencies to ensure faithful execution of statutes and budgets.'],
        ['appropriations (power of the purse)', 'Congressional budget control used to fund, restrict, or defund specific agency programs.'],
        ['subpoenas & hearings', 'Investigative powers enabling committees to compel testimony and internal agency records.'],
        ['issue networks', 'Fluid, broad policy coalitions linking agencies, legislators, lobbyists, academics, media, and state officials.'],
        ['regulatory capture', 'Phenomenon in which a regulatory agency advances the interests of regulated firms over the public interest.'],
        ['whistleblower protections', 'Statutory safeguards protecting federal employees who expose agency fraud, waste, or illegality.'],
        ['Chevron deference / *Loper Bright* shift', '2024 Supreme Court reversal of *Chevron U.S.A. v. NRDC* (1984), ending judicial deference to agency readings of ambiguous statutes.'],
        ['executive reorganizations & DOGE-style efficiency debates', 'Contemporary debates over shrinking agencies, cutting federal spending, and balancing executive efficiency against statutory and data oversight.'],
      ],
      ['civ-g12-u3-iron-triangle-diagram'],
      [
        P(
          'Expert Agency Rule-Making vs. Concerns Over Excessive Regulation',
          'Comparing Viewpoints',
          'Evaluate defenses of expert environmental and consumer regulation against *Loper Bright* critiques of administrative overreach and DOGE-style downsizing.'
        ),
      ],
      {
        paragraphs: [
          '## Iron Triangles, Issue Networks, and Capture',
          'Because federal regulations carry civil and criminal penalties, regulated industries, labor unions, and environmental groups invest heavily in lobbying committees, filing administrative comments, and litigating agency rules. Agency rule-making rarely happens in a political vacuum. Traditional **iron triangles** link a federal agency, a specialized congressional subcommittee, and an interest group in mutual exchanges of funding, favorable rules, and campaign support. In high-salience fields like energy or healthcare, broader **issue networks**—including think tanks, journalists, rival advocacy groups, and state attorneys general—compete to shape policy. Yet close agency-industry ties still risk **regulatory capture**, when regulators adopt industry perspectives—prompting statutory **whistleblower protections** to shield employees who expose misconduct.',
          '## Congressional Oversight and Appropriations',
          'Lawmakers check unelected agencies through **congressional oversight**. Congress wields **appropriations (power of the purse)** to expand or cut agency budgets and attach policy riders, while committees issue **subpoenas & hearings** to question agency leaders and review internal records under public scrutiny.',
          '## Judicial Checks: The *Chevron* to *Loper Bright* Shift',
          'Courts have also dramatically reshaped agency authority through the **Chevron deference / *Loper Bright* shift**. Under *Chevron U.S.A. v. Natural Resources Defense Council* (1984), courts deferred to reasonable agency interpretations of ambiguous statutes. In *Loper Bright Enterprises v. Raimondo* (2024), the Supreme Court overruled *Chevron*, holding under the Administrative Procedure Act that Article III judges—not executive agencies—must exercise independent judgment on statutory meaning. Meanwhile, **executive reorganizations & DOGE-style efficiency debates** (2025–2026) spotlighted tensions over the size of the administrative state: supporters of downsizing argued that cutting overlapping offices and regulations reduces waste, while critics warned that unilateral agency cuts bypass congressional appropriations and threaten public services and data safeguards.',
          '> **Competing Viewpoints.** Proponents of strong regulatory agencies contend that complex environmental, financial, and AI risks demand expert rule-making that generalist judges and gridlocked legislators cannot supply. Critics counter that *Loper Bright* and strict oversight rightly restore lawmaking to Congress and keep unelected bureaucrats within constitutional bounds.',
          '## Oversight, Courts, and Modern Efficiency Reforms',
          'Together, congressional appropriations, inspector-general audits, whistleblower disclosures, and post-*Loper Bright* judicial review form an interlocking web of accountability over the federal bureaucracy. Even when presidents launch DOGE-style efficiency drives or agencies face deregulatory challenges in court, underlying statutory duties enacted by Congress remain binding until lawmakers amend the law—ensuring that administrative reform plays out across all three branches rather than by executive decree alone.',
          '## Three-Branch Accountability',
          'Between congressional funding, presidential restructuring, and judicial review after *Loper Bright*, the federal bureaucracy sits squarely inside constitutional checks and balances. As *Loper Bright* shifts statutory interpretation back toward Article III courts and recent administrations debate agency downsizing, civil-service reclassification, and efficiency reforms, the boundary between legislative lawmaking and executive administration remains actively contested. Critics of expansive agency power argue that major policy choices belong strictly to elected members of Congress, whereas defenders warn that stripping expert discretion slows responses to public-health, financial, and environmental crises. Furthermore, congressional use of the Congressional Review Act, appropriations riders, and high-profile committee hearings demonstrates that lawmakers retain potent tools to overturn or reshape agency rules they oppose. Every regulatory dispute, oversight hearing, inspector-general report, and efficiency reform tests how democratic institutions govern a complex modern society without sacrificing either technical expertise or constitutional accountability to Congress, the courts, and the American public. In the end, keeping federal agencies both effective and accountable requires constant coordination, transparent rule-making, regular legislative oversight, independent judicial review, public participation, administrative fairness, clear statutory standards, merit-based expertise, whistleblower protections, budget transparency, inspector-general independence, constitutional fidelity, democratic responsiveness, and mutual restraint among all three constitutional branches across changing political eras, presidential administrations, and congressional majorities nationwide today.'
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
