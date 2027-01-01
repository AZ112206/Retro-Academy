// u9-standard.mjs — Grade 10 Modern World History [Standard], Unit 9
// Globalization & the Contemporary World (1991 – Present)
// 4 chapters (Ch. 22, Ch. 23, Ch. 24, Ch. 25), 9 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: Globalization & the Contemporary World',
  summary:
    'How post-Cold War trade agreements, multinational supply chains, and digital technologies connected economies and fostered multidirectional cultural exchange alongside inequality; how conflicts in the Middle East, the War on Terror, and the Arab Spring reshaped global security and triggered humanitarian crises; how hereditary dictatorships, democratic backsliding, and ethnic conflicts persisted even as democratization expanded; and how global institutions, NGOs, and nations confronted pandemics, human rights challenges, and climate change (1991 – Present).',
  chapters: [
    C(
      'Global Trade, Technology & Culture (1991–Present)',
      'How did global trade networks, digital technology, and rising economies reshape daily life and culture after the Cold War—and who benefited most from globalization?',
      R({
        vocabCheck: [
          'Define globalization and explain how free trade agreements and the World Trade Organization (WTO) accelerated cross-border commerce after 1991.',
          'Explain how multinational corporations use outsourcing and global supply chains to lower production costs, and describe one benefit and one criticism of this model.',
          'Describe the purpose of the European Union (EU) as a regional economic and political bloc.',
          'Explain how the internet, smartphones, and e-commerce transformed daily communication, work, and retail.',
          'Compare how social media accelerates cultural diffusion while raising concerns about misinformation and privacy.',
          'Describe what global culture means today, using examples of multidirectional cultural exchange such as Bollywood, K-pop, anime, and the World Cup.'
        ],
        checkUnderstanding: [
          'Why did rising economies such as China and India experience rapid industrial and service-sector growth after 1991, and how did that shift affect workers in older industrial nations?',
          'How do pro-globalization economists and labor or environmental critics disagree about the impact of the WTO and free trade?',
          'In what ways does modern cultural diffusion flow in multiple directions rather than only from Western nations to the rest of the world?'
        ],
        discussion: [
          'Has economic and digital globalization done more to widen opportunities across the world or to deepen inequality between and within nations? Support your position with specific evidence.'
        ]
      }),
      [
        S(
          'Global Trade, Supply Chains & Rising Economies',
          [
            'After the Cold War ended in 1991, globalization accelerated as countries lowered tariffs through free trade agreements and joined the World Trade Organization (WTO), founded in 1995 to set and enforce global trade rules.',
            'Regional blocs deepened economic integration, led by the European Union (EU), which created a single market and a shared currency (the euro) for most member states while expanding into Central and Eastern Europe.',
            'Multinational corporations built complex international supply chains, relying on outsourcing—moving manufacturing, software development, and customer service to countries with lower wages or specialized hubs such as China and India.',
            'In the 21st century, China’s Belt and Road Initiative financed ports, railways, and energy corridors across Asia, Africa, and Europe, reshaping global trade routes alongside older bodies like the WTO and EU. At the same time, regional and Global South institutions—such as the African Union (2002) and the BRICS coalition—expanded multipolar diplomacy and gave developing nations a stronger voice in global trade.',
            'While global trade lifted hundreds of millions of people out of extreme poverty in rising economies, critics argued that unchecked free trade weakened labor protections, harmed the environment, and displaced manufacturing workers in older industrial regions.'
          ],
          [
            [
              'globalization',
              'The growing interconnectedness of the world’s economies, societies, technologies, and cultures through cross-border trade, investment, migration, and communication.'
            ],
            [
              'free trade',
              'International commerce conducted with reduced or eliminated tariffs, quotas, and government barriers between participating nations.'
            ],
            [
              'outsourcing',
              'The business practice of contracting work—such as manufacturing, IT support, or customer service—to outside suppliers, often in countries with lower labor costs.'
            ],
            [
              'multinational corporations',
              'Large companies that operate production facilities, offices, or retail networks across multiple countries.'
            ],
            [
              'World Trade Organization (WTO)',
              'The international body established in 1995 to regulate global trade rules, negotiate tariff reductions, and settle trade disputes among member nations.'
            ],
            [
              'European Union (EU)',
              'A political and economic union of European countries that maintains a single market for goods, services, capital, and people, with a shared currency used by many members.'
            ],
            [
              'supply chain',
              'The global network of suppliers, factories, shipping routes, and distributors involved in creating and delivering a product from raw materials to consumers.'
            ]
          ],
          ['hist-g10-u9-global-gdp-trade-chart'],
          [
            P(
              'WTO Ministerial Statement on Open Markets & Development (1990s)',
              'Economic Policy · Comparing Viewpoints',
              'WTO leaders argue that lowering trade barriers boosts efficiency, lowers consumer prices, and helps developing nations grow through exports. What evidence do proponents emphasize to defend free trade?'
            ),
            P(
              'Seattle WTO Protests: Labor & Environmental Coalition Broadside (1999)',
              'Protest Pamphlet · Comparing Viewpoints',
              'Union organizers and environmental activists in Seattle warn that global trade rules prioritize corporate profits over factory wages, worker safety, and environmental standards. How does their critique challenge the WTO argument?'
            )
          ]
        ),
        S(
          'The Digital Revolution & Globalized Culture',
          [
            'The rapid spread of the internet in the 1990s and smartphones in the late 2000s connected billions of people instantaneously, transforming how individuals access news, education, and entertainment.',
            'Digital platforms powered the rise of e-commerce—allowing consumers and small businesses to buy and sell goods globally online—and social media, which reshaped political organizing, public debate, and youth culture.',
            'Instant communication accelerated cultural diffusion, creating a shared global culture in which music, film, food, and sports cross borders daily: Indian Bollywood cinema, South Korean K-pop, Japanese anime, and the FIFA World Cup all command massive worldwide audiences.',
            'Despite this connectivity, a persistent digital divide left billions in lower-income and rural regions with slower, costlier, or censored internet access, limiting who could fully participate in the digital economy.'
          ],
          [
            [
              'internet',
              'The global network of interconnected computers and servers that enables instant data sharing, communication, and access to information worldwide.'
            ],
            [
              'smartphones',
              'Portable, internet-connected mobile devices combining computing power, cameras, and apps that became the primary gateway to digital life for billions of people.'
            ],
            [
              'social media',
              'Online platforms and apps that allow users to create, share, and interact around text, photos, and videos in real time.'
            ],
            [
              'e-commerce',
              'The buying and selling of goods and services over the internet, from global retail marketplaces to mobile payments.'
            ],
            [
              'cultural diffusion',
              'The spread of ideas, customs, art, foods, and technologies from one society to another through trade, migration, and media.'
            ],
            [
              'global culture',
              'Shared cultural trends, entertainment, consumer brands, and sporting events experienced simultaneously across many countries and regions.'
            ]
          ],
          ['hist-g10-u9-health-digital-chart'],
          [
            P(
              'Cultural Critics on Multidirectional Pop Culture: Bollywood, K-Pop & Anime (2010s)',
              'Cultural Essay · Comparing Viewpoints',
              'Media scholars highlight how Indian cinema, South Korean music groups, and Japanese animation attract global fanbases and reshape Western entertainment norms. How does this trend challenge older ideas of one-way cultural influence?'
            ),
            P(
              'International Telecommunication Union Commentary on the Digital Divide (2020s)',
              'Policy Report · Comparing Viewpoints',
              'Telecom analysts note that while urban hubs enjoy high-speed 5G and e-commerce, millions in rural and low-income communities still lack reliable internet access. Why does the digital divide matter for economic and educational equality?'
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
          'Explain the cause and outcome of the Persian Gulf War (1990–91) involving Iraq and Saddam Hussein.',
          'Describe the 9/11 attacks, the role of Al-Qaeda and Osama bin Laden, and how they triggered the U.S.-led War on Terror.',
          'Compare the origins and outcomes of the Afghanistan War (against the Taliban) and the Iraq War (2003).',
          'Define the Arab Spring (2011) and explain how social media protests helped spark uprisings in Tunisia and Egypt (Tahrir Square).',
          'Explain why the Syrian Civil War and the conflict in Yemen produced severe humanitarian crises and millions of refugees.',
          'Analyze how foreign military interventions and local political grievances interacted in the post-1991 Middle East.'
        ],
        checkUnderstanding: [
          'How did the 9/11 attacks shift U.S. and international security priorities from Cold War deterrence to counterterrorism and prolonged wars in Afghanistan and Iraq?',
          'Why did the Arab Spring lead to democratic reforms in Tunisia at first, while escalating into brutal civil wars in Syria and Yemen?',
          'What human and political challenges have mass refugee movements from the Syrian Civil War created for neighboring Middle Eastern countries and Europe?'
        ],
        discussion: [
          'Why did the hopes of the 2011 Arab Spring for accountable government and economic opportunity prove so difficult to sustain across most of the Middle East and North Africa?'
        ]
      }),
      [
        S(
          'Post-Cold War Conflicts, 9/11 & the War on Terror',
          [
            'In 1990, Iraqi dictator Saddam Hussein invaded neighboring Kuwait, prompting a U.S.-led United Nations coalition to expel Iraqi forces in the Persian Gulf War (1990–91) while leaving Hussein in power under strict sanctions.',
            'On September 11, 2001, the extremist network Al-Qaeda, led by Osama bin Laden, carried out the 9/11 attacks by hijacking passenger planes in the United States, killing nearly 3,000 people and prompting the U.S.-declared War on Terror.',
            'In October 2001, the United States and allied forces launched the Afghanistan War to topple the Taliban regime that sheltered Al-Qaeda; although the Taliban were ousted initially, a twenty-year insurgency ended with the Taliban returning to power in 2021.',
            'In 2003, the United States and a smaller coalition launched the Iraq War (2003), overthrowing Saddam Hussein on the disputed claim that Iraq possessed weapons of mass destruction—a conflict that sparked sectarian violence, destabilized the region, and cost hundreds of thousands of lives.'
          ],
          [
            [
              'Persian Gulf War (1990–91)',
              'The UN-authorized military campaign led by the United States to liberate Kuwait after Iraq’s invasion in August 1990.'
            ],
            [
              'Saddam Hussein',
              'The authoritarian president of Iraq (1979–2003) whose invasions of Iran and Kuwait and brutal rule led to international sanctions and his overthrow in 2003.'
            ],
            [
              '9/11 attacks',
              'The coordinated September 11, 2001 terrorist attacks by Al-Qaeda hijackers on the World Trade Center, the Pentagon, and Flight 93 in the United States.'
            ],
            [
              'Al-Qaeda',
              'A militant Islamist terrorist network founded in the late 1980s that carried out the 9/11 attacks and targeted Western and regional governments.'
            ],
            [
              'Osama bin Laden',
              'The founder and leader of Al-Qaeda who directed the 9/11 attacks and was killed by U.S. special forces in Pakistan in 2011.'
            ],
            [
              'War on Terror',
              'The global military, intelligence, and diplomatic campaign launched by the United States and allies after 9/11 to combat terrorist organizations and regimes backing them.'
            ],
            [
              'Afghanistan War',
              'The 2001–2021 conflict in which U.S. and allied forces overthrew the Taliban after 9/11 and fought a prolonged insurgency before withdrawing.'
            ],
            [
              'Taliban',
              'A hardline Islamist movement that ruled Afghanistan from 1996 to 2001, sheltered Al-Qaeda, and regained power in 2021.'
            ],
            [
              'Iraq War (2003)',
              'The 2003–2011 U.S.-led invasion and occupation of Iraq that deposed Saddam Hussein and triggered years of insurgency and sectarian conflict.'
            ]
          ],
          ['hist-g10-u9-middle-east-map'],
          [
            P(
              'UN Security Council Resolution 1368 & Global Solidarity Statements (September 2001)',
              'Diplomatic Resolution · Comparing Viewpoints',
              'Immediately after 9/11, the UN Security Council condemned the attacks as a threat to international peace and recognized the right of self-defense. How did international solidarity shape the opening phase of the War on Terror?'
            ),
            P(
              'Middle Eastern Civilian Voices on Sovereignty & Stability (2003–2006)',
              'Oral History · Comparing Viewpoints',
              'Residents of Baghdad and Amman express frustration with both authoritarian rule and foreign military occupation, fearing civil conflict and loss of national sovereignty. How do local civilian priorities differ from superpower security goals?'
            )
          ]
        ),
        S(
          'The Arab Spring & Regional Humanitarian Crises',
          [
            'Beginning in late 2010 and 2011, the Arab Spring (2011) swept across North Africa and the Middle East as citizens protested unemployment, corruption, and decades of authoritarian rule.',
            'Starting in Tunisia—where protests forced President Zine El Abidine Ben Ali to step down—demonstrators used social media protests to coordinate massive rallies, most famously in Egypt (Tahrir Square), where President Hosni Mubarak resigned after 18 days.',
            'While Tunisia achieved a fragile democratic transition for a time, military coups, economic strain, and counterrevolutions reversed gains in Egypt and elsewhere, showing the difficulty of building stable democratic institutions.',
            'In Syria and Yemen, peaceful protests met violent state crackdowns and foreign intervention, igniting the devastating Syrian Civil War and a prolonged war in Yemen that displaced millions of refugees and created some of the world’s worst humanitarian emergencies.'
          ],
          [
            [
              'Arab Spring (2011)',
              'A wave of pro-democracy protests, uprisings, and rebellions across North Africa and the Middle East beginning in late 2010 and 2011.'
            ],
            [
              'Tunisia',
              'The North African nation where the Arab Spring began in December 2010, toppling long-time ruler Ben Ali and briefly establishing a multi-party democracy.'
            ],
            [
              'Egypt (Tahrir Square)',
              'The central Cairo plaza that became the iconic gathering site of mass 2011 protests demanding the resignation of President Hosni Mubarak.'
            ],
            [
              'Syrian Civil War',
              'The brutal multi-sided conflict beginning in 2011 after Bashar al-Assad’s government violently suppressed protests, drawing in regional and global powers.'
            ],
            [
              'refugees',
              'People forced to flee their home countries due to war, persecution, or violence and seek safety across international borders.'
            ],
            [
              'Yemen',
              'The Arabian Peninsula nation plunged into civil war and severe famine after 2014 as Houthi rebels, government forces, and regional coalitions fought for control.'
            ],
            [
              'social media protests',
              'Political demonstrations organized, documented, and amplified through platforms such as Facebook, Twitter, and YouTube to bypass state-controlled media.'
            ]
          ],
          [],
          [
            P(
              'Eyewitness Accounts from Tunis & Tahrir Square (January–February 2011)',
              'Protestor Diaries · Comparing Viewpoints',
              'Young demonstrators in Tunisia and Egypt describe using smartphones to share rally times and demand "bread, freedom, and social justice." What unified protesters across different social classes during those first weeks?'
            ),
            P(
              'UNHCR Report on Syrian Displacement & Host Communities (2015)',
              'Humanitarian Report · Comparing Viewpoints',
              'The UN refugee agency documents millions of Syrians fleeing to Jordan, Lebanon, Turkey, and Europe, straining schools, hospitals, and aid budgets. What responsibilities do neighboring states and wealthier nations share in a refugee crisis?'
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
          'Trace the hereditary leadership of North Korea from Kim Il Sung to Kim Jong Il and Kim Jong Un, and explain how nuclear weapons and international sanctions shape the regime’s survival.',
          'Explain how Cuba maintained one-party communist rule after the Soviet collapse and how Nicaragua experienced democratic backsliding under Daniel Ortega.',
          'Define ethnic cleansing and explain how it occurred during the Yugoslav Wars in the 1990s.',
          'Describe the causes and global failure to prevent the Rwandan Genocide (1994).',
          'Explain the conflict in Sudan’s Darfur region and how decades of civil war led to the independence of South Sudan (2011).',
          'Define democratization and give examples of regions where multi-party elections expanded in the 1990s alongside places where authoritarianism persisted.'
        ],
        checkUnderstanding: [
          'How did isolated regimes like North Korea and Cuba survive the loss of Soviet economic subsidies after 1991?',
          'Why did the breakup of Yugoslavia and ethnic divisions in Rwanda lead to mass atrocities despite the end of Cold War superpower rivalry?',
          'What factors help explain why some countries consolidated multi-party democracy after 1991 while others experienced democratic backsliding?'
        ],
        discussion: [
          'After witnessing the Rwandan Genocide and the Yugoslav Wars in the 1990s, when—if ever—should the international community intervene militarily to stop mass atrocities inside a sovereign nation?'
        ]
      }),
      [
        S(
          'Post-Cold War Dictatorships: East Asia & Latin America',
          [
            'Even after the Soviet Union dissolved in 1991, several authoritarian states endured by tightening political control and adapting their economies; in East Asia, North Korea remained a hereditary dictatorship ruled successively by founder Kim Il Sung, his son Kim Jong Il, and grandson Kim Jong Un.',
            'Facing severe economic hardship and famine in the 1990s, North Korea prioritized building nuclear weapons and ballistic missiles to deter foreign intervention, triggering strict international sanctions that further isolated its economy.',
            'In the Caribbean, Cuba survived the loss of Soviet aid by expanding tourism and modest private enterprise while preserving one-party communist rule and strict limits on political opposition.',
            'In Central America, Nicaragua transitioned to multi-party elections in 1990, yet former Sandinista leader Daniel Ortega returned to the presidency in 2007 and dismantled judicial independence, press freedom, and opposition parties in a stark example of democratic backsliding.'
          ],
          [
            [
              'Kim Il Sung',
              'The founder and first supreme leader of communist North Korea (1948–1994), who established a personality cult and hereditary state.'
            ],
            [
              'Kim Jong Il',
              'The son of Kim Il Sung who ruled North Korea from 1994 to 2011, prioritizing the military and nuclear program during severe economic crisis.'
            ],
            [
              'Kim Jong Un',
              'The third-generation leader of North Korea (since 2011) who accelerated nuclear weapons and long-range missile testing.'
            ],
            [
              'North Korea',
              'The isolated East Asian state officially called the Democratic People’s Republic of Korea, governed since 1948 as a totalitarian hereditary dictatorship.'
            ],
            [
              'nuclear weapons',
              'Explosive devices deriving destructive power from nuclear fission or fusion, pursued by North Korea as a deterrent despite global opposition.'
            ],
            [
              'sanctions',
              'Economic or diplomatic penalties—such as trade bans and asset freezes—imposed by countries or the UN to pressure a government to change its behavior.'
            ],
            [
              'Cuba',
              'The Caribbean island nation governed by a one-party communist system since 1959 that adapted economically after losing Soviet subsidies in 1991.'
            ],
            [
              'Nicaragua',
              'A Central American nation that held competitive elections in 1990 after a decade of Sandinista rule and civil war, before sliding back into authoritarianism.'
            ],
            [
              'Daniel Ortega',
              'Nicaraguan revolutionary leader and president (1985–1990; 2007–present) who consolidated personal control by jailing rivals and silencing independent media.'
            ]
          ],
          ['hist-g10-u9-authoritarian-democracy-map'],
          [
            P(
              'IAEA & UN Security Council Statements on North Korean Nuclear Tests (2006–2017)',
              'International Statement · Comparing Viewpoints',
              'Nuclear inspectors and UN diplomats condemn North Korea’s weapons tests as violations of international law and impose tighter sanctions, while Pyongyang insists nuclear weapons are essential for regime survival. How do security fears drive this stalemate?'
            ),
            P(
              'Latin American Journalists on Democratic Backsliding in Nicaragua (2018–2021)',
              'Regional Commentary · Comparing Viewpoints',
              'Exiled Nicaraguan reporters describe how elections can be hollowed out when courts, police, and electoral boards are controlled by one leader. What distinguishes a genuine democracy from a state that merely holds elections?'
            )
          ]
        ),
        S(
          'Sub-Saharan Africa, the Balkans & Democratic Transitions',
          [
            'The 1990s brought a major wave of democratization across Eastern Europe, Latin America, and parts of Africa—including South Africa’s first multiracial democratic election in 1994—as millions gained voting rights and multi-party competition.',
            'Yet the decade also witnessed horrific ethnic conflicts: during the Rwandan Genocide (1994), Hutu extremists murdered roughly 800,000 Tutsis and moderate Hutus in 100 days while UN peacekeepers lacked the mandate and troops to stop the slaughter.',
            'In Southeastern Europe, the collapse of Yugoslavia ignited the Yugoslav Wars (1991–2001), marked by ethnic cleansing—the forced removal or murder of rival ethnic groups in Bosnia and Kosovo—before international intervention and war-crimes tribunals helped restore peace.',
            'In Northeast Africa, Sudan’s long civil wars and state-backed violence in the western region of Darfur displaced millions; in 2011, southern voters chose independence to create South Sudan (2011), though the new nation soon faced its own internal conflicts.'
          ],
          [
            [
              'Rwandan Genocide (1994)',
              'The 100-day mass murder of approximately 800,000 Tutsis and moderate Hutus by extremist militias and government forces in Rwanda in 1994.'
            ],
            [
              'Sudan',
              'A large Northeast African nation wracked by decades of north-south civil war, military coups, and regional atrocities after independence.'
            ],
            [
              'Darfur',
              'A western region of Sudan where government forces and allied militias carried out mass killings and displacement of non-Arab civilians starting in 2003.'
            ],
            [
              'South Sudan (2011)',
              'The world’s newest internationally recognized nation, gaining independence from Sudan in 2011 following a referendum after decades of civil war.'
            ],
            [
              'Yugoslav Wars',
              'A series of ethnic and nationalist wars (1991–2001) fought during the violent breakup of Yugoslavia into independent Balkan states.'
            ],
            [
              'ethnic cleansing',
              'The systematic forced removal, intimidation, or murder of an ethnic or religious group from a territory to make it ethnically homogeneous.'
            ],
            [
              'democratization',
              'The transition of a country from authoritarian or one-party rule toward competitive multi-party elections, rule of law, and civil liberties.'
            ]
          ],
          [],
          [
            P(
              'UN Secretary-General Kofi Annan on Peacekeeping Failures in Rwanda & Bosnia (1999)',
              'UN Reflection · Comparing Viewpoints',
              'Annan acknowledges that the international community failed to act decisively when warning signs of genocide appeared in Rwanda and Srebrenica. What political obstacles prevented UN member states from intervening sooner?'
            ),
            P(
              'Juba Independence Day Celebrations: South Sudanese Voices (July 2011)',
              'News Dispatch · Comparing Viewpoints',
              'Crowds in Juba celebrate raising South Sudan’s flag after decades of war, expressing hope for schools, peace, and self-rule. Why did winning formal independence prove only the first step toward lasting stability?'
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
          'Describe the role of the World Health Organization (WHO) during global health emergencies such as the HIV/AIDS epidemic and the COVID-19 pandemic.',
          'Explain why access to vaccines and medical treatments highlighted global inequality during both HIV/AIDS and COVID-19.',
          'Define human rights and explain how NGOs work to protect refugees and hold governments accountable.',
          'Explain how burning fossil fuels releases greenhouse gases and increases carbon emissions that drive climate change.',
          'Compare renewable energy sources with fossil fuels and explain the goal of sustainability.',
          'Describe the purpose of the Paris Agreement (2015) and why countries disagree over how to share the costs of cutting emissions.'
        ],
        checkUnderstanding: [
          'How did international cooperation speed up the development of COVID-19 vaccines, and why did unequal distribution remain a major global challenge?',
          'In what ways do NGOs complement or pressure national governments and the UN on human rights and refugee protection?',
          'Why do developing and island nations often argue for "climate justice" when negotiating carbon-emission targets with wealthy industrialized countries?'
        ],
        discussion: [
          'What is the fairest way to balance rapid economic growth in developing nations with the urgent global need to cut carbon emissions and limit climate change?'
        ]
      }),
      [
        S(
          'Global Health, Inequality & Human Rights',
          [
            'Global travel and trade accelerated the spread of infectious diseases, making the World Health Organization (WHO) central to coordinating disease surveillance, emergency guidelines, and vaccination campaigns.',
            'The HIV/AIDS epidemic devastated sub-Saharan Africa and communities worldwide in the 1990s and 2000s until international funding and generic antiretroviral drugs made life-saving treatment widely affordable.',
            'In 2020, the COVID-19 pandemic disrupted global supply chains, closed schools, and caused millions of deaths; scientists developed effective vaccines in record time, yet wealthier nations secured doses far earlier than many low-income countries.',
            'Alongside UN agencies, independent NGOs (non-governmental organizations) such as Amnesty International, Doctors Without Borders, and Human Rights Watch monitored abuses, delivered medical aid, and advocated for the human rights of civilians and refugees worldwide.'
          ],
          [
            [
              'World Health Organization (WHO)',
              'The specialized United Nations agency founded in 1948 that coordinates international public health responses, disease tracking, and health standards.'
            ],
            [
              'HIV/AIDS',
              'A viral disease that attacks the immune system, causing a devastating global epidemic from the 1980s onward before wider access to antiretroviral therapy.'
            ],
            [
              'COVID-19 pandemic',
              'The global outbreak of a novel coronavirus beginning in late 2019 that caused millions of deaths, lockdowns, and major economic disruption.'
            ],
            [
              'vaccines',
              'Medical preparations that train the immune system to recognize and fight specific pathogens, preventing severe illness and slowing outbreaks.'
            ],
            [
              'human rights',
              'Basic freedoms and protections—such as life, liberty, free expression, and fair trial—believed to belong inherently to every person.'
            ],
            [
              'NGOs',
              'Non-governmental organizations: independent, nonprofit groups that operate outside government control to provide humanitarian aid, research, or advocacy.'
            ],
            [
              'refugees',
              'People forced to flee across international borders to escape war, persecution, or life-threatening disasters, entitled to protection under international law.'
            ]
          ],
          [],
          [
            P(
              'WHO Briefing on Global Vaccine Equity During COVID-19 (2021)',
              'Public Health Briefing · Comparing Viewpoints',
              'WHO officials warn that hoarding vaccines in wealthy nations prolongs the pandemic globally and leaves vulnerable populations unprotected. What practical and moral arguments support sharing vaccines worldwide?'
            ),
            P(
              'NGO Human Rights Report on Global Displacement & Asylum (2022)',
              'Human Rights Report · Comparing Viewpoints',
              'Human rights monitors document rising border pushbacks against refugees fleeing conflict and persecution, urging governments to uphold international asylum treaties. How do states balance border security with humanitarian obligations?'
            )
          ]
        ),
        S(
          'Climate Change, Energy & the Future',
          [
            'Burning coal, oil, and natural gas—known as fossil fuels—releases heat-trapping greenhouse gases into the atmosphere, raising carbon emissions and driving long-term climate change marked by rising temperatures, stronger storms, and melting glaciers.',
            'To slow warming, nearly every nation signed the Paris Agreement (2015), pledging voluntary national targets to limit global temperature rise well below 2°C and transition toward cleaner economies.',
            'Falling costs for renewable energy—especially solar, wind, and battery storage—accelerated the shift toward sustainability, enabling cities and countries to generate electricity without burning fossil fuels.',
            'However, sharp disagreements persisted over climate justice: developing nations and low-lying island states argued that historically high-emitting wealthy nations should finance green transitions and compensate vulnerable communities facing rising seas.'
          ],
          [
            [
              'climate change',
              'Long-term shifts in global temperatures and weather patterns driven primarily since the Industrial Revolution by human-caused greenhouse gas emissions.'
            ],
            [
              'greenhouse gases',
              'Atmospheric gases—such as carbon dioxide and methane—that trap outgoing heat from Earth’s surface and warm the planet.'
            ],
            [
              'carbon emissions',
              'The release of carbon dioxide and related gases into the atmosphere, largely from burning fossil fuels, industry, and deforestation.'
            ],
            [
              'fossil fuels',
              'Nonrenewable energy sources—coal, oil, and natural gas—formed from ancient organic matter and burned for electricity, heating, and transport.'
            ],
            [
              'renewable energy',
              'Energy generated from naturally replenishing sources such as sunlight, wind, water, and geothermal heat with minimal carbon emissions.'
            ],
            [
              'Paris Agreement (2015)',
              'The landmark international climate accord signed by nearly 200 nations committing to reduce greenhouse gas emissions and limit global warming.'
            ],
            [
              'sustainability',
              'Meeting present economic and human needs without depleting natural resources or harming ecosystems for future generations.'
            ]
          ],
          ['hist-g10-u9-climate-emissions-chart'],
          [
            P(
              'The Paris Agreement: Core Goals & National Commitments (2015)',
              'International Accord · Comparing Viewpoints',
              'The accord calls on every country to submit and strengthen emissions-reduction plans every five years while supporting adaptation in vulnerable regions. Why does the agreement rely on voluntary pledges rather than binding penalties?'
            ),
            P(
              'Alliance of Small Island States Statement on Climate Justice (2021)',
              'Diplomatic Statement · Comparing Viewpoints',
              'Leaders of low-lying Pacific and Caribbean islands warn that rising sea levels threaten their very survival despite their tiny share of global carbon emissions. Why do they demand financial compensation and faster cuts from major emitters?'
            )
          ]
        ),
        S(
          'The Dot-Com Boom & the Age of AI (~1995–Present)',
          [
            'In the late 1990s, excitement over the early internet sparked the dot-com boom, as investors poured money into new online startups before the dot-com bust (2000–2002) wiped out companies whose hype outpaced early digital infrastructure—even though survivors soon transformed daily life through e-commerce and search.',
            'Unlike the fragmented startup era of the 1990s, today’s artificial intelligence (AI) revolution is led by giant Big Tech platforms with massive computing power and is shaped by intense U.S.–China competition over advanced semiconductors and AI systems.',
            'Training and running AI models requires vast data centers that consume enormous amounts of electricity and water, directly connecting digital growth to the climate change and renewable energy challenges discussed in Section 25.2.',
            'AI and automation offer major productivity gains and new industries, yet they also raise concerns about worker displacement, the need for job reskilling, and a widening technology gap between wealthy and developing nations.'
          ],
          [
            [
              'dot-com boom',
              'The rapid late-1990s surge in investment, stock prices, and startup creation driven by excitement over the commercial internet.'
            ],
            [
              'dot-com bust (2000–2002)',
              'The sharp stock market crash between 2000 and 2002 when many unprofitable internet startups collapsed after investor expectations outpaced actual revenue.'
            ],
            [
              'e-commerce',
              'The buying and selling of goods and services over the internet, which survived the dot-com crash to transform global retail and logistics.'
            ],
            [
              'Big Tech',
              'The largest and most influential technology corporations—such as Alphabet, Amazon, Apple, Meta, and Microsoft—that dominate cloud computing, search, and AI.'
            ],
            [
              'artificial intelligence (AI)',
              'Computer systems capable of performing tasks that typically require human intelligence, such as recognizing patterns, translating languages, and generating text or images.'
            ],
            [
              'automation',
              'The use of machines, robotics, or software to perform tasks with minimal human intervention, reshaping both factory work and white-collar jobs.'
            ],
            [
              'data centers',
              'Large facilities packed with networked computer servers and cooling systems that store data, run cloud services, and power AI models.'
            ]
          ],
          ['hist-g10-u9-tech-waves-matrix'],
          [
            P(
              'Tech Optimist Commentary on the "Information Superhighway" & Early E-Commerce (1998)',
              'Magazine Essay · Comparing Viewpoints',
              'Late-1990s commentators celebrate the internet as a borderless marketplace that will empower small entrepreneurs and democratize information. What benefits of early digital growth do they highlight?'
            ),
            P(
              'Contemporary Economic & Policy Report on AI, Jobs & Energy Costs (2024)',
              'Policy Analysis · Comparing Viewpoints',
              'Economists and energy analysts weigh AI’s productivity promise against potential job disruption and soaring data-center electricity demand. How do their concerns complicate 1990s tech optimism?'
            )
          ]
        )
      ]
    )
  ]
};
