// u10-standard.mjs — Grade 11 U.S. History [Standard], Unit 10
// Unit 10: World War II (1939 – 1945)
// 4 chapters (Ch. 27–30), 8 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 10: World War II',
  summary:
    'How the United States moved from 1930s isolationism to global war after Pearl Harbor; how wartime mobilization ended the Great Depression and expanded roles for women and minorities alongside Japanese American incarceration under Executive Order 9066; how Allied victories in Europe and the Pacific defeated Nazi Germany and Imperial Japan; and how the Holocaust, the atomic bombs, and the United Nations shaped the postwar world.',
  chapters: [
    C(
      'From Isolationism to Pearl Harbor (1933 – 1941)',
      'Why did the United States cling to neutrality during the 1930s, and how did escalating global aggression pull the nation into World War II?',
      R({
        vocabCheck: [
          'isolationism',
          'appeasement',
          'Neutrality Acts',
          'Cash and Carry',
          'Lend-Lease Act (1941)',
          'Pearl Harbor (Dec. 7, 1941)',
          'Axis Powers vs. Allies'
        ],
        checkUnderstanding: [
          'Why did Congress pass the Neutrality Acts in the 1930s, and how did Cash and Carry and the Lend-Lease Act (1941) gradually shift U.S. policy?',
          'How did aggressive expansion by Adolf Hitler, Benito Mussolini, and Hideki Tojo challenge European appeasement?',
          'What happened at Pearl Harbor (Dec. 7, 1941), and why did FDR call it "a date which will live in infamy"?'
        ],
        discussion: [
          'Should the United States have entered World War II earlier to stop fascist aggression, or was staying neutral until Pearl Harbor the right decision?'
        ]
      }),
      [
        S(
          'Global Fascism & U.S. Neutrality',
          [
            'Still scarred by World War I and focused on the Great Depression, most Americans favored isolationism during the 1930s, leading Congress to pass Neutrality Acts banning arms sales and loans to warring nations.',
            'Meanwhile, dictatorships expanded aggressively: Adolf Hitler in Nazi Germany, Benito Mussolini in fascist Italy, and military leader Hideki Tojo in Japan, while Britain and France initially tried appeasement to avoid war.',
            'After Germany invaded Poland in 1939, President Roosevelt pushed Congress to allow Cash and Carry arms sales and then passed the Lend-Lease Act (1941) to supply Britain and later the Soviet Union with planes, ships, and food.'
          ],
          [
            ['isolationism', 'Foreign policy of avoiding political and military alliances or conflicts abroad.'],
            ['Adolf Hitler', 'Nazi dictator of Germany whose invasion of Poland in September 1939 triggered World War II in Europe.'],
            ['Benito Mussolini', 'Fascist dictator of Italy who allied with Nazi Germany and invaded Ethiopia.'],
            ['Hideki Tojo', 'Japanese army general and prime minister who backed Japan\'s expansion in China and the 1941 attack on Pearl Harbor.'],
            ['appeasement', 'Diplomatic policy of granting territorial concessions to an aggressor (such as Hitler at Munich) in hopes of avoiding war.'],
            ['Neutrality Acts', '1935–1937 laws barring U.S. weapons sales, loans, and travel on ships of nations at war.'],
            ['Cash and Carry', '1939 policy allowing warring nations to buy U.S. arms if they paid cash and hauled them on their own ships.'],
            ['Lend-Lease Act (1941)', '1941 law authorizing the president to lend or lease weapons and supplies to nations vital to U.S. defense, making America the "arsenal of democracy."']
          ],
          [],
          [
            P(
              'FDR\'s *"Four Freedoms"* / Lend-Lease Speech (1941) vs. Charles Lindbergh\'s America First Speech',
              'Presidential Address & Isolationist Speech',
              'Roosevelt argues supporting Britain defends freedom of speech, worship, and safety worldwide, while aviator Charles Lindbergh warns U.S. involvement will bring ruin at home.'
            )
          ]
        ),
        S(
          'Pearl Harbor & Entering the War',
          [
            'As Japan seized parts of China and Southeast Asia, the United States cut off vital oil and steel shipments, raising tensions across the Pacific.',
            'On Sunday morning, December 7, 1941, Japanese carrier planes launched a surprise attack on the U.S. naval base at Pearl Harbor (Dec. 7, 1941) in Hawaii, killing over 2,400 Americans and sinking or damaging eight battleships.',
            'The next day, FDR addressed Congress calling December 7 "a date which will live in infamy," winning an immediate declaration of war and uniting the Allies against the Axis Powers vs. Allies.'
          ],
          [
            ['Pearl Harbor (Dec. 7, 1941)', 'Surprise Japanese air raid on the U.S. Pacific Fleet in Hawaii that brought the United States into World War II.'],
            ['"a date which will live in infamy"', 'Famous opening line of FDR\'s December 8, 1941 speech asking Congress to declare war on Japan.'],
            ['Axis Powers vs. Allies', 'World War II coalitions pitting Germany, Italy, and Japan (Axis) against the U.S., Britain, the Soviet Union, China, and partners (Allies).'],
            ['declaration of war', 'Congressional vote on December 8, 1941 formally entering World War II against Japan, followed days later by Germany and Italy declaring war on the U.S.'],
            ['U.S. oil & steel embargo on Japan', '1941 U.S. freeze on oil and scrap metal exports to Japan in response to Japanese expansion in China and Southeast Asia.']
          ],
          [],
          [
            P(
              'FDR\'s War Message (Dec. 8, 1941) & Pearl Harbor Eyewitness Account',
              'Presidential Address & Survivor Testimony',
              'Roosevelt pledges absolute victory after the unprovoked strike, while a sailor aboard the USS West Virginia describes smoke, burning oil, and rescue efforts.'
            )
          ]
        )
      ]
    ),
    C(
      'The WWII Home Front — Opportunity & Injustice (1941 – 1945)',
      'How did wartime mobilization pull the U.S. out of the Great Depression and expand opportunities for women and minorities—while also producing stark civil-liberties violations?',
      R({
        vocabCheck: [
          'War Production Board',
          'rationing',
          'Rosie the Riveter',
          'Executive Order 9066',
          'Korematsu v. United States (1944)',
          'Double V Campaign',
          'Tuskegee Airmen',
          'A. Philip Randolph'
        ],
        checkUnderstanding: [
          'How did the War Production Board, rationing, victory gardens, war bonds, OPA (price controls), and Rosie the Riveter mobilize the economy and bring the end of Great Depression?',
          'Why did the U.S. government force ~120,000 people into Japanese American internment/incarceration under Executive Order 9066, and how did the Supreme Court rule in Korematsu v. United States (1944)?',
          'How did the Double V Campaign, Tuskegee Airmen, Navajo Code Talkers, and A. Philip Randolph push for civil rights during the war?'
        ],
        discussion: [
          'How could the United States fight for freedom abroad while forcing Japanese Americans into incarceration camps and maintaining segregated military units at home?'
        ]
      }),
      [
        S(
          'Mobilization, Rationing & Women at Work',
          [
            'Wartime spending brought the end of Great Depression almost overnight as the War Production Board converted auto and appliance factories to build tanks, planes, and ships.',
            'To curb inflation and supply troops, the OPA (price controls) managed prices and rationing coupons for gas, sugar, meat, and tires, while families planted victory gardens and bought war bonds.',
            'With millions of men in uniform, women entered factories, shipyards, and offices in record numbers, symbolized by the cultural icon Rosie the Riveter.'
          ],
          [
            ['War Production Board', 'Federal agency directing factories to shift from civilian consumer goods to weapons, tanks, and aircraft.'],
            ['rationing', 'Government limits on the amount of scarce goods—like sugar, meat, coffee, and gasoline—civilians could buy during the war.'],
            ['victory gardens', 'Backyard and community vegetable gardens planted by millions of Americans to free up farm crops for soldiers.'],
            ['war bonds', 'Government savings bonds sold to civilians to finance the war effort and soak up extra spending money.'],
            ['Rosie the Riveter', 'Wartime cultural symbol representing millions of women working in defense factories, shipyards, and welding shops.'],
            ['OPA (price controls)', 'Office of Price Administration, which froze prices and rents and ran wartime rationing to prevent inflation.'],
            ['end of Great Depression', 'Return to full employment during 1941–1944 driven by massive federal defense production.']
          ],
          [],
          [
            P(
              'Rosie the Riveter Propaganda Poster & Female Shipyard Worker Oral History',
              'Wartime Poster & Oral History',
              'Wartime posters celebrate women\'s strength in defense plants, while a female welder recalls the pride of earning high wages alongside pressure to step aside when men returned.'
            )
          ]
        ),
        S(
          'Japanese American Incarceration, Double V & Civil Rights',
          [
            'Amid wartime panic and anti-Asian prejudice, President Roosevelt signed Executive Order 9066 in 1942, forcing ~120,000 people—two-thirds U.S.-born citizens—into guarded Japanese American internment/incarceration camps, upheld in Korematsu v. United States (1944).',
            'Black Americans launched the Double V Campaign—victory over fascism abroad and victory over racism at home—while labor leader A. Philip Randolph threatened a March on Washington to win fairer defense jobs.',
            'Despite segregation and discrimination, heroes including the Black Tuskegee Airmen pilots and the Navajo Code Talkers—whose unbreakable Indigenous language protected Pacific military messages—made vital contributions to Allied victory.'
          ],
          [
            ['Executive Order 9066', '1942 presidential order authorizing the U.S. Army to remove Japanese Americans from the West Coast into inland detention camps.'],
            ['Japanese American internment/incarceration', 'Forced wartime confinement of ~120,000 Japanese Americans in 10 isolated camps without charges or trials.'],
            ['Korematsu v. United States (1944)', '1944 Supreme Court ruling upholding Japanese American exclusion as a wartime "military necessity."'],
            ['Double V Campaign', 'African American wartime campaign calling for double victory: defeating fascism overseas and ending racism at home.'],
            ['Tuskegee Airmen', 'First African American military aviators in the U.S. Army Air Forces, famed for protecting Allied bombers over Europe.'],
            ['Navajo Code Talkers', 'Navajo Marines who used their complex unwritten language to transmit secure, unbroken military codes in the Pacific.'],
            ['A. Philip Randolph', 'Black labor leader whose 1941 threatened March on Washington pressured FDR to ban discrimination in defense industries.']
          ],
          ['hist-g11-u10-internment-map'],
          [
            P(
              '*Korematsu v. United States* Majority Opinion (1944) vs. Justice Robert Jackson\'s Dissent',
              'Supreme Court Opinions',
              'Justice Hugo Black upholds removal on grounds of military urgency, while Justice Jackson warns the ruling lies around "like a loaded weapon" against civil liberties.'
            )
          ]
        )
      ]
    ),
    C(
      'The European & North African Theaters (1942 – 1945)',
      'How did the Allies coordinate strategy across North Africa, Italy, and Western Europe to defeat Nazi Germany—and what did the liberation of Europe reveal?',
      R({
        vocabCheck: [
          '"Europe First" strategy',
          'Dwight D. Eisenhower',
          'D-Day (June 6, 1944)',
          'Battle of the Bulge',
          'V-E Day (May 8, 1945)',
          'Yalta Conference',
          'Holocaust',
          'Nuremberg Trials'
        ],
        checkUnderstanding: [
          'Why did the Allies adopt a "Europe First" strategy, moving from North Africa (El Alamein) to D-Day (June 6, 1944) at Normandy and the Battle of the Bulge?',
          'What did Allied troops discover during the liberation of camps, and how did the Nuremberg Laws lead to the Holocaust?',
          'How did the Nuremberg Trials establish accountability for war crimes and genocide?'
        ],
        discussion: [
          'Why is it important to study both Allied military victories like D-Day and the failures of Western nations to rescue more Jewish refugees during the Holocaust?'
        ]
      }),
      [
        S(
          '"Europe First," D-Day & Victory in Europe',
          [
            'Even after Pearl Harbor, Roosevelt and British Prime Minister Winston Churchill agreed on a "Europe First" strategy, seeing Nazi Germany as the most dangerous threat.',
            'After pushing Axis forces out of North Africa (El Alamein) and invading Italy, Allied commander Dwight D. Eisenhower launched D-Day (June 6, 1944)—a massive amphibious landing across the beaches of Normandy, France.',
            'Despite a fierce German counterattack in the Battle of the Bulge, Allied forces from the west and Soviet troops from the east met in Germany, forcing Nazi surrender on V-E Day (May 8, 1945) shortly after the Yalta Conference mapped postwar occupation.'
          ],
          [
            ['"Europe First" strategy', 'Allied decision to concentrate primary resources on defeating Nazi Germany before turning full strength on Japan.'],
            ['Dwight D. Eisenhower', 'Supreme Allied Commander in Europe who directed Operation Torch, D-Day, and the liberation of Western Europe.'],
            ['North Africa (El Alamein)', '1942–1943 desert campaigns where British and U.S. forces defeated German and Italian armies, opening the Mediterranean.'],
            ['D-Day (June 6, 1944)', 'Largest amphibious invasion in history, landing over 150,000 Allied troops on Normandy beaches to liberate France.'],
            ['Normandy', 'Coastal region of northern France where Allied forces established a permanent Western Front foothold in June 1944.'],
            ['Battle of the Bulge', 'Germany\'s last major winter offensive in December 1944, repelled by Allied troops in Belgium\'s Ardennes Forest.'],
            ['V-E Day (May 8, 1945)', 'Victory in Europe Day, celebrating Germany\'s unconditional surrender.'],
            ['Yalta Conference', 'February 1945 meeting of Roosevelt, Churchill, and Stalin agreeing to divide Germany and hold free elections in Eastern Europe.']
          ],
          ['hist-g11-u10-europe-theater-map'],
          [
            P(
              'General Eisenhower\'s D-Day Order of the Day (June 6, 1944) & Infantry Soldier\'s Letter',
              'Military Order & Soldier Letter',
              'Eisenhower tells troops the "eyes of the world are upon you," while an infantryman describes wading ashore through surf and machine-gun fire at Omaha Beach.'
            )
          ]
        ),
        S(
          'The Holocaust & U.S. Response',
          [
            'Beginning with discriminatory Nuremberg Laws in 1935, Nazi Germany escalated persecution into the Holocaust—the systematic genocide of six million European Jews alongside millions of Roma, disabled people, Soviet prisoners, and political dissidents.',
            'Across occupied Europe, Nazis built concentration & extermination camps such as Auschwitz–Birkenau, while strict 1930s U.S. immigration quotas turned away many Jewish refugees.',
            'After the 1945 liberation of camps shocked the world, Allied judges held the Nuremberg Trials, establishing that "following orders" is no defense for war crimes and genocide.'
          ],
          [
            ['Holocaust', 'State-sponsored Nazi genocide during WWII that murdered six million European Jews and millions of others.'],
            ['concentration & extermination camps', 'Nazi prison, forced-labor, and mass-murder camps—such as Dachau and Auschwitz–Birkenau—used to enslave and kill targeted groups.'],
            ['Nuremberg Laws', '1935 Nazi racial laws stripping German Jews of citizenship, civil rights, and marriage rights.'],
            ['genocide', 'Deliberate, systematic destruction of a racial, ethnic, religious, or national group.'],
            ['liberation of camps', '1945 Allied and Soviet entry into Nazi camps, exposing mass graves and starving survivors to the world.'],
            ['Nuremberg Trials', '1945–1946 international war-crimes trials in Germany prosecuting Nazi leaders for crimes against peace and humanity.']
          ],
          [],
          [
            P(
              'Allied Camp Liberator Testimony (1945) & Debate Over U.S. Refugee Policy (*SS St. Louis*)',
              'Liberator Account & Historical Policy Debate',
              'An American soldier recounts the horror of liberating Buchenwald, paired with accounts of the 1939 ship MS St. Louis turned away from U.S. shores.'
            )
          ]
        )
      ]
    ),
    C(
      'The Pacific Theater, Atomic Bombs & Postwar Order (1942 – 1945)',
      'How did the U.S. defeat Japan across the Pacific—and why does the decision to drop the atomic bombs remain one of history\'s most debated moments?',
      R({
        vocabCheck: [
          'Battle of Midway (1942)',
          'island-hopping',
          'Iwo Jima',
          'Okinawa',
          'Manhattan Project',
          'Hiroshima & Nagasaki (Aug. 1945)',
          'United Nations (1945)',
          'G.I. Bill (1944)'
        ],
        checkUnderstanding: [
          'How did the Battle of Midway (1942) and the island-hopping strategy led by Douglas MacArthur and Chester Nimitz push Allied forces toward Japan?',
          'Why did fierce fighting at Guadalcanal, Iwo Jima, and Okinawa—including kamikaze attacks—shape debate over invading Japan?',
          'What was the Manhattan Project, and why do historians debate President Truman\'s decision to drop atomic bombs on Hiroshima & Nagasaki (Aug. 1945)?'
        ],
        discussion: [
          'Did the United States need to drop atomic bombs on Hiroshima and Nagasaki to end World War II, or should leaders have pursued a non-combat demonstration or negotiated surrender?'
        ]
      }),
      [
        S(
          'Island-Hopping Across the Pacific',
          [
            'After early Japanese victories, the U.S. Navy sank four Japanese aircraft carriers at the Battle of Midway (1942), turning the tide of the Pacific war.',
            'Led by General Douglas MacArthur and Admiral Chester Nimitz, U.S. forces used island-hopping—bypassing heavily fortified islands to seize strategic airfields from Guadalcanal to the Philippines.',
            'By 1945, brutal battles at Iwo Jima and Okinawa—marked by desperate Japanese kamikaze suicide pilots and massive casualties—convinced U.S. planners an invasion of mainland Japan would cost huge numbers of Allied and Japanese lives.'
          ],
          [
            ['Battle of Midway (1942)', 'June 1942 naval-air victory in which U.S. carriers sank four Japanese carriers, halting Japan\'s Pacific advance.'],
            ['island-hopping', 'Allied Pacific strategy of capturing key islands for airbases while bypassing heavily defended Japanese strongholds.'],
            ['Douglas MacArthur', 'U.S. Army general commanding Allied forces in the Southwest Pacific and later overseeing occupied Japan.'],
            ['Chester Nimitz', 'Commander-in-Chief of the U.S. Pacific Fleet who directed the Central Pacific island-hopping drive.'],
            ['Guadalcanal', 'Six-month 1942–1943 battle in the Solomon Islands marking the first major U.S. land offensive in the Pacific.'],
            ['Iwo Jima', 'Tiny volcanic island captured by U.S. Marines in early 1945 at high cost to provide emergency B-29 bomber runways.'],
            ['Okinawa', 'Bloody 1945 island battle just south of Japan involving heavy civilian losses and fierce kamikaze attacks.'],
            ['kamikaze', 'Japanese suicide pilots who deliberately crashed explosive-laden planes into Allied warships.']
          ],
          ['hist-g11-u10-pacific-theater-map'],
          [
            P(
              'U.S. Marine Account of Iwo Jima & Japanese Perspective from Okinawa (1945)',
              'Combat Memoirs',
              'A Marine describes inch-by-inch fighting across volcanic ash, while a Japanese survivor recounts the devastation of civilian communities on Okinawa.'
            )
          ]
        ),
        S(
          'The Manhattan Project, Atomic Bombs & Legacy',
          [
            'Working in secret under physicist J. Robert Oppenheimer, the Manhattan Project built the world\'s first atomic weapons by July 1945.',
            'After Japan rejected the Potsdam Declaration warning of "prompt and utter destruction," President Harry Truman ordered atomic bombings of Hiroshima & Nagasaki (Aug. 1945), killing over 100,000 people immediately and prompting Japan\'s surrender.',
            'At home, the G.I. Bill (1944) helped millions of returning veterans attend college and buy homes, while abroad the United Nations (1945) formed to preserve peace—even as tensions from Yalta/Potsdam, Soviet entry into the Pacific war, and the U.S. atomic monopoly set up Unit 11: The Early Cold War (1945–1960).'
          ],
          [
            ['Manhattan Project', 'Top-secret U.S. wartime scientific program that developed the atomic bomb.'],
            ['J. Robert Oppenheimer', 'Theoretical physicist who directed the Los Alamos laboratory that built the atomic bomb.'],
            ['Hiroshima & Nagasaki (Aug. 1945)', 'Two Japanese cities destroyed by U.S. atomic bombs on August 6 and August 9, 1945, forcing Japan\'s surrender.'],
            ['Potsdam Declaration', 'July 1945 Allied ultimatum demanding Japan\'s unconditional surrender or facing total destruction.'],
            ['United Nations (1945)', 'International peacekeeping organization founded in 1945 to replace the failed League of Nations.'],
            ['G.I. Bill (1944)', 'Servicemen\'s Readjustment Act providing WWII veterans with college tuition, job training, and low-interest home loans.']
          ],
          [],
          [
            P(
              'Harry Truman\'s Hiroshima Announcement (Aug. 1945) vs. Scientists\' *Franck Report* Petition',
              'Presidential Statement & Scientist Petition',
              'Truman declares the bomb shortened the war and saved lives, while Manhattan Project scientists urge a non-combat demonstration first to avoid an atomic arms race.'
            )
          ]
        )
      ]
    )
  ]
};
