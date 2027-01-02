// u5-honors.mjs — Grade 11 U.S. History [Honors], Unit 5
// Unit 5: Reconstruction & the Rise of Jim Crow (1865 – 1898)
// 2 chapters (Ch. 14–15), 4 sections. Causation, primary-source comparison, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Reconstruction & the Rise of Jim Crow',
  summary:
    'An investigation of Reconstruction and its dismantling from 1865 to 1898: how Presidential Reconstruction clashed with Radical Republicans over the Black Codes, Civil Rights Act of 1866, and the 14th and 15th Amendments; how sharecropping, the crop-lien system, Redeemer violence, and Northern fatigue produced the Compromise of 1877; and how Southern disenfranchisement, Jim Crow statutes, and Plessy v. Ferguson spurred Black institution-building and competing strategies of resistance.',
  chapters: [
    C(
      'Presidential & Radical Reconstruction (1865 – 1877)',
      'How did competing visions of Reconstruction—between presidents, Congress, and formerly enslaved Americans—reshape citizenship and voting rights after the Civil War?',
      R({
        vocabCheck: [
          'Presidential Reconstruction',
          'Wade-Davis Bill (1864)',
          'Black Codes',
          'Civil Rights Act of 1866',
          'Reconstruction Acts (1867)',
          'impeachment of Andrew Johnson',
          'crop-lien system',
          'Enforcement Acts',
          'Colfax Massacre (1873)',
          'Compromise of 1877'
        ],
        timelineOrder: [
          '1864–1865: Congress passes the Wade-Davis Bill (pocket-vetoed by Lincoln), the 13th Amendment abolishes slavery, and Andrew Johnson launches Presidential Reconstruction.',
          '1865–1866: Southern legislatures enact Black Codes; Congress responds by expanding the Freedmen\'s Bureau and passing the Civil Rights Act of 1866 over Johnson\'s veto.',
          '1867–1868: The Reconstruction Acts (1867) create five military districts, the House votes for the impeachment of Andrew Johnson over the Tenure of Office Act, and states ratify the 14th Amendment.',
          '1870–1873: The 15th Amendment guarantees Black male voting, Congress passes Enforcement Acts against the KKK, and the Colfax Massacre (1873) and Panic of 1873 weaken Northern resolve.',
          '1877: In the Compromise of 1877, federal troops are withdrawn from the remaining Southern capitals, allowing Redeemers to consolidate control.'
        ],
        visualAnalysis: [
          'Examine the Reconstruction Plans Comparison Matrix (hist-g11-u5-plans-matrix) and the Five Military Reconstruction Districts map (hist-g11-u5-recon-districts-map): Why did Tennessee avoid military rule in 1867, and how did Congressional requirements for readmission differ from Johnson\'s Presidential Reconstruction?'
        ],
        checkUnderstanding: [
          'Why did Moderate and Radical Republicans unite to override Andrew Johnson\'s vetoes of the Freedmen\'s Bureau extension and the Civil Rights Act of 1866?',
          'How did the 14th and 15th Amendments transform federal authority over state citizenship and voting laws?',
          'Why did the sharecropping and crop-lien system trap freedpeople and poor whites in debt even after slavery ended?',
          'How did the Panic of 1873, Northern fatigue, and paramilitary groups like the White League pave the way for the Compromise of 1877?'
        ],
        discussion: [
          'Why did Radical Republicans stop short of redistributing confiscated Confederate land to freedpeople, and how might "40 acres and a mule" have changed Reconstruction\'s outcome?',
          'Evaluate the impeachment of Andrew Johnson: Was Congress defending constitutional Reconstruction or setting a dangerous precedent of using impeachment for political disputes?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast Andrew Johnson\'s Presidential Reconstruction with the Radical Republicans\' Congressional Reconstruction across two dimensions: (1) requirements for Southern state readmission and (2) civil and voting rights for formerly enslaved Americans.'
      }),
      [
        S(
          'Competing Plans & the Reconstruction Amendments',
          [
            'Even before Appomattox, Lincoln\'s lenient 10% Plan clashed with Congress\'s stricter Wade-Davis Bill (1864); after Lincoln\'s assassination, Andrew Johnson\'s Presidential Reconstruction pardoned thousands of former Confederates and left Southern states free to pass repressive Black Codes.',
            'Moderate and Radical Republicans joined forces in 1866 to renew the Freedmen\'s Bureau and enact the Civil Rights Act of 1866 over Johnson\'s veto, then enshrined birthright citizenship and equal protection into the 14th Amendment.',
            'With the Reconstruction Acts (1867), Congress dissolved Johnson\'s state governments, placed ten states into five military districts, and required new state constitutions protecting Black male suffrage before readmission.',
            'When Johnson tried to fire Secretary of War Edwin Stanton in defiance of the Tenure of Office Act, the House triggered the impeachment of Andrew Johnson (1868), falling one Senate vote short of removal; shortly after, the 15th Amendment barred racial voting discrimination.'
          ],
          [
            ['Reconstruction', 'The era (1865–1877) of rebuilding the Union, defining freedom and citizenship for four million emancipated Black Americans, and remaking Southern politics.'],
            ['Andrew Johnson', '17th U.S. President (1865–1869), a Tennessee Unionist whose leniency toward former Confederates and vetoes of civil rights bills united Congress against him.'],
            ['Black Codes', '1865–1866 Southern state laws restricting Black land ownership, vagrancy, gun ownership, and labor mobility in an effort to recreate plantation control.'],
            ['Freedmen\'s Bureau', 'Federal agency established in 1865 that built thousands of schools, negotiated labor contracts, and aided formerly enslaved people and poor whites.'],
            ['13th Amendment', '1865 constitutional amendment abolishing slavery and involuntary servitude everywhere in the United States, except as punishment for a crime.'],
            ['14th Amendment', '1868 amendment establishing birthright citizenship, due process, and equal protection of the laws against state infringement.'],
            ['15th Amendment', '1870 amendment barring federal and state governments from denying the vote based on race, color, or previous condition of servitude.'],
            ['Radical Republicans', 'Congressional Republicans led by Thaddeus Stevens and Charles Sumner who demanded federal protection for Black civil and political equality.'],
            ['Presidential Reconstruction', '1865–1866 phase under Andrew Johnson that rapidly restored Southern state governments with minimal federal protections for freedpeople.'],
            ['Wade-Davis Bill (1864)', 'Wartime congressional bill requiring a majority of white male citizens in a Confederate state to take an ironclad loyalty oath; pocket-vetoed by Lincoln.'],
            ['Civil Rights Act of 1866', 'Landmark statute declaring all U.S.-born people citizens with equal legal rights to contract, sue, and own property—passed over Johnson\'s veto.'],
            ['Reconstruction Acts (1867)', 'Laws dividing ten former Confederate states into five military districts and requiring ratification of the 14th Amendment and Black male suffrage for readmission.'],
            ['Tenure of Office Act', '1867 law barring the president from removing Senate-confirmed officials without Senate approval, passed to protect Radical ally Edwin Stanton.'],
            ['impeachment of Andrew Johnson', '1868 House impeachment and Senate trial of President Johnson for violating the Tenure of Office Act; he survived removal by a single Senate vote.']
          ],
          ['hist-g11-u5-recon-districts-map', 'hist-g11-u5-plans-matrix'],
          [
            P(
              'The 14th Amendment (1868) vs. Mississippi Black Codes (1865) & Charles Sumner\'s Equality Speech',
              'Constitutional Text & Legislative Debate',
              'Contrast the 14th Amendment\'s guarantee of equal protection with Mississippi\'s vagrancy and labor laws, alongside Charles Sumner\'s argument that Reconstruction must secure full civic equality rather than half-measures.'
            )
          ]
        ),
        S(
          'Black Freedom, Backlash & the Compromise of 1877',
          [
            'Black Southerners voted in huge numbers, founded independent churches and schools, and built a multiracial Republican coalition alongside white Southern scalawags and Northern carpetbaggers.',
            'Without land reform, freedpeople and poor whites turned to sharecropping and tenant farming, borrowing supplies under the crop-lien system at steep interest rates that kept families tied to planters\' land.',
            'Paramilitary groups—including the Ku Klux Klan (KKK) and the White League—waged terror culminating in atrocities like the 1873 Colfax Massacre; although Ulysses S. Grant used the Enforcement Acts to break the KKK, the Panic of 1873 and deepening Northern fatigue eroded federal will.',
            'Southern Democrats calling themselves Redeemers regained statehouses through fraud and violence, and the Compromise of 1877 settled the disputed 1876 election by awarding Rutherford B. Hayes the presidency as federal troops were withdrawn from the South.'
          ],
          [
            ['sharecropping', 'Labor arrangement where landless farmers worked a landowner\'s plot for a share of the crop while buying food and tools on credit.'],
            ['Ku Klux Klan (KKK)', 'Secret white supremacist terror network founded in 1865 that targeted Black voters, teachers, and Republican officials.'],
            ['carpetbaggers', 'White Southern label for Northerners who moved South during Reconstruction as investors, Freedmen\'s Bureau agents, or politicians.'],
            ['scalawags', 'White Southern label for native white Southerners who backed the Republican Party and biracial Reconstruction governments.'],
            ['Ulysses S. Grant', '18th U.S. President (1869–1877) who championed the 15th Amendment and used federal prosecutions under the Enforcement Acts to suppress the KKK.'],
            ['Compromise of 1877', 'Unwritten bargain resolving the 1876 election deadlock by seating Republican Rutherford B. Hayes in exchange for ending federal military intervention in the South.'],
            ['federal troops withdrawn', 'The 1877 pullout of the remaining U.S. soldiers guarding Republican statehouses in South Carolina and Louisiana, marking Reconstruction\'s end.'],
            ['tenant farming', 'Agricultural system in which farmers rented land for cash or a fixed share of crops while generally owning their own tools and mules.'],
            ['crop-lien system', 'Credit mechanism allowing merchants and planters to place legal claims on a farmer\'s future harvest in exchange for high-interest supplies.'],
            ['Enforcement Acts', 'Three federal statutes (1870–1871) empowering President Grant to use federal courts and troops to prosecute KKK voter intimidation.'],
            ['White League', 'Armed white supremacist paramilitary group formed in Louisiana in 1874 that operated openly to overthrow Reconstruction governments.'],
            ['Colfax Massacre (1873)', 'Deadly Easter Sunday 1873 assault in Colfax, Louisiana, in which white militias killed dozens of Black defenders protecting a parish courthouse.'],
            ['Panic of 1873', 'Severe multi-year economic depression triggered by railroad and bank failures that shifted Northern attention away from Southern civil rights.'],
            ['Northern fatigue', 'Growing weariness among Northern voters and politicians by the mid-1870s over ongoing Southern violence, federal spending, and economic depression.'],
            ['Redeemers', 'Conservative white Southern Democrats who claimed to "redeem" the South from Reconstruction by restoring white supremacy and cutting public spending.']
          ],
          ['hist-g11-u5-sharecropping-diagram', 'hist-g11-u5-nast-cartoon'],
          [
            P(
              'Thomas Nast, "The Union as It Was" (1874) & Freedmen\'s Accounts of Sharecropping',
              'Political Cartoon & Oral Testimony',
              'Nast depicts the KKK and White League uniting above a threatened Black family to warn Northern voters against abandoning Reconstruction, while freedmen\'s testimonies expose how crop-lien ledgers replaced slavery with debt.'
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
          'Civil Rights Cases (1883)',
          'Jim Crow laws',
          'disenfranchisement (Mississippi Plan)',
          'Homer Plessy',
          'Separate Car Act (1890)',
          'de jure vs. de facto segregation',
          'Plessy v. Ferguson (1896)',
          'Atlanta Compromise (1895)',
          'The Souls of Black Folk',
          'Talented Tenth',
          'Niagara Movement'
        ],
        timelineOrder: [
          '1883: The Supreme Court\'s Civil Rights Cases (1883) strike down the Civil Rights Act of 1875, ruling the 14th Amendment bars state—not private—discrimination.',
          '1890: Louisiana passes the Separate Car Act (1890), and Mississippi adopts the disenfranchisement (Mississippi Plan) constitution using poll taxes and literacy tests.',
          '1892–1895: Ida B. Wells launches her anti-lynching campaign; Booker T. Washington delivers the Atlanta Compromise (1895) urging vocational self-help.',
          '1896: In Plessy v. Ferguson (1896), the Supreme Court upholds "separate but equal" 7–1 over Justice Harlan\'s dissent.',
          '1903–1905: W.E.B. Du Bois publishes The Souls of Black Folk and helps launch the Niagara Movement to demand full civil rights.'
        ],
        visualAnalysis: [
          'Examine the Mississippi Black Male Voter Registration chart (hist-g11-u5-voter-drop-chart): How steep was the drop from Reconstruction (1867–1875) to 1892, and which specific legal mechanisms in the 1890 Mississippi Plan produced this collapse without violating the wording of the 15th Amendment?'
        ],
        checkUnderstanding: [
          'How did the Civil Rights Cases (1883) and the Mississippi Plan (1890) work together to strip away federal protections for Black citizens?',
          'Why is it a misconception to say Plessy v. Ferguson (1896) created segregation, and how did the Citizens\' Committee and Homer Plessy challenge Louisiana\'s Separate Car Act?',
          'What is the difference between de jure vs. de facto segregation, and how did both operate in the late 19th-century United States?',
          'Compare how Booker T. Washington, W.E.B. Du Bois, and Ida B. Wells responded to Jim Crow segregation and racial violence.'
        ],
        discussion: [
          'Why did the "equal" requirement of "separate but equal" go unenforced for nearly 60 years after Plessy v. Ferguson (1896)?',
          'Was Booker T. Washington\'s Atlanta Compromise a pragmatic survival strategy for the Jim Crow South or a dangerous concession of constitutional rights?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast Booker T. Washington\'s Atlanta Compromise strategy with W.E.B. Du Bois\'s Talented Tenth and Niagara Movement approach, explaining how both leaders responded to disenfranchisement, segregation, and lynching.'
      }),
      [
        S(
          'Jim Crow Laws, Disenfranchisement & Plessy v. Ferguson',
          [
            'After the Supreme Court\'s Civil Rights Cases (1883) ruled that the 14th Amendment did not bar private businesses from discriminating, Southern states accelerated Jim Crow laws establishing de jure segregation across railcars, schools, and public accommodations, while Northern cities practiced de facto segregation in housing and jobs.',
            'Through the disenfranchisement (Mississippi Plan) of 1890, states combined poll taxes, biased literacy tests, and the grandfather clause with lynching and intimidation to slash Black voter registration without explicitly citing race.',
            'Crucially, Plessy v. Ferguson (1896) did not create segregation—it upheld existing Southern Jim Crow laws in a 7–1 decision after Homer Plessy and New Orleans\'s Citizens\' Committee deliberately challenged Louisiana\'s Separate Car Act (1890).',
            'By endorsing "separate but equal," the Court gave constitutional cover to Jim Crow; in practice, the "equal" half of "separate but equal" went unenforced for nearly 60 years until Brown v. Board of Education (1954).'
          ],
          [
            ['Jim Crow laws', 'State and municipal laws enacted across the South from the late 1870s through the 1900s mandating racial segregation in public life.'],
            ['segregation', 'Enforced separation of racial groups in schools, transportation, neighborhoods, and public spaces.'],
            ['poll taxes', 'Annual voting fees designed to price poor Black and white citizens out of the electorate.'],
            ['literacy tests', 'Subjectively graded reading and constitutional exams used by white registrars to reject Black voters.'],
            ['grandfather clause', 'Provision exempting men from literacy or property tests if their grandfathers could vote before 1867—shielding poor whites while excluding Black men.'],
            ['Plessy v. Ferguson (1896)', '7–1 Supreme Court ruling upholding Louisiana\'s Separate Car Act and validating "separate but equal" segregation.'],
            ['"separate but equal"', 'Judicial doctrine holding that racial segregation did not violate the 14th Amendment if facilities were nominally equal—though Black facilities were systematically underfunded.'],
            ['Civil Rights Cases (1883)', 'Group of Supreme Court decisions striking down the Civil Rights Act of 1875 and holding that the 14th Amendment barred state action, not private discrimination.'],
            ['lynching', 'Extrajudicial mob murder, often by hanging or burning, used as racial terror across the South to enforce white supremacy.'],
            ['disenfranchisement (Mississippi Plan)', 'Systematic removal of Black voting rights pioneered in Mississippi\'s 1890 constitution using poll taxes, literacy tests, and "understanding" clauses.'],
            ['Homer Plessy', 'New Orleans shoemaker of mixed heritage who volunteered in 1892 to sit in a "whites-only" railcar to test Louisiana\'s segregation law.'],
            ['Separate Car Act (1890)', 'Louisiana statute requiring "equal but separate accommodations" for white and Black railway passengers.'],
            ['de jure vs. de facto segregation', 'Distinction between segregation mandated by law (de jure, as in Southern Jim Crow statutes) and segregation enforced by custom, housing markets, and economics (de facto, common in the North).']
          ],
          ['hist-g11-u5-voter-drop-chart'],
          [
            P(
              'Plessy v. Ferguson Majority Opinion (1896) vs. Justice John Marshall Harlan\'s Dissent',
              'Supreme Court Opinions',
              'Compare Justice Brown\'s claim that segregation laws are reasonable police regulations with Justice Harlan\'s solitary dissent declaring "our Constitution is color-blind, and neither knows nor tolerates classes among citizens."'
            )
          ]
        ),
        S(
          'Black Resistance, Education & Early Leadership',
          [
            'Confronting Jim Crow, Black Americans strengthened HBCUs, the Black press & mutual aid societies, and churches as pillars of education, economic survival, and civic organizing.',
            'Journalist Ida B. Wells launched a fearless anti-lynching campaign after the 1892 lynching of three Memphis friends, using statistical evidence to prove lynching targeted Black economic independence rather than crime.',
            'At the 1895 Cotton States Exposition, Booker T. Washington of the Tuskegee Institute offered the Atlanta Compromise (1895), urging Black Southerners to accept temporary segregation in exchange for vocational education and economic opportunity.',
            'W.E.B. Du Bois challenged Washington in The Souls of Black Folk (1903), advocating a college-educated Talented Tenth to lead the fight for full citizenship and helping found the Niagara Movement (1905) to demand immediate voting and civil rights.'
          ],
          [
            ['Ida B. Wells', 'Memphis journalist and co-owner of Free Speech who documented lynchings across the South and campaigned against mob violence in the U.S. and Britain.'],
            ['Booker T. Washington', 'Founder of Tuskegee Institute and the era\'s most influential Black accommodationist leader, emphasizing industrial education and economic self-reliance.'],
            ['W.E.B. Du Bois', 'First Black Ph.D. from Harvard, sociologist, and civil rights leader who insisted on immediate political equality and higher education.'],
            ['Tuskegee Institute', 'Alabama normal and industrial school founded in 1881 and built by Booker T. Washington into a national center for vocational training.'],
            ['HBCUs', 'Historically Black Colleges and Universities that educated Black professionals, teachers, and civil rights leaders during and after Reconstruction.'],
            ['anti-lynching campaign', 'Publicity, investigative journalism, and boycott movement spearheaded by Ida B. Wells to expose and end racial terror.'],
            ['Atlanta Compromise (1895)', 'Speech by Booker T. Washington proposing that Black Americans focus on economic self-help and accept social segregation if granted fair wages and schooling.'],
            ['The Souls of Black Folk', '1903 collection of essays by W.E.B. Du Bois introducing the concept of "double consciousness" and critiquing Booker T. Washington\'s accommodationism.'],
            ['Talented Tenth', 'W.E.B. Du Bois\'s term for the educated minority of Black leaders trained in liberal arts colleges who would guide racial advancement.'],
            ['Niagara Movement', '1905 civil rights organization founded by W.E.B. Du Bois and William Monroe Trotter demanding an immediate end to segregation and disenfranchisement.'],
            ['Black press & mutual aid societies', 'Independent Black newspapers, fraternal orders, and benevolent societies that pooled resources, funded schools, and circulated news of resistance.']
          ],
          [],
          [
            P(
              'Booker T. Washington\'s Atlanta Compromise (1895) vs. W.E.B. Du Bois & Ida B. Wells',
              'Speeches & Investigative Journalism',
              'Contrast Washington\'s pragmatic call for economic cooperation ("in all things that are purely social we can be as separate as the fingers") with Du Bois\'s demand for the ballot and Wells\'s fearless exposure of lynching.'
            )
          ]
        )
      ]
    )
  ]
};
