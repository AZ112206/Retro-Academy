// u12-standard.mjs — Grade 11 U.S. History [Standard], Unit 12
// Unit 12: The 1960s, Civil Rights & Vietnam (1960 – 1975)
// 4 chapters (Ch. 34–37), 8 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 12: The 1960s, Civil Rights & Vietnam',
  summary:
    'How JFK\'s New Frontier and LBJ\'s Great Society expanded federal programs amid Cold War crises; how Civil Rights activists dismantled legal segregation while Black Power debated new paths; how the Vietnam War fractured public trust; and how feminist, Chicano, Indigenous, environmental, and youth movements reshaped American society.',
  chapters: [
    C(
      'JFK, LBJ & the Cold War Brink (1960 – 1968)',
      'How did the Kennedy and Johnson administrations pursue both ambitious domestic reform and high-stakes Cold War containment?',
      R({
        vocabCheck: [
          'John F. Kennedy (JFK)',
          'New Frontier',
          'Bay of Pigs (1961)',
          'Cuban Missile Crisis (1962)',
          'Lyndon B. Johnson (LBJ)',
          'Great Society',
          'Medicare',
          'Miranda v. Arizona (1966)'
        ],
        checkUnderstanding: [
          'How did the Election of 1960 (TV debates) elect JFK, and how did he respond to the Bay of Pigs (1961), Berlin Wall (1961), and Cuban Missile Crisis (1962)?',
          'How did LBJ\'s Great Society—including the War on Poverty, Medicare, Medicaid, Head Start, and Immigration Act of 1965—expand the federal safety net?',
          'How did the Warren Court expand rights for accused citizens in cases like Miranda v. Arizona (1966)?'
        ],
        discussion: [
          'Why did the Great Society cut poverty significantly in the 1960s while still drawing sharp criticism from conservatives?'
        ]
      }),
      [
        S(
          'JFK\'s New Frontier & the Cuban Missile Crisis',
          [
            'In the Election of 1960 (TV debates), Democrat John F. Kennedy (JFK) narrowly defeated Richard Nixon, launching his New Frontier agenda with the Peace Corps and a Space Race (moon goal) to land Americans on the Moon.',
            'Abroad, Kennedy suffered a humiliating defeat in the 1961 CIA-backed Bay of Pigs (1961) invasion of Cuba and watched East Germany erect the Berlin Wall (1961).',
            'In October 1962, U.S. spy planes spotted Soviet nuclear missiles in Cuba, sparking the 13-day Cuban Missile Crisis (1962)—resolved peacefully through a U.S. naval blockade and diplomacy—just a year before the 1963 JFK assassination (1963) in Dallas.'
          ],
          [
            ['John F. Kennedy (JFK)', '35th U.S. President (1961–1963) whose youthful image and Cold War crises defined the early 1960s.'],
            ['Election of 1960 (TV debates)', 'First televised presidential debates, helping JFK win a razor-thin victory over Richard Nixon.'],
            ['New Frontier', 'JFK\'s domestic and global program calling for space exploration, civil rights, and aid to developing nations.'],
            ['Peace Corps', '1961 volunteer program sending Americans abroad to teach, farm, and build clinics in developing countries.'],
            ['Space Race (moon goal)', 'JFK\'s 1961 pledge to land an American on the Moon before 1970, achieved by Apollo 11 in 1969.'],
            ['Bay of Pigs (1961)', 'Failed 1961 CIA-backed invasion of Cuba by anti-Castro exiles that embarrassed the Kennedy administration.'],
            ['Berlin Wall (1961)', 'Concrete barrier built by East Germany in August 1961 to stop citizens from fleeing to West Berlin.'],
            ['Cuban Missile Crisis (1962)', 'October 1962 nuclear standoff over Soviet missiles in Cuba, resolved when Moscow withdrew missiles in exchange for a U.S. non-invasion pledge.'],
            ['JFK assassination (1963)', 'November 22, 1963 murder of President Kennedy in Dallas, Texas, elevating Vice President Lyndon B. Johnson.']
          ],
          ['hist-g11-u12-cuban-missile-map'],
          [
            P(
              'JFK\'s Inaugural Address (*"Ask Not..."*, 1961) & Cuban Missile Crisis Correspondence (1962)',
              'Inaugural Speech & Diplomatic Letters',
              'Kennedy urges Americans to "bear any burden" for liberty, while 1962 crisis letters show Kennedy and Khrushchev stepping back from nuclear catastrophe.'
            )
          ]
        ),
        S(
          'LBJ\'s Great Society & the Warren Court',
          [
            'Stepping into the presidency, Lyndon B. Johnson (LBJ) pushed through an ambitious Great Society legislative agenda aimed at ending poverty and racial injustice.',
            'LBJ\'s War on Poverty funded Head Start for preschoolers, job training, Medicare for seniors, and Medicaid for low-income families, while the Immigration Act of 1965 ended the 1924 racial quotas.',
            'Meanwhile, Chief Justice Earl Warren\'s Warren Court expanded constitutional protections for defendants—ruling in Miranda v. Arizona (1966) that police must inform suspects of their right to remain silent and have a lawyer.'
          ],
          [
            ['Lyndon B. Johnson (LBJ)', '36th U.S. President (1963–1969) who passed landmark civil rights and Great Society laws while escalating the Vietnam War.'],
            ['Great Society', 'LBJ\'s sweeping 1964–1966 domestic program targeting poverty, healthcare, education, and civil rights.'],
            ['War on Poverty', '1964 initiative creating Head Start, Job Corps, and community action agencies to fight poverty.'],
            ['Medicare', '1965 federal health insurance program for Americans aged 65 and older.'],
            ['Medicaid', '1965 joint federal-state health insurance program for low-income families and individuals.'],
            ['Head Start', 'Great Society preschool program preparing children from low-income families for school.'],
            ['Immigration Act of 1965', 'Law abolishing the 1924 national-origin quotas and opening immigration from Asia, Latin America, and Africa.'],
            ['Warren Court', 'Supreme Court under Chief Justice Earl Warren (1953–1969) known for expanding civil rights, voting equality, and defendants\' rights.'],
            ['Miranda v. Arizona (1966)', '1966 Supreme Court ruling requiring police to inform arrested suspects of their constitutional rights before questioning.']
          ],
          [],
          [
            P(
              'LBJ\'s Great Society Speech (1964) vs. Barry Goldwater\'s Conservative Critique',
              'University Address & Political Book',
              'Johnson calls on America to use its abundance to end poverty and build better schools, while Senator Goldwater warns big government threatens individual freedom.'
            )
          ]
        )
      ]
    ),
    C(
      'The Peak Civil Rights Movement & Black Power (1960 – 1968)',
      'How did grassroots activists force the federal government to dismantle legal segregation—and why did the movement split over strategy after 1965?',
      R({
        vocabCheck: [
          'sit-ins (Greensboro)',
          'SNCC',
          'Freedom Rides',
          'March on Washington (1963)',
          'Civil Rights Act of 1964',
          'Voting Rights Act of 1965',
          'Malcolm X',
          'Black Power'
        ],
        checkUnderstanding: [
          'How did sit-ins (Greensboro), SNCC, CORE, Freedom Rides, and the Birmingham Campaign build pressure for the March on Washington (1963) and Civil Rights Act of 1964?',
          'How did the Selma to Montgomery marches lead to the Voting Rights Act of 1965?',
          'Why did leaders like Malcolm X, Stokely Carmichael, and the Black Panther Party embrace Black Power after the Watts Rebellion (1965) and the 1968 tragedies?'
        ],
        discussion: [
          'Compare Martin Luther King Jr.\'s nonviolent integration strategy with Malcolm X\'s focus on self-defense and Black pride—why did both appeal to different people?'
        ]
      }),
      [
        S(
          'Nonviolent Direct Action & Landmark Laws',
          [
            'In 1960, four Black college students launched sit-ins (Greensboro) at a segregated lunch counter, inspiring young activists to form SNCC alongside CORE, which organized integrated 1961 Freedom Rides across Southern bus lines.',
            'During the 1963 Birmingham Campaign, police dogs and fire hoses used against peaceful demonstrators shocked television viewers before 250,000 people rallied at the March on Washington (1963) to hear MLK Jr.\'s "I Have a Dream" speech.',
            'These protests forced Congress to pass the Civil Rights Act of 1964 banning public segregation, and after the 1965 Selma to Montgomery marches, the Voting Rights Act of 1965 protecting Black voting rights.'
          ],
          [
            ['sit-ins (Greensboro)', '1960 nonviolent protest by Black college students sitting at a whites-only Woolworth\'s lunch counter in North Carolina.'],
            ['SNCC', 'Student Nonviolent Coordinating Committee, youth-led civil rights group organizing sit-ins and Southern voter drives.'],
            ['CORE', 'Congress of Racial Equality, interracial group that launched the 1961 Freedom Rides.'],
            ['Freedom Rides', '1961 integrated bus trips testing Supreme Court bans on segregated interstate bus terminals.'],
            ['Birmingham Campaign', '1963 SCLC nonviolent protests in Alabama met by brutal police force, swaying national opinion.'],
            ['March on Washington (1963)', 'August 1963 rally of 250,000 Americans demanding jobs and freedom at the Lincoln Memorial.'],
            ['"I Have a Dream"', 'MLK Jr.\'s iconic March on Washington speech envisioning racial equality and justice.'],
            ['Civil Rights Act of 1964', 'Landmark federal law outlawing segregation in public accommodations and banning employment discrimination.'],
            ['Selma to Montgomery', '1965 voting-rights marches in Alabama that overcame violent police attacks to win federal voting protection.'],
            ['Voting Rights Act of 1965', '1965 law banning literacy tests and authorizing federal oversight of Southern voter registration.']
          ],
          ['hist-g11-u12-civil-rights-timeline-map'],
          [
            P(
              'MLK\'s *"Letter from Birmingham Jail"* (1963) & Fannie Lou Hamer\'s 1964 DNC Testimony',
              'Prison Letter & Convention Testimony',
              'King explains why citizens have a moral duty to disobey unjust laws, while sharecropper Fannie Lou Hamer describes being beaten for trying to register to vote in Mississippi.'
            )
          ]
        ),
        S(
          'Malcolm X, Black Power & 1968',
          [
            'Even after legal segregation fell, poverty, police brutality, and segregated housing sparked anger in Northern and Western cities, erupting in the 1965 Watts Rebellion (1965) in Los Angeles.',
            'Leaders such as Malcolm X and SNCC\'s Stokely Carmichael urged Black Power—emphasizing racial pride, self-defense, and community control—while the Black Panther Party organized free breakfast programs and armed neighborhood patrols.',
            'The turbulent year of 1968 brought deep national grief with the MLK assassination (1968) in April and the RFK assassination (1968) in June.'
          ],
          [
            ['Malcolm X', 'Charismatic Black nationalist leader who urged self-defense, racial pride, and human rights before his 1965 assassination.'],
            ['Black Power', '1960s movement calling for Black political self-determination, economic independence, and cultural pride.'],
            ['Stokely Carmichael', 'SNCC chairman who popularized the slogan "Black Power" in 1966.'],
            ['Black Panther Party', 'Organization founded in Oakland in 1966 combining community survival programs with armed self-defense against police brutality.'],
            ['Watts Rebellion (1965)', 'Six-day 1965 uprising in Los Angeles sparked by police brutality and urban poverty, leaving 34 dead.'],
            ['MLK assassination (1968)', 'April 4, 1968 murder of Martin Luther King Jr. in Memphis, sparking grief and unrest in over 100 cities.'],
            ['RFK assassination (1968)', 'June 1968 murder of Democratic presidential candidate Robert F. Kennedy in Los Angeles.']
          ],
          [],
          [
            P(
              'MLK\'s Integrationist Vision vs. Malcolm X\'s *"The Ballot or the Bullet"* (1964)',
              'Speeches',
              'King appeals to American constitutional ideals through nonviolence, while Malcolm X warns Black citizens must secure voting rights or self-defense against systemic racism.'
            )
          ]
        )
      ]
    ),
    C(
      'The Vietnam War & Domestic Turmoil (1964 – 1975)',
      'Why did U.S. containment escalate into a protracted war in Vietnam, and how did the war fracture American politics and public trust?',
      R({
        vocabCheck: [
          'Vietnam War',
          'domino theory',
          'Gulf of Tonkin Resolution (1964)',
          'Tet Offensive (1968)',
          'antiwar movement',
          'Pentagon Papers (1971)',
          'Vietnamization',
          'War Powers Act (1973)'
        ],
        checkUnderstanding: [
          'How did the domino theory and Gulf of Tonkin Resolution (1964) lead to massive U.S. escalation against Ho Chi Minh and the Viet Cong?',
          'Why did the 1968 Tet Offensive (1968) and Walter Cronkite\'s broadcast undermine support for the war?',
          'How did Kent State (1970), the Pentagon Papers (1971), Vietnamization, the Fall of Saigon (1975), and the War Powers Act (1973) reflect the war\'s political impact?'
        ],
        discussion: [
          'Why did the War Powers Act (1973) try to limit presidential war-making after the Gulf of Tonkin Resolution?'
        ]
      }),
      [
        S(
          'Escalation, the Draft & the Tet Offensive',
          [
            'Fearing the domino theory—that one communist victory would topple neighboring nations—U.S. leaders backed South Vietnam against North Vietnamese leader Ho Chi Minh and southern Viet Cong guerrillas.',
            'After reported naval clashes in 1964, Congress passed the Gulf of Tonkin Resolution (1964), giving LBJ broad power to escalate the Vietnam War with over 500,000 U.S. troops, defoliants like Agent Orange, and fiery napalm.',
            'In January 1968, North Vietnam\'s surprise Tet Offensive (1968) shocked Americans who had been told victory was near—prompting trusted news anchor Walter Cronkite to declare the war stalemated.'
          ],
          [
            ['Vietnam War', 'Long Cold War conflict (1955–1975) pitting U.S.-backed South Vietnam against communist North Vietnam and Viet Cong insurgents.'],
            ['domino theory', 'Cold War belief that if one country fell to communism, neighboring nations would soon follow.'],
            ['Ho Chi Minh', 'Vietnamese nationalist and communist leader who fought French colonialism and led North Vietnam.'],
            ['Viet Cong', 'Communist-led guerrilla fighters inside South Vietnam allied with North Vietnam.'],
            ['Gulf of Tonkin Resolution (1964)', '1964 congressional measure authorizing President Johnson to use military force in Vietnam without a formal declaration of war.'],
            ['Agent Orange', 'Toxic chemical herbicide sprayed by U.S. planes to strip jungle cover, causing severe health and environmental harm.'],
            ['napalm', 'Jellied gasoline weapon dropped in airstrikes that caused devastating burns.'],
            ['Tet Offensive (1968)', 'January 1968 coordinated attack by North Vietnamese and Viet Cong forces across South Vietnam that shattered U.S. public confidence.'],
            ['Walter Cronkite', 'Respected CBS news anchor whose 1968 broadcast calling Vietnam a stalemate swayed public opinion and LBJ.']
          ],
          ['hist-g11-u12-vietnam-war-map'],
          [
            P(
              'LBJ\'s Gulf of Tonkin Defense (1964) vs. MLK Jr.\'s *"Beyond Vietnam"* Speech (1967)',
              'Presidential Address & Antiwar Sermon',
              'Johnson frames U.S. intervention as defending South Vietnamese freedom, while King argues the war drains antipoverty funds and inflicts immense suffering on Vietnamese civilians.'
            )
          ]
        ),
        S(
          'Antiwar Protests, Vietnamization & Legacy',
          [
            'At home, the antiwar movement divided hawks vs. doves, erupting in tragedy when National Guardsmen killed four students during protests at Kent State (1970) in Ohio.',
            'Public trust fell further in 1971 when the leaked Pentagon Papers (1971) revealed years of government deception about the war\'s progress.',
            'President Nixon pursued Vietnamization—gradually withdrawing U.S. troops—leading to the 1973 Paris Peace Accords (1973), the congressional War Powers Act (1973), and finally the communist Fall of Saigon (1975).'
          ],
          [
            ['antiwar movement', 'Nationwide 1960s–1970s protest movement of students, veterans, and clergy demanding U.S. withdrawal from Vietnam.'],
            ['hawks vs. doves', 'Cold War labels for supporters of escalating military force in Vietnam (hawks) versus advocates of withdrawal and diplomacy (doves).'],
            ['Kent State (1970)', 'May 1970 shooting by Ohio National Guardsmen that killed four Kent State University students protesting the Cambodia invasion.'],
            ['Pentagon Papers (1971)', 'Classified Defense Department study leaked by Daniel Ellsberg exposing decades of official dishonesty about Vietnam.'],
            ['Vietnamization', 'Nixon\'s policy of training South Vietnamese forces to take over fighting while withdrawing U.S. ground troops.'],
            ['Paris Peace Accords (1973)', '1973 ceasefire agreement ending direct U.S. military involvement in Vietnam.'],
            ['Fall of Saigon (1975)', 'April 1975 capture of South Vietnam\'s capital by North Vietnamese forces, reunifying Vietnam under communist rule.'],
            ['War Powers Act (1973)', '1973 federal law requiring presidents to notify Congress within 48 hours of sending troops abroad and obtain approval within 60 days.']
          ],
          [],
          [
            P(
              'Nixon\'s *"Silent Majority"* Speech (1969) vs. John Kerry\'s Senate Testimony (1971)',
              'Presidential Address & Veteran Testimony',
              'Nixon appeals to quiet Americans to support gradual withdrawal with honor, while veteran John Kerry asks Congress "how do you ask a man to be the last man to die for a mistake?"'
            )
          ]
        )
      ]
    ),
    C(
      'Expanding Rights Movements & Counterculture (1960 – 1975)',
      'How did the African American Civil Rights Movement inspire parallel struggles for gender, Latino, Indigenous, environmental, and LGBTQ+ rights?',
      R({
        vocabCheck: [
          'Betty Friedan (The Feminine Mystique)',
          'Title IX (1972)',
          'Cesar Chavez',
          'American Indian Movement (AIM)',
          'Earth Day (1970)',
          'EPA',
          'counterculture',
          'SDS (Students for a Democratic Society)'
        ],
        checkUnderstanding: [
          'How did Betty Friedan (The Feminine Mystique), NOW, and Title IX (1972) expand women\'s opportunities in education and work?',
          'How did Cesar Chavez and the UFW (grape boycott) and the American Indian Movement (AIM) fight for dignity and treaty rights, while Earth Day (1970) and the EPA launched modern environmentalism?',
          'How did hippies, Woodstock (1969), the generation gap, and SDS (Students for a Democratic Society) reflect 1960s youth rebellion?'
        ],
        discussion: [
          'How did the tactics of the Black Civil Rights Movement—boycotts, marches, and legal challenges—inspire women, farmworkers, Indigenous activists, and students?'
        ]
      }),
      [
        S(
          'Feminism, Chicano, Indigenous & Environmental Movements',
          [
            'Inspired by Civil Rights, Betty Friedan (The Feminine Mystique) helped found NOW to challenge workplace discrimination, winning Title IX (1972) banning sex discrimination in federally funded schools and sports.',
            'In California, Cesar Chavez and Dolores Huerta led the UFW (grape boycott) to win better wages and safety for migrant farmworkers, while the American Indian Movement (AIM) protested poverty and broken federal treaties.',
            'Growing alarm over polluted rivers and air also sparked the first Earth Day (1970) and creation of the federal EPA (Environmental Protection Agency).'
          ],
          [
            ['Betty Friedan (The Feminine Mystique)', '1963 book challenging the idea that women could only find fulfillment as suburban homemakers, sparking second-wave feminism.'],
            ['NOW', 'National Organization for Women, founded in 1966 to campaign for equal pay, jobs, and legal rights.'],
            ['Title IX (1972)', '1972 federal law prohibiting sex discrimination in any education program receiving federal funds, transforming women\'s athletics and college access.'],
            ['Cesar Chavez', 'Mexican American labor leader who co-founded the United Farm Workers and championed nonviolent boycotts.'],
            ['UFW (grape boycott)', '1965–1970 United Farm Workers strike and national consumer boycott that won union contracts for California grape pickers.'],
            ['American Indian Movement (AIM)', 'Activist organization founded in 1968 advocating Indigenous sovereignty, treaty rights, and cultural pride.'],
            ['Earth Day (1970)', 'April 22, 1970 nationwide teach-in and rally of 20 million Americans launching modern environmentalism.'],
            ['EPA', 'Environmental Protection Agency, created in 1970 to enforce federal air, water, and antipollution standards.']
          ],
          [],
          [
            P(
              'Cesar Chavez\'s *"Wrath of Grapes"* Address & Betty Friedan vs. Phyllis Schlafly on the ERA',
              'Labor Speech & Constitutional Debate',
              'Chavez highlights pesticide dangers facing farmworker families, while Friedan and conservative Phyllis Schlafly debate whether the Equal Rights Amendment helps or harms women.'
            )
          ]
        ),
        S(
          'Youth Culture & the 1960s Counterculture',
          [
            'With millions of Baby Boomers entering college, a sharp generation gap emerged between youth and older Americans.',
            'Politically, SDS (Students for a Democratic Society) issued the Port Huron Statement calling for "participatory democracy" and led campus antiwar protests.',
            'Culturally, the counterculture of hippies rejected materialism and suburban conformity through communal living, rock music, and the 1969 Woodstock (1969) festival.'
          ],
          [
            ['counterculture', '1960s youth movement rejecting mainstream consumerism, corporate careers, and traditional social rules.'],
            ['hippies', 'Participants in the 1960s counterculture known for long hair, peace symbols, rock music, and communal lifestyles.'],
            ['Woodstock (1969)', 'Iconic three-day 1969 music and arts festival in upstate New York drawing over 400,000 young people.'],
            ['generation gap', 'Sharp 1960s divide in values, politics, music, and morals between Baby Boomer youth and their parents.'],
            ['SDS (Students for a Democratic Society)', 'Leading New Left student organization campaigning for civil rights, campus free speech, and ending the Vietnam War.'],
            ['Port Huron Statement', '1962 founding manifesto of SDS criticizing Cold War militarism and calling for participatory democracy.']
          ],
          [],
          [
            P(
              'Port Huron Statement Excerpt (1962) vs. 1960s Mainstream Editorial Critique',
              'Student Manifesto & Newspaper Editorial',
              'SDS students declare "we are people of this generation, bred in at least modest comfort, looking uncomfortably to the world we inherit," while critics condemn campus disruption.'
            )
          ]
        )
      ]
    )
  ]
};
