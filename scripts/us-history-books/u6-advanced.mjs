// u6-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 6
// Unit 6: The Gilded Age & Industrial America (1865 – 1900)
// 3 chapters (Ch. 16–18), 6 sections. Structural, legal, and historiographical depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: The Gilded Age & Industrial America',
  summary:
    'An analytical study of the Gilded Age from 1865 to 1900: how vertical and horizontal integration, holding companies, interlocking directorates, and laissez-faire ideology built corporate empires alongside strikes from 1877 to Pullman; how "New" immigration, nativism, settlement houses, transcontinental railroads, and the Dawes Act reshaped cities and dispossessed Indigenous nations; and how machine politics, limited early regulation (Wabash, E.C. Knight), and the Populist revolt culminated in the 1896 electoral realignment.',
  chapters: [
    C(
      'Industrial Capitalism & Labor Conflict (1865 – 1900)',
      'How did big business leaders build national monopolies during the Second Industrial Revolution, and why did industrial workers organize unions and strike?',
      R({
        vocabCheck: [
          'vertical & horizontal integration',
          'holding companies & interlocking directorates',
          'high tariffs & land grants',
          'Social Darwinism vs. Gospel of Wealth',
          'National Labor Union & Knights of Labor (Terence Powderly)',
          'craft vs. industrial unionism (AFL vs. ARU)',
          'Great Railroad Strike (1877) & Haymarket Affair (1886)',
          'Homestead Strike (1892) & Pullman Strike (1894)',
          'injunctions & federal intervention for employers',
          'robber barons vs. captains of industry'
        ],
        timelineOrder: [
          '1869: The transcontinental railroad links national markets; the Knights of Labor form.',
          '1877: Wage cuts trigger the Great Railroad Strike (1877), broken by federal troops.',
          '1886: The Haymarket Affair (1886) weakens the Knights of Labor as Samuel Gompers launches the American Federation of Labor (AFL).',
          '1892: Striking steelworkers clash with Pinkertons in the Homestead Strike (1892).',
          '1894: Eugene V. Debs\'s Pullman Strike (1894) is crushed by federal troops and court injunctions.',
          '1901: J.P. Morgan\'s corporate consolidation forms U.S. Steel through holding companies and interlocking directorates (causal chain: technological scale → corporate concentration → labor militancy & state-backed suppression).'
        ],
        visualAnalysis: [
          'Examine Joseph Keppler\'s cartoon "The Bosses of the Senate" (hist-g11-u6-monopoly-cartoon): How does Keppler use scale, spatial hierarchy, and the "People\'s Entrance" to argue that corporate trusts subverted republican governance?',
          'Analyze the Labor Unions & Strikes Matrix (hist-g11-u6-union-strikes-matrix): Contrast the structural model of the Knights of Labor with the AFL\'s craft unionism, and identify the recurring role of federal troops and injunctions across all four strikes.'
        ],
        sourceAnalysis: [
          'Compare Andrew Carnegie\'s "Gospel of Wealth" (1889) with Henry George\'s Progress and Poverty and Keppler\'s "The Bosses of the Senate": How does Carnegie reconcile extreme inequality with democracy, while George and Keppler argue concentrated monopoly undermines both?',
          'Compare a factory owner\'s defense of free-market wages with 1894 Pullman striker testimony: How do both sources reveal competing definitions of "liberty of contract" in company towns?'
        ],
        checkUnderstanding: [
          'How did holding companies, interlocking directorates, high tariffs & land grants, and corporate consolidation enable monopolies despite laissez-faire rhetoric?',
          'Why did craft vs. industrial unionism divide the National Labor Union, Terence Powderly\'s Knights of Labor, Samuel Gompers\'s AFL, and Eugene V. Debs\'s American Railway Union?',
          'How did federal intervention for employers—via troops and Sherman Act injunctions—shape the outcome of the 1877, 1892, and 1894 strikes?',
          'Why do historians debate whether Gilded Age industrialists were robber barons vs. captains of industry?'
        ],
        discussion: [
          'Structured Debate 1 — Laissez-Faire Myth vs. State Subsidy: Given high tariffs & land grants to railroads and federal injunctions against strikes, was Gilded Age capitalism truly laissez-faire?',
          'Structured Debate 2 — Union Strategy: Was Samuel Gompers\'s focus on skilled craft unionism a realistic survival tactic after Haymarket, or did it abandon millions of unskilled, immigrant, and Black workers?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1865 – 1900): Evaluate the extent to which rapid industrialization and westward expansion created both unprecedented economic growth and sharp social and political conflict between 1865 and 1900. Analyze corporate consolidation, labor-capital clashes, urban immigration, Indigenous dispossession, and the Populist challenge.'
      }),
      [
        S(
          'Big Business, Monopolies & Laissez-Faire',
          [
            'Driven by the Bessemer process, Thomas Edison\'s electrical grid, Cornelius Vanderbilt\'s trunk lines, and the transcontinental railroad—heavily subsidized by high tariffs & land grants—the Second Industrial Revolution built an integrated national market.',
            'Andrew Carnegie\'s vertical integration and John D. Rockefeller\'s horizontal integration evolved into trusts, holding companies, and J.P. Morgan\'s interlocking directorates, accelerating corporate consolidation into monopoly power.',
            'Even as defenders invoked laissez-faire, Social Darwinism, and Carnegie\'s Gospel of Wealth, critics saw robber barons vs. captains of industry rigging tariffs and Senate votes.',
            'These structural consolidations dramatically lowered unit costs in steel, kerosene, and rail transport while concentrating unprecedented economic and political leverage in Wall Street and corporate boardrooms.'
          ],
          [
            ['Second Industrial Revolution', 'Post-Civil War surge in steel, oil, electricity, and heavy manufacturing that made the U.S. the top industrial economy.'],
            ['Bessemer process', 'Cheap pneumatic steelmaking process enabling rails, girders, and skyscrapers.'],
            ['Thomas Edison', 'Inventor whose Menlo Park lab commercialized electric lighting and centralized power grids.'],
            ['transcontinental railroad', '1869 rail network uniting Atlantic and Pacific markets with massive federal land subsidies.'],
            ['Andrew Carnegie', 'Steel magnate who pioneered vertical integration and later articulated the Gospel of Wealth.'],
            ['John D. Rockefeller', 'Founder of Standard Oil who used rebates, horizontal buyouts, and trusts to dominate refining.'],
            ['monopoly', 'Single-firm or trust dominance over an industry, curbing competition and pricing power.'],
            ['trusts', 'Legal combinations placing competing corporations\' stock under a unified board of trustees.'],
            ['robber barons vs. captains of industry', 'Historiographical debate contrasting ruthless monopolistic exploitation against productive scale and philanthropy.'],
            ['vertical & horizontal integration', 'Controlling every supply-chain step (Carnegie) versus buying out direct competitors at one stage (Rockefeller).'],
            ['J.P. Morgan', 'Financier who reorganized bankrupt railroads and engineered massive mergers like U.S. Steel.'],
            ['laissez-faire', 'Doctrine opposing state regulation of markets, selectively invoked against labor laws while firms accepted tariffs and subsidies.'],
            ['Social Darwinism', 'Spencerian ideology applying "survival of the fittest" to justify corporate concentration and poverty.'],
            ['Gospel of Wealth', 'Carnegie\'s 1889 essay arguing millionaires must act as philanthropic trustees for libraries, museums, and universities.'],
            ['Cornelius Vanderbilt', 'Shipping and railroad tycoon who consolidated northeastern rail lines.'],
            ['holding companies', 'Corporations chartered (notably in New Jersey) specifically to own controlling stock in multiple subsidiary firms.'],
            ['high tariffs & land grants', 'Federal policies—protective duties on foreign goods and millions of acres granted to railroads—that actively subsidized industrial growth.'],
            ['corporate consolidation', 'Wave of mergers in the 1880s–1900s that concentrated manufacturing, rail, and finance into fewer giant firms.'],
            ['interlocking directorates', 'Practice of placing the same bankers and executives on the boards of nominally competing corporations to coordinate policy.']
          ],
          ['hist-g11-u6-monopoly-cartoon'],
          [
            P(
              'Andrew Carnegie, "The Gospel of Wealth" (1889) vs. Henry George, *Progress and Poverty* & "The Bosses of the Senate"',
              'Essay, Economic Critique & Cartoon',
              'Contrast Carnegie\'s defense of trustee philanthropy with Henry George\'s critique of unearned monopoly wealth and Keppler\'s warning of corporate capture of the Senate.'
            )
          ]
        ),
        S(
          'Industrial Labor, Unions & Major Strikes',
          [
            'Industrialization relied on dangerous sweatshops, child labor, and employer-controlled company towns, prompting workers to organize from the National Labor Union to Terence Powderly\'s inclusive Knights of Labor.',
            'Following the 1886 Haymarket Affair, the debate over craft vs. industrial unionism sharpened: Samuel Gompers\'s American Federation of Labor (AFL) organized skilled trades, while Eugene V. Debs built industrial railway solidarity.',
            'Across the Great Railroad Strike (1877), Homestead Strike (1892), and Pullman Strike (1894), scabs/strikebreakers, court injunctions, and federal intervention for employers repeatedly defeated labor.',
            'The asymmetry between corporate legal protections under the 14th Amendment and court injunctions against strikes left organized labor largely excluded from federal protection until the New Deal.'
          ],
          [
            ['child labor', 'Widespread industrial employment of children in mines, mills, and sweatshops.'],
            ['sweatshops', 'Crowded, poorly ventilated workshops paying subsistence piece-rate wages.'],
            ['labor unions', 'Collective worker organizations bargaining over wages, hours, and safety.'],
            ['Knights of Labor', 'Inclusive industrial union (1869) uniting skilled and unskilled workers, women, and Black laborers.'],
            ['American Federation of Labor (AFL)', 'Craft-union federation (1886) focusing on skilled workers and collective bargaining.'],
            ['Samuel Gompers', 'AFL president advocating pragmatic wage-and-hour gains over broad political transformation.'],
            ['Great Railroad Strike (1877)', 'National rail walkout crushed by state militias and federal troops.'],
            ['Haymarket Affair (1886)', 'Bombing at a Chicago eight-hour-day rally that triggered an anti-union crackdown.'],
            ['Homestead Strike (1892)', 'Violent steel lockout at Carnegie\'s Homestead plant involving Pinkerton guards and state militia.'],
            ['Pullman Strike (1894)', 'Nationwide railway boycott halted by federal troops and Sherman Act injunctions.'],
            ['Eugene V. Debs', 'American Railway Union leader jailed in 1894 who later led the Socialist Party.'],
            ['company towns', 'Employer-owned towns controlling workers\' housing, stores, and credit.'],
            ['injunctions', 'Judicial orders barring strikes or boycotts as illegal restraints on commerce or mail.'],
            ['scabs/strikebreakers', 'Replacement workers hired to break strikes and undermine union leverage.'],
            ['National Labor Union', 'First post-Civil War national labor federation (1866), campaigning for the eight-hour day before collapsing in the 1870s.'],
            ['Terence Powderly', 'Grand Master Workman of the Knights of Labor who favored cooperatives and arbitration over strikes.'],
            ['craft vs. industrial unionism', 'Strategic divide between organizing skilled trades separately (AFL) versus uniting all workers in an industry regardless of skill (Knights, ARU).'],
            ['federal intervention for employers', 'Repeated deployment of U.S. troops, federal marshals, and antitrust injunctions against strikers rather than corporations.']
          ],
          ['hist-g11-u6-union-strikes-matrix'],
          [
            P(
              'Factory Owner Defense of Free-Market Wages vs. Pullman Striker Testimony (1894)',
              'Employer Statement & Striker Testimony',
              'Analyze how management\'s free-contract rhetoric clashed with workers\' accounts of rent deductions and wage cuts in Pullman\'s company town.'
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
          '"Old" vs. "New" Immigrants & push-pull factors',
          'Ellis Island, Angel Island & Chinese Exclusion Act (1882)',
          'nativism, Americanization & Gentleman\'s Agreement (preview)',
          'tenements, ethnic enclaves & immigrant mutual aid societies',
          'Jane Addams (Hull House), Jacob Riis & Social Gospel',
          'Edward Bellamy (Looking Backward) & middle-class consumer culture',
          'Homestead Act (1862) & mining & cattle booms',
          'Frederick Jackson Turner\'s Frontier Thesis',
          'Dawes Act (1887), Helen Hunt Jackson & boarding schools (Carlisle)',
          'Battle of Little Bighorn (1876), Wounded Knee Massacre (1890) & Mexican American land loss'
        ],
        timelineOrder: [
          '1862: Homestead Act (1862) accelerates Great Plains settlement amid mining & cattle booms.',
          '1876–1877: Battle of Little Bighorn (1876) and Chief Joseph (Nez Perce) retreat (1877) highlight Indigenous resistance.',
          '1881–1882: Helen Hunt Jackson publishes A Century of Dishonor (1881); Congress passes the Chinese Exclusion Act (1882).',
          '1887–1889: Dawes Act (1887) breaks up tribal land; Edward Bellamy publishes Looking Backward (1888); Jane Addams opens Hull House (1889).',
          '1890: Jacob Riis exposes tenements in How the Other Half Lives; Wounded Knee Massacre (1890) ends armed Ghost Dance resistance.',
          '1893: Frederick Jackson Turner\'s Frontier Thesis declares the western frontier closed (causal chain: industrial/rail expansion → urban migration & frontier closure → cultural assimilation & exclusion).'
        ],
        visualAnalysis: [
          'Examine the "Old" vs. "New" Immigration chart (hist-g11-u6-immigration-chart): How do push-pull factors explain the 1880s–1890s surge from Southern and Eastern Europe, and why did nativism target both European newcomers and Asian immigrants at Angel Island?',
          'Analyze the American West map (hist-g11-u6-west-reservations-map): Trace how transcontinental railroads, bison destruction, and reservation shrinkage intersected with Little Bighorn (1876), the Nez Perce flight (1877), and Wounded Knee (1890).'
        ],
        sourceAnalysis: [
          'Compare Jacob Riis\'s 1890 tenement exposé with Chinese American protests against the 1882 Exclusion Act: How do both sources reveal the gap between American democratic ideals and lived urban/racial exclusion?',
          'Compare a Dawes Act supporter\'s assimilationist argument with Chief Joseph\'s resistance speech: How did reformers justify breaking up communal reservations, and how did Indigenous leaders refute those claims?'
        ],
        checkUnderstanding: [
          'How did push-pull factors drive "Old" vs. "New" Immigrants into ethnic enclaves, and how did immigrant mutual aid societies complement settlement houses like Hull House?',
          'Why did nativism produce the Chinese Exclusion Act (1882) and later the Gentleman\'s Agreement (preview), while reformers pushed Americanization and the Social Gospel?',
          'How did Frederick Jackson Turner\'s Frontier Thesis interpret the closing of the Great Plains, and what did his thesis overlook regarding Mexican American land loss and Indigenous nations?',
          'How did Helen Hunt Jackson (A Century of Dishonor), the Dawes Act (1887), and boarding schools (Carlisle) reflect the contradictions of late-19th-century Indian policy?'
        ],
        discussion: [
          'Structured Debate 1 — Turner\'s Frontier Thesis vs. Modern Western History: Did the frontier primarily forge American democracy and individualism (Turner), or was the West defined by federal subsidies, corporate mining & cattle booms, and conquest?',
          'Structured Debate 2 — Assimilation vs. Pluralism: Did Americanization programs and settlement houses empower immigrant and Indigenous communities, or erase cultural autonomy?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1865 – 1900): Evaluate the extent to which rapid industrialization and westward expansion transformed American social hierarchies and regional identities between 1865 and 1900. Synthesize "New" immigration, nativism, urban reform (Addams, Riis), the Frontier Thesis, Indigenous dispossession (Dawes Act, Wounded Knee), and Mexican American land loss.'
      }),
      [
        S(
          'New Immigrants, Tenements & Reform',
          [
            'Driven by global push-pull factors, "Old" vs. "New" Immigrants reshaped cities: European arrivals at Ellis Island and Asian arrivals at Angel Island built ethnic enclaves and immigrant mutual aid societies inside crowded tenements.',
            'Nativism escalated from the Chinese Exclusion Act (1882) to later restrictions like the Gentleman\'s Agreement (preview) and pressures for Americanization.',
            'Alongside middle-class consumer culture, reformers responded through Jane Addams\'s Hull House, settlement houses, Jacob Riis (How the Other Half Lives), the Social Gospel, and utopian critiques like Edward Bellamy (Looking Backward).',
            'Urbanization thus produced a dual legacy: dynamic multiethnic neighborhoods and civic reform movements alongside entrenched tenement crowding, nativist exclusion, and municipal inequality.'
          ],
          [
            ['"Old" vs. "New" Immigrants', 'Demographic shift from pre-1880 Northern/Western Europeans to 1880s–1910s Southern/Eastern Europeans and Asians.'],
            ['Ellis Island', 'New York Harbor federal immigration station opened in 1892.'],
            ['Angel Island', 'San Francisco Bay station where Asian immigrants faced prolonged detention and strict exclusion checks.'],
            ['tenements', 'Overcrowded multi-family urban dwellings lacking adequate light, ventilation, and sanitation.'],
            ['ethnic enclaves', 'Neighborhoods preserving homeland languages, churches, and businesses for new arrivals.'],
            ['Jane Addams', 'Progressive reformer and co-founder of Hull House.'],
            ['Hull House', 'Chicago settlement house providing education, childcare, and civic advocacy.'],
            ['Chinese Exclusion Act (1882)', 'First federal law barring an entire nationality from labor immigration and citizenship.'],
            ['nativism', 'Anti-immigrant backlash defending native-born Protestant dominance.'],
            ['settlement houses', 'Neighborhood reform centers bridging middle-class reformers and working-class immigrants.'],
            ['Jacob Riis (How the Other Half Lives)', '1890 photographic exposé of New York City tenement poverty.'],
            ['Social Gospel', 'Christian reform movement tackling urban poverty, labor exploitation, and slums.'],
            ['middle-class consumer culture', 'Rise of department stores, advertising, and leisure among salaried urban households.'],
            ['Americanization', 'Assimilation programs teaching immigrants English, U.S. civics, and middle-class customs.'],
            ['push-pull factors', 'Forces driving migration—such as European poverty and pogroms (push) alongside U.S. factory jobs (pull).'],
            ['Gentleman\'s Agreement (preview)', '1907 diplomatic arrangement with Japan restricting Japanese labor migration in exchange for ending San Francisco school segregation.'],
            ['immigrant mutual aid societies', 'Self-help organizations founded by immigrants to provide sickness insurance, burial funds, and credit.'],
            ['Edward Bellamy (Looking Backward)', '1888 bestselling utopian novel envisioning a cooperative, crisis-free industrial society by the year 2000.']
          ],
          ['hist-g11-u6-immigration-chart'],
          [
            P(
              'Jacob Riis, *How the Other Half Lives* (1890) & Chinese American Protest Against Exclusion (1882)',
              'Photojournalism Exposé & Community Petition',
              'Analyze how Riis\'s visual evidence mobilized middle-class housing reform while Chinese American merchants challenged discriminatory federal exclusion.'
            )
          ]
        ),
        S(
          'The American West, Railroads & Indigenous Resistance',
          [
            'The Homestead Act (1862), transcontinental railroads, and mining & cattle booms transformed the Great Plains while accelerating Mexican American land loss through disputed titles and tax sales in the Southwest.',
            'Commercial bison destruction undermined Plains survival as Sitting Bull, Crazy Horse, and Chief Joseph (Nez Perce) resisted the reservation system from the Battle of Little Bighorn (1876) to the 1890 Wounded Knee Massacre and Ghost Dance.',
            'Despite Helen Hunt Jackson (A Century of Dishonor), the Dawes Act (1887) and boarding schools (Carlisle) enforced assimilation—even as Frederick Jackson Turner\'s Frontier Thesis celebrated the closing frontier in 1893.',
            'Rather than an empty wilderness, the Gilded Age West functioned as an interconnected zone of federal military conquest, corporate extraction, and enduring Indigenous and Mexican American survival.'
          ],
          [
            ['Homestead Act (1862)', 'Federal statute granting 160 acres of public land to settlers who improved it for five years.'],
            ['Great Plains', 'Semi-arid central grasslands reshaped by rails, barbed wire, and commercial farming.'],
            ['reservation system', 'Federal policy confining Indigenous nations to reduced territories.'],
            ['Dawes Act (1887)', 'Law dividing tribal reservations into individual allotments and opening "surplus" land to settlers.'],
            ['Battle of Little Bighorn (1876)', 'Major Lakota and Cheyenne victory over Custer\'s 7th Cavalry.'],
            ['Wounded Knee Massacre (1890)', 'U.S. Army killing of over 250 Lakota people, marking the end of armed Plains resistance.'],
            ['Sitting Bull', 'Hunkpapa Lakota leader who resisted federal land seizures and backed the Ghost Dance.'],
            ['Crazy Horse', 'Oglala Lakota military leader at Little Bighorn.'],
            ['Chief Joseph (Nez Perce)', 'Nez Perce leader who led a 1,100-mile retreat in 1877 before surrendering.'],
            ['Ghost Dance', 'Pan-Indian spiritual revival promising restoration of Native lands and bison.'],
            ['bison destruction', 'Mass slaughter of Plains buffalo herds, crippling Indigenous food and trade systems.'],
            ['boarding schools (Carlisle)', 'Federal assimilation schools removing Native children from families to erase Indigenous languages and customs.'],
            ['Frederick Jackson Turner\'s Frontier Thesis', '1893 argument that westward expansion forged American democracy and individualism—raising anxiety once the 1890 census declared the frontier closed.'],
            ['Helen Hunt Jackson (A Century of Dishonor)', '1881 book documenting broken U.S. treaties with Native nations, inadvertently fueling assimilationist support for the Dawes Act.'],
            ['Mexican American land loss', 'Post-1848 and Gilded Age dispossession of Californio and Tejano ranchos through costly U.S. land courts, squatters, and Anglo rail/cattle syndicates.'],
            ['mining & cattle booms', 'Extractive gold/silver rushes and open-range cattle drives that urbanized Western towns and drew corporate capital.']
          ],
          ['hist-g11-u6-west-reservations-map'],
          [
            P(
              'Dawes Act Supporter Argument (1887) vs. Chief Joseph\'s Resistance & Surrender Speech',
              'Legislative Argument & Indigenous Address',
              'Compare federal assimilationist rhetoric about "independent farmers" with Chief Joseph\'s indictment of broken treaties and forced removal.'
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
          'political machines, Tammany Hall & Boss Tweed',
          'Pendleton Civil Service Act (1883) & Stalwarts vs. Half-Breeds / Mugwumps',
          'Wabash case & Interstate Commerce Act (1887)',
          'Sherman Antitrust Act (1890) & U.S. v. E.C. Knight Co. (1895)',
          'limits of early federal regulation & voter turnout in the Gilded Age',
          'The Grange, Farmers\' Alliance & Colored Farmers\' Alliance',
          'Populist (People\'s) Party & Omaha Platform (1892)',
          'deflation & farm debt, bimetallism & subtreasury plan',
          'Mary Elizabeth Lease, William Jennings Bryan ("Cross of Gold")',
          'William McKinley & Election of 1896 realignment'
        ],
        timelineOrder: [
          '1869–1877: Transcontinental railroad (1869) expands markets; Great Railroad Strike (1877) erupts amid high voter turnout in the Gilded Age.',
          '1882–1883: Chinese Exclusion Act (1882) passes; Pendleton Civil Service Act (1883) curbs the spoils system.',
          '1886–1887: Haymarket Affair (1886) and Wabash case (1886) precede the Dawes Act and Interstate Commerce Act (1887).',
          '1890: Congress passes the Sherman Antitrust Act (1890) as the Wounded Knee Massacre (1890) closes Plains conflict.',
          '1892–1895: Populists issue the Omaha Platform (1892); Panic of 1893 deepens deflation & farm debt; U.S. v. E.C. Knight Co. (1895) exposes limits of early federal regulation.',
          '1896: Bryan\'s "Cross of Gold" speech fails to stop McKinley in the Election of 1896 realignment (causal chain: agrarian deflation → Populist mobilization → urban-industrial GOP realignment).'
        ],
        visualAnalysis: [
          'Examine the Election of 1896 Electoral Map (hist-g11-u6-1896-election-map): How does the geographic split between McKinley (271 EV) and Bryan (176 EV) demonstrate the Election of 1896 realignment toward an urban-industrial Republican majority?',
          'Analyze the Unit 6 Horizontal Timeline (hist-g11-u6-timeline): Trace the interplay between industrial/western expansion (1869–1890) and political/regulatory responses (1883–1896).'
        ],
        sourceAnalysis: [
          'Compare Thomas Nast\'s Boss Tweed cartoons with George Washington Plunkitt\'s defense of "honest graft": How do middle-class Mugwump critics and Tammany machine politicians define political ethics differently?',
          'Compare William Jennings Bryan\'s 1896 "Cross of Gold" speech with William McKinley\'s sound-money campaign: How did each candidate appeal to industrial workers as well as farmers and financiers?'
        ],
        checkUnderstanding: [
          'Why did voter turnout in the Gilded Age remain remarkably high (~75–80%) despite fierce partisan gridlock over the Tariff debate and spoils system (patronage)?',
          'How did the Wabash case (1886) force federal action in the Interstate Commerce Act (1887), and why did U.S. v. E.C. Knight Co. (1895) expose the limits of early federal regulation under the Sherman Antitrust Act?',
          'How did deflation & farm debt drive the Farmers\' Alliance, Colored Farmers\' Alliance, and Mary Elizabeth Lease into the Populist (People\'s) Party?',
          'Why did the Election of 1896 realignment end the Populist third-party threat while leaving key Omaha Platform ideas intact for later Progressives?'
        ],
        discussion: [
          'Structured Debate 1 — Machine Politics vs. Civil Service Reform: Did Tammany Hall serve as an informal social safety net for excluded immigrants, or did graft & kickbacks entrench corporate and party corruption?',
          'Structured Debate 2 — Populist Legacy: Was the Populist revolt a backward-looking agrarian protest, or a forward-looking blueprint for modern federal regulation of finance and monopolies?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1865 – 1900): Evaluate the extent to which Gilded Age political machines, early federal regulatory laws, and the Populist movement successfully challenged corporate and financial power between 1870 and 1900. Analyze patronage (Pendleton Act), regulatory limits (Wabash, Sherman Act, E.C. Knight), and the 1896 Bryan–McKinley clash.'
      }),
      [
        S(
          'Political Machines, Patronage & Early Regulation',
          [
            'Remarkably high voter turnout in the Gilded Age coexisted with urban political machines like Boss Tweed\'s Tammany Hall, which traded services for votes while extracting graft & kickbacks exposed by Thomas Nast.',
            'National elections turned on the Tariff debate and the spoils system (patronage), dividing Republicans into Stalwarts vs. Half-Breeds and Mugwumps until the Pendleton Civil Service Act (1883).',
            'When the Supreme Court\'s Wabash case (1886) barred states from regulating interstate rail rates, Congress passed the Interstate Commerce Act (1887) and Sherman Antitrust Act (1890)—yet U.S. v. E.C. Knight Co. (1895) revealed the limits of early federal regulation by exempting manufacturing monopolies.',
            'Together, party patronage, judicial restraint, and corporate lobbying ensured that federal regulatory agencies lacked real enforcement teeth until the Progressive Era.'
          ],
          [
            ['political machines', 'Disciplined urban party organizations trading jobs and relief for electoral loyalty.'],
            ['Tammany Hall', 'Dominant New York City Democratic political machine.'],
            ['Boss Tweed', 'Tammany leader convicted of massive municipal embezzlement in the 1870s.'],
            ['spoils system (patronage)', 'Distributing public offices to party loyalists.'],
            ['Pendleton Civil Service Act (1883)', 'Federal merit-exam reform curbing the spoils system.'],
            ['Interstate Commerce Act (1887)', 'First federal regulatory law targeting railroad rates and pooling.'],
            ['Sherman Antitrust Act (1890)', 'Federal antitrust statute barring combinations in restraint of interstate trade.'],
            ['graft & kickbacks', 'Corrupt enrichment through inflated public contracts and secret payoffs.'],
            ['Thomas Nast', 'Harper\'s Weekly cartoonist whose satire helped bring down Boss Tweed.'],
            ['Tariff debate', 'Partisan divide between high-tariff Republicans and lower-tariff Democrats.'],
            ['Stalwarts vs. Half-Breeds', 'Republican factions feuding over patronage versus civil-service reform.'],
            ['Mugwumps', 'Anti-corruption Republican reformers who backed Democrat Grover Cleveland in 1884.'],
            ['limits of early federal regulation', 'Weak enforcement, narrow court rulings, and use of the Sherman Act against unions rather than trusts in the 1890s.'],
            ['U.S. v. E.C. Knight Co. (1895)', 'Supreme Court ruling that sugar-refining manufacturing lay outside interstate commerce, gutting early Sherman Act enforcement.'],
            ['Wabash case', '1886 Supreme Court decision forbidding states from regulating interstate railroad rates, prompting the 1887 Interstate Commerce Act.'],
            ['voter turnout in the Gilded Age', 'Unusually high 75–80% eligible voter participation driven by ethnocultural loyalty, parades, and patronage.']
          ],
          [],
          [
            P(
              'Thomas Nast\'s Boss Tweed Cartoons vs. George Washington Plunkitt\'s Defense of "Honest Graft"',
              'Political Cartoons & Machine Memoir',
              'Contrast Nast\'s anti-corruption visual campaign with Tammany leader Plunkitt\'s defense of machine services and insider land deals.'
            )
          ]
        ),
        S(
          'Farmers, the Populist Party & the Election of 1896',
          [
            'Chronic deflation & farm debt pushed agrarian organizers from The Grange into the Farmers\' Alliance and Colored Farmers\' Alliance, galvanized by speakers like Mary Elizabeth Lease.',
            'The Populist (People\'s) Party\'s Omaha Platform (1892) demanded bimetallism (gold standard vs. free silver), the subtreasury plan, a graduated income tax, and direct election of senators—gaining momentum in the Panic of 1893.',
            'In 1896, William Jennings Bryan\'s "Cross of Gold" speech fused Democrats and Populists, but William McKinley\'s victory ushered in the Election of 1896 realignment favoring urban-industrial Republicans.',
            'Although McKinley\'s triumph ended the Populist third-party coalition, the Omaha Platform\'s agenda of federal economic intervention, graduated taxation, and direct democracy outlived 1896.'
          ],
          [
            ['The Grange', '1867 farmers\' movement backing state railroad rate regulation.'],
            ['Farmers\' Alliance', 'Mass 1880s agrarian network advocating cooperative credit and reform.'],
            ['Populist (People\'s) Party', '1892 third party uniting agrarian and labor reformers.'],
            ['Omaha Platform (1892)', 'Populist program calling for free silver, graduated income tax, direct senator elections, and public rail ownership.'],
            ['gold standard vs. free silver', 'Monetary clash between gold-backed deflation and silver-backed inflation.'],
            ['William Jennings Bryan', '1896 Democratic-Populist nominee championing free silver.'],
            ['"Cross of Gold" speech', 'Bryan\'s 1896 convention oration attacking the gold standard.'],
            ['William McKinley', '1896 Republican winner backed by industrialists, bankers, and urban voters.'],
            ['bimetallism', 'Using both gold and silver to back currency and expand credit.'],
            ['Panic of 1893', 'Severe 1893–1897 depression marked by bank failures, farm foreclosures, and high unemployment.'],
            ['graduated income tax', 'Progressive taxation taxing higher incomes at higher rates.'],
            ['direct election of senators', 'Popular election of U.S. senators rather than selection by state legislatures.'],
            ['subtreasury plan', 'Agrarian proposal for federal crop warehouses issuing low-interest loans.'],
            ['deflation & farm debt', 'Rising purchasing power of the dollar that lowered crop prices while keeping farmers\' fixed mortgage debts crushing.'],
            ['Mary Elizabeth Lease', 'Fiery Kansas Populist orator famous for urging farmers to "raise less corn and more hell."'],
            ['Colored Farmers\' Alliance', 'Segregated Southern Black farmers\' organization founded in 1886 that grew to over one million members advocating cooperative credit and fairer sharecropping.'],
            ['Election of 1896 realignment', 'Decisive electoral shift ending two decades of close party parity and inaugurating 36 years of largely Republican national dominance.']
          ],
          ['hist-g11-u6-1896-election-map', 'hist-g11-u6-timeline'],
          [
            P(
              'William Jennings Bryan\'s "Cross of Gold" Speech (1896) vs. William McKinley\'s Sound-Money Campaign',
              'Convention Oration & Campaign Address',
              'Compare Bryan\'s defense of indebted farmers and silver inflation with McKinley\'s appeal to factory workers and sound-money stability.'
            )
          ]
        )
      ]
    )
  ]
};
