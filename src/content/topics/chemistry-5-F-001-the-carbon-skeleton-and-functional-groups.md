---
title: "The Carbon Skeleton and the Functional Groups"
level: 5
subject: chemistry
unit: "I"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Carbon forms four bonds and strings them into chains and rings. A functional group decides what those bonds will do."
---
How do you read an organic molecule? You read two things at once: the
skeleton of carbon atoms, and the groups attached to it. Carbon builds
longer and more stable chains of itself than any other element, and that
one fact accounts for more known compounds than the rest of the periodic
table put together.

## How does the carbon skeleton give its unsaturation count?

**A functional group is any substituent or moiety in a molecule that causes the molecule's characteristic chemical reactions.** The same group undergoes the same reactions regardless of the rest of the molecule, and that regularity is why organic chemistry can be learned as a set of rules instead of a catalog of exceptions.

**Carbon has four valence electrons and needs four more, so it forms four covalent bonds.** Those four bonds can be single, double, or triple, or they can be spread around a ring as delocalized electrons, and the chains and rings they build are the skeleton that carries everything else.

**The count of unsaturation falls out of that valence bookkeeping.** For a molecule of only carbon and hydrogen the number of degrees of unsaturation is

$$
\mathrm{DBE} = \frac{2C + 2 - H}{2}
$$

**For $\mathrm{C_8H_{10}}$ that gives**

$$
\mathrm{DBE} = \frac{2(8) + 2 - 10}{2} = \frac{8}{2} = 4
$$

**Each degree of unsaturation is one ring or one double bond, and a
triple bond counts as two. $\mathrm{C_8H_{10}}$ therefore fits a ring with three
double bonds, for example ethylbenzene or a xylene.** The same
arithmetic rejects a wrong formula, since a neutral hydrocarbon cannot
have an odd number of hydrogens.

## What do functional groups predict about a molecule?

**The groups come in a small number of kinds.** Here is the working set.

- **The alkene $\mathrm{C{=}C}$ and the alkyne $\mathrm{C{\equiv}C}$ are open to addition, because a pi bond is easy to attack.**
- **The haloalkane $\mathrm{C{-}X}$ undergoes substitution and elimination, because a halide is a good leaving group.**
- **The alcohol ${-}\mathrm{OH}$ is a nucleophile and a weak acid. The ether ${-}\mathrm{O}{-}$ has lone pairs too, but it hardly reacts, which is why ethers make good solvents.**
- **The aldehyde $-\mathrm{CHO}$ and the ketone $\mathrm{{>}C{=}O}$ are electrophiles at the carbonyl carbon, because that carbon is short of electrons.**
- **The carboxylic acid $-\mathrm{COOH}$, the ester $-\mathrm{COOR}$ and the amide $-\mathrm{CONH_2}$ are close relatives. An acid and an alcohol join into an ester, an acid and an amine join into an amide, and water can split both apart again.**
- **The amine $-\mathrm{NH_2}$ and the nitro group $-\mathrm{NO_2}$ contain nitrogen. The amine is basic and nucleophilic because its nitrogen has a lone pair to share.**

**Each group carries characteristic physical properties as well as
characteristic reactions.** Polar groups such as ${-}\mathrm{OH}$ and $-\mathrm{COOH}$ mix
with water, while long hydrocarbon chains mix with oils and fats, and
that is the rule that like dissolves like.

## How does nucleophilic substitution replace a leaving group?

**In a nucleophilic substitution an electron-rich species replaces a functional group in an electron-deficient molecule.** The attacker is the nucleophile, the molecule it attacks is the substrate, and the group that departs is the leaving group. The general form is

$$
\mathrm{Nuc{:} + R{-}LG \longrightarrow R{-}Nuc + LG{:}}
$$

**There are two mechanisms, and Edward D. Hughes and Christopher Ingold separated them in 1935.** In the SN2 mechanism the nucleophile arrives and the leaving group departs together, in one concerted step, and the rate law is

$$
\mathrm{rate} = k[\mathrm{Sub}][\mathrm{Nuc}]
$$

**The carbon is attacked from the side opposite the leaving group, so
the configuration inverts.** In the SN1 mechanism the leaving group
departs first and leaves a flat carbocation behind, and the nucleophile
can then attack it from either side. The slow step involves the
substrate alone, so its rate law is $\mathrm{rate} = k[\mathrm{Sub}]$.

**A tertiary carbocation is more stable than a secondary one, and a secondary one more stable than a primary one, so substituted carbons favor SN1 while primary ones favor SN2.** A leaving group is judged by the strength of the conjugate base it makes, and the weaker that base, the better the leaving group, which puts halides near the top of the list and amines at the bottom.

