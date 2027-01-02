// u2-advanced.mjs — Unit 2: Federalism & Intergovernmental Relations [Advanced / AP-Depth Track]
import { S, C, R, P } from './authoring.mjs';

const ch3 = C(
  'Dividing Power & Fiscal Federalism',
  'How does the U.S. Constitution divide authority between the federal government and the states, and how does federal funding shape what states do?',
  R({
    vocabCheck: [
      'federalism',
      'exclusive powers',
      'Necessary and Proper (Elastic) Clause',
      'Tenth Amendment',
      '*Federalist No. 39* ("partly national, partly federal")',
      'Article IV (Full Faith and Credit / interstate relations)',
      'categorical grants',
      'National Minimum Drinking Age Act of 1984',
    ],
    timelineOrder: [
      '*Federalist No. 39* defines the Constitution as a compound "partly national, partly federal" republic (1788)',
      'Tenth Amendment reserves undelegated powers to the states and the people (1791)',
      'Sixteenth Amendment creates a federal income tax, expanding Washington\'s fiscal leverage (1913)',
      'Congress passes the National Minimum Drinking Age Act of 1984, upheld in *South Dakota v. Dole* (1987)',
      'Unfunded Mandates Reform Act curbs unfinanced federal mandates on state and local governments (1995)',
    ],
    visualAnalysis: [
      'Using the Exclusive, Concurrent & Reserved Powers Venn diagram (civ-g12-u2-powers-venn-diagram), trace how the Necessary and Proper Clause, Tenth Amendment, and Supremacy Clause create both cooperation and conflict between federal and state authorities.',
      'Analyze the Fiscal Federalism Spectrum (civ-g12-u2-fiscal-federalism-scale): explain how moving from unfunded mandates and categorical grants toward block grants and revenue sharing alters state policy discretion.',
    ],
    sourceAnalysis: [
      'Analyze James Madison\'s characterization of the Constitution in *Federalist No. 39* ("partly national, partly federal") alongside the Tenth Amendment and Article IV interstate obligations.',
      'Evaluate the competing arguments over "strings attached" federal leverage in *South Dakota v. Dole* (1987) and modern conditional-grant disputes.',
    ],
    checkUnderstanding: [
      'How do *Federalist No. 39*, Article I Section 8, the Tenth Amendment, and Article IV together structure vertical and horizontal federalism?',
      'Why does the Necessary and Proper Clause generate recurring tension with state police powers and dual sovereignty?',
      'How do categorical grants, block grants, unfunded mandates, and revenue sharing differ in their legal conditions and political incentives?',
      'Under what constitutional test did the Supreme Court uphold the National Minimum Drinking Age Act of 1984 as "strings attached" federal leverage rather than unconstitutional coercion?',
    ],
    discussion: [
      'Does Justice Brandeis\'s ideal of states as "laboratories of democracy" outweigh the risk that decentralized policymaking produces unequal civil rights or environmental standards?',
      'When Congress threatens to withhold major federal highway or healthcare funds unless states adopt federal standards, where should the Supreme Court draw the line between persuasion and coercion?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate whether the federal government or state governments are better equipped to protect citizen rights and solve complex policy problems. Use at least one foundational document (*Federalist No. 39* or *Brutus No. 1*) and specific constitutional provisions or fiscal federalism mechanisms as evidence.',
  }),
  [
    S(
      'Exclusive, Reserved & Concurrent Powers',
      [
        '*Federalist No. 39* explained the Constitution\'s compound design as "partly national, partly federal."',
        'Enumerated and exclusive federal powers expand through implied powers under the Necessary and Proper (Elastic) Clause.',
        'The Tenth Amendment protects reserved powers—including state police powers—within a system of dual sovereignty, while Article IV governs horizontal interstate relations.',
        'Concurrent powers allow shared taxation and courts, with Article VI\'s Supremacy Clause resolving direct conflicts.',
      ],
      [
        ['federalism', 'Constitutional division of sovereignty between a central national government and subnational state governments.'],
        ['exclusive powers', 'Authorities vested solely in the national government (e.g., coining money, declaring war, making treaties) and barred to states.'],
        ['enumerated powers', 'Powers explicitly delegated to Congress in Article I, Section 8 of the Constitution.'],
        ['reserved powers', 'Powers not delegated to the federal government nor prohibited to states, retained by the states or people.'],
        ['concurrent powers', 'Authorities shared simultaneously by federal and state governments, such as taxing, borrowing, and establishing courts.'],
        ['Tenth Amendment', '1791 amendment affirming that undelegated powers remain reserved to the states respectively, or to the people.'],
        ['Supremacy Clause', 'Article VI, Clause 2 mandate that the Constitution, federal laws, and treaties supersede conflicting state laws.'],
        ['implied powers', 'Unenumerated federal authorities reasonably derived from enumerated powers to execute constitutional duties.'],
        ['Necessary and Proper (Elastic) Clause', 'Article I, Section 8, Clause 18 granting Congress power to make all laws necessary and proper for executing its enumerated powers.'],
        ['state police powers', 'Inherent reserved authority of states to legislate for public health, safety, morals, and general welfare.'],
        ['dual sovereignty', 'Doctrine recognizing federal and state governments as separate sovereigns derived from the people, permitting independent criminal prosecutions.'],
        ['*Federalist No. 39* ("partly national, partly federal")', 'Madison\'s essay demonstrating how the Constitution blends direct national authority over citizens with federal representation of states.'],
        ['Article IV (*Full Faith and Credit* / interstate relations)', 'Constitutional article requiring states to honor sister states\' public acts, records, and judicial proceedings and guarantee privileges and immunities.'],
      ],
      ['civ-g12-u2-powers-venn-diagram'],
      [
        P(
          'National Uniformity & Efficiency vs. States as "Laboratories of Democracy"',
          'Comparing Viewpoints',
          'Analyze Hamilton\'s and modern nationalists\' case for uniform national standards against Justice Brandeis\'s defense of state experimentation.'
        ),
      ],
      {
        paragraphs: [
          '## *Federalist No. 39* and Compound Sovereignty',
          'When Anti-Federalists warned that the 1787 Constitution erased state sovereignty, James Madison answered in ***Federalist No. 39*** (*"partly national, partly federal"*) that the new system blended both forms. It operated "nationally" because federal laws acted directly upon individual citizens and House seats reflected population, yet "federally" because states ratified the charter under Article VII and held equal votes in the Senate. That **federalism** created a vertical division of power alongside horizontal rules in **Article IV** (*Full Faith and Credit*, Privileges and Immunities, and interstate extradition), requiring states to respect sister states\' legal records, contracts, and court judgments rather than treating one another as foreign nations, while prohibiting states from discriminating unfairly against visiting out-of-state citizens traveling or doing business across state lines.',
          '## Enumerated, Exclusive, and Implied Federal Powers',
          'Article I, Section 8 delegates **enumerated powers** to Congress—such as coining money, raising armies, declaring war, establishing naturalization rules, and regulating interstate and foreign commerce—while Article I, Section 10 makes many of these **exclusive powers** by barring states from coining currency, imposing import tariffs, or signing treaties. Crucially, the **Necessary and Proper (Elastic) Clause** at the end of Section 8 adds **implied powers**, empowering Congress to choose practical legislative means—from chartering national banks to creating federal regulatory agencies—to carry out its enumerated duties effectively across a growing republic. Without those implied tools, national lawmakers would be unable to adapt eighteenth-century constitutional powers to modern banking, aviation, telecommunications, and interstate infrastructure.',,
          '## Tenth Amendment, Police Powers, and Dual Sovereignty',
          'To check fears of limitless centralization, the **Tenth Amendment** confirms that powers not delegated to Washington nor prohibited to the states remain **reserved powers** held by the states or the people. These encompass **state police powers**—broad authority over public health, safety, criminal law, family law, professional licensing, and local education. Because both levels draw independent legitimacy from the citizenry, the system rests on **dual sovereignty** (allowing separate state and federal prosecutions for the same conduct without violating Double Jeopardy) and **concurrent powers** such as taxing, borrowing, chartering banks, building infrastructure, and maintaining courts. Whenever a valid federal statute collides with state law, Article VI\'s **Supremacy Clause** resolves the clash in favor of federal law, as courts enforce national supremacy over conflicting local statutes and regulations.',
          '> **Competing Viewpoints.** Advocates of national uniformity argue that only federal standards can prevent states from under-protecting minority rights, ignoring interstate pollution, or engaging in destructive tax-and-regulation competition across borders—concerns that echo James Madison\'s warning against local factions in *Federalist No. 10*. Defenders of robust state autonomy counter—echoing Justice Louis Brandeis\'s 1932 dissent in *New State Ice Co. v. Liebmann*—that individual states function as "laboratories of democracy," able to test bold social, healthcare, and economic experiments without putting the entire nation at risk if a policy fails.',
          '## Dynamic Vertical and Horizontal Tensions',
          'Because Article I\'s Elastic Clause and the Tenth Amendment pull in opposite directions, intergovernmental boundaries shift across historical eras. During the nineteenth century, "dual federalism" treated national and state spheres like a layered cake with distinct duties, whereas twentieth-century crises such as the Great Depression and World War II produced "cooperative federalism," blending federal funds and state administration like a marble cake. Later decades saw cycles of "new federalism" seeking to return authority to states alongside expansive national mandates on education, healthcare, and environmental protection. From interstate marriage and driver-license recognition under Article IV to modern federal-state clashes over immigration, gun laws, public health, and environmental standards, the Constitution\'s compound design guarantees ongoing constitutional negotiation across every level of American government, courts, elections, and broader civil society.'
        ]
      }
    ),
    S(
      'Fiscal Federalism: Grants & Mandates',
      [
        'Fiscal federalism relies on federal income-tax revenue to influence state policy through grants-in-aid and conditions.',
        'Categorical grants and conditional spending impose narrow rules ("strings attached"), while block grants and revenue sharing expand state flexibility.',
        'The National Minimum Drinking Age Act of 1984 illustrated conditional highway leverage upheld in *South Dakota v. Dole* (1987).',
        'Unfunded mandates sparked state pushback, leading to statutory limits like the Unfunded Mandates Reform Act of 1995.',
      ],
      [
        ['fiscal federalism', 'Intergovernmental distribution of federal taxing, spending, grants, and mandates that shapes state and local governance.'],
        ['categorical grants', 'Federal grants-in-aid restricted to narrowly defined purposes and governed by strict statutory and administrative conditions.'],
        ['block grants', 'Consolidated federal grants provided for broad policy domains with fewer federal restrictions on state implementation.'],
        ['mandates', 'Federal statutory or regulatory requirements compelling states and localities to meet national standards.'],
        ['unfunded mandates', 'Federal legal obligations imposed on states without accompanying federal appropriations to cover implementation costs.'],
        ['conditional grants / spending', 'Use of Congress\'s Article I Spending Clause to attach policy conditions to states\' acceptance of federal funds.'],
        ['revenue sharing', '1972–1986 federal policy transferring general tax revenue to states and municipalities with virtually no conditions.'],
        ['National Minimum Drinking Age Act of 1984', 'Federal statute withholding a portion of federal highway funds from states that allowed alcohol purchases under age 21.'],
        ['"strings attached" federal leverage', 'Congressional practice of conditioning vital federal aid on state adoption of national policy benchmarks.'],
      ],
      ['civ-g12-u2-fiscal-federalism-scale'],
      [
        P(
          'Federal Leverage for Nationwide Standards vs. State Flexibility and Local Autonomy',
          'Comparing Viewpoints',
          'Analyze *South Dakota v. Dole* (1987) andSpending Clause defenses of uniform standards alongside state critiques of coercive "strings attached" grants and unfunded mandates.'
        ),
      ],
      {
        paragraphs: [
          '## The Rise of Fiscal Federalism',
          'Ratification of the 16th Amendment (1913) gave Congress a vast national income tax base, transforming **fiscal federalism** into Washington\'s most potent tool for shaping domestic policy. Even in domains traditionally governed by state police powers—such as highways, K–12 education, policing, and public health—Congress exercises **conditional grants / spending** authority under Article I, Section 8 ("general Welfare") to steer state priorities without directly usurping state legislatures or commanding state officials directly, relying on financial incentives and targeted federal funding rather than direct statutory orders.',
          '## Categorical Grants, Block Grants, and Revenue Sharing',
          'Intergovernmental transfers span a clear spectrum of federal control. At one end, **revenue sharing** (1972–1986) sent unrestricted federal tax dollars to states and cities before rising federal deficits ended the program. Today, **block grants**—expanded during the 1980s "New Federalism" and 1996 welfare reform—bundle funds for broad policy areas such as Temporary Assistance for Needy Families (TANF) or community development so governors can tailor programs locally with minimal federal micromanagement. Most federal aid, however, flows through **categorical grants** (such as Medicaid, highway construction, and Title I education funds), which restrict spending to specific categories and often require matching state funds, detailed reporting, and federal compliance audits.',
          '## *"Strings Attached"* Leverage and the 1984 Drinking Age Act',
          'Congress routinely pairs categorical aid with ***"strings attached"* federal leverage** to achieve national goals without passing direct mandates. A classic example is the **National Minimum Drinking Age Act of 1984**, which directed the Transportation Secretary to withhold 5 percent (later 10 percent) of federal highway funds from any state permitting alcohol sales below age 21. In *South Dakota v. Dole* (1987), Chief Justice William Rehnquist upheld the law for a 7–2 Court, ruling that Congress may attach spending conditions that serve the general welfare, state the terms unambiguously, relate closely to the federal highway program, and avoid crossing from "encouragement" into unconstitutional "coercion" over state legislatures.',
          '## Mandates and the Unfunded Mandates Backlash',
          'Separate from voluntary grants, Congress also enacts **mandates**—binding national directives under civil rights, environmental, and disability laws such as the Clean Air Act, Voting Rights Act, or the Americans with Disabilities Act. When federal statutes compel costly local compliance without supplying funds, state officials denounce them as **unfunded mandates** that crowd out local priorities. Bipartisan frustration led to the Unfunded Mandates Reform Act of 1995, while later rulings like *NFIB v. Sebelius* (2012) held that threatening to strip *all* existing Medicaid funding from states that declined expansion crossed the line into unconstitutional coercion rather than lawful persuasion.',
          '> **Competing Viewpoints.** Supporters of conditional spending and mandates argue that national standards guarantee equitable civil rights, highway safety, and clean air across state lines while ensuring federal tax dollars achieve measurable outcomes for taxpayers nationwide. Governors and state legislators counter that *strings attached* aid and unfunded mandates distort state budgets, erode local democratic accountability, and let members of Congress claim policy credit while shifting administrative costs onto state taxpayers.',
          '## Fiscal Power in Modern Governance',
          'Because federal aid accounts for roughly a third of state budgets, the tension between categorical conditions and block-grant flexibility shapes nearly every major domestic debate. When Congress funds Medicaid, highway repairs, disaster relief, or K–12 schools, governors and state legislatures must weigh the fiscal benefits of federal revenue against the administrative rules and matching requirements attached to those dollars. Even when states resist federal priorities in court, losing critical grants can threaten essential public services and force painful tax hikes or program cuts. Understanding that fiscal leverage explains how national policy often advances across all fifty states even when direct constitutional authority is hotly contested in Congress and the courts.'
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
      'Fourteenth Amendment',
      'competing readings of Commerce & Necessary and Proper Clauses',
      'concurrent powers slowing national policy',
      'multiple access points',
    ],
    timelineOrder: [
      '*McCulloch v. Maryland* upholds the national bank under implied powers and federal supremacy (1819)',
      'Fourteenth Amendment extends due process and equal protection limits to state governments (1868)',
      'New Deal and Civil Rights rulings expand Commerce Clause reach over the national economy (1937–1964)',
      '*United States v. Lopez* strikes down the Gun-Free School Zones Act, reviving Commerce Clause limits (1995)',
      '*NFIB v. Sebelius* and post-2000 federalism cases test limits on Spending and Commerce powers (2012–present)',
    ],
    visualAnalysis: [
      'Analyze the Supreme Court & Federal–State Balance graphic (civ-g12-u2-scotus-balance-chart): explain how *McCulloch v. Maryland* (1819) and *United States v. Lopez* (1995) represent opposing poles in interpreting Congress\'s Article I authority.',
      'Connect the Powers Venn diagram (civ-g12-u2-powers-venn-diagram) to *United States v. Lopez*: why did the Court warn that an unlimited Commerce Clause would erase the distinction between enumerated national powers and reserved state police powers?',
    ],
    sourceAnalysis: [
      'Compare Chief Justice John Marshall\'s reasoning in *McCulloch v. Maryland* (1819) with Chief Justice William Rehnquist\'s majority opinion in *United States v. Lopez* (1995) on the scope of congressional power.',
      'Evaluate how *Federalist No. 39* and the Fourteenth Amendment together explain both the persistence of state autonomy and the expansion of national civil rights enforcement.',
    ],
    checkUnderstanding: [
      'How did *McCulloch v. Maryland* (1819) combine the Necessary and Proper Clause and the Supremacy Clause to defeat Maryland\'s bank tax?',
      'In what ways did the Fourteenth Amendment and twentieth-century Commerce Clause decisions alter the balance between national and state authority?',
      'How did *United States v. Lopez* (1995) distinguish economic activity from non-economic criminal conduct under competing readings of the Commerce and Necessary and Proper Clauses?',
      'How do concurrent powers slowing national policy and multiple access points simultaneously frustrate and empower citizens in modern policymaking?',
    ],
    discussion: [
      'Evaluate whether the Supreme Court\'s post-1995 "New Federalism" decisions (*Lopez*, *Printz v. U.S.*) represent a faithful return to Tenth Amendment limits or an obstacle to addressing nationwide problems.',
      'When states use concurrent powers or legal challenges to resist federal immigration, climate, or public-health policies, does that friction protect democratic consent or undermine national governance?',
    ],
    writingPrompt: 'AP-Style Argument Essay: Evaluate the extent to which Supreme Court interpretations of the Necessary and Proper Clause, the Commerce Clause, and the Fourteenth Amendment have shifted the balance of power toward the federal government since 1789. Use *McCulloch v. Maryland* (1819), *United States v. Lopez* (1995), and at least one other constitutional provision or ruling as evidence.',
  }),
  [
    S(
      '*McCulloch*, *Lopez* & Policy Today',
      [
        '*McCulloch v. Maryland* (1819) established broad implied powers and barred state taxation of federal institutions.',
        'The Fourteenth Amendment and twentieth-century Commerce Clause rulings expanded federal oversight of state laws and the economy.',
        '*United States v. Lopez* (1995) marked a shift toward limits on Congress based on competing readings of the Commerce and Necessary and Proper Clauses.',
        'Concurrent powers slowing national policy and multiple access points shape modern intergovernmental conflict and citizen advocacy.',
      ],
      [
        ['Commerce Clause', 'Article I, Section 8, Clause 3 granting Congress power to regulate foreign, interstate, and tribal commerce.'],
        ['*McCulloch v. Maryland* (1819)', 'Marshall Court landmark upholding Congress\'s implied power to charter a bank and voiding Maryland\'s tax under the Supremacy Clause.'],
        ['*United States v. Lopez* (1995)', 'Rehnquist Court ruling invalidating the Gun-Free School Zones Act as an unconstitutional stretch of the Commerce Clause.'],
        ['multiple access points', 'Opportunities across federal, state, and local institutions for citizens and interest groups to advance or block policies.'],
        ['Fourteenth Amendment', '1868 amendment barring states from abridging privileges or immunities, due process, or equal protection, transforming federal-state rights enforcement.'],
        ['expansion vs. limits on Congress', 'Recurring constitutional tension over how far Article I powers reach before intruding on Tenth Amendment state sovereignty.'],
        ['competing readings of Commerce & Necessary and Proper Clauses', 'Debate between broad construction (allowing regulation of any activity linked to national markets) and narrow textual limits.'],
        ['concurrent powers slowing national policy', 'Dynamic in which overlapping state and federal authority produces legal challenges, uneven enforcement, and policy delays.'],
      ],
      ['civ-g12-u2-scotus-balance-chart'],
      [
        P(
          '*McCulloch v. Maryland* (1819) vs. *United States v. Lopez* (1995)',
          'Comparing Viewpoints',
          'Contrast Marshall\'s expansive "Let the end be legitimate" formula with Rehnquist\'s warning that stretching commerce threatens the Constitution\'s enumerated-powers design.'
        ),
      ],
      {
        paragraphs: [
          '## *McCulloch v. Maryland* and Implied National Power',
          'Because constitutional clauses rarely draw bright lines, the Supreme Court serves as the final referee of federalism. In ***McCulloch v. Maryland*** (1819), Maryland taxed the Baltimore branch of the Second Bank of the United States, arguing that chartering banks was absent from Article I. Chief Justice John Marshall rejected that strict reading, holding that the Necessary and Proper Clause grants broad **implied powers**: "Let the end be legitimate, let it be within the scope of the constitution, and all means which are appropriate... are constitutional." Because Article VI\'s Supremacy Clause protects federal institutions—and "the power to tax involves the power to destroy"—the Court voided Maryland\'s discriminatory state tax.',
          '## The Fourteenth Amendment and Commerce Clause Expansion',
          'Federal authority expanded dramatically after the Civil War and during the twentieth century. The **Fourteenth Amendment** (1868) barred states from denying due process or equal protection and empowered Congress to enforce those guarantees—eventually enabling federal courts to incorporate most of the Bill of Rights against state governments and strike down discriminatory state laws. Later, during the New Deal and civil rights eras, the Court read the **Commerce Clause** broadly in *Wickard v. Filburn* (1942) and *Heart of Atlanta Motel v. United States* (1964), upholding federal regulation of agriculture, labor, and public accommodations and fueling debate over the **expansion vs. limits on Congress**.',
          '## *United States v. Lopez* and Competing Clause Readings',
          'For nearly sixty years, the Court invalidated no federal statute under the Commerce Clause—until ***United States v. Lopez*** (1995). Striking down the Gun-Free School Zones Act of 1990, Chief Justice William Rehnquist held that carrying a firearm near a school was not an economic activity substantially affecting interstate commerce. The 5–4 decision highlighted **competing readings of Commerce & Necessary and Proper Clauses**: the majority warned that an unlimited commerce power would obliterate reserved state police powers and turn Congress into a general national legislature, while Justice Stephen Breyer\'s dissent argued that gun violence in schools clearly harms local education and long-term national economic productivity across state lines.',
          '## Concurrent Powers and Multiple Access Points in Action',
          'In modern governance, overlapping authority cuts both ways across the American political system. On one hand, **concurrent powers slowing national policy** appear when state attorneys general sue to block federal immigration, environmental, or public-health rules, or when states legalize marijuana despite federal prohibition—creating uneven nationwide enforcement, jurisdictional disputes, and protracted litigation. On the other hand, federalism provides **multiple access points** for democratic participation: advocates unable to pass minimum-wage, voting, or climate laws in Congress can still win reforms through state legislatures, governors, state supreme courts, and ballot initiatives, allowing regional coalitions to reshape national debates.',
          '> **Competing Viewpoints.** Defenders of broad national authority contend that complex twenty-first-century challenges—from interstate supply chains and cybersecurity to civil rights and public health—require decisive federal action unconstrained by formalistic commerce boundaries. Proponents of judicial limits under *Lopez* and the Tenth Amendment counter that preserving independent state authority protects regional self-rule, prevents one-size-fits-all mandates, and keeps government closer to the voters who must live with policy outcomes.',
          '## Federalism as a Continuous Constitutional Dialogue',
          'From *McCulloch*\'s defense of implied powers to *Lopez*\'s revival of enumerated limits and post-2000 disputes over the Spending Clause, the Commerce Clause, and the Fourteenth Amendment, the Supreme Court continually recalibrates American federalism. In cases ranging from *Printz v. United States* (1997), which barred Congress from commandeering local sheriffs to run federal background checks, to *NFIB v. Sebelius* (2012), each shift in judicial doctrine reshapes how Congress legislates, how states experiment with policy, and where citizens direct their political energy. That shifting constitutional balance ensures that neither Washington nor the states ever holds a permanent monopoly on public policy or democratic governance.'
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
