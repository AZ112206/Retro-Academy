// u11-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 11
// Unit 11: The Early Cold War & 1950s America (1945 – 1960)
// 3 chapters (Ch. 31–33), 6 sections. Geopolitical, civil-liberties, and structural-inequality depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 11: The Early Cold War & 1950s America',
  summary:
    'An analytical study of the Early Cold War and 1950s America from 1945 to 1960: how Kennan\'s containment, Stalin\'s buffer-zone perspective, NATO, NSC-68, Korea\'s limited war, and CIA covert ops defined superpower rivalry; how real espionage (Venona) intersected with McCarthyism, Dennis v. United States, and the Lavender Scare; and how suburban prosperity coexisted with redlining, unequal G.I. Bill access, Beat dissent, and NAACP Civil Rights strategy.',
  chapters: [
    C(
      'Origins of the Cold War & the Korean War (1945 – 1953)',
      'How did the United States move from wartime cooperation with the Soviet Union to a global policy of containment—and how did that strategy play out in Europe and Korea?',
      R({
        vocabCheck: [
          'George Kennan ("Long Telegram") & containment vs. rollback',
          'Stalin\'s buffer-zone perspective & satellite nations',
          'Truman Doctrine (1947), Marshall Plan & Berlin Airlift (1948–49)',
          'NATO (1949) (collective defense Article 5) vs. Warsaw Pact',
          'National Security Act (1947 / CIA & DoD) & NSC-68',
          'Chinese Revolution (1949) & Soviet atomic bomb (1949)',
          'Korean War (1950–1953), limited war doctrine & Truman fires MacArthur',
          'massive retaliation, brinkmanship & arms race & hydrogen bomb',
          'CIA covert ops (Iran/Guatemala) & military–industrial complex (preview)',
          'Sputnik (1957) & Space Race'
        ],
        timelineOrder: [
          '1946–1947: Kennan\'s "Long Telegram" frames containment; Truman Doctrine (1947) and National Security Act (1947 / CIA & DoD) launch the Cold War state.',
          '1948–1949: Berlin Airlift (1948–49), NATO (1949) (Article 5), Soviet atomic bomb (1949), and Chinese Revolution (1949) polarize Eurasia.',
          '1950: NSC-68 urges global rearmament as Korea erupts; Inchon landing and Chinese intervention test limited war doctrine.',
          '1951–1953: Truman fires MacArthur; H-bomb tests escalate the arms race; 1953 Korean armistice sets the DMZ.',
          '1953–1954: Eisenhower adopts massive retaliation and brinkmanship alongside CIA covert ops (Iran/Guatemala).',
          '1957–1961: Sputnik (1957) launches the Space Race, foreshadowing Eisenhower\'s warning on the military–industrial complex (causal chain: postwar security dilemma → institutional containment → globalized covert & nuclear rivalry).'
        ],
        visualAnalysis: [
          'Examine the Divided Europe Map (hist-g11-u11-europe-cold-war-map): Evaluate how NATO\'s collective defense (Article 5) and the Marshall Plan looked from Washington versus Stalin\'s buffer-zone perspective of satellite nations.',
          'Analyze the Korean War Map (hist-g11-u11-korean-war-map): Trace how MacArthur\'s Inchon landing and advance to the Yalu River shifted U.S. aims temporarily from containment to rollback before Chinese intervention restored limited war doctrine.'
        ],
        sourceAnalysis: [
          'Compare George Kennan\'s "Long Telegram" (1946) / Truman Doctrine with Soviet Ambassador Nikolai Novikov\'s 1946 telegram: How do both cables mirror each other\'s security fears and ideological assumptions?',
          'Compare Truman\'s defense of limited war in Korea with General MacArthur\'s 1951 "no substitute for victory" speech: How do they clash over civilian supremacy, Asian vs. European priorities, and nuclear escalation?'
        ],
        checkUnderstanding: [
          'Contrast containment vs. rollback in Europe and Asia, and explain how Stalin\'s buffer-zone perspective and satellite nations shaped Soviet policy.',
          'How did collective defense (Article 5) in NATO (1949), the National Security Act (1947 / CIA & DoD), and NSC-68 transform U.S. peacetime institutions?',
          'Why did Truman insist on limited war doctrine in Korea ("Truman fires MacArthur"), and how did the arms race & hydrogen bomb intensify Eisenhower\'s massive retaliation and brinkmanship?',
          'How did CIA covert ops (Iran/Guatemala) extend containment into the Global South while planting seeds of the military–industrial complex (preview)?'
        ],
        discussion: [
          'Structured Debate 1 — Cold War Responsibility: Was the division of Europe after 1945 primarily driven by Soviet expansion into satellite nations, or by U.S. economic/atomic pressure threatening Stalin\'s buffer zone?',
          'Structured Debate 2 — Covert Intervention & Nuclear Deterrence: Did Eisenhower\'s "New Look" (brinkmanship and CIA covert ops in Iran and Guatemala) keep the peace cheaply, or store up long-term anti-American backlash and nuclear risk?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1945 – 1960): Evaluate the extent to which U.S. foreign policy between 1945 and 1960 represented continuity or change over time from earlier twentieth-century diplomacy, and assess how the Early Cold War reshaped domestic civil liberties, conformity, and Civil Rights. Synthesize containment, NATO, Korea, CIA covert ops, McCarthyism, suburbanization/redlining, and Brown v. Board.'
      }),
      [
        S(
          'Containment, the Marshall Plan & NATO',
          [
            'Competing as rival superpowers, the U.S. viewed Eastern Europe\'s satellite nations as aggressive expansion behind an Iron Curtain, whereas Stalin\'s buffer-zone perspective sought protection after two German invasions.',
            'George Kennan ("Long Telegram") advocated patient containment vs. rollback, shaping the Truman Doctrine (1947), the National Security Act (1947 / CIA & DoD), and the $13 billion Marshall Plan.',
            'After the Berlin Airlift (1948–49), Western powers signed NATO (1949) pledging collective defense (Article 5)—prompting the Soviet Warsaw Pact in 1955.',
            'Following the 1949 Soviet atomic bomb (1949), NSC-68 redefined the Cold War as a global military struggle requiring massive peacetime rearmament.'
          ],
          [
            ['Cold War', '45-year geopolitical, ideological, and nuclear rivalry between the U.S. and USSR.'],
            ['Iron Curtain', 'Churchill\'s 1946 phrase for the ideological and military boundary dividing Europe.'],
            ['containment', 'U.S. strategy of blocking Soviet expansion without provoking direct nuclear war.'],
            ['Truman Doctrine (1947)', '1947 pledge of U.S. aid to governments resisting communist insurgency or Soviet pressure.'],
            ['Marshall Plan', '1948–1951 U.S. economic recovery program rebuilding Western Europe\'s markets and democracies.'],
            ['Berlin Airlift (1948–49)', 'Allied airlift breaking the 1948 Soviet blockade of West Berlin.'],
            ['NATO (1949)', 'First peacetime U.S. military alliance outside the Western Hemisphere.'],
            ['Warsaw Pact', '1955 Soviet-bloc military alliance countering West German entry into NATO.'],
            ['George Kennan ("Long Telegram")', '1946 diplomatic analysis arguing Soviet expansion could be contained by firm, patient Western counterpressure.'],
            ['National Security Act (1947 / CIA & DoD)', '1947 law establishing the Department of Defense, National Security Council, and Central Intelligence Agency.'],
            ['NSC-68', '1950 policy paper urging a huge expansion of U.S. nuclear and conventional forces worldwide.'],
            ['Soviet atomic bomb (1949)', '1949 Soviet nuclear detonation ending the U.S. atomic monopoly.'],
            ['superpowers', 'The United States and Soviet Union as unmatched post-1945 global powers.'],
            ['containment vs. rollback', 'Debate between holding the line against further communist gains (containment) versus actively liberating communist-ruled nations (rollback).'],
            ['Stalin\'s buffer-zone perspective', 'Moscow\'s post-WWII insistence on friendly border states in Eastern Europe to prevent future Western invasions after losing ~27 million citizens in WWII.'],
            ['satellite nations', 'Eastern European states—such as Poland, Hungary, and Czechoslovakia—controlled politically and militarily by the USSR.'],
            ['collective defense (Article 5)', 'NATO\'s core pledge that an armed attack against one member is considered an attack against all members.']
          ],
          ['hist-g11-u11-europe-cold-war-map'],
          [
            P(
              'George Kennan\'s *"Long Telegram"* (1946) / Truman Doctrine vs. Soviet Ambassador Novikov\'s Telegram',
              'Diplomatic Cables & Policy Speech',
              'Analyze how Kennan and Novikov constructed mirror-image security narratives that hardened the bipolar Cold War.'
            )
          ]
        ),
        S(
          'The Korean War & Eisenhower\'s "New Look"',
          [
            'Mao Zedong\'s 1949 Chinese Revolution (1949) and North Korea\'s 1950 crossing of the 38th parallel triggered a UN police action in the Korean War (1950–1953), where Douglas MacArthur\'s Inchon landing pushed north until Chinese intervention.',
            'Truman fires MacArthur to defend civilian command and limited war doctrine, ending in a 1953 armistice at the DMZ.',
            'Eisenhower\'s "New Look" cut conventional troops while escalating the arms race & hydrogen bomb through massive retaliation, brinkmanship, and CIA covert ops (Iran/Guatemala) toppling Mossadegh (1953) and Arbenz (1954).',
            'In 1957, Sputnik (1957) launched the Space Race—while soaring defense budgets prefigured Eisenhower\'s later warning on the military–industrial complex (preview).'
          ],
          [
            ['Chinese Revolution (1949)', '1949 Communist victory establishing the People\'s Republic of China.'],
            ['Mao Zedong', 'Leader of the Chinese Communist Party and PRC founder.'],
            ['Korean War (1950–1953)', '1950–1953 conflict testing containment in Asia and ending in stalemate.'],
            ['38th parallel', 'Latitude line separating North and South Korea.'],
            ['Douglas MacArthur', 'UN commander dismissed by Truman in 1951 for challenging limited-war policy.'],
            ['armistice', '1953 ceasefire ending Korean fighting along the DMZ.'],
            ['brinkmanship', 'Pushing Cold War crises to the brink of nuclear war to extract concessions.'],
            ['UN police action', 'UN-sanctioned military defense of South Korea led by U.S. forces.'],
            ['Inchon landing', 'September 1950 amphibious envelopment turning the early Korean War.'],
            ['Truman fires MacArthur', '1951 dismissal affirming presidential authority and limited war.'],
            ['DMZ', 'Heavily fortified buffer strip separating North and South Korea since 1953.'],
            ['massive retaliation', 'Eisenhower doctrine threatening nuclear strikes in response to Soviet aggression.'],
            ['Sputnik (1957)', '1957 Soviet satellite sparking U.S. panic over missile gaps and science education.'],
            ['Space Race', 'U.S.–Soviet competition for orbital, missile, and space exploration leadership.'],
            ['limited war doctrine', 'Strategy of fighting with restricted geographic goals and non-nuclear weapons to prevent global escalation.'],
            ['arms race & hydrogen bomb', 'Escalating competition after 1952–1953 thermonuclear tests producing weapons hundreds of times more powerful than Hiroshima.'],
            ['military–industrial complex (preview)', 'Interlocking network of defense contractors, Pentagon planners, and lawmakers whose influence Eisenhower warned against in 1961.'],
            ['CIA covert ops (Iran/Guatemala)', '1953 overthrow of Iran\'s Mohammad Mossadegh and 1954 ouster of Guatemala\'s Jacobo Árbenz to protect U.S. strategic and corporate interests.']
          ],
          ['hist-g11-u11-korean-war-map'],
          [
            P(
              'Truman\'s Defense of Limited War in Korea vs. MacArthur\'s *"No Substitute for Victory"* Speech (1951)',
              'Presidential Address & Congressional Speech',
              'Analyze the constitutional and strategic clash between Truman\'s limited-war restraint and MacArthur\'s call for victory over China.'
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
          'Second Red Scare & real Soviet espionage (Venona) vs. exaggerated panic',
          'Federal Loyalty Program, HUAC & Hollywood Ten',
          'blacklisting & chilling effect on labor & dissent',
          'Alger Hiss, Whittaker Chambers & Julius & Ethel Rosenberg',
          'Smith Act (1940) & Dennis v. United States (1951)',
          'Joseph McCarthy (Wheeling speech) & partisan weaponization of anticommunism',
          'Lavender Scare & culture of conformity',
          'Senator Margaret Chase Smith ("Declaration of Conscience")',
          'Edward R. Murrow, television\'s role & decline of liberal labor unions',
          'Army–McCarthy Hearings (1954), Joseph Welch, executive vs. congressional oversight & Senate censure'
        ],
        timelineOrder: [
          '1947: Federal Loyalty Program and HUAC hearings on the Hollywood Ten launch blacklisting and a culture of conformity.',
          '1948–1950: Alger Hiss / Whittaker Chambers case unfolds; Wheeling, WV speech (1950) meets Margaret Chase Smith\'s "Declaration of Conscience."',
          '1951: Dennis v. United States (1951) upholds Smith Act (1940) convictions, deepening the chilling effect on labor & dissent.',
          '1953: Julius & Ethel Rosenberg are executed as the Lavender Scare purges LGBTQ federal workers alongside suspected leftists.',
          '1954 (Spring): Edward R. Murrow and Joseph Welch confront McCarthy in the televised Army–McCarthy Hearings (1954).',
          '1954 (Dec.): Senate censure ends McCarthy\'s power amid debates over executive vs. congressional oversight (causal chain: real espionage + partisan fear → loyalty purges & blacklists → televised accountability).'
        ],
        visualAnalysis: [
          'Examine Herblock\'s 1950 cartoon "Fire!" (hist-g11-u11-mccarthy-cartoon): Analyze how the cartoon captures the tension between legitimate security concerns and McCarthyism\'s threat to constitutional liberties.',
          'Connect the cartoon to television\'s role in 1954: Why did visual media first amplify McCarthy\'s reach and then accelerate his downfall?'
        ],
        sourceAnalysis: [
          'Compare a HUAC interrogation excerpt with the Hollywood Ten / ACLU First Amendment defense: How did HUAC redefine political association as subversion, and how did witnesses invoke constitutional protections?',
          'Compare McCarthy\'s 1950 Wheeling speech with Margaret Chase Smith\'s "Declaration of Conscience": How does Smith critique the partisan weaponization of anticommunism from within McCarthy\'s own party?'
        ],
        checkUnderstanding: [
          'Distinguish real Soviet espionage (Venona) vs. exaggerated panic in the cases of Alger Hiss and Julius & Ethel Rosenberg.',
          'How did the Federal Loyalty Program, HUAC, Dennis v. United States (1951), and the Lavender Scare enforce a culture of conformity and chilling effect on labor & dissent?',
          'Explain how the partisan weaponization of anticommunism contributed to the decline of liberal labor unions after the 1947 Taft–Hartley loyalty oaths.',
          'How did executive vs. congressional oversight clash during the Army–McCarthy Hearings (1954), leading to Senate censure?'
        ],
        discussion: [
          'Structured Debate 1 — Security vs. Liberty: Given later Venona decrypts confirming some Soviet espionage (including Klaus Fuchs and Julius Rosenberg), did Cold War security justify loyalty boards, or did the Second Red Scare inflict lasting constitutional harm?',
          'Structured Debate 2 — Conformity & Silence: Why did institutions—universities, studios, unions, and both political parties—capitulate so quickly to blacklists and the Lavender Scare?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1947 – 1954): Evaluate the causes and constitutional consequences of the Second Red Scare between 1947 and 1954. Synthesize real Soviet espionage concerns, executive loyalty programs, HUAC and Dennis v. United States, the Lavender Scare, partisan weaponization by McCarthy, and the institutional pushback from Margaret Chase Smith, Murrow, and the 1954 hearings.'
      }),
      [
        S(
          'Loyalty Programs, HUAC & Hollywood',
          [
            'Later declassified Venona decrypts revealed real Soviet espionage (Venona) vs. exaggerated panic—confirming spying by Julius & Ethel Rosenberg and Alger Hiss (exposed by Whittaker Chambers)—yet the Second Red Scare swept far beyond actual spies.',
            'Truman\'s Federal Loyalty Program and HUAC investigations of the Hollywood Ten normalized blacklisting and enforced a cautious culture of conformity across universities, newsrooms, and studios.',
            'Meanwhile, the Smith Act (1940)—upheld in Dennis v. United States (1951)—and Taft–Hartley loyalty affidavits produced a severe chilling effect on labor & dissent.',
            'In this comparison to First Red Scare, the 1947–1954 purge proved more bureaucratic, enduring, and deeply embedded in federal agencies.'
          ],
          [
            ['Second Red Scare', '1947–1954 anticommunist campaign of loyalty boards, blacklists, and congressional hearings.'],
            ['HUAC', 'House Un-American Activities Committee investigating alleged subversion.'],
            ['Hollywood Ten', 'Ten filmmakers jailed in 1947 for refusing to answer HUAC political questions.'],
            ['blacklisting', 'Industry-wide ban barring accused leftists from employment.'],
            ['Federal Loyalty Program', '1947 federal screening program dismissing employees deemed security or loyalty risks.'],
            ['Julius & Ethel Rosenberg', 'Couple executed in 1953 for atomic espionage conspiracy.'],
            ['Alger Hiss', 'Former diplomat convicted of perjury in 1950 over espionage allegations.'],
            ['Whittaker Chambers', 'Former communist agent whose testimony implicated Hiss.'],
            ['Smith Act (1940)', 'Statute criminalizing advocacy of government overthrow.'],
            ['Dennis v. United States (1951)', 'Supreme Court decision upholding Smith Act convictions of Communist Party leaders.'],
            ['comparison to First Red Scare', 'Both eras targeted dissenters, though the Second Red Scare built permanent federal loyalty machinery.'],
            ['real Soviet espionage (Venona) vs. exaggerated panic', 'Declassified Venona cables confirmed Soviet spy rings in the 1940s, yet McCarthyism smeared thousands of innocent liberals, teachers, and unionists.'],
            ['culture of conformity', '1950s social pressure discouraging outspoken political, artistic, or lifestyle dissent for fear of being labeled subversive.'],
            ['chilling effect on labor & dissent', 'Fear of investigation that deterred strikes, civil-rights activism, and left-leaning advocacy.']
          ],
          [],
          [
            P(
              'HUAC Interrogation Excerpt vs. Hollywood Ten / ACLU Defense (1947)',
              'Committee Transcript & Civil Liberties Defense',
              'Analyze how HUAC compelled political conformity alongside the Hollywood Ten\'s First Amendment challenge.'
            )
          ]
        ),
        S(
          'McCarthyism & the Army–McCarthy Hearings',
          [
            'From his 1950 Wheeling, WV speech (1950) onward, Joseph McCarthy practiced partisan weaponization of anticommunism—attacking Democrats and fueling a witch hunt resisted early by Senator Margaret Chase Smith ("Declaration of Conscience").',
            'Alongside political purges, the federal government waged the Lavender Scare, firing thousands of gay and lesbian civil servants under the false claim that they were security risks.',
            'Anti-communist purges also accelerated the decline of liberal labor unions, pushing the CIO to expel eleven leftist unions and narrow labor\'s civil-rights agenda.',
            'In 1954, Edward R. Murrow, television\'s role, and Joseph Welch ("Have you no sense of decency?") exposed McCarthy during the Army–McCarthy Hearings (1954)—raising executive vs. congressional oversight disputes before ending in Senate censure.'
          ],
          [
            ['Joseph McCarthy', 'Wisconsin senator whose unfounded loyalty charges defined early-1950s politics.'],
            ['McCarthyism', 'Reckless public accusation of treason or subversion without evidence.'],
            ['witch hunt', 'Persecution of suspected political dissidents fueled by fear.'],
            ['Edward R. Murrow', 'CBS journalist whose 1954 broadcast exposed McCarthy\'s tactics.'],
            ['Army–McCarthy Hearings (1954)', 'Televised 1954 Senate hearings that destroyed McCarthy\'s credibility.'],
            ['Senate censure', '1954 Senate condemnation ending McCarthy\'s influence.'],
            ['Wheeling, WV speech (1950)', 'McCarthy\'s February 1950 speech claiming to hold a list of State Department communists.'],
            ['Senator Margaret Chase Smith ("Declaration of Conscience")', '1950 Senate speech condemning McCarthyite smears and defending free debate.'],
            ['television\'s role', 'Live 1954 broadcasts revealing McCarthy\'s bullying directly to millions of viewers.'],
            ['Joseph Welch ("Have you no sense of decency?")', 'Army counsel whose televised rebuke marked McCarthy\'s political collapse.'],
            ['partisan weaponization of anticommunism', 'Use of "soft on communism" charges by politicians to attack New Deal programs and Democratic opponents.'],
            ['Lavender Scare', '1950s federal purge firing thousands of LGBTQ employees from the State Department and civil service under Executive Order 10450.'],
            ['decline of liberal labor unions', 'Expulsion of militant leftist unions from the CIO, weakening interracial and progressive union organizing.'],
            ['executive vs. congressional oversight', '1954 clash in which Eisenhower invoked "executive privilege" to shield aides from McCarthy\'s subpoenas.']
          ],
          ['hist-g11-u11-mccarthy-cartoon'],
          [
            P(
              'McCarthy\'s Wheeling Speech (1950) vs. Senator Margaret Chase Smith\'s *"Declaration of Conscience"* (1950)',
              'Political Speech & Senate Address',
              'Analyze McCarthy\'s populist conspiracy rhetoric against Smith\'s defense of constitutional restraint.'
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
          'G.I. Bill (1944) & unequal G.I. Bill access for Black veterans',
          'suburbanization, Levittown & Interstate Highway Act (1956)',
          'redlining & FHA restrictive covenants, white flight & urban disinvestment',
          'baby boom, consumer credit, Sun Belt migration & nuclear family ideal',
          'Beat Generation (Kerouac/Ginsberg) & critics of conformity',
          'desegregation of military (EO 9981), Jackie Robinson & NAACP legal strategy',
          'Brown v. Board of Education (1954) (overturning Plessy) & massive resistance (Southern Manifesto)',
          'Cold War diplomatic pressure on U.S. race relations',
          'Emmett Till (1955) (Mamie Till-Mobley), Rosa Parks & Montgomery Bus Boycott',
          'SCLC, grassroots organizing & Little Rock Nine (1957)'
        ],
        timelineOrder: [
          '1944–1948: G.I. Bill (1944) and baby boom launch Levittown suburbs (marked by redlining); Jackie Robinson and EO 9981 challenge segregation.',
          '1954: NAACP legal strategy (gradual precedent) culminates in Brown v. Board of Education (1954), overturning Plessy v. Ferguson.',
          '1955: Emmett Till (1955) (Mamie Till-Mobley) and Rosa Parks ignite the Montgomery Bus Boycott.',
          '1956: Interstate Highway Act (1956) accelerates white flight and urban disinvestment as Southern lawmakers sign the Southern Manifesto.',
          '1957 (Spring–Fall): MLK Jr. helps found the SCLC; Eisenhower cites Cold War diplomatic pressure on U.S. race relations when sending troops for the Little Rock Nine (1957).',
          '1960: By 1960, suburban inequality and massive resistance set the stage for 1960s grassroots organizing (causal chain: postwar boom + excluded minorities → legal & nonviolent breakthroughs → federal enforcement).'
        ],
        visualAnalysis: [
          'Examine the Baby Boom & Homeownership Chart (hist-g11-u11-baby-boom-chart): Explain how unequal G.I. Bill access for Black veterans, redlining & FHA restrictive covenants, and urban disinvestment produced a racialized wealth gap beneath rising homeownership.',
          'Analyze the 1950s Civil Rights Matrix (hist-g11-u11-civil-rights-matrix) and Unit 11 Horizontal Timeline (hist-g11-u11-timeline): Trace how legal victories (Brown) and grassroots organizing (Montgomery) reinforced each other despite massive resistance.'
        ],
        sourceAnalysis: [
          'Compare a 1950s Levittown brochure with Beat Generation and redlining critiques of suburban exclusion: How do both sources reveal the cultural and racial boundaries of the 1950s suburban dream?',
          'Compare the unanimous 1954 Brown v. Board opinion with the 1956 Southern Manifesto: How do Chief Justice Warren and Southern lawmakers offer irreconcilable interpretations of the 14th Amendment and federal judicial power?'
        ],
        checkUnderstanding: [
          'How did redlining & FHA restrictive covenants, unequal G.I. Bill access for Black veterans, white flight, and urban disinvestment shape metropolitan inequality even as the baby boom and Sun Belt migration boomed?',
          'Why did critics of conformity—including the Beat Generation (Kerouac/Ginsberg) and sociologists—question the 1950s nuclear family ideal and television culture?',
          'Trace the NAACP legal strategy (gradual precedent) from graduate-school cases to Brown v. Board of Education (1954), and explain how massive resistance (Southern Manifesto) stalled school integration.',
          'How did Cold War diplomatic pressure on U.S. race relations influence Eisenhower\'s intervention for the Little Rock Nine (1957), and how did grassroots organizing sustain the Montgomery Bus Boycott?'
        ],
        discussion: [
          'Structured Debate 1 — Postwar Suburbanization: Did federal policies like the G.I. Bill, FHA loans, and the Interstate Highway Act primarily democratize middle-class homeownership, or institutionalize metropolitan racial segregation?',
          'Structured Debate 2 — Legal vs. Grassroots Strategy: Was NAACP litigation (Thurgood Marshall) or grassroots nonviolent direct action (Rosa Parks, Montgomery, SCLC) more decisive in breaking Jim Crow during the 1950s?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1945 – 1960): Evaluate the extent to which 1950s economic prosperity and Cold War pressures transformed American society and advanced Civil Rights between 1945 and 1960. Synthesize suburbanization (G.I. Bill, Levittown, Interstate Highways), redlining and white flight, Beat dissent, NAACP legal strategy (Brown), grassroots organizing (Montgomery, Till), and federal intervention at Little Rock.'
      }),
      [
        S(
          'The G.I. Bill, Suburbia & Countercultural Critics',
          [
            'Driven by the G.I. Bill (1944), consumer credit, the baby boom, and the 1956 Interstate Highway Act (1956), suburbanization and Sun Belt migration transformed metropolitan America.',
            'Yet redlining & FHA restrictive covenants, combined with unequal G.I. Bill access for Black veterans, barred most Black families from Levittown and federally backed mortgages—fueling white flight and long-term urban disinvestment.',
            'As television promoted the suburban nuclear family ideal and teenagers embraced rock and roll, critics of conformity—led by the Beat Generation (Kerouac/Ginsberg) and writers like Betty Friedan and William Whyte—challenged consumer materialism.',
            'Thus, postwar abundance widened the white middle class while entrenching racialized wealth and housing divides.'
          ],
          [
            ['G.I. Bill (1944)', 'Veterans\' tuition and mortgage program that fueled postwar middle-class growth.'],
            ['baby boom', '1946–1964 surge in U.S. birthrates.'],
            ['suburbanization', 'Mass postwar growth of residential suburbs outside central cities.'],
            ['Levittown', 'Mass-produced postwar suburbs featuring racially restrictive covenants.'],
            ['Interstate Highway Act (1956)', '1956 highway program accelerating suburban sprawl and auto dependency.'],
            ['television', 'Dominant 1950s broadcast medium shaping consumer and political culture.'],
            ['rock and roll', 'Youth music blending R&B and country that challenged 1950s social norms.'],
            ['Sun Belt migration', 'Postwar population shift toward Southern and Western defense and service hubs.'],
            ['consumer credit', 'Expansion of mortgages, auto loans, and credit cards fueling household spending.'],
            ['white flight', 'Exodus of white residents and capital from urban cores to segregated suburbs.'],
            ['Beat Generation (Kerouac/Ginsberg)', '1950s literary counterculture critiquing consumer conformity and Cold War anxiety.'],
            ['nuclear family ideal', '1950s domestic ideal centered on suburban homemakers and male breadwinners.'],
            ['redlining & FHA restrictive covenants', 'Federal Housing Administration maps and deed restrictions denying low-interest mortgages to Black and integrated neighborhoods.'],
            ['unequal G.I. Bill access for Black veterans', 'Local administration of G.I. Bill benefits in the South and North that steered Black veterans away from white colleges and FHA suburban loans.'],
            ['urban disinvestment', 'Loss of tax revenue, jobs, and public infrastructure in inner cities as highways and white flight favored suburbs.'],
            ['critics of conformity', 'Writers and sociologists (C. Wright Mills, David Riesman, Beat poets) questioning corporate "organization man" conformity.']
          ],
          ['hist-g11-u11-baby-boom-chart'],
          [
            P(
              '1950s Levittown Brochure vs. Beat Generation & Housing Redlining Critique',
              'Sales Brochure & Cultural/Housing Critique',
              'Analyze suburban marketing promises alongside Beat literary rebellion and structural critiques of FHA redlining.'
            )
          ]
        ),
        S(
          'Early Civil Rights Breakthroughs',
          [
            'Building on Jackie Robinson (1947) and Truman\'s desegregation of military (EO 9981), Thurgood Marshall\'s NAACP legal strategy (gradual precedent) dismantled "separate but equal" in Brown v. Board of Education (1954), overturning Plessy v. Ferguson.',
            'Southern leaders responded with massive resistance and the 1956 Southern Manifesto, closing public schools in parts of Virginia rather than integrating.',
            'Meanwhile, grassroots organizing—energized by Mamie Till-Mobley\'s open-casket funeral for Emmett Till (1955), Rosa Parks, the Montgomery Bus Boycott, Martin Luther King Jr., and the SCLC—proved the power of mass nonviolent action.',
            'Faced with global Cold War diplomatic pressure on U.S. race relations (exploited by Soviet propaganda), Eisenhower deployed federal troops (National Guard vs. federal troops) to protect the Little Rock Nine (1957).'
          ],
          [
            ['desegregation of military (EO 9981)', '1948 executive order integrating the U.S. armed forces.'],
            ['Jackie Robinson', 'Brooklyn Dodgers pioneer who integrated Major League Baseball in 1947.'],
            ['Brown v. Board of Education (1954)', '1954 Supreme Court ruling outlawing public school segregation.'],
            ['Thurgood Marshall', 'NAACP chief counsel who argued Brown v. Board and later served on the Supreme Court.'],
            ['Emmett Till (1955)', '14-year-old murdered in Mississippi in 1955 whose open-casket funeral galvanized Civil Rights activism.'],
            ['Rosa Parks', 'Montgomery activist whose 1955 arrest sparked the bus boycott.'],
            ['Montgomery Bus Boycott', '381-day boycott that integrated Montgomery buses via grassroots organization and Supreme Court victory.'],
            ['Martin Luther King Jr.', 'Minister and SCLC leader who articulated nonviolent direct action.'],
            ['Little Rock Nine (1957)', 'Nine Black students escorted by U.S. Army troops to integrate Central High School.'],
            ['overturning Plessy v. Ferguson', 'Brown\'s rejection of "separate but equal" in public education.'],
            ['Southern Manifesto', '1956 congressional pledge by 101 Southern lawmakers opposing school desegregation.'],
            ['SCLC', 'Southern Christian Leadership Conference founded in 1957 to coordinate regional nonviolent protests.'],
            ['Mamie Till-Mobley', 'Mother of Emmett Till whose open-casket decision exposed Jim Crow terror worldwide.'],
            ['National Guard vs. federal troops', '1957 Little Rock confrontation in which Eisenhower federalized the Arkansas Guard and sent the 101st Airborne.'],
            ['NAACP legal strategy (gradual precedent)', 'Multi-decade litigation campaign targeting unequal graduate schools (Sweatt v. Painter) before challenging K–12 segregation directly in Brown.'],
            ['massive resistance', 'Coordinated Southern white campaign of school closures, pupil-placement laws, and White Citizens\' Councils to block Brown.'],
            ['Cold War diplomatic pressure on U.S. race relations', 'State Department concern that Jim Crow violence damaged U.S. credibility among newly independent nations in Asia and Africa.'],
            ['grassroots organizing', 'Local Black women\'s councils, church carpools, and youth activists (such as Jo Ann Robinson) who sustained the Montgomery Bus Boycott.']
          ],
          ['hist-g11-u11-civil-rights-matrix', 'hist-g11-u11-timeline'],
          [
            P(
              '*Brown v. Board of Education* Unanimous Opinion (1954) vs. Southern Manifesto (1956)',
              'Supreme Court Opinion & Congressional Protest',
              'Analyze Chief Justice Warren\'s constitutional ruling against Southern lawmakers\' states\'-rights defiance.'
            )
          ]
        )
      ]
    )
  ]
};