## How do you read rate laws in a calculation?

**The rate law tells you which mechanism is running, and the units of
the rate constant tell you how many concentrations belong in it.**
Suppose a secondary alkyl bromide reacts with hydroxide and both
mechanisms run side by side, with
$k = 1.8 \times 10^{-3}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ for the SN2
path and $k = 4.0 \times 10^{-5}\ \mathrm{s^{-1}}$ for the SN1 path, at
$[\mathrm{RBr}] = 0.25$ and
$[\mathrm{OH^-}] = 0.40\ \mathrm{mol\,dm^{-3}}$.

**The SN2 rate is the product of three numbers, and the SN1 rate has no nucleophile in it at all, so**

$$
\mathrm{rate}_{\mathrm{SN2}} = (1.8 \times 10^{-3})(0.25)(0.40) = 1.8 \times 10^{-4}\ \mathrm{mol\,dm^{-3}\,s^{-1}}
$$

$$
\mathrm{rate}_{\mathrm{SN1}} = (4.0 \times 10^{-5})(0.25) = 1.0 \times 10^{-5}\ \mathrm{mol\,dm^{-3}\,s^{-1}}
$$

**The SN2 path runs eighteen times faster here.** The diagnostic experiment is to double the nucleophile. Raising $[\mathrm{OH^-}]$ to $0.80\ \mathrm{mol\,dm^{-3}}$ doubles the SN2 rate to $3.6 \times 10^{-4}\ \mathrm{mol\,dm^{-3}\,s^{-1}}$ and leaves the SN1 rate untouched, because the nucleophile is absent from that rate law.

## How do elimination and addition reactions work?

**An elimination removes two substituents and turns a σ bond into a π
bond, the reverse of an addition.** The 1 and the 2 in E1 and E2 say how
many molecules take part in the slowest step, which shows up as the
order of the rate law. They do not count the steps.

**In the E2 mechanism the base removes a hydrogen as the leaving group
leaves, in one bimolecular step.** The two groups leave from opposite
sides of the carbon-carbon bond, so the molecule has to be in the
staggered, antiperiplanar arrangement first. The hybridization drops
from sp³ to sp² as the π bond forms.

**In the E1 mechanism the leaving group leaves alone first, exactly as in SN1, and the carbocation then loses a proton.** E1 and SN1 share the same intermediate and compete, and rearrangements happen because the carbocation can move.

**Elimination wins over substitution when there is more crowding around
the carbon, a stronger base, a higher temperature, or a base that is a
poor nucleophile.** Potassium tert-butoxide is the example of the last
of those. The Williamson ether synthesis shows why this matters. It
joins an alkoxide to a haloalkane, and because every alkoxide is a
strong base it works well only with methyl and primary haloalkanes,
where elimination is slow.

**Addition puts two groups across a double bond, and it comes in two polar varieties, electrophilic and nucleophilic, and two nonpolar varieties, free-radical addition and cycloadditions.**

## Your turn

**What is a functional group?** Any substituent or moiety in a molecule that causes its characteristic chemical reactions, and it reacts the same way wherever it sits.

**A molecule has the formula $\mathrm{C_6H_{10}}$. How many degrees of
unsaturation does it have, and what could they be?** Two. They could be
two double bonds, one triple bond, two rings, or one ring and one double
bond.

**Why does SN2 give inversion of configuration while SN1 gives a racemic product?** SN2 is a single concerted step, so the nucleophile attacks from the side opposite the leaving group and the geometry flips. SN1 passes through a planar carbocation attacked from either face.

**A substitution reaction has
$k = 2.4 \times 10^{-3}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$. Is it first
order or second order?** Second order. A first-order constant is in
$\mathrm{s^{-1}}$, and the extra $\mathrm{dm^3\,mol^{-1}}$ means that
one more concentration is in the rate law,
$k[\mathrm{Sub}][\mathrm{Nuc}]$.

**Why does the Williamson ether synthesis work best with methyl and
primary haloalkanes?** Because the alkoxide is a strong base, and on
secondary and tertiary haloalkanes it removes a hydrogen by the E2 route
faster than it substitutes.

## What to take away

A carbon skeleton with functional groups attached is enough to predict
most of what an organic molecule will do, because a functional group
reacts the same way wherever it sits. Substitution, elimination, and
addition differ in where the electrons go, and the rate law of each
tells you which mechanism actually ran. Once you can read the groups and
the rate laws, you can look at a structure you have never seen and say what it is likely to do.
