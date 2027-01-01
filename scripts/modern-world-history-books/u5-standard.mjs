// u5-standard.mjs — Grade 10 Modern World History [Standard], Unit 5
// Imperialism, Resistance & Global Migration (~1800 – 1920s)
// 4 chapters (Ch. 9, Ch. 10, Ch. 11, Ch. 12), 8 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Imperialism, Resistance & Global Migration',
  summary:
    'How industrial powers expanded empires across Africa, South and Southeast Asia, East Asia, and Oceania in the 19th and early 20th centuries—triggering armed and political resistance from Ethiopia to Qing China and Meiji Japan—and how global labor migration created lasting diasporas and nativist backlash (~1800 – 1920s).',
  chapters: [
    C(
      'Scramble for Africa & African Resistance',
      'What drove European nations to partition Africa in the late 1800s, and how did African societies resist colonial rule?',
      R({
        vocabCheck: [
          'Explain how industrial demand for raw materials and new markets fueled European imperialism in Africa.',
          'Describe how Social Darwinism was used by European writers and politicians to justify overseas conquest.',
          'Explain the purpose and consequences of the Berlin Conference (1884–85) during the Scramble for Africa.',
          'Summarize how King Leopold II (Congo) exploited central Africa for rubber and ivory.',
          'Contrast Ethiopia’s victory under Menelik II at the Battle of Adwa (1896) with European victories in the Zulu Wars.',
          'Explain how competition over gold, diamonds, and territory led to the Boer War in southern Africa.'
        ],
        checkUnderstanding: [
          'Why were European powers able to conquer most of Africa in the late 19th century when earlier European presence had been limited mainly to coastal trading posts?',
          'How did the decisions made at the Berlin Conference ignore existing African political boundaries, languages, and ethnic groups?',
          'Why did Ethiopia succeed in preserving its independence in 1896 while most other African states fell under European colonial rule?'
        ],
        discussion: [
          'How did European justifications for empire—such as "civilizing" rhetoric—contradict the actual practices of colonial rule in places like the Congo Free State?'
        ]
      }),
      [
        S(
          'Motives & the Scramble for Africa',
          [
            'In the late 1800s, industrializing European nations pursued new imperialism to secure raw materials—such as rubber, copper, palm oil, and cotton—along with captive markets for factory goods and strategic naval ports.',
            'Advocates of empire promoted Social Darwinism, misapplying ideas of natural selection to human societies to claim that European nations had a right—or duty—to rule colonized peoples.',
            'During the Scramble for Africa (1880s–1914), European diplomats met at the Berlin Conference (1884–85)—with no African leaders invited—to set rules for claiming African territory, drawing borders that cut across existing kingdoms and communities.',
            'In central Africa, King Leopold II (Congo) turned the Congo Free State into a personal colony, forcing Congolese villagers to harvest rubber and ivory under brutal quotas that caused millions of deaths.'
          ],
          [
            [
              'imperialism',
              'A policy in which a stronger nation extends political, economic, or military control over weaker territories or peoples.'
            ],
            [
              'raw materials',
              'Unprocessed natural resources—such as rubber, cotton, palm oil, copper, and minerals—extracted from colonies to supply industrial factories.'
            ],
            [
              'Social Darwinism',
              'A 19th-century pseudoscientific belief that applied "survival of the fittest" to human societies and nations to justify racial hierarchy and imperial conquest.'
            ],
            [
              'Berlin Conference (1884–85)',
              'A meeting of European powers in Berlin that established rules for partitioning Africa into European colonies without any African representation.'
            ],
            [
              'Scramble for Africa',
              'The rapid invasion, partition, and colonization of nearly the entire African continent by European powers between roughly 1880 and 1914.'
            ],
            [
              'King Leopold II (Congo)',
              'The Belgian monarch who claimed the Congo Free State as his private territory and oversaw forced-labor rubber extraction marked by extreme violence.'
            ]
          ],
          ['hist-g10-u5-africa-scramble-map'],
          [
            P(
              'Rudyard Kipling, "The White Man’s Burden" (1899)',
              'Poem · Comparing Viewpoints',
              'Kipling portrays imperial rule as a noble, thankless duty carried out by Western powers to govern colonized peoples. What moral arguments does the poem use to defend empire?'
            ),
            P(
              'E. D. Morel & the Casement Report on the Congo Free State (1903–1904)',
              'Investigative Report · Comparing Viewpoints',
              'Investigators document forced rubber collection, hostage-taking, and mutilation inflicted on Congolese villagers under Leopold’s administration. How does this evidence directly contradict Kipling’s view of empire?'
            )
          ]
        ),
        S(
          "African Resistance & Ethiopia's Victory",
          [
            'African societies resisted European encroachment through diplomacy, religious movements, and armed defense, even when outgunned by European Maxim machine guns and steamships.',
            'In southern Africa, Zulu armies won a major early victory at Isandlwana during the Zulu Wars (1879) before British forces overwhelmed the Zulu Kingdom with superior firepower.',
            'Also in southern Africa, Britain fought Dutch-descended Afrikaner republics in the Boer War (1899–1902) over gold, diamonds, and regional control, resulting in British victory and the later creation of the Union of South Africa.',
            'In East Africa, Emperor Menelik II modernized his army with European-style rifles and artillery and united Ethiopian forces to defeat an invading Italian army at the Battle of Adwa (1896), preserving Ethiopia as an independent nation.'
          ],
          [
            [
              'Battle of Adwa (1896)',
              'A decisive battle in which Ethiopian forces defeated an invading Italian army, securing Ethiopia’s sovereignty against European colonization.'
            ],
            [
              'Menelik II',
              'The emperor of Ethiopia (r. 1889–1913) who modernized Ethiopia’s military and led the victory over Italy at the Battle of Adwa.'
            ],
            [
              'Ethiopia',
              'An East African empire that successfully defended its independence during the Scramble for Africa through diplomacy and military victory.'
            ],
            [
              'Zulu Wars',
              'The 1879 conflict in southern Africa between the Zulu Kingdom and the British Empire, ending in British annexation of Zululand.'
            ],
            [
              'Boer War',
              'A war (1899–1902) between Great Britain and Dutch-descended Boer (Afrikaner) republics over territory, gold, and diamond mines in southern Africa.'
            ]
          ],
          ['hist-g10-u5-political-cartoon'],
          [
            P(
              'Emperor Menelik II, Letter to European Powers (1891)',
              'Diplomatic Letter · Comparing Viewpoints',
              'Menelik II declares Ethiopia’s historic borders and warns European monarchs that he will defend his Christian kingdom against any partition. How does he assert Ethiopia’s equal status among nations?'
            ),
            P(
              'European Colonial Press Account of the Battle of Adwa (1896)',
              'Newspaper Dispatch · Comparing Viewpoints',
              'European reporters express shock that an African army defeated a modern European force and attempt to explain away the loss. What assumptions about African states appear in their reaction?'
            )
          ]
        )
      ]
    ),
    C(
      'South & Southeast Asia Under Imperial Rule',
      'How did British, Dutch, and French empires reshape economies and governance in South and Southeast Asia—and how did local leaders and populations respond?',
      R({
        vocabCheck: [
          'Explain how the British East India Company expanded its political and military control across India before 1857.',
          'Describe the causes and immediate outcomes of the Sepoy Rebellion (1857) and the shift to the British Raj.',
          'Explain how colonial emphasis on cash crops reshaped agriculture and food security in South and Southeast Asia.',
          'Describe the founding goals of the Indian National Congress in the late 19th century.',
          'Compare colonial rule in the Dutch East Indies and French Indochina with the American takeover of the Philippines.',
          'Explain how Siam (Thailand) preserved its independence while neighboring kingdoms were colonized, and why rubber & tin attracted imperial rivals.'
        ],
        checkUnderstanding: [
          'How did British rule in India change after the Sepoy Rebellion of 1857 ended the authority of the British East India Company?',
          'Why did colonial governments in South and Southeast Asia encourage plantation agriculture and export crops over local food production?',
          'What diplomatic and modernizing strategies enabled Siam (Thailand) to remain independent between British Burma and French Indochina?'
        ],
        discussion: [
          'Why did early nationalist movements—such as the Indian National Congress and Emilio Aguinaldo’s movement in the Philippines—emerge out of different experiences of colonial rule?'
        ]
      }),
      [
        S(
          'British Raj & the Sepoy Rebellion',
          [
            'From the 1750s to the 1850s, the British East India Company used private armies, alliances with local princes, and tax collection rights to dominate most of the Indian subcontinent.',
            'In 1857, Indian soldiers (sepoys) sparked the Sepoy Rebellion (1857) over greased rifle cartridges, pay, and British interference in local customs and landholdings; Britain crushed the uprising and dissolved Company rule.',
            'In 1858, the British government established the British Raj—direct Crown rule led by a viceroy—while expanding railways, telegraphs, and plantations that shifted Indian farmland toward cash crops such as cotton, indigo, tea, and opium.',
            'Educated Indians formed the Indian National Congress in 1885 to press for greater Indian representation in government and eventually self-rule.'
          ],
          [
            [
              'British East India Company',
              'A British joint-stock trading company that gained political and military control over much of India before 1858.'
            ],
            [
              'Sepoy Rebellion (1857)',
              'A widespread 1857 uprising by Indian soldiers and civilians against British East India Company rule, resulting in direct British Crown rule.'
            ],
            [
              'British Raj',
              'The period of direct British Crown governance over India from 1858 until independence in 1947.'
            ],
            [
              'cash crops',
              'Agricultural crops—such as cotton, tea, indigo, and rubber—grown primarily for export and profit rather than local food consumption.'
            ],
            [
              'Indian National Congress',
              'A political organization founded in 1885 by Indian reformers that became the leading movement for Indian self-rule.'
            ]
          ],
          ['hist-g10-u5-asia-pacific-map'],
          [
            P(
              '1857 Sepoy Rebellion Proclamation (Azamgarh Proclamation)',
              'Rebel Manifesto · Comparing Viewpoints',
              'Rebel leaders call on Hindu and Muslim merchants, landowners, and soldiers to unite against British rule, citing lost livelihoods and disrespect for local traditions. What grievances unite the rebels?'
            ),
            P(
              'British Parliamentary Report on Crown Rule in India (1858)',
              'Government Report · Comparing Viewpoints',
              'British officials argue that ending East India Company rule and placing India under the Crown will bring order, legal fairness, and modern infrastructure. How does Parliament justify continuing British control?'
            )
          ]
        ),
        S(
          "Southeast Asia & Siam's Independence",
          [
            'European powers sought Southeast Asia for spices, coffee, sugar, and industrial resources such as rubber & tin: the Dutch expanded plantation rule across the Dutch East Indies (modern Indonesia), while France conquered Vietnam, Laos, and Cambodia to form French Indochina.',
            'After the Spanish-American War of 1898, the United States annexed the Philippines from Spain and fought a brutal war against Filipino nationalists led by Emilio Aguinaldo who sought full independence.',
            'Between British-ruled Burma and French Indochina, King Mongkut and King Chulalongkorn of Siam (Thailand) modernized schools, laws, and railways while negotiating treaties that kept Siam independent as a neutral buffer state.'
          ],
          [
            [
              'Dutch East Indies',
              'The Dutch colonial empire in Southeast Asia (modern-day Indonesia), valued for spices, coffee, sugar, rubber, and oil.'
            ],
            [
              'French Indochina',
              'A federation of French colonies in mainland Southeast Asia comprising Vietnam, Laos, and Cambodia.'
            ],
            [
              'Siam (Thailand)',
              'The Southeast Asian kingdom that maintained its independence through domestic modernization and skilled diplomacy between Britain and France.'
            ],
            [
              'Philippines',
              'An archipelago colonized by Spain and annexed by the United States in 1898 after the Spanish-American War, sparking a Filipino war for independence.'
            ],
            [
              'rubber & tin',
              'Key industrial raw materials extracted from Southeast Asian plantations and mines to supply Western automobile, electrical, and canning industries.'
            ]
          ],
          [],
          [
            P(
              'Emilio Aguinaldo, Appeal for Philippine Independence (1899)',
              'Political Appeal · Comparing Viewpoints',
              'Filipino leader Emilio Aguinaldo argues that Filipinos have already defeated Spanish rule and deserve self-government under the same principles of liberty the United States claims to uphold. Why does he reject U.S. annexation?'
            ),
            P(
              'U.S. Senate Annexation Debate Excerpt (1899)',
              'Legislative Speech · Comparing Viewpoints',
              'Supporters of annexation argue that the Philippines are not ready for self-rule and that U.S. control will protect Pacific trade routes and bring stability. How do senators defend keeping the islands?'
            )
          ]
        )
      ]
    ),
    C(
      'East Asia, Meiji Japan & Oceania Resistance',
      'Why did Qing China suffer economic imperialism while Meiji Japan became an industrial empire—and how did Indigenous peoples in Oceania resist settler colonization?',
      R({
        vocabCheck: [
          'Explain how the Opium Wars and the Treaty of Nanjing opened Qing China to foreign economic influence.',
          'Define unequal treaties and extraterritoriality, and explain how they limited Chinese sovereignty.',
          'Compare the causes and goals of the Taiping Rebellion and the Boxer Rebellion in Qing China.',
          'Describe how Commodore Matthew Perry’s arrival prompted the Meiji Restoration (1868) in Japan.',
          'Explain how rapid modernization led to Japanese imperialism in East Asia by the early 1900s.',
          'Summarize how settler colonization in Australia & New Zealand affected Indigenous peoples, including Māori resistance.'
        ],
        checkUnderstanding: [
          'Why did the British sell opium in China, and how did losing the Opium Wars weaken the Qing dynasty?',
          'What political, economic, and military reforms enabled Meiji Japan to avoid the fate of Qing China?',
          'How did Indigenous resistance in New Zealand (such as Māori treaty debates and wars) differ from colonial conflicts in Asia?'
        ],
        discussion: [
          'Why did Japan respond to Western pressure by building its own industrial empire, whereas Qing China struggled with internal rebellions and foreign spheres of influence?'
        ]
      }),
      [
        S(
          'Qing China, Opium Wars & Rebellions',
          [
            'To reverse a silver trade deficit caused by British demand for Chinese tea and silk, British merchants smuggled Indian opium into China; when Qing officials banned the drug, Britain launched the Opium Wars (1839–1842, 1856–1860).',
            'China’s defeat in the first war forced the Qing government to sign the Treaty of Nanjing (1842), the first of many unequal treaties that ceded Hong Kong, opened treaty ports, capped Chinese tariffs, and granted foreigners extraterritoriality.',
            'Economic hardship and anger at Qing weakness fueled massive internal upheavals, including the Taiping Rebellion (1850–1864)—a devastating civil war that killed tens of millions—and the anti-foreign Boxer Rebellion (1899–1901), crushed by an eight-nation foreign coalition.'
          ],
          [
            [
              'Opium Wars',
              'Two mid-19th-century conflicts (1839–1842 and 1856–1860) between Britain and Qing China over the illegal British opium trade and foreign trade access.'
            ],
            [
              'Treaty of Nanjing',
              'The 1842 peace treaty ending the First Opium War, forcing China to cede Hong Kong, open five treaty ports, and pay a large indemnity.'
            ],
            [
              'unequal treaties',
              'Agreements imposed on East Asian states by Western powers (and later Japan) that granted one-sided trade, legal, and territorial privileges.'
            ],
            [
              'extraterritoriality',
              'A legal privilege allowing foreign citizens in a host country to be tried in their own nation’s courts rather than under local laws.'
            ],
            [
              'Taiping Rebellion',
              'A massive civil war in southern China (1850–1864) led by Hong Xiuquan against the Qing dynasty, resulting in at least 20 million deaths.'
            ],
            [
              'Boxer Rebellion',
              'An anti-foreign, anti-imperialist uprising in northern China (1899–1901) suppressed by an international coalition of eight foreign powers.'
            ]
          ],
          [],
          [
            P(
              'Lin Zexu, Letter to Queen Victoria (1839)',
              'Diplomatic Letter · Comparing Viewpoints',
              'Qing commissioner Lin Zexu appeals to Queen Victoria’s moral sense, asking why Britain profits from selling a poisonous drug in China that is banned inside Britain itself. What ethical argument does Lin make?'
            ),
            P(
              'Treaty of Nanjing Commercial Terms (1842)',
              'International Treaty · Comparing Viewpoints',
              'The treaty requires China to open coastal ports to British merchants, pay silver reparations, and accept fixed low tariffs. How do these terms prioritize British commercial interests over Qing authority?'
            )
          ]
        ),
        S(
          'Meiji Japan & Oceania Resistance',
          [
            'In 1853, U.S. naval commander Commodore Matthew Perry sailed steam-powered warships into Edo Bay, pressuring Japan to end centuries of restricted trade and sign unequal treaties.',
            'Reformers overthrew the Tokugawa shogunate in the Meiji Restoration (1868), centralizing power under the emperor and rapidly building railroads, factories, public schools, and a modern conscript army.',
            'Once industrialized, Japan pursued Japanese imperialism to secure coal, iron, and regional dominance—defeating China (1894–1895) and Russia (1904–1905) and annexing Taiwan and Korea.',
            'Meanwhile, in Oceania, British settler colonies expanded across Australia & New Zealand, displacing Aboriginal Australians and clashing with the Indigenous Māori, who negotiated the Treaty of Waitangi (1840) and fought the New Zealand Wars to defend their land.'
          ],
          [
            [
              'Commodore Matthew Perry',
              'The U.S. naval officer whose 1853 expedition forced Japan to open its ports to Western trade and diplomacy.'
            ],
            [
              'Meiji Restoration (1868)',
              'The 1868 political revolution in Japan that ended shogunate rule, restored imperial authority, and launched rapid state-led industrialization.'
            ],
            [
              'Japanese imperialism',
              'Japan’s late-19th- and early-20th-century expansion into Taiwan, Korea, and Manchuria to secure raw materials and strategic power.'
            ],
            [
              'Australia & New Zealand',
              'British settler colonies in Oceania whose expansion displaced Indigenous Aboriginal Australians and Māori communities.'
            ],
            [
              'Māori',
              'The Indigenous Polynesian people of New Zealand, who resisted British land seizures through diplomacy, the Treaty of Waitangi debates, and armed conflict.'
            ]
          ],
          [],
          [
            P(
              'The Meiji Charter Oath (1868)',
              'Imperial Proclamation · Comparing Viewpoints',
              'Japan’s new government pledges to end outdated customs, seek knowledge throughout the world, and strengthen imperial rule. How does the oath frame modernization as a path to national strength?'
            ),
            P(
              'Māori Perspective on the Treaty of Waitangi (1840s)',
              'Oral & Written Testimony · Comparing Viewpoints',
              'Māori chiefs emphasize that the Māori-language text promised them ongoing authority over their lands and villages, contrasting with British claims of total sovereignty. How do differing translations fuel resistance?'
            )
          ]
        )
      ]
    ),
    C(
      'Global Migration & Diasporas (~1750 – 1900)',
      'What pushed and pulled millions of people to migrate across oceans during the imperial era, and how did migration reshape labor, culture, and immigration laws?',
      R({
        vocabCheck: [
          'Distinguish between push factors and pull factors in 19th-century global migration.',
          'Explain how steamships and railways increased long-distance migration and created a global diaspora.',
          'Describe how imperial plantations relied on indentured labor after the abolition of the transatlantic slave trade.',
          'Explain how urbanization and industrial factory growth drew both domestic and international migrants to major cities.',
          'Describe how ethnic enclaves such as Chinatown helped migrants preserve culture and mutual aid networks.',
          'Compare how nativism shaped discriminatory laws like the Chinese Exclusion Act (1882) and the White Australia Policy.'
        ],
        checkUnderstanding: [
          'Why did demand for indentured laborers from India and China surge across Caribbean, Pacific, and African plantations in the 1800s?',
          'How did migrants and women within migrant communities build economic and social support systems in unfamiliar cities?',
          'Why did governments in the United States and Australia pass race-based exclusion laws despite relying on Asian migrant labor?'
        ],
        discussion: [
          'How did 19th-century migration connect empires and economies across continents while also sparking new legal barriers against specific groups?'
        ]
      }),
      [
        S(
          'Push/Pull Factors & Labor Migrations',
          [
            'Between 1750 and 1900, tens of millions undertook long-distance migration—driven by push factors such as famine, war, poverty, and population growth, and pull factors such as factory wages, farmland, and gold rushes—accelerated by cheaper steamships and railways.',
            'After Britain and other empires abolished enslaved African labor, colonial plantations turned to indentured labor, recruiting over a million Indian, Chinese, and Pacific Islander workers on multi-year contracts across the Caribbean, Southeast Asia, Fiji, and East Africa.',
            'Many migrants settled permanently overseas, forming global diaspora communities while others fueled rapid urbanization in industrial ports and cities.'
          ],
          [
            [
              'migration',
              'The movement of people from one region or country to another to live or work, temporarily or permanently.'
            ],
            [
              'push factors',
              'Negative conditions—such as famine, war, poverty, or political persecution—that drive people to leave their homeland.'
            ],
            [
              'pull factors',
              'Positive opportunities—such as jobs, higher wages, available land, or safety—that attract migrants to a new destination.'
            ],
            [
              'diaspora',
              'The scattering or settlement of people with shared cultural origins across multiple regions outside their ancestral homeland.'
            ],
            [
              'indentured labor',
              'A system in which workers signed multi-year contracts for transportation, food, and low wages, often under harsh plantation conditions.'
            ],
            [
              'urbanization',
              'The rapid growth of cities as rural residents and international migrants moved to industrial and port centers for work.'
            ]
          ],
          ['hist-g10-u5-migration-flows-map'],
          [
            P(
              'British Colonial Indentured Labor Contract (19th Century)',
              'Legal Contract · Comparing Viewpoints',
              'A standard plantation contract specifies five years of fieldwork, fixed rations, and penalties for leaving the estate. What rights do workers give up under these terms?'
            ),
            P(
              'Immigrant Letter Home to Family (Late 19th Century)',
              'Personal Letter · Comparing Viewpoints',
              'A migrant worker describes grueling hours, unfamiliar food, and homesickness alongside sending money home to support relatives. How does the letter reveal both the costs and hopes of migration?'
            )
          ]
        ),
        S(
          'Ethnic Enclaves, Women & Nativist Backlash',
          [
            'In destination cities, migrants formed supportive ethnic enclaves—such as Chinatown neighborhoods in San Francisco, Lima, and Melbourne—where shared languages, temples, mutual-aid societies, and family businesses helped newcomers survive, while migrant women often worked in textiles, domestic service, or family shops and sustained community life.',
            'Economic competition and racial prejudice fueled nativism among native-born workers and politicians, who accused Asian and other non-European migrants of driving down wages.',
            'Governments responded with sweeping legal restrictions, notably the U.S. Chinese Exclusion Act (1882)—which barred Chinese laborers from immigrating—and Australia’s White Australia Policy (1901), which used dictation tests to block non-European immigration.'
          ],
          [
            [
              'ethnic enclaves',
              'Neighborhoods where migrants from the same country or culture cluster together, preserving language, businesses, and mutual-aid networks.'
            ],
            [
              'Chinatown',
              'A prominent type of ethnic enclave established by Chinese immigrants in cities across North America, Southeast Asia, and Oceania.'
            ],
            [
              'nativism',
              'A political attitude favoring native-born inhabitants over immigrants, often accompanied by hostility toward minority cultures.'
            ],
            [
              'Chinese Exclusion Act (1882)',
              'A U.S. federal law that banned Chinese laborers from entering the country and barred Chinese immigrants from becoming naturalized citizens.'
            ],
            [
              'White Australia Policy',
              'A set of early-20th-century Australian laws designed to restrict non-European immigration and maintain a predominantly white population.'
            ]
          ],
          [],
          [
            P(
              'Chinese Merchant & Immigrant Petition Against Exclusion (1880s)',
              'Public Petition · Comparing Viewpoints',
              'Chinese merchants and community leaders protest that Chinese workers built western railroads and paid taxes, arguing that exclusion violates fairness and treaty promises. What contributions do they highlight?'
            ),
            P(
              '1880s Nativist Political Cartoon Caption',
              'Editorial Cartoon · Comparing Viewpoints',
              'A nativist cartoon portrays Chinese immigrants as a threat to white laborers’ wages and demands closed borders. How does the cartoon use fear and stereotypes to build support for exclusion laws?'
            )
          ]
        )
      ]
    )
  ]
};
