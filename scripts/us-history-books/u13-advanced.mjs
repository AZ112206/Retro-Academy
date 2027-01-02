// u13-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 13
// Unit 13: The 1970s & the Conservative Resurgence (1968 – 1992)
// 3 chapters (Ch. 38–40), 6 sections. Constitutional, economic, and Cold War-end historiography with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 13: The 1970s & the Conservative Resurgence',
  summary:
    'An analytical study of 1968–1992: how Nixon\'s realpolitik détente and Watergate\'s imperial-presidency crisis converged with stagflation, Carter\'s deregulation roots, and the Sun Belt conservative coalition; how Reaganomics, Volcker tightening, and social conservatism produced both growth and tripled debt, union decline, War on Drugs disparities, and AIDS activism; and how multiple historical forces ended the Cold War by 1991.',
  chapters: [
    C(
      'Nixon, Ford, Carter & the 1970s Crisis of Confidence (1968 – 1980)',
      'How did Watergate, stagflation, and international crises weaken Americans\' faith in the federal government—and set the stage for a conservative realignment?',
      R({
        vocabCheck: [
          'détente, realpolitik, triangular diplomacy & visit to China (1972) / SALT I',
          'Watergate scandal, Pentagon/Plumbers & Saturday Night Massacre',
          'U.S. v. Nixon (1974), imperial presidency checks & long-term erosion of public trust',
          'Gerald Ford (Ford\'s pardon) & Freedom of Information Act',
          'stagflation, OPEC oil embargo (1973) & deregulation roots under Carter (airlines/trucking)',
          'Jimmy Carter (Camp David Accords) & malaise speech',
          'Iran Hostage Crisis (1979–81), Three Mile Island (1979) & Soviet invasion of Afghanistan',
          'Proposition 13 (1978), New Right & Moral Majority (Jerry Falwell)',
          'Sun Belt conservative coalition & Reagan Democrats',
          'neoconservatives'
        ],
        timelineOrder: [
          '1972: Nixon and Henry Kissinger practice realpolitik and triangular diplomacy via the visit to China (1972) and SALT I as Watergate begins.',
          '1973–1974: OPEC oil embargo (1973) triggers stagflation; Saturday Night Massacre and U.S. v. Nixon (1974) reinforce imperial presidency checks before Ford\'s pardon and the Freedom of Information Act.',
          '1978: Proposition 13 (1978) and deregulation roots under Carter (airlines/trucking) unfold alongside the Camp David Accords (1978).',
          '1979: Three Mile Island (1979), malaise speech, Moral Majority, Iran Hostage Crisis (1979–81), and Soviet invasion of Afghanistan converge.',
          '1980 (Campaign): Sun Belt conservative coalition, neoconservatives, and Reagan Democrats align against Carter.',
          '1980 (Nov.): Election of 1980 seals conservative realignment amid long-term erosion of public trust (causal chain: Watergate + stagflation + foreign crises → Sun Belt & evangelical realignment).'
        ],
        visualAnalysis: [
          'Examine the Reagan Coalition Diagram (hist-g11-u13-reagan-coalition-diagram): Analyze how the Sun Belt conservative coalition, neoconservatives, Religious Right, and Reagan Democrats overcame earlier splits in the GOP.',
          'Connect the diagram to 1970s crises: Why did Proposition 13 (1978), stagflation, and the Iran Hostage Crisis (1979–81) peel working-class Reagan Democrats away from the New Deal coalition?'
        ],
        sourceAnalysis: [
          'Compare Nixon\'s defense of executive privilege with the unanimous 1974 U.S. v. Nixon opinion: How did Chief Justice Burger balance presidential confidentiality against constitutional checks on the imperial presidency?',
          'Compare Jimmy Carter\'s 1979 "Crisis of Confidence" speech with Ronald Reagan\'s 1980 "Are you better off?" debate close: How did two competing rhetorical framings of national limits versus optimism shape the 1980 realignment?'
        ],
        checkUnderstanding: [
          'How did Henry Kissinger and Nixon\'s realpolitik and triangular diplomacy leverage the Sino-Soviet split during the visit to China (1972) and SALT I?',
          'How did U.S. v. Nixon (1974), the War Powers Act, and the Freedom of Information Act serve as imperial presidency checks while deepening the long-term erosion of public trust?',
          'Why did deregulation roots under Carter (airlines/trucking) fail to rescue Carter from stagflation, the Iran Hostage Crisis (1979–81), and the Soviet invasion of Afghanistan?',
          'Explain how the Sun Belt conservative coalition, Reagan Democrats, Moral Majority, and neoconservatives coalesced by 1980.'
        ],
        discussion: [
          'Structured Debate 1 — Realpolitik vs. Human Rights: Did Nixon and Kissinger\'s realpolitik stabilize superpower relations more effectively than Jimmy Carter\'s human-rights diplomacy?',
          'Structured Debate 2 — Origins of Deregulation: Given deregulation roots under Carter (airlines/trucking) and Paul Volcker\'s 1979 Fed appointment, did the conservative economic turn begin under Carter before Reagan?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1968 – 1980): Evaluate how Watergate, stagflation, and international crises between 1968 and 1980 eroded public faith in postwar liberalism and forged the conservative coalition of 1980. Synthesize détente and realpolitik, U.S. v. Nixon and imperial presidency checks, OPEC and stagflation, Carter\'s deregulation and Camp David/Iran record, and the rise of the New Right.'
      }),
      [
        S(
          'Nixon, Détente & the Watergate Scandal',
          [
            'Guided by Henry Kissinger\'s realpolitik, Richard Nixon practiced triangular diplomacy—using his 1972 visit to China (1972) to pressure Moscow into SALT I and broader détente.',
            'At home, Nixon\'s Pentagon/Plumbers broke into Democratic headquarters, triggering the Watergate scandal and the 1973 Saturday Night Massacre.',
            'In U.S. v. Nixon (1974), the Supreme Court rejected absolute executive privilege, enforcing imperial presidency checks that forced Nixon\'s resignation.',
            'Although Gerald Ford issued Ford\'s pardon of Nixon and Congress expanded the Freedom of Information Act, Watergate left a lasting long-term erosion of public trust.'
          ],
          [
            ['Richard Nixon', '37th President whose realpolitik diplomacy ended amid the Watergate constitutional crisis.'],
            ['détente', '1970s relaxation of Cold War tensions via arms control and trade.'],
            ['SALT I', '1972 U.S.–Soviet treaty limiting strategic nuclear missiles.'],
            ['visit to China (1972)', 'Nixon\'s 1972 summit opening diplomatic ties with the People\'s Republic of China.'],
            ['Watergate scandal', '1972–1974 White House break-in and obstruction-of-justice cover-up.'],
            ['executive privilege', 'Presidential claim to shield internal communications from courts and Congress.'],
            ['U.S. v. Nixon (1974)', 'Unanimous 1974 Supreme Court ruling compelling release of the Watergate tapes.'],
            ['resignation', 'Nixon\'s August 1974 resignation ahead of impeachment.'],
            ['Gerald Ford', '38th President who pardoned Nixon and navigated 1970s stagflation.'],
            ['Henry Kissinger', 'Architect of Nixon\'s realpolitik and Shuttle Diplomacy.'],
            ['Pentagon/Plumbers', 'Secret White House unit tasked with stopping leaks and sabotaging political rivals.'],
            ['Saturday Night Massacre', '1973 firing of special prosecutor Archibald Cox that accelerated impeachment calls.'],
            ['Ford\'s pardon of Nixon', '1974 full pardon shielding Nixon from federal prosecution.'],
            ['Freedom of Information Act', '1974 strengthened transparency law empowering public access to federal records.'],
            ['triangular diplomacy', 'Kissinger\'s strategy of using improved U.S.–China ties as leverage against the Soviet Union during Sino-Soviet rivalry.'],
            ['imperial presidency checks', 'Post-Watergate reforms—including the War Powers Act, Ethics in Government Act, and FISA—curbing unilateral executive power.'],
            ['realpolitik', 'Pragmatic foreign policy prioritizing national strategic interests and balance of power over ideological crusades.'],
            ['long-term erosion of public trust', 'Persistent post-Vietnam and post-Watergate skepticism toward federal officials and institutions.']
          ],
          [],
          [
            P(
              'Nixon\'s Defense of Executive Privilege vs. *U.S. v. Nixon* Unanimous Ruling (1974)',
              'Presidential Statement & Supreme Court Opinion',
              'Analyze the constitutional clash between executive confidentiality and judicial review.'
            )
          ]
        ),
        S(
          'Stagflation, Carter & the Rise of the New Right',
          [
            'The OPEC oil embargo (1973) triggered stagflation, while the 1979 Three Mile Island (1979) accident and deregulation roots under Carter (airlines/trucking) marked shifting economic policy.',
            'Though Jimmy Carter brokered the Camp David Accords (1978), his malaise speech, the Soviet invasion of Afghanistan, and the 444-day Iran Hostage Crisis (1979–81) crippled his presidency.',
            'Proposition 13 (1978) and Jerry Falwell\'s Moral Majority energized the New Right.',
            'By 1980, a Sun Belt conservative coalition, anti-Soviet neoconservatives, and blue-collar Reagan Democrats united behind Ronald Reagan.'
          ],
          [
            ['stagflation', '1970s combination of high inflation, high unemployment, and slow growth.'],
            ['OPEC oil embargo (1973)', '1973 Arab oil cutoff triggering energy shocks and inflation.'],
            ['Jimmy Carter', '39th President whose Camp David triumph was overshadowed by stagflation and Iran.'],
            ['Camp David Accords (1978)', '1978 Egyptian–Israeli peace agreement brokered by Carter.'],
            ['Iran Hostage Crisis (1979–81)', '444-day embassy hostage crisis in Tehran ending on Reagan\'s Inauguration Day.'],
            ['New Right', '1970s conservative coalition uniting economic libertarians, evangelicals, and defense hawks.'],
            ['Moral Majority', 'Evangelical political mobilization led by Jerry Falwell.'],
            ['Proposition 13 (1978)', '1978 California tax-cap ballot measure sparking nationwide anti-tax activism.'],
            ['malaise speech', 'Carter\'s 1979 "Crisis of Confidence" address warning against materialism and energy waste.'],
            ['Jerry Falwell', 'Baptist pastor and Moral Majority founder.'],
            ['Three Mile Island (1979)', '1979 Pennsylvania nuclear accident eroding support for nuclear power.'],
            ['Soviet invasion of Afghanistan', '1979 Soviet intervention ending détente and prompting U.S. grain embargoes and Olympic boycott.'],
            ['Sun Belt conservative coalition', 'Suburban growth coalition across Southern and Western defense/aerospace hubs opposing taxes and federal regulation.'],
            ['Reagan Democrats', 'Traditionally Democratic working-class white voters who backed Reagan in 1980 and 1984 over inflation, crime, and cultural issues.'],
            ['neoconservatives', 'Former liberals who turned rightward in the 1970s, criticizing Great Society welfare programs and advocating assertive Cold War strength.'],
            ['deregulation roots under Carter (airlines/trucking)', '1978–1980 bipartisan laws signed by Carter deregulating airlines, trucking, and rail before Reagan expanded deregulation.']
          ],
          ['hist-g11-u13-reagan-coalition-diagram'],
          [
            P(
              'Jimmy Carter\'s *"Crisis of Confidence"* Speech (1979) vs. Ronald Reagan\'s 1980 Debate Close',
              'Presidential Address & Debate Closing',
              'Analyze how Carter\'s austerity message and Reagan\'s optimistic "Are you better off?" appeal defined the 1980 realignment.'
            )
          ]
        )
      ]
    ),
    C(
      'The Reagan Revolution & Domestic Conservatism (1980 – 1988)',
      'How did Ronald Reagan reshape American economic and social policy—and what were the measurable achievements, costs, and limits of the Reagan Revolution?',
      R({
        vocabCheck: [
          'Reaganomics & supply-side vs. Keynesian economics',
          'Economic Recovery Tax Act (1981), Tax Reform Act (1986) & Boll Weevil Democrats',
          'Paul Volcker (Fed rates), 1981–82 recession & Morning in America (1984)',
          'PATCO strike (1981), union decline & Savings & Loan (S&L) crisis',
          'deficit explosion (~$900B to ~$2.7T) & New Federalism (block grants)',
          'Religious Right, Sandra Day O\'Connor & Antonin Scalia',
          'limits of the Reagan Revolution (Social Security deal & Medicare survival)',
          'War on Drugs (disproportionate impact) & homelessness',
          'HIV/AIDS crisis & ACT UP',
          'FCC Fairness Doctrine repeal (1987) & rise of 24-hour cable news (CNN) & talk radio'
        ],
        timelineOrder: [
          '1980–1981: Reagan wins Election of 1980; Boll Weevil Democrats pass ERTA (1981) while Volcker\'s Fed rates trigger the 1981–82 recession and PATCO strike (1981) breaks.',
          '1983: Social Security solvency deal (1983) underscores welfare cuts vs. Medicare survival and limits of the Reagan Revolution.',
          '1984: Morning in America (1984) sweeps 49 states over Mondale and Geraldine Ferraro.',
          '1986: Tax Reform Act (1986), Antonin Scalia\'s appointment, immigration reform, and the War on Drugs expand.',
          '1987: ACT UP mobilizes during the HIV/AIDS crisis; FCC Fairness Doctrine repeal (1987) fuels talk radio alongside 24-hour cable news (CNN).',
          '1988–1989: Savings & Loan (S&L) crisis and deficit explosion (~$900B to ~$2.7T) highlight Reaganomics\' mixed legacy (causal chain: tax cuts + tight money + defense buildup → 1980s growth alongside debt & inequality).'
        ],
        visualAnalysis: [
          'Examine the Tax Rate vs. National Debt Chart (hist-g11-u13-debt-deficit-chart): Evaluate the gap between supply-side ("trickle-down") theory and the deficit explosion (~$900B to ~$2.7T) when defense spending rose and Social Security/Medicare survived.',
          'Analyze the 1980/1984 Electoral Map (hist-g11-u13-1980-1984-election-map): Explain how economic recovery and Boll Weevil Democrats / Reagan Democrats produced Reagan\'s 525-EV sweep in 1984.'
        ],
        sourceAnalysis: [
          'Compare Reagan\'s 1981 First Inaugural ("government is the problem") with critiques of widening income inequality and national debt: How do both sources weigh growth and inflation reduction against fiscal deficits and social spending?',
          'Compare a Moral Majority defense of traditional values with ACT UP / AIDS activist testimony: How did the Religious Right and marginalized communities clash over federal health policy and civil rights in the 1980s?'
        ],
        checkUnderstanding: [
          'Contrast supply-side vs. Keynesian economics, and explain how Boll Weevil Democrats, Paul Volcker (Fed rates), ERTA (1981), and Tax Reform Act (1986) produced both recovery and the deficit explosion (~$900B to ~$2.7T).',
          'How did New Federalism (block grants), welfare cuts vs. Medicare survival, and the Social Security solvency deal (1983) reveal the limits of the Reagan Revolution (federal spending still grew)?',
          'Assess the social and legal impact of the PATCO strike (1981), Savings & Loan (S&L) crisis, and the disproportionate impact of War on Drugs.',
          'How did the FCC Fairness Doctrine repeal (1987), the rise of 24-hour cable news (CNN) & talk radio, and ACT UP\'s response to the HIV/AIDS crisis reshape 1980s public debate?'
        ],
        discussion: [
          'Structured Debate 1 — Measuring the Reagan Revolution: Given that federal spending and the national debt grew while Social Security and Medicare survived, did Reagan fundamentally shrink the federal government or redirect its priorities?',
          'Structured Debate 2 — Social Policy & Inequality: How should historians weigh 1980s disinflation and job creation against union decline, the S&L crisis, War on Drugs disparities, and delayed federal action on HIV/AIDS?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1980 – 1992): Evaluate the extent to which the Reagan Revolution transformed American economic, social, and Cold War policy between 1980 and 1992. Synthesize supply-side vs. Keynesian economics, ERTA/Tax Reform, debt growth and S&L deregulation, limits of entitlement retrenchment, War on Drugs and HIV/AIDS, and Cold War escalation to Gorbachev diplomacy.'
      }),
      [
        S(
          'Reaganomics, Deregulation & the National Debt',
          [
            'Sweeping the Election of 1980, Ronald Reagan teamed with conservative Southern Boll Weevil Democrats to enact supply-side vs. Keynesian economics via the Economic Recovery Tax Act (1981) and Tax Reform Act (1986), alongside New Federalism (block grants) shifting program control to states.',
            'Federal Reserve Chair Paul Volcker (Fed rates) broke inflation through the 1981–82 recession before strong mid-1980s growth powered Morning in America (1984).',
            'Breaking the 1981 PATCO strike (1981) accelerated private-sector union decline, while financial deregulation contributed to the multibillion-dollar Savings & Loan (S&L) crisis.',
            'Rather than balancing the budget, tax cuts plus defense spending caused a deficit explosion (~$900B to ~$2.7T) and widened the gap between top earners and working-class wages.'
          ],
          [
            ['Ronald Reagan', '40th President who championed supply-side tax cuts, deregulation, and Cold War strength.'],
            ['Election of 1980', '1980 conservative victory reshaping the White House and Senate.'],
            ['Reaganomics', 'Reagan\'s mix of tax cuts, deregulation, domestic spending cuts, and defense increases.'],
            ['supply-side ("trickle-down") economics', 'Theory that lower marginal tax rates stimulate investment, growth, and future revenue.'],
            ['Economic Recovery Tax Act (1981)', '1981 statute cutting individual income tax rates by 25%.'],
            ['deregulation', 'Reduction of federal oversight across banking, airlines, and energy.'],
            ['PATCO strike (1981)', '1981 air-traffic controllers\' strike broken by mass firings, signaling corporate and federal hostility to unions.'],
            ['national debt', 'Federal debt nearly tripling from ~$900B to ~$2.7T during Reagan\'s two terms.'],
            ['Tax Reform Act (1986)', '1986 bipartisan reform broadening the tax base and cutting the top rate to 28%.'],
            ['Paul Volcker (Fed rates)', 'Fed Chair whose high interest rates ended 1970s inflation via the 1981–82 recession.'],
            ['1981–82 recession', 'Severe downturn pushing unemployment to 10.8% before recovery began in 1983.'],
            ['Morning in America (1984)', '1984 Reagan campaign theme celebrating economic rebound in a 49-state landslide.'],
            ['Savings & Loan (S&L) crisis', 'Late-1980s failure of over 1,000 deregulated thrift institutions requiring a massive federal bailout.'],
            ['union decline', 'Sharp drop in private-sector union density following PATCO and deindustrialization.'],
            ['supply-side vs. Keynesian economics', 'Debate between stimulating investment via tax/regulation cuts (supply-side) versus boosting consumer demand via government spending (Keynesian).'],
            ['deficit explosion (~$900B to ~$2.7T)', 'Nearly threefold surge in federal debt between 1981 and 1989 as tax cuts outpaced spending reductions.'],
            ['Boll Weevil Democrats', 'Conservative Southern House Democrats who crossed party lines in 1981 to pass Reagan\'s tax and budget cuts.'],
            ['New Federalism (block grants)', 'Policy consolidating federal categorical programs into lump-sum state block grants with fewer federal strings.']
          ],
          ['hist-g11-u13-debt-deficit-chart', 'hist-g11-u13-1980-1984-election-map'],
          [
            P(
              'Reagan\'s First Inaugural (*"Government Is the Problem"*, 1981) vs. Critique of Inequality & Debt',
              'Inaugural Address & Economic Critique',
              'Analyze Reagan\'s anti-statist rhetoric alongside empirical critiques of tripled debt and widening wealth inequality.'
            )
          ]
        ),
        S(
          'Social Conservatism, the Courts & the 1980s Home Front',
          [
            'Allied with the Religious Right, Reagan appointed Sandra Day O\'Connor and Antonin Scalia, while Geraldine Ferraro broke barriers as the 1984 Democratic vice-presidential nominee.',
            'Yet the limits of the Reagan Revolution (federal spending still grew) were clear in welfare cuts vs. Medicare survival and the 1983 Social Security solvency deal (1983)—even as urban homelessness grew and 1986 immigration reform legalized millions.',
            'The War on Drugs produced a severe disproportionate impact of War on Drugs, incarcerating Black and Latino Americans at far higher rates than white users for similar offenses.',
            'Meanwhile, delayed federal funding during the HIV/AIDS crisis galvanized ACT UP, while the 1987 FCC Fairness Doctrine repeal (1987) and the rise of 24-hour cable news (CNN) & talk radio transformed political media.'
          ],
          [
            ['Religious Right', 'Evangelical conservative coalition backing traditional family policies and judicial appointments.'],
            ['Sandra Day O\'Connor', 'First woman appointed to the U.S. Supreme Court (1981).'],
            ['War on Drugs', '1980s anti-drug campaign emphasizing policing and mandatory minimum sentences.'],
            ['HIV/AIDS crisis', '1980s epidemic killing tens of thousands amid slow initial federal response.'],
            ['ACT UP', 'Grassroots AIDS activist coalition formed in 1987 to demand treatment access and research.'],
            ['Geraldine Ferraro', '1984 Democratic VP nominee, first woman on a major-party national ticket.'],
            ['immigration reform', '1986 Simpson–Mazzoli Act granting legal status to ~2.7 million undocumented immigrants.'],
            ['Antonin Scalia', 'Originalist Supreme Court Justice appointed by Reagan in 1986.'],
            ['Social Security solvency deal (1983)', 'Bipartisan 1983 compromise raising payroll taxes and retirement age gradually to preserve Social Security.'],
            ['welfare cuts vs. Medicare survival', 'Divergence between deep cuts to means-tested welfare (AFDC, food stamps) and broad political protection of Medicare and Social Security.'],
            ['homelessness', '1980s rise in visible urban homelessness amid housing shortages and mental-health cuts.'],
            ['FCC Fairness Doctrine repeal (1987)', '1987 end of equal-time requirements on controversial issues, enabling partisan talk radio.'],
            ['limits of the Reagan Revolution (federal spending still grew)', 'Despite budget-cutting rhetoric, total federal spending rose from ~$678B (1981) to ~$1.14T (1989) due to defense and entitlements.'],
            ['disproportionate impact of War on Drugs', '1986 Anti-Drug Abuse Act\'s 100:1 crack-to-powder sentencing disparity that drove mass incarceration in Black and Latino communities.'],
            ['rise of 24-hour cable news (CNN) & talk radio', '1980s media transformation (CNN\'s 1980 launch and Rush Limbaugh\'s syndicated radio) creating continuous, polarized political commentary.']
          ],
          [],
          [
            P(
              'Moral Majority Defense of Traditional Values vs. ACT UP / AIDS Activist Testimony',
              'Movement Statement & Activist Testimony',
              'Analyze the clash between Moral Majority traditionalism and ACT UP\'s urgent public-health activism.'
            )
          ]
        )
      ]
    ),
    C(
      'Reagan\'s Cold War Finale & George H.W. Bush (1981 – 1992)',
      'How did Reagan shift from Cold War confrontation to nuclear diplomacy with Mikhail Gorbachev—and how did the Cold War finally end?',
      R({
        vocabCheck: [
          '"Evil Empire" speech, military buildup & SDI ("Star Wars")',
          'Reagan Doctrine (rollback vs. containment, Afghanistan & Contras)',
          'nuclear freeze movement, Beirut barracks bombing (1983) & Grenada',
          'Iran–Contra affair, Oliver North & Boland Amendment',
          'executive overreach comparisons to Watergate',
          'Mikhail Gorbachev (glasnost & perestroika), Reykjavik Summit & INF Treaty (1987)',
          '"Tear down this wall!" (1987), Fall of the Berlin Wall (1989) & Tiananmen Square (1989)',
          'dissolution of the Soviet Union (1991) & historiography: who ended the Cold War?',
          'George H.W. Bush, Operation Desert Storm (Persian Gulf War) & unipolar "New World Order"',
          'ADA (1990), "read my lips: no new taxes" & Rodney King (1991)'
        ],
        timelineOrder: [
          '1983: "Evil Empire" speech, SDI, nuclear freeze movement, Beirut barracks bombing (1983), and Grenada invasion escalate tensions.',
          '1985–1986: Gorbachev introduces glasnost & perestroika and meets Reagan at Reykjavik; Boland Amendment violations spark Iran–Contra.',
          '1987: Reagan delivers "Tear down this wall!" (1987) and signs the INF Treaty (1987) as Oliver North testifies on Iran–Contra.',
          '1989: Tiananmen Square (1989) crackdown occurs in China while the Fall of the Berlin Wall (1989) transforms Europe.',
          '1990: George H.W. Bush signs the ADA (1990) and breaks "read my lips: no new taxes."',
          '1991: Operation Desert Storm (Persian Gulf War 1991), Rodney King (1991), and dissolution of the Soviet Union (1991) inaugurate a unipolar "New World Order" (causal chain: military/covert pressure + Gorbachev reforms + Soviet collapse → end of bipolarity).'
        ],
        visualAnalysis: [
          'Examine the Iran–Contra Flow Diagram (hist-g11-u13-iran-contra-flow): Trace how the Boland Amendment and Oliver North\'s covert network raised executive overreach comparisons to Watergate.',
          'Analyze the End of the Cold War Map (hist-g11-u13-cold-war-end-map) and Unit 13 Horizontal Timeline (hist-g11-u13-timeline): Weigh competing explanations in the historiography of who ended the Cold War.'
        ],
        sourceAnalysis: [
          'Compare Reagan\'s 1983 "Evil Empire" / SDI address with Nuclear Freeze movement arguments and congressional Iran–Contra findings: How did Reagan\'s moralized Cold War vision clash with domestic calls for arms control and legal oversight?',
          'Compare Reagan\'s 1987 Berlin Wall speech with Mikhail Gorbachev\'s December 1991 final address dissolving the Soviet Union: How do both speeches illuminate the interplay of external pressure and internal Soviet reform?'
        ],
        checkUnderstanding: [
          'How did the Reagan Doctrine (Afghanistan mujahideen aid, Contras, authoritarian anti-communist allies) reflect rollback vs. containment, and how did Oliver North & congressional oversight clash over the Boland Amendment?',
          'Explain executive overreach comparisons to Watergate raised by the Iran–Contra affair.',
          'Compare the three perspectives in historiography: who ended the Cold War? (Reagan pressure vs. Gorbachev reform vs. internal Soviet collapse).',
          'How did George H.W. Bush\'s unipolar "New World Order" in Operation Desert Storm (1991) coexist with domestic challenges over "read my lips: no new taxes," the ADA (1990), and Rodney King (1991)?'
        ],
        discussion: [
          'Structured Debate 1 — Who Ended the Cold War?: Was the 1991 Soviet collapse primarily caused by Reagan\'s military buildup and SDI, by Gorbachev\'s glasnost and perestroika, or by decades of internal Soviet economic stagnation?',
          'Structured Debate 2 — Constitutional Accountability: Why did Iran–Contra (despite violating the Boland Amendment) not result in impeachment proceedings like Watergate?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1981 – 1992): Evaluate the relative importance of U.S. military and diplomatic pressure versus Mikhail Gorbachev\'s reforms and internal Soviet structural collapse in ending the Cold War between 1981 and 1992, and analyze how Iran–Contra and the 1991 Gulf War reshaped presidential power.'
      }),
      [
        S(
          'The "Evil Empire," SDI & Iran–Contra',
          [
            'Reagan\'s "Evil Empire" speech, military buildup, and Strategic Defense Initiative (SDI / "Star Wars") alarmed Moscow and spurred the domestic nuclear freeze movement, while the 1983 Beirut barracks bombing (1983) and Grenada invasion tested U.S. intervention.',
            'Shifting toward rollback vs. containment, the Reagan Doctrine channeled Afghanistan mujahideen aid and supported authoritarian anti-communist allies alongside Nicaraguan Contras.',
            'When Congress banned Contra military aid via the Boland Amendment, NSC aide Oliver North & congressional oversight collided in the Iran–Contra affair—selling arms to Iran and diverting profits to Contras.',
            'Televised 1987 hearings prompted sharp executive overreach comparisons to Watergate over whether presidents may bypass statutory limits on covert operations.'
          ],
          [
            ['"Evil Empire" speech', '1983 Reagan speech casting the Soviet Union as an ideological adversary.'],
            ['military buildup', 'Major 1980s expansion of U.S. strategic and conventional forces.'],
            ['Strategic Defense Initiative (SDI / "Star Wars")', '1983 space-based missile defense initiative.'],
            ['Reagan Doctrine', 'Policy backing anti-communist insurgencies against Soviet-aligned regimes.'],
            ['Iran–Contra affair', '1985–1987 scandal involving secret Iran arms sales and illegal Contra funding.'],
            ['Contras', 'U.S.-backed rebels fighting Nicaragua\'s Sandinista government.'],
            ['nuclear freeze movement', '1980s grassroots campaign demanding a bilateral halt to nuclear testing and deployment.'],
            ['Afghanistan mujahideen aid', 'CIA covert supply of weapons (including Stinger missiles) to Afghan insurgents fighting Soviet forces.'],
            ['Beirut barracks bombing (1983)', '1983 truck bombing killing 241 U.S. Marines in Lebanon.'],
            ['Grenada invasion', '1983 U.S. military intervention deposing a Marxist government in Grenada.'],
            ['authoritarian anti-communist allies', 'U.S. support for right-wing dictatorships in Latin America and Asia to block leftist movements.'],
            ['rollback vs. containment', 'Reagan Doctrine\'s push to actively undermine Soviet-backed regimes in the Third World rather than merely holding existing lines.'],
            ['Oliver North & congressional oversight', 'Marine Lt. Col. on the NSC staff who ran the covert Iran–Contra diversion network and testified before Congress in 1987.'],
            ['Boland Amendment', '1982–1984 congressional amendments prohibiting the CIA and Defense Department from spending funds to overthrow Nicaragua\'s government.'],
            ['executive overreach comparisons to Watergate', 'Constitutional debate over whether NSC officials bypassing Congress\'s power of the purse repeated Nixon-era abuses.']
          ],
          ['hist-g11-u13-iran-contra-flow'],
          [
            P(
              'Reagan\'s *"Evil Empire"* / SDI Address (1983) vs. Nuclear Freeze & Iran–Contra Findings',
              'Presidential Speech & Congressional Findings',
              'Analyze Reagan\'s strategic defense rationale alongside Nuclear Freeze warnings and congressional oversight critiques.'
            )
          ]
        ),
        S(
          'Gorbachev, Fall of the Wall & George H.W. Bush',
          [
            'After Mikhail Gorbachev launched glasnost & perestroika, summit diplomacy at the Reykjavik Summit produced the 1987 INF Treaty (1987) and Reagan\'s "Tear down this wall!" (1987) challenge.',
            'While China crushed protests at Tiananmen Square (1989), the Fall of the Berlin Wall (1989) and 1991 dissolution of the Soviet Union (1991) sparked debate in historiography: who ended the Cold War? (Reagan pressure vs. Gorbachev reform vs. internal Soviet collapse).',
            'President George H.W. Bush proclaimed a unipolar "New World Order" after expelling Iraq from Kuwait in Operation Desert Storm (Persian Gulf War 1991).',
            'Domestically, Bush signed the Americans with Disabilities Act (ADA, 1990), broke "read my lips: no new taxes," and confronted racial divisions after the 1991 police beating of Rodney King (1991).'
          ],
          [
            ['Mikhail Gorbachev', 'Last Soviet leader whose reforms and restraint enabled peaceful Cold War termination.'],
            ['glasnost & perestroika', 'Gorbachev\'s policies of political openness and economic restructuring.'],
            ['INF Treaty (1987)', '1987 treaty eliminating intermediate-range nuclear missiles in Europe.'],
            ['"Tear down this wall!" (1987)', 'Reagan\'s 1987 Berlin challenge to Gorbachev.'],
            ['Fall of the Berlin Wall (1989)', 'November 1989 opening of the Berlin Wall ending Cold War division.'],
            ['dissolution of the Soviet Union (1991)', 'December 1991 breakup of the USSR into 15 independent states.'],
            ['George H.W. Bush', '41st President presiding over the Cold War\'s end, the ADA, and the Gulf War.'],
            ['Persian Gulf War (1991)', '1991 coalition war liberating Kuwait from Iraqi invasion.'],
            ['Americans with Disabilities Act (ADA, 1990)', '1990 civil rights law prohibiting disability discrimination.'],
            ['Reykjavik Summit', '1986 U.S.–Soviet summit laying groundwork for deep nuclear reductions despite SDI deadlock.'],
            ['Tiananmen Square (1989)', '1989 Chinese military suppression of student pro-democracy protests.'],
            ['Operation Desert Storm', '1991 U.S.-led air and ground campaign liberating Kuwait.'],
            ['"read my lips: no new taxes"', 'Bush\'s 1988 campaign pledge broken in the 1990 bipartisan budget deal.'],
            ['Rodney King (1991)', '1991 videotaped police beating in Los Angeles whose 1992 acquittal sparked massive unrest.'],
            ['historiography: who ended the Cold War? (Reagan pressure vs. Gorbachev reform vs. internal Soviet collapse)', 'Scholarly debate weighing U.S. defense/diplomatic pressure, Gorbachev\'s refusal to use force in 1989, and decades of Soviet economic decay.'],
            ['unipolar "New World Order"', 'Post-1991 international system with the United States as the sole superpower, tested in the multilateral 1991 Gulf War.']
          ],
          ['hist-g11-u13-cold-war-end-map', 'hist-g11-u13-timeline'],
          [
            P(
              'Reagan\'s Berlin Wall Speech (1987) & Gorbachev\'s Final Address Dissolving the USSR (1991)',
              'Diplomatic Speeches',
              'Analyze how external Western pressure and internal Soviet reform converged to end 45 years of superpower rivalry.'
            )
          ]
        )
      ]
    )
  ]
};
