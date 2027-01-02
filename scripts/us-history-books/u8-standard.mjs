// u8-standard.mjs — Grade 11 U.S. History [Standard], Unit 8
// Unit 8: World War I & the Roaring Twenties (1914 – 1929)
// 3 chapters (Ch. 22–24), 6 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 8: World War I & the Roaring Twenties',
  summary:
    'How the United States moved from neutrality to decisive combat in World War I before the Senate rejected the League of Nations; how wartime mobilization reshaped work, the Great Migration, civil liberties, and the First Red Scare; and how the 1920s combined a consumer and Harlem Renaissance boom with Prohibition, nativism, and uneven economic growth.',
  chapters: [
    C(
      'World War I — Neutrality, Entry & Diplomacy (1914 – 1919)',
      'Why did the United States abandon neutrality to enter World War I, and how did competing visions of peace shape the Treaty of Versailles and postwar foreign policy?',
      R({
        vocabCheck: [
          'World War I (1914–1918)',
          'unrestricted submarine warfare',
          'RMS Lusitania (1915)',
          'Zimmermann Telegram',
          'American Expeditionary Forces (AEF)',
          'Fourteen Points',
          'League of Nations',
          'Treaty of Versailles (1919)'
        ],
        checkUnderstanding: [
          'Why did unrestricted submarine warfare, the sinking of the RMS Lusitania (1915), and the Zimmermann Telegram push the United States to end neutrality in 1917?',
          'How did John J. Pershing\'s American Expeditionary Forces (AEF) help break the Western Front stalemate by Armistice Day (Nov. 11, 1918)?',
          'Why did Henry Cabot Lodge and the U.S. Senate reject the Treaty of Versailles (1919) and the League of Nations?'
        ],
        discussion: [
          'Should the United States have joined the League of Nations in 1919 to help prevent future wars, or was the Senate right to protect American independence?'
        ]
      }),
      [
        S(
          'From Neutrality to the Western Front',
          [
            'When World War I (1914–1918) erupted in Europe, President Woodrow Wilson declared U.S. neutrality, though American banks and factories traded heavily with Britain and France.',
            'German unrestricted submarine warfare—highlighted by the 1915 sinking of the passenger liner RMS Lusitania (1915)—and the intercepted Zimmermann Telegram urging Mexico to attack the United States led Congress to declare war in April 1917.',
            'Commanded by General John J. Pershing, the American Expeditionary Forces (AEF) brought fresh troops to France\'s brutal trench warfare, helping tip the balance toward Allied victory on Armistice Day (Nov. 11, 1918).'
          ],
          [
            ['World War I (1914–1918)', 'Global conflict pitting the Allies (Britain, France, Russia, later U.S.) against the Central Powers (Germany, Austria-Hungary, Ottoman Empire).'],
            ['neutrality', 'U.S. policy from 1914 to early 1917 of staying out of European alliances and fighting.'],
            ['unrestricted submarine warfare', 'German policy of sinking merchant and passenger ships headed for Allied ports without warning.'],
            ['RMS Lusitania (1915)', 'British passenger liner torpedoed by a German U-boat in 1915, killing 1,198 people including 128 Americans.'],
            ['Zimmermann Telegram', '1917 secret German message proposing a military alliance with Mexico against the United States if the U.S. entered the war.'],
            ['trench warfare', 'Grueling, static combat along fortified ditches stretching across France and Belgium with machine guns, poison gas, and artillery.'],
            ['American Expeditionary Forces (AEF)', 'The two-million-strong U.S. army sent to fight in Europe under General Pershing in 1917–1918.'],
            ['John J. Pershing', 'Commander of the AEF who insisted U.S. troops fight as an independent American army rather than replacements in European units.'],
            ['Armistice Day (Nov. 11, 1918)', 'The truce at 11:00 a.m. on November 11, 1918, ending World War I fighting (today observed as Veterans Day).']
          ],
          ['hist-g11-u8-ww1-aef-map'],
          [
            P(
              'Woodrow Wilson\'s War Message (April 1917) vs. Senator George Norris\'s Anti-War Speech',
              'Presidential Address & Senate Speech',
              'Wilson asks Congress to fight to make the world safe for democracy, while Senator George Norris warns that U.S. entry serves Wall Street bankers and munitions profits.'
            )
          ]
        ),
        S(
          'The Fourteen Points & the Treaty of Versailles',
          [
            'Before the war ended, Wilson outlined his Fourteen Points peace plan calling for free trade, arms reductions, national self-determination, and an international League of Nations to settle disputes peacefully.',
            'At Paris, European Allies insisted on harsh punishment for Germany in the Treaty of Versailles (1919), imposing heavy reparations and territory losses while keeping Wilson\'s League of Nations.',
            'Back home, Republican Senator Henry Cabot Lodge and critics feared the League would drag the United States into foreign wars without congressional approval, leading to Senate rejection of the treaty.'
          ],
          [
            ['Fourteen Points', 'Wilson\'s 1918 blueprint for postwar peace emphasizing open diplomacy, free seas, self-determination, and a League of Nations.'],
            ['self-determination', 'Principle that peoples and nationalities should choose their own governments rather than be ruled by empires.'],
            ['League of Nations', 'International peacekeeping organization created in 1919 to resolve disputes through collective diplomacy—though the U.S. never joined.'],
            ['Treaty of Versailles (1919)', '1919 peace treaty ending World War I that punished Germany with territorial losses, disarmament, and massive reparations.'],
            ['reparations', 'Huge war-damage payments forced on Germany by the Treaty of Versailles.'],
            ['Henry Cabot Lodge', 'Powerful Republican Senate Foreign Relations chairman who led opposition to unconditional U.S. entry into the League of Nations.'],
            ['Senate rejection', 'The U.S. Senate\'s 1919 and 1920 votes refusing to ratify the Treaty of Versailles, keeping the U.S. out of the League of Nations.']
          ],
          [],
          [
            P(
              'Wilson\'s Defense of the League of Nations vs. Henry Cabot Lodge\'s Senate Objections',
              'Speeches & League Cartoon',
              'Wilson argues the League is humanity\'s best hope against future world wars, while Lodge warns it compromises Congress\'s constitutional power to declare war.'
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
          'Espionage Act (1917)',
          'Schenck v. United States (1919)',
          'Great Migration',
          'First Red Scare (1919–1920)',
          'Palmer Raids',
          'Red Summer (1919)'
        ],
        checkUnderstanding: [
          'How did the Selective Service Act (draft), War Industries Board, Victory Gardens, Liberty Bonds, and Committee on Public Information (CPI) mobilize the nation?',
          'Why did the Espionage Act (1917), Sedition Act (1918), and Schenck v. United States (1919) spark debate over free speech during wartime?',
          'How did the Great Migration and women\'s war work reshape American society—and why did 1919 erupt in the First Red Scare, Palmer Raids, and Red Summer (1919)?'
        ],
        discussion: [
          'When a nation is at war, where should the line be drawn between protecting national security and protecting freedom of speech?'
        ]
      }),
      [
        S(
          'Mobilization, Propaganda & Civil Liberties',
          [
            'To fight a total war, Congress passed the Selective Service Act (draft) registering millions of men, created the War Industries Board to coordinate factories, and rallied civilians to plant Victory Gardens and buy Liberty Bonds.',
            'The government\'s Committee on Public Information (CPI) produced posters, films, and speeches promoting patriotism while fueling anti-German suspicion.',
            'Congress also passed the Espionage Act (1917) and Sedition Act (1918) criminalizing anti-war speech; in Schenck v. United States (1919), the Supreme Court upheld limits on speech posing a "clear and present danger."',
            'At the same time, wartime troop movements accelerated the 1918 Influenza Pandemic, which killed roughly 675,000 Americans—and tens of millions worldwide—testing local public health systems much like later global pandemics.'
          ],
          [
            ['Selective Service Act (draft)', '1917 law requiring young men to register for military conscription, raising nearly three million soldiers.'],
            ['War Industries Board', 'Federal agency led by Bernard Baruch that directed factory production, raw materials, and prices for the war effort.'],
            ['Victory Gardens', 'Home and community vegetable gardens planted by civilians to free up farm food for Allied troops.'],
            ['Liberty Bonds', 'Government war bonds bought by millions of Americans to finance World War I.'],
            ['Committee on Public Information (CPI)', 'Wartime federal propaganda agency that used posters, pamphlets, and "Four-Minute Men" speakers to build war support.'],
            ['Espionage Act (1917)', 'Federal law punishing interference with military recruitment or the war effort, used to silence anti-war critics.'],
            ['Sedition Act (1918)', '1918 amendment banning "disloyal" or abusive speech against the U.S. government, flag, or military.'],
            ['Schenck v. United States (1919)', 'Supreme Court ruling upholding the Espionage Act and establishing the "clear and present danger" limit on free speech.'],
            ['1918 Influenza Pandemic', 'Deadly global flu outbreak spread during WWI troop mobilization that killed an estimated 675,000 Americans and reshaped public health awareness.']
          ],
          [],
          [
            P(
              'Justice Oliver Wendell Holmes\'s *Schenck* Opinion (1919) vs. Eugene V. Debs\'s Canton Speech (1918)',
              'Supreme Court Ruling & Anti-War Speech',
              'Holmes compares anti-draft leaflets during wartime to falsely shouting fire in a crowded theater, while Debs defends the right of working people to criticize war.'
            )
          ]
        ),
        S(
          'The Great Migration, Women & the First Red Scare',
          [
            'With Northern factories booming and European immigration halted, hundreds of thousands of Black Southerners moved north and west in the Great Migration, while women\'s war work in factories and offices helped build momentum for the 19th Amendment (link).',
            'Postwar peace brought inflation, strikes, and racial backlash: during the Red Summer (1919), white mobs attacked Black neighborhoods in dozens of cities, including Chicago.',
            'Fear of communism after Russia\'s revolution sparked the First Red Scare (1919–1920), during which federal agents carried out the Palmer Raids—arresting thousands of suspected radicals and deporting hundreds of immigrants without fair trials.'
          ],
          [
            ['Great Migration', 'Mass movement of over a million Black Americans from the rural South to Northern, Midwestern, and Western cities during and after World War I.'],
            ['women\'s war work', 'Roles filled by women in munitions plants, streetcars, offices, and Red Cross nursing during WWI.'],
            ['19th Amendment (link)', '1920 constitutional guarantee of women\'s suffrage, aided by women\'s visible wartime service.'],
            ['First Red Scare (1919–1920)', 'Post-WWI wave of anti-communist panic, strikes, and suspicion of immigrants and labor unions.'],
            ['Palmer Raids', '1919–1920 Justice Department raids that arrested thousands of suspected anarchists and communists, often without warrants.'],
            ['Red Summer (1919)', 'Wave of deadly anti-Black racial violence across more than two dozen U.S. cities in the summer and fall of 1919.']
          ],
          ['hist-g11-u8-great-migration-map'],
          [
            P(
              'Black Migrant Letters & Jacob Lawrence\'s *Migration Series* vs. A. Mitchell Palmer\'s *"The Case Against the Reds"* (1920)',
              'Migrant Letters & Attorney General Essay',
              'Black migrants describe leaving Jim Crow for dignity and factory wages, while Attorney General Palmer portrays immigrant radicals as an existential threat to American homes.'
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
          'Warren G. Harding ("return to normalcy")',
          'Henry Ford',
          'installment buying (credit)',
          'Teapot Dome scandal',
          'Harlem Renaissance',
          'Langston Hughes',
          'Prohibition (18th Amend.)',
          'Scopes Trial (1925)',
          'Immigration Act of 1924'
        ],
        checkUnderstanding: [
          'How did Henry Ford\'s assembly line, installment buying (credit), radio, and Republican pro-business policies fuel the 1920s consumer boom—and who was left out?',
          'How did the Harlem Renaissance, Langston Hughes, Zora Neale Hurston, and the Jazz Age reshape American arts and Black cultural pride?',
          'Why did the 1920s see sharp clashes over Prohibition (18th Amend.), the Scopes Trial (1925), the Second KKK, Sacco & Vanzetti, and the Immigration Act of 1924?'
        ],
        discussion: [
          'Why do historians describe the 1920s as both an age of liberation (flappers, jazz, Harlem Renaissance) and an age of anxiety (Second KKK, Prohibition, 1924 quota laws)?'
        ]
      }),
      [
        S(
          'Republican Politics, Consumer Boom & Mass Media',
          [
            'Winning in 1920, Warren G. Harding ("return to normalcy") was followed by Calvin Coolidge and Herbert Hoover, who favored tax cuts, pro-business policies, and high tariffs—though Harding\'s presidency was marred by the Teapot Dome scandal.',
            'Henry Ford\'s moving assembly line made automobiles affordable, while installment buying (credit) put refrigerators, vacuum cleaners, and the radio into millions of homes as flyers like Charles Lindbergh became mass-media heroes.',
            'Prosperity was uneven: while stock prices climbed, American farmers suffered falling crop prices and heavy debt throughout the 1920s.'
          ],
          [
            ['Warren G. Harding ("return to normalcy")', 'Republican president (1921–1923) who promised a retreat from Wilsonian reform and foreign entanglements.'],
            ['Calvin Coolidge', 'President (1923–1929) famed for pro-business policies and his remark that "the chief business of the American people is business."'],
            ['Herbert Hoover', 'Commerce Secretary and 1928 presidential winner who championed business efficiency and voluntary cooperation before the Great Depression.'],
            ['Henry Ford', 'Automaker whose Model T and assembly line revolutionized manufacturing and suburban life.'],
            ['assembly line', 'Manufacturing system where workers perform repetitive tasks on a moving belt, slashing production time and cost.'],
            ['installment buying (credit)', 'Buying goods with a small down payment and monthly payments plus interest—fueling 1920s consumer spending.'],
            ['radio', 'Mass-broadcast medium that united the nation with shared music, sports, news, and advertising in the 1920s.'],
            ['Charles Lindbergh', 'Aviator who completed the first solo nonstop transatlantic flight in 1927, becoming an international media icon.'],
            ['Teapot Dome scandal', 'Major Harding-era bribery scandal in which Interior Secretary Albert Fall secretly leased Navy oil reserves to private companies.']
          ],
          ['hist-g11-u8-1920s-boom-chart'],
          [
            P(
              'Calvin Coolidge\'s *"Business of America"* Speech (1925) vs. Agricultural Economist Warning on Farm Debt',
              'Presidential Address & Economic Report',
              'Coolidge celebrates industrial growth and commercial prosperity, while rural economists warn that collapsing crop prices and mortgages are squeezing millions of farm families.'
            )
          ]
        ),
        S(
          'The Harlem Renaissance & Culture Wars',
          [
            'In New York City, the Harlem Renaissance blossomed as writers Langston Hughes and Zora Neale Hurston and Jazz Age musicians celebrated Black heritage and resilience.',
            'Young women known as flappers challenged traditional dress and social rules, while Prohibition (18th Amend.) drove drinking underground into illegal speakeasies and enriched gangsters like Al Capone.',
            'Traditionalists pushed back: the Scopes Trial (1925) pitted evolution against biblical literalism, the Second KKK grew to millions targeting Black people, Catholics, Jews, and immigrants, the Sacco & Vanzetti case divided the nation, and the Immigration Act of 1924 sharply capped immigration from Southern and Eastern Europe and barred Asian arrivals.'
          ],
          [
            ['Harlem Renaissance', '1920s flowering of African American literature, music, theater, and visual art centered in Harlem, New York.'],
            ['Langston Hughes', 'Leading poet of the Harlem Renaissance whose verse captured Black working-class life, jazz rhythms, and pride.'],
            ['Zora Neale Hurston', 'Harlem Renaissance novelist and anthropologist who preserved Black Southern folklore in works like Their Eyes Were Watching God.'],
            ['Jazz Age', '1920s cultural era defined by Black-created jazz music, dance halls, and youthful rebellion.'],
            ['flappers', '1920s young women who wore short skirts, bobbed hair, and embraced greater social independence.'],
            ['Prohibition (18th Amend.)', 'Nationwide ban on alcohol (1920–1933) that reduced some drinking but fueled organized crime and illegal bars.'],
            ['speakeasies', 'Secret, unlicensed bars and nightclubs that sold illegal alcohol during Prohibition.'],
            ['Al Capone', 'Notorious Chicago gangster who built a violent bootlegging empire during Prohibition.'],
            ['Scopes Trial (1925)', 'Famous Tennessee courtroom clash over teaching evolution in public schools.'],
            ['Second KKK', '1920s revival of the Ku Klux Klan that expanded nationwide against Black Americans, immigrants, Catholics, and Jews.'],
            ['Sacco & Vanzetti', 'Two Italian-born anarchists convicted and executed for a 1920 Massachusetts robbery-murder amid intense anti-immigrant bias.'],
            ['Immigration Act of 1924', 'Federal law establishing strict national-origin quotas favoring Northern and Western Europeans while banning Asian immigration.']
          ],
          [],
          [
            P(
              'Langston Hughes, *"The Negro Artist and the Racial Mountain"* (1926) & Scopes Trial Transcript (1925)',
              'Literary Manifesto & Courtroom Transcript',
              'Hughes urges Black writers to embrace their own culture without fear or apology, while Clarence Darrow questions William Jennings Bryan on science and scripture in Dayton, Tennessee.'
            )
          ]
        )
      ]
    )
  ]
};
