// u14-standard.mjs — Grade 11 U.S. History [Standard], Unit 14
// Unit 14: The 1990s & Early 2000s (1992 – 2008)
// 2 chapters (Ch. 41–42), 4 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 14: The 1990s & Early 2000s',
  summary:
    'How Bill Clinton\'s "New Democrat" policies, NAFTA, and the dot-com boom reshaped the 1990s economy amid partisan impeachment and Bush v. Gore; how the September 11 attacks launched the War on Terror in Afghanistan and Iraq alongside debates over the USA PATRIOT Act; and how Hurricane Katrina and subprime mortgages triggered the 2008 Great Recession.',
  chapters: [
    C(
      'The 1990s — Globalization, Tech Boom & Polarization (1992 – 2000)',
      'How did Bill Clinton\'s "New Democrat" policies, NAFTA, and the internet revolution reshape the U.S. economy—while deepening partisan divides?',
      R({
        vocabCheck: [
          'Bill Clinton',
          'NAFTA (1993)',
          'internet / dot-com boom',
          'budget surplus',
          'Newt Gingrich',
          'Clinton impeachment (1998)',
          'Bush v. Gore (2000)'
        ],
        checkUnderstanding: [
          'How did Bill Clinton, NAFTA (1993), the World Trade Organization (WTO), the internet / dot-com boom, and welfare reform (1996) produce a budget surplus alongside debates over factory offshoring?',
          'How did Newt Gingrich\'s Contract with America, government shutdowns, and the Clinton impeachment (1998) deepen partisan conflict?',
          'Why did the Supreme Court\'s ruling in Bush v. Gore (2000) decide the 2000 presidential election?'
        ],
        discussion: [
          'Did globalization agreements like NAFTA (1993) and the WTO help American workers and consumers overall, or hurt too many manufacturing towns?'
        ]
      }),
      [
        S(
          'Clinton, NAFTA & the Dot-Com Boom',
          [
            'Winning the Election of 1992, Democrat Bill Clinton governed as a centrist—signing the 1993 NAFTA (1993) free-trade pact with Canada and Mexico, backing the World Trade Organization (WTO), and passing 1996 welfare reform (1996) with Republicans.',
            'Fueled by the rapid internet / dot-com boom and rising tax revenues, the federal government achieved its first budget surplus in decades by 1998–2000.',
            'Yet globalization brought real trade-offs: while consumers enjoyed lower prices and tech jobs expanded, many U.S. manufacturing communities lost factory jobs to overseas plants.'
          ],
          [
            ['Bill Clinton', '42nd U.S. President (1993–2001) who combined centrist fiscal policies, free-trade deals, and welfare reform during the 1990s tech boom.'],
            ['Election of 1992', 'Three-way presidential race in which Bill Clinton defeated incumbent George H.W. Bush and independent Ross Perot.'],
            ['NAFTA (1993)', 'North American Free Trade Agreement eliminating most tariffs among the United States, Canada, and Mexico.'],
            ['World Trade Organization (WTO)', 'International body created in 1995 to set global trade rules and resolve commercial disputes.'],
            ['internet / dot-com boom', '1990s surge in personal computers, the World Wide Web, and technology startups that fueled rapid stock and job growth.'],
            ['budget surplus', 'Excess of federal tax revenues over government spending achieved from 1998 to 2001.'],
            ['welfare reform (1996)', '1996 law replacing traditional federal welfare guarantees with time-limited, work-required state grants.']
          ],
          ['hist-g11-u14-tech-boom-chart'],
          [
            P(
              'Bill Clinton\'s Pro-NAFTA Trade Defense (1993) vs. Labor Union & Ross Perot Critique',
              'Presidential Speech & Economic Critique',
              'Clinton argues free trade creates high-skill export jobs, while labor unions and Ross Perot warn NAFTA will pull U.S. factories into low-wage plants abroad.'
            )
          ]
        ),
        S(
          'Partisan Politics, Impeachment & the 2000 Election',
          [
            'In 1994, House Republicans led by Newt Gingrich campaigned on the Contract with America and won control of Congress, clashing with Clinton in two bitter government shutdowns.',
            'Even as the nation mourned the 1995 domestic terrorist Oklahoma City bombing (1995), partisan battles escalated into the 1998 Clinton impeachment (1998) over perjury and obstruction in the Monica Lewinsky investigation—ending in Senate acquittal.',
            'In 2000, the razor-thin presidential race came down to Florida, where the Supreme Court\'s 5–4 Bush v. Gore (2000) decision halted the recount and handed George W. Bush the presidency.'
          ],
          [
            ['Newt Gingrich', 'Republican Speaker of the House (1995–1999) who led the 1994 conservative congressional takeover.'],
            ['Contract with America', '1994 GOP campaign pledge promising tax cuts, welfare reform, and balanced budgets.'],
            ['government shutdowns', '1995–1996 closures of federal offices during budget standoffs between Clinton and congressional Republicans.'],
            ['Clinton impeachment (1998)', '1998 House impeachment of President Clinton on perjury and obstruction charges; acquitted by the Senate in 1999.'],
            ['Oklahoma City bombing (1995)', 'Deadly 1995 domestic anti-government terrorist bombing of the Murrah Federal Building killing 168 people.'],
            ['Bush v. Gore (2000)', 'Controversial 5–4 Supreme Court ruling halting Florida\'s manual recount and deciding the 2000 presidential election for George W. Bush.']
          ],
          [],
          [
            P(
              'House Impeachment Articles (1998) vs. Senate Acquittal & *Bush v. Gore* Dissent (2000)',
              'Congressional Articles & Court Dissent',
              'House managers argue no president is above the law, while Senate defenders and Justice John Paul Stevens\'s 2000 dissent warn against partisan overreach and eroding public confidence in the Court.'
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
          'September 11 attacks (2001)',
          'War on Terror',
          'Afghanistan War (2001)',
          'Iraq War (2003)',
          'USA PATRIOT Act',
          'civil liberties vs. security',
          'Great Recession (2008)',
          'TARP bank bailout'
        ],
        checkUnderstanding: [
          'How did the September 11 attacks (2001) by al-Qaeda lead to the War on Terror, the Afghanistan War (2001) against the Taliban, and the 2003 Iraq War over WMDs (weapons of mass destruction)?',
          'How did the USA PATRIOT Act and Department of Homeland Security (DHS) spark debate over civil liberties vs. security?',
          'How did Hurricane Katrina (2005) and risky subprime mortgages trigger the Great Recession (2008) and the TARP bank bailout?'
        ],
        discussion: [
          'After 9/11, where should the United States draw the line between giving intelligence agencies stronger tools and protecting citizens\' privacy and civil liberties?'
        ]
      }),
      [
        S(
          '9/11, Afghanistan & the Iraq War',
          [
            'On September 11, 2001, hijackers from Osama bin Laden\'s al-Qaeda network crashed planes into the World Trade Center, the Pentagon, and a Pennsylvania field—killing nearly 3,000 people in the September 11 attacks (2001).',
            'President George W. Bush launched the global War on Terror, invading Afghanistan in the Afghanistan War (2001) to oust the Taliban government sheltering bin Laden.',
            'In 2003, Bush ordered the Iraq War (2003) to topple dictator Saddam Hussein over claims he possessed WMDs (weapons of mass destruction)—though no stockpiles of WMDs were ever found, plunging U.S. forces into a long insurgency.'
          ],
          [
            ['George W. Bush', '43rd U.S. President (2001–2009) who led the post-9/11 War on Terror and responded to the 2008 financial crash.'],
            ['September 11 attacks (2001)', 'Coordinated al-Qaeda hijackings and suicide attacks on New York and Washington killing 2,977 people.'],
            ['al-Qaeda', 'Militant Islamist terrorist network founded by Osama bin Laden that orchestrated the 9/11 attacks.'],
            ['Osama bin Laden', 'Leader of al-Qaeda who planned 9/11 and was killed by U.S. Navy SEALs in 2011.'],
            ['War on Terror', 'Global U.S. military, intelligence, and diplomatic campaign launched after 9/11 against terrorist groups and states harboring them.'],
            ['Afghanistan War (2001)', 'U.S.-led invasion beginning in October 2001 that toppled the Taliban and became the longest war in U.S. history (2001–2021).'],
            ['Taliban', 'Fundamentalist Islamist movement that ruled Afghanistan from 1996 to 2001 and sheltered al-Qaeda.'],
            ['Iraq War (2003)', '2003–2011 U.S.-led invasion and occupation of Iraq that removed Saddam Hussein amid fierce debate over faulty intelligence.'],
            ['Saddam Hussein', 'Authoritarian dictator of Iraq overthrown by U.S.-led forces in 2003 and executed in 2006.'],
            ['WMDs (weapons of mass destruction)', 'Nuclear, chemical, or biological weapons; U.S. claims that Iraq held active WMDs proved false after the 2003 invasion.']
          ],
          ['hist-g11-u14-middle-east-war-map'],
          [
            P(
              'George W. Bush\'s Post-9/11 Address to Congress (Sept. 20, 2001) & 2003 Iraq War Debate',
              'Presidential Address & Congressional Debate',
              'Bush pledges relentless pursuit of al-Qaeda and regimes aiding terror, while critics in 2002–2003 question rushing to war in Iraq without UN inspection proof.'
            )
          ]
        ),
        S(
          'The Patriot Act, Katrina & the 2008 Crash',
          [
            'At home, Congress created the Department of Homeland Security (DHS) and passed the USA PATRIOT Act—expanding government surveillance and sparking fierce debate over civil liberties vs. security.',
            'In 2005, Hurricane Katrina (2005) devastated New Orleans when levees failed, exposing stark racial and economic inequalities in federal disaster response.',
            'In 2008, a housing bubble built on risky subprime mortgages collapsed, freezing credit and triggering the Great Recession (2008)—the worst downturn since the 1930s—prompting the emergency TARP bank bailout.'
          ],
          [
            ['USA PATRIOT Act', '2001 law expanding federal surveillance, wiretap, and records-collection powers to prevent terrorism.'],
            ['Department of Homeland Security (DHS)', 'Cabinet department created in 2002 unifying border security, disaster response, and domestic counterterrorism.'],
            ['civil liberties vs. security', 'Ongoing constitutional tension between expanding government surveillance powers and protecting privacy and due process.'],
            ['Hurricane Katrina (2005)', 'Catastrophic August 2005 Gulf Coast hurricane and levee failure that flooded New Orleans and displaced over a million people.'],
            ['Great Recession (2008)', 'Severe 2007–2009 global economic crisis triggered by the U.S. housing and banking collapse.'],
            ['subprime mortgages', 'High-interest home loans issued to borrowers with weak credit, which defaulted in huge numbers when home prices fell.'],
            ['TARP bank bailout', 'Troubled Asset Relief Program, a $700 billion 2008 emergency fund stabilizing major U.S. banks to prevent total financial collapse.']
          ],
          ['hist-g11-u14-security-liberties-matrix'],
          [
            P(
              'USA PATRIOT Act Security Defense vs. ACLU Civil-Liberties Critique',
              'Policy Defense & Civil Liberties Critique',
              'Supporters argue intelligence agencies need modern tools to stop terror plots, while the ACLU warns warrantless surveillance erodes Fourth Amendment privacy.'
            )
          ]
        )
      ]
    )
  ]
};
