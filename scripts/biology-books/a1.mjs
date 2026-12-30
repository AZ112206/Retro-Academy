// advanced.part1.mjs — Advanced Biology Units 1–2 (Chapters 1–4, 8 sections).
const S = (title, facts, vocab, formulas, examples, problems, figures = [], extra = {}) => ({
  title, facts, vocab, formulas, examples, problems, figures, ...extra
});
const C = (title, sections) => ({ title, sections });

export const unitsPart1 = [
  {
    title: 'Unit 1: Biomolecules, Thermodynamics & Enzyme Kinetics',
    summary: 'Use statistics and water chemistry to study macromolecular architecture, free energy, and enzyme kinetics.',
    chapters: [
      C('Scientific Inquiry, Biostatistics & Water Chemistry', [
        S('Experimental Design, Null Hypotheses & Biostatistics',
          [
            'A strong experiment tests one independent variable, keeps control variables constant, includes positive and negative controls, and repeats trials to reduce random error.',
            'The null hypothesis states there is no effect or no difference; the alternative hypothesis states there is an effect or a difference.',
            'Standard deviation measures spread around the mean, while the standard error of the mean (SEM) measures how precisely the sample mean estimates the true mean.',
            'A 95% confidence interval is approximately the sample mean plus or minus two SEMs, and it shows the range likely to contain the true mean.',
            'Statistical significance and p-values help decide whether observed differences are unlikely under the null hypothesis; falsifiability and emergent properties are central to scientific reasoning.'
          ],
          [
            ['null hypothesis', 'A statement that there is no real difference or effect between groups.'],
            ['alternative hypothesis', 'A statement that there is a real difference or effect.'],
            ['positive control', 'A group that should give a known positive result, proving the test works.'],
            ['negative control', 'A group that should give no result, proving the test does not react to the wrong thing.'],
            ['confounding variable', 'An extra factor that changes with the independent variable and can distort the result.'],
            ['sample size', 'The number of individuals or replicates used in a study.'],
            ['mean', 'The sum of values divided by the number of values.'],
            ['standard deviation', 'A measure of how spread out data are around the mean.'],
            ['standard error of the mean (SEM)', 's divided by the square root of n; it estimates how far the sample mean may be from the true mean.'],
            ['95% confidence interval', 'Approximately the mean plus or minus two SEMs; the range likely to contain the true mean.'],
            ['statistical significance', 'A result unlikely enough under the null hypothesis to be considered real.'],
            ['p-value', 'The probability of seeing the data if the null hypothesis were true.'],
            ['falsifiability', 'The ability of a hypothesis to be tested and possibly shown false.'],
            ['emergent properties', 'New properties that appear when parts combine into a larger system.']
          ],
          [
            ['Mean', 'x̄ = Σx / n', String.raw`\bar{x} = \dfrac{\sum x_i}{n}`, 'x_i = each measurement, n = sample size.'],
            ['Sample Standard Deviation', 's = sqrt(Σ(x_i - x̄)^2 / (n - 1))', String.raw`s = \sqrt{\dfrac{\sum (x_i - \bar{x})^2}{n - 1}}`, 'Measures spread around the mean.'],
            ['SEM and 95% CI', 'SEM = s / sqrt(n); 95% CI ≈ x̄ ± 2 SEM', String.raw`\text{SEM} = \dfrac{s}{\sqrt{n}}, \quad \text{95\% CI} \approx \bar{x} \pm 2\,\text{SEM}`, 'SEM = standard error, CI = confidence interval.']
          ],
          [
            { title: 'Calculate SEM and 95% CI', prompt: 'A sample of 16 plants has mean height 12 cm and standard deviation 4 cm. Find SEM and the 95% CI.', steps: ['SEM = 4 / sqrt(16) = 4 / 4 = 1 cm.', '95% CI ≈ 12 ± 2(1) = 10 to 14 cm.'], answer: 'SEM = 1 cm; 95% CI = 10–14 cm' },
            { title: 'Interpret Overlapping Error Bars', prompt: 'Group A has mean 12 ± 1 cm and Group B has mean 14 ± 1 cm. Do the groups clearly differ?', steps: ['The error bars are 12 ± 1 and 14 ± 1, so they overlap from 13 to 13.', 'Overlapping ± SEM bars suggest the difference may not be statistically significant.'], answer: 'The groups may not differ significantly because the error bars overlap.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does the null hypothesis state?', c: ['A) There is a large effect', 'B) There is no effect or difference', 'C) The experiment failed', 'D) The sample size is too small'], a: 'B) There is no effect or difference', s: 'The null hypothesis is the no-effect baseline.' },
            { d: 'medium', t: 'calculation', p: 'A sample of 25 cells has standard deviation 5 µm. Find the SEM.', a: '1 µm', s: 'SEM = 5 / sqrt(25) = 5 / 5 = 1 µm.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a larger sample size make SEM smaller?', a: 'Because SEM = s / sqrt(n), so increasing n increases the denominator and decreases the error.', s: 'More replicates improve precision.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: A treatment group has mean 18 ± 2 units and a control group has mean 12 ± 2 units. Explain how to interpret these data and whether the groups likely differ.', a: 'The means differ by 6 units, but the ± 2 SEM intervals overlap (16–20 vs 10–14 do not overlap), so the groups likely differ; calculate exact p-values for a formal test.', s: 'Compare means and error bars, then note that formal p-value testing confirms significance.' },
            { d: 'medium', t: 'short_answer', p: 'What does falsifiability mean for a hypothesis?', a: 'A hypothesis must be testable in a way that could show it is wrong.', s: 'Untestable claims are not scientific hypotheses.' }
          ],
          ['bio-adv-ci-bars'],
          {
            overview: [
              'Advanced experiments test one independent variable at a time and use controls to make results trustworthy. A positive control proves the test can detect an effect, while a negative control proves it does not react to the wrong factor.',
              'Biostatistics turns raw data into evidence. The mean summarizes central tendency, standard deviation shows spread, SEM shows precision, and a 95% confidence interval shows the range likely to contain the true mean.',
              'Scientists use the null and alternative hypotheses to ask whether a difference is real. Error bars of about two SEMs help judge whether groups differ, and p-values measure how surprising the data would be if the null hypothesis were true.'
            ],
            commonMisconceptions: [
              { myth: 'A hypothesis is just a guess.', reality: 'A hypothesis is a testable prediction based on observations and prior knowledge.' },
              { myth: 'Overlapping error bars always prove no difference.', reality: 'Overlapping bars suggest caution, but a formal statistical test is needed to decide significance.' }
            ],
            labOrDemo: {
              title: 'Catalase Rate with Error Bars',
              time: '45 min',
              materials: 'Hydrogen peroxide, potato discs, test tubes, stopwatch, ruler, graph paper',
              steps: [
                'Measure foam height every 10 seconds for three trials at two pH values.',
                'Calculate the mean and SEM for each group at each time.',
                'Graph mean foam height with ± 2 SEM error bars.',
                'Compare the bars and write a CER argument about pH and enzyme activity.',
                'Explain how larger sample size would change the error bars.'
              ],
              takeaway: 'Error bars show precision and help judge whether groups truly differ.'
            }
          }
        ),
        S('Water Chemistry, Carbon Skeletons & Functional Groups',
          [
            'Water is polar because oxygen is more electronegative than hydrogen, so water molecules form hydrogen bonds that give cohesion, adhesion, high specific heat, and evaporative cooling.',
            'The carbonic acid-bicarbonate system (H2CO3 ⇌ H+ + HCO3-) buffers blood and keeps pH near 7.4.',
            'Carbon skeletons vary in length, branching, rings, and double bonds, producing structural, cis-trans, and enantiomer isomers.',
            'The seven biological functional groups are hydroxyl (-OH), carbonyl (C=O), carboxyl (-COOH), amino (-NH2), sulfhydryl (-SH), phosphate (-PO4), and methyl (-CH3).',
            'pH = -log[H+] and pH + pOH = 14, so each pH unit is a tenfold change in hydrogen ion concentration.'
          ],
          [
            ['electronegativity', 'The tendency of an atom to pull shared electrons toward itself.'],
            ['hydrogen bond', 'A weak attraction between a slightly positive hydrogen atom and a slightly negative atom such as oxygen or nitrogen.'],
            ['cohesion', 'The attraction between water molecules.'],
            ['adhesion', 'The attraction between water and other surfaces.'],
            ['evaporative cooling', 'The removal of heat when water evaporates from a surface.'],
            ['heat of vaporization', 'The heat energy needed to convert liquid water to gas.'],
            ['molarity', 'Moles of solute per liter of solution.'],
            ['buffer', 'A substance that resists changes in pH when acid or base is added.'],
            ['structural isomer', 'Compounds with the same formula but different carbon skeletons.'],
            ['cis-trans isomer', 'Compounds with the same formula but different arrangement around a double bond.'],
            ['enantiomer', 'Mirror-image molecules that cannot be superimposed.'],
            ['hydroxyl', 'The -OH functional group.'],
            ['carbonyl', 'The C=O functional group.'],
            ['carboxyl', 'The -COOH functional group.'],
            ['amino', 'The -NH2 functional group.'],
            ['sulfhydryl', 'The -SH functional group.'],
            ['phosphate', 'The -PO4 functional group.'],
            ['methyl', 'The -CH3 functional group.']
          ],
          [
            ['pH', 'pH = -log[H+]', String.raw`\text{pH} = -\log[\text{H}^+]`, 'Each pH unit is a tenfold change in H+ concentration.'],
            ['pH and pOH', 'pH + pOH = 14', String.raw`\text{pH} + \text{pOH} = 14`, 'At 25 °C the two values always sum to 14.']
          ],
          [
            { title: 'Compare H+ Concentration', prompt: 'Solution A has pH 4 and solution B has pH 6. How many times more H+ does A have?', steps: ['Each pH unit is a 10-fold change.', 'The difference is 2 units, so the factor is 10^2 = 100.'], answer: '100 times more H+' },
            { title: 'Buffer a pH Shift', prompt: 'Why does blood use the carbonic acid-bicarbonate buffer instead of plain water?', steps: ['Plain water changes pH sharply when acid or base is added.', 'The buffer pair H2CO3/HCO3- absorbs or releases H+ to keep pH near 7.4.'], answer: 'The buffer resists pH change far better than water.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which atom makes water polar?', c: ['A) Hydrogen', 'B) Oxygen', 'C) Carbon', 'D) Nitrogen'], a: 'B) Oxygen', s: 'Oxygen is more electronegative and pulls electrons toward itself.' },
            { d: 'medium', t: 'calculation', p: 'A solution has pH 3. What is its pOH?', a: '11', s: 'pH + pOH = 14, so pOH = 14 - 3 = 11.' },
            { d: 'medium', t: 'short_answer', p: 'Why do enantiomers matter in biology?', a: 'Mirror-image molecules can have different biological effects because enzymes and receptors are shape-specific.', s: 'Shape-specific binding makes enantiomers biologically distinct.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how the seven functional groups give biological molecules their chemical properties.', a: 'Hydroxyl and carboxyl groups make molecules polar and acidic; amino groups are basic; sulfhydryl forms disulfide bridges; phosphate carries energy and negative charge; carbonyl and methyl groups affect shape and hydrophobicity.', s: 'Connect each functional group to a chemical property or biological role.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between cohesion and adhesion?', a: 'Cohesion is water sticking to water; adhesion is water sticking to other surfaces.', s: 'Cohesion is water-water attraction; adhesion is water-surface attraction.' }
          ],
          ['bio-adv-functional-groups'],
          {
            overview: [
              'Water is polar because oxygen is more electronegative than hydrogen. This polarity lets water form hydrogen bonds, giving cohesion, adhesion, high specific heat, and evaporative cooling.',
              'Carbon skeletons and functional groups determine the properties of biological molecules. Isomers show that the same formula can have different structures and functions.',
              'Blood pH stays near 7.4 because the carbonic acid-bicarbonate buffer absorbs or releases H+. pH and pOH are logarithmic, so small pH changes represent large H+ changes.'
            ],
            commonMisconceptions: [
              { myth: 'Water is nonpolar.', reality: 'Water is polar because oxygen pulls shared electrons toward itself.' },
              { myth: 'Buffers stop all pH change.', reality: 'Buffers resist pH change but cannot prevent it completely.' }
            ],
            labOrDemo: {
              title: 'Buffer Capacity Test',
              time: '30 min',
              materials: 'pH meter or pH paper, water, buffer solution, 0.1 M HCl, 0.1 M NaOH, beakers, droppers',
              steps: [
                'Measure the pH of 20 mL of water and 20 mL of buffer.',
                'Add one drop of HCl to each and record the pH change.',
                'Repeat with one drop of NaOH on fresh samples.',
                'Compare how much each solution resists pH change.',
                'Explain how buffers protect cells from pH swings.'
              ],
              takeaway: 'A buffer resists pH change far better than plain water.'
            }
          }
        )
      ]),
      C('Macromolecular Architecture & Enzyme Kinetics', [
        S('Macromolecules, Stereochemistry & Protein Folding',
          [
            'Carbohydrates are built from monosaccharides joined by glycosidic bonds; starch and glycogen store energy, while cellulose and chitin give structure.',
            'Alpha glycosidic linkages in starch are digestible by humans, but beta linkages in cellulose are not, even though both are glucose polymers.',
            'Lipids include triacylglycerols for energy storage, phospholipids for membranes, and steroids for signaling; cis and trans fatty acids differ in shape and packing.',
            'Protein folding depends on R-group chemistry: nonpolar, polar, acidic, and basic side chains interact through hydrophobic interactions, ionic bonds, and disulfide bridges, often assisted by chaperonins.',
            'Nucleic acids are polymers of nucleotides joined by phosphodiester linkages, and antiparallel strands make complementary base pairing possible.'
          ],
          [
            ['alpha-glycosidic linkage', 'A glycosidic bond with alpha stereochemistry, as in starch.'],
            ['beta-glycosidic linkage', 'A glycosidic bond with beta stereochemistry, as in cellulose.'],
            ['triacylglycerol', 'A lipid made of glycerol and three fatty acids used for energy storage.'],
            ['phospholipid', 'An amphipathic lipid with a phosphate head and two fatty acid tails.'],
            ['amphipathic', 'Having both a hydrophilic and a hydrophobic part.'],
            ['steroid', 'A lipid with four fused carbon rings, such as cholesterol.'],
            ['peptide bond', 'The covalent bond that joins amino acids in a polypeptide.'],
            ['R-group (side chain)', 'The variable part of an amino acid that determines its chemical properties.'],
            ['disulfide bridge', 'A covalent bond between two cysteine side chains that stabilizes protein shape.'],
            ['alpha-helix', 'A coiled secondary structure stabilized by hydrogen bonds.'],
            ['beta-pleated sheet', 'A sheet-like secondary structure stabilized by hydrogen bonds.'],
            ['hydrophobic interaction', 'The clustering of nonpolar groups away from water.'],
            ['chaperonin', 'A protein complex that helps other proteins fold correctly.'],
            ['antiparallel', 'Running in opposite directions, as in DNA strands.'],
            ['phosphodiester linkage', 'The covalent bond that joins nucleotides in a nucleic acid.']
          ],
          [
            ['Peptide Bond Count', 'bonds = amino acids - 1', String.raw`\text{bonds} = n - 1`, 'n = number of amino acids in one chain.'],
            ['Protein Structure Levels', 'primary -> secondary -> tertiary -> quaternary', String.raw`1^\circ \rightarrow 2^\circ \rightarrow 3^\circ \rightarrow 4^\circ`, 'Sequence folds into local structures, 3D shape, and multi-chain complexes.']
          ],
          [
            { title: 'Compare Starch and Cellulose', prompt: 'Both starch and cellulose are glucose polymers. Why can humans digest starch but not cellulose?', steps: ['Starch has alpha-glycosidic linkages that human enzymes can break.', 'Cellulose has beta-glycosidic linkages that human digestive enzymes cannot cleave.'], answer: 'The alpha vs beta linkage geometry differs.' },
            { title: 'Explain Chaperonin Function', prompt: 'A misfolded protein is trapped inside a chaperonin barrel. What happens next?', steps: ['The barrel provides a protected space for folding.', 'The protein folds into its native shape and is released.'], answer: 'The protein folds correctly and is released.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which linkage makes cellulose indigestible to humans?', c: ['A) Alpha-glycosidic', 'B) Beta-glycosidic', 'C) Peptide', 'D) Phosphodiester'], a: 'B) Beta-glycosidic', s: 'Beta linkages cannot be cleaved by human enzymes.' },
            { d: 'medium', t: 'calculation', p: 'A polypeptide has 80 amino acids. How many peptide bonds does it contain?', a: '79', s: 'Bonds = n - 1 = 80 - 1 = 79.' },
            { d: 'medium', t: 'short_answer', p: 'Why are disulfide bridges stronger than hydrogen bonds?', a: 'Disulfide bridges are covalent bonds, while hydrogen bonds are weaker noncovalent attractions.', s: 'Covalent bonds are much stronger than hydrogen bonds.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how R-group chemistry drives protein folding and why a single amino acid change can cause disease.', a: 'R groups differ in polarity, charge, and size; hydrophobic R groups cluster inward, ionic and hydrogen bonds form, and disulfide bridges lock shape; changing one R group can disrupt these interactions and misfold the protein.', s: 'Connect R-group properties to folding interactions and functional shape.' },
            { d: 'medium', t: 'short_answer', p: 'What is the role of a chaperonin?', a: 'It provides a protected chamber that helps a polypeptide fold into its functional shape.', s: 'Chaperonins assist folding and prevent aggregation.' }
          ],
          ['bio-adv-chaperonin'],
          {
            overview: [
              'Macromolecular architecture depends on monomer chemistry and bond type. Carbohydrates, lipids, proteins, and nucleic acids are built from monomers joined by dehydration synthesis.',
              'Stereochemistry matters: alpha and beta glycosidic linkages give starch and cellulose different properties, and cis-trans fatty acids pack differently.',
              'Protein function depends on folding. R-group interactions, disulfide bridges, and chaperonins guide a polypeptide from a linear chain to a functional 3D shape.'
            ],
            commonMisconceptions: [
              { myth: 'All glucose polymers are digestible.', reality: 'Humans digest alpha linkages in starch but not beta linkages in cellulose.' },
              { myth: 'Proteins fold by themselves without help.', reality: 'Many proteins require chaperonins to fold correctly and avoid aggregation.' }
            ],
            labOrDemo: {
              title: 'Protein Folding and Denaturation',
              time: '30 min',
              materials: 'Egg white, heat source, vinegar, test tubes, stirring rod',
              steps: [
                'Place egg white in three test tubes.',
                'Heat one tube, add vinegar to another, and leave the third as a control.',
                'Observe changes in texture and opacity.',
                'Explain which bonds were broken in each case.',
                'Relate denaturation to loss of protein function.'
              ],
              takeaway: 'Heat and acid break bonds that maintain protein shape, causing denaturation.'
            }
          }
        ),
        S('Free Energy (ΔG), Coupling & Michaelis-Menten Kinetics',
          [
            'Exergonic reactions have negative ΔG and release free energy; endergonic reactions have positive ΔG and require energy input.',
            'ATP coupling links an exergonic reaction to an endergonic one so cells can build molecules and move substances.',
            'Activation energy is the energy barrier to reach the transition state; enzymes lower this barrier but do not change ΔG.',
            'Michaelis-Menten kinetics describes how reaction rate rises with substrate concentration toward Vmax, with Km as the substrate concentration at half Vmax.',
            'Competitive inhibitors raise Km, noncompetitive inhibitors lower Vmax, uncompetitive inhibitors lower both, and cooperativity produces sigmoid curves.'
          ],
          [
            ['free energy (G)', 'The energy available to do work in a system.'],
            ['exergonic', 'A reaction that releases free energy and has negative ΔG.'],
            ['endergonic', 'A reaction that requires free energy input and has positive ΔG.'],
            ['energy coupling', 'Using an exergonic reaction to drive an endergonic one.'],
            ['activation energy (Ea)', 'The minimum energy needed to start a reaction.'],
            ['transition state', 'The high-energy, unstable arrangement of atoms during a reaction.'],
            ['Vmax', 'The maximum reaction rate when all enzyme active sites are saturated.'],
            ['Km (Michaelis constant)', 'The substrate concentration at which reaction rate is half of Vmax.'],
            ['competitive inhibitor', 'A molecule that competes with substrate for the active site.'],
            ['noncompetitive inhibitor', 'A molecule that binds an allosteric site and lowers Vmax.'],
            ['allosteric regulation', 'Regulation of an enzyme by binding at a site other than the active site.'],
            ['cooperativity', 'Binding at one subunit increases activity at other subunits.'],
            ['feedback inhibition', 'A product inhibits an earlier enzyme in its own pathway.'],
            ['cofactor', 'A nonprotein helper, often a metal ion, needed for enzyme activity.'],
            ['coenzyme', 'An organic helper molecule, often derived from a vitamin, needed for enzyme activity.']
          ],
          [
            ['Gibbs Free Energy', 'ΔG = ΔH - TΔS', String.raw`\Delta G = \Delta H - T\Delta S`, 'ΔH = enthalpy change, T = temperature in K, ΔS = entropy change.'],
            ['Michaelis-Menten Equation', 'v0 = Vmax[S] / (Km + [S])', String.raw`v_0 = \dfrac{V_{\max}[S]}{K_m + [S]}`, 'v0 = initial rate, [S] = substrate concentration.']
          ],
          [
            { title: 'Calculate Reaction Rate', prompt: 'An enzyme has Vmax = 80 µmol/min and Km = 4 mM. Find v0 at [S] = 4 mM.', steps: ['Use v0 = Vmax[S] / (Km + [S]).', 'v0 = 80 × 4 / (4 + 4) = 320 / 8 = 40 µmol/min.'], answer: '40 µmol/min' },
            { title: 'Classify Inhibition', prompt: 'An inhibitor raises Km but leaves Vmax unchanged. What type is it?', steps: ['The inhibitor competes for the active site.', 'It can be overcome by high substrate, so Km rises but Vmax stays the same.'], answer: 'Competitive inhibitor' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'What does a negative ΔG indicate?', c: ['A) The reaction requires energy', 'B) The reaction releases free energy', 'C) The reaction is at equilibrium', 'D) The reaction cannot occur'], a: 'B) The reaction releases free energy', s: 'Negative ΔG means exergonic and spontaneous.' },
            { d: 'medium', t: 'calculation', p: 'An enzyme has Vmax = 60 µmol/min and Km = 2 mM. Calculate v0 at [S] = 4 mM.', a: '40 µmol/min', s: 'v0 = 60 × 4 / (2 + 4) = 240 / 6 = 40 µmol/min.' },
            { d: 'medium', t: 'short_answer', p: 'Why does a noncompetitive inhibitor lower Vmax?', a: 'It binds an allosteric site and changes the active site shape, so fewer functional enzymes are available at saturation.', s: 'Vmax falls because some active sites are disabled.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how a Michaelis-Menten curve changes when a competitive inhibitor is added.', a: 'The curve still reaches the same Vmax at high substrate, but it rises more slowly and Km increases because more substrate is needed for half-maximal rate.', s: 'Competitive inhibition raises Km but not Vmax.' },
            { d: 'medium', t: 'short_answer', p: 'How can an endergonic reaction occur in a cell?', a: 'It is coupled to an exergonic reaction, such as ATP hydrolysis, that provides the needed free energy.', s: 'Energy coupling drives unfavorable reactions.' }
          ],
          ['bio-adv-michaelis-menten'],
          {
            overview: [
              'Free energy determines whether a reaction can do work. Exergonic reactions release energy, endergonic reactions require energy, and ATP coupling connects the two.',
              'Enzymes lower activation energy but do not change ΔG. They speed reactions by stabilizing the transition state.',
              'Michaelis-Menten kinetics links substrate concentration to reaction rate. Vmax and Km describe saturation and affinity, while inhibitors and cooperativity modify the curve.'
            ],
            commonMisconceptions: [
              { myth: 'Enzymes make endergonic reactions spontaneous.', reality: 'Enzymes lower activation energy but cannot change ΔG; coupling to ATP makes endergonic reactions possible.' },
              { myth: 'Km is the same as Vmax.', reality: 'Km is a substrate concentration, while Vmax is a maximum rate.' }
            ],
            labOrDemo: {
              title: 'Enzyme Kinetics with Catalase',
              time: '40 min',
              materials: 'Hydrogen peroxide, catalase or potato extract, buffer solutions, spectrophotometer or ruler, timer',
              steps: [
                'Measure product formation at several substrate concentrations.',
                'Plot initial rate against substrate concentration.',
                'Estimate Vmax and Km from the curve.',
                'Repeat with a competitive inhibitor and compare curves.',
                'Explain why Vmax stays the same but Km rises.'
              ],
              takeaway: 'Michaelis-Menten curves show saturation, affinity, and inhibition effects.'
            }
          }
        )
      ])
    ]
  },
  {
    title: 'Unit 2: Cell Structure, Membrane Biophysics & Water Potential',
    summary: 'Analyze compartmentalization, organelle scaling, membrane biophysics, and quantitative water potential.',
    chapters: [
      C('Compartmentalization & Eukaryotic Organelles', [
        S('Endomembrane Trafficking & Cytoskeletal Motors',
          [
            'Cotranslational translocation sends proteins with signal peptides into the rough ER, where they fold and are modified.',
            'Vesicles bud from the ER, travel to the Golgi, and are modified by glycosylation before sorting to lysosomes, membranes, or secretion.',
            'The cytoskeleton contains microtubules, actin microfilaments, and intermediate filaments that support shape and move cargo.',
            'Kinesin and dynein are motor proteins that walk along microtubules; myosin walks along actin filaments.',
            'Lysosomes, peroxisomes, and the endomembrane system allow incompatible reactions to occur in separate compartments.'
          ],
          [
            ['endomembrane system', 'The network of membranes that makes, modifies, and ships proteins and lipids.'],
            ['signal peptide', 'A short amino acid sequence that directs a protein to the rough ER.'],
            ['rough ER', 'Endoplasmic reticulum with ribosomes that folds and modifies proteins.'],
            ['smooth ER', 'Endoplasmic reticulum without ribosomes that makes lipids and detoxifies.'],
            ['cisternal maturation', 'The idea that Golgi cisternae mature and move cargo forward.'],
            ['glycosylation', 'The addition of carbohydrate groups to proteins.'],
            ['lysosome', 'A vesicle with digestive enzymes.'],
            ['autophagy', 'The breakdown of a cell’s own components by lysosomes.'],
            ['peroxisome', 'An organelle that breaks down fatty acids and hydrogen peroxide.'],
            ['microtubule', 'A hollow cytoskeletal fiber made of tubulin.'],
            ['tubulin', 'The protein subunit of microtubules.'],
            ['centrosome', 'The microtubule-organizing center near the nucleus.'],
            ['actin microfilament', 'A thin cytoskeletal fiber made of actin.'],
            ['intermediate filament', 'A cytoskeletal fiber that provides mechanical strength.'],
            ['kinesin', 'A motor protein that moves cargo toward the plus end of microtubules.'],
            ['dynein', 'A motor protein that moves cargo toward the minus end of microtubules.']
          ],
          [
            ['Vesicle Trafficking', 'Rough ER -> Golgi -> Target membrane', String.raw`\text{Rough ER} \rightarrow \text{Golgi} \rightarrow \text{Target}`, 'Proteins move through the endomembrane system in this order.'],
            ['Motor Protein Step', 'ATP hydrolysis drives conformational change', String.raw`\text{ATP} \rightarrow \text{ADP} + P_i \rightarrow \text{step}`, 'Motor proteins use ATP to walk along cytoskeletal tracks.']
          ],
          [
            { title: 'Trace a Secreted Protein', prompt: 'Put these in order: Golgi, rough ER, ribosome, vesicle, plasma membrane.', steps: ['Ribosomes on the rough ER make the protein.', 'The rough ER folds it and a vesicle carries it to the Golgi.', 'The Golgi modifies and sorts it, and a vesicle carries it to the plasma membrane.'], answer: 'Ribosome -> rough ER -> vesicle -> Golgi -> vesicle -> plasma membrane' },
            { title: 'Predict Motor Protein Direction', prompt: 'A vesicle must move from the cell center to the periphery along a microtubule. Which motor is most likely used?', steps: ['Kinesin moves cargo toward the plus end, usually outward.', 'Dynein moves cargo inward toward the center.'], answer: 'Kinesin' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle modifies proteins with carbohydrates?', c: ['A) Lysosome', 'B) Golgi apparatus', 'C) Peroxisome', 'D) Smooth ER'], a: 'B) Golgi apparatus', s: 'The Golgi glycosylates proteins.' },
            { d: 'medium', t: 'calculation', p: 'If a motor protein takes 8 nm steps and moves 400 nm, how many steps did it take?', a: '50 steps', s: '400 / 8 = 50 steps.' },
            { d: 'medium', t: 'short_answer', p: 'Why does cotranslational translocation improve efficiency?', a: 'The ribosome docks on the ER so the growing protein enters the ER while it is still being made.', s: 'Translation and translocation happen together.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how compartmentalization and cytoskeletal motors work together to secrete a protein.', a: 'The rough ER folds the protein, vesicles carry it to the Golgi, glycosylation occurs, and motor proteins move vesicles along microtubules to the plasma membrane for exocytosis.', s: 'Trace ER -> Golgi -> vesicle -> motor -> membrane.' },
            { d: 'medium', t: 'short_answer', p: 'What is the difference between kinesin and dynein?', a: 'Kinesin usually moves cargo outward, while dynein moves cargo inward along microtubules.', s: 'They walk in opposite directions.' }
          ],
          ['bio-adv-motor-protein'],
          {
            overview: [
              'Compartmentalization separates cell processes into membrane-bound organelles. The endomembrane system makes, modifies, and ships proteins and lipids.',
              'Cytoskeletal motors move vesicles and organelles. Kinesin and dynein walk along microtubules, while myosin walks along actin.',
              'Signal peptides, glycosylation, and vesicular budding ensure that proteins reach the correct destination.'
            ],
            commonMisconceptions: [
              { myth: 'Vesicles move randomly through the cytoplasm.', reality: 'Motor proteins carry vesicles along cytoskeletal tracks to specific destinations.' },
              { myth: 'The Golgi only packages proteins.', reality: 'The Golgi also modifies proteins, especially by glycosylation.' }
            ],
            labOrDemo: {
              title: 'Model Vesicle Trafficking',
              time: '30 min',
              materials: 'Colored beads, string, paper organelle cutouts, tape, markers',
              steps: [
                'Build paper models of the rough ER, Golgi, and plasma membrane.',
                'Use beads as cargo moving between compartments.',
                'Use string to represent microtubule tracks.',
                'Move beads with a small model motor or fingers to show direction.',
                'Explain how a secreted protein reaches the cell surface.'
              ],
              takeaway: 'Vesicular trafficking is directed by motors and tracks.'
            }
          }
        ),
        S('Semiautonomous Organelles & Membrane-to-Volume Scaling',
          [
            'Mitochondria and chloroplasts are semiautonomous organelles with double membranes, circular DNA, and 70S ribosomes.',
            'Endosymbiotic theory is supported by their own genomes, ribosomes, binary fission, and double membranes.',
            'Mitochondrial cristae and chloroplast thylakoids increase membrane surface area for respiration and photosynthesis.',
            'Microvilli and other folds increase surface area without greatly increasing volume.',
            'For a sphere, SA:V = 4πr^2 / (4/3 πr^3) = 3/r, so smaller spheres have higher ratios.'
          ],
          [
            ['endosymbiotic theory', 'The theory that mitochondria and chloroplasts evolved from engulfed prokaryotes.'],
            ['horizontal gene transfer', 'Movement of genetic material between organisms other than by reproduction.'],
            ['cristae', 'The folded inner mitochondrial membrane that increases surface area.'],
            ['mitochondrial matrix', 'The fluid inside the inner mitochondrial membrane.'],
            ['intermembrane space', 'The space between the two mitochondrial membranes.'],
            ['thylakoid lumen', 'The space inside a thylakoid.'],
            ['stroma', 'The fluid inside a chloroplast.'],
            ['nucleoid', 'The region in a prokaryote where DNA is located.'],
            ['70S ribosome', 'The smaller ribosome found in prokaryotes and in mitochondria and chloroplasts.'],
            ['80S ribosome', 'The larger ribosome found in the eukaryotic cytoplasm.'],
            ['microvilli', 'Small membrane folds that increase surface area for absorption.'],
            ['extracellular matrix (ECM)', 'The material outside animal cells that supports and connects them.'],
            ['collagen', 'A strong protein fiber in the extracellular matrix.'],
            ['integrin', 'A membrane protein that connects the ECM to the cytoskeleton.']
          ],
          [
            ['SA:V for a Sphere', 'SA:V = 3 / r', String.raw`\text{SA:V}_{\text{sphere}} = \dfrac{4\pi r^2}{\frac{4}{3}\pi r^3} = \dfrac{3}{r}`, 'r = radius of the sphere.'],
            ['SA:V for a Cube', 'SA:V = 6 / s', String.raw`\text{SA:V}_{\text{cube}} = \dfrac{6s^2}{s^3} = \dfrac{6}{s}`, 's = side length of the cube.'],
            ['SA & Volume (Rectangular Solid)', 'SA = 2(lh + lw + wh) | V = lwh', String.raw`SA = 2(lh + lw + wh),\quad V = lwh`, 'l = length, w = width, h = height'],
            ['SA & Volume (Cylinder)', 'SA = 2πrh + 2πr² | V = πr²h', String.raw`SA = 2\pi rh + 2\pi r^2,\quad V = \pi r^2 h`, 'r = radius, h = height']
          ],
          [
            { title: 'Compare Spheres', prompt: 'Sphere A has radius 1 µm and sphere B has radius 3 µm. Compare their SA:V ratios.', steps: ['Sphere A: 3 / 1 = 3:1.', 'Sphere B: 3 / 3 = 1:1.', 'The smaller sphere has three times the ratio.'], answer: 'A = 3:1; B = 1:1' },
            { title: 'Explain Microvilli', prompt: 'Why do intestinal cells have microvilli?', steps: ['Microvilli increase membrane surface area.', 'More surface area allows faster nutrient absorption.'], answer: 'Microvilli increase SA:V for absorption.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which organelle has its own circular DNA?', c: ['A) Golgi apparatus', 'B) Mitochondrion', 'C) Lysosome', 'D) Peroxisome'], a: 'B) Mitochondrion', s: 'Mitochondria contain circular DNA.' },
            { d: 'medium', t: 'calculation', p: 'A sphere has radius 2 µm. Find its SA:V ratio.', a: '1.5:1', s: 'SA:V = 3 / 2 = 1.5:1.' },
            { d: 'medium', t: 'short_answer', p: 'Why do mitochondria have cristae?', a: 'Cristae increase inner membrane surface area for cellular respiration.', s: 'Folding increases area for enzymes.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Conceptual Analysis: Explain how endosymbiotic theory and SA:V scaling both relate to organelle structure.', a: 'Endosymbiosis gave mitochondria and chloroplasts double membranes and their own DNA, while SA:V scaling explains why their inner membranes are folded into cristae and thylakoids to increase reaction surface area.', s: 'Connect evolutionary origin to structural folding.' },
            { d: 'medium', t: 'short_answer', p: 'What evidence supports endosymbiotic theory?', a: 'Double membranes, circular DNA, 70S ribosomes, and binary fission.', s: 'These features resemble prokaryotes.' }
          ],
          ['bio-adv-sav-villi'],
          {
            overview: [
              'Mitochondria and chloroplasts are semiautonomous organelles with their own DNA and ribosomes. Their double membranes and binary fission support endosymbiotic theory.',
              'Folds such as cristae, thylakoids, and microvilli increase surface area without greatly increasing volume.',
              'Surface-area-to-volume ratio limits cell size. Smaller cells and folded membranes maintain efficient exchange.'
            ],
            commonMisconceptions: [
              { myth: 'Only animal cells have mitochondria.', reality: 'Plant cells also have mitochondria for cellular respiration.' },
              { myth: 'Larger cells are always more efficient.', reality: 'Larger cells have lower SA:V ratios and slower exchange.' }
            ],
            labOrDemo: {
              title: 'SA:V Diffusion Model',
              time: '30 min',
              materials: 'Agar cubes with indicator, acid solution, knife, ruler',
              steps: [
                'Cut agar cubes of side 1 cm, 2 cm, and 3 cm.',
                'Place them in acid solution for 10 minutes.',
                'Cut each cube and measure diffusion depth.',
                'Calculate SA:V for each cube.',
                'Explain why the smallest cube has the highest percentage of diffusion.'
              ],
              takeaway: 'Smaller cubes have higher SA:V ratios and diffuse more completely.'
            }
          }
        )
      ]),
      C('Membrane Biophysics, Osmoregulation & Water Potential', [
        S('Membrane Fluidity, Lipid Rafts & Passive/Active Transport',
          [
            'Unsaturated fatty acid tails have kinks that keep membranes fluid, while cholesterol buffers fluidity across temperatures.',
            'Lipid rafts are ordered membrane regions that concentrate signaling proteins.',
            'Aquaporins are channel proteins that let water cross membranes rapidly.',
            'Electrogenic pumps such as the Na+/K+ ATPase and H+ proton pump create membrane potential and electrochemical gradients.',
            'Secondary active transport uses one gradient to move another substance, as in the sucrose-H+ cotransporter.'
          ],
          [
            ['fluid mosaic model', 'The model of the membrane as a flexible bilayer with moving proteins.'],
            ['unsaturated tail', 'A fatty acid tail with double bonds that create kinks.'],
            ['cholesterol buffer', 'Cholesterol that stabilizes membrane fluidity across temperatures.'],
            ['lipid raft', 'An ordered membrane region that concentrates certain proteins.'],
            ['aquaporin', 'A channel protein that lets water cross the membrane quickly.'],
            ['gated channel', 'A channel that opens or closes in response to a signal.'],
            ['electrogenic pump', 'A pump that generates voltage across a membrane.'],
            ['membrane potential', 'The voltage difference across a membrane.'],
            ['electrochemical gradient', 'The combined effect of concentration and charge differences.'],
            ['sodium-potassium pump', 'A pump that moves 3 Na+ out and 2 K+ in per ATP.'],
            ['proton pump', 'A pump that moves H+ across a membrane.'],
            ['cotransport', 'Coupled movement of two substances across a membrane.'],
            ['receptor-mediated endocytosis', 'Uptake of specific molecules by receptor binding.'],
            ['pinocytosis', 'Cell drinking; uptake of fluid.'],
            ['phagocytosis', 'Cell eating; uptake of large particles.']
          ],
          [
            ['Membrane Potential Energy', 'ΔG = RT ln(C2 / C1)', String.raw`\Delta G = RT \ln\dfrac{C_2}{C_1}`, 'Free energy change for moving a substance between concentrations.'],
            ['Nernst Equation', 'E = (RT / zF) ln([ion]out / [ion]in)', String.raw`E = \dfrac{RT}{zF}\ln\dfrac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}`, 'Equilibrium potential for an ion across a membrane.']
          ],
          [
            { title: 'Distinguish Transport Types', prompt: 'The sodium-glucose cotransporter moves Na+ down its gradient and glucose against its gradient. What type is this?', steps: ['Direct ATP is not used by the cotransporter.', 'It uses the Na+ gradient made by the Na+/K+ pump.'], answer: 'Secondary active transport (cotransport)' },
            { title: 'Explain Lipid Rafts', prompt: 'Why are lipid rafts important for signaling?', steps: ['They concentrate signaling proteins in one membrane region.', 'This makes signal reception and transduction faster and more efficient.'], answer: 'They cluster signaling proteins for efficient transduction.' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Which pump is electrogenic?', c: ['A) Aquaporin', 'B) Sodium-potassium pump', 'C) Channel protein', 'D) Carrier protein'], a: 'B) Sodium-potassium pump', s: 'The Na+/K+ pump generates voltage.' },
            { d: 'medium', t: 'calculation', p: 'The Na+/K+ pump uses 1 ATP per cycle and moves 3 Na+ out. How many ATP are needed to move 15 Na+ out?', a: '5 ATP', s: '15 / 3 = 5 cycles = 5 ATP.' },
            { d: 'medium', t: 'short_answer', p: 'How does cholesterol buffer membrane fluidity?', a: 'At low temperatures it prevents tight packing; at high temperatures it limits excessive fluidity.', s: 'Cholesterol stabilizes fluidity across temperatures.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Data Analysis: Explain how a sucrose-H+ cotransporter can move sucrose against its gradient without directly using ATP.', a: 'The proton pump uses ATP to move H+ out, creating a proton gradient; the cotransporter lets H+ flow back in and couples that energy to sucrose uptake.', s: 'Secondary active transport uses the proton gradient.' },
            { d: 'medium', t: 'short_answer', p: 'What is a lipid raft?', a: 'An ordered membrane microdomain that concentrates signaling molecules.', s: 'Rafts cluster proteins for signaling.' }
          ],
          ['bio-adv-cotransport'],
          {
            overview: [
              'Membrane fluidity depends on fatty acid saturation and cholesterol. Unsaturated tails create kinks, and cholesterol buffers fluidity across temperatures.',
              'Transport can be passive or active. Channels and carriers allow facilitated diffusion, while pumps use ATP to move substances against gradients.',
              'Electrochemical gradients store energy. The Na+/K+ pump and proton pump create membrane potential, and cotransport uses those gradients to move other molecules.'
            ],
            commonMisconceptions: [
              { myth: 'Cholesterol only makes membranes rigid.', reality: 'Cholesterol buffers fluidity, increasing it when cold and decreasing it when hot.' },
              { myth: 'Active transport always moves substances out of the cell.', reality: 'Active transport can move substances in or out, depending on the pump.' }
            ],
            labOrDemo: {
              title: 'Osmosis and Membrane Transport Model',
              time: '35 min',
              materials: 'Dialysis tubing, starch solution, iodine, beakers, salt solutions',
              steps: [
                'Fill dialysis tubing with starch solution and place it in iodine.',
                'Observe color change inside the tubing.',
                'Repeat with salt solutions of different concentrations.',
                'Explain selective permeability and osmosis.',
                'Discuss how aquaporins speed water movement.'
              ],
              takeaway: 'Membranes are selectively permeable and water moves down its water potential gradient.'
            }
          }
        ),
        S('Water Potential (Ψ) Quantitative Analysis',
          [
            'Water potential (Ψ) predicts the direction of water movement: water moves from higher (less negative) to lower (more negative) Ψ.',
            'Total water potential is the sum of solute potential (Ψs) and pressure potential (Ψp): Ψ = Ψs + Ψp.',
            'Solute potential is Ψs = -iCRT, where i is the ionization constant, C is molarity, R = 0.0831 L·bar/(mol·K), and T is temperature in kelvin.',
            'Pure water at standard pressure has Ψ = 0, and adding solutes makes Ψs negative.',
            'Turgor pressure in plant cells is a positive Ψp; in hypertonic solutions cells lose water and may plasmolyze.'
          ],
          [
            ['water potential (Ψ)', 'The potential energy of water per unit volume that drives its movement.'],
            ['solute potential (Ψs)', 'The component of water potential caused by dissolved particles; always zero or negative.'],
            ['pressure potential (Ψp)', 'The component of water potential caused by physical pressure.'],
            ['ionization constant (i)', 'The number of particles a solute produces in solution.'],
            ['osmotic pressure', 'The pressure needed to stop osmosis.'],
            ['turgid', 'Firm because of high turgor pressure.'],
            ['flaccid', 'Limp because of low turgor pressure.'],
            ['plasmolysis', 'Shrinking of the cytoplasm away from the cell wall.'],
            ['crenation', 'Shrinking of an animal cell in a hypertonic solution.'],
            ['hemolysis', 'Bursting of an animal cell in a hypotonic solution.'],
            ['contractile vacuole', 'An organelle that pumps out excess water.'],
            ['osmoregulation', 'Control of water and solute balance.']
          ],
          [
            ['Water Potential', 'Ψ = Ψs + Ψp', String.raw`\Psi = \Psi_s + \Psi_p`, 'Ψ = water potential, Ψs = solute potential, Ψp = pressure potential.'],
            ['Solute Potential', 'Ψs = -iCRT', String.raw`\Psi_s = -iCRT`, 'i = ionization constant, C = molarity, R = 0.0831 L·bar/(mol·K), T = kelvin.']
          ],
          [
            { title: 'Calculate Solute Potential', prompt: 'A 0.2 M sugar solution is at 300 K. Calculate Ψs (i = 1).', steps: ['Ψs = -iCRT.', 'Ψs = -(1)(0.2)(0.0831)(300) = -4.986 bar.'], answer: 'Ψs ≈ -4.99 bar' },
            { title: 'Predict Water Movement', prompt: 'Cell A has Ψ = -2.0 bar and Cell B has Ψ = -5.0 bar. Which way does water move?', steps: ['Water moves from higher to lower water potential.', '-2.0 bar is higher than -5.0 bar.'], answer: 'From Cell A to Cell B' }
          ],
          [
            { d: 'easy', t: 'multiple_choice', p: 'Water moves from ____ water potential to ____ water potential.', c: ['A) lower; higher', 'B) higher; lower', 'C) zero; zero', 'D) negative; positive'], a: 'B) higher; lower', s: 'Water moves down the water potential gradient.' },
            { d: 'medium', t: 'calculation', p: 'A cell has Ψs = -6.0 bar and Ψp = 2.0 bar. Find Ψ.', a: '-4.0 bar', s: 'Ψ = -6.0 + 2.0 = -4.0 bar.' },
            { d: 'medium', t: 'short_answer', p: 'Why do plant cells not burst in pure water?', a: 'The cell wall resists expansion and creates turgor pressure that stops further water entry.', s: 'Turgor pressure balances water entry.' },
            { d: 'hard', t: 'frq', p: 'FRQ — Experimental Design: A student places potato cylinders in sucrose solutions and measures mass change. Explain how to determine the tissue water potential.', a: 'Plot percent mass change vs. solution water potential; the zero mass change point is where tissue and solution water potentials are equal; read that value as the tissue water potential.', s: 'The x-intercept represents equal water potential.' },
            { d: 'medium', t: 'short_answer', p: 'What happens to a plant cell in a hypertonic solution?', a: 'Water leaves the cell, turgor pressure falls, and the cell may plasmolyze.', s: 'Hypertonic solutions draw water out.' }
          ],
          ['bio-adv-water-pot-calc'],
          {
            overview: [
              'Water potential combines solute and pressure effects to predict osmosis. Water moves from higher (less negative) to lower (more negative) Ψ.',
              'Solute potential is always zero or negative and is calculated with Ψs = -iCRT. Pressure potential is positive in turgid plant cells.',
              'These calculations explain turgor, plasmolysis, and osmoregulation in plants and animals.'
            ],
            commonMisconceptions: [
              { myth: 'Water moves toward higher solute concentration because solutes attract water.', reality: 'Water moves toward lower water potential, which is usually more negative due to solutes.' },
              { myth: 'Pure water has a negative water potential.', reality: 'Pure water at standard pressure has Ψ = 0.' }
            ],
            labOrDemo: {
              title: 'Potato Water Potential Lab',
              time: '45 min',
              materials: 'Potato cylinders, sucrose solutions, balance, timer, graph paper',
              steps: [
                'Weigh potato cylinders and place them in sucrose solutions.',
                'Incubate for 30 minutes and reweigh.',
                'Calculate percent mass change for each solution.',
                'Graph mass change vs. solution water potential.',
                'Find the water potential where mass change is zero.'
              ],
              takeaway: 'The zero mass change point equals the tissue water potential.'
            }
          }
        )
      ])
    ]
  }
];