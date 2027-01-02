// u2-standard.mjs — Unit 2: Federalism & Intergovernmental Relations [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch3 = C(
  'Dividing Power & Fiscal Federalism',
  'How does the U.S. Constitution divide authority between the federal government and the states, and how does federal funding shape what states do?',
  R({
    vocabCheck: [
      'federalism',
      'exclusive powers',
      'reserved powers',
      'concurrent powers',
      'Supremacy Clause',
      'categorical grants',
    ],
    checkUnderstanding: [
      'How does the Constitution divide exclusive, reserved, and concurrent powers between the federal government and the states?',
      'Why does the Supremacy Clause settle conflicts between valid federal statutes and state laws?',
      'How do categorical grants, block grants, and federal mandates influence state policy choices?',
    ],
    discussion: [
      'Should national standards apply to areas like education and highways, or should states have wide freedom to experiment with their own policies?',
    ],
  }),
  [
    S(
      'Exclusive, Reserved & Concurrent Powers',
      [
        'Federalism divides governing authority between one national government and fifty state governments.',
        'The Constitution grants enumerated and exclusive powers to Congress while the Tenth Amendment protects reserved powers for the states.',
        'Concurrent powers such as taxing and maintaining courts are shared by both federal and state governments, with the Supremacy Clause resolving conflicts.',
      ],
      [
        ['federalism', 'A constitutional system dividing political authority between a central national government and regional state governments.'],
        ['exclusive powers', 'Powers granted solely to the national government, such as coining money, declaring war, and signing treaties.'],
        ['enumerated powers', 'Authorities explicitly listed in Article I, Section 8 of the Constitution for Congress to exercise.'],
        ['reserved powers', 'Powers not delegated to the federal government—such as policing, public schools, and local elections—kept by the states.'],
        ['concurrent powers', 'Authorities shared simultaneously by both federal and state governments, including taxing, borrowing, and building courts.'],
        ['Tenth Amendment', 'The final amendment of the Bill of Rights affirming that powers not given to the United States are reserved to the states or the people.'],
        ['Supremacy Clause', 'Article VI provision establishing that the Constitution and valid federal laws are the supreme law of the land over conflicting state laws.'],
      ],
      ['civ-g12-u2-powers-venn-diagram'],
      [
        P(
          'National Uniformity & Efficiency vs. States as "Laboratories of Democracy"',
          'Comparing Viewpoints',
          'Contrast arguments for uniform national rights and standards with Justice Louis Brandeis\'s view that individual states can test new policies safely.'
        ),
      ],
      {
        paragraphs: [
          '## Dividing Authority Across Two Levels',
          'Unlike unitary nations where all power flows from one central capital, the United States practices **federalism**, dividing constitutional authority between the national government in Washington and fifty state governments. In Article I, Section 8, the Framers listed **enumerated powers**—explicitly written responsibilities such as regulating interstate trade, coining currency, maintaining a postal system, and raising armed forces—and made certain **exclusive powers**, including coining money, declaring war, and signing foreign treaties, off-limits to the states under Article I, Section 10.',
          '## State Authority and Shared Responsibilities',
          'To reassure Anti-Federalists that states would remain vital governing bodies rather than mere administrative districts, the **Tenth Amendment** confirmed that powers not delegated to the federal government are **reserved powers** kept by the states or the people, including running public schools, issuing driver\'s and professional licenses, conducting elections, and overseeing local policing. Meanwhile, both levels exercise **concurrent powers** simultaneously, such as levying income and sales taxes, borrowing money, building highways, and operating court systems. Whenever a valid federal statute clashes with a state law, Article VI\'s **Supremacy Clause** settles the dispute by making federal law supreme.',
          '> **Competing Viewpoints.** Supporters of strong national authority argue that uniform federal rules prevent states from falling behind on civil rights, environmental protection, and economic stability. Defenders of state autonomy counter—in Supreme Court Justice Louis Brandeis\'s famous phrase—that states serve as "laboratories of democracy," allowing local voters to test innovative policies before the entire nation adopts them.',
          '## A Dynamic Constitutional Balance',
          'Because the Constitution leaves room for overlapping duties across Congress, governors, and state courts, federal and state officials negotiate boundaries constantly. That shared framework preserves national unity while allowing regional diversity in laws, taxes, and public services. Over time, debates over education, public health, and policing continue to test how power should be shared between Washington and the states.'
        ]
      }
    ),
    S(
      'Fiscal Federalism: Grants & Mandates',
      [
        'Fiscal federalism uses federal tax dollars, grants-in-aid, and rules to influence state and local policies.',
        'Categorical grants fund narrow projects with strict rules, whereas block grants give states broader discretion.',
        'Federal mandates require states to meet national standards, sparking debate over federal leverage versus local autonomy.',
      ],
      [
        ['fiscal federalism', 'The pattern of federal spending, taxing, and grants used to shape state and local government policies.'],
        ['categorical grants', 'Federal funds awarded to states for specific, narrowly defined purposes with strict compliance rules.'],
        ['block grants', 'Federal funds given to states for broad policy areas such as welfare or policing with fewer spending restrictions.'],
        ['mandates', 'Federal rules or requirements that state and local governments must follow, sometimes without full federal funding.'],
      ],
      ['civ-g12-u2-fiscal-federalism-scale'],
      [
        P(
          'Federal Leverage for Nationwide Standards vs. State Flexibility and Local Autonomy',
          'Comparing Viewpoints',
          'Weigh federal arguments that conditional grants ensure equal protections against governors\' complaints that strict rules ignore local needs.'
        ),
      ],
      {
        paragraphs: [
          '## Governing Through the Federal Budget',
          'Even in policy areas reserved to the states—such as highways, public schools, and health care—Washington exerts major influence through **fiscal federalism**, the use of federal grants and spending rules to guide state and local action. Because the federal income tax raises far more revenue than state sales or property taxes alone, states rely heavily on federal aid to balance their annual budgets, fund social programs, and maintain public infrastructure.',,
          '## Grants and Federal Requirements',
          'Federal aid arrives primarily in two forms. **Categorical grants** provide money for narrow, specific purposes—such as school lunches, airport upgrades, highway construction, or Medicaid—and attach detailed federal conditions that states must obey to keep the funding. By contrast, **block grants** bundle money for broad areas like community development, welfare reform, or law enforcement, giving governors and state legislatures much greater freedom to decide how to spend it. Alongside grants, Congress sometimes issues **mandates**, binding rules requiring states to meet national standards such as clean-water benchmarks, special-education rules, or disability access in public buildings.',
          '> **Competing Viewpoints.** Advocates of conditional grants and mandates argue that federal strings guarantee baseline fairness, ensuring that a student or patient in a poorer state receives protections comparable to those in wealthier states. State and local leaders reply that rigid federal rules and unpaid mandates strain local budgets and prevent communities from tailoring solutions to their own needs.',
          '## Everyday Impact on Citizens',
          'From speed limits and highway safety to school funding and public health, fiscal federalism quietly shapes daily life across every state. Debates over grant conditions, matching funds, and local control remain one of the most practical battlegrounds between Washington and state capitals, affecting how communities build roads, staff classrooms, and deliver healthcare.'
        ]
      }
    ),
  ]
);

