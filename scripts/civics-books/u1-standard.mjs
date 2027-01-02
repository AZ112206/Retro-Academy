// u1-standard.mjs — Unit 1: Foundations of Democracy & the U.S. Constitution [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch1 = C(
  'Ideals of Democracy & the Constitution',
  'How did Enlightenment ideals shape American democracy—and what compromises allowed the Framers to replace the Articles of Confederation with the U.S. Constitution?',
  R({
    vocabCheck: [
      'natural rights',
      'social contract',
      'popular sovereignty',
      'Articles of Confederation',
      'Great Compromise',
      'Three-Fifths Compromise',
    ],
    checkUnderstanding: [
      'How do natural rights, the social contract, and popular sovereignty limit the power of government?',
      'Why did Shays\'s Rebellion convince many political leaders that the Articles of Confederation needed to be replaced?',
      'How did the Great Compromise and the Three-Fifths Compromise resolve disputes over representation at the 1787 Constitutional Convention?',
    ],
    discussion: [
      'Why did the Framers create the Electoral College instead of choosing the president by a direct national popular vote?',
    ],
  }),
  [
    S(
      'Natural Rights, Social Contract & Types of Democracy',
      [
        'Enlightenment thinkers argued that every person possesses natural rights—life, liberty, and property—that exist before government.',
        'Under the social contract, citizens agree to obey laws only as long as the government protects those rights and rests on popular sovereignty.',
        'The U.S. Constitution pairs limited government with representative democracy, in which voters elect officials to make laws on their behalf.',
      ],
      [
        ['natural rights', 'Fundamental rights—such as life, liberty, and property—that belong to all people by birth rather than government grant.'],
        ['social contract', 'An agreement in which citizens consent to be governed in exchange for government protection of their rights.'],
        ['popular sovereignty', 'The principle that ultimate political authority rests with the people.'],
        ['limited government', 'A system in which government powers are restricted by law and a written constitution.'],
        ['representative democracy', 'A form of government in which citizens elect officials to pass laws and govern on their behalf.'],
      ],
      ['civ-g12-u1-democracy-models-matrix'],
      [
        P(
          'John Locke\'s Second Treatise vs. Thomas Hobbes\'s Leviathan',
          'Comparing Viewpoints',
          'Contrast Locke\'s argument that citizens may replace a government that violates natural rights with Hobbes\'s defense of an all-powerful sovereign to prevent chaos.'
        ),
      ],
      {
        paragraphs: [
          '## Enlightenment Roots of American Government',
          'When American colonists broke from British rule in 1776, they drew heavily on European Enlightenment political philosophy, especially the writings of John Locke and Baron de Montesquieu. In the *Declaration of Independence*, Thomas Jefferson argued that all individuals possess **natural rights**, meaning basic liberties—life, liberty, and the pursuit of happiness—that exist by nature rather than by royal permission. Because no monarch or parliament creates those rights, legitimate governments exist solely to secure them and protect citizens from arbitrary power.',
          '## Consent, Limits, and Representation',
          'To explain how authority works, philosophers developed the **social contract**, an implicit agreement in which people consent to follow laws in exchange for protection of their lives and property. That idea anchored **popular sovereignty**, the principle that government power flows upward from the citizens rather than downward from a monarch. To prevent rulers from abusing authority, the Founders also insisted on **limited government**, binding officials to a written constitution, and chose **representative democracy**, in which voters elect lawmakers instead of voting directly on every national policy.',
          '> **Competing Viewpoints.** Early modern thinkers disagreed sharply over how much authority a government needed. English philosopher John Locke argued in his *Second Treatise of Government* that people retain the right to alter or abolish any ruler who breaks the social contract. By contrast, Thomas Hobbes contended in *Leviathan* that life without strong central rule was "solitary, poor, nasty, brutish, and short," leading him to favor an undivided sovereign with near-total power to maintain order.',
          '## Enduring Democratic Balance',
          'By weaving Locke\'s consent theory into the *Declaration of Independence* and later the *U.S. Constitution*, the Founders rejected absolute monarchy while still building a durable national state. Today, American politics continues to balance broad citizen participation in elections and civic life, competing interest groups lobbying lawmakers, and elected representatives deliberating on national policy.',
        ]
      }
    ),
    S(
      'The Articles of Confederation & Constitutional Compromises',
      [
        'The Articles of Confederation created a weak national Congress with no president, no national courts, and no power to tax or regulate trade.',
        'Shays\'s Rebellion (1786–1787) exposed the national government\'s inability to maintain order or pay war debts, prompting the 1787 Constitutional Convention.',
        'Delegates crafted the Great Compromise (a two-house Congress), the Three-Fifths Compromise on enslaved population counts, and the Electoral College to pick the president.',
      ],
      [
        ['Articles of Confederation', 'America\'s first national constitution (1781–1789), which created a weak central government with most power held by the states.'],
        ['Shays\'s Rebellion', 'A 1786–1787 uprising of indebted Massachusetts farmers that revealed the weakness of the Articles of Confederation.'],
        ['Great Compromise', 'The 1787 agreement creating a bicameral Congress with population-based seats in the House and equal state representation in the Senate.'],
        ['Three-Fifths Compromise', 'The Constitutional Convention bargain counting three-fifths of enslaved residents toward a state\'s population for representation and direct taxes.'],
        ['Electoral College', 'The indirect system of state-chosen electors established by the Constitution to elect the president and vice president.'],
      ],
      ['civ-g12-u1-articles-vs-constitution', 'civ-g12-u1-compromises-diagram'],
      [
        P(
          'Federalist No. 10 vs. Brutus No. 1 (1787–1788)',
          'Comparing Viewpoints',
          'Compare James Madison\'s claim that a large republic controls dangerous factions with the Anti-Federalist warning that a distant central government will swallow state autonomy.'
        ),
      ],
      {
        paragraphs: [
          '## Crisis Under the First Constitution',
          'Ratified in 1781, the **Articles of Confederation** served as the nation\'s first governing framework. Fearful of creating another king, the states designed a single-chamber Congress that lacked a president, federal courts, or the power to levy taxes and regulate interstate trade. Amendments required unanimous approval from all thirteen states, making reform nearly impossible. When **Shays\'s Rebellion**—an armed 1786–1787 uprising of indebted Massachusetts farmers protesting foreclosures—erupted, Congress could neither raise funds nor send troops to restore order, convincing leaders that the republic faced collapse.',
          '## Compromises in Philadelphia',
          'At the 1787 Constitutional Convention, delegates bridged deep divisions through three major bargains. The **Great Compromise** settled a clash between large and small states by creating a two-house Congress: population determines seats in the House of Representatives, while every state receives two senators. Over slavery, the **Three-Fifths Compromise** counted three-fifths of enslaved people toward both House apportionment and direct taxation, boosting Southern voting power without recognizing enslaved people as citizens. Finally, delegates created the **Electoral College**, an indirect system in which state-appointed electors choose the president.',
          '> **Competing Viewpoints.** Once the draft Constitution was published, defenders and critics clashed over the size of the new republic. In *Federalist No. 10*, James Madison argued that a large nation would contain so many competing interests that no single faction could dominate. In *Brutus No. 1*, an Anti-Federalist writer countered that a vast central government would grow distant from ordinary voters and crush local self-rule.',
          '## A Stronger Constitutional Framework',
          'Together, these compromises replaced a fragile league of states with an energetic federal republic capable of taxing, defending borders, and regulating commerce. Yet leaving slavery intact and creating indirect presidential selection ensured that debates over representation and equality would echo for generations.',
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
      'separation of powers',
      'checks and balances',
      'impeachment',
    ],
    checkUnderstanding: [
      'Why did Anti-Federalists insist on adding a Bill of Rights before supporting ratification of the Constitution?',
      'How does separation of powers divide federal authority among the legislative, executive, and judicial branches?',
      'How do tools like the presidential veto, congressional overrides, and impeachment prevent any single branch from dominating?',
    ],
    discussion: [
      'Do checks and balances protect liberty by forcing compromise, or do they sometimes cause harmful gridlock?',
    ],
  }),
  [
    S(
      'Federalists vs. Anti-Federalists & the Bill of Rights',
      [
        'Supporters of the new Constitution were called Federalists, while opponents who feared excessive central power were known as Anti-Federalists.',
        'Ratification required approval by special conventions in nine of the thirteen states, sparking intense public debate in newspapers and pamphlets.',
        'Federalists promised to add a Bill of Rights—the first ten amendments protecting speech, religion, and due process—to secure ratification.',
      ],
      [
        ['Federalists', 'Supporters of the 1787 Constitution who favored a stronger national government to maintain order and economic stability.'],
        ['Anti-Federalists', 'Opponents of the 1787 Constitution who feared centralized power and demanded explicit protections for states and individual rights.'],
        ['Bill of Rights', 'The first ten amendments to the U.S. Constitution, ratified in 1791 to guarantee individual liberties and limit federal power.'],
        ['ratification', 'The formal approval process by which state conventions adopted the U.S. Constitution.'],
      ],
      [],
      [
        P(
          'Federalist Opposition to a Bill of Rights vs. Anti-Federalist Demands (1787–1788)',
          'Comparing Viewpoints',
          'Compare Alexander Hamilton\'s claim that listing rights was unnecessary—and even dangerous—with George Mason\'s insistence on written guarantees of liberty.'
        ),
      ],
      {
        paragraphs: [
          '## The Battle for State Approval',
          'Signing the Constitution in Philadelphia did not make it law; **ratification** required approval by special conventions in at least nine of the thirteen states. Supporters calling themselves **Federalists**—led by Alexander Hamilton, James Madison, and John Jay—argued that a stronger national government was essential to defend the country, pay debts, and regulate trade. Opponents known as **Anti-Federalists**, including Patrick Henry and George Mason, warned that the new charter gave the president and Congress sweeping powers at the expense of state legislatures.',
          '## Securing Liberty Through Amendments',
          'In key states such as Massachusetts, Virginia, and New York, ratification hung in the balance until Federalists agreed to amend the Constitution after approval. In 1791, the states ratified the **Bill of Rights**, the first ten amendments guaranteeing freedoms of speech, religion, and the press, protections against unreasonable searches and self-incrimination, the right to speedy jury trials, and powers reserved to the states and the people under the Ninth and Tenth Amendments.',,
          '> **Competing Viewpoints.** During the ratification debates, Federalists initially argued that a bill of rights was unnecessary because the federal government held only the specific powers listed in the Constitution—and listing some rights might imply others were unprotected. Anti-Federalists rejected that logic, warning that broad phrases like the Necessary and Proper Clause and Supremacy Clause could expand federal power over speech, religion, and local courts unless explicit written limits shielded citizens from future abuses.',,
          '## A Living Constitutional Bargain',
          'Adding the Bill of Rights bridged the divide between national strength and personal freedom, calming fears of an unchecked central government while preserving a strong national union. Over the next two centuries, those ten amendments became the cornerstone of American civil liberties and judicial protections.',,
        ]
      }
    ),
    S(
      'Separation of Powers & Checks and Balances',
      [
        'The Constitution divides federal authority through separation of powers into legislative, executive, and judicial branches.',
        'Checks and balances allow each branch to restrain the others, including the presidential veto, congressional overrides, and impeachment.',
        'This intentional friction slows rapid lawmaking to protect liberty while sparking ongoing debate over legislative gridlock.',
      ],
      [
        ['separation of powers', 'The constitutional division of government authority among legislative, executive, and judicial branches.'],
        ['checks and balances', 'A system in which each branch of government has powers to limit or override the actions of the other branches.'],
        ['legislative / executive / judicial', 'The three branches of federal government: Congress (makes laws), the President (enforces laws), and the Courts (interpret laws).'],
        ['veto', 'The president\'s constitutional power to reject a bill passed by Congress, subject to a two-thirds override vote.'],
        ['impeachment', 'The constitutional process by which the House brings formal charges against a federal official and the Senate conducts a trial for removal.'],
      ],
      ['civ-g12-u1-checks-balances-cycle'],
      [
        P(
          'James Madison\'s *Federalist No. 51* vs. Modern Critiques of Gridlock',
          'Comparing Viewpoints',
          'Weigh Madison\'s view that institutional friction prevents tyranny against modern arguments that divided branches stall urgent problem-solving.'
        ),
      ],
      {
        paragraphs: [
          '## Dividing Federal Authority',
          'To prevent any single ruler or faction from seizing total control, the Framers built the federal government around **separation of powers**, dividing authority among three distinct **legislative, executive, and judicial** branches. Under Articles I, II, and III of the *U.S. Constitution*, Congress writes federal statutes and controls federal spending, the president enforces laws and commands the armed forces, and the Supreme Court and lower federal courts interpret the Constitution and resolve legal disputes.',,
          '## Mutual Restraints in Action',
          'Merely drawing lines on paper was not enough, so the Framers paired separation with **checks and balances**, giving each branch tools to restrain the others. When Congress passes a bill, the president may issue a **veto** to block it, though a two-thirds vote in both chambers can override that rejection. Conversely, the Senate confirms or rejects presidential cabinet and judicial nominees as well as treaties, while Congress holds the power of **impeachment**—allowing the House to bring formal charges and the Senate to try and remove a president or federal judge for serious misconduct.',,
          '> **Competing Viewpoints.** In *Federalist No. 51*, James Madison defended this rivalry among branches, writing that "ambition must be made to counteract ambition" so no single branch could abuse power and liberty would remain safe. Modern critics, however, argue that when rival parties control different branches, checks and balances can harden into partisan gridlock that delays federal budgets, judicial confirmations, and timely responses to national crises.',,
          '## Stability Through Institutional Friction',
          'By making cooperation necessary for major policy change, the Constitution trades speed for stability and broad consensus across regions and parties. Every modern clash between Congress, the White House, and the federal courts still operates inside the institutional framework designed in 1787.',,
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
