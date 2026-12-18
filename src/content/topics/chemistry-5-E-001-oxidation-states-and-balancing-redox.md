---
title: "Oxidation States and Balancing Redox Equations"
level: 5
subject: chemistry
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The oxidation state of an atom is the charge it would have if every bond were ionic. Get that number right and half of chemistry becomes arithmetic."
---
Oxidation state is a piece of bookkeeping that lets you balance an equation you cannot balance by counting atoms. The number assigned to each atom is always the same, and the trick is to assign them in a fixed order.

## What an oxidation state actually is

**And the International Union of Pure and Applied Chemistry defines it precisely: *the oxidation state of an atom is the charge of this atom after ionic approximation of its heteronuclear bonds*.** And the ionic approximation means pretending that every bond between two different elements is fully ionic, so that both bonding electrons belong to the more electronegative atom, while a bond between two identical atoms splits down the middle.

**And so an oxidation state is not a measured charge.** And in an ionic compound it coincides with the real charge on the ion, so in potassium chloride the potassium is +1 and the chlorine is −1. And in a covalent compound it is a bookkeeping device, and a useful one.

**And the idea is older than the definition.** And Antoine Lavoisier defined oxidation as a reaction with oxygen, which is where the name comes from, and Friedrich Wöhler called the numbers oxidation grades in 1835, one of the stepping stones Mendeleev used to build the periodic table. And Alfred Stock's naming system of 1919, adopted by IUPAC in 1940, replaced the older words: iron(III) chloride rather than ferric chloride.

## The rules, in the order that matters

**And a set of postulates gets you through nearly every compound, and the order of the list is the part that matters.** And here it is, in decreasing priority.

- **An element in its free form has an oxidation state of 0.**
- **In a compound or ion, the sum of the oxidation states equals the total charge on the species.**
- **Fluorine is −1 in compounds, and this extends to chlorine and bromine when they are not bonded to a lighter halogen, to oxygen or to nitrogen.**
- **Group 1 and group 2 metals are +1 and +2 respectively.**
- **Hydrogen is +1, except when it is bonded as a hydride to a metal or a metalloid, where it is −1.**
- **Oxygen is −2, except when it is bonded to oxygen, as in the peroxides, where it is −1, or to fluorine, where it is +2.**

**And the priority order resolves the cases the list would otherwise contradict.** And hydrogen peroxide is decided by the oxygen rule before the hydrogen rule, which is why both oxygens are −1.

## The rules at work

**And here is a set of compounds with the reasoning shown.**

| Species | Reasoning | Oxidation states |
| --- | --- | --- |
| $H_2SO_4$ | H is +1 (×2), O is −2 (×4), so S must balance the total | S = +6 |
| $KMnO_4$ | K is +1, O is −2 (×4) | Mn = +7 |
| $K_2Cr_2O_7$ | K is +1 (×2), O is −2 (×7) | Cr = +6 |
| $Na_2O_2$ | Na is +1 (×2), and this is a peroxide, so O is −1 | O = −1 |
| $NH_4^+$ | H is +1 (×4) and the ion has charge +1 | N = −3 |
| $Cr_2O_7^{2-}$ | O is −2 (×7) and the ion has charge −2 | Cr = +6 |

**And the sulfuric acid line is worth doing slowly.** And the total charge is zero, so $(+1)(2) + S + (-2)(4) = 0$, and $S = +6$.

## Fractional states, and why they are not always errors

**And some compounds give a fractional oxidation state, and it is usually a sign that the atoms are not all equivalent.** And magnetite, $\text{Fe}_3\text{O}_4$, works out to an average iron state of +8/3, but in the crystal two-thirds of the iron atoms are $\text{Fe}^{3+}$ and one-third are $\text{Fe}^{2+}$. And potassium superoxide, $\text{KO}_2$, has two equivalent oxygens sharing a charge of −1, so each is −1/2. And in propane the average carbon state is −8/3, while the three carbons are actually −3, −2 and −3.

**And fractional oxidation states never appear in the name of a compound.** And red lead, $\text{Pb}_3\text{O}_4$, is called lead(II,IV) oxide, which says plainly that there are two kinds of lead atom.

## Balancing by oxidation number

