// u11-standard.mjs — Grade 11 U.S. History [Standard], Unit 11
// Unit 11: The Early Cold War & 1950s America (1945 – 1960)
// 3 chapters (Ch. 31–33), 6 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 11: The Early Cold War & 1950s America',
  summary:
    'How the United States adopted containment from the Marshall Plan and Berlin Airlift to the Korean War; how domestic fears of communism fueled HUAC, loyalty checks, and McCarthyism; and how 1950s suburban prosperity and the baby boom unfolded alongside redlining and historic early Civil Rights breakthroughs.',
  chapters: [
    C(
      'Origins of the Cold War & the Korean War (1945 – 1953)',
      'How did the United States move from wartime cooperation with the Soviet Union to a global policy of containment—and how did that strategy play out in Europe and Korea?',
      R({
        vocabCheck: [
          'Cold War',
          'Iron Curtain',
          'containment',
          'Truman Doctrine (1947)',
          'Marshall Plan',
          'NATO (1949)',
          'Korean War (1950–1953)',
          'brinkmanship'
        ],
        checkUnderstanding: [
          'How did the Truman Doctrine (1947), Marshall Plan, Berlin Airlift (1948–49), and NATO (1949) put containment into practice against the Iron Curtain and Warsaw Pact?',
          'Why did the Chinese Revolution (1949) under Mao Zedong and North Korea\'s 1950 invasion across the 38th parallel lead to the Korean War (1950–1953)?',
          'How did President Truman and General Douglas MacArthur disagree over fighting a limited war versus brinkmanship?'
        ],
        discussion: [
          'Was the Cold War caused primarily by Soviet expansion in Eastern Europe, U.S. economic and atomic power, or mutual suspicion after World War II?'
        ]
      }),
      [
        S(
          'Containment, the Marshall Plan & NATO',
          [
            'After 1945, wartime cooperation collapsed into the Cold War as Soviet leader Joseph Stalin established pro-Soviet governments across Eastern Europe as a defensive buffer, prompting Winston Churchill to warn of an Iron Curtain dividing the continent.',
            'President Truman adopted containment—stopping communism from spreading further—by announcing the Truman Doctrine (1947) to aid Greece and Turkey and launching the Marshall Plan ($13 billion) to rebuild Western Europe\'s economies.',
            'When the USSR blockaded West Berlin in 1948, the U.S. and Britain supplied the city by plane in the Berlin Airlift (1948–49), leading Western nations to form NATO (1949) while the Soviet bloc later formed the Warsaw Pact.'
          ],
          [
            ['Cold War', '45-year ideological, diplomatic, and nuclear rivalry (1945–1991) between the United States and the Soviet Union without direct superpower combat.'],
            ['Iron Curtain', 'Winston Churchill\'s 1946 phrase describing the political and military barrier dividing Soviet-controlled Eastern Europe from the West.'],
            ['containment', 'U.S. Cold War strategy aimed at preventing communism from spreading into new countries rather than invading existing communist states.'],
            ['Truman Doctrine (1947)', '1947 pledge by President Truman to provide military and economic aid to nations resisting communist pressure, starting with Greece and Turkey.'],
            ['Marshall Plan', 'U.S. program (1948–1951) investing ~$13 billion to rebuild war-torn Western Europe and deter communist electoral gains.'],
            ['Berlin Airlift (1948–49)', 'Yearlong Anglo-American airlift delivering food and coal to blockaded West Berlin until Stalin lifted the blockade.'],
            ['NATO (1949)', 'North Atlantic Treaty Organization, a collective military alliance uniting the U.S., Canada, and Western Europe.'],
            ['Warsaw Pact', '1955 Soviet-led military alliance of Eastern European communist states formed in response to West Germany joining NATO.']
          ],
          ['hist-g11-u11-europe-cold-war-map'],
          [
            P(
              'George Kennan\'s *"Long Telegram"* (1946) / Truman Doctrine vs. Soviet Ambassador Novikov\'s Telegram',
              'Diplomatic Cables & Policy Speech',
              'Kennan argues Soviet power is inherently expansionist and must be firmly contained, while Soviet Ambassador Nikolai Novikov warns that U.S. overseas bases and atomic power seek world dominance.'
            )
          ]
        ),
        S(
          'The Korean War & Eisenhower\'s "New Look"',
          [
            'Containment faced a major test in Asia in 1949 when Mao Zedong won the Chinese Revolution (1949), establishing the People\'s Republic of China.',
            'In June 1950, communist North Korea crossed the 38th parallel to invade South Korea, launching the Korean War (1950–1953) in which U.S. and UN troops under General Douglas MacArthur pushed north before Chinese forces intervened.',
            'After Truman dismissed MacArthur to avoid a wider war with China and signed a 1953 armistice, President Dwight D. Eisenhower shifted toward brinkmanship—relying on nuclear deterrence to contain communism while keeping defense budgets in check.'
          ],
          [
            ['Chinese Revolution (1949)', '1949 victory of Mao Zedong\'s Chinese Communist Party over U.S.-backed Nationalists, creating the People\'s Republic of China.'],
            ['Mao Zedong', 'Communist revolutionary leader who founded the People\'s Republic of China in 1949.'],
            ['Korean War (1950–1953)', 'Conflict between UN/U.S.-backed South Korea and Soviet/Chinese-backed North Korea ending in a 1953 stalemate.'],
            ['38th parallel', 'Line of latitude dividing North and South Korea after World War II.'],
            ['Douglas MacArthur', 'U.S. general who led UN forces in Korea until Truman fired him in 1951 for publicly challenging limited-war policy.'],
            ['armistice', 'July 1953 ceasefire halting Korean War fighting near the 38th parallel without a formal peace treaty.'],
            ['brinkmanship', 'Eisenhower-era Cold War tactic of pushing crises to the edge of nuclear war to force Soviet concessions.']
          ],
          ['hist-g11-u11-korean-war-map'],
          [
            P(
              'Truman\'s Defense of Limited War in Korea vs. MacArthur\'s *"No Substitute for Victory"* Speech (1951)',
              'Presidential Address & Congressional Speech',
              'Truman warns that attacking China risks World War III, while MacArthur tells Congress that appeasing aggression in Asia invites defeat.'
            )
          ]
        )
      ]
    ),
    C(
      'The Second Red Scare & McCarthyism (1947 – 1954)',
      'Why did fears of communism at home lead to loyalty checks, blacklists, and McCarthyism—and how did those policies challenge constitutional civil liberties?',
      R({
        vocabCheck: [
          'Second Red Scare',
          'HUAC',
          'Hollywood Ten',
          'blacklisting',
          'Julius & Ethel Rosenberg',
          'Joseph McCarthy',
          'McCarthyism',
          'Army–McCarthy Hearings (1954)'
        ],
        checkUnderstanding: [
          'How did HUAC, the Federal Loyalty Program, the Hollywood Ten, blacklisting, and the Julius & Ethel Rosenberg trial reflect Second Red Scare fears?',
          'How did Senator Joseph McCarthy use McCarthyism and witch hunt tactics to attack government officials and private citizens?',
          'Why did journalist Edward R. Murrow and the televised Army–McCarthy Hearings (1954) lead to McCarthy\'s Senate censure?'
        ],
        discussion: [
          'Why were so many politicians and citizens afraid to speak out against McCarthyism during the early 1950s—and what finally broke his influence?'
        ]
      }),
      [
        S(
          'Loyalty Programs, HUAC & Hollywood',
          [
            'During the Second Red Scare, real Cold War espionage concerns—including the spy trial and execution of Julius & Ethel Rosenberg—mixed with widespread panic over domestic subversion.',
            'President Truman created the Federal Loyalty Program to screen millions of federal workers, while Congress\'s House Un-American Activities Committee (HUAC) investigated labor unions, teachers, and the film industry.',
            'When ten writers and directors—the Hollywood Ten—refused to answer HUAC questions about their political beliefs, they were jailed for contempt and studios enforced blacklisting against hundreds of suspected leftists.'
          ],
          [
            ['Second Red Scare', 'Late-1940s and 1950s wave of intense fear of domestic communist infiltration and espionage.'],
            ['HUAC', 'House Un-American Activities Committee, congressional panel that investigated alleged communist influence in government, labor, and Hollywood.'],
            ['Hollywood Ten', 'Ten screenwriters and directors jailed for refusing to testify before HUAC on First Amendment grounds in 1947.'],
            ['blacklisting', 'Practice by employers and movie studios of banning suspected communists or leftists from working.'],
            ['Federal Loyalty Program', '1947 Truman executive program investigating federal employees\' political associations for "loyalty" risks.'],
            ['Julius & Ethel Rosenberg', 'American couple convicted and executed in 1953 for conspiring to pass atomic secrets to the Soviet Union.']
          ],
          [],
          [
            P(
              'HUAC Interrogation Excerpt vs. Hollywood Ten / ACLU Defense (1947)',
              'Committee Transcript & Civil Liberties Defense',
              'HUAC members demand witnesses name political associates, while the Hollywood Ten argue the First Amendment protects citizens\' right to private political beliefs.'
            )
          ]
        ),
        S(
          'McCarthyism & the Army–McCarthy Hearings',
          [
            'In 1950, Wisconsin Senator Joseph McCarthy claimed to hold a list of communists in the State Department, launching McCarthyism—a reckless witch hunt built on unsupported accusations.',
            'For four years, fear of being labeled "soft on communism" kept many politicians quiet while careers were ruined by rumor and guilt by association.',
            'In 1954, television journalist Edward R. Murrow exposed McCarthy\'s tactics on air, and the televised Army–McCarthy Hearings (1954) turned public opinion against him—leading to his Senate censure later that year.'
          ],
          [
            ['Joseph McCarthy', 'Republican senator from Wisconsin whose sweeping anti-communist accusations dominated U.S. politics from 1950 to 1954.'],
            ['McCarthyism', 'Practice of making sensational, unproven accusations of treason or disloyalty without proper evidence.'],
            ['witch hunt', 'Campaign of public persecution targeting suspected dissidents based on fear rather than proof.'],
            ['Edward R. Murrow', 'CBS broadcast journalist whose 1954 See It Now program challenged McCarthy using McCarthy\'s own recorded words.'],
            ['Army–McCarthy Hearings (1954)', 'Televised 1954 Senate hearings investigating McCarthy\'s clashes with the U.S. Army that exposed his bullying tactics to millions.'],
            ['Senate censure', 'Formal 1954 Senate condemnation of Senator McCarthy, effectively ending his political power.']
          ],
          [],
          [
            P(
              'McCarthy\'s Wheeling Speech (1950) vs. Senator Margaret Chase Smith\'s *"Declaration of Conscience"* (1950)',
              'Political Speech & Senate Address',
              'McCarthy claims traitors inside Washington are losing the Cold War, while Republican Senator Margaret Chase Smith warns against turning the Senate into a forum of character assassination.'
            )
          ]
        )
      ]
    ),
    C(
      '1950s Prosperity, Suburbia & Early Civil Rights (1945 – 1960)',
      'Who benefited from the postwar economic boom and suburbanization—and how did early Civil Rights activists challenge segregation during the 1950s?',
      R({
        vocabCheck: [
          'G.I. Bill (1944)',
          'baby boom',
          'suburbanization',
          'Levittown',
          'Interstate Highway Act (1956)',
          'Brown v. Board of Education (1954)',
          'Montgomery Bus Boycott',
          'Little Rock Nine (1957)'
        ],
        checkUnderstanding: [
          'How did the G.I. Bill (1944), baby boom, Levittown, Interstate Highway Act (1956), television, and rock and roll reshape 1950s life—and who was excluded from suburban growth?',
          'How did Jackie Robinson, the desegregation of military (EO 9981), and Thurgood Marshall\'s victory in Brown v. Board of Education (1954) challenge Jim Crow?',
          'How did Emmett Till (1955), Rosa Parks, the Montgomery Bus Boycott, Martin Luther King Jr., and the Little Rock Nine (1957) advance the Civil Rights movement?'
        ],
        discussion: [
          'Why did teenagers embrace rock and roll and writers criticize 1950s suburban conformity even during a period of strong economic growth?'
        ]
      }),
      [
        S(
          'The G.I. Bill, Suburbia & Countercultural Critics',
          [
            'Fueled by war savings and the G.I. Bill (1944), postwar America experienced a massive baby boom and rapid suburbanization in planned communities like Levittown, connected by the 1956 Interstate Highway Act (1956).',
            'Television entered nearly every living room with shared sitcoms and ads, while young people embraced rock and roll pioneered by Black and white artists like Chuck Berry, Little Richard, and Elvis Presley.',
            'Yet postwar prosperity was unequal: discriminatory bank redlining and unequal G.I. Bill access shut many Black veterans out of suburban homeownership, while Beat writers questioned middle-class conformity.'
          ],
          [
            ['G.I. Bill (1944)', 'Federal law providing WWII veterans with college tuition and low-interest home mortgages—though local administration often discriminated against Black veterans.'],
            ['baby boom', 'Sharp surge in U.S. birthrates between 1946 and 1964, adding over 75 million Americans.'],
            ['suburbanization', 'Mass movement of middle-class families from cities and rural towns to newly built suburbs.'],
            ['Levittown', 'Mass-produced, affordable postwar suburban housing developments—initially restricted to white buyers by restrictive covenants.'],
            ['Interstate Highway Act (1956)', '1956 law funding 41,000 miles of high-speed highways for cars, trucking, and Cold War defense.'],
            ['television', 'Dominant 1950s household medium that shaped national consumer tastes, politics, and family culture.'],
            ['rock and roll', '1950s youth music blending rhythm and blues, gospel, and country that alarmed traditionalists and bridged cultural lines.']
          ],
          ['hist-g11-u11-baby-boom-chart'],
          [
            P(
              '1950s Levittown Brochure vs. Beat Generation & Housing Redlining Critique',
              'Sales Brochure & Cultural/Housing Critique',
              'Levittown ads promise affordable suburban bliss for returning veterans, while critics highlight racial exclusion clauses and stifling social conformity.'
            )
          ]
        ),
        S(
          'Early Civil Rights Breakthroughs',
          [
            'In 1947–1948, Jackie Robinson broke Major League Baseball\'s color barrier and President Truman issued the desegregation of military (EO 9981), while NAACP lawyer Thurgood Marshall won Brown v. Board of Education (1954) declaring segregated public schools unconstitutional.',
            'In 1955, the brutal lynching of 14-year-old Emmett Till (1955) in Mississippi shocked the nation after his mother insisted on an open-casket funeral, months before Rosa Parks sparked the 381-day Montgomery Bus Boycott led by Martin Luther King Jr.',
            'When Arkansas\'s governor blocked nine Black students—the Little Rock Nine (1957)—from entering Central High School, President Eisenhower sent federal paratroopers to enforce the Supreme Court\'s ruling.'
          ],
          [
            ['desegregation of military (EO 9981)', '1948 Truman executive order ending racial segregation in the U.S. armed forces.'],
            ['Jackie Robinson', 'Baseball star who broke Major League Baseball\'s color barrier with the Brooklyn Dodgers in 1947.'],
            ['Brown v. Board of Education (1954)', 'Unanimous 1954 Supreme Court decision ruling segregated public schools unconstitutional under the 14th Amendment.'],
            ['Thurgood Marshall', 'Chief NAACP legal strategist who argued Brown v. Board and later became the first Black Supreme Court Justice.'],
            ['Emmett Till (1955)', '14-year-old Black boy murdered in Mississippi in 1955; his open-casket funeral galvanized a generation of Civil Rights activists.'],
            ['Rosa Parks', 'NAACP activist whose 1955 arrest for refusing to give up her Montgomery bus seat launched the bus boycott.'],
            ['Montgomery Bus Boycott', 'Yearlong 1955–1956 Black boycott in Alabama that desegregated city buses and launched MLK Jr. to national prominence.'],
            ['Martin Luther King Jr.', 'Baptist minister and nonviolent Civil Rights leader who rose to prominence leading the Montgomery Bus Boycott.'],
            ['Little Rock Nine (1957)', 'Nine Black students escorted by U.S. Army paratroopers to integrate Little Rock\'s Central High School in 1957.']
          ],
          [],
          [
            P(
              '*Brown v. Board of Education* Unanimous Opinion (1954) vs. Southern Manifesto (1956)',
              'Supreme Court Opinion & Congressional Protest',
              'Chief Justice Earl Warren declares separate educational facilities inherently unequal, while 101 Southern lawmakers pledge to resist integration by all "lawful means."'
            )
          ]
        )
      ]
    )
  ]
};
