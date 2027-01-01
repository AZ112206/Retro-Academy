// u5-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 5
// Unit 5: Imperialism, Resistance & Global Migration (~1800 – 1920s)
// 4 chapters (Ch. 9–12), 8 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Imperialism, Resistance & Global Migration',
  summary:
    'An advanced seminar on the global age of New Imperialism (~1800–1920s): how industrial weaponry, medical breakthroughs, and Social Darwinist ideology fueled the Scramble for Africa and colonial extraction in South and Southeast Asia, how African, Asian, and Indigenous Oceanic societies mounted diplomatic and armed resistance, why Qing China and Latin America experienced economic imperialism while Meiji Japan industrialized as an empire, and how transoceanic labor migrations reshaped diasporas, gender roles, and racialized border laws.',
  chapters: [
    C(
      'Scramble for Africa & African Resistance',
      'What drove European nations to partition Africa in the late 1800s, and how did African societies resist colonial rule?',
      R({
        vocabCheck: [
          'Distinguish New Imperialism from early-modern maritime empires by explaining how industrial raw materials demand, the Maxim gun, quinine, and the Suez Canal enabled rapid interior conquest during the Scramble for Africa.',
          'Analyze how Social Darwinism and the rhetoric of a civilizing mission masked economic extraction and rationalized King Leopold II (Congo)’s brutal regime and the Congo Free State atrocities.',
          'Explain the geopolitical purpose and legal mechanics of the Berlin Conference (1884–85) and its Berlin Act provisions—including the principle of “effective occupation.”',
          'Contrast direct vs. indirect rule, protectorate arrangements, sphere of influence claims, and settler colonies in terms of sovereignty, indigenous intermediaries, and land dispossession.',
          'Explain how cash-crop monoculture and extractive infrastructure (ports, railways, telegraph lines) reoriented African economies toward European industrial cores rather than regional integration.',
          'Compare the state-building and military strategies of Shaka Zulu in southern Africa, Samory Touré in West Africa, Yaa Asantewaa (Asante), and the Mahdist War (Sudan).',
          'Analyze how Menelik II leveraged the Treaty of Wuchale dispute and diplomatic modernization to secure Ethiopia’s decisive victory at the Battle of Adwa (1896).',
          'Compare the South African rivalries among the Zulu Wars, Afrikaners, Cecil Rhodes, and the Boer War with colonial violence in German territories during the Maji Maji Rebellion and the Herero and Nama genocide.',
          'Trace how millennial and spiritual resistance such as the Xhosa Cattle-Killing and Maji Maji Rebellion, alongside early Pan-Africanism (early roots), laid intellectual and political foundations for anti-colonial solidarity.'
        ],
        timelineOrder: [
          '1818–1828 & 1856–1857: Shaka Zulu consolidates Zulu military power in southern Africa, while decades later the Xhosa Cattle-Killing devastates Xhosa society amid creeping British frontier expansion (causal link: Colonial land pressure destabilizes southern African polities).',
          '1869: The Suez Canal opens under French-Egyptian engineering and soon falls under British strategic control, turning Egypt and the Red Sea corridor into a vital imperial artery to India (causal link: Strategic waterways accelerate European competition for African territory).',
          '1884–1885: European diplomats convene at the Berlin Conference (1884–85) without African representation, drafting Berlin Act provisions that formalize the Scramble for Africa and recognize King Leopold II (Congo)’s personal claim (causal link: Diplomatic rules replace informal trade with formal partition).',
          '1896: Emperor Menelik II rejects Italy’s mistranslated Treaty of Wuchale, mobilizes modern firearms via diplomatic modernization, and defeats Italian forces at the Battle of Adwa (1896) (causal link: Sovereign military and diplomatic parity thwarts European conquest).',
          '1899–1902: British imperialists led by Cecil Rhodes clash with Afrikaners in the Boer War over gold and diamond fields, while Yaa Asantewaa (Asante) leads armed resistance against British annexation in West Africa.',
          '1904–1907: German colonial forces crush the Herero and Nama genocide in South-West Africa and the Maji Maji Rebellion in East Africa, demonstrating the extreme violence of settler colonies and extractive rule while inspiring Pan-Africanism (early roots).'
        ],
        visualAnalysis: [
          'Examine the Scramble for Africa Partition Map (hist-g10-u5-africa-scramble-map): Identify how European railway lines and colonial borders cut across existing ethnic, linguistic, and ecological zones while concentrating around coastal ports, the Suez Canal, and mineral belts. What does this spatial pattern reveal about extractive infrastructure versus African political geography?',
          'Analyze the Imperialism Political Cartoon (hist-g10-u5-political-cartoon): Inspect how the cartoonist uses scale, caricature, and geographic props (such as Cecil Rhodes straddling the continent or European powers carving territory) to critique or celebrate New Imperialism. What assumptions about race, power, and the “civilizing mission” does the visual rhetoric expose?'
        ],
        sourceAnalysis: [
          'Compare Rudyard Kipling’s “The White Man’s Burden” (1899) with E. D. Morel and Roger Casement’s Congo Report (1904): How does Kipling frame imperial rule as a noble, self-sacrificing duty over “captive peoples,” whereas Morel and Casement deploy eyewitness testimony, rubber quotas, and amputation statistics to indict King Leopold II (Congo)’s system of forced labor?',
          'Compare Emperor Menelik II’s 1891 Circular Letter to European Powers with a European press account of the Battle of Adwa (1896): How does Menelik assert Ethiopia’s ancient Christian sovereignty and territorial rights within international diplomacy, while European commentators struggle to reconcile an African military victory with Social Darwinism?'
        ],
        checkUnderstanding: [
          'Evaluate how industrial technology (the Maxim gun, steamships, railways) and medical advances (quinine) interacted with ideological justifications (Social Darwinism and the civilizing mission) to accelerate the Scramble for Africa after 1880.',
          'Compare the mechanisms of colonial governance and economic transformation across King Leopold II (Congo)’s Free State, British indirect rule, French direct rule, and southern African settler colonies.',
          'Analyze why Ethiopia under Menelik II succeeded in preserving independence at the Battle of Adwa (1896) whereas armed and spiritual resistance movements—including Samory Touré, the Mahdist War (Sudan), the Zulu Wars, and the Maji Maji Rebellion—were ultimately overwhelmed.',
          'Explain how the Boer War, the Herero and Nama genocide, and the Congo Free State atrocities exposed the contradictions between Europe’s humanitarian claims and the violent realities of New Imperialism.'
        ],
        discussion: [
          'Structured Debate 1 — Technology vs. Ideology in the Scramble: Did industrial technology (Maxim gun, quinine, steam transport) merely provide the means for conquest driven by capitalist raw materials hunger, or did Social Darwinism and nationalist rivalry at the Berlin Conference (1884–85) independently propel European powers into economically dubious territories?',
          'Structured Debate 2 — Diplomatic vs. Armed Resistance: Comparing Menelik II’s diplomatic modernization in Ethiopia with armed campaigns by Samory Touré, Yaa Asantewaa, and the Maji Maji fighters, what structural conditions (geography, centralized statehood, access to firearms, and inter-imperial rivalry) determined whether resistance could preserve sovereignty?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare diplomatic and armed forms of African resistance to European imperialism between 1880 and 1914. Using evidence from Menelik II’s 1891 letter, European press accounts of the Battle of Adwa (1896), and critiques of Congo Free State atrocities, evaluate how African leaders adapted military, diplomatic, and cultural strategies to confront New Imperialism and what continuities of sovereignty or dispossession emerged.'
      }),
      [
        S(
          'Motives & the Scramble for Africa',
          [
            'Driven by industrial demand for raw materials (rubber, palm oil, copper, gold, and cotton) and strategic competition over routes like the Suez Canal, European powers shifted from coastal trading posts to territorial conquest during New Imperialism.',
            'Advances in tropical medicine—especially quinine to treat malaria—combined with the rapid-fire Maxim gun, steamboats, and telegraph lines to overcome geographic and epidemiological barriers that had previously checked European penetration into Africa’s interior.',
            'Ideologues invoked Social Darwinism and a paternalistic civilizing mission to justify conquest, while diplomats at the Berlin Conference (1884–85) codified Berlin Act provisions requiring “effective occupation” to validate claims in the Scramble for Africa—accelerating partition without a single African representative present.',
            'Colonial administrations governed through varied structures—direct vs. indirect rule, formal protectorate treaties, informal sphere of influence zones, and land-hungry settler colonies—while building extractive infrastructure tailored to cash-crop monoculture and mineral export, most notoriously in King Leopold II (Congo)’s regime of Congo Free State atrocities.'
          ],
          [
            ['imperialism', 'Policy or practice by which a state extends its political, economic, or military control over foreign territories and peoples.'],
            ['raw materials', 'Unprocessed agricultural and mineral commodities—such as rubber, palm oil, cotton, copper, and diamonds—extracted from colonies to supply industrial factories.'],
            ['Social Darwinism', 'Pseudoscientific nineteenth-century ideology misapplying Charles Darwin’s theory of natural selection to claim that European nations were biologically superior and destined to rule others.'],
            ['Berlin Conference (1884–85)', 'Diplomatic summit hosted by Otto von Bismarck in which European powers and the United States established rules for partitioning Africa without African participation.'],
            ['Scramble for Africa', 'Rapid, competitive invasion, occupation, and colonization of nearly the entire African continent by European powers between c. 1880 and 1914.'],
            ['King Leopold II (Congo)', 'Belgian monarch who acquired the Congo Basin as his personal private domain (1885–1908), orchestrating brutal forced-labor rubber extraction.'],
            ['civilizing mission', 'Imperialist ideological claim that European colonization was a moral duty to bring Christianity, Western education, commerce, and order to colonized societies.'],
            ['direct vs. indirect rule', 'Contrast between French-style direct governance by European officials and British-style indirect rule operating through co-opted local chiefs and monarchs.'],
            ['protectorate', 'Territory whose local ruler retains nominal domestic authority under the military defense and foreign-policy control of an imperial power.'],
            ['sphere of influence', 'Region in which an external imperial power claims exclusive investment, trade, or resource privileges without formal annexation.'],
            ['Suez Canal', 'Artificial waterway opened in 1869 linking the Mediterranean and Red Seas across Egypt, slashing travel time between Europe and Asia and heightening British strategic interest.'],
            ['Maxim gun', 'Early recoil-operated machine gun capable of firing hundreds of rounds per minute, giving small European forces decisive firepower advantages over African armies.'],
            ['quinine', 'Alkaloid medicine extracted from cinchona bark that prevented and treated malaria, enabling European soldiers and administrators to survive in tropical Africa.'],
            ['New Imperialism', 'Late-nineteenth-century wave of aggressive industrial-era expansion (c. 1870–1914) characterized by rapid territorial annexation across Africa and Asia.'],
            ['settler colonies', 'Colonial territories—such as Algeria, South Africa, and Kenya—where large numbers of European migrants permanently settled and expropriated Indigenous farmland.'],
            ['Congo Free State atrocities', 'Systematic violence, hostage-taking, starvation, and hand-severing amputations inflicted on Congolese villagers to enforce rubber quotas under Leopold II, killing millions.'],
            ['Berlin Act provisions', 'Rules from the 1885 Berlin Conference requiring European powers to notify rivals and demonstrate “effective occupation” (treaties and administration) to claim African land.'],
            ['cash-crop monoculture', 'Colonial agricultural system forcing regions to specialize in a single export crop (such as cocoa, peanuts, cotton, or rubber) at the expense of local food security.'],
            ['extractive infrastructure', 'Railways, ports, and telegraphs built by colonial states strictly to move interior minerals and cash crops to coastal ships rather than connect African communities.']
          ],
          ['hist-g10-u5-africa-scramble-map'],
          [
            P(
              'Rudyard Kipling, “The White Man’s Burden” (1899)',
              'Imperialist Poem (Comparing Viewpoints)',
              'Kipling urges industrial powers to take up colonial rule as a thankless moral duty to govern “half-devil and half-child” peoples. Compare his paternalistic rhetoric with the documented realities of forced rubber labor.'
            ),
            P(
              'E. D. Morel & Roger Casement, Congo Reform Report (1904)',
              'Humanitarian Investigation (Comparing Viewpoints)',
              'Drawing on consular inspections and shipping ledgers, Casement and Morel expose forced hostage-taking, burned villages, and amputations in King Leopold II’s Congo Free State. Contrast this empirical indictment with Kipling’s civilizing ideal.'
            )
          ]
        ),
        S(
          'African Resistance & Ethiopia’s Victory',
          [
            'Long before the 1880s partition, African states and leaders reshaped regional power—such as Shaka Zulu’s military centralization in southern Africa—and mounted sustained armed opposition once European armies invaded, including the Zulu Wars, the Mahdist War (Sudan), Samory Touré’s Mandinka Empire in West Africa, and Yaa Asantewaa (Asante)’s 1900 defense of the Golden Stool.',
            'Ethiopia stood out as the singular African state to defeat a European invader during the Scramble: Emperor Menelik II rejected Italy’s deceptive Treaty of Wuchale, used diplomatic modernization to acquire modern artillery and rifles from rival European powers, and crushed Italian forces at the Battle of Adwa (1896).',
            'In southern Africa, British expansionist Cecil Rhodes clashed both with African kingdoms and with Dutch-descended Afrikaners, culminating in the bitter Boer War (1899–1902) that consolidated white-minority British dominion over gold- and diamond-rich territories.',
            'Where conventional armies fell, spiritual and popular uprisings—from the earlier Xhosa Cattle-Killing to Tanganyika’s Maji Maji Rebellion—challenged colonial taxation and forced cotton labor, while Germany’s retaliatory Herero and Nama genocide revealed the extremes of imperial violence and helped spark Pan-Africanism (early roots).'
          ],
          [
            ['Battle of Adwa (1896)', 'Decisive military victory in which Emperor Menelik II’s Ethiopian army defeated invading Italian forces, securing international recognition of Ethiopian independence.'],
            ['Menelik II', 'Emperor of Ethiopia (r. 1889–1913) who modernized Ethiopia’s army, expanded its borders, and outmaneuvered Italian diplomacy to preserve sovereignty.'],
            ['Ethiopia', 'Ancient highland state in the Horn of Africa that remained independent throughout the Scramble for Africa (aside from a brief 1936–1941 Italian occupation).'],
            ['Zulu Wars', '1879 conflict in southern Africa in which Zulu regiments initially defeated British forces at Isandlwana before succumbing to British firepower and annexation.'],
            ['Boer War', '1899–1902 conflict between the British Empire and Dutch-descended Boer (Afrikaner) republics over control of South Africa’s gold and diamond wealth.'],
            ['Shaka Zulu', 'Early-nineteenth-century Zulu king and military innovator whose short-spear tactics and regimental age-grade system forged a powerful southern African state.'],
            ['Samory Touré', 'West African Muslim state-builder who established the Wassoulou Empire and waged a fifteen-year guerrilla and diplomatic resistance against French conquest (1882–1898).'],
            ['Mahdist War (Sudan)', '1881–1898 Islamic anti-colonial uprising led by Muhammad Ahmad (the Mahdi) that expelled Anglo-Egyptian forces and ruled Sudan until defeated at Omdurman.'],
            ['Yaa Asantewaa (Asante)', 'Queen Mother of Ejisu who rallied Asante forces in the 1900 War of the Golden Stool against British demands to surrender the sacred Asante symbol of sovereignty.'],
            ['Cecil Rhodes', 'British imperialist, mining magnate, and Cape Colony premier who monopolized De Beers diamonds and championed a “Cape-to-Cairo” British African empire.'],
            ['Afrikaners', 'Descendants of predominantly Dutch settlers in southern Africa (also known as Boers) who established independent republics before British conquest.'],
            ['Treaty of Wuchale', '1889 Italian-Ethiopian treaty whose Amharic text allowed optional Italian diplomacy while the Italian text falsely claimed Ethiopia as an Italian protectorate.'],
            ['diplomatic modernization', 'Menelik II’s strategy of playing rival European powers against one another, importing modern weapons, and asserting sovereign equality through international correspondence.'],
            ['Xhosa Cattle-Killing', '1856–1857 millenarian movement in southern Africa in which Xhosa people slaughtered cattle and destroyed grain believing ancestors would drive out British settlers, resulting in famine.'],
            ['Maji Maji Rebellion', '1905–1907 multi-ethnic uprising in German East Africa against forced cotton cultivation and hut taxes, crushed through deliberate scorched-earth famine.'],
            ['Herero and Nama genocide', '1904–1908 campaign by German imperial forces in South-West Africa (Namibia) that drove Herero and Nama civilians into the desert and concentration camps, killing the majority of both peoples.'],
            ['Pan-Africanism (early roots)', 'Late-nineteenth- and early-twentieth-century intellectual and political movement emphasizing shared solidarity among Africans and the African diaspora against colonialism and racism.']
          ],
          ['hist-g10-u5-political-cartoon'],
          [
            P(
              'Emperor Menelik II, Circular Letter to European Powers (1891)',
              'Diplomatic Letter (Comparing Viewpoints)',
              'Addressing European monarchs as an equal Christian sovereign, Menelik defines Ethiopia’s historic borders and warns he will not watch passively while distant powers carve up Africa. Compare his diplomatic framing with European reactions to Adwa.'
            ),
            P(
              'European Press Account of the Battle of Adwa (1896)',
              'Newspaper Dispatch (Comparing Viewpoints)',
              'Shocked European correspondents report Italy’s catastrophic defeat at Adwa, grappling with how an African army outgunned and outmaneuvered a European power. Contrast this crisis of imperial confidence with Menelik’s 1891 warning.'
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
          'Trace the transition from corporate rule under the British East India Company—using sepoys and the doctrine of lapse—to direct Crown rule (1858) under the British Raj and Queen Victoria (Empress of India).',
          'Explain how the Sepoy Rebellion (1857) exposed deep religious, military, and political grievances against British annexation and cultural interference.',
          'Analyze how indigo & opium cultivation, cash crops, and railways & telegraph in India integrated South Asia into imperial markets while driving the deindustrialization of Bengal.',
          'Evaluate how imperial famine policy & exports worsened mortality in British India and how Dadabhai Naoroji (Drain Theory) quantified colonial wealth extraction.',
          'Explain how a Western-educated elite founded the Indian National Congress and articulated early swadeshi ideas to challenge British economic dominance.',
          'Compare colonial extraction in the Dutch East Indies—especially the Cultivation System (Dutch Java)—with French Indochina’s plantation and rice-export economy centered on rubber & tin.',
          'Analyze how King Mongkut & Chulalongkorn used Siam’s diplomatic modernization to maintain Siam (Thailand) as an independent buffer state between British Burma and French Indochina.',
          'Trace how the Spanish-American War (1898) transferred the Philippines to U.S. rule, sparking the Philippine-American War led by Emilio Aguinaldo.',
          'Synthesize how economic dependency and varied anti-imperialist resistance movements emerged across South and Southeast Asia by the early twentieth century.'
        ],
        timelineOrder: [
          '1830: The Dutch colonial government introduces the Cultivation System (Dutch Java) in the Dutch East Indies, compelling peasant villages to devote land and labor to export cash crops (causal link: State-mandated cash-crop quotas deepen rural economic dependency).',
          '1857–1858: Indian sepoys spark the Sepoy Rebellion (1857) against the British East India Company’s doctrine of lapse and greased-cartridge grievances; Britain crushes the revolt and establishes direct Crown rule (1858) under the British Raj (causal link: Armed rebellion ends Company rule and centralizes imperial governance).',
          '1868–1910: King Chulalongkorn continues King Mongkut’s Siam’s diplomatic modernization, abolishing slavery, reforming courts, and ceding borderlands to preserve Siam (Thailand) as a sovereign buffer state.',
          '1885: Western-educated Indian reformers establish the Indian National Congress, while Dadabhai Naoroji (Drain Theory) argues that British taxes, railways, and trade policies siphon wealth out of India (causal link: Colonial education and economic critique fuel organized nationalism).',
          '1898–1902: Following the Spanish-American War (1898), U.S. annexation of the Philippines triggers the brutal Philippine-American War against Emilio Aguinaldo’s First Philippine Republic.',
          '1905–1910s: Early swadeshi ideas boycott British cloth in Bengal while French Indochina expands rubber & tin plantations, sharpening anti-imperialist resistance movements across South and Southeast Asia.'
        ],
        visualAnalysis: [
          'Examine the Imperialism in Asia & the Pacific Map (hist-g10-u5-asia-pacific-map): Trace the territorial boundaries of the British Raj, French Indochina, the Dutch East Indies, the Philippines, and independent Siam (Thailand). How does Siam’s geographic position between British Burma/Malaya and French Indochina visually illustrate the concept of a buffer state?',
          'Analyze the Colonial Governance & Extraction Matrix (hist-g10-u5-colonization-matrix): Compare British India, the Dutch East Indies, French Indochina, and the U.S.-occupied Philippines across governing structure, primary export commodities (indigo & opium, rubber & tin, sugar), and local resistance. What patterns link commercial extraction to administrative centralization?'
        ],
        sourceAnalysis: [
          'Compare an 1857 Sepoy Rebellion Proclamation (such as the Azamgarh Proclamation) with a British Parliamentary Report on the 1857–1858 transition to Crown rule: How do Indian rebels appeal across Hindu and Muslim lines against economic ruin and annexation, whereas British officials frame direct Crown rule (1858) as benevolent order and modernization?',
          'Compare Emilio Aguinaldo’s 1899 Appeal to the American People with a U.S. Senate Annexation Debate excerpt: How does Aguinaldo invoke shared ideals of constitutional self-government and anti-colonial liberty, whereas pro-annexation U.S. lawmakers argue Filipinos are unready for self-rule and stress Pacific commercial strategy?'
        ],
        checkUnderstanding: [
          'Analyze the political, economic, and cultural causes of the Sepoy Rebellion (1857) and explain how the uprising transformed British governance in India into direct Crown rule (1858).',
          'Evaluate Dadabhai Naoroji (Drain Theory)’s critique of the British Raj by connecting the deindustrialization of Bengal, railways & telegraph in India, cash crops (indigo & opium), and famine policy & exports.',
          'Compare how Dutch rule in the Dutch East Indies, French rule in French Indochina, and U.S. rule in the Philippines reorganized local labor and trade around rubber & tin and plantation exports.',
          'Explain why Siam (Thailand) under King Mongkut & Chulalongkorn retained formal independence as a buffer state while neighboring Southeast Asian kingdoms fell under European or U.S. control.'
        ],
        discussion: [
          'Structured Debate 1 — Infrastructure as Progress or Extraction?: Defenders of the British Raj pointed to railways & telegraph in India and unified law as modernizing gifts, while Dadabhai Naoroji argued they served imperial extraction and famine policy & exports. Which interpretation better explains India’s nineteenth-century economic trajectory?',
          'Structured Debate 2 — Collaboration, Reform, and Armed Resistance: Compare the constitutional petitions of the early Indian National Congress, Siam’s diplomatic modernization, and Emilio Aguinaldo’s armed struggle in the Philippine-American War. Under what conditions did accommodation preserve autonomy versus entrench imperial rule?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare colonial governance and economic transformation in British India and Southeast Asia (the Dutch East Indies, French Indochina, or the Philippines) with Siam’s survival as an independent buffer state between 1830 and 1914. Using evidence from the 1857 Sepoy proclamation, British parliamentary reports, and Emilio Aguinaldo’s 1899 appeal, evaluate how local leadership, geography, and imperial rivalry shaped continuity and change in Asian sovereignty.'
      }),
      [
        S(
          'British Raj & the Sepoy Rebellion',
          [
            'Initially governed by the commercial British East India Company through regional alliances, territorial annexations under the doctrine of lapse, and an army of Indian sepoys, British power in South Asia fractured in the massive Sepoy Rebellion (1857).',
            'After crushing the uprising in 1858, Britain dissolved Company authority and instituted direct Crown rule (1858) under the British Raj, later crowning Queen Victoria (Empress of India) while co-opting loyal princely states and tightening racial hierarchies.',
            'Imperial economic policy accelerated the deindustrialization of Bengal by flooding Indian markets with British machine-made textiles, converting farmland to cash crops such as indigo & opium, and financing railways & telegraph in India that primarily linked interior extraction zones to export ports.',
            'Recurrent droughts combined with rigid revenue demands and grain-export laissez-faire under British famine policy & exports to cause millions of deaths—prompting Dadabhai Naoroji (Drain Theory) and a Western-educated elite in the Indian National Congress to advance early swadeshi ideas of economic self-reliance.'
          ],
          [
            ['British East India Company', 'Joint-stock trading corporation chartered in 1600 that gradually transformed into a territorial ruler over large parts of India until 1858.'],
            ['Sepoy Rebellion (1857)', 'Massive armed uprising (also called the Indian Rebellion of 1857) by Indian soldiers and displaced rulers against Company annexations, taxation, and cultural intrusion.'],
            ['British Raj', 'Period of direct British Crown governance over the Indian subcontinent from 1858 until independence and partition in 1947.'],
            ['cash crops', 'Agricultural commodities—such as cotton, indigo, opium, tea, and jute—grown primarily for export sale rather than local subsistence consumption.'],
            ['Indian National Congress', 'Political organization founded in 1885 by Western-educated Indian professionals that initially sought civil-service reform before leading the independence movement.'],
            ['sepoys', 'Indian infantry soldiers recruited, trained, and armed by European trading companies—most notably the British East India Company.'],
            ['direct Crown rule (1858)', 'Constitutional transfer of Indian governance from the British East India Company to the British monarch and Parliament under the Government of India Act 1858.'],
            ['Queen Victoria (Empress of India)', 'Title formally assumed by Queen Victoria in 1876–1877 to symbolize British imperial supremacy over both Crown provinces and Indian princely states.'],
            ['indigo & opium', 'Key coerced or state-monopolized cash crops in British India—blue dye for European textiles and narcotics exported to China to balance Britain’s tea trade.'],
            ['railways & telegraph in India', 'Subcontinental rail and wire network built with British-guaranteed investor returns to move troops rapidly and haul raw cotton and grain to ports.'],
            ['Western-educated elite', 'Class of Indian lawyers, journalists, and civil servants trained in English-language colonial schools who used constitutional and nationalist arguments to critique British rule.'],
            ['doctrine of lapse', 'Mid-nineteenth-century Company policy annexing any Indian princely state whose ruler died without a direct biological male heir, alienating traditional elites.'],
            ['deindustrialization of Bengal', 'Collapse of Bengal’s globally renowned handloom textile industry as British tariffs blocked Indian cloth while duty-free Lancashire imports captured domestic markets.'],
            ['famine policy & exports', 'British colonial refusal to halt grain exports or provide adequate relief during nineteenth-century droughts, turning crop shortfalls into catastrophic famines.'],
            ['Dadabhai Naoroji (Drain Theory)', 'Indian nationalist economist and British MP whose “Drain of Wealth” thesis argued that Britain systematically transferred Indian tax revenue and capital to London without equivalent return.'],
            ['early swadeshi ideas', 'Late-nineteenth- and early-twentieth-century nationalist movement urging Indians to boycott British manufactures and revive domestic (“of one’s own country”) production.']
          ],
          ['hist-g10-u5-asia-pacific-map'],
          [
            P(
              '1857 Sepoy Rebellion Proclamation (Azamgarh Proclamation)',
              'Rebel Manifesto (Comparing Viewpoints)',
              'Issuing a call to landholders, merchants, artisans, and sepoys, rebel leaders denounce Company annexations, ruinous tariffs, and threats to faith. Compare their cross-class grievances with Parliament’s defense of Crown governance.'
            ),
            P(
              'British Parliamentary Report on Direct Crown Rule (1858)',
              'Parliamentary Debate & Proclamation (Comparing Viewpoints)',
              'British officials blame Company mismanagement for the 1857 mutiny while pledging religious non-interference and efficient imperial administration under the Crown. Contrast this paternalistic promise with rebel complaints of economic ruin.'
            )
          ]
        ),
        S(
          'Southeast Asia & Siam’s Independence',
          [
            'Across maritime and mainland Southeast Asia, European empires deepened economic dependency: the Dutch East Indies enforced the coercive Cultivation System (Dutch Java) to extract coffee, sugar, and spices, while French Indochina consolidated Vietnam, Cambodia, and Laos around rice exports and rubber & tin plantations.',
            'Siam (Thailand) alone avoided formal colonization by acting as a diplomatic buffer state between British Burma and French Indochina; under King Mongkut & Chulalongkorn, Siam’s diplomatic modernization combined legal, educational, and rail reforms with strategic border concessions.',
            'In the Pacific, the Spanish-American War (1898) ended Spanish rule in the Philippines, but U.S. refusal to recognize Emilio Aguinaldo’s independent republic ignited the fierce Philippine-American War (1899–1902).',
            'Across all these colonies, forced labor, land expropriation, and export-oriented taxation sparked diverse anti-imperialist resistance movements—ranging from peasant tax revolts in Java and Vietnam to armed guerrilla nationalism in the Philippines.'
          ],
          [
            ['Dutch East Indies', 'Dutch colonial empire encompassing modern Indonesia, centered on Java and the Spice Islands and reorganized for plantation exports.'],
            ['French Indochina', 'Federation of French colonial territories in mainland Southeast Asia—comprising Vietnam, Cambodia, and Laos—formed in 1887.'],
            ['Siam (Thailand)', 'Southeast Asian kingdom that preserved formal political independence throughout the age of New Imperialism through strategic diplomacy and internal reform.'],
            ['Philippines', 'Archipelago colonized by Spain for over three centuries before being ceded to the United States in 1898 following the Spanish-American War.'],
            ['rubber & tin', 'Strategic industrial raw materials—natural rubber for tires and belts, tin for canning and alloys—that drove colonial plantation and mining booms in Malaya and Indochina.'],
            ['King Mongkut & Chulalongkorn', 'Successive Siamese monarchs (Rama IV and Rama V, r. 1851–1910) who modernized Siam’s bureaucracy, military, and schools while negotiating treaties with Britain and France.'],
            ['buffer state', 'Neutral or independent country situated between two rival great powers whose survival helps prevent direct military conflict between them.'],
            ['Philippine-American War', '1899–1902 armed conflict in which U.S. forces suppressed Emilio Aguinaldo’s First Philippine Republic, resulting in hundreds of thousands of Filipino deaths.'],
            ['Emilio Aguinaldo', 'Filipino revolutionary leader who proclaimed Philippine independence from Spain in 1898 and commanded resistance against U.S. annexation.'],
            ['Spanish-American War (1898)', 'Brief 1898 conflict between Spain and the United States that ended Spanish colonial rule in Cuba, Puerto Rico, Guam, and the Philippines.'],
            ['Cultivation System (Dutch Java)', '1830–1870 Dutch colonial policy forcing Javanese villages to set aside one-fifth of their land or labor to grow export crops like coffee, sugar, and indigo for the Dutch state.'],
            ['economic dependency', 'Structural condition in which colonized or peripheral economies rely on exporting raw commodities and importing manufactures on terms set by imperial powers.'],
            ['Siam’s diplomatic modernization', 'State-led strategy combining Western legal advisors, abolished corvée/slavery, centralized taxation, and selective territorial concessions to prevent European annexation.'],
            ['anti-imperialist resistance movements', 'Diverse armed, religious, and nationalist campaigns across colonized societies contesting foreign rule, forced labor, and cultural domination.']
          ],
          ['hist-g10-u5-colonization-matrix'],
          [
            P(
              'Emilio Aguinaldo, Appeal to the American People (1899)',
              'Nationalist Manifesto (Comparing Viewpoints)',
              'Aguinaldo reminds U.S. citizens of their own revolutionary struggle against empire and protests that Filipino allies were betrayed by forced annexation. Compare his appeal to self-determination with U.S. congressional arguments for retention.'
            ),
            P(
              'U.S. Senate Debate on Philippine Annexation (1899–1900)',
              'Congressional Record (Comparing Viewpoints)',
              'Expansionist senators argue that retaining the Philippines secures Pacific trade gateways to China and fulfills a duty to “uplift” the islands, while anti-imperialists warn of tyranny. Contrast imperial paternalism with Aguinaldo’s sovereignty claim.'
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
          'Explain how the Canton trade imbalance and British opium smuggling triggered the Opium Wars, resulting in the Treaty of Nanjing, unequal treaties, and extraterritoriality.',
          'Analyze how foreign concessions and spheres of influence—alongside the U.S. Open Door Policy—illustrated economic imperialism vs. formal colonization in Qing China.',
          'Compare internal crises and reform efforts in late Qing China: Hong Xiuquan’s Taiping Rebellion, the Self-Strengthening Movement, Empress Dowager Cixi, the Hundred Days’ Reform, and the Boxer Rebellion and Boxer Protocol.',
          'Compare Qing China’s predicament with Latin America economic imperialism, where U.S. and British investors dominated export enclaves (guano, fruit, railroads) in nominally sovereign republics.',
          'Trace how Commodore Matthew Perry’s arrival and the Treaty of Kanagawa catalyzed the Meiji Restoration (1868) around the slogan fukoku kyohei (rich country, strong army).',
          'Explain how rapid industrialization propelled Japanese imperialism through victories in the First Sino-Japanese War and Russo-Japanese War (1905) and the annexation of Korea (1910).',
          'Contrast settler colonialism in Oceania across Australia & New Zealand, tracing Aboriginal dispossession alongside Māori defense of sovereignty under the Treaty of Waitangi (1840).',
          'Analyze how the New Zealand Wars and the Māori Kīngitanga movement challenged British land alienation while laying foundations for enduring Indigenous political identity.'
        ],
        timelineOrder: [
          '1839–1842: Lin Zexu’s campaign against British opium sparks the First Opium War; Britain’s victory forces Qing China to sign the Treaty of Nanjing, opening treaty ports and granting extraterritoriality (causal link: Industrial naval power breaks Qing trade restrictions).',
          '1850–1864: Hong Xiuquan leads the massive Taiping Rebellion against Manchu rule while Commodore Matthew Perry forces Japan to sign the 1854 Treaty of Kanagawa (causal link: External imperial pressure exposes Qing fragility and shogunate weakness).',
          '1868: Reformist samurai overthrow the Tokugawa shogunate in the Meiji Restoration (1868), launching fukoku kyohei (rich country, strong army) industrialization and centralized state-building.',
          '1884–1885: As European powers partition Africa at the Berlin Conference, U.S. and British capital deepens export enclaves (guano, fruit, railroads) across independent Latin America while the Self-Strengthening Movement struggles in China.',
          '1894–1901: Japan defeats China in the First Sino-Japanese War; Empress Dowager Cixi stalls the Hundred Days’ Reform, and the anti-foreign Boxer Rebellion ends in the punitive Boxer Protocol (causal link: Industrialized Japan eclipses Qing China in East Asia).',
          '1905–1910: Japan stuns Europe by defeating Russia in the Russo-Japanese War (1905) and completes the annexation of Korea (1910), cementing its status as an imperial power alongside Western empires.'
        ],
        visualAnalysis: [
          'Examine the Imperialism & Resistance Timeline (hist-g10-u5-timeline): Trace the synchronized sequence from the 1839 Opium War through the 1857 Sepoy Rebellion, 1868 Meiji Restoration, 1884–85 Berlin Conference, 1896 Battle of Adwa, and 1905 Russo-Japanese War. How do these parallel turning points demonstrate that Asian and African transformations were tightly interconnected?',
          'Analyze the Export Enclaves & Global Migration Chart (hist-g10-u5-export-migration-chart): Compare commodity-export growth in colonized Asia and Latin America with Meiji Japan’s industrial diversification and transoceanic labor flows. Why did export enclaves without tariff autonomy reinforce economic dependency?'
        ],
        sourceAnalysis: [
          'Compare Commissioner Lin Zexu’s 1839 Letter to Queen Victoria with the Treaty of Nanjing (1842): How does Lin appeal to universal moral law and Qing sovereign authority to demand an end to the opium trade, whereas the Treaty of Nanjing imposes fixed tariffs, Hong Kong’s cession, and extraterritoriality by force of arms?',
          'Compare Japan’s Meiji Charter Oath (1868) with a Māori perspective on the Treaty of Waitangi (1840): How did Meiji elites deliberately appropriate global knowledge to consolidate centralized national sovereignty, whereas Māori rangatira (chiefs) confronted competing English and Māori treaty texts over land and authority?'
        ],
        checkUnderstanding: [
          'Explain why Britain’s Canton trade imbalance led to opium smuggling and how the resulting unequal treaties, extraterritoriality, and spheres of influence weakened Qing sovereignty and planted late Qing collapse seeds.',
          'Compare the goals and outcomes of the Taiping Rebellion, the Self-Strengthening Movement, the Hundred Days’ Reform, and the Boxer Rebellion in late Qing China.',
          'Analyze how Meiji Japan transformed from a target of gunboat diplomacy (Commodore Matthew Perry) into an expansionist empire winning the First Sino-Japanese War and Russo-Japanese War (1905) while annexing Korea.',
          'Compare economic imperialism in independent Latin America (railroads, guano, and fruit export enclaves) with settler colonialism in Oceania (Aboriginal dispossession in Australia and the New Zealand Wars and Kīngitanga movement among the Māori).'
        ],
        discussion: [
          'Structured Debate 1 — Why Did Meiji Japan Succeed Where Qing China Struggled?: Weighing elite consensus, geographic scale, fiscal centralization, and the timing of Western pressure, why did the Meiji Restoration (1868) rapidly industrialize Japan while China’s Self-Strengthening Movement and Hundred Days’ Reform faltered?',
          'Structured Debate 2 — Formal Colony vs. Economic Imperialism: Comparing Qing China’s spheres of influence and Latin America’s export enclaves (guano, fruit, railroads) with formal colonies like India or Australia, did informal economic imperialism allow local elites meaningful autonomy or merely disguise foreign control?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare how economic imperialism operated in Qing China and independent Latin America with how Meiji Japan transformed itself into an industrial empire between 1839 and 1910. Using evidence from Lin Zexu’s 1839 letter, the Treaty of Nanjing (1842), and the Meiji Charter Oath (1868), evaluate how state capacity, unequal treaties, and global finance shaped divergent outcomes in East Asia and the Americas.'
      }),
      [
        S(
          'Qing China, Opium Wars & Rebellions',
          [
            'To reverse Britain’s Canton trade imbalance over Chinese tea and silk, British merchants smuggled Indian opium into China; Qing efforts to ban the drug triggered the Opium Wars, culminating in the Treaty of Nanjing (1842) and a network of unequal treaties granting extraterritoriality and foreign concessions.',
            'Foreign encroachment and internal crisis fueled devastating upheavals—most notably Hong Xiuquan’s Taiping Rebellion (1850–1864)—while partial modernization under the Self-Strengthening Movement and the 1898 Hundred Days’ Reform was undercut by conservative opposition around Empress Dowager Cixi.',
            'By 1900, rival powers carved China into commercial spheres of influence alongside the U.S.-backed Open Door Policy, and the anti-foreign Boxer Rebellion ended in the punitive Boxer Protocol—sowing late Qing collapse seeds.',
            'Rather than formal annexation, industrial powers practiced economic imperialism vs. formal colonization in both China and independent Latin America: U.S. and British investors dominated Latin America economic imperialism through loans and export enclaves (guano, fruit, railroads) that channeled profits abroad while leaving local republics nominally sovereign.'
          ],
          [
            ['Opium Wars', 'Two mid-nineteenth-century wars (1839–1842 and 1856–1860) in which Britain and France defeated Qing China to protect opium commerce and expand treaty-port access.'],
            ['Treaty of Nanjing', '1842 unequal treaty ending the First Opium War that ceded Hong Kong to Britain, opened five treaty ports, and imposed large silver indemnities on China.'],
            ['unequal treaties', 'Bilateral agreements forced upon East Asian states by Western powers and Japan that granted one-sided trade tariffs, legal immunities, and territorial concessions.'],
            ['extraterritoriality', 'Legal privilege exempting foreign citizens in treaty ports from local Chinese or Japanese courts, placing them under their own consuls’ jurisdiction.'],
            ['Taiping Rebellion', 'Massive 1850–1864 civil war in southern and central China led by Hong Xiuquan that claimed tens of millions of lives and severely weakened the Qing dynasty.'],
            ['Boxer Rebellion', '1899–1901 anti-imperialist, anti-Christian peasant uprising in northern China crushed by an eight-nation foreign intervention force.'],
            ['Open Door Policy', '1899 U.S. diplomatic doctrine urging rival imperial powers to keep Chinese treaty ports open to trade for all nations rather than partitioning China exclusively.'],
            ['Canton trade imbalance', 'Pre-Opium War trade asymmetry in which European demand for Chinese tea, silk, and porcelain drained British silver because China bought few European goods.'],
            ['Self-Strengthening Movement', '1861–1895 Qing reform campaign attempting to adopt Western arsenals, shipyards, and telegraph lines while preserving Confucian political institutions.'],
            ['Empress Dowager Cixi', 'Dominant late-Qing court figure (r. de facto 1861–1908) who initially backed limited modernization, suppressed the 1898 Hundred Days’ Reform, and later supported the Boxers.'],
            ['Hundred Days’ Reform', '1898 ambitious constitutional, educational, and military overhaul launched by Emperor Guangxu and Kang Youwei before conservative court forces halted it.'],
            ['spheres of influence', 'Regions in late Qing China where Britain, France, Germany, Russia, and Japan claimed exclusive railway, mining, and port-lease privileges.'],
            ['Latin America economic imperialism', 'Pattern of indirect domination in which British and U.S. banks and corporations controlled railroads, mines, and tropical plantations in sovereign Latin American republics.'],
            ['Hong Xiuquan', 'Visionary leader of the Taiping Heavenly Kingdom who blended Christian millenarianism with anti-Manchu social reform, mobilizing millions of peasants.'],
            ['economic imperialism vs. formal colonization', 'Distinction between controlling a nominally independent state’s trade, finance, and infrastructure versus directly ruling a territory as an annexed colony.'],
            ['Boxer Protocol', '1901 punitive settlement forcing Qing China to pay massive indemnities, execute pro-Boxer officials, and allow foreign troops in Beijing.'],
            ['foreign concessions', 'Self-governing urban districts within Chinese treaty ports—such as Shanghai’s International Settlement—administered by foreign consuls and police.'],
            ['late Qing collapse seeds', 'Cumulative fiscal debt, regional warlord militarization, and revolutionary nationalism after 1901 that culminated in the 1911 Xinhai Revolution.'],
            ['export enclaves (guano, fruit, railroads)', 'Foreign-owned extraction zones in Latin America—Peruvian guano islands, Central American banana plantations, and British-built railways—linked directly to export ports.']
          ],
          ['hist-g10-u5-timeline'],
          [
            P(
              'Commissioner Lin Zexu, Letter to Queen Victoria (1839)',
              'Diplomatic Protest (Comparing Viewpoints)',
              'Appealing to moral reciprocity, Lin asks why Britain exports addictive opium banned at home while demanding legal Chinese tea and rhubarb. Compare his ethical argument with the terms Britain imposed three years later.'
            ),
            P(
              'Treaty of Nanjing (1842)',
              'Unequal Treaty Excerpt (Comparing Viewpoints)',
              'Written after British gunboats steamed up the Yangzi, the treaty abolishes the Canton monopoly, cedes Hong Kong, caps tariffs, and mandates indemnities. Contrast this coercive legal settlement with Lin’s moral appeal.'
            )
          ]
        ),
        S(
          'Meiji Japan & Oceania Resistance',
          [
            'Confronted by Commodore Matthew Perry’s black steamships and the unequal Treaty of Kanagawa (1854), Japanese reformers toppled the Tokugawa shogunate in the Meiji Restoration (1868), mobilizing the nation around fukoku kyohei (rich country, strong army) to abolish feudalism, build state-backed industry, and write a modern constitution.',
            'Within four decades, Japan pivoted from defending its sovereignty to practicing Japanese imperialism—defeating China in the First Sino-Japanese War (1894–1895), stunning Europe in the Russo-Japanese War (1905), and completing the annexation of Korea (1910).',
            'Meanwhile, settler colonialism in Oceania reshaped Australia & New Zealand: British penal and pastoral expansion drove widespread Aboriginal dispossession and frontier massacres across Australia.',
            'In Aotearoa (New Zealand), disputes over sovereignty and land sales in the bilingual Treaty of Waitangi (1840) led Māori tribes to unite in the Kīngitanga movement and wage fierce resistance during the New Zealand Wars.'
          ],
          [
            ['Commodore Matthew Perry', 'U.S. naval commander whose 1853–1854 gunboat expedition forced Tokugawa Japan to end its policy of limited seclusion and open ports to Western trade.'],
            ['Meiji Restoration (1868)', 'Political revolution ending Tokugawa military rule, restoring imperial authority under Emperor Meiji, and launching rapid state-led industrialization and constitutional reform.'],
            ['Japanese imperialism', 'Late-nineteenth- and early-twentieth-century expansion of the Japanese Empire into Taiwan, Korea, southern Manchuria, and Pacific islands.'],
            ['Australia & New Zealand', 'British settler colonies in the South Pacific transformed by pastoralism, gold rushes, and parliamentary self-government at the expense of Indigenous populations.'],
            ['Māori', 'Indigenous Polynesian people of Aotearoa (New Zealand) who defended land and political autonomy through diplomacy, pan-tribal unity, and armed struggle.'],
            ['Treaty of Kanagawa', '1854 agreement negotiated by Commodore Perry opening two Japanese ports to U.S. ships and marking the start of unequal treaties in Japan.'],
            ['First Sino-Japanese War', '1894–1895 conflict over influence in Korea in which modernized Japanese forces defeated Qing China, winning Taiwan and indemnities.'],
            ['Russo-Japanese War (1905)', '1904–1905 war over Manchuria and Korea in which Japan defeated Imperial Russia—the first modern victory of an Asian industrial power over a European empire.'],
            ['Treaty of Waitangi (1840)', 'Founding agreement between the British Crown and Māori chiefs whose English and Māori texts diverged sharply over whether Māori ceded absolute sovereignty or retained chiefly authority.'],
            ['New Zealand Wars', 'Series of mid-nineteenth-century conflicts (1845–1872) between British colonial forces and Māori tribes resisting fraudulent land purchases and Crown confiscation.'],
            ['fukoku kyohei (rich country, strong army)', 'Guiding Meiji slogan linking state-sponsored industrialization and modern education directly to national military security.'],
            ['annexation of Korea (1910)', 'Formal incorporation of the Korean Peninsula into the Japanese Empire following protectorate rule after 1905, sparking Korean nationalist resistance.'],
            ['settler colonialism in Oceania', 'System of permanent European migration to Australia and New Zealand aimed at replacing Indigenous landholding and societies with British-style agricultural states.'],
            ['Aboriginal dispossession', 'Systematic seizure of Indigenous Australian lands under the legal fiction of terra nullius, accompanied by frontier violence, disease, and forced assimilation policies.'],
            ['Kīngitanga movement', 'Māori King Movement founded in the 1850s to unite diverse iwi (tribes) under a single monarch to halt land sales to British settlers.']
          ],
          ['hist-g10-u5-export-migration-chart'],
          [
            P(
              'Meiji Charter Oath (1868)',
              'Constitutional Proclamation (Comparing Viewpoints)',
              'Promulgated in the young Emperor Meiji’s name, the oath pledges deliberative assemblies, the abolition of “evil customs,” and the pursuit of knowledge throughout the world. Compare this state-building blueprint with Indigenous struggles over treaty sovereignty.'
            ),
            P(
              'Māori Perspective on the Treaty of Waitangi (1840 & Waitangi Petitions)',
              'Indigenous Diplomatic Record (Comparing Viewpoints)',
              'Māori chiefs assert that the Māori-language treaty guaranteed rangatiratanga (chiefly authority over lands and treasures) rather than total British confiscation. Contrast Māori treaty defense with Meiji centralization.'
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
          'Distinguish push factors (such as the Irish Potato Famine, rural debt, and war) from pull factors (industrial wages, railway jobs, and plantation demand) driving nineteenth-century migration and urbanization.',
          'Trace how the abolition of slavery → indentured labor shift created a global labor market employing Indian & Chinese indentured laborers alongside convict labor (Australia).',
          'Compare state-regulated indenture contracts with regional recruitment networks such as the kangani & maistry systems in South and Southeast Asia.',
          'Explain how seasonal migration—exemplified by Italian golondrinas (Argentina)—and Japanese migration to Hawaii/Americas generated vital remittances and demographic shift across sending and receiving societies.',
          'Analyze how migrants built supportive ethnic enclaves like Chinatown and Little Italy that fostered cultural syncretism and transnational identity.',
          'Evaluate the gendered effects of male-dominated migration, including home-front gender shifts where women assumed agricultural and household leadership in sending villages.',
          'Compare how nativism and anti-immigrant political cartoons fueled legal exclusion networks (U.S., Canada, Australia), including the Chinese Exclusion Act (1882), immigration quotas, and the White Australia Policy.',
          'Explain how racialized border policies institutionalized global hierarchies of mobility even as empires relied on migrant labor.'
        ],
        timelineOrder: [
          '1788–1868: Britain transports over 160,000 prisoners via convict labor (Australia) to build colonial ports and roads, accelerating settler expansion across Oceania.',
          '1833–1840s: Following Britain’s abolition of slavery, the abolition of slavery → indentured labor shift sends hundreds of thousands of Indian & Chinese indentured laborers to Caribbean, Mascarene, and Pacific sugar plantations (causal link: Emancipation creates demand for bound contract labor).',
          '1845–1852: The Irish Potato Famine kills over one million people and pushes more than a million Irish migrants across the Atlantic to North American cities, accelerating industrial urbanization.',
          '1860s–1890s: Steamships enable seasonal migration by Italian golondrinas (Argentina), Japanese migration to Hawaii/Americas, and kangani & maistry systems across Southeast Asia, while ethnic enclaves like Chinatown and Little Italy flourish.',
          '1882: Amid nativist labor agitation and anti-immigrant political cartoons, the U.S. Congress passes the Chinese Exclusion Act (1882), barring Chinese laborers and establishing federal border policing (causal link: Economic anxiety and racial nativism produce statutory exclusion).',
          '1901: Newly federated Australia enacts the White Australia Policy through dictation tests, linking legal exclusion networks (U.S., Canada, Australia) across the Pacific rim.'
        ],
        visualAnalysis: [
          'Examine the Global Migration Flows Map (hist-g10-u5-migration-flows-map): Trace the major transoceanic corridors of European free migrants, Indian & Chinese indentured laborers, and seasonal Italian golondrinas (Argentina) between 1800 and 1914. How do steamship routes and imperial networks map onto distinct labor regimes?',
          'Analyze the Export Enclaves & Global Migration Chart (hist-g10-u5-export-migration-chart): Compare peaks in transoceanic migration with spikes in raw-material exports and the passage of racialized border policies (1882 Chinese Exclusion Act, 1901 White Australia Policy). What does this correlation reveal about the tension between global labor demand and national exclusion?'
        ],
        sourceAnalysis: [
          'Compare a British Colonial Indenture Labor Contract (1850s) with an Immigrant’s Letter Home: How does the printed contract frame five-year plantation service in legalistic terms of rations, wages, and return passage, whereas personal letters reveal homesickness, debt, remittances, and day-to-day plantation discipline?',
          'Compare a Chinese Merchant Petition Against Exclusion (1880s) with an 1880s Nativist Political Cartoon Caption: How do Chinese merchants invoke treaty rights, commerce, and shared humanity to contest discriminatory laws, whereas nativist caricatures depict Asian migrants as an existential threat to white wage labor and republican order?'
        ],
        checkUnderstanding: [
          'Analyze how industrial transport (steamships, railways), imperial labor needs after abolition, and agrarian crises like the Irish Potato Famine combined as push factors and pull factors in nineteenth-century migration.',
          'Compare the recruitment, working conditions, and mobility of Indian & Chinese indentured laborers, kangani & maistry systems workers, and seasonal Italian golondrinas (Argentina).',
          'Explain how ethnic enclaves (Chinatown, Little Italy) promoted cultural syncretism and transnational identity, and analyze the gendered effects of male-dominated migration on both receiving cities and home-front villages.',
          'Evaluate how nativism produced interconnected legal exclusion networks (U.S., Canada, Australia)—especially the Chinese Exclusion Act (1882) and White Australia Policy—and reshaped racialized border policies globally.'
        ],
        discussion: [
          'Structured Debate 1 — Free Choice vs. Coerced Continuity: To what extent did the abolition of slavery → indentured labor shift represent a genuine transition to free wage contracts, versus a disguised continuation of coerced plantation labor under imperial law?',
          'Structured Debate 2 — Enclaves as Assimilation or Resistance?: Did urban ethnic enclaves like Chinatown and Little Italy isolate immigrants from host societies, or did they serve as vital mutual-aid hubs that enabled cultural syncretism, remittances, and political resistance against nativist exclusion?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Synthesize the causes, social impacts, and legal responses to global migration between 1800 and 1914 across at least two regions (such as the Americas, the Caribbean/Indian Ocean, or Oceania). Using evidence from British colonial labor contracts, immigrant letters, Chinese merchant petitions, and nativist cartoons, evaluate how push/pull migration transformed labor markets, gender roles, and racialized border policies while generating enduring transnational diasporas.'
      }),
      [
        S(
          'Push/Pull Factors & Labor Migrations',
          [
            'Between 1800 and 1914, steamships and railways lowered travel costs across a newly integrated global labor market, turning local push factors—such as famine during the Irish Potato Famine, rural overpopulation, and debt—and pull factors like factory wages and plantation expansion into unprecedented transoceanic migration and urbanization.',
            'Following the abolition of slavery → indentured labor shift in European empires, colonial planters recruited millions of Indian & Chinese indentured laborers on multi-year contracts alongside convict labor (Australia) and regional debt-based networks like the kangani & maistry systems.',
            'Not all migrants settled permanently: steam travel enabled circular seasonal migration, notably Italian golondrinas (Argentina) who harvested wheat across hemispheres, as well as Japanese migration to Hawaii/Americas for sugar and railway work.',
            'Across sending and receiving regions, massive diaspora communities reshaped demography through a profound demographic shift while sending home vital cash remittances that sustained rural families and local economies.'
          ],
          [
            ['migration', 'Permanent or temporary movement of people across regions or international borders in search of work, safety, or land.'],
            ['push factors', 'Adverse conditions—such as famine, landlessness, political persecution, or war—that compel people to leave their homeland.'],
            ['pull factors', 'Attractive opportunities—including higher wages, available farmland, or family networks—that draw migrants to a destination.'],
            ['diaspora', 'Dispersion of a people from their original homeland across multiple regions while maintaining shared cultural, linguistic, or emotional ties.'],
            ['indentured labor', 'Contractual labor system in which migrants bound themselves to work for an employer for a fixed term (often five years) in exchange for passage and meager wages.'],
            ['urbanization', 'Rapid expansion of cities as both domestic rural migrants and international immigrants concentrated near factories, docks, and service trades.'],
            ['Irish Potato Famine', 'Catastrophic 1845–1852 crop blight and colonial policy failure in Ireland that killed over one million people and spurred mass Irish emigration to North America and Britain.'],
            ['Indian & Chinese indentured laborers', 'Millions of South Asian and Chinese workers contracted to replace enslaved labor on sugar, tea, and rubber plantations and in mines across the Caribbean, Africa, and the Pacific.'],
            ['convict labor (Australia)', 'British penal transportation system (1788–1868) that sent over 160,000 convicts to build colonial infrastructure in New South Wales and Van Diemen’s Land.'],
            ['seasonal migration', 'Recurring movement of workers who crossed oceans or borders for specific harvest or construction seasons before returning home.'],
            ['remittances', 'Money or goods sent home by migrants working abroad, forming a crucial financial lifeline for rural families in Ireland, Italy, India, China, and Japan.'],
            ['demographic shift', 'Large-scale change in a region’s population size, age structure, gender balance, or ethnic composition resulting from migration.'],
            ['abolition of slavery → indentured labor shift', 'Nineteenth-century labor transition in which European planters replaced emancipated enslaved Africans with bound contract workers from India, China, and Pacific islands.'],
            ['kangani & maistry systems', 'South Indian labor recruitment networks in which headmen (kangani in Ceylon/Malaya, maistry in Burma) advanced travel debts and supervised gangs of village workers.'],
            ['global labor market', 'Interconnected nineteenth-century system in which industrial capital, imperial states, and steam transport mobilized workers across continents.'],
            ['Japanese migration to Hawaii/Americas', 'Late-nineteenth- and early-twentieth-century emigration of Japanese agricultural laborers to Hawaiian sugar plantations, the U.S. West Coast, Peru, and Brazil.'],
            ['Italian golondrinas (Argentina)', '“Swallows”—tens of thousands of Italian farmworkers who sailed annually between European and Argentine harvests thanks to cheap steamship fares.']
          ],
          ['hist-g10-u5-migration-flows-map'],
          [
            P(
              'British Colonial Indenture Labor Contract (1850s)',
              'Legal Labor Agreement (Comparing Viewpoints)',
              'Printed in English and South Asian scripts, the contract specifies a five-year plantation term, daily rations, and penal fines for desertion. Compare this formal legal document with migrants’ own letters describing daily life.'
            ),
            P(
              'Immigrant’s Letter Home (Late 19th Century)',
              'Personal Correspondence (Comparing Viewpoints)',
              'Writing to relatives in a home village, a migrant balances pride in sending remittances with accounts of grueling shifts, crowded barracks, and isolation. Contrast lived migrant experience with official contract promises.'
            )
          ]
        ),
        S(
          'Ethnic Enclaves, Women & Nativist Backlash',
          [
            'Arriving in unfamiliar cities, migrants forged mutual-aid ethnic enclaves—such as Chinatown and Little Italy—that preserved languages, cuisines, and religious institutions while generating vibrant cultural syncretism and enduring transnational identity.',
            'Because plantation and railway recruitment overwhelmingly targeted young men, the gendered effects of male-dominated migration reshaped families on both sides of the ocean: women in sending villages experienced home-front gender shifts, taking over farm management and household finances while awaiting remittances.',
            'As migrant communities grew visible, native-born workers and politicians stoked nativism through anti-immigrant political cartoons and labor boycotts, portraying Asian and southern European newcomers as threats to wages and national homogeneity.',
            'White-settler democracies built interlocking legal exclusion networks (U.S., Canada, Australia)—pioneering racialized border policies from the U.S. Chinese Exclusion Act (1882) and Canadian head taxes to Australia’s White Australia Policy and early twentieth-century immigration quotas.'
          ],
          [
            ['ethnic enclaves', 'Distinctive urban neighborhoods or rural settlements where immigrants of a shared nationality or culture clustered for mutual aid, housing, and commerce.'],
            ['Chinatown', 'Urban Chinese immigrant enclaves in cities like San Francisco, Vancouver, Lima, and Melbourne that functioned as commercial hubs, clan associations, and refuges from discrimination.'],
            ['nativism', 'Political and social ideology favoring native-born inhabitants over immigrants, often expressed through racial hostility and demands for restrictive laws.'],
            ['Chinese Exclusion Act (1882)', 'Landmark U.S. federal law suspending Chinese labor immigration and barring Chinese immigrants from naturalized citizenship—the first major U.S. race-based exclusion statute.'],
            ['White Australia Policy', '1901 Australian immigration framework using a European-language dictation test to bar non-white migrants and preserve a white settler society.'],
            ['cultural syncretism', 'Blending of diverse cultural, culinary, religious, and linguistic traditions—such as Indo-Caribbean cuisine or Italian-American festivals—within diaspora communities.'],
            ['Little Italy', 'Working-class urban neighborhoods in North and South American cities where Italian immigrants established mutual-aid societies, bakeries, and parishes.'],
            ['home-front gender shifts', 'Changes in women’s economic and social roles in sending villages when male migration left women managing farms, debts, and local authority.'],
            ['immigration quotas', 'Numerical caps established by receiving states in the late nineteenth and early twentieth centuries to restrict entry by nationality or race.'],
            ['racialized border policies', 'State passport, head-tax, and dictation-test regimes designed to sort and exclude international migrants along racial and national lines.'],
            ['transnational identity', 'Sense of belonging maintained across national borders through remittances, hometown associations, diaspora newspapers, and return visits.'],
            ['gendered effects of male-dominated migration', 'Social consequences of skewed sex ratios—including bachelor societies abroad and increased female labor burdens at home.'],
            ['legal exclusion networks (U.S., Canada, Australia)', 'Transpacific sharing of anti-Asian exclusion statutes, head taxes, and court rulings among English-speaking settler nations.'],
            ['anti-immigrant political cartoons', 'Widely circulated nineteenth-century newspaper caricatures portraying Chinese, Irish, or southern European immigrants as racialized threats to jobs and democracy.']
          ],
          [],
          [
            P(
              'Chinese Merchant Petition Against Exclusion (1880s)',
              'Civil Rights Petition (Comparing Viewpoints)',
              'San Francisco Chinese merchants appeal to U.S. treaty obligations and constitutional fairness, detailing how exclusion tears families apart and damages lawful commerce. Compare their legal arguments with nativist rhetoric.'
            ),
            P(
              '1880s Nativist Political Cartoon Caption & Editorial',
              'Nativist Press Excerpt (Comparing Viewpoints)',
              'Accompanying caricatures of overcrowded ports and displaced artisans, nativist editors demand statutory barriers to protect “American standard wages.” Contrast this exclusionary panic with the merchants’ appeal.'
            )
          ]
        )
      ]
    )
  ]
};
