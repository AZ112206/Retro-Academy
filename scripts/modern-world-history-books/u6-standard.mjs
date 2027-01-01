// u6-standard.mjs — Grade 10 Modern World History [Standard], Unit 6
// World War I & the Interwar Era (1914 – 1939)
// 3 chapters (Ch. 13, Ch. 14, Ch. 15), 6 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: World War I & the Interwar Era',
  summary:
    'How competing alliances, imperialism, and nationalism turned a Balkan assassination into a global industrial war (1914–1918), how the Russian Revolution and the Treaty of Versailles reshaped Europe and the Middle East, and how the Great Depression fueled totalitarian regimes and appeasement on the road to World War II (1914 – 1939).',
  chapters: [
    C(
      'World War I: Causes, Trench Warfare & Global Fronts (1914–1918)',
      'Why did a regional crisis in the Balkans escalate into a global industrial war, and how did total war transform both the battlefield and the home front?',
      R({
        vocabCheck: [
          'Explain how the four M.A.I.N. causes—militarism, alliances, imperialism, and nationalism—created tension in Europe before 1914.',
          'Identify the member nations of the Triple Entente and the Triple Alliance on the eve of World War I.',
          'Describe why the Balkans were called a "powder keg" and how the assassination of Archduke Franz Ferdinand triggered a wider war.',
          'Explain how machine guns, poison gas, tanks, and U-boats turned the Western Front into a deadly stalemate of trench warfare and no man\'s land.',
          'Contrast fighting on the Western Front with the more mobile campaigns of the Eastern Front and global theaters.',
          'Define total war and explain how governments used propaganda and rationing to mobilize entire societies.'
        ],
        checkUnderstanding: [
          'Why did a localized conflict between Austria-Hungary and Serbia rapidly draw Germany, Russia, France, and Great Britain into war in August 1914?',
          'How did industrial technology change the nature of combat between 1914 and 1918, and why did offensive assaults produce such massive casualties?',
          'In what ways did World War I blur the line between soldiers at the front and civilians on the home front?'
        ],
        discussion: [
          'Which of the M.A.I.N. causes—militarism, alliances, imperialism, or nationalism—do you think made a general European war most likely by 1914, and why?'
        ]
      }),
      [
        S(
          'M.A.I.N. Causes & the Outbreak of War',
          [
            'By 1914, four long-term forces—militarism, alliances, imperialism, and nationalism (M.A.I.N.)—had turned Europe into an armed camp, as industrial powers built massive armies and navies and competed for overseas colonies.',
            'Two rival blocs divided the continent: the Triple Entente (Britain, France, and Russia) and the Triple Alliance (Germany, Austria-Hungary, and Italy, though Italy later switched sides), meaning a dispute between two states could pull in every major power.',
            'Nationalist rivalries made the Balkans ("powder keg") especially volatile, as Serbia sought to unite Slavic peoples while Austria-Hungary tried to hold onto its multiethnic empire.',
            'Although European powers dismissed the Ottoman Empire as the "Sick Man of Europe," Ottoman leaders were active reformers—launching the nineteenth-century Tanzimat reforms and the 1908 Young Turks movement to modernize the military, law, and constitution in response to European pressure.',
            'On June 28, 1914, Serbian nationalist Gavrilo Princip assassinated Austro-Hungarian heir Archduke Franz Ferdinand in Sarajevo; Austria-Hungary\'s ultimatum to Serbia set off a chain reaction of mobilizations and declarations of war across Europe.'
          ],
          [
            [
              'militarism',
              'The glorification of armed strength and the rapid buildup of standing armies, navies, and weapons stockpiles in preparation for war.'
            ],
            [
              'alliances',
              'Formal mutual-defense agreements between nations that obligated allies to enter a conflict if a partner was attacked.'
            ],
            [
              'imperialism',
              'Competition among European powers to conquer and control overseas colonies for raw materials, markets, and strategic prestige.'
            ],
            [
              'nationalism',
              'Intense pride in and loyalty to one\'s nation or ethnic group, fueling both great-power rivalry and independence movements.'
            ],
            [
              'Triple Entente',
              'The pre-World War I diplomatic and military alignment of Great Britain, France, and Russia, which formed the core of the Allied Powers.'
            ],
            [
              'Triple Alliance',
              'The pre-World War I mutual-defense pact among Germany, Austria-Hungary, and Italy (later joined by the Ottoman Empire and Bulgaria as the Central Powers, while Italy joined the Allies in 1915).'
            ],
            [
              'Archduke Franz Ferdinand',
              'The heir to the Austro-Hungarian throne whose assassination in Sarajevo on June 28, 1914 triggered the July Crisis and World War I.'
            ],
            [
              'Balkans ("powder keg")',
              'Southeastern Europe, where competing ethnic nationalisms and crumbling Ottoman power made the region prone to sparking a wider European war.'
            ]
          ],
          ['hist-g10-u6-ww1-fronts-map'],
          [
            P(
              'Austro-Hungarian Ultimatum to Serbia & German Alliance Pledge (July 1914)',
              'Diplomatic Dispatch · Comparing Viewpoints',
              'Vienna demands sweeping concessions from Serbia after Sarajevo while Berlin pledges full support to Austria-Hungary. How do these documents frame honor, security, and alliance obligations?'
            ),
            P(
              'European Socialist Anti-War Manifesto Against Mobilization (1914)',
              'Political Manifesto · Comparing Viewpoints',
              'Anti-war socialists urge European workers not to slaughter one another for dynastic and imperial rivalries. How does their critique challenge the official arguments for mobilization?'
            )
          ]
        ),
        S(
          'Trench Warfare, Total War & Global Fronts',
          [
            'After Germany\'s rapid advance stalled in France, armies on the Western Front dug hundreds of miles of fortified trenches separated by a cratered, barbed-wire zone called no man\'s land.',
            'Industrial weapons—including rapid-fire machine guns, poison gas, heavy artillery, and later armored tanks—inflicted staggering casualties at battles like the Somme and Verdun, while the Eastern Front remained more mobile as German and Austro-Hungarian forces clashed with Russia.',
            'World War I was a truly global conflict: German U-boats attacked Allied shipping across the Atlantic, colonial troops from Africa, India, Canada, and Australia fought across Europe, and major campaigns unfolded in the Middle East, East Asia, and Africa.',
            'Governments waged total war by converting factories to munitions, enforcing civilian rationing of food and fuel, recruiting women into war industries, and using propaganda posters and censorship to sustain public morale.'
          ],
          [
            [
              'trench warfare',
              'A form of combat in which opposing armies fight from fortified, dug-in ditches, producing prolonged stalemates and high casualties.'
            ],
            [
              'Western Front',
              'The main European theater of trench warfare stretching across Belgium and northeastern France from the North Sea to the Swiss border.'
            ],
            [
              'Eastern Front',
              'The more fluid World War I battleground stretching across Central and Eastern Europe, where Germany and Austria-Hungary fought Russia.'
            ],
            [
              'no man\'s land',
              'The barren, shell-cratered strip of ground between opposing trenches, exposed to sniper, artillery, and machine-gun fire.'
            ],
            [
              'total war',
              'A conflict in which nations devote all economic, industrial, and civilian resources—not just armies—to achieving victory.'
            ],
            [
              'propaganda',
              'One-sided information, posters, and media campaigns used by governments to shape public opinion, boost enlistment, and demonize enemies.'
            ],
            [
              'machine guns',
              'Rapid-firing automatic weapons that mowed down advancing infantry and made open-field charges deadly during World War I.'
            ],
            [
              'poison gas',
              'Toxic chemical weapons—such as chlorine and mustard gas—first deployed on a large scale in World War I to clear enemy trenches.'
            ],
            [
              'tanks',
              'Armored, tracked combat vehicles introduced by Britain in 1916 to cross trenches and barbed wire and break the Western Front stalemate.'
            ],
            [
              'U-boats',
              'German submarines used to blockade Great Britain and sink Allied merchant and passenger ships, helping draw the United States into the war in 1917.'
            ],
            [
              'rationing',
              'Government limits on the amount of food, fuel, and consumer goods civilians could buy so supplies could be reserved for soldiers.'
            ]
          ],
          ['hist-g10-u6-casualties-chart'],
          [
            P(
              'Wilfred Owen, "Dulce et Decorum Est" & Trench Soldier Letter (1917)',
              'War Poetry & Letter · Comparing Viewpoints',
              'Frontline writing describes the terror of a poison gas attack and the exhaustion of life in the mud. How does this firsthand account portray the reality of industrial combat?'
            ),
            P(
              'British Wartime Recruitment & Propaganda Poster (1915)',
              'Propaganda Poster · Comparing Viewpoints',
              'Government posters appeal to duty, patriotism, and family pride to urge young men to enlist. What contrast emerges between official recruitment imagery and soldiers\' frontline testimony?'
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
          'Explain the military, economic, and political pressures that caused the Russian Revolution (1917) and ended the rule of Tsar Nicholas II.',
          'Describe how Vladimir Lenin and the Bolsheviks gained support and withdrew Russia from World War I through the Treaty of Brest-Litovsk.',
          'Summarize the transformation of the former Russian Empire into the Soviet Union (USSR).',
          'Contrast Woodrow Wilson\'s Fourteen Points and the idea of self-determination with the harsher terms of the Treaty of Versailles.',
          'Explain the purpose of the League of Nations and why it struggled to enforce international peace after 1919.',
          'Describe how the war guilt clause and reparations angered Germany following the armistice (1918).'
        ],
        checkUnderstanding: [
          'Why did the Russian Provisional Government lose support in 1917 while the Bolsheviks gained backing from soldiers, workers, and peasants?',
          'How did the goals of Britain and France at the Paris Peace Conference differ from Woodrow Wilson\'s vision in the Fourteen Points?',
          'Why did redrawing borders in Eastern Europe and creating mandates in the Middle East leave lasting grievances after 1919?'
        ],
        discussion: [
          'Was the Treaty of Versailles a realistic attempt to secure lasting peace, or did its terms make future conflict in Europe more likely? Support your view with evidence from the settlement.'
        ]
      }),
      [
        S(
          'The Russian Revolution & Birth of the Soviet Union',
          [
            'Catastrophic battlefield losses, food shortages, and inflation shattered public faith in Tsar Nicholas II, leading to protests and mutinies in March 1917 that forced the tsar to abdicate and brought a moderate Provisional Government to power.',
            'When the Provisional Government kept Russia in World War I, Vladimir Lenin and the Bolsheviks rallied workers, soldiers, and peasants with the slogan "Peace, Land, and Bread" and seized power in November 1917.',
            'In March 1918, the Bolshevik government signed the Treaty of Brest-Litovsk with Germany, giving up vast western territory in exchange for exiting the war.',
            'After winning a brutal civil war between the Red Army and anti-Bolshevik White forces (1918–1921), the Communists established the Soviet Union (USSR) in 1922 as the world\'s first communist state.',
            'Globally, Russia was not alone in overthrowing an old order: alongside China’s 1911 revolution, the Mexican Revolution (1910–1920) toppled longtime dictator Porfirio Díaz and reshaped Latin America through grassroots demands for land reform, workers’ rights, and a new democratic constitution.'
          ],
          [
            [
              'Russian Revolution (1917)',
              'The two-stage 1917 upheaval that overthrew Tsar Nicholas II in March and brought the Bolsheviks to power in November.'
            ],
            [
              'Tsar Nicholas II',
              'The last emperor of Russia, whose autocratic rule collapsed in 1917 under the strain of World War I defeats and domestic unrest.'
            ],
            [
              'Bolsheviks',
              'The radical Marxist faction led by Vladimir Lenin that overthrew the Provisional Government and established communist rule in Russia.'
            ],
            [
              'Vladimir Lenin',
              'Revolutionary leader and founder of the Bolshevik Party who guided the 1917 takeover and became the first leader of Soviet Russia.'
            ],
            [
              'Treaty of Brest-Litovsk',
              'The 1918 peace treaty between Bolshevik Russia and Germany that ended Russia\'s participation in World War I at the cost of huge territorial losses.'
            ],
            [
              'Soviet Union (USSR)',
              'The Union of Soviet Socialist Republics, the communist federal state formed in 1922 from the former Russian Empire.'
            ],
            [
              'Mexican Revolution (1910–1920)',
              'The decade-long armed struggle that overthrew dictator Porfirio Díaz, brought peasant and labor demands to the forefront, and produced Mexico\'s reformist 1917 Constitution.'
            ]
          ],
          [],
          [
            P(
              'Vladimir Lenin, "April Theses" / "Peace, Land, and Bread" (1917)',
              'Revolutionary Program · Comparing Viewpoints',
              'Lenin demands an immediate end to the war, transfer of land to peasants, and all power to workers\' and soldiers\' soviets. Why did this message appeal to war-weary Russians?'
            ),
            P(
              'Russian Provisional Government Declaration on Continuing the War (1917)',
              'Government Statement · Comparing Viewpoints',
              'Provisional leaders pledge to honor Russia\'s treaties with the Allies and defend the new republic before holding elections. Why did this commitment alienate soldiers and urban workers?'
            )
          ]
        ),
        S(
          'The Treaty of Versailles & Redrawn Borders',
          [
            'Following U.S. entry in 1917 and the collapse of the Central Powers, fighting ended with the armistice (1918) on November 11, leaving four empires—German, Austro-Hungarian, Russian, and Ottoman—shattered.',
            'U.S. President Woodrow Wilson proposed his Fourteen Points—calling for free trade, reduced armaments, national self-determination, and a League of Nations—but Britain and France demanded security guarantees and compensation for wartime destruction.',
            'The 1919 Treaty of Versailles forced Germany to accept the war guilt clause, pay massive reparations, give up territory and colonies, and sharply restrict its military.',
            'Postwar treaties redrew the map of Europe into new nation-states such as Poland, Czechoslovakia, and Yugoslavia, while dividing former Ottoman Arab lands into British and French mandates—leaving ethnic minorities and colonized peoples frustrated by broken promises.'
          ],
          [
            [
              'armistice (1918)',
              'The November 11, 1918 ceasefire agreement that ended fighting on the Western Front and marked the defeat of Germany.'
            ],
            [
              'Woodrow Wilson',
              'The U.S. president during World War I who championed the Fourteen Points and the creation of the League of Nations.'
            ],
            [
              'Fourteen Points',
              'Woodrow Wilson\'s 1918 peace plan advocating open diplomacy, freedom of the seas, self-determination, and an international peacekeeping body.'
            ],
            [
              'League of Nations',
              'The international organization created after World War I to resolve disputes peacefully, weakened by the absence of the United States and lack of enforcement power.'
            ],
            [
              'Treaty of Versailles',
              'The 1919 peace treaty between the Allied Powers and Germany that imposed harsh territorial, military, and financial penalties on Germany.'
            ],
            [
              'reparations',
              'War-damage payments demanded from defeated nations, especially Germany, to compensate the Allied Powers for wartime losses.'
            ],
            [
              'war guilt clause',
              'Article 231 of the Treaty of Versailles, which forced Germany to accept sole responsibility for causing World War I.'
            ],
            [
              'self-determination',
              'The principle that peoples and nationalities should have the right to choose their own government and form independent states.'
            ]
          ],
          ['hist-g10-u6-europe-1914-vs-1920'],
          [
            P(
              'Woodrow Wilson, "Fourteen Points" Address to Congress (January 1918)',
              'Presidential Speech · Comparing Viewpoints',
              'Wilson calls for a "just and lasting peace" based on open diplomacy, self-determination, and a general association of nations. How does his vision aim to prevent another world war?'
            ),
            P(
              'German Delegation Protest Against the Treaty of Versailles (May 1919)',
              'Diplomatic Protest · Comparing Viewpoints',
              'German delegates argue that the treaty\'s war guilt clause and reparations violate Wilson\'s promised principles and will ruin Germany\'s new republic. What consequences do they warn will follow?'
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
          'Explain how the 1929 stock market crash triggered the Great Depression (1929) and why high tariffs worsened the global downturn.',
          'Describe how severe inflation and mass unemployment undermined public confidence in democratic governments during the interwar years.',
          'Summarize how Franklin D. Roosevelt used the New Deal to stabilize the U.S. economy and protect democratic institutions.',
          'Define totalitarianism and explain how dictatorships controlled media, education, and political opposition.',
          'Compare the rise of fascism under Benito Mussolini in Italy and Adolf Hitler\'s Nazi Party in Germany with Joseph Stalin\'s Five-Year Plans in the Soviet Union.',
          'Explain why Britain and France pursued appeasement at the Munich Agreement (1938) and how it failed to stop aggression.'
        ],
        checkUnderstanding: [
          'Why did an economic crisis that began in the United States in 1929 spread so rapidly to Europe, Latin America, and colonial economies?',
          'What similarities and differences existed between fascist regimes in Italy and Germany and communist rule under Stalin in the USSR?',
          'Why did leaders like Neville Chamberlain believe the Munich Agreement would preserve peace, and why did critics warn against appeasement?'
        ],
        discussion: [
          'Why did the economic crisis of the 1930s lead some nations toward democratic reform like the New Deal while pushing others toward fascism, communism, or military dictatorship?'
        ]
      }),
      [
        S(
          'The Great Depression & Global Economic Crisis',
          [
            'After the U.S. stock market crash of October 1929, bank failures, falling farm prices, and halted foreign loans triggered the Great Depression (1929)—the deepest global economic downturn of the modern era.',
            'Nations raised protective tariffs to shield domestic industries, which caused world trade to collapse by more than half and spread mass unemployment across Europe, Latin America, and colonial raw-material exporters.',
            'Memories of extreme postwar inflation in places like Weimar Germany, combined with tens of millions out of work, eroded trust in parliamentary democracies and made voters receptive to radical promises.',
            'In the United States, President Franklin D. Roosevelt launched the New Deal—using public works jobs, banking reforms, and Social Security to relieve hardship while preserving democracy.'
          ],
          [
            [
              'Great Depression (1929)',
              'The severe worldwide economic collapse of the 1930s marked by bank failures, plummeting industrial output, and mass unemployment.'
            ],
            [
              'stock market crash',
              'The sudden collapse of U.S. share prices in October 1929 that shattered investor confidence and helped trigger the Great Depression.'
            ],
            [
              'unemployment',
              'The condition of being without paid work; during the 1930s, joblessness reached 25 percent or more in several major industrial economies.'
            ],
            [
              'inflation',
              'A rapid, sustained rise in prices that erodes the purchasing power of money, devastating savers and wage earners in interwar Europe.'
            ],
            [
              'New Deal',
              'President Franklin D. Roosevelt\'s series of federal relief, recovery, and reform programs designed to combat the Great Depression in the United States.'
            ],
            [
              'tariffs',
              'Taxes on imported goods; high 1930s tariffs deepened the Great Depression by choking off international trade.'
            ],
            [
              'Franklin D. Roosevelt',
              'The U.S. president (1933–1945) who led the New Deal response to the Great Depression and rallied democratic nations against Axis aggression.'
            ]
          ],
          [],
          [
            P(
              'Franklin D. Roosevelt, First Inaugural Address (March 1933)',
              'Presidential Speech · Comparing Viewpoints',
              'Roosevelt tells Americans that "the only thing we have to fear is fear itself" and promises decisive federal action to put people back to work. How does he defend democratic action during crisis?'
            ),
            P(
              'League of Nations World Economic Survey on Depression Unemployment (1932–1933)',
              'Economic Report · Comparing Viewpoints',
              'International economists document falling industrial output, shrinking trade, and rising joblessness across Europe, the Americas, and Asia. How does this global data show the limits of national solutions alone?'
            )
          ]
        ),
        S(
          'Totalitarianism, Fascism & the Road to WWII',
          [
            'During the 1920s and 1930s, totalitarianism—total state control over politics, media, education, and daily life—took root in several major powers through secret police, censorship, and mass propaganda.',
            'In Italy, Benito Mussolini founded fascism, glorifying the state and military expansion; in Germany, Adolf Hitler and the Nazi Party exploited Depression misery and anti-Semitism to dismantle democracy, persecute Jews, and rearm.',
            'In the Soviet Union, Joseph Stalin consolidated a communist dictatorship and launched rapid industrialization through Five-Year Plans and forced agricultural collectivization, silencing rivals in the Great Purge.',
            'Meanwhile, Japan\'s military seized Manchuria and invaded China, Italy conquered Ethiopia, and Britain and France pursued appeasement—culminating in the 1938 Munich Agreement, which ceded Czech territory to Hitler without halting his drive toward World War II.'
          ],
          [
            [
              'totalitarianism',
              'A political system in which a single-party dictatorship exercises total control over government, media, economy, and citizens\' private lives.'
            ],
            [
              'fascism',
              'An authoritarian, ultranationalist political movement that rejects democracy, suppresses opposition, and glorifies the state and military conquest.'
            ],
            [
              'Benito Mussolini',
              'The Italian dictator ("Il Duce") who founded the Fascist Party and ruled Italy from 1922 until 1943.'
            ],
            [
              'Adolf Hitler',
              'The dictator of Nazi Germany (1933–1945) whose aggressive expansionism and racist ideology ignited World War II in Europe and the Holocaust.'
            ],
            [
              'Nazi Party',
              'The National Socialist German Workers\' Party led by Adolf Hitler, which established a fascist, anti-Semitic totalitarian regime in Germany.'
            ],
            [
              'Joseph Stalin',
              'The totalitarian dictator of the Soviet Union (late 1920s–1953) who enforced rapid industrialization, collectivization, and political purges.'
            ],
            [
              'Five-Year Plans',
              'Joseph Stalin\'s state-directed economic plans that set ambitious quotas to rapidly industrialize the USSR and collectivize farming.'
            ],
            [
              'appeasement',
              'The 1930s diplomatic policy of granting territorial concessions to aggressive dictatorships in hopes of avoiding a major war.'
            ],
            [
              'Munich Agreement',
              'The September 1938 pact in which Britain and France allowed Nazi Germany to annex the Sudetenland from Czechoslovakia in exchange for Hitler\'s promise of peace.'
            ]
          ],
          ['hist-g10-u6-totalitarian-matrix'],
          [
            P(
              'Neville Chamberlain, "Peace for Our Time" Speech (September 1938)',
              'Prime Minister\'s Speech · Comparing Viewpoints',
              'Returning from Munich, Chamberlain declares that the agreement with Hitler secures "peace with honour" and spares Europe from another catastrophic war. What assumptions underlie his defense of appeasement?'
            ),
            P(
              'Winston Churchill, House of Commons Speech Against the Munich Agreement (October 1938)',
              'Parliamentary Speech · Comparing Viewpoints',
              'Churchill warns that Britain and France have suffered a "total and unmitigated defeat" and that conceding Czechoslovakia will only embolden further Nazi aggression. Why does he reject Chamberlain\'s optimism?'
            )
          ]
        )
      ]
    )
  ]
};
