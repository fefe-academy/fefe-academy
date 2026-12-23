---
title: "The Madelung Rule and Why 4s Fills Before 3d"
level: 4
subject: chemistry
unit: "A"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "The filling order of the periodic table follows one short rule, and the twenty elements that break it are the most interesting part."
---
Why does the 4s subshell fill before the 3d? The two are so close in
energy that small effects decide which one holds the electrons. A short
rule, the Madelung rule, gets the order right for most elements, and the
reason behind it is less simple than it looks.

## What is the rule for filling subshells?

**In atomic physics and quantum chemistry, the Aufbau principle
states that in the ground state of an atom or ion, electrons first fill
subshells of the lowest available energy, then fill subshells of higher
energy.** The practical version of that principle, the one you can
actually apply, is the Madelung rule.
**The Madelung rule says two things, and you need both.**

- **Electrons are assigned to subshells in order of increasing value of
  $n + \ell$.**
- **For subshells with the same value of $n + \ell$, electrons are assigned
  first to the subshell with lower $n$.**

**Here $n$ is the principal quantum number and $\ell$ the azimuthal
quantum number, with the values $\ell = 0, 1, 2, 3$ corresponding to the s,
p, d and f subshells.** The resulting filling order is:

$$
1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s,\ 4f,\ 5d,\ 6p,\ 7s,\ 5f,\ 6d,\ 7p
$$

**That sequence has a feature worth staring at.** The 4s subshell is
filled before the 3d subshell, even though the third shell comes before
the fourth. The 4f subshell is filled before the 5d. The rule fills
subshells in order of $n + \ell$, not shells in order.

## Why does 4s fill before 3d?

The 4s and 3d subshells are close in energy, and the filling order is a
rule of thumb that works for most atoms.

**In potassium and calcium, 4s really is the lower of the two, and the
reason is penetration.** A 4s electron spends most of its time far out,
but its wave has small inner lobes that reach through the argon core to
the nucleus. A 3d electron has nothing like that, because its orbital
vanishes at the nucleus. The 4s electron therefore feels more of the
nuclear charge.

**From scandium onward the energies swap over, and 3d lies below 4s.**
The 3d orbitals are small, though, and electrons packed into them repel
each other strongly. The atom as a whole has less energy with two of its
electrons in the roomier 4s. The Madelung rule describes that total,
which is why it goes on working.

**This also explains something you will meet constantly: transition
metals lose their 4s electrons before their 3d electrons when they form
ions.** In these atoms the 4s electrons are the highest in energy and
the farthest out, so they are the easiest to remove. Iron is [Ar] 3d⁶
4s² as a neutral atom, and Fe²⁺ is [Ar] 3d⁶. The Madelung rule applies
only to neutral atoms in their ground state.

## What are the exceptions to the Madelung rule?

**There are twenty elements, eleven in the d-block and nine in the
f-block, for which the Madelung rule predicts an electron configuration
that differs from that determined experimentally.** The pattern in the
d-block is consistent.

**The valence d-subshell "borrows" one electron, in the case of
palladium two electrons, from the valence s-subshell.** The example that
appears in every textbook is copper.

**The Madelung rule predicts [Ar] 3d⁹ 4s² for copper, because 4s has
$n + \ell = 4$ while 3d has $n + \ell = 5$.** The measured
configuration of the copper atom is [Ar] 3d¹⁰ 4s¹. By filling the 3d
subshell, copper can be in a lower energy state. The same thing
happens with chromium, which is [Ar] 3d⁵ 4s¹ rather than [Ar] 3d⁴ 4s².

**None of these exceptions matters much for chemistry, because the
energy differences are quite small and a nearby atom can change the
preferred configuration.** They occur as the result of interelectronic
repulsion effects.

## What are shielding and effective nuclear charge?

**This is the part that connects the filling order to the properties
of the elements, and it is the part that explains the trends in the
periodic table.**

