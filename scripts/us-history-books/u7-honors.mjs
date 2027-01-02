// u7-honors.mjs — Grade 11 U.S. History [Honors], Unit 7
// Unit 7: The Progressive Era & U.S. Imperialism (1890 – 1920)
// 3 chapters (Ch. 19–21), 6 sections. Causation, exclusion/bias checks, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 7: The Progressive Era & U.S. Imperialism',
  summary:
    'An investigation of Progressivism and U.S. imperialism from 1890 to 1920: how muckrakers, labor activists, suffragists, and civil rights leaders built on Gilded Age reform to win the 16th–19th Amendments and workplace protections—while grappling with racial and immigrant exclusion; how Roosevelt, Taft, and Wilson expanded federal economic regulation and conservation; and how the Spanish–American War, Philippine–American War, Open Door Policy, and Big Stick Diplomacy forged an overseas empire.',
  chapters: [
    C(
      'Progressive Reformers, Suffrage & Civil Rights (1890 – 1920)',
      'How did grassroots reformers and muckrakers pressure local, state, and federal governments to address industrial problems—and who was left out of Progressive reform?',
      R({
        vocabCheck: [
          'muckrakers',
          'Pure Food and Drug Act',
          'Robert La Follette (Wisconsin Idea)',
          'Muller v. Oregon (1908)',
          '17th Amendment',
          'National Woman\'s Party (NWP)',
          'Silent Sentinels',
          'WCTU (Frances Willard)',
          'NAACP (1909)',
          'Urban League'
        ],
        timelineOrder: [
          '1904–1906: Ida Tarbell exposes Standard Oil and Upton Sinclair publishes The Jungle, spurring the Meat Inspection Act and Pure Food and Drug Act (1906).',
          '1908–1909: Muller v. Oregon (1908) upholds shorter hours for women; W.E.B. Du Bois and Ida B. Wells help found the NAACP (1909).',
          '1911: The Triangle Shirtwaist Fire (1911) kills 146 garment workers, accelerating state labor safety laws.',
          '1913–1917: Voters ratify the 17th Amendment (1913) as Alice Paul\'s National Woman\'s Party (NWP) launches Silent Sentinels pickets.',
          '1919–1920: States ratify the 18th Amendment (Prohibition) and the 19th Amendment (1920) guaranteeing women\'s suffrage.'
        ],
        visualAnalysis: [
          'Examine the Progressive Era Amendments Matrix (hist-g11-u7-progressive-amendments-matrix): How did the 16th, 17th, 18th, and 19th Amendments collectively expand federal authority and democratic participation—and which groups remained excluded from voting in practice after 1920?'
        ],
        checkUnderstanding: [
          'How did Progressivism build directly on Gilded Age efforts by labor unions, Populist farmers, and settlement-house reformers?',
          'How did Robert La Follette (Wisconsin Idea), the secret ballot, direct primary, and initiative, referendum & recall reshape state and local democracy?',
          'Why did Alice Paul\'s National Woman\'s Party (NWP) and Carrie Chapman Catt\'s NAWSA adopt different tactics to win the 19th Amendment (1920)?',
          'How did the NAACP (1909), Ida B. Wells, and the Urban League confront racial exclusion within Progressive reform?'
        ],
        discussion: [
          'Why did the Supreme Court uphold protective hour limits for women in Muller v. Oregon (1908) while often striking down labor laws for men—and did that ruling help or hurt women\'s equality?',
          'How did the 18th Amendment (Prohibition) reflect both genuine Progressive social reform (WCTU) and nativist hostility toward urban immigrant communities?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the tactics and goals of Carrie Chapman Catt\'s NAWSA with Alice Paul\'s National Woman\'s Party (NWP) in the fight for the 19th Amendment, noting both their shared victory and how racial exclusion affected Black women.'
      }),
      [
        S(
          'Muckrakers, Labor Safety & Political Reform',
          [
            'Far from starting from scratch, the Progressive Era built directly on Gilded Age efforts by industrial workers, Populist farmers, and settlement-house reformers.',
            'Muckrakers—including Ida Tarbell on Standard Oil, Lincoln Steffens on city corruption, and Upton Sinclair (The Jungle)—fueled public demand for the Meat Inspection Act and Pure Food and Drug Act (1906).',
            'After the 1911 Triangle Shirtwaist Fire killed 146 mostly immigrant women, states passed factory safety codes, while Muller v. Oregon (1908) upheld state limits on women\'s working hours.',
            'In Wisconsin, Governor Robert La Follette (Wisconsin Idea) partnered with university experts to pass the secret ballot, direct primary, and initiative, referendum & recall—reforms capped nationally by the 17th Amendment (1913).'
          ],
          [
            ['Progressive Era', 'Era (1890–1920) of middle-class, labor, and civic activism using government regulation to address industrial capitalism\'s abuses.'],
            ['muckrakers', 'Investigative journalists who exposed corporate trusts, municipal graft, and unsafe food and factories.'],
            ['Upton Sinclair (The Jungle)', '1906 novel whose graphic depiction of Chicago stockyards prompted federal meat and drug regulation.'],
            ['Ida Tarbell', 'Investigative journalist whose series on Standard Oil became a landmark of muckraking.'],
            ['Triangle Shirtwaist Fire (1911)', 'New York factory fire that killed 146 garment workers due to locked exits, catalyzing state labor-safety laws.'],
            ['Meat Inspection Act', '1906 federal statute mandating sanitary inspection of meatpackers.'],
            ['initiative, referendum & recall', 'Direct-democracy tools allowing citizens to propose legislation, approve or reject laws at the ballot, and remove elected officials.'],
            ['17th Amendment', '1913 amendment establishing direct popular election of U.S. senators.'],
            ['Pure Food and Drug Act', '1906 law barring mislabeled or adulterated foods and medicines, leading to the Food and Drug Administration.'],
            ['Lincoln Steffens', 'Muckraker whose 1904 book The Shame of the Cities exposed urban political machines and business bribery.'],
            ['Robert La Follette (Wisconsin Idea)', 'Wisconsin governor and senator who used university economists and scientists to draft tax, rail, and labor laws.'],
            ['secret ballot', 'Australian-style private ballot printed by the state to prevent party bosses and employers from intimidating voters.'],
            ['direct primary', 'Election in which party voters—rather than party bosses in backroom conventions—choose nominees.'],
            ['Muller v. Oregon (1908)', 'Supreme Court ruling upholding Oregon\'s ten-hour workday limit for women based on Brandeis\'s sociological brief.']
          ],
          ['hist-g11-u7-progressive-amendments-matrix'],
          [
            P(
              'Upton Sinclair\'s *The Jungle* (1906) & Rose Schneiderman\'s Triangle Fire Speech (1911)',
              'Novel Excerpt & Labor Address',
              'Sinclair\'s exposé of meatpacking hazards sits alongside Schneiderman\'s indictment of citizens who failed to protect garment workers from fatal greed.'
            )
          ]
        ),
        S(
          'Women\'s Suffrage, Temperance & Civil Rights',
          [
            'To win the 19th Amendment (1920), Carrie Chapman Catt\'s NAWSA combined state-level lobbying with wartime service, while Alice Paul\'s National Woman\'s Party (NWP) staged Silent Sentinels pickets at the White House and endured arrest.',
            'Led by the WCTU (Frances Willard) and Anti-Saloon League, temperance reformers linked alcohol to poverty and domestic abuse, securing the 18th Amendment (Prohibition) in 1919.',
            'Progressive reform often excluded Black Americans, immigrants, and other groups—even within white suffrage parades; drawing on the Booker T. Washington vs. Du Bois (callback) debate, W.E.B. Du Bois, Ida B. Wells, and allies founded the NAACP (1909) and the Urban League to fight disenfranchisement, lynching, and job discrimination.',
            'Even after the 19th Amendment took effect in 1920, Southern poll taxes, literacy tests, and intimidation continued to block millions of Black women from casting ballots.'
          ],
          [
            ['19th Amendment (1920)', '1920 constitutional amendment guaranteeing women the right to vote nationwide.'],
            ['Alice Paul', 'Suffragist strategist who founded the National Woman\'s Party and led nonviolent civil disobedience for a federal amendment.'],
            ['Carrie Chapman Catt', 'NAWSA president whose coordinated state-and-federal "Winning Plan" helped pass the 19th Amendment.'],
            ['NAWSA', 'National American Woman Suffrage Association, mainstream suffrage coalition of over two million members.'],
            ['18th Amendment (Prohibition)', '1919 constitutional amendment prohibiting the manufacture, sale, and transport of alcoholic beverages.'],
            ['NAACP (1909)', 'Civil rights organization founded in 1909 by Black and white reformers to battle Jim Crow and mob violence.'],
            ['W.E.B. Du Bois', 'NAACP co-founder and editor of The Crisis who demanded full civil and political equality.'],
            ['National Woman\'s Party (NWP)', 'Militant suffrage organization founded by Alice Paul in 1916 that picketed President Wilson.'],
            ['Silent Sentinels', 'NWP suffragists who stood silently outside the White House holding banners demanding voting rights in 1917.'],
            ['WCTU (Frances Willard)', 'Woman\'s Christian Temperance Union, led by Frances Willard, uniting moral reform, Prohibition, and women\'s suffrage.'],
            ['Booker T. Washington vs. Du Bois (callback)', 'Continuing strategic debate between Washington\'s vocational accommodation and Du Bois\'s NAACP legal and political agitation.'],
            ['Ida B. Wells', 'Anti-lynching crusader, NAACP co-founder, and organizer of Chicago\'s Alpha Suffrage Club for Black women.'],
            ['Urban League', 'Organization founded in 1911 to help Black migrants from the South find jobs, housing, and training in Northern cities.']
          ],
          [],
          [
            P(
              'Alice Paul / National Woman\'s Party Picket Slogans vs. Anti-Suffrage Pamphlet',
              'Protest Banners & Political Pamphlet',
              'Contrast NWP banners calling out "Kaiser Wilson" for hypocrisy on democracy with anti-suffrage tracts claiming ballots would undermine women\'s domestic influence.'
            )
          ]
        )
      ]
    ),
    C(
      'Progressive Presidents: Roosevelt, Taft & Wilson (1901 – 1917)',
      'How did Presidents Theodore Roosevelt, William Howard Taft, and Woodrow Wilson expand the role of the federal government to regulate big business and protect natural resources?',
      R({
        vocabCheck: [
          'Square Deal',
          'Northern Securities Co.',
          'John Muir (preservation) vs. Gifford Pinchot (conservation)',
          'Hetch Hetchy debate',
          'Payne-Aldrich Tariff',
          'Ballinger-Pinchot Affair',
          'Bull Moose Party (1912)',
          'New Freedom',
          'Federal Reserve Act (1913)',
          'Clayton Antitrust Act (1914)'
        ],
        timelineOrder: [
          '1902–1904: Theodore Roosevelt mediates the Anthracite Coal Strike (1902) and wins the Northern Securities Co. antitrust case (1904).',
          '1909–1910: William Howard Taft signs the Payne-Aldrich Tariff and clashes with Progressives in the Ballinger-Pinchot Affair.',
          '1912: Roosevelt launches the Bull Moose Party (1912), splitting the GOP vote and electing Woodrow Wilson.',
          '1913: Congress ratifies the 16th Amendment (income tax) and passes the Underwood Tariff and Federal Reserve Act (1913).',
          '1914–1916: Wilson signs the Clayton Antitrust Act (1914), Federal Trade Commission (FTC), and Keating-Owen Child Labor Act.'
        ],
        visualAnalysis: [
          'Examine the Election of 1912 Chart (hist-g11-u7-1912-election-chart) and the Progressive Presidents Matrix (hist-g11-u7-presidents-matrix): How did the Republican split between Taft and Roosevelt enable Wilson\'s electoral landslide, and how did all three presidents compare on trusts and civil rights?'
        ],
        checkUnderstanding: [
          'How did Theodore Roosevelt\'s Square Deal use the Northern Securities Co. suit and Anthracite Coal Strike (1902) to redefine presidential power?',
          'Contrast John Muir (preservation) vs. Gifford Pinchot (conservation) in the Hetch Hetchy debate, and explain how the Payne-Aldrich Tariff and Ballinger-Pinchot Affair split Taft from Roosevelt.',
          'How did Woodrow Wilson\'s New Freedom differ from Roosevelt\'s New Nationalism in its approach to monopolies, tariffs, and monetary policy & central banking?',
          'Why did Wilson\'s Clayton Antitrust Act (1914) and Keating-Owen Child Labor Act expand federal protections—while Wilson simultaneously excluded Black Americans from federal progress?'
        ],
        discussion: [
          'In the Hetch Hetchy debate, was Gifford Pinchot\'s utilitarian conservation ("greatest good for the greatest number") or John Muir\'s preservation of untouched wilderness the wiser environmental ethic?',
          'Why did Progressive presidents expand federal power dramatically over banks and trusts while failing to challenge Jim Crow segregation?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast Theodore Roosevelt\'s Square Deal (and New Nationalism) with Woodrow Wilson\'s New Freedom across corporate regulation, banking/tariffs, and civil rights.'
      }),
      [
        S(
          'Theodore Roosevelt, Conservation & Taft',
          [
            'Under his Square Deal, Theodore Roosevelt acted as a selective "trust-buster" against the Northern Securities Co. and intervened as a neutral mediator in the 1902 Anthracite Coal Strike.',
            'Environmental policy sparked a lasting split between John Muir (preservation) vs. Gifford Pinchot (conservation): Muir fought to save Yosemite\'s valley in the Hetch Hetchy debate, while Roosevelt and Pinchot favored managed use alongside an expanded National Park System.',
            'Although William Howard Taft filed more antitrust suits than Roosevelt, signing the high Payne-Aldrich Tariff and firing Pinchot during the Ballinger-Pinchot Affair alienated Progressives—leading Roosevelt to bolt in 1912 and form the Bull Moose Party (1912).',
            'That Republican split handed the presidency to Democrat Woodrow Wilson in 1912 while demonstrating how deeply Progressivism had reshaped both major parties.'
          ],
          [
            ['Theodore Roosevelt', 'Progressive Republican president (1901–1909) who expanded executive leadership at home and abroad.'],
            ['Square Deal', 'Roosevelt\'s program balancing corporate regulation, consumer protection, and labor mediation.'],
            ['"trust-buster"', 'Popular label for presidents who enforced the Sherman Antitrust Act against monopolies.'],
            ['Northern Securities Co.', 'J.P. Morgan-backed railroad monopoly dissolved by the Supreme Court in 1904.'],
            ['Anthracite Coal Strike (1902)', 'Walkout settled after Roosevelt threatened federal mine takeover to force arbitration.'],
            ['conservation', 'Managed, sustainable use of public forests, rivers, and minerals.'],
            ['National Park System', 'Federal network of protected parks and monuments expanded sharply under Roosevelt and Wilson.'],
            ['William Howard Taft', '27th President (1909–1913) whose legalistic style and conservative allies alienated Progressive Republicans.'],
            ['John Muir (preservation)', 'Sierra Club founder who argued wilderness should be preserved untouched for its spiritual and ecological value.'],
            ['Gifford Pinchot (conservation)', 'First U.S. Forest Service chief who advocated scientific, utilitarian management of natural resources.'],
            ['Hetch Hetchy debate', 'Landmark 1908–1913 clash over damming a Yosemite valley for San Francisco water, pitting preservationists against conservationists.'],
            ['Payne-Aldrich Tariff', '1909 tariff bill signed by Taft that failed to lower rates as Progressives demanded.'],
            ['Ballinger-Pinchot Affair', '1909–1910 scandal in which Taft fired Forest Chief Pinchot after Pinchot accused Interior Secretary Ballinger of favoring private coal syndicates.'],
            ['Bull Moose Party (1912)', 'Nickname for Roosevelt\'s Progressive Party in 1912 after he declared himself "fit as a bull moose."']
          ],
          ['hist-g11-u7-1912-election-chart', 'hist-g11-u7-presidents-matrix'],
          [
            P(
              'John Muir\'s Plea for Hetch Hetchy Preservation vs. Gifford Pinchot\'s Conservation Defense',
              'Nature Essay & Congressional Testimony',
              'Contrast Muir\'s condemnation of "temple destroyers" flooding a scenic valley with Pinchot\'s utilitarian defense of clean municipal water for San Francisco.'
            )
          ]
        ),
        S(
          'Woodrow Wilson\'s New Freedom',
          [
            'In the debate of New Nationalism vs. New Freedom, Woodrow Wilson rejected Roosevelt\'s plan to regulate giant trusts and instead promised New Freedom to restore competition through lower tariffs, banking reform, and stronger antitrust laws.',
            'Wilson signed the Underwood Tariff (paired with the 16th Amendment (income tax)) and reformed monetary policy & central banking through the Federal Reserve Act (1913).',
            'He then enacted the Clayton Antitrust Act (1914), the Federal Trade Commission (FTC), and the Keating-Owen Child Labor Act—yet on civil rights, Wilson\'s administration excluded Black Americans by segregating federal departments and screening The Birth of a Nation at the White House.',
            'Together, Wilson\'s banking, tariff, and antitrust laws created the permanent federal regulatory framework that still anchors the U.S. economy.'
          ],
          [
            ['Woodrow Wilson', 'Democratic Progressive president (1913–1921) who passed sweeping tariff, banking, and antitrust reforms.'],
            ['New Freedom', 'Wilson\'s 1912 platform attacking the "triple wall of privilege": tariffs, banks, and trusts.'],
            ['16th Amendment (income tax)', '1913 amendment authorizing a graduated federal income tax.'],
            ['Federal Reserve Act (1913)', '1913 law creating twelve regional Federal Reserve banks and a central board to manage money supply and credit.'],
            ['Clayton Antitrust Act (1914)', 'Statute strengthening antitrust enforcement while shielding labor unions and strikes from Sherman Act injunctions.'],
            ['Federal Trade Commission (FTC)', 'Regulatory commission empowered to investigate corporate practices and issue cease-and-desist orders.'],
            ['Underwood Tariff', '1913 law enacting the first substantial tariff reduction since the Civil War.'],
            ['Keating-Owen Child Labor Act', '1916 federal law barring goods made by young children from interstate commerce (later struck down in 1918).'],
            ['monetary policy & central banking', 'Management of interest rates, bank reserves, and currency stability by the Federal Reserve System.'],
            ['New Nationalism vs. New Freedom', '1912 ideological clash between Roosevelt\'s acceptance of regulated big business and Wilson\'s call to break up monopolies.']
          ],
          [],
          [
            P(
              'Theodore Roosevelt\'s *New Nationalism* (1910) vs. Woodrow Wilson\'s *New Freedom* (1912)',
              'Campaign Speeches',
              'Contrast Roosevelt\'s call for a strong federal regulatory state protecting social welfare with Wilson\'s warning that regulated monopoly would capture government itself.'
            )
          ]
        )
      ]
    ),
    C(
      'U.S. Imperialism & Global Expansion (1890 – 1920)',
      'Why did the United States abandon isolationism to acquire overseas territories—and how did Americans and colonized peoples debate imperialism?',
      R({
        vocabCheck: [
          'Alfred Thayer Mahan (sea power)',
          'yellow journalism',
          'Hawaii annexation (1898)',
          'Teller vs. Platt Amendments',
          'Philippine–American War (1899–1902)',
          'Anti-Imperialist League',
          'Open Door Policy (China)',
          'Panama Canal',
          'Roosevelt Corollary',
          'Dollar Diplomacy (Taft)'
        ],
        timelineOrder: [
          '1898: Yellow journalism and the USS Maine (1898) spark the Spanish–American War; Hawaii annexation (1898) follows.',
          '1899–1902: Emilio Aguinaldo leads resistance in the Philippine–American War (1899–1902); John Hay issues the Open Door Policy (China).',
          '1903–1904: The Hay–Bunau-Varilla Treaty clears the Panama Canal; Roosevelt issues the Roosevelt Corollary (1904).',
          '1907–1909: The Gentlemen\'s Agreement (1907) and Great White Fleet cruise project U.S. Pacific power.',
          '1914–1917: Panama Canal opens (1914); Wilson\'s Moral Diplomacy leads to U.S. intervention during the Mexican Revolution.'
        ],
        visualAnalysis: [
          'Examine the U.S. Imperialism Map (hist-g11-u7-imperialism-map) and the Big Stick Cartoon "The World\'s Constable" (hist-g11-u7-big-stick-cartoon): How did naval coaling stations, the Panama Canal, and the Roosevelt Corollary link economic trade with military policing across two oceans?'
        ],
        checkUnderstanding: [
          'How did Alfred Thayer Mahan (sea power), yellow journalism, and the overthrow of Queen Liliʻuokalani propel Hawaii annexation (1898) and the Spanish–American War?',
          'How did the Teller vs. Platt Amendments shape Cuban independence, and why did Emilio Aguinaldo fight the Philippine–American War (1899–1902)?',
          'What arguments united and divided the Anti-Imperialist League—and why is it important to note that both imperialists and some anti-imperialists used racial theories alongside economic and strategic arguments?',
          'Compare Big Stick Diplomacy, Dollar Diplomacy (Taft), and Moral Diplomacy (Wilson) in the Caribbean, Latin America, and China.'
        ],
        discussion: [
          'Did the United States acquire an overseas empire in 1898 primarily for commercial markets and naval security (Mahan), or out of missionary and racial paternalism?',
          'Evaluate the Roosevelt Corollary and U.S. interventions from Cuba to the Mexican Revolution: Did U.S. policing stabilize the Western Hemisphere or undermine Latin American democracy?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the pro-imperialist arguments of Alfred Thayer Mahan and Albert Beveridge with the anti-imperialist arguments of the Anti-Imperialist League and Queen Liliʻuokalani, noting both strategic/economic claims and racial assumptions.'
      }),
      [
        S(
          'The Spanish–American War & Overseas Empire',
          [
            'Guided by Alfred Thayer Mahan (sea power) and commercial hunger for Asian markets, expansionists backed the overthrow of Queen Liliʻuokalani and achieved Hawaii annexation (1898).',
            'Sensationalist yellow journalism and the sinking of the USS Maine (1898) triggered the Spanish–American War, where the Rough Riders and Black troops won swift victories in Cuba and the Pacific.',
            'While the Teller vs. Platt Amendments promised Cuba nominal independence yet kept U.S. intervention rights and Guantánamo Bay, Spain ceded Puerto Rico, Guam, and the Philippines—sparking Emilio Aguinaldo\'s fierce Philippine–American War (1899–1902).',
            'At home, the Anti-Imperialist League challenged colonial rule; notably, both imperialists and some anti-imperialists used racial theories alongside economic, strategic, and self-determination arguments.'
          ],
          [
            ['imperialism', 'Extending national authority over foreign lands through annexation, protectorates, or economic dominance.'],
            ['yellow journalism', 'Lurid, sensationalized newspaper reporting by Hearst and Pulitzer that inflamed public support for war in 1898.'],
            ['USS Maine (1898)', 'U.S. warship whose explosion in Havana Harbor became the immediate catalyst for war with Spain.'],
            ['Spanish–American War', '1898 war that ended Spanish colonial rule in the Americas and made the U.S. an overseas imperial power.'],
            ['Rough Riders', 'Volunteer cavalry unit led by Theodore Roosevelt at San Juan Hill.'],
            ['Puerto Rico', 'Former Spanish colony ceded to the U.S. in 1898 as an unincorporated territory.'],
            ['Guam', 'Strategic Pacific island ceded by Spain to the U.S. in 1898.'],
            ['Philippines', 'Pacific archipelago bought from Spain for $20 million in 1898, triggering a brutal counterinsurgency war.'],
            ['Hawaii annexation (1898)', '1898 joint-resolution annexation of Hawaii after American planters overthrew its monarchy in 1893.'],
            ['Queen Liliʻuokalani', 'Hawaiian monarch overthrown in 1893 who protested U.S. annexation and defended Native Hawaiian sovereignty.'],
            ['Alfred Thayer Mahan (sea power)', 'Naval strategist whose 1890 book argued great nations require a modern battleship fleet, coaling stations, and an isthmian canal.'],
            ['Teller vs. Platt Amendments', '1898 Teller pledge promising not to annex Cuba versus the 1901 Platt Amendment allowing U.S. military intervention and naval bases in Cuba.'],
            ['Philippine–American War (1899–1902)', 'Brutal three-year conflict in which U.S. forces suppressed Filipino independence fighters, costing hundreds of thousands of Filipino lives.'],
            ['Emilio Aguinaldo', 'Filipino nationalist leader who declared Philippine independence in 1898 and led guerrilla resistance against U.S. rule.'],
            ['Anti-Imperialist League', 'Coalition of Mark Twain, Andrew Carnegie, Jane Addams, and Samuel Gompers opposing annexation of the Philippines.']
          ],
          ['hist-g11-u7-imperialism-map'],
          [
            P(
              'Senator Albert Beveridge\'s Pro-Imperialist Speech (1900) vs. Anti-Imperialist League & Queen Liliʻuokalani',
              'Senate Oration, Platform & Protest',
              'Contrast Beveridge\'s celebration of Pacific trade and imperial destiny with the Anti-Imperialist League\'s warning against ruling subject peoples without consent and Queen Liliʻuokalani\'s appeal for Hawaiian sovereignty.'
            )
          ]
        ),
        S(
          'Latin America, China & Big Stick Diplomacy',
          [
            'In Asia, the Open Door Policy (China) sought equal trade access as U.S. troops helped crush the Boxer Rebellion, while Roosevelt negotiated the Gentlemen\'s Agreement (1907) with Japan and sent the Great White Fleet around the globe.',
            'After securing Panama\'s secession and the Hay–Bunau-Varilla Treaty to build the Panama Canal, Roosevelt issued the Roosevelt Corollary (1904), deploying Big Stick Diplomacy to police Caribbean debts.',
            'Taft\'s Dollar Diplomacy (Taft) used Wall Street loans to tie Latin American nations to U.S. banks, and Wilson\'s Moral Diplomacy still ordered military occupations—most notably during the Mexican Revolution (U.S. intervention / Pancho Villa).',
            'Across all three administrations, U.S. strategic and commercial priorities repeatedly overrode Latin American and Asian sovereignty.'
          ],
          [
            ['Open Door Policy (China)', '1899 U.S. policy urging rival powers to keep Chinese ports open to equal international trade.'],
            ['Boxer Rebellion', '1900 Chinese anti-foreign uprising suppressed by an eight-nation coalition including U.S. troops.'],
            ['Panama Canal', '50-mile strategic canal opened in 1914 after U.S.-backed Panamanian independence from Colombia.'],
            ['Roosevelt Corollary', '1904 assertion that the U.S. could intervene in Latin American nations to prevent European interference.'],
            ['Big Stick Diplomacy', 'Roosevelt\'s approach combining quiet diplomacy with credible naval and military power.'],
            ['Dollar Diplomacy (Taft)', 'Taft\'s strategy of using U.S. loans and investments to secure influence in Latin America and East Asia.'],
            ['Moral Diplomacy (Wilson)', 'Wilson\'s pledge to favor democratic governments abroad while still intervening militarily in Haiti, the Dominican Republic, and Mexico.'],
            ['Hay–Bunau-Varilla Treaty', '1903 agreement granting the United States permanent control over the ten-mile-wide Panama Canal Zone.'],
            ['Gentlemen\'s Agreement (1907)', 'Informal U.S.–Japan pact limiting Japanese labor migration in exchange for ending San Francisco school segregation.'],
            ['Great White Fleet', 'Sixteen white-hulled U.S. battleships sent on a 1907–1909 world tour to showcase American naval power.'],
            ['Mexican Revolution (U.S. intervention / Pancho Villa)', 'Wilson\'s 1914 occupation of Veracruz and 1916 Punitive Expedition chasing rebel Pancho Villa across northern Mexico.']
          ],
          ['hist-g11-u7-big-stick-cartoon'],
          [
            P(
              'The Roosevelt Corollary (1904) vs. Latin American Sovereignty Critique',
              'Presidential Message & Diplomatic Critique',
              'Contrast Roosevelt\'s claim that U.S. policing protects the hemisphere from European empires with Latin American objections to U.S. unilateralism and debt-diplomacy.'
            )
          ]
        )
      ]
    )
  ]
};
