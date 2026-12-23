---
title: "Ionization Energy and Electronegativity, Explained"
level: 5
subject: chemistry
unit: "A"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Nitrogen has a higher ionization energy than oxygen, and boron a lower one than beryllium. Both surprises are the electron configuration talking."
---
Why are periodic table trends incomplete? Atomic radius shrinks across a
period, ionization energy rises, and electronegativity climbs to the
upper right. All of that is right, and it still leaves something out,
because the trends have exceptions.

The exceptions are the interesting part. They are the electron
configurations showing through.

## What does ionization energy measure?

**Ionization energy is the minimum energy required to remove the most loosely bound electron(s) of an isolated gaseous atom, positive ion, or molecule.** It is the quantity that decides whether an element will form a cation, and how much energy it costs to do it.

**The general trend is simple: moving left to right within a period, or
upward within a group, the first ionization energy generally
increases.** The reason is the one from the previous lesson: across a
period the nuclear charge rises while the shielding barely moves, so the
effective charge on the valence electron climbs about fourfold, from 1.3
in lithium to 5.2 in fluorine by Slater's rules. Down a group it changes
much less, and the radius grows.

**Hydrogen is the case that proves the mechanism, because hydrogen has
no shielding at all.** Its ionization energy is very high at 13.59844
eV, compared to the alkali metals, because its single electron is close
to the nucleus and there are no other electrons to get in the way. For
scale, one electronvolt per atom is 96.485 kJ/mol.

## What are the two exceptions to the trend?

**The first exception is that the value decreases from beryllium, at 9.3 eV or 900 kJ/mol, to boron, at 8.3 eV.** The explanation is one line of configuration.

**Beryllium is 1s² 2s², and boron is 1s² 2s² 2p¹.** The 2s electrons in
beryllium penetrate close to the nucleus, so they are low in energy and
tightly held. Boron's outermost electron is in a 2p orbital, which is
higher in energy, so it comes away more easily even though boron has one
more proton.

**The second exception is the famous one: nitrogen has an ionization energy of 14.5 eV, and oxygen has a lower one at 13.6 eV.** This one is about electron pairing rather than about subshells.

**Nitrogen is 1s² 2s² 2p³, with three electrons spread singly across the three 2p orbitals according to Hund's rule, one in each, all with parallel spins.** Oxygen is 1s² 2s² 2p⁴, and its fourth 2p electron has to go into an orbital that already holds one, so it must pair up.

**A paired electron repels its partner more than an unpaired one does.**
That extra repulsion makes the paired electron easier to remove, so
oxygen's ionization energy is lower than nitrogen's even though oxygen
has one more proton pulling everything in. The same dip appears one row
down, between phosphorus at 10.49 eV and sulfur at 10.36 eV, for exactly
the same reason.

**The general rule: ionization energy dips whenever the outgoing electron starts a new subshell, or is the first one of a pair to be removed.**

## What does electronegativity actually mean?

**Electronegativity is a different question altogether.** It asks: in a bond between two different atoms, which one pulls the shared electrons toward itself?

**The most commonly used method is that originally proposed by Linus Pauling, and it gives a dimensionless quantity on a relative scale running from 0.79 for cesium, the least electronegative element, to 3.98 for fluorine, the most, with hydrogen at 2.20.**

**Pauling built the scale out of bond dissociation energies, and the
method is worth understanding because it builds electronegativity out of
energies you can measure.** The starting point is that a bond between
two identical atoms has a dissociation energy, and a bond between two
different atoms should have roughly the geometric mean of the two
homonuclear bond energies:

$$
E_d(\mathrm{AB}) = \sqrt{E_d(\mathrm{AA})\,E_d(\mathrm{BB})} + 1.3(\chi_A - \chi_B)^2\ \text{eV}
$$

**The extra term is the ionic contribution, the energy gained when the
bond is polarized, and it depends on how different the two atoms are.**
Turn the equation around and you get the difference between the two
atoms, which is what makes it possible to assign a number to each atom
separately:

