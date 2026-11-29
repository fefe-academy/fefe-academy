---
title: "Electron Affinity and Electronegativity: The Other Side of the Coin"
level: 3
subject: chemistry
unit: "A"
order: 2
status: "available"
video: null
duration: null
cover: "One number says how easily an atom loses an electron, and another says how eagerly it takes one. Together they explain most of the table."
---
Ionization energy tells you how reluctant an atom is to lose an electron.

And there is a second number that asks the opposite question: how willing
is this atom to pick one up? Because a reaction between two atoms is
usually decided by which of the two is hungrier for the shared pair.

## Electron affinity: the price of grabbing an electron

**The electron affinity (Eea) of an atom or molecule is defined as the
amount of energy released when an electron attaches to a neutral atom or
molecule in the gaseous state to form an anion.**


$$
\mathrm{X(g) + e^- \longrightarrow X^-(g) + energy}
$$


**And the sign convention here is the thing that catches everybody out, so
it is worth being precise about it.** The definition says energy
*released*, and for almost every atom the attachment really does release
energy, so the positive values in tables are amounts of energy given out.
The formal relation is:


$$
E_{ea} = -\Delta E(\text{attach})
$$


**And so a table entry of +349 kJ/mol for chlorine means that 349 kJ/mol
comes out when a chlorine atom takes an electron, and it does not mean
that the attachment costs 349 kJ/mol.** A negative entry means the
attachment genuinely costs energy. Those negatives are not rare: nitrogen
is −7 kJ/mol, and the noble gases are all negative too, because their
shells are already full and an added electron has nowhere to go except
out.

**And like ionization energy, this is a gas-phase property.** You cannot
measure the electron affinity of an atom sitting in a crystal, because its
energy levels have been changed by contact with its neighbours.

## The trend, and the exceptions worth explaining

**And across the table the pattern is strong: Eea generally increases
across a period (row) in the periodic table prior to reaching group 18.**
The halogens are the standouts. Chlorine releases 349 kJ/mol when it
takes an electron, more than any other element measured, because the
chloride ion it forms has a complete shell.

**And then group 18 breaks it, completely.** A noble gas has a full outer
shell already, so an added electron is destabilized and tends to be
ejected again very quickly. Every noble gas has a negative electron
affinity on the table.

**And the exception that surprises people is that the trend does not run
down the columns.** It is natural to expect electron affinity to fall as
you go down a group, since the atoms get bigger. But for group 2 the
values actually rise: calcium is 2 kJ/mol, strontium 5, barium 14.

**And the reason is that these atoms are stubbornly keeping their full s
subshell.** A group 2 atom has an s² configuration, and adding an
electron means putting it into a higher-energy p orbital while leaving a
half-filled s² shell behind, and the atom refuses to pay the price. The
effect grows as the atom gets bigger, because the p orbital sits further
out and there is less to lose by staying as it is.

## Electronegativity: borrowing rather than taking

**And electron affinity is a property of an isolated atom, but the
chemistry that matters is almost always about two atoms sharing.**
**Electronegativity, symbolized as χ, is the tendency for an atom of a
given chemical element to attract shared electrons (or electron density)
when forming a chemical bond.**

**And the term is old.** It was introduced by Jöns Jacob Berzelius in
1811, though the concept was known before that and was studied by many
chemists including Avogadro. And an accurate scale was not developed until
1932, when Linus Pauling proposed an electronegativity scale that depends
on bond energies.

**And electronegativity cannot be measured directly.** It has to be
calculated from other atomic or molecular properties, which is why there
are several scales on the market, and why you must always say which one
you are using.

**And the most common one runs from 0.79 to 3.98, with hydrogen at 2.20.**
Caesium sits at the bottom of that range and fluorine at the top, and
almost every table you meet uses it.

**And it increases along a period and decreases down a group,** which
means it broadly tracks ionization energy across the table, and broadly
runs the opposite way to electron affinity down the columns.

## Worked calculation: a Pauling difference from bond energies

**And here is where the scale actually comes from, and it is a beautiful
piece of reasoning.** Pauling noticed that the bond between two different
atoms is stronger than the average of the bonds between like atoms, and he
attributed the extra stability to the contribution of ionic forms of the
bond.

**And so the difference in electronegativity between two atoms is
proportional to the square root of that extra energy:**


$$
\lvert \chi_A - \chi_B \rvert = (\text{eV})^{-1/2}\sqrt{E_d(\text{AB}) - \frac{E_d(\text{AA}) + E_d(\text{BB})}{2}}
$$


