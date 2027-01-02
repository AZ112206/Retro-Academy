// u13-standard.mjs — Grade 11 U.S. History [Standard], Unit 13
// Unit 13: The 1970s & the Conservative Resurgence (1968 – 1992)
// 3 chapters (Ch. 38–40), 6 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 13: The 1970s & the Conservative Resurgence',
  summary:
    'How Nixon\'s détente and the Watergate scandal eroded public trust alongside 1970s stagflation and the Iran Hostage Crisis; how Ronald Reagan built a conservative coalition around tax cuts, deregulation, and social conservatism—with mixed results on debt and social crises; and how diplomacy with Mikhail Gorbachev and internal Soviet collapse ended the Cold War.',
  chapters: [
    C(
      'Nixon, Ford, Carter & the 1970s Crisis of Confidence (1968 – 1980)',
      'How did Watergate, stagflation, and international crises weaken Americans\' faith in the federal government—and set the stage for a conservative realignment?',
      R({
        vocabCheck: [
          'Richard Nixon',
          'détente',
          'Watergate scandal',
          'U.S. v. Nixon (1974)',
          'stagflation',
          'Iran Hostage Crisis (1979–81)',
          'New Right',
          'Moral Majority'
        ],
        checkUnderstanding: [
          'How did Richard Nixon pursue détente with his visit to China (1972) and SALT I—and why did the Watergate scandal force his resignation?',
          'How did the OPEC oil embargo (1973), stagflation, and the Iran Hostage Crisis (1979–81) overshadow Jimmy Carter\'s Camp David Accords (1978)?',
          'Why did the New Right and Moral Majority gain strength by 1980?'
        ],
        discussion: [
          'Why was the Supreme Court\'s unanimous ruling in U.S. v. Nixon (1974) so important for the rule of law and presidential accountability?'
        ]
      }),
      [
        S(
          'Nixon, Détente & the Watergate Scandal',
          [
            'In foreign policy, President Richard Nixon pursued détente—easing Cold War tensions through a historic 1972 visit to China (1972) and the SALT I arms-control treaty with the Soviet Union.',
            'At home, Nixon\'s reelection aides broke into Democratic headquarters at the Watergate complex, sparking the Watergate scandal and a White House cover-up.',
            'When Nixon claimed executive privilege to withhold secret Oval Office tapes, the Supreme Court ruled against him in U.S. v. Nixon (1974), leading to his 1974 resignation and the presidency of Gerald Ford.'
          ],
          [
            ['Richard Nixon', '37th U.S. President (1969–1974) who opened relations with China and became the only president to resign from office.'],
            ['détente', '1970s Cold War policy of relaxing tensions and negotiating arms agreements with the Soviet Union and China.'],
            ['SALT I', '1972 Strategic Arms Limitation Treaty freezing the number of U.S. and Soviet long-range nuclear missiles.'],
            ['visit to China (1972)', 'Nixon\'s groundbreaking 1972 trip to Beijing, opening diplomatic and trade ties with Communist China.'],
            ['Watergate scandal', '1972–1974 political scandal involving a break-in at Democratic headquarters and an illegal White House cover-up.'],
            ['executive privilege', 'Claim that a president may withhold confidential communications from Congress or the courts.'],
            ['U.S. v. Nixon (1974)', 'Unanimous 1974 Supreme Court decision ordering Nixon to hand over Watergate tapes, affirming that no president is above the law.'],
            ['resignation', 'Nixon\'s August 9, 1974 resignation to avoid near-certain impeachment and removal.'],
            ['Gerald Ford', '38th President (1974–1977) who took office after Nixon\'s resignation and controversially pardoned him.']
          ],
          [],
          [
            P(
              'Nixon\'s Defense of Executive Privilege vs. *U.S. v. Nixon* Unanimous Ruling (1974)',
              'Presidential Statement & Supreme Court Opinion',
              'Nixon argues tapes must remain secret to protect presidential advice, while Chief Justice Warren Burger rules that criminal justice outweighs generalized confidentiality.'
            )
          ]
        ),
        S(
          'Stagflation, Carter & the Rise of the New Right',
          [
            'During the 1970s, the OPEC oil embargo (1973) triggered gas lines and stagflation—a painful mix of rising prices and slow economic growth.',
            'President Jimmy Carter brokered the historic Camp David Accords (1978) between Egypt and Israel, but his presidency was battered by inflation and the 444-day Iran Hostage Crisis (1979–81).',
            'Frustrated by economic malaise and social change, fiscal and religious conservatives united in the New Right and Moral Majority, setting up a 1980 conservative shift.'
          ],
          [
            ['stagflation', 'Unusual 1970s economic crisis combining high inflation, high unemployment, and stagnant growth.'],
            ['OPEC oil embargo (1973)', '1973 decision by Arab oil-producing nations to halt oil shipments to the U.S., quadrupling fuel prices.'],
            ['Jimmy Carter', '39th U.S. President (1977–1981) who championed human rights and Middle East peace amid 1970s economic crises.'],
            ['Camp David Accords (1978)', '1978 peace framework brokered by President Carter leading to a treaty between Egypt and Israel.'],
            ['Iran Hostage Crisis (1979–81)', '444-day standoff after Iranian revolutionaries seized the U.S. embassy in Tehran and held 52 Americans hostage.'],
            ['New Right', 'Grassroots conservative movement uniting anti-tax activists, evangelical Christians, and Cold War hawks in the late 1970s.'],
            ['Moral Majority', 'Political organization founded by Jerry Falwell in 1979 mobilizing evangelical Christians against abortion, feminism, and secularism.']
          ],
          ['hist-g11-u13-reagan-coalition-diagram'],
          [
            P(
              'Jimmy Carter\'s *"Crisis of Confidence"* Speech (1979) vs. Ronald Reagan\'s 1980 Debate Close',
              'Presidential Address & Debate Closing',
              'Carter urges Americans to conserve energy and confront spiritual malaise, while Reagan asks voters simply: "Are you better off than you were four years ago?"'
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
          'Ronald Reagan',
          'Reaganomics',
          'supply-side ("trickle-down") economics',
          'deregulation',
          'national debt',
          'Sandra Day O\'Connor',
          'War on Drugs',
          'HIV/AIDS crisis'
        ],
        checkUnderstanding: [
          'How did Reaganomics—using supply-side ("trickle-down") economics, the Economic Recovery Tax Act (1981), deregulation, and breaking the PATCO strike (1981)—change U.S. policy while tripling the national debt?',
          'How did Reagan\'s appointment of Sandra Day O\'Connor and support from the Religious Right reshape the courts and social policy?',
          'How did the War on Drugs, the HIV/AIDS crisis, ACT UP, and Geraldine Ferraro\'s 1984 nomination reflect major 1980s social debates?'
        ],
        discussion: [
          'What were the biggest successes and biggest costs of Reaganomics during the 1980s?'
        ]
      }),
      [
        S(
          'Reaganomics, Deregulation & the National Debt',
          [
            'Winning the Election of 1980, Ronald Reagan promised smaller government and launched Reaganomics based on supply-side ("trickle-down") economics—slashing top income tax rates in the Economic Recovery Tax Act (1981) and cutting business regulation through deregulation.',
            'Reagan also weakened organized labor\'s leverage by firing over 11,000 striking air-traffic controllers in the 1981 PATCO strike (1981).',
            'Inflation fell and the economy rebounded after 1983, yet steep tax cuts combined with massive defense spending and untouched Social Security/Medicare nearly tripled the national debt and widened income inequality.'
          ],
          [
            ['Ronald Reagan', '40th U.S. President (1981–1989) whose tax cuts, deregulation, and Cold War buildup defined 1980s conservatism.'],
            ['Election of 1980', 'Landslide 1980 election bringing Ronald Reagan to the White House and Republicans to a Senate majority.'],
            ['Reaganomics', 'Reagan\'s economic program combining tax cuts, business deregulation, domestic budget cuts, and high defense spending.'],
            ['supply-side ("trickle-down") economics', 'Theory arguing that cutting taxes on businesses and high earners spurs investment, jobs, and growth for everyone.'],
            ['Economic Recovery Tax Act (1981)', '1981 law cutting federal income tax rates by 25% over three years.'],
            ['deregulation', 'Reduction or removal of federal rules on banking, airlines, telecommunications, and environmental standards.'],
            ['PATCO strike (1981)', '1981 air-traffic controllers\' strike broken when Reagan fired over 11,000 federal workers, accelerating union decline.'],
            ['national debt', 'Total money owed by the federal government, which rose from roughly $900 billion in 1981 to ~$2.7 trillion by 1989.']
          ],
          ['hist-g11-u13-debt-deficit-chart'],
          [
            P(
              'Reagan\'s First Inaugural (*"Government Is the Problem"*, 1981) vs. Critique of Inequality & Debt',
              'Inaugural Address & Economic Critique',
              'Reagan declares government is not the solution to economic trouble, while critics warn tax cuts and rising debt enrich top earners while straining public programs.'
            )
          ]
        ),
        S(
          'Social Conservatism, the Courts & the 1980s Home Front',
          [
            'Backed by the Religious Right, Reagan appointed conservative judges—including Sandra Day O\'Connor, the first woman on the Supreme Court—while Democrats nominated Geraldine Ferraro as the first woman major-party vice-presidential candidate in 1984.',
            'To combat crime and drug abuse, the government expanded the War on Drugs with harsh mandatory prison sentences that fell disproportionately on Black and Latino communities.',
            'Meanwhile, as the deadly HIV/AIDS crisis emerged in the 1980s, delayed federal action prompted grassroots groups like ACT UP to stage bold protests demanding research funding and healthcare access.'
          ],
          [
            ['Religious Right', 'Politically active evangelical and traditionalist coalition advocating conservative judicial appointments and social policies.'],
            ['Sandra Day O\'Connor', 'First woman appointed to the U.S. Supreme Court, nominated by Ronald Reagan in 1981.'],
            ['War on Drugs', '1980s federal anti-drug campaign emphasizing strict law enforcement and mandatory minimum prison sentences.'],
            ['HIV/AIDS crisis', 'Deadly viral epidemic emerging in the 1980s that killed tens of thousands of Americans amid slow initial government action.'],
            ['ACT UP', 'AIDS Coalition to Unleash Power, activist group founded in 1987 using direct-action protests to demand AIDS treatment and funding.'],
            ['Geraldine Ferraro', 'New York congresswoman nominated by Democrats in 1984 as the first woman on a major-party presidential ticket.'],
            ['immigration reform', '1986 Simpson–Mazzoli Act granting legal status to ~2.7 million undocumented immigrants while penalizing employers who hired unauthorized workers.']
          ],
          [],
          [
            P(
              'Moral Majority Defense of Traditional Values vs. ACT UP / AIDS Activist Testimony',
              'Movement Statement & Activist Testimony',
              'Moral Majority leaders call for returning to traditional family morality, while ACT UP activists demand urgent federal medical research and end-of-stigma care.'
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
          '"Evil Empire" speech',
          'Strategic Defense Initiative (SDI / "Star Wars")',
          'Iran–Contra affair',
          'Mikhail Gorbachev',
          'glasnost & perestroika',
          'Fall of the Berlin Wall (1989)',
          'dissolution of the Soviet Union (1991)',
          'Persian Gulf War (1991)'
        ],
        checkUnderstanding: [
          'How did Reagan\'s "Evil Empire" speech, military buildup, Strategic Defense Initiative (SDI / "Star Wars"), and Reagan Doctrine escalate Cold War pressure—and why did the Iran–Contra affair erupt?',
          'How did Mikhail Gorbachev\'s glasnost & perestroika, the INF Treaty (1987), and Reagan\'s "Tear down this wall!" (1987) lead to the Fall of the Berlin Wall (1989) and dissolution of the Soviet Union (1991)?',
          'How did President George H.W. Bush lead the Persian Gulf War (1991) abroad and sign the Americans with Disabilities Act (ADA, 1990) at home?'
        ],
        discussion: [
          'Who deserves the most credit for ending the Cold War—Reagan\'s military pressure and diplomacy, Mikhail Gorbachev\'s reforms, or internal Soviet economic collapse?'
        ]
      }),
      [
        S(
          'The "Evil Empire," SDI & Iran–Contra',
          [
            'Early in his presidency, Reagan called the Soviet Union an "Evil Empire" speech, launched a massive military buildup, and proposed the Strategic Defense Initiative (SDI / "Star Wars") to shoot down nuclear missiles from space.',
            'Under the Reagan Doctrine, the U.S. backed anti-communist fighters worldwide, including the Contras in Nicaragua.',
            'When White House aides secretly sold weapons to Iran to free hostages and illegally funneled the profits to the Contras, the 1986 Iran–Contra affair rocked Reagan\'s second term.'
          ],
          [
            ['"Evil Empire" speech', 'Reagan\'s 1983 address framing the Cold War in stark moral terms against Soviet communism.'],
            ['military buildup', 'Huge 1980s expansion of U.S. defense spending on bombers, missiles, and naval fleets.'],
            ['Strategic Defense Initiative (SDI / "Star Wars")', '1983 Reagan proposal for a space-based missile defense shield against nuclear attack.'],
            ['Reagan Doctrine', 'Policy of supplying weapons and aid to anti-communist rebels fighting Soviet-backed governments.'],
            ['Iran–Contra affair', '1985–1987 scandal in which Reagan aides secretly sold arms to Iran and diverted profits to Nicaraguan Contras.'],
            ['Contras', 'U.S.-backed rebel forces fighting Nicaragua\'s leftist Sandinista government in the 1980s.']
          ],
          [],
          [
            P(
              'Reagan\'s *"Evil Empire"* / SDI Address (1983) vs. Nuclear Freeze & Iran–Contra Findings',
              'Presidential Speech & Congressional Findings',
              'Reagan argues SDI will make nuclear weapons obsolete, while Nuclear Freeze advocates warn of an arms race and Congress condemns Iran–Contra\'s covert defiance of law.'
            )
          ]
        ),
        S(
          'Gorbachev, Fall of the Wall & George H.W. Bush',
          [
            'In 1985, new Soviet leader Mikhail Gorbachev launched glasnost & perestroika to open political speech and reform the stagnant Soviet economy, signing the 1987 INF Treaty (1987) with Reagan to eliminate intermediate-range nuclear missiles.',
            'Following Reagan\'s 1987 challenge—"Tear down this wall!" (1987)—peaceful revolutions swept Eastern Europe, culminating in the Fall of the Berlin Wall (1989) and the 1991 dissolution of the Soviet Union (1991).',
            'At home and abroad, President George H.W. Bush signed the landmark Americans with Disabilities Act (ADA, 1990) and led an international coalition to liberate Kuwait in the 1991 Persian Gulf War (1991).'
          ],
          [
            ['Mikhail Gorbachev', 'Last Soviet leader (1985–1991) whose reforms and nuclear treaties helped bring a peaceful end to the Cold War.'],
            ['glasnost & perestroika', 'Gorbachev\'s twin reforms of political "openness" (glasnost) and economic "restructuring" (perestroika).'],
            ['INF Treaty (1987)', '1987 U.S.–Soviet treaty eliminating an entire class of intermediate-range nuclear missiles in Europe.'],
            ['"Tear down this wall!" (1987)', 'Reagan\'s famous 1987 Berlin speech challenging Gorbachev to dismantle the Berlin Wall.'],
            ['Fall of the Berlin Wall (1989)', 'November 9, 1989 opening of the Berlin Wall by celebrating crowds, symbolizing the end of Cold War division.'],
            ['dissolution of the Soviet Union (1991)', 'December 1991 breakup of the USSR into 15 independent republics, formally ending the Cold War.'],
            ['George H.W. Bush', '41st U.S. President (1989–1993) who oversaw the end of the Cold War, the ADA, and the Persian Gulf War.'],
            ['Persian Gulf War (1991)', '1991 U.S.-led coalition war that expelled Iraqi forces from Kuwait.'],
            ['Americans with Disabilities Act (ADA, 1990)', 'Landmark 1990 civil rights law prohibiting discrimination against people with disabilities and requiring accessible public spaces.']
          ],
          ['hist-g11-u13-cold-war-end-map'],
          [
            P(
              'Reagan\'s Berlin Wall Speech (1987) & Gorbachev\'s Final Address Dissolving the USSR (1991)',
              'Diplomatic Speeches',
              'Reagan challenges Moscow to prove reform by tearing down the Berlin Wall, while Gorbachev resigns in 1991 hoping the new republics find peace and democracy.'
            )
          ]
        )
      ]
    )
  ]
};
