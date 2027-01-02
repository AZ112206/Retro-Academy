// u11-honors.mjs — Grade 11 U.S. History [Honors], Unit 11
// Unit 11: The Early Cold War & 1950s America (1945 – 1960)
// 3 chapters (Ch. 31–33), 6 sections. Causation, civil liberties/suburban exclusion, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 11: The Early Cold War & 1950s America',
  summary:
    'An investigation of the Early Cold War and 1950s America from 1945 to 1960: how Kennan\'s Long Telegram, the Truman Doctrine, NSC-68, and NATO anchored containment alongside the Korean War, brinkmanship, and Sputnik; how HUAC, Alger Hiss, the Rosenbergs, and Joseph McCarthy tested civil liberties; and how postwar suburban growth contrasted with white flight, Beat dissent, and Civil Rights breakthroughs from Brown v. Board to Little Rock.',
  chapters: [
    C(
      'Origins of the Cold War & the Korean War (1945 – 1953)',
      'How did the United States move from wartime cooperation with the Soviet Union to a global policy of containment—and how did that strategy play out in Europe and Korea?',
      R({
        vocabCheck: [
          'George Kennan ("Long Telegram")',
          'Truman Doctrine (1947) & Marshall Plan',
          'National Security Act (1947 / CIA & DoD)',
          'Berlin Airlift (1948–49) & NATO (1949)',
          'NSC-68 & Soviet atomic bomb (1949)',
          'Chinese Revolution (1949) & Mao Zedong',
          'UN police action & Inchon landing',
          'Truman fires MacArthur & DMZ',
          'massive retaliation & brinkmanship',
          'Sputnik (1957) & Space Race'
        ],
        timelineOrder: [
          '1946–1947: George Kennan ("Long Telegram") frames containment; Congress passes the National Security Act (1947 / CIA & DoD) and Truman Doctrine (1947).',
          '1948–1949: Berlin Airlift (1948–49) defeats Stalin\'s blockade; NATO (1949) forms as the Soviet atomic bomb (1949) and Chinese Revolution (1949) shock Washington.',
          '1950: NSC-68 urges massive rearmament just as North Korea invades, triggering the UN police action and Inchon landing.',
          '1951–1953: Truman fires MacArthur over limited war; 1953 armistice fixes the DMZ as Eisenhower adopts massive retaliation and brinkmanship.',
          '1957: Soviet launch of Sputnik (1957) ignites the Space Race and spurs U.S. science/defense spending.'
        ],
        visualAnalysis: [
          'Examine the Divided Europe Map (hist-g11-u11-europe-cold-war-map) and the Korean War Map (hist-g11-u11-korean-war-map): How did U.S. containment operate differently in Europe (Marshall Plan, Berlin Airlift, NATO) than in Asia (armed UN police action in Korea)?'
        ],
        checkUnderstanding: [
          'How did George Kennan ("Long Telegram"), the National Security Act (1947 / CIA & DoD), the Truman Doctrine, and the Marshall Plan institutionalize Cold War containment?',
          'Why did the Soviet atomic bomb (1949), the Chinese Revolution (1949), and NSC-68 triple U.S. defense spending?',
          'How did the Inchon landing, Chinese intervention, and "Truman fires MacArthur" define the limits of the UN police action in Korea?',
          'How did Eisenhower\'s massive retaliation, brinkmanship, and the 1957 Sputnik launch reshape the superpowers\' Space Race and arms race?'
        ],
        discussion: [
          'Compare Truman\'s limited-war policy in Korea with MacArthur\'s demand for total victory against China: Which strategy better protected U.S. and global security?',
          'Did the Marshall Plan and NATO stabilize Western Europe, or did they deepen the division of Europe into rival armed camps?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast President Truman\'s containment strategy in Europe (Marshall Plan, Berlin Airlift, NATO) with his and Eisenhower\'s containment strategies in Asia (the Korean War, NSC-68, and brinkmanship).'
      }),
      [
        S(
          'Containment, the Marshall Plan & NATO',
          [
            'As the two postwar superpowers clashed over Eastern Europe, diplomat George Kennan ("Long Telegram") urged patient containment of Soviet influence—while Moscow viewed Eastern Europe as a vital security buffer.',
            'In 1947, Truman announced the Truman Doctrine (1947) and signed the National Security Act (1947 / CIA & DoD), followed by the $13 billion Marshall Plan to block communist gains across Western Europe.',
            'When Stalin blockaded West Berlin, the Berlin Airlift (1948–49) kept the city supplied, leading to NATO (1949) and later the Soviet Warsaw Pact across the Iron Curtain.',
            'After the 1949 Soviet atomic bomb (1949) ended the U.S. nuclear monopoly, the 1950 NSC-68 report called for a massive conventional and nuclear buildup.'
          ],
          [
            ['Cold War', 'Post-1945 ideological, geopolitical, and nuclear standoff between the U.S. and USSR.'],
            ['Iron Curtain', 'Churchill\'s metaphor for the East-West divide across postwar Europe.'],
            ['containment', 'U.S. strategy of blocking Soviet expansion wherever it appeared.'],
            ['Truman Doctrine (1947)', '1947 policy pledging U.S. aid to free peoples resisting armed minorities or outside pressures.'],
            ['Marshall Plan', '1948–1951 U.S. recovery program pouring ~$13 billion into Western Europe.'],
            ['Berlin Airlift (1948–49)', 'Allied 11-month airlift supplying blockaded West Berlin.'],
            ['NATO (1949)', 'Peacetime collective defense treaty uniting the U.S., Canada, and Western European allies.'],
            ['Warsaw Pact', '1955 Soviet-led military alliance in Eastern Europe.'],
            ['George Kennan ("Long Telegram")', '1946 dispatch from Moscow arguing Soviet expansion stemmed from insecurity and dogma and could be contained without war.'],
            ['National Security Act (1947 / CIA & DoD)', '1947 law reorganizing U.S. defense under the Department of Defense and creating the CIA and National Security Council.'],
            ['NSC-68', '1950 National Security Council blueprint advocating a rapid, permanent expansion of U.S. military spending worldwide.'],
            ['Soviet atomic bomb (1949)', 'August 1949 Soviet nuclear test ending the U.S. atomic monopoly years ahead of U.S. estimates.'],
            ['superpowers', 'Term for the United States and Soviet Union as unmatched post-1945 global military and ideological rivals.']
          ],
          ['hist-g11-u11-europe-cold-war-map'],
          [
            P(
              'George Kennan\'s *"Long Telegram"* (1946) / Truman Doctrine vs. Soviet Ambassador Novikov\'s Telegram',
              'Diplomatic Cables & Policy Speech',
              'Contrast Kennan\'s view of relentless Soviet expansionism with Ambassador Novikov\'s argument that U.S. global bases and atomic bombs threatened Soviet survival.'
            )
          ]
        ),
        S(
          'The Korean War & Eisenhower\'s "New Look"',
          [
            'In 1949, Mao Zedong\'s victory in the Chinese Revolution (1949) stunned U.S. policymakers, fueling partisan blame over "who lost China."',
            'When North Korea crossed the 38th parallel in June 1950, the U.S. led a UN police action in the Korean War (1950–1953); Douglas MacArthur\'s daring Inchon landing drove northward until Chinese troops entered the war.',
            'When MacArthur publicly criticized Washington\'s restraint, Truman fires MacArthur to preserve civilian control and avoid nuclear war with China or the USSR, ending in a 1953 armistice along the DMZ.',
            'Eisenhower\'s "New Look" favored massive retaliation and brinkmanship to deter aggression cheaply—until the 1957 Soviet Sputnik (1957) satellite launched the Space Race.'
          ],
          [
            ['Chinese Revolution (1949)', '1949 Communist victory establishing the People\'s Republic of China.'],
            ['Mao Zedong', 'Chairman of the Chinese Communist Party and founder of the PRC.'],
            ['Korean War (1950–1953)', 'Three-year Cold War conflict on the Korean peninsula costing ~36,500 U.S. lives and millions of Korean and Chinese casualties.'],
            ['38th parallel', 'Prewar boundary dividing North and South Korea.'],
            ['Douglas MacArthur', 'UN commander in Korea dismissed by Truman in 1951 for insubordination.'],
            ['armistice', '1953 truce ending Korean War combat without a final peace treaty.'],
            ['brinkmanship', 'Dulles and Eisenhower\'s strategy of risking nuclear confrontation to deter Soviet or Chinese moves.'],
            ['UN police action', 'Formal UN Security Council authorization (passed during a Soviet boycott) backing U.S.-led defense of South Korea.'],
            ['Inchon landing', 'September 1950 amphibious assault behind North Korean lines orchestrated by MacArthur.'],
            ['Truman fires MacArthur', 'April 1951 presidential dismissal upholding civilian authority over the military and limited-war strategy.'],
            ['DMZ', '2.5-mile-wide Demilitarized Zone separating North and South Korea since 1953.'],
            ['massive retaliation', 'Eisenhower doctrine threatening overwhelming nuclear response to deter conventional Soviet attacks.'],
            ['Sputnik (1957)', 'First artificial Earth satellite, launched by the USSR in October 1957, shocking Americans.'],
            ['Space Race', 'Cold War technological competition between the U.S. and USSR for orbital, missile, and lunar supremacy.']
          ],
          ['hist-g11-u11-korean-war-map'],
          [
            P(
              'Truman\'s Defense of Limited War in Korea vs. MacArthur\'s *"No Substitute for Victory"* Speech (1951)',
              'Presidential Address & Congressional Speech',
              'Contrast Truman\'s warning against widening the Korean War into World War III with MacArthur\'s call for total military victory.'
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
          'Second Red Scare & Federal Loyalty Program',
          'HUAC, Hollywood Ten & blacklisting',
          'Alger Hiss & Whittaker Chambers',
          'Julius & Ethel Rosenberg',
          'Smith Act (1940) & Dennis v. United States (1951)',
          'Joseph McCarthy & Wheeling, WV speech (1950)',
          'Senator Margaret Chase Smith ("Declaration of Conscience")',
          'Edward R. Murrow & television\'s role',
          'Army–McCarthy Hearings (1954) & Joseph Welch',
          'Senate censure'
        ],
        timelineOrder: [
          '1947: Truman launches the Federal Loyalty Program; HUAC targets the Hollywood Ten, sparking industry blacklisting.',
          '1948–1950: Whittaker Chambers accuses Alger Hiss; Joseph McCarthy delivers his Wheeling, WV speech (1950) as Senator Margaret Chase Smith issues her "Declaration of Conscience."',
          '1951: In Dennis v. United States (1951), the Supreme Court upholds Smith Act (1940) convictions of Communist Party leaders.',
          '1953: Julius & Ethel Rosenberg are executed for atomic espionage.',
          '1954: Edward R. Murrow and Joseph Welch ("Have you no sense of decency?") expose McCarthy during the Army–McCarthy Hearings (1954), leading to Senate censure.'
        ],
        visualAnalysis: [
          'Examine Herblock\'s 1950 cartoon "Fire!" (hist-g11-u11-mccarthy-cartoon): How does Herblock link McCarthyism\'s "hysteria" to the erosion of constitutional civil liberties, and how did television\'s role in 1954 finally turn public opinion?'
        ],
        checkUnderstanding: [
          'How did the Alger Hiss case (Whittaker Chambers) and the Julius & Ethel Rosenberg trial fuel the Second Red Scare—and how did it compare in a comparison to First Red Scare?',
          'How did HUAC, the Hollywood Ten, blacklisting, the Smith Act (1940), and Dennis v. United States (1951) restrict First Amendment freedoms?',
          'Why did Senator Margaret Chase Smith ("Declaration of Conscience") warn Republicans against Joseph McCarthy\'s Wheeling, WV speech (1950)?',
          'How did Edward R. Murrow, television\'s role, and Joseph Welch ("Have you no sense of decency?") bring down McCarthy in the Army–McCarthy Hearings (1954)?'
        ],
        discussion: [
          'Compare the Supreme Court\'s reasoning in Dennis v. United States (1951) with Schenck (1919): Why did Cold War judges allow Congress to criminalize communist advocacy even without an imminent uprising?',
          'What role did television\'s role play in both magnifying and ultimately ending McCarthyism?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the Second Red Scare (HUAC, Federal Loyalty Program, and McCarthyism) with the First Red Scare (1919–1920 Palmer Raids), analyzing similarities in civil-liberties abuses and differences in institutional reach.'
      }),
      [
        S(
          'Loyalty Programs, HUAC & Hollywood',
          [
            'In a striking comparison to First Red Scare panic, the Second Red Scare combined genuine espionage anxieties—highlighted by Whittaker Chambers accusing former diplomat Alger Hiss and the atomic spy trial of Julius & Ethel Rosenberg—with sweeping domestic surveillance.',
            'Truman\'s Federal Loyalty Program screened millions of civil servants, while HUAC targeted the Hollywood Ten, triggering studio blacklisting across film, radio, and television.',
            'Federal prosecutors also used the 1940 Smith Act (1940) to convict Communist Party leaders for advocating the overthrow of government.',
            'In Dennis v. United States (1951), the Supreme Court upheld those convictions, ruling that the gravity of the Cold War threat justified curbing political speech.'
          ],
          [
            ['Second Red Scare', 'Post-WWII anticommunist panic (1947–1954) over domestic subversion and espionage.'],
            ['HUAC', 'House Un-American Activities Committee investigating suspected communists in media, education, and government.'],
            ['Hollywood Ten', 'Ten film writers and directors imprisoned for contempt of Congress after refusing to name names before HUAC.'],
            ['blacklisting', 'Denying employment to writers, actors, teachers, and unionists accused of leftist ties.'],
            ['Federal Loyalty Program', '1947 executive order screening federal employees for "disloyalty."'],
            ['Julius & Ethel Rosenberg', 'Couple executed in 1953 after conviction for passing U.S. atomic secrets to the USSR.'],
            ['Alger Hiss', 'Former State Department official convicted of perjury in 1950 after denying espionage allegations.'],
            ['Whittaker Chambers', 'Former communist courier whose "Pumpkin Papers" testimony implicated Alger Hiss.'],
            ['Smith Act (1940)', '1940 federal law making it illegal to advocate or teach the violent overthrow of the U.S. government.'],
            ['Dennis v. United States (1951)', '1951 Supreme Court ruling upholding Smith Act convictions of Communist Party leaders.'],
            ['comparison to First Red Scare', 'Both 1919–20 and 1947–54 linked foreign revolutions to domestic dissent, though the Second Red Scare lasted longer and reached deeply into federal employment and entertainment.']
          ],
          [],
          [
            P(
              'HUAC Interrogation Excerpt vs. Hollywood Ten / ACLU Defense (1947)',
              'Committee Transcript & Civil Liberties Defense',
              'Contrast HUAC\'s demand for political confessions with the Hollywood Ten\'s First Amendment stand against thought policing.'
            )
          ]
        ),
        S(
          'McCarthyism & the Army–McCarthy Hearings',
          [
            'With his February 1950 Wheeling, WV speech (1950) waving an unverified list of State Department communists, Joseph McCarthy turned McCarthyism into a national witch hunt.',
            'Few lawmakers dared oppose him—though Republican Senator Margaret Chase Smith ("Declaration of Conscience") bravely warned that the Senate was trading integrity for "fear, ignorance, bigotry, and smear."',
            'Television\'s role proved decisive in 1954: Edward R. Murrow aired a scathing broadcast exposing McCarthy\'s distortions, followed by the live Army–McCarthy Hearings (1954).',
            'When Army counsel Joseph Welch ("Have you no sense of decency?") rebuked McCarthy on national TV, public support collapsed, culminating in Senate censure.'
          ],
          [
            ['Joseph McCarthy', 'Wisconsin senator whose reckless anti-communist charges dominated Washington from 1950 to 1954.'],
            ['McCarthyism', 'Tactic of smearing opponents with unproven accusations of disloyalty or communism.'],
            ['witch hunt', 'Intense investigation targeting political nonconformists based on suspicion rather than evidence.'],
            ['Edward R. Murrow', 'CBS newsman whose 1954 broadcast exposed McCarthy\'s bullying and inaccuracies.'],
            ['Army–McCarthy Hearings (1954)', '36 days of televised Senate hearings that shattered McCarthy\'s public credibility.'],
            ['Senate censure', 'December 1954 bipartisan Senate vote condemning McCarthy\'s conduct.'],
            ['Wheeling, WV speech (1950)', 'McCarthy\'s February 1950 address claiming he held a list of 205 communists inside the State Department.'],
            ['Senator Margaret Chase Smith ("Declaration of Conscience")', '1950 Senate speech by Maine Republican Margaret Chase Smith condemning McCarthyite smears.'],
            ['television\'s role', 'Broadcast medium that brought McCarthy\'s courtroom behavior directly into millions of living rooms in 1954.'],
            ['Joseph Welch ("Have you no sense of decency?")', 'U.S. Army attorney whose emotional rebuke of McCarthy during the 1954 hearings marked the turning point against him.']
          ],
          ['hist-g11-u11-mccarthy-cartoon'],
          [
            P(
              'McCarthy\'s Wheeling Speech (1950) vs. Senator Margaret Chase Smith\'s *"Declaration of Conscience"* (1950)',
              'Political Speech & Senate Address',
              'Contrast McCarthy\'s conspiracy-driven alarmism with Smith\'s defense of constitutional dignity and dissent.'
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
          'G.I. Bill (1944) & baby boom',
          'suburbanization, Levittown & Interstate Highway Act (1956)',
          'Sun Belt migration & white flight',
          'consumer credit & nuclear family ideal',
          'Beat Generation (Kerouac/Ginsberg)',
          'desegregation of military (EO 9981) & Jackie Robinson',
          'Brown v. Board of Education (1954) & overturning Plessy v. Ferguson',
          'Southern Manifesto & SCLC',
          'Emmett Till (1955) & Mamie Till-Mobley',
          'Montgomery Bus Boycott & Little Rock Nine (1957)'
        ],
        timelineOrder: [
          '1944–1948: G.I. Bill (1944) and baby boom launch suburbanization (Levittown); Jackie Robinson and EO 9981 desegregate baseball and the military.',
          '1954: Thurgood Marshall wins Brown v. Board of Education (1954), overturning Plessy v. Ferguson in public schools.',
          '1955: Mamie Till-Mobley holds an open-casket funeral for Emmett Till (1955); Rosa Parks sparks the Montgomery Bus Boycott.',
          '1956: Congress passes the Interstate Highway Act (1956) as Southern lawmakers issue the Southern Manifesto.',
          '1957: MLK Jr. helps found the SCLC; Eisenhower sends federal troops to protect the Little Rock Nine (1957) as Jack Kerouac publishes On the Road.'
        ],
        visualAnalysis: [
          'Examine the Baby Boom & Homeownership Chart (hist-g11-u11-baby-boom-chart) and the 1950s Civil Rights Matrix (hist-g11-u11-civil-rights-matrix): How did postwar prosperity and white flight reshape American cities while Black activists built legal and grassroots momentum?'
        ],
        checkUnderstanding: [
          'How did the G.I. Bill (1944), consumer credit, the Interstate Highway Act (1956), and Sun Belt migration power 1950s suburbanization—and how did white flight affect central cities?',
          'Why did the Beat Generation (Kerouac/Ginsberg) and rock and roll challenge the 1950s nuclear family ideal and television conformity?',
          'How did Thurgood Marshall\'s Brown v. Board of Education (1954) victory begin overturning Plessy v. Ferguson, and how did the Southern Manifesto respond?',
          'How did Emmett Till (1955) (Mamie Till-Mobley), Rosa Parks, the Montgomery Bus Boycott, the SCLC, and the Little Rock Nine (1957) (National Guard vs. federal troops) advance Civil Rights?'
        ],
        discussion: [
          'Compare the 1950s "American Dream" of Levittown and the nuclear family ideal with the criticisms of the Beat Generation and the realities of white flight and segregation.',
          'Why was President Eisenhower\'s decision to send federal troops for the Little Rock Nine (1957) a turning point in federal–state relations over Civil Rights?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the suburban prosperity promised by the G.I. Bill, Levittown, and consumer credit with the racial and cultural realities experienced by Black Americans and Beat Generation critics during the 1950s.'
      }),
      [
        S(
          'The G.I. Bill, Suburbia & Countercultural Critics',
          [
            'Driven by the G.I. Bill (1944), consumer credit, and the baby boom, millions joined postwar suburbanization in mass-produced Levittown tracts, linked by the 1956 Interstate Highway Act (1956) and rapid Sun Belt migration.',
            'Television reinforced the suburban nuclear family ideal, while teenagers embraced rock and roll and writers of the Beat Generation (Kerouac/Ginsberg) rebelled against conformity and materialism.',
            'Beneath the prosperity, white flight drained tax bases from older cities as discriminatory lending and restrictive covenants excluded Black families from most new suburbs.',
            'Thus, the 1950s boom simultaneously built a broad white middle class and deepened metropolitan racial segregation.'
          ],
          [
            ['G.I. Bill (1944)', 'Veterans\' education and housing program that helped expand the postwar middle class, though administered unequally by local boards.'],
            ['baby boom', '1946–1964 surge in U.S. birthrates creating a massive youth consumer market.'],
            ['suburbanization', 'Postwar shift of population, retail, and jobs from cities to outer suburbs.'],
            ['Levittown', 'Prototype mass-produced suburbs built by William Levitt with racially restrictive deeds.'],
            ['Interstate Highway Act (1956)', '1956 federal highway program reshaping commuting, trucking, and suburban sprawl.'],
            ['television', 'Dominant 1950s medium broadcasting shared sitcoms, news, and consumer ads.'],
            ['rock and roll', 'Youth-driven music fusing Black R&B and country, challenging 1950s cultural norms.'],
            ['Sun Belt migration', 'Postwar population shift toward warmer Southern and Western states like California, Texas, and Florida.'],
            ['consumer credit', 'Widespread use of credit cards, auto loans, and mortgages to sustain 1950s spending.'],
            ['white flight', 'Migration of white residents and businesses from urban neighborhoods to racially segregated suburbs.'],
            ['Beat Generation (Kerouac/Ginsberg)', '1950s literary movement (Jack Kerouac, Allen Ginsberg) rejecting suburban conformity, consumerism, and Cold War militarism.'],
            ['nuclear family ideal', '1950s cultural norm celebrating suburban male breadwinners and full-time homemakers.']
          ],
          ['hist-g11-u11-baby-boom-chart'],
          [
            P(
              '1950s Levittown Brochure vs. Beat Generation & Housing Redlining Critique',
              'Sales Brochure & Cultural/Housing Critique',
              'Contrast suburban marketing promises of family harmony with Beat poetry and housing analyses of racial exclusion.'
            )
          ]
        ),
        S(
          'Early Civil Rights Breakthroughs',
          [
            'Jackie Robinson (1947) and Truman\'s desegregation of military (EO 9981) (1948) paved the way for Thurgood Marshall\'s victory in Brown v. Board of Education (1954), overturning Plessy v. Ferguson in public schools—though 101 Southern lawmakers signed the defiant Southern Manifesto.',
            'In 1955, Mamie Till-Mobley\'s courageous open-casket funeral for her murdered son Emmett Till (1955) exposed Jim Crow brutality globally.',
            'Later that year, Rosa Parks\'s arrest launched the Montgomery Bus Boycott, led by Martin Luther King Jr. and followed by the founding of the SCLC.',
            'In 1957, when Governor Orval Faubus used the state National Guard to block the Little Rock Nine (1957), President Eisenhower deployed federal troops (National Guard vs. federal troops) to enforce integration.'
          ],
          [
            ['desegregation of military (EO 9981)', '1948 Truman executive order abolishing racial segregation in the U.S. armed forces.'],
            ['Jackie Robinson', 'Brooklyn Dodgers star who integrated Major League Baseball in 1947.'],
            ['Brown v. Board of Education (1954)', 'Unanimous 1954 Supreme Court ruling striking down school segregation.'],
            ['Thurgood Marshall', 'Lead NAACP counsel in Brown v. Board and future Supreme Court Justice.'],
            ['Emmett Till (1955)', '14-year-old Chicago boy lynched in Mississippi in 1955; his killers\' acquittal sparked outrage.'],
            ['Rosa Parks', 'Montgomery NAACP secretary whose 1955 bus-seat arrest ignited the bus boycott.'],
            ['Montgomery Bus Boycott', '381-day 1955–1956 boycott that integrated Montgomery buses via grassroots carpools and legal action.'],
            ['Martin Luther King Jr.', 'Minister and SCLC co-founder who championed nonviolent direct action.'],
            ['Little Rock Nine (1957)', 'Nine Black students who integrated Little Rock Central High School under 101st Airborne protection.'],
            ['overturning Plessy v. Ferguson', 'Brown\'s rejection of "separate but equal" in public education, declaring segregated schools "inherently unequal."'],
            ['Southern Manifesto', '1956 pledge by 101 Southern congressmen and senators denouncing Brown v. Board and urging resistance to integration.'],
            ['SCLC', 'Southern Christian Leadership Conference, formed in 1957 by MLK Jr. and Black ministers to coordinate nonviolent protest.'],
            ['Mamie Till-Mobley', 'Mother of Emmett Till whose insistence on an open-casket funeral forced the nation to confront racist violence.'],
            ['National Guard vs. federal troops', '1957 Little Rock standoff in which Eisenhower federalized the Arkansas National Guard and sent the 101st Airborne to uphold federal court orders.']
          ],
          ['hist-g11-u11-civil-rights-matrix'],
          [
            P(
              '*Brown v. Board of Education* Unanimous Opinion (1954) vs. Southern Manifesto (1956)',
              'Supreme Court Opinion & Congressional Protest',
              'Contrast Chief Justice Warren\'s psychological and constitutional indictment of segregation with Southern lawmakers\' states\'-rights defiance.'
            )
          ]
        )
      ]
    )
  ]
};
