// u1-honors.mjs — Unit 1: Foundations of Democracy & the U.S. Constitution [Honors Track]
import { S, C, R, P } from './authoring.mjs';

const ch1 = C(
  'Ideals of Democracy & the Constitution',
  'How did Enlightenment ideals shape American democracy—and what compromises allowed the Framers to replace the Articles of Confederation with the U.S. Constitution?',
  R({
    vocabCheck: [
      'natural rights',
      'social contract',
      'Enlightenment (Locke, Montesquieu)',
      'participatory vs. elite democracy',
      'Articles of Confederation',
      'Virginia Plan vs. New Jersey Plan',
      'Great Compromise',
      'amendment process (Article V)',
    ],
    timelineOrder: [
      'Second Continental Congress adopts the Declaration of Independence (1776)',
      'States ratify the Articles of Confederation as the first national government (1781)',
      'Shays\'s Rebellion exposes federal fiscal and security weaknesses in Massachusetts (1786–1787)',
      'Delegates draft the U.S. Constitution through convention compromises in Philadelphia (1787)',
      'States ratify the Bill of Rights to protect individual liberties (1791)',
    ],
    visualAnalysis: [
      'Using the Articles of Confederation vs. U.S. Constitution chart (civ-g12-u1-articles-vs-constitution), explain how changing the taxation, commerce, and amendment rules addressed the failures exposed by Shays\'s Rebellion.',
    ],
    checkUnderstanding: [
      'How did John Locke\'s social contract and Montesquieu\'s separation of powers influence the design of American government?',
      'How do participatory and elite models of democracy appear together in the U.S. Constitution?',
      'Why did the Great Compromise, Three-Fifths Compromise, and Electoral College reflect competing regional and state-size interests?',
    ],
    discussion: [
      'Compare how the Virginia Plan and New Jersey Plan defined representation, and evaluate whether the Great Compromise gave small states fair protection or disproportionate power.',
      'How did the Three-Fifths Compromise reveal a tension between the Declaration\'s ideals and the political realities of 1787?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting the Federalist vision of a large republic (*Federalist No. 10*) with the Anti-Federalist warning against centralized authority (*Brutus No. 1*).',
  }),
  [
    S(
      'Natural Rights, Social Contract & Types of Democracy',
      [
        'Enlightenment thinkers such as John Locke and Baron de Montesquieu supplied the intellectual blueprint for American constitutionalism.',
        'Locke grounded government in natural rights and the social contract, while popular sovereignty and limited government barred arbitrary rule.',
        'The U.S. Constitution blends participatory democracy with elite democracy through a system of representative democracy.',
        'Compromising between direct citizen voice and filtered institutional judgment became a defining trait of American politics.',
      ],
      [
        ['natural rights', 'Inherent rights—life, liberty, and property—belonging to all individuals prior to government action.'],
        ['social contract', 'An agreement in which citizens consent to obey laws in return for protection of their natural rights.'],
        ['popular sovereignty', 'The doctrine that the people are the ultimate source of all legitimate political authority.'],
        ['limited government', 'A constitutional system in which government powers are strictly defined and bounded by law.'],
        ['representative democracy', 'A republic in which citizens elect officials to deliberate and enact laws on their behalf.'],
        ['Enlightenment (Locke, Montesquieu)', '17th–18th century intellectual movement emphasizing reason, natural rights (Locke), and divided government powers (Montesquieu).'],
        ['participatory vs. elite democracy', 'Competing democratic models: participatory favors broad direct citizen action, while elite relies on filtered, specialized leadership.'],
      ],
      ['civ-g12-u1-democracy-models-matrix'],
      [
        P(
          'John Locke\'s *Second Treatise of Government* vs. Thomas Hobbes\'s *Leviathan*',
          'Comparing Viewpoints',
          'Contrast Locke\'s conditional consent of the governed with Hobbes\'s argument that only an undivided sovereign prevents civil disorder.'
        ),
      ],
      {
        paragraphs: [
          '## Enlightenment Foundations of Liberty',
          'American constitutionalism grew directly out of the **Enlightenment**, led by thinkers such as John Locke and Baron de Montesquieu, who challenged the divine right of kings with reason and natural law. Locke argued in his *Second Treatise of Government* (1689) that individuals enter society with **natural rights**—life, liberty, and property—that no monarch or parliament can legitimately erase. Meanwhile, Montesquieu warned in *The Spirit of the Laws* (1748) that concentrated authority invites tyranny, urging societies to divide legislative, executive, and judicial power into separate institutions. Enlightenment thinkers also applied reason to markets and trade—pointing ahead to Adam Smith\'s *The Wealth of Nations* (1776) and the free-enterprise principles explored in Semester 2: Economics.',
          '## Social Contract and Limited Authority',
          'Drawing directly on Locke, Thomas Jefferson and the Second Continental Congress used the *Declaration of Independence* (1776) to affirm the **social contract**, holding that governments derive "their just powers from the consent of the governed." When a ruler repeatedly violates citizens\' rights—as the Declaration charged King George III had done—the people retain the authority to alter or abolish that government. This commitment established **popular sovereignty**, placing ultimate political authority in the citizenry rather than a hereditary crown. To safeguard that consent against future abuses, the Founders insisted on **limited government**, binding officials to a written charter, and chose a **representative democracy** in which elected lawmakers deliberate for the public good.',
          '## Participatory Versus Elite Models',
          'Even among believers in self-rule, Americans debated how closely citizens should steer daily policy, creating an enduring tension between **participatory vs. elite democracy**. Participatory mechanisms—such as frequent two-year House elections, New England town meetings, citizen petitions, and peaceful protests—encourage broad public involvement in shaping laws. Elite features—such as the Electoral College, life-tenured federal judges, and the original state-legislature selection of U.S. senators prior to the 17th Amendment—insulate key national decisions from sudden shifts in popular opinion, reflecting the Framers\' fear of unchecked majority passions.',
          '> **Competing Viewpoints.** Early modern theorists split sharply over the purpose and limits of the social contract. Locke maintained that citizens remain the ultimate judges of government performance and retain a moral right to replace rulers who violate natural rights. Thomas Hobbes, writing amid the chaos of the English Civil War in *Leviathan* (1651), argued instead that human competition without strong authority makes life "solitary, poor, nasty, brutish, and short," concluding that subjects must surrender nearly all resistance rights to an undivided sovereign.',
          '## Blending Ideals into Constitutional Practice',
          'By combining Locke\'s consent theory with Montesquieu\'s structural restraints, the Founders built a constitutional republic that neither trusted unchecked rulers nor relied solely on direct majority votes. That carefully engineered balance between broad participation and institutional filtering continues to shape modern debates over voting access, campaign finance, judicial independence, and grassroots activism. Whether citizens petition lawmakers, organize local referendums, or challenge unconstitutional laws in court, they exercise the same foundational principles of popular sovereignty and limited government established in 1776 and 1787.'
        ]
      }
    ),
    S(
      'The Articles of Confederation & Constitutional Compromises',
      [
        'Under the Articles of Confederation, Congress lacked taxation power, an executive branch, and federal courts, leaving states sovereign.',
        'Shays\'s Rebellion (1786–1787) underscored the fragility of the Confederation and spurred delegates to meet in Philadelphia.',
        'The Great Compromise reconciled the Virginia Plan and New Jersey Plan, while the Three-Fifths Compromise and Electoral College settled sectional and presidential disputes.',
        'Article V created a demanding two-stage amendment process requiring national supermajorities and three-fourths of the states.',
      ],
      [
        ['Articles of Confederation', 'The nation\'s first constitution (1781–1789), creating a loose confederation with a weak unicameral Congress.'],
        ['Shays\'s Rebellion', 'A 1786–1787 armed uprising of indebted Massachusetts farmers that exposed the Confederation\'s inability to keep order.'],
        ['Great Compromise', 'The 1787 Connecticut Compromise creating a bicameral Congress: population-based House and equal-representation Senate.'],
        ['Three-Fifths Compromise', 'Convention agreement counting three-fifths of enslaved residents for House apportionment and direct taxation.'],
        ['Electoral College', 'Indirect presidential election system using state-chosen electors equal to each state\'s congressional delegation.'],
        ['Virginia Plan vs. New Jersey Plan', 'Rival 1787 proposals: Virginia favored a strong bicameral legislature based on population; New Jersey sought an equal-vote unicameral Congress.'],
        ['amendment process (Article V)', 'Constitutional procedure requiring a two-thirds congressional vote (or convention) to propose amendments and three-fourths of states to ratify.'],
      ],
      ['civ-g12-u1-articles-vs-constitution', 'civ-g12-u1-compromises-diagram'],
      [
        P(
          '*Federalist No. 10* vs. *Brutus No. 1* (1787–1788)',
          'Comparing Viewpoints',
          'Contrast Madison\'s defense of an extended republic that dilutes factions with the Anti-Federalist argument that only small republics preserve civic virtue.'
        ),
      ],
      {
        paragraphs: [
          '## Weaknesses of the First Republic',
          'Adopted in 1781 during the Revolutionary War, the **Articles of Confederation** reflected deep suspicion of centralized power by leaving sovereignty with the thirteen individual states. A single-chamber Congress could declare war, negotiate treaties, and borrow money, yet it could not levy taxes, regulate interstate or foreign commerce, or compel states to obey national laws—and it lacked both a chief executive and a federal court system. Amendments required unanimous approval from all thirteen state legislatures, blocking even modest fiscal reforms. When **Shays\'s Rebellion** erupted in western Massachusetts in 1786–1787, indebted farmers led by Revolutionary veteran Daniel Shays shut down county courts to halt foreclosures while the Confederation Congress lacked the funds or troops to intervene.',
          '## Rival Blueprints and the Great Compromise',
          'Sent to Philadelphia in May 1787 to revise the Articles, delegates quickly moved to draft an entirely new charter, clashing immediately over the **Virginia Plan vs. New Jersey Plan**. Drafted largely by James Madison, the Virginia Plan proposed a powerful three-branch national government with a bicameral legislature apportioned by population, favoring large states like Virginia, Pennsylvania, and Massachusetts. William Paterson\'s New Jersey Plan countered on behalf of smaller states with a unicameral Congress giving every state an equal vote while adding modest taxing and trade powers. Roger Sherman of Connecticut broke the deadlock with the **Great Compromise**, pairing a population-based House of Representatives—where revenue bills originate—with a Senate in which every state holds two equal votes.',
          '## Slavery, the Presidency, and Constitutional Change',
          'Sectional and institutional disputes produced two further compromises alongside a durable rule for constitutional reform. Through the **Three-Fifths Compromise**, Southern and Northern delegates agreed to count three-fifths of enslaved residents for both House apportionment and direct federal taxes, inflating slaveholding states\' clout in Congress and the presidency without granting enslaved people any political rights. To choose the chief executive without relying solely on Congress or a direct national tally, delegates created the **Electoral College**, awarding each state electors equal to its total senators and representatives. Finally, the **amendment process** in Article V replaced the Articles\' impossible unanimity rule with a demanding federalist filter: two-thirds of Congress (or a convention called by two-thirds of states) to propose amendments, and three-fourths of the states to ratify.',
          '> **Competing Viewpoints.** During the ratification struggle, *Federalist No. 10* and *Brutus No. 1* offered rival visions of republican scale. James Madison argued in *Federalist No. 10* that an extended republic would multiply competing economic and geographic factions so no single majority could tyrannize minorities. Writing as *Brutus*, an Anti-Federalist replied that a large national government would grow too distant for ordinary citizens to oversee, inevitably eroding local self-rule and state authority.',
          '## From Confederation to Federal Republic',
          'The Philadelphia compromises forged a flexible national framework capable of taxing, regulating interstate commerce, raising a military, and adapting over time through Article V. Yet embedding slavery into congressional apportionment and creating indirect presidential elections left deep structural tensions that later fueled sectional conflict and constitutional amendments.'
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
      'Bill of Rights',
      'ratification',
      '*The Federalist Papers*',
      'separation of powers',
      'checks and balances',
      'power of the purse',
    ],
    timelineOrder: [
      'Delegates sign the proposed U.S. Constitution in Philadelphia (September 1787)',
      'Hamilton, Madison, and Jay publish The Federalist Papers to win ratification (1787–1788)',
      'Nine states ratify the Constitution, bringing the new government into effect (1788)',
      'James Madison introduces proposed constitutional amendments in the First Congress (1789)',
      'States ratify the ten-amendment Bill of Rights (1791)',
    ],
    visualAnalysis: [
      'Examine the Checks & Balances Triangle (civ-g12-u1-checks-balances-cycle): trace two distinct ways Congress and the Supreme Court can each restrain presidential power.',
    ],
    checkUnderstanding: [
      'How did *The Federalist Papers* and Madison\'s compromise over a Bill of Rights overcome Anti-Federalist resistance during ratification?',
      'Why did the Framers pair separation of powers with overlapping checks and balances rather than keeping the three branches completely isolated?',
      'How do tools such as the veto, impeachment, the power of the purse, and judicial review operate in modern governance?',
    ],
    discussion: [
      'Compare the Anti-Federalist fear of an unchecked national government with modern debates over federal power and states\' rights.',
      'Does institutional friction between Congress and the president still prevent tyranny today, or does it primarily produce policy gridlock?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting Federalist arguments against a bill of rights with Anti-Federalist arguments that led to Madison\'s compromise and the 1791 Bill of Rights.',
  }),
  [
    S(
      'Federalists vs. Anti-Federalists & the Bill of Rights',
      [
        'Ratification divided the nation between Federalists backing a strong federal republic and Anti-Federalists defending state autonomy.',
        'Hamilton, Madison, and Jay wrote *The Federalist Papers* to persuade key states like New York and Virginia to ratify.',
        'Anti-Federalists warned that the Necessary and Proper and Supremacy clauses lacked explicit protections for individual rights.',
        'Madison\'s compromise—promising amendments after ratification—produced the 1791 Bill of Rights.',
      ],
      [
        ['Federalists', 'Advocates of ratifying the 1787 Constitution who sought a stronger national government and commercial stability.'],
        ['Anti-Federalists', 'Critics of the 1787 Constitution who feared federal overreach and demanded explicit protections for states and citizens.'],
        ['Bill of Rights', 'The first ten amendments to the Constitution (1791), safeguarding speech, religion, due process, and reserved state powers.'],
        ['ratification', 'Formal approval of the Constitution by special conventions in at least nine states under Article VII.'],
        ['*The Federalist Papers*', 'A series of 85 essays written by Hamilton, Madison, and Jay under the pen name Publius to defend the Constitution.'],
        ['Madison\'s compromise', 'Federalist pledge in key ratifying conventions to introduce a bill of rights in the First Congress in exchange for ratification.'],
      ],
      [],
      [
        P(
          'Federalist Case Without a Bill of Rights vs. Anti-Federalist Demand for Protections (1787–1788)',
          'Comparing Viewpoints',
          'Contrast Hamilton\'s *Federalist No. 84* argument that enumerated powers already limit government with Anti-Federalist demands for explicit written liberties.'
        ),
      ],
      {
        paragraphs: [
          '## A Divided Public Debate',
          'Under Article VII, **ratification** of the Constitution required approval by popularly elected special conventions in at least nine of the thirteen states, deliberately bypassing existing state legislatures that stood to lose authority. **Federalists**—including George Washington, Alexander Hamilton, and James Madison—contended that only a vigorous national government could secure public credit, defend western frontiers, and end destructive interstate trade wars. **Anti-Federalists** such as Patrick Henry, George Mason, and Mercy Otis Warren countered that the charter\'s broad Supremacy Clause (Article VI) and Necessary and Proper Clause (Article I, Section 8) would swallow state sovereignty and threaten individual liberty.',
          '## *The Federalist Papers* and Public Persuasion',
          'To win over skeptical delegates in pivotal states like New York and Virginia, Hamilton, Madison, and John Jay published 85 essays known as ***The Federalist Papers*** between 1787 and 1788 under the Latin pseudonym *Publius*. Writing rapidly for New York newspapers, they explained how federalism, a bicameral Congress, and an independent judiciary with life tenure would restrain power without paralyzing national action. Anti-Federalist essayists such as *Brutus* and *Federal Farmer* answered in print, warning against standing armies and distant taxation and turning the ratification campaign into a landmark nationwide debate over constitutional design.',
          '## Madison\'s Compromise and the Bill of Rights',
          'Narrow votes in Massachusetts, Virginia, and New York made clear that ratification could collapse without explicit guarantees of personal liberty—especially after George Mason refused to sign the draft Constitution in Philadelphia for lacking a bill of rights. Through **Madison\'s compromise**, Federalists pledged that the First Congress would immediately draft constitutional amendments protecting individual freedoms and state authority. True to that promise, Madison synthesized dozens of proposals from state ratifying conventions into twelve amendments in 1789, leading to state ratification of the ten-amendment **Bill of Rights** in 1791.',
          '> **Competing Viewpoints.** In *Federalist No. 84*, Alexander Hamilton argued that the Constitution itself was a bill of rights because the federal government could exercise only enumerated powers—and listing specific forbidden acts like censoring the press might dangerously imply authority where none existed. Anti-Federalists rejected that theory, insisting that without explicit written shields for speech, religion, jury trials, protection from unreasonable searches, and reserved powers, future officials would stretch implied powers.',
          '## Legitimacy Through Compromise',
          'Ratification succeeded not through one-sided victory but through sustained public persuasion and principled concession. By marrying Federalist institutional structure with Anti-Federalist protections in the Bill of Rights—including the Ninth Amendment\'s protection of unenumerated rights and the Tenth Amendment\'s reservation of powers to the states and people—the founding generation gave the Constitution enduring democratic legitimacy. That compromise allowed rival political traditions to operate peacefully inside one constitutional framework, turning initial suspicion of national authority into shared loyalty to a written charter of liberties.'
        ]
      }
    ),
    S(
      'Separation of Powers & Checks and Balances',
      [
        'The Constitution establishes separation of powers across legislative, executive, and judicial branches under Articles I, II, and III.',
        'Checks and balances—such as the presidential veto, Senate confirmations, and impeachment—force branches to share power.',
        'Congress wields the power of the purse, while the courts later developed judicial review to strike down unconstitutional acts.',
        'Debates continue over whether institutional friction preserves liberty or worsens modern partisan gridlock.',
      ],
      [
        ['separation of powers', 'Constitutional allocation of lawmaking, law-enforcing, and law-interpreting authority to three distinct branches.'],
        ['checks and balances', 'Overlapping constitutional powers allowing each branch to block or restrain overreach by the other two.'],
        ['legislative / executive / judicial', 'The three federal branches established by Articles I, II, and III: Congress, the President, and the Federal Courts.'],
        ['veto', 'The president\'s authority to reject legislation passed by Congress, which Congress can override by a two-thirds vote in each chamber.'],
        ['impeachment', 'Two-step removal process in which the House votes articles of impeachment and the Senate holds a trial requiring a two-thirds vote to convict.'],
        ['judicial review (preview)', 'The power of federal courts—later solidified in *Marbury v. Madison* (1803)—to declare laws or executive acts unconstitutional.'],
        ['power of the purse', 'Congress\'s exclusive constitutional authority under Article I to levy taxes and authorize all federal spending.'],
      ],
      ['civ-g12-u1-checks-balances-cycle'],
      [
        P(
          'James Madison\'s *Federalist No. 51* vs. Modern Critiques of Legislative Gridlock',
          'Comparing Viewpoints',
          'Compare Madison\'s claim that competing branch ambitions protect liberty with contemporary arguments that fragmented authority blocks urgent policy.'
        ),
      ],
      {
        paragraphs: [
          '## Three Distinct Branches',
          'Guided by Montesquieu\'s warning against concentrated power, the Framers embedded **separation of powers** into the first three articles of the *U.S. Constitution*. Authority was divided among **legislative, executive, and judicial** branches: Article I vests lawmaking in a bicameral Congress with two-year House terms and six-year Senate terms, Article II entrusts law enforcement and military command to a single four-year president, and Article III places federal adjudication in a Supreme Court and inferior courts whose judges serve during good behavior.',
          '## Overlapping Checks and Balances',
          'Rather than sealing the three branches in watertight compartments, the Framers designed **checks and balances** so each institution holds partial constitutional leverage over the others. A president can **veto** bills passed by Congress—or use a pocket veto near the end of a session—yet a two-thirds supermajority in both the House and Senate can override that veto. Meanwhile, the Senate exercises "advice and consent" to confirm or reject cabinet officers, ambassadors, treaties, and federal judges, and Congress can pursue **impeachment**—a majority House indictment followed by a Senate trial requiring a two-thirds vote—to remove officials for treason, bribery, or other high crimes and misdemeanors.',
          '## Financial Leverage and Judicial Authority',
          'Two additional tools anchor inter-branch accountability across the federal system. Congress commands the **power of the purse**, because Article I, Section 9 prohibits drawing any money from the Treasury without a legislative appropriation—giving lawmakers decisive leverage over executive agencies, domestic programs, and foreign interventions. On the judicial side, Alexander Hamilton argued in *Federalist No. 78* that independent courts must enforce the higher law of the Constitution over ordinary statutes, previewing **judicial review**, which Chief Justice John Marshall and *Marbury v. Madison* (1803) later established as a core check on both Congress and the president.',
          '> **Competing Viewpoints.** In *Federalist No. 51*, James Madison celebrated institutional rivalry, insisting that "ambition must be made to counteract ambition" so no single branch could dominate the republic or strip away citizen liberties. Critics today contend that when deep party polarization spans Congress and the White House, those same checks foster chronic legislative gridlock, government shutdowns, delayed judicial confirmations, and growing reliance on unilateral executive orders.',
          '## Friction as Constitutional Design',
          'Because major federal laws must clear committees, both chambers of Congress, presidential review, and potential constitutional scrutiny by the courts, American governance prioritizes broad consensus and minority protections over rapid action. Understanding that deliberate institutional friction explains why political conflict in Washington so often centers on vetoes, appropriations battles, judicial confirmations, and Supreme Court rulings. Even when frustrated by slow lawmaking, Americans continue to rely on separation of powers and checks and balances to prevent concentrated authority in any single office.'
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