**In atomic physics, the effective nuclear charge of an electron in a
multi-electron atom or ion is the number of elementary charges it feels
from the nucleus.** It is denoted $Z_{\text{eff}}$ or $Z^*$. The term
"effective" is used because the shielding effect of negatively charged
electrons prevents higher energy electrons from experiencing the full
nuclear charge of the nucleus due to the repelling effect of inner
layers.

**The relationship is simple:**

$$
Z_{\text{eff}} = Z - S
$$

**$Z$ is the number of protons in the nucleus and $S$ is the
shielding constant, which can be determined using quantum chemistry
methods or estimated empirically via Slater's rules**, devised by John C.
Slater and published in 1930.

**Most of the periodic trends follow from that one line.** Effective
nuclear charge increases from left to right across a period, and it
changes far less from top to bottom of a group. Ionization energy
generally rises across a period, because the outermost electron is held
more tightly when $Z_{\text{eff}}$ is larger, and generally falls down a group,
because that electron sits in a larger shell.

## How do you estimate the effective nuclear charge?

Take lithium, atomic number 3. Its two 1s electrons sit close to the
nucleus and screen the outer 2s electron almost completely, so a simple
count gives:

$$
Z_{\text{eff}} = Z - S = 3 - 2 = 1
$$

**Now go to sodium, atomic number 11, configuration 1s² 2s² 2p⁶ 3s¹.**
The single 3s electron sees the nucleus through ten core electrons:

$$
Z_{\text{eff}} = 11 - 10 = 1
$$

**By this simple count sodium's outer electron feels the same effective
charge as lithium's, and yet sodium's ionization energy is 496 kJ/mol
while lithium's is 520 kJ/mol.** The difference is the radius. The extra
shell means the valence electron is further out, and further out means
weaker attraction even at the same effective charge. **That is the
explanation of the group trend: the effective nuclear charge changes
little down a group, and the radius grows.** Slater's rules, which allow
for the outer electron sometimes slipping inside the core, give about
1.3 for lithium and 2.2 for sodium.

**Across a period, take chlorine, atomic number 17.** For a simple
count, the valence 3p electron is screened by the ten core electrons:

$$
Z_{\text{eff}} = 17 - 10 = 7
$$

**Chlorine's first ionization energy is 1251 kJ/mol, against sodium's
496 kJ/mol in the same period.** From sodium to chlorine the nuclear
charge rises by 6 and the shielding barely changes, so the effective
charge climbs from 1 to 7 by this count, and from about 2.2 to 6.1 by
Slater's rules. The valence electron is held much more tightly, and that
is the period trend.

## Your turn

**What does the Madelung rule say?** Electrons fill subshells in
order of $n + \ell$, and where two subshells have the same $n + \ell$, the
one with the lower $n$ fills first.

**What is the electron configuration of copper, and why is it an
exception?** [Ar] 3d¹⁰ 4s¹, where the Madelung rule predicts [Ar] 3d⁹
4s². The atom has slightly less energy with its 3d subshell completely
filled, so one of the 4s electrons moves into it.

**Why does 4s fill before 3d?** In potassium and calcium the 4s electron
penetrates the argon core and is lower in energy than a 3d electron
would be. From scandium onward 3d is the lower one, but electrons
crowded into the small 3d orbitals repel each other, so the atom still
has less energy with two electrons in 4s.

**How is effective nuclear charge defined?** $Z_{\text{eff}} = Z - S$: the
atomic number minus the shielding constant. It is the charge an electron
actually feels.

**Why does ionization energy decrease down a group?** The effective
nuclear charge changes little down a group, but each row adds a shell,
so the valence electron is further from the nucleus and less tightly
held.

## What to take away

The Madelung rule orders subshells by $n + \ell$. It is a rule of thumb
for neutral atoms, with twenty known exceptions, all of them small
rearrangements in the d-block and f-block, and it works because of two
effects: s orbitals penetrate close to the nucleus, and electrons
crowded into small d orbitals repel each other. What really ties the
periodic table together is $Z_{\text{eff}} = Z - S$: across a period the
nuclear charge rises while the shielding barely moves, and down a group
a new shell is added while the effective charge changes little.
