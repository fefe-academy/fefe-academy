---
title: "The Carbon Skeleton and the Functional Groups"
level: 5
subject: chemistry
unit: "F"
order: 1
status: "available"
video: null
duration: null
cover: "Carbon forms four bonds and strings them into chains and rings. A functional group decides what those bonds will do."
---
Carbon is the only element that builds long chains of itself while still bonding to something else, and that one fact accounts for more known compounds than the rest of the periodic table put together. Reading an organic molecule means reading two things at once: the skeleton of carbon atoms, and the groups of other atoms attached to it.

## The skeleton and its count of unsaturation

**And a functional group is any substituent or moiety in a molecule that causes the molecule's characteristic chemical reactions.** And the same functional group will undergo the same or similar chemical reactions regardless of the rest of the molecule's composition. And that regularity is the reason organic chemistry can be learned as a set of rules instead of a catalog of exceptions.

**And carbon has four valence electrons and needs four more, so it forms four covalent bonds.** And those four bonds can be single, double, or triple, or they can be spread around a ring as delocalized electrons, and the chains and rings they build are the skeleton that carries everything else. And the arrangement of those bonds turned out to be readable, because in 1858 Kekulé and Couper independently proposed that tetravalent carbon atoms link to form a carbon lattice whose bonding pattern could be deduced from chemical reactions.

**And the count of unsaturation falls straight out of the valence bookkeeping.** And for a molecule of only carbon and hydrogen the number of degrees of unsaturation is

$$
\mathrm{DBE} = \frac{2C + 2 - H}{2}
$$

**And for $C_8H_{10}$ that gives**

$$
\mathrm{DBE} = \frac{2(8) + 2 - 10}{2} = \frac{8}{2} = 4
$$

**And each degree of unsaturation is one ring or one double bond, so $C_8H_{10}$ describes a ring and three double bonds, which is the shape of ethylbenzene.** And the same arithmetic rejects a wrong formula on the spot, because a neutral hydrocarbon cannot carry an odd number of hydrogens.

## The groups and what they predict

**And the groups come in a small number of kinds.** And here is the working set.

- **Alkene** $C=C$ and **alkyne** $C\equiv C$ — the source of addition reactions
- **Haloalkane** $C{-}X$ — the source of substitution and elimination
- **Alcohol** $-OH$ and **ether** $-O{-}$
- **Aldehyde** $-CHO$ and **ketone** $>C{=}O$
- **Carboxylic acid** $-COOH$, **ester** $-COOR$, **amide** $-CONH_2$
- **Amine** $-NH_2$ and **nitro** $-NO_2$

**And each group carries characteristic physical properties as well as characteristic reactions.** And the hydroxyl group is polar enough to hydrogen bond, which is why a sugar dissolves in water while the hydrocarbon parts of the same molecule do not. And that is the whole of the rule that like dissolves like: shared functional groups give shared behavior.

**And the position of a group on the skeleton has its own vocabulary.** And the first carbon away from the group is the alpha carbon, the second beta, the third gamma, and the older names of compounds use those letters where the modern name uses numbers.

## Substitution: the nucleophile takes the leaving group's place

**And in a nucleophilic substitution an electron-rich species replaces a functional group in an electron-deficient molecule.** And the attacking species is the nucleophile, the molecule it attacks is the substrate, and the group that departs is the leaving group. And the general form is

$$
\mathrm{Nuc{:} + R{-}LG \longrightarrow R{-}Nuc + LG{:}}
$$

**And there are two mechanisms, and Edward D. Hughes and Christopher Ingold separated them in 1935.** And in the SN2 mechanism the nucleophile arrives and the leaving group departs at the same moment, in a single concerted step, and the rate law is

$$
\mathrm{rate} = k[\mathrm{Sub}][\mathrm{Nuc}]
$$

**And the carbon is attacked from the side opposite the leaving group, so the configuration inverts.** And because the attack happens in one step, crowding around the carbon is decisive, which is why SN2 runs on primary carbons and refuses to run on tertiary ones. And a polar aprotic solvent such as acetone, DMF, or DMSO is used, because a protic solvent would tie the nucleophile up in hydrogen bonds and slow it down.

**And in the SN1 mechanism the leaving group leaves first and alone, and what is left behind is a carbocation.** And the carbocation is then attacked from either face, so the product is racemic. And the rate law is

$$
\mathrm{rate} = k[\mathrm{Sub}]
$$

**And a tertiary carbocation is more stable than a secondary one, and a secondary one more stable than a primary one, so substituted carbons favor SN1 while primary ones favor SN2.** And the quality of a leaving group is settled by the strength of the conjugate base it makes, and the weaker that conjugate base, the better the leaving group, which puts the halides near the top of the list and amines, hydrogen, and alkanes at the bottom.