const ch4 = C(
  'Constitutional Interpretations & Federalism in Action',
  'How have Supreme Court rulings shifted the balance between national and state power from the 1800s to today?',
  R({
    vocabCheck: [
      'Commerce Clause',
      '*McCulloch v. Maryland* (1819)',
      '*United States v. Lopez* (1995)',
      'multiple access points',
    ],
    checkUnderstanding: [
      'How did *McCulloch v. Maryland* (1819) strengthen federal authority over the states?',
      'Why did the Supreme Court strike down a federal gun law in *United States v. Lopez* (1995)?',
      'How do multiple access points in a federal system help citizens and interest groups influence public policy?',
    ],
    discussion: [
      'Should Congress be able to use the Commerce Clause to regulate social and safety issues like guns near schools, or should those remain state matters?',
    ],
  }),
  [
    S(
      '*McCulloch*, *Lopez* & Policy Today',
      [
        'In *McCulloch v. Maryland* (1819), the Supreme Court upheld a national bank and barred states from taxing federal institutions.',
        'Congress has long used the Commerce Clause to regulate economic activity, expanding national power during the twentieth century.',
        'In *United States v. Lopez* (1995), the Court checked Congress by ruling that carrying guns near schools was not economic commerce, while federalism still gives citizens multiple access points.',
      ],
      [
        ['Commerce Clause', 'Article I, Section 8 clause granting Congress power to regulate trade with foreign nations and among the states.'],
        ['*McCulloch v. Maryland* (1819)', 'Landmark Supreme Court ruling affirming implied federal powers and barring states from taxing federal institutions.'],
        ['*United States v. Lopez* (1995)', 'Supreme Court decision limiting Congress\'s Commerce Clause reach by striking down the Gun-Free School Zones Act.'],
        ['multiple access points', 'Opportunities in a federal system for citizens and groups to influence policy at local, state, and national levels.'],
      ],
      ['civ-g12-u2-scotus-balance-chart'],
      [
        P(
          '*McCulloch v. Maryland* (1819) vs. *United States v. Lopez* (1995)',
          'Comparing Viewpoints',
          'Compare Chief Justice Marshall\'s broad reading of implied federal power with Chief Justice Rehnquist\'s warning against turning the Commerce Clause into a general police power.'
        ),
      ],
      {
        paragraphs: [
          '## Expanding National Authority in *McCulloch*',
          'Because the Constitution does not list every detail of federal-state relations, the Supreme Court acts as the ultimate constitutional umpire. In ***McCulloch v. Maryland*** (1819), Maryland tried to tax a Baltimore branch of the Second Bank of the United States, arguing the Constitution never mentioned banks. Chief Justice John Marshall ruled for the federal government, holding that Congress holds implied powers under the Necessary and Proper Clause and that under the Supremacy Clause no state may tax—and potentially destroy—a valid federal institution.',
          '## Reining In the Commerce Clause in *Lopez*',
          'During the twentieth century, Congress increasingly relied on the **Commerce Clause**—its Article I authority over interstate trade—to pass New Deal economic programs, environmental regulations, and landmark civil rights laws. That expansion met a rare limit in ***United States v. Lopez*** (1995), when the Court struck down the Gun-Free School Zones Act of 1990. Chief Justice William Rehnquist explained that possessing a firearm near a school was not an economic activity affecting interstate commerce, reaffirming that criminal policing and public education remain primarily state responsibilities.',
          '> **Competing Viewpoints.** Supporters of broad Commerce Clause authority argue that modern problems—from pollution to gun violence—cross state lines and require national solutions. Defenders of the *Lopez* limit counter that if Congress can regulate any activity remotely linked to the economy, nothing remains reserved to the states under the Tenth Amendment.',
          '## Federalism and Citizen Participation',
          'Today, this shifting balance creates **multiple access points** for civic action across the country: if voters or advocacy groups fail to pass a policy in Congress, they can still pursue reform through city councils, state legislatures, governors, or state courts, keeping American democracy responsive across all three levels of government and ensuring that regional voices continue to shape national debates.'
        ]
      }
    ),
  ]
);

export default {
  id: 'u2',
  number: 2,
  title: 'Federalism & Intergovernmental Relations',
  period: '1787 – Present',
  chapters: [ch3, ch4],
};
