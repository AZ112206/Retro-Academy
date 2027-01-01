// u9-honors.mjs — Grade 10 Modern World History [Honors], Unit 9
// Unit 9: Globalization & the Contemporary World (1991 – Present)
// 4 chapters (Ch. 22, Ch. 23, Ch. 24, Ch. 25), 9 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: Globalization & the Contemporary World',
  summary: 'Since 1991, the end of the Cold War accelerated global economic integration, digital communication, and multidirectional cultural exchange—while also widening income inequality and exposing the fragility of global supply chains. Across the Middle East, Sub-Saharan Africa, East Asia, Latin America, and the Balkans, post-Cold War hopes for democratization collided with regional wars, the War on Terror, the Arab Spring, persistent authoritarianism, and ethnic conflict. In the 21st century, humanity confronts shared transnational challenges—from pandemics and refugee displacement to climate change—that test international cooperation and global equity.',
  chapters: [
    C(
      'Global Trade, Technology & Culture (1991–Present)',
      'How did global trade networks, digital technology, and rising economies reshape daily life and culture after the Cold War—and who benefited most from globalization?',
      R({
        vocabCheck: [
          'Explain how globalization and free trade agreements such as NAFTA / USMCA, the European Union (EU), and the World Trade Organization (WTO) lowered tariffs and expanded cross-border commerce.',
          'Analyze how multinational corporations used outsourcing and global supply chains to lower production costs, and how Special Economic Zones (callback) accelerated the rise of China & India.',
          'Contrast the growth of a post-industrial service economy in wealthier nations with rising income inequality and debates within forums like the G7 & G20.',
          'Trace how the internet, smartphones, social media, and e-commerce transformed daily communication, retail, and political mobilization after 1991.',
          'Evaluate how cultural diffusion and global culture operate multidirectionally—citing K-pop, Bollywood, anime, and global events such as the World Cup & Olympics.',
          'Explain how the digital divide and rapid advances in artificial intelligence (AI) create both new economic opportunities and new inequalities.'
        ],
        timelineOrder: [
          'The Maastricht Treaty establishes the European Union (EU) in 1993, followed by NAFTA in 1994 and the founding of the World Trade Organization (WTO) in 1995.',
          'China joins the WTO in 2001, accelerating the rise of China & India as manufacturing and service-economy hubs linked to global supply chains.',
          'Mass adoption of smartphones and social media in the late 2000s transforms e-commerce and enables rapid, multidirectional cultural diffusion.',
          'NAFTA is renegotiated as NAFTA / USMCA (2018–2020) amid debates over outsourcing, manufacturing jobs, and income inequality.',
          'Rapid advances in artificial intelligence (AI) in the 2020s reshape the global service economy while highlighting the persistent digital divide.'
        ],
        visualAnalysis: [
          'Examine the global GDP and trade chart (hist-g10-u9-global-gdp-trade-chart). How do the trajectories of China, India, and traditional G7 economies illustrate the shifting balance of global manufacturing and trade since 1991?',
          'Analyze the global health and digital access chart (hist-g10-u9-health-digital-chart). What patterns reveal the digital divide between high-income and low-income regions, and how might unequal access to the internet and smartphones affect participation in e-commerce and the service economy?'
        ],
        checkUnderstanding: [
          'Why did multinational corporations rely on outsourcing and complex supply chains after 1991, and how did Special Economic Zones (callback) help China and India capture massive shares of global production and services?',
          'Why did the World Trade Organization (WTO) and free trade deals like NAFTA / USMCA spark fierce protests from labor unions and environmental groups, such as the 1999 Seattle demonstrations?',
          'How does the global popularity of K-pop, Bollywood, and anime challenge the assumption that globalization is simply "Westernization"?',
          'How do the digital divide and artificial intelligence (AI) risk widening income inequality both within nations and between wealthy and developing economies?'
        ],
        discussion: [
          'Has economic globalization since 1991 done more to lift hundreds of millions out of extreme poverty, or to concentrate wealth and destabilize working-class communities?',
          'Does global culture—shared through social media, e-commerce, and the World Cup & Olympics—erode local traditions, or does it give local artists a global stage?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph weighing the benefits and drawbacks of globalization since 1991. Compare how free trade, global supply chains, and the rise of China & India expanded consumer choice and lifted millions from poverty against the challenges of outsourcing, income inequality, and environmental strain—using at least four vocabulary terms.'
      }),
      [
        S(
          'Global Trade, Supply Chains & Rising Economies',
          [
            'Following the Cold War, globalization accelerated as governments dismantled tariffs and embraced free trade through regional blocs like the European Union (EU) and NAFTA / USMCA, alongside global rules enforced by the World Trade Organization (WTO).',
            'Multinational corporations reorganized production into tightly linked global supply chains, using outsourcing to shift manufacturing to lower-wage regions while expanding a knowledge-based service economy at home.',
            'Building on earlier Special Economic Zones (callback), the rapid rise of China & India transformed the world economy—turning China into the "workshop of the world" and India into a powerhouse of software, engineering, and services.',
            'Economic power shifted from the narrow G7 industrial democracies toward the broader G20, reflecting the growing weight of emerging markets across Asia, Latin America, and Africa.',
            'In the 21st century, China’s Belt and Road Initiative financed ports, railways, and energy corridors across Eurasia and Africa, shifting global trade routes alongside established institutions like the WTO and EU. At the same time, Global South organizations such as the African Union (2002) and the BRICS coalition expanded multipolar diplomacy and regional integration.',
            'While global trade lifted hundreds of millions out of extreme poverty, critics argued that corporate outsourcing, weakened labor protections, and uneven tax policies deepened income inequality within both wealthy and developing nations.'
          ],
          [
            ['globalization', 'The accelerating post-Cold War integration of national economies, cultures, technologies, and populations across borders through trade, investment, and communication.'],
            ['free trade', 'Economic policy of reducing or eliminating tariffs, quotas, and regulatory barriers so goods and services move across national borders with minimal restriction.'],
            ['outsourcing', 'Business practice of contracting manufacturing, customer service, or technical work to outside suppliers—often in countries with lower labor or operating costs.'],
            ['multinational corporations', 'Large companies headquartered in one country that operate factories, offices, and sales networks across many nations.'],
            ['World Trade Organization (WTO)', 'International body established in 1995 to set global trade rules, lower tariffs, and arbitrate commercial disputes among member states.'],
            ['European Union (EU)', 'Political and economic union of European nations created in 1993 that established a single market, common trade rules, and, for most members, the euro currency.'],
            ['supply chain', 'The interconnected global network of raw-material suppliers, factories, shipping routes, and warehouses that moves a product from design to consumer.'],
            ['NAFTA / USMCA', 'The 1994 North American Free Trade Agreement linking the United States, Canada, and Mexico, updated and replaced in 2020 by the United States–Mexico–Canada Agreement (USMCA).'],
            ['G7 & G20', 'Informal summits of major economies: the G7 brings together seven wealthy industrialized democracies, while the G20 adds major emerging economies such as China, India, and Brazil.'],
            ['rise of China & India', 'The rapid post-1990s economic expansion of China through export manufacturing and India through information technology and services, reshaping global GDP and geopolitics.'],
            ['Special Economic Zones (callback)', 'Designated coastal and urban areas—pioneered in China under Deng Xiaoping—offering tax incentives and relaxed regulations to attract foreign investment and export factories.'],
            ['service economy', 'An economic structure in which most jobs and GDP come from finance, healthcare, education, software, retail, and hospitality rather than agriculture or manufacturing.'],
            ['income inequality', 'The widening gap in earnings and wealth between the highest-income households and middle- or low-income workers within and between nations.'],
            ['Belt and Road Initiative (China)', 'China’s multi-trillion-dollar global infrastructure and investment strategy launched in 2013 to build ports, railways, and trade corridors across Asia, Africa, Europe, and Latin America.'],
            ['African Union (2002)', 'Continental organization of 55 African member states launched in 2002 to succeed the OAU, promoting economic integration, peacekeeping, and unified diplomacy in global affairs.']
          ],
          ['hist-g10-u9-global-gdp-trade-chart'],
          [
            P(
              'World Trade Organization Ministerial Briefing on Free Trade & Poverty Reduction (1999)',
              'Economic Policy Statement (Comparing Viewpoints)',
              'Examine how WTO economists argued that open markets, lower tariffs, and global supply chains boost efficiency, lower consumer prices, and lift developing nations out of poverty.'
            ),
            P(
              'Seattle WTO Protest Coalition Statement on Labor & the Environment (November 1999)',
              'Labor & Environmental Critique (Comparing Viewpoints)',
              'Contrast pro-globalization arguments with coalition critiques from union workers and environmentalists charging that WTO rules prioritized corporate profits over wages, local jobs, and ecological safeguards.'
            )
          ]
        ),
        S(
          'The Digital Revolution & Globalized Culture',
          [
            'The rapid spread of the internet, affordable smartphones, social media, and e-commerce connected billions of people in real time, collapsing geographic barriers to commerce, education, and activism.',
            'Digital platforms accelerated multidirectional cultural diffusion: rather than flowing only from the West, global culture now prominently features Korean K-pop, Indian Bollywood cinema, Japanese anime, and Latin and African music.',
            'Mega-events such as the World Cup & Olympics became shared global spectacles broadcast to billions, blending national pride with commercial sponsorship and transnational fandom.',
            'Despite near-universal mobile growth, a persistent digital divide separated regions and households with high-speed broadband and digital literacy from marginalized communities left behind.',
            'In the 2020s, breakthroughs in artificial intelligence (AI) began automating routine cognitive and creative tasks, sparking debate over productivity gains, misinformation, and future job displacement.'
          ],
          [
            ['internet', 'The global network of interconnected computers and servers that became a mass commercial and communication medium in the 1990s.'],
            ['smartphones', 'Handheld mobile computers combining cellular communication, cameras, GPS, and internet access—putting digital connectivity in the pockets of billions worldwide.'],
            ['social media', 'Interactive online platforms and apps that allow users to create, share, and comment on text, video, and news across instant global networks.'],
            ['e-commerce', 'The buying and selling of goods, digital services, and payments over the internet, reshaping retail and logistics worldwide.'],
            ['cultural diffusion', 'The spread of ideas, languages, foods, music, and artistic styles from one society to another through trade, migration, and media.'],
            ['global culture', 'Shared patterns of entertainment, fashion, sports, and consumer habits recognized across continents, shaped by both local creativity and transnational media.'],
            ['digital divide', 'The economic and social gap between people and regions with reliable high-speed internet and digital skills and those without affordable access.'],
            ['artificial intelligence (AI)', 'Computer systems capable of performing tasks associated with human intelligence—such as pattern recognition, translation, data analysis, and content generation.'],
            ['K-pop', 'South Korean popular music blending hip-hop, R&B, choreography, and slick video production that achieved massive global fandom via social media.'],
            ['Bollywood', 'India’s Mumbai-based Hindi-language film industry, one of the largest producers of cinema worldwide with a vast global audience across Asia, Africa, and diasporas.'],
            ['anime', 'Distinctive style of Japanese hand-drawn and computer animation that grew into a major global cultural export influencing film, gaming, and fashion.'],
            ['World Cup & Olympics', 'Quadrennial international sporting tournaments that unite billions of viewers in shared global rituals while showcasing host nations’ soft power.']
          ],
          ['hist-g10-u9-health-digital-chart'],
          [
            P(
              'Cultural Studies Essay: "Multidirectional Flows—Bollywood, Anime, and K-Pop in the Digital Age" (2018)',
              'Cultural Analysis (Comparing Viewpoints)',
              'Explore how East and South Asian creators used streaming platforms and diaspora networks to turn local genres into global cultural phenomena.'
            ),
            P(
              'UNESCO & ITU Commentary on the Global Digital Divide (2021)',
              'Policy Report (Comparing Viewpoints)',
              'Examine how unequal broadband access, device costs, and rural infrastructure limit educational and economic opportunities for billions in developing regions.'
            )
          ]
        )
      ]
    ),
    C(
      'The Contemporary Middle East & Global Security (1991–Present)',
      'How did post-Cold War conflicts, the War on Terror, and the Arab Spring reshape politics, security, and humanitarian crises across the contemporary Middle East?',
      R({
        vocabCheck: [
          'Trace how Iraq’s invasion of Kuwait under Saddam Hussein triggered the Persian Gulf War (1990–91) led by U.S.-backed coalition forces.',
          'Explain how the 9/11 attacks by Al-Qaeda under Osama bin Laden launched the War on Terror, beginning with the Afghanistan War against the Taliban.',
          'Analyze the causes and consequences of the Iraq War (2003), including the WMDs debate, sectarian conflict among Sunni, Shia & Kurdish factions, and the later rise of ISIS.',
          'Assess why the Oslo Accords (1993) raised hopes for a two-state solution between Israelis and Palestinians yet failed to produce lasting peace.',
          'Compare the origins and outcomes of the Arab Spring (2011) in Tunisia and Egypt (Tahrir Square), highlighting the role of social media protests and gender & youth activism.',
          'Explain how authoritarian backlash, sectarian conflict, and Iran’s regional role fueled devastating wars in Yemen and the Syrian Civil War, creating millions of refugees and internally displaced persons (IDPs).'
        ],
        timelineOrder: [
          'U.S.-led coalition forces expel Iraqi troops from Kuwait in the Persian Gulf War (1990–91), while Israeli and Palestinian leaders sign the Oslo Accords (1993).',
          'Al-Qaeda carries out the 9/11 attacks (2001), prompting the U.S.-led War on Terror and the invasion of Afghanistan to oust the Taliban.',
          'Coalition forces invade Iraq in the Iraq War (2003) amid the WMDs debate, toppling Saddam Hussein and unleashing sectarian conflict.',
          'Pro-democracy protests erupt across North Africa and the Middle East during the Arab Spring (2011), toppling leaders in Tunisia and Egypt (Tahrir Square).',
          'The Syrian Civil War (2011–present) and conflict in Yemen trigger massive refugee crises while ISIS briefly seizes territory across Iraq and Syria.'
        ],
        visualAnalysis: [
          'Examine the contemporary Middle East map (hist-g10-u9-middle-east-map). How do the locations of Kuwait, Iraq, Afghanistan, Syria, Yemen, Tunisia, and Egypt help explain why regional conflicts rapidly drew in neighboring powers and global coalitions?',
          'Using the Middle East map (hist-g10-u9-middle-east-map), identify the major migration corridors of Syrian refugees and internally displaced persons (IDPs) and explain the strain placed on neighboring states.'
        ],
        checkUnderstanding: [
          'How did the 9/11 attacks transform U.S. foreign policy from post-Cold War containment into the global War on Terror, and why did the Iraq War (2003) prove far more controversial than the 1991 Persian Gulf War?',
          'How did the power vacuum after the Iraq War (2003) and tensions among Sunni, Shia & Kurdish factions contribute to the emergence of ISIS?',
          'Why did social media protests and gender & youth activism succeed in toppling longtime rulers in Tunisia and Egypt (Tahrir Square) during the Arab Spring (2011), yet fail to establish stable democracies across the wider region?',
          'How did authoritarian backlash, sectarian conflict, and Iran’s regional role turn protests in Syria and political turmoil in Yemen into prolonged humanitarian disasters?'
        ],
        discussion: [
          'Did foreign military interventions in Afghanistan and Iraq after 2001 strengthen global security, or did they destabilize the region and fuel new extremist movements?',
          'Why do peaceful protest movements like those of the 2011 Arab Spring sometimes lead to democratic reform—as initially in Tunisia—and other times descend into civil war or renewed military rule?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the outcomes of the Arab Spring (2011) in Tunisia and Syria. Compare how initial social media protests and youth activism unfolded in both nations, why Tunisia achieved a fragile political transition while Syria descended into the Syrian Civil War, and how authoritarian backlash and external powers shaped the humanitarian toll—using at least four vocabulary terms.'
      }),
      [
        S(
          'Post-Cold War Conflicts, 9/11 & the War on Terror',
          [
            'In 1990, Iraqi dictator Saddam Hussein invaded oil-rich Kuwait, prompting a UN-authorized, U.S.-led coalition forces campaign in the Persian Gulf War (1990–91) that liberated Kuwait while leaving Hussein in power.',
            'Hopeful diplomacy briefly emerged in the 1993 Oslo Accords (1993), which created the Palestinian Authority and outlined a framework for a two-state solution—though settlements, violence, and political divisions stalled a final settlement.',
            'On September 11, 2001, the militant network Al-Qaeda, led by Osama bin Laden, carried out the 9/11 attacks on the United States, prompting Washington to launch the global War on Terror and invade Afghanistan to topple the Taliban regime.',
            'In 2003, the United States and allies launched the Iraq War (2003) over the contested WMDs debate; although Saddam Hussein was overthrown, no active stockpiles were found and fierce insurgency erupted among Sunni, Shia & Kurdish factions.',
            'State collapse in Iraq and later Syria created a vacuum exploited by ISIS, a brutal extremist group that seized vast territory in 2014 before being territorially defeated by local and international coalitions at immense civilian cost.'
          ],
          [
            ['Persian Gulf War (1990–91)', 'Conflict in which a 35-nation UN-authorized coalition led by the United States expelled Iraqi forces after Saddam Hussein annexed Kuwait.'],
            ['Saddam Hussein', 'Authoritarian president of Iraq (1979–2003) whose invasions of Iran and Kuwait led to devastating wars and his overthrow in 2003.'],
            ['9/11 attacks', 'Coordinated September 11, 2001 hijackings by Al-Qaeda operatives that destroyed the World Trade Center in New York and damaged the Pentagon, killing nearly 3,000 people.'],
            ['Al-Qaeda', 'Transnational militant Islamist network founded by Osama bin Laden that targeted Western powers and secular Arab regimes through terrorist attacks.'],
            ['Osama bin Laden', 'Saudi-born founder and leader of Al-Qaeda who orchestrated the 9/11 attacks and was killed by U.S. special forces in Pakistan in 2011.'],
            ['War on Terror', 'Global military, intelligence, and diplomatic campaign launched by the United States after 9/11 to dismantle Al-Qaeda and allied militant groups.'],
            ['Afghanistan War', '2001–2021 conflict beginning with the U.S.-led ouster of the Taliban for sheltering Al-Qaeda, followed by a two-decade insurgency ending in the Taliban’s return to power.'],
            ['Taliban', 'Ultraconservative Islamist movement that ruled most of Afghanistan from 1996 to 2001 and regained control of the country in August 2021.'],
            ['Iraq War (2003)', 'U.S.-led invasion of Iraq in March 2003 that toppled Saddam Hussein and triggered years of insurgency, sectarian violence, and political instability.'],
            ['coalition forces', 'Multinational military alliances assembled to conduct operations in the Persian Gulf War (1991), Afghanistan, and Iraq.'],
            ['Kuwait', 'Small, oil-rich Persian Gulf emirate whose 1990 invasion by Iraq triggered international military intervention.'],
            ['WMDs debate', 'Controversy surrounding pre-2003 intelligence claims that Iraq possessed chemical, biological, or nuclear weapons of mass destruction—claims later proven unfounded.'],
            ['Sunni, Shia & Kurdish factions', 'Iraq’s major religious and ethnic communities whose competing demands for power and autonomy shaped post-2003 politics and conflict.'],
            ['ISIS', 'Islamic State of Iraq and Syria, an extremist offshoot of Al-Qaeda that declared a self-styled caliphate across parts of Iraq and Syria in 2014.'],
            ['Oslo Accords (1993)', 'Landmark agreements between Israel and the Palestine Liberation Organization (PLO) establishing mutual recognition and limited Palestinian self-rule.'],
            ['two-state solution', 'Proposed peace framework envisioning an independent State of Palestine existing peacefully alongside the State of Israel.']
          ],
          ['hist-g10-u9-middle-east-map'],
          [
            P(
              'UN Security Council Resolution 1373 on Counter-Terrorism (September 28, 2001)',
              'International Resolution (Comparing Viewpoints)',
              'Analyze how the UN Security Council mobilized global legal, financial, and security cooperation in the immediate aftermath of the 9/11 attacks.'
            ),
            P(
              'Iraqi & Afghan Civilian Oral Histories on War and Daily Survival (2003–2015)',
              'Civilian Perspectives (Comparing Viewpoints)',
              'Contrast high-level security resolutions with firsthand accounts from Baghdad and Kabul residents navigating curfews, checkpoints, sectarian fear, and reconstruction.'
            )
          ]
        ),
        S(
          'The Arab Spring & Regional Humanitarian Crises',
          [
            'In late 2010 and 2011, frustration over corruption, unemployment, and police abuse ignited the Arab Spring (2011), as citizens in Tunisia and Egypt (Tahrir Square) used social media protests to topple longtime autocrats.',
            'Gender & youth activism stood at the center of the uprisings, with women and young organizers demanding civil liberties, economic dignity, and accountable government—though only Tunisia sustained a multi-year democratic transition before later setbacks.',
            'Across much of the region, authoritarian backlash crushed reform: Egypt’s military ousted its elected government in 2013, and entrenched regimes used censorship, arrests, and lethal force to survive.',
            'In Syria, peaceful protests met brutal state repression, escalating into the multi-sided Syrian Civil War that killed hundreds of thousands and displaced more than half the population as refugees abroad or internally displaced persons (IDPs) at home.',
            'Sectarian conflict and geopolitical rivalry—especially between Saudi Arabia and Iran’s regional role in Lebanon, Iraq, Syria, and Yemen—turned local power struggles into protracted proxy wars and severe famine and humanitarian emergencies.'
          ],
          [
            ['Arab Spring (2011)', 'Wave of pro-democracy protests, uprisings, and rebellions that swept across North Africa and the Middle East beginning in December 2010.'],
            ['Tunisia', 'North African nation where street vendor Mohamed Bouazizi’s self-immolation sparked the Arab Spring and forced President Zine El Abidine Ben Ali from power.'],
            ['Egypt (Tahrir Square)', 'Cairo’s central plaza that became the iconic epicenter of 2011 mass protests toppling longtime Egyptian president Hosni Mubarak.'],
            ['Syrian Civil War', 'Devastating multi-sided conflict beginning in 2011 after Bashar al-Assad’s regime violently suppressed Arab Spring demonstrations, drawing in Russia, Iran, Turkey, and the U.S.'],
            ['refugees', 'People forced to flee across international borders to escape war, persecution, or violence, entitled to protection under international law.'],
            ['Yemen', 'Arabian Peninsula nation engulfed since 2014 in a devastating civil war and Saudi-Iranian proxy conflict, creating one of the world’s worst humanitarian crises.'],
            ['social media protests', 'Use of platforms like Facebook, Twitter, and YouTube by activists to document abuses, coordinate rallies, and bypass state-controlled media.'],
            ['authoritarian backlash', 'Coordinated crackdown by entrenched regimes, militaries, and security forces to reverse democratic openings and silence dissent.'],
            ['internally displaced persons (IDPs)', 'Civilians forced to flee their homes by conflict or disaster who remain inside their own country’s borders rather than crossing into another state.'],
            ['sectarian conflict', 'Violence and political polarization organized along religious or denominational lines, such as tensions between Sunni and Shia communities.'],
            ['Iran\'s regional role', 'Tehran’s support for allied governments and armed movements—including Hezbollah in Lebanon, the Assad regime in Syria, and Houthis in Yemen—to project influence.'],
            ['gender & youth activism', 'Political organizing led by young people and women’s rights advocates challenging patriarchal laws, unemployment, and authoritarian rule.']
          ],
          [],
          [
            P(
              'Cairo Protestor Diary from Tahrir Square (January–February 2011)',
              'Eyewitness Account (Comparing Viewpoints)',
              'Read a young Egyptian organizer’s firsthand account of solidarity, digital mobilization, and optimism in Tahrir Square during the 18-day uprising.'
            ),
            P(
              'UNHCR Report on Syrian Displacement in Neighboring States (2016)',
              'Humanitarian Briefing (Comparing Viewpoints)',
              'Examine UNHCR data and testimonies documenting how the Syrian Civil War forced millions of refugees and IDPs into overcrowded camps across Lebanon, Jordan, and Turkey.'
            )
          ]
        )
      ]
    ),
    C(
      'Persistent Authoritarianism & Regional Conflicts (1991–Present)',
      'Why did hereditary dictatorships, democratic backsliding, and ethnic conflicts persist after the Cold War—even as many nations transitioned toward multi-party democracy?',
      R({
        vocabCheck: [
          'Explain how North Korea’s hereditary dictatorship under Kim Il Sung, Kim Jong Il, and Kim Jong Un relied on Juche (self-reliance), NPT withdrawal (2003), and nuclear weapons despite international sanctions.',
          'Compare post-Cold War political trajectories in Latin America, contrasting the El Salvador Peace Accords (1992) with economic austerity (Cuba) and democratic backsliding in Nicaragua under Daniel Ortega.',
          'Trace how ethnic polarization between Hutu & Tutsi erupted into the Rwandan Genocide (1994), and why UN peacekeeping limits failed to stop mass killings.',
          'Analyze how the breakup of Yugoslavia fueled the Yugoslav Wars and ethnic cleansing—exemplified by the Srebrenica massacre—and led to the creation of the International Criminal Court (ICC).',
          'Explain how conflict in Sudan and Darfur, involving state-backed Janjaweed militias, culminated in the independence of South Sudan (2011).',
          'Balance accounts of post-Cold War conflict by evaluating the wave of democratization and multi-party elections (1990s Africa) alongside persistent authoritarianism.'
        ],
        timelineOrder: [
          'The El Salvador Peace Accords (1992) end a 12-year civil war, while multi-party elections (1990s Africa) expand democratization across Sub-Saharan Africa.',
          'The Rwandan Genocide (1994) kills roughly 800,000 people in 100 days, followed by the Srebrenica massacre (1995) during the Yugoslav Wars.',
          'The Rome Statute establishes the International Criminal Court (ICC) in 1998 (operational 2002) to prosecute genocide and war crimes.',
          'North Korea announces its NPT withdrawal (2003) and tests nuclear weapons, while conflict in Darfur (Sudan) draws global condemnation.',
          'South Sudan (2011) gains independence after decades of civil war, even as Daniel Ortega’s rule in Nicaragua exemplifies democratic backsliding.'
        ],
        visualAnalysis: [
          'Examine the global authoritarianism and democracy map (hist-g10-u9-authoritarian-democracy-map). Where did democratization and multi-party elections expand after 1991, and where did hereditary dictatorships or democratic backsliding persist?',
          'Compare regional patterns on the map (hist-g10-u9-authoritarian-democracy-map) across Sub-Saharan Africa, East Asia, and Latin America. What factors help explain why neighboring countries sometimes followed sharply different political paths?'
        ],
        checkUnderstanding: [
          'How did North Korea use its Juche (self-reliance) ideology, military-first governance, and nuclear weapons program to survive the loss of Soviet aid and endure international sanctions?',
          'Why did Latin America experience both hopeful transitions—such as the El Salvador Peace Accords (1992)—and renewed authoritarianism, such as Daniel Ortega’s consolidation of power in Nicaragua?',
          'What structural weaknesses and political hesitations created UN peacekeeping limits during the Rwandan Genocide (1994) and the Srebrenica massacre in the Yugoslav Wars?',
          'How did multi-party elections (1990s Africa) demonstrate genuine progress toward democratization in countries like South Africa, Ghana, and Botswana even while Sudan and Darfur suffered severe violence?'
        ],
        discussion: [
          'Why are international bodies like the United Nations and the International Criminal Court (ICC) often able to document atrocities after the fact, yet struggle to prevent genocide and ethnic cleansing while they are happening?',
          'What makes democratic transitions durable in some post-Cold War states, while others experience democratic backsliding back toward one-party or personalist rule?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting post-Cold War democratic transitions with authoritarian backsliding after 1991. Compare successful multi-party democratization—such as 1990s African elections or the El Salvador Peace Accords (1992)—with cases of entrenched or returning authoritarianism in North Korea, Cuba, or Nicaragua, using at least four vocabulary terms.'
      }),
      [
        S(
          'Post-Cold War Dictatorships: East Asia & Latin America',
          [
            'Even as the Soviet bloc collapsed, North Korea preserved a tightly controlled hereditary dictatorship passing power from founder Kim Il Sung to his son Kim Jong Il and grandson Kim Jong Un, anchored in the state ideology of Juche (self-reliance).',
            'Following its 2003 NPT withdrawal (2003), North Korea developed nuclear weapons and ballistic missiles to deter foreign intervention, enduring sweeping UN and U.S. sanctions despite severe hardship for ordinary citizens.',
            'In the Caribbean, Cuba lost vital Soviet subsidies after 1991, forcing painful economic austerity (Cuba) during the "Special Period" while maintaining one-party communist rule and tight limits on political opposition.',
            'In Central America, the UN-brokered El Salvador Peace Accords (1992) ended a brutal civil war and integrated former guerrillas into competitive multi-party politics, showing that negotiated democratization was possible.',
            'Yet elsewhere in the region, democratic backsliding eroded hard-won institutions—most visibly in Nicaragua, where former revolutionary Daniel Ortega dismantled term limits, jailed rivals, and silenced independent media.'
          ],
          [
            ['Kim Il Sung', 'Founder and "Eternal President" of North Korea (1948–1994) who established a totalitarian state and personality cult.'],
            ['Kim Jong Il', 'Son and successor of Kim Il Sung who ruled North Korea from 1994 to 2011 during a devastating famine and the country’s first nuclear test.'],
            ['Kim Jong Un', 'Third-generation ruler of North Korea since 2011 who accelerated nuclear weapons and intercontinental missile development.'],
            ['North Korea', 'The Democratic People’s Republic of Korea, a heavily militarized single-party state on the northern Korean Peninsula.'],
            ['nuclear weapons', 'Atomic and thermonuclear arms pursued by North Korea as regime insurance, escalating regional tensions in East Asia.'],
            ['sanctions', 'Economic, trade, and financial penalties imposed by the UN or individual nations to pressure a government to change its policies.'],
            ['Cuba', 'Caribbean island nation governed by a one-party communist state since 1959 that faced severe economic strain after the Soviet collapse.'],
            ['Nicaragua', 'Central American nation that transitioned to multi-party elections in 1990 before sliding back into authoritarian rule after 2007.'],
            ['Daniel Ortega', 'Sandinista revolutionary leader who returned to Nicaragua’s presidency in 2007 and consolidated personalist, authoritarian control.'],
            ['hereditary dictatorship', 'An authoritarian regime in which supreme political power passes from one generation of a ruling family to the next.'],
            ['Juche (self-reliance)', 'North Korea’s official state ideology emphasizing political independence, economic autarky, and military self-defense.'],
            ['NPT withdrawal (2003)', 'North Korea’s 2003 exit from the Nuclear Non-Proliferation Treaty, removing international legal barriers to building nuclear warheads.'],
            ['democratic backsliding', 'The gradual erosion of democratic norms, judicial independence, free elections, and press freedom by elected leaders.'],
            ['economic austerity (Cuba)', 'Sharp post-1991 belt-tightening in Cuba—known as the "Special Period"—marked by fuel, food, and electricity shortages after Soviet subsidies ended.'],
            ['El Salvador Peace Accords (1992)', 'UN-mediated agreement ending El Salvador’s 12-year civil war, reforming the military, and opening democratic elections.']
          ],
          ['hist-g10-u9-authoritarian-democracy-map'],
          [
            P(
              'IAEA & UN Security Council Statement on North Korea’s Nuclear Program and Sanctions (2006–2017)',
              'Diplomatic Statement (Comparing Viewpoints)',
              'Examine how international nuclear inspectors and the UN Security Council framed North Korea’s NPT withdrawal and nuclear tests as a threat to global non-proliferation.'
            ),
            P(
              'Central American Civil Society Commentary on Democratic Backsliding in Nicaragua (2021)',
              'Political Commentary (Comparing Viewpoints)',
              'Analyze how journalists and human rights advocates documented the dismantling of opposition parties, independent press, and fair elections under Daniel Ortega.'
            )
          ]
        ),
        S(
          'Sub-Saharan Africa, the Balkans & Democratic Transitions',
          [
            'During the 1990s, democratization swept much of Sub-Saharan Africa: multi-party elections (1990s Africa) ended decades of one-party or military rule in countries such as South Africa, Ghana, and Benin, expanding civic participation.',
            'At the same time, state fragility and ethnic mobilization produced catastrophic violence—most horrifically in the 1994 Rwandan Genocide (1994), where extremist militias murdered roughly 800,000 Tutsis and moderate Hutus in 100 days.',
            'In Europe, the violent collapse of Yugoslavia ignited the Yugoslav Wars (1991–2001), marked by systematic ethnic cleansing and the 1995 Srebrenica massacre of over 8,000 Bosniak men and boys.',
            'Both tragedies exposed severe UN peacekeeping limits when member states withheld troops and clear mandates—prompting the creation of the International Criminal Court (ICC) to hold perpetrators of genocide and war crimes accountable.',
            'In East Africa, decades of civil war in Sudan and atrocities by state-backed Janjaweed militias in Darfur led to international war-crimes indictments and a 2011 referendum creating the independent nation of South Sudan (2011).'
          ],
          [
            ['Rwandan Genocide (1994)', 'The 100-day mass slaughter of approximately 800,000 Tutsis and moderate Hutus by Hutu extremists following the assassination of Rwanda’s president.'],
            ['Sudan', 'Northeast African nation torn by decades of north-south civil war, the Darfur crisis, and recurring military coups.'],
            ['Darfur', 'Western region of Sudan where conflict beginning in 2003 displaced millions and killed hundreds of thousands of civilians.'],
            ['South Sudan (2011)', 'The world’s newest internationally recognized nation, achieving independence from Sudan in 2011 after a peace agreement and referendum.'],
            ['Yugoslav Wars', 'Series of brutal ethnic conflicts (1991–2001) accompanying the breakup of Yugoslavia into independent republics such as Bosnia, Croatia, and Serbia.'],
            ['ethnic cleansing', 'The forced expulsion, terrorization, or mass killing of an ethnic or religious group to create a homogeneous territory.'],
            ['democratization', 'The transition from authoritarian, military, or one-party rule toward competitive elections, civil liberties, and accountable governance.'],
            ['Hutu & Tutsi', 'Rwanda’s two largest social groups, whose colonial-era divisions were politicized into violent ethnic hatred in 1994.'],
            ['Janjaweed', 'Arab militias armed and backed by the Sudanese government that carried out widespread atrocities against civilians in Darfur.'],
            ['UN peacekeeping limits', 'Institutional constraints—such as restrictive rules of engagement and lack of political will—that prevented UN forces from halting mass killings in Rwanda and Bosnia.'],
            ['Srebrenica', 'Bosnian town where Bosnian Serb forces murdered over 8,000 Muslim men and boys in July 1995 inside a UN-declared "safe area."'],
            ['International Criminal Court (ICC)', 'Permanent global tribunal established in The Hague (operational 2002) to prosecute individuals for genocide, crimes against humanity, and war crimes.'],
            ['multi-party elections (1990s Africa)', 'Wave of constitutional reforms across Sub-Saharan Africa after the Cold War that legalized opposition parties and enabled peaceful transfers of power.']
          ],
          ['hist-g10-u9-contemporary-timeline'],
          [
            P(
              'United Nations Independent Inquiry on Peacekeeping Failures in Rwanda and Srebrenica (1999)',
              'Institutional Assessment (Comparing Viewpoints)',
              'Examine the UN’s candid self-critique explaining how inadequate mandates, delayed reinforcements, and Security Council hesitation left civilians unprotected in 1994–1995.'
            ),
            P(
              'South Sudanese Citizen Testimony on Independence Day in Juba (July 9, 2011)',
              'Oral History (Comparing Viewpoints)',
              'Contrast tales of conflict with a South Sudanese citizen’s account of hope, sacrifice, and the immense task of building democratic institutions in a brand-new nation.'
            )
          ]
        )
      ]
    ),
    C(
      'Human Rights, Public Health & Climate Challenges (1991–Present)',
      'How have international institutions, scientists, and citizens cooperated—and disagreed—over global health crises, human rights, and climate change in the 21st century?',
      R({
        vocabCheck: [
          'Explain how the World Health Organization (WHO) and global vaccine campaigns helped raise global life expectancy, while confronting deadly outbreaks of HIV/AIDS, Ebola, and the COVID-19 pandemic.',
          'Analyze how medical inequality (wealthy vs. developing nations) shaped access to HIV treatments, diagnostics, and COVID-19 vaccines.',
          'Evaluate the role of NGOs such as Amnesty International and courts like the International Criminal Court in defending human rights and aiding refugees.',
          'Trace how greenhouse gases and carbon emissions from fossil fuels drive climate change, rising sea levels, and extreme weather in the Anthropocene.',
          'Compare international climate diplomacy from the Kyoto Protocol to the Paris Agreement (2015), noting debates over sustainability and responsibility.',
          'Assess the environmental tradeoffs of the solar & wind transition, deforestation, and the Green Revolution (environmental tradeoff).'
        ],
        timelineOrder: [
          'Nations adopt the Kyoto Protocol (1997) as an early binding treaty to curb greenhouse gases, while NGOs expand global HIV/AIDS treatment advocacy.',
          'The 2014–2016 West African Ebola epidemic tests World Health Organization (WHO) emergency response and exposes weak local health infrastructure.',
          'Nearly 200 nations sign the Paris Agreement (2015) to limit global warming well below 2°C and accelerate renewable energy.',
          'The COVID-19 pandemic (2020) disrupts global supply chains and highlights medical inequality (wealthy vs. developing nations) in vaccine distribution.',
          'Accelerating solar & wind transition in the 2020s clashes with continued fossil fuels use, deforestation, and rising sea levels.'
        ],
        visualAnalysis: [
          'Examine the global climate and emissions chart (hist-g10-u9-climate-emissions-chart). How do historical cumulative carbon emissions by wealthy industrial nations compare with recent annual emissions growth in rapidly industrializing economies?',
          'Using the emissions chart (hist-g10-u9-climate-emissions-chart), explain why developing nations argue for climate justice and financial support to transition from fossil fuels to renewable energy.'
        ],
        checkUnderstanding: [
          'Why did the COVID-19 pandemic and earlier HIV/AIDS and Ebola crises expose sharp medical inequality (wealthy vs. developing nations), even as vaccines and public health raised global life expectancy overall?',
          'How do non-governmental organizations (NGOs) like Amnesty International complement—and sometimes pressure—governments and the International Criminal Court to protect human rights and refugees?',
          'Why did the Paris Agreement (2015) replace the top-down emission caps of the Kyoto Protocol with voluntary national pledges, and what are the strengths and weaknesses of that approach?',
          'What does the Green Revolution (environmental tradeoff) teach us about how technologies that solve one crisis—such as hunger—can create new ecological pressures like water depletion and fertilizer runoff?'
        ],
        discussion: [
          'During global pandemics like COVID-19, should wealthy nations prioritize vaccinating their own entire populations first, or share vaccines and patent waivers immediately with developing countries?',
          'Who bears greater responsibility for financing the global transition to renewable energy: historically high-emitting wealthy nations, or fast-growing industrial economies today?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting wealthy and developing-nation perspectives on either climate change mitigation or global health equity. Compare historical responsibility, financial capacity, and vulnerability to rising sea levels or medical inequality (wealthy vs. developing nations)—using at least four vocabulary terms.'
      }),
      [
        S(
          'Global Health, Inequality & Human Rights',
          [
            'Over the past century, sanitation, antibiotics, and vaccines dramatically raised global life expectancy, with the World Health Organization (WHO) coordinating worldwide campaigns to eradicate smallpox and curb infectious disease.',
            'Yet interconnected travel also enabled rapid outbreaks: the HIV/AIDS epidemic devastated Sub-Saharan Africa, the 2014 Ebola crisis strained West African clinics, and the 2020 COVID-19 pandemic halted economies worldwide.',
            'Each crisis exposed stark medical inequality (wealthy vs. developing nations), as high-income countries secured early stockpiles of antiviral drugs and COVID-19 vaccines while low-income nations waited for donations.',
            'To defend human rights amid war and displacement, NGOs such as Amnesty International documented abuses, pressured governments, and delivered emergency aid to tens of millions of refugees.',
            'Alongside humanitarian NGOs, the International Criminal Court pursued accountability for war crimes and crimes against humanity—though its reach remained limited when major powers refused to join or cooperate.'
          ],
          [
            ['World Health Organization (WHO)', 'Specialized United Nations agency founded in 1948 to coordinate international public health, disease surveillance, and emergency medical responses.'],
            ['HIV/AIDS', 'Global viral pandemic emerging in the late 20th century that caused tens of millions of deaths, especially in Sub-Saharan Africa, before antiretroviral drugs became widely available.'],
            ['COVID-19 pandemic', 'Global coronavirus outbreak beginning in late 2019 that caused millions of deaths, lockdowns, and unprecedented disruption to trade and schooling.'],
            ['vaccines', 'Biological preparations that train the immune system to recognize and fight specific pathogens, dramatically reducing deaths from infectious diseases.'],
            ['human rights', 'Fundamental freedoms and protections—such as life, liberty, and freedom from torture—recognized as belonging to every person regardless of nationality.'],
            ['NGOs', 'Non-governmental organizations—independent, nonprofit groups such as Doctors Without Borders or Amnesty International—that advocate for rights and deliver aid.'],
            ['refugees', 'People forced to flee across international borders due to war, persecution, or disaster who require shelter, legal asylum, and humanitarian support.'],
            ['Ebola', 'Rare but often fatal viral hemorrhagic fever whose 2014–2016 West African outbreak underscored the need for rapid global health coordination.'],
            ['medical inequality (wealthy vs. developing nations)', 'Disparities in hospital capacity, drug pricing, and vaccine access between rich industrialized states and lower-income countries.'],
            ['global life expectancy', 'The average number of years a newborn is expected to live worldwide, which rose sharply after 1950 due to vaccines, clean water, and medicine.'],
            ['International Criminal Court', 'Permanent international tribunal in The Hague established to prosecute genocide, war crimes, and crimes against humanity.'],
            ['Amnesty International', 'Prominent global human rights NGO founded in 1961 that investigates political imprisonment, torture, and abuses worldwide.']
          ],
          [],
          [
            P(
              'WHO Director-General Briefing on Global Vaccine Equity During COVID-19 (2021)',
              'Public Health Address (Comparing Viewpoints)',
              'Examine how WHO leadership warned that hoarding vaccines in wealthy nations prolonged the pandemic globally and deepened medical inequality.'
            ),
            P(
              'Amnesty International Annual Report on Refugees & Border Protection (2022)',
              'Human Rights Report (Comparing Viewpoints)',
              'Analyze how human rights investigators documented pushbacks, detention conditions, and legal obligations toward displaced families seeking asylum.'
            )
          ]
        ),
        S(
          'Climate Change, Energy & the Future',
          [
            'Burning coal, oil, and natural gas—fossil fuels—releases greenhouse gases that trap heat in the atmosphere, driving human-caused climate change and marking what many scientists call the Anthropocene.',
            'Rising carbon emissions and tropical deforestation have accelerated rising sea levels, severe droughts, and extreme storms, threatening coastal megacities and agricultural livelihoods worldwide.',
            'Early diplomatic efforts like the 1997 Kyoto Protocol struggled because major emitters disagreed over binding targets, leading nearly 200 nations to adopt the more flexible Paris Agreement (2015) aiming to limit warming well below 2°C.',
            'Falling costs for solar and wind power have accelerated a global solar & wind transition toward renewable energy and long-term sustainability, though grid storage and fossil-fuel dependence remain major hurdles.',
            'Like the earlier Green Revolution (environmental tradeoff)—which boosted crop yields and prevented famine at the cost of chemical runoff and aquifer depletion—21st-century energy and resource choices force societies to balance rapid development against ecological limits.'
          ],
          [
            ['climate change', 'Long-term shifts in global temperatures, precipitation, and weather patterns driven primarily since the 19th century by human fossil-fuel combustion.'],
            ['greenhouse gases', 'Atmospheric gases—such as carbon dioxide and methane—that trap outgoing heat and warm Earth’s surface.'],
            ['carbon emissions', 'Release of carbon dioxide into the atmosphere from burning coal, oil, natural gas, and clearing forests.'],
            ['fossil fuels', 'Non-renewable energy sources—coal, petroleum, and natural gas—formed from ancient organic matter that power most industrial economies.'],
            ['renewable energy', 'Energy harnessed from continuously replenished natural sources, including solar, wind, hydroelectric, and geothermal power.'],
            ['Paris Agreement (2015)', 'Landmark international climate accord adopted by 196 parties pledging voluntary national cuts in emissions to limit global warming well below 2°C.'],
            ['sustainability', 'Meeting present human economic and energy needs without exhausting natural resources or degrading ecosystems for future generations.'],
            ['Anthropocene', 'Proposed geological epoch denoting the era in which human industrial, agricultural, and technological activity became a dominant force shaping Earth’s climate and biosphere.'],
            ['Kyoto Protocol', '1997 international treaty committing industrialized nations to legally binding greenhouse-gas reductions, though major emitters disagreed over exemptions.'],
            ['deforestation', 'Large-scale clearing of tropical and temperate forests for timber, cattle ranching, and agriculture, reducing Earth’s capacity to absorb carbon dioxide.'],
            ['rising sea levels', 'Gradual increase in global ocean height caused by melting glaciers and thermal expansion of warming seawater, threatening island states and coastal cities.'],
            ['solar & wind transition', 'Rapid 21st-century shift toward photovoltaic panels and wind turbines as falling costs make clean electricity competitive with coal and gas.'],
            ['Green Revolution (environmental tradeoff)', 'Mid-20th-century agricultural transformation using high-yield seeds, irrigation, and synthetic fertilizers that prevented mass famine while causing soil and water pollution.']
          ],
          ['hist-g10-u9-climate-emissions-chart'],
          [
            P(
              'The Paris Agreement on Climate Change, Article 2 & Nationally Determined Contributions (2015)',
              'International Treaty Excerpt (Comparing Viewpoints)',
              'Examine how the Paris Agreement balanced universal participation with "common but differentiated responsibilities" across wealthy and developing signatories.'
            ),
            P(
              'Alliance of Small Island States (AOSIS) Statement on Climate Justice (2015–2022)',
              'Developing-World Perspective (Comparing Viewpoints)',
              'Contrast high-emitter industrial concerns with urgent appeals from low-lying island nations facing existential threats from rising sea levels despite contributing minimal carbon emissions.'
            )
          ]
        ),
        S(
          'The Dot-Com Boom & the Age of AI (~1995–Present)',
          [
            'In the late 1990s, venture capital flooded into early internet startups during the dot-com boom, creating a classic speculative bubble whose dot-com bust (2000–2002) wiped out overvalued firms when hype outpaced early infrastructure—yet survivors proved that e-commerce and search would transform daily commerce.',
            'Whereas the 1990s web featured thousands of competing startups, today’s artificial intelligence (AI) and generative AI wave is concentrated among giant Big Tech platforms and shaped by an intensifying U.S.–China tech rivalry over advanced semiconductors, cloud compute, and talent.',
            'Training and operating frontier AI models requires massive data centers whose surging energy demand and cooling-water needs tie the digital economy directly to Section 25.2’s challenges of climate change, grid capacity, and the renewable energy transition.',
            'Economists and policymakers remain divided over AI and automation: proponents highlight huge productivity gains and new scientific breakthroughs, while critics warn of rapid white-collar and industrial displacement, urgent reskilling needs, and a widening Global North–Global South tech gap.'
          ],
          [
            ['dot-com boom', 'Late-1990s surge in venture investment, startup formation, and stock valuations fueled by rapid commercialization of the World Wide Web.'],
            ['dot-com bust (2000–2002)', 'Sharp market collapse from 2000 to 2002 in which trillions in tech stock value vanished as unprofitable internet firms folded.'],
            ['e-commerce', 'Online buying and selling of goods and services that survived the dot-com crash to reshape global retail, advertising, and logistics.'],
            ['Big Tech', 'The dominant technology conglomerates—including Alphabet, Amazon, Apple, Meta, and Microsoft—controlling cloud infrastructure, digital platforms, and leading AI labs.'],
            ['artificial intelligence (AI)', 'Computational systems capable of pattern recognition, prediction, language processing, and autonomous decision-making across industry and society.'],
            ['automation', 'Use of robotics, algorithms, and software to perform physical or cognitive tasks with minimal human labor.'],
            ['data centers', 'Industrial-scale facilities housing thousands of networked servers and cooling systems that power cloud computing and AI training.'],
            ['speculative bubble', 'Rapid surge in asset prices driven by investor hype and momentum rather than underlying profits, followed by a steep crash.'],
            ['venture capital', 'High-risk private equity financing provided to early-stage startups in exchange for ownership stakes and rapid growth potential.'],
            ['generative AI', 'Branch of artificial intelligence that creates original text, images, code, audio, and video by learning patterns from vast datasets.'],
            ['U.S.–China tech rivalry', 'Strategic competition between the United States and China over semiconductor supply chains, export controls, 5G networks, and AI leadership.'],
            ['reskilling', 'Training displaced or transitioning workers in new technical and digital skills required by an evolving, automated economy.'],
            ['energy demand', 'Total electricity and power consumption required by households, industry, and—increasingly—energy-intensive AI data centers.']
          ],
          ['hist-g10-u9-tech-waves-matrix'],
          [
            P(
              'Late-1990s Tech Commentary on the "Information Superhighway" & Early E-Commerce (1998)',
              'Economic Commentary (Comparing Viewpoints)',
              'Examine how 1990s commentators celebrated e-commerce and the "information superhighway" as frictionless engines of entrepreneurship and consumer choice.'
            ),
            P(
              'Contemporary Policy & Economic Analysis on AI, Labor Disruption & Energy Costs (2024)',
              'Policy Analysis (Comparing Viewpoints)',
              'Contrast 1990s optimism with recent economic and energy assessments weighing generative AI’s productivity promise against job displacement, reskilling burdens, and data-center electricity demand.'
            )
          ]
        )
      ]
    )
  ]
};
