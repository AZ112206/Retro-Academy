// u8-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 8
// Unit 8: World War I & the Roaring Twenties (1914 – 1929)
// 3 chapters (Ch. 22–24), 6 sections. Constitutional, diplomatic, and cultural-historiographical depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 8: World War I & the Roaring Twenties',
  summary:
    'An analytical study of World War I and the 1920s from 1914 to 1929: how Allied loans, submarine warfare, and the Zimmermann Telegram ended neutrality before the Senate rejected collective security in the Treaty of Versailles; how wartime bureaucracy, Schenck and Abrams, the Great Migration, Red Summer, Tulsa, and the First Red Scare reshaped civil liberties and race relations; and how 1920s consumer capitalism, speculation, and the Harlem Renaissance clashed with nativism, eugenics, and the 1924 National Origins quotas.',
  chapters: [
    C(
      'World War I — Neutrality, Entry & Diplomacy (1914 – 1919)',
      'Why did the United States abandon neutrality to enter World War I, and how did competing visions of peace shape the Treaty of Versailles and postwar foreign policy?',
      R({
        vocabCheck: [
          'loans & munitions trade with Allies & neutrality',
          'unrestricted submarine warfare, RMS Lusitania (1915) & Sussex Pledge',
          'Zimmermann Telegram & "make the world safe for democracy"',
          'Convoy system & AEF impact on stalemate (Pershing)',
          'Belleau Wood, St. Mihiel, Meuse–Argonne & Harlem Hellfighters',
          'Fourteen Points, self-determination & Mandate System',
          'Treaty of Versailles (1919), Big Four, war guilt clause & reparations',
          'League of Nations, Article X & Irreconcilables vs. Reservationists',
          'Henry Cabot Lodge, Senate foreign-policy checks & Senate rejection',
          'collective security vs. unilateralism & seeds of isolationism'
        ],
        timelineOrder: [
          '1915–1916: Sinking of RMS Lusitania (1915) tests U.S. neutrality amid massive loans & munitions trade with Allies; Germany issues the 1916 Sussex Pledge.',
          '1917: Resumed unrestricted submarine warfare and the Zimmermann Telegram prompt Wilson\'s pledge to "make the world safe for democracy."',
          '1918 (Spring–Fall): Convoy system and AEF offensives (Belleau Wood, St. Mihiel, Meuse–Argonne, Harlem Hellfighters) break the stalemate by Armistice Day (Nov. 11, 1918).',
          '1919 (June): Big Four sign the Treaty of Versailles (1919), blending the League of Nations and Mandate System with the war guilt clause and reparations.',
          '1919–1920: Wilson\'s stroke & tour fail to bridge Irreconcilables vs. Reservationists over Article X and Senate foreign-policy checks.',
          '1920: Senate rejection leaves the U.S. outside the League, planting seeds of isolationism (causal chain: economic entanglement → decisive intervention → unilateral retreat).'
        ],
        visualAnalysis: [
          'Examine the Western Front & AEF Offensives map (hist-g11-u8-ww1-aef-map): Trace how the Convoy system and Pershing\'s independent AEF operations from Château-Thierry to Meuse–Argonne reversed the 1914–1917 trench stalemate.',
          'Analyze Leonard Raven-Hill\'s 1919 cartoon "The Gap in the Bridge" (hist-g11-u8-red-scare-league-cartoon): How does the missing U.S.A. keystone visualize the tension between collective security vs. unilateralism?'
        ],
        sourceAnalysis: [
          'Compare Woodrow Wilson\'s April 1917 War Message with Senator George Norris\'s anti-war Senate speech: How does Wilson frame intervention in universal democratic terms while Norris attributes U.S. entry to loans & munitions trade with Allies?',
          'Compare Wilson\'s defense of the League of Nations with Henry Cabot Lodge\'s Senate objections: How do they clash over Article X, constitutional Senate foreign-policy checks, and national sovereignty?'
        ],
        checkUnderstanding: [
          'Why did loans & munitions trade with Allies complicate official neutrality from 1914 to 1917, and how did the RMS Lusitania (1915), Sussex Pledge, and Zimmermann Telegram trigger U.S. entry?',
          'How did the Convoy system and AEF impact on stalemate—including the Harlem Hellfighters (369th Infantry)—shape the final year of World War I?',
          'How did the Mandate System and colonial compromises in the Treaty of Versailles (1919) contradict Wilson\'s promise of self-determination?',
          'Explain how Article X, Irreconcilables vs. Reservationists, and Wilson\'s refusal to compromise planted the seeds of isolationism.'
        ],
        discussion: [
          'Structured Debate 1 — Idealism vs. Economic Interest (1917): Was U.S. entry into World War I driven primarily by German submarine attacks and Wilson\'s democratic ideals, or by Wall Street loans & munitions trade with Allies?',
          'Structured Debate 2 — Collective Security vs. Constitutional Prerogative (1919): Did Henry Cabot Lodge\'s reservations represent responsible Senate foreign-policy checks, or partisan sabotage that crippled postwar collective security?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1914 – 1929): Evaluate the extent to which World War I and rapid 1920s modernization transformed American society, civil liberties, and global posture between 1914 and 1929. Synthesize U.S. entry and the Versailles debate, wartime speech restrictions (Schenck, Abrams), the Great Migration and Red Summer, and 1920s consumerism versus nativist backlash.'
      }),
      [
        S(
          'From Neutrality to the Western Front',
          [
            'Although Wilson proclaimed neutrality in World War I (1914–1918), massive loans & munitions trade with Allies tied the U.S. economy to the Allied vs. Central Powers struggle.',
            'German unrestricted submarine warfare—dramatized by the RMS Lusitania (1915) and the broken Sussex Pledge—plus the Zimmermann Telegram led Wilson to ask Congress to "make the world safe for democracy" in April 1917.',
            'The Anglo-American Convoy system slashed U-boat losses while John J. Pershing\'s American Expeditionary Forces (AEF)—including the Harlem Hellfighters (369th Infantry)—delivered decisive AEF impact on stalemate at Belleau Wood / Château-Thierry, St. Mihiel, and the Meuse–Argonne Offensive.',
            'By Armistice Day (Nov. 11, 1918), over two million American soldiers in France had helped break four years of trench warfare.'
          ],
          [
            ['World War I (1914–1918)', 'Global conflict between the Allied Powers and Central Powers that ended four empires and elevated the U.S. economically.'],
            ['neutrality', 'Official 1914–1917 U.S. policy strained by unequal Allied trade and naval blockades.'],
            ['unrestricted submarine warfare', 'German U-boat strategy targeting Allied-bound merchant and passenger vessels without warning.'],
            ['RMS Lusitania (1915)', '1915 U-boat sinking killing 1,198 passengers including 128 Americans.'],
            ['Zimmermann Telegram', '1917 German diplomatic cable proposing a Mexican alliance against the United States.'],
            ['trench warfare', 'Static attrition warfare across fortified Western Front lines.'],
            ['American Expeditionary Forces (AEF)', 'U.S. military forces in Europe commanded by General Pershing.'],
            ['John J. Pershing', 'AEF commander who insisted on an independent U.S. army on the Western Front.'],
            ['Armistice Day (Nov. 11, 1918)', 'November 11, 1918 ceasefire ending WWI combat.'],
            ['Sussex Pledge', '1916 German pledge to spare passenger ships—revoked in 1917.'],
            ['Allied vs. Central Powers', 'Britain, France, Russia, Italy, and the U.S. versus Germany, Austria-Hungary, and the Ottoman Empire.'],
            ['Belleau Wood / Château-Thierry', 'June 1918 battles halting Germany\'s spring offensive near Paris.'],
            ['St. Mihiel', 'September 1918 U.S. First Army offensive pinching off a German salient.'],
            ['Meuse–Argonne Offensive', 'Final 47-day Allied and AEF offensive forcing Germany toward armistice.'],
            ['Harlem Hellfighters (369th Infantry)', 'Segregated Black New York regiment that fought 191 days under French command and earned the Croix de Guerre.'],
            ['"make the world safe for democracy"', 'Wilson\'s April 1917 war-message phrase framing U.S. intervention as an ideological crusade for democratic self-rule.'],
            ['loans & munitions trade with Allies', 'Over $2 billion in U.S. private bank loans and war materiel shipped to Britain and France before April 1917.'],
            ['Convoy system', 'Naval tactic of escorting merchant ships in guarded groups with destroyers, cutting U-boat sinkings dramatically.'],
            ['AEF impact on stalemate', 'Arrival of 250,000+ fresh U.S. troops per month in 1918, offsetting Russia\'s exit and exhausting German reserves.']
          ],
          ['hist-g11-u8-ww1-aef-map'],
          [
            P(
              'Woodrow Wilson\'s War Message (April 1917) vs. Senator George Norris\'s Anti-War Speech',
              'Presidential Address & Senate Speech',
              'Analyze Wilson\'s universalist call to make the world safe for democracy alongside Norris\'s critique of Wall Street loans and munitions profiteering.'
            )
          ]
        ),
        S(
          'The Fourteen Points & the Treaty of Versailles',
          [
            'Wilson\'s Fourteen Points championed open diplomacy, free trade, self-determination, and a League of Nations—yet at Paris, the Big Four carved up German and Ottoman colonies under a League Mandate System while imposing the war guilt clause and reparations in the Treaty of Versailles (1919).',
            'In the U.S. Senate, Irreconcilables vs. Reservationists led by Henry Cabot Lodge clashed with Wilson over Article X and constitutional Senate foreign-policy checks.',
            'Wilson\'s stroke & tour ended compromise, resulting in Senate rejection and a turn from collective security vs. unilateralism.',
            'Although the U.S. remained economically active in Europe during the 1920s, refusing the League planted the political seeds of isolationism.'
          ],
          [
            ['Fourteen Points', 'Wilson\'s 1918 peace blueprint emphasizing open treaties, self-determination, and collective security.'],
            ['self-determination', 'Principle of national self-rule—applied selectively in Europe while largely denied to colonized peoples in Asia and Africa.'],
            ['League of Nations', 'Postwar international body created to prevent aggression through diplomacy and sanctions.'],
            ['Treaty of Versailles (1919)', '1919 peace treaty imposing heavy penalties on Germany and establishing the League of Nations.'],
            ['reparations', 'Massive indemnity payments demanded from Germany by the European Allies.'],
            ['Henry Cabot Lodge', 'Senate Foreign Relations chairman who led Reservationist demands to amend the League Covenant.'],
            ['Senate rejection', '1919 and 1920 Senate votes refusing to ratify the Treaty of Versailles.'],
            ['Irreconcilables vs. Reservationists', 'Senators who rejected the League outright versus those willing to ratify with Lodge\'s sovereignty reservations.'],
            ['Article X', 'League Covenant provision pledging collective defense of members\' borders, criticized as bypassing Congress\'s war power.'],
            ['Big Four', 'Wilson, Lloyd George, Clemenceau, and Orlando at the 1919 Paris Peace Conference.'],
            ['war guilt clause', 'Treaty clause assigning Germany sole blame for WWI.'],
            ['Wilson\'s stroke & tour', '1919 national speaking tour ending in Wilson\'s stroke and legislative deadlock.'],
            ['collective security vs. unilateralism', 'Debate between binding international peacekeeping commitments and preserving independent U.S. freedom of action.'],
            ['Mandate System', 'League arrangement transferring former German and Ottoman territories to British, French, and Japanese control rather than granting independence.'],
            ['Senate foreign-policy checks', 'Constitutional two-thirds treaty ratification requirement and Congress\'s sole power to declare war.'],
            ['seeds of isolationism', 'Post-1919 public disillusionment with European power politics that later fueled 1930s Neutrality Acts.']
          ],
          ['hist-g11-u8-red-scare-league-cartoon'],
          [
            P(
              'Wilson\'s Defense of the League of Nations vs. Henry Cabot Lodge\'s Senate Objections',
              'Speeches & League Cartoon',
              'Analyze how Wilson\'s vision of collective security collided with Lodge\'s defense of Senate treaty checks and unilateralism.'
            )
          ]
        )
      ]
    ),
    C(
      'The WWI Home Front & Postwar Backlash (1917 – 1920)',
      'How did wartime mobilization expand federal power, transform the lives of women and Black Americans, and trigger sharp conflicts over free speech and radicalism?',
      R({
        vocabCheck: [
          'Selective Service Act (draft) & expansion of federal bureaucracy',
          'War Industries Board, Herbert Hoover & wartime labor truce (NWLB)',
          'Committee on Public Information (CPI), George Creel & anti-German sentiment',
          'Espionage Act (1917), Sedition Act (1918) & Eugene V. Debs (imprisonment)',
          'Schenck v. United States (1919) & Abrams v. United States (1919)',
          '1918 Influenza Pandemic',
          'Great Migration, push-pull factors & women\'s war work',
          'Red Summer (1919), Chicago Race Riot (1919) & Tulsa Race Massacre (1921 bridge)',
          'First Red Scare (1919–1920), Soviet Revolution fear & IWW (Wobblies) suppression',
          'Palmer Raids (A. Mitchell Palmer / J. Edgar Hoover) & nativism & labor backlash'
        ],
        timelineOrder: [
          '1917: Selective Service Act (draft), War Industries Board, CPI, and Espionage Act (1917) launch a massive expansion of federal bureaucracy.',
          '1918: Sedition Act (1918) jails critics like Eugene V. Debs; NWLB mediates a wartime labor truce as the 1918 Influenza Pandemic strikes.',
          '1919 (Spring–Fall): Schenck v. United States (1919) sets "clear and present danger," while Holmes dissents in Abrams v. United States (1919).',
          '1919 (Summer): Seattle General Strike, Boston Police Strike (1919), and Chicago Race Riot (1919) erupt during Red Summer (1919).',
          '1919–1920: Soviet Revolution fear drives the First Red Scare (1919–1920), Palmer Raids, and IWW (Wobblies) suppression.',
          '1920–1921: 19th Amendment (link) passes amid nativism & labor backlash, while racial terror peaks in the Tulsa Race Massacre (1921 bridge) (causal chain: total war mobilization → civil liberties & racial tensions → postwar reaction).'
        ],
        visualAnalysis: [
          'Examine the Great Migration Map (hist-g11-u8-great-migration-map): Trace how push-pull factors redirected Black labor to Northern and Western cities, and connect this demographic shift to Red Summer (1919) and the Tulsa Race Massacre (1921 bridge).',
          'Cross-reference the map with wartime mobilization: Why did Northern wartime labor shortages open factory doors to Black Southerners and women while sparking backlash once soldiers returned in 1919?'
        ],
        sourceAnalysis: [
          'Compare Justice Holmes\'s majority opinion in Schenck v. United States (1919) with Eugene V. Debs\'s 1918 Canton, Ohio speech (and Holmes\'s later dissent in Abrams): How did wartime anxieties reshape Supreme Court free-speech doctrine?',
          'Compare Black migrant letters and Jacob Lawrence\'s Migration Series with A. Mitchell Palmer\'s "The Case Against the Reds" (1920): How do both sources illuminate the simultaneous aspirations and nativist/racial anxieties of 1919–1920?'
        ],
        checkUnderstanding: [
          'How did the War Industries Board, Herbert Hoover (Food Administration), and the wartime labor truce (NWLB) drive an unprecedented expansion of federal bureaucracy—while the 1918 Influenza Pandemic compounded wartime dislocation?',
          'Contrast Schenck v. United States (1919) ("clear and present danger") with Holmes\'s dissent in Abrams v. United States (1919) defending a "marketplace of ideas."',
          'How did Soviet Revolution fear fuel IWW (Wobblies) suppression, nativism & labor backlash, and the Palmer Raids led by A. Mitchell Palmer and J. Edgar Hoover?',
          'How did the Great Migration and Red Summer (1919) connect to the later Tulsa Race Massacre (1921 bridge)?'
        ],
        discussion: [
          'Structured Debate 1 — Wartime Free Speech: Was the Supreme Court justified in upholding convictions under the Espionage and Sedition Acts in Schenck, or did Holmes\'s shift in Abrams prove wartime repression went too far?',
          'Structured Debate 2 — The 1919 Turning Point: Why did the end of World War I produce intense strikes, the First Red Scare, and Red Summer instead of a peaceful "return to normalcy"?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1917 – 1921): Evaluate the extent to which World War I mobilization and postwar anxieties transformed federal power, civil liberties, and race and labor relations between 1917 and 1921. Analyze federal economic agencies (WIB, NWLB), speech restrictions (Espionage/Sedition Acts, Schenck, Abrams), the Great Migration and Red Summer/Tulsa, and the First Red Scare.'
      }),
      [
        S(
          'Mobilization, Propaganda & Civil Liberties',
          [
            'WWI triggered an unprecedented expansion of federal bureaucracy: the Selective Service Act (draft), War Industries Board, Herbert Hoover (Food Administration), Victory Gardens, Liberty Bonds, and a wartime labor truce (NWLB) trading higher wages and union recognition for no-strike pledges.',
            'George Creel\'s Committee on Public Information (CPI) fueled both patriotism and harsh anti-German sentiment, even as the global 1918 Influenza Pandemic killed roughly 675,000 Americans.',
            'The Espionage Act (1917) and Sedition Act (1918) led to Eugene V. Debs (imprisonment), upheld under Schenck v. United States (1919) ("clear and present danger").',
            'Months later, in Abrams v. United States (1919), Justice Oliver Wendell Holmes Jr. reversed course in a famous dissent defending the "free trade in ideas."'
          ],
          [
            ['Selective Service Act (draft)', '1917 conscription law raising a national citizen army.'],
            ['War Industries Board', 'Federal board coordinating industrial output, prices, and raw materials.'],
            ['Victory Gardens', 'Civilian gardens conserving commercial food for Allied troops.'],
            ['Liberty Bonds', 'Federal war bonds financing two-thirds of U.S. WWI costs.'],
            ['Committee on Public Information (CPI)', 'Federal propaganda agency directed by George Creel.'],
            ['Espionage Act (1917)', 'Statute criminalizing obstruction of military recruitment and the draft.'],
            ['Sedition Act (1918)', 'Law outlawing disloyal or abusive speech about the government, flag, or military.'],
            ['Schenck v. United States (1919)', 'Supreme Court decision upholding draft-leaflet convictions under the "clear and present danger" test.'],
            ['Herbert Hoover (Food Administration)', 'Agency head promoting voluntary conservation to feed Allied armies.'],
            ['George Creel', 'Journalist directing the CPI\'s massive wartime publicity campaign.'],
            ['Eugene V. Debs (imprisonment)', '1918 Sedition Act conviction of the Socialist leader for an anti-war speech.'],
            ['anti-German sentiment', 'Wartime suppression of German language, culture, and suspected German Americans.'],
            ['"clear and present danger"', 'Legal test permitting speech restrictions when expression poses an immediate, substantive threat.'],
            ['Abrams v. United States (1919)', 'Supreme Court case upholding convictions of anti-intervention pamphleteers, famous for Justice Holmes\'s dissent defending free speech.'],
            ['wartime labor truce (NWLB)', 'National War Labor Board mediation granting workers an eight-hour day and union rights in exchange for no-strike pledges.'],
            ['1918 Influenza Pandemic', 'Deadly global flu outbreak spread along troop routes, killing ~675,000 Americans and ~50 million worldwide.'],
            ['expansion of federal bureaucracy', 'Permanent precedent of federal agencies managing industrial output, food, rail, labor, and public information.']
          ],
          [],
          [
            P(
              'Justice Oliver Wendell Holmes\'s *Schenck* Opinion (1919) vs. Eugene V. Debs\'s Canton Speech (1918)',
              'Supreme Court Ruling & Anti-War Speech',
              'Analyze how Schenck\'s "clear and present danger" doctrine collided with Debs\'s defense of working-class dissent—and how Holmes later pivoted in Abrams.'
            )
          ]
        ),
        S(
          'The Great Migration, Women & the First Red Scare',
          [
            'Driven by push-pull factors, over a million Black Southerners moved north and west in the Great Migration, while women\'s war work helped secure the 19th Amendment (link).',
            'Postwar inflation and demobilization sparked the Seattle General Strike, Boston Police Strike (1919), and Red Summer (1919)—including the Chicago Race Riot (1919)—culminating two years later in the Tulsa Race Massacre (1921 bridge), where white mobs destroyed Greenwood\'s prosperous "Black Wall Street."',
            'Soviet Revolution fear after 1917 fueled IWW (Wobblies) suppression and broad nativism & labor backlash during the First Red Scare (1919–1920).',
            'Attorney General A. Mitchell Palmer and aide J. Edgar Hoover launched the warrantless Palmer Raids, arresting thousands of immigrant workers and deporting hundreds.'
          ],
          [
            ['Great Migration', 'Mass relocation of Black Southerners to Northern, Midwestern, and Western industrial cities.'],
            ['women\'s war work', 'Wartime industrial, clerical, and medical labor by women that accelerated suffrage victory.'],
            ['19th Amendment (link)', '1920 constitutional suffrage victory reinforced by wartime service.'],
            ['First Red Scare (1919–1920)', 'Postwar anti-communist panic targeting unions, socialists, and immigrants.'],
            ['Palmer Raids', 'Warrantless 1919–1920 Justice Department sweeps arresting thousands of suspected radicals.'],
            ['Red Summer (1919)', 'Wave of deadly anti-Black violence across more than 25 U.S. cities in 1919.'],
            ['Chicago Race Riot (1919)', 'Week-long July 1919 racial clash leaving 38 dead and over 500 injured.'],
            ['push-pull factors', 'Southern Jim Crow terror and boll weevil ruin (push) alongside Northern industrial wages (pull).'],
            ['Boston Police Strike (1919)', 'Police strike crushed by Governor Calvin Coolidge, propelling him to the vice presidency.'],
            ['Seattle General Strike', 'Citywide 1919 strike of 65,000 workers labeled revolutionary by conservatives.'],
            ['A. Mitchell Palmer', 'Attorney General who spearheaded the 1919–1920 anti-radical raids.'],
            ['J. Edgar Hoover', 'Radical Division chief during the Palmer Raids and future FBI director.'],
            ['IWW (Wobblies) suppression', 'Wartime and postwar prosecutions, vigilante attacks, and raids that crippled the radical Industrial Workers of the World.'],
            ['Soviet Revolution fear', 'Anxiety following the 1917 Bolshevik Revolution in Russia that strikes and immigrant activism signaled imminent U.S. upheaval.'],
            ['nativism & labor backlash', 'Conflation of foreign-born workers with radicalism, weakening unions and fueling 1920s immigration quotas.'],
            ['Tulsa Race Massacre (1921 bridge)', '1921 white mob destruction of Tulsa\'s prosperous Greenwood district ("Black Wall Street"), killing up to 300 Black residents and leaving thousands homeless.']
          ],
          ['hist-g11-u8-great-migration-map'],
          [
            P(
              'Black Migrant Letters & Jacob Lawrence\'s *Migration Series* vs. A. Mitchell Palmer\'s *"The Case Against the Reds"* (1920)',
              'Migrant Letters & Attorney General Essay',
              'Contrast Black migrants\' pursuit of dignity and wages with Palmer\'s nativist portrayal of immigrant radicals.'
            )
          ]
        )
      ]
    ),
    C(
      'The Roaring Twenties — Boom, Culture & Conflict (1920 – 1929)',
      'Why did the 1920s produce both an unprecedented consumer and cultural boom and fierce political, racial, and religious backlash?',
      R({
        vocabCheck: [
          'pro-business deregulation, welfare capitalism & Teapot Dome scandal',
          'Fordney–McCumber Tariff, Dawes Plan & Kellogg–Briand Pact',
          'assembly line, installment buying (credit), radio & advertising & mass culture',
          'speculation & unequal wealth, buying on margin & farm depression in the 1920s',
          'Harlem Renaissance, "New Negro" movement & Marcus Garvey (UNIA)',
          'Langston Hughes, Zora Neale Hurston & Duke Ellington / Louis Armstrong',
          'Lost Generation (Fitzgerald/Hemingway) & flappers',
          'Prohibition (18th Amend.), Volstead Act enforcement & speakeasies (Al Capone)',
          'Scopes Trial (1925), fundamentalism vs. modernism & urban vs. rural divide',
          'Second KKK, Sacco & Vanzetti, eugenics movement, Immigration Act of 1924 & Mexican immigration exemption'
        ],
        timelineOrder: [
          '1920–1922: Warren G. Harding ("return to normalcy") initiates pro-business deregulation; Washington Naval Conference and Fordney–McCumber Tariff follow.',
          '1923–1924: Teapot Dome scandal unfolds; Dawes Plan stabilizes European debt; Immigration Act of 1924 imposes the National Origins quota system with a Mexican immigration exemption (labor).',
          '1925: Scopes Trial (1925) dramatizes fundamentalism vs. modernism and the urban vs. rural divide.',
          '1926–1927: Langston Hughes articulates the "New Negro" movement; Charles Lindbergh flies the Atlantic; Sacco & Vanzetti are executed.',
          '1928: Kellogg–Briand Pact renounces war; Herbert Hoover wins amid farm depression in the 1920s.',
          '1929: Speculation & unequal wealth and buying on margin push stock prices to a perilous peak on the eve of the Crash (causal chain: credit-fueled boom + farm distress → cultural & nativist polarization → 1929 fragility).'
        ],
        visualAnalysis: [
          'Examine the 1920s Consumer Boom Chart (hist-g11-u8-1920s-boom-chart): Explain how advertising & mass culture, installment buying (credit), and buying on margin drove consumer metrics upward while farm income stagnated.',
          'Analyze the 1920s Culture Wars Matrix (hist-g11-u8-culture-clashes-matrix) and Unit 8 Horizontal Timeline (hist-g11-u8-timeline): How did the urban vs. rural divide shape both the Harlem Renaissance and the Second KKK / 1924 Quota Act?'
        ],
        sourceAnalysis: [
          'Compare Calvin Coolidge\'s 1925 "business of America" speech with an agricultural economist\'s warning on farm debt: How do both sources reveal the structural split between corporate prosperity and the farm depression in the 1920s?',
          'Compare Langston Hughes\'s 1926 "The Negro Artist and the Racial Mountain" with the 1925 Scopes Trial transcript: How did both the Harlem Renaissance and the Dayton trial contest cultural authority in modernizing America?'
        ],
        checkUnderstanding: [
          'How did pro-business deregulation, advertising & mass culture, installment buying (credit), and speculation & unequal wealth create fragility beneath 1920s growth—especially given the farm depression in the 1920s?',
          'How did the "New Negro" movement—expressed by Langston Hughes, Zora Neale Hurston, Duke Ellington / Louis Armstrong, and Marcus Garvey (UNIA)—redefine Black cultural and political identity?',
          'Why did Volstead Act enforcement falter amid speakeasies and Al Capone, and how did the Scopes Trial (1925) symbolize the urban vs. rural divide?',
          'How did the eugenics movement, Second KKK, Sacco & Vanzetti, and Immigration Act of 1924 reshape immigration—and why did Congress include a Mexican immigration exemption (labor)?'
        ],
        discussion: [
          'Structured Debate 1 — 1920s Prosperity: Was the Roaring Twenties boom a sustainable modernization of American living standards, or a credit- and speculation-driven bubble built on unequal wealth and agricultural distress?',
          'Structured Debate 2 — Nativism & Cultural Pluralism: How did the eugenics movement and National Origins quota system coexist with the Harlem Renaissance and Jazz Age in the same decade?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1920 – 1929): Evaluate the extent to which the 1920s represented a decade of progressive cultural and economic modernization versus reactionary traditionalism. Synthesize pro-business deregulation, uneven growth (speculation vs. farm depression), the Harlem Renaissance ("New Negro" movement), Lost Generation critiques, Prohibition, Scopes, the Second KKK, and the 1924 Immigration Act.'
      }),
      [
        S(
          'Republican Politics, Consumer Boom & Mass Media',
          [
            'Warren G. Harding ("return to normalcy"), Calvin Coolidge, and Herbert Hoover championed pro-business deregulation, tax cuts, the Fordney–McCumber Tariff, and welfare capitalism—marred by the Teapot Dome scandal—while engaging selectively abroad via the Washington Naval Conference, Dawes Plan, and Kellogg–Briand Pact.',
            'Henry Ford\'s assembly line, radio, Charles Lindbergh\'s celebrity, and modern advertising & mass culture turned automobiles and appliances into everyday expectations via installment buying (credit).',
            'Beneath booming Dow Jones numbers inflated by buying on margin, speculation & unequal wealth concentrated gains at the top while a persistent farm depression in the 1920s crushed rural incomes.',
            'By 1929, soaring household debt, overproduction, and unregulated margin speculation left the economy vulnerable to collapse.'
          ],
          [
            ['Warren G. Harding ("return to normalcy")', '1920 Republican president favoring tax cuts and disengagement from Wilsonian internationalism.'],
            ['Calvin Coolidge', 'President (1923–1929) championing minimal business regulation and balanced federal budgets.'],
            ['Herbert Hoover', 'Commerce Secretary and 1928 president promoting industrial efficiency and voluntary cooperation.'],
            ['Henry Ford', 'Automaker whose moving assembly line standardized mass production.'],
            ['assembly line', 'Mechanized production process lowering consumer prices while intensifying factory pace.'],
            ['installment buying (credit)', 'Consumer financing ("buy now, pay later") driving 1920s retail expansion.'],
            ['radio', 'Mass broadcast network creating national consumer markets and shared culture.'],
            ['Charles Lindbergh', '1927 solo transatlantic aviator idolized in 1920s mass media.'],
            ['Teapot Dome scandal', 'Harding-era bribery scandal involving secret Navy oil reserve leases.'],
            ['welfare capitalism', 'Corporate benefits and company unions designed to deter independent labor organizing.'],
            ['buying on margin', 'Purchasing stocks with borrowed broker credit, amplifying market speculation.'],
            ['Fordney–McCumber Tariff', '1922 protective tariff hindering European exports needed to repay WWI debts.'],
            ['Dawes Plan', '1924 U.S. loan arrangement stabilizing German reparations and Allied debt payments.'],
            ['Washington Naval Conference', '1921–1922 naval arms-limitation agreement among major powers.'],
            ['Kellogg–Briand Pact', '1928 multinational treaty renouncing war without enforcement mechanisms.'],
            ['advertising & mass culture', 'Professionalized marketing creating national brand desires and homogenizing leisure via magazines, film, and radio.'],
            ['pro-business deregulation', '1920s weakening of the FTC and antitrust enforcement alongside steep cuts in top income and corporate taxes.'],
            ['farm depression in the 1920s', 'Chronic post-WWI slump in crop prices and rising foreclosures that left rural America out of the urban boom.'],
            ['speculation & unequal wealth', 'Concentration of 1920s income gains among top earners, fueling real estate and stock bubbles rather than broad wage growth.']
          ],
          ['hist-g11-u8-1920s-boom-chart'],
          [
            P(
              'Calvin Coolidge\'s *"Business of America"* Speech (1925) vs. Agricultural Economist Warning on Farm Debt',
              'Presidential Address & Economic Report',
              'Analyze Coolidge\'s pro-business optimism alongside empirical warnings about the 1920s farm depression and credit fragility.'
            )
          ]
        ),
        S(
          'The Harlem Renaissance & Culture Wars',
          [
            'The Harlem Renaissance—led by Langston Hughes, Zora Neale Hurston, and Jazz Age masters Duke Ellington / Louis Armstrong—embodied the "New Negro" movement of artistic self-assertion, alongside Marcus Garvey (UNIA) and white Lost Generation (Fitzgerald/Hemingway) critiques of materialism.',
            'Across an intensifying urban vs. rural divide, flappers and speakeasies defied traditional norms while weak Volstead Act enforcement under Prohibition (18th Amend.) enriched Al Capone.',
            'The Scopes Trial (1925) pitted William Jennings Bryan vs. Clarence Darrow over fundamentalism vs. modernism.',
            'Meanwhile, the pseudoscientific eugenics movement, the Second KKK, and the Sacco & Vanzetti execution culminated in the Immigration Act of 1924 (National Origins quota system)—which barred Asians and slashed Southern/Eastern European entry while carving out a Mexican immigration exemption (labor) for Southwestern agribusiness.'
          ],
          [
            ['Harlem Renaissance', '1920s Black literary, musical, and artistic renaissance centered in Harlem.'],
            ['Langston Hughes', 'Harlem Renaissance poet celebrating Black vernacular life and racial pride.'],
            ['Zora Neale Hurston', 'Novelist and anthropologist preserving Black Southern folklore.'],
            ['Jazz Age', '1920s cultural era shaped by Black-created jazz music and urban nightlife.'],
            ['flappers', 'Young 1920s women challenging Victorian dress and social conventions.'],
            ['Prohibition (18th Amend.)', '1920–1933 constitutional ban on alcohol manufacture and sale.'],
            ['speakeasies', 'Illegal Prohibition-era bars and nightclubs.'],
            ['Al Capone', 'Chicago crime syndicate boss dominating illegal bootlegging.'],
            ['Scopes Trial (1925)', 'Dayton, Tennessee trial testing state bans on teaching evolution.'],
            ['Second KKK', '1920s nativist white-supremacist revival targeting Black Americans, Catholics, Jews, and immigrants.'],
            ['Sacco & Vanzetti', 'Italian-born anarchists executed in 1927 amid anti-immigrant and anti-radical prejudice.'],
            ['Immigration Act of 1924', 'Federal law slashing European immigration and barring Asian immigrants.'],
            ['Marcus Garvey (UNIA)', 'Founder of the Universal Negro Improvement Association advocating Black pride and Pan-African self-reliance.'],
            ['Duke Ellington / Louis Armstrong', 'Jazz innovators who transformed American popular music.'],
            ['Lost Generation (Fitzgerald/Hemingway)', 'Expatriate and domestic writers critiquing 1920s materialism and postwar disillusionment.'],
            ['fundamentalism vs. modernism', 'Clash between literal biblical authority and modern science and urban secularism.'],
            ['William Jennings Bryan vs. Clarence Darrow', 'Lead courtroom adversaries in the 1925 Scopes Trial.'],
            ['National Origins quota system', '1924 quota formula restricting immigration based on 1890 census proportions.'],
            ['"New Negro" movement', '1920s intellectual and cultural stance (championed by Alain Locke and Hughes) demanding racial dignity, self-definition, and civil rights.'],
            ['Volstead Act enforcement', 'Underfunded federal enforcement of the 18th Amendment that left cities awash in smuggled and home-brewed liquor.'],
            ['Mexican immigration exemption (labor)', 'Exemption of Western Hemisphere nations from the 1924 quotas so Southwestern farms and railroads could recruit Mexican workers.'],
            ['eugenics movement', 'Discredited 1920s pseudoscience claiming intelligence and morality were racially inherited—used to justify forced sterilizations and the 1924 quotas.'],
            ['urban vs. rural divide', 'Demographic and cultural split after the 1920 census showed a majority-urban U.S. for the first time.']
          ],
          ['hist-g11-u8-culture-clashes-matrix', 'hist-g11-u8-timeline'],
          [
            P(
              'Langston Hughes, *"The Negro Artist and the Racial Mountain"* (1926) & Scopes Trial Transcript (1925)',
              'Literary Manifesto & Courtroom Transcript',
              'Analyze Hughes\'s declaration of Black artistic independence alongside the Scopes Trial clash over science, religion, and modern education.'
            )
          ]
        )
      ]
    )
  ]
};
