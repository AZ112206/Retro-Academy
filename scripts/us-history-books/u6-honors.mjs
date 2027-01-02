// u6-honors.mjs — Grade 11 U.S. History [Honors], Unit 6
// Unit 6: The Gilded Age & Industrial America (1865 – 1900)
// 3 chapters (Ch. 16–18), 6 sections. Causation, balanced industrial/social analysis, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: The Gilded Age & Industrial America',
  summary:
    'An investigation of the Gilded Age from 1865 to 1900: how vertical and horizontal integration, Social Darwinism, and laissez-faire built corporate monopolies alongside violent labor strikes; how "New" immigration, urban tenements, settlement houses, railroads, and the Dawes Act reshaped cities and displaced Indigenous nations; and how Tammany Hall patronage, early federal regulation, and the Populist revolt culminated in the Election of 1896.',
  chapters: [
    C(
      'Industrial Capitalism & Labor Conflict (1865 – 1900)',
      'How did big business leaders build national monopolies during the Second Industrial Revolution, and why did industrial workers organize unions and strike?',
      R({
        vocabCheck: [
          'vertical & horizontal integration',
          'laissez-faire',
          'Social Darwinism',
          'Gospel of Wealth',
          'Knights of Labor',
          'American Federation of Labor (AFL)',
          'Haymarket Affair (1886)',
          'Homestead Strike (1892)',
          'Pullman Strike (1894)',
          'injunctions'
        ],
        timelineOrder: [
          '1869: The transcontinental railroad is completed and the Knights of Labor form to organize skilled and unskilled workers.',
          '1877: Wage cuts spark the Great Railroad Strike (1877), crushed by federal troops.',
          '1886: The Haymarket Affair (1886) weakens the Knights of Labor as Samuel Gompers founds the American Federation of Labor (AFL).',
          '1892: Striking steelworkers clash with Pinkertons in the Homestead Strike (1892) at Carnegie Steel.',
          '1894: Eugene V. Debs leads the Pullman Strike (1894), broken by federal troops and court injunctions.'
        ],
        visualAnalysis: [
          'Examine Joseph Keppler\'s cartoon "The Bosses of the Senate" (hist-g11-u6-monopoly-cartoon) and the Labor Unions & Strikes Matrix (hist-g11-u6-union-strikes-matrix): How do both visuals illustrate the imbalance of political and legal power between corporate trusts and industrial workers?'
        ],
        checkUnderstanding: [
          'How did vertical & horizontal integration help Andrew Carnegie and John D. Rockefeller dominate steel and oil?',
          'How did Social Darwinism and the Gospel of Wealth both justify—yet differ on—extreme Gilded Age inequality?',
          'Why did the Knights of Labor decline after the Haymarket Affair (1886) while the AFL survived?',
          'How did company towns, scabs/strikebreakers, and federal injunctions defeat the Homestead Strike (1892) and Pullman Strike (1894)?'
        ],
        discussion: [
          'Were Andrew Carnegie and John D. Rockefeller better understood as "robber barons" who suppressed wages and competition, or "captains of industry" who created modern scale and philanthropy?',
          'Why did federal courts and presidents repeatedly intervene on the side of employers during Gilded Age strikes?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the Knights of Labor and the American Federation of Labor (AFL) in membership, goals, and tactics, explaining why the AFL proved more durable after 1886.'
      }),
      [
        S(
          'Big Business, Monopolies & Laissez-Faire',
          [
            'During the Second Industrial Revolution, the Bessemer process, Thomas Edison\'s electrical systems, Cornelius Vanderbilt\'s rail consolidations, and the transcontinental railroad knitted together a national market.',
            'Andrew Carnegie mastered vertical integration in steel while John D. Rockefeller used horizontal integration and trusts in oil, and banker J.P. Morgan financed mega-mergers to build monopoly power.',
            'Defenders invoked laissez-faire and Social Darwinism to oppose regulation, while Carnegie\'s Gospel of Wealth urged millionaires to fund public libraries and universities—fueling debate over robber barons vs. captains of industry.',
            'Critics warned that unchecked corporate trusts drove down small-business competition, inflated railroad shipping rates for farmers, and exerted outsized lobbying power over the U.S. Senate.'
          ],
          [
            ['Second Industrial Revolution', 'Post-Civil War transformation driven by steel, petroleum, electricity, and national rail networks.'],
            ['Bessemer process', 'Industrial steelmaking technique that cut costs and enabled skyscrapers, bridges, and heavy rails.'],
            ['Thomas Edison', 'Inventor whose Menlo Park research lab pioneered commercial electric lighting and power distribution.'],
            ['transcontinental railroad', '1869 rail link spanning North America, subsidized by federal land grants and loans.'],
            ['Andrew Carnegie', 'Steel tycoon who integrated mines, railroads, and mills before selling Carnegie Steel in 1901.'],
            ['John D. Rockefeller', 'Founder of Standard Oil who consolidated refining and pipelines into a dominant trust.'],
            ['monopoly', 'Market control by a single firm or trust strong enough to set prices and block rivals.'],
            ['trusts', 'Corporate structures placing stock of competing firms under a single board of trustees.'],
            ['robber barons vs. captains of industry', 'Historians\' debate over whether Gilded Age magnates were ruthless monopolists or visionary economic builders.'],
            ['vertical & horizontal integration', 'Carnegie\'s control of every production stage from ore to shipping (vertical) versus Rockefeller\'s buyout of competing refineries (horizontal).'],
            ['J.P. Morgan', 'Dominant Wall Street investment banker who reorganized railroads and assembled U.S. Steel.'],
            ['laissez-faire', 'Economic doctrine opposing government regulation of business in favor of free-market competition.'],
            ['Social Darwinism', 'Ideology applying Charles Darwin\'s "survival of the fittest" to human society to justify corporate wealth and oppose aid to the poor.'],
            ['Gospel of Wealth', 'Carnegie\'s 1889 essay arguing the rich hold surplus wealth as trustees obligated to fund public institutions rather than direct charity.'],
            ['Cornelius Vanderbilt', 'Railroad and steamship magnate who consolidated trunk lines connecting New York to Chicago.']
          ],
          ['hist-g11-u6-monopoly-cartoon'],
          [
            P(
              'Andrew Carnegie, "The Gospel of Wealth" (1889) vs. Henry George, *Progress and Poverty* & "The Bosses of the Senate"',
              'Essay, Economic Critique & Cartoon',
              'Carnegie defends concentrated wealth as a motor of progress and philanthropy, while Henry George asks why poverty deepens beside industrial plenty and Keppler\'s cartoon indicts Senate corruption.'
            )
          ]
        ),
        S(
          'Industrial Labor, Unions & Major Strikes',
          [
            'Factory expansion brought 12-hour shifts, hazardous sweatshops, child labor, and isolated company towns where workers paid rent and bought groceries from employer-owned stores.',
            'Workers built labor unions: the Knights of Labor organized across skill, race, and gender until the 1886 Haymarket Affair, after which Samuel Gompers\'s American Federation of Labor (AFL) focused on skilled craft workers.',
            'From the Great Railroad Strike (1877) through the 1892 Homestead Strike (against Pinkertons and scabs/strikebreakers) and Eugene V. Debs\'s 1894 Pullman Strike, employers used state militias, federal troops, and court injunctions to break walkouts.',
            'Repeated defeats showed that while industrialization multiplied national output, industrial workers lacked federal collective-bargaining protections and faced unified resistance from corporations and the courts.'
          ],
          [
            ['child labor', 'Widespread employment of minors in mills, mines, and glassworks at low wages.'],
            ['sweatshops', 'Overcrowded, unsafe garment and manufacturing shops paying piece-rate wages.'],
            ['labor unions', 'Worker associations formed to negotiate pay, hours, and safety through collective bargaining.'],
            ['Knights of Labor', 'Broad industrial union founded in 1869 seeking an eight-hour day, worker cooperatives, and an end to child labor.'],
            ['American Federation of Labor (AFL)', 'Craft-union federation founded in 1886 prioritizing higher wages, shorter hours, and union recognition.'],
            ['Samuel Gompers', 'Longtime AFL president who championed pragmatic "bread-and-butter" bargaining over radical politics.'],
            ['Great Railroad Strike (1877)', 'First nationwide industrial strike, suppressed by state militias and federal troops.'],
            ['Haymarket Affair (1886)', 'Bombing at a Chicago labor rally that killed police and triggered anti-union repression.'],
            ['Homestead Strike (1892)', 'Bloody lockout and gun battle between Carnegie Steel workers and hired Pinkerton guards in Pennsylvania.'],
            ['Pullman Strike (1894)', 'Nationwide railway boycott led by the American Railway Union that halted trains until broken by federal troops.'],
            ['Eugene V. Debs', 'Railway union leader jailed during the Pullman Strike who later became a prominent Socialist presidential candidate.'],
            ['company towns', 'Employer-owned towns like Pullman, Illinois, where the corporation controlled housing, stores, and rents.'],
            ['injunctions', 'Court orders forbidding strikes or boycotts, enforced by federal marshals and troops.'],
            ['scabs/strikebreakers', 'Replacement workers hired by employers during strikes to keep plants running and undermine unions.']
          ],
          ['hist-g11-u6-union-strikes-matrix'],
          [
            P(
              'Factory Owner Defense of Free-Market Wages vs. Pullman Striker Testimony (1894)',
              'Employer Statement & Striker Testimony',
              'Contrast management\'s insistence on cutting wages during a depression with Pullman workers\' testimony that company-town rents remained fixed even as pay fell.'
            )
          ]
        )
      ]
    ),
    C(
      'Immigration, Urbanization & the Closing Frontier (1865 – 1900)',
      'How did mass immigration and westward expansion reshape American cities, regional identities, and the lives of Indigenous peoples?',
      R({
        vocabCheck: [
          '"Old" vs. "New" Immigrants',
          'nativism',
          'Chinese Exclusion Act (1882)',
          'settlement houses',
          'Jacob Riis (How the Other Half Lives)',
          'Social Gospel',
          'Dawes Act (1887)',
          'bison destruction',
          'Ghost Dance',
          'boarding schools (Carlisle)'
        ],
        timelineOrder: [
          '1862: The Homestead Act (1862) opens 160-acre western tracts to settlers as rail lines push onto the Great Plains.',
          '1876–1877: Lakota and Cheyenne forces win the Battle of Little Bighorn (1876), while Chief Joseph (Nez Perce) leads a 1,100-mile retreat in 1877.',
          '1882: Rising nativism produces the Chinese Exclusion Act (1882), barring Chinese laborers.',
          '1887–1890: Congress passes the Dawes Act (1887), Jane Addams opens Hull House (1889), and Jacob Riis exposes tenements in 1890.',
          '1890: The Wounded Knee Massacre (1890) ends armed Ghost Dance resistance on the Plains.'
        ],
        visualAnalysis: [
          'Examine the "Old" vs. "New" Immigration chart (hist-g11-u6-immigration-chart) and the American West map (hist-g11-u6-west-reservations-map): How did the geographic origin shift in immigration parallel the closing of the western frontier and expansion of the reservation system?'
        ],
        checkUnderstanding: [
          'Why did "New" immigrants from Southern and Eastern Europe and Asia face intense nativism and laws like the Chinese Exclusion Act (1882)?',
          'How did settlement houses like Hull House, Jacob Riis\'s photojournalism, and the Social Gospel respond to tenement poverty alongside a growing middle-class consumer culture?',
          'How did bison destruction, railroads, and the Dawes Act (1887) undermine Indigenous sovereignty on the Great Plains?',
          'What role did boarding schools (Carlisle) and the Ghost Dance play in assimilation pressure and Indigenous cultural resistance?'
        ],
        discussion: [
          'How did middle-class consumer culture and urban reform movements like the Social Gospel coexist with extreme tenement poverty in Gilded Age cities?',
          'Evaluate the Dawes Act (1887) and Carlisle boarding schools: Why did many white reformers view forced assimilation as "humanitarian," and what was its actual impact on Native nations?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the experiences of "New" immigrants in urban ethnic enclaves with those of Plains Indigenous nations under the reservation system and Dawes Act, analyzing how federal policy and cultural assimilation operated in both settings.'
      }),
      [
        S(
          'New Immigrants, Tenements & Reform',
          [
            'Immigration surged and shifted in the transition of "Old" vs. "New" Immigrants: millions arrived at Ellis Island from Italy, Poland, and Russia, while Asian immigrants entered Angel Island into urban and western ethnic enclaves.',
            'Rising nativism targeted Catholic, Jewish, and Asian newcomers, culminating in the Chinese Exclusion Act (1882).',
            'Even as department stores and streetcars nurtured a new middle-class consumer culture, Jacob Riis (How the Other Half Lives) exposed grim tenements—inspiring Jane Addams\'s Hull House, urban settlement houses, and the Social Gospel movement.',
            'Immigrant mutual aid societies, religious congregations, and neighborhood networks helped families survive factory layoffs and discrimination while reshaping American urban politics and culture.'
          ],
          [
            ['"Old" vs. "New" Immigrants', 'Shift from Northern/Western European arrivals before 1880 to Southern/Eastern European and Asian immigrants after 1880.'],
            ['Ellis Island', 'New York Harbor immigration station opened in 1892 that inspected millions of European newcomers.'],
            ['Angel Island', 'San Francisco Bay station where Asian immigrants—especially Chinese—faced lengthy detentions and questioning.'],
            ['tenements', 'Densely packed, poorly ventilated urban apartment buildings housing working-class families.'],
            ['ethnic enclaves', 'Urban neighborhoods where immigrants sustained familiar churches, newspapers, and mutual aid networks.'],
            ['Jane Addams', 'Co-founder of Hull House and pioneer of American social work and urban reform.'],
            ['Hull House', 'Chicago settlement house offering childcare, education, healthcare, and labor advocacy.'],
            ['Chinese Exclusion Act (1882)', 'First federal law banning immigration by a specific nationality and denying naturalization to Chinese residents.'],
            ['nativism', 'Political and social hostility favoring native-born Protestant Americans over immigrants.'],
            ['settlement houses', 'Community centers in poor urban districts staffed by middle-class reformers living among immigrant neighbors.'],
            ['Jacob Riis (How the Other Half Lives)', '1890 flash-photography exposé revealing cramped, hazardous New York City tenements.'],
            ['Social Gospel', 'Protestant reform movement applying Christian ethics to fight poverty, child labor, and urban slums.'],
            ['middle-class consumer culture', 'Late-19th-century rise of department stores, mail-order catalogs, and leisure spending among salaried urban families.']
          ],
          ['hist-g11-u6-immigration-chart'],
          [
            P(
              'Jacob Riis, *How the Other Half Lives* (1890) & Chinese American Protest Against Exclusion (1882)',
              'Photojournalism Exposé & Community Protest',
              'Riis pairs stark tenement photographs with calls for housing codes, while Chinese American petitioners challenge Congress\'s violation of the Burlingame Treaty.'
            )
          ]
        ),
        S(
          'The American West, Railroads & Indigenous Resistance',
          [
            'The Homestead Act (1862) and subsidized railroads drew settlers onto the Great Plains, while commercial hunting caused near-total bison destruction that starved Plains economies.',
            'Native leaders—including Sitting Bull and Crazy Horse at the Battle of Little Bighorn (1876) and Chief Joseph (Nez Perce) during his 1877 retreat—resisted confinement to the reservation system until the 1890 Wounded Knee Massacre crushed the Ghost Dance movement.',
            'Federal policymakers paired the Dawes Act (1887) land allotments with off-reservation boarding schools (Carlisle) aimed at erasing Indigenous languages and cultures.',
            'By 1900, tribal landholdings had shrunk by tens of millions of acres, even as Indigenous communities preserved kinship, languages, and legal claims into the twentieth century.'
          ],
          [
            ['Homestead Act (1862)', 'Law offering 160 acres of public land to settlers who farmed it for five years.'],
            ['Great Plains', 'Semi-arid central grassland transformed by railroads, barbed wire, and commercial agriculture.'],
            ['reservation system', 'Federal policy restricting Native nations to bounded territories under Bureau of Indian Affairs control.'],
            ['Dawes Act (1887)', 'Statute dividing tribal reservations into individual plots and selling "surplus" land to non-Native buyers.'],
            ['Battle of Little Bighorn (1876)', 'Lakota and Cheyenne triumph over Custer\'s 7th Cavalry in Montana.'],
            ['Wounded Knee Massacre (1890)', 'U.S. Army slaughter of over 250 Lakota people at Wounded Knee Creek, South Dakota.'],
            ['Sitting Bull', 'Hunkpapa Lakota spiritual and political leader who united Plains resistance before Little Bighorn.'],
            ['Crazy Horse', 'Oglala Lakota war leader famed for tactical leadership at Little Bighorn.'],
            ['Chief Joseph (Nez Perce)', 'Nez Perce leader who led a 1,100-mile fighting retreat toward Canada in 1877 before surrendering.'],
            ['Ghost Dance', 'Spiritual revival movement across Plains reservations promising the return of ancestors, bison, and Native land.'],
            ['bison destruction', 'Deliberate, commercial slaughter of millions of buffalo by hide hunters and railroads, devastating Plains tribes.'],
            ['boarding schools (Carlisle)', 'Off-reservation schools like Carlisle Indian Industrial School designed to strip Native children of their languages, dress, and cultures.']
          ],
          ['hist-g11-u6-west-reservations-map'],
          [
            P(
              'Dawes Act Supporter Argument (1887) vs. Chief Joseph\'s Resistance & Surrender Speech',
              'Legislative Argument & Indigenous Oration',
              'Compare congressional claims that private property would "civilize" Native families with Chief Joseph\'s plea for equal liberty and homeland.'
            )
          ]
        )
      ]
    ),
    C(
      'Gilded Age Politics & the Populist Revolt (1870 – 1900)',
      'Why did urban political machines thrive while farmers launched the Populist Party to challenge monopolies and currency policy?',
      R({
        vocabCheck: [
          'Tammany Hall',
          'graft & kickbacks',
          'Pendleton Civil Service Act (1883)',
          'Stalwarts vs. Half-Breeds',
          'Mugwumps',
          'Interstate Commerce Act (1887)',
          'Sherman Antitrust Act (1890)',
          'Omaha Platform (1892)',
          'bimetallism',
          'Panic of 1893'
        ],
        timelineOrder: [
          '1871–1873: Thomas Nast exposes Boss Tweed\'s Tammany Hall ring; The Grange pushes state railroad laws.',
          '1883: Following Garfield\'s assassination, Congress passes the Pendleton Civil Service Act (1883).',
          '1887–1890: Congress enacts the Interstate Commerce Act (1887) and Sherman Antitrust Act (1890).',
          '1892–1893: The Populist (People\'s) Party issues the Omaha Platform (1892) just before the Panic of 1893.',
          '1896: William Jennings Bryan delivers his "Cross of Gold" speech, losing the Election of 1896 to William McKinley.'
        ],
        visualAnalysis: [
          'Examine the Election of 1896 Electoral Map (hist-g11-u6-1896-election-map): Why did William McKinley sweep the industrial North and Midwest while William Jennings Bryan carried the agrarian South and Rockies?'
        ],
        checkUnderstanding: [
          'How did urban political machines like Tammany Hall rely on graft & kickbacks while still winning immigrant votes?',
          'How did factions like Stalwarts vs. Half-Breeds and Mugwumps shape the fight over the spoils system (patronage) and the Pendleton Civil Service Act (1883)?',
          'Why did the Panic of 1893 deepen support for bimetallism, the subtreasury plan, and the Populist Omaha Platform (1892)?',
          'Why did Populist proposals like a graduated income tax and direct election of senators later reappear during the Progressive Era?'
        ],
        discussion: [
          'Did Tammany Hall\'s social services for immigrants justify its graft & kickbacks, or did machine corruption weaken urban democracy?',
          'Why did William McKinley\'s gold-standard campaign defeat William Jennings Bryan\'s "Cross of Gold" coalition in 1896?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the reform goals of urban civil-service reformers (Mugwumps and supporters of the Pendleton Civil Service Act) with those of rural Populists in the Omaha Platform (1892), analyzing both groups\' views of government power.'
      }),
      [
        S(
          'Political Machines, Patronage & Early Regulation',
          [
            'Urban political machines like New York\'s Tammany Hall under Boss Tweed traded jobs and emergency relief for immigrant votes while profiting from graft & kickbacks exposed by cartoonist Thomas Nast.',
            'National politics revolved around the Tariff debate and the spoils system (patronage), splitting Republicans into Stalwarts vs. Half-Breeds and prompting reform-minded Mugwumps to back the Pendleton Civil Service Act (1883).',
            'Public pressure over rail monopolies led Congress to pass the Interstate Commerce Act (1887) and the Sherman Antitrust Act (1890), though courts initially blunted both statutes.',
            'Despite intense partisan competition and high voter turnout, neither major party consistently addressed tenement poverty, farm debt, or corporate concentration during the 1870s and 1880s.'
          ],
          [
            ['political machines', 'Party organizations that dominated city halls by trading jobs, welfare, and city contracts for loyal votes.'],
            ['Tammany Hall', 'New York City\'s influential Democratic machine.'],
            ['Boss Tweed', 'Tammany Hall leader whose corrupt ring stole millions from city projects before collapsing in the 1870s.'],
            ['spoils system (patronage)', 'Awarding government jobs to political loyalists rather than by merit.'],
            ['Pendleton Civil Service Act (1883)', 'Law creating a Civil Service Commission and competitive exams for federal jobs.'],
            ['Interstate Commerce Act (1887)', 'Federal law regulating interstate railroads and banning rebates and pools.'],
            ['Sherman Antitrust Act (1890)', 'Federal statute prohibiting trusts and conspiracies in restraint of trade.'],
            ['graft & kickbacks', 'Illegal or corrupt profits gained by steering city contracts to allies in exchange for secret cash payments.'],
            ['Thomas Nast', 'Harper\'s Weekly cartoonist whose illustrations helped topple Boss Tweed.'],
            ['Tariff debate', 'Fierce Gilded Age clash between Republicans favoring high protective tariffs for industry and Democrats seeking lower tariffs for consumers and farmers.'],
            ['Stalwarts vs. Half-Breeds', 'Rival Republican factions divided over whether to defend patronage (Stalwarts) or support mild civil-service reform (Half-Breeds).'],
            ['Mugwumps', 'Reform-minded Republicans who bolted their party in 1884 to protest machine corruption and patronage.']
          ],
          [],
          [
            P(
              'Thomas Nast\'s Boss Tweed Cartoons vs. George Washington Plunkitt\'s Defense of "Honest Graft"',
              'Political Cartoons & Machine Memoir',
              'Contrast Nast\'s moral outrage at Tweed\'s treasury looting with Plunkitt\'s candid distinction between "dishonest graft" and profiting from inside real-estate tips.'
            )
          ]
        ),
        S(
          'Farmers, the Populist Party & the Election of 1896',
          [
            'Falling crop prices and high freight rates drove farmers into The Grange and the Farmers\' Alliance, which proposed a federal subtreasury plan for crop storage and credit before launching the Populist (People\'s) Party.',
            'The Omaha Platform (1892) championed bimetallism (gold standard vs. free silver), a graduated income tax, and direct election of senators, gaining urgency during the severe Panic of 1893.',
            'In 1896, William Jennings Bryan\'s "Cross of Gold" speech united Democrats and Populists behind free silver, but William McKinley won with overwhelming backing from urban-industrial states.',
            'Although the Populist Party faded after 1896, its core proposals—railroad regulation, a graduated income tax, and direct election of senators—became central Progressive Era reforms.'
          ],
          [
            ['The Grange', 'Agrarian organization founded in 1867 that lobbied for state laws capping railroad rates.'],
            ['Farmers\' Alliance', '1880s coalition of regional farm groups demanding cooperative marketing and currency reform.'],
            ['Populist (People\'s) Party', 'Agrarian-labor third party formed in 1892 to challenge corporate monopolies and deflation.'],
            ['Omaha Platform (1892)', 'Populist manifesto demanding free silver, a graduated income tax, direct election of senators, and public railroads.'],
            ['gold standard vs. free silver', 'Debate between backing dollars solely with gold (favoring creditors) or coining silver to expand the money supply (aiding debtors).'],
            ['William Jennings Bryan', '1896 Democratic and Populist nominee whose "Cross of Gold" speech championed rural America.'],
            ['"Cross of Gold" speech', 'Bryan\'s 1896 address condemning the gold standard as a burden on farmers and laborers.'],
            ['William McKinley', '1896 Republican victor backed by Eastern industry, banks, and urban voters.'],
            ['bimetallism', 'Monetary policy backing currency with both gold and silver to increase money supply and raise crop prices.'],
            ['Panic of 1893', 'Severe four-year depression triggered by railroad bankruptcies that caused massive unemployment and farm foreclosures.'],
            ['graduated income tax', 'Tax system in which higher-income earners pay a larger percentage of their income.'],
            ['direct election of senators', 'Reform—later enacted in the 17th Amendment—allowing voters rather than state legislatures to choose U.S. senators.'],
            ['subtreasury plan', 'Farmers\' Alliance proposal for federal warehouses to store crops and issue low-interest loans until prices rose.']
          ],
          ['hist-g11-u6-1896-election-map'],
          [
            P(
              'William Jennings Bryan\'s "Cross of Gold" Speech (1896) vs. William McKinley\'s Sound-Money Campaign',
              'Convention Oration & Campaign Speech',
              'Contrast Bryan\'s defense of agrarian producers against Eastern finance with McKinley\'s promise that the gold standard and tariffs would restore factory jobs.'
            )
          ]
        )
      ]
    )
  ]
};
