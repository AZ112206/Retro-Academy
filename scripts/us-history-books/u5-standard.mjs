// u5-standard.mjs — Grade 11 U.S. History [Standard], Unit 5
// Unit 5: Reconstruction & the Rise of Jim Crow (1865 – 1898)
// 2 chapters (Ch. 14–15), 4 sections. Clear narrative, core vocabulary, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 5: Reconstruction & the Rise of Jim Crow',
  summary:
    'How competing plans between Presidents Lincoln and Johnson and Radical Republicans reshaped citizenship and voting rights through the 13th, 14th, and 15th Amendments; how sharecropping, white supremacist violence, and Northern retreat ended Reconstruction in 1877; and how Jim Crow laws, disenfranchisement, and Plessy v. Ferguson prompted Black resistance, institution-building, and early civil rights leadership.',
  chapters: [
    C(
      'Presidential & Radical Reconstruction (1865 – 1877)',
      'How did competing visions of Reconstruction—between presidents, Congress, and formerly enslaved Americans—reshape citizenship and voting rights after the Civil War?',
      R({
        vocabCheck: [
          'Reconstruction',
          'Black Codes',
          'Freedmen\'s Bureau',
          '14th Amendment',
          '15th Amendment',
          'sharecropping',
          'Compromise of 1877'
        ],
        checkUnderstanding: [
          'Why did Radical Republicans clash with President Andrew Johnson over the Black Codes and the Freedmen\'s Bureau?',
          'How did the 13th, 14th, and 15th Amendments each expand freedom, citizenship, and voting rights?',
          'How did sharecropping and Ku Klux Klan violence limit the gains of Reconstruction before federal troops were withdrawn in 1877?'
        ],
        discussion: [
          'If you were a formerly enslaved person in 1865, what would matter most to your family\'s freedom—land ownership, legal citizenship, voting rights, or schools—and why?'
        ]
      }),
      [
        S(
          'Competing Plans & the Reconstruction Amendments',
          [
            'Reconstruction (1865–1877) was the effort to rebuild the Union, define the legal status of four million formerly enslaved people, and decide how former Confederate states would re-enter Congress.',
            'President Andrew Johnson favored quick readmission with minimal federal protection, allowing Southern legislatures to pass Black Codes that restricted Black movement, labor, and legal rights.',
            'Outraged by the Black Codes, Radical Republicans in Congress took charge, strengthened the Freedmen\'s Bureau to provide schools, legal aid, and relief, and divided the South into five military districts.',
            'Congress passed three Reconstruction Amendments: the 13th Amendment abolished slavery nationwide, the 14th Amendment guaranteed birthright citizenship and equal protection, and the 15th Amendment barred states from denying the vote based on race.'
          ],
          [
            ['Reconstruction', 'The period from 1865 to 1877 when the federal government worked to readmit former Confederate states and define the civil and political rights of formerly enslaved people.'],
            ['Andrew Johnson', 'Vice President who became president after Lincoln\'s assassination in 1865; favored lenient terms for former Confederates and clashed repeatedly with Congress.'],
            ['Black Codes', 'State laws passed across the South in 1865–1866 that restricted the freedom, movement, and labor contracts of formerly enslaved people.'],
            ['Freedmen\'s Bureau', 'Federal agency created in 1865 to provide food, medical care, schools, and legal help to formerly enslaved people and displaced Southerners.'],
            ['13th Amendment', 'Constitutional amendment ratified in December 1865 that abolished slavery and involuntary servitude throughout the entire United States.'],
            ['14th Amendment', 'Constitutional amendment ratified in 1868 that granted citizenship to all persons born or naturalized in the U.S. and guaranteed equal protection of the laws.'],
            ['15th Amendment', 'Constitutional amendment ratified in 1870 that prohibited denying citizens the right to vote based on race, color, or previous condition of servitude.'],
            ['Radical Republicans', 'Faction of the Republican Party in Congress that pushed for full civil rights, Black male voting, and strict conditions on former Confederate states.']
          ],
          ['hist-g11-u5-recon-districts-map'],
          [
            P(
              'The 14th Amendment (1868) vs. Mississippi Black Codes (1865) & Charles Sumner\'s Equality Speech',
              'Constitutional Text & Legislative Debate',
              'Compare the 14th Amendment\'s promise of equal protection with Mississippi laws barring Black people from owning land or testifying against whites, alongside Senator Charles Sumner\'s call for full civic equality.'
            )
          ]
        ),
        S(
          'Black Freedom, Backlash & the Compromise of 1877',
          [
            'During Reconstruction, Black Americans built independent churches, schools, and political organizations, electing Black legislators and working alongside Southern white Republicans (scalawags) and Northern newcomers (carpetbaggers).',
            'Because the federal government did not redistribute plantation land, most freedpeople and many poor white farmers entered sharecropping—working a landlord\'s plot in exchange for a share of the crop while falling into recurring debt for supplies.',
            'White supremacist groups led by the Ku Klux Klan (KKK) used night-riding terror, arson, and assassination to suppress Black voters and Republican officials until President Ulysses S. Grant deployed federal force to break the Klan.',
            'Economic panic and growing Northern weariness ended federal intervention: in the Compromise of 1877, disputed 1876 presidential election returns were settled by awarding Rutherford B. Hayes the presidency in exchange for having federal troops withdrawn from the last Southern statehouses.'
          ],
          [
            ['sharecropping', 'Agricultural system in which a landowner provided land, seed, and tools to a farmer in exchange for a large share of the harvest, often trapping families in debt.'],
            ['Ku Klux Klan (KKK)', 'White supremacist terrorist organization founded in Tennessee in 1865 that used violence and intimidation to destroy Black political power and restore white rule.'],
            ['carpetbaggers', 'Derogatory term used by white Southerners for Northerners who moved South during Reconstruction as teachers, businesspeople, or officials.'],
            ['scalawags', 'Derogatory term used by white Southerners for white Southerners who joined the Republican Party and supported Reconstruction.'],
            ['Ulysses S. Grant', 'Union general and 18th U.S. President (1869–1877) who signed enforcement laws and used federal troops to crush the first Ku Klux Klan.'],
            ['Compromise of 1877', 'Informal political deal that resolved the disputed 1876 presidential election by giving Rutherford B. Hayes the White House in return for ending federal Reconstruction in the South.'],
            ['federal troops withdrawn', 'The removal of the last remaining U.S. Army garrisons from Southern state capitals in 1877, leaving Black citizens without federal protection.']
          ],
          ['hist-g11-u5-sharecropping-diagram', 'hist-g11-u5-nast-cartoon'],
          [
            P(
              'Thomas Nast, "The Union as It Was" (1874) & Freedmen\'s Accounts of Sharecropping',
              'Political Cartoon & Oral History',
              'Nast\'s Harper\'s Weekly cartoon warns that KKK and White League terror made life "worse than slavery," while freedpeople\'s accounts describe how rigged store ledgers kept sharecroppers indebted.'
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
          'Jim Crow laws',
          'poll taxes',
          'literacy tests',
          'Plessy v. Ferguson (1896)',
          'Ida B. Wells',
          'Booker T. Washington',
          'W.E.B. Du Bois'
        ],
        checkUnderstanding: [
          'How did poll taxes, literacy tests, and the grandfather clause take away Black men\'s votes without directly mentioning race?',
          'Why is it inaccurate to say Plessy v. Ferguson created segregation, and how did the ruling affect the "equal" part of "separate but equal"?',
          'How did Ida B. Wells, Booker T. Washington, and W.E.B. Du Bois offer different strategies for resisting Jim Crow and advancing Black Americans?'
        ],
        discussion: [
          'Compare Booker T. Washington\'s focus on vocational training and economic self-help with W.E.B. Du Bois\'s demand for immediate civil rights and higher education—which approach made more sense under Jim Crow?'
        ]
      }),
      [
        S(
          'Jim Crow Laws, Disenfranchisement & Plessy v. Ferguson',
          [
            'After 1877, Southern white Democrats passed Jim Crow laws requiring racial segregation in trains, schools, parks, and public buildings while using poll taxes, biased literacy tests, and the grandfather clause to strip Black men of the vote.',
            'Importantly, Plessy v. Ferguson (1896) did not create segregation—it upheld existing Southern Jim Crow laws in a 7–1 Supreme Court ruling after Homer Plessy and New Orleans\'s Citizens\' Committee staged a test case against Louisiana\'s Separate Car Act.',
            'The Court\'s "separate but equal" doctrine legalized nationwide segregation, yet the "equal" half of "separate but equal" went unenforced for nearly 60 years until Brown v. Board of Education (1954).'
          ],
          [
            ['Jim Crow laws', 'State and local statutes enacted across the South from the 1870s onward that mandated racial segregation in public facilities, schools, and transportation.'],
            ['segregation', 'The enforced separation of racial groups in schools, housing, transportation, and public spaces.'],
            ['poll taxes', 'Fees charged to citizens before they could vote, designed to prevent poor Black and white Southerners from casting ballots.'],
            ['literacy tests', 'Difficult reading and constitutional interpretation exams administered unfairly by registrars to disqualify Black voters.'],
            ['grandfather clause', 'Rule allowing men to vote even if they failed literacy or property tests if their grandfathers had been eligible to vote before 1867—exempting poor whites while excluding Black citizens.'],
            ['Plessy v. Ferguson (1896)', 'Landmark 7–1 Supreme Court decision upholding Louisiana\'s segregated railcars and establishing the "separate but equal" doctrine.'],
            ['"separate but equal"', 'Legal doctrine from Plessy v. Ferguson claiming racial segregation was constitutional as long as facilities were supposedly equal—though Black facilities were routinely underfunded.']
          ],
          [],
          [
            P(
              'Plessy v. Ferguson Majority Opinion (1896) vs. Justice John Marshall Harlan\'s Dissent',
              'Supreme Court Opinions',
              'Justice Henry Billings Brown argues that separate railcars do not stamp Black citizens with inferiority, while Justice Harlan\'s lone dissent warns that "our Constitution is color-blind" and predicts lasting racial conflict.'
            )
          ]
        ),
        S(
          'Black Resistance, Education & Early Leadership',
          [
            'Even under Jim Crow terror, Black Americans built resilient communities around HBCUs, churches, newspapers, and mutual aid societies.',
            'Journalist Ida B. Wells risked her life documenting lynchings across the South in an international anti-lynching campaign that exposed mob violence as an attack on Black economic and political success.',
            'Educator Booker T. Washington built the Tuskegee Institute and urged Black Southerners to focus first on vocational skills and economic independence, while scholar W.E.B. Du Bois insisted on full political rights, higher education, and relentless protest against inequality.'
          ],
          [
            ['Ida B. Wells', 'Investigative journalist and activist who led a courageous national and international anti-lynching campaign in the 1890s.'],
            ['Booker T. Washington', 'Founder of Tuskegee Institute who promoted vocational education, land ownership, and gradual economic progress over immediate political confrontation.'],
            ['W.E.B. Du Bois', 'Harvard-trained historian and sociologist who demanded immediate civil rights, voting equality, and liberal arts education for Black leaders.'],
            ['Tuskegee Institute', 'Vocational and teacher-training school in Alabama founded in 1881 and led by Booker T. Washington.'],
            ['HBCUs', 'Historically Black Colleges and Universities—such as Howard, Fisk, and Atlanta University—established during and after Reconstruction to train Black teachers, doctors, and leaders.'],
            ['anti-lynching campaign', 'Organized journalism, boycotts, and speaking tours led by Ida B. Wells to expose and end extrajudicial racial killings.']
          ],
          [],
          [
            P(
              'Booker T. Washington\'s Atlanta Compromise (1895) vs. W.E.B. Du Bois & Ida B. Wells',
              'Speeches & Investigative Journalism',
              'Washington urges Black Southerners to "cast down your bucket" in agriculture and trades, whereas Du Bois calls for fearless agitation for the ballot and Wells exposes the economic motives behind lynching.'
            )
          ]
        )
      ]
    )
  ]
};
