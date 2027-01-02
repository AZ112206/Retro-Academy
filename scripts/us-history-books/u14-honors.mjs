// u14-honors.mjs — Grade 11 U.S. History [Honors], Unit 14
// Unit 14: The 1990s & Early 2000s (1992 – 2008)
// 2 chapters (Ch. 41–42), 4 sections. Causation, WMD/surveillance/deregulation debates, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 14: The 1990s & Early 2000s',
  summary:
    'An investigation of 1992–2008: how Bill Clinton\'s "New Democrat" agenda, NAFTA, Glass–Steagall repeal, and the dot-com boom reshaped globalization amid the 1994 Republican Revolution, impeachment, and Bush v. Gore; how 9/11, the Bush Doctrine, Afghanistan, and the Iraq WMD controversy transformed U.S. foreign policy; and how the Patriot Act, Hurricane Katrina, and subprime mortgage collapse led into the 2008 Election.',
  chapters: [
    C(
      'The 1990s — Globalization, Tech Boom & Polarization (1992 – 2000)',
      'How did Bill Clinton\'s "New Democrat" policies, NAFTA, and the internet revolution reshape the U.S. economy—while deepening partisan divides?',
      R({
        vocabCheck: [
          '"New Democrat" & Election of 1992 (Ross Perot)',
          'NAFTA (1993) & outsourcing & Rust Belt',
          'World Trade Organization (WTO) & China WTO entry (PNTR)',
          'Glass–Steagall repeal (Gramm–Leach–Bliley)',
          'internet / dot-com boom & budget surplus',
          'welfare reform (1996)',
          'Republican Revolution (1994) (Newt Gingrich & Contract with America)',
          'Clinton impeachment (1998) & Oklahoma City bombing (1995)',
          'Bosnia / NATO intervention vs. Rwanda genocide (non-intervention)',
          'Bush v. Gore (2000) & Florida recount'
        ],
        timelineOrder: [
          '1992–1993: "New Democrat" Bill Clinton wins the Election of 1992 over George H.W. Bush and Ross Perot, then signs NAFTA (1993).',
          '1994–1995: Newt Gingrich\'s Republican Revolution (1994) (Contract with America) clashes with Clinton; Oklahoma City bombing (1995) and Bosnia / NATO intervention unfold after Rwanda genocide (non-intervention).',
          '1996–1998: Welfare reform (1996) and the internet / dot-com boom help produce a budget surplus alongside the 1998 Clinton impeachment (1998).',
          '1999–2000: Glass–Steagall repeal (Gramm–Leach–Bliley) passes as China WTO entry (PNTR) advances.',
          '2000 (Nov.–Dec.): Razor-thin Florida recount ends with the 5–4 Bush v. Gore (2000) ruling.'
        ],
        visualAnalysis: [
          'Examine the Dot-Com Boom vs. 2008 Crash Chart (hist-g11-u14-tech-boom-chart), NAFTA Trade Diagram (hist-g11-u14-nafta-trade-diagram), and 2000 Election Map (hist-g11-u14-2000-election-map): How did 1990s globalization and deregulation set up both budget surpluses and later Rust Belt and financial vulnerabilities?'
        ],
        checkUnderstanding: [
          'How did "New Democrat" Bill Clinton, Ross Perot, NAFTA (1993), China WTO entry (PNTR), and Glass–Steagall repeal (Gramm–Leach–Bliley) reshape trade, banking, and Rust Belt manufacturing?',
          'Why did Newt Gingrich\'s Republican Revolution (1994) and Contract with America produce government shutdowns, welfare reform (1996), and the Clinton impeachment (1998)?',
          'Compare U.S. foreign intervention in the Bosnia / NATO intervention with the Rwanda genocide (non-intervention), and explain Don\'t Ask, Don\'t Tell at home.',
          'Why did the Florida recount and Bush v. Gore (2000) deepen partisan polarization?'
        ],
        discussion: [
          'Evaluate NAFTA (1993) and China WTO entry (PNTR): Did 1990s trade agreements create net national prosperity, or did outsourcing & Rust Belt job losses outweigh consumer gains?',
          'Why did the U.S. intervene with NATO in Bosnia (1995) yet fail to intervene during the 1994 Rwanda genocide?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the economic benefits of 1990s globalization (NAFTA, WTO, the dot-com boom, and budget surpluses) with its costs (outsourcing, Rust Belt job loss, and financial deregulation under Glass–Steagall repeal).'
      }),
      [
        S(
          'Clinton, NAFTA & the Dot-Com Boom',
          [
            'Campaigning as a centrist "New Democrat" in the Election of 1992 against George H.W. Bush and populist Ross Perot, Bill Clinton won and signed NAFTA (1993), backed the World Trade Organization (WTO), and later supported China WTO entry (PNTR).',
            'The internet / dot-com boom and bipartisan restraint turned deficits into a historic budget surplus while Clinton signed 1996 welfare reform (1996).',
            'Yet trade deals accelerated outsourcing & Rust Belt factory closures, hurting union towns even as tech hubs prospered.',
            'In 1999, Clinton also signed the Glass–Steagall repeal (Gramm–Leach–Bliley), allowing commercial and investment banks to merge—a deregulatory shift later linked to the 2008 crash.'
          ],
          [
            ['Bill Clinton', '42nd President whose centrist "New Democrat" policies navigated 1990s globalization and polarized politics.'],
            ['Election of 1992', 'Three-way 1992 race won by Clinton with 43% of the popular vote as Ross Perot drew 19%.'],
            ['NAFTA (1993)', '1993 trade pact removing most tariffs among the U.S., Canada, and Mexico.'],
            ['World Trade Organization (WTO)', 'Global trade organization formed in 1995 to enforce trade rules.'],
            ['internet / dot-com boom', '1990s expansion of commercial internet companies, software, and tech stock valuations.'],
            ['budget surplus', 'Federal surpluses achieved from 1998 to 2001 during strong growth and tax/spending restraint.'],
            ['welfare reform (1996)', '1996 Personal Responsibility Act replacing AFDC with time-limited, work-required state block grants.'],
            ['"New Democrat"', 'Centrist Democratic faction emphasizing free trade, fiscal discipline, welfare reform, and tough-on-crime laws.'],
            ['Ross Perot', 'Texas billionaire independent candidate in 1992 who opposed NAFTA and warned of a "giant sucking sound" of jobs moving south.'],
            ['Glass–Steagall repeal (Gramm–Leach–Bliley)', '1999 law repealing Depression-era barriers between commercial banking, investment banking, and insurance.'],
            ['China WTO entry (PNTR)', '2000 grant of Permanent Normal Trade Relations easing China\'s entry into the WTO and accelerating global supply chains.'],
            ['outsourcing & Rust Belt', 'Relocation of U.S. manufacturing plants abroad, eroding industrial jobs and wages across Midwest factory cities.']
          ],
          ['hist-g11-u14-tech-boom-chart', 'hist-g11-u14-nafta-trade-diagram'],
          [
            P(
              'Bill Clinton\'s Pro-NAFTA Trade Defense (1993) vs. Labor Union & Ross Perot Critique',
              'Presidential Speech & Economic Critique',
              'Contrast Clinton\'s promise of export-led growth with union and Perot warnings about offshoring and downward wage pressure.'
            )
          ]
        ),
        S(
          'Partisan Politics, Impeachment & the 2000 Election',
          [
            'After Clinton\'s compromise policy Don\'t Ask, Don\'t Tell on military service and a failed healthcare bill, Newt Gingrich led the 1994 Republican Revolution (1994) on the Contract with America, sparking 1995–1996 government shutdowns.',
            'Abroad, the U.S. stayed out during the 1994 Rwanda genocide (non-intervention) but led air strikes in the 1995 Bosnia / NATO intervention to halt ethnic cleansing.',
            'At home, the 1995 Oklahoma City bombing (1995) shocked the nation, while bitter investigations culminated in the 1998 Clinton impeachment (1998) and Senate acquittal.',
            'In 2000, the Florida recount ended when the Supreme Court ruled 5–4 in Bush v. Gore (2000), awarding George W. Bush the presidency despite Al Gore\'s national popular-vote lead.'
          ],
          [
            ['Newt Gingrich', 'Republican House Speaker who engineered the 1994 GOP takeover of Congress.'],
            ['Contract with America', '1994 Republican legislative manifesto promising tax cuts, welfare reform, and term limits.'],
            ['government shutdowns', '1995–1996 federal closures during budget clashes between Clinton and House Republicans.'],
            ['Clinton impeachment (1998)', '1998 House impeachment over perjury and obstruction; acquitted by the Senate in 1999.'],
            ['Oklahoma City bombing (1995)', '1995 domestic terrorist truck bombing of a federal building killing 168 people.'],
            ['Bush v. Gore (2000)', '5–4 Supreme Court decision halting Florida\'s recount and deciding the 2000 election.'],
            ['Republican Revolution (1994)', '1994 midterm sweep giving Republicans control of both the House and Senate for the first time in 40 years.'],
            ['Bosnia / NATO intervention', '1995 NATO airstrikes and Dayton Accords ending brutal ethnic war in Bosnia.'],
            ['Rwanda genocide (non-intervention)', '1994 slaughter of ~800,000 Tutsis and moderate Hutus during which the U.S. and UN failed to intervene.'],
            ['Don\'t Ask, Don\'t Tell', '1993 policy allowing LGBTQ+ troops to serve only if they concealed their sexual orientation (repealed in 2011).'],
            ['Florida recount', 'Five-week 2000 dispute over butterfly ballots and "hanging chads" decided by 537 certified votes.']
          ],
          ['hist-g11-u14-2000-election-map'],
          [
            P(
              'House Impeachment Articles (1998) vs. Senate Acquittal & *Bush v. Gore* Dissent (2000)',
              'Congressional Articles & Court Dissent',
              'Contrast impeachment managers\' case for removal with warnings about partisan weaponization and Supreme Court legitimacy.'
            )
          ]
        )
      ]
    ),
    C(
      '9/11, the War on Terror & the Great Recession (2001 – 2008)',
      'How did the September 11 attacks transform U.S. foreign policy and domestic civil liberties—and what caused the 2008 financial crisis?',
      R({
        vocabCheck: [
          'September 11 attacks (2001) & al-Qaeda',
          'AUMF (2001) & NATO Article 5',
          'Operation Enduring Freedom (Afghanistan) & Northern Alliance',
          'Bush Doctrine (preemptive strikes)',
          'Operation Iraqi Freedom & WMDs (weapons of mass destruction)',
          'Guantanamo Bay',
          'USA PATRIOT Act & Department of Homeland Security (DHS)',
          'Islamophobia & racial profiling',
          'Hurricane Katrina (2005) & No Child Left Behind',
          'Great Recession (2008), Lehman Brothers collapse & TARP bank bailout'
        ],
        timelineOrder: [
          '2001 (Sept.–Oct.): September 11 attacks (2001) prompt the AUMF (2001), NATO Article 5, USA PATRIOT Act, and Operation Enduring Freedom alongside the Northern Alliance.',
          '2002: Bush articulates the Bush Doctrine (preemptive strikes); Department of Homeland Security (DHS) and Guantanamo Bay detention begin alongside No Child Left Behind and Bush tax cuts.',
          '2003: Operation Iraqi Freedom ousts Saddam Hussein over claimed WMDs (weapons of mass destruction).',
          '2005: Hurricane Katrina (2005) floods New Orleans, exposing stark inequality in disaster response.',
          '2008: Subprime mortgages and the Lehman Brothers collapse trigger the Great Recession (2008), foreclosure crisis, TARP bank bailout, and the historic Election of 2008 (preview).'
        ],
        visualAnalysis: [
          'Examine the Post-9/11 Middle East War Map (hist-g11-u14-middle-east-war-map) and the Security vs. Civil Liberties Matrix (hist-g11-u14-security-liberties-matrix): How did post-9/11 wars and domestic surveillance reshape both U.S. global alliances and constitutional rights?'
        ],
        checkUnderstanding: [
          'How did the AUMF (2001), NATO Article 5, and the Northern Alliance shape Operation Enduring Freedom in Afghanistan—and how did the Bush Doctrine (preemptive strikes) lead to Operation Iraqi Freedom?',
          'Why did the absence of WMDs (weapons of mass destruction) in Iraq and detention at Guantanamo Bay damage U.S. international credibility?',
          'How did the USA PATRIOT Act, DHS, and Islamophobia & racial profiling sharpen tensions over civil liberties vs. security?',
          'How did Bush tax cuts, subprime mortgages, the Lehman Brothers collapse, and the foreclosure crisis trigger the Great Recession (2008), TARP bank bailout, and the Election of 2008 (preview)?'
        ],
        discussion: [
          'Compare the 2001 Afghanistan War (backed by NATO Article 5 and broad international support) with the 2003 Iraq War (launched under the Bush Doctrine without UN Security Council approval).',
          'How did Hurricane Katrina (2005) and the 2008 foreclosure crisis expose enduring racial and economic divides in 21st-century America?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast post-9/11 national security arguments for the USA PATRIOT Act, DHS, and Guantanamo Bay detention with civil-liberties critiques regarding the Fourth Amendment, Islamophobia, and racial profiling.'
      }),
      [
        S(
          '9/11, Afghanistan & the Iraq War',
          [
            'After Osama bin Laden\'s al-Qaeda executed the September 11 attacks (2001), Congress passed the broad AUMF (2001) and NATO invoked NATO Article 5 for the first time in history.',
            'In the Afghanistan War (2001) (Operation Enduring Freedom), U.S. special forces and airstrikes partnered with the Afghan Northern Alliance to topple the Taliban.',
            'Declaring a new Bush Doctrine (preemptive strikes), George W. Bush launched Operation Iraqi Freedom (Iraq War 2003) to overthrow Saddam Hussein over alleged WMDs (weapons of mass destruction)—though no WMD stockpiles were found and Iraq descended into insurgency.',
            'Meanwhile, holding terror suspects indefinitely without trial at Guantanamo Bay sparked global legal and human-rights condemnation.'
          ],
          [
            ['George W. Bush', '43rd President who led the War on Terror and responded to the 2008 crash.'],
            ['September 11 attacks (2001)', 'Coordinated 2001 al-Qaeda attacks killing nearly 3,000 people in New York, Washington, and Pennsylvania.'],
            ['al-Qaeda', 'Transnational terrorist organization led by Osama bin Laden.'],
            ['Osama bin Laden', 'Al-Qaeda founder killed by U.S. forces in Pakistan in 2011.'],
            ['War on Terror', 'Post-9/11 global military and intelligence campaign against terrorist networks.'],
            ['Afghanistan War (2001)', '2001–2021 U.S.-led war that ousted the Taliban before ending in a 2021 Taliban return.'],
            ['Taliban', 'Islamist regime in Afghanistan that harbored al-Qaeda before 2001.'],
            ['Iraq War (2003)', '2003–2011 war removing Saddam Hussein amid faulty WMD intelligence and sectarian conflict.'],
            ['Saddam Hussein', 'Iraqi dictator deposed in 2003.'],
            ['WMDs (weapons of mass destruction)', 'Alleged Iraqi chemical, biological, or nuclear weapons—never found after the 2003 invasion.'],
            ['AUMF (2001)', '2001 Authorization for Use of Military Force empowering presidents to pursue those behind 9/11, later cited across multiple countries.'],
            ['NATO Article 5', 'NATO\'s collective-defense clause, invoked for the only time in history after 9/11.'],
            ['Operation Enduring Freedom', 'Official U.S. military campaign in Afghanistan launched in October 2001.'],
            ['Bush Doctrine (preemptive strikes)', '2002 policy asserting the U.S. right to launch preventive wars against perceived threats before an attack occurs.'],
            ['Northern Alliance', 'Anti-Taliban Afghan coalition that partnered with U.S. airpower and special forces in 2001.'],
            ['Operation Iraqi Freedom', 'March 2003 U.S.-led invasion of Iraq.'],
            ['Guantanamo Bay', 'U.S. naval base in Cuba used since 2002 to detain War on Terror suspects outside standard U.S. court jurisdiction.']
          ],
          ['hist-g11-u14-middle-east-war-map'],
          [
            P(
              'George W. Bush\'s Post-9/11 Address to Congress (Sept. 20, 2001) & 2003 Iraq War Debate',
              'Presidential Address & Congressional Debate',
              'Contrast Bush\'s post-9/11 resolve against al-Qaeda with 2002–2003 congressional skepticism over preemptive war in Iraq.'
            )
          ]
        ),
        S(
          'The Patriot Act, Katrina & the 2008 Crash',
          [
            'Domestically, Bush signed No Child Left Behind, major Bush tax cuts, and created the Department of Homeland Security (DHS) alongside the USA PATRIOT Act—intensifying debates over civil liberties vs. security as Arab, Muslim, and Sikh Americans faced Islamophobia & racial profiling.',
            'In 2005, Hurricane Katrina (2005) overwhelmed New Orleans levees, leaving stranded, predominantly Black residents waiting days for federal aid.',
            'In 2008, predatory subprime mortgages triggered the Lehman Brothers collapse, a nationwide foreclosure crisis, and the Great Recession (2008).',
            'Bush signed the $700B TARP bank bailout to prevent total collapse just as voters prepared for the historic Election of 2008 (preview).'
          ],
          [
            ['USA PATRIOT Act', '2001 counterterrorism law expanding federal wiretapping and records surveillance.'],
            ['Department of Homeland Security (DHS)', 'Cabinet agency created in 2002 consolidating border, aviation, and emergency agencies.'],
            ['civil liberties vs. security', 'Constitutional tension between national-security surveillance and Fourth Amendment privacy.'],
            ['Hurricane Katrina (2005)', '2005 storm and levee collapse that devastated New Orleans and exposed deep inequality.'],
            ['Great Recession (2008)', '2007–2009 global economic crisis triggered by housing and banking failures.'],
            ['subprime mortgages', 'High-risk home loans bundled and sold globally that defaulted as housing prices fell.'],
            ['TARP bank bailout', '2008 $700 billion federal rescue stabilizing major banks and automakers.'],
            ['Islamophobia & racial profiling', 'Post-9/11 hate crimes, airport scrutiny, and surveillance targeting Muslim, Arab, and South Asian Americans.'],
            ['No Child Left Behind', '2001 bipartisan education law requiring annual standardized testing and school accountability.'],
            ['Bush tax cuts', '2001 and 2003 federal tax reductions that lowered income and capital-gains rates while adding to deficits during two wars.'],
            ['Lehman Brothers collapse', 'September 2008 bankruptcy of a giant Wall Street investment bank that froze global credit markets.'],
            ['foreclosure crisis', 'Wave of millions of U.S. home foreclosures wiping out household wealth between 2007 and 2010.'],
            ['Election of 2008 (preview)', 'Historic 2008 race amid the financial crash that elected Barack Obama as the first African American president.']
          ],
          ['hist-g11-u14-security-liberties-matrix'],
          [
            P(
              'USA PATRIOT Act Security Defense vs. ACLU Civil-Liberties Critique',
              'Policy Defense & Civil Liberties Critique',
              'Contrast Justice Department arguments for anti-terror surveillance with ACLU warnings about warrantless data collection.'
            )
          ]
        )
      ]
    )
  ]
};
