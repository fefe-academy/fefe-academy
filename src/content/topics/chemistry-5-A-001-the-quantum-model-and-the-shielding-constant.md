---
title: "The Quantum Model and the Shielding Constant"
level: 5
subject: chemistry
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The nucleus holds charge 26. The outermost electron of iron feels charge 3.75. Slater's rules tell you how to get from one to the other."
---
You can write the electron configuration of any atom in the periodic table from memory. That is the easy half of the quantum model.

The hard half is the question the configuration does not answer on its own: how hard is that outer electron actually being pulled? The answer is a number, and it is called the effective nuclear charge.

## What the orbital is

**And in quantum mechanics, an atomic orbital is a function describing the location and wave-like behavior of an electron in an atom.** And that function is not a path. It is a probability distribution, and it gives you the shape of the electron cloud and the chance of finding the electron at any distance from the nucleus.

**And for a hydrogen atom that cloud is spherical, and the whole thing reduces to a single number per energy level.** And for every other atom the picture gets complicated, because the electron in question is no longer alone in the field of the nucleus.

**And here is the complication that matters: each electron repels the others, and it repels them in a way that pushes them outward.** And so an electron never feels the full nuclear charge. The inner electrons get in the way, and the outer electron feels a smaller charge than the atomic number.

**And that is the whole idea behind the shielding constant.** And the equation is short:


$$
Z_{eff} = Z - S
$$


**And $Z$ is the atomic number, the number of protons, and $S$ is the shielding constant, the total screening contributed by every other electron in the atom.** And the difference between the two is the charge the electron in question actually responds to.

## Slater's rules

**And in quantum chemistry, Slater's rules provide numerical values for the effective nuclear charge in a many-electron atom.** And they were published in 1930 by John C. Slater, who was trying to build simple analytic expressions for atomic orbitals.

**And the rules start with a rearrangement, because the shielding is not the same for every electron in the atom.** And Slater puts the electrons into groups ordered by increasing principal quantum number $n$, and for equal $n$ by increasing azimuthal quantum number $\ell$, except that s and p orbitals are kept together:


$$
[1s]\ [2s,2p]\ [3s,3p]\ [3d]\ [4s,4p]\ [4d]\ [4f]\ [5s,5p]\ [5d]\ \ldots
$$


**And each group then contributes to the shielding constant of the electron you are interested in, and there are three rules to apply.**

- **For an electron in an s or p group, every other electron in the same group contributes 0.35.** And the 1s group is the exception, where the other electron contributes only 0.30.
- **For an electron in an s or p group, every electron with principal quantum number $n-1$ contributes 0.85, and every electron with $n-2$ or less contributes 1.00.**
- **For an electron in a d or f group, every electron closer to the nucleus contributes 1.00.** And that includes electrons in the same shell with a smaller $\ell$.

**And the reason for the 0.85 rule is worth understanding, because it is the most used number in the scheme.** An electron in the $n-1$ shell is close to the nucleus and screens well but not perfectly. An electron in the $n-2$ shell or further in is tucked much closer to the nucleus and screens almost completely, so it counts as a full unit.

**And Slater also replaces $n$ with an effective quantum number $n^*$, where $n = 1, 2, 3, 4, 5, 6$ become $n^* = 1, 2, 3, 3.7, 4.0, 4.2$.** And the replacement is always a reduction, because the real electron is not sitting in the innermost part of its shell.

## Worked calculation

**And here is the iron example from Slater's own paper.** And iron has $Z = 26$ and the configuration $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^6\,4s^2$.

**And the 4s electron is the one that comes off first when iron forms $Fe^{2+}$, so it is the one to calculate.** Its group is $[4s,4p]$, which contains two electrons, so the same-group contribution is $0.35 \times 1 = 0.35$. The electrons with $n = 3$ number fourteen, being the eight in $[3s,3p]$ plus the six in $[3d]$, each contributing 0.85. The electrons with $n = 2$ or less number ten, each contributing 1.00.


