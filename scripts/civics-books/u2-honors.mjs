// u2-honors.mjs — Unit 2: Federalism & Intergovernmental Relations [Honors Track]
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
      'Necessary and Proper (Elastic) Clause',
      'state police powers',
      'categorical grants',
      'unfunded mandates',
    ],
    timelineOrder: [
      'Tenth Amendment affirms reserved powers for the states and the people (1791)',
      '*McCulloch v. Maryland* upholds implied federal powers and federal supremacy (1819)',
      'Congress passes the National Minimum Drinking Age Act tying highway funds to state laws (1984)',
      '*United States v. Lopez* limits Congress\'s Commerce Clause authority over local schools (1995)',
    ],
    visualAnalysis: [
      'Using the Exclusive, Concurrent & Reserved Powers Venn diagram (civ-g12-u2-powers-venn-diagram), explain how the Tenth Amendment and the Supremacy Clause interact when federal and state laws address the same policy area.',
    ],
    checkUnderstanding: [
      'How do the Necessary and Proper Clause and implied powers expand congressional authority beyond the enumerated list in Article I?',
      'What distinguishes dual sovereignty and state police powers from exclusive federal powers?',
      'Why do governors generally prefer block grants or revenue sharing over categorical grants and unfunded mandates?',
    ],
    discussion: [
      'Evaluate the trade-off between national uniformity in civil rights and environmental protection versus treating states as "laboratories of democracy."',
      'When Congress attaches highway-funding conditions to influence state policy, is it respecting state choice or coercing state legislatures?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting categorical grants and block grants, explaining how each shifts the balance of control between the federal government and the states.',
  }),
  [
    S(
      'Exclusive, Reserved & Concurrent Powers',
      [
        'Federalism creates dual sovereignty, dividing authority between the national government and the states.',
        'Enumerated and exclusive powers sit alongside implied powers derived from the Necessary and Proper (Elastic) Clause.',
        'The Tenth Amendment protects reserved powers—including state police powers—while concurrent powers are shared by both levels.',
        'Article VI\'s Supremacy Clause ensures valid federal law overrides conflicting state statutes.',
      ],
      [
        ['federalism', 'A constitutional arrangement dividing sovereign power between a national government and constituent state governments.'],
        ['exclusive powers', 'Authorities held solely by the national government, such as coining money, declaring war, and conducting foreign diplomacy.'],
        ['enumerated powers', 'Powers explicitly listed for Congress in Article I, Section 8 of the U.S. Constitution.'],
        ['reserved powers', 'Powers neither delegated to the federal government nor denied to the states, retained by states or the people.'],
        ['concurrent powers', 'Powers exercised independently by both federal and state governments, including taxing, borrowing, and building courts.'],
        ['Tenth Amendment', 'Bill of Rights amendment confirming that undelegated powers remain reserved to the states or the people.'],
        ['Supremacy Clause', 'Article VI rule making the Constitution, federal statutes, and treaties the supreme law of the land over state law.'],
        ['implied powers', 'Federal authorities not explicitly named in the Constitution but reasonably inferred from enumerated powers.'],
        ['Necessary and Proper (Elastic) Clause', 'Article I, Section 8 clause empowering Congress to pass laws needed to carry out its enumerated duties.'],
        ['state police powers', 'Core reserved authority of states to protect public health, safety, morals, and general welfare.'],
        ['dual sovereignty', 'Principle that federal and state governments each derive independent authority from the Constitution and may prosecute separate offenses.'],
      ],
      ['civ-g12-u2-powers-venn-diagram'],
      [
        P(
          'National Uniformity & Efficiency vs. States as "Laboratories of Democracy"',
          'Comparing Viewpoints',
          'Contrast arguments that nationwide standards protect citizens equally with Justice Louis Brandeis\'s defense of state-level policy experimentation.'
        ),
      ],
      {
        paragraphs: [
          '## Enumerated, Exclusive, and Implied Powers',
          'The U.S. Constitution establishes **federalism**, dividing political authority between a central national government and fifty state governments rather than concentrating power in one capital. Article I, Section 8 grants Congress **enumerated powers**—explicitly written duties such as coining money, regulating interstate and foreign commerce, establishing post offices, and declaring war—many of which are **exclusive powers** barred to the states under Article I, Section 10. Crucially, the **Necessary and Proper (Elastic) Clause** at the end of Section 8 also grants Congress **implied powers**, allowing lawmakers to adopt reasonable tools—such as creating a national bank, federal aviation agencies, or national highway systems—to carry out its listed responsibilities. Together, these provisions gave the national government flexibility to meet challenges the Framers could not foresee in 1787.',,
          '## Dual Sovereignty and State Police Powers',
          'At the same time, the **Tenth Amendment** reassures states that all powers not delegated to Washington nor prohibited to the states remain **reserved powers** held by the states or the people. Through **state police powers**, state governments regulate public health, safety, K–12 education, professional licensing, marriage, and local criminal law. This constitutional division creates **dual sovereignty**, meaning both federal and state governments draw independent legitimacy directly from the people—so an individual can even face separate state and federal prosecutions for a single criminal act without violating Double Jeopardy. Both levels also share **concurrent powers**, including levying income and sales taxes, borrowing money, chartering corporations, building roads, and operating court systems, while Article VI\'s **Supremacy Clause** ensures valid federal laws prevail whenever a direct conflict arises between state and national statutes.',
          '> **Competing Viewpoints.** Advocates of strong national authority argue that uniform federal rules prevent a "race to the bottom" in environmental standards, labor protections, and civil rights across regions, ensuring equal treatment for mobile citizens regardless of where they live. Defenders of state autonomy counter, in Justice Louis Brandeis\'s famous phrase, that individual states act as "laboratories of democracy," testing new healthcare, education, or voting reforms on a smaller scale without risking the entire country if a policy fails.',
          '## Negotiating Constitutional Boundaries',
          'Because overlapping powers invite constant boundary disputes between Congress, governors, and state attorneys general, American federalism is never static. In practice, cooperation and conflict exist side by side: state agencies routinely administer federal clean-air, highway, and disaster-relief programs even while state leaders challenge federal immigration or public-health rules in court. From pandemic emergency orders and clean-air standards to marijuana legalization, gun regulations, and immigration enforcement, citizens continually debate where federal supremacy ends and state sovereignty begins. Understanding how enumerated, exclusive, reserved, and concurrent powers interact helps explain why major national controversies so often begin in state capitals and end before the federal courts.'
        ]
      }
    ),
    S(
      'Fiscal Federalism: Grants & Mandates',
      [
        'Fiscal federalism uses federal tax revenue and grants-in-aid to influence policies traditionally managed by states.',
        'Categorical grants carry strict conditions ("strings attached"), whereas block grants offer broader state discretion.',
        'Unfunded mandates impose federal standards without matching funds, prompting pushback from state officials.',
        'Past revenue sharing gave states nearly unrestricted funds, highlighting ongoing debates over conditional spending.',
      ],
      [
        ['fiscal federalism', 'Intergovernmental system in which federal taxing, spending, and grants shape state and local policy choices.'],
        ['categorical grants', 'Targeted federal grants restricted to specific purposes and paired with detailed compliance conditions.'],
        ['block grants', 'Broad federal grants allocated to states for general policy areas—like welfare or community development—with wide local discretion.'],
        ['mandates', 'Binding federal requirements compelling state or local governments to meet specific national standards.'],
        ['unfunded mandates', 'Federal directives requiring states to implement programs or regulations without providing federal money to pay the cost.'],
        ['conditional grants / spending', 'Federal aid offered on the condition that recipient states adopt specific laws or administrative standards.'],
        ['revenue sharing', '1972–1986 federal program distributing tax dollars to states and cities with minimal federal restrictions.'],
      ],
      ['civ-g12-u2-fiscal-federalism-scale'],
      [
        P(
          'Federal Leverage for Nationwide Standards vs. State Flexibility and Local Autonomy',
          'Comparing Viewpoints',
          'Evaluate arguments that conditional grants ensure uniform civil rights and safety standards against state complaints of federal overreach and fiscal strain.'
        ),
      ],
      {
        paragraphs: [
          '## Federal Money as Policy Leverage',
          'After the 16th Amendment authorized a federal income tax in 1913, Washington gained far greater revenue capacity than the states, fueling **fiscal federalism**—the use of federal grants, tax incentives, and spending rules to steer state policy. Even when the Constitution leaves highways, public schooling, or policing primarily to the states, Congress can encourage nationwide priorities by offering federal dollars that state budgets rely on to fund essential services, bridges, and public hospitals.',
          '## From Revenue Sharing to Categorical Grants',
          'Federal aid spans a spectrum from broad state freedom to tight federal oversight. In the 1970s and early 1980s, **revenue sharing** distributed federal tax dollars to states and cities with virtually no strings attached, maximizing local flexibility before Congress ended the program in 1986 amid rising federal deficits. Today, **block grants**—expanded during the 1980s and 1996 welfare reform—give states broad discretion within general policy areas such as Temporary Assistance for Needy Families (TANF), mental health services, or community policing. By contrast, **categorical grants**—which make up the vast majority of federal aid, including Medicaid, Title I school funding, and highway construction—target narrow projects and rely on **conditional grants / spending** rules requiring states to follow detailed federal guidelines or supply matching funds.',
          '## Mandates and Unfunded Burdens',
          'Beyond voluntary grants, Congress also issues **mandates**, binding legal rules that compel states to enforce national benchmarks such as clean-air standards, voting accessibility, or protections under the Americans with Disabilities Act. When Washington imposes those obligations without supplying money to cover compliance costs, state governors criticize them as **unfunded mandates** that squeeze state budgets for schools and local infrastructure—prompting the Unfunded Mandates Reform Act of 1995 to require congressional cost estimates before passing unpaid rules.',
          '> **Competing Viewpoints.** Defenders of conditional grants and federal mandates argue that national taxpayers deserve accountability and uniform protections so civil rights, clean water, and highway safety do not depend on a citizen\'s zip code. Critics counter that rigid categorical rules and unfunded mandates undermine state experimentation, ignore local economic realities, and allow Congress to claim credit for popular standards while pushing the bill onto state taxpayers.',
          '## Continuing Budget Battles',
          'Every federal budget cycle revives these intergovernmental tensions between Washington and state capitals. For example, in 1984 Congress conditioned a share of federal highway funds on states raising the minimum drinking age to 21—a tactic upheld by the Supreme Court in *South Dakota v. Dole* (1987) as legitimate encouragement rather than unconstitutional coercion. Whether Congress expands flexible block grants or attaches new conditions to education, healthcare, and infrastructure aid, fiscal federalism remains the primary engine of modern federal-state relations, shaping daily services in every American community.'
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
      'Fourteenth Amendment',
      'expansion vs. limits on Congress',
      'Supremacy Clause',
    ],
    timelineOrder: [
      '*McCulloch v. Maryland* upholds implied federal powers and bars state taxation of federal banks (1819)',
      'Fourteenth Amendment restricts state violations of due process and equal protection (1868)',
      'Supreme Court upholds broad Commerce Clause reach for New Deal and Civil Rights laws (1937–1964)',
      '*United States v. Lopez* strikes down the Gun-Free School Zones Act as beyond Congress\'s commerce power (1995)',
    ],
    visualAnalysis: [
      'Examine the Supreme Court & Federal–State Balance graphic (civ-g12-u2-scotus-balance-chart): compare how Chief Justice Marshall\'s reasoning in *McCulloch* (1819) and Chief Justice Rehnquist\'s reasoning in *Lopez* (1995) interpreted Congress\'s Article I powers.',
    ],
    checkUnderstanding: [
      'How did *McCulloch v. Maryland* (1819) use both the Necessary and Proper Clause and the Supremacy Clause to strengthen national authority?',
      'How did the Fourteenth Amendment reshape federalism by empowering Congress and federal courts to check state laws?',
      'Why did *United States v. Lopez* (1995) mark a turning point in the expansion vs. limits on Congress under the Commerce Clause?',
    ],
    discussion: [
      'Evaluate how the Fourteenth Amendment changed the original 1787 balance between national protection of rights and state autonomy.',
      'Do multiple access points in a federal system strengthen democracy by empowering local voters, or do they create unequal rights across state lines?',
    ],
    writingPrompt: 'Write a comparative paragraph contrasting how *McCulloch v. Maryland* (1819) expanded federal implied power with how *United States v. Lopez* (1995) reasserted Tenth Amendment limits on Congress.',
  }),
  [
    S(
      '*McCulloch*, *Lopez* & Policy Today',
      [
        '*McCulloch v. Maryland* (1819) established broad implied federal powers and barred states from taxing federal institutions.',
        'The Fourteenth Amendment transformed federalism by applying due process and equal protection limits directly against the states.',
        'After decades of Commerce Clause expansion, *United States v. Lopez* (1995) signaled renewed limits on congressional reach.',
        'Federalism creates multiple access points where citizens and interest groups pursue policy goals at local, state, and national levels.',
      ],
      [
        ['Commerce Clause', 'Article I, Section 8 provision empowering Congress to regulate interstate and international commerce.'],
        ['*McCulloch v. Maryland* (1819)', 'Landmark Marshall Court decision confirming implied powers under the Necessary and Proper Clause and federal supremacy over state taxation.'],
        ['*United States v. Lopez* (1995)', 'Rehnquist Court ruling striking down the Gun-Free School Zones Act and limiting Congress\'s Commerce Clause authority.'],
        ['multiple access points', 'Institutional pathways across local, state, and federal venues through which citizens and groups can shape public policy.'],
        ['Fourteenth Amendment', '1868 Reconstruction amendment guaranteeing birthright citizenship, due process, and equal protection against state infringement.'],
        ['expansion vs. limits on Congress', 'Ongoing constitutional debate over how broadly Article I clauses may stretch without erasing reserved state powers.'],
      ],
      ['civ-g12-u2-scotus-balance-chart'],
      [
        P(
          '*McCulloch v. Maryland* (1819) vs. *United States v. Lopez* (1995)',
          'Comparing Viewpoints',
          'Contrast Marshall\'s defense of broad implied means to carry out national ends with Rehnquist\'s warning against converting the Commerce Clause into a federal police power.'
        ),
      ],
      {
        paragraphs: [
          '## *McCulloch* and the Expansion of National Power',
          'Judicial interpretation has repeatedly shifted the balance between Washington and the states. In ***McCulloch v. Maryland*** (1819), Maryland taxed a Baltimore branch of the Second Bank of the United States, contending that Congress lacked any enumerated power to charter a bank. Chief Justice John Marshall disagreed, ruling that the Necessary and Proper Clause grants implied powers whenever the federal government chooses appropriate means to achieve legitimate constitutional ends—and that under the Supremacy Clause, "the power to tax involves the power to destroy," voiding Maryland\'s discriminatory tax.',
          '## The Fourteenth Amendment and the Commerce Clause',
          'A second shift arrived with the **Fourteenth Amendment** (1868), which barred states from denying citizens due process or equal protection of the laws and empowered Congress to enforce those rights—laying the groundwork for federal courts to protect civil rights and apply most Bill of Rights protections directly against state governments. In the twentieth century, Congress also stretched the **Commerce Clause** to uphold New Deal labor laws, agricultural quotas, and the Civil Rights Act of 1964, sparking enduring debate over the **expansion vs. limits on Congress**.',
          '## *Lopez* and Modern Policy Access',
          'In ***United States v. Lopez*** (1995), the Supreme Court drew a rare constitutional boundary, striking down the Gun-Free School Zones Act of 1990. Chief Justice William Rehnquist held that carrying a firearm near a local school was not an economic activity substantially affecting interstate commerce, reaffirming primary state control over criminal law and public schools. Meanwhile, federalism\'s divided venues continue to create **multiple access points** for public advocacy: groups blocked in Congress frequently turn to state legislatures, governors, state courts, or ballot initiatives on issues ranging from environmental rules and minimum wages to healthcare access.',
          '> **Competing Viewpoints.** Supporters of broad national power argue that modern commerce, gun safety, and civil rights challenges cross state borders and require uniform federal enforcement so fundamental rights and public safety do not vary wildly from state to state. Defenders of *Lopez* reply that unless courts enforce real limits on the Commerce Clause, Tenth Amendment federalism collapses into a single centralized government.',
          '## An Evolving Constitutional Umpire',
          'From *McCulloch* to *Lopez* and twenty-first-century rulings on healthcare, abortion, and environmental regulation, Supreme Court decisions continually redraw federal-state boundaries. Because state laws and federal statutes constantly test these limits—whether over clean-air rules, voting procedures, or gun safety—citizens and state officials rely on both the courts and elections to define the scope of national authority. Whether citizens petition Congress, vote in state races, or bring constitutional challenges in federal court, they participate in an ongoing dialogue that keeps federalism a living, contested feature of American democracy, balancing national unity with local self-government.'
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
