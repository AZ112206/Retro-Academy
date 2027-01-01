// u6-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 6
// Unit 6: World War I & the Interwar Era (1914 – 1939)
// 3 chapters (Ch. 13–15), 6 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: World War I & the Interwar Era',
  summary:
    'An advanced seminar on the global crisis of 1914–1939: how the M.A.I.N. alliance system and Balkan nationalism escalated into industrial total war across Europe, Africa, the Middle East, and the Pacific; how war exhaustion toppled dynastic empires and ignited the Russian Revolution while the Treaty of Versailles and Mandate System reshaped borders and anti-colonial politics; and how the Great Depression discredited liberal democracies and propelled fascist, Stalinist, and militarist totalitarianism toward World War II.',
  chapters: [
    C(
      'World War I: Causes, Trench Warfare & Global Fronts (1914–1918)',
      'Why did a regional crisis in the Balkans escalate into a global industrial war, and how did total war transform both the battlefield and the home front?',
      R({
        vocabCheck: [
          'Synthesize how militarism, alliances, imperialism, and nationalism interacted with Weltpolitik and the collapse of the Concert of Europe to turn Europe into a fragile diplomatic balance.',
          'Trace the diplomatic cascade of July 1914: from Slavic nationalism and Gavrilo Princip’s assassination of Archduke Franz Ferdinand in the Balkans ("powder keg") to Germany’s blank check (Germany), rigid mobilization timetables, and Germany’s Schlieffen Plan for a two-front war.',
          'Distinguish the opposing coalitions—Triple Entente vs. Triple Alliance before 1914, and Allied Powers vs. Central Powers once hostilities expanded.',
          'Explain how machine guns, poison gas, tanks, and barbed wire produced stalemate & attrition in trench warfare across no man\'s land on the Western Front after the Battle of the Marne, contrasting this with mobile offensives on the Eastern Front.',
          'Analyze the human and strategic toll of industrial battles of attrition at Verdun, the Somme, and the Gallipoli Campaign.',
          'Evaluate how naval blockade and U-boats warfare—including the sinking of the Lusitania and the Zimmermann Telegram—drew the United States into the war.',
          'Analyze how total war erased the boundary between soldiers and civilians through conscription, rationing, wartime censorship, propaganda, women in factories, and global economic mobilization.',
          'Assess the global reach of World War I beyond Europe, including colonial troops, the Arab Revolt, East Africa & Pacific theaters, and the Ottoman deportations and Armenian Genocide.'
        ],
        timelineOrder: [
          '1870s–1914: Industrial arms race, imperial competition under German Weltpolitik, and rival Triple Entente and Triple Alliance pacts undermine the collapse of the Concert of Europe (causal link: Rigid alliances and military planning replace flexible diplomacy).',
          'June–August 1914: Gavrilo Princip assassinates Archduke Franz Ferdinand in the Balkans ("powder keg"); Germany issues its blank check (Germany), triggering a diplomatic cascade of mobilization timetables and the Schlieffen Plan invasion of Belgium (causal link: Regional Slavic nationalism activates continental war plans).',
          'September 1914: Allied forces halt the German advance at the Battle of the Marne, locking the Western Front into trench warfare and stalemate & attrition while the Eastern Front remains more fluid.',
          '1915–1916: Ottoman deportations escalate into the Armenian Genocide, Allied forces suffer defeat in the Gallipoli Campaign, and industrial slaughter peaks at Verdun and the Somme while the British-backed Arab Revolt opens a Middle Eastern front.',
          '1915–1917: German U-boats sink the Lusitania (1915) and Berlin sends the Zimmermann Telegram (1917), pulling the United States into the Allied Powers coalition alongside colonial troops from Africa and Asia.',
          '1917–1918: Total war mobilization—conscription, rationing, women in factories, and wartime censorship—strains every belligerent until Allied economic superiority and fresh U.S. troops break the German stalemate.'
        ],
        visualAnalysis: [
          'Examine the WWI Global Fronts & Alliances Map (hist-g10-u6-ww1-fronts-map): Trace the geographic encirclement of the Central Powers between the Western Front and Eastern Front, the maritime chokepoints of the North Sea and Gallipoli Campaign, and the colonial theaters in East Africa & Pacific theaters and the Arab Revolt. How did geography shape Germany’s Schlieffen Plan and Britain’s naval blockade?',
          'Analyze the World War I Casualties & Mobilization Chart (hist-g10-u6-casualties-chart): Compare military and civilian deaths across Russia, Germany, France, Austria-Hungary, the Ottoman Empire, and the British Empire (including colonial troops). What does the ratio of mobilized forces to casualties reveal about industrial stalemate & attrition and total war?'
        ],
        sourceAnalysis: [
          'Compare the Austro-Hungarian Ultimatum to Serbia & German Alliance Pledge (July 1914) with European Anti-War & Socialist Critiques of Mobilization (1914): How do imperial diplomats frame the crisis around dynastic honor, Slavic nationalism, and treaty obligations, whereas socialist and pacifist critics argue that working-class conscripts are being sacrificed for capitalist imperialism and militarism?',
          'Compare a Trench Soldier’s Letter / Wilfred Owen Poetry Excerpt (1917–1918) with a Government Wartime Recruitment & Propaganda Poster (1914–1917): How do frontline accounts expose the industrialized horror of poison gas, machine guns, and no man\'s land to challenge patriotic slogans, while state propaganda deploys moral duty, atrocity stories, and gender expectations to sustain total war?'
        ],
        checkUnderstanding: [
          'Evaluate the relative weight of long-term structural causes (militarism, alliances, imperialism, nationalism, arms race) versus short-term July Crisis decisions (blank check (Germany), mobilization timetables, Schlieffen Plan) in explaining the outbreak of World War I.',
          'Explain why industrial technology favored the defense on the Western Front and how commanders’ doctrines turned battles like Verdun and the Somme into wars of stalemate & attrition.',
          'Analyze how total war transformed gender roles, state power, and imperial relationships through women in factories, rationing, wartime censorship, conscription, and the deployment of colonial troops.',
          'Examine why the Ottoman Empire’s wartime crisis produced both the Arab Revolt and the systematic violence of Ottoman deportations and the Armenian Genocide.'
        ],
        discussion: [
          'Structured Debate 1 — Sleepwalkers or Calculated Aggressors?: Did European leaders stumble into war in 1914 through a mechanical diplomatic cascade of mobilization timetables and alliances, or did German Weltpolitik and the blank check (Germany) reflect a deliberate gamble for continental hegemony?',
          'Structured Debate 2 — A European Civil War or a Truly Global Conflict?: Why is World War I often remembered through the lens of Western Front trenches, and how does centering colonial troops, East Africa & Pacific theaters, global economic mobilization, and the Armenian Genocide alter our interpretation of the war?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Analyze how industrial total war transformed both European home fronts and colonized territories between 1914 and 1918. Using evidence from wartime propaganda, frontline poetry or letters, and casualty/mobilization data, evaluate the balance between state-directed mobilization (rationing, censorship, women in factories) and imperial extraction (colonial troops, global economic mobilization, Middle Eastern campaigns).'
      }),
      [
        S(
          'M.A.I.N. Causes & the Outbreak of War',
          [
            'By 1914, the collapse of the Concert of Europe had divided the continent into rival armed camps—the Triple Entente (Britain, France, Russia) and the Triple Alliance (Germany, Austria-Hungary, Italy)—fueled by an industrial arms race, colonial imperialism, and Germany’s assertive Weltpolitik.',
            'Across the Balkans ("powder keg"), militant Slavic nationalism challenged Austro-Hungarian rule, culminating on June 28, 1914, when Bosnian Serb nationalist Gavrilo Princip assassinated Archduke Franz Ferdinand in Sarajevo.',
            'European powers routinely dismissed the Ottoman Empire as the "Sick Man of Europe" to justify territorial ambitions in the Balkans and Middle East, yet Ottoman elites were active reformers—deploying nineteenth-century Tanzimat state-building and the 1908 Young Turks constitutional movement to modernize the military and administration under European pressure.',
            'Rather than localizing the crisis, Berlin issued a blank check (Germany) backing Vienna’s ultimatum to Serbia, setting off a diplomatic cascade in which rigid mobilization timetables forced Russia, Germany, and France into simultaneous mobilization.',
            'Seeking to avoid a prolonged two-front war, Germany executed the Schlieffen Plan—invading neutral Belgium to knock out France before turning east—which brought Britain into the war and pitted the Allied Powers against the Central Powers.'
          ],
          [
            ['militarism', 'Policy of glorifying military power, expanding standing armies, and prioritizing military readiness in state decision-making.'],
            ['alliances', 'Formal diplomatic and military pacts committing states to mutual defense, which bound European powers into opposing blocs before 1914.'],
            ['imperialism', 'Competitive extension of European political and economic control over overseas territories, intensifying great-power rivalries.'],
            ['nationalism', 'Intense loyalty to one’s nation or ethnic group, fueling both great-power chauvinism and separatist movements within multi-ethnic empires.'],
            ['Triple Entente', 'Pre-1914 diplomatic alignment linking Great Britain, France, and the Russian Empire to counterbalance German power.'],
            ['Triple Alliance', 'Pre-1914 military alliance of Germany, Austria-Hungary, and Italy (though Italy remained neutral in 1914 and later joined the Allies).'],
            ['Archduke Franz Ferdinand', 'Heir to the Austro-Hungarian throne whose June 28, 1914 assassination in Sarajevo triggered the July Crisis.'],
            ['Balkans ("powder keg")', 'Volatile southeastern European region where declining Ottoman power, Austro-Hungarian expansion, and competing nationalisms threatened wider war.'],
            ['Young Turks', 'Coalition of Ottoman military officers and nationalist reformers (Committee of Union and Progress) who launched the 1908 revolution to restore constitutional rule, modernize the empire, and assert Turkish nationalism.'],
            ['arms race', 'Competitive buildup of armies, artillery, and dreadnought battleships—especially between Britain and Germany—prior to 1914.'],
            ['mobilization', 'Process of assembling, equipping, and transporting troops and supplies to war readiness, viewed in 1914 as virtually equivalent to declaring war.'],
            ['Gavrilo Princip', 'Bosnian Serb nationalist and member of Young Bosnia/Black Hand who assassinated Archduke Franz Ferdinand and his wife Sophie.'],
            ['Central Powers', 'Wartime coalition of Germany, Austria-Hungary, the Ottoman Empire, and Bulgaria fighting against the Allies in World War I.'],
            ['Allied Powers', 'Wartime coalition led by Britain, France, and Russia (later joined by Italy, Japan, the United States, and others) against the Central Powers.'],
            ['Schlieffen Plan', 'German war strategy designed to defeat France rapidly via an invasion of neutral Belgium before pivoting east against Russia.'],
            ['two-front war', 'Strategic dilemma facing Germany of having to fight France in the west and Russia in the east simultaneously.'],
            ['blank check (Germany)', 'Kaiser Wilhelm II’s July 1914 pledge of unconditional German backing to Austria-Hungary, emboldening Vienna’s harsh ultimatum to Serbia.'],
            ['Weltpolitik', 'Late-nineteenth- and early-twentieth-century German foreign policy ("world policy") seeking global colonial status and naval parity with Britain.'],
            ['mobilization timetables', 'Rigid, railway-dependent military schedules that left European leaders little diplomatic room to pause or de-escalate once troop movements began.'],
            ['Slavic nationalism', 'Movement advocating unity and independence for Slavic peoples—championed by Serbia and backed by Russia—against Austro-Hungarian rule.'],
            ['collapse of the Concert of Europe', 'Breakdown of the post-1815 diplomatic consensus among European great powers that had previously contained regional crises.'],
            ['diplomatic cascade', 'Chain reaction in July–August 1914 whereby alliance commitments, ultimatums, and mobilizations rapidly escalated a Balkan murder into continental war.']
          ],
          ['hist-g10-u6-ww1-fronts-map'],
          [
            P(
              'Austro-Hungarian Ultimatum & German Alliance Pledge (July 1914)',
              'Diplomatic Correspondence (Comparing Viewpoints)',
              'Vienna demands sweeping authority inside Serbia to crush nationalist networks while Berlin pledges unconditional support. Trace how honor, alliance credibility, and fear of encirclement narrowed peaceful off-ramps.'
            ),
            P(
              'European Socialist & Anti-War Critiques of Mobilization (1914)',
              'Anti-War Manifesto (Comparing Viewpoints)',
              'Anti-war leaders warn that workers are being marched to slaughter for dynastic pride and imperial markets before most socialist parties succumbed to war fever. Contrast their internationalist critique with state diplomacy.'
            )
          ]
        ),
        S(
          'Trench Warfare, Total War & Global Fronts',
          [
            'After the Allied counteroffensive at the Battle of the Marne halted Germany’s advance, the Western Front hardened into hundreds of miles of trench warfare across scarred no man\'s land, where machine guns, poison gas, and later tanks produced brutal stalemate & attrition at Verdun and the Somme.',
            'On the Eastern Front, larger distances allowed greater mobility alongside staggering Russian losses, while naval warfare featured Britain’s blockade and German U-boats—whose sinking of the Lusitania and the intercepted Zimmermann Telegram ultimately drew the United States into the war in 1917.',
            'World War I was fought as a truly global conflict: Allied forces suffered defeat at the Gallipoli Campaign, backed the Arab Revolt against Ottoman rule, mobilized millions of colonial troops, and clashed across East Africa & Pacific theaters, while the Ottoman regime carried out Ottoman deportations culminating in the Armenian Genocide.',
            'At home, total war demanded unprecedented state control over society—enforcing conscription, rationing, wartime censorship, propaganda, global economic mobilization, and the mass entry of women in factories to sustain industrial production.'
          ],
          [
            ['trench warfare', 'Static form of combat in which opposing armies dug fortified networks of ditches, dugouts, and barbed wire to survive industrial firepower.'],
            ['Western Front', 'Main theater of war stretching from the Swiss border through France and Belgium to the North Sea, defined by trench stalemate.'],
            ['Eastern Front', 'Vast, more mobile theater stretching from the Baltic Sea to the Black Sea where Germany and Austria-Hungary fought Russia.'],
            ['no man\'s land', 'Cratered, barbed-wire-choked strip of territory between opposing trenches where soldiers faced concentrated machine-gun and artillery fire.'],
            ['total war', 'Conflict in which belligerent states mobilize their entire populations, economies, and political systems, blurring distinctions between combatants and civilians.'],
            ['propaganda', 'State-directed messaging through posters, press, and film designed to boost morale, spur enlistment, and demonize the enemy.'],
            ['machine guns', 'Rapid-fire automatic weapons capable of firing hundreds of rounds per minute, making massed infantry charges devastatingly lethal.'],
            ['poison gas', 'Chemical weapons—including chlorine, phosgene, and mustard gas—deployed to choke, blind, or flush soldiers from trenches.'],
            ['tanks', 'Armored, tracked vehicles first introduced by Britain in 1916 to cross trenches and crush barbed wire under fire.'],
            ['U-boats', 'German submarines used to blockade Britain and sink Allied merchant and passenger shipping in the Atlantic.'],
            ['rationing', 'Government-mandated limits on civilian consumption of food, fuel, and cloth to prioritize military supply.'],
            ['Battle of the Marne', 'September 1914 Allied counteroffensive east of Paris that halted the Schlieffen Plan and initiated Western Front trench warfare.'],
            ['Verdun', 'Longest battle of World War I (1916), a German offensive aimed at bleeding France white that caused over 700,000 combined casualties.'],
            ['Somme', '1916 Anglo-French offensive on the Western Front marked by catastrophic first-day British losses and over one million total casualties.'],
            ['Gallipoli Campaign', '1915–1916 failed Allied amphibious invasion (heavily reliant on ANZAC troops) aimed at knocking the Ottoman Empire out of the war and opening sea lanes to Russia.'],
            ['Lusitania', 'British passenger liner torpedoed by a German U-boat in 1915, killing nearly 1,200 people including 128 Americans and shifting U.S. public opinion.'],
            ['Zimmermann Telegram', '1917 secret German diplomatic cable proposing a German-Mexican alliance against the United States, helping trigger U.S. entry into WWI.'],
            ['colonial troops', 'Millions of soldiers and laborers recruited or conscripted from India, West and North Africa, Indochina, Canada, and Australia to fight for European empires.'],
            ['women in factories', 'Mass wartime employment of women in munitions plants, transport, and agriculture, reshaping gender roles and fueling postwar suffrage demands.'],
            ['Armenian Genocide', 'Systematic 1915–1917 mass killing and death marches of roughly 1 to 1.5 million Armenians by the Ottoman Young Turk government during WWI.'],
            ['stalemate & attrition', 'Operational deadlock in which neither side could achieve a breakthrough, shifting strategy toward exhausting the enemy’s manpower and economy.'],
            ['Arab Revolt', '1916–1918 uprising of Arab forces led by Sharif Hussein and T. E. Lawrence against Ottoman rule, backed by British promises of postwar independence.'],
            ['East Africa & Pacific theaters', 'Extra-European campaigns where Allied and colonial forces seized German colonies in Africa, Micronesia, and Shandong (China).'],
            ['conscription', 'Compulsory military service ("the draft") enacted by major belligerents to replace catastrophic battlefield losses.'],
            ['wartime censorship', 'Government suppression of letters, newspapers, and dissent to conceal casualties, hide mutinies, and prevent anti-war agitation.'],
            ['global economic mobilization', 'Reorganization of international credit, shipping, raw-material extraction, and imperial supply chains to sustain multi-year industrial war.'],
            ['Ottoman deportations', 'Forced wartime relocations of Armenian and other minority populations into the Syrian desert, resulting in mass starvation and massacre.']
          ],
          ['hist-g10-u6-casualties-chart'],
          [
            P(
              'Wilfred Owen, "Dulce et Decorum Est" & Frontline Soldier Letter (1917)',
              'Trench Poetry & Testimony (Comparing Viewpoints)',
              'Writing from the trenches, Owen indicts the "old Lie" that dying for one’s country is sweet, describing poison gas and trauma in visceral detail. Contrast this lived reality with home-front recruitment messaging.'
            ),
            P(
              'British & Allied Wartime Recruitment Poster (1914–1917)',
              'State Propaganda (Comparing Viewpoints)',
              'Using bold imagery, moral shame, and appeals to masculinity and imperial duty, state posters urge volunteers to enlist and civilians to buy war bonds. Compare this idealized call to arms with Owen’s frontline testimony.'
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
          'Distinguish the February vs. October Revolutions of 1917, explaining how military defeat and economic breakdown drove the collapse of autocracy under Tsar Nicholas II and weakened the Provisional Government.',
          'Analyze how Vladimir Lenin and the Bolsheviks used worker-soldier soviets and the slogan Peace, Land, and Bread to seize power and exit WWI via the Treaty of Brest-Litovsk.',
          'Trace how Leon Trotsky & Red Army victory in the Russian Civil War (Reds vs. Whites) and coercive War Communism gave way to the New Economic Policy (NEP) and the formation of the Soviet Union (USSR).',
          'Explain the global anti-imperialist appeal of Marxism-Leninism among colonized intellectuals after 1917.',
          'Contrast Woodrow Wilson’s Fourteen Points and principle of self-determination with the punitive realities of the Treaty of Versailles drafted by the Big Four.',
          'Evaluate the economic and political consequences of Article 231 (the war guilt clause), reparations, and the demilitarization of Rhineland, alongside John Maynard Keynes\'s critique of Versailles.',
          'Examine how the collapse of Ottoman & Austro-Hungarian Empires, the League of Nations Mandate System, the Sykes-Picot Agreement, and the Balfour Declaration reshaped the Middle East.',
          'Connect colonial disappointment (India, China, Vietnam) after 1919 to China’s May Fourth Movement (China) and the Turkish War of Independence (Atatürk).'
        ],
        timelineOrder: [
          'March (Feb O.S.) 1917: Food shortages, strikes, and army mutinies force the collapse of autocracy and abdication of Tsar Nicholas II, leaving power divided between the Provisional Government and local soviets (causal link: Total war shatters Tsarist legitimacy).',
          'November (Oct O.S.) 1917: Vladimir Lenin and the Bolsheviks topple the Provisional Government, promising Peace, Land, and Bread in the second phase of the Russian Revolution (1917).',
          '1918–1922: Bolsheviks sign the Treaty of Brest-Litovsk to exit WWI; Leon Trotsky & Red Army defeat anti-Bolshevik forces in the Russian Civil War (Reds vs. Whites) using War Communism, before Lenin pivots to the New Economic Policy (NEP) and establishes the Soviet Union (USSR) (causal link: Civil war centralization forges a one-party state).',
          'November 1918 – June 1919: Following the armistice (1918), the Big Four negotiate the Treaty of Versailles, imposing Article 231, reparations, and demilitarization of Rhineland while creating the League of Nations.',
          '1919–1920: Selective application of self-determination sparks colonial disappointment (India, China, Vietnam) and the May Fourth Movement (China), while the Mandate System formalizes British and French Middle Eastern control rooted in the Sykes-Picot Agreement and Balfour Declaration.',
          '1919–1923: Rejecting Allied partition of Anatolia after the collapse of Ottoman & Austro-Hungarian Empires, Mustafa Kemal leads the Turkish War of Independence (Atatürk) to forge a secular Turkish Republic.'
        ],
        visualAnalysis: [
          'Examine the Europe 1914 vs. 1920 Borders Map (hist-g10-u6-europe-1914-vs-1920): Identify which four empires vanished after 1918 and trace the new nation-states carved out of Central and Eastern Europe (Poland, Czechoslovakia, Yugoslavia, the Baltic states). Why did these new borders still leave millions of ethnic minorities inside rival states despite Wilson’s call for self-determination?',
          'Analyze the Middle East Mandates & Secret Agreements Map (hist-g10-u6-middle-east-mandates): Compare the wartime spheres proposed in the Sykes-Picot Agreement with the postwar League of Nations Mandate System borders (Syria, Lebanon, Iraq, Transjordan, Palestine). How did these straight-line colonial boundaries conflict with Arab nationalist aspirations and the Balfour Declaration?'
        ],
        sourceAnalysis: [
          'Compare Vladimir Lenin’s April Theses & "Peace, Land, and Bread" (1917) with a Russian Provisional Government Declaration (1917): How does the Provisional Government insist on honoring Allied treaties and delaying land reform until a Constituent Assembly meets, whereas Lenin demands immediate withdrawal from an "imperialist war" and transfer of all power to the soviets?',
          'Compare Woodrow Wilson’s Fourteen Points (January 1918) with the German Delegation’s Protest against the Treaty of Versailles (May 1919): How does Wilson envision open diplomacy, free trade, self-determination, and a League of Nations, whereas German delegates denounce Article 231 and punitive reparations as a betrayal of the armistice (1918) terms?'
        ],
        checkUnderstanding: [
          'Explain why the Russian Provisional Government lost popular support between February and October 1917 and how the Bolsheviks capitalized on war exhaustion and peasant land hunger.',
          'Evaluate how War Communism helped the Red Army win the Russian Civil War (Reds vs. Whites) yet created an economic crisis that forced Lenin to adopt the New Economic Policy (NEP).',
          'Analyze why the Treaty of Versailles failed to satisfy either French security demands or Wilsonian idealism, incorporating Keynes\'s critique of Versailles and the impact of Article 231 and reparations.',
          'Compare how the selective enforcement of self-determination at Paris triggered distinct nationalist responses in China (May Fourth Movement (China)), Turkey (Turkish War of Independence (Atatürk)), and colonized Asia.'
        ],
        discussion: [
          'Structured Debate 1 — Was Bolshevik Rule Inevitable After February 1917?: Could the Provisional Government have survived if it had exited World War I immediately and redistributed land, or did the collapse of autocracy and the power of armed soviets make a radical Bolshevik seizure of power nearly unavoidable?',
          'Structured Debate 2 — A Flawed Peace or an Impossible Task?: Did the Big Four at Versailles doom Europe to future conflict through reparations and Article 231 (as Keynes argued), or were the structural problems—the collapse of Ottoman & Austro-Hungarian Empires, German resentment, and U.S. isolationism—too vast for any treaty to solve?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Evaluate how the 1919–1923 postwar settlement reshaped political borders, imperial power, and anti-colonial movements across Europe, the Middle East, and Asia. Using evidence from Wilson’s Fourteen Points, German protests against Versailles, and the Mandate System maps, analyze where imperial control persisted under new names and where nationalist movements successfully challenged the postwar order.'
      }),
      [
        S(
          'The Russian Revolution & Birth of the Soviet Union',
          [
            'Catastrophic battlefield losses, inflation, and bread riots triggered the February vs. October Revolutions in 1917: first, the collapse of autocracy forced Tsar Nicholas II to abdicate, creating a fragile dual-power system split between the liberal Provisional Government and grassroots worker-soldier soviets.',
            'When the Provisional Government kept Russia in World War I, Vladimir Lenin and the Bolsheviks rallied mass support around "Peace, Land, and Bread," overthrowing the government in October 1917 and signing the punitive Treaty of Brest-Litovsk to exit the war.',
            'During the brutal Russian Civil War (Reds vs. Whites) (1918–1921), Leon Trotsky & Red Army discipline and coercive War Communism secured Bolshevik survival at immense human cost.',
            'To revive a shattered economy, Lenin introduced the New Economic Policy (NEP) allowing limited private trade before founding the Soviet Union (USSR) in 1922—a one-party socialist state whose anti-imperialist appeal of Marxism-Leninism inspired revolutionaries across colonized Asia and Africa.',
            'Viewed globally, the Russian Revolution unfolded alongside China’s 1911 Republican Revolution and the Mexican Revolution (1910–1920): after ousting Porfirio Díaz, rival revolutionary coalitions—including peasant forces under Emiliano Zapata and Pancho Villa—forged the landmark Constitution of 1917, enshrining land reform & labor rights well before European welfare states.'
          ],
          [
            ['Russian Revolution (1917)', 'Dual upheaval in 1917 that toppled the Romanov monarchy in February/March and brought the Bolsheviks to power in October/November.'],
            ['Tsar Nicholas II', 'Last Emperor of Russia (r. 1894–1917), whose wartime mismanagement and refusal of political reform led to his abdication and later execution.'],
            ['Bolsheviks', 'Radical Marxist faction led by Vladimir Lenin that advocated a disciplined vanguard party to lead a socialist revolution.'],
            ['Vladimir Lenin', 'Marxist theorist and revolutionary leader who headed the Bolshevik Party and became the first leader of Soviet Russia.'],
            ['Treaty of Brest-Litovsk', 'March 1918 peace treaty in which Bolshevik Russia exited World War I by ceding vast western territories to Germany.'],
            ['Soviet Union (USSR)', 'Union of Soviet Socialist Republics, federal one-party communist state formally established by the Bolsheviks in 1922.'],
            ['soviets', 'Elected councils of workers, soldiers, and peasants formed in 1917 that functioned as rival centers of popular power.'],
            ['Provisional Government', 'Temporary liberal-moderate government formed after Tsar Nicholas II’s abdication that lost legitimacy by continuing WWI.'],
            ['Peace, Land, and Bread', 'Bolshevik slogan promising immediate exit from WWI, redistribution of noble estates to peasants, and food for starving cities.'],
            ['Russian Civil War (Reds vs. Whites)', 'Devastating 1918–1921 conflict pitting the Bolshevik Red Army against a fractured coalition of monarchists, liberals, and foreign interventionists.'],
            ['New Economic Policy (NEP)', 'Lenin’s 1921 tactical retreat from state control, permitting small private businesses and peasant grain sales to revive output.'],
            ['February vs. October Revolutions', 'Two distinct 1917 upheavals: the spontaneous February/March revolt that ended Tsardom and the planned October/November Bolshevik coup.'],
            ['War Communism', 'Emergency civil-war policy (1918–1921) of nationalizing industry and forcibly requisitioning peasant grain to feed the Red Army.'],
            ['Leon Trotsky & Red Army', 'Bolshevik commissar who built the disciplined Red Army using former Tsarist officers and political commissars to win the Civil War.'],
            ['collapse of autocracy', 'Rapid disintegration of centuries-old absolute Romanov rule in March 1917 under the combined weight of war, mutiny, and strikes.'],
            ['anti-imperialist appeal of Marxism-Leninism', 'Ideological attraction of Lenin’s critique of capitalism and imperialism for anti-colonial nationalists in China, Vietnam, India, and beyond.'],
            ['Mexican Revolution (1910–1920)', 'Multi-faction armed revolution (1910–1920) that ended Porfirio Díaz’s authoritarian rule and transformed Mexico’s political, agrarian, and social order.'],
            ['Emiliano Zapata', 'Southern Mexican peasant leader who mobilized indigenous and rural communities behind the slogan "Tierra y Libertad" to reclaim expropriated village lands.'],
            ['Pancho Villa', 'Northern Mexican revolutionary commander who built a mobile cavalry army (División del Norte) to challenge both Díaz and counterrevolutionary regimes.'],
            ['Constitution of 1917', 'Mexico’s revolutionary charter that established secular public education, nationalized subsoil resources, and guaranteed social rights for peasants and workers.'],
            ['land reform & labor rights', 'Core social guarantees of Mexico’s 1917 Constitution (Articles 27 and 123), mandating redistribution of large estates (ejidos), an eight-hour workday, and the right to strike.']
          ],
          [],
          [
            P(
              'Vladimir Lenin, "April Theses" & "Peace, Land, and Bread" (1917)',
              'Revolutionary Program (Comparing Viewpoints)',
              'Returning from exile, Lenin rejects cooperation with the Provisional Government and calls for immediate peace, land seizure, and all power to the soviets. Compare his radical urgency with moderate parliamentary appeals.'
            ),
            P(
              'Russian Provisional Government Declaration (1917)',
              'State Proclamation (Comparing Viewpoints)',
              'Seeking constitutional legitimacy, ministers pledge civil liberties and an eventual Constituent Assembly while insisting Russia must honor its Allied war commitments. Contrast this legalistic caution with Lenin’s revolutionary promises.'
            )
          ]
        ),
        S(
          'The Treaty of Versailles & Redrawn Borders',
          [
            'Following the armistice (1918) and the collapse of Ottoman & Austro-Hungarian Empires, the Big Four met in Paris, where Woodrow Wilson’s idealistic Fourteen Points—advocating open diplomacy, self-determination, and a League of Nations—clashed with French and British demands for security and imperial spoils.',
            'The resulting Treaty of Versailles stripped Germany of territory and colonies, enforced the demilitarization of Rhineland, pinned sole blame on Germany under Article 231 (the war guilt clause), and imposed heavy reparations—a settlement famously attacked in Keynes\'s critique of Versailles as economically ruinous and politically destabilizing.',
            'In the Middle East, wartime pledges collided: Britain and France carved up former Ottoman Arab provinces under the League of Nations Mandate System, implementing the secret Sykes-Picot Agreement while embedding the Balfour Declaration’s support for a Jewish national home in Palestine.',
            'Across Asia, colonial disappointment (India, China, Vietnam) erupted when Allied leaders denied self-determination to colonized peoples—sparking China’s May Fourth Movement (China) against the transfer of Shandong to Japan, while Mustafa Kemal led the Turkish War of Independence (Atatürk) to overturn Allied partition.'
          ],
          [
            ['armistice (1918)', 'Ceasefire signed on November 11, 1918, ending active fighting on the Western Front and paving the way for the Paris Peace Conference.'],
            ['Woodrow Wilson', 'U.S. President (1913–1921) who championed liberal internationalism, national self-determination, and the League of Nations at Paris.'],
            ['Fourteen Points', 'Wilson’s 1918 postwar peace blueprint calling for open treaties, freedom of the seas, arms reduction, self-determination, and a global league.'],
            ['League of Nations', 'First permanent international organization created in 1919 to preserve world peace through collective security, weakened by U.S. absence and lack of enforcement power.'],
            ['Treaty of Versailles', '1919 peace treaty between the Allied Powers and Germany that redrew borders, limited German arms, and imposed reparations and war guilt.'],
            ['reparations', 'Massive financial and material payments required of Germany by the Allies to compensate for wartime destruction.'],
            ['war guilt clause', 'Provision in the Treaty of Versailles forcing Germany and its allies to accept full moral and legal responsibility for causing World War I.'],
            ['self-determination', 'Principle that peoples sharing a national identity should choose their own sovereign government—applied selectively in Europe but denied to colonies.'],
            ['Big Four', 'Leading Allied negotiators at Paris: Woodrow Wilson (U.S.), David Lloyd George (Britain), Georges Clemenceau (France), and Vittorio Orlando (Italy).'],
            ['demilitarization of Rhineland', 'Versailles requirement barring German troops and fortifications from the industrial Rhineland border zone facing France and Belgium.'],
            ['Mandate System', 'League of Nations arrangement placing former Ottoman and German territories under British, French, or Allied "tutelage" rather than granting independence.'],
            ['Balfour Declaration', '1917 British letter from Foreign Secretary Arthur Balfour expressing support for establishing a "national home for the Jewish people" in Palestine.'],
            ['Sykes-Picot Agreement', 'Secret 1916 Anglo-French deal dividing Ottoman Arab lands into British and French spheres of influence, contradicting pledges to Arab nationalists.'],
            ['collapse of Ottoman & Austro-Hungarian Empires', 'Post-1918 dissolution of two multi-ethnic empires into new nation-states in Central Europe and contested mandates in the Middle East.'],
            ['Keynes\'s critique of Versailles', 'Economist John Maynard Keynes’s 1919 warning in The Economic Consequences of the Peace that crushing reparations would wreck Europe’s recovery and breed extremism.'],
            ['Article 231', 'Specific clause of the Treaty of Versailles assigning sole responsibility for the war to Germany, serving as the legal basis for reparations.'],
            ['colonial disappointment (India, China, Vietnam)', 'Widespread disillusionment among colonized elites and veterans whose wartime service and Wilsonian appeals were ignored at Paris.'],
            ['May Fourth Movement (China)', '1919 student-led nationalist and cultural protest in China triggered by Versailles’s award of German-held Shandong to Japan.'],
            ['Turkish War of Independence (Atatürk)', '1919–1923 military and political campaign led by Mustafa Kemal Atatürk that defeated Allied partition plans and founded the Republic of Turkey.']
          ],
          ['hist-g10-u6-europe-1914-vs-1920', 'hist-g10-u6-middle-east-mandates'],
          [
            P(
              'Woodrow Wilson, "The Fourteen Points" Address (January 1918)',
              'Presidential Speech (Comparing Viewpoints)',
              'Wilson outlines a peace "without victory" grounded in transparent diplomacy, reduced armaments, and national self-determination. Compare his universalist vision with the punitive reality of the final treaty.'
            ),
            P(
              'German Delegation’s Protest Against the Treaty of Versailles (May 1919)',
              'Diplomatic Protest (Comparing Viewpoints)',
              'Confronted with Article 231 and territorial losses, German delegates charge that the treaty violates the Fourteen Points basis of the armistice and condemns millions to economic ruin. Contrast their grievance with Allied security demands.'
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
          'Trace how the 1929 U.S. stock market crash triggered bank failures, a global credit freeze, and the Great Depression (1929), overturning fragile 1920s recoveries built on the Dawes Plan after Weimar Republic hyperinflation.',
          'Explain how protectionism and retaliatory tariffs—exemplified by the Smoot-Hawley Tariff—deepened global unemployment, deflation, and the collapse of export economies (Latin America/Asia) while contrasting with earlier inflation.',
          'Compare democratic responses to the crisis, including Franklin D. Roosevelt’s New Deal, government intervention, John Maynard Keynes (deficit spending), and welfare state expansion, with the fascist corporatist economy.',
          'Define totalitarianism and compare its ideological variants: Benito Mussolini’s fascism in Italy, Adolf Hitler’s Nazi Party in Germany (Mein Kampf, Reichstag fire, Nuremberg Laws), and Joseph Stalin’s communist dictatorship in the USSR.',
          'Analyze Stalin’s transformation of the Soviet Union through Five-Year Plans, forced collectivization, the Ukrainian Holodomor, and the Great Purge.',
          'Compare how totalitarian regimes maintained control using a cult of personality, propaganda, and secret police (Gestapo/NKVD).',
          'Trace the breakdown of collective security and failure of the League of Nations across Japan’s Invasion of Manchuria (1931) and Rape of Nanjing (1937), Italy\'s invasion of Ethiopia (1935), and the Spanish Civil War.',
          'Evaluate how Hitler’s Anschluss, Western appeasement at the Munich Agreement, and the Nazi-Soviet Molotov-Ribbentrop Pact (1939) paved the direct road to World War II.'
        ],
        timelineOrder: [
          'June 1914: Gavrilo Princip’s assassination of Archduke Franz Ferdinand triggers World War I, shattering Europe’s prewar economic and imperial order (causal link: Total war destroys empires and creates massive sovereign debt).',
          'November 1917: Vladimir Lenin’s Bolsheviks seize power in the October Revolution, establishing the world’s first communist state and later Joseph Stalin’s totalitarian USSR.',
          'June 1919: The Treaty of Versailles imposes reparations and Article 231 on Germany, fueling Weimar Republic hyperinflation and nationalist resentment despite the 1924 Dawes Plan.',
          'October 1929: The U.S. stock market crash sparks bank failures, a global credit freeze, and the Great Depression (1929), worsened by the Smoot-Hawley Tariff and global protectionism (causal link: Economic collapse discredits liberal democracies and fuels extremist politics).',
          'September 1938: After Japan’s Invasion of Manchuria (1931), Italy\'s invasion of Ethiopia (1935), and Germany’s Anschluss, Britain and France sign the Munich Agreement under appeasement, ceding the Sudetenland to Adolf Hitler.',
          'September 1939: Following the Molotov-Ribbentrop Pact (1939), Nazi Germany invades Poland, shattering the Munich illusions and launching World War II in Europe.'
        ],
        visualAnalysis: [
          'Examine the Great Depression Unemployment & Trade Collapse Chart (hist-g10-u6-depression-unemployment): Compare unemployment spikes in the United States, Germany, and Britain alongside the contraction of world trade between 1929 and 1933. How does Germany’s steep unemployment curve help explain the electoral surge of the Nazi Party?',
          'Analyze the Totalitarian Regimes & Appeasement Matrix / Timeline (hist-g10-u6-totalitarian-matrix and hist-g10-u6-appeasement-timeline): Compare Fascist Italy, Nazi Germany, Stalinist USSR, and Militarist Japan across economic policy, use of terror (secret police (Gestapo/NKVD)), and foreign aggression. What patterns link domestic repression to the failure of the League of Nations?'
        ],
        sourceAnalysis: [
          'Compare Franklin D. Roosevelt’s First Inaugural Address (March 1933) with a League of Nations / International Labor Organization Report on Global Depression Unemployment (1932–1933): How does FDR mobilize democratic executive action and New Deal government intervention to combat fear and bank failures, while international economists document the worldwide collapse of trade, wages, and export economies?',
          'Compare Neville Chamberlain’s "Peace for Our Time" Speech (September 1938) with Winston Churchill’s Warning Against the Munich Agreement (October 1938): How does Chamberlain defend appeasement as a rational effort to spare Europe another total war, whereas Churchill denounces Munich as a "total and unmitigated defeat" that emboldens Nazi aggression?'
        ],
        checkUnderstanding: [
          'Explain why a stock market downturn in New York cascaded into a worldwide Great Depression (1929), connecting the Dawes Plan, global credit freeze, Smoot-Hawley Tariff, and the collapse of export economies (Latin America/Asia).',
          'Compare how democratic states (Franklin D. Roosevelt’s New Deal and John Maynard Keynes (deficit spending)) versus authoritarian regimes (fascist corporatist economy and Stalin’s Five-Year Plans) sought to overcome economic crisis.',
          'Analyze the methods of social and political control shared by Benito Mussolini, Adolf Hitler, and Joseph Stalin—including propaganda, cult of personality, secret police (Gestapo/NKVD), Nuremberg Laws, and the Great Purge.',
          'Trace how the failure of the League of Nations in Manchuria, Ethiopia, and Spain convinced aggressor states that Western democracies would rely on appeasement rather than force.'
        ],
        discussion: [
          'Structured Debate 1 — Economic Despair and the Death of Democracy: Were fascist and authoritarian dictatorships in the 1930s primarily products of the Great Depression (1929) and Weimar Republic hyperinflation, or did deeper cultural, racial, and anti-democratic traditions make countries like Germany, Italy, and Japan vulnerable even without economic collapse?',
          'Structured Debate 2 — Judging Appeasement in 1938: Given fresh memories of World War I’s stalemate & attrition and military unpreparedness in Britain and France, was Neville Chamberlain’s appeasement at the Munich Agreement a tragic miscalculation or a desperate bid to buy time for rearmament?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Trace the causal chain connecting World War I, the Treaty of Versailles, the Great Depression, and the outbreak of World War II between 1914 and 1939. Using evidence from FDR’s First Inaugural, global economic reports, and the Chamberlain/Churchill Munich debate, evaluate how economic instability and the failure of collective security transformed international politics.'
      }),
      [
        S(
          'The Great Depression & Global Economic Crisis',
          [
            'Although the U.S.-backed Dawes Plan temporarily stabilized Germany after 1923 Weimar Republic hyperinflation, Europe’s recovery depended heavily on American loans—leaving the world economy exposed when the 1929 U.S. stock market crash triggered widespread bank failures and a global credit freeze.',
            'As industrial demand plummeted, governments turned to economic nationalism and protectionism, led by the U.S. Smoot-Hawley Tariff, which triggered retaliatory tariffs that strangled world trade and caused the collapse of export economies (Latin America/Asia) dependent on commodities like coffee, rubber, tin, and silk.',
            'Mass unemployment and deflation discredited laissez-faire orthodoxy, prompting Franklin D. Roosevelt to launch the New Deal in the United States—expanding government intervention and welfare state expansion along lines later theorized by John Maynard Keynes (deficit spending).',
            'Elsewhere, economic despair fueled authoritarian alternatives, as states experimented with military spending or a fascist corporatist economy that subordinated labor unions and private business to state-directed rearmament.'
          ],
          [
            ['Great Depression (1929)', 'Severe, decade-long global economic downturn (1929–1939) marked by collapsing production, deflation, bank failures, and mass unemployment.'],
            ['stock market crash', 'October 1929 collapse of U.S. equity prices on Wall Street that wiped out billions in paper wealth and shattered investor confidence.'],
            ['unemployment', 'Widespread joblessness reaching 20–30 percent in major industrial economies during the early 1930s, fueling social unrest and political extremism.'],
            ['inflation', 'Rapid rise in general price levels that erodes currency purchasing power, exemplified in extreme form by postwar Germany.'],
            ['New Deal', 'Franklin D. Roosevelt’s sweeping 1930s program of federal relief, banking reform, public works, and social insurance to combat the Great Depression.'],
            ['tariffs', 'Taxes imposed on imported goods to shield domestic producers, which during the 1930s provoked destructive trade wars.'],
            ['Franklin D. Roosevelt', 'U.S. President (1933–1945) who restored banking confidence and expanded federal economic intervention through the New Deal.'],
            ['Weimar Republic hyperinflation', 'Catastrophic 1923 collapse of the German mark’s value—driven by war debt, reparations, and money printing—that wiped out middle-class savings.'],
            ['Dawes Plan', '1924 U.S.-brokered financial arrangement that restructured German reparations and funneled American loans to stabilize the Weimar economy.'],
            ['Smoot-Hawley Tariff', '1930 U.S. law raising import duties to record highs, triggering global retaliation and accelerating the collapse of international trade.'],
            ['protectionism', 'Economic policy of shielding domestic industries from foreign competition through high tariffs, quotas, and currency controls.'],
            ['bank failures', 'Waves of institutional insolvencies in the U.S. and Central Europe as panicking depositors withdrew savings and borrowers defaulted.'],
            ['government intervention', 'Active state involvement in regulating banks, creating jobs, and managing aggregate demand to stabilize capitalist economies.'],
            ['global credit freeze', 'Sudden halt in U.S. and international lending after 1929 that starved indebted European and Latin American economies of capital.'],
            ['collapse of export economies (Latin America/Asia)', 'Sharp fall in global prices for coffee, sugar, rubber, silk, and minerals that devastated export-dependent nations outside Europe and North America.'],
            ['John Maynard Keynes (deficit spending)', 'British economist who argued governments should borrow and spend during recessions to stimulate demand and reduce unemployment.'],
            ['welfare state expansion', 'Growth of state-funded unemployment insurance, pensions, and labor protections in democracies during the 1930s.'],
            ['fascist corporatist economy', 'Authoritarian economic model in Italy and Germany that abolished independent unions and organized industries under state-controlled syndicates.']
          ],
          ['hist-g10-u6-depression-unemployment'],
          [
            P(
              'Franklin D. Roosevelt, First Inaugural Address (March 4, 1933)',
              'Presidential Address (Comparing Viewpoints)',
              'Declaring that "the only thing we have to fear is fear itself," FDR demands broad executive power to reopen banks, put citizens to work, and regulate finance. Compare his democratic crisis response with global economic reports.'
            ),
            P(
              'League of Nations World Economic Survey on Depression Unemployment (1932–1933)',
              'International Economic Report (Comparing Viewpoints)',
              'Statistical tables and commentary chart how plunging commodity prices, tariffs, and credit contraction threw tens of millions out of work across Europe, the Americas, and Asia. Contrast this structural diagnosis with FDR’s political rhetoric.'
            )
          ]
        ),
        S(
          'Totalitarianism, Fascism & the Road to WWII',
          [
            'During the interwar era, totalitarianism—total state control over public and private life through propaganda, a cult of personality, and secret police (Gestapo/NKVD)—took root in both communist and fascist forms: in the USSR, Joseph Stalin launched rapid industrialization via Five-Year Plans, forced collectivization that caused the Ukrainian Holodomor, and executed rivals in the Great Purge.',
            'In Italy and Germany, extreme nationalist fascism promised order and imperial revival: Benito Mussolini pioneered the fascist state, while Adolf Hitler and the Nazi Party drew on the racial ideology of Mein Kampf, exploited the Reichstag fire to seize dictatorial power, and codified antisemitic persecution in the Nuremberg Laws.',
            'International collective security collapsed in the 1930s due to the failure of the League of Nations to halt Japan’s Invasion of Manchuria (1931) and brutal Rape of Nanjing (1937), Italy\'s invasion of Ethiopia (1935), and German-Italian intervention in the Spanish Civil War.',
            'Hoping to avoid war, Britain and France pursued appeasement—accepting Germany’s Anschluss with Austria and signing the 1938 Munich Agreement—only for Hitler to seize the rest of Czechoslovakia and sign the Molotov-Ribbentrop Pact (1939) with Stalin, clearing the way for the September 1939 invasion of Poland.'
          ],
          [
            ['totalitarianism', 'Political system in which a single-party state exercises absolute control over government, media, education, economy, and private life through terror and ideology.'],
            ['fascism', 'Far-right, authoritarian, ultranationalist movement celebrating militarism, racial or national supremacy, and dictatorial leadership while crushing communism and democracy.'],
            ['Benito Mussolini', 'Founder of Italian Fascism and dictator (Il Duce, 1922–1943) who established a corporatist police state and sought a new Roman Empire.'],
            ['Adolf Hitler', 'Leader of the Nazi Party and totalitarian dictator (Führer) of Germany (1933–1945) whose racial imperialism ignited World War II and the Holocaust.'],
            ['Nazi Party', 'National Socialist German Workers’ Party, far-right movement led by Hitler combining extreme nationalism, antisemitism, and anti-communism.'],
            ['Joseph Stalin', 'Totalitarian dictator of the Soviet Union (late 1920s–1953) who built a centralized industrial superpower through terror, purges, and forced collectivization.'],
            ['Five-Year Plans', 'Stalin’s state-directed economic campaigns setting quotas for heavy industry, steel, coal, and armaments at the expense of consumer goods.'],
            ['appeasement', '1930s British and French diplomatic policy of making territorial concessions to aggressor dictators in hopes of preserving peace.'],
            ['Munich Agreement', 'September 1938 pact in which Britain, France, Italy, and Germany forced Czechoslovakia to cede the Sudetenland to Hitler without Czech consent.'],
            ['Mein Kampf', 'Adolf Hitler’s 1925 political manifesto outlining German racial supremacy, antisemitism, and the quest for Lebensraum ("living space") in Eastern Europe.'],
            ['Reichstag fire', 'February 1933 arson attack on Germany’s parliament building that Hitler used as a pretext to suspend civil liberties and arrest political opponents.'],
            ['Nuremberg Laws', '1935 Nazi racial decrees stripping German Jews of citizenship and forbidding marriage or sexual relations between Jews and non-Jewish Germans.'],
            ['collectivization', 'Stalinist policy abolishing private peasant farms in favor of state-controlled collective farms, triggering fierce resistance and famine.'],
            ['Great Purge', 'Stalin’s 1936–1938 campaign of show trials, executions, and Gulag imprisonments that eliminated Old Bolsheviks, Red Army officers, and perceived rivals.'],
            ['Holodomor', 'Catastrophic 1932–1933 man-made famine in Soviet Ukraine caused by Stalinist grain requisitions and forced collectivization, killing millions.'],
            ['Spanish Civil War', '1936–1939 conflict between elected Republicans (backed by the USSR) and Francisco Franco’s Nationalists (armed by Nazi Germany and Fascist Italy).'],
            ['Anschluss', 'Nazi Germany’s March 1938 political and military annexation of Austria, violating the Treaty of Versailles.'],
            ['Invasion of Manchuria (1931)', 'Japanese military seizure of northeastern China in 1931, exposing the League of Nations’ inability to stop aggression.'],
            ['cult of personality', 'State-orchestrated glorification of an authoritarian leader as infallible and heroic through mass media, art, and youth groups.'],
            ['secret police (Gestapo/NKVD)', 'Plainclothes political police forces used by Nazi Germany (Gestapo) and the Stalinist USSR (NKVD) to surveil, torture, and eliminate dissenters.'],
            ['Rape of Nanjing (1937)', 'Massacre and mass sexual violence committed by Imperial Japanese forces against Chinese civilians and prisoners after capturing Nanjing.'],
            ['Italy\'s invasion of Ethiopia (1935)', 'Mussolini’s colonial conquest of independent Ethiopia using poison gas and air power while the League of Nations imposed only weak sanctions.'],
            ['Molotov-Ribbentrop Pact (1939)', 'August 1939 Nazi-Soviet non-aggression treaty containing a secret protocol dividing Poland and Eastern Europe between Hitler and Stalin.'],
            ['failure of the League of Nations', 'Collapse of post-WWI collective security as major powers withdrew and the League failed to halt aggression in Manchuria, Ethiopia, and Europe.']
          ],
          ['hist-g10-u6-totalitarian-matrix', 'hist-g10-u6-appeasement-timeline'],
          [
            P(
              'Neville Chamberlain, "Peace for Our Time" Address (September 30, 1938)',
              'Prime Minister’s Statement (Comparing Viewpoints)',
              'Returning from Munich, Chamberlain waves the Anglo-German declaration and promises "peace with honour" and "peace for our time." Compare his optimism and fear of another world war with Churchill’s critique.'
            ),
            P(
              'Winston Churchill, Speech on the Munich Agreement (October 5, 1938)',
              'Parliamentary Warning (Comparing Viewpoints)',
              'Warning Parliament that Czechoslovakia’s sacrifice is only "the first sip of a bitter cup," Churchill argues appeasement has destroyed European security and invites further Nazi demands. Contrast his realism with Chamberlain’s defense.'
            )
          ]
        )
      ]
    )
  ]
};