$$
S_{4s} = 0.35 \times 1 + 0.85 \times 14 + 1.00 \times 10 = 0.35 + 11.90 + 10.00 = 22.25
$$



$$
Z_{eff}(4s) = 26.00 - 22.25 = 3.75
$$


**And now the 3d electron, which is the one that stays behind.** Its group is $[3d]$, containing six electrons, so the same-group contribution is $0.35 \times 5 = 1.75$. Every electron closer to the nucleus contributes a full unit, and there are eighteen of them: the two in $[1s]$, the eight in $[2s,2p]$ and the eight in $[3s,3p]$.


$$
S_{3d} = 0.35 \times 5 + 1.00 \times 18 = 1.75 + 18.00 = 19.75
$$



$$
Z_{eff}(3d) = 26.00 - 19.75 = 6.25
$$


**And the difference between those two numbers is the whole reason iron behaves the way it does.** And the 3d electron feels 6.25 units of charge while the 4s electron feels 3.75, so the 3d electron is held much more tightly and stays in the ion.

**And the remaining electrons of iron, for completeness:**


$$
Z_{eff}(3s,3p) = 26.00 - (0.35 \times 7 + 0.85 \times 8 + 1.00 \times 2) = 14.75
$$



$$
Z_{eff}(2s,2p) = 26.00 - (0.35 \times 7 + 0.85 \times 2) = 21.85
$$



$$
Z_{eff}(1s) = 26.00 - (0.30 \times 1) = 25.70
$$


**And the trend in those numbers is the one you would hope for.** And the 1s electron feels almost the whole nuclear charge, because nothing is inside it. And the 4s electron, out at the edge of the atom, feels the least.

## Where the model stops

**And Slater's rules are not the quantum mechanics.** And they assume the outer electron sees a spherically averaged inner core, which is a good approximation for s and p electrons that spend a little time close to the nucleus, and a poor one for d and f electrons, whose angular nodes put them away from the nucleus.

**And Slater used the model to write a formula for the total energy of an atom:**


$$
E = -\sum_{i=1}^{N}\frac{(Z - s_i)^2}{(n^*_i)^2}
$$


**And for the iron above that expression gives a total energy of −2497.2 Ry, against an experimental absorption limit of −524.0 Ry for the ionized state.** And the difference is the energy released when the 4s electron is removed, which is the first ionization energy.

## Your turn

**What does the shielding constant $S$ represent?** The total screening by all the other electrons in the atom, so that $Z_{eff} = Z - S$ is the charge the electron in question actually feels.

**Why does a 1s electron contribute only 0.30 to the shielding of its partner when other same-group electrons contribute 0.35?** Because the two 1s electrons are much closer together and to the nucleus, so their screening is nearly complete.

**An electron in a 3d subshell feels $Z_{eff} = 6.25$ in iron.** Where does the 1.75 in the shielding constant come from? The five other 3d electrons, each counted at 0.35 because they are in the same group.

**Why do the 4s electrons leave before the 3d electrons when iron forms $Fe^{2+}$?** Because the 4s electron feels an effective charge of only 3.75 while the 3d electron feels 6.25, so it is the looser of the two.

**An atom has $Z = 11$ and the configuration $1s^2\,2s^2\,2p^6\,3s^1$.** What is $Z_{eff}$ for the 3s electron? $S = 0.85 \times 8 + 1.00 \times 2 = 8.80$, so $Z_{eff} = 11.00 - 8.80 = 2.20$.

## What to take away

The quantum model gives you the configuration of an atom, and the shielding constant tells you what that configuration means energetically. Slater's rules convert one into the other by grouping the electrons and assigning each group a weight, and they produce the one number that explains why the 4s electrons of iron leave before the 3d electrons. They are an approximation to a full quantum calculation, accurate for main-group atoms and shakier across the d-block, and worth knowing exactly because they make the periodic trends arithmetic rather than a matter of memory.