**And the first method uses the oxidation states as a ledger, and works when the atoms are few and the changes are simple.** And the Bettendorf reaction, used to detect arsenite, is a good example:

$$
As^{3+} + Sn^{2+} \rightarrow As^{0} + Sn^{4+}
$$

**And one tin goes from +2 to +4, which is a two-electron change, so a 2 goes in front of the arsenic.** And one arsenic goes from +3 to 0, a three-electron change, so a 3 goes in front of the tin:

$$
2As^{3+} + 3Sn^{2+} \rightarrow 2As^{0} + 3Sn^{4+}
$$

**And the charge check is what makes it trustworthy: 6+ on the left and 12+ on the right.**

## Balancing by half-equations

**And the second method works when atoms of the same element appear on both sides, and it leads directly into electrochemistry.** And a half-reaction is the oxidation or the reduction half of a redox reaction, with the electrons written on one side.

**And here is the reaction between permanganate and iron(II) in sulfuric acid solution.** And the skeleton is

$$
MnO_4^- + Fe^{2+} \rightarrow Mn^{2+} + Fe^{3+}
$$

**And the two halves are built separately, and the reduction half is written first with the electrons on the left:**

$$
MnO_4^- + 8H^+ + 5e^- \rightarrow Mn^{2+} + 4H_2O
$$

**And the oxidation half has the electrons on the right:**

$$
Fe^{2+} \rightarrow Fe^{3+} + e^-
$$

**And the iron half is multiplied by five so that the five electrons cancel, and the halves are added:**

$$
MnO_4^- + 8H^+ + 5Fe^{2+} \rightarrow Mn^{2+} + 4H_2O + 5Fe^{3+}
$$

**And the charges balance: on the left there is −1 + 8 + 10 = +17, and on the right there is +2 + 0 + 15 = +17.**

**And in basic solution the same job is done by adding water and hydroxide instead of hydrogen ions, so the lead half-reaction $\text{PbO}_2 \rightarrow \text{PbO}$ becomes**

$$
2e^- + H_2O + PbO_2 \rightarrow PbO + 2OH^-
$$

**And in acidic solution the same half-reaction becomes**

$$
2e^- + 2H^+ + PbO_2 \rightarrow PbO + H_2O
$$

**And the practical rule is to balance a half-reaction in acidic solution always, and convert to basic at the end by adding hydroxide to both sides, because $H^+ + OH^- \rightarrow H_2O$.**

## Your turn

**What is the oxidation state of chromium in $\text{K}_2\text{Cr}_2\text{O}_7$?** The potassiums are +1 each and the oxygens −2 each, so $2(+1) + 2Cr + 7(-2) = 0$, which gives Cr = +6.

**Why is the oxygen in hydrogen peroxide −1 rather than −2?** Because the rule for −2 applies only when oxygen is not bonded to another oxygen atom. In the peroxide the two oxygens form an O–O bond and share the electrons equally, so each ends up one electron short of −2.

**Balance $\text{Cr}_2\text{O}_7^{2-} + \text{Fe}^{2+} \rightarrow \text{Cr}^{3+} + \text{Fe}^{3+}$ in acidic solution.** The reduction half is $Cr_2O_7^{2-} + 14H^+ + 6e^- \rightarrow 2Cr^{3+} + 7H_2O$, and the oxidation half is $Fe^{2+} \rightarrow Fe^{3+} + e^-$, so multiply the iron half by six and add: $Cr_2O_7^{2-} + 14H^+ + 6Fe^{2+} \rightarrow 2Cr^{3+} + 7H_2O + 6Fe^{3+}$. 

**What is the oxidation state of nitrogen in ammonium nitrate, $\text{NH}_4\text{NO}_3$?** The ammonium nitrogen is −3 and the nitrate nitrogen is +5, because the compound is better written as $\text{NH}_4^+$ and $\text{NO}_3^-$. 

**Why does an oxidizing agent get reduced?** An oxidizing agent gains electrons, and gaining electrons lowers its oxidation state, so it is reduced.

## What to take away

An oxidation state is a formal charge assigned by a fixed set of rules, and its only job is to make redox chemistry predictable. Once the states are known, a redox equation can be balanced either by matching electron changes or by writing two half-equations, and the second method turns a chemical reaction into an electrochemical cell.
