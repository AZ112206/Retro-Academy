// u5-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 5
// Unit 5: Reconstruction & the Rise of Jim Crow (1865 – 1898)
// 2 chapters (Ch. 14–15), 4 sections. Constitutional, historiographical, and primary-source depth.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Reconstruction & the Rise of Jim Crow',
  summary:
    'An analytical study of Reconstruction and the rise of Jim Crow from 1865 to 1898: how presidential and congressional plans clashed over the 13th, 14th, and 15th Amendments, birthright citizenship, and the suffrage split; how sharecropping, convict leasing, Redeemer violence, and Supreme Court retrenchment from Slaughter-House to Cruikshank ended Reconstruction in 1877; and how Jim Crow statutes, disenfranchisement upheld in Williams v. Mississippi, and Plessy v. Ferguson reshaped Black resistance, Exoduster migration, and competing visions of Black leadership.',
  chapters: [
    C(
      'Presidential & Radical Reconstruction (1865 – 1877)',
      'How did competing visions of Reconstruction—between presidents, Congress, and formerly enslaved Americans—reshape citizenship and voting rights after the Civil War?',
      R({
        vocabCheck: [
          'Presidential Reconstruction vs. Radical Republicans',
          'Wade-Davis Bill (1864) & Reconstruction Acts (1867)',
          '14th Amendment (birthright citizenship & equal protection clause)',
          '15th Amendment & women\'s suffrage split',
          'veto overrides & impeachment of Andrew Johnson',
          'Hiram Revels & Robert Smalls',
          'crop-lien system & convict leasing',
          'Civil Rights Act of 1875',
          'Slaughter-House Cases & U.S. v. Cruikshank',
          'historiography ("unfinished revolution") & W.E.B. Du Bois critique'
        ],
        timelineOrder: [
          '1865: 13th Amendment abolishes slavery nationwide; Freedmen\'s Bureau forms; Andrew Johnson\'s Presidential Reconstruction enables Black Codes.',
          '1866: Congress passes the Civil Rights Act of 1866 via veto overrides and drafts the 14th Amendment establishing birthright citizenship and the equal protection clause.',
          '1867–1868: Reconstruction Acts (1867) establish five military districts; impeachment of Andrew Johnson unfolds over the Tenure of Office Act; 14th Amendment is ratified.',
          '1870–1873: 15th Amendment triggers a women\'s suffrage split while seating Black leaders like Hiram Revels and Robert Smalls; Enforcement Acts target the KKK as the Colfax Massacre (1873) and Slaughter-House Cases signal backlash.',
          '1875–1876: Congress passes the Civil Rights Act of 1875, but U.S. v. Cruikshank guts federal prosecution of racial violence amid Northern fatigue and the Panic of 1873.',
          '1877: Compromise of 1877 withdraws federal troops, enabling Redeemers to consolidate power and leaving Reconstruction an "unfinished revolution" (causal chain: constitutional expansion → economic/judicial retrenchment → federal withdrawal).'
        ],
        visualAnalysis: [
          'Examine the Reconstruction Plans Comparison Matrix (hist-g11-u5-plans-matrix) and the Five Military Reconstruction Districts map (hist-g11-u5-recon-districts-map): How did Congress use military districts and veto overrides to enforce birthright citizenship and Black male suffrage, and why was Tennessee exempt?',
          'Analyze the Sharecropping Cycle of Debt diagram (hist-g11-u5-sharecropping-diagram) alongside Thomas Nast\'s 1874 cartoon "The Union as It Was" (hist-g11-u5-nast-cartoon): How did economic dependency under the crop-lien system and paramilitary terror by the KKK and White League reinforce each other to undermine multiracial democracy?'
        ],
        sourceAnalysis: [
          'Compare Section 1 of the 14th Amendment (1868) with the Mississippi Black Codes (1865) and Charles Sumner\'s equality speech: How did the equal protection clause directly answer the legal disabilities imposed by the Black Codes, and where did Sumner argue Congress still needed to go?',
          'Compare Thomas Nast\'s 1874 cartoon "The Union as It Was" with freedmen\'s testimonies on sharecropping and political organizing: How do visual satire and lived economic testimony together reveal both the ambition and the vulnerability of Reconstruction?'
        ],
        checkUnderstanding: [
          'Why did the 14th Amendment\'s birthright citizenship and equal protection clause mark a constitutional revolution in federalism, and how did the 15th Amendment simultaneously fracture the abolitionist-feminist coalition in the women\'s suffrage split?',
          'How did Black officeholders such as Hiram Revels and Robert Smalls reshape Southern state governments, public schooling, and federal representation during Radical Reconstruction?',
          'Explain how the Slaughter-House Cases (1873) and U.S. v. Cruikshank (1876) narrowed the 14th Amendment and crippled federal enforcement after the Colfax Massacre (1873).',
          'Why did W.E.B. Du Bois\'s critique challenge early Dunning School historiography, and why do modern historians describe Reconstruction as an "unfinished revolution"?'
        ],
        discussion: [
          'Structured Debate 1 — Constitutional Limits vs. Radical Potential: Could Radical Reconstruction have survived if Congress had paired the 14th and 15th Amendments with federal land redistribution, or were Supreme Court retrenchment and Northern fatigue insurmountable?',
          'Structured Debate 2 — The 15th Amendment & Suffrage Strategy: Should women\'s suffrage leaders have backed the 15th Amendment as a vital step toward universal suffrage (like Frederick Douglass and Lucy Stone), or opposed it for excluding women (like Elizabeth Cady Stanton and Susan B. Anthony)?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1865 – 1898): Evaluate the extent to which Reconstruction succeeded or failed as an "unfinished revolution" between 1865 and 1898. Develop a clear thesis analyzing constitutional transformations (13th–15th Amendments), economic and violent backlash (sharecropping, convict leasing, KKK, Compromise of 1877), judicial retrenchment (Cruikshank, Civil Rights Cases, Plessy), and Black resistance (Wells, Washington, Du Bois).'
      }),
      [
        S(
          'Competing Plans & the Reconstruction Amendments',
          [
            'Following Lincoln\'s pocket veto of the Wade-Davis Bill (1864) and his assassination, Andrew Johnson\'s Presidential Reconstruction restored Confederate elites and enabled Black Codes across the South, prompting Radical Republicans to unite with moderates.',
            'Using historic veto overrides, Congress enacted the Civil Rights Act of 1866 and the Freedmen\'s Bureau renewal, then wrote birthright citizenship and the equal protection clause into the 14th Amendment to insulate civil rights from future majorities.',
            'Under the Reconstruction Acts (1867), five military districts oversaw new biracial conventions; when Johnson defied the Tenure of Office Act, the impeachment of Andrew Johnson (1868) fell one vote shy of conviction.',
            'The 15th Amendment (1870) enfranchised Black men—sending leaders like Hiram Revels and Robert Smalls to Congress—while sparking a bitter women\'s suffrage split over whether to support an amendment excluding women.'
          ],
          [
            ['Reconstruction', 'Post-Civil War era (1865–1877) of federal rebuilding, constitutional transformation, and contested multiracial democracy in the former Confederacy.'],
            ['Andrew Johnson', '17th U.S. President (1865–1869) whose lenient pardon policy and opposition to federal civil rights provoked unprecedented congressional veto overrides and impeachment.'],
            ['Black Codes', '1865–1866 Southern laws imposing vagrancy arrests, forced apprenticeships, and labor restrictions to subordinate freedpeople.'],
            ['Freedmen\'s Bureau', 'War Department agency created in 1865 that established schools, supervised labor contracts, and adjudicated disputes for formerly enslaved Americans.'],
            ['13th Amendment', '1865 constitutional amendment abolishing slavery nationwide while leaving a loophole ("except as a punishment for crime") later exploited by convict leasing.'],
            ['14th Amendment', '1868 amendment nationalizing civil rights through birthright citizenship, due process, and the equal protection clause.'],
            ['15th Amendment', '1870 amendment prohibiting racial barriers to voting while leaving states free to impose non-racial restrictions like poll taxes and literacy tests.'],
            ['Radical Republicans', 'Congressional bloc led by Thaddeus Stevens and Charles Sumner advocating federal protection of Black civil equality, suffrage, and public education.'],
            ['Presidential Reconstruction', '1865–1866 executive-led phase under Johnson that restored Southern legislatures without Black suffrage or land reform.'],
            ['Wade-Davis Bill (1864)', 'Wartime congressional Reconstruction plan demanding an ironclad loyalty oath from a majority of white male citizens and legal guarantees of emancipation.'],
            ['Civil Rights Act of 1866', 'First major federal civil rights statute, defining national citizenship and equal legal rights regardless of race over Johnson\'s veto.'],
            ['Reconstruction Acts (1867)', 'Statutes placing ten Southern states under five military districts and mandating Black male suffrage and 14th Amendment ratification.'],
            ['Tenure of Office Act', '1867 statute prohibiting presidential removal of Senate-confirmed cabinet officers without Senate consent.'],
            ['impeachment of Andrew Johnson', '1868 constitutional showdown in which the House impeached Johnson for firing Edwin Stanton; the Senate acquitted him by one vote.'],
            ['equal protection clause', 'Core 14th Amendment guarantee forbidding any state from denying "to any person within its jurisdiction the equal protection of the laws."'],
            ['birthright citizenship', 'Constitutional rule in the 14th Amendment establishing that all persons born or naturalized in the U.S. are citizens of both the nation and their state.'],
            ['veto overrides', 'Two-thirds votes in both houses of Congress used repeatedly by Republicans in 1866–1867 to enact Reconstruction laws over Johnson\'s vetoes.'],
            ['women\'s suffrage split (15th Amendment)', '1869 division of the Equal Rights Association: Lucy Stone and Frederick Douglass backed the 15th Amendment, while Elizabeth Cady Stanton and Susan B. Anthony opposed it for omitting women.'],
            ['Hiram Revels', 'Mississippi minister and Republican elected in 1870 as the first African American U.S. Senator, taking Jefferson Davis\'s former seat.'],
            ['Robert Smalls', 'Formerly enslaved Civil War hero who commandeered a Confederate vessel, later serving as a South Carolina state legislator and five-term U.S. Congressman.']
          ],
          ['hist-g11-u5-recon-districts-map', 'hist-g11-u5-plans-matrix'],
          [
            P(
              'The 14th Amendment (1868) vs. Mississippi Black Codes (1865) & Charles Sumner\'s Equality Speech',
              'Constitutional Text & Legislative Debate',
              'Analyze how the 14th Amendment\'s equal protection clause directly nullified the Black Codes, and weigh Charles Sumner\'s argument that true republicanism required dismantling all racial caste.'
            )
          ]
        ),
        S(
          'Black Freedom, Backlash & the Compromise of 1877',
          [
            'Black Americans anchored Reconstruction through churches, schools, Union Leagues, and biracial Republican coalitions alongside Southern scalawags and Northern carpetbaggers, yet the absence of land reform forced millions into sharecropping, tenant farming, and the debt-heavy crop-lien system—while Southern states also exploited the 13th Amendment\'s crime exception through convict leasing.',
            'Paramilitary violence by the Ku Klux Klan (KKK) and the White League peaked in massacres such as the Colfax Massacre (1873); although Ulysses S. Grant deployed the Enforcement Acts, the Panic of 1873 and Northern fatigue sapped political support even after Congress passed the Civil Rights Act of 1875.',
            'Judicial retrenchment compounded political retreat: the Slaughter-House Cases (1873) and U.S. v. Cruikshank (1876) gutted federal protection against state and private violence, opening the door for Redeemers to seize control.',
            'With the Compromise of 1877, federal troops were withdrawn from the South; in historiography ("unfinished revolution"), the W.E.B. Du Bois critique overturned racist Dunning School narratives by showing Reconstruction as a bold—though incomplete—experiment in multiracial democracy.'
          ],
          [
            ['sharecropping', 'Postbellum labor system in which landless farmers worked plots for a share of the harvest while accumulating debt for supplies.'],
            ['Ku Klux Klan (KKK)', 'White supremacist terrorist organization founded in 1865 that used night-riding violence and murder to suppress Black voting and Republican rule.'],
            ['carpetbaggers', 'White Southern epithet for Northerners who relocated South during Reconstruction as educators, investors, or officeholders.'],
            ['scalawags', 'White Southern epithet for native white Southerners who allied with freedpeople in the Republican Party.'],
            ['Ulysses S. Grant', '18th U.S. President (1869–1877) who backed the 15th Amendment and used federal prosecutions to dismantle the first KKK.'],
            ['Compromise of 1877', 'Informal political settlement resolving the 1876 presidential election in Rutherford B. Hayes\'s favor in exchange for ending federal Reconstruction.'],
            ['federal troops withdrawn', '1877 removal of the last U.S. Army detachments protecting Republican governments in South Carolina and Louisiana.'],
            ['tenant farming', 'Rented-land agriculture in which farmers usually owned their own equipment and paid landlords in cash or fixed crop shares.'],
            ['crop-lien system', 'High-interest credit arrangement giving merchants and landlords legal claims over a farmer\'s unharvested crop.'],
            ['Enforcement Acts', '1870–1871 federal laws authorizing troops and federal courts to prosecute KKK conspiracies violating the 14th and 15th Amendments.'],
            ['White League', 'Armed Democratic paramilitary organization formed in Louisiana in 1874 to overthrow Reconstruction governments through open intimidation.'],
            ['Colfax Massacre (1873)', '1873 slaughter of dozens of Black defenders in Colfax, Louisiana, by white militias contesting a parish election.'],
            ['Panic of 1873', 'Severe financial crisis and depression that diverted Northern political energy away from enforcing Southern civil rights.'],
            ['Northern fatigue', 'Declining willingness among Northern voters and Republicans by the mid-1870s to sustain military intervention in the South.'],
            ['Redeemers', 'Southern Democratic elites who toppled Reconstruction governments and instituted low-tax, white supremacist rule.'],
            ['convict leasing', 'System in which Southern states leased predominantly Black prisoners—arrested under petty laws—to private mines, railroads, and plantations for unpaid forced labor.'],
            ['Civil Rights Act of 1875', 'Final Reconstruction statute prohibiting racial discrimination in public accommodations and jury selection; later struck down in 1883.'],
            ['Slaughter-House Cases', '1873 Supreme Court ruling narrowly construing the 14th Amendment\'s Privileges or Immunities Clause, limiting federal protection of state-level rights.'],
            ['U.S. v. Cruikshank', '1876 Supreme Court decision overturning convictions from the Colfax Massacre and ruling the 14th Amendment applied only to state—not private—actions.'],
            ['historiography ("unfinished revolution")', 'Modern scholarly consensus (associated with Eric Foner) viewing Reconstruction as an incomplete but transformative struggle for multiracial democracy.'],
            ['W.E.B. Du Bois critique', 'Du Bois\'s 1935 Black Reconstruction in America, which refuted the racist Dunning School by demonstrating Black agency and the democratic achievements of Reconstruction legislatures.']
          ],
          ['hist-g11-u5-sharecropping-diagram', 'hist-g11-u5-nast-cartoon'],
          [
            P(
              'Thomas Nast, "The Union as It Was" (1874) & Freedmen\'s Accounts of Sharecropping',
              'Political Cartoon & Oral Testimony',
              'Analyze how Nast\'s 1874 Harper\'s Weekly engraving links KKK and White League terror to the return of racial subjugation, alongside freedmen\'s testimonies detailing crop-lien debt and grassroots organizing.'
            )
          ]
        )
      ]
    ),
    C(
      'The "New South" & the Rise of Jim Crow (1877 – 1898)',
      'How did Southern states legally and violently dismantle Reconstruction\'s gains—and how did Black Americans resist disenfranchisement and segregation?',
      R({
        vocabCheck: [
          'Civil Rights Cases (1883) & Jim Crow laws',
          'disenfranchisement (Mississippi Plan) & Williams v. Mississippi (1898)',
          'poll taxes, literacy tests & grandfather clause',
          'Citizens\' Committee test case & Separate Car Act (1890)',
          'Plessy v. Ferguson (1896) & Justice John Marshall Harlan\'s dissent',
          'de jure vs. de facto segregation & Northern Jim Crow',
          'Redemption politics & Exodusters (migration west)',
          'Ida B. Wells & anti-lynching campaign',
          'Booker T. Washington (Atlanta Compromise) vs. W.E.B. Du Bois (Niagara Movement)',
          'accommodation vs. agitation debate & economic self-help vs. immediate political equality'
        ],
        timelineOrder: [
          '1865: 13th Amendment abolishes slavery nationwide, though its crime exception soon enables convict leasing.',
          '1868: 14th Amendment establishes birthright citizenship and equal protection.',
          '1870: 15th Amendment prohibits racial denial of the ballot, ushering in Black officeholders.',
          '1877: Compromise of 1877 withdraws federal troops, opening the era of Redemption politics and Exodusters migrating west.',
          '1883: Supreme Court strikes down the Civil Rights Act of 1875 in the Civil Rights Cases (1883), clearing the way for state Jim Crow laws.',
          '1896: Plessy v. Ferguson (1896) upholds Louisiana\'s Separate Car Act 7–1 over Justice Harlan\'s dissent, followed by Williams v. Mississippi (1898) (causal chain: federal withdrawal → judicial narrowing → legalized Jim Crow & disenfranchisement).'
        ],
        visualAnalysis: [
          'Examine the Mississippi Black Male Voter Registration chart (hist-g11-u5-voter-drop-chart): Trace the collapse from ~90% registration during Reconstruction to ~6% by 1892, and explain how Williams v. Mississippi (1898) validated the 1890 Mississippi Plan despite the 15th Amendment.',
          'Examine the Unit 5 Horizontal Timeline (hist-g11-u5-timeline): Trace the arc from the 13th, 14th, and 15th Amendments (1865–1870) through the Compromise of 1877 to Plessy v. Ferguson (1896). At which turning point did federal constitutional enforcement shift from protection to acquiescence?'
        ],
        sourceAnalysis: [
          'Compare Justice Henry Billings Brown\'s majority opinion in Plessy v. Ferguson (1896) with Justice John Marshall Harlan\'s dissent: How does Brown separate political equality from social equality, and why does Harlan warn that the ruling will prove as pernicious as Dred Scott?',
          'Compare Booker T. Washington\'s 1895 Atlanta Compromise address with W.E.B. Du Bois\'s critique in The Souls of Black Folk and Ida B. Wells\'s anti-lynching journalism: How do their primary arguments reflect differing assessments of Southern white power, economic leverage, and constitutional protest?'
        ],
        checkUnderstanding: [
          'Why is it essential to clarify that Plessy v. Ferguson (1896) did NOT create segregation—and how did the Citizens\' Committee test case challenge the Separate Car Act (1890) only for the "equal" half of "separate but equal" to go unenforced until Brown v. Board of Education (1954)?',
          'How did Redemption politics combine the Mississippi Plan, poll taxes, literacy tests, and Williams v. Mississippi (1898) with extrajudicial lynching to neutralize the 15th Amendment?',
          'Compare Southern de jure segregation under Jim Crow laws with Northern Jim Crow (social practice) and de facto segregation in housing, employment, and public venues.',
          'How did Exodusters (migration west), HBCUs, the Black press, Ida B. Wells, Booker T. Washington, and W.E.B. Du Bois represent diverse strategies of Black survival and resistance?'
        ],
        discussion: [
          'Structured Debate 1 — Accommodation vs. Agitation: Under the violent reality of 1890s Redemption politics and lynching, was Booker T. Washington\'s emphasis on economic self-help more realistic than W.E.B. Du Bois\'s demand for immediate political equality, or did Washington\'s Atlanta Compromise weaken resistance to Jim Crow?',
          'Structured Debate 2 — The Supreme Court\'s Role (1873–1898): Did the Supreme Court merely reflect Northern public opinion after 1877, or did rulings like the Civil Rights Cases (1883), Plessy v. Ferguson (1896), and Williams v. Mississippi (1898) actively construct the legal architecture of Jim Crow?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1865 – 1898): Evaluate the extent to which Reconstruction succeeded or failed as an "unfinished revolution" between 1865 and 1898. Synthesize constitutional changes (13th, 14th, 15th Amendments), economic and political counterrevolutions (sharecropping, convict leasing, Compromise of 1877, Mississippi Plan), Supreme Court decisions (Cruikshank, Civil Rights Cases, Plessy v. Ferguson, Williams v. Mississippi), and Black resistance strategies (Exodusters, Wells, Washington, Du Bois).'
      }),
      [
        S(
          'Jim Crow Laws, Disenfranchisement & Plessy v. Ferguson',
          [
            'Following the Civil Rights Cases (1883), Redemption politics entrenched Jim Crow laws and de jure segregation across the South, while Northern Jim Crow (social practice) sustained de facto segregation in neighborhoods, schools, and workplaces; thousands of Black Southerners responded by joining the Exodusters (migration west) to Kansas and Oklahoma.',
            'Starting with the 1890 disenfranchisement (Mississippi Plan), Southern states used poll taxes, biased literacy tests, the grandfather clause, and lynching to erase Black voting—a system the Supreme Court upheld in Williams v. Mississippi (1898) because the rules avoided explicit racial wording.',
            'Crucially, Plessy v. Ferguson (1896) did not create segregation—it upheld existing Southern Jim Crow laws in a 7–1 decision after Homer Plessy and New Orleans\'s Citizens\' Committee test case deliberately challenged Louisiana\'s Separate Car Act (1890).',
            'Over Justice John Marshall Harlan\'s dissent ("our Constitution is color-blind"), the Court codified "separate but equal," yet the "equal" half of "separate but equal" went unenforced for nearly 60 years until Brown v. Board of Education (1954).'
          ],
          [
            ['Jim Crow laws', 'State and local statutes enacted across the post-Reconstruction South mandating racial segregation in railcars, schools, hospitals, and public spaces.'],
            ['segregation', 'Enforced racial separation in public accommodations, education, and housing.'],
            ['poll taxes', 'Per-person voting fees used across the South to bar impoverished Black and white citizens from the ballot box.'],
            ['literacy tests', 'Arbitrarily administered reading and constitutional interpretation exams used to disqualify Black registrants.'],
            ['grandfather clause', 'Voting exemption allowing men to bypass literacy or property rules if their grandfathers could vote prior to 1867—shielding white voters while excluding Black men.'],
            ['Plessy v. Ferguson (1896)', '7–1 Supreme Court ruling upholding Louisiana\'s Separate Car Act and establishing "separate but equal" as constitutional precedent.'],
            ['"separate but equal"', 'Legal doctrine asserting segregated facilities satisfied the 14th Amendment if supposedly equal, though Black institutions were systematically starved of funds.'],
            ['Civil Rights Cases (1883)', 'Supreme Court rulings invalidating the Civil Rights Act of 1875 by limiting the 14th Amendment strictly to state action rather than private discrimination.'],
            ['lynching', 'Extrajudicial mob killings used to terrorize Black communities and punish economic or political independence.'],
            ['disenfranchisement (Mississippi Plan)', '1890 constitutional strategy combining poll taxes, literacy tests, and residency/understanding rules to strip Black men of the vote.'],
            ['Homer Plessy', 'New Orleans shoemaker and activist who boarded a whites-only railcar in 1892 to test Louisiana\'s segregation law.'],
            ['Separate Car Act (1890)', 'Louisiana law mandating separate railway cars for white and Black passengers.'],
            ['de jure vs. de facto segregation', 'Segregation mandated by statute (de jure, Southern Jim Crow) versus segregation maintained by custom, housing covenants, and hiring discrimination (de facto, common in the North).'],
            ['Citizens\' Committee test case', 'Organized legal challenge by New Orleans\'s Afro-Creole Comité des Citoyens, who recruited Homer Plessy and alerted the railroad to arrest him so they could sue against the Separate Car Act.'],
            ['Williams v. Mississippi (1898)', 'Supreme Court decision upholding Mississippi\'s 1890 poll tax and literacy test provisions because they were not overtly discriminatory on their face.'],
            ['Justice John Marshall Harlan\'s dissent', 'Lone dissent in Plessy v. Ferguson warning that the decision violated a "color-blind" Constitution and would breed lasting racial hostility.'],
            ['Northern Jim Crow (social practice)', 'Informal segregation, exclusion from skilled unions, and residential restrictions practiced across Northern and Midwestern cities despite state civil rights statutes.'],
            ['Redemption politics', 'Post-1877 Southern Democratic governance prioritizing white supremacy, low taxes for planters, and the dismantling of Reconstruction reforms.'],
            ['Exodusters (migration west)', 'Thousands of Black Southerners (led by figures like Benjamin "Pap" Singleton) who migrated from the Deep South to Kansas and western territories in 1879–1880 seeking land and safety.']
          ],
          ['hist-g11-u5-voter-drop-chart'],
          [
            P(
              'Plessy v. Ferguson Majority Opinion (1896) vs. Justice John Marshall Harlan\'s Dissent',
              'Supreme Court Opinions',
              'Analyze Justice Brown\'s distinction between civil and social equality alongside Justice Harlan\'s prophetic dissent warning that "our Constitution is color-blind" and comparing Plessy to Dred Scott.'
            )
          ]
        ),
        S(
          'Black Resistance, Education & Early Leadership',
          [
            'Black Americans countered Jim Crow by building HBCUs, the Black press & mutual aid societies, and Exoduster towns on the Great Plains, while figures like Robert Smalls & post-Reconstruction resistance defended voting rights and public schools in Southern legislatures well into the 1890s.',
            'Investigative journalist Ida B. Wells spearheaded an international anti-lynching campaign after the 1892 Memphis lynchings, using data to prove mob violence targeted successful Black businesses and political organizing.',
            'In the accommodation vs. agitation debate, Booker T. Washington\'s Atlanta Compromise (1895) at the Tuskegee Institute prioritized vocational training and economic self-help while deferring political confrontation.',
            'W.E.B. Du Bois countered in The Souls of Black Folk (1903) and the Niagara Movement (1905), arguing that a college-trained Talented Tenth must demand immediate political equality rather than surrender the ballot.'
          ],
          [
            ['Ida B. Wells', 'Investigative journalist whose anti-lynching pamphlets (Southern Horrors, The Red Record) exposed racial terror as an economic and political weapon.'],
            ['Booker T. Washington', 'Founder of Tuskegee Institute and architect of the Atlanta Compromise, advocating industrial skills and gradual economic advancement.'],
            ['W.E.B. Du Bois', 'Harvard-educated sociologist and civil rights leader who rejected accommodationism and demanded immediate voting and civil rights.'],
            ['Tuskegee Institute', 'Alabama vocational and teacher-training institution built by Booker T. Washington into a flagship of Black self-help.'],
            ['HBCUs', 'Historically Black Colleges and Universities that trained Black educators, ministers, physicians, and civil rights advocates.'],
            ['anti-lynching campaign', 'Journalistic, economic boycott, and international speaking effort led by Ida B. Wells to end mob murder.'],
            ['Atlanta Compromise (1895)', 'Booker T. Washington\'s 1895 address proposing temporary acceptance of social segregation in exchange for economic and educational opportunity.'],
            ['The Souls of Black Folk', 'W.E.B. Du Bois\'s landmark 1903 book analyzing "double consciousness" and critiquing Washington\'s strategy.'],
            ['Talented Tenth', 'Du Bois\'s concept of a liberally educated Black leadership vanguard advocating full constitutional rights.'],
            ['Niagara Movement', '1905 civil rights coalition founded by Du Bois and allies demanding immediate abolition of segregation and disenfranchisement.'],
            ['Black press & mutual aid societies', 'Black-owned newspapers, churches, and benevolent orders that sustained community welfare, literacy, and political organizing.'],
            ['accommodation vs. agitation debate', 'Central late-19th-century ideological debate over whether Black Americans should prioritize gradual economic accommodation (Washington) or uncompromising political agitation (Du Bois, Wells).'],
            ['economic self-help vs. immediate political equality', 'Competing strategic priorities contrasting vocational enterprise and land/business ownership with immediate enforcement of the 14th and 15th Amendments.'],
            ['Robert Smalls & post-Reconstruction resistance', 'Continued Black electoral organizing, constitutional defense in the 1895 South Carolina convention, and local boycotts led by veterans like Robert Smalls after 1877.'],
            ['Exoduster towns', 'All-Black agricultural settlements such as Nicodemus, Kansas, founded by Exodusters seeking autonomous land ownership and freedom from Redeemer violence.']
          ],
          ['hist-g11-u5-timeline'],
          [
            P(
              'Booker T. Washington\'s Atlanta Compromise (1895) vs. W.E.B. Du Bois & Ida B. Wells',
              'Speeches & Investigative Journalism',
              'Compare Washington\'s call for industrial cooperation with Du Bois\'s insistence on the ballot and higher education and Wells\'s data-driven indictment of lynching.'
            )
          ]
        )
      ]
    )
  ]
};
