// u7-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 7
// Unit 7: World War II & the Holocaust (1939 – 1945)
// 3 chapters (Ch. 16–18), 6 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 7: World War II & the Holocaust',
  summary:
    'An advanced seminar on World War II, the Holocaust, and the birth of the postwar order (1939–1948): how Axis expansion across Europe, North Africa, Asia, and the Pacific escalated into industrialized total war and shifted toward Allied victory through Stalingrad, Midway, El Alamein, D-Day, and the atomic bombings; how Nazi racial ideology and bureaucratic state power escalated from legal exclusion to industrialized genocide while imperial atrocities in Asia forced new norms of international justice at Nuremberg and Tokyo; and how wartime conferences, the United Nations, the Universal Declaration of Human Rights, and weakened European empires forged a bipolar superpower order and accelerated global decolonization.',
  chapters: [
    C(
      'World War II: Theaters of War & Global Mobilization (1939–1945)',
      'How did World War II become a truly global total war across Europe, North Africa, Asia, and the Pacific, and what turning points shifted momentum to the Allies?',
      R({
        vocabCheck: [
          'Synthesize how the Second Sino-Japanese War (1937) and the invasion of Poland (1939)—followed by the phoney war, Blitzkrieg, and the fall of France—converged into a multi-theater global struggle pitting the Axis Powers against the Allied Powers.',
          'Compare how geography and industrial logistics shaped the Battle of Britain, the Battle of the Atlantic, and the North African theater (culminating at El Alamein) with the continental scale of Operation Barbarossa, Stalingrad, and Operation Bagration.',
          'Trace how the attack on Pearl Harbor and the Lend-Lease Act transformed U.S. industrial mobilization and allied grand strategy across the China-Burma-India theater, Midway, island-hopping, and Iwo Jima & Okinawa.',
          'Evaluate the strategic and diplomatic coordination of the Tehran Conference, the Allied demand for unconditional surrender, and the escalation of strategic bombing (Dresden/Tokyo) and firebombing through V-E Day and V-J Day.',
          'Analyze how total war erased the boundary between front line and home front through rationing, war bonds, propaganda, Rosie the Riveter, women in military support, and code talkers & global logistics.',
          'Compare wartime state coercion on the Allied home fronts—specifically Japanese American & Canadian internment in internment camps—with imperial extraction and political crisis in the British Empire, including colonial troops (British/French empires), the Bengal Famine (1943), and the Quit India Movement.',
          'Assess the scientific, strategic, and moral dimensions of the Manhattan Project led by J. Robert Oppenheimer, the Potsdam Declaration issued under Harry S. Truman, and the bombings of Hiroshima & Nagasaki that inaugurated the nuclear age.',
          'Evaluate the ongoing ethical debate over atomic bombings by weighing military casualty projections, Soviet entry into the Pacific war, and civilian devastation.'
        ],
        timelineOrder: [
          '1937–1940: Japan’s Second Sino-Japanese War expands across East Asia while Germany’s invasion of Poland (1939), Blitzkrieg, and the fall of France end the phoney war and leave Britain standing alone in the Battle of Britain.',
          '1941: Germany launches Operation Barbarossa against the Soviet Union and Japan attacks Pearl Harbor, converting regional conflicts into a unified global war backed by the U.S. Lend-Lease Act.',
          '1942–1943: Allied turning points halt Axis expansion at Midway in the Pacific, El Alamein in the North African theater, and Stalingrad on the Eastern Front, while Allied forces secure the Battle of the Atlantic.',
          '1943–1944: Total war mobilization peaks—combining industrial mobilization, Rosie the Riveter, rationing, colonial troops, and the Bengal Famine (1943)—as the Tehran Conference coordinates D-Day (Normandy) and Operation Bagration.',
          'May 1945: Allied forces close in from east and west, securing Germany’s unconditional surrender on V-E Day after devastating strategic bombing (Dresden/Tokyo).',
          'July–August 1945: Following brutal island-hopping campaigns at Iwo Jima & Okinawa and the Potsdam Declaration, the Manhattan Project culminates in the bombings of Hiroshima & Nagasaki, forcing Japan’s surrender on V-J Day and opening the nuclear age.'
        ],
        visualAnalysis: [
          'Examine the Europe & North Africa Theater Map (hist-g10-u7-europe-north-africa-map) alongside the Pacific & Asia Theater Map (hist-g10-u7-pacific-asia-map): Trace the maximum extent of Axis Powers control in 1942 and identify how maritime chokepoints (Battle of the Atlantic, Suez/El Alamein, Midway, China-Burma-India theater) constrained Axis supply lines and enabled Allied counteroffensives.',
          'Analyze the World War II Casualties & Mobilization Chart (hist-g10-u7-ww2-casualties-chart): Compare military and civilian fatalities across the Soviet Union, China, Germany, Poland, Japan, the British Empire (including colonial troops and Bengal Famine victims), and the United States. What does the disproportion between civilian and military deaths reveal about total war, strategic bombing, and ideological warfare?'
        ],
        sourceAnalysis: [
          'Compare Winston Churchill’s "We Shall Fight on the Beaches" (June 1940) with a Soviet Soldier’s Letter from Stalingrad (1942): How do both texts frame existential national survival under total war, while reflecting sharply different political systems, strategic realities (island defense after the fall of France vs. urban attrition in Operation Barbarossa), and appeals to resolve?',
          'Compare President Harry S. Truman’s Statement Announcing the Bombing of Hiroshima (August 6, 1945) with Hibakusha (Atomic Bomb Survivor) Testimony (1945): How does Truman’s official rhetoric emphasize scientific triumph, the Manhattan Project, and shortening the war, while survivor testimony centers immediate human suffering, radiation trauma, and the moral rupture of the nuclear age?'
        ],
        checkUnderstanding: [
          'Explain why 1942–1943 marked the decisive strategic turning point of World War II by linking Stalingrad, El Alamein, Midway, and the Battle of the Atlantic to industrial capacity and Allied logistics.',
          'Analyze how total war reshaped labor, gender, and civil liberties on Allied home fronts through industrial mobilization, Rosie the Riveter, women in military support, war bonds, and Japanese American & Canadian internment.',
          'Evaluate how World War II exposed contradictions within the British and French empires as colonial troops fought for Allied victory amid the Bengal Famine (1943) and the Quit India Movement.',
          'Assess the primary arguments in the ethical debate over atomic bombings, integrating the Potsdam Declaration, conventional firebombing of Japanese cities, and the dawn of the nuclear age.'
        ],
        discussion: [
          'Structured Debate 1 — What Won World War II?: Was Allied victory determined primarily by Soviet manpower and attrition at Stalingrad and Operation Bagration, by American industrial mobilization and the Lend-Lease Act, or by strategic turning points at Midway, El Alamein, and D-Day (Normandy)?',
          'Structured Debate 2 — Necessity vs. Morality in Total War: Did strategic bombing (Dresden/Tokyo), firebombing, and the atomic bombings of Hiroshima & Nagasaki represent unavoidable extensions of total war aimed at unconditional surrender, or unjustifiable violations of civilian immunity?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Analyze how global total war mobilization and key strategic turning points shifted momentum from the Axis Powers to the Allied Powers between 1939 and 1945. Using evidence from wartime speeches, frontline or survivor accounts, and casualty/theater data, evaluate how industrial capacity, imperial mobilization, and civilian targeting reshaped the nature of modern warfare.'
      }),
      [
        S(
          'Axis Expansion, Global Fronts & Turning Points',
          [
            'World War II emerged from converging regional aggressions: Japan’s 1937 escalation of the Second Sino-Japanese War in East Asia and Germany’s September 1939 invasion of Poland (1939), which ended interwar appeasement and pitted the Axis Powers against the Allied Powers.',
            'After the static phoney war, German Blitzkrieg tactics produced the rapid fall of France in 1940, leaving Britain to withstand the Battle of Britain while contesting sea lanes in the Battle of the Atlantic and fighting across the North African theater.',
            'In 1941, Germany’s Operation Barbarossa against the Soviet Union and Japan’s surprise strike on Pearl Harbor fused European and Asian conflicts into a single global war, backed by U.S. material support through the Lend-Lease Act.',
            'Between 1942 and 1943, Allied victories at Midway in the Pacific, El Alamein in North Africa, and Stalingrad on the Eastern Front halted Axis expansion and shifted strategic initiative to the Allies.',
            'Coordinated at the Tehran Conference, Allied forces pursued unconditional surrender through island-hopping across Iwo Jima & Okinawa, the China-Burma-India theater, the D-Day (Normandy) invasion, Soviet Operation Bagration, and devastating strategic bombing (Dresden/Tokyo) culminating in V-E Day.'
          ],
          [
            ['Axis Powers', 'Wartime coalition led by Nazi Germany, Fascist Italy, and Imperial Japan, joined by allied states in Europe and Asia.'],
            ['Allied Powers', 'Coalition led by Great Britain, the Soviet Union, the United States, and China—alongside Commonwealth and occupied-nation forces—fighting the Axis.'],
            ['Blitzkrieg', 'German "lightning war" doctrine combining armored tanks, mechanized infantry, and close air support to achieve rapid breakthroughs and encirclements.'],
            ['Battle of Britain', '1940 air campaign in which the British Royal Air Force defeated the German Luftwaffe, preventing a cross-Channel invasion.'],
            ['Operation Barbarossa', 'Germany’s massive June 1941 invasion of the Soviet Union, opening the war’s largest and deadliest front.'],
            ['Stalingrad', 'Brutal 1942–1943 urban battle in which Soviet forces encircled and destroyed the German Sixth Army, marking the decisive turning point on the Eastern Front.'],
            ['D-Day (Normandy)', 'June 6, 1944 Allied amphibious invasion of Nazi-occupied northern France, opening a major Western European front.'],
            ['Pearl Harbor', 'December 7, 1941 surprise Japanese aerial attack on the U.S. Pacific Fleet in Hawaii, bringing the United States into World War II.'],
            ['Midway', 'June 1942 naval-air battle in which U.S. forces sank four Japanese aircraft carriers, halting Japan’s Pacific expansion.'],
            ['island-hopping', 'Allied Pacific strategy of capturing strategically vital islands with airfields while bypassing heavily fortified Japanese garrisons.'],
            ['invasion of Poland (1939)', 'September 1, 1939 German attack (followed by Soviet occupation from the east) that triggered British and French declarations of war.'],
            ['fall of France', 'May–June 1940 German campaign that bypassed the Maginot Line, forced the Dunkirk evacuation, and divided France into occupied and Vichy zones.'],
            ['El Alamein', 'Late-1942 British victory in Egypt that halted Axis advances toward the Suez Canal and initiated the Allied sweep across North Africa.'],
            ['North African theater', 'Campaigns across Egypt, Libya, Tunisia, and Morocco (1940–1943) fought to control Mediterranean sea lanes and Middle Eastern oil routes.'],
            ['Battle of the Atlantic', 'Multi-year naval struggle between German U-boats and Allied convoys, radar, and codebreakers to keep Britain supplied.'],
            ['Iwo Jima & Okinawa', '1945 amphibious battles near Japan whose extreme casualties demonstrated fierce Japanese resistance and shaped U.S. invasion calculations.'],
            ['Second Sino-Japanese War', 'Full-scale conflict between China and Japan (1937–1945) that tied down vast Japanese armies and merged into World War II.'],
            ['V-E Day', 'May 8, 1945 ("Victory in Europe Day"), marking Nazi Germany’s formal unconditional surrender to the Allies.'],
            ['phoney war', 'Period from September 1939 to April 1940 of minimal land combat on the Western Front before Germany invaded Denmark, Norway, and France.'],
            ['Lend-Lease Act', '1941 U.S. program supplying weapons, food, and industrial goods to Britain, the Soviet Union, China, and other Allies without immediate payment.'],
            ['Tehran Conference', '1943 summit of Roosevelt, Churchill, and Stalin aligning plans for the Normandy invasion, Soviet eastern offensives, and postwar borders.'],
            ['China-Burma-India theater', 'Allied campaigns across South and Southeast Asia aimed at defending India, reopening supply routes to China, and tying down Japanese forces.'],
            ['Operation Bagration', 'Massive June–August 1944 Soviet offensive that shattered German Army Group Center in Belarus and drove Soviet forces toward Warsaw and Berlin.'],
            ['unconditional surrender', 'Allied policy announced at Casablanca (1943) requiring total Axis capitulation without negotiated peace terms.'],
            ['strategic bombing (Dresden/Tokyo)', 'Allied aerial campaigns targeting Axis industrial centers, infrastructure, and urban populations, causing catastrophic civilian deaths and firestorms.']
          ],
          ['hist-g10-u7-europe-north-africa-map', 'hist-g10-u7-pacific-asia-map'],
          [
            P(
              'Winston Churchill, "We Shall Fight on the Beaches" (June 4, 1940)',
              'Wartime Parliamentary Speech (Comparing Viewpoints)',
              'Delivered immediately after the Dunkirk evacuation and the fall of France, Churchill vows total resistance across land, sea, and air. Analyze how he transforms military retreat into moral resolve.'
            ),
            P(
              'Soviet Soldier’s Letter from Stalingrad (Late 1942)',
              'Frontline Correspondence (Comparing Viewpoints)',
              'Writing amid ruined factories and freezing street fighting, a Red Army soldier describes endurance against Operation Barbarossa. Contrast Soviet ideological and survivalist appeals with Churchill’s parliamentary rhetoric.'
            )
          ]
        ),
        S(
          'Total War, Home Front & the Atomic Age',
          [
            'World War II demanded unprecedented total war: states directed industrial mobilization, enforced rationing, sold war bonds, and deployed pervasive propaganda while millions of women entered war industries ("Rosie the Riveter") and women in military support roles.',
            'Global logistics depended on specialized and imperial contributions—from Navajo and other Indigenous code talkers & global logistics to millions of colonial troops (British/French empires) fighting across Africa, Europe, and Asia.',
            'Total war also produced grave domestic and imperial injustices: the United States and Canada forced citizens of Japanese descent into internment camps (Japanese American & Canadian internment), while British wartime requisitioning and policy failures contributed to the Bengal Famine (1943) amid India’s Quit India Movement.',
            'After relentless firebombing of Japanese cities and the issuance of the Potsdam Declaration, President Harry S. Truman authorized the use of atomic weapons developed by J. Robert Oppenheimer and the Manhattan Project on Hiroshima & Nagasaki, forcing Japan’s surrender on V-J Day.',
            'The dawn of the nuclear age immediately sparked an enduring ethical debate over atomic bombings, pitting claims of saved Allied and Japanese lives against the unprecedented civilian devastation and long-term radiation suffering.'
          ],
          [
            ['total war', 'Conflict in which nations mobilize their entire economies, civilian labor forces, science, and political systems for complete victory.'],
            ['rationing', 'Government-regulated limits on civilian consumption of food, fuel, rubber, and metals to prioritize military production.'],
            ['war bonds', 'Debt securities sold by governments to citizens to finance military spending and curb wartime inflation.'],
            ['Rosie the Riveter', 'Iconic U.S. cultural symbol representing millions of women who entered factories, shipyards, and munitions plants during World War II.'],
            ['propaganda', 'State-coordinated media campaigns using posters, radio, and film to sustain morale, encourage sacrifice, and mobilize hatred of the enemy.'],
            ['internment camps', 'Detention facilities where governments confined civilians deemed security threats without trial, notably Japanese Americans and Japanese Canadians.'],
            ['Manhattan Project', 'Top-secret U.S.-led scientific and industrial program (with British and Canadian collaboration) that built the first nuclear weapons.'],
            ['Hiroshima & Nagasaki', 'Japanese cities destroyed by U.S. atomic bombs on August 6 and August 9, 1945, killing over 100,000 people immediately and tens of thousands more from radiation.'],
            ['V-J Day', 'Victory over Japan Day (August 15 / September 2, 1945), marking Imperial Japan’s surrender and the end of World War II.'],
            ['colonial troops (British/French empires)', 'Millions of soldiers from India, West and North Africa, Southeast Asia, and the Caribbean mobilized to fight for European imperial powers.'],
            ['industrial mobilization', 'Rapid conversion of civilian factories—such as automobile and appliance plants—into mass producers of tanks, aircraft, ships, and munitions.'],
            ['women in military support', 'Expanded non-combat and auxiliary service by women as nurses, pilots, mechanics, clerks, and air-defense personnel (and combat roles in the USSR).'],
            ['firebombing', 'Aerial bombing using incendiary munitions to ignite massive urban firestorms, notably in Tokyo, Hamburg, and Dresden.'],
            ['J. Robert Oppenheimer', 'Theoretical physicist who directed the Los Alamos laboratory of the Manhattan Project and later voiced deep moral ambivalence about nuclear weapons.'],
            ['Harry S. Truman', 'U.S. president who succeeded Franklin D. Roosevelt in April 1945 and authorized the atomic bombings of Hiroshima and Nagasaki.'],
            ['nuclear age', 'Historical era beginning in 1945 defined by the existence of atomic and thermonuclear weapons and the threat of global annihilation.'],
            ['Japanese American & Canadian internment', 'Wartime forced relocation and incarceration of over 120,000 Japanese Americans and 22,000 Japanese Canadians based on race and wartime hysteria.'],
            ['Bengal Famine (1943)', 'Catastrophic famine in British-ruled Bengal that killed an estimated 2–3 million people, worsened by wartime shipping diversions, inflation, and colonial policy.'],
            ['Quit India Movement', '1942 mass civil disobedience campaign led by Gandhi and the Indian National Congress demanding immediate British withdrawal from India.'],
            ['code talkers & global logistics', 'Indigenous soldiers (such as Navajo Marines) who transmitted unbreakable battlefield codes alongside vast Allied supply networks spanning oceans and continents.'],
            ['ethical debate over atomic bombings', 'Ongoing historical and moral controversy over whether atomic weapons were militarily necessary to end the war or constituted an unjustifiable attack on civilians.'],
            ['Potsdam Declaration', 'July 26, 1945 Allied ultimatum demanding Japan’s unconditional surrender and warning of "prompt and utter destruction" if refused.']
          ],
          ['hist-g10-u7-ww2-casualties-chart'],
          [
            P(
              'President Harry S. Truman, Statement on the Bombing of Hiroshima (August 6, 1945)',
              'Presidential Address (Comparing Viewpoints)',
              'Announcing the first use of an atomic weapon, Truman frames the Manhattan Project as a scientific triumph and warns Japan of total ruin under the Potsdam Declaration. Examine how he justifies nuclear force.'
            ),
            P(
              'Hibakusha (Atomic Bomb Survivor) Testimony from Hiroshima (1945)',
              'Survivor Oral History (Comparing Viewpoints)',
              'A civilian survivor recalls the blinding flash, collapsed city, and radiation sickness in the hours after August 6, 1945. Contrast lived human consequences with official strategic justification.'
            )
          ]
        )
      ]
    ),
    C(
      'The Holocaust & Mass Atrocities (1933–1945)',
      'How did Nazi ideology and state power escalate from legal discrimination to industrialized genocide during the Holocaust—and how did the world respond to mass atrocities in Europe and Asia?',
      R({
        vocabCheck: [
          'Trace the ideological and legal escalation of the Holocaust from antisemitism and Aryan ideology to the Nuremberg Laws (1935), Kristallnacht (1938), and the Evian Conference (1938) / St. Louis refugee ship.',
          'Explain how Nazi occupation transformed persecution into systematic mass murder through ghettos, concentration camps, Einsatzgruppen (mobile killing squads), the Wannsee Conference, and industrialized extermination camps such as Auschwitz.',
          'Analyze how Nazi racial and eugenic policies targeted multiple groups, including Jews, Roma & Sinti, and people with disabilities (T4), through dehumanization & bureaucracy.',
          'Evaluate the spectrum of human behavior under Nazi rule—from collaborator regimes (Vichy/Ustaše) and death marches to armed resistance in the Warsaw Ghetto Uprising, rescue by Righteous Among the Nations, and bystander vs. resister analysis.',
          'Compare Axis atrocities in Asia—including the Rape of Nanjing, Comfort Women, Unit 731, and the Bataan Death March—with Nazi genocide in Europe.',
          'Distinguish between war crimes, crimes against humanity, and genocide as coined by Raphael Lemkin (coined "genocide") and codified in the Geneva Conventions and Genocide Convention (1948).',
          'Evaluate the precedents and limitations of the Nuremberg Trials and Tokyo Trials, including the rejection of the "just following orders" defense and the tension between sovereignty vs. international law.',
          'Assess how unequal postwar justice & Cold War exemptions (such as immunity for Unit 731 researchers) continue to fuel historical memory debates.'
        ],
        timelineOrder: [
          '1935–1938: Nazi Germany codifies antisemitism in the Nuremberg Laws (1935) and unleashes Kristallnacht (1938), while international powers at the Evian Conference (1938) refuse to expand refugee quotas—foreshadowing the turning away of the St. Louis refugee ship.',
          '1937–1938: Imperial Japanese forces commit the Rape of Nanjing in China, killing hundreds of thousands of civilians and prisoners in an early escalation of wartime mass atrocities in Asia.',
          '1939–1941: Following the invasion of Poland, Nazis establish enclosed ghettos, launch the T4 murder of people with disabilities (T4), and deploy Einsatzgruppen (mobile killing squads) during the 1941 invasion of the Soviet Union.',
          '1942–1944: Nazi officials coordinate the Final Solution at the Wannsee Conference, deporting millions to extermination camps like Auschwitz, while Jewish fighters launch the Warsaw Ghetto Uprising (1943) and Japanese forces conduct the Bataan Death March and Unit 731 experiments.',
          '1944–1945: As Allied armies advance, SS guards force surviving prisoners onto lethal death marches before liberating concentration and extermination camps.',
          '1945–1948: Allied tribunals hold the Nuremberg Trials and Tokyo Trials—rejecting the "just following orders" defense—while Raphael Lemkin’s advocacy leads to the UN Genocide Convention (1948).'
        ],
        visualAnalysis: [
          'Examine the Holocaust Camps & Deportation Networks Map (hist-g10-u7-holocaust-camps-map): Distinguish between concentration camps inside Germany, major ghettos in occupied Poland, Einsatzgruppen killing zones in the occupied USSR, and purpose-built extermination camps like Auschwitz. How does the geography of rail networks and collaborator regimes (Vichy/Ustaše) demonstrate dehumanization & bureaucracy?',
          'Re-examine the World War II Casualties & Mobilization Chart (hist-g10-u7-ww2-casualties-chart): Compare the 6 million Jewish victims of the Holocaust and targeted minorities (Roma & Sinti, people with disabilities, Soviet POWs) with civilian deaths in China and occupied Asia. How does quantitative data illuminate the difference between battlefield attrition and state-directed genocide?'
        ],
        sourceAnalysis: [
          'Compare the Wannsee Conference Protocol (January 1942) with Holocaust Survivor Testimony (e.g., Auschwitz/Ghetto Witness): How does Nazi bureaucratic euphemism ("evacuation," "resettlement," administrative tables) mask industrialized mass murder, whereas survivor testimony restores individual human agency, terror, and survival?',
          'Compare Justice Robert H. Jackson’s Opening Statement at the Nuremberg Trials (November 1945) with Asian Wartime Civilian or POW Testimony (Nanjing, Comfort Women, or Bataan): How does Jackson articulate a universal legal standard for crimes against humanity and sovereignty vs. international law, and what gaps appear when comparing Nuremberg with the Tokyo Trials and unequal postwar justice?'
        ],
        checkUnderstanding: [
          'Trace how Nazi policy escalated incrementally from legal exclusion (Nuremberg Laws) and state-backed terror (Kristallnacht) to ghettos, Einsatzgruppen shootings, and industrialized extermination camps after the Wannsee Conference.',
          'Explain why international inaction—exemplified by the Evian Conference (1938) and the St. Louis refugee ship—and collaborator regimes (Vichy/Ustaše) intensified the scale of the Holocaust, while evaluating bystander vs. resister analysis.',
          'Compare the nature and scale of Imperial Japanese atrocities—the Rape of Nanjing, Comfort Women system, Unit 731, and the Bataan Death March—with Nazi mass murder in Europe.',
          'Evaluate how the Nuremberg Trials, Tokyo Trials, Raphael Lemkin (coined "genocide"), and the Genocide Convention (1948) transformed international law by rejecting the "just following orders" defense, even amid unequal postwar justice & Cold War exemptions.'
        ],
        discussion: [
          'Structured Debate 1 — Bureaucracy, Ideology, and Bystanders: Was the Final Solution driven primarily by fanatical Aryan ideology from above or by modern dehumanization & bureaucracy, local collaborator regimes, and widespread bystander indifference?',
          'Structured Debate 2 — Universal Justice or Victor’s Justice?: Did the Nuremberg Trials and Tokyo Trials establish a legitimate foundation for international human rights law over state sovereignty, or were they compromised by Cold War exemptions (such as Unit 731) and unequal accountability?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Analyze how state-sponsored genocide and mass atrocities developed in Europe and Asia between 1933 and 1945, and evaluate how postwar international tribunals and treaties attempted to establish legal accountability by 1948. Use evidence from Nazi bureaucratic records, survivor testimonies, and Nuremberg legal arguments.'
      }),
      [
        S(
          'From Discrimination to the Final Solution',
          [
            'Rooted in centuries of European antisemitism and Nazi Aryan ideology, the Nazi regime systematically stripped Jews of citizenship and rights through the 1935 Nuremberg Laws and escalated to state-organized violence during Kristallnacht (1938), while the Evian Conference (1938) and the rejection of the St. Louis refugee ship exposed global reluctance to admit Jewish refugees.',
            'Following the 1939 invasion of Poland, Nazi authorities forced Jews into overcrowded ghettos, expanded concentration camps, and murdered people with disabilities (T4) in the regime’s first systematic killing program.',
            'In 1941, during the invasion of the Soviet Union, Einsatzgruppen (mobile killing squads) carried out mass shootings of Jews, communists, and Roma & Sinti, before the January 1942 Wannsee Conference coordinated the continent-wide "Final Solution."',
            'Combining dehumanization & bureaucracy with rail networks and collaborator regimes (Vichy/Ustaše), Nazi Germany operated industrialized extermination camps—most notoriously Auschwitz—murdering six million Jews alongside millions of Roma & Sinti, Soviet POWs, Poles, and political prisoners, before forcing survivors onto brutal death marches in 1944–1945.',
            'Despite overwhelming terror, victims mounted armed and spiritual resistance—exemplified by the 1943 Warsaw Ghetto Uprising—while rescuers honored as Righteous Among the Nations risked death to save neighbors, sharpening modern bystander vs. resister analysis.'
          ],
          [
            ['Holocaust', 'Systematic, state-sponsored persecution and industrialized murder of six million European Jews by Nazi Germany and its collaborators (1933–1945).'],
            ['antisemitism', 'Hostility, prejudice, or discrimination against Jewish people, weaponized by Nazi racial ideology.'],
            ['Nuremberg Laws', '1935 Nazi racial statutes stripping German Jews of citizenship and prohibiting marriage or relations between Jews and non-Jewish Germans.'],
            ['Kristallnacht', '"Night of Broken Glass" (November 9–10, 1938), a coordinated Nazi pogrom across Germany and Austria destroying synagogues, Jewish businesses, and homes.'],
            ['ghettos', 'Walled or enclosed urban districts in Nazi-occupied Eastern Europe where Jews were confined under starvation, disease, and forced labor prior to deportation.'],
            ['concentration camps', 'Detention and forced-labor camps established by Nazi Germany starting in 1933 to imprison political opponents, Jews, and targeted groups under brutal conditions.'],
            ['extermination camps', 'Nazi killing centers in occupied Poland (including Auschwitz-Birkenau, Treblinka, Sobibor, Belzec, Chelmno, and Majdanek) engineered for mass murder via poison gas.'],
            ['Final Solution', 'Nazi code name for the deliberate, continent-wide plan to physically annihilate every Jewish person in Europe.'],
            ['Auschwitz', 'Largest Nazi concentration and extermination camp complex in occupied Poland, where over 1.1 million people—mostly Jews—were murdered.'],
            ['genocide', 'Deliberate and systematic destruction, in whole or in part, of a national, ethnic, racial, or religious group.'],
            ['Aryan ideology', 'Pseudoscientific Nazi racial hierarchy claiming "Aryans" were a master race destined to dominate or eliminate supposedly inferior groups.'],
            ['Einsatzgruppen (mobile killing squads)', 'SS paramilitary units that followed the German army into Eastern Europe and the USSR in 1941, murdering over a million Jews and others in mass shootings.'],
            ['Wannsee Conference', 'January 1942 meeting of senior Nazi officials in Berlin to coordinate bureaucratic logistics for deporting European Jews to extermination camps.'],
            ['Roma & Sinti', 'European Romani peoples targeted by Nazi racial persecution and murdered in the hundreds of thousands during the Holocaust (Porajmos).'],
            ['people with disabilities (T4)', 'Victims of the Nazi "Aktion T4" euthanasia program, which murdered roughly 250,000–300,000 institutionalized children and adults with physical or mental disabilities.'],
            ['Warsaw Ghetto Uprising', 'April–May 1943 armed revolt by Jewish resistance fighters in the Warsaw Ghetto against Nazi deportations to Treblinka.'],
            ['Righteous Among the Nations', 'Honorific awarded by Yad Vashem to non-Jews who risked their lives without financial gain to rescue Jews during the Holocaust.'],
            ['dehumanization & bureaucracy', 'Process by which Nazi civil servants, railways, and corporations reduced human beings to numbers, cargo, and administrative tasks.'],
            ['collaborator regimes (Vichy/Ustaše)', 'Axis-aligned or puppet governments (such as Vichy France and Croatia’s Ustaše) that enforced racial laws, operated camps, and aided deportations.'],
            ['death marches', 'Forced winter evacuations of camp prisoners in 1944–1945 as Allied forces approached, during which tens of thousands died from exposure, starvation, or execution.'],
            ['Evian Conference (1938)', '32-nation summit in France where nearly all participating governments refused to raise immigration quotas for Jewish refugees fleeing Nazi Germany.'],
            ['St. Louis refugee ship', '1939 German ocean liner carrying over 900 Jewish refugees that was denied entry by Cuba, the United States, and Canada, forcing its return to Europe.'],
            ['bystander vs. resister analysis', 'Historical framework examining the spectrum of choices between passive complicity, collaboration, rescue, and active resistance under terror.']
          ],
          ['hist-g10-u7-holocaust-camps-map'],
          [
            P(
              'Wannsee Conference Protocol (January 20, 1942)',
              'Nazi Bureaucratic Record (Comparing Viewpoints)',
              'Senior officials tabulate Jewish populations across Europe using euphemisms like "evacuation to the East." Analyze how sterile administrative language facilitated industrialized genocide.'
            ),
            P(
              'Holocaust Survivor Testimony (Auschwitz-Birkenau, 1944–1945)',
              'Survivor Memoir / Oral History (Comparing Viewpoints)',
              'A survivor recounts arrival on the selection ramp, family separation, and camp survival. Contrast lived human experience against the bureaucratic detachment of the Wannsee record.'
            )
          ]
        ),
        S(
          'Atrocities in Asia & Accountability',
          [
            'Mass atrocities also devastated Asia and the Pacific: Imperial Japanese forces committed the 1937 Rape of Nanjing, forced tens of thousands of women across Asia into sexual slavery as Comfort Women, subjected Allied and Filipino prisoners to the Bataan Death March, and conducted lethal biological warfare experiments at Unit 731.',
            'After 1945, the Allies convened the Nuremberg Trials and Tokyo Trials to prosecute leaders for war crimes, aggressive war, and crimes against humanity—establishing that individuals cannot hide behind state authority or the "just following orders" defense.',
            'Legal scholar Raphael Lemkin (coined "genocide") campaigned to codify mass destruction as an international crime, culminating in the 1948 Genocide Convention (1948) and strengthened Geneva Conventions (1949).',
            'These tribunals marked a watershed in sovereignty vs. international law, yet unequal postwar justice & Cold War exemptions—including U.S. immunity for Unit 731 scientists and limited prosecution of colonial or Allied abuses—left enduring historical memory debates across East Asia and Europe.'
          ],
          [
            ['Rape of Nanjing', 'December 1937–January 1938 mass murder, sexual violence, and looting by Imperial Japanese troops in China’s capital, killing an estimated 200,000–300,000 civilians and POWs.'],
            ['war crimes', 'Violations of the laws and customs of war, such as mistreating prisoners of war, targeting civilians, or using prohibited weapons.'],
            ['crimes against humanity', 'Widespread or systematic attacks directed against civilian populations—including murder, enslavement, deportation, and persecution—codified at Nuremberg.'],
            ['Nuremberg Trials', '1945–1946 Allied military tribunals in Germany prosecuting senior Nazi leaders for war crimes, crimes against peace, and crimes against humanity.'],
            ['Tokyo Trials', '1946–1948 International Military Tribunal for the Far East prosecuting Japanese wartime leaders for aggression and war crimes.'],
            ['Comfort Women', 'Estimated 50,000–200,000 women and girls—largely from Korea, China, the Philippines, and across Asia—forced into military sexual slavery by Imperial Japan.'],
            ['Unit 731', 'Covert Imperial Japanese biological and chemical warfare unit in Manchuria that conducted lethal human experiments and vivisection on Chinese, Korean, and Allied captives.'],
            ['Bataan Death March', '1942 forced 65-mile march of roughly 75,000 Filipino and American POWs in the Philippines during which thousands died from starvation, beatings, and execution.'],
            ['Geneva Conventions', 'International treaties (expanded in 1949) establishing humanitarian protections for wounded soldiers, prisoners of war, and civilians in wartime.'],
            ['Raphael Lemkin (coined "genocide")', 'Polish-Jewish jurist who lost his family in the Holocaust, coined the term "genocide" in 1944, and led the campaign for an international treaty banning it.'],
            ['Genocide Convention (1948)', '1948 United Nations treaty defining genocide as a crime under international law and obligating signatory states to prevent and punish it.'],
            ['"just following orders" defense', 'Legal argument rejected at Nuremberg and Tokyo, establishing that subordinates remain personally accountable for manifestly illegal atrocity orders.'],
            ['sovereignty vs. international law', 'Central post-1945 tension between a state’s traditional authority over its own territory and the international community’s right to prosecute human rights crimes.'],
            ['unequal postwar justice & Cold War exemptions', 'Selective enforcement of postwar accountability, such as granting immunity to Unit 731 researchers in exchange for data while sidelining colonial and Allied abuses.'],
            ['historical memory debates', 'Ongoing political, educational, and diplomatic disputes over how nations remember, apologize for, or minimize wartime atrocities.']
          ],
          [],
          [
            P(
              'Justice Robert H. Jackson, Opening Statement at the Nuremberg Trials (November 21, 1945)',
              'International Tribunal Address (Comparing Viewpoints)',
              'Chief U.S. prosecutor Robert Jackson argues that civilization cannot survive if aggressive war and crimes against humanity go unpunished. Examine how he elevates international law above state sovereignty.'
            ),
            P(
              'Asian Wartime Civilian & POW Testimony (Nanjing / Comfort Women / Bataan)',
              'Survivor & Witness Testimony (Comparing Viewpoints)',
              'Testimonies from Nanjing, Comfort Women survivors, and Bataan POWs document atrocities largely marginalized in early Cold War diplomacy. Compare their quest for recognition with Nuremberg’s legal framing.'
            )
          ]
        )
      ]
    ),
    C(
      'Aftermath, Human Rights & the Postwar Order (1945–1948)',
      'How did the conferences, institutions, and ruins of 1945 create both a new human rights framework and the global rivalry that became the Cold War?',
      R({
        vocabCheck: [
          'Compare the diplomatic compromises and escalating tensions among the Big Three at the Yalta Conference and Potsdam Conference regarding Eastern Europe, spheres of influence, and the division of Germany.',
          'Analyze the structural shift from League of Nations to UN in the United Nations (1945), contrasting the General Assembly vs. Security Council, the role of veto power, and the limits of UN enforcement.',
          'Evaluate the drafting and significance of the Universal Declaration of Human Rights (1948) under Eleanor Roosevelt alongside the UN’s decolonization clause (self-determination).',
          'Explain how Bretton Woods (IMF/World Bank) and the Marshall Plan sought to prevent economic collapse and European devastation while sharpening dollar diplomacy vs. Soviet bloc rivalry behind the Iron Curtain.',
          'Assess the postwar occupation of Japan and the MacArthur constitution (Japan) alongside the refugee crisis (displaced persons) across Europe and Asia.',
          'Analyze the structural shift to bipolar world order dominated by two superpowers—the United States and the Soviet Union—and previewed by NATO (preview).',
          'Evaluate how the weakening of Britain & France collided with Atlantic Charter promises vs. empire, fueling anti-colonial veteran mobilization and rising nationalism in Asia & Africa (decolonization (preview)).',
          'Trace how economic recovery in Western Europe and Japan coexisted with ideological partition and anti-colonial upheaval between 1945 and 1948.'
        ],
        timelineOrder: [
          'February 1945: The Big Three meet at the Yalta Conference, agreeing to divide Germany into occupation zones, establish the United Nations, and hold free elections in Eastern Europe.',
          'July–October 1945: Amid European devastation and a massive refugee crisis (displaced persons), Truman, Churchill/Attlee, and Stalin clash at the Potsdam Conference over Germany and spheres of influence, while the United Nations (1945) formally launches.',
          '1946: Winston Churchill warns of an "Iron Curtain" descending across Europe as Soviet-backed regimes consolidate control and Western powers confront the limits of UN enforcement under Security Council veto power.',
          '1947: U.S. Occupation authorities implement the MacArthur constitution (Japan) while Secretary of State George Marshall unveils the Marshall Plan to rebuild Western Europe—deepening dollar diplomacy vs. Soviet bloc division.',
          '1947–1948: The weakening of Britain & France accelerates rising nationalism in Asia & Africa and anti-colonial veteran mobilization, as India and Pakistan gain independence (1947) and colonial empires fracture.',
          'December 1948: Chaired by Eleanor Roosevelt, the UN adopts the Universal Declaration of Human Rights (1948), even as the structural shift to bipolar world order sets the stage for NATO (preview) in 1949.'
        ],
        visualAnalysis: [
          'Examine the Postwar Global Order Matrix (hist-g10-u7-postwar-order-matrix): Compare the institutional design of the United Nations (General Assembly vs. Security Council, veto power, UDHR) and Bretton Woods (IMF/World Bank) against the geopolitical reality of the division of Germany, spheres of influence, and the emerging Iron Curtain. Where did cooperative internationalism succeed, and where did bipolar rivalry block enforcement?',
          'Analyze the Unit 7 Master Timeline (1939–1948) (hist-g10-u7-timeline): Trace the causal arc from Axis expansion (1939–1942) and Allied turning points (1942–1945) to the Yalta/Potsdam conferences, the Marshall Plan, and decolonization. How did wartime mobilization directly accelerate both the Cold War and the collapse of European empires?'
        ],
        sourceAnalysis: [
          'Compare the Universal Declaration of Human Rights (1948) with Winston Churchill’s "Iron Curtain" Speech (March 1946): How does the UDHR articulate universal individual rights, dignity, and self-determination in response to the Holocaust, while Churchill’s speech frames Europe’s ideological partition and power politics?',
          'Compare George Marshall’s Harvard Commencement Speech (June 1947) with the Soviet Rejection of the Marshall Plan / an Anti-Colonial Nationalist Response (1947): How does Marshall present economic recovery as a non-ideological remedy against hunger and chaos, while Soviet critics denounce "dollar imperialism" and colonized peoples question why European reconstruction took priority over imperial liberation?'
        ],
        checkUnderstanding: [
          'Explain why tensions between the United States and the Soviet Union escalated from the Yalta Conference to the Potsdam Conference, leading to the division of Germany and competing spheres of influence.',
          'Analyze how the United Nations (1945) sought to avoid the failures of the League of Nations while remaining constrained by Security Council veto power and the limits of UN enforcement.',
          'Evaluate how the Marshall Plan and Bretton Woods (IMF/World Bank) fostered Western economic recovery while solidifying a bipolar world order and provoking Soviet bloc countermeasures.',
          'Assess why World War II accelerated decolonization across Asia and Africa by connecting the weakening of Britain & France, anti-colonial veteran mobilization, and Atlantic Charter promises vs. empire.'
        ],
        discussion: [
          'Structured Debate 1 — Idealism vs. Realism in 1945–1948: Did the United Nations (1945) and the Universal Declaration of Human Rights (1948) genuinely transform global politics, or were universal human rights immediately subordinated to superpower veto power and Cold War spheres of influence?',
          'Structured Debate 2 — Who Ended the European Empires?: Was post-1945 decolonization driven primarily by the material weakening of Britain & France during World War II, or by rising nationalism in Asia & Africa, anti-colonial veteran mobilization, and the ideological contradiction of Atlantic Charter promises vs. empire?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Synthesize how World War II transformed global warfare, international human rights law, and the global balance of power between 1939 and 1948. Using evidence from wartime mobilization, Holocaust accountability, postwar conferences, and economic reconstruction plans, evaluate the continuity and change between the prewar multipolar/imperial system and the postwar bipolar/UN order.'
      }),
      [
        S(
          'Postwar Conferences & the United Nations',
          [
            'At the Yalta Conference and Potsdam Conference, the Big Three—the United States, the Soviet Union, and Great Britain—negotiated the defeat of the Axis, the four-zone division of Germany, and the postwar occupation of Japan, while clashing over Eastern European spheres of influence that Winston Churchill soon labeled the Iron Curtain.',
            'Amidst massive European devastation and a continental refugee crisis (displaced persons), the Allies established the United Nations (1945)—marking a shift from League of Nations to UN by granting the Security Council binding authority backed by major-power participation.',
            'However, the contrast between the General Assembly vs. Security Council and the permanent-member veto power exposed the limits of UN enforcement whenever Cold War rivals disagreed.',
            'Simultaneously, Western powers built the Bretton Woods (IMF/World Bank) financial architecture to stabilize trade and currencies, while UN Charter principles included a decolonization clause (self-determination) for non-self-governing territories.',
            'Chaired by Eleanor Roosevelt, the UN Commission on Human Rights drafted the landmark Universal Declaration of Human Rights (1948), enshrining civil, political, and social rights in direct response to Nazi atrocities.'
          ],
          [
            ['Yalta Conference', 'February 1945 summit of Roosevelt, Churchill, and Stalin planning Germany’s occupation, Soviet entry against Japan, the UN, and Eastern European elections.'],
            ['Potsdam Conference', 'July–August 1945 summit of Truman, Churchill/Attlee, and Stalin marked by sharp disputes over German reparations, Polish borders, and Soviet control in Eastern Europe.'],
            ['division of Germany', 'Postwar partition of Germany and Berlin into American, British, French, and Soviet occupation zones that hardened into East and West Germany in 1949.'],
            ['United Nations (1945)', 'Global intergovernmental organization founded in 1945 to maintain international peace, foster cooperation, and promote human rights.'],
            ['Security Council', 'UN executive body responsible for peace and security, featuring five permanent members (US, USSR, UK, France, China) with veto power.'],
            ['Universal Declaration of Human Rights (1948)', 'Landmark 1948 UN document proclaiming universal, inalienable rights for all people regardless of race, sex, religion, or nationality.'],
            ['Big Three', 'Wartime leadership coalition of the United States, the Soviet Union, and Great Britain that shaped Allied strategy and postwar borders.'],
            ['Iron Curtain', 'Term popularized by Winston Churchill in 1946 describing the ideological and political barrier dividing Soviet-dominated Eastern Europe from Western Europe.'],
            ['occupation of Japan', '1945–1952 Allied (primarily U.S.) administration led by General Douglas MacArthur that demilitarized, democratized, and restructured Japan.'],
            ['Eleanor Roosevelt', 'Former U.S. First Lady and first chair of the UN Commission on Human Rights, pivotal in securing adoption of the 1948 Universal Declaration of Human Rights.'],
            ['veto power', 'Authority of any of the five permanent Security Council members to block substantive UN resolutions, preventing action against superpower interests.'],
            ['refugee crisis (displaced persons)', 'Postwar emergency involving tens of millions of uprooted Europeans and Asians—including Holocaust survivors, forced laborers, and expelled minorities.'],
            ['Bretton Woods (IMF/World Bank)', '1944 Allied monetary conference creating the International Monetary Fund and World Bank to stabilize exchange rates and finance reconstruction.'],
            ['spheres of influence', 'Regions where a great power claims predominant political, military, or economic control, central to Soviet-Western friction in 1945–1948.'],
            ['General Assembly vs. Security Council', 'Institutional division between the UN’s universal deliberative chamber (one nation, one vote) and its smaller enforcement council dominated by five veto powers.'],
            ['limits of UN enforcement', 'Structural weakness of the UN when Security Council vetoes or Cold War rivalries prevented collective intervention against aggression or human rights abuses.'],
            ['decolonization clause (self-determination)', 'UN Charter commitment recognizing the right of colonized peoples to progress toward self-government and independence.'],
            ['shift from League of Nations to UN', 'Institutional evolution from the weak, U.S.-absent League of Nations to a broader UN equipped with Security Council enforcement mechanisms.']
          ],
          ['hist-g10-u7-postwar-order-matrix'],
          [
            P(
              'Universal Declaration of Human Rights (December 10, 1948)',
              'International Human Rights Charter (Comparing Viewpoints)',
              'Adopted in the shadow of the Holocaust, the UDHR declares all humans born free and equal in dignity and rights. Evaluate its moral universality against the UN’s lack of binding enforcement.'
            ),
            P(
              'Winston Churchill, "The Sinews of Peace" ("Iron Curtain" Speech, March 1946)',
              'Cold War Political Address (Comparing Viewpoints)',
              'Speaking in Fulton, Missouri, Churchill warns that an Iron Curtain has descended from Stettin to Trieste. Contrast his balance-of-power realism with the UDHR’s universalist idealism.'
            )
          ]
        ),
        S(
          'Superpowers, Reconstruction & Weakened Empires',
          [
            'World War II shattered traditional European multipolarity, producing a structural shift to bipolar world order dominated by two rival superpowers: the economically intact United States and the militarily vast Soviet Union.',
            'To counter European devastation, stimulate economic recovery, and contain communism, Washington launched the 1947 Marshall Plan—framing dollar diplomacy vs. Soviet bloc competition—while transforming Japan under the demilitarized, democratic MacArthur constitution (Japan) and laying the groundwork for NATO (preview).',
            'Meanwhile, the material and financial weakening of Britain & France made maintaining vast overseas colonies unsustainable.',
            'Exposed to the contradiction of Atlantic Charter promises vs. empire, colonized societies mobilized through anti-colonial veteran mobilization and rising nationalism in Asia & Africa, accelerating the wave of postwar decolonization (preview).'
          ],
          [
            ['Marshall Plan', '1947–1951 U.S. aid program (European Recovery Program) injecting over $13 billion into Western European economic recovery to stabilize democracies and curb communism.'],
            ['superpowers', 'States possessing unmatched global military, economic, and ideological reach—specifically the United States and the Soviet Union after 1945.'],
            ['United States', 'Western superpower emerging from WWII with an intact homeland, atomic monopoly (until 1949), and dominant industrial and financial capacity.'],
            ['Soviet Union', 'Eurasian communist superpower that suffered ~27 million WWII deaths yet emerged with massive Red Army forces controlling Eastern Europe.'],
            ['decolonization (preview)', 'Post-1945 dismantling of European colonial empires across Asia, the Middle East, and Africa into newly independent nation-states.'],
            ['NATO (preview)', 'North Atlantic Treaty Organization (founded 1949), a collective-defense military alliance uniting the United States, Canada, and Western Europe against Soviet expansion.'],
            ['European devastation', 'Physical, demographic, and economic ruin across Europe in 1945—bombed cities, shattered transport, famine, and collapsed currencies.'],
            ['MacArthur constitution (Japan)', '1947 Japanese constitution drafted under U.S. occupation that established parliamentary democracy, civil liberties, women’s suffrage, and Article 9’s renunciation of war.'],
            ['economic recovery', 'Rapid postwar rebuilding of Western Europe and Japan aided by U.S. capital, trade integration, and industrial modernization.'],
            ['weakening of Britain & France', 'Severe wartime debt, manpower losses, and loss of imperial prestige in Asia that left Britain and France unable to sustain global empires.'],
            ['rising nationalism in Asia & Africa', 'Surge of organized independence movements after 1945 demanding sovereignty in India, Indonesia, Vietnam, West Africa, and North Africa.'],
            ['dollar diplomacy vs. Soviet bloc', 'Cold War economic divide between U.S.-financed capitalist reconstruction in Western Europe and Soviet-directed command economies in Eastern Europe.'],
            ['structural shift to bipolar world order', 'Post-1945 transformation from a multipolar European imperial system to a global order centered on two rival superpowers.'],
            ['anti-colonial veteran mobilization', 'Political activism of African and Asian soldiers who fought for Allied freedom abroad and returned home demanding citizenship and independence.'],
            ['Atlantic Charter promises vs. empire', 'Hypocrisy highlighted by anti-colonial leaders when Britain and France denied self-determination to colonies despite signing the 1941 Atlantic Charter.']
          ],
          ['hist-g10-u7-timeline'],
          [
            P(
              'George C. Marshall, Harvard Commencement Address (June 5, 1947)',
              'Foreign Policy Speech (Comparing Viewpoints)',
              'U.S. Secretary of State Marshall proposes massive American aid to revive Europe’s shattered economy against "hunger, poverty, desperation, and chaos." Analyze how economic recovery doubles as Cold War strategy.'
            ),
            P(
              'Soviet Critique of the Marshall Plan & Anti-Colonial Nationalist Response (1947)',
              'Diplomatic & Nationalist Statements (Comparing Viewpoints)',
              'Moscow rejects Marshall aid as "dollar imperialism" encroaching on sovereignty, while Asian and African nationalists question why European empires receive U.S. backing while colonies await freedom.'
            )
          ]
        )
      ]
    )
  ]
};