$$
|\chi_A - \chi_B| = \sqrt{\frac{E_d(\mathrm{AB}) - \sqrt{E_d(\mathrm{AA})\,E_d(\mathrm{BB})}}{1.3\ \text{eV}}}
$$

**Pauling's first version was simpler.** It used the ordinary average of
the two bond energies and no factor of 1.3, and it gives similar
numbers.

## How do you calculate electronegativity from bond energies?

The H–H bond in hydrogen has a dissociation energy of 436 kJ/mol, the Cl–Cl bond in chlorine has 243 kJ/mol, and H–Cl has 431 kJ/mol. It is convenient to work in electronvolts, and 1 eV per molecule is 96.485 kJ/mol.

$$
E_d(\mathrm{HH}) = \frac{436}{96.485} = 4.519\ \text{eV} \qquad E_d(\mathrm{ClCl}) = \frac{243}{96.485} = 2.519\ \text{eV}
$$

$$
E_d(\mathrm{HCl}) = \frac{431}{96.485} = 4.467\ \text{eV}
$$

**The geometric mean of the two homonuclear bonds is 3.374 eV, so the
excess energy and the electronegativity difference come out of that:**

$$
\Delta E = 4.467 - 3.374 = 1.093\ \text{eV} \qquad |\chi_{\mathrm{H}} - \chi_{\mathrm{Cl}}| = \sqrt{\frac{1.093}{1.3}} = 0.917
$$

**The tables give $\chi_{\mathrm{H}} = 2.20$ and $\chi_{\mathrm{Cl}} = 3.16$, a difference of 0.96.** The calculation lands within 0.05 of the tabulated value, and a difference of 0.92 is large enough that the H–Cl bond is strongly polar.

## What are the periodic trends and their exceptions?

**The periodic trend in electronegativity is the one most people picture.** It rises to the upper right, from cesium at 0.79 to fluorine at 3.98, and it falls down each group.

**Electron affinity is the trend with the famous surprises.** Fluorine
has a lower electron affinity than chlorine, even though it is the more
electronegative of the two, because fluorine is small and the incoming
electron has to fit into a crowded 2p shell that already holds five
electrons. Oxygen has a lower electron affinity than sulfur for the same
reason. Electronegativity shows no such dip: fluorine stays above
chlorine, and oxygen above sulfur.

**The full picture is this.** Ionization energy and electronegativity
are different questions about different electrons: the first asks how
hard it is to remove the valence electron from an isolated atom, and the
second how strongly it pulls on a shared pair in a bond to a different
atom. Both are dominated by the balance between effective nuclear charge
and radius, which is why the two trends run in the same direction across
a period.

## Your turn

**Why is oxygen's first ionization energy lower than nitrogen's?** Oxygen's fourth 2p electron has to pair up with another electron in the same orbital, and the repulsion between the pair makes it easier to remove.

**Which has the larger electronegativity, fluorine or chlorine, and
why?** Fluorine, at 3.98 against chlorine's 3.16. It is smaller, so its
nucleus pulls on the shared electron pair from closer in.

**In the Pauling method, what does the excess bond energy measure?** The ionic contribution to the bond, the energy gained from polarizing the shared pair toward the more electronegative atom.

**An element has a first ionization energy of 8.3 eV and the element
before it in the period has 9.3 eV. What has happened?** The outgoing
electron has started a new subshell, which is higher in energy than the
filled subshell before it.

**Why does hydrogen have such a high ionization energy?** It has no inner electrons at all, so its single electron feels the full nuclear charge of 1 with nothing shielding it.

## What to take away

Ionization energy and electronegativity are different questions about
the valence electrons, and the periodic trends in both come from the
balance between effective nuclear charge and radius. The exceptions mark
the places where the electron configuration changes what the trend would
otherwise predict. Pauling's electronegativity scale turns that into
arithmetic, by comparing a measured heteronuclear bond energy against
the geometric mean of the two homonuclear ones.
