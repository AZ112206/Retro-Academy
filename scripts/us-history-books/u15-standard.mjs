// u15-standard.mjs — Unit 15: Contemporary America (2008 – 2027) [Standard Track]
import { S, C, R, P } from './authoring.mjs';

const ch43 = C(
  'The Obama Era, Recovery & Polarization (2008 – 2016)',
  'How did the Obama administration respond to the 2008 Great Recession—and how did social media and ideological shifts deepen political polarization?',
  R({
    vocabCheck: [
      'Barack Obama',
      'Affordable Care Act (ACA / Obamacare)',
      'Tea Party movement',
      'Obergefell v. Hodges (2015)',
      'DACA',
      'Black Lives Matter (origins)',
    ],
    checkUnderstanding: [
      'How did the 2009 stimulus package and the Dodd–Frank Act respond to the Great Recession and the 2008 financial crisis?',
      'Why did the Affordable Care Act spark both praise from supporters and strong opposition from the Tea Party movement?',
      'How did smartphones, social media, and landmark court rulings reshape American society and political debate between 2008 and 2016?',
    ],
    discussion: [
      'Why do some historians view the Obama era as a period of major social and economic recovery, while others emphasize the deepening of partisan gridlock?',
    ],
  }),
  [
    S(
      'The 2008 Election, Recession Recovery & the ACA',
      [
        'In the Election of 2008, Democrat Barack Obama defeated Republican John McCain amid the worst economic downturn since the Great Depression, becoming the first African American president in U.S. history.',
        'To stabilize the economy, Congress passed the American Recovery and Reinvestment Act (a roughly \$787 billion stimulus of tax cuts, state aid, and infrastructure spending) and the Dodd–Frank Act (2010) to regulate major banks and protect consumers.',
        'Obama\'s signature domestic law, the Affordable Care Act (ACA, or Obamacare, 2010), expanded health insurance to millions through state marketplaces, Medicaid expansion, and protections for preexisting conditions, while conservatives and the grassroots Tea Party movement criticized its individual mandate, federal spending, and regulatory reach.',
        'In foreign policy, U.S. special forces killed al-Qaeda leader Osama bin Laden in Pakistan in May 2011, even as partisan divisions in Washington grew sharper after Republicans won control of the House in 2010.',
      ],
      [
        ['Barack Obama', '44th U.S. president (2009–2017) and first African American president, elected during the 2008 financial crisis.'],
        ['Election of 2008', 'Presidential election in which Barack Obama defeated John McCain amid the Great Recession and war fatigue.'],
        ['American Recovery and Reinvestment Act (stimulus)', '2009 federal stimulus package designed to create jobs, support state budgets, and end the Great Recession.'],
        ['Affordable Care Act (ACA / Obamacare)', '2010 health care reform law that expanded insurance coverage and barred insurers from denying preexisting conditions.'],
        ['Tea Party movement', 'Conservative grassroots movement formed in 2009 opposing federal stimulus spending, higher taxes, and the ACA.'],
        ['Dodd–Frank Act', '2010 financial reform law increasing oversight of banks and creating the Consumer Financial Protection Bureau.'],
        ['Osama bin Laden raid (2011)', 'May 2011 U.S. Navy SEAL operation in Abbottabad, Pakistan, that killed the al-Qaeda leader responsible for 9/11.'],
      ],
      ['hist-g11-u15-2008-recovery-chart'],
      [
        P(
          'Barack Obama on the Affordable Care Act vs. Tea Party Critique (2010)',
          'Comparing Viewpoints',
          'Compare Obama\'s argument that health care reform secures economic stability with Tea Party warnings about federal overreach and rising national debt.'
        ),
      ]
    ),
    S(
      'Social Media, Rights & Cultural Shifts',
      [
        'The rapid spread of smartphones and social media platforms transformed how Americans communicated, consumed news, and organized political movements—accelerating grassroots activism while also sorting users into partisan echo chambers.',
        'Following the 2013 acquittal in the killing of Trayvon Martin and the 2014 police killing of Michael Brown in Ferguson, Missouri, activists launched the Black Lives Matter movement to protest racial disparities in policing and criminal justice.',
        'In 2015, the Supreme Court ruled in Obergefell v. Hodges that same-sex couples have a constitutional right to marry nationwide, marking a major milestone in the LGBTQ+ rights movement.',
        'On immigration and climate, President Obama created DACA (Deferred Action for Childhood Arrivals, 2012) to shield undocumented youth from deportation and joined the 2015 Paris Climate Agreement—moves that supporters praised as humane and urgent, while critics argued they bypassed Congress or burdened U.S. energy industries.',
      ],
      [
        ['smartphones & social media', 'Mobile internet and digital platforms that reshaped news, commerce, and political mobilization in the 2010s.'],
        ['Black Lives Matter (origins)', 'Grassroots movement begun in 2013–2014 protesting police brutality and racial inequality in the justice system.'],
        ['Obergefell v. Hodges (2015)', 'Supreme Court ruling that legalized same-sex marriage across all 50 states under the 14th Amendment.'],
        ['Paris Climate Agreement', '2015 international accord aimed at limiting global carbon emissions and slowing climate change.'],
        ['DACA', '2012 executive program granting temporary deportation relief and work permits to undocumented immigrants brought as children.'],
        ['rising political polarization', 'Growing ideological and cultural divide between Republican and Democratic voters and media ecosystems.'],
      ],
      ['hist-g11-u15-polarization-chart'],
      [
        P(
          'Obergefell v. Hodges Majority Opinion vs. Dissent (2015)',
          'Comparing Viewpoints',
          'Contrast Justice Anthony Kennedy\'s majority opinion grounding marriage equality in 14th Amendment liberty with dissents arguing the issue belonged to state voters and legislatures.'
        ),
      ]
    ),
  ]
);

