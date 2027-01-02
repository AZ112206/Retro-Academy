// u8-honors.mjs — Grade 11 U.S. History [Honors], Unit 8
// Unit 8: World War I & the Roaring Twenties (1914 – 1929)
// 3 chapters (Ch. 22–24), 6 sections. Causation, civil liberties/racial backlash, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 8: World War I & the Roaring Twenties',
  summary:
    'An investigation of World War I and the 1920s from 1914 to 1929: how submarine warfare and the Zimmermann Telegram ended U.S. neutrality before the Senate rejected the Treaty of Versailles; how wartime mobilization expanded federal bureaucracy, accelerated the Great Migration, and triggered Schenck, the First Red Scare, and Red Summer; and how 1920s consumer capitalism and the Harlem Renaissance clashed with nativism, fundamentalism, and uneven prosperity.',
  chapters: [
    C(
      'World War I — Neutrality, Entry & Diplomacy (1914 – 1919)',
      'Why did the United States abandon neutrality to enter World War I, and how did competing visions of peace shape the Treaty of Versailles and postwar foreign policy?',
      R({
        vocabCheck: [
          'unrestricted submarine warfare',
          'Sussex Pledge',
          'Zimmermann Telegram',
          'Belleau Wood / Château-Thierry',
          'Meuse–Argonne Offensive',
          'Harlem Hellfighters (369th Infantry)',
          'Fourteen Points',
          'Irreconcilables vs. Reservationists',
          'Article X',
          'Treaty of Versailles (1919)'
        ],
        timelineOrder: [
          '1915–1916: German U-boats sink the RMS Lusitania (1915) and later issue the temporary Sussex Pledge (1916).',
          '1917: Germany resumes unrestricted submarine warfare and sends the Zimmermann Telegram; Congress declares war in April 1917.',
          '1918: The AEF—including the Harlem Hellfighters (369th Infantry)—fights at Belleau Wood / Château-Thierry, St. Mihiel, and the Meuse–Argonne Offensive before Armistice Day (Nov. 11, 1918).',
          '1919: The Big Four sign the Treaty of Versailles (1919) with its war guilt clause and League of Nations.',
          '1919–1920: Wilson\'s stroke & tour fail to overcome Irreconcilables vs. Reservationists over Article X, ending in Senate rejection.'
        ],
        visualAnalysis: [
          'Examine the Western Front & AEF Offensives map (hist-g11-u8-ww1-aef-map) and the cartoon "The Gap in the Bridge" (hist-g11-u8-red-scare-league-cartoon): How did the U.S. shift from decisive military partner in 1918 to absent keystone in the League of Nations by 1919?'
        ],
        checkUnderstanding: [
          'Why did economic ties with the Allied Powers, the RMS Lusitania (1915), the broken Sussex Pledge, and the Zimmermann Telegram pull the United States into World War I?',
          'How did John J. Pershing\'s AEF—including the decorated Harlem Hellfighters (369th Infantry)—help break the stalemate at Belleau Wood, St. Mihiel, and Meuse–Argonne?',
          'How did the Big Four compromise Wilson\'s Fourteen Points and self-determination in the Treaty of Versailles (1919) with its war guilt clause and reparations?',
          'Why did Article X divide Irreconcilables vs. Reservationists under Henry Cabot Lodge and lead to Senate rejection?'
        ],
        discussion: [
          'Could Woodrow Wilson have won Senate ratification of the Treaty of Versailles if he had compromised with Henry Cabot Lodge\'s Reservationists on Article X?',
          'Did the harsh reparations and war guilt clause of the Treaty of Versailles undermine Wilson\'s Fourteen Points vision from the start?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast Woodrow Wilson\'s vision of internationalism in the Fourteen Points and League of Nations with the objections of Henry Cabot Lodge\'s Reservationists and the Senate Irreconcilables.'
      }),
      [
        S(
          'From Neutrality to the Western Front',
          [
            'As Allied vs. Central Powers locked into brutal trench warfare during World War I (1914–1918), official U.S. neutrality masked deep American loans and trade with Britain and France.',
            'After the RMS Lusitania (1915) and the temporary 1916 Sussex Pledge, Germany\'s 1917 return to unrestricted submarine warfare and the Zimmermann Telegram prompted Congress to enter the war.',
            'General John J. Pershing led the American Expeditionary Forces (AEF) into decisive battles at Belleau Wood / Château-Thierry, St. Mihiel, and the Meuse–Argonne Offensive—where Black soldiers of the Harlem Hellfighters (369th Infantry) served 191 days in front-line combat—forcing Germany\'s surrender on Armistice Day (Nov. 11, 1918).',
            'Fresh American troops, ships, and supplies tipped the military balance just as war exhaustion crippled the Central Powers.'
          ],
          [
            ['World War I (1914–1918)', 'Industrialized global war between the Allied Powers and Central Powers that reshaped empires and U.S. foreign policy.'],
            ['neutrality', 'Initial U.S. stance (1914–1917) avoiding direct combat while supplying Allied markets.'],
            ['unrestricted submarine warfare', 'German U-boat campaign sinking Allied-bound ships without warning.'],
            ['RMS Lusitania (1915)', 'British liner sunk by a German submarine in 1915, killing 128 Americans and turning U.S. public opinion against Germany.'],
            ['Zimmermann Telegram', 'Intercepted 1917 German offer to help Mexico recover lost U.S. territory if Mexico joined the war.'],
            ['trench warfare', 'Static, high-casualty warfare across fortified trenches, barbed wire, machine guns, and poison gas.'],
            ['American Expeditionary Forces (AEF)', 'U.S. army deployed to France in 1917–1918, numbering over two million soldiers by the Armistice.'],
            ['John J. Pershing', 'Commander of the AEF who preserved independent American command in France.'],
            ['Armistice Day (Nov. 11, 1918)', 'Ceasefire signed on November 11, 1918, ending World War I combat.'],
            ['Sussex Pledge', '1916 German promise to warn passenger ships before sinking—abandoned in January 1917.'],
            ['Allied vs. Central Powers', 'Warring coalitions: Britain, France, Russia, Italy, and the U.S. versus Germany, Austria-Hungary, and the Ottoman Empire.'],
            ['Belleau Wood / Château-Thierry', 'June 1918 battles where U.S. Marines and AEF divisions halted Germany\'s final spring drive toward Paris.'],
            ['St. Mihiel', 'September 1918 offensive marking the first major independent operation by the U.S. First Army.'],
            ['Meuse–Argonne Offensive', 'Massive 47-day Allied and AEF offensive in fall 1918 that broke German lines before the Armistice.'],
            ['Harlem Hellfighters (369th Infantry)', 'Segregated Black New York National Guard regiment attached to the French army that won the Croix de Guerre for extraordinary bravery.']
          ],
          ['hist-g11-u8-ww1-aef-map'],
          [
            P(
              'Woodrow Wilson\'s War Message (April 1917) vs. Senator George Norris\'s Anti-War Speech',
              'Presidential Address & Senate Speech',
              'Contrast Wilson\'s moral call to vindicate neutral rights and democracy with Senator Norris\'s warning that U.S. loans to the Allies pulled America into a bankers\' war.'
            )
          ]
        ),
        S(
          'The Fourteen Points & the Treaty of Versailles',
          [
            'Woodrow Wilson\'s Fourteen Points proposed open diplomacy, freedom of the seas, national self-determination, and a League of Nations.',
            'At Paris, the Big Four (Wilson, Lloyd George, Clemenceau, Orlando) forged the Treaty of Versailles (1919), embedding the League but imposing a harsh war guilt clause and crushing reparations on Germany.',
            'In the U.S. Senate, Irreconcilables vs. Reservationists clashed with Wilson over Article X: Henry Cabot Lodge demanded reservations protecting congressional war powers, while Wilson\'s stroke & tour left him unwilling to compromise.',
            'Repeated Senate rejection kept the United States out of the League of Nations and signaled a retreat from collective security.'
          ],
          [
            ['Fourteen Points', 'Wilson\'s 1918 peace framework calling for open treaties, self-determination, and a League of Nations.'],
            ['self-determination', 'Right of national groups to govern themselves rather than remain under imperial rule.'],
            ['League of Nations', 'Postwar international organization designed to deter aggression through collective security.'],
            ['Treaty of Versailles (1919)', 'Peace settlement ending WWI with Germany, establishing the League while imposing severe penalties.'],
            ['reparations', 'Massive financial payments demanded from Germany by the European Allies.'],
            ['Henry Cabot Lodge', 'Republican Senate leader who proposed reservations limiting U.S. obligations under the League Covenant.'],
            ['Senate rejection', '1919–1920 Senate votes defeating ratification of the Treaty of Versailles.'],
            ['Irreconcilables vs. Reservationists', 'Senate factions: Irreconcilables opposed the League entirely, while Lodge\'s Reservationists wanted amendments protecting U.S. sovereignty.'],
            ['Article X', 'League Covenant clause pledging members to defend one another\'s territorial integrity—feared by critics as bypassing Congress\'s war power.'],
            ['Big Four', 'Allied leaders at Versailles: Woodrow Wilson (U.S.), David Lloyd George (Britain), Georges Clemenceau (France), and Vittorio Orlando (Italy).'],
            ['war guilt clause', 'Article 231 of the Treaty of Versailles forcing Germany to accept sole responsibility for starting WWI.'],
            ['Wilson\'s stroke & tour', 'Exhausting 1919 western speaking tour to rally public support for the League, ending in Wilson\'s debilitating stroke.']
          ],
          ['hist-g11-u8-red-scare-league-cartoon'],
          [
            P(
              'Wilson\'s Defense of the League of Nations vs. Henry Cabot Lodge\'s Senate Objections',
              'Speeches & League Cartoon',
              'Contrast Wilson\'s warning that rejecting Article X breaks faith with fallen soldiers against Lodge\'s insistence on preserving unilateral U.S. sovereignty.'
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
          'Selective Service Act (draft)',
          'War Industries Board',
          'Herbert Hoover (Food Administration)',
          'Committee on Public Information (CPI)',
          'Espionage Act (1917)',
          'Schenck v. United States (1919)',
          'Great Migration',
          'Red Summer (1919)',
          'First Red Scare (1919–1920)',
          'Palmer Raids'
        ],
        timelineOrder: [
          '1917: Congress passes the Selective Service Act (draft) and Espionage Act (1917) while creating the CPI and War Industries Board.',
          '1918: The Sedition Act (1918) leads to Eugene V. Debs (imprisonment) as the Great Migration accelerates northward.',
          '1919 (Spring): In Schenck v. United States (1919), the Supreme Court introduces the "clear and present danger" test.',
          '1919 (Summer): Seattle General Strike, Boston Police Strike (1919), and the Chicago Race Riot (1919) mark Red Summer (1919).',
          '1919–1920: A. Mitchell Palmer and J. Edgar Hoover launch the Palmer Raids during the First Red Scare (1919–1920).'
        ],
        visualAnalysis: [
          'Examine the Great Migration Map (hist-g11-u8-great-migration-map): Trace the push-pull factors driving Black Southerners to Chicago, Detroit, New York/Harlem, and California—and explain why Northern arrival collided with Red Summer (1919) violence.'
        ],
        checkUnderstanding: [
          'How did the War Industries Board, Herbert Hoover (Food Administration), Liberty Bonds, and George Creel\'s CPI mobilize the economy and public opinion?',
          'How did anti-German sentiment, the Espionage Act (1917), the Sedition Act (1918), and Eugene V. Debs (imprisonment) test the First Amendment under Schenck\'s "clear and present danger" standard?',
          'How did push-pull factors drive the Great Migration and women\'s war work, and how did both reshape postwar politics?',
          'Why did the Seattle General Strike, Boston Police Strike (1919), and Chicago Race Riot (1919) feed into A. Mitchell Palmer and J. Edgar Hoover\'s Palmer Raids?'
        ],
        discussion: [
          'Compare Justice Holmes\'s "clear and present danger" rule in Schenck (1919) with Eugene V. Debs\'s defense of anti-war dissent: Should wartime speech receive the same First Amendment protection as peacetime speech?',
          'Why did 1919 produce simultaneous eruptions of labor strikes, anti-Black riots (Red Summer), and anti-radical raids (Palmer Raids)?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the wartime opportunities opened for women and Black Americans (via women\'s war work and the Great Migration) with the postwar backlash they and labor activists faced in 1919–1920.'
      }),
      [
        S(
          'Mobilization, Propaganda & Civil Liberties',
          [
            'Federal power expanded rapidly through the Selective Service Act (draft), the War Industries Board, and Herbert Hoover (Food Administration), while civilians planted Victory Gardens and bought Liberty Bonds.',
            'Directed by George Creel, the Committee on Public Information (CPI) flooded the nation with patriotic propaganda that also stoked harsh anti-German sentiment—banning German language classes and harassing German Americans.',
            'Under the Espionage Act (1917) and Sedition Act (1918), over two thousand critics faced prosecution, including Eugene V. Debs (imprisonment) for an anti-war speech.',
            'In Schenck v. United States (1919), Justice Oliver Wendell Holmes Jr. upheld draft-leaflet convictions, formulating the "clear and present danger" test.',
            'Meanwhile, wartime troop mobilization accelerated the 1918 Influenza Pandemic, killing roughly 675,000 Americans and straining local hospitals and public health authorities across the home front.'
          ],
          [
            ['Selective Service Act (draft)', '1917 conscription statute that registered 24 million men and drafted nearly 3 million.'],
            ['War Industries Board', 'Federal board directing factory conversion, raw-material allocation, and wartime prices.'],
            ['Victory Gardens', 'Civilian gardens grown to conserve commercial food supplies for soldiers.'],
            ['Liberty Bonds', 'War bonds sold through patriotic rallies to finance roughly two-thirds of U.S. WWI spending.'],
            ['Committee on Public Information (CPI)', 'Federal propaganda agency mobilizing artists, filmmakers, and speakers to sell the war.'],
            ['Espionage Act (1917)', 'Law criminalizing obstruction of the draft or military recruitment.'],
            ['Sedition Act (1918)', 'Wartime law outlawing "disloyal, profane, scurrilous, or abusive" language about the U.S. government or war effort.'],
            ['Schenck v. United States (1919)', 'Landmark Supreme Court ruling affirming wartime limits on speech.'],
            ['Herbert Hoover (Food Administration)', 'Future president who led voluntary "Meatless Mondays" and "Wheatless Wednesdays" to feed Allies without rationing.'],
            ['George Creel', 'Journalist appointed by Wilson to direct the Committee on Public Information.'],
            ['Eugene V. Debs (imprisonment)', '1918 conviction and ten-year sentence of the Socialist leader under the Sedition Act for an anti-war speech in Canton, Ohio.'],
            ['anti-German sentiment', 'Wartime hostility targeting German language schools, music, businesses, and German American citizens.'],
            ['"clear and present danger"', 'Supreme Court legal standard from Schenck holding that speech may be restricted if it creates an immediate, substantive danger.'],
            ['1918 Influenza Pandemic', 'Global viral pandemic spread along WWI military routes in 1918–1919, killing an estimated 675,000 Americans and 50 million people worldwide.']
          ],
          [],
          [
            P(
              'Justice Oliver Wendell Holmes\'s *Schenck* Opinion (1919) vs. Eugene V. Debs\'s Canton Speech (1918)',
              'Supreme Court Ruling & Anti-War Speech',
              'Contrast Holmes\'s argument that wartime alters constitutional boundaries with Debs\'s insistence that citizens have a duty to speak against war.'
            )
          ]
        ),
        S(
          'The Great Migration, Women & the First Red Scare',
          [
            'Driven by push-pull factors—Jim Crow violence and boll weevil crop ruin versus wartime Northern factory jobs—hundreds of thousands relocated in the Great Migration, while women\'s war work strengthened support for the 19th Amendment (link).',
            'When troops returned in 1919, job and housing competition sparked the Red Summer (1919), marked by the deadly Chicago Race Riot (1919) and violence across more than twenty cities.',
            'Simultaneously, the Seattle General Strike, Boston Police Strike (1919), and anarchist mail bombs ignited the First Red Scare (1919–1920).',
            'Attorney General A. Mitchell Palmer and young aide J. Edgar Hoover ordered the Palmer Raids, arresting thousands of suspected radicals and deporting hundreds of immigrants without due process.'
          ],
          [
            ['Great Migration', 'Transformative relocation of over a million Black Southerners to Northern, Midwestern, and Western industrial cities.'],
            ['women\'s war work', 'Entry of women into munitions, rail, clerical, and nursing work during WWI.'],
            ['19th Amendment (link)', '1920 women\'s suffrage amendment reinforced by women\'s visible wartime contributions.'],
            ['First Red Scare (1919–1920)', 'Postwar wave of anti-communist fear targeting labor strikers, socialists, and immigrants.'],
            ['Palmer Raids', 'Warrantless Justice Department raids in 1919–1920 arresting thousands of suspected radicals.'],
            ['Red Summer (1919)', 'Bloody summer of 1919 marked by white mob attacks on Black communities nationwide.'],
            ['Chicago Race Riot (1919)', 'Week-long July 1919 riot triggered by the drowning of a Black teenager at a segregated Lake Michigan beach, leaving 38 dead.'],
            ['push-pull factors', 'Combination of Southern oppression and agricultural distress (push) with Northern industrial wages and schooling (pull).'],
            ['Boston Police Strike (1919)', 'Walkout of Boston police officers broken by Massachusetts Governor Calvin Coolidge, boosting his national fame.'],
            ['Seattle General Strike', 'Five-day citywide walkout of 65,000 Seattle workers in February 1919 that panicked conservatives.'],
            ['A. Mitchell Palmer', 'U.S. Attorney General who directed the 1919–1920 anti-radical raids after a bomb damaged his home.'],
            ['J. Edgar Hoover', 'Head of the Justice Department\'s Radical Division during the Palmer Raids and longtime future FBI director.']
          ],
          ['hist-g11-u8-great-migration-map'],
          [
            P(
              'Black Migrant Letters & Jacob Lawrence\'s *Migration Series* vs. A. Mitchell Palmer\'s *"The Case Against the Reds"* (1920)',
              'Migrant Letters & Attorney General Essay',
              'Contrast Black Southerners\' hopes for safety and wages in Chicago and Harlem with Palmer\'s portrayal of foreign-born radicals as a subversive contagion.'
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
          'welfare capitalism',
          'installment buying (credit)',
          'buying on margin',
          'Teapot Dome scandal',
          'Dawes Plan',
          'Harlem Renaissance',
          'Marcus Garvey (UNIA)',
          'Lost Generation (Fitzgerald/Hemingway)',
          'fundamentalism vs. modernism',
          'National Origins quota system'
        ],
        timelineOrder: [
          '1920–1922: Warren G. Harding ("return to normalcy") wins in 1920; Washington Naval Conference limits battleships; Fordney–McCumber Tariff raises duties.',
          '1923–1924: Teapot Dome scandal erupts; Dawes Plan eases German reparations; Immigration Act of 1924 sets the National Origins quota system.',
          '1925: Scopes Trial (1925) pits William Jennings Bryan vs. Clarence Darrow over fundamentalism vs. modernism.',
          '1927: Charles Lindbergh crosses the Atlantic; Sacco & Vanzetti are executed amid global protests.',
          '1928–1929: Kellogg–Briand Pact outlaws war on paper as buying on margin pushes stocks to a fragile peak.'
        ],
        visualAnalysis: [
          'Examine the 1920s Consumer Boom Chart (hist-g11-u8-1920s-boom-chart) and the Culture Wars Matrix (hist-g11-u8-culture-clashes-matrix): Why did surging auto, radio, and stock numbers mask deep agricultural distress and fierce cultural backlash?'
        ],
        checkUnderstanding: [
          'How did welfare capitalism, Henry Ford\'s assembly line, installment buying (credit), and buying on margin create prosperity alongside rising debt and farm stagnation?',
          'How did the Fordney–McCumber Tariff, Washington Naval Conference, Dawes Plan, and Kellogg–Briand Pact show U.S. selective engagement—not pure isolationism—abroad?',
          'Compare the cultural expressions of the Harlem Renaissance (Langston Hughes, Zora Neale Hurston, Duke Ellington / Louis Armstrong), Marcus Garvey (UNIA), and the Lost Generation (Fitzgerald/Hemingway).',
          'How did fundamentalism vs. modernism in the Scopes Trial (1925), Prohibition, the Second KKK, Sacco & Vanzetti, and the National Origins quota system reflect resistance to urban change?'
        ],
        discussion: [
          'Was the 1920s economy genuinely healthy beneath the surface of consumer credit and rising stock prices, or were farm debt and buying on margin clear warning signs?',
          'Compare Langston Hughes\'s celebration of Black artistic voice with Marcus Garvey\'s UNIA black-nationalist movement: How did both respond to Northern racism and Jim Crow?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast 1920s urban modernism (Harlem Renaissance, Jazz Age, flappers, and Clarence Darrow) with traditionalist backlash (Second KKK, Prohibition, 1924 National Origins quota system, and William Jennings Bryan).'
      }),
      [
        S(
          'Republican Politics, Consumer Boom & Mass Media',
          [
            'Republican presidents Warren G. Harding ("return to normalcy"), Calvin Coolidge, and Herbert Hoover cut taxes, raised duties with the Fordney–McCumber Tariff, and backed welfare capitalism to discourage unions—though Harding\'s cabinet suffered the Teapot Dome scandal.',
            'Abroad, the U.S. pursued selective diplomacy through the Washington Naval Conference, the Dawes Plan stabilizing German reparations, and the idealistic Kellogg–Briand Pact.',
            'At home, Henry Ford\'s assembly line, installment buying (credit), radio, and Charles Lindbergh\'s fame powered a consumer boom—while buying on margin inflated stock prices.',
            'Yet prosperity bypassed millions: farm prices stayed depressed throughout the 1920s, leaving rural families mired in debt.'
          ],
          [
            ['Warren G. Harding ("return to normalcy")', '1920 Republican winner promising stability, tax cuts, and retreat from Wilsonian crusades.'],
            ['Calvin Coolidge', 'Pro-business president (1923–1929) who cut top tax rates and vetoed farm relief bills.'],
            ['Herbert Hoover', 'Commerce Secretary and 1928 president who championed efficiency and associationalism.'],
            ['Henry Ford', 'Automaker whose moving assembly line and $5-a-day wage helped birth mass consumerism.'],
            ['assembly line', 'Mechanized production sequence slashing manufacturing costs for autos and appliances.'],
            ['installment buying (credit)', 'Consumer credit plan allowing households to buy durable goods on monthly payments.'],
            ['radio', 'Broadcast network medium creating shared national advertising, sports, and music culture.'],
            ['Charles Lindbergh', '1927 solo transatlantic flyer celebrated as a hero of modern technology and individualism.'],
            ['Teapot Dome scandal', '1920s corruption scandal involving secret leases of federal oil reserves in Wyoming and California.'],
            ['welfare capitalism', 'Corporate strategy offering pensions, recreation, or company unions to keep workers out of independent labor unions.'],
            ['buying on margin', 'Purchasing stocks with a small cash down payment and borrowing the rest from a broker.'],
            ['Fordney–McCumber Tariff', '1922 law raising import tariffs sharply, making it harder for European allies to earn dollars to repay WWI debts.'],
            ['Dawes Plan', '1924 U.S.-brokered loan cycle helping Germany pay reparations so Britain and France could pay U.S. war debts.'],
            ['Washington Naval Conference', '1921–1922 disarmament summit limiting battleship tonnage among major naval powers.'],
            ['Kellogg–Briand Pact', '1928 international treaty signed by 62 nations renouncing war as an instrument of policy, lacking enforcement.']
          ],
          ['hist-g11-u8-1920s-boom-chart'],
          [
            P(
              'Calvin Coolidge\'s *"Business of America"* Speech (1925) vs. Agricultural Economist Warning on Farm Debt',
              'Presidential Address & Economic Report',
              'Contrast Coolidge\'s confidence in corporate prosperity with rural economists\' data on falling wheat and cotton prices and rising farm foreclosures.'
            )
          ]
        ),
        S(
          'The Harlem Renaissance & Culture Wars',
          [
            'The Harlem Renaissance—led by Langston Hughes, Zora Neale Hurston, and Jazz Age legends Duke Ellington / Louis Armstrong—redefined American literature and music alongside Marcus Garvey (UNIA), who preached Black economic independence and pride.',
            'Meanwhile, disillusioned white writers of the Lost Generation (Fitzgerald/Hemingway) critiqued materialism and postwar emptiness as flappers challenged Victorian norms.',
            'Under Prohibition (18th Amend.), speakeasies and gangsters like Al Capone flourished, intensifying battles between fundamentalism vs. modernism—dramatized by William Jennings Bryan vs. Clarence Darrow in the Scopes Trial (1925).',
            'Nativist anxiety fueled the Second KKK, the controversial Sacco & Vanzetti execution, and the Immigration Act of 1924 establishing a restrictive National Origins quota system.'
          ],
          [
            ['Harlem Renaissance', '1920s Black cultural and literary flowering centered in Harlem, celebrating African American identity and art.'],
            ['Langston Hughes', 'Leading Harlem Renaissance poet blending jazz cadence with depictions of Black life.'],
            ['Zora Neale Hurston', 'Novelist and folklorist who celebrated Black Southern vernacular culture.'],
            ['Jazz Age', '1920s era of syncopated Black-originated jazz music, nightclubs, and cultural experimentation.'],
            ['flappers', 'Young 1920s women asserting social freedom through bobbed hair, shorter hemlines, and public leisure.'],
            ['Prohibition (18th Amend.)', 'Constitutional ban on alcohol (1920–1933) that spurred bootlegging and organized crime.'],
            ['speakeasies', 'Clandestine bars operating illegally during Prohibition.'],
            ['Al Capone', 'Chicago crime boss who profited from illegal alcohol, gambling, and bribery.'],
            ['Scopes Trial (1925)', 'High-profile Tennessee trial over a state ban on teaching evolution in public schools.'],
            ['Second KKK', '1920s white Protestant nativist movement reaching millions of members across the Midwest, West, and South.'],
            ['Sacco & Vanzetti', 'Italian immigrant anarchists executed in 1927 after a trial widely criticized for anti-immigrant and anti-radical bias.'],
            ['Immigration Act of 1924', 'Statute slashing Southern/Eastern European immigration and barring Asian immigrants entirely.'],
            ['Marcus Garvey (UNIA)', 'Jamaican-born founder of the Universal Negro Improvement Association promoting Black pride, economic self-reliance, and Pan-African unity.'],
            ['Duke Ellington / Louis Armstrong', 'Pioneering Black composers and trumpeters whose innovations made jazz America\'s signature art form.'],
            ['Lost Generation (Fitzgerald/Hemingway)', 'Post-WWI writers such as F. Scott Fitzgerald and Ernest Hemingway who critiqued shallow consumerism and wartime disillusionment.'],
            ['fundamentalism vs. modernism', 'Cultural divide between literal biblical interpretation and modern scientific, secular, and urban values.'],
            ['William Jennings Bryan vs. Clarence Darrow', 'Opposing advocates in the 1925 Scopes Trial debating evolution, scripture, and academic freedom.'],
            ['National Origins quota system', '1924 formula capping annual immigration at 2% of each nationality\'s 1890 U.S. population to favor Northern/Western Europeans.']
          ],
          ['hist-g11-u8-culture-clashes-matrix'],
          [
            P(
              'Langston Hughes, *"The Negro Artist and the Racial Mountain"* (1926) & Scopes Trial Transcript (1925)',
              'Literary Manifesto & Courtroom Transcript',
              'Contrast Hughes\'s call for fearless Black artistic self-expression with the Scopes Trial confrontation between Clarence Darrow and William Jennings Bryan.'
            )
          ]
        )
      ]
    )
  ]
};
