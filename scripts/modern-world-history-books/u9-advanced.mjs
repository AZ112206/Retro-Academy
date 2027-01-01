// u9-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 9
// Unit 9: Globalization & the Contemporary World (1991 – Present)
// 4 chapters (Ch. 22–25), 9 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: Globalization & the Contemporary World',
  summary:
    'An advanced seminar on globalization and the contemporary world (1991–Present): how post-Cold War trade liberalization, global value chains, rising Asian economies, and digital networks transformed economic life and multidirectional cultural exchange while widening income inequality; how the Persian Gulf War, 9/11, the War on Terror, and the Arab Spring reshaped Middle Eastern politics and humanitarian displacement; why hereditary dictatorships, democratic backsliding, and ethnic conflicts persisted alongside 1990s multi-party democratization in Africa, Latin America, East Asia, and the Balkans; and how global institutions, scientists, and citizens navigated pandemics, human rights, and the climate crisis.',
  chapters: [
    C(
      'Global Trade, Technology & Culture (1991–Present)',
      'How did global trade networks, digital technology, and rising economies reshape daily life and culture after the Cold War—and who benefited most from globalization?',
      R({
        vocabCheck: [
          'Synthesize how neoliberalism, free trade agreements (such as NAFTA / USMCA), and the World Trade Organization (WTO) accelerated globalization while fueling debates over income inequality.',
          'Explain how multinational corporations reorganize production across borders through outsourcing, just-in-time supply chain logistics, and specialized global value chains.',
          'Analyze how the European Union (EU) and G7 & G20 institutions coordinate monetary, trade, and financial policy compared with the emerging BRICS coalition.',
          'Evaluate how the rise of China & India—building on Special Economic Zones (callback) in East Asia and a high-skill service economy in South Asia—shifted global manufacturing and services.',
          'Assess the social and political consequences of IMF & World Bank structural adjustment in developing economies alongside automation & deindustrialization (Global North).',
          'Contrast how the internet, smartphones, social media, and e-commerce integrated the global information economy while exposing stark inequalities across the digital divide.',
          'Examine how artificial intelligence (AI) transforms labor, commerce, and governance, and compare state internet censorship vs. open web models.',
          'Trace how K-pop, Bollywood, anime, and global mega-events like the World Cup & Olympics demonstrate multidirectional cultural flow (not just Westernization) while sometimes provoking cultural backlash & local identity movements.'
        ],
        timelineOrder: [
          '1993–1995: The Maastricht Treaty formally establishes the European Union (EU), NAFTA takes effect across North America, and the World Trade Organization (WTO) replaces GATT to adjudicate global trade rules.',
          '1999: Labor unions, environmentalists, and Global South advocates stage mass protests against the WTO ministerial in Seattle, highlighting tensions over free trade and IMF & World Bank structural adjustment.',
          '2001–2008: China enters the WTO, accelerating the rise of China & India as manufacturing and service economy hubs, while the 2008 financial crisis elevates the G20 and BRICS as key economic forums.',
          '2007–2012: Smartphones and social media platforms proliferate globally, accelerating e-commerce and viral cultural diffusion while widening the digital divide between high- and low-connectivity regions.',
          '2015–2020: Streaming platforms propel K-pop, anime, and Bollywood into mainstream global markets, illustrating multidirectional cultural flow (not just Westernization) alongside rising debates over state internet censorship vs. open web.',
          '2020–Present: NAFTA / USMCA updates North American trade rules, pandemic supply chain shocks prompt reshoring debates, and rapid advances in artificial intelligence (AI) reshape the information economy and labor markets.'
        ],
        visualAnalysis: [
          'Examine the Global GDP & Trade Chart (hist-g10-u9-global-gdp-trade-chart): Trace how merchandise trade and global GDP expanded after 1991, and compare the shifting share of world output between the Global North and the rise of China & India. What inflection points correspond to China’s WTO entry (2001), the 2008 financial crisis, and post-2020 supply chain disruptions?',
          'Analyze the Health & Digital Connectivity Chart (hist-g10-u9-health-digital-chart): Compare internet penetration and mobile access across income groups from 1995 to the present. How does the data illustrate both rapid integration into the information economy and a persistent digital divide?'
        ],
        sourceAnalysis: [
          'Compare the World Trade Organization (WTO) pro-globalization argument with the 1999 Seattle labor and environmental critique: How does the WTO frame free trade and global value chains as engines of poverty reduction, while critics argue that neoliberalism and multinational corporations undermine labor standards, local ecosystems, and democratic accountability?',
          'Compare the cultural essay on Bollywood, K-pop, and anime with the commentary on the global digital divide: How do both sources complicate simple narratives of "Westernization" by showing how non-Western media industries shape global culture even as unequal broadband and hardware access stratifies participation?'
        ],
        checkUnderstanding: [
          'Explain how multinational corporations use outsourcing, supply chain integration, and global value chains to lower production costs—and why this process contributed to both poverty reduction in parts of Asia and automation & deindustrialization (Global North).',
          'Evaluate the divergent impacts of neoliberalism and IMF & World Bank structural adjustment on developing economies versus the state-guided export model built around Special Economic Zones (callback).',
          'Analyze why the internet, smartphones, and social media created a truly global information economy while also enabling state internet censorship vs. open web conflicts and a persistent digital divide.',
          'Demonstrate, using specific examples (K-pop, Bollywood, anime, World Cup & Olympics), why contemporary cultural diffusion operates as multidirectional cultural flow (not just Westernization) and why it sometimes triggers cultural backlash & local identity politics.'
        ],
        discussion: [
          'Structured Debate 1 — Who Benefited Most from Globalization?: Did post-1991 free trade, the WTO, and global value chains lift hundreds of millions out of extreme poverty, or did they disproportionately reward multinational corporations and financial elites while deepening income inequality and deindustrialization?',
          'Structured Debate 2 — Cultural Homogenization or Hybridity?: Does global digital media produce a uniform global culture dominated by a few platforms, or does multidirectional cultural flow empower local creators from Seoul, Mumbai, and Tokyo to reshape global tastes?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Evaluate the extent to which economic and cultural interdependence transformed daily life around the world between 1991 and the present. Using evidence from trade charts, connectivity data, and competing perspectives on the WTO and digital culture, analyze both continuities in global inequality and changes in who drives economic and cultural production.'
      }),
      [
        S(
          'Global Trade, Supply Chains & Rising Economies',
          [
            'Following the Cold War, neoliberalism and free trade policies lowered tariffs worldwide, institutionalized through the World Trade Organization (WTO), regional blocs like the European Union (EU) and NAFTA / USMCA, and policy coordination in the G7 & G20.',
            'Multinational corporations fragmented manufacturing into cross-border global value chains, relying on outsourcing and tightly synchronized supply chain networks while shifting advanced economies toward a knowledge-intensive service economy.',
            'The rise of China & India transformed the global balance of economic power: China leveraged Special Economic Zones (callback) to become the world’s factory, India expanded software and business-process exports, and emerging powers formed BRICS to seek greater influence.',
            'In the 21st century, China’s Belt and Road Initiative financed ports, railways, and energy corridors across Eurasia, Africa, and Latin America, shifting global trade routes alongside established bodies such as the WTO and EU. Meanwhile, Global South institutions including the African Union (2002) and BRICS expanded multipolar diplomacy and south-south economic coordination.',
            'While global extreme poverty declined significantly, globalization generated sharp distributional tensions: IMF & World Bank structural adjustment often cut public safety nets in developing nations, while automation & deindustrialization (Global North) hollowed out industrial towns and widened income inequality.'
          ],
          [
            ['globalization', 'Post-Cold War acceleration of cross-border flows of goods, capital, labor, technology, and ideas integrating national economies into a single global marketplace.'],
            ['free trade', 'Economic policy of reducing or eliminating tariffs, quotas, and regulatory barriers to allow goods and services to move across borders with minimal state restriction.'],
            ['outsourcing', 'Corporate practice of contracting manufacturing, customer support, or technical tasks to external suppliers—often overseas—to reduce labor and operating costs.'],
            ['multinational corporations', 'Large enterprises headquartered in one country that own or control production facilities, subsidiaries, and distribution networks across multiple nations.'],
            ['World Trade Organization (WTO)', 'Intergovernmental body founded in 1995 to negotiate trade rules, lower tariffs, and arbitrate commercial disputes among member states.'],
            ['European Union (EU)', 'Political and economic union of European states established by the 1993 Maastricht Treaty, featuring a single market, and, for most members, a shared currency (the euro).'],
            ['supply chain', 'End-to-end network of raw-material extractors, component factories, shipping logistics, and retailers required to produce and deliver a finished good.'],
            ['NAFTA / USMCA', 'North American Free Trade Agreement (1994) linking the United States, Canada, and Mexico, renegotiated in 2020 as the United States–Mexico–Canada Agreement (USMCA).'],
            ['G7 & G20', 'Informal global economic forums: the G7 groups seven major advanced democracies, while the G20 expands coordination to include major emerging economies.'],
            ['rise of China & India', 'Rapid post-1991 economic expansion of Asia’s two most populous nations, transforming global manufacturing, energy demand, and technology services.'],
            ['Special Economic Zones (callback)', 'Designated coastal and urban enclaves—pioneered in Deng Xiaoping’s China—offering tax breaks and relaxed regulations to attract foreign investment and export manufacturing.'],
            ['service economy', 'Economic structure in which most employment and GDP derive from services—such as finance, healthcare, education, and software—rather than agriculture or manufacturing.'],
            ['income inequality', 'Widening gap in earnings and wealth between top earners and working-class or rural populations within and between nations.'],
            ['neoliberalism', 'Economic philosophy advocating deregulation, privatization of state enterprises, fiscal austerity, and open trade as the primary drivers of growth.'],
            ['global value chains', 'Production model in which different stages—design, component fabrication, assembly, and marketing—are distributed across specialized firms in multiple countries.'],
            ['IMF & World Bank structural adjustment', 'Loan conditions requiring indebted developing nations to cut public subsidies, privatize state assets, and open markets to foreign competition.'],
            ['BRICS', 'Diplomatic and economic grouping originally comprising Brazil, Russia, India, China, and South Africa (later expanded) to counterbalance Western-led financial institutions.'],
            ['automation & deindustrialization (Global North)', 'Decline of traditional manufacturing employment in North America and Western Europe driven by robotics, software automation, and offshoring to lower-wage regions.'],
            ['Belt and Road Initiative (China)', 'China’s sweeping infrastructure and investment network launched in 2013 to finance ports, railways, pipelines, and digital corridors linking Eurasia, Africa, and Latin America.'],
            ['African Union (2002)', 'Continental union of 55 African states established in 2002 (replacing the OAU) to advance regional trade integration, peace operations, and collective Global South diplomacy.']
          ],
          ['hist-g10-u9-global-gdp-trade-chart'],
          [
            P(
              'World Trade Organization (WTO), "The Case for Open Trade" (c. 1998–2001)',
              'Institutional Policy Brief (Comparing Viewpoints)',
              'The WTO argues that predictable rules, tariff reductions, and global value chains raise living standards, lower consumer prices, and integrate developing nations into world markets. Evaluate the assumptions behind this market-led model.'
            ),
            P(
              'Seattle WTO Protests: Labor, Environmental & Global South Coalition Statement (November 1999)',
              'Activist Manifesto (Comparing Viewpoints)',
              'Unions, environmentalists, and developing-world delegates argue that WTO rulings override domestic labor protections, accelerate ecological degradation, and lock in unequal terms of trade. Contrast their critique with the WTO’s efficiency claims.'
            )
          ]
        ),
        S(
          'The Digital Revolution & Globalized Culture',
          [
            'The commercialization of the internet, the rapid spread of smartphones, and the rise of social media and e-commerce compressed global distance, shifting advanced and emerging markets alike toward a real-time information economy.',
            'Recent breakthroughs in artificial intelligence (AI) are automating cognitive as well as manual tasks, raising urgent questions about algorithmic bias, labor displacement, and competing governance models—including state internet censorship vs. open web frameworks.',
            'Despite explosive connectivity, a sharp digital divide persists across income, rural–urban, and generational lines, determining who can access remote work, online education, and digital finance.',
            'Culturally, digital platforms accelerated cultural diffusion and fostered a recognizable global culture around mega-events like the World Cup & Olympics, yet the flow was never one-way.',
            'The global popularity of South Korea’s K-pop, India’s Bollywood cinema, and Japan’s anime exemplifies multidirectional cultural flow (not just Westernization)—even as rapid cultural integration sometimes provoked cultural backlash & local identity movements.'
          ],
          [
            ['internet', 'Global network of interconnected computers and fiber-optic infrastructure that enabled instantaneous cross-border communication, commerce, and publishing after 1991.'],
            ['smartphones', 'Handheld mobile computers combining cellular connectivity, cameras, and internet access that brought billions of people online across both wealthy and developing nations.'],
            ['social media', 'Algorithmic digital platforms enabling users to create, share, and amplify content globally, reshaping politics, activism, and entertainment.'],
            ['e-commerce', 'Buying and selling of goods, digital services, and payments over the internet, transforming retail logistics and cross-border small business trade.'],
            ['cultural diffusion', 'Spread of artistic styles, cuisines, languages, and social practices from one society to others through trade, migration, and media.'],
            ['global culture', 'Shared set of recognizable consumer brands, sports, music, and digital norms experienced simultaneously across diverse societies.'],
            ['digital divide', 'Unequal access to reliable high-speed internet, computing devices, and digital literacy between wealthier and lower-income regions or populations.'],
            ['artificial intelligence (AI)', 'Computational systems capable of pattern recognition, language generation, and autonomous decision-making that are reshaping industry, media, and security.'],
            ['K-pop', 'South Korean popular music industry blending synchronized choreography, multilingual hooks, and fan-driven social media campaigns to achieve global chart dominance.'],
            ['Bollywood', 'Mumbai-based Hindi-language film industry producing musicals and dramas distributed widely across South Asia, the Middle East, Africa, and global diasporas.'],
            ['anime', 'Japanese animated cinema and television exported worldwide, influencing global visual storytelling, gaming, and youth subcultures.'],
            ['World Cup & Olympics', 'Quadrennial global sporting mega-events that showcase national identity while uniting billions of viewers in shared broadcast spectacles.'],
            ['information economy', 'Economic sector centered on data processing, software, intellectual property, and digital platforms rather than physical commodities.'],
            ['state internet censorship vs. open web', 'Competing models of digital governance pitting government firewalls, content filtering, and data sovereignty against decentralized, unrestricted information flows.'],
            ['multidirectional cultural flow (not just Westernization)', 'Analytical concept showing that global cultural exchange moves across Asia, Africa, Latin America, and the West rather than flowing solely from U.S. or European studios.'],
            ['cultural backlash & local identity', 'Political, religious, or grassroots movements defending local languages, traditions, and values against perceived homogenization by globalized media.']
          ],
          ['hist-g10-u9-health-digital-chart'],
          [
            P(
              'Cultural Globalization Essay: "From Seoul, Mumbai, and Tokyo to the World" (c. 2018–2023)',
              'Cultural Analysis (Comparing Viewpoints)',
              'Examines how K-pop, Bollywood, and anime leverage streaming algorithms and diasporic networks to challenge U.S. cultural dominance, illustrating multidirectional cultural flow.'
            ),
            P(
              'Global Connectivity & Digital Divide Commentary (UN / Broadband Commission Excerpt, c. 2021)',
              'Policy Commentary (Comparing Viewpoints)',
              'Documents how billions remain offline or restricted to expensive mobile data, warning that the digital divide compounds educational and economic inequality in an AI-driven information economy.'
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
          'Explain how Saddam Hussein’s invasion of Kuwait triggered the Persian Gulf War (1990–91) and established an enduring U.S.-led military presence in the Persian Gulf.',
          'Trace how the 9/11 attacks by Al-Qaeda under Osama bin Laden launched the global War on Terror, beginning with the Afghanistan War against the Taliban.',
          'Evaluate the intelligence controversy and geopolitical consequences of the 2003 Iraq War (2003), including the WMDs debate, coalition forces, and state-building challenges in Iraq & Afghanistan.',
          'Analyze how power vacuums and sectarian fractures among Sunni, Shia & Kurdish factions enabled the rise of ISIS across Iraq and Syria.',
          'Compare the diplomatic hopes of the Oslo Accords (1993) and a two-state solution with the persistent obstacles to Israeli–Palestinian peace.',
          'Distinguish between mainstream political Islam / Islamism and violent extremism, and assess post-9/11 civil liberties vs. security debates in democratic states.',
          'Explain how the Iran–Saudi regional rivalry shaped proxy conflicts across the Middle East and why diplomacy produced—and later strained—the Iran nuclear deal (JCPOA).',
          'Synthesize how the Arab Spring (2011)—spanning Tunisia, Egypt (Tahrir Square), the Syrian Civil War, and Yemen—involved social media protests, gender & youth activism, a demographic youth bulge, and authoritarian backlash.'
        ],
        timelineOrder: [
          '1990–1993: Iraqi forces under Saddam Hussein invade Kuwait, prompting the U.S.-led Persian Gulf War (1990–91); two years later, Israeli and Palestinian leaders sign the Oslo Accords (1993) outlining a framework toward a two-state solution.',
          '2001: Al-Qaeda operatives led by Osama bin Laden carry out the 9/11 attacks, prompting the U.S.-led War on Terror and the invasion of Afghanistan to topple the Taliban.',
          '2003–2006: Coalition forces launch the Iraq War (2003) amid a contentious WMDs debate; Saddam Hussein is toppled, but sectarian violence among Sunni, Shia & Kurdish factions intensifies state-building challenges in Iraq & Afghanistan.',
          '2011: Mass social media protests and youth activism spark the Arab Spring (2011) in Tunisia and Egypt (Tahrir Square), while protests in Syria escalate into the devastating Syrian Civil War.',
          '2014–2015: ISIS seizes territory across Syria and Iraq, triggering international airstrikes and a massive global refugee crisis in Europe & the Middle East; meanwhile, major powers negotiate the Iran nuclear deal (JCPOA) amid ongoing Iran–Saudi regional rivalry.',
          '2015–Present: Authoritarian backlash consolidates control in parts of the region while Yemen endures protracted sectarian and proxy conflict, leaving millions of refugees and internally displaced persons (IDPs) facing acute state fragility.'
        ],
        visualAnalysis: [
          'Examine the Contemporary Middle East Map (hist-g10-u9-middle-east-map): Identify the theaters of the Persian Gulf War (1990–91), Iraq War (2003), Syrian Civil War, and Yemen conflict, alongside key Kurdish regions and the Israel–Palestine borderlands. How do sectarianism, oil chokepoints, and Iran–Saudi regional rivalry overlap geographically?',
          'Analyze the Contemporary World Timeline (hist-g10-u9-contemporary-timeline): Trace how the 2001–2003 War on Terror interventions intersected with the 2011 Arab Spring and subsequent ISIS and refugee crises. What patterns of state fragility and external intervention emerge?'
        ],
        sourceAnalysis: [
          'Compare the post-9/11 UN Security Council Resolution 1373 (2001) with Middle Eastern civilian perspectives on the War on Terror: How does the UN resolution frame counterterrorism as a binding global legal duty, while civilian accounts highlight the human cost of airstrikes, occupation, and post-9/11 civil liberties vs. security debates?',
          'Compare a 2011 Arab Spring protestor account from Tunisia or Egypt (Tahrir Square) with a UNHCR report on Syrian displacement: How does the protestor’s hope for dignity and democratic accountability contrast with the realities of authoritarian backlash, state fragility, and the global refugee crisis in Europe & the Middle East?'
        ],
        checkUnderstanding: [
          'Compare the international coalition and limited territorial objectives of the Persian Gulf War (1990–91) with the regime-change goals and aftermath of the Iraq War (2003).',
          'Explain why state-building challenges in Iraq & Afghanistan persisted for two decades and how sectarian divisions among Sunni, Shia & Kurdish factions created openings for ISIS.',
          'Analyze the structural drivers of the Arab Spring (2011)—including the demographic youth bulge, corruption, gender & youth activism, and social media protests—and explain why outcomes diverged so sharply between Tunisia, Egypt (Tahrir Square), Syria, and Yemen.',
          'Evaluate the humanitarian and diplomatic dilemmas posed by the Syrian Civil War, including internally displaced persons (IDPs), refugees, and debates over international intervention vs. non-intervention.'
        ],
        discussion: [
          'Structured Debate 1 — Intervention vs. Restraint: Did external military interventions in Iraq (2003), Libya (2011), and Syria stabilize security threats or worsen state fragility, sectarian conflict, and regional displacement?',
          'Structured Debate 2 — Security vs. Civil Liberties & Diplomacy: In responding to transnational terrorism and nuclear proliferation, when do surveillance and military force undermine democratic values—and how effective are diplomatic agreements like the Oslo Accords (1993) and Iran nuclear deal (JCPOA)?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Analyze how external military intervention, state fragility, and grassroots protest reshaped the Middle East between 1990 and the present. Using evidence from UN resolutions, civilian and protestor accounts, and regional maps, evaluate why some movements toppled dictators while others fractured into protracted sectarian and humanitarian crises.'
      }),
      [
        S(
          'Post-Cold War Conflicts, 9/11 & the War on Terror',
          [
            'The post-Cold War Middle East opened with Iraq’s invasion of Kuwait under Saddam Hussein, prompting the U.S.-led Persian Gulf War (1990–91), and with brief diplomatic optimism in the 1993 Oslo Accords (1993) aimed at an Israeli–Palestinian two-state solution.',
            'On September 11, 2001, Al-Qaeda—led by Osama bin Laden—executed the 9/11 attacks, triggering the U.S.-led War on Terror, the Afghanistan War to oust the Taliban, and intense domestic post-9/11 civil liberties vs. security debates.',
            'In 2003, coalition forces launched the Iraq War (2003) following a contentious WMDs debate; while Saddam Hussein was toppled, dismantling the Iraqi state unleashed prolonged state-building challenges in Iraq & Afghanistan and violent competition among Sunni, Shia & Kurdish factions.',
            'Regional instability and Syria’s civil war later enabled the rise of ISIS, while the broader Iran–Saudi regional rivalry fueled proxy conflicts and nuclear diplomacy centered on the Iran nuclear deal (JCPOA) alongside diverse currents of political Islam / Islamism.'
          ],
          [
            ['Persian Gulf War (1990–91)', 'U.S.-led UN coalition military campaign (Operation Desert Storm) that expelled Iraqi forces from Kuwait after Saddam Hussein’s August 1990 invasion.'],
            ['Saddam Hussein', 'Authoritarian president of Iraq (1979–2003) whose invasions of Iran and Kuwait and brutal domestic rule ended with his overthrow in 2003.'],
            ['9/11 attacks', 'Coordinated September 11, 2001 terrorist hijackings by Al-Qaeda striking New York’s World Trade Center and the Pentagon, killing nearly 3,000 people.'],
            ['Al-Qaeda', 'Transnational militant Islamist network founded by Osama bin Laden that targeted Western and allied Middle Eastern governments.'],
            ['Osama bin Laden', 'Saudi-born founder and leader of Al-Qaeda who orchestrated the 9/11 attacks and was killed by U.S. special forces in Pakistan in 2011.'],
            ['War on Terror', 'Global military, intelligence, and legal campaign launched by the United States and allies after 9/11 to dismantle terrorist networks and regimes harboring them.'],
            ['Afghanistan War', '2001–2021 conflict beginning with the U.S.-led ouster of the Taliban for sheltering Al-Qaeda, evolving into a two-decade counterinsurgency ending in Taliban return.'],
            ['Taliban', 'Deobandi Islamist militant movement that ruled most of Afghanistan (1996–2001) under strict sharia law and regained power in August 2021.'],
            ['Iraq War (2003)', 'U.S.- and UK-led invasion of Iraq that overthrew Saddam Hussein, followed by insurgency, sectarian civil strife, and prolonged foreign occupation.'],
            ['coalition forces', 'Multinational military alliances assembled for the 1991 Gulf War, the 2001 Afghanistan intervention, and the 2003 Iraq invasion.'],
            ['Kuwait', 'Oil-rich Persian Gulf emirate invaded and briefly annexed by Iraq in 1990 before being liberated by coalition forces in 1991.'],
            ['WMDs debate', 'Controversy over inaccurate 2002–2003 intelligence claims that Iraq possessed active weapons of mass destruction, used to justify the 2003 invasion.'],
            ['Sunni, Shia & Kurdish factions', 'Major religious and ethnic communities in Iraq and neighboring states whose competing claims to power and autonomy shaped post-2003 politics.'],
            ['ISIS', 'Islamic State of Iraq and Syria, an extremist militant group that seized large territories across Iraq and Syria in 2014 before losing its territorial caliphate by 2019.'],
            ['Oslo Accords (1993)', 'Interim agreements between Israel and the Palestine Liberation Organization (PLO) establishing limited Palestinian self-governance in parts of the West Bank and Gaza.'],
            ['two-state solution', 'Diplomatic framework proposing an independent State of Palestine alongside the State of Israel to resolve the Israeli–Palestinian conflict.'],
            ['political Islam / Islamism', 'Diverse spectrum of modern political movements—ranging from peaceful electoral parties to militant groups—seeking to align governance with Islamic principles.'],
            ['post-9/11 civil liberties vs. security debates', 'Controversies in democracies over mass surveillance, indefinite detention, and airport security versus constitutional privacy and due process.'],
            ['state-building challenges in Iraq & Afghanistan', 'Structural difficulties in establishing legitimate, corruption-free institutions, national armies, and economic stability under foreign occupation.'],
            ['Iran–Saudi regional rivalry', 'Geopolitical and sectarian cold war between Shia-majority Iran and Sunni-majority Saudi Arabia played out through allies in Iraq, Syria, Lebanon, and Yemen.'],
            ['Iran nuclear deal (JCPOA)', '2015 Joint Comprehensive Plan of Action in which Iran accepted strict limits on uranium enrichment in exchange for international sanctions relief, later strained by U.S. withdrawal in 2018.']
          ],
          ['hist-g10-u9-middle-east-map'],
          [
            P(
              'UN Security Council Resolution 1373 (September 28, 2001)',
              'International Legal Mandate (Comparing Viewpoints)',
              'Requires all UN member states to freeze terrorist financing, tighten border controls, and criminalize support for terrorism after 9/11. Examine how it expanded global counterterrorism authority.'
            ),
            P(
              'Middle Eastern Civilian Perspectives on the War on Terror (Baghdad & Kabul Oral Histories, 2003–2010)',
              'Civilian Testimony (Comparing Viewpoints)',
              'Iraqi and Afghan residents recount living between authoritarianism, insurgent bombings, and coalition checkpoints. Contrast their daily vulnerability with the security logic of Resolution 1373.'
            )
          ]
        ),
        S(
          'The Arab Spring & Regional Humanitarian Crises',
          [
            'Driven by a demographic youth bulge, unemployment, corruption, and police brutality, the Arab Spring (2011) erupted in Tunisia and spread rapidly to Egypt (Tahrir Square), Libya, Yemen, and Syria.',
            'Organizers combined grassroots neighborhood networks with social media protests and prominent gender & youth activism, forcing longtime rulers in Tunisia and Egypt from office—though only Tunisia sustained a fragile multi-year democratic transition.',
            'Elsewhere, authoritarian backlash and external powers reversed or militarized uprisings: Egypt returned to military-led rule, Yemen descended into a devastating war shaped by Iran’s regional role and Saudi-led intervention, and Syria’s crackdown ignited the Syrian Civil War.',
            'Prolonged sectarian conflict and state fragility in Syria and neighboring states displaced tens of millions of internally displaced persons (IDPs) and refugees, creating a global refugee crisis in Europe & the Middle East and sharpening debates over international intervention vs. non-intervention.'
          ],
          [
            ['Arab Spring (2011)', 'Wave of pro-democracy protests, strikes, and uprisings across North Africa and the Middle East beginning in December 2010–2011 demanding dignity, jobs, and political accountability.'],
            ['Tunisia', 'North African nation where street vendor Mohamed Bouazizi’s self-immolation sparked the Arab Spring, leading to President Ben Ali’s ouster and a fragile constitutional transition.'],
            ['Egypt (Tahrir Square)', 'Central Cairo plaza that served as the focal point for mass 2011 protests toppling Hosni Mubarak, followed by brief elections and a 2013 military takeover.'],
            ['Syrian Civil War', 'Multi-sided conflict beginning in 2011 after Bashar al-Assad’s regime violently suppressed protests, drawing in Russia, Iran, Turkey, the U.S., and militant factions.'],
            ['refugees', 'People forced to cross international borders to escape war, persecution, or violence, entitled to protection under international law.'],
            ['Yemen', 'Arabian Peninsula nation engulfed since 2014 in a catastrophic civil war pitting Houthi rebels against the internationally recognized government and a Saudi-led coalition.'],
            ['social media protests', 'Use of platforms like Facebook, Twitter, and YouTube by 2011 activists to coordinate demonstrations, bypass state media, and broadcast state abuses worldwide.'],
            ['authoritarian backlash', 'Coordinated crackdowns, emergency laws, counter-revolutions, and digital surveillance used by entrenched regimes to crush or reverse democratic uprisings.'],
            ['internally displaced persons (IDPs)', 'Civilians forced to flee their homes by conflict or disaster who remain within their own country’s borders rather than crossing into another state.'],
            ['sectarian conflict', 'Violence mobilized along religious or denominational identities—such as Sunni, Shia, Alawite, or Christian communities—often intensified by political elites.'],
            ['Iran\'s regional role', 'Tehran’s strategic network of regional partners and militias—including Hezbollah, Iraqi factions, and Yemen’s Houthis—extending Iranian influence across the Levant and Gulf.'],
            ['gender & youth activism', 'Central participation of young organizers and women’s rights advocates demanding equal citizenship, legal reform, and bodily safety during 2011 uprisings.'],
            ['demographic youth bulge', 'High proportion of young adults (ages 15–29) in Middle Eastern and North African populations facing scarce formal employment and blocked political voice.'],
            ['state fragility', 'Condition in which a government loses monopoly on force, territorial control, or capacity to deliver basic security, healthcare, and public services.'],
            ['international intervention vs. non-intervention', 'Policy dilemma over whether foreign powers should deploy airpower, sanctions, or troops to halt mass atrocities—or avoid entanglements that may deepen civil wars.'],
            ['global refugee crisis in Europe & the Middle East', 'Mass displacement of over 13 million Syrians and millions from Iraq, Afghanistan, and Yemen, straining host countries like Turkey, Lebanon, Jordan, and European asylum systems.']
          ],
          [],
          [
            P(
              'Cairo Protestor Account from Tahrir Square (January–February 2011)',
              'Eyewitness Diary (Comparing Viewpoints)',
              'Describes how young Egyptians, women, and labor activists overcame fear through solidarity and digital organizing to demand "bread, freedom, and social justice."'
            ),
            P(
              'UNHCR Report on Syrian Displacement & Host Communities (2015–2016)',
              'Humanitarian Assessment (Comparing Viewpoints)',
              'Documents the scale of refugees and internally displaced persons (IDPs) fleeing barrel bombs and siege warfare, highlighting funding shortfalls in Middle Eastern camps and European border closures.'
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
          'Trace how North Korea consolidated a three-generation hereditary dictatorship from Kim Il Sung to Kim Jong Il and Kim Jong Un through Juche (self-reliance) and a 21st-century cult of personality.',
          'Analyze how North Korea’s NPT withdrawal (2003), nuclear weapons tests, and international sanctions illustrate the tension between nuclear deterrence vs. diplomacy.',
          'Compare post-Cold War trajectories in Latin America: Cuba’s economic austerity (Cuba) and regional trade isolation versus the El Salvador Peace Accords (1992).',
          'Evaluate how Nicaragua under Daniel Ortega illustrates democratic backsliding, personalist vs. ideological authoritarianism, and the long-term Iran-Contra legacy in Nicaragua.',
          'Analyze how postcolonial border legacies and ethnic mobilization produced the Rwandan Genocide (1994) between Hutu & Tutsi and the multi-state Democratic Republic of the Congo (regional war).',
          'Explain how the Yugoslav Wars and the fall of Srebrenica exposed ethnic cleansing and UN peacekeeping limits, prompting the Responsibility to Protect (R2P) doctrine.',
          'Trace how conflict in Sudan and Darfur—driven by state-backed Janjaweed militias—culminated in the creation of South Sudan (2011) and indictments by the International Criminal Court (ICC).',
          'Balance post-Cold War conflicts against 1990s democratization—including multi-party elections (1990s Africa)—and compare truth commissions vs. tribunals as mechanisms of transitional justice.'
        ],
        timelineOrder: [
          '1991–1992: The Yugoslav Wars erupt as Yugoslavia fractures along ethnic lines; in Central America, the El Salvador Peace Accords (1992) end a 12-year civil war as multi-party elections (1990s Africa) expand across Sub-Saharan Africa.',
          '1994–1995: The Rwandan Genocide (1994) kills roughly 800,000 Tutsi and moderate Hutu in 100 days, followed in 1995 by the Srebrenica massacre in Bosnia—exposing severe UN peacekeeping limits.',
          '1998–2003: The Democratic Republic of the Congo (regional war) draws in neighboring African armies; in East Asia, North Korea announces its NPT withdrawal (2003) to pursue nuclear weapons.',
          '2003–2005: State-backed Janjaweed militias carry out mass atrocities in Darfur, Sudan; in response to Rwanda and Bosnia, UN member states endorse the Responsibility to Protect (R2P) principle (2005).',
          '2007–2011: Daniel Ortega returns to power in Nicaragua, initiating gradual democratic backsliding, while South Sudan (2011) votes overwhelmingly for independence from Sudan.',
          '2011–2015: Kim Jong Un inherits power in North Korea, accelerating missile and nuclear tests despite UN sanctions, while Cuba navigates economic austerity (Cuba) and cautious diplomatic openings.'
        ],
        visualAnalysis: [
          'Examine the Authoritarianism & Democracy Map (hist-g10-u9-authoritarian-democracy-map): Compare the global distribution of consolidated democracies, hybrid regimes experiencing democratic backsliding, and persistent single-party or hereditary dictatorships since 1991. Where did 1990s democratization take root, and where did authoritarianism endure?',
          'Analyze the Contemporary World Timeline (hist-g10-u9-contemporary-timeline): Plot the parallel trajectories of post-Cold War peace accords and democratization (El Salvador, South Africa, 1990s Africa) alongside ethnic cleansing and authoritarian consolidation (Rwanda, Bosnia, Darfur, North Korea). What conditions separated durable transitions from state collapse?'
        ],
        sourceAnalysis: [
          'Compare the IAEA / UN sanctions statement on North Korea’s nuclear program with Latin American commentary on democratic backsliding in Nicaragua: How do international institutions attempt to use sanctions and nonproliferation treaties against closed hereditary regimes, versus how domestic critics describe the erosion of courts, press freedom, and elections from within?',
          'Compare the UN reflection on Rwanda and Bosnia peacekeeping failures with a 2011 South Sudanese independence account: How does the UN self-critique explain why narrow mandates and great-power hesitation failed to stop genocide, while the South Sudanese account captures both the euphoria of self-determination and immediate fears of renewed conflict?'
        ],
        checkUnderstanding: [
          'Explain why North Korea’s hereditary dictatorship survived the collapse of the Soviet bloc, referencing Juche (self-reliance), cult of personality (21st century), nuclear weapons, and sanctions.',
          'Contrast the negotiated settlement of the El Salvador Peace Accords (1992) and 1990s multi-party elections (1990s Africa) with the mechanisms of democratic backsliding in Nicaragua under Daniel Ortega.',
          'Analyze how postcolonial border legacies, propaganda, and weak international mandates combined to produce the Rwandan Genocide (1994), Srebrenica, and Darfur.',
          'Evaluate the strengths and limits of Responsibility to Protect (R2P), the International Criminal Court (ICC), and truth commissions vs. tribunals in preventing or reckoning with mass atrocities.'
        ],
        discussion: [
          'Structured Debate 1 — Sanctions vs. Engagement: Do comprehensive economic sanctions deter nuclear proliferation and human rights abuses in states like North Korea and Cuba, or do they primarily hurt ordinary civilians while strengthening regime control?',
          'Structured Debate 2 — Truth Commissions vs. Tribunals: After genocide or civil war, is peace better served by restorative truth commissions that prioritize reconciliation, or by International Criminal Court (ICC) prosecutions that prioritize legal accountability?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare the expansion of multi-party democratization in the 1990s with the persistence of authoritarianism and ethnic conflict between 1991 and the present. Using evidence from UN peacekeeping assessments, sanctions statements, and global regime maps, analyze why some post-Cold War transitions stabilized while others ended in backsliding or mass violence.'
      }),
      [
        S(
          'Post-Cold War Dictatorships: East Asia & Latin America',
          [
            'Despite the collapse of Soviet communism, North Korea endured as the world’s only communist hereditary dictatorship, passing power from Kim Il Sung to Kim Jong Il and Kim Jong Un through state ideology of Juche (self-reliance) and an intense cult of personality (21st century).',
            'Following its NPT withdrawal (2003), Pyongyang developed nuclear weapons and ballistic missiles, triggering sweeping international sanctions and an ongoing strategic deadlock between nuclear deterrence vs. diplomacy.',
            'In Latin America, Cuba weathered the loss of Soviet subsidies through severe economic austerity (Cuba) and regional trade isolation while maintaining single-party rule.',
            'Elsewhere in the region, trajectories diverged sharply: the El Salvador Peace Accords (1992) ended brutal civil war and institutionalized electoral competition, whereas in Nicaragua—shaped by the Iran-Contra legacy in Nicaragua—Daniel Ortega returned to office in 2007 and dismantled checks and balances through steady democratic backsliding, blurring personalist vs. ideological authoritarianism.'
          ],
          [
            ['Kim Il Sung', 'Founder and "Eternal President" of North Korea (1948–1994) who established its single-party state, Juche ideology, and dynastic succession.'],
            ['Kim Jong Il', 'Son of Kim Il Sung who ruled North Korea (1994–2011) through the 1990s famine, "military-first" politics, and the country’s first nuclear test.'],
            ['Kim Jong Un', 'Third-generation supreme leader of North Korea (2011–present) who expanded intercontinental ballistic missiles and nuclear warhead capacity.'],
            ['North Korea', 'Democratic People’s Republic of Korea (DPRK), a totalitarian state on the northern Korean Peninsula isolated by sanctions and strict information controls.'],
            ['nuclear weapons', 'Fission and thermonuclear arms developed by North Korea to deter external regime-change threats despite global nonproliferation opposition.'],
            ['sanctions', 'Coordinated economic, trade, and financial restrictions imposed by the UN Security Council or individual powers to pressure regimes into changing behavior.'],
            ['Cuba', 'Caribbean island state ruled by the Communist Party since 1959 that survived the post-1991 "Special Period" through rationing, tourism, and limited private enterprise.'],
            ['Nicaragua', 'Central American republic that experienced the 1979 Sandinista Revolution, 1980s Contra war, 1990s electoral transition, and post-2007 authoritarian consolidation.'],
            ['Daniel Ortega', 'Former Sandinista revolutionary leader who returned as Nicaragua’s president in 2007 and consolidated power by jailing rivals and closing independent media.'],
            ['hereditary dictatorship', 'Authoritarian regime in which supreme political power passes within a single ruling family across generations.'],
            ['Juche (self-reliance)', 'Official North Korean state doctrine emphasizing political independence, economic autarky, and military self-defense.'],
            ['NPT withdrawal (2003)', 'North Korea’s formal exit from the Nuclear Non-Proliferation Treaty in January 2003, removing international safeguards on its plutonium facilities.'],
            ['democratic backsliding', 'Gradual, often legalistic erosion of democratic norms, judicial independence, press freedom, and fair elections by an elected government.'],
            ['economic austerity (Cuba)', 'Severe shortages of fuel, food, and consumer goods ("Special Period") in 1990s Cuba after Soviet oil and trade subsidies vanished.'],
            ['El Salvador Peace Accords (1992)', 'UN-brokered 1992 agreements ending El Salvador’s 12-year civil war, demobilizing guerrillas, reforming the military, and opening multi-party politics.'],
            ['nuclear deterrence vs. diplomacy', 'Strategic dilemma over whether North Korea’s arsenal can be rolled back through negotiated sanctions relief or only contained through military deterrence.'],
            ['cult of personality (21st century)', 'Modern state-managed glorification of a leader through monuments, digital surveillance, and mandatory media devotion.'],
            ['Iran-Contra legacy in Nicaragua', 'Long-term polarization, militarization, and institutional fragility left by U.S. covert funding of Contra rebels against the Sandinista government in the 1980s.'],
            ['regional trade isolation', 'Exclusion of states like North Korea or U.S.-embargoed Cuba from regional trade pacts, credit markets, and supply chains.'],
            ['personalist vs. ideological authoritarianism', 'Analytical distinction between regimes centered on a single ruler’s family or patronage network versus those structured around a formal party doctrine.']
          ],
          ['hist-g10-u9-authoritarian-democracy-map'],
          [
            P(
              'IAEA & UN Security Council Statement on North Korea’s Nuclear Program (2003–2006)',
              'Nonproliferation Briefing (Comparing Viewpoints)',
              'Condemns North Korea’s NPT withdrawal (2003) and nuclear testing as threats to international peace, justifying targeted sanctions to compel denuclearization.'
            ),
            P(
              'Latin American Commentary on Democratic Backsliding in Nicaragua (c. 2018–2021)',
              'Political Analysis (Comparing Viewpoints)',
              'Traces how Daniel Ortega used constitutional court rulings, election bans, and police crackdowns to hollow out multi-party democracy from within.'
            )
          ]
        ),
        S(
          'Sub-Saharan Africa, the Balkans & Democratic Transitions',
          [
            'The 1990s witnessed sweeping democratization—including multi-party elections (1990s Africa) from Ghana and South Africa to Kenya and Benin—demonstrating widespread popular demand for constitutional accountability.',
            'Yet postcolonial border legacies, resource competition, and ethnic mobilization also fueled catastrophic violence: in 1994, extremist leaders exploited Hutu & Tutsi divisions to orchestrate the Rwandan Genocide (1994), spilling over into the multi-state Democratic Republic of the Congo (regional war).',
            'Simultaneously, the breakup of Yugoslavia ignited the Yugoslav Wars, marked by systematic ethnic cleansing and the 1995 Srebrenica massacre, while in Sudan, regime-backed Janjaweed militias devastated Darfur before South Sudan (2011) won independence.',
            'Repeated UN peacekeeping limits in Rwanda and Bosnia spurred the Responsibility to Protect (R2P) doctrine, the permanent International Criminal Court (ICC), and ongoing debates over truth commissions vs. tribunals.'
          ],
          [
            ['Rwandan Genocide (1994)', '100-day mass slaughter of approximately 800,000 Tutsi and moderate Hutu civilians in Rwanda between April and July 1994 while international forces stood down.'],
            ['Sudan', 'Northeast African nation torn by decades of north–south civil war, the Darfur crisis, and ongoing military–paramilitary conflict.'],
            ['Darfur', 'Western region of Sudan where government forces and allied militias waged a scorched-earth campaign against non-Arab populations beginning in 2003.'],
            ['South Sudan (2011)', 'World’s newest internationally recognized nation, which seceded from Sudan in July 2011 following a peace agreement and independence referendum.'],
            ['Yugoslav Wars', 'Series of ethno-nationalist wars (1991–2001) accompanying the breakup of Yugoslavia across Slovenia, Croatia, Bosnia and Herzegovina, and Kosovo.'],
            ['ethnic cleansing', 'Deliberate expulsion, terrorization, or murder of an ethnic or religious group from a territory to create a homogeneous population.'],
            ['democratization', 'Transition from authoritarian or single-party rule toward competitive multi-party elections, independent courts, and protected civil rights.'],
            ['Hutu & Tutsi', 'Two major social-ethnic groups in Rwanda and Burundi whose precolonial distinctions were hardened into rigid racialized categories under Belgian colonial rule.'],
            ['Janjaweed', 'Arab-led paramilitary militias armed by Sudan’s government to attack villages and displace civilians in Darfur.'],
            ['UN peacekeeping limits', 'Structural constraints—including restrictive rules of engagement, troop shortages, and Security Council vetoes—that prevented UN forces from halting mass atrocities in 1994–1995.'],
            ['Srebrenica', 'UN-designated "safe area" in Bosnia where Bosnian Serb forces murdered more than 8,000 Bosniak men and boys in July 1995.'],
            ['International Criminal Court (ICC)', 'Permanent treaty-based court established in 2002 in The Hague to prosecute individuals for genocide, war crimes, and crimes against humanity.'],
            ['multi-party elections (1990s Africa)', 'Wave of constitutional reforms across more than 30 Sub-Saharan African states after 1989 ending single-party monopolies and military rule.'],
            ['postcolonial border legacies', 'Artificial boundaries drawn by European empires that split ethnic communities across states or grouped rival populations within fragile central governments.'],
            ['Democratic Republic of the Congo (regional war)', 'Devastating 1996–2003 conflicts ("Africa’s World War") drawing in Rwanda, Uganda, Angola, and Zimbabwe over security and mineral wealth.'],
            ['Responsibility to Protect (R2P)', '2005 UN principle affirming that when a state fails to protect its population from genocide or war crimes, the international community has a duty to act.'],
            ['truth commissions vs. tribunals', 'Two approaches to post-conflict justice: public truth-telling bodies seeking national reconciliation versus criminal courts seeking binding punishment.']
          ],
          ['hist-g10-u9-contemporary-timeline'],
          [
            P(
              'UN Independent Inquiry on Rwanda (1999) & Srebrenica Report Excerpts',
              'Institutional Self-Critique (Comparing Viewpoints)',
              'UN investigators acknowledge that political hesitation, inadequate mandates, and denial of early warnings enabled genocide in Rwanda and Bosnia despite peacekeeping presence.'
            ),
            P(
              'South Sudanese Independence Account (Juba, July 9, 2011)',
              'Primary Oral Account (Comparing Viewpoints)',
              'A citizen in Juba reflects on decades of war, the 98.8% referendum vote for South Sudan (2011), and the fragile hope of building an inclusive state from scratch.'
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
          'Explain how emerging infectious diseases & globalization turned regional outbreaks—including HIV/AIDS, Ebola, and the COVID-19 pandemic—into rapid global health emergencies.',
          'Assess the role of the World Health Organization (WHO) and vaccines in raising global life expectancy alongside stark medical inequality (wealthy vs. developing nations) and vaccine nationalism vs. COVAX.',
          'Compare how intergovernmental bodies like the International Criminal Court and the UN Sustainable Development Goals (SDGs) interact with non-governmental NGOs such as Amnesty International to advance human rights and protect refugees.',
          'Analyze how structural inequality (Global North vs. Global South) shapes access to medicines, debt relief, and pandemic recovery.',
          'Define the Anthropocene and explain how fossil fuels, greenhouse gases, carbon emissions, and deforestation drive anthropogenic climate change and rising sea levels.',
          'Compare the binding rich-nation targets of the Kyoto Protocol with the universal, nationally determined pledges of the Paris Agreement (2015).',
          'Evaluate the technological and policy pathways of renewable energy, the solar & wind transition, carbon pricing & net-zero pledges, and energy security—as well as the Green Revolution (environmental tradeoff).',
          'Synthesize how climate justice (developing vs. industrialized emitters) and climate migration connect sustainability debates to global equity.'
        ],
        timelineOrder: [
          '1997: Negotiators adopt the Kyoto Protocol, the first binding international treaty requiring industrialized nations to cut greenhouse gases.',
          '2000–2002: Global campaigns expand antiretroviral access against HIV/AIDS in Sub-Saharan Africa, while the Rome Statute enters into force to launch the International Criminal Court.',
          '2014–2015: West Africa battles a major Ebola outbreak as world leaders adopt both the UN Sustainable Development Goals (SDGs) and the Paris Agreement (2015) to limit global warming.',
          '2018–2020: Youth climate strikes and net-zero pledges accelerate the solar & wind transition, even as global carbon emissions hit record highs prior to 2020.',
          '2020–2022: The COVID-19 pandemic disrupts global travel and supply chains; rapid mRNA and viral-vector vaccines save millions of lives, while vaccine nationalism vs. COVAX exposes medical inequality.',
          '2023–Present: Record global temperatures, extreme weather, and rising sea levels intensify debates over climate migration, energy security, and loss-and-damage climate justice funding.'
        ],
        visualAnalysis: [
          'Examine the Global Climate & Emissions Chart (hist-g10-u9-climate-emissions-chart): Compare historical cumulative carbon emissions by industrialized nations with recent annual emissions growth in emerging economies. How does the chart inform debates over climate justice (developing vs. industrialized emitters) and the Paris Agreement (2015)?',
          'Analyze the Health & Digital Connectivity Chart (hist-g10-u9-health-digital-chart): Trace changes in global life expectancy and vaccination coverage since 1991 across regions. Where did public health gains converge, and where did HIV/AIDS, Ebola, and COVID-19 vaccine inequality reveal persistent gaps?'
        ],
        sourceAnalysis: [
          'Compare the World Health Organization (WHO) health equity briefing on COVID-19 vaccines with an Amnesty International human rights report: How does the WHO frame medical inequality (wealthy vs. developing nations) as both an ethical failure and an epidemiological risk, while Amnesty International frames vaccine hoarding and refugee detention as binding human rights violations?',
          'Compare an excerpt from the Paris Agreement (2015) with a developing-world climate justice perspective (e.g., from small island states or the Global South): How does the Paris Agreement balance universal participation with non-binding pledges, and why do vulnerable nations demand binding finance for adaptation and climate migration?'
        ],
        checkUnderstanding: [
          'Explain why globalization accelerated both positive health outcomes (rising global life expectancy, rapid vaccine sharing) and heightened vulnerability to emerging infectious diseases & globalization (HIV/AIDS, Ebola, COVID-19).',
          'Evaluate the roles and limits of NGOs (such as Amnesty International) and international courts (the International Criminal Court) in enforcing human rights when powerful states resist accountability.',
          'Compare the architecture of the Kyoto Protocol and the Paris Agreement (2015), explaining why the shift from top-down mandates to voluntary pledges reflected political compromises over energy security and economic growth.',
          'Analyze how climate justice (developing vs. industrialized emitters) reframes the transition to renewable energy, carbon pricing & net-zero pledges, and sustainability around historical responsibility for carbon emissions.'
        ],
        discussion: [
          'Structured Debate 1 — Global Health & Intellectual Property: During a global emergency like the COVID-19 pandemic or HIV/AIDS crisis, should international law waive pharmaceutical patents to speed generic production in the Global South, or would waiving patents undermine future vaccine innovation?',
          'Structured Debate 2 — Climate Justice & Growth: Should rapidly industrializing nations accept strict caps on fossil fuels to avert catastrophic warming, or do wealthy industrialized emitters owe binding financial and technological transfers first under climate justice?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Synthesize continuity and change in global governance, public health, and environmental interdependence from 1991 to the present. Using evidence from WHO briefings, human rights reports, and climate agreements, evaluate how structural inequality between the Global North and Global South shaped international responses to pandemics and climate change.'
      }),
      [
        S(
          'Global Health, Inequality & Human Rights',
          [
            'Accelerated air travel, urbanization, and ecological disruption linked emerging infectious diseases & globalization—producing global emergencies from the HIV/AIDS pandemic and West African Ebola outbreaks to the worldwide COVID-19 pandemic.',
            'Coordinated immunization campaigns, antibiotics, and primary care led by the World Health Organization (WHO) and partner agencies dramatically raised global life expectancy, yet sharp medical inequality (wealthy vs. developing nations) persisted.',
            'During COVID-19, record-speed vaccines underscored scientific cooperation, while vaccine nationalism vs. COVAX exposed structural inequality (Global North vs. Global South) in intellectual property, manufacturing, and distribution.',
            'To protect human rights and refugees, intergovernmental frameworks—such as the International Criminal Court and the UN Sustainable Development Goals (SDGs)—worked alongside independent NGOs like Amnesty International, though enforcement often collided with national sovereignty.'
          ],
          [
            ['World Health Organization (WHO)', 'Specialized United Nations agency founded in 1948 to coordinate international disease surveillance, emergency responses, and public health standards.'],
            ['HIV/AIDS', 'Viral pandemic identified in the early 1980s that devastated Sub-Saharan Africa and vulnerable communities worldwide before antiretroviral therapies transformed survival.'],
            ['COVID-19 pandemic', 'Global respiratory pandemic caused by SARS-CoV-2 beginning in late 2019, triggering lockdowns, millions of deaths, and severe economic disruption.'],
            ['vaccines', 'Biological preparations that train the immune system against specific pathogens, dramatically reducing mortality from polio, measles, and COVID-19.'],
            ['human rights', 'Universal civil, political, economic, and social entitlements affirmed by the 1948 Universal Declaration of Human Rights and subsequent treaties.'],
            ['NGOs', 'Non-governmental organizations—independent of state control—that deliver humanitarian aid, monitor abuses, and lobby governments.'],
            ['refugees', 'Displaced people fleeing persecution, armed conflict, or generalized violence across national borders who require international asylum and humanitarian protection.'],
            ['Ebola', 'Severe, often fatal viral hemorrhagic fever that caused major outbreaks in West Africa (2014–2016) and Central Africa, testing global rapid-response capacity.'],
            ['medical inequality (wealthy vs. developing nations)', 'Disparity in hospital infrastructure, diagnostic capacity, and affordable access to life-saving medicines between high-income and low-income countries.'],
            ['global life expectancy', 'Average number of years a newborn is expected to live, which rose worldwide after 1991 due to declining child mortality despite regional setbacks.'],
            ['International Criminal Court', 'Permanent international tribunal in The Hague empowered to try individuals for genocide, war crimes, and crimes against humanity when national courts fail to act.'],
            ['Amnesty International', 'Global human rights NGO founded in 1961 that documents political imprisonment, torture, censorship, and refugee abuses worldwide.'],
            ['emerging infectious diseases & globalization', 'Linkage between high-speed air travel, deforestation, and dense urban trade hubs that allows localized pathogens to spread globally within days.'],
            ['vaccine nationalism vs. COVAX', 'Tension between wealthy governments pre-purchasing surplus COVID-19 vaccine doses for domestic citizens versus the COVAX facility seeking equitable global distribution.'],
            ['structural inequality (Global North vs. Global South)', 'Enduring historical disparities in capital, debt burdens, technology, and institutional voting power separating wealthy industrialized nations from developing regions.'],
            ['UN Sustainable Development Goals (SDGs)', 'Seventeen interconnected 2015–2030 UN targets aimed at ending poverty, expanding healthcare and education, and protecting ecosystems worldwide.']
          ],
          [],
          [
            P(
              'World Health Organization (WHO), Health Equity & COVAX Briefing (2021)',
              'Public Health Briefing (Comparing Viewpoints)',
              'Argues that hoarding vaccines in wealthy nations prolongs the pandemic globally by enabling new variants, calling for technology sharing and equitable COVAX supply.'
            ),
            P(
              'Amnesty International, Annual Human Rights Report Excerpt (2021–2022)',
              'NGO Monitoring Report (Comparing Viewpoints)',
              'Documents how pandemic emergency powers, digital surveillance, and unequal vaccine access compounded existing human rights abuses against marginalized groups and refugees.'
            )
          ]
        ),
        S(
          'Climate Change, Energy & the Future',
          [
            'Industrialization, fossil fuels, and tropical deforestation have elevated atmospheric greenhouse gases and carbon emissions to levels defining the Anthropocene, driving accelerating climate change and rising sea levels.',
            'International climate diplomacy evolved from the binding industrialized-nation caps of the 1997 Kyoto Protocol to the universal Paris Agreement (2015), where nearly all nations submit voluntary pledges to limit warming.',
            'A rapid solar & wind transition has made renewable energy increasingly cost-competitive, supported in some jurisdictions by carbon pricing & net-zero pledges—yet nations continue to balance decarbonization against energy security and the Green Revolution (environmental tradeoff) of fertilizer runoff and groundwater depletion.',
            'Because industrialized countries generated most historical emissions while developing nations face acute droughts, floods, and climate migration, debates over climate justice (developing vs. industrialized emitters) sit at the center of 21st-century sustainability negotiations.'
          ],
          [
            ['climate change', 'Long-term shifts in global temperatures, precipitation, and weather extremes driven primarily since the Industrial Revolution by human greenhouse gas emissions.'],
            ['greenhouse gases', 'Atmospheric gases—including carbon dioxide, methane, and nitrous oxide—that trap outgoing infrared heat and warm Earth’s surface.'],
            ['carbon emissions', 'Release of carbon dioxide and related compounds into the atmosphere from burning coal, oil, natural gas, and clearing forests.'],
            ['fossil fuels', 'Non-renewable carbon-rich energy sources (coal, petroleum, natural gas) that powered modern industrialization and remain the primary source of global emissions.'],
            ['renewable energy', 'Energy harnessed from continuously replenished natural sources—including solar, wind, hydroelectric, and geothermal power—with minimal operational carbon emissions.'],
            ['Paris Agreement (2015)', 'Landmark UN climate accord committing 195+ parties to pursue efforts to limit global warming well below 2°C (aiming for 1.5°C) through nationally determined contributions.'],
            ['sustainability', 'Development approach meeting present human needs for energy, food, and livelihoods without degrading ecosystems or exhausting resources for future generations.'],
            ['Anthropocene', 'Proposed geological epoch marking the era in which human industrial, agricultural, and nuclear activity became the dominant force shaping Earth’s climate and biosphere.'],
            ['Kyoto Protocol', '1997 international treaty extending the UN climate framework by setting legally binding emission-reduction targets for industrialized countries only.'],
            ['deforestation', 'Large-scale clearing of tropical and temperate forests for timber, pasture, and agriculture, reducing carbon sinks and biodiversity.'],
            ['rising sea levels', 'Gradual rise in global ocean heights caused by thermal expansion of warming water and melting glaciers and ice sheets, threatening coastal cities and island nations.'],
            ['solar & wind transition', 'Rapid decline in the cost of photovoltaic panels and wind turbines, shifting new electricity generation away from coal and gas.'],
            ['Green Revolution (environmental tradeoff)', 'Mid-to-late 20th-century surge in crop yields through synthetic fertilizers and irrigation that averted famine while causing soil degradation, algal blooms, and aquifer depletion.'],
            ['climate justice (developing vs. industrialized emitters)', 'Principle holding that wealthy nations responsible for most historical emissions should finance adaptation, clean technology, and loss-and-damage relief for vulnerable developing states.'],
            ['carbon pricing & net-zero pledges', 'Market policies (carbon taxes or cap-and-trade) and national or corporate commitments to balance remaining emissions with carbon removal by mid-century.'],
            ['energy security', 'Reliable, affordable access to electricity and fuel supplies—a priority that often complicates rapid phase-outs of coal, oil, and natural gas.'],
            ['climate migration', 'Internal or cross-border movement of people displaced by sea-level rise, prolonged drought, crop failure, and extreme storms.']
          ],
          ['hist-g10-u9-climate-emissions-chart'],
          [
            P(
              'The Paris Agreement: Articles 2 & 4 (December 2015)',
              'Multilateral Treaty (Comparing Viewpoints)',
              'Establishes the 1.5°C–2°C warming threshold and requires all nations to submit progressively stronger climate plans while recognizing "common but differentiated responsibilities."'
            ),
            P(
              'Developing-World & Small Island States Climate Justice Statement (COP26/COP27 Excerpt)',
              'Global South Advocacy (Comparing Viewpoints)',
              'Argues that nations least responsible for historical carbon emissions already face existential rising sea levels and climate migration, demanding binding loss-and-damage financing.'
            )
          ]
        ),
        S(
          'The Dot-Com Boom & the Age of AI (~1995–Present)',
          [
            'In the late 1990s, venture capital poured into nascent web startups during the dot-com boom, inflating a speculative bubble whose dot-com bust (2000–2002) erased trillions in market value when hype outpaced early digital infrastructure—yet surviving firms built the e-commerce and search ecosystems of modern life.',
            'Unlike the fragmented startup landscape of the 1990s, today’s artificial intelligence (AI) and generative AI transformation is marked by intense market concentration among Big Tech conglomerates and an escalating U.S.–China tech rivalry over advanced semiconductors, export controls, and foundational models.',
            'Training and deploying frontier AI requires hyperscale data centers whose surging energy demand and water consumption link digital innovation directly to Section 25.2’s debates over carbon emissions, grid reliability, and the renewable energy transition.',
            'Balancing technological optimism against structural risk, economists weigh labor displacement vs. productivity—noting that while automation and AI can boost output and create new industries, they also demand large-scale reskilling, robust AI governance & ethics frameworks, and policies to close the Global North vs. Global South tech gap.'
          ],
          [
            ['dot-com boom', 'Late-1990s surge in venture investment, startup creation, and equity valuations driven by rapid commercialization of the internet.'],
            ['dot-com bust (2000–2002)', 'Sharp 2000–2002 market crash in which overvalued, unprofitable internet startups collapsed after expectations outstripped early broadband and revenue.'],
            ['e-commerce', 'Digital buying and selling of goods and services that survived the 2000–2002 crash to reorganize global retail, payments, and supply chains.'],
            ['Big Tech', 'Dominant transnational technology conglomerates—including Alphabet, Amazon, Apple, Meta, and Microsoft—controlling cloud platforms, digital ecosystems, and frontier AI.'],
            ['artificial intelligence (AI)', 'Computational systems capable of pattern recognition, prediction, natural-language processing, and autonomous decision-making across industry and governance.'],
            ['automation', 'Deployment of robotics, algorithms, and software to execute physical or cognitive workflows with minimal human intervention.'],
            ['data centers', 'Industrial-scale facilities housing networked servers, GPUs, and cooling systems that power cloud computing and AI model training.'],
            ['speculative bubble', 'Rapid rise in asset prices detached from underlying earnings, driven by investor euphoria before an abrupt market correction.'],
            ['venture capital', 'High-risk private equity funding supplied to early-stage startups in exchange for equity stakes and rapid scaling.'],
            ['generative AI', 'Class of AI models trained on massive datasets to generate original text, code, images, audio, and video.'],
            ['U.S.–China tech rivalry', 'Geopolitical and economic competition between Washington and Beijing over semiconductor manufacturing, export restrictions, 5G, and AI leadership.'],
            ['reskilling', 'Targeted retraining of workers whose occupations are altered or displaced by automation and AI tools.'],
            ['energy demand', 'Total electricity load required by economies—increasingly strained by hyperscale AI data centers alongside electrification.'],
            ['digital infrastructure', 'Foundational physical and network systems—fiber-optic cables, broadband, cloud servers, and semiconductor fabs—underlying the digital economy.'],
            ['market concentration', 'Degree to which a handful of dominant Big Tech firms control cloud compute, data, digital advertising, and AI model development.'],
            ['labor displacement vs. productivity', 'Central economic tension between AI-driven output gains and new industries versus job losses, wage polarization, and worker transition costs.'],
            ['AI governance & ethics', 'Regulatory, legal, and normative frameworks addressing algorithmic bias, misinformation, copyright, privacy, and safety in AI deployment.'],
            ['Global North vs. Global South tech gap', 'Structural divide in computing power, semiconductor access, local-language datasets, and AI talent between wealthy and developing nations.']
          ],
          ['hist-g10-u9-tech-waves-matrix'],
          [
            P(
              'Late-1990s Commentary on the "Information Superhighway" & Early E-Commerce (1998)',
              'Tech & Economic Essay (Comparing Viewpoints)',
              'Celebrates early e-commerce and the "information superhighway" as democratizing forces that lower barriers to entry and empower decentralized entrepreneurs.'
            ),
            P(
              'Contemporary Economic & Policy Analysis on AI, Labor & Energy Costs (2024)',
              'Policy & Economic Report (Comparing Viewpoints)',
              'Weighs generative AI’s productivity gains against Big Tech market concentration, labor displacement vs. productivity tradeoffs, and soaring data-center energy demand.'
            )
          ]
        )
      ]
    )
  ]
};
