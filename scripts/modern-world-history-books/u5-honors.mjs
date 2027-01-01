// u5-honors.mjs — Grade 10 Modern World History [Honors], Unit 5
// Unit 5: Imperialism, Resistance & Global Migration (~1800 – 1920s)
// 4 chapters (Ch. 9, Ch. 10, Ch. 11, Ch. 12), 8 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Imperialism, Resistance & Global Migration',
  summary: 'Between roughly 1800 and the 1920s, industrial powers carved up Africa, South and Southeast Asia, and the Pacific while imposing economic spheres of influence on Qing China and Latin America—provoking armed and diplomatic resistance from Ethiopia to Meiji Japan and sparking unprecedented transoceanic labor migrations, diaspora communities, and nativist exclusion laws.',
  chapters: [
    C(
      'Scramble for Africa & African Resistance',
      'What drove European nations to partition Africa in the late 1800s, and how did African societies resist colonial rule?',
      R({
        vocabCheck: [
          'Explain how industrial demand for raw materials, strategic waterways like the Suez Canal, and nationalist prestige fueled New Imperialism in Africa.',
          'Analyze how Europeans used Social Darwinism and the rhetoric of a "civilizing mission" alongside military technologies like the Maxim gun and medical advances like quinine.',
          'Trace how the Berlin Conference (1884–85) formalized the Scramble for Africa and enabled King Leopold II (Congo) to establish a brutal private extraction regime.',
          'Compare direct vs. indirect rule with other imperial arrangements such as a protectorate and a sphere of influence.',
          'Contrast the military and diplomatic strategy that secured Ethiopia’s victory under Menelik II at the Battle of Adwa (1896) with earlier state-building under Shaka Zulu and the Zulu Wars.',
          'Explain how West and Northeast African leaders—including Samory Touré, Yaa Asantewaa (Asante), and Sudanese fighters in the Mahdist War (Sudan)—challenged European expansion.',
          'Analyze how Cecil Rhodes, British imperial ambitions, and Afrikaners clashed over southern African gold and diamond wealth in the Boer War.'
        ],
        timelineOrder: [
          'Shaka Zulu consolidates the Zulu Kingdom in southern Africa (1810s–1820s) while European inland penetration remains limited by malaria before quinine.',
          'The Suez Canal opens (1869), intensifying European strategic competition over northeastern Africa and sea lanes to India.',
          'At the Berlin Conference (1884–85), European powers establish rules for partitioning the continent, launching the Scramble for Africa and King Leopold II’s Congo Free State.',
          'Menelik II modernizes Ethiopia’s army and defeats Italian forces at the Battle of Adwa (1896), while Samory Touré and Yaa Asantewaa lead fierce West African resistance.',
          'Britain fights the Boer War (1899–1902) against Afrikaners in southern Africa, consolidating control over diamond and gold mines championed by Cecil Rhodes.'
        ],
        visualAnalysis: [
          'Examine the Scramble for Africa map (hist-g10-u5-africa-scramble-map). How do the straight-line colonial borders drawn after the Berlin Conference reflect European diplomatic compromises rather than African ethnic, linguistic, or political boundaries?',
          'Using the map (hist-g10-u5-africa-scramble-map), explain why Britain sought a continuous north-to-south corridor from the Suez Canal to Cape Colony while France pushed east-to-west across the Sahel, and why Ethiopia remained an isolated island of independence.'
        ],
        checkUnderstanding: [
          'Why did European colonization of Africa’s interior accelerate dramatically in the 1880s after centuries of coastal trading posts?',
          'How did the Berlin Conference’s principle of "effective occupation" turn African resistance into a pretext for escalated European military conquest?',
          'Why did Ethiopia succeed in preserving its sovereignty at Adwa while the Zulu, Asante, Mandinka, and Mahdist states were eventually overwhelmed?',
          'How did the Boer War expose tensions between European imperialists and white settler populations over southern Africa’s mineral wealth?'
        ],
        discussion: [
          'To what extent did European ideologies like Social Darwinism and the "civilizing mission" cause the Scramble for Africa, versus serving as post-hoc justifications for industrial resource extraction?',
          'Compare armed resistance (such as the Zulu Wars or Samory Touré’s campaigns) with diplomatic-military statecraft (such as Menelik II’s strategy in Ethiopia). Which factors most determined whether resistance succeeded?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Ethiopia’s successful defense of independence against Italy with Zulu resistance to British expansion in southern Africa. Explain how leadership, diplomacy, access to modern weaponry, and geography shaped each outcome, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Motives & the Scramble for Africa',
          [
            'Late-19th-century European imperialism shifted from coastal trading enclaves to rapid territorial conquest because industrial factories demanded steady supplies of raw materials—such as rubber, palm oil, copper, gold, and cotton—alongside captive export markets.',
            'Technological and medical breakthroughs unlocked the African interior: quinine prevented lethal malaria among European troops, steamboats navigated upriver, and the rapid-firing Maxim gun created an overwhelming battlefield asymmetry.',
            'Strategically, Britain’s 1882 occupation of Egypt to safeguard the Suez Canal—the vital shortcut to India—triggered rival French, German, and Belgian land grabs known as the Scramble for Africa.',
            'At the Berlin Conference (1884–85), European diplomats partitioned the continent without a single African representative present, awarding the Congo Basin to King Leopold II (Congo), whose rubber regime killed millions through forced labor.',
            'Colonial powers justified conquest through Social Darwinism and a paternalistic "civilizing mission," governing territories through direct vs. indirect rule, formal protectorate treaties, or informal sphere of influence arrangements.'
          ],
          [
            ['imperialism', 'A policy of extending a nation’s power and rule over foreign lands through military conquest, political control, or economic dominance.'],
            ['raw materials', 'Unprocessed natural resources—such as rubber, palm oil, copper, ivory, and minerals—extracted from colonies to supply industrial factories.'],
            ['Social Darwinism', 'A pseudoscientific ideology misapplying Charles Darwin’s theory of natural selection to human societies to claim European racial superiority and justify empire.'],
            ['Berlin Conference (1884–85)', 'A meeting of fourteen European powers and the United States in Berlin that set diplomatic rules for claiming African territory without African participation.'],
            ['Scramble for Africa', 'The rapid, competitive partition of almost the entire African continent by European empires between the 1880s and 1914.'],
            ['King Leopold II (Congo)', 'Belgian monarch who controlled the Congo Free State as a personal fiefdom, overseeing forced rubber extraction and mass atrocities against Congolese villagers.'],
            ['civilizing mission', 'The ideological claim that European empires had a moral duty to bring Christianity, Western law, and modern commerce to colonized peoples.'],
            ['direct vs. indirect rule', 'Contrasting colonial governance models: direct rule replaced local elites with European officials (common in French colonies), while indirect rule governed through existing local chiefs (common in British colonies).'],
            ['protectorate', 'A territory with its own internal government that surrenders foreign policy and military defense to the oversight of an imperial power.'],
            ['sphere of influence', 'A region in which an outside empire claims exclusive trading, investment, or resource privileges without formal annexation.'],
            ['Suez Canal', 'The 1869 artificial waterway linking the Mediterranean and Red Seas through Egypt, making Egypt a critical strategic target for the British Empire.'],
            ['Maxim gun', 'The world’s first fully automatic machine gun (1884), which gave small European colonial forces decisive firepower over larger African armies.'],
            ['quinine', 'An anti-malarial compound extracted from cinchona bark that enabled European soldiers and administrators to survive in tropical Africa.']
          ],
          ['hist-g10-u5-africa-scramble-map'],
          [
            P(
              'Rudyard Kipling, "The White Man’s Burden" (1899)',
              'Imperial Poem (Comparing Viewpoints)',
              'Examine how Kipling framed overseas empire as a noble, thankless duty of "civilized" nations toward colonized peoples.'
            ),
            P(
              'E. D. Morel & Roger Casement’s Congo Reform Report (1904)',
              'Humanitarian Investigation (Comparing Viewpoints)',
              'Contrast Kipling’s rhetoric with eyewitness documentation of mutilated villagers, hostage-taking, and forced labor under King Leopold II’s rubber regime.'
            )
          ]
        ),
        S(
          'African Resistance & Ethiopia’s Victory',
          [
            'African societies mounted sustained armed and diplomatic resistance across the continent, building on earlier centralized state-building such as Shaka Zulu’s military reforms, which later enabled Zulu forces to inflict a shock defeat on Britain at Isandlwana during the 1879 Zulu Wars before British reinforcements prevailed.',
            'In West Africa, Mandinka ruler Samory Touré built a modernizing state in the Wassoulou Empire and waged a sixteen-year guerrilla war against French forces, while in 1900 Asante queen mother Yaa Asantewaa (Asante) led a fierce rebellion to defend the Golden Stool against British annexation.',
            'In Northeast Africa, Islamic reformer Muhammad Ahmad led the Mahdist War (Sudan) in the 1880s, capturing Khartoum and holding off British-Egyptian rule for over a decade until Anglo-Egyptian forces used Maxim guns at Omdurman (1898).',
            'Ethiopia achieved the era’s most decisive victory: Emperor Menelik II played European rivals off against one another, imported modern European rifles and artillery, and crushed an invading Italian army at the Battle of Adwa (1896), forcing Italy to recognize Ethiopian independence.',
            'In southern Africa, British financier-politician Cecil Rhodes pushed northward for diamonds and gold, sparking conflict with Dutch-descended Afrikaners in the Boer War (1899–1902)—a brutal conflict that left Britain dominant over South Africa while entrenching white minority rule.'
          ],
          [
            ['Battle of Adwa (1896)', 'Decisive military victory in which Ethiopian forces under Menelik II defeated an invading Italian army, preserving Ethiopia’s sovereignty.'],
            ['Menelik II', 'Emperor of Ethiopia (r. 1889–1913) who modernized his military, used shrewd diplomacy among European rivals, and secured victory at Adwa.'],
            ['Ethiopia', 'Ancient Christian kingdom in the Horn of Africa that, alongside Liberia, remained independent during the Scramble for Africa.'],
            ['Zulu Wars', '1879 conflict in southern Africa in which the Zulu Kingdom initially defeated British troops at Isandlwana before falling to superior British firepower.'],
            ['Boer War', 'Bloody 1899–1902 war between the British Empire and Boer (Afrikaner) republics over control of southern Africa’s gold and diamond fields.'],
            ['Shaka Zulu', 'Early-19th-century Zulu king who forged a centralized southern African empire using disciplined regiments (impis) and short-stabbing-spear tactics.'],
            ['Samory Touré', 'West African Islamic military leader who established the Wassoulou Empire and resisted French colonial conquest from 1882 until his capture in 1898.'],
            ['Mahdist War (Sudan)', '1881–1899 anticolonial and religious uprising in Sudan led by the Mahdi against Egyptian and British control, ending with British victory at Omdurman.'],
            ['Yaa Asantewaa (Asante)', 'Queen mother of Ejisu in the Asante Empire who rallied Asante forces in 1900 against British demands to surrender the sacred Golden Stool.'],
            ['Cecil Rhodes', 'British imperialist and diamond magnate who founded the De Beers monopoly and dreamed of a British railway from Cairo to Cape Town.'],
            ['Afrikaners', 'Descendants of predominantly Dutch settlers in southern Africa (also called Boers) who established independent republics before clashing with Britain.']
          ],
          ['hist-g10-u5-political-cartoon'],
          [
            P(
              'Emperor Menelik II’s Circular Letter to European Powers (1891)',
              'Diplomatic Letter (Comparing Viewpoints)',
              'Analyze how Menelik II asserted Ethiopia’s historic borders and sovereignty while warning European monarchs not to divide his Christian kingdom.'
            ),
            P(
              'European Press Account of the Battle of Adwa (1896)',
              'Newspaper Report (Comparing Viewpoints)',
              'Contrast Menelik’s confident diplomacy with shocked European press reactions to an African army defeating a modern European power.'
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
          'Trace how the British East India Company expanded from coastal trading posts into territorial rule using Indian soldiers called sepoys.',
          'Explain the cultural, economic, and military causes of the Sepoy Rebellion (1857) and why it led Britain to replace Company rule with direct Crown rule (1858).',
          'Analyze how the British Raj transformed India’s economy around cash crops like indigo & opium and infrastructure such as railways & telegraph in India.',
          'Explain how a Western-educated elite in India organized the Indian National Congress to demand greater representation under Queen Victoria (Empress of India).',
          'Compare Dutch plantation extraction in the Dutch East Indies and French administration in French Indochina, focusing on exports like rubber & tin.',
          'Explain how King Mongkut & Chulalongkorn preserved the independence of Siam (Thailand) as a diplomatic buffer state between British and French empires.',
          'Trace how the Spanish-American War (1898) transferred the Philippines to U.S. control and triggered the Philippine-American War led by Emilio Aguinaldo.'
        ],
        timelineOrder: [
          'The British East India Company expands across South Asia (1757–1850s), collecting land taxes and exporting indigo & opium while employing Indian sepoys.',
          'The Sepoy Rebellion (1857) erupts across northern India, prompting Britain to abolish Company rule and establish direct Crown rule (1858) under the British Raj.',
          'King Mongkut and King Chulalongkorn modernize Siam (Thailand) (1851–1910), preserving it as a neutral buffer state between British Burma and French Indochina.',
          'Western-educated Indian reformers found the Indian National Congress (1885) to press for civil rights and self-government within the British Empire.',
          'Following the Spanish-American War (1898), U.S. annexation of the Philippines sparks the Philippine-American War (1899–1902) against Emilio Aguinaldo’s republic.'
        ],
        visualAnalysis: [
          'Examine the South and Southeast Asia imperial map (hist-g10-u5-asia-pacific-map). How did British, Dutch, French, and U.S. holdings control the maritime choke points of the Indian Ocean and South China Sea—and why was Siam’s geographic position ideal for a buffer state?',
          'Using the map (hist-g10-u5-asia-pacific-map), trace how railways & telegraph in India connected interior cash-crop zones to coastal ports like Bombay and Calcutta.'
        ],
        checkUnderstanding: [
          'Why did the British East India Company’s reliance on sepoys and intrusive tax and social policies backfire in the Sepoy Rebellion (1857)?',
          'How did railways & telegraph in India simultaneously modernize transportation, deepen India’s dependence on cash crops, and accidentally help unify Indian nationalists?',
          'Why was Siam able to maintain its independence when neighboring Burma, Malaya, Vietnam, and the Dutch East Indies all fell under European colonial rule?',
          'How did the U.S. takeover of the Philippines after 1898 mirror—and complicate—European patterns of overseas imperialism in Southeast Asia?'
        ],
        discussion: [
          'Did the British Raj’s investments in railways, telegraphs, and English-language education benefit India overall, or were those systems designed primarily to extract wealth and sustain imperial control?',
          'Compare the early constitutional nationalism of the Indian National Congress with the armed independence struggle led by Emilio Aguinaldo in the Philippines. What explains their different strategies?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting British colonial rule in India after 1858 with Siam’s preservation of independence under Kings Mongkut and Chulalongkorn. Explain how geography, state modernization, and diplomacy with European powers produced different outcomes, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'British Raj & the Sepoy Rebellion',
          [
            'Following the decline of the Mughal Empire, the British East India Company used private armies of Indian sepoys and divide-and-rule alliances with local princes to dominate the Indian subcontinent by the mid-1800s.',
            'Resentment over land taxes, Christian missionary activity, annexations of princely states, and greased rifle cartridges sparked the Sepoy Rebellion (1857)—a massive uprising across northern and central India that Britain crushed with brutal reprisals.',
            'In response, Parliament dissolved Company rule and instituted direct Crown rule (1858), launching the British Raj and later proclaiming Queen Victoria (Empress of India) in 1877.',
            'Colonial economic policy shifted Indian agriculture toward export cash crops—especially cotton, jute, tea, and indigo & opium—while building extensive railways & telegraph in India to move raw goods to ports and troops to trouble spots.',
            'British-style schools cultivated a Western-educated elite of lawyers, journalists, and civil servants who founded the Indian National Congress in 1885 to challenge racial discrimination and demand self-rule.'
          ],
          [
            ['British East India Company', 'A chartered British trading corporation that gained political and military control over most of India before 1858.'],
            ['Sepoy Rebellion (1857)', 'A major armed uprising by Indian soldiers and local rulers against British East India Company rule, also known in India as the First War of Independence.'],
            ['British Raj', 'The period of direct British Crown rule over the Indian subcontinent from 1858 until independence in 1947.'],
            ['cash crops', 'Agricultural commodities grown for export and profit—such as cotton, tea, indigo, and opium—rather than local food consumption.'],
            ['Indian National Congress', 'A political organization founded in 1885 by Western-educated Indians to campaign for greater participation in government and eventual self-rule.'],
            ['sepoys', 'Indian soldiers trained and employed by the British East India Company and later the British Indian Army.'],
            ['direct Crown rule (1858)', 'The British government’s formal assumption of control over India following the 1857 rebellion, replacing the East India Company with a Viceroy.'],
            ['Queen Victoria (Empress of India)', 'British monarch who assumed the title Empress of India in 1877 to project imperial prestige and loyalty among Indian princes.'],
            ['indigo & opium', 'Lucrative colonial cash crops forced onto Indian peasant farmers; indigo supplied European textile dyes while opium was smuggled into Qing China.'],
            ['railways & telegraph in India', 'British-built rail and communication networks that accelerated troop movement and raw-material exports while inadvertently linking Indian nationalists.'],
            ['Western-educated elite', 'English-speaking Indian professionals trained in colonial schools who mastered British law and political theory to critique imperial inequality.']
          ],
          ['hist-g10-u5-asia-pacific-map'],
          [
            P(
              'Azamgarh Proclamation of the 1857 Rebels (August 1857)',
              'Rebel Manifesto (Comparing Viewpoints)',
              'Examine how rebel leaders appealed to Hindu and Muslim merchants, landowners, and sepoys by citing destroyed livelihoods and religious grievances.'
            ),
            P(
              'British Parliamentary Report & Queen Victoria’s 1858 Proclamation',
              'Official Imperial Decree (Comparing Viewpoints)',
              'Contrast the rebels’ grievances with London’s promise of religious tolerance, princely property rights, and firm Crown authority under the new British Raj.'
            )
          ]
        ),
        S(
          'Southeast Asia & Siam’s Independence',
          [
            'To control spice routes and industrial commodities, European powers carved up mainland and island Southeast Asia: the Netherlands tightened plantation extraction across the Dutch East Indies (Indonesia), while France conquered Vietnam, Laos, and Cambodia to form French Indochina.',
            'Colonial economies across Malaya, Sumatra, and Indochina centered on forced or low-wage cultivation of rubber & tin, coffee, sugar, and rice—reshaping local villages and drawing thousands of migrant laborers from China and India.',
            'Alone in Southeast Asia, Siam (Thailand) avoided colonization because King Mongkut & Chulalongkorn modernized the bureaucracy, railroads, and legal codes while ceding borderlands to play Britain and France against each other as a neutral buffer state.',
            'In the Pacific, the Spanish-American War (1898) ended three centuries of Spanish rule in the Philippines, but instead of recognizing Filipino independence, the United States purchased and annexed the islands.',
            'Filipino nationalist leader Emilio Aguinaldo declared a republic and fought the devastating Philippine-American War (1899–1902), in which U.S. forces used counterinsurgency tactics and reconcentration camps to suppress resistance.'
          ],
          [
            ['Dutch East Indies', 'The Netherlands’ vast colonial empire in the Indonesian archipelago, famed for forced cash-crop cultivation and oil, rubber, and spice exports.'],
            ['French Indochina', 'The French colonial federation combining Vietnam, Cambodia, and Laos, exploited for rice, rubber, and coal exports.'],
            ['Siam (Thailand)', 'Southeast Asian kingdom that preserved its independence during the imperial era through modernization and astute diplomacy.'],
            ['Philippines', 'Southeast Asian archipelago colonized by Spain for over three centuries and annexed by the United States in 1898.'],
            ['rubber & tin', 'Vital industrial commodities extracted in Southeast Asia—especially British Malaya and the Dutch East Indies—for tires, machinery, and canning.'],
            ['King Mongkut & Chulalongkorn', 'Father-and-son Siamese monarchs (r. 1851–1910) who reformed education, administration, and slavery to deter European intervention.'],
            ['buffer state', 'A neutral independent country positioned between rival empires—such as Siam between British Burma and French Indochina—to prevent direct border conflict.'],
            ['Philippine-American War', '1899–1902 conflict between Filipino nationalists and U.S. troops after the United States refused to recognize Philippine independence.'],
            ['Emilio Aguinaldo', 'Filipino revolutionary general and first president of the Philippine Republic who led resistance first against Spain and then against the United States.'],
            ['Spanish-American War (1898)', 'Brief 1898 war in which the United States defeated Spain and acquired Puerto Rico, Guam, and the Philippines.']
          ],
          ['hist-g10-u5-colonization-matrix'],
          [
            P(
              'Emilio Aguinaldo’s Appeal to the American People (1899)',
              'Nationalist Appeal (Comparing Viewpoints)',
              'Analyze how Aguinaldo invoked the U.S. Declaration of Independence to argue that Filipinos had earned self-government after fighting Spain.'
            ),
            P(
              'U.S. Senate Annexation Debate Excerpt (1899)',
              'Legislative Debate (Comparing Viewpoints)',
              'Contrast Aguinaldo’s appeal with U.S. imperialists’ arguments about Pacific naval bases, China markets, and "tutelage," alongside anti-imperialist warnings.'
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
          'Explain how the Canton trade imbalance led British merchants to smuggle opium into China, triggering the Opium Wars and the Treaty of Nanjing.',
          'Define unequal treaties and extraterritoriality, and explain how foreign spheres of influence and the U.S.-backed Open Door Policy eroded Qing sovereignty.',
          'Contrast the internal upheaval of the Taiping Rebellion with the anti-foreign Boxer Rebellion and the conservative resistance of Empress Dowager Cixi to the Self-Strengthening Movement and Hundred Days\' Reform.',
          'Compare informal economic imperialism in Qing China with Latin America economic imperialism, where U.S. and British firms dominated railroads, guano, and fruit enclaves without formal annexation.',
          'Trace how Commodore Matthew Perry and the Treaty of Kanagawa ended Japanese isolation and catalyzed the Meiji Restoration (1868).',
          'Explain how Meiji Japan pivoted from defensive modernization to Japanese imperialism by defeating China in the First Sino-Japanese War and Russia in the Russo-Japanese War (1905).',
          'Analyze how British settler expansion in Australia & New Zealand clashed with Māori sovereignty from the Treaty of Waitangi (1840) through the New Zealand Wars.'
        ],
        timelineOrder: [
          'Britain defeats Qing China in the First Opium War and imposes the Treaty of Nanjing (1842), launching unequal treaties and extraterritoriality, while the Treaty of Waitangi (1840) is signed in New Zealand.',
          'Commodore Matthew Perry’s "Black Ships" arrive in Edo Bay (1853), forcing the Treaty of Kanagawa (1854) as the Taiping Rebellion (1850–1864) devastates southern China.',
          'Reformers launch the Meiji Restoration (1868) in Japan, while Māori communities resist British land seizures in the New Zealand Wars (1845–1872).',
          'Japan defeats Qing China in the First Sino-Japanese War (1894–95), while Empress Dowager Cixi halts China’s Hundred Days\' Reform (1898) and the Boxer Rebellion (1899–1901) erupts.',
          'Japan’s victory in the Russo-Japanese War (1905) announces an Asian industrial empire, even as the U.S. Open Door Policy (1899) maintains foreign commercial access to China.'
        ],
        visualAnalysis: [
          'Examine the Unit 5 comparative timeline (hist-g10-u5-timeline). How did internal crises like the Taiping Rebellion overlap with foreign wars to weaken Qing China just as Meiji Japan was consolidating a centralized modern state?',
          'Using the timeline (hist-g10-u5-timeline), trace the shift from 1840s–1850s Western naval coercion (Opium Wars, Perry’s mission) to late-century anti-imperialist and imperial transformations (Boxer Rebellion, Russo-Japanese War).'
        ],
        checkUnderstanding: [
          'Why did the British turn to opium smuggling to solve the Canton trade imbalance, and how did the Treaty of Nanjing permanently weaken the Qing state?',
          'Why did the Self-Strengthening Movement and Hundred Days\' Reform fail to save the Qing Dynasty while the Meiji Restoration succeeded in transforming Japan?',
          'How did informal economic imperialism in independent Latin America resemble—and differ from—the spheres of influence imposed on Qing China?',
          'Why was the Russo-Japanese War (1905) viewed as a watershed moment across both Asia and Europe?'
        ],
        discussion: [
          'Was Qing China’s 19th-century crisis caused primarily by external Western and Japanese imperialism, or by internal pressures such as population growth, corruption, and the Taiping Rebellion?',
          'How did the Treaty of Waitangi (1840) create enduring legal and political disputes between the British Crown and Māori iwi (tribes) that still resonate today?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Qing China’s limited Self-Strengthening Movement with Japan’s sweeping Meiji Restoration after 1868. Explain how political leadership, responses to Western unequal treaties, and institutional reforms produced starkly different trajectories by 1905, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Qing China, Opium Wars & Rebellions',
          [
            'To reverse a massive Canton trade imbalance caused by European demand for Chinese tea, silk, and porcelain, British merchants smuggled Indian-grown opium into China—provoking Qing suppression that sparked the Opium Wars (1839–1842, 1856–1860).',
            'Defeated by British steamships and artillery, China signed the Treaty of Nanjing (1842) and subsequent unequal treaties, ceding Hong Kong, opening treaty ports, and granting foreigners extraterritoriality.',
            'Simultaneously, internal crisis erupted in the catastrophic Taiping Rebellion (1850–1864), a civil war that killed tens of millions, while half-hearted Qing modernization under the Self-Strengthening Movement and the 1898 Hundred Days\' Reform was blocked by conservative court factions led by Empress Dowager Cixi.',
            'By the late 1890s, European powers and Japan carved China into commercial spheres of influence—prompting the U.S. Open Door Policy (1899) to preserve equal foreign trading access—while the anti-foreign Boxer Rebellion (1899–1901) was crushed by an eight-nation coalition.',
            'Similarly, across politically independent Latin America, U.S. and British investors practiced Latin America economic imperialism by financing railroads, Peruvian guano mines, and Central American fruit export enclaves, extracting profits and backing local elites without formal colonial annexation.'
          ],
          [
            ['Opium Wars', 'Two mid-19th-century wars (1839–1842, 1856–1860) in which Britain and France defeated Qing China to force open trade and legalize opium imports.'],
            ['Treaty of Nanjing', 'The 1842 peace treaty ending the First Opium War that ceded Hong Kong to Britain, opened five treaty ports, and imposed war indemnities on China.'],
            ['unequal treaties', 'One-sided 19th-century agreements imposed by Western powers and Japan on Qing China, Korea, and Tokugawa Japan that stripped tariff autonomy and sovereignty.'],
            ['extraterritoriality', 'A legal privilege under unequal treaties exempting foreign citizens in China from Chinese laws and placing them under their own nations’ courts.'],
            ['Taiping Rebellion', 'A massive 1850–1864 civil war in southern China led by Hong Xiuquan against the Qing Dynasty that devastated farmland and killed 20–30 million people.'],
            ['Boxer Rebellion', 'An 1899–1901 nationalist and anti-foreign uprising by the "Righteous and Harmonious Fists" in northern China, suppressed by an eight-nation foreign army.'],
            ['Open Door Policy', 'An 1899 U.S. diplomatic proposal insisting that all foreign powers retain equal commercial access to Chinese markets without partitioning China into closed colonies.'],
            ['Canton trade imbalance', 'Britain’s silver drain in the 18th and early 19th centuries caused by buying Chinese tea and silk while China restricted foreign merchants to Canton (Guangzhou).'],
            ['Self-Strengthening Movement', 'A 1860s–1890s Qing reform effort to adopt Western weapons, shipyards, and telegraphs while preserving traditional Confucian political institutions.'],
            ['Empress Dowager Cixi', 'Powerful conservative regent of late Qing China who backed the Boxers and crushed the 1898 Hundred Days\' Reform to protect imperial authority.'],
            ['Hundred Days\' Reform', 'A brief 1898 campaign by Emperor Guangxu and Kang Youwei to rapidly modernize China’s schools, military, and government before Cixi’s coup ended it.'],
            ['spheres of influence', 'Regions of Qing China where Britain, France, Germany, Russia, and Japan claimed exclusive railway, mining, and port privileges.'],
            ['Latin America economic imperialism', 'Informal domination of independent Latin American economies by British and U.S. capital through railroads, nitrate/guano extraction, and fruit enclaves.']
          ],
          ['hist-g10-u5-timeline'],
          [
            P(
              'Lin Zexu’s Moral Appeal to Queen Victoria (1839)',
              'Imperial Commissioner’s Letter (Comparing Viewpoints)',
              'Examine how Qing official Lin Zexu appealed to British law and morality to halt the illegal, destructive opium trade at Canton.'
            ),
            P(
              'Treaty of Nanjing (1842, Excerpts)',
              'Diplomatic Treaty (Comparing Viewpoints)',
              'Contrast Lin’s moral appeal with the stark commercial and territorial demands Britain imposed after steam-powered gunboats defeated Qing forces.'
            )
          ]
        ),
        S(
          'Meiji Japan & Oceania Resistance',
          [
            'In 1853, U.S. Commodore Matthew Perry sailed steam-powered warships into Edo Bay, pressuring Tokugawa Japan to sign the Treaty of Kanagawa (1854) and open ports to foreign trade.',
            'Determined to avoid China’s fate, reformist samurai overthrew the shogunate in the Meiji Restoration (1868), centralizing imperial power, abolishing feudal domains, and rapidly building modern railways, factories, and a conscript military.',
            'Within three decades, Meiji Japan launched its own Japanese imperialism to secure raw materials and regional dominance, defeating China in the First Sino-Japanese War (1894–95) to take Taiwan and stunning the world by defeating Russia in the Russo-Japanese War (1905).',
            'In Oceania, British settler colonization transformed Australia & New Zealand into pastoral and mining economies while devastating Aboriginal Australian populations through dispossession, frontier violence, and disease.',
            'In New Zealand, Indigenous Māori leaders signed the Treaty of Waitangi (1840) with the British Crown, but conflicting English and Māori translations over sovereignty and land sales sparked decades of fierce resistance during the New Zealand Wars (1845–1872).'
          ],
          [
            ['Commodore Matthew Perry', 'U.S. naval commander whose 1853–1854 "Black Ships" expedition ended over two centuries of Tokugawa Japan’s restricted foreign trade.'],
            ['Meiji Restoration (1868)', 'Political revolution that toppled the Tokugawa Shogunate and launched Japan’s rapid state-led industrialization, constitutional reform, and military modernization.'],
            ['Japanese imperialism', 'Meiji Japan’s late-19th- and early-20th-century expansion into Taiwan, Korea, and Manchuria to secure resources, buffers, and great-power status.'],
            ['Australia & New Zealand', 'British settler colonies in the South Pacific developed for wool, wheat, and gold, displacing Indigenous Aboriginal and Māori societies.'],
            ['Māori', 'The Indigenous Polynesian people of New Zealand (Aotearoa) who defended their land and sovereignty through diplomacy and armed resistance.'],
            ['Treaty of Kanagawa', 'The 1854 agreement signed between Japan and the United States opening two Japanese ports and ending Japan’s policy of seclusion.'],
            ['First Sino-Japanese War', '1894–1895 war in which modernized Japanese forces defeated Qing China, gaining Taiwan and influence over Korea.'],
            ['Russo-Japanese War (1905)', '1904–1905 conflict in which Japan defeated Imperial Russia on land and sea, marking the first modern victory of an Asian power over a European empire.'],
            ['Treaty of Waitangi (1840)', 'Founding 1840 agreement between the British Crown and Māori chiefs whose differing English and Māori texts sparked long-running disputes over sovereignty.'],
            ['New Zealand Wars', 'A series of mid-19th-century armed conflicts (1845–1872) between Māori tribes and British colonial forces over land confiscation and authority.']
          ],
          [],
          [
            P(
              'The Meiji Charter Oath (1868)',
              'Imperial State Charter (Comparing Viewpoints)',
              'Analyze how Japan’s new Meiji leaders pledged to abolish feudal customs and seek knowledge "throughout the world" to strengthen the nation.'
            ),
            P(
              'Māori Chief’s Account of the Treaty of Waitangi (1840s)',
              'Indigenous Political Testimony (Comparing Viewpoints)',
              'Compare Meiji state modernization with Māori leaders’ defense of rangatiratanga (chieftainship) and ancestral land against British settler encroachment.'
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
          'Distinguish between economic and environmental push factors (such as the Irish Potato Famine) and pull factors (such as factory jobs and frontier land) driving 19th-century migration.',
          'Explain how steamships and railways accelerated global urbanization and created an unprecedented demographic shift across the Americas, Oceania, and Southeast Asia.',
          'Compare free European settlers with Indian & Chinese indentured laborers who replaced enslaved labor on tropical plantations, alongside British convict labor (Australia).',
          'Explain how seasonal migration and financial remittances connected overseas workers to rural families back home and sustained transoceanic diaspora networks.',
          'Describe how migrants built ethnic enclaves such as Chinatown and Little Italy, fostering mutual aid and cultural syncretism.',
          'Analyze how migration reshaped family structures through home-front gender shifts when mostly men departed for overseas wages.',
          'Explain how rising nativism produced racialized border policies, including the Chinese Exclusion Act (1882), the White Australia Policy, and restrictive immigration quotas.'
        ],
        timelineOrder: [
          'Britain transports over 160,000 convicts as convict labor (Australia) (1788–1868) while abolishing the slave trade, prompting colonies to recruit Indian & Chinese indentured laborers (1830s onward).',
          'The Irish Potato Famine (1845–1852) kills over a million people and triggers mass transatlantic migration to North America, Britain, and Australia.',
          'California and Australian gold rushes (1848–1850s) and transcontinental railroads pull Chinese and European migrants into booming cities and ethnic enclaves.',
          'The United States passes the Chinese Exclusion Act (1882), becoming the first major federal law to ban immigration by a specific nationality.',
          'Australia federates and enacts the White Australia Policy (1901), followed by broader early-20th-century immigration quotas across settler nations.'
        ],
        visualAnalysis: [
          'Examine the global migration flows map (hist-g10-u5-migration-flows-map). Compare the major destinations of European migrants (the Americas, Australia) with those of South Asian and Chinese migrants (Southeast Asia, the Caribbean, East/South Africa, North America).',
          'Using the map (hist-g10-u5-migration-flows-map), explain how imperial shipping routes and colonial plantation networks steered indentured laborers toward specific tropical colonies.'
        ],
        checkUnderstanding: [
          'Why did the abolition of slavery in European empires during the 1830s–1840s lead directly to a surge in Indian and Chinese indentured labor?',
          'How did remittances and seasonal migration allow families in Ireland, Italy, China, and India to survive rural poverty without permanently severing ties to home villages?',
          'Why did ethnic enclaves like Chinatown and Little Italy serve as vital support systems for newcomers while also becoming targets of nativist hostility?',
          'How did economic competition and racial ideology combine to produce the Chinese Exclusion Act (1882) and the White Australia Policy?'
        ],
        discussion: [
          'Were 19th-century indentured labor contracts a form of free wage migration, or did debt, deception, and harsh plantation discipline make them closer to a "new system of slavery"?',
          'How did 19th-century racialized border policies in the United States and Australia lay the foundations for modern debates over citizenship, labor, and immigration?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Indian and Chinese indentured migration to tropical plantations and mines with European migration to the Americas between 1830 and 1914. Explain how push and pull factors, legal status, and host-country reception shaped each group’s experience, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Push/Pull Factors & Labor Migrations',
          [
            'Between 1800 and 1914, tens of millions participated in transoceanic migration propelled by rural population growth, land scarcity, and crises such as the Irish Potato Famine (push factors), alongside industrial wages, gold rushes, and frontier farmland in the Americas and Oceania (pull factors).',
            'Cheaper steamships and railroads fueled rapid global urbanization and a massive demographic shift, enabling not only permanent resettlement in Europe’s settler colonies but also circular seasonal migration—such as Italian "swallows" harvesting crops in both Italy and Argentina.',
            'After Britain and other empires abolished slavery, plantation owners in the Caribbean, Mauritius, Fiji, Malaya, and South Africa recruited millions of Indian & Chinese indentured laborers on multi-year contracts, while Britain also relied on convict labor (Australia) into the 1860s to build colonial infrastructure.',
            'Overseas workers formed enduring diaspora communities across continents, mailing home crucial financial remittances that paid family debts, bought village land, and funded future chain migration.'
          ],
          [
            ['migration', 'The movement of people across regions or oceans to seek work, land, or refuge from famine, war, and poverty.'],
            ['push factors', 'Adverse conditions—such as famine, landlessness, overpopulation, or political persecution—that compel people to leave their homeland.'],
            ['pull factors', 'Attractive opportunities in destination regions—such as factory wages, gold rushes, cheap land, or family networks—that draw migrants in.'],
            ['diaspora', 'A scattered population sharing a common geographic, ethnic, or cultural origin while living outside their ancestral homeland.'],
            ['indentured labor', 'A contractual system in which migrants worked for a fixed term (often five years) in exchange for passage, food, and minimal wages, frequently under coercive conditions.'],
            ['urbanization', 'The rapid expansion of cities as both domestic rural workers and international immigrants clustered near ports, factories, and rail hubs.'],
            ['Irish Potato Famine', 'Catastrophic 1845–1852 blight and famine in Ireland that killed over one million people and drove more than a million to emigrate, mostly to North America.'],
            ['Indian & Chinese indentured laborers', 'Millions of South Asian and Chinese contract workers transported across imperial networks to work sugar plantations, guano pits, mines, and railways.'],
            ['convict labor (Australia)', 'Britain’s practice (1788–1868) of transporting convicted criminals to Australian penal colonies to clear land and build roads and ports.'],
            ['seasonal migration', 'Temporary, recurring movement of workers—such as Italian agricultural laborers traveling between Europe and the Americas—following harvest cycles.'],
            ['remittances', 'Money earned by overseas migrants and sent back to support families and local economies in their home countries.'],
            ['demographic shift', 'Large-scale changes in population size, age structure, and ethnic composition caused by mass migration and urbanization.']
          ],
          ['hist-g10-u5-migration-flows-map'],
          [
            P(
              'British Colonial Indentured Labor Contract (1850s)',
              'Legal Labor Contract (Comparing Viewpoints)',
              'Examine how colonial recruiters framed multi-year plantation contracts in terms of guaranteed wages, rations, and return passage.'
            ),
            P(
              'Immigrant Letter Home from North America (Late 19th Century)',
              'Personal Correspondence (Comparing Viewpoints)',
              'Contrast official contract terms with an immigrant’s candid account of harsh work, homesickness, remittances, and hopes for family reunification.'
            )
          ]
        ),
        S(
          'Ethnic Enclaves, Women & Nativist Backlash',
          [
            'In booming port and industrial cities, newcomers clustered in ethnic enclaves such as Chinatown and Little Italy, where shared languages, mutual-aid associations, temples or churches, and small businesses cushioned discrimination and fostered vibrant cultural syncretism.',
            'Because long-distance labor migration was heavily male—especially among Chinese, Indian, and Italian sojourners—sending villages experienced significant home-front gender shifts as women took over farm management, household finances, and local trade.',
            'Economic anxieties among native-born workers and pseudoscientific racial fears ignited fierce nativism across settler societies, portraying Asian and southern/eastern European migrants as unassimilable threats to wages and national identity.',
            'Governments responded by erecting racialized border policies: the United States enacted the Chinese Exclusion Act (1882), barring Chinese laborers for decades, while Australia’s 1901 White Australia Policy used dictation tests to exclude non-European immigrants.',
            'By the 1920s, settler nations further institutionalized exclusion through strict national-origin immigration quotas, demonstrating that even as industrial empires integrated global markets for goods and capital, they hardened racial borders against human movement.'
          ],
          [
            ['ethnic enclaves', 'Urban neighborhoods where immigrants of a shared nationality or culture concentrated, providing housing, jobs, mutual aid, and familiar institutions.'],
            ['Chinatown', 'Prominent Chinese immigrant neighborhoods in cities such as San Francisco, New York, Singapore, and Melbourne that served as commercial and cultural hubs.'],
            ['nativism', 'Political hostility toward immigrants driven by fears of job competition, cultural change, and racial prejudice among native-born citizens.'],
            ['Chinese Exclusion Act (1882)', ' landmark U.S. federal law suspending Chinese labor immigration and barring Chinese immigrants from naturalized citizenship.'],
            ['White Australia Policy', 'A suite of 1901 Australian laws—centered on a European-language dictation test—designed to block Asian and Pacific Islander immigration.'],
            ['cultural syncretism', 'The blending of immigrant traditions, cuisines, religions, and languages with host-society practices to create new hybrid cultural forms.'],
            ['Little Italy', 'Italian immigrant urban neighborhoods in North and South American cities anchored by mutual-aid societies, parishes, and family businesses.'],
            ['home-front gender shifts', 'Changes in women’s economic and social roles in sending communities when large numbers of men migrated abroad for wage labor.'],
            ['immigration quotas', 'Numerical caps established by governments—especially in the 1920s U.S.—that sharply restricted entry based on national origin.'],
            ['racialized border policies', 'State laws and screening systems designed to restrict mobility and citizenship along racial or ethnic lines.']
          ],
          [],
          [
            P(
              'Chinese Merchant Petition Against Exclusion (San Francisco, 1882)',
              'Civic Petition (Comparing Viewpoints)',
              'Analyze how Chinese American merchants protested the Chinese Exclusion Act by citing U.S. treaty obligations and their contributions to commerce.'
            ),
            P(
              '1880s Nativist Political Cartoon Caption & Editorial Excerpt',
              'Nativist Propaganda (Comparing Viewpoints)',
              'Contrast the merchants’ constitutional arguments with nativist rhetoric portraying Chinese laborers as an unfair threat to white working-class wages.'
            )
          ]
        )
      ]
    )
  ]
};
