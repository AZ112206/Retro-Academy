// u1-advanced.mjs — Unit 1: Foundations of Democracy & the U.S. Constitution [Advanced / AP-Depth Track]
import { S, C, R, P } from './authoring.mjs';

const ch1 = C(
  'Ideals of Democracy & the Constitution',
  'How did Enlightenment ideals shape American democracy—and what compromises allowed the Framers to replace the Articles of Confederation with the U.S. Constitution?',
  R({
    vocabCheck: [
      'natural rights',
      'social contract',
      'pluralist democracy',
      '*Declaration of Independence* analysis',
      'structural weaknesses of the Articles',
      'Great Compromise',
      'Commerce & Slave Trade Compromise',
      'amendment process (Article V)',
    ],
    timelineOrder: [
      'Declaration of Independence grounds American independence in natural rights and social contract theory (1776)',
      'Articles of Confederation take effect, leaving sovereignty with the thirteen states (1781)',
      'Shays\'s Rebellion exposes the national government\'s inability to tax or suppress domestic unrest (1786–1787)',
      'Philadelphia Convention crafts the Great, Three-Fifths, Commerce & Slave Trade, and Electoral College compromises (1787)',
      'Gettysburg Address reaffirms popular sovereignty and equality as the nation\'s founding proposition (1863)',
    ],
    visualAnalysis: [
      'Using the Participatory vs. Pluralist vs. Elite Democracy matrix (civ-g12-u1-democracy-models-matrix), explain how the U.S. Constitution incorporates elements of all three models and connect two models to *Federalist No. 10* and *Brutus No. 1*.',
      'Analyze the Constitutional Convention Compromises diagram (civ-g12-u1-compromises-diagram): how did the Great Compromise and the Commerce & Slave Trade Compromise balance competing regional economic and political interests?',
    ],
    sourceAnalysis: [
      'Compare the arguments in *Federalist No. 10* and *Brutus No. 1* regarding how geographic size and competing factions affect republican liberty.',
      'Explain how Thomas Jefferson\'s *Declaration of Independence* and Abraham Lincoln\'s *Gettysburg Address* both rely on social contract and popular sovereignty principles.',
    ],
    checkUnderstanding: [
      'How do participatory, pluralist, and elite models of democracy explain different features of American constitutional design?',
      'Which specific structural weaknesses of the Articles of Confederation (Article II sovereignty, lack of taxing power, unanimous amendments) did the 1787 Constitution directly remedy?',
      'How did the Great Compromise, Three-Fifths Compromise, Electoral College, and Commerce & Slave Trade Compromise reflect pragmatic bargaining over representation and slavery?',
      'Why does the Article V amendment process require supermajorities at both the proposal and ratification stages?',
    ],
    discussion: [
      'Evaluate James Madison\'s claim in *Federalist No. 10* that a large republic is the best cure for the "mischiefs of faction" against *Brutus No. 1*\'s warning about distant representation.',
      'To what extent did the 1787 compromises over slavery contradict the *Declaration of Independence* while making national union politically achievable?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Develop an argument evaluating which model of democracy—participatory, pluralist, or elite—is best reflected in the U.S. Constitution. Use at least two foundational documents (such as *Federalist No. 10*, *Brutus No. 1*, or the *Declaration of Independence*) and constitutional structures as evidence.',
  }),
  [
    S(
      'Natural Rights, Social Contract & Types of Democracy',
      [
        'Enlightenment theorists Locke and Montesquieu provided the philosophical basis for natural rights, social contract theory, and divided authority.',
        'The *Declaration of Independence* operationalized popular sovereignty and limited government as legal justifications for separation from Britain.',
        'American institutions blend participatory, pluralist, and elite democracy within a constitutional representative democracy.',
        'Abraham Lincoln\'s *Gettysburg Address* (1863) later reaffirmed the Declaration\'s equality proposition as the core of popular self-government.',
      ],
      [
        ['natural rights', 'Pre-political rights—life, liberty, and property—that governments are formed to secure rather than grant.'],
        ['social contract', 'Lockean theory that political legitimacy rests on the consent of the governed, who may alter or abolish abusive regimes.'],
        ['popular sovereignty', 'Constitutional principle that supreme political authority originates with the people ("We the People").'],
        ['limited government', 'Doctrine restricting state authority through enumerated powers, written rules, and institutional checks.'],
        ['representative democracy', 'Indirect self-government in which citizens elect officials to deliberate and legislate on their behalf.'],
        ['Enlightenment (Locke, Montesquieu)', '17th–18th century philosophical movement championing natural rights (Locke) and institutional separation of powers (Montesquieu).'],
        ['participatory vs. elite democracy', 'Contrast between broad direct citizen participation (initiatives, assemblies) and filtered leadership by insulated elites (Electoral College).'],
        ['pluralist democracy', 'Model in which organized, competing interest groups bargain and form coalitions to shape public policy without one group dominating.'],
        ['*Declaration of Independence* analysis', '1776 founding text linking Lockean natural rights and social contract theory to a formal indictment of King George III.'],
        ['*Gettysburg Address* (reaffirming equality & popular sovereignty)', 'Lincoln\'s 1863 speech tying Union survival to the 1776 proposition of equality and "government of the people, by the people, for the people."'],
      ],
      ['civ-g12-u1-democracy-models-matrix'],
      [
        P(
          'John Locke\'s *Second Treatise* vs. Thomas Hobbes\'s *Leviathan*',
          'Comparing Viewpoints',
          'Analyze how Locke\'s right of revolution contrasts with Hobbes\'s defense of undivided sovereign power as the sole escape from the state of nature.'
        ),
      ],
      {
        paragraphs: [
          '## Enlightenment Philosophy and the *Declaration of Independence*',
          'American constitutional theory emerged from **Enlightenment** rationalism, especially John Locke\'s *Second Treatise of Government* (1689) and Baron de Montesquieu\'s *The Spirit of the Laws* (1748). In his ***Declaration of Independence* analysis**, Thomas Jefferson translated Locke\'s philosophical framework into a formal legal indictment of King George III: all individuals are endowed with **natural rights**—life, liberty, and the pursuit of happiness—and enter a **social contract** solely to secure them. Because governments exist as trustees rather than masters, Jefferson argued that **popular sovereignty** entitles the governed to withdraw their consent and institute new political authority whenever a ruler establishes "an absolute Tyranny over these States."',,
          '## Limited Government and Representative Design',
          'Rejecting both hereditary monarchy and unchecked direct majority rule, the Framers paired **limited government**—binding federal officials to a written charter of enumerated powers—with **representative democracy**, in which elected lawmakers refine and filter public opinion. Rather than allowing transient majorities to rewrite fundamental rules overnight, constitutionalism subordinates ordinary statutes to a higher supreme law. This commitment to consent and equality endured far beyond the founding generation: during the Civil War, Abraham Lincoln\'s ***Gettysburg Address*** (1863) linked the Union\'s survival directly to the Declaration\'s 1776 "proposition that all men are created equal," defining **popular sovereignty** as "government of the people, by the people, for the people" that must not perish from the earth.',,
          '## Three Competing Models of Democracy',
          'Political scientists analyze the U.S. Constitution through three competing models—**participatory vs. elite democracy**, alongside **pluralist democracy**—and all three leave visible fingerprints in the text and practice of American politics. Participatory democracy emphasizes broad, direct citizen action through frequent two-year House elections, local town meetings, state ballot initiatives, referendums, and grassroots social movements that press lawmakers from below. Pluralist democracy holds that organized interest groups, labor unions, business associations, and civil rights coalitions compete, bargain, and compromise across multiple institutional access points so no single faction captures every policy arena, an insight central to James Madison\'s *Federalist No. 10* and modern legislative coalition-building.',,
          '## Elite Filters in the Constitutional Text',
          'At the same time, elite democracy appears in deliberate constitutional mechanisms designed to insulate national decisions from sudden populist swings. Under the original 1787 text, state legislatures selected U.S. senators (a rule changed only in 1913 by the 17th Amendment), state-appointed electors in the Electoral College choose the president and vice president, and the president appoints Supreme Court justices and federal judges with Senate confirmation to serve during "good behavior." Together, these filters ensure that major policy choices pass through specialized, staggered institutions rather than immediate national plebiscites, reflecting the Framers\' deep concern about "the tyranny of the majority" and short-lived popular passions.',
          '> **Competing Viewpoints.** Social contract theorists disagreed fundamentally over the trade-off between individual liberty and collective security. Thomas Hobbes contended in *Leviathan* (1651) that human competition in the state of nature produces constant violence, requiring citizens to yield near-absolute authority to a single undivided sovereign who guarantees peace. Locke countered in his *Second Treatise* that an unchecked ruler is far more dangerous than the state of nature, insisting that limited government, divided authority, and the right of resistance alone protect natural rights.',
          '## Synthesis Across Founding Documents',
          'By weaving Lockean consent from the *Declaration of Independence* into a representative framework that blends participatory, pluralist, and elite elements, the Framers created a remarkably adaptable constitutional system. Later generations—from Abraham Lincoln at Gettysburg to twentieth-century civil rights reformers—appealed to those same founding ideals to expand citizenship and voting access. Every modern debate over campaign finance, ballot initiatives, interest-group lobbying, and judicial review still turns on which model of democracy should carry the most weight. Enlightenment thinkers also extended natural-law reasoning to economic life—pointing ahead to Adam Smith\'s *The Wealth of Nations* (1776) and free-enterprise principles covered in Semester 2: Economics.'
        ]
      }
    ),
    S(
      'The Articles of Confederation & Constitutional Compromises',
      [
        'Structural weaknesses of the Articles of Confederation—no taxing power, no executive or judiciary, and unanimous amendment rules—paralyzed national governance.',
        'Shays\'s Rebellion (1786–1787) catalyzed the Philadelphia Convention, where delegates debated the Virginia Plan vs. New Jersey Plan.',
        'The Great Compromise, Three-Fifths Compromise, Commerce & Slave Trade Compromise, and Electoral College resolved deadlock over representation and slavery.',
        'Article V established a supermajority amendment process balancing constitutional stability with long-term adaptability.',
      ],
      [
        ['Articles of Confederation', 'First U.S. constitution (1781–1789), creating a confederation of sovereign states with a weak unicameral Congress.'],
        ['Shays\'s Rebellion', '1786–1787 armed rebellion by indebted Massachusetts farmers that demonstrated federal inability to fund troops or stabilize credit.'],
        ['Great Compromise', '1787 Connecticut Compromise establishing a bicameral Congress with population-based House seats and equal two-senator state representation.'],
        ['Three-Fifths Compromise', '1787 compromise counting three-fifths of enslaved persons for House apportionment and direct taxation.'],
        ['Electoral College', 'Article II indirect presidential election mechanism allocating state electors equal to each state\'s total House and Senate seats.'],
        ['Virginia Plan vs. New Jersey Plan', 'Competing 1787 blueprints: Virginia sought a population-based bicameral legislature and strong national powers; New Jersey defended equal one-vote state representation.'],
        ['amendment process (Article V)', 'Two-stage supermajority procedure: proposal by two-thirds of Congress (or national convention) and ratification by three-fourths of the states.'],
        ['Commerce & Slave Trade Compromise', '1787 bargain granting Congress interstate/foreign commerce power while barring export taxes and delaying any ban on the Atlantic slave trade until 1808.'],
        ['structural weaknesses of the Articles', 'Institutional flaws under the 1781 charter: no power to tax or regulate commerce, no independent executive or judiciary, and unanimous 13-state amendment requirement.'],
      ],
      ['civ-g12-u1-articles-vs-constitution', 'civ-g12-u1-compromises-diagram'],
      [
        P(
          '*Federalist No. 10* vs. *Brutus No. 1* (1787–1788)',
          'Comparing Viewpoints',
          'Analyze James Madison\'s pluralist argument that a large republic fractures dangerous majorities against *Brutus No. 1*\'s warning of remote, unaccountable federal power.'
        ),
      ],
      {
        paragraphs: [
          '## Structural Failure of the Confederation',
          'Ratified in 1781, the **Articles of Confederation** explicitly preserved state "sovereignty, freedom, and independence" under Article II, leaving a unicameral Congress to govern largely by persuasion. The **structural weaknesses of the Articles** soon crippled the young republic: Congress could neither levy taxes nor regulate interstate and foreign commerce, lacked an independent executive or national judiciary to enforce treaties and resolve state disputes, and required nine of thirteen states for major legislation and unanimous consent for any amendment. When **Shays\'s Rebellion** erupted in 1786–1787 as debt-ridden Massachusetts farmers led by Daniel Shays closed county courts, the federal government\'s inability to raise revenue or troops convinced nationalists that a stronger charter was urgent.',
          '## Representation and the Great Compromise',
          'Meeting in Philadelphia in May 1787, delegates immediately divided over the **Virginia Plan vs. New Jersey Plan**. Drafted largely by James Madison and presented by Edmund Randolph, the Virginia Plan proposed a potent national legislature of two houses apportioned by population—along with an executive and judiciary—giving populous states decisive sway and granting Congress broad authority to veto state laws. Small-state delegates rallied behind William Paterson\'s New Jersey Plan, preserving a unicameral Congress with equal one-state, one-vote representation while adding modest taxing and trade powers. Roger Sherman\'s **Great Compromise** (the Connecticut Compromise) merged both visions into Article I: a House of Representatives apportioned by population (where revenue bills must originate) and a Senate granting every state two equal votes—preserving state equality in one chamber and popular weight in the other.',,
          '## Bargaining Over Slavery and Trade',
          'Deep North–South divisions over enslaved labor, tariffs, and agricultural exports produced two fateful compromises. Under the **Three-Fifths Compromise**, enslaved residents counted as three-fifths of a person for both House apportionment and direct federal taxes, inflating Southern congressional and Electoral College power until the 14th Amendment ended the rule in 1868. Simultaneously, the **Commerce & Slave Trade Compromise** empowered Congress under Article I, Section 8 to regulate interstate and foreign commerce (satisfying Northern merchants) while forbidding federal taxes on state exports and barring Congress from prohibiting the international slave trade for twenty years until 1808—though it permitted a modest per-person import tax.',
          '## The Electoral College and Article V Adaptability',
          'Delegates also compromised on executive selection and constitutional change. Rejecting both direct national popular election and pure congressional selection (which could make the president dependent on lawmakers), Article II established the **Electoral College**, letting states appoint electors equal to their combined House and Senate delegations. Meanwhile, the **amendment process** in Article V replaced the Articles\' impossible unanimity rule with a demanding federalist filter: proposal requires a two-thirds vote in both chambers of Congress (or a national convention called by two-thirds of states), and ratification requires approval by three-fourths of state legislatures or state conventions—ensuring broad national consensus before altering fundamental law.',,
          '> **Competing Viewpoints.** The 1787 blueprint sparked an enduring debate over scale and factions in *Federalist No. 10* and *Brutus No. 1*. Madison argued in *Federalist No. 10* that while "liberty is to faction what air is to fire," an extended republic with diverse economic and geographic interests makes it unlikely a tyrannical majority can coordinate—supporting a pluralist model. *Brutus No. 1* countered that in a vast republic, representatives grow detached from ordinary citizens, lose accountability, and inevitably consolidate power over local communities.',
          '## Institutional Blueprint for a Federal Republic',
          'By replacing a paralyzed league with enumerated taxing, commerce, and executive powers tempered by Article V, the Framers solved the Confederation\'s immediate fiscal and security crisis. Yet shielding slavery through the Three-Fifths and 1808 clauses embedded a profound moral contradiction into the Constitution—and establishing the Electoral College alongside equal Senate representation ensured that debates over majority rule versus state equality would shape American politics from the founding era through the Civil War, Reconstruction, and modern elections.'
        ]
      }
    ),
  ]
);

const ch2 = C(
  'Ratification, Separation of Powers & Checks and Balances',
  'How did Federalists and Anti-Federalists debate the balance between effective national power and individual liberty—and how do checks and balances shape American governance today?',
  R({
    vocabCheck: [
      'Federalists',
      'Anti-Federalists',
      '*Federalist No. 39* (republican federalism)',
      '*Brutus No. 1* anti-consolidation argument',
      'Bill of Rights',
      'separation of powers',
      '*Federalist No. 51* ("Ambition must be made to counteract ambition")',
      'gridlock as intended design',
    ],
    timelineOrder: [
      'Constitutional Convention signs the proposed charter and sends it to the states under Article VII (1787)',
      'Hamilton, Madison, and Jay publish *The Federalist Papers*, while Anti-Federalists publish *Brutus No. 1* (1787–1788)',
      'New Hampshire becomes the ninth state to ratify, followed by Virginia and New York via Madison\'s compromise (1788)',
      'First Congress passes twelve proposed amendments drafted by James Madison (1789)',
      'States ratify ten amendments as the Bill of Rights (1791)',
      '*Marbury v. Madison* solidifies judicial review previewed in *Federalist No. 78* (1803)',
    ],
    visualAnalysis: [
      'Trace the Checks & Balances Triangle (civ-g12-u1-checks-balances-cycle): explain how Article I (Congress), Article II (President), and Article III (Courts) interact across lawmaking, nominations, budgets, and constitutional review.',
      'Connect the Checks & Balances Triangle to *Federalist No. 51*: why did Madison argue that overlapping powers—rather than strict isolation—keep each branch within its constitutional bounds?',
    ],
    sourceAnalysis: [
      'Compare *Federalist No. 39* and *Brutus No. 1* on whether the 1787 Constitution created a balanced federal republic or a consolidated national government threatening state authority.',
      'Analyze James Madison\'s statement in *Federalist No. 51* ("Ambition must be made to counteract ambition") alongside modern critiques of congressional-executive gridlock.',
    ],
    checkUnderstanding: [
      'How did Madison\'s compromise and the arguments in *The Federalist Papers* address Anti-Federalist objections to the Supremacy and Necessary and Proper clauses?',
      'In *Federalist No. 39*, how did Madison argue that the Constitution was "neither wholly national nor wholly federal"?',
      'How do the veto, impeachment, Senate confirmation, the power of the purse, and judicial review operate as mutual checks across Articles I, II, and III?',
      'Why do some political scientists view divided-government gridlock as an intended constitutional feature while others see it as a modern dysfunction?',
    ],
    discussion: [
      'Compare Alexander Hamilton\'s claim in *Federalist No. 84* that a bill of rights was unnecessary—and potentially dangerous—with Anti-Federalist insistence on explicit written protections.',
      'When Congress and the president deadlock today, is the system working as Madison designed in *Federalist No. 51*, or has partisan polarization broken the Framers\' assumptions about institutional ambition?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate the extent to which the U.S. Constitution successfully balances the need for an effective national government with the protection of individual and state liberties. Support your claim using at least two primary sources (*Federalist No. 39*, *Federalist No. 51*, or *Brutus No. 1*) and specific constitutional provisions.',
  }),
  [
    S(
      'Federalists vs. Anti-Federalists & the Bill of Rights',
      [
        'Article VII required ratification by special conventions in nine states, pitting Federalists against Anti-Federalists.',
        '*The Federalist Papers* defended the charter, with *Federalist No. 39* arguing it blended national and federal principles.',
        'The *Brutus No. 1* anti-consolidation argument warned that the Necessary and Proper and Supremacy clauses would erase state governments.',
        'Madison\'s compromise secured ratification by promising the 1791 Bill of Rights.',
      ],
      [
        ['Federalists', 'Proponents of the 1787 Constitution who argued a stronger national republic was vital for defense, credit, and commerce.'],
        ['Anti-Federalists', 'Opponents of the 1787 Constitution who warned against centralized power and demanded explicit protections for liberty and state authority.'],
        ['Bill of Rights', 'First ten constitutional amendments (1791), protecting civil liberties, due process, and powers reserved to states and people.'],
        ['ratification', 'Article VII approval process using popularly elected state conventions rather than state legislatures.'],
        ['*The Federalist Papers*', '85 essays by Hamilton, Madison, and Jay defending the Constitution\'s structure and powers during New York\'s ratification fight.'],
        ['Madison\'s compromise', 'Pledge by Federalist leaders in key conventions to introduce a bill of rights in the First Congress after ratification.'],
        ['*Federalist No. 39* (republican federalism)', 'Madison\'s essay demonstrating that the Constitution combines "national" (direct citizen) and "federal" (state-based) features.'],
        ['*Brutus No. 1* anti-consolidation argument', 'Anti-Federalist critique warning that the Supremacy Clause and Necessary and Proper Clause would allow Congress to absorb all state power.'],
      ],
      [],
      [
        P(
          'Federalist Case Without a Bill of Rights vs. Anti-Federalist Demand for Protections (1787–1788)',
          'Comparing Viewpoints',
          'Evaluate Hamilton\'s *Federalist No. 84* argument that enumerated powers limit Congress against George Mason and *Brutus No. 1*\'s demand for explicit rights.'
        ),
      ],
      {
        paragraphs: [
          '## Article VII and the Ratification Contest',
          'Bypassing the unanimous state-legislature rule of the Articles, Article VII provided that **ratification** by popularly elected special conventions in nine of the thirteen states would establish the new Constitution. **Federalists**—including George Washington, Alexander Hamilton, and James Madison—campaigned for approval as essential to national security, public credit, foreign respect, and uniform interstate trade. **Anti-Federalists** such as Patrick Henry, George Mason, and Robert Yates countered that the proposed charter concentrated dangerous power in distant federal officials far removed from ordinary voters, threatening local self-government, state courts, and cherished individual liberties.',,,
          '## *The Federalist Papers* and *Federalist No. 39*',
          'To persuade New York and other wavering states, Hamilton, Madison, and John Jay authored 85 essays known as ***The Federalist Papers*** between 1787 and 1788 under the pen name *Publius*, defending the Constitution clause by clause. In ***Federalist No. 39***, Madison addressed critics who claimed the charter destroyed state sovereignty, systematically analyzing five dimensions—ratification, sources of representation, operation of laws, extent of power, and amendments—to show the Constitution was "neither wholly national nor wholly federal, but a composition of both." Because House seats reflect population and federal laws act directly on individuals (national features), while the Senate, Electoral College, and Article VII ratification operate through states (federal features), Madison argued the republic preserved a balanced compound federal structure.',,
          '## The *Brutus No. 1* Anti-Consolidation Critique',
          'Anti-Federalists remained deeply skeptical, advancing the ***Brutus No. 1* anti-consolidation argument** in the *New York Journal*. *Brutus* focused on two sweeping provisions—the Necessary and Proper Clause (Article I, Section 8) and the Supremacy Clause (Article VI)—warning that together they gave Congress an open-ended mandate to tax, regulate, and override state statutes until state governments withered into empty administrative shells. Without a written bill of rights or strict limits on standing armies and Article III federal courts, *Brutus* predicted the republic would slide into centralized consolidation, lose local accountability, and mirror European empires.',,
          '## Madison\'s Compromise and the 1791 Bill of Rights',
          'Close contests in Massachusetts, Virginia, and New York—where ratification passed by narrow margins after intense floor debate—proved that the Constitution could not succeed without explicit concessions on personal liberty. Through **Madison\'s compromise**, Federalist leaders pledged to introduce protective amendments immediately in the First Congress once the new government convened. Drawing on dozens of proposals submitted by state ratifying conventions, Madison synthesized and guided twelve amendments through Congress in 1789, and states ratified ten as the **Bill of Rights** in 1791—securing speech, religion, press, criminal due process, protection against unreasonable searches, and the Ninth and Tenth Amendments\' protections for unenumerated rights and reserved state powers.',
          '> **Competing Viewpoints.** In *Federalist No. 84*, Alexander Hamilton argued that adding a bill of rights was both unnecessary and potentially hazardous: why declare that Congress shall not abridge press freedom when Article I granted no enumerated power over the press in the first place? Anti-Federalists such as George Mason and *Brutus* retorted that the Necessary and Proper Clause already implied vast unstated powers over citizens and state courts, making explicit written prohibitions indispensable as a legal barrier.',,
          '## Enduring Constitutional Settlement',
          'Ratification by public persuasion and compromise gave the Constitution both structural energy and broad democratic legitimacy. Over the next two centuries, federal courts incorporated most Bill of Rights protections against state governments through the 14th Amendment\'s Due Process Clause, transforming Madison\'s 1791 compromise into a national shield for civil liberties against both federal and state overreach. Even so, the intellectual tension between *Federalist No. 39*\'s compound federal balance and *Brutus No. 1*\'s fear of consolidation continues to define Supreme Court and congressional debates over federal power, preemption, and states\' rights today.'
        ]
      }
    ),
    S(
      'Separation of Powers & Checks and Balances',
      [
        'Articles I, II, and III implement separation of powers across legislative, executive, and judicial branches.',
        '*Federalist No. 51* explains how checks and balances harness branch ambition ("Ambition must be made to counteract ambition").',
        'Veto overrides, impeachment, Senate confirmations, the power of the purse, and judicial review create mutual accountability.',
        'Political scientists debate whether gridlock as intended design protects deliberation or impairs modern governance.',
      ],
      [
        ['separation of powers', 'Allocation of lawmaking, law-enforcing, and adjudicating powers to three distinct branches under Articles I, II, and III.'],
        ['checks and balances', 'Constitutional system in which each branch possesses overlapping tools to restrain the other two.'],
        ['legislative / executive / judicial', 'The three federal branches: Congress (Article I), President (Article II), and Supreme Court/federal courts (Article III).'],
        ['veto', 'President\'s Article I power to reject passed legislation, which Congress may override with a two-thirds vote in both chambers.'],
        ['impeachment', 'Constitutional removal mechanism: House majority votes impeachment articles; Senate trial requires a two-thirds vote for removal.'],
        ['judicial review (preview)', 'Judicial authority—argued in *Federalist No. 78* and established in *Marbury v. Madison* (1803)—to invalidate unconstitutional laws or executive acts.'],
        ['power of the purse', 'Congress\'s exclusive Article I authority over taxation and federal appropriations, restraining executive action.'],
        ['*Federalist No. 51* ("Ambition must be made to counteract ambition")', 'Madison\'s classic defense of checks and balances, arguing that giving each branch constitutional means and motives protects liberty.'],
        ['gridlock as intended design', 'View that slow, difficult lawmaking under separated powers reflects the Framers\' deliberate guard against hasty majorities.'],
      ],
      ['civ-g12-u1-checks-balances-cycle'],
      [
        P(
          'James Madison\'s *Federalist No. 51* vs. Modern Critiques of Legislative Gridlock',
          'Comparing Viewpoints',
          'Evaluate Madison\'s claim that inter-branch rivalry prevents tyranny against modern arguments that hyper-partisanship turns checks into dysfunction.'
        ),
      ],
      {
        paragraphs: [
          '## Constitutional Architecture Across Articles I, II, and III',
          'Inspired by Montesquieu, the Framers structured the federal government around **separation of powers**, dividing authority across **legislative, executive, and judicial** branches. Article I places lawmaking in a bicameral Congress, Article II vests executive power and military command in a single president, and Article III assigns federal adjudication to an independent Supreme Court and lower federal courts. By staggering terms and modes of selection—two years for representatives, four for the president via the Electoral College, six for senators, and life tenure during good behavior for judges—the Framers ensured no single election could immediately sweep all three branches or overturn constitutional norms.',
          '## *Federalist No. 51* and Overlapping Checks',
          'In ***Federalist No. 51***, James Madison explained why paper boundaries alone cannot restrain power: "If men were angels, no government would be necessary." Instead, **checks and balances** give each branch "the necessary constitutional means and personal motives to resist encroachments of the others"—ensuring that *"Ambition must be made to counteract ambition."* Thus, the president can **veto** bills (or use a pocket veto near adjournment), while Congress can override a veto by a two-thirds vote in both chambers, reject presidential treaties and judicial nominees in the Senate under "advice and consent," and remove officials through **impeachment** (indictment by the House, trial and two-thirds conviction in the Senate).',,
          '## Fiscal Leverage and Judicial Review',
          'Two further checks anchor inter-branch accountability across the constitutional system. Congress wields the **power of the purse** under Article I, Section 9, barring any Treasury withdrawal without a statutory appropriation—a tool lawmakers regularly use to shape defense spending, executive agencies, immigration enforcement, and regulatory policy. Even when a president commands the armed forces as commander in chief under Article II, Congress retains authority to fund or defund military operations, declare war, and oversee agencies through committee hearings and subpoenas. Meanwhile, Alexander Hamilton argued in *Federalist No. 78* that an independent judiciary with life tenure acts as an "intermediate body between the people and the legislature" to void unconstitutional statutes, previewing **judicial review** later affirmed by Chief Justice John Marshall in *Marbury v. Madison* (1803).',,
          '## Gridlock as Intended Design',
          'Because a federal bill must clear specialized committees, both chambers of Congress, presidential signature (or a two-thirds veto override), and potential judicial review, the Constitution makes rapid policy shifts difficult. Political scientists describe **gridlock as intended design**: the Framers deliberately preferred legislative inaction over hasty laws driven by temporary majorities, forcing broad, durable coalitions across regions and competing factions before federal law changes. Even constitutional amendments require Article V supermajorities, further insulating core institutional rules from fleeting partisan swings.',,
          '> **Competing Viewpoints.** Madison\'s *Federalist No. 51* assumed that members of Congress and presidents would jealously guard their own *branch\'s* institutional prerogatives against encroachment. Many modern political scientists observe, however, that strong, disciplined national parties have replaced branch loyalty with party loyalty—meaning unified government can weaken congressional oversight of the executive, while divided government can turn deliberation into fiscal brinkmanship, shutdown threats, and growing reliance on unilateral executive orders and emergency powers.',
          '## Evaluating Institutional Resilience',
          'Whether viewed as a vital safeguard of individual liberty or an obstacle to efficient problem-solving in a polarized era, the interplay of Articles I, II, and III remains the central engine of American constitutional politics. From *Marbury v. Madison* to twenty-first-century separation-of-powers cases, every modern dispute over executive orders, budget standoffs, impeachment trials, Senate confirmations, and Supreme Court rulings tests the constitutional balance James Madison defended in 1788, proving that institutional design shapes both who governs and how slowly or decisively national policy can change across changing American generations and shifting political coalitions.'
        ]
      }
    ),
  ]
);

export default {
  id: 'u1',
  number: 1,
  title: 'Foundations of Democracy & the U.S. Constitution',
  period: '1776 – 1791',
  chapters: [ch1, ch2],
};