const ch44 = C(
  'Populism, the MAGA Movement & COVID-19 (2016 – 2021)',
  'How did the MAGA movement and youth conservative organizing reshape the Republican Party—and how did the COVID-19 pandemic and 2020 election test U.S. institutions?',
  R({
    vocabCheck: [
      'MAGA ("Make America Great Again") movement',
      'Turning Point USA (TPUSA)',
      'Charlie Kirk',
      '"America First"',
      'COVID-19 pandemic',
      'Operation Warp Speed (vaccines)',
      'January 6, 2021 Capitol attack',
    ],
    checkUnderstanding: [
      'What economic and cultural concerns fueled the rise of Donald Trump and the MAGA movement in the 2016 election?',
      'How did Turning Point USA and Charlie Kirk expand conservative organizing among younger voters and on college campuses?',
      'How did the COVID-19 pandemic disrupt daily life, spark debate over lockdowns versus reopening, and intersect with the 2020 election?',
    ],
    discussion: [
      'Why did debates over tariffs, border security, and pandemic restrictions become central dividing lines in American politics between 2016 and 2021?',
    ],
  }),
  [
    S(
      'The MAGA Movement & Trump\'s First Term (2016–2020)',
      [
        'In the Election of 2016, businessman Donald Trump won the presidency with his MAGA ("Make America Great Again") movement, appealing to voters frustrated by manufacturing job losses, immigration levels, and Washington political elites.',
        'Within the broader MAGA coalition, youth-organizing groups such as Turning Point USA (TPUSA), founded by Charlie Kirk, mobilized conservative students on college campuses and through online media to challenge progressive campus culture and promote free-market and "America First" ideas.',
        'Trump\'s first term featured the Tax Cuts and Jobs Act (2017), higher tariffs and trade disputes with China, tighter border enforcement, and the appointment of three conservative Supreme Court justices (Neil Gorsuch, Brett Kavanaugh, and Amy Coney Barrett).',
        'Supporters praised deregulation, judicial appointments, and economic growth prior to 2020, while critics opposed his rhetoric, immigration policies, and challenges to institutional norms; the House impeached Trump twice (2019 and 2021), and the Senate acquitted him both times.',
      ],
      [
        ['Donald Trump', '45th (2017–2021) and 47th (2025–present) U.S. president whose populist campaign reshaped the Republican Party.'],
        ['Election of 2016', 'Presidential race in which Donald Trump defeated Hillary Clinton by winning key Rust Belt battleground states.'],
        ['MAGA ("Make America Great Again") movement', 'Populist conservative movement emphasizing economic nationalism, border security, and skepticism of political elites.'],
        ['Turning Point USA (TPUSA)', 'Conservative student and youth-organizing group founded in 2012 that became a major mobilizing force in the MAGA movement.'],
        ['Charlie Kirk', 'Founder of Turning Point USA and prominent conservative media figure known for campus debates and youth voter outreach.'],
        ['"America First"', 'Foreign and trade policy approach prioritizing U.S. domestic manufacturing, bilateral deals, and reduced foreign commitments.'],
        ['Tax Cuts and Jobs Act (2017)', 'Major federal tax overhaul that lowered corporate and individual tax rates.'],
        ['tariffs & trade wars', 'Taxes on imported goods used by the Trump administration to pressure trading partners like China and protect U.S. industries.'],
        ['border & immigration debates', 'Ongoing national disputes over border barriers, asylum rules, and pathways to legal status.'],
        ['Supreme Court shifts', 'Appointment of three conservative justices during Trump\'s first term that created a 6–3 conservative Court majority.'],
        ['first & second impeachments', 'House impeachments of Donald Trump over Ukraine pressure (2019) and the events of January 6 (2021), both ending in Senate acquittal.'],
      ],
      [],
      [
        P(
          '"America First" Trade & Border Policy vs. Institutionalist Critique (2017–2019)',
          'Comparing Viewpoints',
          'Compare supporters\' case that tariffs and strict border rules protect American workers with critics\' warnings about higher consumer prices and strained alliances.'
        ),
      ]
    ),
    S(
      'The COVID-19 Pandemic, 2020 Election & January 6',
      [
        'In early 2020, the COVID-19 pandemic triggered nationwide lockdowns, school closures, remote work, and over a million U.S. deaths over the following years, prompting the bipartisan CARES Act relief package and Operation Warp Speed, which funded rapid vaccine development.',
        'Public debate split sharply between officials prioritizing mask mandates and closures to slow the virus and critics warning that prolonged restrictions harmed small businesses, students\' learning, and individual liberties.',
        'In summer 2020, the murder of George Floyd in Minneapolis sparked massive nationwide racial justice protests alongside localized unrest and intense debate over policing.',
        'Democrat Joe Biden won the Election of 2020 amid expanded mail-in voting; after weeks of disputed fraud claims rejected by courts, a mob of Trump supporters attacked the U.S. Capitol on January 6, 2021, temporarily halting the certification of electoral votes before Congress reconvened to affirm Biden\'s victory.',
      ],
      [
        ['COVID-19 pandemic', 'Global coronavirus outbreak beginning in 2020 that caused major loss of life, economic disruption, and social change.'],
        ['lockdowns & remote work/school', '2020 public health measures that closed workplaces and classrooms and accelerated digital work and learning.'],
        ['Operation Warp Speed (vaccines)', 'Public-private federal initiative launched in 2020 that produced COVID-19 vaccines in record time.'],
        ['CARES Act', '2020 bipartisan \$2.2 trillion relief law providing stimulus checks, small-business loans, and expanded unemployment aid.'],
        ['2020 racial justice protests', 'Nationwide demonstrations following the murder of George Floyd calling for police accountability and civil rights reform.'],
        ['Election of 2020', 'High-turnout presidential election won by Joe Biden over Donald Trump amid the COVID-19 pandemic.'],
        ['January 6, 2021 Capitol attack', 'Violent breach of the U.S. Capitol by protesters seeking to stop congressional certification of the 2020 election results.'],
      ],
      ['hist-g11-u15-contemporary-debates-matrix'],
      [
        P(
          'Pandemic Public Health Restrictions vs. Reopening Arguments (2020)',
          'Comparing Viewpoints',
          'Evaluate public health warnings about hospital capacity alongside small-business and parent arguments for keeping schools and economies open.'
        ),
      ]
    ),
  ]
);

