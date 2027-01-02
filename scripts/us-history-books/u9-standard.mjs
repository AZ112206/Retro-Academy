// u9-standard.mjs — Grade 11 U.S. History [Standard], Unit 9
// Unit 9: The Great Depression & the New Deal (1929 – 1941)
// 2 chapters (Ch. 25–26), 4 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: The Great Depression & the New Deal',
  summary:
    'What caused the 1929 Stock Market Crash and the Great Depression, how the Dust Bowl and mass unemployment devastated families, and how Franklin D. Roosevelt\'s First and Second New Deals expanded federal Relief, Recovery, and Reform—while facing critics from both the left and right, Supreme Court challenges, and uneven racial and labor exclusions.',
  chapters: [
    C(
      'The Stock Market Crash & the Great Depression (1929 – 1933)',
      'What caused the Great Depression, how did it devastate diverse American communities, and why did Herbert Hoover\'s response fall short?',
      R({
        vocabCheck: [
          'Great Depression',
          'Black Tuesday (Oct. 29, 1929)',
          'buying on margin',
          'bank runs',
          '"rugged individualism"',
          'Hoovervilles',
          'Dust Bowl'
        ],
        checkUnderstanding: [
          'How did buying on margin, Black Tuesday (Oct. 29, 1929), and bank runs turn a stock crash into the Great Depression?',
          'Why did Herbert Hoover\'s belief in "rugged individualism" make Americans blame him for Hoovervilles?',
          'How did the Dust Bowl and Great Plains drought force Okies to leave their farms while cities saw breadlines / soup kitchens and mass unemployment (~25%)?'
        ],
        discussion: [
          'Why did Americans living in Hoovervilles feel that Herbert Hoover\'s "rugged individualism" was not enough to solve a nationwide economic collapse?'
        ]
      }),
      [
        S(
          'Causes of the Crash & Hoover\'s Response',
          [
            'In the late 1920s, risky buying on margin inflated stock prices far above real company earnings, ending in panic on Black Tuesday (Oct. 29, 1929).',
            'Terrified depositors triggered nationwide bank runs that wiped out savings, closed thousands of banks, and plunged the nation into the Great Depression.',
            'President Herbert Hoover believed in "rugged individualism"—preferring voluntary charity and business cooperation over direct federal relief—so desperate families living in shantytowns bitterly nicknamed them Hoovervilles.'
          ],
          [
            ['Great Depression', 'Severe global economic collapse from 1929 to 1941 marked by bank failures, plummeting production, and mass unemployment.'],
            ['Black Tuesday (Oct. 29, 1929)', 'Day of record stock-market panic when 16 million shares were dumped, wiping out billions in paper wealth.'],
            ['buying on margin', 'Borrowing money from a broker to buy stocks with only a small cash down payment.'],
            ['bank runs', 'Panicked crowds rushing to withdraw savings all at once, forcing banks with depleted cash to fail.'],
            ['Herbert Hoover', '31st U.S. President (1929–1933) whose cautious, voluntary response failed to halt the Great Depression.'],
            ['"rugged individualism"', 'Hoover\'s philosophy that citizens and local charities—not direct federal handouts—should solve economic hardship.'],
            ['Hoovervilles', 'Makeshift shantytowns of scrap wood and tin built by homeless Americans during the Great Depression.']
          ],
          ['hist-g11-u9-depression-chart'],
          [
            P(
              'Herbert Hoover\'s *"Rugged Individualism"* Speech (1928) vs. Bonus Army Veteran Account (1932)',
              'Campaign Speech & Veteran Testimony',
              'Hoover warns that direct federal aid weakens self-reliance, while a 1932 Bonus Army veteran describes camping with his family in Washington before troops cleared the encampment.'
            )
          ]
        ),
        S(
          'The Human Toll & the Dust Bowl',
          [
            'By 1933, mass unemployment (~25%) left millions of workers waiting in breadlines / soup kitchens for food, with Black and Mexican American workers often hit hardest by job losses.',
            'On the Southern Plains, years of Great Plains drought and over-plowed soil created the Dust Bowl—massive dust storms that buried crops and ruined thousands of family farms.',
            'Hundreds of thousands of displaced Plains families—often called Okies—packed into battered cars for California, where photographer Dorothea Lange ("Migrant Mother") captured their struggle for survival.'
          ],
          [
            ['Dust Bowl', '1930s ecological disaster of severe drought and choking dust storms across Oklahoma, Texas, Kansas, Colorado, and New Mexico.'],
            ['Okies', 'Nickname for displaced Plains farm families—many from Oklahoma and Arkansas—who migrated west seeking farmwork.'],
            ['Great Plains drought', 'Multi-year dry spell in the 1930s that turned stripped prairie topsoil into towering "black blizzards."'],
            ['breadlines / soup kitchens', 'Free food lines run by charities and cities for unemployed families during the 1930s.'],
            ['mass unemployment (~25%)', 'Peak 1933 joblessness affecting one in four American workers, alongside widespread wage cuts.'],
            ['Dorothea Lange ("Migrant Mother")', 'Documentary photographer whose 1936 portrait of Florence Owens Thompson became the iconic image of Depression hardship.']
          ],
          ['hist-g11-u9-dust-bowl-map'],
          [
            P(
              'Dorothea Lange\'s *"Migrant Mother"* (1936) & Mexican Repatriation Family Testimony',
              'Documentary Photograph & Oral History',
              'Lange\'s portrait captures a mother\'s quiet resilience in a California pea-pickers\' camp, while Mexican American families recount being pressured or deported out of the Southwest.'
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
          'Franklin D. Roosevelt (FDR)',
          'First Hundred Days',
          'Relief, Recovery, Reform',
          'FDIC',
          'Social Security Act (1935)',
          'Wagner Act (unions)',
          'Huey Long ("Share Our Wealth")',
          'Court-Packing Plan (1937)'
        ],
        checkUnderstanding: [
          'How did Franklin D. Roosevelt (FDR) use the First Hundred Days, bank holiday, FDIC, CCC, PWA, TVA, and WPA to deliver Relief, Recovery, Reform?',
          'How did the Social Security Act (1935) and Wagner Act (unions) create a lasting liberal welfare state—while still leaving out domestic and farm workers?',
          'Why did critics like Huey Long ("Share Our Wealth"), Charles Coughlin, Francis Townsend, and the Supreme Court (Schechter Poultry v. U.S.) challenge FDR\'s New Deal?'
        ],
        discussion: [
          'Did the New Deal give the federal government too much power, or did the Great Depression require bold national action like Social Security and the WPA?'
        ]
      }),
      [
        S(
          'The First & Second New Deals ("3 R\'s")',
          [
            'Elected in 1932, Franklin D. Roosevelt (FDR) promised a "New Deal" focused on Relief, Recovery, Reform, launching his First Hundred Days with a national bank holiday and the FDIC to restore trust in banks.',
            'Alphabet agencies put millions to work: the CCC hired young men for conservation, the PWA and WPA built schools, bridges, and murals, and the TVA brought flood control and electricity to the rural South.',
            'In the Second New Deal, FDR signed the Wagner Act (unions) protecting workers\' right to organize and the Social Security Act (1935) for old-age pensions and unemployment insurance—though Southern lawmakers insisted on excluding domestic and agricultural workers, leaving out many Black and Hispanic workers.'
          ],
          [
            ['Franklin D. Roosevelt (FDR)', '32nd U.S. President (1933–1945) who led the nation through the Great Depression and World War II.'],
            ['First Hundred Days', 'Burst of 15 major laws passed in spring 1933 during FDR\'s opening months in office.'],
            ['Relief, Recovery, Reform', 'The "3 R\'s" of the New Deal: immediate aid for the unemployed (Relief), restarting the economy (Recovery), and preventing future crashes (Reform).'],
            ['bank holiday', '1933 temporary four-day closure of all U.S. banks so federal inspectors could reopen only sound institutions.'],
            ['FDIC', 'Federal Deposit Insurance Corporation, created in 1933 to insure personal bank deposits and stop bank runs.'],
            ['CCC', 'Civilian Conservation Corps, employing young men in forestry, park trails, and flood-control camps.'],
            ['PWA', 'Public Works Administration, funding large-scale bridges, dams, hospitals, and schools.'],
            ['TVA', 'Tennessee Valley Authority, building hydroelectric dams to modernize and electrify the impoverished Tennessee Valley.'],
            ['WPA', 'Works Progress Administration, employing 8.5 million Americans on roads, airports, public art, and theater projects.'],
            ['Social Security Act (1935)', 'Landmark 1935 law creating federal retirement pensions, unemployment insurance, and aid for dependent children and disabled citizens.'],
            ['Wagner Act (unions)', '1935 National Labor Relations Act guaranteeing workers\' right to form unions and bargain collectively.']
          ],
          ['hist-g11-u9-alphabet-soup-matrix'],
          [
            P(
              'FDR\'s First Inaugural Address (1933) & Social Security Worker Eligibility Critique',
              'Inaugural Speech & Policy Critique',
              'FDR rallies Americans that "the only thing we have to fear is fear itself," while civil rights leaders point out that excluding farm and domestic workers leaves most Black workers uncovered.'
            )
          ]
        ),
        S(
          'Critics, the Supreme Court & the New Deal\'s Legacy',
          [
            'Critics attacked from both sides: Huey Long ("Share Our Wealth"), radio priest Charles Coughlin, and Francis Townsend argued FDR did too little for the poor and elderly, while conservatives warned of excessive federal spending.',
            'When the Supreme Court struck down major New Deal laws in Schechter Poultry v. U.S., FDR proposed his 1937 Court-Packing Plan (1937) to add up to six justices—a move Congress rejected to protect checks and balances.',
            'Even though full employment did not return until World War II, the New Deal built a lasting liberal welfare state that reshaped Americans\' expectations of government.'
          ],
          [
            ['Huey Long ("Share Our Wealth")', 'Louisiana senator who proposed taxing large fortunes to guarantee every family a $5,000 home and annual income.'],
            ['Charles Coughlin', 'Detroit radio priest who initially backed FDR before attacking New Deal banking policies to millions of listeners.'],
            ['Francis Townsend', 'California physician who proposed $200 monthly government pensions for citizens over age 60, spurring Social Security.'],
            ['Court-Packing Plan (1937)', 'FDR\'s controversial 1937 proposal to appoint up to six additional Supreme Court justices for justices over age 70.'],
            ['Schechter Poultry v. U.S.', '1935 Supreme Court ruling striking down the National Recovery Administration (NRA) as an unconstitutional delegation of power.'],
            ['liberal welfare state', 'System in which the federal government accepts ongoing responsibility for economic stability, labor rights, and citizens\' basic security.']
          ],
          [],
          [
            P(
              'Huey Long\'s *"Every Man a King"* Speech (1934) vs. FDR\'s *"Court-Packing"* Fireside Chat (1937)',
              'Radio Address & Fireside Chat',
              'Long demands sweeping wealth redistribution to end poverty, while FDR argues an aging Supreme Court is blocking democratic laws needed for national recovery.'
            )
          ]
        )
      ]
    )
  ]
};