## Worked calculation: reading the rate laws

**And the rate law tells you which mechanism is running, and the units of the rate constant tell you how many concentrations belong in it.** And suppose a primary alkyl bromide reacts with hydroxide in acetone at 25 °C, with $k = 1.8 \times 10^{-3}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$ for the SN2 path and $k = 4.0 \times 10^{-5}\ \mathrm{s^{-1}}$ for the SN1 path, at $[\mathrm{RBr}] = 0.25\ \mathrm{mol\,dm^{-3}}$ and $[\mathrm{OH^-}] = 0.40\ \mathrm{mol\,dm^{-3}}$.

**And the SN2 rate is the product of three numbers,**

$$
\mathrm{rate} = k[\mathrm{RBr}][\mathrm{OH^-}] = (1.8 \times 10^{-3})(0.25)(0.40) = 1.8 \times 10^{-4}\ \mathrm{mol\,dm^{-3}\,s^{-1}}
$$

**And the SN1 rate has no nucleophile in it at all,**

$$
\mathrm{rate} = k[\mathrm{RBr}] = (4.0 \times 10^{-5})(0.25) = 1.0 \times 10^{-5}\ \mathrm{mol\,dm^{-3}\,s^{-1}}
$$

**And so the SN2 path runs eighteen times faster here.** And the diagnostic experiment is to double the nucleophile. And raising $[\mathrm{OH^-}]$ to $0.80\ \mathrm{mol\,dm^{-3}}$ doubles the SN2 rate to $3.6 \times 10^{-4}\ \mathrm{mol\,dm^{-3}\,s^{-1}}$ and leaves the SN1 rate untouched, because the nucleophile does not appear in the SN1 rate law.

## Elimination and addition

**And an elimination removes two substituents and turns a σ bond into a π bond, which is the reverse of an addition.** And the numbers in the symbols refer to the molecularity of the rate law, not the number of steps.

**And in the E2 mechanism the base removes a hydrogen as the leaving group leaves, in one bimolecular step.** And because the two groups must end up on opposite sides of the carbon-carbon bond, they have to be antiperiplanar, which is the staggered arrangement and not the eclipsed one. And the hybridization drops from sp³ to sp² as the π bond forms, and E2 competes directly with SN2 whenever the base could also act as a nucleophile.

**And in the E1 mechanism the leaving group leaves alone first, exactly as in SN1, and the carbocation then loses a proton.** And E1 and SN1 share the same intermediate and compete with each other, and rearrangements happen because a carbocation is sitting there ready to move.

**And elimination wins over substitution when there is more crowding around the carbon, a stronger base, a higher temperature, or a base that is a poor nucleophile.** And potassium tert-butoxide is the textbook example of the last of those. And the practical consequence is sharp, because the Williamson ether synthesis is limited to essentially primary haloalkanes, since secondary gives poor yields and tertiary gives none.

**And addition puts two groups across a double bond, and it comes in two polar varieties, electrophilic and nucleophilic, and two non-polar varieties, free-radical addition and cycloadditions.** And addition is also how a double bond is counted, because bromine solution is orange-brown, and when it is added to an alkene the bromine is consumed and the color disappears, so the amount of bromine that disappears counts the bonds.

## Your turn

**A: what is a functional group?** Any substituent or moiety in a molecule that causes the molecule's characteristic chemical reactions, and the same group reacts the same way wherever it appears.

**A: a molecule has the formula $C_6H_{10}$.** How many degrees of unsaturation, and what could they be? Two, so either two double bonds or one ring and one double bond.

**A: why does SN2 give inversion of configuration while SN1 gives a racemic product?** SN2 is a single concerted step in which the nucleophile attacks from the side opposite the leaving group, so the geometry flips at that carbon. SN1 passes through a planar carbocation that can be attacked from either face.

**A: a substitution reaction has $k = 2.4 \times 10^{-3}\ \mathrm{dm^3\,mol^{-1}\,s^{-1}}$.** Is it first order or second order? Second order, because the units carry one concentration factor, so the rate law is $k[\mathrm{Sub}][\mathrm{Nuc}]$.

**A: why is the Williamson ether synthesis limited to primary haloalkanes?** Because a strong base such as an alkoxide takes the E2 route on secondary and tertiary substrates, and E2 outruns substitution on crowded carbons.

## What to take away

A carbon skeleton with functional groups attached is enough to predict most of what an organic molecule will do, because a functional group reacts the same way wherever it sits. Substitution, elimination, and addition differ in where the electrons go, and the rate law of each family tells you which mechanism actually ran. Knowing the rules well enough to predict the product, and the numbers well enough to tell the mechanisms apart, is what separates reading a structure from understanding it.