**And the factor of $(\text{eV})^{-1/2}$ is there purely to make the
answer dimensionless**, since the bond energies inside the square root are
in electronvolts.

**And the worked example is hydrogen and bromine, because all three bond
energies are known: the dissociation energies of H–Br, H–H and Br–Br are
3.79 eV, 4.52 eV and 2.00 eV respectively.**

**And the average of the two homonuclear bonds is:**


$$
\frac{4.52 + 2.00}{2} = 3.26\ \text{eV}
$$


**And the extra stability of the H–Br bond over that average is:**


$$
3.79 - 3.26 = 0.53\ \text{eV}
$$


**And so the electronegativity difference is:**


$$
\lvert \chi_H - \chi_{Br} \rvert = \sqrt{0.53} = 0.73
$$


**And that is exactly the figure Pauling published for hydrogen and
bromine.** And notice what has just happened: two bond energies that you
could measure in a calorimeter have produced a number that says how
strongly bromine pulls on a shared pair relative to hydrogen.

**And the same idea can be turned around into a bond energy estimate.**
Rearranging the same relation gives:


$$
E_d(\text{AB}) = \frac{E_d(\text{AA}) + E_d(\text{BB})}{2} + (\chi_A - \chi_B)^2\ \text{eV}
$$


**And that is genuinely useful, because it means you can estimate the
strength of a bond you have never made from two you have.**

## Mulliken: the same idea, made absolute

**And there is a second scale worth knowing, because it comes out of the
two numbers this lesson is about and it needs no reference substance at
all.**

Robert S. Mulliken proposed that the arithmetic mean of the first
ionization energy and the electron affinity should measure the tendency of
an atom to attract electrons:


$$
\chi = \frac{E_i + E_{ea}}{2}
$$


**And because that is an energy in real units, it is called an absolute
electronegativity, and it can be converted back onto something resembling
the Pauling scale with a linear transformation.** For energies in
kilojoules per mole:


$$
\chi = (1.97 \times 10^{-3})(E_i + E_{ea}) + 0.19
$$


**And a worked example is worth doing.** For chlorine, the first
ionization energy is 1256 kJ/mol and the electron affinity is 349 kJ/mol,
so the absolute value is:


$$
\chi = \frac{1256 + 349}{2} = 802\ \text{kJ mol}^{-1}
$$


**And converted:**


$$
\chi = (1.97 \times 10^{-3})(1256 + 349) + 0.19 = 3.35
$$


**And that lands right next to the Pauling value of 3.16 for chlorine,
which is the reassuring part, because the two scales are built from
completely different data.**

**And it also shows the weakness of the absolute scale.** You can only
compute a Mulliken electronegativity for an element whose electron affinity
has been measured, and that is 72 elements rather than all of them.

## Your turn

**A: a table gives chlorine an electron affinity of +349 kJ/mol. What
does that number mean physically?** That 349 kJ/mol of energy is released
when a mole of gaseous chlorine atoms each take an electron to form
chloride ions.

**A: why do the noble gases have negative electron affinities?** Their
outer shells are already full, so an added electron is destabilized and
is ejected again almost immediately.

**A: why is the electron affinity of chlorine (349 kJ/mol) larger than
that of fluorine (328 kJ/mol)?** Fluorine's 2p shell is very small, so the
incoming electron crowds the two electrons already there, while chlorine
has more room in its larger 3p shell.

**A: using the bond energies H–H 4.52 eV, Cl–Cl 2.48 eV and H–Cl 4.43
eV, what is the Pauling electronegativity difference between hydrogen
and chlorine?** The average of the homonuclear bonds is (4.52 + 2.48)/2 =
3.50 eV, the excess is 4.43 − 3.50 = 0.93 eV, and the square root is
0.96.

**A: what is the absolute Mulliken electronegativity of an element with a
first ionization energy of 800 kJ/mol and an electron affinity of 200
kJ/mol?** (800 + 200)/2 = 500 kJ/mol.

## What to take away

Electron affinity measures how much energy an isolated gaseous atom
releases when it takes an electron, and positive values mean energy comes
out. Electronegativity measures how strongly an atom pulls on shared
electrons in a bond, and the Pauling scale derives it from the extra
strength of a heteronuclear bond. Both rise across a period, and both
have exceptions at the noble gases, at nitrogen, and in group 2, and every
one of those exceptions is a statement about full or half-filled
subshells.