const ch45 = C(
  'The Biden Era, the AI Age, Global Flashpoints & America at 250 (2021 – 2027)',
  'How have inflation, Supreme Court rulings, the generative AI boom, tech-sector governance, global conflicts, and the 2026 midterm elections shaped contemporary America entering 2027?',
  R({
    vocabCheck: [
      'Joe Biden',
      'Dobbs v. Jackson (2022)',
      'generative AI boom',
      'DOGE (Department of Government Efficiency)',
      '2026 U.S.–Iran conflict',
      '2026 Midterm "Blue Wave"',
    ],
    checkUnderstanding: [
      'What major domestic laws did the Biden administration pass, and why did post-COVID inflation become a top concern for voters?',
      'How did the generative AI boom, Elon Musk\'s role in DOGE, and the events of 2025–2026 reshape debates over technology and government?',
      'What led to the November 2026 midterm shift, and how does divided government shape U.S. politics entering 2027?',
    ],
    discussion: [
      'As the United States marked its 250th anniversary in 2026, what do recent debates over AI, affordability, political violence, and foreign intervention reveal about the nation\'s future?',
    ],
  }),
  [
    S(
      'The Biden Administration, Inflation & Global Tensions',
      [
        'Taking office in 2021, President Joe Biden signed the American Rescue Plan, the Bipartisan Infrastructure Law, and the CHIPS Act to rebuild roads, expand broadband, and bring semiconductor manufacturing back to the United States.',
        'At the same time, supply-chain bottlenecks, energy shocks, and heavy federal spending contributed to the highest post-COVID inflation in four decades, squeezing household budgets even as unemployment stayed low.',
        'Abroad, the chaotic August 2021 U.S. withdrawal from Afghanistan ended America\'s longest war, while Russia\'s 2022 invasion of Ukraine and widening Middle East conflict beginning in 2023 sparked fierce debates over U.S. military aid and global commitments.',
        'At home, the Supreme Court\'s 2022 ruling in Dobbs v. Jackson Women\'s Health Organization overturned Roe v. Wade, ending the federal constitutional right to abortion and leaving abortion laws to individual states.',
      ],
      [
        ['Joe Biden', '46th U.S. president (2021–2025) who passed major infrastructure and clean-energy bills while confronting inflation and global crises.'],
        ['American Rescue Plan', '2021 \$1.9 trillion COVID-19 relief package funding stimulus checks, vaccine distribution, and child tax credits.'],
        ['Bipartisan Infrastructure Law', '2021 federal investment in highways, bridges, rail, water systems, and high-speed internet.'],
        ['CHIPS Act', '2022 law providing federal incentives to expand U.S. domestic semiconductor and computer-chip manufacturing.'],
        ['post-COVID inflation', 'Sharp rise in consumer prices for groceries, housing, and energy from 2021 to 2023 that weighed heavily on voters.'],
        ['Afghanistan withdrawal (2021)', 'Final pullout of U.S. forces in August 2021 as the Taliban retook Kabul, ending a 20-year war.'],
        ['Dobbs v. Jackson (2022)', 'Supreme Court decision overturning Roe v. Wade and returning authority over abortion regulation to the states.'],
      ],
      [],
      [
        P(
          'Dobbs v. Jackson Majority Ruling vs. Dissenting Opinion (2022)',
          'Comparing Viewpoints',
          'Compare the majority\'s view that the Constitution leaves abortion law to elected state officials with the dissent\'s warning that overturning precedent strips away long-standing personal liberty.'
        ),
      ]
    ),
    S(
      'The AI Boom, Tech Politics, Global Conflicts & America at 250 (2024–2027)',
      [
        'Beginning in 2023–2024, the generative AI boom transformed schools, workplaces, and media—raising hopes for scientific breakthroughs alongside fears of job automation, energy strain, and social media disinformation.',
        'In the Election of 2024, voters focused on inflation and border security returned Donald Trump to the White House as the 47th president; tech billionaire Elon Musk became a major campaign donor and led the Department of Government Efficiency (DOGE), where supporters praised efforts to cut bureaucracy while critics raised alarms over data security, oversight, and disputed savings.',
        'Political violence and security failures shaped the 2024–2026 landscape: Donald Trump survived two 2024 assassination attempts—a July 13, 2024 rally shooting in Butler, Pennsylvania (which grazed his ear, killed one attendee, and injured two) and a September 15, 2024 thwarted attempt at Trump International Golf Club in West Palm Beach, Florida—prompting Secret Service Director Kimberly Cheatle\'s resignation and a bipartisan congressional review, before the September 10, 2025 assassination of TPUSA founder Charlie Kirk in Orem, Utah (which drew international condemnation and a massive Arizona memorial amid partisan debate). On April 25, 2026, the White House Correspondents\' Dinner at the Washington Hilton—Trump\'s first attendance as president—was evacuated after an armed suspect opened fire in the lobby outside the ballroom before being arrested and charged with attempted assassination; rescheduled to July 24, 2026 at the Waldorf Astoria with tighter security, the incident underscored both rising political violence and debates over press freedom and media access alongside the July 2026 passing of South Carolina Senator Lindsey Graham at age 71.',
        'At the same time, 2025–2026 brought sharp debates over free speech and press freedom: supporters praised President Trump\'s January 2025 Executive Order 14149 barring federal agencies from pressuring social media companies to censor protected speech, while First Amendment scholars and critics raised alarms over threats to revoke ABC and NBC broadcast licenses, FCC Chair Brendan Carr\'s inquiries into critical coverage, defamation lawsuits against news outlets, and a 2025 law rescinding $1.1 billion from the Corporation for Public Broadcasting (affecting NPR and PBS).',
        'Overseas, U.S. forces captured Venezuelan leader Nicolás Maduro on January 3, 2026 (backing an interim government under Delcy Rodríguez alongside oil talks and protests for free elections while Cuba policy drew renewed attention), and U.S.–Israeli strikes against Iran in February 2026 escalated after a collapsed June ceasefire into a U.S. naval blockade and renewed strikes entering 2027.',
        'Amid America\'s 250th anniversary in 2026, voter frustration over cost of living and governance fueled a November 2026 Midterm "Blue Wave" that gave Democrats majorities in both the House and Senate—including flips in Texas, Kansas, and South Carolina—creating divided government with President Trump entering 2027.',
      ],
      [
        ['generative AI boom', 'Rapid rise of artificial intelligence tools capable of creating text, code, images, and video, reshaping work and education.'],
        ['automation & workforce shifts', 'Ongoing replacement or restructuring of white-collar and service jobs by AI and robotics.'],
        ['social media & disinformation', 'Spread of false or misleading claims—increasingly amplified by algorithms and AI—across digital platforms.'],
        ['Election of 2024', 'Presidential election in which Donald Trump defeated Vice President Kamala Harris and Republicans won Congress.'],
        ['Trump\'s return (47th president)', 'Donald Trump\'s second non-consecutive presidency beginning in January 2025.'],
        ['Elon Musk', 'Tech entrepreneur and billionaire who heavily funded the 2024 campaign and led the DOGE cost-cutting effort.'],
        ['DOGE (Department of Government Efficiency)', 'Advisory initiative aimed at cutting federal agencies, contracts, and spending, sparking debate over oversight and data access.'],
        ['2024 Trump assassination attempts (Butler, PA & West Palm Beach, FL)', 'Two 2024 attempts on Donald Trump\'s life—a July 13 rally shooting in Butler, PA, and a Sept. 15 thwarted plot in West Palm Beach, FL—that prompted Secret Service leadership changes and bipartisan review.'],
        ['2026 White House Correspondents\' Dinner shooting (April 2026)', 'April 25, 2026 lobby shooting at the Washington Hilton during President Trump\'s first WHCD attendance; the suspect was arrested for attempted assassination and the dinner was rescheduled to July 24 with heightened security.'],
        ['Executive Order 14149 (anti-censorship order, 2025)', 'January 2025 order barring federal agencies from pressuring social media platforms to suppress protected speech.'],
        ['FCC broadcast-license debates', '2025–2026 disputes over threats to revoke network broadcast licenses and FCC Chair Brendan Carr\'s inquiries into critical news coverage.'],
        ['public media defunding (CPB / NPR / PBS)', '2025 federal law rescinding $1.1 billion in funding for the Corporation for Public Broadcasting, impacting NPR and PBS stations.'],
        ['assassination of Charlie Kirk (Sept. 2025)', 'Fatal shooting of TPUSA founder Charlie Kirk in Utah on Sept. 10, 2025, underscoring rising fears of political violence.'],
        ['passing of Sen. Lindsey Graham (July 2026)', 'Death of longtime South Carolina Republican senator Lindsey Graham at age 71, symbolizing a generational shift in the GOP.'],
        ['2026 U.S.–Iran conflict', 'Escalating military conflict beginning with Feb. 2026 U.S.–Israeli strikes on Iran, a collapsed June ceasefire, and a naval blockade.'],
        ['removal of Nicolás Maduro (Jan. 2026)', 'Jan. 3, 2026 U.S. operation capturing Venezuelan President Nicolás Maduro and installing a U.S.-backed interim government.'],
        ['America\'s 250th anniversary (2026)', 'Semiquincentennial celebration marking 250 years since the 1776 Declaration of Independence.'],
        ['2026 Midterm "Blue Wave"', 'November 2026 elections in which Democrats won both the U.S. House and Senate, driven largely by affordability concerns.'],
        ['divided government (2027)', 'Political balance entering 2027 with a Republican president facing a Democratic-controlled Congress.'],
      ],
      ['hist-g11-u15-tech-shift-matrix'],
      [
        P(
          'DOGE Efficiency & "Peace Through Strength" vs. Oversight & Diplomacy Critics (2025–2027)',
          'Comparing Viewpoints',
          'Weigh supporters\' arguments for cutting federal bureaucracy and projecting military strength in Iran and Venezuela against critics\' warnings about data privacy, war powers, and regional escalation.'
        ),
      ]
    ),
  ]
);

export default {
  id: 'u15',
  number: 15,
  title: 'Contemporary America',
  period: '2008 – 2027',
  chapters: [ch43, ch44, ch45],
};
