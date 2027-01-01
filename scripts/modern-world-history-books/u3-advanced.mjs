// u3-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 3
// Unit 3: Central & South America and European Unifications (~1780 – 1871)
// 2 chapters (Ch. 5–6), 4 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: Central & South America and European Unifications',
  summary:
    'A comparative seminar on nineteenth-century nation-building across the Atlantic world (~1780–1871): how Iberian colonial hierarchies, Bourbon centralism, and Napoleon’s invasion of Spain triggered Latin American independence movements that fractured into regional states amid persistent social inequality and British economic dominance, and how European nationalism evolved from the failed liberal Revolutions of 1848 into state-led wars of Italian and German unification.',
  chapters: [
    C(
      'Independence in Central & South America (~1780 – 1871)',
      "How did colonial hierarchies, Napoleon's invasion of Spain, and competing revolutionary visions shape independent nations across Central and South America—and why did social inequalities largely persist?",
      R({
        vocabCheck: [
          'Explain how the casta system and casta paintings codified racial and legal status across a Spanish Viceroyalty, sharpening resentment between peninsulares and creoles.',
          'Analyze why Bourbon Reforms and mercantilist trade restrictions alienated creole elites while simultaneously provoking Andean Indigenous uprisings such as Túpac Amaru II (1780).',
          'Trace how Napoleon’s invasion of Spain (1808) and the deposition of Ferdinand VII triggered a crisis of legitimacy that led colonial cities to form autonomous juntas.',
          'Contrast how Enlightenment influence inspired creole patriots while the Haitian example fueled a deep fear of social upheaval among slaveholding and landowning elites.',
          'Explain how the loyalist vs. patriot divide cut across racial and regional lines, allowing royalist armies to recruit mestizos, mulattos, and Indigenous troops early in the wars.',
          'Compare the radical, popular-coalition insurgencies of Miguel Hidalgo (Grito de Dolores (1810)) and José María Morelos with the conservative settlement forged by Agustín de Iturbide.',
          'Trace the continental campaigns of Simón Bolívar, José de San Martín, and Bernardo O’Higgins from the Guayaquil Conference (1822) to the Battle of Ayacucho (1824).',
          'Explain why Gran Colombia (culminating in the Gran Colombia breakup (1830)) and the United Provinces of Central America fractured under caudillos, while Brazil’s constitutional monarchy (Brazil) under Dom Pedro I (Brazil) preserved territorial unity and caused an abolition delay in Brazil (1888).',
          'Analyze how the Monroe Doctrine (1823), British economic influence, and structural economic dependency reshaped Latin America’s integration into the global economy after political independence.'
        ],
        timelineOrder: [
          '1780–1781: Túpac Amaru II (1780) leads major Andean Indigenous uprisings against Bourbon Reforms, coerced labor, and colonial taxation, leaving creole elites wary of mass mobilization from below.',
          '1808–1810: Napoleon’s invasion of Spain (1808) ousts Ferdinand VII, shattering imperial legitimacy and sparking urban juntas in South America alongside Miguel Hidalgo’s Grito de Dolores (1810) in New Spain.',
          '1815–1819: Amid fierce loyalist vs. patriot warfare, Simón Bolívar diagnoses colonial divisions in the Jamaica Letter (1815) and outlines republican centralization in the Angostura Address (1819).',
          '1821–1824: Agustín de Iturbide secures Mexican independence (1821), Dom Pedro I (Brazil) declares Brazil’s independence as a constitutional monarchy (1822), Bolívar and San Martín meet at the Guayaquil Conference (1822), and patriot forces win the Battle of Ayacucho (1824).',
          '1823–1830: The United States issues the Monroe Doctrine (1823) as British economic influence expands through loans and trade, while regional rivalries trigger the Gran Colombia breakup (1830) and later fragmentation of the United Provinces of Central America.',
          '1830s–1888: Caudillos consolidate regional power across Spanish-speaking republics amid persistent casta-era social inequalities, while Brazil’s empire preserves slavery until the late abolition delay in Brazil (1888).'
        ],
        visualAnalysis: [
          'Examine the Casta System Social Pyramid (hist-g10-u3-casta-pyramid): Compare the legal privileges, administrative access, and demographic proportions of peninsulares, creoles, mestizos, mulattos, Indigenous peoples, and enslaved Africans. How does this visual hierarchy explain why creoles sought political separation from Spain while fearing the social revolution exemplified by Haiti?',
          'Analyze the Latin American Independence Campaigns & Fragmentation Map (hist-g10-u3-latam-independence-map): Trace the converging routes of Simón Bolívar and José de San Martín toward Peru alongside the post-1824 political boundaries of Gran Colombia and the United Provinces of Central America. How do Andean mountain barriers and coastal-highland divides help explain why continental unity collapsed by 1830?'
        ],
        sourceAnalysis: [
          'Compare Simón Bolívar’s Jamaica Letter (1815) with a Spanish royalist / colonial decree condemning rebellion: How does Bolívar frame creoles as both victims of mercantilist exclusion and reluctant heirs to imperial governance, whereas royalist authorities portray patriot juntas as illegitimate treason against Ferdinand VII and social order?',
          'Compare Father Miguel Hidalgo’s Grito de Dolores (1810) with Simón Bolívar’s Angostura Address (1819): How do these two patriot texts diverge in their target audience, treatment of racial and class grievances, and vision for constitutional authority—and what do those differences reveal about why Latin American revolutions produced both radical popular uprisings and elitist republics?'
        ],
        checkUnderstanding: [
          'Explain why Napoleon’s invasion of Spain (1808) acted as the decisive external catalyst for Spanish American independence, whereas Bourbon Reforms and Túpac Amaru II (1780) had previously exposed internal imperial strains without breaking Spanish rule.',
          'Analyze how the Haitian example and fear of social upheaval shaped creole revolutionary strategy in both Spanish America and Brazil, encouraging elite-led transitions or conservative compromises such as Agustín de Iturbide’s Plan of Iguala and Dom Pedro I’s constitutional monarchy (Brazil).',
          'Evaluate the structural causes behind the Gran Colombia breakup (1830) and the collapse of the United Provinces of Central America, emphasizing mountainous geography, rival regional elites, and the rise of caudillos.',
          'Assess the extent to which independence transformed Latin America’s economic and social order: why did British economic influence and economic dependency quickly replace Spanish mercantilism while casta-era land and labor hierarchies endured?'
        ],
        discussion: [
          'Structured Debate 1 — Revolution or Conservative Continuity?: Were the Latin American wars of independence primarily radical anticolonial revolutions inspired by Enlightenment influence, or conservative creole maneuvers designed to capture state power while preserving social hierarchy and preventing another Haiti?',
          'Structured Debate 2 — Geography vs. Leadership in Post-Independence Fragmentation: Did Gran Colombia and the United Provinces of Central America fracture mainly because of insurmountable mountainous geography and poor communications, or because rival regional elites and caudillos prioritized local patronage over constitutional federation?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Analyze continuities and changes in Latin American social hierarchies and external economic relationships between 1780 and 1871. Using concepts from the Jamaica Letter (1815), Grito de Dolores (1810), and Angostura Address (1819), evaluate how creole elites, caudillos, and monarchs navigated independence—and explain why political separation from Iberia coincided with persistent racialized inequality and rising British economic influence.'
      }),
      [
        S(
          'Colonial Hierarchies & the Trigger for Independence',
          [
            'Spanish and Portuguese America were structured around a rigid casta system—visually cataloged in casta paintings—that ranked peninsulares, creoles, mestizos, mulattos, Indigenous peoples, and enslaved Africans by ancestry, legal privilege, and officeholding rights.',
            'Eighteenth-century Bourbon Reforms tightened imperial taxation and administrative control across each Viceroyalty while reinforcing mercantilist trade restrictions, alienating creole elites and sparking massive Andean Indigenous uprisings such as Túpac Amaru II (1780) that left elites terrified of mass revolt.',
            'Although Enlightenment influence circulated among educated creoles, the Haitian example (1791–1804) generated an acute fear of social upheaval, causing many property owners to hesitate before challenging colonial order.',
            'The decisive trigger arrived with Napoleon’s invasion of Spain (1808) and the forced abdication of Ferdinand VII: claiming loyalty to the deposed king, creole-dominated urban juntas seized local authority and initiated a bitter loyalist vs. patriot divide across the empire.'
          ],
          [
            ['casta system', 'Racialized colonial social hierarchy in Spanish America that tied legal rights, tribute obligations, and access to office to perceived European, Indigenous, and African ancestry.'],
            ['peninsulares', 'Iberian-born Spaniards who monopolized top royal, judicial, and ecclesiastical offices in the American colonies, fueling deep resentment among American-born elites.'],
            ['creoles', 'American-born individuals of Spanish descent (criollos) who owned major estates and mines yet were largely excluded from high imperial administration.'],
            ['mestizos', 'People of mixed Spanish and Indigenous ancestry who formed a growing, legally disadvantaged intermediate population in colonial cities and rural estates.'],
            ["Napoleon's invasion of Spain (1808)", 'French occupation of the Iberian Peninsula and replacement of the Spanish Bourbon king with Joseph Bonaparte, shattering imperial legitimacy across the Americas.'],
            ['juntas', 'Emergency governing councils formed in Spanish and American cities after 1808 to rule locally in the name of the deposed Ferdinand VII before pivoting toward full independence.'],
            ['mulattos', 'Colonial casta category designating people of mixed European and African ancestry, often restricted from elite guilds, higher education, and royal posts.'],
            ['Viceroyalty', 'Major territorial administrative unit of the Spanish Empire—such as New Spain, Peru, New Granada, and Río de la Plata—governed by a royal viceroy.'],
            ['mercantilist trade restrictions', 'Imperial economic regulations requiring colonies to trade exclusively with Spain through licensed ports, limiting creole commercial autonomy and raising import costs.'],
            ['Ferdinand VII', 'Spanish Bourbon monarch deposed by Napoleon in 1808 and restored in 1814, whose refusal to accept constitutional limits drove wavering colonies toward full separation.'],
            ['Enlightenment influence', 'Circulation of Lockean, Montesquieuan, and Rousseauian critiques of absolutism and mercantilism among creole intellectuals, seminaries, and print networks.'],
            ['Haitian example', 'The 1791–1804 enslaved-led revolution in Saint-Domingue that abolished slavery and created Haiti, inspiring oppressed groups while terrifying slaveholding creole elites.'],
            ['Túpac Amaru II (1780)', 'José Gabriel Condorcanqui, an Indigenous kuraka (noble) who led a massive 1780–1781 rebellion in Peru against forced labor, sales taxes, and corrupt royal officials.'],
            ['Andean Indigenous uprisings', 'Widespread late-eighteenth-century revolts across Peru and Upper Peru (Bolivia) protesting Bourbon fiscal extraction and the mita labor draft.'],
            ['Bourbon Reforms', 'Eighteenth-century Spanish imperial overhaul aimed at centralizing royal authority, curbing creole officeholding, and maximizing colonial silver and tax revenues.'],
            ['casta paintings', 'Eighteenth-century Mexican and Andean visual series depicting mixed-race family groupings to classify colonial populations and reinforce elite racial boundaries.'],
            ['fear of social upheaval', 'Creole and peninsular anxiety that anticolonial mobilization could spiral into Indigenous, mestizo, or enslaved insurrections destroying property and racial privilege.'],
            ['loyalist vs. patriot divide', 'Fractured civil conflict across Spanish America in which royalist coalitions (often backed by regional Indigenous, Black, or conservative groups) fought pro-independence patriots.']
          ],
          ['hist-g10-u3-casta-pyramid'],
          [
            P(
              "Simón Bolívar's Jamaica Letter (1815)",
              'Political Epistle (Comparing Viewpoints)',
              'Written in exile after royalist victories, Bolívar argues that Spain’s mercantilist exclusion left creoles in a state of “passive tyranny” without self-governing experience. Compare his case for republican independence with royalist warnings against rebellion.'
            ),
            P(
              'Spanish Royalist Decree Condemning Insurgent Juntas (c. 1810–1815)',
              'Imperial Proclamation (Comparing Viewpoints)',
              'Issued by colonial viceregal authorities, this decree denounces patriot juntas as treasonous usurpations against Ferdinand VII that threaten religion, property, and social peace. Contrast royalist appeals to order with Bolívar’s indictment of imperial monopoly.'
            )
          ]
        ),
        S(
          "Mexico, South America & Brazil's Paths to Independence",
          [
            'In Mexico, independence began as a mass social rebellion under Father Miguel Hidalgo’s Grito de Dolores (1810) and continued under José María Morelos, but creole elites recoiled from radical land and racial reform until conservative royalist officer Agustín de Iturbide forged a compromise coalition in 1821.',
            'Across South America, Simón Bolívar liberated the north while José de San Martín and Bernardo O’Higgins freed the Río de la Plata and Chile; after their strategic impasse at the Guayaquil Conference (1822), Bolívar’s forces sealed Spanish defeat at the Battle of Ayacucho (1824).',
            'Post-independence federations quickly fractured: mountainous geography, poor transport links, and rival regional elites led to the Gran Colombia breakup (1830) and the splintering of the United Provinces of Central America, empowering strongman caudillos.',
            'Brazil followed a contrasting, elite-managed path: fleeing Napoleon, the Portuguese court relocated to Rio de Janeiro, and in 1822 Dom Pedro I (Brazil) declared an independent constitutional monarchy (Brazil) that preserved territorial unity and slavery—resulting in an extraordinary abolition delay in Brazil (1888).',
            'While the U.S. Monroe Doctrine (1823) warned European powers against recolonization, Great Britain replaced Spain economically—extending loans, dominating shipping, and flooding local markets with industrial textiles, creating long-term British economic influence and economic dependency.'
          ],
          [
            ['Miguel Hidalgo', 'Creole parish priest who launched Mexico’s independence struggle in 1810 by mobilizing Indigenous and mestizo peasants against Spanish rule.'],
            ['Simón Bolívar', 'Venezuelan creole general and statesman (“El Libertador”) who led independence across northern South America and championed centralized republicanism.'],
            ['José de San Martín', 'Argentine military commander who liberated the Río de la Plata, crossed the Andes to free Chile, and initiated the campaign against royalist Peru.'],
            ['Gran Colombia', 'Short-lived republic (1819–1830) uniting modern Colombia, Venezuela, Ecuador, and Panama under Bolívar’s vision of continental strength.'],
            ['Dom Pedro I (Brazil)', 'Portuguese crown prince who broke with Lisbon in 1822 to become the first emperor of an independent, unified Brazil.'],
            ['caudillos', 'Charismatic military strongmen and regional landowners who dominated post-independence Spanish American politics through personal patronage and armed militias.'],
            ['José María Morelos', 'Mestizo priest and brilliant insurgent general who succeeded Hidalgo, advocating abolition of slavery, end of the casta system, and popular sovereignty before his execution in 1815.'],
            ['Agustín de Iturbide', 'Former royalist officer who allied with insurgents under the 1821 Plan of Iguala to secure Mexican independence as a conservative constitutional empire.'],
            ["Bernardo O'Higgins", 'Chilean independence leader and Supreme Director who partnered with San Martín’s Army of the Andes to defeat Spanish forces in Chile.'],
            ['United Provinces of Central America', 'Federal republic formed in 1823 by Guatemala, El Salvador, Honduras, Nicaragua, and Costa Rica that fractured into five states by 1838–1841.'],
            ['Monroe Doctrine (1823)', 'U.S. foreign policy declaration opposing new European colonization or intervention in the Americas, though initially enforced largely by British naval supremacy.'],
            ['British economic influence', 'Dominance of British merchants, banks, and Royal Navy trade networks across post-independence Latin America through sovereign loans and manufactured exports.'],
            ['economic dependency', 'Structural reliance of newly independent Latin American states on exporting raw commodities (coffee, sugar, silver, hides) while importing European manufactures and credit.'],
            ['Grito de Dolores (1810)', 'Miguel Hidalgo’s September 16, 1810 call to arms in Dolores, rallying parishioners against bad government and peninsular domination.'],
            ['Battle of Ayacucho (1824)', 'Decisive patriot victory in highland Peru led by Antonio José de Sucre under Bolívar’s command, ending major Spanish military rule in South America.'],
            ['Guayaquil Conference (1822)', 'Private 1822 summit between Bolívar and San Martín in Ecuador over Peru’s liberation and republican vs. monarchical government, ending with San Martín’s withdrawal.'],
            ['Gran Colombia breakup (1830)', 'Dissolution of Bolívar’s federation into Venezuela, Ecuador, and New Granada (Colombia) amid regional elite rivalries and Andean geographic barriers.'],
            ['constitutional monarchy (Brazil)', 'Brazil’s post-1822 imperial system under Dom Pedro I and Dom Pedro II, balancing a parliament with strong imperial reserve powers to maintain unity.'],
            ['abolition delay in Brazil (1888)', 'The persistence of chattel slavery in independent Brazil until the 1888 Golden Law, making Brazil the last nation in the Western Hemisphere to abolish slavery.']
          ],
          ['hist-g10-u3-latam-independence-map'],
          [
            P(
              "Father Miguel Hidalgo's Grito de Dolores (1810)",
              'Revolutionary Speech (Comparing Viewpoints)',
              'Delivered to a largely Indigenous and mestizo congregation, Hidalgo’s rallying cry frames independence as a moral struggle against peninsular oppression and tribute. Compare his populist mobilization with Bolívar’s cautious constitutionalism at Angostura.'
            ),
            P(
              "Simón Bolívar's Angostura Address (1819)",
              'Constitutional Address (Comparing Viewpoints)',
              'Addressing Venezuelan lawmakers, Bolívar warns that pure federalism is unsuited to a society scarred by Spanish despotism and racial divisions, advocating a strong executive and moral senate. Contrast his institutional caution with Hidalgo’s grassroots uprising.'
            )
          ]
        )
      ]
    ),
    C(
      'Revolutions of 1848 & European Unifications (~1815 – 1871)',
      'How did nationalism shift from failed liberal revolutions in 1848 to successful, state-led wars of unification in Italy and Germany?',
      R({
        vocabCheck: [
          'Contrast how conservatism after the Congress of Vienna attempted to restore dynastic order while liberalism and nationalism fueled a growing Congress of Vienna backlash.',
          'Distinguish between ethnic vs. civic nationalism and explain how Romantic nationalism shaped cultural identity across fragmented German and Italian states.',
          'Explain why Giuseppe Mazzini (Young Italy) envisioned a democratic Italian republic, and why his grassroots approach collided with monarchical conservatism.',
          'Trace how the Revolutions of 1848—the Springtime of Peoples—erupted across Europe over constitutional monarchy, universal male suffrage debates, and national self-determination.',
          'Analyze why the Frankfurt Parliament and other 1848 uprisings collapsed due to the failure of liberal coalitions and the military resilience of the German Confederation and Habsburg monarchy.',
          'Explain why nationalism unified Italy and Germany while simultaneously intensifying Austrian & Ottoman multi-ethnic tensions.',
          'Compare Camillo di Cavour’s Piedmont-Sardinia diplomacy under Victor Emmanuel II with Giuseppe Garibaldi’s Red Shirts campaign in southern Italy.',
          'Define Realpolitik and trace Otto von Bismarck’s use of the Zollverein (customs union), “Blood and Iron,” and industrial rail & military mobilization to forge the North German Confederation and German Empire (1871).',
          'Explain how the Danish War (1864), Austro-Prussian War (1866), Ems Dispatch, Franco-Prussian War (1870–71), and annexation of Alsace-Lorraine produced a decisive shift in European balance of power.'
        ],
        timelineOrder: [
          '1808: Napoleon’s invasion of Spain (1808) and wider Napoleonic conquests dissolve the Holy Roman Empire and spread constitutional and national ideas across Europe and the Americas (causal link: imperial crisis awakens nationalist politics).',
          '1824–1831: Patriot victory at the Battle of Ayacucho (1824) ends Spanish rule in South America, while in Europe Giuseppe Mazzini (Young Italy) launches his 1831 movement against Congress of Vienna conservatism.',
          '1848–1849: The Revolutions of 1848 (“Springtime of Peoples”) sweep France, Italy, Prussia, and the Austrian Empire; the Frankfurt Parliament drafts a German constitution but collapses amid the failure of liberal coalitions.',
          '1858–1861: Camillo di Cavour’s diplomacy for Piedmont-Sardinia and Giuseppe Garibaldi’s Red Shirts campaign unite most of Italy under King Victor Emmanuel II.',
          '1862–1866: Otto von Bismarck’s “Blood and Iron” speech inaugurates Realpolitik wars—the Danish War (1864) and Austro-Prussian War (1866)—excluding Austria and creating the North German Confederation.',
          '1870–1871: Bismarck’s Ems Dispatch helps provoke the Franco-Prussian War (1870–71); Prussian industrial rail & military mobilization secures victory, annexes Alsace-Lorraine, and proclaims the German Empire (1871) at Versailles, completing a shift in European balance of power.'
        ],
        visualAnalysis: [
          'Examine the European Revolutions & Unifications Timeline (hist-g10-u3-timeline) alongside the Unification of Italy & Germany Map (hist-g10-u3-unification-europe-map): Trace the territorial expansion of Piedmont-Sardinia (1859–1870) and Prussia (1864–1871), including the annexation of Alsace-Lorraine. Why did unifying these central European territories threaten both France and the multi-ethnic Austrian Empire?',
          'Analyze the Italian vs. German Unification Comparison Matrix (hist-g10-u3-italy-vs-germany-matrix): Compare leadership (Cavour & Garibaldi vs. Bismarck), economic foundations (northern industrial/commercial ties vs. the Zollverein (customs union)), military strategy, and post-unification constitutional structure. Which unification relied more heavily on popular volunteer mobilization versus state-directed military power?'
        ],
        sourceAnalysis: [
          'Compare Giuseppe Mazzini’s “Young Italy” manifesto (1831) with Klemens von Metternich’s conservative defense of order: How does Mazzini link national self-determination to popular sovereignty and moral duty, whereas Metternich portrays liberalism and nationalism as contagious threats to European peace and dynastic legitimacy?',
          'Compare Otto von Bismarck’s “Blood and Iron” speech (1862) with Giuseppe Garibaldi’s appeal to Italian volunteers: How do both leaders reject the parliamentary idealism of 1848 in favor of decisive action, yet differ sharply in their relationship to state bureaucracy, dynastic monarchy, and popular revolution?'
        ],
        checkUnderstanding: [
          'Explain why the Revolutions of 1848 initially succeeded across major European capitals yet collapsed within eighteen months, focusing on divisions over universal male suffrage debates, class splits between liberals and workers, and loyal imperial armies.',
          'Analyze why nationalism functioned as a unifying force in Italy and Germany (where shared language and economic integration like the Zollverein favored consolidation) while acting as a destabilizing, centrifugal force inside the Austrian and Ottoman empires.',
          'Evaluate how Camillo di Cavour and Otto von Bismarck practiced Realpolitik—subordinating liberal constitutionalism to pragmatic alliances, calculated wars, and state-led industrial mobilization.',
          'Explain how the creation of the German Empire (1871) and the French loss of Alsace-Lorraine triggered a lasting shift in European balance of power that reshaped diplomacy leading toward the late nineteenth century.'
        ],
        discussion: [
          'Structured Debate 1 — Idealism vs. Realpolitik: Could Italy or Germany ever have unified through the parliamentary liberalism of Giuseppe Mazzini and the 1848 Frankfurt Parliament, or was state-directed Realpolitik (“Blood and Iron”) the only realistic path against entrenched dynastic empires?',
          'Structured Debate 2 — Nationalism as Unifier or Destroyer?: Why did nineteenth-century nationalism successfully build cohesive nation-states in Western and Central Europe while threatening to tear apart multi-ethnic empires like Austria-Hungary and the Ottoman Empire?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare how nationalism operated as a political force in Europe (culminating in the German Empire of 1871) versus in Latin America (resulting in the breakup of Gran Colombia and the United Provinces of Central America). Using evidence from Mazzini, Metternich, Bismarck, and Bolívar, evaluate why state capacity, economic integration (such as the Zollverein), geography, and elite coalitions produced consolidation in Germany but fragmentation in post-independence Spanish America.'
      }),
      [
        S(
          'Nationalism & the Revolutions of 1848',
          [
            'Following 1815, conservatism anchored the Congress of Vienna settlement, but mounting Congress of Vienna backlash fueled liberalism and nationalism—movements demanding constitutional government and the alignment of cultural identity with a sovereign nation-state.',
            'Thinkers and activists debated competing visions of belonging: Romantic nationalism celebrated shared folklore, history, and language—often hardening into ethnic vs. civic nationalism—while Giuseppe Mazzini (Young Italy) championed a democratic, moral republic.',
            'In 1848, economic hardship, food shortages, and universal male suffrage debates ignited the Revolutions of 1848 (the “Springtime of Peoples”) across France, Italy, Prussia, and the Habsburg lands, forcing rulers to concede temporary reforms or constitutional monarchy charters.',
            'Yet the failure of liberal coalitions doomed the 1848 uprisings: middle-class liberals feared radical workers, the Frankfurt Parliament lacked an army to enforce a unified German crown, and conservative monarchs regained control of the German Confederation.',
            'Crucially, while nationalism pointed toward consolidation in Italy and Germany, it began destabilizing multi-ethnic empires by sharpening Austrian & Ottoman multi-ethnic tensions among Hungarians, Czechs, Slavs, and Balkan nationalities.'
          ],
          [
            ['nationalism', 'Political ideology holding that a people united by shared culture, language, history, or civic loyalty should govern itself within an independent nation-state.'],
            ['liberalism', 'Nineteenth-century political and economic doctrine advocating constitutional limits on monarchy, civil liberties, rule of law, and freer markets.'],
            ['conservatism', 'Post-1815 political philosophy defending hereditary monarchy, established churches, aristocratic hierarchy, and gradual rather than revolutionary change.'],
            ['Revolutions of 1848', 'Wave of interconnected liberal, democratic, and nationalist uprisings across Europe in 1848–1849 that briefly toppled ministries before conservative forces suppressed them.'],
            ['nation-state', 'A sovereign political entity whose territorial borders largely coincide with a self-identifying national community.'],
            ['Congress of Vienna backlash', 'Growing liberal and nationalist resistance against the 1815 diplomatic settlement that restored conservative monarchies and divided peoples across dynastic borders.'],
            ['Frankfurt Parliament', 'All-German elected assembly of 1848–1849 that drafted a liberal constitution for a unified Germany but failed when Prussia’s king refused its crown.'],
            ['Giuseppe Mazzini (Young Italy)', 'Italian nationalist writer and revolutionary (1805–1872) who founded Young Italy in 1831 to inspire a unified, democratic Italian republic through popular insurrection.'],
            ['German Confederation', 'Loose association of 39 German states—including Prussia and Austria—created in 1815 to coordinate defense and suppress revolutionary movements.'],
            ['constitutional monarchy', 'System of government in which a monarch’s authority is bounded by a written constitution and shared with an elected legislature.'],
            ['Romantic nationalism', 'Cultural movement emphasizing shared folklore, medieval heritage, native language, and emotional attachment to the homeland as the soul of a nation.'],
            ['ethnic vs. civic nationalism', 'Distinction between defining the nation by shared ancestry, language, and blood (ethnic) versus shared constitutional rights and political allegiance (civic).'],
            ['Springtime of Peoples', 'Contemporary nickname for the early months of 1848 when simultaneous revolts across Europe seemed to herald an era of popular liberty and national awakening.'],
            ['failure of liberal coalitions', 'Breakdown of 1848 revolutionary alliances as moderate property-owning liberals split from working-class radicals and competing ethnic nationalities.'],
            ['Austrian & Ottoman multi-ethnic tensions', 'Destabilizing nationalist demands by Hungarians, Slavs, Italians, Greeks, and Balkan peoples inside sprawling multi-ethnic empires ruled from Vienna and Istanbul.'],
            ['universal male suffrage debates', 'Contested 1848 arguments over whether voting rights should extend to all adult men regardless of property—a demand embraced by radicals and feared by moderate liberals.']
          ],
          ['hist-g10-u3-timeline'],
          [
            P(
              'Giuseppe Mazzini’s "Young Italy" Manifesto (1831)',
              'Nationalist Manifesto (Comparing Viewpoints)',
              'Writing in exile, Mazzini urges Italian youth to cast off Austrian domination and forge a single, egalitarian republic rooted in popular sovereignty. Compare his faith in moral national awakening with Metternich’s warning of revolutionary chaos.'
            ),
            P(
              'Klemens von Metternich’s Conservative Defense of Order (c. 1820–1848)',
              'Diplomatic Memorandum (Comparing Viewpoints)',
              'Austria’s chief minister argues that liberal constitutions and nationalist agitation undermine legitimate monarchy and plunge Europe into war. Contrast Metternich’s defense of dynastic stability with Mazzini’s revolutionary idealism.'
            )
          ]
        ),
        S(
          'Italian & German Unification',
          [
            'After 1848’s failure, Italian unification shifted to statecraft: Piedmont-Sardinia prime minister Camillo di Cavour forged a French alliance to expel Austria from northern Italy, while Giuseppe Garibaldi and his Red Shirts conquered southern Italy before yielding power to King Victor Emmanuel II.',
            'In Prussia, Minister-President Otto von Bismarck practiced Realpolitik—subordinating liberal parliamentary ideals to power politics—and famously declared that great questions would be settled not by speeches, but by “Blood and Iron.”',
            'Building on Prussia’s economic leadership in the Zollverein (customs union) and superior industrial rail & military mobilization, Bismarck engineered three calculated conflicts: the Danish War (1864), the Austro-Prussian War (1866) (creating the North German Confederation), and the Franco-Prussian War (1870–71), triggered in part by the edited Ems Dispatch.',
            'Prussia’s rapid victory over France led to the proclamation of the German Empire (1871) at Versailles and the annexation of Alsace-Lorraine, cementing a permanent shift in European balance of power that left France resentful and Europe’s diplomatic order transformed.'
          ],
          [
            ['Camillo di Cavour', 'Prime Minister of Piedmont-Sardinia (1810–1861) who modernized his state’s economy and used calculated diplomacy and alliances to unite northern and central Italy.'],
            ['Giuseppe Garibaldi', 'Charismatic Italian nationalist general (1807–1882) who led volunteer forces in South America and southern Italy before handing his conquests to Victor Emmanuel II.'],
            ['Red Shirts', 'Garibaldi’s volunteer army of roughly 1,000 patriots (“The Thousand”) whose 1860 expedition toppled Bourbon rule in Sicily and Naples.'],
            ['Otto von Bismarck', 'Prussian Junker statesman (1815–1898) and architect of German unification who served as Minister-President of Prussia and first Chancellor of the German Empire.'],
            ['Realpolitik', 'Pragmatic, unsentimental approach to politics and diplomacy based on calculated state interests and power rather than moral or ideological principles.'],
            ['German Empire (1871)', 'Federal imperial state proclaimed at Versailles in January 1871 under Kaiser Wilhelm I after Prussia’s victory over France.'],
            ['Piedmont-Sardinia', 'The most economically advanced and constitutional Italian kingdom, which served as the political and military engine of Italian unification.'],
            ['Victor Emmanuel II', 'King of Piedmont-Sardinia who became the first king of a unified Kingdom of Italy in 1861.'],
            ['Zollverein (customs union)', 'Prussian-led free-trade customs union (founded 1834) that eliminated internal tariffs among most German states while excluding Austria.'],
            ['"Blood and Iron"', 'Phrase from Bismarck’s 1862 budget speech asserting that German unification would be achieved through military force and industrial power rather than parliamentary votes.'],
            ['Austro-Prussian War (1866)', 'Seven-week conflict in which Prussia’s modernized army defeated Austria, ending Habsburg influence over Germany and establishing Prussian dominance.'],
            ['Franco-Prussian War (1870–71)', 'Decisive war between France and a Prussian-led German coalition that unified the southern German states with the north and toppled Napoleon III.'],
            ['Alsace-Lorraine', 'Resource-rich border territory annexed by the new German Empire from France in 1871, fueling decades of French revanchism.'],
            ['Danish War (1864)', 'Joint Austro-Prussian military campaign that seized the duchies of Schleswig and Holstein from Denmark, setting up future Austro-Prussian rivalry.'],
            ['Ems Dispatch', '1870 diplomatic telegram edited by Bismarck to sound insulting to both French and German publics, helping provoke France into declaring war.'],
            ['industrial rail & military mobilization', 'Prussia’s systematic use of state-coordinated railway timetables, breech-loading rifles, and Krupp steel artillery to outmaneuver Austrian and French armies.'],
            ['North German Confederation', 'Prussian-dominated federation of 22 German states north of the Main River formed in 1867 after Austria’s defeat.'],
            ['shift in European balance of power', 'Structural transformation of European diplomacy after 1871 as a unified, industrial German Empire eclipsed France and altered continental alliances.']
          ],
          ['hist-g10-u3-unification-europe-map', 'hist-g10-u3-italy-vs-germany-matrix'],
          [
            P(
              'Otto von Bismarck’s "Blood and Iron" Speech (1862)',
              'Parliamentary Address (Comparing Viewpoints)',
              'Addressing Prussian deputies during a constitutional deadlock over military budgets, Bismarck insists that Prussia’s borders are unsuited to healthy statehood and demands armed readiness. Compare his state-centered Realpolitik with Garibaldi’s volunteer appeal.'
            ),
            P(
              'Giuseppe Garibaldi’s Appeal to Italian Volunteers (1860)',
              'Revolutionary Proclamation (Comparing Viewpoints)',
              'Launching the Expedition of the Thousand, Garibaldi calls on ordinary Italians to join the Red Shirts and liberate southern Italy for national unity. Contrast his populist, volunteer-driven patriotism with Bismarck’s disciplined Prussian militarism.'
            )
          ]
        )
      ]
    )
  ]
};
