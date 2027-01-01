// u6-honors.mjs — Grade 10 Modern World History [Honors], Unit 6
// Unit 6: World War I & the Interwar Era (1914 – 1939)
// 3 chapters (Ch. 13, Ch. 14, Ch. 15), 6 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: World War I & the Interwar Era',
  summary: 'Between 1914 and 1939, the industrialized great powers plunged into a global total war that shattered four empires, ignited the Russian Revolution, and produced a fragile postwar settlement—before the Great Depression destabilized democracies and opened the door to fascism, Stalinist totalitarianism, and renewed aggression.',
  chapters: [
    C(
      'World War I: Causes, Trench Warfare & Global Fronts (1914–1918)',
      'Why did a regional crisis in the Balkans escalate into a global industrial war, and how did total war transform both the battlefield and the home front?',
      R({
        vocabCheck: [
          'Explain how the long-term forces of militarism, alliances, imperialism, and nationalism combined with an industrial arms race to make Europe unstable before 1914.',
          'Trace how Europe divided into the Triple Entente and the Triple Alliance, and how those rival blocs evolved into the Allied Powers and Central Powers once fighting began.',
          'Explain why the Balkans ("powder keg") became the flashpoint of Europe and how Gavrilo Princip’s assassination of Archduke Franz Ferdinand triggered rapid military mobilization.',
          'Analyze Germany’s Schlieffen Plan and explain how its failure to knock out France quickly locked Germany into a protracted two-front war.',
          'Contrast the static attritional slaughter of trench warfare and no man’s land along the Western Front—including Verdun and the Somme—with the more mobile Eastern Front and the Gallipoli Campaign.',
          'Explain how industrial weapons such as machine guns, poison gas, tanks, and U-boats reshaped combat and drew the United States into the war after the sinking of the Lusitania and the Zimmermann Telegram.',
          'Analyze how total war transformed societies on the home front through rationing, propaganda, women in factories, and the deployment of colonial troops.',
          'Explain the historical context and human toll of the Armenian Genocide committed by the Ottoman government during World War I.'
        ],
        timelineOrder: [
          'Gavrilo Princip assassinates Archduke Franz Ferdinand in Sarajevo (June 1914), igniting the July Crisis in the Balkans ("powder keg") and triggering alliance mobilization.',
          'Germany executes the Schlieffen Plan through neutral Belgium (August 1914), but Allied forces halt the advance at the Battle of the Marne, locking the Western Front into trench warfare.',
          'German U-boats sink the RMS Lusitania (1915) as the Ottoman Empire launches the Gallipoli Campaign defense and carries out the Armenian Genocide.',
          'Industrial attrition peaks at Verdun and the Somme (1916), where machine guns, poison gas, and early tanks produce staggering casualties for minimal territorial gain.',
          'British intelligence intercepts the Zimmermann Telegram (1917), prompting the United States to join the Allied Powers as total war mobilization strains both sides.'
        ],
        visualAnalysis: [
          'Examine the World War I fronts map (hist-g10-u6-ww1-fronts-map). How did the geography of the Central Powers force Germany and Austria-Hungary into a two-front war, and why did the Allied Powers target the Ottoman Empire at the Gallipoli Campaign?',
          'Analyze the World War I casualties chart (hist-g10-u6-casualties-chart). What do the comparative military and civilian casualty figures across the Western Front, Eastern Front, and Ottoman territories reveal about the scale of industrial total war?'
        ],
        checkUnderstanding: [
          'Why did a localized Austro-Serbian crisis in July 1914 escalate within five weeks into a continent-wide war involving Britain, France, Russia, and Germany?',
          'How did the technological gap between defensive firepower (machine guns, barbed wire, artillery) and offensive tactics produce the stalemate of trench warfare on the Western Front?',
          'Why did both the Allied Powers and Central Powers rely on colonial troops, home-front rationing, and women in factories to sustain the war effort after 1915?',
          'How did German unrestricted submarine warfare (U-boats) and the Zimmermann Telegram shift U.S. public opinion and tip the balance of industrial resources toward the Allies?'
        ],
        discussion: [
          'Which of the M.A.I.N. causes—militarism, alliances, imperialism, or nationalism—bears the greatest responsibility for turning the 1914 Sarajevo assassination into a world war, and why?',
          'In what ways did World War I erase the traditional boundary between front-line soldiers and civilian populations?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting combat on the Western Front with the global and colonial fronts of World War I (such as the Eastern Front, Gallipoli, and campaigns in Africa and the Middle East). Explain how geography, industrial technology, and the mobilization of colonial troops shaped different experiences of the war, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'M.A.I.N. Causes & the Outbreak of War',
          [
            'By 1914, Europe’s great powers were locked in a volatile rivalry driven by four interlocking forces: militarism (glorifying armed strength and an intense Anglo-German naval and land arms race), entangling alliances, overseas imperialism, and competing waves of ethnic nationalism.',
            'Two rival diplomatic camps divided the continent: the Triple Entente (Britain, France, and Russia) faced the Triple Alliance (Germany, Austria-Hungary, and Italy), turning any regional dispute into a potential continental showdown.',
            'Southeastern Europe’s Balkans ("powder keg") simmered with Slavic nationalism backed by Russia against Austro-Hungarian rule; on June 28, 1914, Bosnian Serb nationalist Gavrilo Princip assassinated Austro-Hungarian heir Archduke Franz Ferdinand in Sarajevo.',
            'Although European diplomats dismissively labeled the Ottoman Empire the "Sick Man of Europe," Ottoman officials actively pursued modernization—from nineteenth-century Tanzimat legal and military reforms to the 1908 Young Turks constitutional revolution—to defend their sovereignty against European imperial pressure.',
            'Backed by Germany’s unconditional support, Austria-Hungary issued an ultimatum to Serbia, activating rigid railroad timetables of military mobilization across Russia, Germany, and France within days.',
            'Germany gambled on the Schlieffen Plan—invading neutral Belgium to knock out France before turning east against Russia—which brought Britain into the war, failed to capture Paris, and trapped the Central Powers in a grueling two-front war against the Allied Powers.'
          ],
          [
            ['militarism', 'The glorification of military power and readiness, leading European states to build massive standing armies and plan for rapid offensive strikes.'],
            ['alliances', 'Formal mutual-defense treaties among European powers that pledged nations to intervene militarily if an ally were attacked.'],
            ['imperialism', 'Competition among European industrial powers for overseas colonies, raw materials, and global prestige in Africa and Asia.'],
            ['nationalism', 'Intense pride in one’s nation or ethnic group, fueling both great-power rivalry and independence movements inside multiethnic empires.'],
            ['Triple Entente', 'The pre-1914 diplomatic alignment linking Great Britain, France, and Russia to counterbalance German power.'],
            ['Triple Alliance', 'The pre-1914 defensive pact joining Germany, Austria-Hungary, and Italy (though Italy later switched sides in 1915).'],
            ['Archduke Franz Ferdinand', 'Heir to the Austro-Hungarian throne whose assassination in Sarajevo on June 28, 1914 triggered the July Crisis.'],
            ['Balkans ("powder keg")', 'Southeastern European region of overlapping ethnic nationalisms and crumbling Ottoman authority where rival ambitions threatened to spark a wider war.'],
            ['Young Turks', 'Reformist Ottoman movement (Committee of Union and Progress) that led the 1908 revolution to restore the constitution, modernize the state, and centralize power before and during World War I.'],
            ['arms race', 'Competitive buildup of weapons, artillery, and dreadnought battleships—especially between Britain and Germany—prior to 1914.'],
            ['mobilization', 'The rapid assembly, equipping, and transport of reserve troops and supplies to war fronts according to strict railway timetables.'],
            ['Gavrilo Princip', 'Nineteen-year-old Bosnian Serb nationalist linked to the Black Hand who fatally shot Archduke Franz Ferdinand and his wife Sophie.'],
            ['Central Powers', 'The wartime coalition led by Germany and Austria-Hungary, later joined by the Ottoman Empire and Bulgaria.'],
            ['Allied Powers', 'The wartime coalition anchored by Britain, France, and Russia, later joined by Italy, Japan, and the United States.'],
            ['Schlieffen Plan', 'Germany’s prewar strategic blueprint to defeat France quickly via neutral Belgium before shifting troops east to face Russia.'],
            ['two-front war', 'Germany’s strategic dilemma of fighting the Allied Powers simultaneously on the Western Front in France and the Eastern Front against Russia.']
          ],
          ['hist-g10-u6-ww1-fronts-map'],
          [
            P(
              'Austro-Hungarian Ultimatum to Serbia & German "Blank Check" Pledge (July 1914)',
              'Diplomatic Correspondence (Comparing Viewpoints)',
              'Examine how Vienna and Berlin framed the Sarajevo assassination as an existential threat requiring decisive military action rather than diplomatic mediation.'
            ),
            P(
              'European Socialist Anti-War Manifesto Against Mobilization (July 1914)',
              'Political Resolution (Comparing Viewpoints)',
              'Contrast official alliance pledges with socialist and labor warnings that working-class soldiers were being marched into an imperialist war.'
            )
          ]
        ),
        S(
          'Trench Warfare, Total War & Global Fronts',
          [
            'After the Allied victory at the Battle of the Marne (September 1914) halted Germany’s advance, opposing armies dug hundreds of miles of fortified ditches across France and Belgium, locking the Western Front into brutal trench warfare separated by cratered no man’s land.',
            'Industrial killing technologies—rapid-fire machine guns, heavy artillery, barbed wire, chlorine and mustard poison gas, and early armored tanks—turned offensives at Verdun and the Somme into months-long battles of attrition with hundreds of thousands of casualties.',
            'While the Eastern Front remained more fluid as Russian armies clashed with German and Austro-Hungarian forces, the war became truly global: Allied and colonial troops fought in Africa, the Middle East, and the failed 1915 Gallipoli Campaign against the Ottoman Empire, where wartime paranoia and nationalism also culminated in the Armenian Genocide.',
            'At sea, British naval blockades starved the Central Powers while German U-boats sank Allied shipping—including the passenger liner Lusitania in 1915—and Germany’s 1917 Zimmermann Telegram proposing a Mexican-German alliance brought the United States into the war.',
            'Governments waged total war on the home front, mobilizing entire economies through rationing, state-directed industrial production, censorship, wartime propaganda, and millions of women in factories replacing conscripted men.'
          ],
          [
            ['trench warfare', 'Static combat from fortified networks of dug-in ditches where defenders held a decisive advantage over attacking infantry.'],
            ['Western Front', 'The 450-mile battle line stretching from the Swiss border through France and Belgium to the North Sea.'],
            ['Eastern Front', 'The vast, more mobile theater of war stretching from the Baltic Sea to the Black Sea where Germany and Austria-Hungary fought Russia.'],
            ['no man\'s land', 'The devastated strip of barbed wire, shell craters, and mud between opposing front-line trenches.'],
            ['total war', 'A conflict in which states mobilize all civilian, industrial, financial, and ideological resources for victory, blurring the line between soldier and civilian.'],
            ['propaganda', 'State-sponsored posters, films, and news campaigns designed to rally public morale, demonize enemies, and encourage enlistment or war bonds.'],
            ['machine guns', 'Water-cooled automatic weapons firing hundreds of rounds per minute that made massed infantry charges across open ground suicidal.'],
            ['poison gas', 'Chemical weapons—including chlorine, phosgene, and mustard gas—used to blind, choke, or burn entrenched soldiers.'],
            ['tanks', 'Armored, tracked vehicles introduced by Britain in 1916 to crush barbed wire and cross trenches under machine-gun fire.'],
            ['U-boats', 'German submarines that enforced a blockade around Britain by attacking Allied merchant and passenger ships.'],
            ['rationing', 'Government-mandated limits on civilian consumption of food, fuel, and clothing to prioritize supplies for front-line armies.'],
            ['Battle of the Marne', 'September 1914 counteroffensive in which French and British troops stopped the German advance short of Paris, ending hopes for a quick war.'],
            ['Verdun', 'Ten-month 1916 battle of attrition in northeastern France where French and German armies suffered over 700,000 combined casualties.'],
            ['Somme', '1916 Anglo-French offensive on the Western Front marked by nearly 60,000 British casualties on the first day alone.'],
            ['Gallipoli Campaign', 'Failed 1915–1916 Allied amphibious invasion of the Ottoman Dardanelles intended to knock the Ottoman Empire out of the war and open a sea route to Russia.'],
            ['Lusitania', 'British ocean liner torpedoed by a German U-boat in May 1915, killing nearly 1,200 civilians including 128 Americans.'],
            ['Zimmermann Telegram', 'Secret 1917 German diplomatic cable proposing a military alliance with Mexico against the United States, helping trigger U.S. entry into WWI.'],
            ['colonial troops', 'Millions of soldiers and laborers recruited from British, French, and German empires—including India, West and North Africa, and Indochina—to fight and supply global fronts.'],
            ['women in factories', 'The large-scale entry of women into munitions plants, transport, and agriculture to sustain industrial output while men fought at the front.'],
            ['Armenian Genocide', 'Systematic deportation and mass killing of roughly 1 to 1.5 million Armenians by the Ottoman Young Turk government between 1915 and 1918.']
          ],
          ['hist-g10-u6-casualties-chart'],
          [
            P(
              'Wilfred Owen, "Dulce et Decorum Est" & Front-Line Trench Letter (1917)',
              'War Poetry & Soldier Correspondence (Comparing Viewpoints)',
              'Analyze how front-line soldiers exposed the horror of poison gas and trench attrition, challenging romanticized notions of dying for one’s country.'
            ),
            P(
              'British & German Wartime Recruitment and War-Bond Posters (1914–1917)',
              'State Propaganda Posters (Comparing Viewpoints)',
              'Contrast soldiers’ disillusionment with official propaganda campaigns that appealed to honor, masculinity, and civilian sacrifice on the home front.'
            )
          ]
        )
      ]
    ),
    C(
      'The Russian Revolution & Postwar Settlement (1917–1924)',
      'How did World War I topple centuries-old empires and trigger the Russian Revolution, and why did the Treaty of Versailles leave Europe and the Middle East unstable?',
      R({
        vocabCheck: [
          'Explain how wartime military defeats, food shortages, and autocratic mismanagement under Tsar Nicholas II sparked the Russian Revolution (1917).',
          'Compare the dual power of the moderate Provisional Government and grassroots workers’ and soldiers’ councils known as soviets.',
          'Analyze how Vladimir Lenin and the Bolsheviks gained mass support with the slogan "Peace, Land, and Bread" and withdrew Russia from WWI via the Treaty of Brest-Litovsk.',
          'Trace how the Russian Civil War (Reds vs. Whites) consolidated communist power and led to the creation of the Soviet Union (USSR) and Lenin’s pragmatic New Economic Policy (NEP).',
          'Compare Woodrow Wilson’s idealistic Fourteen Points—including self-determination and the League of Nations—with the punitive agenda of the other Big Four leaders after the armistice (1918).',
          'Analyze the key provisions of the Treaty of Versailles, including the war guilt clause, massive reparations, and the demilitarization of Rhineland.',
          'Explain how the collapse of Ottoman & Austro-Hungarian Empires redrew Central Europe and enabled Britain and France to impose the Mandate System in the Middle East through the Sykes-Picot Agreement and the Balfour Declaration.'
        ],
        timelineOrder: [
          'Food riots and army mutinies force Tsar Nicholas II to abdicate in March 1917, leaving a fragile Provisional Government alongside grassroots soviets.',
          'Vladimir Lenin and the Bolsheviks seize power in the October 1917 Revolution, promising "Peace, Land, and Bread," and sign the Treaty of Brest-Litovsk (March 1918) to exit World War I.',
          'Following the armistice (1918), the Big Four negotiate the Treaty of Versailles (1919), imposing the war guilt clause, reparations, and the League of Nations.',
          'As the Allied Powers carve former Ottoman lands into the Mandate System under the Sykes-Picot Agreement framework, the Bolsheviks win the Russian Civil War (1918–1921) and launch the New Economic Policy (NEP).',
          'In 1922, the Bolsheviks formally establish the Soviet Union (USSR), while new borders across Central Europe and the Middle East generate lasting nationalist grievances.'
        ],
        visualAnalysis: [
          'Compare the maps of Europe in 1914 and 1920 (hist-g10-u6-europe-1914-vs-1920). Which four empires disappeared, which new nation-states emerged under the principle of self-determination, and why did German and Hungarian minorities remain inside new borders?',
          'Examine the Middle East mandates map (hist-g10-u6-middle-east-mandates). How did the Mandate System reflect the wartime Sykes-Picot Agreement between Britain and France rather than Arab aspirations for immediate independence?'
        ],
        checkUnderstanding: [
          'Why did the Russian Provisional Government lose popular legitimacy between March and October 1917 while Lenin’s Bolsheviks gained support?',
          'How did the New Economic Policy (NEP) help the Soviet Union (USSR) recover economically after the devastation of the Russian Civil War (Reds vs. Whites)?',
          'Why did Woodrow Wilson’s vision of self-determination and a League of Nations clash with French and British demands for security and reparations at Paris?',
          'How did contradictory British wartime pledges—including the Sykes-Picot Agreement and the Balfour Declaration—create long-term political conflict in the Middle East?'
        ],
        discussion: [
          'Was the October 1917 Bolshevik takeover an inevitable outcome of Russia’s collapse in World War I, or could the Provisional Government have survived if it had exited the war earlier?',
          'Did the Treaty of Versailles represent a fair reckoning for German aggression, or a "peace built on quicksand" that guaranteed future conflict?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting how the post-World War I peace settlement reshaped Central and Eastern Europe versus the Middle East. Explain how the principle of self-determination was applied differently in each region and how new borders and the Mandate System generated lasting instability, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The Russian Revolution & Birth of the Soviet Union',
          [
            'World War I shattered the Russian Empire: catastrophic battlefield losses, inflation, and urban bread shortages destroyed the authority of Tsar Nicholas II, forcing his abdication during the February/March phase of the Russian Revolution (1917).',
            'Power split between a moderate Provisional Government—which fatally chose to keep Russia in the war—and grassroots workers’ and soldiers’ councils called soviets.',
            'Returning from exile, Vladimir Lenin rallied war-weary soldiers, peasants, and factory workers around the Bolsheviks’ clear slogan—"Peace, Land, and Bread"—culminating in the October 1917 seizure of power.',
            'To secure their revolution, the Bolsheviks signed the harsh Treaty of Brest-Litovsk (1918), ceding vast western territories to Germany in order to exit World War I.',
            'After surviving the brutal Russian Civil War (Reds vs. Whites) and foreign interventions, Lenin replaced emergency "War Communism" with the mixed-market New Economic Policy (NEP) to revive agriculture and industry, formally establishing the Soviet Union (USSR) in 1922.',
            'Russia’s upheaval formed part of a wider early-twentieth-century wave of revolutions: alongside China’s 1911 overthrow of the Qing dynasty, the Mexican Revolution (1910–1920) ousted dictator Porfirio Díaz as peasant armies led by Emiliano Zapata and Pancho Villa fought for land and social justice.'
          ],
          [
            ['Russian Revolution (1917)', 'The twin upheavals of 1917—first toppling the tsarist autocracy in February/March and then bringing Lenin’s Bolsheviks to power in October.'],
            ['Tsar Nicholas II', 'The last Romanov emperor of Russia (r. 1894–1917), whose wartime failures and autocratic rule led to his abdication and later execution.'],
            ['Bolsheviks', 'The radical Marxist faction led by Vladimir Lenin that advocated an immediate socialist revolution led by a disciplined vanguard party.'],
            ['Vladimir Lenin', 'Revolutionary Marxist theorist and Bolshevik leader who engineered the October 1917 revolution and founded the Soviet state.'],
            ['Treaty of Brest-Litovsk', 'March 1918 peace treaty between Bolshevik Russia and the Central Powers that ended Russian participation in WWI at the cost of huge territorial losses.'],
            ['Soviet Union (USSR)', 'The Union of Soviet Socialist Republics, the world’s first communist federation, formally established in 1922 under Bolshevik rule.'],
            ['soviets', 'Elected councils of workers, peasants, and soldiers that emerged in 1917 as rival centers of revolutionary power.'],
            ['Provisional Government', 'The temporary liberal-moderate government formed after the tsar’s abdication that lost support by continuing the war and delaying land reform.'],
            ['Peace, Land, and Bread', 'Lenin’s concise 1917 slogan promising an immediate end to WWI, redistribution of noble estates to peasants, and food for starving cities.'],
            ['Russian Civil War (Reds vs. Whites)', 'Devastating 1918–1921 conflict in which the Bolshevik Red Army defeated anti-communist White armies, monarchists, and foreign forces.'],
            ['New Economic Policy (NEP)', 'Lenin’s 1921 economic retreat allowing limited private farming, small businesses, and market trade alongside state control of heavy industry.'],
            ['Mexican Revolution (1910–1920)', 'Decade-long social and political upheaval (1910–1920) that toppled Porfirio Díaz’s dictatorship and remade Mexico through agrarian, labor, and constitutional reforms.'],
            ['Emiliano Zapata', 'Agrarian revolutionary leader from southern Mexico whose "Plan of Ayala" demanded immediate redistribution of hacienda land to peasant communities.'],
            ['Pancho Villa', 'Charismatic northern Mexican revolutionary general whose División del Norte fought federal armies and championed land and social reform.']
          ],
          [],
          [
            P(
              'Vladimir Lenin, "April Theses" & "Peace, Land, and Bread" Appeals (1917)',
              'Revolutionary Program (Comparing Viewpoints)',
              'Analyze why Lenin rejected cooperation with the Provisional Government and called for all power to pass immediately to the soviets.'
            ),
            P(
              'Russian Provisional Government Declaration on Continuing the War (May 1917)',
              'Official State Statement (Comparing Viewpoints)',
              'Contrast Lenin’s promises with the Provisional Government’s argument that honoring Allied treaties and defending democracy required staying in World War I.'
            )
          ]
        ),
        S(
          'The Treaty of Versailles & Redrawn Borders',
          [
            'Following the armistice (1918) on November 11, leaders of the Big Four—U.S. President Woodrow Wilson, French Premier Georges Clemenceau, British Prime Minister David Lloyd George, and Italian Premier Vittorio Orlando—met in Paris to rebuild a shattered international order.',
            'Wilson championed his Fourteen Points, advocating open diplomacy, national self-determination, and a collective security body called the League of Nations, but European allies demanded security guarantees and financial compensation.',
            'The resulting Treaty of Versailles (1919) forced Germany to accept sole responsibility under the war guilt clause, pay crushing reparations, surrender colonies and borderlands, slash its military, and accept the demilitarization of Rhineland.',
            'Across Central and Eastern Europe, the collapse of Ottoman & Austro-Hungarian Empires produced new states such as Poland, Czechoslovakia, and Yugoslavia, though mixed ethnic populations left millions as vulnerable minorities.',
            'In the Middle East, Britain and France bypassed Arab independence pledges under the wartime Sykes-Picot Agreement to divide former Ottoman provinces into League-sanctioned territories under the Mandate System, while Britain’s 1917 Balfour Declaration heightened competing Zionist and Palestinian Arab national claims.'
          ],
          [
            ['armistice (1918)', 'The cease-fire agreement signed on November 11, 1918 that ended active fighting in World War I.'],
            ['Woodrow Wilson', 'U.S. President (1913–1921) who proposed the Fourteen Points and championed the League of Nations at the Paris Peace Conference.'],
            ['Fourteen Points', 'Wilson’s 1918 blueprint for a "peace without victory," emphasizing free trade, reduced armaments, self-determination, and international organization.'],
            ['League of Nations', 'The international organization created in 1919 to resolve disputes peacefully and prevent future wars, weakened by U.S. non-membership.'],
            ['Treaty of Versailles', 'The 1919 peace treaty imposed on Germany by the Allied Powers, imposing territorial losses, disarmament, reparations, and war guilt.'],
            ['reparations', 'Massive financial payments demanded from Germany to compensate Allied nations for World War I destruction and war pensions.'],
            ['war guilt clause', 'Article 231 of the Treaty of Versailles, which forced Germany and its allies to accept sole moral and legal responsibility for starting the war.'],
            ['self-determination', 'The principle that distinct ethnic and national groups have the right to choose their own sovereignty and form independent states.'],
            ['Big Four', 'The four chief Allied leaders at the 1919 Paris Peace Conference: Woodrow Wilson (USA), David Lloyd George (Britain), Georges Clemenceau (France), and Vittorio Orlando (Italy).'],
            ['demilitarization of Rhineland', 'Treaty provision barring German troops and fortifications from the western border region along the Rhine River to protect France.'],
            ['Mandate System', 'League of Nations arrangement granting Britain and France administrative control over former Ottoman and German colonies until deemed "ready" for self-rule.'],
            ['Balfour Declaration', '1917 British public letter expressing support for a "national home for the Jewish people" in Palestine alongside existing non-Jewish communities.'],
            ['Sykes-Picot Agreement', 'Secret 1916 Anglo-French deal outlining spheres of imperial control in the Arab provinces of the Ottoman Empire.'],
            ['collapse of Ottoman & Austro-Hungarian Empires', 'The postwar dissolution of two centuries-old multiethnic empires, creating new nation-states in Europe and mandates in the Middle East.']
          ],
          ['hist-g10-u6-europe-1914-vs-1920', 'hist-g10-u6-middle-east-mandates'],
          [
            P(
              'Woodrow Wilson, "The Fourteen Points" Address to Congress (January 1918)',
              'Presidential Speech (Comparing Viewpoints)',
              'Examine how Wilson envisioned a cooperative postwar order grounded in open diplomacy, self-determination, and collective security.'
            ),
            P(
              'German Delegation’s Formal Protest Against the Treaty of Versailles (May 1919)',
              'Diplomatic Protest (Comparing Viewpoints)',
              'Contrast Wilson’s ideals with German arguments that the dictated treaty violated the Fourteen Points, crippled Germany’s economy, and unfairly assigned sole war guilt.'
            )
          ]
        )
      ]
    ),
    C(
      'The Great Depression & Rise of Totalitarianism (1929–1939)',
      'How did the global economic collapse of the 1930s undermine democracies and enable fascist, communist, and militarist regimes to rise?',
      R({
        vocabCheck: [
          'Trace how postwar debt, Weimar Republic hyperinflation, and reliance on U.S. loans under the Dawes Plan linked European recovery to Wall Street before 1929.',
          'Explain how the 1929 stock market crash triggered bank failures, mass unemployment, and the global Great Depression (1929).',
          'Analyze how protectionism and retaliatory tariffs such as the U.S. Smoot-Hawley Tariff deepened the global downturn, and compare how Franklin D. Roosevelt used government intervention under the New Deal to stabilize democracy.',
          'Define totalitarianism and contrast fascist dictatorships under Benito Mussolini in Italy and Adolf Hitler’s Nazi Party in Germany with Joseph Stalin’s communist regime in the USSR.',
          'Trace how Hitler rose from writing Mein Kampf to consolidating total power through the Reichstag fire and stripping Jewish citizens of rights under the Nuremberg Laws.',
          'Explain how Stalin transformed the Soviet economy through Five-Year Plans and forced collectivization—causing the devastating Holodomor famine—while eliminating rivals in the Great Purge.',
          'Analyze how Japan’s Invasion of Manchuria (1931), the Spanish Civil War, and Germany’s Anschluss exposed the weakness of the League of Nations and led Britain and France to pursue appeasement at the Munich Agreement.'
        ],
        timelineOrder: [
          'Weimar Republic hyperinflation peaks in 1923 before the U.S.-backed Dawes Plan stabilizes German reparations, while Benito Mussolini consolidates fascist power in Italy.',
          'The U.S. stock market crash (October 1929) triggers bank failures, the Smoot-Hawley Tariff (1930), and the global Great Depression.',
          'Japan launches the Invasion of Manchuria (1931) as Joseph Stalin enforces Five-Year Plans, collectivization, and the Holodomor famine (1932–1933).',
          'Franklin D. Roosevelt launches the New Deal (1933) in the United States, while Adolf Hitler exploits the Reichstag fire (1933) and enacts the Nuremberg Laws (1935).',
          'Axis aggression escalates through the Spanish Civil War (1936–1939) and the Anschluss with Austria (1938), culminating in British and French appeasement at the Munich Agreement (1938).'
        ],
        visualAnalysis: [
          'Examine the Great Depression unemployment chart (hist-g10-u6-depression-unemployment). Compare unemployment trajectories in the United States, Germany, and Britain between 1929 and 1936, and explain why Germany’s economic collapse proved especially fatal to Weimar democracy.',
          'Analyze the totalitarian regimes comparison matrix (hist-g10-u6-totalitarian-matrix). Identify two structural similarities (such as secret police, propaganda, and single-party rule) and two ideological differences (such as class vs. race, and private property vs. state ownership) between fascism and Stalinism.'
        ],
        checkUnderstanding: [
          'Why did a financial crash on Wall Street in October 1929 rapidly become a worldwide Great Depression affecting Europe, Latin America, and colonial Asia?',
          'How did economic desperation and fear of communism help Adolf Hitler and the Nazi Party win mass support and dismantle Weimar democracy legally after 1933?',
          'In what ways did Stalin’s Five-Year Plans turn the USSR into an industrial powerhouse while inflicting immense human suffering through collectivization, the Holodomor, and the Great Purge?',
          'Why did Britain and France choose appeasement at the 1938 Munich Agreement rather than confronting Hitler militarily over Czechoslovakia?'
        ],
        discussion: [
          'Why did the United States and Britain respond to the Great Depression with democratic reforms like the New Deal, whereas Germany and Japan turned toward authoritarianism and military expansion?',
          'Was appeasement at Munich a catastrophic moral failure, or an understandable—if flawed—attempt by war-scarred democracies to buy time for rearmament?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting fascism in Mussolini’s Italy and Hitler’s Germany with Stalinist communism in the Soviet Union during the 1930s. Compare how each system used totalitarian control, economic policy, and scapegoating or class warfare to mobilize society, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The Great Depression & Global Economic Crisis',
          [
            'Postwar Europe’s fragile recovery rested on a circular credit chain: after Weimar Republic hyperinflation wiped out German savings in 1923, the U.S.-backed Dawes Plan stabilized German reparations with Wall Street loans that enabled Britain and France to repay U.S. war debts.',
            'When speculative trading collapsed in the October 1929 U.S. stock market crash, American banks recalled foreign loans, triggering cascading bank failures, industrial contraction, deflation in farm prices, and the global Great Depression (1929).',
            'Instead of coordinating relief, nations turned inward with economic protectionism: the 1930 U.S. Smoot-Hawley Tariff raised import duties to record highs, provoking retaliatory tariffs that shrank world trade by roughly two-thirds and pushed unemployment above 20–30 percent in major industrial economies.',
            'While democracies struggled with mass joblessness and political polarization, U.S. President Franklin D. Roosevelt rejected laissez-faire orthodoxy and launched the New Deal (1933), expanding federal government intervention through bank regulation, public works, and Social Security.',
            'Across Europe and Asia, however, the collapse of trade and credit discredited moderate parliamentary governments and fueled radical promises of national revival.'
          ],
          [
            ['Great Depression (1929)', 'The severe, decade-long global economic downturn of the 1930s marked by mass unemployment, collapsing trade, and banking crises.'],
            ['stock market crash', 'The October 1929 collapse of inflated Wall Street share prices ("Black Tuesday") that shattered investor confidence and triggered financial panic.'],
            ['unemployment', 'The percentage of workers unable to find paid jobs, which surged above 25 percent in the United States and 30 percent in Germany by 1932.'],
            ['inflation', 'A rapid, sustained rise in general price levels that erodes the purchasing power of currency.'],
            ['New Deal', 'Franklin D. Roosevelt’s sweeping 1933–1938 program of relief, economic recovery, and financial reform designed to stabilize U.S. capitalism.'],
            ['tariffs', 'Taxes imposed on imported goods, raised sharply during the 1930s in a misguided effort to shield domestic industries.'],
            ['Franklin D. Roosevelt', 'U.S. President (1933–1945) who restored public confidence through "fireside chats" and active federal management of the economy.'],
            ['Weimar Republic hyperinflation', 'The 1923 runaway collapse of the German mark’s value—driven by war debt and Ruhr occupation—that wiped out middle-class savings.'],
            ['Dawes Plan', 'The 1924 U.S.-brokered restructuring of German reparations using American loans, which tied European stability to Wall Street.'],
            ['Smoot-Hawley Tariff', '1930 U.S. law that raised tariffs on thousands of imports, triggering global retaliation and worsening the Great Depression.'],
            ['protectionism', 'Economic policy of restricting foreign imports through tariffs and quotas to favor domestic producers.'],
            ['bank failures', 'Widespread collapses of commercial banks when panicked depositors withdrew savings faster than institutions could cover them.'],
            ['government intervention', 'Active state involvement in regulating banks, funding public works, and providing social welfare to counter market collapse.']
          ],
          ['hist-g10-u6-depression-unemployment'],
          [
            P(
              'Franklin D. Roosevelt, First Inaugural Address (March 4, 1933)',
              'Presidential Address (Comparing Viewpoints)',
              'Examine how FDR urged Americans to reject fear, blamed reckless financial speculation, and called for bold executive action to put people back to work.'
            ),
            P(
              'League of Nations World Economic Survey on Depression Unemployment & Trade (1932–1933)',
              'International Economic Report (Comparing Viewpoints)',
              'Pair FDR’s national recovery message with global data showing how falling commodity prices, tariffs, and bank failures paralyzed economies worldwide.'
            )
          ]
        ),
        S(
          'Totalitarianism, Fascism & the Road to WWII',
          [
            'During the 1920s and 1930s, new regimes built systems of totalitarianism—one-party dictatorships that used terror, censorship, youth movements, and mass propaganda to control every aspect of public and private life.',
            'Right-wing fascism emerged first under Benito Mussolini in Italy (1922) and reached its most radical form under Adolf Hitler and the Nazi Party in Germany: drawing on the racist, ultranationalist blueprint of Mein Kampf, Hitler used the 1933 Reichstag fire to suspend civil liberties and enacted the antisemitic Nuremberg Laws (1935).',
            'In the Soviet Union, Joseph Stalin forged a communist totalitarian state: his Five-Year Plans rapidly industrialized the USSR, while forced agricultural collectivization crushed peasant resistance and triggered the lethal Holodomor famine in Ukraine, followed by the Great Purge of party rivals and military officers.',
            'Internationally, militarist and fascist powers shattered collective security: Japan’s Invasion of Manchuria (1931) exposed the League of Nations’ impotence, Germany and Italy tested new weapons backing Franco in the Spanish Civil War, and Hitler annexed Austria in the 1938 Anschluss.',
            'Hoping to avoid another catastrophic world war, Britain and France pursued appeasement—most famously signing the 1938 Munich Agreement that ceded Czechoslovakia’s Sudetenland to Hitler without Czech consent, only for Germany to seize the rest of Czechoslovakia and invade Poland in 1939.'
          ],
          [
            ['totalitarianism', 'A political system in which the state recognizes no limits to its authority and seeks total control over politics, economy, culture, and private life.'],
            ['fascism', 'A far-right, ultranationalist, authoritarian ideology that glorifies the state, military violence, and a supreme leader while suppressing democracy and communism.'],
            ['Benito Mussolini', 'Italian fascist dictator ("Il Duce," r. 1922–1943) who established Europe’s first fascist state and later allied with Nazi Germany.'],
            ['Adolf Hitler', 'Leader of the Nazi Party and dictator of Germany (1933–1945) whose racial ideology and expansionism sparked World War II in Europe and the Holocaust.'],
            ['Nazi Party', 'The National Socialist German Workers’ Party, which used propaganda, paramilitary violence, and nationalist grievances to dismantle the Weimar Republic.'],
            ['Joseph Stalin', 'Totalitarian leader of the Soviet Union (r. late 1920s–1953) who oversaw rapid state industrialization, forced collectivization, and mass political terror.'],
            ['Five-Year Plans', 'Stalin’s centralized economic blueprints setting ambitious state quotas for steel, coal, electricity, and heavy machinery at severe human cost.'],
            ['appeasement', 'The diplomatic policy of granting territorial concessions to an aggressive power in hopes of avoiding a wider war.'],
            ['Munich Agreement', 'September 1938 pact in which Britain and France allowed Nazi Germany to annex Czechoslovakia’s Sudetenland in exchange for Hitler’s pledge of peace.'],
            ['Mein Kampf', 'Adolf Hitler’s 1925 political manifesto outlining German racial supremacy, violent antisemitism, and the quest for eastern "living space" (Lebensraum).'],
            ['Reichstag fire', 'The February 1933 burning of Germany’s parliament building, which Hitler used as a pretext to pass emergency decrees banning opposition and civil rights.'],
            ['Nuremberg Laws', '1935 Nazi racial statutes that stripped German Jews of citizenship and prohibited marriage or relations between Jews and non-Jewish Germans.'],
            ['collectivization', 'Stalin’s policy of abolishing private peasant farms and consolidating them into state-controlled collective farms to fund industrialization.'],
            ['Great Purge', 'Stalin’s 1936–1938 campaign of show trials, executions, and Gulag imprisonment that eliminated real and imagined rivals in the Communist Party and Red Army.'],
            ['Holodomor', 'The man-made 1932–1933 famine in Soviet Ukraine—caused by forced grain requisitions and collectivization—that killed millions of Ukrainians.'],
            ['Spanish Civil War', '1936–1939 conflict between Spain’s Republican government and Francisco Franco’s Nationalists, serving as a military testing ground for Nazi Germany and Fascist Italy.'],
            ['Anschluss', 'Nazi Germany’s March 1938 annexation of Austria in direct violation of the Treaty of Versailles.'],
            ['Invasion of Manchuria (1931)', 'Imperial Japan’s seizure of northeastern China in 1931, demonstrating the League of Nations’ inability to halt armed aggression.']
          ],
          ['hist-g10-u6-totalitarian-matrix'],
          [
            P(
              'Neville Chamberlain, "Peace for Our Time" Speech After Munich (September 30, 1938)',
              'Diplomatic Statement (Comparing Viewpoints)',
              'Analyze how British Prime Minister Chamberlain defended the Munich Agreement as an honorable compromise that saved Europe from another world war.'
            ),
            P(
              'Winston Churchill, Speech to the House of Commons Against Appeasement (October 5, 1938)',
              'Parliamentary Speech (Comparing Viewpoints)',
              'Contrast Chamberlain’s optimism with Churchill’s warning that sacrificing Czechoslovakia was a total defeat that would only embolden further Nazi aggression.'
            )
          ]
        )
      ]
    )
  ]
};
