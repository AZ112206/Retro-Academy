// u3-honors.mjs — Grade 10 Modern World History [Honors], Unit 3
// Unit 3: Central & South America and European Unifications (~1780 – 1871)
// 2 chapters (Ch. 5, Ch. 6), 4 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: Central & South America and European Unifications',
  summary: 'Between roughly 1780 and 1871, Enlightenment ideals and Napoleonic upheaval sparked independence movements across Spanish and Portuguese America while nationalism reshaped Europe—evolving from the suppressed liberal Revolutions of 1848 into state-led wars of unification that forged Italy and the German Empire.',
  chapters: [
    C(
      'Independence in Central & South America (~1780 – 1871)',
      "How did colonial hierarchies, Napoleon's invasion of Spain, and competing revolutionary visions shape independent nations across Central and South America—and why did social inequalities largely persist?",
      R({
        vocabCheck: [
          'Explain how the casta system concentrated top offices in the hands of peninsulares while fueling resentment among creoles, mestizos, and mulattos.',
          'Why did mercantilist trade restrictions within each Spanish Viceroyalty convince creole elites that imperial rule was holding back colonial commerce?',
          "How did Napoleon's invasion of Spain (1808) and the removal of Ferdinand VII trigger the formation of local juntas across Spanish America?",
          'Compare how Enlightenment influence inspired creole constitutionalism while the Haitian example made many creole elites cautious about mobilizing enslaved people and castas.',
          'Contrast the social-revolutionary programs of Miguel Hidalgo and José María Morelos in Mexico with the conservative coalition later led by Agustín de Iturbide.',
          "Trace how Simón Bolívar, José de San Martín, and Bernardo O'Higgins coordinated campaigns across northern and southern South America—and why Gran Colombia and the United Provinces of Central America later fragmented.",
          'Explain how Dom Pedro I (Brazil) achieved independence through royal continuity rather than protracted anti-colonial war, preserving slavery and plantation hierarchies.',
          'How did caudillos, the Monroe Doctrine (1823), British economic influence, and ongoing economic dependency limit the democratic and economic autonomy of new Latin American republics?'
        ],
        timelineOrder: [
          "Napoleon's invasion of Spain (1808) deposes Ferdinand VII and disrupts Madrid's authority, prompting creole elites across Spanish America to form local juntas.",
          'Father Miguel Hidalgo issues the Grito de Dolores (1810), sparking a mass indigenous and mestizo uprising in New Spain that alarms both peninsulares and conservative creoles.',
          'Simón Bolívar outlines a vision of Spanish American republican unity in the Jamaica Letter (1815) and the Angostura Address (1819) as patriot armies liberate Venezuela and New Granada.',
          'Agustín de Iturbide secures Mexican independence (1821) and Dom Pedro I declares Brazilian independence (1822), while San Martín and Bolívar complete the liberation of Peru by 1824.',
          'The United States issues the Monroe Doctrine (1823) against European recolonization as Gran Colombia (1830) and the United Provinces of Central America (1838–1841) fracture under regional caudillos and British commercial dominance.'
        ],
        visualAnalysis: [
          'Examine the colonial social hierarchy diagram (hist-g10-u3-casta-pyramid). How did legal distinctions among peninsulares, creoles, mestizos, mulattos, Indigenous peoples, and enslaved Africans create competing—and often conflicting—goals during the wars for independence?',
          'Inspect the Latin American independence map (hist-g10-u3-latam-independence-map). How do the mountain barriers of the Andes and the distances separating former viceroyalties help explain why Gran Colombia and the United Provinces of Central America broke apart after independence?'
        ],
        checkUnderstanding: [
          'Why did creoles lead most Spanish American independence movements rather than peninsulares, and why did creole leaders frequently fear full-scale social revolution from below?',
          'How did external shocks in Europe—specifically the French Revolution, the Haitian Revolution, and Napoleon’s occupation of Spain—accelerate anti-colonial action in the Americas?',
          'Why did political fragmentation follow independence in Gran Colombia and Central America, and how did caudillos fill the resulting power vacuum?',
          'Even after winning political sovereignty from Spain and Portugal, why did most Latin American nations remain locked in economic dependency on Britain and the North Atlantic economy?'
        ],
        discussion: [
          'Simón Bolívar warned that Spanish America was "ungovernable" because colonial rule had denied creoles political experience while leaving deep racial divisions intact. To what extent did post-independence instability confirm—or result from—the choices of creole elites themselves?',
          'Compare Brazil’s relatively peaceful monarchical transition under Dom Pedro I with the prolonged wars in Mexico and Spanish South America. Which path produced greater short-term stability, and at what cost to social reform?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Mexico’s path to independence (from Hidalgo and Morelos’s popular uprising to Iturbide’s conservative compromise) with Brazil’s path under Dom Pedro I. Explain how colonial social hierarchies and elite fears of upheaval shaped both outcomes, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Colonial Hierarchies & the Trigger for Independence',
          [
            'Spanish and Portuguese America were organized around the casta system, a rigid legal and racial hierarchy that reserved top administrative and church offices in each Viceroyalty for European-born peninsulares while relegating American-born creoles, mestizos, mulattos, Indigenous peoples, and enslaved Africans to subordinate ranks.',
            'Creoles possessed landed wealth and education but resented both their exclusion from high office and Spain’s mercantilist trade restrictions, which forced colonies to trade exclusively through imperial ports and pay heavy taxes.',
            'Enlightenment influence circulated among creole elites through books and universities, yet the Haitian example—where enslaved Africans overthrew French rule and abolished slavery—made many creole landowners determined to win political autonomy without unleashing social revolution from below.',
            "The immediate trigger arrived with Napoleon's invasion of Spain (1808): when Napoleon deposed King Ferdinand VII and installed his brother Joseph Bonaparte on the Spanish throne, colonial elites refused to recognize French rule and established autonomous juntas claiming to govern in Ferdinand's name.",
            'When Ferdinand VII was restored in 1814 and attempted to reimpose absolutist control and mercantilist authority, loyalist juntas across Spanish America transformed into outright independence movements.'
          ],
          [
            ['casta system', 'A colonial Spanish American legal and social hierarchy that ranked individuals by perceived European, Indigenous, and African ancestry.'],
            ['peninsulares', 'Spanish-born elites living in the Americas who held the highest royal, military, and ecclesiastical offices.'],
            ['creoles', 'American-born descendants of Europeans who owned major estates and mines yet were largely barred from top imperial appointments.'],
            ['mestizos', 'People of mixed European and Indigenous ancestry who formed a growing segment of colonial artisans, farmers, and laborers.'],
            ["Napoleon's invasion of Spain (1808)", 'French military occupation that deposed the Spanish Bourbon monarchy, severing imperial legitimacy and sparking self-governing colonial juntas.'],
            ['juntas', 'Emergency governing committees formed by local elites in Spanish America after 1808 to rule in the absence of a legitimate Spanish monarch.'],
            ['mulattos', 'A colonial casta category for people of mixed European and African ancestry, subject to legal restrictions despite frequent roles as artisans and militia members.'],
            ['Viceroyalty', 'A vast colonial administrative province—such as New Spain, Peru, New Granada, or Río de la Plata—governed by a royal viceroy on behalf of the Spanish crown.'],
            ['mercantilist trade restrictions', 'Imperial economic policies requiring colonies to buy manufactured goods from and ship raw materials exclusively through the mother country.'],
            ['Ferdinand VII', 'Spanish monarch deposed by Napoleon in 1808 and restored in 1814, whose refusal to accept constitutional limits pushed colonial juntas toward full independence.'],
            ['Enlightenment influence', 'The spread of ideas about natural rights, popular sovereignty, and free trade among creole intellectuals in late-colonial Latin America.'],
            ['Haitian example', 'The precedent of the Haitian Revolution (1791–1804), which inspired enslaved and marginalized groups while terrifying creole elites who feared racial upheaval.']
          ],
          ['hist-g10-u3-casta-pyramid'],
          [
            P(
              'Simón Bolívar, Jamaica Letter (1815)',
              'Political Letter (Comparing Viewpoints)',
              'Analyze how Bolívar condemned Spanish mercantilist exclusion of creoles and argued that colonial subjects were denied the political experience needed for self-government.'
            ),
            P(
              'Spanish Royalist Decree Against Colonial Rebellion (c. 1810–1815)',
              'Imperial Proclamation (Comparing Viewpoints)',
              'Contrast Bolívar’s case for American sovereignty with royalist arguments that colonial juntas were treasonous threats to crown, church, and social order.'
            )
          ]
        ),
        S(
          "Mexico, South America & Brazil's Paths to Independence",
          [
            'In Mexico, Father Miguel Hidalgo launched the 1810 Grito de Dolores—a mass uprising of Indigenous and mestizo peasants demanding land and an end to peninsular rule—continued by José María Morelos until conservative creoles, fearing radical social reform after Spain’s 1820 liberal turn, backed general Agustín de Iturbide to secure independence in 1821 under elite control.',
            "In South America, Simón Bolívar led patriot forces across Venezuela, Colombia, and Ecuador while José de San Martín and Bernardo O'Higgins liberated the Río de la Plata, Chile, and coastal Peru, culminating in Spanish defeat by 1824.",
            'Bolívar’s dream of a unified Spanish American republic collapsed as Gran Colombia (1819–1830) and the United Provinces of Central America (1823–1841) fragmented due to mountainous geography, poor transport links, and rival regional elites unwilling to submit to distant capitals.',
            'Brazil followed a distinct monarchical path: after the Portuguese royal court fled Napoleon to Rio de Janeiro in 1807, Prince Pedro stayed behind and declared independence in 1822 as Emperor Dom Pedro I (Brazil), preserving territorial unity, aristocratic estates, and slavery until 1888.',
            'Across the newly independent republics, military strongmen known as caudillos dominated politics, while the U.S. Monroe Doctrine (1823) warned European powers against recolonization even as British economic influence—via loans, shipping, and manufactured imports—replaced Spanish mercantilism and locked the region into raw-material economic dependency.'
          ],
          [
            ['Miguel Hidalgo', 'Mexican parish priest who issued the Grito de Dolores in 1810, mobilizing Indigenous and mestizo crowds against Spanish rule before his capture and execution.'],
            ['Simón Bolívar', 'Venezuelan creole general and statesman ("The Liberator") who led independence campaigns across northern South America and envisioned a united Gran Colombia.'],
            ['José de San Martín', 'Argentine general who liberated the Río de la Plata, crossed the Andes to free Chile, and initiated the campaign against royalist Peru.'],
            ['Gran Colombia', 'Short-lived republic (1819–1830) uniting modern Colombia, Venezuela, Ecuador, and Panama under Bolívar before regional rivalries tore it apart.'],
            ['Dom Pedro I (Brazil)', 'Portuguese crown prince who declared Brazilian independence in 1822 and ruled as constitutional emperor, avoiding prolonged civil war and preserving slavery.'],
            ['caudillos', 'Charismatic military strongmen who ruled post-independence Latin American nations through personal patronage, regional armies, and authoritarian control.'],
            ['José María Morelos', 'Mestizo priest and Hidalgo’s successor who organized disciplined rebel armies and called for abolition of slavery, racial equality, and land reform in Mexico.'],
            ['Agustín de Iturbide', 'Conservative creole officer who forged an alliance between royalists and insurgents under the Plan of Iguala (1821) to win Mexican independence as a brief empire.'],
            ["Bernardo O'Higgins", 'Chilean patriot leader who partnered with José de San Martín to defeat Spanish forces in the Andes and served as Chile’s first head of state.'],
            ['United Provinces of Central America', 'Federation formed in 1823 after breaking from Mexico that fractured by 1841 into Guatemala, El Salvador, Honduras, Nicaragua, and Costa Rica.'],
            ['Monroe Doctrine (1823)', 'U.S. foreign policy declaration warning European powers not to recolonize newly independent nations in the Western Hemisphere.'],
            ['British economic influence', 'The dominant role of British merchants, banks, and naval power in financing and supplying post-independence Latin American economies.'],
            ['economic dependency', 'A structural condition in which newly independent states relied on exporting raw commodities and importing European manufactures and capital on unequal terms.']
          ],
          ['hist-g10-u3-latam-independence-map'],
          [
            P(
              'Father Miguel Hidalgo, Grito de Dolores (1810)',
              'Revolutionary Call to Arms (Comparing Viewpoints)',
              'Examine how Hidalgo appealed directly to Indigenous and mestizo villagers against Spanish oppression, triggering fears of class warfare among creole elites.'
            ),
            P(
              'Simón Bolívar, Angostura Address (1819)',
              'Constitutional Speech (Comparing Viewpoints)',
              'Contrast Hidalgo’s popular mobilization with Bolívar’s argument for a strong, centralized republic tailored to South America’s fragmented colonial society.'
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
          'Contrast how conservatism, liberalism, and nationalism competed to define Europe’s political order in the decades after 1815.',
          'Why did the Congress of Vienna backlash among students, urban workers, and middle-class reformers culminate in the Revolutions of 1848?',
          'Explain how Giuseppe Mazzini (Young Italy) envisioned a democratic nation-state, and why the Frankfurt Parliament failed to unify the German Confederation under a constitutional monarchy.',
          'How did Camillo di Cavour use diplomacy and Piedmont-Sardinia’s state institutions to advance Italian unification under King Victor Emmanuel II?',
          'Contrast Giuseppe Garibaldi and his Red Shirts with Cavour’s cautious statecraft—and explain why Garibaldi ultimately handed southern Italy over to Victor Emmanuel II.',
          'Define Realpolitik and explain how Otto von Bismarck combined Prussia’s Zollverein (customs union) with a policy of "Blood and Iron" to sideline Austrian influence.',
          'Trace how the Austro-Prussian War (1866) and the Franco-Prussian War (1870–71) enabled Prussia to proclaim the German Empire (1871) and annex Alsace-Lorraine.'
        ],
        timelineOrder: [
          'Following the Congress of Vienna (1815), Giuseppe Mazzini founds Young Italy (1831) to campaign for a unified Italian republic against conservative Austrian dominance.',
          'Economic distress and Congress of Vienna backlash ignite the Revolutions of 1848 across Europe; the Frankfurt Parliament drafts a liberal German constitution (1848–1849) but collapses without military backing.',
          'Camillo di Cavour aligns Piedmont-Sardinia with France to drive Austria out of Lombardy (1859), while Giuseppe Garibaldi’s Red Shirts conquer Sicily and Naples (1860) for Victor Emmanuel II.',
          'Otto von Bismarck applies Realpolitik and "Blood and Iron" to defeat Austria in the Austro-Prussian War (1866), dissolving the German Confederation in favor of a Prussian-led North German Confederation.',
          'Prussia’s victory in the Franco-Prussian War (1870–71) brings southern German states into the German Empire (1871), strips France of Alsace-Lorraine, and completes Italian unification with Rome.'
        ],
        visualAnalysis: [
          'Examine the European unification map (hist-g10-u3-unification-europe-map). Trace the territorial stages by which Piedmont-Sardinia expanded across the Italian peninsula and Prussia absorbed or allied with German states between 1859 and 1871—and note how both unifications altered the balance of power around Austria and France.'
        ],
        checkUnderstanding: [
          'Why did the Revolutions of 1848 fail to establish lasting liberal republics or unified nation-states in Italy and Germany despite widespread popular support?',
          'How did nationalism act as a unifying force in Piedmont-Sardinia and Prussia while simultaneously threatening to tear apart multi-ethnic empires like the Austrian Empire and Ottoman Empire?',
          'Why did Otto von Bismarck succeed where the Frankfurt Parliament had failed in unifying Germany, and what did that shift reveal about the triumph of Realpolitik over 1848 liberalism?',
          'How did the annexation of Alsace-Lorraine in 1871 create long-term Franco-German hostility that shaped European alliances into the twentieth century?'
        ],
        discussion: [
          'In 1848, European liberals believed constitutionalism and national self-determination would naturally reinforce one another. By 1871, unification had been achieved largely through royal armies, diplomacy, and war. Was 1848’s failure inevitable, or could grassroots nationalism have succeeded without state power?',
          'Evaluate Otto von Bismarck’s use of war as an instrument of statecraft in 1866 and 1870–71. Did Realpolitik stabilize central Europe by creating a powerful German Empire, or did it destabilize Europe by normalizing militarized diplomacy?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Italian unification (under Cavour, Garibaldi, and Victor Emmanuel II) with German unification (under Bismarck and Prussia). Explain how both movements shifted away from 1848 idealism toward state-led diplomacy and war, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Nationalism & the Revolutions of 1848',
          [
            'After Napoleon’s defeat in 1815, Europe’s great powers met at the Congress of Vienna to restore conservative monarchies and suppress revolutionary movements, sparking a prolonged Congress of Vienna backlash among liberals and nationalists.',
            'Three rival ideologies defined the era: conservatism sought to preserve hereditary monarchy and aristocratic order; liberalism demanded constitutions, civil liberties, and representative parliaments; and nationalism argued that each distinct people should govern its own sovereign nation-state.',
            'In 1831, Italian patriot Giuseppe Mazzini founded Young Italy to inspire a popular democratic republic, while German reformers sought to replace the loose, Austrian-dominated German Confederation with a unified constitutional monarchy.',
            'Crop failures, industrial unemployment, and political repression ignited the Revolutions of 1848 across France, the Italian states, Austria, and Germany; in Frankfurt, delegates to the Frankfurt Parliament drafted a liberal German constitution, only to collapse when Prussia’s king refused a "crown from the gutter" and conservative armies crushed the uprisings.',
            'While nationalism acted as a unifying force in divided lands like Italy and Germany, it simultaneously began to destabilize multi-ethnic empires—especially the Austrian Empire and Ottoman Empire—where Hungarians, Czechs, Slavs, and Greeks demanded autonomy or independence.'
          ],
          [
            ['nationalism', 'A political ideology holding that people sharing a common language, culture, and history constitute a nation that should govern itself as an independent state.'],
            ['liberalism', 'A 19th-century political philosophy advocating constitutional government, individual civil liberties, equality before the law, and elected parliaments.'],
            ['conservatism', 'A political ideology defending traditional monarchy, established churches, and aristocratic hierarchy against rapid revolutionary change.'],
            ['Revolutions of 1848', 'A wave of liberal, nationalist, and working-class uprisings across Europe in 1848–1849 that briefly shook monarchies before being suppressed by royal armies.'],
            ['nation-state', 'A sovereign political state whose borders largely coincide with the homeland of a single culturally or linguistically unified people.'],
            ['Congress of Vienna backlash', 'Popular and intellectual resistance to the 1815 post-Napoleonic settlement that restored conservative dynasties and divided Italian and German lands.'],
            ['Frankfurt Parliament', 'An elected assembly of German liberals (1848–1849) that drafted a constitution for a unified Germany but failed because it lacked military power.'],
            ['Giuseppe Mazzini (Young Italy)', 'Italian nationalist writer and revolutionary who founded Young Italy (1831) to campaign for a unified, democratic Italian republic.'],
            ['German Confederation', 'A loose association of 39 German states created in 1815 and dominated by Austria, too weak to satisfy nationalist demands for unity.'],
            ['constitutional monarchy', 'A system of government in which a monarch’s authority is limited by a written constitution and shared with an elected legislature.']
          ],
          [],
          [
            P(
              'Giuseppe Mazzini, "Young Italy" Manifesto (1831)',
              'Nationalist Manifesto (Comparing Viewpoints)',
              'Analyze how Mazzini framed national unity as a sacred moral duty of young citizens to overthrow foreign rule and build a free republic.'
            ),
            P(
              'Klemens von Metternich, Conservative Defense of European Order (1820s)',
              'Diplomatic Memorandum (Comparing Viewpoints)',
              'Contrast Mazzini’s nationalist idealism with Metternich’s warning that liberalism and nationalism would unleash chaos and shatter multi-ethnic empires.'
            )
          ]
        ),
        S(
          'Italian & German Unification',
          [
            'After 1848 failed, Italian unification shifted from Mazzini’s republican idealism to the pragmatic diplomacy of Camillo di Cavour, prime minister of Piedmont-Sardinia, who modernized his kingdom and allied with France to defeat Austria in 1859 and unite northern Italy under King Victor Emmanuel II.',
            'In 1860, revolutionary commander Giuseppe Garibaldi and his volunteer Red Shirts conquered Sicily and Naples, then voluntarily yielded southern Italy to Victor Emmanuel II to prevent civil war and secure a united Kingdom of Italy (completed with Venetia in 1866 and Rome in 1870).',
            'In Germany, Prussia’s economic integration through the Zollverein (customs union) had already linked German markets without Austria, giving Prussian minister-president Otto von Bismarck a powerful industrial base.',
            'Rejecting parliamentary idealism, Bismarck practiced Realpolitik—unsentimental power politics—and famously declared that great questions would be settled by "Blood and Iron," orchestrating wars with Denmark (1864) and Austria in the Austro-Prussian War (1866) to expel Austria from German affairs.',
            'Bismarck then provoked the Franco-Prussian War (1870–71), rallying southern German states behind Prussia to defeat France, proclaim the German Empire (1871) at Versailles, and annex the French border provinces of Alsace-Lorraine.'
          ],
          [
            ['Camillo di Cavour', 'Prime minister of Piedmont-Sardinia who used alliances, economic modernization, and war against Austria to unify northern Italy under the Savoy monarchy.'],
            ['Giuseppe Garibaldi', 'Charismatic Italian nationalist general who led the Expedition of the Thousand to liberate southern Italy and handed his conquests to Victor Emmanuel II.'],
            ['Red Shirts', 'Volunteer nationalist soldiers led by Giuseppe Garibaldi in 1860, recognizable by their red wool shirts, who toppled Bourbon rule in Sicily and Naples.'],
            ['Otto von Bismarck', 'Prussian minister-president and later German chancellor (1815–1898) who engineered German unification through diplomacy and three decisive wars.'],
            ['Realpolitik', 'Practical, power-centered politics focused on state interests and military leverage rather than ideological or moral principles.'],
            ['German Empire (1871)', 'The unified German nation-state proclaimed in January 1871 at Versailles under Prussian leadership, with King Wilhelm I as Kaiser and Bismarck as chancellor.'],
            ['Piedmont-Sardinia', 'The most industrialized and constitutionally governed Italian kingdom, which served as the diplomatic and military engine of Italian unification.'],
            ['Victor Emmanuel II', 'King of Piedmont-Sardinia who became the first king of a unified Italy in 1861 through the combined efforts of Cavour and Garibaldi.'],
            ['Zollverein (customs union)', 'A Prussian-led free-trade union founded in 1834 that eliminated internal tariffs among most German states while excluding Austria.'],
            ['"Blood and Iron"', 'Bismarck’s 1862 phrase asserting that German unification would be achieved through military force and industrial power rather than parliamentary speeches.'],
            ['Austro-Prussian War (1866)', 'Seven-week conflict in which Prussia defeated Austria, dissolved the German Confederation, and excluded Austria from German unification.'],
            ['Franco-Prussian War (1870–71)', 'War between Prussia and France that united southern German states with Prussia, toppled Napoleon III, and enabled the proclamation of the German Empire.'],
            ['Alsace-Lorraine', 'Resource-rich border territory annexed by the new German Empire from France in 1871, fueling decades of French desire for revenge.']
          ],
          ['hist-g10-u3-unification-europe-map', 'hist-g10-u3-italy-vs-germany-matrix'],
          [
            P(
              'Otto von Bismarck, "Blood and Iron" Speech (1862)',
              'Parliamentary Address (Comparing Viewpoints)',
              'Examine how Bismarck justified bypassing liberal budget objections by arguing that military strength—not 1848-style speeches—would decide Germany’s future.'
            ),
            P(
              'Giuseppe Garibaldi, Appeal to Italian Volunteers (1860)',
              'Revolutionary Proclamation (Comparing Viewpoints)',
              'Contrast Bismarck’s top-down state militarism with Garibaldi’s call for popular volunteer sacrifice to liberate southern Italy from foreign and Bourbon rule.'
            )
          ]
        )
      ]
    )
  ]
};
