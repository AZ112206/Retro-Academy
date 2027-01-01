// u8-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 8
// Unit 8: The Cold War & Global Decolonization (1945 – 1991)
// 3 chapters (Ch. 19–21), 6 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 8: The Cold War & Global Decolonization',
  summary:
    'An advanced seminar on the Cold War, global decolonization, and transnational resistance (1945–1994): how ideological rivalry between the United States and the Soviet Union divided the world into rival military blocs, nuclear deterrence, and proxy wars across Asia, Africa, and Latin America before ending without superpower nuclear exchange; how Asian and African peoples won independence through negotiation, civil disobedience, and armed struggle while confronting artificial borders, neocolonialism, and Cold War alignment pressures; and how China pivoted from Maoist mass mobilization to state-led market reform as grassroots movements—from South Africa’s anti-apartheid struggle to 1968 protests—reshaped global human rights.',
  chapters: [
    C(
      'The Cold War & Global Proxy Conflicts (1945–1991)',
      'How did ideological rivalry between capitalism and communism divide the world into rival blocs and proxy wars—and why did the Cold War end without direct nuclear war between the superpowers?',
      R({
        vocabCheck: [
          'Synthesize how George Kennan (Long Telegram), the Truman Doctrine, and the Berlin Airlift institutionalized containment and solidified a bipolar world separated by the Iron Curtain.',
          'Compare the collective security structures of NATO and the Warsaw Pact with the cultural and political mobilization of ideological propaganda and the military-industrial complex.',
          'Explain how Sputnik, the Space Race, the nuclear arms race, and the Berlin Wall reflected both technological competition and the fragility of deterrence.',
          'Analyze the Cuban Missile Crisis as the apex of brinkmanship and explain how Mutually Assured Destruction (MAD) stabilized superpower restraint while encouraging SALT treaties and détente.',
          'Evaluate how domino theory turned postcolonial battlegrounds into proxy wars—specifically across the 38th parallel in the Korean War and under Ho Chi Minh in the Vietnam War.',
          'Compare Cold War interventions in the Angolan Civil War and Sandinista-Contras (Nicaragua) with the Soviet-Afghan War, where U.S.-backed mujahideen bled Soviet resources.',
          'Assess how the Strategic Defense Initiative (SDI), Solidarity (Poland), the Velvet Revolution, and Baltic independence movements converged with Mikhail Gorbachev’s glasnost and perestroika.',
          'Trace the sequence linking the collapse of Warsaw Pact, the fall of the Berlin Wall (1989), and the dissolution of the USSR (1991), explaining why nuclear proliferation remained a central concern.'
        ],
        timelineOrder: [
          '1947–1949: The Truman Doctrine announces U.S. containment, the Berlin Airlift breaks the Soviet blockade of West Berlin, and NATO forms to counter Soviet power behind the Iron Curtain.',
          '1950–1957: The Korean War erupts across the 38th parallel as an early proxy war, the Warsaw Pact formalizes the Eastern bloc, and the Soviet launch of Sputnik inaugurates the Space Race.',
          '1961–1962: East Germany erects the Berlin Wall to stem defections, and the Cuban Missile Crisis pushes the superpowers to the brink of nuclear war before Mutually Assured Destruction (MAD) fosters crisis hotlines and restraint.',
          '1965–1975: U.S. escalation in the Vietnam War tests domino theory against Ho Chi Minh’s forces, while détente and the SALT treaties temporarily moderate the nuclear arms race.',
          '1979–1985: The Soviet-Afghan War pits Soviet troops against U.S.-backed mujahideen, Solidarity (Poland) challenges communist monopoly, and the Strategic Defense Initiative (SDI) intensifies technological pressure on Moscow.',
          '1989–1991: Gorbachev’s glasnost and perestroika accelerate the collapse of Warsaw Pact, the Velvet Revolution, and the fall of the Berlin Wall (1989), culminating in Baltic independence movements and the dissolution of the USSR (1991).'
        ],
        visualAnalysis: [
          'Examine the Cold War World Map (hist-g10-u8-cold-war-world-map): Trace the geographic alignment of NATO, the Warsaw Pact, and major proxy wars in Korea, Vietnam, Angola, Nicaragua, and Afghanistan. How did maritime chokepoints and postcolonial borders turn regional conflicts into global superpower arenas?',
          'Analyze the Nuclear Stockpile Chart (hist-g10-u8-nuclear-stockpile-chart): Compare the trajectory of U.S. and Soviet warhead arsenals from 1945 through détente, the SALT treaties, the early-1980s buildup, and post-1991 reductions. What does the chart reveal about the logic of Mutually Assured Destruction (MAD) and nuclear proliferation?'
        ],
        sourceAnalysis: [
          'Compare the paired U.S. and Soviet political cartoons (hist-g10-u8-paired-cartoons) alongside George Kennan’s containment rationale and Soviet sphere-defense arguments: How does each side use visual caricature and ideological propaganda to portray its rival as the aggressor while framing its own bloc as defensive?',
          'Compare Ronald Reagan’s "Tear Down This Wall" speech (1987) with Mikhail Gorbachev’s perestroika address: How does Reagan frame the Berlin Wall as a moral indictment of Soviet authoritarianism, while Gorbachev argues for internal restructuring and "new political thinking" to rescue socialism without risking nuclear confrontation?'
        ],
        checkUnderstanding: [
          'Explain why ideological rivalry between capitalism and communism hardened into a bipolar world between 1946 and 1955, citing the Long Telegram, Truman Doctrine, Berlin Airlift, NATO, and the Warsaw Pact.',
          'Assess how the Cuban Missile Crisis demonstrated both the perils of brinkmanship and the stabilizing logic of Mutually Assured Destruction (MAD), leading to détente and the SALT treaties.',
          'Analyze why superpower avoidance of direct combat shifted violence onto postcolonial battlegrounds in Korea, Vietnam, Angola, Nicaragua, and Afghanistan.',
          'Evaluate the relative weight of internal Soviet structural crisis (glasnost, perestroika, Chernobyl, economic stagnation), grassroots civic resistance (Solidarity, Velvet Revolution, Baltic movements), and external U.S. pressure (SDI, mujahideen support) in ending the Cold War.'
        ],
        discussion: [
          'Structured Debate 1 — Deterrence vs. Brinkmanship: Did nuclear weapons and Mutually Assured Destruction (MAD) prevent World War III by imposing rational restraint, or did brinkmanship during the Berlin crises and Cuban Missile Crisis bring humanity unacceptably close to accidental annihilation?',
          'Structured Debate 2 — Who Ended the Cold War?: Was the collapse of the Soviet bloc driven primarily by Western containment, military spending, and the Strategic Defense Initiative (SDI), or by internal reform under Mikhail Gorbachev and peaceful revolutions from below in Eastern Europe?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Evaluate how Cold War superpower intervention reshaped newly independent and developing nations across Asia, Africa, and Latin America between 1947 and 1991. Using evidence from political cartoons, diplomatic speeches, and global conflict maps, analyze both changes in local political sovereignty and continuities in foreign economic and military influence.'
      }),
      [
        S(
          'Alliances, Arms Race & Political Cartoons',
          [
            'Following World War II, ideological rivalry between capitalist democracies and Soviet communism hardened into the Cold War, splitting Europe across an Iron Curtain and organizing a bipolar world led by two nuclear superpowers.',
            'Guided by George Kennan (Long Telegram), U.S. containment took concrete form through the Truman Doctrine, the Berlin Airlift, and NATO, prompting Moscow to consolidate Eastern Europe through the Warsaw Pact.',
            'Superpower competition escalated into a nuclear arms race and Space Race—marked by Sputnik, the Berlin Wall, and nuclear proliferation—while domestic economies sustained a permanent military-industrial complex and pervasive ideological propaganda.',
            'During the 1962 Cuban Missile Crisis, brinkmanship brought the world to the edge of thermonuclear exchange, underscoring the terrifying logic of Mutually Assured Destruction (MAD) while encouraging a gradual shift toward détente and the SALT treaties.',
            'In the Global South, U.S. planners invoked domino theory to justify covert and overt interventions aimed at halting perceived communist expansion.'
          ],
          [
            ['Cold War', 'Geopolitical, ideological, and economic rivalry between the United States and the Soviet Union (1947–1991) waged through alliances, espionage, propaganda, and proxy conflicts without direct superpower combat.'],
            ['superpowers', 'States possessing unmatched global military, nuclear, economic, and diplomatic reach—specifically the United States and the Soviet Union after 1945.'],
            ['Iron Curtain', 'Term popularized by Winston Churchill in 1946 describing the political, military, and ideological barrier dividing Soviet-dominated Eastern Europe from Western Europe.'],
            ['containment', 'Core U.S. Cold War strategy aimed at preventing the geographic spread of Soviet communism through economic aid, alliances, and military deterrence.'],
            ['Truman Doctrine', '1947 U.S. policy pledging political, military, and economic support to nations threatened by authoritarian or communist insurgency, beginning with Greece and Turkey.'],
            ['NATO', 'North Atlantic Treaty Organization (1949), a collective-defense military alliance linking the United States, Canada, and Western European democracies.'],
            ['Warsaw Pact', '1955 Soviet-led military alliance of Eastern European communist states formed in response to West Germany’s entry into NATO.'],
            ['nuclear arms race', 'Competitive buildup of atomic, thermonuclear, and intercontinental ballistic arsenals by the U.S. and USSR from 1949 through the 1980s.'],
            ['Space Race', 'Cold War technological competition for orbital and lunar supremacy, serving as both scientific prestige and a demonstration of missile delivery capability.'],
            ['Berlin Wall', 'Concrete barrier erected by East Germany in August 1961 to seal off West Berlin and halt mass emigration from the Eastern bloc.'],
            ['bipolar world', 'International system structured around two dominant rival power centers—Washington and Moscow—that pressured other states to align.'],
            ['domino theory', 'U.S. strategic premise that if one country fell to communism, neighboring states would rapidly follow in a chain reaction.'],
            ['Cuban Missile Crisis', 'Thirteen-day October 1962 confrontation over Soviet nuclear missiles deployed in Cuba, representing the closest the superpowers came to nuclear war.'],
            ['brinkmanship', 'Diplomatic strategy of pushing a crisis to the threshold of war to force an adversary to back down.'],
            ['Mutually Assured Destruction (MAD)', 'Deterrence doctrine holding that any nuclear first strike would trigger a devastating retaliatory strike, guaranteeing the destruction of both sides.'],
            ['Sputnik', 'First artificial Earth satellite, launched by the Soviet Union in October 1957, shocking Western leaders and accelerating U.S. science and missile spending.'],
            ['détente', 'Period of eased Cold War tensions during the 1970s characterized by arms-control negotiations, trade agreements, and diplomatic summits.'],
            ['George Kennan (Long Telegram)', '1946 dispatch by U.S. diplomat George Kennan analyzing Soviet insecurity and expansionism, laying the intellectual foundation for containment.'],
            ['Berlin Airlift', '1948–1949 Allied air-supply operation that sustained West Berlin for eleven months after Stalin blockaded road and rail access.'],
            ['nuclear proliferation', 'Spread of nuclear weapons technology and fissile materials to additional states beyond the original superpowers.'],
            ['SALT treaties', 'Strategic Arms Limitation Talks (SALT I in 1972 and SALT II in 1979) capping ballistic missile launchers and anti-ballistic missile systems.'],
            ['military-industrial complex', 'Interlocking network of armed forces, defense contractors, and political institutions whose influence Dwight D. Eisenhower warned could distort democratic priorities.'],
            ['ideological propaganda', 'State-backed media, education, cinema, and political cartoons portraying capitalism or communism as morally superior while demonizing the rival bloc.']
          ],
          ['hist-g10-u8-cold-war-world-map', 'hist-g10-u8-paired-cartoons'],
          [
            P(
              'George Kennan, "The Long Telegram" (1946) vs. Soviet Sphere Defense Rationale (Novikov Telegram, 1946)',
              'Diplomatic Cables (Comparing Viewpoints)',
              'Kennan argues that Soviet power is impervious to logic but sensitive to counterforce, justifying containment; Nikolai Novikov counters that U.S. bases and atomic monopoly threaten Soviet survival. Compare how mutual suspicion locked both powers into escalation.'
            ),
            P(
              'Paired U.S. & Soviet Cold War Political Cartoons (1947–1962)',
              'Visual Propaganda (Comparing Viewpoints)',
              'U.S. editorial cartoons depict the Iron Curtain and Marshall Plan as shields for freedom, whereas Soviet Krokodil cartoons caricature NATO and dollar diplomacy as imperialist encirclement. Analyze how each cartoon simplifies complex geopolitics for domestic audiences.'
            )
          ]
        ),
        S(
          'Proxy Wars & the End of the Cold War',
          [
            'Because direct combat between nuclear superpowers risked annihilation, Cold War rivalries erupted in devastating proxy wars across postcolonial battlegrounds in Asia, Africa, and Latin America.',
            'In East and Southeast Asia, the Korean War froze division along the 38th parallel, while the Vietnam War pitted U.S. firepower against Ho Chi Minh’s nationalist-communist movement, ending in U.S. withdrawal and Vietnamese unification.',
            'Superpowers also armed rival factions in the Angolan Civil War, financed opposing sides in the Sandinista-Contras (Nicaragua) conflict, and clashed indirectly in the Soviet-Afghan War, where U.S.-backed mujahideen inflicted heavy Soviet losses.',
            'In the 1980s, mounting economic strain, the U.S. Strategic Defense Initiative (SDI), and grassroots movements like Solidarity (Poland) coincided with Mikhail Gorbachev’s reforms of glasnost and perestroika.',
            'Refusing to use Soviet tanks to prop up satellite regimes, Gorbachev enabled the Velvet Revolution, the collapse of Warsaw Pact, the fall of the Berlin Wall (1989), Baltic independence movements, and the dissolution of the USSR (1991).'
          ],
          [
            ['proxy wars', 'Armed conflicts in third countries in which rival superpowers supply weapons, funding, intelligence, or advisors without fighting each other directly.'],
            ['Korean War', '1950–1953 conflict between Soviet- and Chinese-backed North Korea and U.S.-led UN forces defending South Korea, ending in an armistice along the 38th parallel.'],
            ['Vietnam War', 'Protracted Cold War conflict (1955–1975) in which U.S. and South Vietnamese forces fought communist North Vietnam and the Viet Cong, ending with communist victory.'],
            ['Mikhail Gorbachev', 'Last leader of the Soviet Union (1985–1991), whose political and economic reforms unintentionally accelerated the end of Soviet rule.'],
            ['glasnost', 'Gorbachev’s policy of "openness," relaxing censorship and permitting public debate over Soviet history, corruption, and governance.'],
            ['perestroika', 'Gorbachev’s program of "restructuring" aimed at decentralizing Soviet economic planning and introducing limited market incentives.'],
            ['fall of the Berlin Wall (1989)', 'November 9, 1989 opening and dismantling of the Berlin Wall by crowds, symbolizing the collapse of communist rule in Eastern Europe.'],
            ['dissolution of the USSR (1991)', 'December 1991 formal breakup of the Soviet Union into fifteen independent republics, ending the Cold War.'],
            ['38th parallel', 'Latitude line dividing the Korean Peninsula into Soviet and U.S. occupation zones in 1945 and remaining the approximate boundary after the 1953 armistice.'],
            ['Ho Chi Minh', 'Vietnamese revolutionary leader who fused anti-colonial nationalism with communism to defeat French rule and lead North Vietnam.'],
            ['Angolan Civil War', 'Post-independence conflict (1975–2002) in which Cuba and the USSR backed the MPLA government while the U.S. and apartheid South Africa backed UNITA rebels.'],
            ['Sandinista-Contras (Nicaragua)', '1980s Nicaraguan conflict pitting the left-wing Sandinista government against U.S.-funded Contra insurgents.'],
            ['Soviet-Afghan War', '1979–1989 Soviet military intervention to prop up Kabul’s communist regime against Afghan resistance fighters, draining Soviet finances and morale.'],
            ['Solidarity (Poland)', 'Independent Polish trade union led by Lech Wałęsa that mobilized millions of workers and helped topple communist rule in 1989.'],
            ['postcolonial battlegrounds', 'Newly independent Asian and African nations whose internal struggles over governance and resources became militarized by Cold War intervention.'],
            ['mujahideen', 'Coalition of Afghan guerrilla fighters—armed by the U.S., Pakistan, and Saudi Arabia—who resisted Soviet occupation during the 1980s.'],
            ['Strategic Defense Initiative (SDI)', '1983 U.S. space-based missile-defense proposal ("Star Wars") that pressured the Soviet economy to match advanced military technology.'],
            ['Velvet Revolution', 'Peaceful November–December 1989 civic uprising in Czechoslovakia that ended four decades of communist single-party rule without bloodshed.'],
            ['Baltic independence movements', 'Mass peaceful mobilizations in Estonia, Latvia, and Lithuania (1988–1991) demanding restoration of pre-1940 sovereignty from the USSR.'],
            ['collapse of Warsaw Pact', 'Rapid 1989–1991 disintegration of Moscow’s Eastern European alliance system following non-communist elections and formal dissolution in 1991.']
          ],
          ['hist-g10-u8-nuclear-stockpile-chart', 'hist-g10-u8-cold-war-timeline'],
          [
            P(
              'Ronald Reagan, "Tear Down This Wall" Speech at the Brandenburg Gate (June 12, 1987)',
              'Presidential Address (Comparing Viewpoints)',
              'Standing before the Berlin Wall, Reagan challenges Gorbachev to prove his commitment to reform by dismantling the barrier dividing Europe. Examine how Reagan links individual liberty to geopolitical peace.'
            ),
            P(
              'Mikhail Gorbachev, Speech on Perestroika and "New Political Thinking" (1987–1988)',
              'Reformist Policy Address (Comparing Viewpoints)',
              'Gorbachev argues that nuclear interdependence makes class warfare outdated and calls for domestic restructuring to revitalize socialism. Contrast his vision of controlled reform with the rapid collapse that followed.'
            )
          ]
        )
      ]
    ),
    C(
      'Decolonization in Asia & Africa (1947–1975)',
      'Why did Asian and African peoples choose different paths—negotiation, civil disobedience, or armed struggle—to win independence, and what challenges faced newly independent states?',
      R({
        vocabCheck: [
          'Compare the mass civil disobedience strategy of Mahatma Gandhi and the Salt March with the political negotiations between the Indian National Congress, Muhammad Ali Jinnah, and the Muslim League.',
          'Analyze how the Partition of India (1947) created Pakistan, triggered a catastrophic refugee crisis, and left the unresolved Kashmir dispute—later compounded by the Bangladesh Liberation War (1971).',
          'Explain how Jawaharlal Nehru, the Bandung Conference (1955), and leaders like Sirimavo Bandaranaike shaped the Non-Aligned Movement, Third World solidarity, and economic non-alignment.',
          'Distinguish between direct vs. negotiated transition in British West Africa—led by Kwame Nkrumah (Ghana) in the Gold Coast—and violent settler colony resistance.',
          'Compare the Mau Mau Uprising under British rule and Jomo Kenyatta (Kenya) with the FLN (Algerian War of Independence) in Algeria and Fanon’s anti-colonial critique.',
          'Evaluate how artificial borders and colonial borders undermined post-independence stability in the Congo under Patrice Lumumba and across newly sovereign African states.',
          'Assess how resource extraction dependency, neocolonialism, and one-party state challenges constrained sovereignty despite Pan-Africanism and the Organization of African Unity (OAU).',
          'Explain why Portuguese colonies (Angola/Mozambique) endured delayed decolonization and protracted liberation wars into the mid-1970s.'
        ],
        timelineOrder: [
          '1930–1947: Gandhi’s Salt March galvanizes mass civil disobedience, culminating in British withdrawal and the Partition of India (1947) into India and Pakistan amid a massive refugee crisis.',
          '1952–1955: The Mau Mau Uprising erupts in Kenya against British settler land monopoly, while Asian and African delegates meet at the Bandung Conference (1955) to articulate Non-Aligned principles.',
          '1957–1960: Kwame Nkrumah leads the Gold Coast to independence as Ghana (1957), followed by the "Year of Africa" (1960) and Patrice Lumumba’s brief premiership in the Congo.',
          '1962–1963: After a brutal war led by the FLN, Algeria wins independence from France (1962), and Kenya achieves independence under Jomo Kenyatta as the Organization of African Unity (OAU) forms (1963).',
          '1971: East Pakistan breaks away in the Bangladesh Liberation War (1971), reshaping South Asian geopolitics.',
          '1974–1975: Following Portugal’s Carnation Revolution, Portuguese colonies (Angola/Mozambique) achieve independence—immediately entering Cold War-fueled civil conflicts.'
        ],
        visualAnalysis: [
          'Examine the Global Decolonization Map (hist-g10-u8-decolonization-map): Trace the chronological waves of independence from South Asia (1947) to North and Sub-Saharan Africa (1956–1964) and Portuguese Africa (1975). How do colonial borders and settler populations correlate with peaceful vs. armed transitions?',
          'Analyze the Independence Pathways Matrix (hist-g10-u8-independence-matrix): Compare India, Ghana, Kenya, Algeria, Congo, and Angola across colonial power, transition method (negotiated vs. armed), Cold War interference, and post-independence state capacity.'
        ],
        sourceAnalysis: [
          'Compare Jawaharlal Nehru’s "Tryst with Destiny" speech (August 14–15, 1947) with the Bandung Conference Ten Principles (1955): How does Nehru balance triumph over British rule with anxiety over Partition violence, and how does Bandung translate national independence into collective Third World solidarity?',
          'Compare Kwame Nkrumah’s Ghana Independence Speech (March 6, 1957) with the FLN Proclamation (November 1, 1954): Contrast Nkrumah’s emphasis on Pan-Africanism and constitutional transition with the FLN’s justification of armed struggle against French settler colonialism.'
        ],
        checkUnderstanding: [
          'Explain why decolonization in South Asia combined mass civil disobedience with elite constitutional negotiation yet still produced the violent Partition of India (1947) and the Kashmir dispute.',
          'Analyze how the Non-Aligned Movement and Bandung Conference sought to protect newly independent nations from both Cold War superpower blocs and neocolonialism.',
          'Compare why Ghana achieved independence through negotiated mass politics while Kenya (Mau Mau Uprising), Algeria (FLN), and Angola/Mozambique experienced protracted armed conflict.',
          'Evaluate the structural obstacles facing post-independence African states, including artificial borders, Patrice Lumumba’s assassination in the Congo, resource extraction dependency, and one-party state challenges.'
        ],
        discussion: [
          'Structured Debate 1 — Strategy of Liberation: Was Mahatma Gandhi’s civil disobedience or Frantz Fanon’s anti-colonial critique of armed resistance more decisive in dismantling European empires, or did the choice depend entirely on whether a colony had entrenched European settlers?',
          'Structured Debate 2 — Promise vs. Limits of Non-Alignment: Did the Non-Aligned Movement successfully carve out an independent diplomatic space for the Global South, or did economic dependency and Cold War proxy pressures make true non-alignment impossible?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare the causes and outcomes of negotiated decolonization (such as India and Ghana) with armed liberation struggles (such as Algeria and Portuguese Africa) between 1947 and 1975. Evaluate how colonial legacies—including artificial borders and neocolonialism—shaped post-independence governance.'
      }),
      [
        S(
          'South Asia & the Non-Aligned Movement',
          [
            'Post-1945 decolonization accelerated as war-weakened European empires faced organized nationalist movements; in South Asia, Mahatma Gandhi’s civil disobedience—exemplified by the 1930 Salt March—mobilized millions across class and caste lines.',
            'Competing visions between Jawaharlal Nehru’s secular Indian National Congress and Muhammad Ali Jinnah’s Muslim League culminated in the 1947 Partition of India (1947) into India and Pakistan.',
            'Partition triggered a catastrophic refugee crisis involving over 12 million displaced people, sectarian massacres, the enduring Kashmir dispute, and later the 1971 Bangladesh Liberation War (1971).',
            'Seeking autonomy from Cold War blocs, Nehru joined Asian and African leaders at the Bandung Conference (1955) to launch the Non-Aligned Movement, championing Third World solidarity and economic non-alignment.',
            'South Asian leadership also pioneered women’s executive governance when Sri Lanka’s Sirimavo Bandaranaike became the world’s first elected female prime minister in 1960.'
          ],
          [
            ['decolonization', 'Historical process following World War II by which colonized territories in Asia, Africa, and the Caribbean achieved political independence from European empires.'],
            ['Mahatma Gandhi', 'Leader of the Indian independence movement who championed nonviolent mass resistance (satyagraha) against British colonial rule.'],
            ['civil disobedience', 'Deliberate, nonviolent refusal to obey unjust colonial laws, taxes, or decrees to expose imperial illegitimacy.'],
            ['Salt March', '1930 240-mile protest led by Gandhi to the Arabian Sea to make salt in defiance of the British salt monopoly, sparking nationwide resistance.'],
            ['Partition of India (1947)', 'British division of colonial India upon independence into Hindu-majority India and Muslim-majority Pakistan (West and East).'],
            ['Pakistan', 'South Asian nation created in 1947 as a homeland for Indian Muslims, initially divided into West Pakistan and East Pakistan until 1971.'],
            ['Jawaharlal Nehru', 'First Prime Minister of independent India (1947–1964), architect of secular parliamentary democracy, state planning, and non-alignment.'],
            ['Non-Aligned Movement', 'Coalition of newly independent states formed to avoid formal military alignment with either the U.S. or Soviet Cold War blocs.'],
            ['Muhammad Ali Jinnah', 'Leader of the All-India Muslim League and founder of Pakistan, who argued that Muslims constituted a distinct nation requiring separate statehood.'],
            ['Muslim League', 'Political party founded in 1906 that became the primary vehicle demanding a separate Muslim state of Pakistan during the 1940s.'],
            ['Indian National Congress', 'Mainstream nationalist organization founded in 1885 that led India’s independence struggle and governed post-1947 India.'],
            ['refugee crisis', 'Mass forced migration of roughly 12–15 million Hindus, Sikhs, and Muslims across the 1947 Partition borders amid widespread communal violence.'],
            ['Kashmir dispute', 'Unresolved territorial conflict between India and Pakistan over the princely state of Jammu and Kashmir since 1947.'],
            ['Bandung Conference (1955)', 'Historic meeting of 29 Asian and African nations in Indonesia condemning colonialism and articulating principles of peaceful coexistence.'],
            ['direct vs. negotiated transition', 'Analytical contrast between imperial withdrawal achieved through constitutional bargaining (e.g., India, Ghana) and prolonged armed revolution (e.g., Algeria, Vietnam).'],
            ['Third World solidarity', 'Political and cultural alliance among formerly colonized nations seeking collective leverage in the United Nations and global trade.'],
            ['economic non-alignment', 'Development strategy emphasizing national control of resources, import substitution, and diversified aid without superpower political strings.'],
            ['Bangladesh Liberation War (1971)', 'Nine-month war in which Bengali nationalists—backed by India—won independence for East Pakistan as the nation of Bangladesh.'],
            ['Sirimavo Bandaranaike', 'Sri Lankan stateswoman who in 1960 became the world’s first non-hereditary female head of government and an active Non-Aligned leader.']
          ],
          ['hist-g10-u8-decolonization-map'],
          [
            P(
              'Jawaharlal Nehru, "Tryst with Destiny" (August 14–15, 1947)',
              'Independence Address (Comparing Viewpoints)',
              'Delivered at midnight as British rule ends, Nehru celebrates India’s awakening while acknowledging the pain of Partition. Analyze how he frames national rebirth alongside global responsibility.'
            ),
            P(
              'Bandung Conference Final Communiqué: Ten Principles (1955)',
              'Multilateral Declaration (Comparing Viewpoints)',
              'Twenty-nine Asian and African states affirm sovereignty, racial equality, and abstention from superpower pacts. Compare Bandung’s collective vision with the domestic challenges Nehru faced in 1947.'
            )
          ]
        ),
        S(
          'Africa’s Paths to Independence',
          [
            'Inspired by Pan-Africanism, Kwame Nkrumah (Ghana) led the British Gold Coast to independence in 1957 through mass strikes and constitutional negotiation, inspiring liberation movements across the continent.',
            'Where European settlers entrenched land monopolies, decolonization turned violent: Kenya’s Mau Mau Uprising preceded independence under Jomo Kenyatta (Kenya), while in Algeria the FLN (Algerian War of Independence) waged a brutal eight-year war against France.',
            'In the resource-rich Congo, Prime Minister Patrice Lumumba’s bid for genuine sovereignty collided with Belgian intervention, Cold War covert action, and secessionist crises, leading to his 1961 assassination.',
            'Newly independent states formed the Organization of African Unity (OAU) in 1963 but struggled with artificial borders drawn at the Berlin Conference, resource extraction dependency, neocolonialism, and one-party state challenges.',
            'Delayed decolonization in Portuguese colonies (Angola/Mozambique) persisted until 1975, leaving liberation movements immediately vulnerable to Cold War proxy intervention.'
          ],
          [
            ['Pan-Africanism', 'Intellectual and political movement advocating solidarity, cultural pride, and eventual political unity among African peoples and the global African diaspora.'],
            ['Kwame Nkrumah (Ghana)', 'Pan-Africanist leader who guided Ghana to independence in 1957 as its first prime minister and president before being ousted in a 1966 coup.'],
            ['Gold Coast', 'British West African colony that became the independent nation of Ghana in 1957, the first Sub-Saharan African colony to win freedom.'],
            ['Jomo Kenyatta (Kenya)', 'Nationalist leader and first president of independent Kenya (1963), imprisoned by British authorities during the Mau Mau emergency.'],
            ['Algeria', 'North African French territory treated as part of metropolitan France until 1962, where over one million European settlers resisted independence.'],
            ['Congo', 'Vast Central African nation (formerly Belgian Congo) plunged into Cold War crisis, secession, and foreign intervention immediately after 1960 independence.'],
            ['colonial borders', 'Territorial boundaries drawn by European powers during the Scramble for Africa without regard for ethnic, linguistic, or ecological realities.'],
            ['Mau Mau Uprising', '1952–1960 armed rebellion centered among Kenya’s Kikuyu people protesting land dispossession and British colonial repression.'],
            ['FLN (Algerian War of Independence)', 'National Liberation Front that launched the 1954–1962 guerrilla and urban war ending 132 years of French rule in Algeria.'],
            ['Patrice Lumumba', 'First democratically elected prime minister of the Congo (1960), whose anti-imperialist stance led to his overthrow and assassination in 1961.'],
            ['artificial borders', 'Arbitrary post-imperial state lines that split unified communities across multiple nations while grouping rival populations inside single states.'],
            ['neocolonialism', 'Continued economic, corporate, or military domination of nominally independent former colonies by wealthy foreign powers.'],
            ['Organization of African Unity (OAU)', 'Continental body founded in 1963 in Addis Ababa to promote African solidarity, oppose remaining colonial/apartheid regimes, and respect existing borders.'],
            ['settler colony resistance', 'Intense armed struggle in colonies with large European landowning minorities (such as Algeria, Kenya, and Rhodesia) who blocked majority rule.'],
            ['Fanon’s anti-colonial critique', 'Analysis by psychiatrist and FLN theorist Frantz Fanon arguing that colonial violence breeds psychological alienation and can only be overturned through revolutionary liberation.'],
            ['Portuguese colonies (Angola/Mozambique)', 'Territories held by Portugal’s authoritarian regime until its 1974 overthrow, winning independence in 1975 after protracted guerrilla wars.'],
            ['resource extraction dependency', 'Economic vulnerability of post-colonial states reliant on exporting unprocessed minerals or cash crops whose prices are set in foreign markets.'],
            ['one-party state challenges', 'Post-independence concentration of power in single ruling parties—often justified to build national unity—that frequently curtailed dissent and fostered coups.']
          ],
          ['hist-g10-u8-independence-matrix'],
          [
            P(
              'Kwame Nkrumah, Ghana Independence Speech (March 6, 1957)',
              'Independence Address (Comparing Viewpoints)',
              'Declaring that Ghana’s freedom is meaningless unless linked to the total liberation of Africa, Nkrumah frames negotiated independence as a Pan-African turning point.'
            ),
            P(
              'FLN Proclamation to the Algerian People (November 1, 1954)',
              'Revolutionary Manifesto (Comparing Viewpoints)',
              'Launching armed insurrection against French rule, the FLN demands full sovereignty and social justice. Contrast its revolutionary urgency with Nkrumah’s constitutional transition.'
            )
          ]
        )
      ]
    ),
    C(
      'Communism in China, Global Resistance & Anti-Apartheid (1949–1994)',
      'How did China transform under communist rule and economic reform—and how did grassroots movements challenge authoritarian and racial power structures around the world?',
      R({
        vocabCheck: [
          'Trace how the Chinese Civil War ended with Chiang Kai-shek (Taiwan) retreating and Mao Zedong proclaiming the People’s Republic of China (1949) through land reform & peasant mobilization.',
          'Analyze the shift from agrarian vs. industrial communism in the Great Leap Forward and communes to ideological purging during the Cultural Revolution, Red Guards, and the Little Red Book.',
          'Explain how the Sino-Soviet split and Nixon’s 1972 visit realigned Cold War diplomacy in East Asia.',
          'Evaluate how Deng Xiaoping’s economic reforms, Four Modernizations, Special Economic Zones (SEZs), and state capitalism transformed China while sparking demands suppressed at Tiananmen Square (1989).',
          'Explain the legal and spatial architecture of apartheid in South Africa, including pass laws & Bantustans, and the state violence of the Sharpeville Massacre and Soweto Uprising.',
          'Compare the African National Congress (ANC) and Nelson Mandela’s shift in the violence vs. nonviolence debate with Desmond Tutu’s moral leadership and Martin Luther King Jr.’s nonviolent protest.',
          'Assess how boycotts & sanctions, the global divestment movement, and transnational solidarity pressured F.W. de Klerk to dismantle apartheid and establish the Truth and Reconciliation Commission.',
          'Connect the 1968 global protests and feminism & environmentalism roots to a broader wave of grassroots challenges to state and racial hierarchies.'
        ],
        timelineOrder: [
          '1948–1949: South Africa’s National Party codifies apartheid, while Mao Zedong’s communists win the Chinese Civil War and proclaim the People’s Republic of China (1949) as Chiang Kai-shek retreats to Taiwan.',
          '1958–1964: Mao’s Great Leap Forward and communes trigger catastrophic famine, while in South Africa the Sharpeville Massacre (1960) leads Nelson Mandela and the ANC to face imprisonment at the 1964 Rivonia Trial.',
          '1966–1972: Red Guards enforce Mao’s Cultural Revolution using the Little Red Book, even as the Sino-Soviet split opens the door to Nixon’s 1972 visit to Beijing.',
          '1976–1978: South African students lead the Soweto Uprising (1976) against apartheid education, while Deng Xiaoping launches the Four Modernizations and Special Economic Zones (SEZs) in China (1978).',
          '1985–1989: Global divestment, boycotts & sanctions intensify pressure on South Africa, while China’s rapid growth collides with pro-democracy protests crushed at Tiananmen Square (1989).',
          '1990–1994: F.W. de Klerk releases Nelson Mandela (1990), leading to multiracial elections in 1994 and the Truth and Reconciliation Commission.'
        ],
        visualAnalysis: [
          'Examine the China Economic Transformation Chart (hist-g10-u8-china-economy-chart): Compare GDP growth, agricultural vs. industrial output, and urban expansion from the Great Leap Forward and Cultural Revolution through Deng Xiaoping’s Special Economic Zones (SEZs). What does the post-1978 inflection reveal about state capitalism?',
          'Re-examine the Cold War Timeline (hist-g10-u8-cold-war-timeline): Situate the Sino-Soviet split, Nixon’s 1972 visit, the 1968 global protests, Tiananmen Square (1989), and the 1994 end of apartheid alongside the collapse of the Soviet bloc. How did 1989 produce divergent outcomes in Eastern Europe versus China and South Africa?'
        ],
        sourceAnalysis: [
          'Compare Mao Zedong’s "The Chinese People Have Stood Up" (1949) with Deng Xiaoping’s "Emancipate the Mind" / Reform Address (1978): How does Mao anchor legitimacy in anti-imperialist revolution and peasant mobilization, while Deng shifts legitimacy toward pragmatism, science, and economic modernization?',
          'Compare Nelson Mandela’s Rivonia Trial Speech ("I Am Prepared to Die," 1964) with an International Anti-Apartheid Divestment Statement (1980s): How does Mandela justify the ANC’s turn toward sabotage when nonviolent protest was met with state violence, and how do transnational activists translate that moral appeal into economic sanctions?'
        ],
        checkUnderstanding: [
          'Explain why Mao’s Great Leap Forward and Cultural Revolution produced severe human and economic costs while reshaping Chinese society through communes and Red Guards.',
          'Analyze why Deng Xiaoping’s Four Modernizations and Special Economic Zones (SEZs) succeeded economically yet preserved single-party control, culminating in the crackdown at Tiananmen Square (1989).',
          'Compare how grassroots activism inside South Africa (ANC, Soweto Uprising, Desmond Tutu) worked alongside boycotts & sanctions and the global divestment movement to end apartheid.',
          'Evaluate how the 1968 global protests, Martin Luther King Jr.’s civil rights campaign, and feminism & environmentalism roots expanded the meaning of human rights beyond formal decolonization.'
        ],
        discussion: [
          'Structured Debate 1 — Economic Reform Without Political Democracy: Did Deng Xiaoping’s model of state capitalism prove that rapid economic modernization can thrive under authoritarian rule—or did Tiananmen Square (1989) expose an enduring contradiction?',
          'Structured Debate 2 — What Dismantled Apartheid?: Was apartheid defeated primarily by internal mass resistance and the ANC’s armed and civic pressure, by international boycotts & sanctions and divestment, or by F.W. de Klerk’s strategic calculation after the Cold War ended?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare how state-led economic and political transformation in China (1949–1989) and transnational grassroots resistance against apartheid and inequality (1948–1994) reshaped power structures in the late twentieth century. Use evidence from leadership speeches, resistance manifestos, and economic data.'
      }),
      [
        S(
          'Mao’s China & Deng Xiaoping’s Reforms',
          [
            'Winning the Chinese Civil War in 1949 as Chiang Kai-shek (Taiwan) retreated, Mao Zedong established the People’s Republic of China (1949) and consolidated power through sweeping land reform & peasant mobilization.',
            'Seeking rapid transition from agrarian vs. industrial communism, Mao launched the Great Leap Forward (1958), organizing rural life into vast communes whose unrealistic quotas caused one of history’s deadliest famines.',
            'To reassert ideological purity after the Sino-Soviet split, Mao unleashed the Cultural Revolution (1966), mobilizing student Red Guards armed with the Little Red Book to attack "bourgeois" elites and traditional culture.',
            'After Nixon’s 1972 visit realigned geopolitics and Mao died in 1976, Deng Xiaoping initiated sweeping economic reforms under the Four Modernizations, creating coastal Special Economic Zones (SEZs) and a hybrid model of state capitalism.',
            'While lifting hundreds of millions out of poverty, Deng’s market opening fueled calls for political freedom that the Communist Party crushed in the 1989 Tiananmen Square (1989) crackdown.'
          ],
          [
            ['Chinese Civil War', '1927–1949 armed struggle (interrupted by Japanese invasion) between Chiang Kai-shek’s Nationalists and Mao Zedong’s Communists for control of China.'],
            ['Mao Zedong', 'Founding chairman of the People’s Republic of China (1949–1976) who adapted Marxism to rural peasant revolution and mass ideological campaigns.'],
            ['People’s Republic of China (1949)', 'Communist state proclaimed by Mao Zedong in Beijing on October 1, 1949, following Nationalist defeat on the mainland.'],
            ['Great Leap Forward', '1958–1962 campaign to rapidly industrialize China through rural collectivization and backyard steel furnaces, resulting in catastrophic famine.'],
            ['Cultural Revolution', '1966–1976 mass political upheaval launched by Mao to purge perceived capitalist and traditional elements, paralyzing schools and institutions.'],
            ['Red Guards', 'Militant youth and student groups mobilized during the Cultural Revolution to denounce teachers, officials, and "Four Olds" customs.'],
            ['Deng Xiaoping', 'Paramount Chinese leader after 1978 who dismantled Maoist communes, opened China to foreign investment, and prioritized economic growth.'],
            ['economic reforms', 'Post-1978 policies decollectivizing agriculture, permitting private enterprise, and integrating China into global trade networks.'],
            ['Chiang Kai-shek (Taiwan)', 'Nationalist (Kuomintang) leader who retreated to the island of Taiwan in 1949, maintaining the Republic of China with U.S. backing.'],
            ['communes', 'Large-scale collective agricultural and industrial units established during the Great Leap Forward where peasants lived, farmed, and ate communally.'],
            ['Little Red Book', 'Pocket-sized collection of Mao’s quotations carried and recited by Red Guards as an emblem of revolutionary loyalty.'],
            ['Four Modernizations', 'Deng Xiaoping’s development agenda targeting agriculture, industry, national defense, and science and technology.'],
            ['Special Economic Zones (SEZs)', 'Designated coastal areas such as Shenzhen offering tax incentives and market rules to attract foreign capital and export manufacturing.'],
            ['Tiananmen Square (1989)', 'Beijing student-led pro-democracy and anti-corruption protests violently suppressed by the People’s Liberation Army in June 1989.'],
            ['Sino-Soviet split', 'Ideological and geopolitical rupture between China and the USSR beginning in the late 1950s over leadership of world communism and détente.'],
            ['Nixon’s 1972 visit', 'Historic diplomatic opening by U.S. President Richard Nixon to Beijing, normalizing U.S.-China relations and isolating the Soviet Union.'],
            ['agrarian vs. industrial communism', 'Divergence between Mao’s emphasis on peasant revolution and rural mobilization versus Soviet-style urban proletariat and heavy-industry planning.'],
            ['state capitalism', 'Hybrid economic system in which the state retains political monopoly and strategic ownership while using market mechanisms and private enterprise for growth.'],
            ['land reform & peasant mobilization', 'Early PRC redistribution of landlord estates to poor peasants (1949–1952), breaking rural gentry power and building Communist Party legitimacy.']
          ],
          ['hist-g10-u8-china-economy-chart'],
          [
            P(
              'Mao Zedong, "The Chinese People Have Stood Up" (September 21, 1949)',
              'Founding Political Address (Comparing Viewpoints)',
              'On the eve of proclaiming the PRC, Mao declares the end of a century of foreign humiliation and promises revolutionary transformation. Analyze his fusion of nationalism and class struggle.'
            ),
            P(
              'Deng Xiaoping, "Emancipate the Mind, Seek Truth from Facts" (December 13, 1978)',
              'Policy Speech (Comparing Viewpoints)',
              'Launching China’s reform era, Deng rejects dogmatic Maoism in favor of pragmatic experimentation and modernization. Contrast his economic focus with Mao’s revolutionary mobilization.'
            )
          ]
        ),
        S(
          'Anti-Apartheid & Global Civil Rights',
          [
            'In South Africa, the white-minority National Party institutionalized apartheid in 1948, enforcing racial segregation through pass laws & Bantustans while meeting peaceful dissent with lethal force in the 1960 Sharpeville Massacre and 1976 Soweto Uprising.',
            'Led by Nelson Mandela and the African National Congress (ANC), anti-apartheid activists navigated an intense violence vs. nonviolence debate—turning toward sabotage after peaceful protest was outlawed—while Anglican Archbishop Desmond Tutu championed moral resistance.',
            'Global civil rights movements reinforced one another: Martin Luther King Jr. demonstrated the power of nonviolent protest in the United States, while the 1968 global protests and feminism & environmentalism roots challenged patriarchal, racial, and ecological hierarchies worldwide.',
            'Transnational solidarity turned South Africa’s struggle into a global campaign of boycotts & sanctions and a global divestment movement targeting corporations and universities.',
            'Facing internal ungovernability, economic isolation, and the Cold War’s end, President F.W. de Klerk unbanned the ANC and freed Mandela in 1990, leading to democratic elections in 1994 and the Truth and Reconciliation Commission.'
          ],
          [
            ['apartheid', 'Official South African system of institutionalized racial segregation and white-minority domination enforced from 1948 to 1994.'],
            ['South Africa', 'African nation where a white minority maintained political and economic supremacy over the Black majority through apartheid laws until 1994.'],
            ['Nelson Mandela', 'Anti-apartheid leader imprisoned for 27 years who became South Africa’s first Black president in 1994 and a global symbol of reconciliation.'],
            ['African National Congress (ANC)', 'Primary liberation movement founded in 1912 that led civic resistance, underground struggle, and democratic transition in South Africa.'],
            ['boycotts & sanctions', 'International trade, arms, sports, and financial restrictions imposed to isolate apartheid South Africa and pressure regime change.'],
            ['Martin Luther King Jr.', 'U.S. civil rights leader whose philosophy of nonviolent direct action inspired global anti-racist and anti-colonial movements.'],
            ['nonviolent protest', 'Political strategy using marches, sit-ins, strikes, and civil disobedience to expose injustice without armed force.'],
            ['Sharpeville Massacre', 'March 1960 killing of 69 unarmed Black protesters by South African police during a demonstration against pass laws, prompting the ANC’s banning.'],
            ['Soweto Uprising', 'June 1976 student-led protest against mandatory Afrikaans-language instruction in Black schools, met with deadly police crackdowns.'],
            ['Desmond Tutu', 'Nobel Peace Prize-winning South African Anglican archbishop who campaigned tirelessly for international sanctions and later chaired the Truth and Reconciliation Commission.'],
            ['F.W. de Klerk', 'Last apartheid-era president of South Africa (1989–1994), who legalized the ANC, released Mandela, and negotiated the transition to majority rule.'],
            ['Truth and Reconciliation Commission', 'Post-apartheid restorative justice body established in 1995 to investigate human rights abuses through public testimony and conditional amnesty.'],
            ['1968 global protests', 'Transnational wave of student, labor, and anti-war uprisings from Paris and Prague to Mexico City and Tokyo challenging state authority.'],
            ['pass laws & Bantustans', 'Apartheid mechanisms requiring Black South Africans to carry internal passports while confining their citizenship to impoverished ethnic "homelands."'],
            ['global divestment movement', 'International campaign pressuring universities, pension funds, and corporations to withdraw investments from companies operating in apartheid South Africa.'],
            ['feminism & environmentalism roots', 'Second-wave women’s liberation and modern ecological movements emerging in the 1960s–1970s that linked personal rights, planetary limits, and social justice.'],
            ['transnational solidarity', 'Cross-border networks of activists, unions, churches, and states coordinating boycotts, aid, and moral pressure against oppression.'],
            ['violence vs. nonviolence debate', 'Strategic and ethical dispute within liberation movements over whether state brutality justifies armed self-defense or requires strict nonviolence.']
          ],
          [],
          [
            P(
              'Nelson Mandela, Speech from the Dock at the Rivonia Trial (April 20, 1964)',
              'Courtroom Defense Statement (Comparing Viewpoints)',
              'Facing a possible death sentence, Mandela explains why decades of nonviolent protest failed to move the apartheid state and affirms his ideal of a democratic, non-racial South Africa.'
            ),
            P(
              'International Anti-Apartheid Divestment Statement (1980s)',
              'Transnational Activist Manifesto (Comparing Viewpoints)',
              'Student and labor coalitions call on Western institutions to sever financial ties with Pretoria. Analyze how economic divestment translated Mandela’s moral case into global leverage.'
            )
          ]
        )
      ]
    )
  ]
};
