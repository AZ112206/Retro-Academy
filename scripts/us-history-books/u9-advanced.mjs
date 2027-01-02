// u9-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 9
// Unit 9: The Great Depression & the New Deal (1929 – 1941)
// 2 chapters (Ch. 25–26), 4 sections. Structural, constitutional, and political-realignment depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: The Great Depression & the New Deal',
  summary:
    'An analytical study of the Great Depression and the New Deal from 1929 to 1941: how unequal wealth, Federal Reserve tightening, global debt collapse, and Smoot–Hawley turned Black Tuesday into systemic depression; how the Dust Bowl, Mexican Repatriation, and racial disparities reshaped communities; how the First and Second New Deals built a liberal welfare state while excluding domestic/farm workers; and how left/right critics, the Court-Packing crisis, and the New Deal Coalition realigned American politics.',
  chapters: [
    C(
      'The Stock Market Crash & the Great Depression (1929 – 1933)',
      'What caused the Great Depression, how did it devastate diverse American communities, and why did Herbert Hoover\'s response fall short?',
      R({
        vocabCheck: [
          'Black Tuesday (Oct. 29, 1929) & buying on margin',
          'unequal wealth distribution & overproduction & underconsumption',
          'Federal Reserve tightening & bank runs',
          'global debt cycle (Dawes Plan collapse) & Hawley–Smoot retaliation',
          'Herbert Hoover, "rugged individualism" & Reconstruction Finance Corp. (RFC)',
          'Bonus Army (1932) & Hoovervilles',
          'Dust Bowl, ecological mismanagement (deep plowing) & Route 66 migration',
          'Mexican Repatriation & gendered survival strategies',
          'Black unemployment disparity ("last hired, first fired") & Scottsboro Boys (1931)',
          'Eleanor Roosevelt & Indian Reorganization Act (preview)'
        ],
        timelineOrder: [
          '1929: Unequal wealth distribution and buying on margin collide with Federal Reserve tightening, culminating in Black Tuesday (Oct. 29, 1929).',
          '1930: Smoot–Hawley Tariff (1930) triggers Hawley–Smoot retaliation, accelerating the global debt cycle (Dawes Plan collapse) and bank runs.',
          '1931: Mass unemployment (~25%) climbs; Scottsboro Boys (1931) trial exposes Jim Crow injustice as Mexican Repatriation expands.',
          '1932 (Early): Ecological mismanagement (deep plowing) and Great Plains drought spark the Dust Bowl; Hoover signs the Reconstruction Finance Corp. (RFC).',
          '1932 (Summer–Fall): Federal troops disperse the Bonus Army (1932); voters reject Hoovervilles and elect Franklin D. Roosevelt.',
          '1933: Mass unemployment (~25%) peaks as Eleanor Roosevelt and FDR prepare the New Deal (causal chain: structural fragility + policy errors → systemic collapse → 1932 electoral repudiation).'
        ],
        visualAnalysis: [
          'Examine the Unemployment & Dow Jones Chart (hist-g11-u9-depression-chart): Trace how Federal Reserve tightening, bank runs, and the 1937–1938 Roosevelt Recession shaped unemployment between 1929 and 1941.',
          'Analyze the Dust Bowl Map (hist-g11-u9-dust-bowl-map): Explain how ecological mismanagement (deep plowing) and Great Plains drought triggered Route 66 migration alongside coerced Mexican Repatriation.'
        ],
        sourceAnalysis: [
          'Compare Herbert Hoover\'s 1928 "rugged individualism" speech with a 1932 Bonus Army veteran eyewitness account: How did Hoover\'s ideological fear of federal bureaucracy collide with veterans\' demands for immediate relief?',
          'Compare Dorothea Lange\'s "Migrant Mother" context with Mexican Repatriation family testimony: How do both sources reveal the intersection of economic collapse, migration, and racialized state policy?'
        ],
        checkUnderstanding: [
          'How did unequal wealth distribution, Federal Reserve tightening, the global debt cycle (Dawes Plan collapse), and Hawley–Smoot retaliation interact to turn the 1929 crash into a decade-long depression?',
          'Why did Hoover\'s Reconstruction Finance Corp. (RFC) trickle-down relief and dispersal of the Bonus Army (1932) destroy his political credibility?',
          'Explain how ecological mismanagement (deep plowing) caused the Dust Bowl, and compare Okie Route 66 migration with Mexican Repatriation and gendered survival strategies.',
          'How did Black unemployment disparity ("last hired, first fired") and the Scottsboro Boys (1931) shape civil rights mobilization on the eve of the New Deal?'
        ],
        discussion: [
          'Structured Debate 1 — Causes of the Great Depression: Was the Great Depression primarily caused by domestic structural flaws (unequal wealth distribution, overproduction, margin debt) or by policy failures (Federal Reserve tightening, Smoot–Hawley, and global debt collapse)?',
          'Structured Debate 2 — Hoover\'s Legacy: Was Herbert Hoover a rigid laissez-faire ideologue, or an activist president trapped by outdated fiscal orthodoxy and a global financial crisis?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1929 – 1933): Evaluate the relative importance of domestic structural weaknesses versus federal and international policy failures in causing and deepening the Great Depression between 1929 and 1933, and analyze how the crisis reshaped marginalized communities (Okies, Mexican Americans, Black workers, and women).'
      }),
      [
        S(
          'Causes of the Crash & Hoover\'s Response',
          [
            'Structural flaws—unequal wealth distribution, farm debt, and overproduction & underconsumption—left the economy reliant on buying on margin until Federal Reserve tightening pricked the bubble on Black Tuesday (Oct. 29, 1929).',
            'As bank runs destroyed credit, the Smoot–Hawley Tariff (1930) provoked Hawley–Smoot retaliation, accelerating the global debt cycle (Dawes Plan collapse) and paralyzing world trade.',
            'Guided by "rugged individualism," Herbert Hoover waited until 1932 to form the Reconstruction Finance Corp. (RFC) for trickle-down relief to banks and railroads.',
            'When troops dispersed the Bonus Army (1932) outside Washington\'s Hoovervilles, public anger guaranteed a sweeping Democratic victory in November 1932.'
          ],
          [
            ['Great Depression', 'Severe 1929–1941 global economic contraction marked by deflation, bank failures, and mass unemployment.'],
            ['Black Tuesday (Oct. 29, 1929)', 'Climactic stock market sell-off shattering speculative confidence.'],
            ['buying on margin', 'Leveraged stock purchasing with borrowed credit that magnified losses during the crash.'],
            ['bank runs', 'Mass depositor withdrawals collapsing over 9,000 uninsured banks.'],
            ['Herbert Hoover', '31st President whose voluntary and corporate-loan strategies failed to arrest the downturn.'],
            ['"rugged individualism"', 'Hoover\'s philosophy favoring self-reliance and private charity over direct federal relief.'],
            ['Hoovervilles', 'Depression shantytowns symbolizing Hoover\'s perceived indifference.'],
            ['overproduction & underconsumption', 'Imbalance between booming industrial/farm output and stagnant worker/farmer purchasing power.'],
            ['Smoot–Hawley Tariff (1930)', '1930 tariff hike raising U.S. duties to historic levels during a global downturn.'],
            ['Reconstruction Finance Corp. (RFC)', '1932 federal lending agency aiding banks, railroads, and insurers.'],
            ['Bonus Army (1932)', 'Thousands of WWI veterans marching on Washington for early bonuses, dispersed by General MacArthur\'s troops.'],
            ['trickle-down relief', 'Hoover\'s approach of stabilizing financial institutions rather than funding direct household relief.'],
            ['Federal Reserve tightening', '1928–1931 interest-rate hikes and refusal to rescue failing banks, contracting the money supply and deepening deflation.'],
            ['global debt cycle (Dawes Plan collapse)', 'Collapse of U.S. loans to Germany, halting German reparations and Allied war-debt payments across Europe.'],
            ['Hawley–Smoot retaliation', 'Wave of foreign tariff barriers erected in response to Smoot–Hawley, slashing U.S. exports by more than half.'],
            ['unequal wealth distribution', 'Concentration of 1920s income in the top 1%, limiting broad consumer demand once credit tightened.']
          ],
          ['hist-g11-u9-depression-chart'],
          [
            P(
              'Herbert Hoover\'s *"Rugged Individualism"* Speech (1928) vs. Bonus Army Veteran Account (1932)',
              'Campaign Speech & Veteran Testimony',
              'Analyze how Hoover\'s defense of limited federal government collided with veterans\' demands for direct relief during the 1932 collapse.'
            )
          ]
        ),
        S(
          'The Human Toll & the Dust Bowl',
          [
            'With mass unemployment (~25%) filling breadlines / soup kitchens, gendered survival strategies saw women stretching household budgets and taking low-wage clerical or domestic jobs while male breadwinners lost industrial work.',
            'Black unemployment disparity ("last hired, first fired") and the Scottsboro Boys (1931) case underscored systemic racism, while local authorities forced roughly one million people south during Mexican Repatriation.',
            'On the Plains, ecological mismanagement (deep plowing) combined with Great Plains drought to unleash the Dust Bowl, pushing Okies down Route 66 migration corridors documented by Dorothea Lange ("Migrant Mother").',
            'First Lady Eleanor Roosevelt championed marginalized groups—foreshadowing the Indian Reorganization Act (preview) and FDR\'s fireside chats (preview).'
          ],
          [
            ['Dust Bowl', '1930s ecological disaster of drought and severe wind erosion across the Southern Plains.'],
            ['Okies', 'Displaced Plains farm families migrating west to California and the Pacific Northwest.'],
            ['Great Plains drought', 'Multi-year 1930s drought turning exposed topsoil into choking dust storms.'],
            ['breadlines / soup kitchens', 'Emergency food lines run by private charities and cities.'],
            ['mass unemployment (~25%)', 'Peak 1933 jobless rate affecting roughly 13 million workers.'],
            ['Dorothea Lange ("Migrant Mother")', 'Documentary photographer whose 1936 portrait captured migrant desperation and dignity.'],
            ['Mexican Repatriation', 'Coerced and forced 1930s removal of roughly one million Mexican immigrants and Mexican American citizens.'],
            ['Black unemployment disparity ("last hired, first fired")', 'Racial job and relief discrimination leaving Black urban unemployment near 50%.'],
            ['Scottsboro Boys (1931)', 'Landmark Alabama case exposing Jim Crow injustice and expanding Sixth and Fourteenth Amendment jury/counsel rights.'],
            ['Eleanor Roosevelt', 'First Lady who pushed FDR toward civil rights, women\'s appointments, and youth relief.'],
            ['fireside chats (preview)', 'FDR\'s radio broadcasts explaining federal emergency measures directly to citizens.'],
            ['ecological mismanagement (deep plowing)', 'Replacement of deep-rooted native buffalo grass with mechanized wheat plowing, leaving topsoil vulnerable to drought winds.'],
            ['Route 66 migration', 'Highway corridor carrying hundreds of thousands of Plains migrants from Oklahoma and Texas to California\'s Central Valley.'],
            ['Indian Reorganization Act (preview)', '1934 "Indian New Deal" law reversing Dawes Act allotments and restoring tribal self-government.'],
            ['gendered survival strategies', 'Women\'s household resourcefulness—canning, sewing, taking clerical/service jobs—that kept families afloat when heavy industry collapsed.']
          ],
          ['hist-g11-u9-dust-bowl-map'],
          [
            P(
              'Dorothea Lange\'s *"Migrant Mother"* (1936) & Mexican Repatriation Family Testimony',
              'Documentary Photograph & Oral History',
              'Analyze how Lange\'s photograph and Mexican American deportation testimonies reveal racialized and gendered dimensions of 1930s displacement.'
            )
          ]
        )
      ]
    ),
    C(
      'FDR, the New Deal & Its Critics (1933 – 1941)',
      'How did the First and Second New Deals expand federal power through Relief, Recovery, and Reform—and what were the limits and criticisms of Roosevelt\'s agenda?',
      R({
        vocabCheck: [
          'First Hundred Days (Relief, Recovery, Reform) & fireside chats',
          'FDIC, SEC, CCC, PWA, TVA & WPA',
          'AAA, NRA & Indian Reorganization Act (1934)',
          'Social Security Act (1935) & exclusion of domestic/farm workers',
          'Wagner Act (unions), CIO (John L. Lewis) & sit-down strikes (Flint)',
          'Fair Labor Standards Act (minimum wage) & Keynesian economics',
          'Eleanor Roosevelt & Black Cabinet (Mary McLeod Bethune) & New Deal Coalition',
          'Huey Long ("Share Our Wealth"), Charles Coughlin & Francis Townsend',
          'American Liberty League, Schechter Poultry v. U.S. & U.S. v. Butler',
          'Court-Packing Plan (1937), conservative coalition, Roosevelt Recession & WWII end'
        ],
        timelineOrder: [
          '1929: Black Tuesday (Oct. 29, 1929) shatters financial markets and launches the Great Depression.',
          '1932: Bonus Army (1932) dispersal and economic collapse lead to FDR\'s election.',
          '1933: First Hundred Days pass bank holiday, FDIC, CCC, AAA, NRA, PWA, and TVA; 1934 brings the SEC and Indian Reorganization Act (1934).',
          '1935: Schechter Poultry v. U.S. voids the NRA; Second New Deal passes WPA, Social Security Act (1935), and Wagner Act (unions) alongside the Black Cabinet.',
          '1937: Sit-down strikes (Flint) succeed; Court-Packing Plan (1937) triggers a constitutional crisis and fuels the conservative coalition during the Roosevelt Recession.',
          '1941: WWII as the true end of the Depression closes 12 years of slump while leaving a permanent liberal welfare state (causal chain: emergency relief → contested structural reform → wartime full employment).'
        ],
        visualAnalysis: [
          'Examine the Alphabet Soup Matrix (hist-g11-u9-alphabet-soup-matrix) and Unit 9 Horizontal Timeline (hist-g11-u9-timeline): Trace the shift from First New Deal recovery codes (NRA/AAA) to Second New Deal institutional reforms (Social Security, Wagner Act) and explain why domestic/farm exclusions persisted.',
          'Analyze the Court-Packing Cartoon (hist-g11-u9-court-packing-cartoon) and Critics Matrix (hist-g11-u9-critics-matrix): How did pressure from Huey Long and Francis Townsend on the left and the Supreme Court and American Liberty League on the right reshape FDR\'s strategy?'
        ],
        sourceAnalysis: [
          'Compare FDR\'s 1933 First Inaugural Address with a Social Security worker eligibility critique: How does FDR justify broad executive action while Black and agricultural advocates expose the racialized compromises embedded in 1935 legislation?',
          'Compare Huey Long\'s 1934 "Every Man a King" speech with FDR\'s 1937 Court-Packing Fireside Chat: How do both leaders frame constitutional power and economic fairness in very different ways?'
        ],
        checkUnderstanding: [
          'How did the New Deal Coalition—including the realignment of Black voters to the Democratic Party—emerge alongside Eleanor Roosevelt & Black Cabinet (Mary McLeod Bethune) and the Indian Reorganization Act (1934), despite the exclusion of domestic/farm workers from Social Security?',
          'How did the CIO (John L. Lewis), sit-down strikes (Flint), Wagner Act (unions), and Fair Labor Standards Act (minimum wage) reshape industrial labor?',
          'Why did FDR\'s Court-Packing Plan (1937) provoke a constitutional crisis & checks and balances backlash and help forge a bipartisan conservative coalition in Congress?',
          'Why did the Roosevelt Recession (1937–38) validate Keynesian economics (deficit spending), and why do historians view WWII as the true end of the Depression?'
        ],
        discussion: [
          'Structured Debate 1 — Transformation vs. Limitation: Did the New Deal fundamentally transform American capitalism and racial/gender hierarchies, or did it primarily save capitalism while preserving Jim Crow exclusions?',
          'Structured Debate 2 — Constitutional Checks (1937): Was FDR\'s Court-Packing Plan a legitimate response to an obstructionist Supreme Court, or a dangerous threat to constitutional checks and balances?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1929 – 1941): Evaluate the extent to which the New Deal transformed the role of the federal government and realigned American politics between 1929 and 1941 while leaving key structural inequalities unresolved. Synthesize Relief/Recovery/Reform agencies, the Second New Deal (Social Security, Wagner Act, CIO), left/right critics, the Court-Packing crisis, racial exclusions, and the New Deal Coalition.'
      }),
      [
        S(
          'The First & Second New Deals ("3 R\'s")',
          [
            'Using fireside chats to steady public nerves, Franklin D. Roosevelt (FDR) launched the First Hundred Days for Relief, Recovery, Reform—enacting the bank holiday, FDIC, SEC, CCC, PWA, TVA, AAA, and NRA, plus the 1934 Indian Reorganization Act (1934) reversing Dawes Act allotments.',
            'In the Second New Deal, FDR embraced Keynesian economics (deficit spending), creating the WPA, the Wagner Act (unions), the Social Security Act (1935), and the Fair Labor Standards Act (minimum wage).',
            'Guided by Eleanor Roosevelt & Black Cabinet (Mary McLeod Bethune), millions of Black voters joined the New Deal Coalition—even as Southern Democrats forced the exclusion of domestic/farm workers from Social Security and minimum-wage laws and federal housing agencies practiced redlining.',
            'Together, these programs established a federal safety net while revealing the political compromises required to pass legislation through a Jim Crow-era Congress.'
          ],
          [
            ['Franklin D. Roosevelt (FDR)', '32nd President whose New Deal built the modern federal regulatory and welfare state.'],
            ['First Hundred Days', '1933 legislative burst enacting 15 major New Deal measures.'],
            ['Relief, Recovery, Reform', 'Three-pronged New Deal strategy addressing immediate hardship, economic revival, and long-term safeguards.'],
            ['bank holiday', '1933 emergency closure of U.S. banks to restore solvency and stop runs.'],
            ['FDIC', 'Federal Deposit Insurance Corporation insuring personal bank accounts.'],
            ['CCC', 'Civilian Conservation Corps employing young men in conservation work.'],
            ['PWA', 'Public Works Administration financing major public infrastructure.'],
            ['TVA', 'Tennessee Valley Authority bringing flood control and hydroelectric power to the rural South.'],
            ['WPA', 'Works Progress Administration employing 8.5 million Americans across construction and cultural projects.'],
            ['Social Security Act (1935)', '1935 social-insurance statute establishing retirement pensions and unemployment aid.'],
            ['Wagner Act (unions)', '1935 National Labor Relations Act guaranteeing union organizing and collective bargaining.'],
            ['AAA (Agricultural Adjustment Act)', '1933 farm-subsidy program that raised prices while often displacing tenant farmers.'],
            ['NRA', 'National Recovery Administration setting industry wage and price codes until 1935.'],
            ['SEC', 'Securities and Exchange Commission regulating stock markets and corporate disclosures.'],
            ['Fair Labor Standards Act (minimum wage)', '1938 statute setting federal minimum-wage, overtime, and child-labor standards.'],
            ['Keynesian economics (deficit spending)', 'Fiscal policy using federal deficit spending to stimulate aggregate demand during recessions.'],
            ['fireside chats', 'FDR\'s direct radio broadcasts building popular trust for New Deal policies.'],
            ['Eleanor Roosevelt & Black Cabinet (Mary McLeod Bethune)', 'Informal network of Black federal advisers—led by educator Mary McLeod Bethune and backed by Eleanor Roosevelt—pushing for equitable New Deal relief.'],
            ['New Deal Coalition', 'Durable Democratic electoral alliance of urban ethnics, union workers, Southern whites, Northern Black voters, and intellectuals.'],
            ['Indian Reorganization Act (1934)', '"Indian New Deal" statute ending Dawes Act land allotments and restoring tribal self-government.'],
            ['exclusion of domestic/farm workers from Social Security', 'Concession to Southern Democrats that omitted agricultural and domestic laborers—excluding roughly two-thirds of Black workers in 1935.']
          ],
          ['hist-g11-u9-alphabet-soup-matrix'],
          [
            P(
              'FDR\'s First Inaugural Address (1933) & Social Security Worker Eligibility Critique',
              'Inaugural Speech & Policy Critique',
              'Analyze FDR\'s mandate for broad executive action alongside NAACP critiques of the Social Security Act\'s agricultural and domestic exclusions.'
            )
          ]
        ),
        S(
          'Critics, the Supreme Court & the New Deal\'s Legacy',
          [
            'Populist critics on the left—Huey Long ("Share Our Wealth"), Francis Townsend, and Charles Coughlin—pushed FDR leftward, while the conservative American Liberty League and Supreme Court rulings in Schechter Poultry v. U.S. and U.S. v. Butler attacked New Deal overreach.',
            'FDR\'s 1937 Court-Packing Plan (1937) triggered a constitutional crisis & checks and balances backlash and helped forge a conservative coalition in Congress—even as the Court pivoted to uphold Social Security and the Wagner Act.',
            'In industry, John L. Lewis\'s CIO (John L. Lewis) won historic union recognition via sit-down strikes (Flint), while the realignment of Black voters to the Democratic Party reshaped national elections.',
            'After the 1937–1938 Roosevelt Recession (1937–38) exposed the danger of premature budget cuts, historians note WWII as the true end of the Depression—leaving behind an enduring liberal welfare state.'
          ],
          [
            ['Huey Long ("Share Our Wealth")', 'Louisiana senator proposing steep wealth taxes to fund guaranteed family incomes.'],
            ['Charles Coughlin', 'Radio priest whose broadcasts attacked New Deal banking policies before turning antisemitic and isolationist.'],
            ['Francis Townsend', 'Physician whose $200/month pension plan spurred federal old-age insurance.'],
            ['Court-Packing Plan (1937)', 'FDR\'s defeated 1937 bill to expand the Supreme Court up to 15 justices.'],
            ['Schechter Poultry v. U.S.', '1935 Supreme Court ruling striking down the NRA\'s code-making authority.'],
            ['liberal welfare state', 'Permanent federal commitment to social insurance, labor rights, and economic regulation.'],
            ['American Liberty League', 'Conservative business coalition opposing New Deal spending and labor protections.'],
            ['U.S. v. Butler', '1936 Supreme Court ruling invalidating the AAA\'s processing tax.'],
            ['Roosevelt Recession (1937–38)', 'Economic downturn triggered when FDR cut relief spending in 1937, reinforcing Keynesian arguments.'],
            ['CIO (John L. Lewis)', 'Congress of Industrial Organizations organizing mass-production workers across skill and racial lines.'],
            ['sit-down strikes (Flint)', '1936–1937 General Motors occupation winning UAW recognition.'],
            ['constitutional crisis & checks and balances', '1937 clash over judicial independence in which Congress blocked FDR\'s attempt to alter Supreme Court composition.'],
            ['conservative coalition in Congress', 'Cross-party alliance of Southern Democrats and conservative Republicans that blocked most new domestic reforms after 1937.'],
            ['realignment of Black voters to the Democratic Party', 'Historic 1936 shift of Northern Black voters away from the "Party of Lincoln" toward FDR\'s New Deal Coalition.'],
            ['WWII as the true end of the Depression', 'Massive 1940–1941 defense mobilization that finally eliminated mass unemployment where peacetime New Deal spending had fallen short.']
          ],
          ['hist-g11-u9-court-packing-cartoon', 'hist-g11-u9-critics-matrix', 'hist-g11-u9-timeline'],
          [
            P(
              'Huey Long\'s *"Every Man a King"* Speech (1934) vs. FDR\'s *"Court-Packing"* Fireside Chat (1937)',
              'Radio Address & Fireside Chat',
              'Analyze Long\'s populist wealth-redistribution appeal alongside FDR\'s constitutional defense of judicial reform.'
            )
          ]
        )
      ]
    )
  ]
};
