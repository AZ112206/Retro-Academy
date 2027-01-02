// u10-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 10
// Unit 10: World War II (1939 – 1945)
// 4 chapters (Ch. 27–30), 8 sections. Constitutional, diplomatic, and historiographical depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 10: World War II',
  summary:
    'An analytical study of World War II from 1939 to 1945: how Nye Committee isolationism gave way to Lend-Lease, the Atlantic Charter, and Pearl Harbor; how corporate-government mobilization ended the Great Depression while Executive Order 9066, Korematsu, Zoot Suit Riots, and Double V struggles exposed racial contradictions; how Allied strategy, Holocaust refugee barriers, and Nuremberg reshaped Europe; and how Pacific island-hopping, the Manhattan Project, and Yalta/Potsdam launched the nuclear age and Early Cold War.',
  chapters: [
    C(
      'From Isolationism to Pearl Harbor (1933 – 1941)',
      'Why did the United States cling to neutrality during the 1930s, and how did escalating global aggression pull the nation into World War II?',
      R({
        vocabCheck: [
          'isolationism, Nye Committee & Neutrality Acts',
          'appeasement, Adolf Hitler, Benito Mussolini & Hideki Tojo',
          'Quarantine Speech (FDR), Cash and Carry & Destroyers-for-Bases deal',
          'America First Committee (Charles Lindbergh) vs. Lend-Lease Act (1941)',
          'Four Freedoms speech, arsenal of democracy & Atlantic Charter (1941)',
          'Selective Service Act (1940) & mobilization readiness gap',
          'Good Neighbor Policy (background) & Tripartite Pact',
          'Rape of Nanjing (context) & U.S. oil & steel embargo on Japan',
          'failed diplomatic negotiations (1941) & Pearl Harbor (Dec. 7, 1941)',
          'shift in U.S. public opinion overnight & declaration of war'
        ],
        timelineOrder: [
          '1934–1937: Nye Committee hearings reinforce isolationism and Neutrality Acts; Japan\'s Rape of Nanjing (context) accompanies FDR\'s 1937 Quarantine Speech.',
          '1939–1940: European appeasement fails; Cash and Carry, Destroyers-for-Bases deal, Selective Service Act (1940), and Tripartite Pact reshape alliances.',
          '1941 (Jan.–Aug.): FDR\'s Four Freedoms speech and Lend-Lease Act (1941) ("arsenal of democracy") overcome America First Committee opposition before the Atlantic Charter (1941).',
          '1941 (Summer–Fall): U.S. oil & steel embargo on Japan leads to failed diplomatic negotiations (1941) amid a U.S. mobilization readiness gap.',
          '1941 (Dec. 7): Pearl Harbor ("a date which will live in infamy") causes a shift in U.S. public opinion overnight.',
          '1941 (Dec. 8–11): Congress passes the declaration of war, uniting Allies against the Axis Powers (causal chain: 1930s isolationism → incremental Allied aid → Pacific embargo & two-ocean war).'
        ],
        visualAnalysis: [
          'Examine Dr. Seuss\'s PM Editorial Cartoons (hist-g11-u10-dr-seuss-cartoon): How did Seuss challenge the America First Committee in 1941 while reproducing anti-Japanese caricatures in 1942?',
          'Cross-reference the cartoons with Section 27.1 and 27.2: How did wartime propaganda both build anti-fascist resolve and erode civil liberties at home?'
        ],
        sourceAnalysis: [
          'Compare FDR\'s 1941 Four Freedoms / Lend-Lease address with Charles Lindbergh\'s America First speech: How do both speakers invoke American democracy and security to reach opposite conclusions on intervention?',
          'Compare FDR\'s December 8, 1941 War Message with a Pearl Harbor eyewitness account: How did the shock of Battleship Row bridge deep partisan divisions over isolationism?'
        ],
        checkUnderstanding: [
          'How did the Nye Committee findings and 1930s Neutrality Acts shape FDR\'s cautious shift through the Quarantine Speech, Cash and Carry, and Destroyers-for-Bases deal?',
          'How did the Four Freedoms speech, "arsenal of democracy" rhetoric, and Atlantic Charter (1941) define U.S. war aims even before Pearl Harbor?',
          'Why did failed diplomatic negotiations (1941) following the U.S. oil & steel embargo on Japan culminate in Pearl Harbor (Dec. 7, 1941)?',
          'What mobilization readiness gap did the United States face in December 1941 despite the Selective Service Act (1940), and how did the shift in U.S. public opinion overnight enable total mobilization?'
        ],
        discussion: [
          'Structured Debate 1 — Backdoor to War or Necessary Deterrence: Was FDR\'s Lend-Lease policy and 1941 oil embargo on Japan a prudent defense of global security, or an avoidable provocation of a two-front war?',
          'Structured Debate 2 — Public Opinion & Leadership: Should presidents lead public opinion toward international intervention (as FDR did in 1940–1941), or remain strictly bound by isolationist congressional majorities?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1933 – 1945): Evaluate the extent to which World War II transformed the United States\' global role and domestic civil rights landscape between 1933 and 1945. Analyze the shift from Nye Committee isolationism to Lend-Lease and Pearl Harbor, home-front mobilization versus Executive Order 9066 and Double V activism, Allied diplomacy (Yalta/Potsdam), and the atomic/UN transition.'
      }),
      [
        S(
          'Global Fascism & U.S. Neutrality',
          [
            'Driven by the Nye Committee\'s claim that bankers and arms makers dragged America into WWI, 1930s isolationism produced the Neutrality Acts—even as Adolf Hitler, Benito Mussolini, and Hideki Tojo exploited European appeasement.',
            'Starting with his 1937 Quarantine Speech (FDR), Roosevelt worked around restrictions via Cash and Carry, the 1940 Destroyers-for-Bases deal, and the Selective Service Act (1940).',
            'Over protests from Charles Lindbergh and the America First Committee, FDR\'s Four Freedoms speech framed the Lend-Lease Act (1941) as making the U.S. the "arsenal of democracy."',
            'In August 1941, FDR and Churchill issued the Atlantic Charter (1941), committing to self-determination and postwar collective security months before U.S. entry.'
          ],
          [
            ['isolationism', '1930s foreign-policy consensus opposing European alliances and foreign wars.'],
            ['Adolf Hitler', 'Nazi dictator whose expansionism ignited World War II in Europe.'],
            ['Benito Mussolini', 'Italian fascist dictator aligned with Nazi Germany.'],
            ['Hideki Tojo', 'Japanese prime minister and army general who authorized the Pearl Harbor strike.'],
            ['appeasement', 'Conceding territory to fascist aggressors (such as the 1938 Munich Agreement) to avoid war.'],
            ['Neutrality Acts', '1935–1937 statutes restricting U.S. arms sales and loans to warring nations.'],
            ['Cash and Carry', '1939 revision permitting cash arms purchases carried on foreign vessels.'],
            ['Lend-Lease Act (1941)', '1941 program supplying Allies on credit, ending effective U.S. neutrality.'],
            ['America First Committee', 'Non-interventionist coalition opposing U.S. aid to Britain in 1940–1941.'],
            ['Charles Lindbergh', 'Prominent aviator and America First speaker urging U.S. hemispheric defense only.'],
            ['Quarantine Speech (FDR)', '1937 address calling for international "quarantine" of lawless aggressor states.'],
            ['Selective Service Act (1940)', 'First peacetime U.S. military draft (1940).'],
            ['Atlantic Charter (1941)', '1941 Anglo-American statement of postwar principles including self-determination and free trade.'],
            ['Nye Committee', '1934–1936 Senate investigation blaming munitions makers and banks for U.S. WWI entry, fueling Neutrality Acts.'],
            ['Destroyers-for-Bases deal', '1940 executive agreement trading 50 aging U.S. destroyers to Britain for leases on Caribbean and Atlantic naval bases.'],
            ['Four Freedoms speech', 'FDR\'s January 1941 address defining freedom of speech, worship, from want, and from fear as universal goals.'],
            ['arsenal of democracy', 'FDR\'s 1940 radio phrase calling on American factories to supply Britain against Nazi Germany.']
          ],
          ['hist-g11-u10-dr-seuss-cartoon'],
          [
            P(
              'FDR\'s *"Four Freedoms"* / Lend-Lease Speech (1941) vs. Charles Lindbergh\'s America First Speech',
              'Presidential Address & Isolationist Speech',
              'Analyze how FDR\'s universalist Four Freedoms clashed with Lindbergh\'s Fortress America isolationism.'
            )
          ]
        ),
        S(
          'Pearl Harbor & Entering the War',
          [
            'While FDR\'s Good Neighbor Policy (background) strengthened Western Hemisphere ties, Japanese atrocities in the Rape of Nanjing (context), the 1940 Tripartite Pact, and the U.S. oil & steel embargo on Japan drove Pacific tensions to the brink.',
            'During failed diplomatic negotiations (1941), Washington demanded Japanese withdrawal from China and Indochina while Tokyo refused to abandon its empire.',
            'On December 7, 1941, Japan bombed Pearl Harbor (Dec. 7, 1941), sparking a shift in U.S. public opinion overnight as isolationists rallied behind FDR\'s "a date which will live in infamy" declaration of war.',
            'Entering the Axis Powers vs. Allies conflict, the U.S. had to rapidly overcome a daunting mobilization readiness gap across two oceans.'
          ],
          [
            ['Pearl Harbor (Dec. 7, 1941)', 'Surprise Japanese carrier strike on Oahu that crippled the U.S. Pacific battleship fleet.'],
            ['"a date which will live in infamy"', 'FDR\'s December 8, 1941 condemnation of Japan\'s attack.'],
            ['Axis Powers vs. Allies', 'Germany, Italy, and Japan versus the U.S., Britain, USSR, China, and Allied partners.'],
            ['declaration of war', 'December 8, 1941 congressional war vote against Japan, followed by German/Italian declarations on December 11.'],
            ['U.S. oil & steel embargo on Japan', '1941 U.S. asset freeze and petroleum embargo cutting off Japan\'s vital war fuel.'],
            ['Rape of Nanjing (context)', '1937–1938 mass atrocities by Japanese forces in China that hardened U.S. opposition.'],
            ['Tripartite Pact', '1940 military pact aligning Germany, Italy, and Japan.'],
            ['Good Neighbor Policy (background)', 'FDR\'s non-interventionist Latin American policy securing hemispheric cooperation before WWII.'],
            ['failed diplomatic negotiations (1941)', 'Late 1941 talks in Washington deadlocked over U.S. demands for Japanese withdrawal from China and Indochina.'],
            ['shift in U.S. public opinion overnight', 'Immediate collapse of the America First movement after Pearl Harbor, uniting Congress and the public for total war.'],
            ['mobilization readiness gap', 'Severe shortage of trained troops, tanks, and two-ocean naval escorts in late 1941 despite the 1940 draft.']
          ],
          [],
          [
            P(
              'FDR\'s War Message (Dec. 8, 1941) & Pearl Harbor Eyewitness Account',
              'Presidential Address & Survivor Testimony',
              'Pair FDR\'s call for national resolve with a Battleship Row survivor\'s account of the December 7 attack.'
            )
          ]
        )
      ]
    ),
    C(
      'The WWII Home Front — Opportunity & Injustice (1941 – 1945)',
      'How did wartime mobilization pull the U.S. out of the Great Depression and expand opportunities for women and minorities—while also producing stark civil-liberties violations?',
      R({
        vocabCheck: [
          'War Production Board, cost-plus contracts & corporate–government partnership',
          'OPA (price controls), rationing, Office of War Information (OWI) & Smith–Connally Act',
          'defense boom (West/South), demographic shift to Sunbelt cities & postwar economic boom roots',
          'Rosie the Riveter & Bracero Program (Bracero labor conditions)',
          'Executive Order 9066 & Japanese American internment/incarceration',
          'Korematsu v. United States (1944) & constitutionality of military necessity',
          'Civil Liberties Act of 1988 (legacy) & 442nd Regimental Combat Team',
          'Double V Campaign & racial contradictions ("fighting fascism abroad, Jim Crow at home")',
          'Executive Order 8802 (FEPC), A. Philip Randolph & second Great Migration',
          'Zoot Suit Riots (1943), Detroit Race Riot (1943), Tuskegee Airmen & Navajo Code Talkers'
        ],
        timelineOrder: [
          '1941: A. Philip Randolph wins Executive Order 8802 (FEPC); Pearl Harbor launches cost-plus contracts and the corporate–government partnership.',
          '1942: Executive Order 9066 initiates Japanese American incarceration; Bracero Program begins; second Great Migration and demographic shift to Sunbelt cities accelerate.',
          '1943: Racial clashes erupt in the Zoot Suit Riots (1943) and Detroit Race Riot (1943); Congress passes the Smith–Connally Act.',
          '1944: War output marks the end of Great Depression and plants postwar economic boom roots; Supreme Court upholds removal in Korematsu v. United States (1944).',
          '1945: 442nd Regimental Combat Team, Tuskegee Airmen, and Navajo Code Talkers complete distinguished service.',
          '1988: Civil Liberties Act of 1988 (legacy) issues formal apology and reparations for Executive Order 9066 (causal chain: wartime mobilization → demographic & economic transformation → civil rights & constitutional reckoning).'
        ],
        visualAnalysis: [
          'Examine the Wartime Production Chart (hist-g11-u10-production-chart): Explain how cost-plus contracts and the corporate–government partnership drove record output and planted postwar economic boom roots.',
          'Analyze the Executive Order 9066 Map (hist-g11-u10-internment-map): Trace the West Coast exclusion zone and 10 WRA camps, and connect the map to Korematsu v. United States (1944) and the Civil Liberties Act of 1988 (legacy).'
        ],
        sourceAnalysis: [
          'Compare the Rosie the Riveter propaganda poster with a female shipyard worker oral history: How did federal OWI messaging celebrate women\'s wartime labor while leaving wage gaps and postwar expectations unresolved?',
          'Compare the Korematsu v. United States (1944) majority opinion with Justice Robert Jackson\'s dissent (and incarceree diaries): How did Jackson critique the constitutionality of military necessity?'
        ],
        checkUnderstanding: [
          'How did cost-plus contracts, the corporate–government partnership, revenue/tax expansion, and the demographic shift to Sunbelt cities plant postwar economic boom roots?',
          'Analyze the constitutionality of military necessity in Korematsu v. United States (1944) and explain why Congress later passed the Civil Liberties Act of 1988 (legacy).',
          'How did the second Great Migration, Double V Campaign, and Executive Order 8802 (FEPC) confront racial contradictions ("fighting fascism abroad, Jim Crow at home")?',
          'How did the Zoot Suit Riots (1943), Detroit Race Riot (1943), and Bracero labor conditions reveal persistent racial hierarchy on the home front?'
        ],
        discussion: [
          'Structured Debate 1 — Economic Legacy: Did the WWII corporate–government partnership and cost-plus contracts strengthen the New Deal\'s liberal state, or shift economic power back toward giant corporations?',
          'Structured Debate 2 — Civil Liberties in Wartime: Why did the Supreme Court defer to Executive Order 9066 in Korematsu, and what lessons does the Civil Liberties Act of 1988 offer for national security crises?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1941 – 1945): Evaluate the extent to which the WWII home front expanded economic and social opportunities for women and racial minorities while intensifying civil-liberties violations and racial conflict between 1941 and 1945. Synthesize cost-plus mobilization, Rosie the Riveter, the Bracero Program, Executive Order 8802 and Double V, Zoot Suit/Detroit riots, and Executive Order 9066 / Korematsu.'
      }),
      [
        S(
          'Mobilization, Rationing & Women at Work',
          [
            'Driven by cost-plus contracts guaranteeing firms expenses plus profit, the corporate–government partnership under the War Production Board ended the Great Depression and planted postwar economic boom roots.',
            'The OPA (price controls), rationing, victory gardens, war bonds, revenue/tax expansion, Office of War Information (OWI), and Smith–Connally Act managed inflation, morale, and strikes.',
            'A massive defense boom (West/South) triggered a lasting demographic shift to Sunbelt cities across California, Texas, and the Pacific Northwest.',
            'Six million women entered the workforce as Rosie the Riveter, while the Bracero Program recruited Mexican agricultural workers.'
          ],
          [
            ['War Production Board', 'Federal board directing wartime industrial conversion and raw-material allocation.'],
            ['rationing', 'Coupon limits on scarce consumer goods such as fuel, sugar, meat, and tires.'],
            ['victory gardens', 'Home gardens producing ~40% of wartime U.S. vegetables.'],
            ['war bonds', 'Federal savings bonds financing the war and curbing inflation.'],
            ['Rosie the Riveter', 'Iconic symbol of women working in wartime heavy industry.'],
            ['OPA (price controls)', 'Office of Price Administration managing prices, rents, and rationing.'],
            ['end of Great Depression', 'Full employment achieved by 1943–1944 through defense spending.'],
            ['Office of War Information (OWI)', 'Federal propaganda agency shaping wartime posters, radio, and film.'],
            ['defense boom (West/South)', 'Concentration of military bases, aircraft plants, and shipyards in Western and Southern states.'],
            ['Bracero Program', '1942 bilateral agreement importing Mexican workers for U.S. farms and railroads.'],
            ['revenue/tax expansion', '1942 Revenue Act introducing payroll withholding and broadening income-tax coverage.'],
            ['Smith–Connally Act', '1943 law authorizing government seizure of struck war industries.'],
            ['cost-plus contracts', 'Federal procurement contracts reimbursing corporations for all production costs plus a guaranteed profit percentage to speed conversion.'],
            ['corporate–government partnership', 'Close wartime collaboration between Washington agencies and major industrial corporations ("dollar-a-year" executives).'],
            ['demographic shift to Sunbelt cities', 'Wartime migration of millions to Los Angeles, San Diego, Houston, Seattle, and Atlanta, permanently shifting U.S. population and political clout.'],
            ['postwar economic boom roots', 'Accumulated household war-bond savings, industrial capacity, and pent-up consumer demand that powered 1950s prosperity.']
          ],
          ['hist-g11-u10-production-chart'],
          [
            P(
              'Rosie the Riveter Propaganda Poster & Female Shipyard Worker Oral History',
              'Wartime Poster & Oral History',
              'Analyze how OWI imagery celebrated female factory labor while oral histories reveal unequal pay and postwar displacement.'
            )
          ]
        ),
        S(
          'Japanese American Incarceration, Double V & Civil Rights',
          [
            'Executive Order 9066 forced ~120,000 people into Japanese American internment/incarceration camps—upheld in Korematsu v. United States (1944) over the constitutionality of military necessity, even as the 442nd Regimental Combat Team fought heroically and Congress later passed the Civil Liberties Act of 1988 (legacy).',
            'Facing racial contradictions ("fighting fascism abroad, Jim Crow at home"), A. Philip Randolph won Executive Order 8802 (FEPC), fueling the Double V Campaign alongside the Tuskegee Airmen and Navajo Code Talkers.',
            'Millions of Black Southerners joined the second Great Migration to Northern and Western defense hubs, where housing and job competition sparked the 1943 Detroit Race Riot.',
            'In Los Angeles, servicemen attacked Mexican American youths in the Zoot Suit Riots (1943) while farmworkers endured harsh Bracero labor conditions.'
          ],
          [
            ['Executive Order 9066', '1942 presidential order authorizing mass removal of Japanese Americans from the West Coast.'],
            ['Japanese American internment/incarceration', 'Confinement of ~120,000 Japanese Americans in 10 WRA camps without charges.'],
            ['Korematsu v. United States (1944)', '6–3 Supreme Court decision upholding Japanese American exclusion.'],
            ['Double V Campaign', 'Black campaign for victory against fascism abroad and racism at home.'],
            ['Tuskegee Airmen', 'Celebrated Black Army Air Forces fighter pilots in Europe.'],
            ['Navajo Code Talkers', 'Navajo Marines whose unwritten language secured Pacific communications.'],
            ['A. Philip Randolph', 'Labor leader whose threatened 1941 March on Washington secured Executive Order 8802.'],
            ['Executive Order 8802 (FEPC)', '1941 order barring racial discrimination in defense industries.'],
            ['Zoot Suit Riots (1943)', '1943 Los Angeles assaults by servicemen on Mexican American youths.'],
            ['Detroit Race Riot (1943)', 'Deadly June 1943 riot over jobs and housing that killed 34 people.'],
            ['442nd Regimental Combat Team', 'Nisei unit that became the most decorated regiment for its size in U.S. history.'],
            ['Bracero labor conditions', 'Low wages, poor housing, and wage-withholding abuses faced by many Bracero workers.'],
            ['second Great Migration', 'Wartime movement of over 1.5 million Black Southerners to Northern, Midwestern, and Pacific Coast cities.'],
            ['racial contradictions ("fighting fascism abroad, Jim Crow at home")', 'Stark gap between U.S. anti-Nazi rhetoric and segregated blood banks, military units, and housing at home.'],
            ['constitutionality of military necessity', 'Korematsu doctrine deferring to executive/military claims of wartime danger—later repudiated as a grave constitutional error.'],
            ['Civil Liberties Act of 1988 (legacy)', '1988 federal statute formally apologizing for Japanese American incarceration and awarding $20,000 reparations to surviving detainees.']
          ],
          ['hist-g11-u10-internment-map'],
          [
            P(
              '*Korematsu v. United States* Majority Opinion (1944) vs. Justice Robert Jackson\'s Dissent',
              'Supreme Court Opinions',
              'Analyze Justice Black\'s deference to "military necessity" against Justice Jackson\'s warning that validating racial exclusion sets a permanent constitutional precedent.'
            )
          ]
        )
      ]
    ),
    C(
      'The European & North African Theaters (1942 – 1945)',
      'How did the Allies coordinate strategy across North Africa, Italy, and Western Europe to defeat Nazi Germany—and what did the liberation of Europe reveal?',
      R({
        vocabCheck: [
          '"Europe First" strategy, Battle of the Atlantic & Big Three tensions (second front delay)',
          'Operation Torch, North Africa (El Alamein) & Sicily & Italian Campaign',
          'Stalingrad (Eastern Front context), Tehran Conference & Yalta Conference',
          'D-Day (June 6, 1944), Normandy & Battle of the Bulge',
          'strategic bombing (Dresden/Germany) & unconditional surrender policy',
          'V-E Day (May 8, 1945), Harry S. Truman & postwar division of Germany',
          'Holocaust, Nuremberg Laws & Auschwitz–Birkenau (6 million Jews + targeted groups)',
          'SS St. Louis (1939), Refugee quotas & State Department visa barriers',
          'public awareness vs. government action, War Refugee Board (1944) & Auschwitz rail-line bombing debate',
          'liberation of camps, Nuremberg Trials & precedent of "crimes against humanity"'
        ],
        timelineOrder: [
          '1935–1939: Nuremberg Laws strip Jewish citizenship; State Department visa barriers turn away the SS St. Louis (1939).',
          '1942–1943: Battle of the Atlantic turns; Allies launch Operation Torch and the Sicily & Italian Campaign as Stalingrad halts Germany\'s Eastern advance.',
          '1943–1944 (Early): Tehran Conference resolves Big Three tensions (second front delay); War Refugee Board (1944) forms amid the Auschwitz rail-line bombing debate.',
          '1944 (June–Dec.): D-Day (June 6, 1944) lands at Normandy; Allies repel the Battle of the Bulge.',
          '1945 (Feb.–May): Strategic bombing (Dresden/Germany) precedes Yalta Conference, liberation of camps, and V-E Day (May 8, 1945) under unconditional surrender policy.',
          '1945 (Late): Postwar division of Germany begins as Nuremberg Trials establish the precedent of "crimes against humanity" (causal chain: coalition strategy → military victory → moral & legal reckoning).'
        ],
        visualAnalysis: [
          'Examine the European & North African Theater Map (hist-g11-u10-europe-theater-map): Analyze how Operation Torch, Italy, Normandy, and Soviet advances from Stalingrad reflected both coalition coordination and Big Three tensions (second front delay).',
          'Cross-reference the map with Section 29.2: How did the geography of Axis-occupied Europe shape both the Auschwitz rail-line bombing debate and the 1945 liberation of camps?'
        ],
        sourceAnalysis: [
          'Compare General Eisenhower\'s June 1944 D-Day Order of the Day with an infantry soldier\'s letter from Normandy: How do strategic command rhetoric and frontline experience complement each other?',
          'Compare 1945 Allied camp liberator testimony with the debate over U.S. refugee policy (SS St. Louis): How does the 1945 shock of liberation contrast with prewar public awareness vs. government action?'
        ],
        checkUnderstanding: [
          'How did Big Three tensions (second front delay) and the unconditional surrender policy shape Allied strategy from Operation Torch and Italy to D-Day (June 6, 1944)?',
          'What moral and strategic debates surrounded strategic bombing (Dresden/Germany) and the postwar division of Germany agreed at the Yalta Conference?',
          'Why did State Department visa barriers, Refugee quotas, and the gap between public awareness vs. government action limit U.S. rescue before the War Refugee Board (1944)—and what arguments shaped the Auschwitz rail-line bombing debate?',
          'How did the Nuremberg Trials establish the precedent of "crimes against humanity"?'
        ],
        discussion: [
          'Structured Debate 1 — Strategic Bombing & Unconditional Surrender: Did Allied strategic bombing (Dresden/Germany) and the unconditional surrender policy shorten the war, or inflict disproportionate civilian destruction?',
          'Structured Debate 2 — U.S. Response to the Holocaust: Could the Roosevelt administration and War Department have saved significantly more lives by relaxing State Department visa barriers or bombing Auschwitz rail lines?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1939 – 1946): Evaluate how Allied coalition diplomacy and military strategy defeated Nazi Germany while revealing sharp tensions over second-front timing, strategic bombing, and the U.S. response to the Holocaust. Synthesize Operation Torch, Stalingrad, D-Day, Yalta, SS St. Louis visa barriers, the War Refugee Board, and the Nuremberg Trials.'
      }),
      [
        S(
          '"Europe First," D-Day & Victory in Europe',
          [
            'Committing to a "Europe First" strategy and an unconditional surrender policy, the Allies won the Battle of the Atlantic while Soviet forces shattered German armies at Stalingrad (Eastern Front context).',
            'Big Three tensions (second front delay) grew as Eisenhower launched Operation Torch in North Africa (El Alamein) and the Sicily & Italian Campaign before the Tehran Conference locked in a cross-Channel assault.',
            'On D-Day (June 6, 1944), Allied troops stormed Normandy, backed by devastating strategic bombing (Dresden/Germany), and defeated Germany\'s Battle of the Bulge.',
            'At the Yalta Conference, FDR, Churchill, and Stalin planned the postwar division of Germany before Harry S. Truman presided over V-E Day (May 8, 1945).'
          ],
          [
            ['"Europe First" strategy', 'Allied priority on defeating Nazi Germany before Japan.'],
            ['Dwight D. Eisenhower', 'Supreme Allied Commander in Europe.'],
            ['North Africa (El Alamein)', '1942–1943 Allied desert victories securing the Mediterranean.'],
            ['D-Day (June 6, 1944)', 'June 6, 1944 Allied amphibious invasion of Normandy.'],
            ['Normandy', 'Northern French coast breached by Allied forces on D-Day.'],
            ['Battle of the Bulge', 'December 1944 German Ardennes counteroffensive defeated by Allied forces.'],
            ['V-E Day (May 8, 1945)', 'Victory in Europe Day marking Germany\'s surrender.'],
            ['Yalta Conference', 'February 1945 Big Three summit mapping German occupation, Eastern European elections, and Soviet Pacific entry.'],
            ['Battle of the Atlantic', 'Naval campaign defeating German U-boats via convoys, radar, and sonar.'],
            ['Operation Torch', 'November 1942 Allied invasion of French North Africa.'],
            ['Sicily & Italian Campaign', '1943–1945 Allied campaign up the Italian peninsula.'],
            ['Stalingrad (Eastern Front context)', '1942–1943 Soviet encirclement and defeat of Germany\'s Sixth Army.'],
            ['Tehran Conference', '1943 Big Three summit setting the D-Day timetable.'],
            ['Harry S. Truman', 'Vice President who became president on April 12, 1945.'],
            ['Big Three tensions (second front delay)', 'Stalin\'s suspicion that the U.S. and Britain delayed invading France until 1944 while the USSR bore the brunt of German casualties.'],
            ['strategic bombing (Dresden/Germany)', 'Massive Allied air raids on German cities and infrastructure—including the controversial 1945 firebombing of Dresden—killing hundreds of thousands of civilians.'],
            ['unconditional surrender policy', '1943 Casablanca policy requiring total Axis capitulation without negotiated terms.'],
            ['postwar division of Germany', 'Yalta agreement splitting defeated Germany and Berlin into four Allied occupation zones (U.S., British, French, Soviet).']
          ],
          ['hist-g11-u10-europe-theater-map'],
          [
            P(
              'General Eisenhower\'s D-Day Order of the Day (June 6, 1944) & Infantry Soldier\'s Letter',
              'Military Order & Soldier Letter',
              'Analyze Eisenhower\'s strategic command address alongside a frontline infantryman\'s account of Omaha Beach.'
            )
          ]
        ),
        S(
          'The Holocaust & U.S. Response',
          [
            'Escalating from the 1935 Nuremberg Laws, the Nazi Holocaust murdered 6 million Jews + targeted groups in concentration & extermination camps such as Auschwitz–Birkenau.',
            'During the 1930s and early 1940s, Refugee quotas and State Department visa barriers blocked desperate emigrants—exemplified by the SS St. Louis (1939)—reflecting a grim gap between public awareness vs. government action.',
            'Even after FDR created the War Refugee Board (1944), officials clashed in the Auschwitz rail-line bombing debate, with the War Department arguing bombers should not be diverted from military targets.',
            'Following the 1945 liberation of camps, the Nuremberg Trials established the lasting legal precedent of "crimes against humanity."'
          ],
          [
            ['Holocaust', 'Nazi state-directed genocide of six million European Jews and millions of other targeted victims.'],
            ['concentration & extermination camps', 'Nazi forced-labor and death-camp system, led by Auschwitz–Birkenau.'],
            ['Nuremberg Laws', '1935 Nazi racial decrees stripping German Jews of citizenship.'],
            ['genocide', 'Systematic destruction of a targeted national, ethnic, racial, or religious group.'],
            ['liberation of camps', '1945 Allied and Soviet discovery of Nazi death and labor camps.'],
            ['Nuremberg Trials', '1945–1946 international tribunal trying surviving Nazi leaders.'],
            ['SS St. Louis (1939)', 'Refugee ship carrying over 900 Jews turned away from Cuba and the U.S. in 1939.'],
            ['Refugee quotas', 'Restrictive 1924 immigration caps left unmodified during the Nazi refugee crisis.'],
            ['War Refugee Board (1944)', '1944 U.S. rescue agency credited with saving ~200,000 European Jews.'],
            ['Auschwitz–Birkenau', 'Largest Nazi death-camp complex in occupied Poland.'],
            ['6 million Jews + targeted groups', 'Holocaust victims including six million Jews as well as Roma, disabled people, Poles, Soviet POWs, and political prisoners.'],
            ['State Department visa barriers', 'Bureaucratic "public charge" and security rules used by officials like Breckinridge Long to keep refugee visas well below even legal quotas.'],
            ['public awareness vs. government action', 'Gap between confirmed U.S. intelligence and press reports of mass murder by late 1942 and delayed federal rescue action until 1944.'],
            ['Auschwitz rail-line bombing debate', '1944 dispute over whether Allied bombers should strike rail lines and gas chambers at Auschwitz, rejected by military planners prioritizing industrial targets.'],
            ['precedent of "crimes against humanity"', 'International legal principle established at Nuremberg holding individuals—not just states—accountable for atrocities against civilians even when legal under domestic law.']
          ],
          [],
          [
            P(
              'Allied Camp Liberator Testimony (1945) & Debate Over U.S. Refugee Policy (*SS St. Louis*)',
              'Liberator Account & Historical Policy Debate',
              'Analyze 1945 liberator shock alongside the 1939–1944 policy barriers that limited U.S. refugee rescue.'
            )
          ]
        )
      ]
    ),
    C(
      'The Pacific Theater, Atomic Bombs & Postwar Order (1942 – 1945)',
      'How did the U.S. defeat Japan across the Pacific—and why does the decision to drop the atomic bombs remain one of history\'s most debated moments?',
      R({
        vocabCheck: [
          'codebreaking (Magic), Coral Sea & Battle of Midway (1942)',
          'combined air–sea–amphibious doctrine & island-hopping (MacArthur & Nimitz)',
          'Bataan Death March, Guadalcanal, Saipan & Leyte Gulf',
          'Iwo Jima, Okinawa (Allied casualties in Okinawa) & Japanese home-island defense plan',
          'Manhattan Project, J. Robert Oppenheimer & Trinity Test',
          'Potsdam Declaration, unconditional surrender vs. Emperor clause & Soviet entry into Pacific war',
          'Hiroshima & Nagasaki (Aug. 1945) & V-J Day (Aug. 1945)',
          'Franck Report / Leo Szilard petition & historiography of Hiroshima/Nagasaki',
          'Bretton Woods Conference, San Francisco Conference & United Nations (1945) / Nuremberg & UN Charter',
          'G.I. Bill (1944) & bipolar world (preview)'
        ],
        timelineOrder: [
          '1939–1941: War begins in Europe (1939); Lend-Lease and Pearl Harbor (1941) pull the U.S. into global conflict.',
          '1942: EO 9066 removes Japanese Americans; codebreaking (Magic) aids victory at the Battle of Midway (1942) before Guadalcanal.',
          '1944: D-Day (June 1944), Korematsu, G.I. Bill (1944), Bretton Woods Conference, Saipan, and Leyte Gulf reshape both theaters.',
          '1945 (Feb.–June): Yalta Conference, Iwo Jima, Okinawa, V-E Day (May 1945), and the San Francisco Conference founding the UN unfold.',
          '1945 (July–Aug. 9): Trinity Test, Potsdam Declaration, Franck Report / Leo Szilard petition, Hiroshima & Nagasaki (Aug. 1945), and Soviet entry into the Pacific war (Aug. 1945).',
          '1945 (Aug.–Sept.): V-J Day ends WWII as the United Nations (1945) and bipolar world (preview) launch the Early Cold War (causal chain: two-ocean victory → nuclear dawn & UN Charter → U.S.–Soviet rivalry).'
        ],
        visualAnalysis: [
          'Examine the Pacific Island-Hopping Theater Map (hist-g11-u10-pacific-theater-map): Trace how combined air–sea–amphibious doctrine carried U.S. forces from Midway and Guadalcanal to Iwo Jima and Okinawa.',
          'Analyze the Unit 10 Horizontal Timeline (hist-g11-u10-timeline): Trace how military turning points (1942 Midway, 1944 D-Day) intersected with domestic turning points (1942 EO 9066, 1944 Korematsu/G.I. Bill) and 1945 postwar institutions.'
        ],
        sourceAnalysis: [
          'Compare an Admiral Nimitz / Marine account of Iwo Jima with a Japanese civilian/soldier perspective from Okinawa: How do both sources illuminate the intensity of the 1945 island battles and the fears surrounding a mainland invasion?',
          'Compare Harry Truman\'s August 1945 Hiroshima announcement with the Franck Report / Leo Szilard petition: How do Truman\'s military-necessity argument and the scientists\' warning about an atomic arms race frame the historiography of Hiroshima/Nagasaki?'
        ],
        checkUnderstanding: [
          'How did codebreaking (Magic) and combined air–sea–amphibious doctrine enable U.S. forces to overcome the Bataan Death March and advance from Midway to Leyte Gulf, Iwo Jima, and Okinawa?',
          'How did the Japanese home-island defense plan (Ketsu-Go) and Allied casualties in Okinawa shape the debate over unconditional surrender vs. Emperor clause?',
          'Compare the arguments in the historiography of Hiroshima/Nagasaki—specifically Truman\'s decision debate (save lives vs. Cold War signal), the Franck Report / Leo Szilard petition, and Soviet entry into the Pacific war (Aug. 1945).',
          'How did the Bretton Woods Conference, Nuremberg & UN Charter, G.I. Bill (1944), and Yalta/Potsdam lay the foundation for Unit 11: The Early Cold War (1945–1960)?'
        ],
        discussion: [
          'Structured Debate 1 — The Atomic Decision: Given the Franck Report, Soviet entry into the Pacific war (Aug. 1945), and debates over the Emperor clause, was dropping atomic bombs on Hiroshima and Nagasaki militarily necessary to end the war?',
          'Structured Debate 2 — Postwar Order: Did Bretton Woods, the UN Charter, and the Nuremberg precedent create a durable rules-based international order, or were they immediately overshadowed by the U.S.–Soviet bipolar world?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1942 – 1945): Evaluate the military, diplomatic, and ethical factors behind the Allied victory in the Pacific and the decision to drop atomic bombs on Hiroshima and Nagasaki in August 1945, and explain how Yalta/Potsdam, Soviet Pacific entry, and the U.S. atomic monopoly set up the Early Cold War.'
      }),
      [
        S(
          'Island-Hopping Across the Pacific',
          [
            'After the Bataan Death March, U.S. codebreaking (Magic) enabled carrier victories at Coral Sea and the Battle of Midway (1942).',
            'Combining MacArthur and Nimitz\'s commands, U.S. forces perfected combined air–sea–amphibious doctrine through island-hopping from Guadalcanal to Saipan and Leyte Gulf.',
            'Fierce resistance at Iwo Jima and massive Allied casualties in Okinawa—amid kamikaze attacks and Japan\'s home-island defense plan—projected staggering losses for an invasion.',
            'Meanwhile, Soviet entry into the Pacific war (Aug. 1945) loomed as promised at Yalta, adding diplomatic and military pressure on Tokyo before V-J Day (Aug. 1945).'
          ],
          [
            ['Battle of Midway (1942)', 'June 1942 carrier victory destroying four Japanese carriers.'],
            ['island-hopping', 'Allied Pacific strategy bypassing fortified islands to capture strategic airbases.'],
            ['Douglas MacArthur', 'Southwest Pacific Allied commander.'],
            ['Chester Nimitz', 'U.S. Pacific Fleet commander.'],
            ['Guadalcanal', '1942–1943 Solomon Islands campaign halting Japan\'s southern expansion.'],
            ['Iwo Jima', '1945 amphibious battle securing emergency B-29 runways.'],
            ['Okinawa', '1945 battle near Japan marked by intense kamikaze raids and heavy civilian deaths.'],
            ['kamikaze', 'Japanese suicide air attacks on Allied warships.'],
            ['Bataan Death March', '1942 forced march of U.S. and Filipino POWs resulting in thousands of deaths.'],
            ['Coral Sea', 'May 1942 carrier battle stopping a Japanese advance toward Australia.'],
            ['Leyte Gulf', 'October 1944 battle destroying Japan\'s remaining naval fleet.'],
            ['Saipan', '1944 Mariana Islands capture putting Japan within B-29 range.'],
            ['V-J Day (Aug. 1945)', 'Victory over Japan Day following Japan\'s August 1945 surrender.'],
            ['Allied casualties in Okinawa', 'Over 49,000 U.S. casualties alongside ~100,000 Japanese soldiers and ~100,000+ Okinawan civilians.'],
            ['combined air–sea–amphibious doctrine', 'Coordinated Marine/Army landings backed by fast carrier task forces, submarines, and close air support.'],
            ['codebreaking (Magic)', 'Allied intelligence breakthrough cracking Japanese naval and diplomatic ciphers before Midway.'],
            ['Japanese home-island defense plan', 'Tokyo\'s 1945 Ketsu-Go strategy mobilizing millions of soldiers and civilians to inflict unbearable casualties on an Allied invasion.'],
            ['Soviet entry into the Pacific war (Aug. 1945)', 'August 8, 1945 Soviet invasion of Japanese-held Manchuria, fulfilling Yalta pledges and eliminating Japan\'s last hope of mediated peace.']
          ],
          ['hist-g11-u10-pacific-theater-map'],
          [
            P(
              'U.S. Marine Account of Iwo Jima & Japanese Perspective from Okinawa (1945)',
              'Combat Memoirs',
              'Analyze combat accounts from both sides to understand why 1945 island battles shaped invasion casualty estimates.'
            )
          ]
        ),
        S(
          'The Manhattan Project, Atomic Bombs & Legacy',
          [
            'Led by J. Robert Oppenheimer, the Manhattan Project culminated in the July 1945 Trinity Test—though scientists in the Franck Report / Leo Szilard petition urged a non-combat demonstration first.',
            'After Japan rejected the Potsdam Declaration (splitting policymakers over unconditional surrender vs. Emperor clause), Hiroshima & Nagasaki (Aug. 1945) spurred Truman\'s decision debate (save lives vs. Cold War signal) and the ongoing historiography of Hiroshima/Nagasaki.',
            'At home, the G.I. Bill (1944) transformed veterans\' education and housing, while Bretton Woods, the San Francisco Conference, and Nuremberg & UN Charter created the United Nations (1945).',
            'Together, tensions from Yalta/Potsdam, Soviet entry into the Pacific war, and the U.S. atomic monopoly inaugurated a bipolar world (preview)—directly setting up Unit 11: The Early Cold War (1945–1960).'
          ],
          [
            ['Manhattan Project', 'Top-secret U.S. program that built the first atomic bombs.'],
            ['J. Robert Oppenheimer', 'Physicist who directed Los Alamos weapons development.'],
            ['Hiroshima & Nagasaki (Aug. 1945)', 'August 6 and 9, 1945 atomic bombings ending WWII in the Pacific.'],
            ['Potsdam Declaration', 'July 1945 Allied ultimatum demanding Japan\'s unconditional surrender.'],
            ['United Nations (1945)', 'Postwar international peacekeeping body chartered in 1945.'],
            ['G.I. Bill (1944)', '1944 law funding veterans\' college tuition, job training, and home loans.'],
            ['Trinity Test', 'First nuclear detonation in New Mexico on July 16, 1945.'],
            ['Truman\'s decision debate (save lives vs. Cold War signal)', 'Debate over whether atomic bombs were used solely to avoid invasion casualties or also to gain leverage over Moscow.'],
            ['Bretton Woods Conference', '1944 summit creating the IMF, World Bank, and dollar-anchored postwar finance.'],
            ['San Francisco Conference', '1945 gathering of 50 nations drafting the UN Charter.'],
            ['bipolar world (preview)', 'Post-1945 global rivalry between the United States and Soviet Union.'],
            ['Franck Report / Leo Szilard petition', '1945 appeals by Manhattan Project scientists warning against an unannounced atomic bombing and urging international nuclear control.'],
            ['unconditional surrender vs. Emperor clause', 'Debate among U.S. officials over whether promising to retain Emperor Hirohito earlier could have induced Japan\'s surrender without atomic bombs.'],
            ['historiography of Hiroshima/Nagasaki', 'Evolving scholarly debate comparing traditional "lives saved" explanations against revisionist "atomic diplomacy" and multi-causal interpretations.'],
            ['Nuremberg & UN Charter', 'Twin 1945 legal pillars banning aggressive war and establishing international human-rights accountability.']
          ],
          ['hist-g11-u10-timeline'],
          [
            P(
              'Harry Truman\'s Hiroshima Announcement (Aug. 1945) vs. Scientists\' *Franck Report* Petition',
              'Presidential Statement & Scientist Petition',
              'Analyze Truman\'s military-necessity announcement alongside the Franck Report\'s warning about a nuclear arms race.'
            )
          ]
        )
      ]
    )
  ]
};
